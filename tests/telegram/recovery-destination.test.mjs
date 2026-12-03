import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const [receiverPath,guardRoot]=process.argv.slice(2);
if(!receiverPath||!guardRoot)throw Error('Usage: node tests/telegram/recovery-destination.test.mjs receiver-code.json guard-checkout');
const {buildCorrectionPreview,validateCorrectionConfirmation}=await import(pathToFileURL(
 resolve(guardRoot,'tools/telegram/guard-recovery-candidate/correction-preview.mjs')).href);
const code=JSON.parse(readFileSync(receiverPath,'utf8'));
const functions={
 normalize:new Function('$input',code['Normalizar entrada Telegram']),
 prepare:new Function('$input',code['Preparar paquete Telegram']),
 resolve:new Function('$',code['Resolver paquete Telegram']),
 reply:new Function('$','$input',code['Confirmar operación de paquete Telegram']),
};
const first=json=>({first:()=>({json})});
const packageId='tg_'+'9'.repeat(40);
const current=(revision,recovery)=>({statusCode:200,body:{status:'OPEN',packageId,revision,recovery}});
const policy=recovery=>({statusCode:200,body:{status:'OPEN_POLICY_FOUND',revision:22,recovery,packageId,writeAuthorized:false,policy:'publish-ambos-v4',openingMessageId:100}});
let messageId=200;
function telegram(text,{user=123,forwarded=false}={}){
 const message={text,message_id:++messageId,chat:{type:'private',id:user},from:{id:user},...(forwarded?{forward_date:1}:{})};
 return functions.normalize(first({update:{update_id:messageId,message},config:{allowedUserIds:[123],allowedChatIds:[123]}}))[0]?.json;
}
function route(text,{revision=22,recovery=true,sessionPolicy,forwarded=false}={}){
 const normalized=telegram(text,{forwarded});
 const intent=functions.prepare(first(normalized))[0].json;
 if(!intent.requires_storage)return intent;
 const inputs={'Preparar paquete Telegram':intent,'Consultar sesión Telegram':current(revision,recovery),'Consultar política de sesión':sessionPolicy};
 return functions.resolve(name=>first(inputs[name]))[0].json;
}
const sha=x=>createHash('sha256').update(x).digest('hex');
const ownerKey=sha('fixture-owner');
const text='Titular literal\n\nTexto íntegro de prueba.';
const materials=[
 {itemId:'ti_'+'1'.repeat(40),kind:'TEXT',state:'STORED',sha256:sha(text),text},
 {itemId:'ti_'+'2'.repeat(40),kind:'FILE',state:'STORED',sha256:sha('fixture-image'),fileName:'foto.jpg',caption:'Hero'},
];
function view({revision,destination,action,mode}){
 const targets=destination==='AMBOS'?['OPURO','OPOL']:[destination];
 return buildCorrectionPreview({packageId,revision,baseRevision:19,ownerKey,actorKey:ownerKey,
  before:materials,after:materials,action,mode,destination,policy:'publish-ambos-v4',
  publicationMode:action==='CREATE'?'PUBLISH':null,
  verifiedPosts:action==='UPDATE'?Object.fromEntries(targets.map((t,i)=>[t,i+100])):{}});
}
for(const command of ['/opciones publicar OPURO','/publicar OPURO']){
 const rejected=route(command);
 assert.match(rejected.reply_text,/opciones crear literal/);
 assert.match(rejected.reply_text,/\/listo/);
 assert.equal(rejected.requires_operation,false);
}
assert.equal(telegram('/opciones crear literal OPURO',{user:900}),undefined);
assert.equal(route('/opciones crear literal OPURO',{forwarded:true}).requires_operation,false);
assert.match(route('/publicar OPURO',{recovery:false}).reply_text,/No pude confirmar la política/);
assert.equal(route('/publicar OPURO',{recovery:false,sessionPolicy:policy(false)}).next_action,'reserve');
assert.equal(route('/opciones crear literal OPURO',{recovery:false,sessionPolicy:policy(false)}).requires_operation,false);
assert.equal(route('/listo',{revision:23,sessionPolicy:policy(true)}).next_action,'close');

let runs=0;
for(const [verb,action] of [['crear','CREATE'],['actualizar','UPDATE']]){
 for(const mode of ['LITERAL','EDITORIAL']){
  for(const destination of ['OPURO','OPOL','LIBERAL','HORIZONTE']){
   const old=view({revision:22,destination:'AMBOS',action,mode});
   const select=route('/opciones '+verb+' '+mode.toLowerCase()+' '+destination);
   assert.equal(select.next_action,'corrections/select');
   assert.equal(select.next_body.revision,22);
   assert.deepEqual([select.next_body.action,select.next_body.mode,select.next_body.destination],[action,mode,destination]);
   const reply=functions.reply(()=>first(select),first({status:'SELECTED',packageId,revision:23,action,mode,destination}))[0].json;
   assert.match(reply.reply_text,new RegExp('para '+destination));
   assert.match(reply.reply_text,/\/listo/);
   const newView=view({revision:23,destination,action,mode});
   assert.deepEqual(newView.materials,old.materials);
   assert.notEqual(newView.previewHash,old.previewHash);
   const confirm='/confirmar '+verb;
   const stale=route(confirm+' 22 '+old.previewHash,{revision:23});
   assert.equal(stale.requires_operation,false);
   assert.match(stale.reply_text,/revisión actual/);
   const forged=route(confirm+' 23 '+old.previewHash,{revision:23});
   const authenticated={preview:newView,actorKey:ownerKey,ownerKey,currentRevision:23,explicitAction:action};
   assert.equal(validateCorrectionConfirmation({...authenticated,previewHash:forged.next_body.previewHash}),false);
   const fresh=route(confirm+' 23 '+newView.previewHash,{revision:23});
   assert.equal(fresh.next_action,'corrections/confirm');
   assert.equal(validateCorrectionConfirmation({...authenticated,previewHash:fresh.next_body.previewHash}),true);
   runs++;
  }
 }
}
console.log(JSON.stringify({cases:runs,externalWrites:0,receptor:'real Code nodes',guard:'real preview and hash validation'}));
