import {createHash} from 'node:crypto';
const sha=x=>createHash('sha256').update(x).digest('hex');
const normalized=s=>s.normalize('NFC').replace(/\s+/gu,' ').trim();

// A deterministic proposal only. Removing text requires a separate direct
// administrative confirmation; this function never changes a stored source.
export function findExactRepeatedText(source){
 if(typeof source!=='string'||!source.trim()||Buffer.byteLength(source)>2*1024*1024||/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/u.test(source))return null;
 const lines=[];let offset=0;
 for(const piece of source.split(/(?<=\n)/u)){
  const value=normalized(piece);if(value)lines.push({value,start:offset,end:offset+piece.length});offset+=piece.length;
 }
 if(lines.length>20000||lines.length<8)return null;
 const candidates=lines.map((l,i)=>i>0&&l.value===lines[0].value?i:0).filter(Boolean);
 if(candidates.length!==1)return null;
 const n=candidates[0];if(n<4||lines.length<2*n)return null;
 if(!lines.slice(0,n).every((l,i)=>l.value===lines[n+i].value))return null;
 const start=lines[n].start,end=lines[2*n-1].end,canonicalText=source.slice(0,start)+source.slice(end);
 return {schema:'opmx.exact-repeat.v1',originalSha256:sha(source),canonicalSha256:sha(canonicalText),removeStartUtf16:start,removeEndUtf16:end,repeatedLines:n,canonicalText};
}

export function applyEditorialClarification(source,proof){
 const p=findExactRepeatedText(source);
 if(!p||!proof||proof.schema!=='opmx.admin-editorial-clarification.v1'||proof.source!=='GUARD_ADMIN_TELEGRAM_CONTROL'||proof.confirmed!==true||proof.action!=='DEDUPLICATE_EXACT_TEXT_BLOCK'||p.originalSha256!==proof.original_sha256||p.canonicalSha256!==proof.canonical_sha256||p.removeStartUtf16!==proof.remove_start_utf16||p.removeEndUtf16!==proof.remove_end_utf16)throw Error('EDITORIAL_CLARIFICATION_UNCONFIRMED');
 return p.canonicalText;
}

// Call only with the direct, authenticated PACKAGE_FOUND manifest and the
// existing chooseMotorPolicy result. Keep original bytes for policy/Guard.
export function applyManifestEditorialClarification(manifest,policy,itemId,bytes){
 const item=manifest?.items?.find(i=>i.item_id===itemId);
 if(!Buffer.isBuffer(bytes)||!item||item.kind!=='TEXT'||item.state&&item.state!=='STORED'||sha(bytes)!==item.sha256||bytes.length!==item.text_bytes)throw Error('EDITORIAL_SOURCE_UNCONFIRMED');
 const source=new TextDecoder('utf-8',{fatal:true}).decode(bytes),proofs=manifest.editorial_clarifications??[];
 if(!Array.isArray(proofs))throw Error('EDITORIAL_CLARIFICATION_UNCONFIRMED');
 const selected=proofs.filter(p=>p?.item_id===itemId);if(!selected.length)return source;
 if(policy?.authorized!==true||policy.content_mode!=='EDITORIAL'||selected.length!==1)throw Error('EDITORIAL_CLARIFICATION_UNCONFIRMED');
 const p=selected[0];if(p.package_id!==manifest.package_id||p.current_revision!==manifest.revision||p.original_sha256!==item.sha256||source.startsWith('OPMX-TELEGRAM-ORDER-'))throw Error('EDITORIAL_CLARIFICATION_UNCONFIRMED');
 return applyEditorialClarification(source,p);
}
