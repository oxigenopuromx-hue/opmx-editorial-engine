import assert from 'node:assert/strict';
import test from 'node:test';
import {selectImageRoles} from '../tools/editorial/image-roles.mjs';
import {parseSiteImageCaption, selectSiteImageRoles} from '../tools/editorial/site-image-roles.mjs';
import {prepareSiteMediaDelivery} from '../tools/editorial/site-media-delivery.mjs';
import {buildSiteMediaMotorPrompt} from '../tools/editorial/site-media-motor-prompt.mjs';
import {decodeSiteMediaBundle, readSiteMediaPlan, formatSiteMediaReport} from '../tools/editorial/site-media-contract.mjs';

const sites = ['OPURO', 'OPOL', 'LIBERAL', 'HORIZONTE'];
const id = n => 'ti_' + n.toString(16).padStart(40, '0');
const photo = (n, caption = '') => ({id: id(n), width: 1400, height: 900, caption});
const policy = {authorized: true, mode: 'PUBLISH', destinations: sites};
// Minimal SOF fixture to test the JPEG header validator. The workflow
// integration exercises fully decodable JPEGs.
function frame(width, height, color) {
  return Buffer.from([255,216,255,192,0,11,8,height>>8,height&255,width>>8,width&255,1,1,17,0,255,217,color]);
}
const asset = (i, role) => ({itemId: id(i), role,
  bytes: role === 'hero' ? frame(1400, 900, i) : frame(1200, 630, i),
  metadata: {alt: 'Foto ' + i, title: '', caption: '', credit: '', description: ''}});
const original = {TEXTO_EDITORIAL: {PARRAFOS: ['Texto literal completo.']}, GUTENBERG_FINAL: 'contenido', SEO: {SLUG: 'prueba'}};

test('the Motor change preserves the complete existing prompt and pins the scoped instructions', () => {
  const line = 'IMÁGENES #62 — PRIORIDAD PARA CREATE: usa docs/MOTOR_IMAGES_V1.md. UPDATE mantiene su protocolo vigente.';
  const originalPrompt = `Antes\n\n${line}\n\nDespués`;
  const commit = 'a'.repeat(40);
  const revised = buildSiteMediaMotorPrompt(originalPrompt, commit);
  const addition = revised.slice(revised.indexOf('IMÁGENES POR MEDIO'), revised.indexOf(line));
  assert.ok(addition.includes(`oxigenopuromx-hue/opmx-editorial-engine@${commit}`));
  assert.equal(revised.replace(addition, ''), originalPrompt);
  assert.throws(() => buildSiteMediaMotorPrompt(revised, commit), /BASE_UNCONFIRMED/);
  assert.throws(() => buildSiteMediaMotorPrompt('otra base', commit), /BASE_UNCONFIRMED/);
});

test('the existing role selection is identical for unlabelled and legacy packages', () => {
  for (const photos of [[], [photo(1)], [photo(1),photo(2,'Destacada')],
    [photo(1),photo(2,'Hero'),photo(3,'Thumbnail')]]) {
    assert.deepEqual(selectSiteImageRoles(photos, sites), {scoped:false, ...selectImageRoles(photos)});
  }
  assert.deepEqual(prepareSiteMediaDelivery({master:original,images:[photo(1)],policy}).master, original);
});

test('general images can be overridden and a photo can be named for several media', () => {
  const photos = [photo(1,'Hero,TODOS'),photo(2,'Hero, OPURO, OPOL\nPie'),photo(3,'Destacada,OPOL'),photo(4)];
  const r = selectSiteImageRoles(photos, sites);
  assert.equal(r.bySite.OPURO.hero.id, id(2));
  assert.equal(r.bySite.OPURO.featured.method, 'DERIVE_FROM_HERO');
  assert.equal(r.bySite.OPOL.featured.id, id(3));
  assert.equal(r.bySite.LIBERAL.hero.id, id(1));
  assert.equal(r.bySite.HORIZONTE.featured.id, id(1));
  assert.deepEqual(r.interiors, [{id:id(4),caption:''}]);
  assert.equal(parseSiteImageCaption('Hero, OPURO\nPie').caption, 'Pie');
  assert.equal(parseSiteImageCaption('Hero: panorama de la ciudad').role, null);
});

test('a scoped photo stays inside its site scope, also in the presence of uncovered sites', () => {
  const photos = [photo(1,'Hero,OPOL'),photo(2,'Destacada,OPOL'),photo(3),photo(4,'Foto en el interior')];
  const r = selectSiteImageRoles(photos, ['OPURO','HORIZONTE']);
  assert.equal(r.bySite.OPURO.hero.id,id(3));
  assert.deepEqual(r.interiors,[{id:id(4),caption:'Foto en el interior'}]);
  assert.throws(() => selectSiteImageRoles(photos.slice(0,2),['OPURO']),/IMAGE_HERO_REQUIRED:OPURO/);
});

test('invalid labels and ambiguous roles do not change the destination or select an arbitrary image', () => {
  for (const label of ['Hero,','Hero,DESCONOCIDO','Hero,TODOS,OPOL','Destacada,OPOL,OPOL'])
    assert.throws(() => parseSiteImageCaption(label),/IMAGE_DESTINATIONS_INVALID/);
  assert.throws(() => selectSiteImageRoles([photo(1,'Hero,OPOL'),photo(2,'Hero,OPOL,OPURO')],sites),/IMAGE_ROLE_CONFLICT:OPOL:HERO/);
  assert.throws(() => selectSiteImageRoles([photo(1)],['OPOL','OPOL']),/IMAGE_SITE_SCOPE_INVALID/);
});

test('supports eight photos, four derived pairs and one distinct attachment pair shared by all', () => {
  for (const mode of ['eight','derived','shared']) {
    const photos = [];
    const prepared = [];
    for (const [index, site] of (mode === 'shared' ? ['TODOS'] : sites).entries()) {
      const n = index*2+1;
      photos.push(photo(n,'Hero,'+site));
      prepared.push(asset(n,'hero'));
      if (mode !== 'derived') { photos.push(photo(n+1,'Destacada,'+site)); prepared.push(asset(n+1,'featured')); }
      else prepared.push(asset(n,'featured'));
    }
    const out = prepareSiteMediaDelivery({master:original,images:photos,policy,prepared});
    const plan = readSiteMediaPlan(out.master,sites);
    assert.equal(plan.assets.length,mode === 'shared' ? 2 : 8);
    assert.equal(decodeSiteMediaBundle(out.master.MEDIA_POR_MEDIO,plan).length,plan.assets.length-2);
    assert.deepEqual(out.master.TEXTO_EDITORIAL,original.TEXTO_EDITORIAL);
    assert.equal(out.master.GUTENBERG_FINAL,original.GUTENBERG_FINAL);
    assert.equal(plan.bySite.OPOL.derived,mode === 'derived');
    if (mode !== 'shared') assert.notEqual(plan.bySite.OPOL.hero,plan.bySite.OPURO.hero);
    assert.throws(() => readSiteMediaPlan(out.master,['OPURO']),/SITE_MEDIA_SCOPE_MISMATCH/);
  }
});

test('checks the prepared dimensions and the exact attachment bundle', () => {
  const images = [photo(1,'Hero,TODOS'),photo(2,'Destacada,OPOL')];
  const prepared = [asset(1,'hero'),asset(1,'featured'),asset(2,'featured')];
  const build = assets => prepareSiteMediaDelivery({master:original,images,policy,prepared:assets});
  assert.throws(() => build(prepared.slice(0,2)),/SITE_MEDIA_PREPARED_ASSET_MISSING/);
  assert.throws(() => build([...prepared.slice(0,2),{...prepared[2],bytes:frame(1201,630,2)}]),/SITE_MEDIA_JPEG_INVALID/);
  const out = build(prepared), plan = readSiteMediaPlan(out.master);
  assert.throws(() => decodeSiteMediaBundle({...out.master.MEDIA_POR_MEDIO,files:[]},plan),/SITE_MEDIA_BUNDLE_INVALID/);
  assert.throws(() => decodeSiteMediaBundle(out.master.MEDIA_POR_MEDIO,null),/SITE_MEDIA_BUNDLE_WITHOUT_PLAN/);
});

test('report uses the original image IDs only for destinations with native attachment evidence', () => {
  const good={heroAttachment:11,featuredAttachment:12,heroSource:id(1),featuredSource:id(1),derived:true};
  const report=formatSiteMediaReport({OPURO:good,OPOL:{...good,featuredAttachment:null},HORIZONTE:good},['OPURO','OPOL']);
  assert.match(report,/OPURO.*Hero #11.*Destacada #12.*generada de la Hero/);
  assert.doesNotMatch(report,/OPOL|HORIZONTE/);
  assert.equal(formatSiteMediaReport(null,sites),'');
});
