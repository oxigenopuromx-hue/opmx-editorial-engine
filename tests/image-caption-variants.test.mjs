import test from 'node:test';
import assert from 'node:assert/strict';
import {parseSiteImageCaption, selectSiteImageRoles} from '../tools/editorial/site-image-roles.mjs';

const sites=['OPURO','OPOL','LIBERAL','HORIZONTE'];
for (const site of [...sites,'TODOS']) {
  for (const [role, type] of [['Hero','HERO'],['Destacada','FEATURED'],['Thumbnail','FEATURED'],['Featured','FEATURED']]) {
    for (const prefix of ['', '/']) {
      for (const separator of [',',' ',':',';',' , ','\t']) {
        const line=prefix+role+separator+site.toLowerCase();
        test(line,()=>{
          const caption=line+'\r\nFoto: crédito original.';
          assert.deepEqual(parseSiteImageCaption(caption),{role:type,label:line,caption:'Foto: crédito original.',destinations:[site]});
        });
      }
    }
  }
}
for(const [line,expected] of [
 ['Hero,OPURO,OPOL',['OPURO','OPOL']], ['/hero OPURO, OPOL HORIZONTE',['OPURO','OPOL','HORIZONTE']],
 ['Hero: OPURO; LIBERAL',['OPURO','LIBERAL']], ['/hero, OPURO, OPOL:', ['OPURO','OPOL']],
]) test(line,()=>assert.deepEqual(parseSiteImageCaption(line).destinations,expected));
for(const line of ['Hero: una noticia','Hero de la película','Destacada por sus logros','Foto de héroes','Imagen\n/hero OPURO','Hero: evento en OPOL']) {
 test('leyenda '+line,()=>assert.deepEqual(parseSiteImageCaption(line),{role:null,label:null,caption:line,destinations:null}));
}
for(const line of ['/hero MEXICO','Hero,UNKNOWN','Hero,','Hero,OPURO,','/hero,OPURO,,OPOL','Hero,OPOL,OPOL','Hero,TODOS,OPURO','/hero OPURO publicar','Hero OPOL MAL','Hero,OPURO; ;OPOL','/hero OPOL:OPURO']) {
 test('rechazo '+line,()=>assert.throws(()=>parseSiteImageCaption(line),/IMAGE_DESTINATIONS_INVALID/));
}
const image=(id,caption)=>({id,width:1600,height:1200,caption});
const incident=[image('photo4','/hero OPURO'),image('photo5','/hero OPOL'),image('photo6','/hero HORIZONTE'),image('photo7','Crédito original')];
test('Los Cabos y Pueblo Yaqui: separación exacta de tres fotos',()=>{
 const result=selectSiteImageRoles(incident,['OPURO','OPOL','HORIZONTE']);
 assert.equal(result.scoped,true);
 for(const [i,site] of ['OPURO','OPOL','HORIZONTE'].entries()){
   assert.equal(result.bySite[site].hero.id,'photo'+(i+4));
   assert.equal(result.bySite[site].featured.id,'photo'+(i+4));
   assert.equal(result.bySite[site].featured.width,1200);
   assert.equal(result.bySite[site].featured.height,630);
 }
 assert.deepEqual(result.interiors,[{id:'photo7',caption:'Crédito original'}]);
});
test('destacada explícita multimedio; exacta prevalece sobre TODOS',()=>{
 const result=selectSiteImageRoles([image('all','Hero,TODOS'),image('a','/hero,OPURO'),image('b','/destacada OPOL'),image('d','/featured: HORIZONTE')],sites);
 assert.equal(result.bySite.OPURO.hero.id,'a');
 assert.equal(result.bySite.OPOL.hero.id,'all');
 assert.equal(result.bySite.OPOL.featured.id,'b');
 assert.equal(result.bySite.HORIZONTE.featured.id,'d');
});
test('no se amplían destinos de publicación',()=>{
 assert.deepEqual(Object.keys(selectSiteImageRoles(incident,['OPOL']).bySite),['OPOL']);
});
test('rechazar ambigüedad por igual prioridad',()=>{
 assert.throws(()=>selectSiteImageRoles([image('a','/hero,OPURO'),image('b','Hero OPURO')],['OPURO']),/IMAGE_ROLE_CONFLICT:OPURO:HERO/);
});
test('respeta rol global y crédito',()=>{
 const result=selectSiteImageRoles([image('a','/hero\nCrédito A'),image('b','/destacada\nCrédito B')],['OPOL']);
 assert.equal(result.scoped,false);
 assert.equal(result.hero.id,'a');assert.equal(result.featured.id,'b');
});
test('no sustituye foto reservada por foto de otro medio',()=>{
 assert.throws(()=>selectSiteImageRoles([image('a','/hero OPOL')],['OPURO']),/IMAGE_HERO_REQUIRED:OPURO/);
});
test('sin roles: primera foto; conserva interiores',()=>{
 const result=selectSiteImageRoles([image('a','Fotografía'),image('b','Interior')],['OPOL']);
 assert.equal(result.scoped,false);assert.equal(result.hero.id,'a');assert.equal(result.featured.id,'a');
 assert.deepEqual(result.interiors,[{id:'b',caption:'Interior'}]);
});

import {prepareSiteMediaDelivery} from '../tools/editorial/site-media-delivery.mjs';
import {readSiteMediaPlan, decodeSiteMediaBundle} from '../tools/editorial/site-media-contract.mjs';
test('contrato de entrega: misma asignación y SHA con las tres variantes',()=>{
 const images=['/hero OPURO','/Hero,OPOL','Hero,HORIZONTE'].map((caption,i)=>image('ti_'+String(i+1).repeat(40),caption));
 // SOF sintético para probar el contrato de cabeceras; no es una foto
 // decodificable. La comprobación visual real pertenece al pipeline previo.
 const header=(w,h)=>{
  const b=Buffer.from([255,216,255,192,0,8,8,0,0,0,0,1,255,217]);
  b.writeUInt16BE(h,7);b.writeUInt16BE(w,9);return b;
 };
 const metadata={alt:'Foto de prueba',title:'',caption:'',credit:'Crédito',description:''};
 const dests=['OPURO','OPOL','HORIZONTE'];
 const prepared=images.flatMap(x=>['hero','featured'].map(role=>({itemId:x.id,role,bytes:role==='hero'?header(1600,1200):header(1200,630),metadata})));
 const input={master:{IMAGENES:{}},images,policy:{authorized:true,mode:'PUBLISH',destinations:dests},prepared};
 const result=prepareSiteMediaDelivery(input), plan=readSiteMediaPlan(result.master,dests);
 assert.equal(plan.assets.length,6);assert.equal(decodeSiteMediaBundle(result.master.MEDIA_POR_MEDIO,plan).length,4);
 for(const [i,site] of dests.entries())for(const role of ['hero','featured']){
   assert.equal(plan.assets.find(a=>a.id===plan.bySite[site][role]).itemId,images[i].id);
 }
 assert.deepEqual(input.master,{IMAGENES:{}});
});
