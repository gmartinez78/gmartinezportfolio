"use client";
import { useId, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { getBookLink, type Book, type BookLocale } from './books';
import { requestMarket } from './market-location';
import { trackBookAmazonClick } from '@/lib/analytics';

export function GeoPurchase({book,locale,className,helperClassName,children}:{book:Book;locale:BookLocale;className:string;helperClassName:string;children:ReactNode}) {
  const en=locale==='en';
  const descriptionId=useId();
  const pendingRef=useRef(false);
  const [pending,setPending]=useState(false);
  const initial=getBookLink(book,'US');
  if(!initial.direct) return null;
  async function activate(event:MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    if(pendingRef.current) return;
    pendingRef.current=true; setPending(true);
    // Open from the user gesture to preserve existing external-tab behavior;
    // if the browser blocks it, navigate this tab after resolving the country.
    let popup:Window|null=null;
    try {
      popup=window.open('about:blank','_blank');
      if(popup){popup.opener=null; popup.document.title=en?'Opening Amazon…':'Abriendo Amazon…'; popup.document.body.textContent=en?'Choosing your local Amazon store…':'Seleccionando tu tienda de Amazon…'; window.focus();}
    }catch{popup=null;}
    let country:import('./books').MarketCode='US';
    try {country=await requestMarket(navigator.geolocation,async(lat,lon)=>(await import('./market-geo')).countryAt(lat,lon));} catch {/* Country unavailable; use USA. */}
    let link=getBookLink(book,country);
    if(!link.direct){country='US';link=initial;}
    if(!popup?.closed){
      if(event.isTrusted) trackBookAmazonClick(book.slug,country);
      if(popup) popup.location.replace(link.url); else window.location.assign(link.url);
    }
    pendingRef.current=false;setPending(false);
  }
  return <>
    <a className={className} href={initial.url} target="_blank" rel="noopener noreferrer" aria-describedby={descriptionId} aria-busy={pending} aria-label={`${en?'Buy on Amazon':'Comprar en Amazon'}: ${book.title}`} onClick={activate} onAuxClick={event=>{if(event.button===1) void activate(event);}}>{children}</a>
    <p id={descriptionId} className={helperClassName} aria-live="polite">{pending ? (en?'Choosing your Amazon store…':'Seleccionando tu tienda de Amazon…') : (en?'Allow location to find your Amazon store. Otherwise, Amazon USA.':'Permite la ubicación para elegir tu Amazon. Si no, Amazon EE. UU.')}</p>
  </>;
}
