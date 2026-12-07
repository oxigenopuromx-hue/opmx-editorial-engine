export const SITE_MEDIA_SCHEMA = 'opmx.site-media.v1';
export const SITE_MEDIA_DESTINATIONS = Object.freeze(['OPURO', 'OPOL', 'LIBERAL', 'HORIZONTE']);
export const SITE_MEDIA_LIMITS = Object.freeze({
  assets: 8, heroBytes: 10 * 1024 * 1024, featuredBytes: 500 * 1024,
  archiveBytes: 45 * 1024 * 1024, masterBytes: 40 * 1024 * 1024,
});
export const siteMediaId = /^site_0[1-8]$/;
const sourceId = /^ti_[a-f0-9]{40}$/;
const sha256 = /^[a-f0-9]{64}$/;
const b64 = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;
const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const exact = (value, keys) => isObject(value) && Object.keys(value).sort().join(',') === keys;
const fail = code => { throw Error(code); };

export function normalizeSiteMediaMetadata(meta) {
  if (!exact(meta, 'alt,caption,credit,description,title') ||
      !Object.values(meta).every(s => typeof s === 'string' && s.length <= 1024 &&
        !/[\u0000-\u001f\u007f<>]/u.test(s)) || !meta.alt.trim()) fail('SITE_MEDIA_METADATA_INVALID');
  return {alt_text: meta.alt.trim(), title: meta.title, caption: meta.caption,
    description: meta.description, credit: meta.credit};
}

export function readSiteMediaPlan(master, destinations) {
  const plan = master?.IMAGENES?.POR_MEDIO;
  if (plan === undefined) return null;
  if (!exact(plan, 'assets,bySite,defaults,schema') || plan.schema !== SITE_MEDIA_SCHEMA ||
      !exact(plan.defaults, 'featured,hero') || plan.defaults.hero === plan.defaults.featured ||
      !Array.isArray(plan.assets) || plan.assets.length < 2 || plan.assets.length > SITE_MEDIA_LIMITS.assets ||
      !isObject(plan.bySite)) fail('SITE_MEDIA_PLAN_INVALID');
  const sites = Object.keys(plan.bySite);
  if (!sites.length || sites.some(site => !SITE_MEDIA_DESTINATIONS.includes(site)) ||
      (destinations !== undefined && (!Array.isArray(destinations) ||
        destinations.length !== sites.length || new Set(destinations).size !== sites.length ||
        destinations.some(site => !Object.hasOwn(plan.bySite, site))))) fail('SITE_MEDIA_SCOPE_MISMATCH');
  const firstSite = SITE_MEDIA_DESTINATIONS.find(site => Object.hasOwn(plan.bySite, site));
  const baseline = plan.bySite[firstSite];
  if (baseline?.hero !== plan.defaults.hero || baseline?.featured !== plan.defaults.featured) fail('SITE_MEDIA_DEFAULT_MISMATCH');
  const index = new Map();
  let totalBytes = 0;
  for (const asset of plan.assets) {
    if (!exact(asset, 'bytes,id,itemId,metadata,role,sha256') || !siteMediaId.test(asset.id ?? '') ||
        index.has(asset.id) || !sourceId.test(asset.itemId ?? '') || !sha256.test(asset.sha256 ?? '') ||
        !['hero', 'featured'].includes(asset.role) || !Number.isSafeInteger(asset.bytes) || asset.bytes < 12 ||
        asset.bytes > (asset.role === 'hero' ? SITE_MEDIA_LIMITS.heroBytes : SITE_MEDIA_LIMITS.featuredBytes))
      fail('SITE_MEDIA_ASSET_INVALID');
    normalizeSiteMediaMetadata(asset.metadata);
    index.set(asset.id, asset);
    totalBytes += asset.bytes;
  }
  const used = new Set();
  for (const site of sites) {
    const item = plan.bySite[site];
    if (!exact(item, 'derived,featured,hero') || typeof item.derived !== 'boolean' ||
        index.get(item.hero)?.role !== 'hero' || index.get(item.featured)?.role !== 'featured' ||
        (item.derived && index.get(item.hero).itemId !== index.get(item.featured).itemId)) fail('SITE_MEDIA_SITE_INVALID');
    used.add(item.hero);
    used.add(item.featured);
  }
  if (used.size !== index.size || totalBytes > SITE_MEDIA_LIMITS.archiveBytes) fail('SITE_MEDIA_ASSETS_INCOMPLETE');
  return plan;
}

export function siteMediaArchiveRole(plan, id) {
  return id === plan.defaults.hero ? 'hero' : id === plan.defaults.featured ? 'featured' : id;
}

// SOF holds the native JPEG dimensions. Header validation complements the
// Motor's full JPEG decode and visual approval, it does not replace them.
function jpegSize(bytes) {
  if (!Buffer.isBuffer(bytes) || bytes[0] !== 0xff || bytes[1] !== 0xd8) return null;
  const sof = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);
  let cursor = 2;
  while (cursor + 4 < bytes.length) {
    if (bytes[cursor++] !== 0xff) return null;
    while (cursor < bytes.length && bytes[cursor] === 0xff) cursor++;
    const marker = bytes[cursor++];
    if (marker === 0xda || marker === 0xd9 || cursor + 2 > bytes.length) return null;
    const size = bytes.readUInt16BE(cursor);
    if (size < 2 || cursor + size > bytes.length) return null;
    if (sof.has(marker)) {
      if (size < 8) return null;
      return {width: bytes.readUInt16BE(cursor + 5), height: bytes.readUInt16BE(cursor + 3)};
    }
    cursor += size;
  }
  return null;
}

export function checkSiteMediaBytes(asset, bytes) {
  const size = jpegSize(bytes);
  if (!asset || bytes.length !== asset.bytes || !size?.width || !size.height ||
      (asset.role === 'featured' && (size.width !== 1200 || size.height !== 630))) fail('SITE_MEDIA_JPEG_INVALID');
}

export function decodeSiteMediaBundle(bundle, plan) {
  if (!plan) {
    if (bundle !== undefined) fail('SITE_MEDIA_BUNDLE_WITHOUT_PLAN');
    return [];
  }
  const expected = plan.assets.filter(asset => siteMediaArchiveRole(plan, asset.id) === asset.id);
  if (!exact(bundle, 'files,schema') || bundle.schema !== SITE_MEDIA_SCHEMA ||
      !Array.isArray(bundle.files) || bundle.files.length !== expected.length) fail('SITE_MEDIA_BUNDLE_INVALID');
  const seen = new Set();
  return bundle.files.map(row => {
    if (!exact(row, 'base64,id') || seen.has(row.id)) fail('SITE_MEDIA_FILE_INVALID');
    const asset = expected.find(a => a.id === row.id);
    if (!asset || typeof row.base64 !== 'string' ||
        row.base64.length !== Math.ceil(asset.bytes / 3) * 4 || !b64.test(row.base64)) fail('SITE_MEDIA_FILE_INVALID');
    const buffer = Buffer.from(row.base64, 'base64');
    if (buffer.toString('base64') !== row.base64) fail('SITE_MEDIA_FILE_INVALID');
    seen.add(row.id);
    checkSiteMediaBytes(asset, buffer);
    return {asset, buffer};
  });
}

export function siteMediaImageMetadata(plan) {
  const output = {};
  for (const [site, roles] of Object.entries(plan.bySite)) {
    for (const role of ['hero', 'featured']) {
      const asset = plan.assets.find(item => item.id === roles[role]);
      output[`${role}_${site.toLowerCase()}`] = normalizeSiteMediaMetadata(asset.metadata);
    }
  }
  return output;
}

export function formatSiteMediaReport(report, destinations) {
  if (!isObject(report) || !Array.isArray(destinations)) return '';
  const lines = [];
  for (const site of destinations) {
    const info = report[site];
    if (!SITE_MEDIA_DESTINATIONS.includes(site) ||
        !exact(info, 'derived,featuredAttachment,featuredSource,heroAttachment,heroSource') ||
        typeof info.derived !== 'boolean' || !sourceId.test(info.heroSource ?? '') ||
        !sourceId.test(info.featuredSource ?? '') ||
        [info.heroAttachment, info.featuredAttachment].some(id => !Number.isSafeInteger(id) || id < 1)) continue;
    lines.push(`${site} · Hero #${info.heroAttachment} (foto …${info.heroSource.slice(-8)}) · Destacada #${info.featuredAttachment} (foto …${info.featuredSource.slice(-8)}${info.derived ? ', generada de la Hero' : ''})`);
  }
  return lines.length ? '\n\nImágenes verificadas por medio\n' + lines.join('\n') : '';
}
