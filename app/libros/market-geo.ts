import boundaries from './market-boundaries.json';
import type { MarketCode } from './books';

// Public-domain Natural Earth 1:10m Admin 0 country boundaries, rounded to four decimals.
// https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-countries/
// Only workbook-supported marketplaces are included (France: mainland & Corsica).
// All other coordinates, ocean points, and errors use US. No network geocoder.
type Polygon = number[][][];
// Delta-encoded, quantized coordinate rings keep the local data compact.
function decodeRing(encoded: string): number[][] {
  let index=0, x=0, y=0;
  function read():number {let n=0, shift=0, ch=0; do {ch=encoded.charCodeAt(index++)-63;n|=(ch&31)<<shift;shift+=5;}while(ch>=32);return (n&1)?~(n>>>1):n>>>1;}
  const points:number[][]=[];
  while(index<encoded.length){x+=read();y+=read();points.push([x/10000,y/10000]);}
  return points;
}
const shapes:Record<string,Polygon[]>=Object.fromEntries(Object.entries(boundaries).map(([code,polygons])=>[code,polygons.map(poly=>poly.map(decodeRing))]));
function insideRing(x: number, y: number, ring: number[][]): boolean {
  let inside = false;
  for (let i=0, j=ring.length-1;i<ring.length;j=i++) {
    const [xi,yi] = ring[i], [xj,yj] = ring[j];
    if ((yi>y)!==(yj>y) && x < (xj-xi)*(y-yi)/(yj-yi)+xi) inside=!inside;
  }
  return inside;
}
export function countryAt(latitude: number, longitude: number): MarketCode {
  if (!Number.isFinite(latitude)||!Number.isFinite(longitude)||Math.abs(latitude)>90||Math.abs(longitude)>180) return 'US';
  for(const [code,polygons] of Object.entries(shapes)) {
    for(const [exterior,...holes] of polygons) {
      if (insideRing(longitude,latitude,exterior) && !holes.some(ring=>insideRing(longitude,latitude,ring))) return code as MarketCode;
    }
  }
  return 'US';
}
