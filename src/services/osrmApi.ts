import { type City } from '../data/cities';
import { CONFIG } from '../config/constants';
import { haversine } from '../utils/haversine';
export type RoadRoute = {distance:number;geometry:[number,number][];fallback:boolean};
const cache=new Map<string,RoadRoute>();
export async function getRoadRoute(from:City,to:City,signal:AbortSignal):Promise<RoadRoute> {
 const key=`${from.id}:${to.id}`;
 const cached=cache.get(key); if(cached)return cached;
 const controller=new AbortController();
 const abort=()=>controller.abort(); signal.addEventListener('abort',abort,{once:true}); if(signal.aborted)controller.abort();
 const timer=setTimeout(abort,CONFIG.timeoutMs);
 try {
  const response=await fetch(`https://router.project-osrm.org/route/v1/driving/${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson`,{signal:controller.signal});
  if(!response.ok)throw new Error('OSRM unavailable');
  const data=await response.json(); const route=data.routes?.[0];
  if(data.code!=='Ok'||!route||!Number.isFinite(route.distance)||!Array.isArray(route.geometry?.coordinates))throw new Error('Invalid route');
  const result:RoadRoute={distance:route.distance/1000,geometry:route.geometry.coordinates.map(([lng,lat]:[number,number])=>[lat,lng]),fallback:false};
  cache.set(key,result);return result;
 } catch(error) {
  if(signal.aborted)throw error;
  return {distance:haversine(from,to)*CONFIG.roadFactor,geometry:[[from.lat,from.lng],[to.lat,to.lng]],fallback:true};
 } finally { clearTimeout(timer);signal.removeEventListener('abort',abort); }
}
