const LITERAL_SEO_DESCRIPTION_MAX = 160;

export function buildLiteralSeoDescription({ title, subtitle, paragraphs } = {}) {
  const texts = [subtitle, ...(Array.isArray(paragraphs) ? paragraphs : []), title];
  const source = texts.find(value => typeof value === 'string' && value.trim());
  if (!source) throw new Error('LITERAL_SEO_SOURCE_REQUIRED');

  const description = source.replace(/\s+/gu, ' ').trim();
  const chars = Array.from(description);
  if (chars.length <= LITERAL_SEO_DESCRIPTION_MAX) return description;
  const prefix = chars.slice(0, LITERAL_SEO_DESCRIPTION_MAX).join('');
  if (chars[LITERAL_SEO_DESCRIPTION_MAX] === ' ') return prefix;
  const boundary = prefix.lastIndexOf(' ');
  return boundary > 0 ? prefix.slice(0, boundary) : prefix;
}
