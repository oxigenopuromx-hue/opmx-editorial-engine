import {createHash} from 'node:crypto';
import {selectSiteImageRoles} from './site-image-roles.mjs';
import {
  SITE_MEDIA_DESTINATIONS, SITE_MEDIA_SCHEMA, SITE_MEDIA_LIMITS, checkSiteMediaBytes,
  normalizeSiteMediaMetadata, readSiteMediaPlan, siteMediaArchiveRole,
} from './site-media-contract.mjs';

// The caller supplies the final oriented/cropped JPEGs produced by the
// existing visual pipeline. One original may appear once per role.
export function prepareSiteMediaDelivery({master, images, policy, prepared} = {}) {
  if (!master || typeof master !== 'object' || Array.isArray(master) ||
      master.MEDIA_POR_MEDIO !== undefined || master.IMAGENES?.POR_MEDIO !== undefined ||
      policy?.authorized !== true || !['DRAFT', 'PUBLISH'].includes(policy.mode)) throw Error('SITE_MEDIA_DELIVERY_INVALID');
  const selection = selectSiteImageRoles(images, policy.destinations);
  if (!selection.scoped) return {selection, master};
  if (!Array.isArray(prepared)) throw Error('SITE_MEDIA_PREPARED_ASSETS_MISSING');
  const material = new Map();
  for (const item of prepared) {
    const key = `${item?.role}:${item?.itemId}`;
    if (!item || !['hero', 'featured'].includes(item.role) || !Buffer.isBuffer(item.bytes) || material.has(key))
      throw Error('SITE_MEDIA_PREPARED_ASSET_INVALID');
    material.set(key, item);
  }
  const assets = [];
  const assetByKey = new Map();
  const buffers = new Map();
  const assetFor = (role, itemId) => {
    const key = `${role}:${itemId}`;
    if (assetByKey.has(key)) return assetByKey.get(key);
    const item = material.get(key);
    if (!item) throw Error(`SITE_MEDIA_PREPARED_ASSET_MISSING:${role}:${itemId}`);
    const id = 'site_' + String(assets.length + 1).padStart(2, '0');
    const asset = {id, itemId, role, bytes: item.bytes.length,
      sha256: createHash('sha256').update(item.bytes).digest('hex'), metadata: item.metadata};
    normalizeSiteMediaMetadata(asset.metadata);
    checkSiteMediaBytes(asset, item.bytes);
    assets.push(asset);
    buffers.set(id, item.bytes);
    assetByKey.set(key, id);
    return id;
  };
  const bySite = {};
  for (const dest of SITE_MEDIA_DESTINATIONS.filter(site => Object.hasOwn(selection.bySite, site))) {
    const roles = selection.bySite[dest];
    bySite[dest] = {hero: assetFor('hero', roles.hero.id), featured: assetFor('featured', roles.featured.id),
      derived: roles.featured.method === 'DERIVE_FROM_HERO'};
  }
  const {hero, featured} = bySite[Object.keys(bySite)[0]];
  const plan = {schema: SITE_MEDIA_SCHEMA, defaults: {hero, featured}, assets, bySite};
  const result = JSON.parse(JSON.stringify(master));
  result.IMAGENES = {...result.IMAGENES, POR_MEDIO: plan};
  readSiteMediaPlan(result, policy.destinations);

  // Supply the existing native attachment fields with the baseline pair.
  // The optional JSON bundle contains the other distinct prepared images.
  const heroMeta = assets.find(a => a.id === hero).metadata;
  const featuredMeta = assets.find(a => a.id === featured).metadata;
  for (const [field, alt, extra] of [
    ['HERO_OPURO', heroMeta.alt, {TITULO_IMAGEN: heroMeta.title, LEYENDA: heroMeta.caption,
      CREDITO: heroMeta.credit, DESCRIPCION: heroMeta.description}],
    ['DESTACADA_OPURO', featuredMeta.alt, {}],
    ['DESTACADA_OPOL', featuredMeta.alt, {}],
  ]) {
    result.IMAGENES[field] = {...result.IMAGENES[field], ...extra, ALT: alt, URL: `{{OPMX:${field}}}`};
  }
  result.MEDIA_POR_MEDIO = {schema: SITE_MEDIA_SCHEMA, files: assets
    .filter(asset => siteMediaArchiveRole(plan, asset.id) === asset.id)
    .map(asset => ({id: asset.id, base64: buffers.get(asset.id).toString('base64')}))};
  if (Buffer.byteLength(JSON.stringify(result)) > SITE_MEDIA_LIMITS.masterBytes) throw Error('SITE_MEDIA_MASTER_TOO_LARGE');
  return {selection, master: result, heroBytes: buffers.get(hero), featuredBytes: buffers.get(featured)};
}
