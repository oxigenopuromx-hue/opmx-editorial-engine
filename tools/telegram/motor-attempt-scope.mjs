const packageId = /^tg_[a-f0-9]{40}$/;
const eventId = /^evt_[a-f0-9]{48}$/;
const isRevision = value => Number.isSafeInteger(value) && value >= 1 && value <= 4294967295;

const scopeFields = new Set([
  'package.status', 'package.state', 'package.package_id', 'package.revision',
  'policy.authorized', 'policy.mode', 'policy.policy', 'policy.destination',
  'policy.destinations', 'policy.content_mode', 'request_id', 'request.destino',
  'confirmed_correction', 'confirmed_correction.action', 'confirmed_correction.destination',
  'confirmed_correction.content_mode', 'confirmed_correction.preview_hash',
  'confirmed_correction.posts', 'decision.status', 'decision.package_id', 'decision.revision',
  'publisher_scope.status', 'publisher_scope.package_id', 'publisher_scope.revision',
  'publisher_scope.request_id', 'publisher_scope.policy', 'publisher_scope.destination',
  'publisher_scope.destinations', 'files.destino', 'literal_profile.status',
  'literal_profile.package_id', 'literal_profile.revision', 'literal_profile.request_id',
  'literal_profile.destination', 'literal_profile.mode', 'scope_validator',
]);

const codes = {
  missing: 'ATTEMPT_SCOPE_FIELD_MISSING',
  invalid: 'ATTEMPT_SCOPE_FIELD_INVALID',
  mismatch: 'ATTEMPT_SCOPE_FIELD_MISMATCH',
  unconfirmed: 'ATTEMPT_SCOPE_UNCONFIRMED',
};

export function scopeFailure(field, reason) {
  if (!scopeFields.has(field) || !Object.hasOwn(codes, reason)) {
    throw new Error('INVALID_MOTOR_SCOPE_DIAGNOSTIC');
  }
  return {code: codes[reason], field};
}

function checkField(failures, field, actual, valid, expected) {
  if (actual === undefined || actual === null || actual === '') {
    failures.push({code: codes.missing, field});
  } else if (!valid(actual)) {
    failures.push({code: codes.invalid, field});
  } else if (expected !== undefined && actual !== expected) {
    failures.push({code: codes.mismatch, field});
  }
}

// All inputs are projections of direct Guard data. Only the caller keeps the
// capability itself. The launch receipt does not echo the editorial scope.
export function checkStartedAttempt({expected, request, receipt, capability} = {}) {
  const failures = [];
  checkField(failures, 'ready.package_id', expected?.package_id, value => typeof value === 'string' && packageId.test(value));
  checkField(failures, 'ready.revision', expected?.revision, isRevision);
  checkField(failures, 'ready.event_id', expected?.event_id, value => typeof value === 'string' && eventId.test(value));
  checkField(failures, 'start_request.package_id', request?.package_id, value => typeof value === 'string' && packageId.test(value), expected?.package_id);
  checkField(failures, 'start_request.revision', request?.revision, isRevision, expected?.revision);
  checkField(failures, 'start_receipt.status', receipt?.status, value => typeof value === 'string', 'ATTEMPT_STARTED');
  checkField(failures, 'start_receipt.event_id', receipt?.event_id, value => typeof value === 'string' && eventId.test(value), expected?.event_id);
  if (capability !== 'valid') {
    failures.push({code: capability === 'missing' || capability === undefined ? codes.missing : codes.invalid, field: 'start_receipt.attempt_token'});
  }
  const ok = failures.length === 0;
  return {ok, failures, blockScope: ok ? {package_id: request.package_id, revision: request.revision, event_id: receipt.event_id} : null};
}

// A missing close response leaves the write fence uncertain. Callers must not
// call the writer or repeat a close when they have already sent that request.
export function failedScopeDisposition({attempt, writerInvoked, blockRequested = false, blockStatus} = {}) {
  if (writerInvoked !== false || attempt?.ok !== true || !attempt.blockScope) {
    return 'RECONCILIATION_REQUIRED';
  }
  if (!blockRequested) return 'BLOCK_ONCE';
  return ['ATTEMPT_BLOCKED', 'BLOCKED_REPLAY'].includes(blockStatus)
    ? 'BLOCKED_CONFIRMED' : 'RECONCILIATION_REQUIRED';
}
