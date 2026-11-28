import test from 'node:test';
import assert from 'node:assert/strict';
import {buildManualLiteralDelivery,resolveManualSelection,validateManualMaster,manualContext} from './manual-delivery.mjs';
const title='Título completo original: cifras 12 & 34',subtitle='Subtítulo original.',paragraphs=['Primer párrafo íntegro.','Segundo párrafo sin cambios.'];
const sourceText=[title,subtitle,...paragraphs].join('\n\n');
const options={baseMaster:{SEO:{SLUG:'prueba-manual'}},requestId:'manual_literal_fixture_56',title,subtitle,paragraphs,sourceText};
test('manual literal preserves originals and defaults without Telegram identities',()=>{
 const r=buildManualLiteralDelivery(options);assert.deepEqual(r.destinos,['OPURO','OPOL']);assert.equal(r.destino,'AMBOS');assert.equal(r.master.CONTROL_EDITORIAL.LITERAL,undefined);assert.equal(r.master.TEXTO_EDITORIAL.TITULO,title);assert.equal(r.texto_literal,sourceText);assert.equal(options.baseMaster.TEXTO_EDITORIAL,undefined);
 const context=manualContext({requestId:r.requestId,destination:r.destino,mode:'LITERAL',sourceText});assert.equal(validateManualMaster(r.master,{requestId:r.requestId,context}).ok,true);
});
test('four destinations retain explicit selections and original request IDs',()=>{
 for(let mask=1;mask<16;mask++){const sites=['OPURO','OPOL','LIBERAL','HORIZONTE'].filter((_,i)=>mask&(1<<i)),r=buildManualLiteralDelivery({...options,destinos:sites});assert.deepEqual(r.destinos,sites);assert.equal(r.requestId,options.requestId);}
 assert.throws(()=>resolveManualSelection({destinos:['HORIZONTE'],destino:'AMBOS'}));assert.throws(()=>resolveManualSelection({destinos:[]}));
});
test('omitted or altered text and foreign Telegram scope are rejected',()=>{
 for(const changes of [{paragraphs:paragraphs.slice(1)},{title:title+' cambiado'},{sourceText:sourceText+'\n\nTexto omitido.'},{requestId:'tg_'+'a'.repeat(64)},{baseMaster:{CONTROL_EDITORIAL:{LITERAL:{PACKAGE_ID:'tg_fixture'}}}}])assert.throws(()=>buildManualLiteralDelivery({...options,...changes}));
});
test('technical title/subtitle limits block without truncation',()=>{
 const t='x'.repeat(2049),s='s'.repeat(501);assert.throws(()=>buildManualLiteralDelivery({...options,title:t,sourceText:[t,subtitle,...paragraphs].join('\n\n')}));assert.throws(()=>buildManualLiteralDelivery({...options,subtitle:s,sourceText:[title,s,...paragraphs].join('\n\n')}));
});
