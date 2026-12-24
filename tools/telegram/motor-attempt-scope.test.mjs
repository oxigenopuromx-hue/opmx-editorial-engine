import assert from 'node:assert/strict';
import test from 'node:test';
import {checkStartedAttempt, failedScopeDisposition, scopeFailure} from './motor-attempt-scope.mjs';

const expected = {package_id: 'tg_' + 'a'.repeat(40), revision: 7, event_id: 'evt_' + 'b'.repeat(48)};
const start = {
  expected,
  request: {package_id: expected.package_id, revision: expected.revision},
  receipt: {status: 'ATTEMPT_STARTED', event_id: expected.event_id, retryPermitted: false},
  capability: 'valid',
};

test('accepts the actual launch receipt without a duplicate editorial scope', () => {
  assert.deepEqual(checkStartedAttempt(start), {ok: true, failures: [], blockScope: expected});
  assert.doesNotMatch(JSON.stringify(checkStartedAttempt(start)), /attempt_token/);
});

test('identifies a wrong revision in the claim request', () => {
  const result = checkStartedAttempt({...start, request: {...start.request, revision: 8}});
  assert.deepEqual(result, {ok: false, failures: [{code: 'ATTEMPT_SCOPE_FIELD_MISMATCH', field: 'start_request.revision'}], blockScope: null});
});

test('identifies mismatched events and refuses to use the capability', () => {
  const result = checkStartedAttempt({...start, receipt: {...start.receipt, event_id: 'evt_' + 'c'.repeat(48)}});
  assert.deepEqual(result.failures, [{code: 'ATTEMPT_SCOPE_FIELD_MISMATCH', field: 'start_receipt.event_id'}]);
  assert.equal(failedScopeDisposition({attempt: result, writerInvoked: false}), 'RECONCILIATION_REQUIRED');
});

test('records the difference between a missing and invalid private capability', () => {
  for (const [capability, code] of [['missing', 'ATTEMPT_SCOPE_FIELD_MISSING'], ['invalid', 'ATTEMPT_SCOPE_FIELD_INVALID']]) {
    const result = checkStartedAttempt({...start, capability});
    assert.deepEqual(result.failures, [{code, field: 'start_receipt.attempt_token'}]);
    assert.equal(result.blockScope, null);
  }
});

test('reports the exact public field or the opaque server check without guessing a field', () => {
  assert.deepEqual(scopeFailure('policy.destination', 'mismatch'), {
    code: 'ATTEMPT_SCOPE_FIELD_MISMATCH', field: 'policy.destination',
  });
  assert.deepEqual(scopeFailure('publisher_scope.status', 'unconfirmed'), {
    code: 'ATTEMPT_SCOPE_UNCONFIRMED', field: 'publisher_scope.status',
  });
  assert.throws(() => scopeFailure('private capability value', 'unconfirmed'), /INVALID_MOTOR_SCOPE_DIAGNOSTIC/);
});

test('requests one close before any writer and accepts only positive Guard acknowledgements', () => {
  const attempt = checkStartedAttempt(start);
  const preWrite = {attempt, writerInvoked: false};
  assert.equal(failedScopeDisposition(preWrite), 'BLOCK_ONCE');
  for (const blockStatus of ['ATTEMPT_BLOCKED', 'BLOCKED_REPLAY']) {
    assert.equal(failedScopeDisposition({...preWrite, blockRequested: true, blockStatus}), 'BLOCKED_CONFIRMED');
  }
  for (const blockStatus of [undefined, 'ATTEMPT_NOT_AUTHORIZED', 'RECONCILIATION_REQUIRED', 'ATTEMPT_UNCONFIRMED']) {
    assert.equal(failedScopeDisposition({...preWrite, blockRequested: true, blockStatus}), 'RECONCILIATION_REQUIRED');
  }
});

test('does not request a close after Publisher was called or its invocation is uncertain', () => {
  const attempt = checkStartedAttempt(start);
  for (const writerInvoked of [true, undefined]) {
    assert.equal(failedScopeDisposition({attempt, writerInvoked}), 'RECONCILIATION_REQUIRED');
  }
});
