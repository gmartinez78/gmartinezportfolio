import type { MarketCode } from './books';

export const LOCATION_WAIT_MS = 12000;
/** Called only by an explicit Amazon purchase action. No requests to a geocoder. */
export function requestMarket(geo: Geolocation | undefined, lookup: (latitude: number, longitude: number) => MarketCode | Promise<MarketCode>, waitMs = LOCATION_WAIT_MS): Promise<MarketCode> {
  if(!geo) return Promise.resolve('US');
  return new Promise(resolve=>{
    let complete=false;
    const finish=(code: MarketCode)=>{if(complete) return; complete=true; clearTimeout(timer); resolve(code);};
    const timer=setTimeout(()=>finish('US'),waitMs);
    try {
      geo.getCurrentPosition(position=>{
        if(complete) return;
        try {Promise.resolve(lookup(position.coords.latitude,position.coords.longitude)).then(finish,()=>finish('US'));} catch {finish('US');}
      },()=>finish('US'),{enableHighAccuracy:false,maximumAge:0,timeout:waitMs});
    } catch {finish('US');}
  });
}
