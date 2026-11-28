import {normalizeLiteralText,extractLiteralPlainText,assertLiteralCanonicalText} from './literal-text.mjs';

export const MANUAL_SITES=Object.freeze(['OPURO','OPOL','LIBERAL','HORIZONTE']);
export function resolveManualSelection({destinos,destino}={}){
 const resolve=value=>{
  if(Array.isArray(value)){if(!value.length||value.some(x=>typeof x!=='string'))throw Error('MANUAL_DESTINATIONS_INVALID');value=value.join(',')}
  if(typeof value!=='string'||!value.trim()||value.length>256)throw Error('MANUAL_DESTINATIONS_INVALID');
  const selected=new Set();
  for(const token of value.toUpperCase().split(',').map(x=>x.trim())){
   const names=token==='AMBOS'?MANUAL_SITES.slice(0,2):token==='ACTIVOS'?MANUAL_SITES.slice(0,3):token==='TODOS'?MANUAL_SITES:[token];
   for(const site of names){if(!MANUAL_SITES.includes(site))throw Error('MANUAL_DESTINATIONS_INVALID');selected.add(site)}
  }
  return MANUAL_SITES.filter(x=>selected.has(x));
 };
 const sites=resolve(destinos===undefined?(destino===undefined?'AMBOS':destino):destinos);
 if(destinos!==undefined&&destino!==undefined&&JSON.stringify(sites)!==JSON.stringify(resolve(destino)))throw Error('MANUAL_DESTINATIONS_CONFLICT');
 const key=sites.join(','),label=key==='OPURO,OPOL'?'AMBOS':key==='OPURO,OPOL,LIBERAL'?'ACTIVOS':sites.length===4?'TODOS':key;
 return {destination:label,destinations:sites};
}

const escapeLiteral=value=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");

// Manual inputs only: returns delivery data, never grants a write capability.
export function buildManualLiteralDelivery({baseMaster,requestId,sourceText,title,subtitle,subtitles,paragraphs,excerpt,destinos,destino}={}){
 if(!baseMaster||typeof baseMaster!=='object'||Array.isArray(baseMaster)||baseMaster.CONTROL_EDITORIAL?.LITERAL!==undefined)throw Error('MANUAL_BASE_MASTER_INVALID');
 if(typeof title!=='string'||!title.trim()||!Array.isArray(paragraphs)||!paragraphs.length||paragraphs.some(x=>typeof x!=='string'||!x.trim()))throw Error('MANUAL_LITERAL_TEXT_INVALID');
 if(subtitle!==undefined&&subtitles!==undefined)throw Error('MANUAL_LITERAL_SUBTITLE_AMBIGUOUS');
 if(subtitles!==undefined&&(!Array.isArray(subtitles)||subtitles.some(x=>typeof x!=='string'||!x.trim())))throw Error('MANUAL_LITERAL_SUBTITLES_INVALID');
 const finalSubtitle=subtitles===undefined?(subtitle??''):subtitles.join('\n');
 if(typeof finalSubtitle!=='string')throw Error('MANUAL_LITERAL_SUBTITLE_INVALID');
 const selection=resolveManualSelection({destinos,destino});
 const context=manualContext({requestId,destination:selection.destination,mode:'LITERAL',sourceText});
 const master=JSON.parse(JSON.stringify(baseMaster));
 master.CONTROL_EDITORIAL={...(master.CONTROL_EDITORIAL??{}),ESTADO:'LISTO',MODO_CONTENIDO:'LITERAL'};
 const finalExcerpt=excerpt??paragraphs[0];
 master.SEO={...(master.SEO??{}),TITULO_SEO:title,SUBTITULO:finalSubtitle};
 if(!master.SEO.METADESCRIPCION)master.SEO.METADESCRIPCION=finalExcerpt;
 master.TEXTO_EDITORIAL={TITULO:title,SUBTITULO:finalSubtitle,...(subtitles===undefined?{}:{SUBTITULOS:[...subtitles]}),PARRAFOS:[...paragraphs],ENTRADILLA:paragraphs[0],EN_BREVE:[],SECCIONES:[],CIERRE:null};
 master.PUBLICACION={...(master.PUBLICACION??{}),EXTRACTO:finalExcerpt};master.FUENTES=[];
 master.HTML_FINAL=paragraphs.map(x=>'<p>'+escapeLiteral(x)+'</p>').join('\n');
 master.GUTENBERG_FINAL=paragraphs.map(x=>'<!-- wp:paragraph -->\n<p>'+escapeLiteral(x)+'</p>\n<!-- /wp:paragraph -->').join('\n\n');
 master.GUTENBERG_ENRIQUECIDO_FINAL=master.GUTENBERG_FINAL;
 const checked=validateManualMaster(master,{requestId,context,destination:selection.destination});
 if(!checked.ok)throw Error('MANUAL_LITERAL_DELIVERY_INVALID:'+checked.errors.join(','));
 return {master,requestId,destinos:selection.destinations,destino:selection.destination,modo_contenido:'LITERAL',texto_literal:sourceText};
}


// These controls come from separate MCP arguments or form fields. Source text
// and MASTER data can never select a destination, modality or publication.
export function manualContext({requestId,destination,mode='EDITORIAL',sourceText}={}){
 if(typeof requestId!=='string'||! /^[A-Za-z0-9_-]{16,128}$/.test(requestId)||/^(?:tg_|additional_)/i.test(requestId))throw Error('MANUAL_REQUEST_INVALID');
 if(!['EDITORIAL','LITERAL'].includes(mode))throw Error('MANUAL_CONTENT_MODE_INVALID');
 const selected=resolveManualSelection({destino:destination});
 if(mode==='LITERAL'&&(typeof sourceText!=='string'||!normalizeLiteralText(sourceText)))throw Error('MANUAL_LITERAL_SOURCE_REQUIRED');
 if(mode==='EDITORIAL'&&sourceText!==undefined&&sourceText!=='')throw Error('MANUAL_LITERAL_SOURCE_WITH_EDITORIAL');
 return {schema:'opmx.manual-context.v1',requestId,destination:selected.destination,mode,...(mode==='LITERAL'?{sourceText}:{})};
}

export function validateManualMaster(master,{requestId,context,destination}={}){
 const no=code=>({ok:false,mode:context?.mode??null,errors:[code]});
 if(!master||typeof master!=='object'||Array.isArray(master))return no('MASTER_INVALID');
 if(context===undefined){
  if(![undefined,'EDITORIAL'].includes(master.CONTROL_EDITORIAL?.MODO_CONTENIDO))return no('MANUAL_LITERAL_SELECTION_REQUIRED');
  return {ok:true,mode:'EDITORIAL',errors:[]};
 }
 let bound;
 try{bound=manualContext({requestId:context.requestId,destination:context.destination,mode:context.mode,sourceText:context.sourceText})}catch(error){return no(error.message)}
 if(context.schema!==bound.schema||JSON.stringify(Object.keys(context).sort())!==JSON.stringify(Object.keys(bound).sort())||bound.requestId!==requestId||destination!==undefined&&bound.destination!==resolveManualSelection({destino:destination}).destination)return no('MANUAL_SCOPE_MISMATCH');
 const declared=master.CONTROL_EDITORIAL?.MODO_CONTENIDO??'EDITORIAL';
 if(declared!==bound.mode)return no('MANUAL_CONTENT_MODE_MISMATCH');
 if(bound.mode==='EDITORIAL')return {ok:true,mode:'EDITORIAL',errors:[]};
 const c=master.CONTROL_EDITORIAL,s=master.SEO??{},t=master.TEXTO_EDITORIAL??{},p=t.PARRAFOS;
 if(c.ESTADO!=='LISTO'||c.LITERAL!==undefined)return no('MANUAL_LITERAL_PROFILE_INVALID');
 if(typeof s.TITULO_SEO!=='string'||!s.TITULO_SEO.trim()||new TextEncoder().encode(s.TITULO_SEO).length>2048||typeof s.SUBTITULO!=='string'||s.SUBTITULO.length>500)return no('MANUAL_LITERAL_TITLE_SUBTITLE_INVALID');
 const eq=(a,b)=>{try{return normalizeLiteralText(a)===normalizeLiteralText(b)}catch{return false}};
 if(!eq(t.TITULO,s.TITULO_SEO)||!eq(t.SUBTITULO,s.SUBTITULO)||!Array.isArray(p)||!p.length||p.some(x=>typeof x!=='string'||!x.trim()))return no('MANUAL_LITERAL_TEXT_INVALID');
 if(t.SUBTITULOS!==undefined&&(!Array.isArray(t.SUBTITULOS)||t.SUBTITULOS.some(x=>typeof x!=='string'||!x.trim())||!eq(t.SUBTITULOS.join('\n'),s.SUBTITULO)))return no('MANUAL_LITERAL_SUBTITLES_INVALID');
 for(const key of ['EN_BREVE','SECCIONES'])if(t[key]!==undefined&&(!Array.isArray(t[key])||t[key].length))return no('MANUAL_LITERAL_ADDED_SECTIONS');
 if(t.CIERRE!==undefined&&t.CIERRE!==null&&(typeof t.CIERRE!=='string'||t.CIERRE.trim())||master.FUENTES!==undefined&&(!Array.isArray(master.FUENTES)||master.FUENTES.length))return no('MANUAL_LITERAL_ADDED_TEXT');
 if(![...p,s.SUBTITULO].some(x=>eq(x,master.PUBLICACION?.EXTRACTO)))return no('MANUAL_LITERAL_EXCERPT_NOT_ORIGINAL');
 try{
  for(const key of ['HTML_FINAL','GUTENBERG_FINAL','GUTENBERG_ENRIQUECIDO_FINAL']){
   if(key!=='HTML_FINAL'&&!/<!--\s*wp:paragraph(?:\s|-->)/.test(master[key]??''))throw Error();
   if(!eq(extractLiteralPlainText(master[key]),p.join('\n\n')))throw Error();
  }
  assertLiteralCanonicalText({sourceText:bound.sourceText,title:s.TITULO_SEO,subtitle:s.SUBTITULO,html:master.HTML_FINAL,gutenberg:master.GUTENBERG_FINAL,enriched:master.GUTENBERG_ENRIQUECIDO_FINAL});
 }catch{return no('MANUAL_LITERAL_TEXT_MISMATCH')}
 return {ok:true,mode:'LITERAL',errors:[],profile:{status:'MANUAL_LITERAL_TEXT_VERIFIED',source:'MANUAL_INPUT',requestId,destination:bound.destination,mode:'LITERAL',writesStarted:false,retryPermitted:false}};
}

export function manualPublicationPlan(request,receipt){
 if(!request||request.confirmar_publicacion!=='PUBLICAR'||!['publicar_nota_opmx','publicar_borradores_opmx'].includes(request.operation)||! /^[A-Za-z0-9_-]{16,128}$/.test(request.request_id??'')||/^(?:tg_|additional_)/i.test(request.request_id))throw Error('MANUAL_PUBLICATION_IDENTITY_INVALID');
 const selected=resolveManualSelection({destino:request.destino}),targets={};let slug=request.slug??null;
 if(request.operation==='publicar_nota_opmx'&&(receipt?.request_id!==request.request_id||receipt.status!=='SUCCESS'||receipt.mode!=='DRAFT'))throw Error('PUBLICATION_DRAFT_UNCONFIRMED');
 const keys={OPURO:'oxigenopuro',OPOL:'oxigenopolitico',LIBERAL:'elliberal',HORIZONTE:'horizonte'};
 for(const destination of MANUAL_SITES){
  const id=request.operation==='publicar_nota_opmx'?receipt['post_id_'+destination.toLowerCase()]:request['post_id_'+destination.toLowerCase()];
  if(!selected.destinations.includes(destination)){if(id!==undefined&&id!==null)throw Error('PUBLICATION_SCOPE_MISMATCH');continue}
  if(!Number.isSafeInteger(id)||id<1)throw Error('PUBLICATION_DRAFT_UNCONFIRMED');
  if(request.operation==='publicar_nota_opmx'){
   const r=receipt.targets?.[keys[destination]];
   if(r?.status!=='DRAFT'||r.post_id!==id||slug&&slug!==r.slug)throw Error('PUBLICATION_DRAFT_UNCONFIRMED');slug=r.slug;
  }
  targets[destination]={post_id:id,status:'NOT_ATTEMPTED'};
 }
 if(typeof slug!=='string'||slug.length>200||! /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))throw Error('PUBLICATION_DRAFT_UNCONFIRMED');
 return {operation:request.operation,request_id:request.request_id,destino:selected.destination,slug,requested:selected.destinations,targets,retryPermitted:false};
}

