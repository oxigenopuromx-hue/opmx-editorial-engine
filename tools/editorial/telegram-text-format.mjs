// Pure shared parser. Telegram offsets are UTF-16 code units, never bytes.
const formatFail=()=>{throw Error('TELEGRAM_FORMAT_UNCONFIRMED')};
const styleBoundary=(text,i)=>i<=0||i>=text.length||!(text.charCodeAt(i-1)>=0xd800&&text.charCodeAt(i-1)<=0xdbff&&text.charCodeAt(i)>=0xdc00&&text.charCodeAt(i)<=0xdfff);
export function canonicalTextRanges(text,ranges){
 if(typeof text!=='string'||text.length>1000000||!Array.isArray(ranges)||ranges.length>1024)formatFail();
 const out=[];for(const type of ['bold','italic']){
  const a=ranges.filter(r=>r.type===type).map(r=>({...r})).sort((a,b)=>a.offset-b.offset||a.length-b.length),merged=[];
  for(const r of a){if(Object.keys(r).sort().join(',')!=='length,offset,type'||!Number.isSafeInteger(r.offset)||!Number.isSafeInteger(r.length)||r.offset<0||r.length<1||r.offset+r.length>text.length||!styleBoundary(text,r.offset)||!styleBoundary(text,r.offset+r.length))formatFail();const last=merged.at(-1);if(last&&r.offset<=last.offset+last.length)last.length=Math.max(last.offset+last.length,r.offset+r.length)-last.offset;else merged.push(r)}out.push(...merged);
 }
 if(ranges.some(r=>!r||!['bold','italic'].includes(r.type)))formatFail();
 return out.sort((a,b)=>a.offset-b.offset||b.length-a.length||a.type.localeCompare(b.type));
}
export function projectTelegramTextFormat(raw,input){
 if(typeof raw!=='string'||raw.length>16384||!input||Object.keys(input).sort().join(',')!=='entities,policy'||input.policy!=='telegram-whatsapp-v1'||!Array.isArray(input.entities)||input.entities.length>512)formatFail();
 const native=[],protectedRanges=[];
 for(const e of input.entities){
  if(!e||Object.keys(e).sort().join(',')!=='length,offset,type'||typeof e.type!=='string'||!/^[a-z_]{1,40}$/.test(e.type)||!Number.isSafeInteger(e.offset)||!Number.isSafeInteger(e.length)||e.offset<0||e.length<1||e.offset+e.length>raw.length||!styleBoundary(raw,e.offset)||!styleBoundary(raw,e.offset+e.length))formatFail();
  if(['bold','italic'].includes(e.type))native.push(e);
  // Native markup, code and links are not reinterpreted as WhatsApp markers.
  protectedRanges.push([e.offset,e.offset+e.length]);
 }
 for(const m of raw.matchAll(/(?:https?:\/\/|www\.)[^\s<>]+/giu))protectedRanges.push([m.index,m.index+m[0].length]);
 for(const m of raw.matchAll(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/giu))protectedRanges.push([m.index,m.index+m[0].length]);
 for(const m of raw.matchAll(/\b[\p{L}\p{N}._-]+\/[^\s<>]+/gu))protectedRanges.push([m.index,m.index+m[0].length]);
 for(const m of raw.matchAll(/```[\s\S]*?```|`[^`\r\n]*`/gu))protectedRanges.push([m.index,m.index+m[0].length]);
 const protectedAt=i=>protectedRanges.some(([a,b])=>a<=i&&i<b),word=c=>!!c&&/[\p{L}\p{N}]/u.test(c),stack=[],pairs=[];let ambiguous=false;
 for(let i=0;i<raw.length;i++){
  const mark=raw[i];if(!['*','_'].includes(mark)||protectedAt(i)||raw[i-1]===mark||raw[i+1]===mark)continue;
  let slashes=0;for(let j=i-1;j>=0&&raw[j]==='\\';j--)slashes++;if(slashes%2)continue;
  const before=raw[i-1],after=raw[i+1],canOpen=!word(before)&&!!after&&!/\s/u.test(after),canClose=!word(after)&&!!before&&!/\s/u.test(before);
  if(canClose&&stack.at(-1)?.mark===mark){const open=stack.pop();if(raw.slice(open.i+1,i).trim())pairs.push({mark,start:open.i,end:i});continue}
  if(canClose&&stack.some(x=>x.mark===mark)){ambiguous=true;break}
  if(canOpen)stack.push({mark,i});
 }
 if(ambiguous)pairs.length=0;
 // Keep an unmatched region entirely literal, including nested candidates.
 const valid=pairs.filter(p=>!stack.some(s=>s.i<p.start)),removed=new Set(valid.flatMap(p=>[p.start,p.end])),map=[];let text='';
 for(let i=0;i<raw.length;i++){map[i]=text.length;if(!removed.has(i))text+=raw[i]}map[raw.length]=text.length;
 const ranges=native.map(e=>({type:e.type,offset:map[e.offset],length:map[e.offset+e.length]-map[e.offset]}));
 for(const p of valid)ranges.push({type:p.mark==='*'?'bold':'italic',offset:map[p.start+1],length:map[p.end]-map[p.start+1]});
 return {text,ranges:canonicalTextRanges(text,ranges)};
}
export function captureTelegramTextFormat(update,normalized){
 const m=update?.message;if(!normalized||!['TEXT','FILE'].includes(normalized.kind)||normalized.mode_attested===true||!m)return normalized;
 const raw=typeof m.text==='string'?m.text:typeof m.caption==='string'?m.caption:'';if(normalized.text!==raw)return normalized;
 const entities=typeof m.text==='string'?m.entities:m.caption_entities;
 try{if(entities!==undefined&&!Array.isArray(entities))formatFail();const textFormat={policy:'telegram-whatsapp-v1',entities:(entities??[]).map(e=>({type:e.type,offset:e.offset,length:e.length}))};projectTelegramTextFormat(raw,textFormat);return {...normalized,text_format_input:textFormat}}catch{return {...normalized,kind:'REJECTED',has_file:false,reply_text:'No pude comprobar los rangos de negrita o itálica de este mensaje. Conserva el texto y vuelve a pegarlo como mensaje nuevo.'}}
}
const styleEscape=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
export function renderFormattedSlice(text,ranges,start=0,end=text.length){
 const checked=canonicalTextRanges(text,ranges);if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||end<start||end>text.length||!styleBoundary(text,start)||!styleBoundary(text,end))formatFail();
 const cuts=[...new Set([start,end,...checked.flatMap(r=>[Math.max(start,Math.min(end,r.offset)),Math.max(start,Math.min(end,r.offset+r.length))])])].sort((a,b)=>a-b);let out='',opened=[];
 for(let i=1;i<cuts.length;i++){const a=cuts[i-1],b=cuts[i];if(a===b)continue;const tags=['bold','italic'].filter(t=>checked.some(r=>r.type===t&&r.offset<=a&&r.offset+r.length>=b)).map(t=>t==='bold'?'strong':'em');let common=0;while(common<opened.length&&common<tags.length&&opened[common]===tags[common])common++;for(let j=opened.length-1;j>=common;j--)out+='</'+opened[j]+'>';for(let j=common;j<tags.length;j++)out+='<'+tags[j]+'>';opened=tags;out+=styleEscape(text.slice(a,b));}
 for(let j=opened.length-1;j>=0;j--)out+='</'+opened[j]+'>';return out;
}
const styleNormalize=x=>x.normalize('NFC').replace(/\s+/gu,' ').trim();
export function formattedLiteralBody(source,title,subtitle=''){
 const {text,ranges}=source;if(typeof text!=='string'||typeof title!=='string'||typeof subtitle!=='string')formatFail();canonicalTextRanges(text,ranges);
 const lines=[...text.matchAll(/[^\r\n]*(?:\r\n|\r|\n|$)/g)].filter(m=>m[0].length),first=lines.find(m=>m[0].trim());if(!first||styleNormalize(first[0])!==styleNormalize(title))formatFail();
 const remainderStart=first.index+first[0].length,separator=/(?:\r\n|\r|\n)[^\S\r\n]*(?:\r\n|\r|\n)/u.test(text)?/(?:\r\n|\r|\n)[^\S\r\n]*(?:\r\n|\r|\n)+/gu:/\r\n|\r|\n/gu;
 const remainder=text.slice(remainderStart),units=[];let begin=0;
 const push=end=>{const raw=remainder.slice(begin,end),trim=raw.trim();if(trim){const offset=remainderStart+begin+raw.indexOf(trim);units.push({text:trim,start:offset,end:offset+trim.length})}};
 for(const m of remainder.matchAll(separator)){push(m.index);begin=m.index+m[0].length}push(remainder.length);
 let consumed=0;if(subtitle.trim()){let prefix='';for(let i=0;i<units.length;i++){prefix+=(i?' ':'')+styleNormalize(units[i].text);if(prefix===styleNormalize(subtitle)){consumed=i+1;break}}if(!consumed)formatFail()}
 const body=units.slice(consumed);if(!body.length)formatFail();
 const paragraphs=body.map(r=>r.text),markup=body.map(r=>'<p>'+renderFormattedSlice(text,ranges,r.start,r.end)+'</p>');
 return {paragraphs,html:markup.join('\n'),gutenberg:markup.map(p=>'<!-- wp:paragraph -->\n'+p+'\n<!-- /wp:paragraph -->').join('\n\n')};
}
