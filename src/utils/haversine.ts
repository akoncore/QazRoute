import { CONFIG } from '../config/constants';
export function haversine(a:{lat:number;lng:number},b:{lat:number;lng:number}) {
 const rad = (v:number) => v*Math.PI/180;
 const h = Math.sin(rad(b.lat-a.lat)/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(rad(b.lng-a.lng)/2)**2;
 return 2*CONFIG.earthRadius*Math.asin(Math.sqrt(Math.min(1,h)));
}
