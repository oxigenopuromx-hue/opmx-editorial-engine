import {createHash} from 'node:crypto';
import {verifyTextFormatRecord} from './telegram-text-format-proof.mjs';
import {canonicalTextRanges,formattedLiteralBody} from './telegram-text-format.mjs';
const sha=x=>createHash('sha256').update(x).digest('hex'),fail=()=>{throw Error('LITERAL_FORMAT_UNCONFIRMED')};
export function joinFormattedLiteralParts(parts){
 let text='',ranges=[],formatted=false;for(const [i,p]of parts.entries()){
  if(typeof p.raw!=='string')fail();if(i)text+='\n\n';
  const v=p.format?verifyTextFormatRecord(p.raw,p.format):{text:p.raw,ranges:[]};
  if(p.format)formatted=true;const offset=text.length;text+=v.text;ranges.push(...v.ranges.map(r=>({...r,offset:r.offset+offset})));
 }return {text,ranges:canonicalTextRanges(text,ranges),formatted};
}
// policy and rawSourceText must already come from the pinned selector/source
// protocol. Formatting never supplies a mode, destination or write permission.
export function formattedSourceFromInventory(manifest,sources,policy,rawSourceText){
 if(manifest?.status!=='PACKAGE_FOUND'||!Array.isArray(manifest.items)||!Array.isArray(sources)||!policy||policy.authorized!==true||policy.content_mode!=='LITERAL'||!Array.isArray(policy.control_item_ids)||typeof rawSourceText!=='string')fail();
 const controls=new Set(policy.control_item_ids),parts=[];
 for(const item of manifest.items){
  if(item.state==='DISCARDED'||item.kind==='FILE')continue;if(item.state!=='STORED'||item.kind!=='TEXT')fail();
  const matches=sources.filter(s=>s.item_id===item.item_id&&s.stream==='text');if(matches.length!==1||!Buffer.isBuffer(matches[0].bytes)||matches[0].bytes.length!==item.text_bytes||sha(matches[0].bytes)!==item.sha256)fail();
  const raw=new TextDecoder('utf-8',{fatal:true}).decode(matches[0].bytes);if(controls.has(item.item_id))continue;
  if(raw.startsWith('OPMX-TELEGRAM-ORDER-')){if(item.text_format)fail();const lines=raw.split(/\r?\n/);lines.shift();const first=lines.shift();if(!/^(?:\/imagen[ \t]+generar|(?:genera|generar|crea|crear)[ \t]+(?:una[ \t]+)?(?:imagen|ilustraci[oó]n)[^\r\n]{0,180})$/i.test(first??''))fail();const rest=lines.join('\n');if(rest.trim())parts.push({raw:rest,format:null});continue}
  if(raw.trim())parts.push({raw,format:item.text_format??null});
 }
 const full=parts.map(p=>p.raw).join('\n\n');
 if(full!==rawSourceText){
  // Historic explicit original selections keep their existing helper. Never
  // broaden their corpus or reinterpret missing historical entities.
  if(parts.some(p=>p.format))fail();return null;
 }
 const result=joinFormattedLiteralParts(parts);return result.formatted?result:null;
}
export function assertFormattedLiteralPayload(source,payload){
 const expected=formattedLiteralBody(source,payload.title,payload.subtitle);
 if(payload.html!==expected.html||payload.gutenberg!==expected.gutenberg||payload.enriched!==expected.gutenberg)fail();return expected;
}
export function buildFormattedLiteralDelivery(options,{manifest,sources,buildLiteralDelivery,validateLiteralMaster}){
 if(typeof buildLiteralDelivery!=='function'||typeof validateLiteralMaster!=='function')fail();
 const source=formattedSourceFromInventory(manifest,sources,options.policy,options.sourceText);
 if(!source)return buildLiteralDelivery(options);
 const subtitle=options.subtitles?options.subtitles.join('\n'):options.subtitle??'';
 const body=formattedLiteralBody(source,options.title,subtitle);
 const result=buildLiteralDelivery({...options,sourceText:source.text,paragraphs:body.paragraphs});
 result.master.HTML_FINAL=body.html;result.master.GUTENBERG_FINAL=body.gutenberg;result.master.GUTENBERG_ENRIQUECIDO_FINAL=body.gutenberg;
 const checked=validateLiteralMaster(result.master,{requestId:result.requestId});if(!checked.ok)fail();return result;
}
