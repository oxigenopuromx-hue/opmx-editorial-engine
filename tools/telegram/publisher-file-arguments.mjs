import {createHash} from 'node:crypto';
import {isAbsolute} from 'node:path';
import {resolveVersionedDestinations} from './guard-recovery-candidate/versioned-destinations.mjs';
import {resolveDestinations} from './guard-recovery-candidate/original-destinations.mjs';

// Argument construction only. policy must already be the result of the pinned
// chooseMotorPolicy; real attempt, literal proof and writer gates still apply.
export function buildTelegramFileArguments(input) {
 const allowed=['operation','packageId','revision','requestId','policy','masterFile','hero','featured'];
 if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).some(k=>!allowed.includes(k)))throw Error('TELEGRAM_FILE_ARGUMENTS_INVALID');
 const {operation,packageId,revision,requestId,policy,masterFile,hero,featured}=input;
 if(!['validar_archivos_opmx','preparar_borrador_opmx','publicar_nota_opmx'].includes(operation))throw Error('TELEGRAM_FILE_OPERATION_INVALID');
 if(!/^tg_[a-f0-9]{40}$/.test(packageId??'')||!Number.isSafeInteger(revision)||revision<1||revision>4294967295)throw Error('TELEGRAM_FILE_SCOPE_INVALID');
 if(!policy||policy.authorized!==true||!['DRAFT','PUBLISH'].includes(policy.mode)||typeof policy.destination!=='string'||!['EDITORIAL','LITERAL'].includes(policy.content_mode??'EDITORIAL'))throw Error('TELEGRAM_FILE_POLICY_UNCONFIRMED');
 const selected=policy.policy===undefined?resolveDestinations(policy.destination):resolveVersionedDestinations(policy.destination,policy.policy);
 if(policy.policy!==undefined&&(!Array.isArray(policy.destinations)||JSON.stringify(selected)!==JSON.stringify(policy.destinations)))throw Error('TELEGRAM_FILE_POLICY_UNCONFIRMED');
 const canonical='tg_'+createHash('sha256').update(packageId+':'+revision+':'+policy.destination+':draft-v1').digest('hex');
 if(requestId!==canonical)throw Error('TELEGRAM_FILE_REQUEST_MISMATCH');
 if(operation==='preparar_borrador_opmx'&&policy.mode!=='DRAFT'||operation==='publicar_nota_opmx'&&policy.mode!=='PUBLISH')throw Error('TELEGRAM_FILE_MODE_MISMATCH');
 const path=x=>typeof x==='string'&&isAbsolute(x)&&!x.includes('\0');
 if(!path(masterFile)||!path(featured)||hero!==undefined&&!path(hero)||hero===undefined&&!(selected.length===1&&selected[0]==='OPOL'))throw Error('TELEGRAM_FILE_PATH_INVALID');
 return {master_file:masterFile,...(hero===undefined?{}:{hero}),destacada:featured,destino:policy.destination,request_id:canonical,...(operation==='publicar_nota_opmx'?{confirmar_publicacion:'PUBLICAR'}:{})};
}

