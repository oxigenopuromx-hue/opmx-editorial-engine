// Pure classification of four destinations. Catalog arguments must come from
// authenticated CMS reads. No result from this module authorizes any write.
export const classificationSites=Object.freeze(['OPURO','OPOL','LIBERAL','HORIZONTE']);
const object=x=>x&&typeof x==='object'&&!Array.isArray(x);
const positive=x=>Number.isSafeInteger(x)&&x>0;
const fold=x=>String(x).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();
const slug=x=>typeof x==='string'&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(x);
const fail=field=>{throw Object.assign(Error('INITIAL_CLASSIFICATION_UNCONFIRMED'),{field})};
function rows(value,field,{parents=false,allowEmpty=false}={}){
 if(!Array.isArray(value)||value.length>10000||!allowEmpty&&!value.length)fail(field);
 const ids=new Set(),slugs=new Set();
 for(const r of value){if(!object(r)||!positive(r.id)||typeof r.name!=='string'||!r.name.trim()||!slug(r.slug)||ids.has(r.id)||slugs.has(r.slug)||parents&&(!Number.isSafeInteger(r.parent)||r.parent<0))fail(field);ids.add(r.id);slugs.add(r.slug)}
 if(parents&&value.some(r=>r.parent!==0&&!ids.has(r.parent)))fail(field);
 return value.map(r=>({id:r.id,name:r.name,slug:r.slug,...(parents?{parent:r.parent}:{})}));
}
export function initialCatalogFromToolPages(site,pages){
 if(!['OPURO','OPOL','LIBERAL'].includes(site)||!Array.isArray(pages)||!pages.length||pages.length>100)fail('catalog.'+site);
 const total=pages[0]?.totalPages;if(!positive(total)||total!==pages.length)fail('catalog.'+site);
 for(const [i,p]of pages.entries())if(p.status!==200||p.site!==site||p.page!==i+1||p.totalPages!==total||!Array.isArray(p.body)||p.body.length>100||i<total-1&&p.body.length!==100)fail('catalog.'+site);
 return {site,categories:rows(pages.flatMap(p=>p.body),'catalog.'+site,{parents:true})};
}
export function initialCatalogFromHttp(site,responses){
 if(!Array.isArray(responses)||!responses.length)fail('catalog.'+site);
 const pages=responses.map((r,i)=>{
  const header=n=>Object.entries(r.headers??{}).find(([k])=>k.toLowerCase()===n)?.[1];
  const totalPages=Number(header('x-wp-totalpages')),totalItems=Number(header('x-wp-total'));
  if(r.statusCode!==200||!positive(totalItems)||!positive(totalPages)||totalPages!==Math.ceil(totalItems/100)||totalPages!==responses.length||!Array.isArray(r.body)||r.body.length!==(i<totalPages-1?100:totalItems-100*(totalPages-1)))fail('catalog.'+site);
  return {status:r.statusCode,site,page:i+1,totalPages,body:r.body};
 });
 const result=initialCatalogFromToolPages(site,pages);if(result.categories.length!==Number(Object.entries(responses[0].headers).find(([k])=>k.toLowerCase()==='x-wp-total')?.[1]))fail('catalog.'+site);return result;
}
export function initialHorizonteCatalog(response){
 if(response?.status!==200||response.site!=='HORIZONTE'||response.page!==1||response.totalPages!==1||!object(response.catalog)||response.editorialClassification?.schemaVersion!==1)fail('catalog.HORIZONTE');
 const catalog={};for(const k of ['category','ehc_topic','ehc_region','ehc_municipality'])catalog[k]=rows(response.catalog[k],'catalog.HORIZONTE.'+k,{allowEmpty:k==='ehc_municipality'});
 const authority=response.editorialClassification.items;
 if(!Array.isArray(authority)||!authority.length||authority.length>100||new Set(authority.map(r=>r.slug)).size!==authority.length)fail('catalog.HORIZONTE.editorial');
 for(const r of authority)if(!slug(r.slug)||typeof r.name!=='string'||!positive(r.categoryId)||!positive(r.topicId)||catalog.category.filter(c=>c.slug===r.slug&&c.id===r.categoryId).length!==1||catalog.ehc_topic.filter(c=>c.slug===r.slug&&c.id===r.topicId).length!==1)fail('catalog.HORIZONTE.editorial');
 return {site:'HORIZONTE',...catalog,editorial:authority.map(r=>({...r}))};
}
function select(list,value,id,field){
 if(typeof value!=='string'||!value.trim())fail(field);
 const found=list?.filter(r=>(r.slug===value||fold(r.name)===fold(value))&&(id===undefined||r.id===id));if(found?.length!==1)fail(field);return found[0];
}
export function assertInitialClassificationShape(master){
 for(const site of classificationSites){const c=master?.CATEGORIAS?.[site];if(!object(c)||typeof c.PRINCIPAL!=='string'||!c.PRINCIPAL.trim()||!positive(c.PRINCIPAL_ID))fail('CATEGORIAS.'+site+'.PRINCIPAL');}
 const h=master.CATEGORIAS.HORIZONTE;
 if(!slug(h.PRINCIPAL)||h.TEMA!==h.PRINCIPAL||!positive(h.TEMA_ID))fail('CATEGORIAS.HORIZONTE.TEMA');
 if(!['bcs','mexico','mundo'].includes(h.REGION)||!positive(h.REGION_ID))fail('CATEGORIAS.HORIZONTE.REGION');
 if(!Object.hasOwn(h,'MUNICIPIO')||!Object.hasOwn(h,'MUNICIPIO_ID')||h.MUNICIPIO===null&&h.MUNICIPIO_ID!==null||h.MUNICIPIO!==null&&(!slug(h.MUNICIPIO)||!positive(h.MUNICIPIO_ID)||h.REGION!=='bcs'))fail('CATEGORIAS.HORIZONTE.MUNICIPIO');
 if(!['news','analysis','opinion'].includes(h.TIPO))fail('CATEGORIAS.HORIZONTE.TIPO');
 return true;
}
export function validateInitialClassifications(master,catalogs){
 try{
  assertInitialClassificationShape(master);
  for(const site of ['OPURO','OPOL','LIBERAL']){const c=master.CATEGORIAS[site],list=catalogs?.[site]?.categories;if(catalogs?.[site]?.site!==site)fail('catalog.'+site);rows(list,'catalog.'+site,{parents:true});const p=select(list,c.PRINCIPAL,c.PRINCIPAL_ID,'CATEGORIAS.'+site+'.PRINCIPAL');if(p.name!==c.PRINCIPAL)fail('CATEGORIAS.'+site+'.PRINCIPAL');if(site==='OPOL'&&c.SECUNDARIA!==undefined&&c.SECUNDARIA!==null){const s=select(list,c.SECUNDARIA,c.SECUNDARIA_ID,'CATEGORIAS.OPOL.SECUNDARIA');if(s.name!==c.SECUNDARIA||s.parent!==p.id||!positive(c.SECUNDARIA_ID))fail('CATEGORIAS.OPOL.SECUNDARIA')}else if(site==='OPOL'&&c.SECUNDARIA_ID!==undefined&&c.SECUNDARIA_ID!==null)fail('CATEGORIAS.OPOL.SECUNDARIA')}
  if(master.SEO?.CATEGORIA!==master.CATEGORIAS.OPURO.PRINCIPAL)fail('SEO.CATEGORIA');
  const h=master.CATEGORIAS.HORIZONTE,c=catalogs?.HORIZONTE;if(c?.site!=='HORIZONTE')fail('catalog.HORIZONTE');
  const principal=select(c.category,h.PRINCIPAL,h.PRINCIPAL_ID,'CATEGORIAS.HORIZONTE.PRINCIPAL'),topic=select(c.ehc_topic,h.TEMA,h.TEMA_ID,'CATEGORIAS.HORIZONTE.TEMA');
  if(c.editorial?.filter(r=>r.slug===principal.slug&&r.categoryId===principal.id&&r.topicId===topic.id).length!==1)fail('CATEGORIAS.HORIZONTE.PRINCIPAL');
  select(c.ehc_region,h.REGION,h.REGION_ID,'CATEGORIAS.HORIZONTE.REGION');
  if(h.MUNICIPIO!==null){if(!['la-paz','los-cabos','comondu','loreto','mulege'].includes(h.MUNICIPIO))fail('CATEGORIAS.HORIZONTE.MUNICIPIO');select(c.ehc_municipality,h.MUNICIPIO,h.MUNICIPIO_ID,'CATEGORIAS.HORIZONTE.MUNICIPIO')}
  return {ok:true,sites:[...classificationSites],writeAuthorized:false};
 }catch(e){return {ok:false,field:e.field??'CATEGORIAS',code:'INITIAL_CLASSIFICATION_UNCONFIRMED',writeAuthorized:false}}
}
export function applyInitialClassifications(master,catalogs,decisions){
 if(!object(master)||!object(decisions)||classificationSites.some(s=>!object(decisions[s])))fail('CATEGORIAS');
 const result=JSON.parse(JSON.stringify(master));result.CATEGORIAS={...(result.CATEGORIAS??{})};
 for(const site of ['OPURO','OPOL','LIBERAL']){const d=decisions[site],p=select(catalogs?.[site]?.categories,d.category,d.categoryId,'CATEGORIAS.'+site+'.PRINCIPAL');const value={PRINCIPAL:p.name,PRINCIPAL_ID:p.id};if(site==='OPOL'&&d.secondary!==undefined&&d.secondary!==null){const s=select(catalogs.OPOL.categories,d.secondary,d.secondaryId,'CATEGORIAS.OPOL.SECUNDARIA');if(s.parent!==p.id)fail('CATEGORIAS.OPOL.SECUNDARIA');value.SECUNDARIA=s.name;value.SECUNDARIA_ID=s.id}result.CATEGORIAS[site]=value;}
 const d=decisions.HORIZONTE,c=catalogs.HORIZONTE,p=select(c?.category,d.category,d.categoryId,'CATEGORIAS.HORIZONTE.PRINCIPAL'),t=select(c?.ehc_topic,p.slug,undefined,'CATEGORIAS.HORIZONTE.TEMA'),r=select(c?.ehc_region,d.region,d.regionId,'CATEGORIAS.HORIZONTE.REGION');
 if(!Object.hasOwn(d,'municipality'))fail('CATEGORIAS.HORIZONTE.MUNICIPIO');
 const municipality=d.municipality===null?null:select(c.ehc_municipality,d.municipality,d.municipalityId,'CATEGORIAS.HORIZONTE.MUNICIPIO');
 const kind=({noticia:'news',analisis:'analysis',opinion:'opinion',news:'news',analysis:'analysis'})[fold(d.kind)];
 result.CATEGORIAS.HORIZONTE={PRINCIPAL:p.slug,PRINCIPAL_ID:p.id,TEMA:t.slug,TEMA_ID:t.id,REGION:r.slug,REGION_ID:r.id,MUNICIPIO:municipality?.slug??null,MUNICIPIO_ID:municipality?.id??null,TIPO:kind};
 result.SEO={...(result.SEO??{}),CATEGORIA:result.CATEGORIAS.OPURO.PRINCIPAL};
 const checked=validateInitialClassifications(result,catalogs);if(!checked.ok)fail(checked.field);return result;
}
