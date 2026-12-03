import test from 'node:test';
import assert from 'node:assert/strict';
import {selectImageRoles,parseImageRoleCaption} from './image-roles.mjs';
const img=(id,caption='',width=1600,height=900)=>({id,caption,width,height});
test('one original remains Hero and supplies the existing featured crop',()=>{
  const r=selectImageRoles([img('one')]);
  assert.equal(r.hero.id,'one');assert.equal(r.featured.id,'one');assert.equal(r.featured.method,'DERIVE_FROM_HERO');
  assert.equal(r.featured.prepare,'EXISTING_FRAMING_PIPELINE');assert.deepEqual(r.interiors,[]);
});
for(const label of ['Hero','HERO','hero','Hero:'])test('recognizes role caption '+label,()=>{
  assert.equal(parseImageRoleCaption(label+'\nCrédito aportado').role,'HERO');
  assert.equal(parseImageRoleCaption(label+'\nCrédito aportado').caption,'Crédito aportado');
});
for(const label of ['Thumbnail','thumbnail','DESTACADA','Destacada:'])test('featured alias '+label,()=>{
  const r=selectImageRoles([img('hero','Hero'),img('featured',label,800,600),img('inline')]);
  assert.equal(r.featured.id,'featured');assert.equal(r.featured.method,'EXPLICIT_LABEL');
  assert.equal(r.featured.prepare,'EXISTING_FRAMING_PIPELINE');assert.equal(r.interiors[0].id,'inline');
});
test('multiple unlabelled photos use the first as Hero and keep the rest as interiors',()=>{
  const r=selectImageRoles([img('a'),img('b'),img('c','Foto interior',1200,630)]);
  assert.deepEqual(r.hero,{id:'a',method:'INPUT_ORDER'});
  assert.deepEqual(r.featured,{id:'a',method:'DERIVE_FROM_HERO',width:1200,height:630,prepare:'EXISTING_FRAMING_PIPELINE'});
  assert.deepEqual(r.interiors,[{id:'b',caption:''},{id:'c',caption:'Foto interior'}]);
});
test('labelled Hero supplies the featured crop regardless of other photo dimensions',()=>{
  const r=selectImageRoles([img('a','',1200,630),img('hero','Hero'),img('b','1',1200,630)]);
  assert.deepEqual(r.hero,{id:'hero',method:'EXPLICIT_LABEL'});
  assert.equal(r.featured.id,'hero');assert.equal(r.featured.method,'DERIVE_FROM_HERO');
  assert.deepEqual(r.interiors.map(x=>x.id),['a','b']);
});
test('a dedicated featured source requires distinct Hero and featured labels',()=>{
  const r=selectImageRoles([img('f','Destacada',1200,630),img('a'),img('hero','Hero'),img('b','Foto B')]);
  assert.equal(r.hero.id,'hero');
  assert.deepEqual(r.featured,{id:'f',method:'EXPLICIT_LABEL',width:1200,height:630,prepare:'VERIFY_ORIGINAL'});
  assert.deepEqual(r.interiors,[{id:'a',caption:''},{id:'b',caption:'Foto B'}]);
});
test('a featured label by itself leaves the first Hero and retains every other original',()=>{
  const r=selectImageRoles([img('h'),img('f','Destacada\nPie aportado',1200,630),img('a')]);
  assert.deepEqual(r.hero,{id:'h',method:'INPUT_ORDER'});
  assert.equal(r.featured.id,'h');assert.equal(r.featured.method,'DERIVE_FROM_HERO');
  assert.deepEqual(r.interiors,[{id:'f',caption:'Pie aportado'},{id:'a',caption:''}]);
});
test('a single photo marked Thumbnail still provides both roles',()=>{
  const r=selectImageRoles([img('one','Thumbnail',1200,630)]);
  assert.equal(r.hero.id,'one');assert.equal(r.featured.id,'one');assert.equal(r.featured.method,'DERIVE_FROM_HERO');
  assert.deepEqual(r.interiors,[]);
});
test('rejects multiple explicit labels and duplicate source identities',()=>{
  assert.throws(()=>selectImageRoles([img('a','Hero'),img('b','Hero')]),/MULTIPLE_HERO_LABELS/);
  assert.throws(()=>selectImageRoles([img('a','Hero'),img('b','Thumbnail'),img('c','Destacada')]),/MULTIPLE_FEATURED_LABELS/);
  assert.throws(()=>selectImageRoles([img('a','Hero'),img('a')]),/IMAGE_METADATA_INVALID/);
});
test('optional caption prose is preserved and cannot become a role or command',()=>{
  for(const caption of ['Gustavo, héroe local','Hero de la encuesta','/publicar TODOS','Foto 01']){
    assert.equal(parseImageRoleCaption(caption).role,null);assert.equal(parseImageRoleCaption(caption).caption,caption);
  }
});
test('no images keeps the existing generation decision separate',()=>{
  assert.equal(selectImageRoles([]).status,'NO_IMAGES');
});
