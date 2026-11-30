import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {buildTelegramFileArguments} from './publisher-file-arguments.mjs';
import {resolveVersionedDestinations} from './guard-recovery-candidate/versioned-destinations.mjs';

const packageId='tg_'+'1'.repeat(40),revision=20;
const request=(destination,rev=revision)=>'tg_'+createHash('sha256').update(packageId+':'+rev+':'+destination+':draft-v1').digest('hex');
const make=(overrides={})=>({operation:'validar_archivos_opmx',packageId,revision,requestId:request('OPURO'),policy:{authorized:true,mode:'PUBLISH',content_mode:'LITERAL',destination:'OPURO',policy:'publish-ambos-v4',destinations:['OPURO']},masterFile:'/fixture/master.json',hero:'/fixture/hero.jpg',featured:'/fixture/featured.jpg',...overrides});

test('literal Telegram never emits form-only controls, while preserving original identity',()=>{
 const x=buildTelegramFileArguments(make());
 assert.deepEqual(Object.keys(x).sort(),['destacada','destino','hero','master_file','request_id']);
 assert.equal(x.request_id,request('OPURO'));assert.equal(x.destino,'OPURO');
 for(const mode of ['LITERAL','EDITORIAL'])assert.equal(buildTelegramFileArguments(make({policy:{...make().policy,content_mode:mode}})).modo_contenido,undefined);
});
test('all 15 four-site selections preserve authenticated destination and canonical request',()=>{
 const labels=['OPURO','OPOL','AMBOS','LIBERAL','OPURO,LIBERAL','OPOL,LIBERAL','ACTIVOS','HORIZONTE','OPURO,HORIZONTE','OPOL,HORIZONTE','OPURO,OPOL,HORIZONTE','LIBERAL,HORIZONTE','OPURO,LIBERAL,HORIZONTE','OPOL,LIBERAL,HORIZONTE','TODOS'];
 for(const destination of labels){
  const policy={...make().policy,destination,destinations:resolveVersionedDestinations(destination,'publish-ambos-v4')};
  const x=buildTelegramFileArguments(make({policy,requestId:request(destination)}));
  assert.equal(x.destino,destination);assert.equal(x.request_id,request(destination));assert.equal(x.destinos,undefined);
 }
});
test('historical TODOS is not expanded using a newer registry',()=>{
 const policy={...make().policy,policy:'publish-todos-v2',destination:'TODOS',destinations:['OPURO','OPOL','LIBERAL']};
 assert.equal(buildTelegramFileArguments(make({policy,requestId:request('TODOS')})).destino,'TODOS');
 assert.throws(()=>buildTelegramFileArguments(make({policy:{...policy,destinations:[...policy.destinations,'HORIZONTE']},requestId:request('TODOS')})));
});
test('request, revision, destination, policy and writer mode cannot drift',()=>{
 for(const input of [make({revision:revision+1}),make({requestId:request('OPOL')}),make({policy:{...make().policy,destination:'OPOL'}}),make({policy:{...make().policy,authorized:false}}),make({operation:'preparar_borrador_opmx'}),make({operation:'publicar_nota_opmx',policy:{...make().policy,mode:'DRAFT'}})])assert.throws(()=>buildTelegramFileArguments(input));
});
test('manual controls cannot enter through extra fields',()=>{
 for(const [key,value] of Object.entries({destinos:['OPURO'],modo_contenido:'LITERAL',texto_literal:'original',confirmar_publicacion:'PUBLICAR'}))assert.throws(()=>buildTelegramFileArguments(make({[key]:value})));
});
test('publish confirmation follows authenticated writer mode and is absent from preflight/draft',()=>{
 const published=buildTelegramFileArguments(make({operation:'publicar_nota_opmx'}));assert.equal(published.confirmar_publicacion,'PUBLICAR');
 const draft=buildTelegramFileArguments(make({operation:'preparar_borrador_opmx',policy:{...make().policy,mode:'DRAFT'}}));assert.equal(draft.confirmar_publicacion,undefined);
});
test('local native files required; OPOL alone may omit hero',()=>{
 const policy={...make().policy,destination:'OPOL',destinations:['OPOL']};
 assert.equal(buildTelegramFileArguments(make({policy,requestId:request('OPOL'),hero:undefined})).hero,undefined);
 for(const value of [undefined,'relative.jpg','https://example.test/image.jpg'])assert.throws(()=>buildTelegramFileArguments(make({hero:value})));
});
test('installed MCP classifier accepts corrected arguments and rejects manual contamination without IO',{skip:!process.env.OPMX_CLASSIFIER_SOURCE},()=>{
 const source=readFileSync(process.env.OPMX_CLASSIFIER_SOURCE,'utf8');
 const classify=(operation,args)=>{
  const file={file_id:'isolated-fixture',download_url:'https://files.oaiusercontent.com/isolated-fixture'};
  const arguments_={...args,master_file:file,hero:file,destacada:file};
  const envelope={body:{jsonrpc:'2.0',id:1,method:'tools/call',params:{name:operation,arguments:arguments_}}};
  const input={envelope,identity:{owner:'123456789',chat:'123456789'}};
  return vm.runInNewContext('(function(){'+source+'\n})()',{$input:{first:()=>({json:input})},Buffer,URL,TextEncoder,TextDecoder},{timeout:1000})[0].json;
 };
 for(const operation of ['validar_archivos_opmx','preparar_borrador_opmx','publicar_nota_opmx']){
  const policy={...make().policy,mode:operation==='preparar_borrador_opmx'?'DRAFT':'PUBLISH'};
  const args=buildTelegramFileArguments(make({operation,policy}));
  assert.equal(classify(operation,args).route,'files');
  for(const extra of [{destinos:['OPURO']},{modo_contenido:'LITERAL'},{texto_literal:'original'}])assert.equal(classify(operation,{...args,...extra}).response.error.message,'Destino inválido o controles manuales incompatibles');
 }
});

