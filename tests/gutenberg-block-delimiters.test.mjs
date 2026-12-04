import assert from 'node:assert/strict';
import test from 'node:test';
import { canonicalizeEditorialMasterListDelimiters, matchesGutenbergListReadback, normalizeGutenbergListOpeners } from '../tools/editorial/gutenberg-block-delimiters.mjs';

const approved = '<!-- wp:list  --><ul><!-- wp:list-item --><li>Verificado</li><!-- /wp:list-item --></ul><!-- /wp:list -->';
const saved = approved.replace('wp:list  -->', 'wp:list -->');

test('normalizes both Gutenberg fields and preserves all other MASTER data', () => {
  const original = Object.freeze({ GUTENBERG_FINAL:approved, GUTENBERG_ENRIQUECIDO_FINAL:approved + approved, HTML_FINAL:'HTML original', TEXTO_EDITORIAL:{ EN_BREVE:['Verificado'] } });
  const canonical = canonicalizeEditorialMasterListDelimiters(original);
  assert.deepEqual(canonical, { ...original, GUTENBERG_FINAL:saved, GUTENBERG_ENRIQUECIDO_FINAL:saved + saved });
  assert.equal(canonical.TEXTO_EDITORIAL, original.TEXTO_EDITORIAL);
  assert.deepEqual(canonicalizeEditorialMasterListDelimiters(canonical), canonical);
  assert.throws(() => canonicalizeEditorialMasterListDelimiters({ GUTENBERG_FINAL: approved }), TypeError);
});

test('allows exactly the observed WordPress serialization in the expected body', () => {
  assert.equal(matchesGutenbergListReadback(approved, approved), true);
  assert.equal(matchesGutenbergListReadback(saved, approved), true);
  assert.equal(matchesGutenbergListReadback(approved, saved), false);
  assert.equal(matchesGutenbergListReadback(null, null), false);
  for (const change of [
    saved + ' ', saved.replace('Verificado','Otro texto'), saved.replace('<ul>','<ol>'),
    saved.replace('wp:list -->','wp:list   -->'),
    saved.replace('wp:list -->','wp:list {"ordered":true} -->'),
    saved.replace('/wp:list -->','/wp:list  -->'),
    saved.replace('wp:list-item -->','wp:list-item  -->'),
  ]) assert.equal(matchesGutenbergListReadback(change, approved), false);
  assert.equal(normalizeGutenbergListOpeners('Texto visible  intacto'), 'Texto visible  intacto');
});
