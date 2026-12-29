import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.105.1";
const ORIGINS = new Set(["https://greddys.com","https://www.greddys.com"]);
const BOOKS = new Set(["viaja-a-valencia","abc-de-animales-de-venezuela","abc-dulces-caseros","simon-bolivar","jose-gregorio-hernandez","la-chinita-tesoro-del-lago-de-maracaibo"]);
const VERSION = "2026-12-29-release-only-v1";
const rate = new Map<string,{count:number;until:number}>();
const secret = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const url = Deno.env.get("SUPABASE_URL") ?? "";
const admin = secret && url ? createClient(url, secret, {auth:{persistSession:false,autoRefreshToken:false}}) : null;
const pepper = crypto.getRandomValues(new Uint8Array(32));
async function hashed(value:string) { const bytes=new TextEncoder().encode(value);const combined=new Uint8Array(pepper.length+bytes.length);combined.set(pepper);combined.set(bytes,pepper.length);return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",combined)),b=>b.toString(16).padStart(2,"0")).join(""); }
Deno.serve(async (req:Request) => {
  const origin=req.headers.get("origin") ?? "";
  const headers:Record<string,string>={"Content-Type":"application/json","Cache-Control":"no-store","Vary":"Origin","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"content-type,apikey,authorization"};
  if(ORIGINS.has(origin)) headers["Access-Control-Allow-Origin"]=origin;
  const reply=(status:number,body:unknown)=>new Response(JSON.stringify(body),{status,headers});
  if(!ORIGINS.has(origin)) return reply(403,{ok:false,error:"forbidden"});
  if(req.method==="OPTIONS")return new Response(null,{status:204,headers});
  if(req.method!=="POST") return reply(405,{ok:false,error:"method"});
  if(!admin)return reply(503,{ok:false,error:"unavailable"});
  const len=Number(req.headers.get("content-length")||"0");
  if(len>4096)return reply(413,{ok:false,error:"too_large"});
  const ip=(req.headers.get("cf-connecting-ip")||req.headers.get("x-forwarded-for")?.split(",")[0]||"unknown").trim().slice(0,128);
  const key=await hashed(ip);const t=Date.now(); for(const [k,v] of rate){if(v.until<t)rate.delete(k)}
  if(rate.size>20000)return reply(429,{ok:false,error:"rate"});
  const bucket=rate.get(key); if(bucket && bucket.count>=8)return reply(429,{ok:false,error:"rate"}); rate.set(key,{count:(bucket?.count??0)+1,until:bucket?.until??t+600000});
  let b;try{ const raw=await req.text();if(raw.length>4096)return reply(413,{ok:false,error:"too_large"});b=JSON.parse(raw);}catch{return reply(400,{ok:false,error:"invalid"})}
  if(!b||typeof b!=="object"||Array.isArray(b))return reply(400,{ok:false,error:"invalid"});
  const name=typeof b.name==="string"?b.name.trim():"";
  const email=typeof b.email==="string"?b.email.trim().toLowerCase():"";
  if(b.website!==""||b.consent!==true||b.consentVersion!==VERSION||name.length<1||name.length>120||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!BOOKS.has(b.bookSlug)||!["es","en"].includes(b.locale))return reply(400,{ok:false,error:"invalid"});
  const {error}=await admin.from("book_release_interests").upsert({name,email,book_slug:b.bookSlug,locale:b.locale,consent:true,consent_version:VERSION},{onConflict:"email,book_slug",ignoreDuplicates:true});
  if(error){return reply(503,{ok:false,error:"unavailable"});}
  return reply(200,{ok:true});
});