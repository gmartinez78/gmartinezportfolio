const products: Readonly<Record<string, string>> = Object.freeze({
  "hallacas": "taza-guardame-una-hallaca-navidad-venezolana",
  "pan-de-jamon": "taza-quien-se-comio-el-pan-de-jamon-navidad-venezolana",
  "pesebre": "taza-pesebre-venezolano-navidad-venezolana",
  "gaita": "taza-gaitas-de-diciembre-navidad-venezolana",
  "ponche": "taza-echame-un-poquito-navidad-venezolana",
  "dulces": "taza-dulces-venezolanos-navidad-venezolana",
});
const origins = new Set(["https://greddys.com", "https://www.greddys.com"]);
const api = "https://storefront-api.fourthwall.com/v1";
const shop = "https://greddys-martinez-shop.fourthwall.com";
const currency = "USD";
const price = 1295;
type Variant = { id: string; unitPrice: { value: number; currency: string }; attributes?: { size?: {name?: string} }; stock?: {type?: string} };
function response(payload: unknown, status: number, headers: HeadersInit) {
  return Response.json(payload, {status, headers: new Headers(headers)});
}
Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin") ?? "";
  const headers = {"Access-Control-Allow-Origin": origins.has(origin) ? origin : "null", "Access-Control-Allow-Methods":"POST, OPTIONS", "Access-Control-Allow-Headers":"authorization, apikey, content-type", "Cache-Control":"no-store", "Vary":"Origin"};
  if (!origins.has(origin)) return response({error:"forbidden"},403,headers);
  if (req.method === "OPTIONS") return new Response(null,{status:204,headers});
  if (req.method !== "POST") return response({error:"method_not_allowed"},405,headers);
  if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json") || Number(req.headers.get("content-length")||"0") > 512) return response({error:"invalid_request"},400,headers);
  try {
    const body = await req.text();
    if (body.length > 512) return response({error:"invalid_request"},400,headers);
    const input = JSON.parse(body);
    if (!input || typeof input.slug !== "string" || !Object.hasOwn(products,input.slug)) return response({error:"unknown_product"},404,headers);
    const token = Deno.env.get("FOURTHWALL_STOREFRONT_TOKEN");
    if (!token?.startsWith("ptkn_")) return response({error:"checkout_unavailable"},503,headers);
    const query = new URLSearchParams({storefront_token:token,currency});
    const p = await fetch(api + "/products/" + encodeURIComponent(products[input.slug]) + "?" + query, {signal:AbortSignal.timeout(6000), redirect:"error"});
    if (!p.ok) return response({error:"product_unavailable", upstreamStatus:p.status},503,headers);
    const product = await p.json();
    if (product.state?.type !== "AVAILABLE" || product.access?.type !== "PUBLIC" || !Array.isArray(product.variants) || product.variants.length !== 1) return response({error:"product_unavailable"},409,headers);
    const v: Variant = product.variants[0];
    const size = v.attributes?.size?.name?.replace(/\s+/g,"").toLowerCase();
    if (!/^[\da-f-]{36}$/i.test(v.id) || size !== "11oz" || v.unitPrice?.currency !== currency || Math.round(v.unitPrice.value*100) !== price || v.stock?.type !== "UNLIMITED") return response({error:"product_unavailable"},409,headers);
    const cartResponse = await fetch(api + "/carts?" + query,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({items:[{variantId:v.id,quantity:1}]}),signal:AbortSignal.timeout(6000),redirect:"error"});
    if (!cartResponse.ok) return response({error:"checkout_unavailable"},503,headers);
    const cart = await cartResponse.json();
    if (typeof cart.id !== "string" || !/^[a-zA-Z0-9_-]{8,100}$/.test(cart.id) || cart.items?.length !== 1 || cart.items[0]?.quantity !== 1 || cart.items[0]?.variant?.id !== v.id) return response({error:"checkout_unavailable"},503,headers);
    const url = new URL("/checkout/",shop);
    url.searchParams.set("cartId",cart.id);
    url.searchParams.set("cartCurrency",currency);
    return response({checkoutUrl:url.href},200,headers);
  } catch {
    return response({error:"checkout_unavailable"},503,headers);
  }
});