// General-home placement is independent of category placement and CMS status.
export function homeChoice(value){if(typeof value!=='boolean')throw Error('OPURO_GENERAL_HOME_INVALID');return value}
export function readOpuroGeneralHome(master,selected){
 const publication=master?.PUBLICACION;if(!publication||typeof publication!=='object'||Array.isArray(publication)||!Object.hasOwn(publication,'OPURO'))return {declared:false};
 const site=publication.OPURO;if(!site||typeof site!=='object'||Array.isArray(site)||Object.keys(site).some(k=>!['EXCLUIR_PORTADA_CATEGORIAS_IDS','EXCLUIR_PORTADA_GENERAL'].includes(k)))throw Error('OPURO_GENERAL_HOME_INVALID');
 if(!Object.hasOwn(site,'EXCLUIR_PORTADA_GENERAL'))return {declared:false};
 if(selected!==true)throw Error('OPURO_GENERAL_HOME_DESTINATION');
 return {declared:true,excludeHome:homeChoice(site.EXCLUIR_PORTADA_GENERAL)};
}
export function opuroGeneralHomeMeta(policy){return policy?.declared===true?{oxpuro_exclude_home:homeChoice(policy.excludeHome)}:{}}
export function assertOpuroGeneralHomeReadback(policy,post){if(policy?.declared===true&&post?.meta?.oxpuro_exclude_home!==homeChoice(policy.excludeHome))throw Error('OPURO_GENERAL_HOME_READBACK')}
export function checkOpuroGeneralHomeUpdate(destination,payload){if(Object.hasOwn(payload?.meta??{},'oxpuro_exclude_home')){if(destination!=='OPURO')throw Error('OPURO_GENERAL_HOME_DESTINATION');homeChoice(payload.meta.oxpuro_exclude_home)}}
export function prepareHomePlacementCheck(requestId,master,selectedOpuro){
 if(typeof requestId!=='string'||!/^[A-Za-z0-9_-]{16,128}$/.test(requestId))throw Error('HOME_PLACEMENT_SCOPE_INVALID');
 const p=readOpuroGeneralHome(master,selectedOpuro);return {requestId,choice:p.declared?p.excludeHome:null};
}
export function acceptHomePlacementProof(input,response){
 const fail=()=>{throw Error('HOME_PLACEMENT_UNCONFIRMED')};
 if(!input||Object.keys(input).sort().join(',')!=='choice,requestId'||typeof input.requestId!=='string'||!/^[A-Za-z0-9_-]{16,128}$/.test(input.requestId)||response?.statusCode!==200||response?.body?.writesStarted!==false||response.body.retryPermitted!==false||response.body.writeAuthorized!==false)fail();
 const b=response.body;if(input.choice===null){if(b.status!=='HOME_PLACEMENT_UNCHANGED'||b.requestId!==input.requestId||Object.hasOwn(b,'HOME_PLACEMENT'))fail();return null}
 try{homeChoice(input.choice)}catch{fail()}
 const e=b.HOME_PLACEMENT;if(b.status!=='HOME_PLACEMENT_VERIFIED'||b.requestId!==input.requestId||!e||Object.keys(e).sort().join(',')!=='confirmed,exclude_home,mode,request_id,target'||e.mode!=='DIRECT_OPERATOR'||e.target!=='OPURO'||e.confirmed!==true||e.request_id!==input.requestId||typeof e.exclude_home!=='boolean'||e.exclude_home!==input.choice)fail();
 return {mode:e.mode,target:e.target,confirmed:true,request_id:e.request_id,exclude_home:e.exclude_home};
}
export function normalizeHomePlacementInventory(value,revision,state){
 const fail=()=>{throw Error('HOME_PLACEMENT_MANIFEST_UNCONFIRMED')};
 if(!value||typeof value!=='object'||Array.isArray(value)||!['HOME_PLACEMENT_SELECTION','HOME_PLACEMENT_PRESERVE'].includes(value.status)||value.mode!=='DIRECT_OPERATOR'||value.target!=='OPURO'||value.confirmed!==true||value.source!=='GUARD_TELEGRAM_CONTROL'||value.current_revision!==revision||!Number.isSafeInteger(value.control_revision)||value.control_revision<1||value.control_revision>revision||value.writeAuthorized!==false||value.writesStarted!==false||value.retryPermitted!==false||!['OPEN','READY'].includes(state))fail();
 if(value.status==='HOME_PLACEMENT_SELECTION'?typeof value.exclude_home!=='boolean':Object.hasOwn(value,'exclude_home'))fail();
 if(state==='READY'&&!/^tg_[a-f0-9]{64}$/.test(value.request_id??''))fail();
 return {status:value.status,mode:value.mode,target:'OPURO',confirmed:true,source:value.source,control_revision:value.control_revision,current_revision:revision,...(value.status==='HOME_PLACEMENT_SELECTION'?{exclude_home:value.exclude_home}:{}),...(state==='READY'?{request_id:value.request_id}:{}),writesStarted:false,writeAuthorized:false,retryPermitted:false};
}
export function applyHomePlacementInventory(master,value,{packageId,revision,requestId,destinations,state='READY'}={}){
 if(!/^tg_[a-f0-9]{40}$/.test(packageId??'')||!/^tg_[a-f0-9]{64}$/.test(requestId??'')||!Number.isSafeInteger(revision)||!Array.isArray(destinations))throw Error('HOME_PLACEMENT_SCOPE_INVALID');
 const out=JSON.parse(JSON.stringify(master));if(out.PUBLICACION?.OPURO){delete out.PUBLICACION.OPURO.EXCLUIR_PORTADA_GENERAL;if(!Object.keys(out.PUBLICACION.OPURO).length)delete out.PUBLICACION.OPURO}
 if(value===null||value===undefined)return out;const selected=normalizeHomePlacementInventory(value,revision,state);
 if(state==='READY'&&selected.request_id!==requestId||selected.status==='HOME_PLACEMENT_SELECTION'&&!destinations.includes('OPURO'))throw Error('HOME_PLACEMENT_SCOPE_INVALID');
 if(selected.status==='HOME_PLACEMENT_SELECTION'){out.PUBLICACION??={};out.PUBLICACION.OPURO??={};out.PUBLICACION.OPURO.EXCLUIR_PORTADA_GENERAL=selected.exclude_home}return out;
}
export function applyHomePlacementToUpdatePayloads(payloads,value,{revision,destinations}={}){
 if(!payloads||typeof payloads!=='object'||Array.isArray(payloads)||!Array.isArray(destinations)||Object.keys(payloads).length!==destinations.length||destinations.some(d=>!Object.hasOwn(payloads,d)))throw Error('HOME_PLACEMENT_SCOPE_INVALID');
 const selected=value==null?null:normalizeHomePlacementInventory(value,revision,'OPEN');
 if(selected?.status==='HOME_PLACEMENT_SELECTION'&&!destinations.includes('OPURO'))throw Error('HOME_PLACEMENT_SCOPE_INVALID');
 const out=JSON.parse(JSON.stringify(payloads));for(const p of Object.values(out)){if(p?.meta){delete p.meta.oxpuro_exclude_home;if(!Object.keys(p.meta).length)delete p.meta}}
 if(selected?.status==='HOME_PLACEMENT_SELECTION'){out.OPURO.meta??={};out.OPURO.meta.oxpuro_exclude_home=selected.exclude_home}return out;
}
export function generalHomeSource(){return [homeChoice,readOpuroGeneralHome,opuroGeneralHomeMeta,assertOpuroGeneralHomeReadback,checkOpuroGeneralHomeUpdate,prepareHomePlacementCheck,acceptHomePlacementProof,normalizeHomePlacementInventory,applyHomePlacementInventory,applyHomePlacementToUpdatePayloads].map(f=>f.toString()).join('\n')}

