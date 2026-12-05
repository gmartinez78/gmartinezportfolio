"use client";

import { useEffect, useRef, useState } from "react";

type Variant = { id: string; name: string; size: string; color: string; price: number; available: boolean };
type Product = { slug: string; name: string; description: string; images: string[]; variants: Variant[] };
type CatalogData = { products: Product[]; collections: { slug: string; name: string; slugs: string[] }[]; currency: "USD" };
const endpoint = "https://jpkmliflotczqcynkdqe.supabase.co/functions/v1/fourthwall-store";
const checkoutOrigin = "https://greddys-martinez-shop.fourthwall.com";
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
const auth = { apikey:key, Authorization:"Bearer "+key };
const price = (value: number) => "US$"+new Intl.NumberFormat("es-ES",{minimumFractionDigits:2,maximumFractionDigits:2}).format(value);
const buttonStyle = "inline-flex min-h-11 items-center justify-center rounded-full bg-[#0e2951] px-5 py-2 text-sm font-semibold text-white hover:bg-[#195486] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e6fb4] disabled:opacity-65";
const plainButton = "inline-flex min-h-11 items-center justify-center rounded-full border border-[#d7e8f7] bg-white px-4 py-2 text-sm font-medium text-[#0e2951] hover:border-[#1183D0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e6fb4]";

function ProductDetail({ product, close, refresh }: { product:Product; close:()=>void; refresh:()=>void }) {
  const box=useRef<HTMLDialogElement>(null);
  const [photo, setPhoto]=useState(0);
  const [variantId, setVariantId]=useState(product.variants.find(v=>v.available)?.id??"");
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const choice=product.variants.find(v=>v.id===variantId);
  useEffect(()=>{
    const dialog=box.current;
    if(dialog&&!dialog.open)dialog.showModal();
    return ()=>{if(dialog?.open)dialog.close();};
  },[]);
  async function buy() {
    if(!choice?.available||busy) return;
    setBusy(true);setMessage("");
    try{
      const response=await fetch(endpoint,{method:"POST",headers:{...auth,"Content-Type":"application/json"},body:JSON.stringify({slug:product.slug,variantId:choice.id,price:choice.price}),signal:AbortSignal.timeout(15000)});
      if(response.status===409){setMessage("El precio o la disponibilidad cambió. Vuelve a abrir la ficha para actualizarla.");refresh();return;}
      if(!response.ok)throw new Error();
      const body=await response.json(), url=new URL(body.checkoutUrl);
      if(url.origin!==checkoutOrigin||url.pathname!=="/checkout/"||!url.searchParams.get("cartId"))throw new Error();
      window.location.assign(url.href);
    }catch{setMessage("No se pudo abrir el pago. Inténtalo otra vez.");}
    finally{setBusy(false);}
  }
  return <dialog ref={box} onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===e.currentTarget)close();}} aria-labelledby="product-name" className="m-auto max-h-[92dvh] w-[calc(100%-1.25rem)] max-w-4xl overflow-auto rounded-[24px] border border-[#d7e8f7] bg-white p-0 text-[#0e2951] shadow-2xl backdrop:bg-[#0e2951]/55">
    <div className="p-5 sm:p-8">
      <div className="mb-3 flex justify-end"><button type="button" className={plainButton} onClick={close}>Cerrar <span aria-hidden="true" className="ml-1">×</span></button></div>
      <div className="grid gap-6 md:grid-cols-2 md:gap-9">
        <div>
          <div className="relative aspect-square overflow-hidden rounded-xl bg-[#f5f8fc]">
            {product.images[photo] ? <img src={product.images[photo]} alt={product.name+" · vista "+(photo+1)} className="h-full w-full object-contain" /> : <p className="grid h-full place-items-center text-sm">Sin imagen</p>}
          </div>
          {product.images.length>1&&<div className="mt-3 flex gap-2 overflow-auto px-1 pb-1" aria-label="Vistas del producto">{product.images.map((image,index)=><button type="button" key={image} aria-label={"Ver foto "+(index+1)} aria-pressed={photo===index} onClick={()=>setPhoto(index)} className={"h-[4.25rem] w-[4.25rem] shrink-0 overflow-hidden rounded-lg border bg-[#f5f8fc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0e6fb4] "+(photo===index?"border-[#0e6fb4]":"border-[#d7e8f7]")}><img src={image} loading="lazy" alt="" className="h-full w-full object-contain" /></button>)}</div>}
        </div>
        <div className="pt-1">
          <h2 id="product-name" className="text-balance text-3xl font-semibold leading-tight tracking-tight">{product.name}</h2>
          {product.description&&<p className="mt-4 whitespace-pre-line text-sm leading-6 text-[#5c5960]">{product.description}</p>}
          {product.variants.length>1&&<div className="mt-5">
            <label htmlFor="shop-variant" className="mb-1 block text-sm font-semibold">Opciones</label>
            <select id="shop-variant" value={variantId} onChange={e=>{setVariantId(e.target.value);setMessage("");}} className="min-h-11 w-full rounded-lg border border-[#b8cfe1] bg-white p-2 text-sm">
              {!choice&&<option value="">Elige una opción</option>}
              {product.variants.map(v=><option key={v.id} value={v.id} disabled={!v.available}>{[v.color,v.size].filter(Boolean).join(" · ")||v.name||"Estándar"}{!v.available?" · No disponible":""}</option>)}
            </select>
          </div>}
          {choice&&<p className="mt-5 text-lg font-semibold">{price(choice.price)}</p>}
          <button type="button" disabled={!choice?.available||busy} onClick={buy} className={buttonStyle+" mt-4"}>{busy?"Abriendo el pago…":choice?.available?"Comprar":"No disponible"}</button>
          {message&&<p role="status" className="mt-3 text-sm text-[#8e2746]">{message}</p>}
          <p className="mt-4 text-xs leading-5 text-[#5c5960]">Paga en Fourthwall. El envío y los impuestos se calculan allí.</p>
        </div>
      </div>
    </div>
  </dialog>;
}

export default function LiveCatalog() {
  const [catalog,setCatalog]=useState<CatalogData>();
  const [error,setError]=useState(false);
  const [version,setVersion]=useState(0);
  const [section,setSection]=useState("");
  const [detail,setDetail]=useState<Product>();
  const previous=useRef<HTMLButtonElement|null>(null);
  const refresh=()=>setVersion(x=>x+1);
  useEffect(()=>{
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),19000);
    setError(false);
    (async()=>{
      try{
        if(!key)throw new Error();
        const response=await fetch(endpoint,{headers:auth,signal:controller.signal,cache:"no-store"});
        if(!response.ok)throw new Error();
        const body=await response.json();
        if(!Array.isArray(body.products)||!Array.isArray(body.collections))throw new Error();
        if(!controller.signal.aborted)setCatalog(body);
      }catch{if(!controller.signal.aborted || !controller.signal.reason || controller.signal.reason.name==="AbortError")setError(true);}
      finally{clearTimeout(timeout);}
    })();
    return ()=>{clearTimeout(timeout);controller.abort("closed");};
  },[version]);
  function close(){
    setDetail(undefined);
    requestAnimationFrame(()=>previous.current?.focus());
  }
  if(error&&!catalog)return <div role="status" className="pb-14 text-sm text-[#5c5960]"><p>No se pudo cargar el catálogo en este momento.</p><button className={plainButton+" mt-3"} type="button" onClick={refresh}>Reintentar</button></div>;
  if(!catalog)return <p role="status" className="pb-14 text-sm text-[#5c5960]">Cargando la tienda…</p>;
  const selected=catalog.collections.find(c=>c.slug===section);
  const products=selected?catalog.products.filter(p=>selected.slugs.includes(p.slug)):catalog.products;
  return <>
    {catalog.collections.length>0&&<div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Colecciones">
      {[{slug:"",name:"Todos"},...catalog.collections].map(c=><button type="button" key={c.slug} className={section===c.slug?buttonStyle:plainButton} aria-pressed={section===c.slug} onClick={()=>setSection(c.slug)}>{c.name}</button>)}
    </div>}
    {products.length===0&&<p className="pb-12 text-[#5c5960]">Todavía no hay productos publicados para mostrar.</p>}
    <section aria-label="Productos" className="grid gap-5 pb-10 sm:grid-cols-2 lg:grid-cols-3">
      {products.map(p=>{
        const values=p.variants.filter(v=>v.available).map(v=>v.price);
        const minimum=values.length?Math.min(...values):null;
        const max=values.length?Math.max(...values):null;
        return <article key={p.slug} className="flex flex-col overflow-hidden rounded-[18px] border border-[#d7e8f7] bg-white p-4 shadow-[0_4px_18px_rgba(14,41,81,0.04)] sm:p-5">
          <div className="relative aspect-[5/4] overflow-hidden rounded-xl bg-[#f5f8fc]">{p.images[0]?<img src={p.images[0]} alt={p.name} loading="lazy" className="absolute inset-0 h-full w-full object-contain" />:<p className="grid h-full place-items-center text-sm text-[#5c5960]">Sin imagen</p>}</div>
          <h2 className="mt-4 text-xl font-semibold leading-snug text-[#0e2951]">{p.name}</h2>
          <p className="mt-2 text-sm font-medium text-[#5c5960]">{minimum===null?"No disponible":(minimum!==max?"Desde ":"")+price(minimum)}</p>
          <div className="mt-auto pt-4"><button type="button" aria-label={"Ver detalles de "+p.name} className={plainButton} onClick={e=>{previous.current=e.currentTarget;setDetail(p);}}>Ver detalles <span aria-hidden="true" className="ml-2">→</span></button></div>
        </article>;
      })}
    </section>
    {detail&&<ProductDetail key={detail.slug} product={detail} close={close} refresh={refresh} />}
  </>;
}