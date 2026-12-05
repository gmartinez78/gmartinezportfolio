const API = "https://storefront-api.fourthwall.com/v1";
const SHOP = "https://greddys-martinez-shop.fourthwall.com";
const USD = "USD";
const origins = new Set(["https://greddys.com", "https://www.greddys.com"]);
const cleanSlug = (x: unknown): x is string => typeof x === "string" && /^[a-z0-9][a-z0-9-]{0,199}$/i.test(x);
const cleanId = (x: unknown): x is string => typeof x === "string" && /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(x);
const string = (x: unknown, max = 180) => typeof x === "string" ? x.trim().slice(0,max) : "";
const description = (x: unknown) => string(x,12000).replace(/<(?:\/p|\/li|\/div|br\s*\/?)>/gi,"\n").replace(/<[^>]*>/g,"").replace(/&(?:nbsp|amp|lt|gt|quot|apos|#39);/g, (s) => ({"&nbsp;":" ","&amp;":"&","&lt;":"<","&gt;":">","&quot;":'"',"&apos;":"'","&#39;":"'"}[s] ?? s)).replace(/\n{3,}/g,"\n\n").trim();
type Raw = Record<string, any>;
const image = (obj: Raw) => {
  try {
    const u = new URL(obj?.url);
    if(u.protocol === "https:" && !u.username && !u.password && !u.port && ["cdn.fourthwall.com","imgproxy.fourthwall.dev"].includes(u.hostname)) return u.href;
  } catch {}
  return null;
};
function available(v: Raw) {
  const s = v?.stock;
  return v?.state?.type !== "UNAVAILABLE" && (s?.type === "UNLIMITED" || (s?.type === "LIMITED" && Number(s.quantity ?? s.amount ?? s.available) > 0));
}
function variant(v: Raw) {
  if(!cleanId(v?.id) || v?.unitPrice?.currency !== USD || !Number.isFinite(v?.unitPrice?.value) || v.unitPrice.value < 0) return null;
  return {id:v.id, name:string(v.name), size:string(v.attributes?.size?.name), color:string(v.attributes?.color?.name), price:v.unitPrice.value, available:available(v)};
}
function product(p: Raw) {
  if(p?.access?.type !== "PUBLIC" || p?.state?.type !== "AVAILABLE" || !cleanSlug(p.slug) || !string(p.name)) return null;
  return {slug:p.slug,name:string(p.name),description:description(p.description),images:Array.from(new Set((Array.isArray(p.images) ? p.images : []).slice(0,20).map(image).filter(Boolean))),variants:(Array.isArray(p.variants)?p.variants:[]).slice(0,100).map(variant).filter(Boolean)};
}
async function call(token: string,path: string, search: Record<string,string> = {}, payload?: unknown) {
  const qs = new URLSearchParams({storefront_token:token,currency:USD,...search});
  const response = await fetch(API+path+"?"+qs,{signal:AbortSignal.timeout(6000),redirect:"error",...(payload ? {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)} : {})});
  if (!response.ok) throw new Error("upstream_"+response.status);
  return await response.json();
}
async function list(token: string,path: string) {
  const out: Raw[] = [];
  for(let page=0; page<6;page++){
    const result = await call(token,path,{page:String(page),size:"50"});
    const entries = Array.isArray(result) ? result : result.results;
    if(!Array.isArray(entries)) throw new Error("invalid_catalog");
    out.push(...entries);
    if(!result.paging?.hasNextPage) break;
  }
  return out;
}
Deno.serve(async (req:Request) => {
  const origin=req.headers.get("origin") ?? "";
  const headers={"Access-Control-Allow-Origin":origins.has(origin)?origin:"null","Access-Control-Allow-Methods":"GET, POST, OPTIONS","Access-Control-Allow-Headers":"authorization, apikey, content-type","Vary":"Origin","Cache-Control":"no-store"};
  const json=(body:unknown,status=200)=>Response.json(body,{status,headers});
  if(!origins.has(origin))return json({error:"forbidden"},403);
  if(req.method==="OPTIONS")return new Response(null,{status:204,headers});
  const token=Deno.env.get("FOURTHWALL_STOREFRONT_TOKEN");
  if(!token?.startsWith("ptkn_"))return json({error:"unavailable"},503);
  try{
    if(req.method==="GET"){
      const [rawProducts,rawCollections] = await Promise.all([list(token,"/collections/all/products"),list(token,"/collections")]);
      const products = Array.from(new Map(rawProducts.map(product).filter(p=>p!==null).map(p=>[p.slug,p])).values());
      const publicSlugs=new Set(products.map(p=>p.slug));
      const eligible=rawCollections.filter(c=>cleanSlug(c.slug)&&c.slug!=="all"&&string(c.name)&&(!c.access?.type||c.access.type==="PUBLIC"));
      const collections=[];
      for(let i=0;i<Math.min(eligible.length,24);i+=4){
        const next=await Promise.all(eligible.slice(i,i+4).map(async c=>{
          const members=await list(token,"/collections/"+encodeURIComponent(c.slug)+"/products");
          const slugs=Array.from(new Set(members.map(p=>p.slug).filter(p=>publicSlugs.has(p))));
          return {slug:c.slug,name:string(c.name),slugs};
        }));
        collections.push(...next.filter(c=>c.slugs.length));
      }
      return json({products,collections,currency:USD});
    }
    if(req.method!=="POST")return json({error:"method_not_allowed"},405);
    if(!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")||Number(req.headers.get("content-length")||"0")>512)return json({error:"invalid"},400);
    const raw=await req.text();
    if(raw.length>512)return json({error:"invalid"},400);
    let input;
    try{input=JSON.parse(raw);}catch{return json({error:"invalid"},400);}
    if(!input||!cleanSlug(input.slug)||!cleanId(input.variantId)||typeof input.price!=="number"||!Number.isFinite(input.price))return json({error:"invalid"},400);
    const exact=product(await call(token,"/products/"+encodeURIComponent(input.slug)));
    const chosen=exact?.slug===input.slug&&exact.variants.find(v=>v!==null&&v.id===input.variantId);
    if(!chosen||!chosen.available||chosen.price!==input.price)return json({error:"availability_changed"},409);
    const cart=await call(token,"/carts",{}, {items:[{variantId:chosen.id,quantity:1}]});
    if(typeof cart.id!=="string"||!/^[a-zA-Z0-9_-]{8,100}$/.test(cart.id)||cart.items?.length!==1||cart.items[0]?.quantity!==1||cart.items[0]?.variant?.id!==chosen.id||cart.items[0]?.variant?.unitPrice?.value!==chosen.price)return json({error:"checkout_unavailable"},503);
    const href=new URL("/checkout/",SHOP);
    href.searchParams.set("cartCurrency",USD);
    href.searchParams.set("cartId",cart.id);
    return json({checkoutUrl:href.href});
  }catch(error){console.warn("Fourthwall storefront request failed:",error instanceof Error && /^upstream_\d{3}$/.test(error.message)?error.message:"request_error");return json({error:"unavailable"},503);}
});