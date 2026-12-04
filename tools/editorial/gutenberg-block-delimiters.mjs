const sourceListOpener = '<!-- wp:list  -->';
const wordpressListOpener = '<!-- wp:list -->';

export function normalizeGutenbergListOpeners(body) {
  if (typeof body !== 'string') throw new TypeError('Cuerpo Gutenberg inválido');
  return body.replaceAll(sourceListOpener, wordpressListOpener);
}

export function matchesGutenbergListReadback(actual, expected) {
  return typeof actual === 'string' && typeof expected === 'string' &&
    (actual === expected || actual === normalizeGutenbergListOpeners(expected));
}

// Call only after the authenticated selector has established CREATE EDITORIAL.
export function canonicalizeEditorialMasterListDelimiters(master) {
  if (!master || typeof master !== 'object' || Array.isArray(master)) {
    throw new TypeError('MASTER editorial inválido');
  }
  return {
    ...master,
    GUTENBERG_FINAL: normalizeGutenbergListOpeners(master.GUTENBERG_FINAL),
    GUTENBERG_ENRIQUECIDO_FINAL: normalizeGutenbergListOpeners(master.GUTENBERG_ENRIQUECIDO_FINAL),
  };
}
