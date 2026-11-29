import {createHash} from 'node:crypto';
const sha=x=>createHash('sha256').update(x).digest('hex');
// Inputs must be the direct authenticated inventory and reader responses, never
// JSON supplied by a document, caption, source URL or MASTER.
export function verifyTelegramPdfText(manifest,itemId,chunks){
 const fail=()=>{throw Error('PDF_DERIVED_TEXT_UNCONFIRMED')};
 const item=manifest?.items?.find(x=>x.item_id===itemId);
 if(manifest?.status!=='PACKAGE_FOUND'||!Number.isSafeInteger(manifest.revision)||!item||item.state!=='STORED'||item.kind!=='FILE'||item.mime_type!=='application/pdf'||!/^[a-f0-9]{64}$/.test(item.sha256??'')||!Number.isSafeInteger(item.original_bytes)||item.original_bytes<1||item.original_bytes>20_000_000||!Array.isArray(chunks)||!chunks.length||chunks.length>64)fail();
 let offset=0,total=null,hash=null;const buffers=[];
 for(const [index,c]of chunks.entries()){
  if(c?.status!=='DOCUMENT_TEXT_CHUNK'||c.package_id!==manifest.package_id||c.item_id!==itemId||c.revision!==manifest.revision||c.stream!=='derived-pdf-text'||c.source_sha256!==item.sha256||c.source_bytes!==item.original_bytes||c.extractor!=='n8n.extractFromFile.pdf.v1.2'||c.truncated!==false||c.offset!==offset||!Number.isSafeInteger(c.bytes)||c.bytes<1||c.bytes>16384||!Number.isSafeInteger(c.total_bytes)||c.total_bytes<1||c.total_bytes>1048576||offset+c.bytes>c.total_bytes||c.next_offset!==offset+c.bytes||c.eof!==(c.next_offset===c.total_bytes)||c.eof!==(index===chunks.length-1)||typeof c.content_base64!=='string'||c.content_base64.length>4*Math.ceil(16384/3)||!/^[a-f0-9]{64}$/.test(c.sha256??''))fail();
  if(total!==null&&(total!==c.total_bytes||hash!==c.sha256))fail();total=c.total_bytes;hash=c.sha256;
  const b=Buffer.from(c.content_base64,'base64');if(b.length!==c.bytes||b.toString('base64')!==c.content_base64||sha(b)!==c.chunk_sha256)fail();buffers.push(b);offset=c.next_offset;
 }
 const b=Buffer.concat(buffers);if(b.length!==total||sha(b)!==hash)fail();let text;try{text=new TextDecoder('utf-8',{fatal:true}).decode(b)}catch{fail()}if(!text.trim())fail();
 return {text,sourceSha256:item.sha256,sourceBytes:item.original_bytes,textSha256:hash,derived:true,publicationAuthorized:false};
}
