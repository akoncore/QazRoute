import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Tooltip, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import { cities, type City } from '../data/cities';
import { type RoadRoute } from '../services/osrmApi';
import { type Mode } from '../utils/routeCalculator';
import { type Lang, strings } from '../i18n';
L.Icon.Default.mergeOptions({iconUrl:markerIcon,iconRetinaUrl:markerIcon,shadowUrl:markerShadow});
function Bounds({from,to}:{from?:City;to?:City}) {const map=useMap();useEffect(()=>{if(from&&to)map.fitBounds([[from.lat,from.lng],[to.lat,to.lng]],{padding:[80,100],maxZoom:8});else map.setView([48,67],5);},[from,to,map]);useEffect(()=>{const observer=new ResizeObserver(()=>map.invalidateSize());observer.observe(map.getContainer());return()=>observer.disconnect();},[map]);return null;}
export function flightArc(a:City,b:City):[number,number][] {const dx=b.lng-a.lng,dy=b.lat-a.lat;return Array.from({length:65},(_,i)=>{const t=i/64,bend=Math.sin(Math.PI*t)*0.16;return [a.lat+dy*t+Math.abs(dx)*bend,a.lng+dx*t-Math.sign(dx)*dy*bend];});}
export function RouteMap({from,to,road,mode,lang,onCity}:{from?:City;to?:City;road?:RoadRoute;mode:Mode;lang:Lang;onCity:(c:City)=>void}) {
 const positions=from&&to?(mode==='plane'?flightArc(from,to):mode==='car'||mode==='bus'?road?.geometry??[[from.lat,from.lng],[to.lat,to.lng]] as [number,number][]:[[from.lat,from.lng],[to.lat,to.lng]] as [number,number][]):[];
 return <section className="map-panel" aria-label={strings[lang].map}><MapContainer center={[48,67]} zoom={5} zoomControl={false} className="map"><TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"/><Bounds from={from} to={to}/>{cities.map(c=>{const start=c.id===from?.id,end=c.id===to?.id;return <Marker key={c.id} position={[c.lat,c.lng]} title={lang==='ru'?c.nameRu:c.nameKz} icon={L.divIcon({className:'city-marker',html:`<span class="pin ${start?'start':end?'end':''}">${start?'A':end?'B':''}</span>`,iconSize:[24,24],iconAnchor:[12,12]})} eventHandlers={{click:()=>onCity(c)}}><Tooltip permanent direction="bottom" offset={[0,9]}>{lang==='ru'?c.nameRu:c.nameKz}</Tooltip></Marker>;})}{positions.length>0&&<><Polyline positions={positions} pathOptions={{color:'#fff',weight:8,opacity:0.8}}/><Polyline positions={positions} pathOptions={{color:mode==='plane'?'#b56b30':'#16755e',weight:4,dashArray:mode==='train'?'9 10':undefined}}/></>}<MapControls lang={lang}/></MapContainer><div className="map-heading"><span>{strings[lang].country}</span><h2>{strings[lang].mapTitle}</h2></div><div className="map-caption"><span className="legend-dot"/>{from&&to?`${lang==='ru'?from.nameRu:from.nameKz} — ${lang==='ru'?to.nameRu:to.nameKz}`:strings[lang].mapHint}<span className="map-mode">{strings[lang][mode==='plane'?'air':mode==='train'?'rail':'road']}</span></div></section>;
}
function MapControls({lang}:{lang:Lang}) {const map=useMap();return <div className="map-controls"><button aria-label={lang==='ru'?'Приблизить':'Жақындату'} onClick={()=>map.zoomIn()}>+</button><button aria-label={lang==='ru'?'Отдалить':'Алыстату'} onClick={()=>map.zoomOut()}>−</button></div>;}
