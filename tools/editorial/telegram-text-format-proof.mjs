import {createHash} from 'node:crypto';
import {projectTelegramTextFormat} from './telegram-text-format.mjs';
const sha=x=>createHash('sha256').update(x).digest('hex'),fail=()=>{throw Error('TELEGRAM_FORMAT_UNCONFIRMED')};
export function makeTextFormatRecord(text,input){
 const p=projectTelegramTextFormat(text,input),record={schema:'opmx.telegram-text-format.v1',source_sha256:sha(text),visible_sha256:sha(p.text),input:{policy:input.policy,entities:input.entities.map(e=>({type:e.type,offset:e.offset,length:e.length}))},ranges:p.ranges};
 const json=JSON.stringify(record);return {record,json,sha256:sha(json),projection:p};
}
export function sourceItemFingerprint({packageId,kind,text,attachment},formatHash){
 const a=attachment,parts=[packageId,kind,text,a?[a.file_name,a.mime_type,a.declared_bytes]:null];if(formatHash!==undefined)parts.push(formatHash);return sha(JSON.stringify(parts));
}
export function verifyTextFormatRecord(text,record){
 if(!record||typeof record!=='object'||Array.isArray(record))fail();
 const {format_sha256,...r}=record,expected=makeTextFormatRecord(text,r.input);if(expected.sha256!==format_sha256||Object.keys(r).sort().join(',')!=='input,ranges,schema,source_sha256,visible_sha256'||r.schema!==expected.record.schema||r.source_sha256!==expected.record.source_sha256||r.visible_sha256!==expected.record.visible_sha256||JSON.stringify(r.ranges)!==JSON.stringify(expected.record.ranges))fail();return expected.projection;
}
