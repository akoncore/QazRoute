import { type City } from '../data/cities';
import { CONFIG as C, FUEL_PRICE, BUS_PRICE_PER_KM, RAIL_DISTANCES, TALGO_ROUTES, DIRECT_FLIGHTS, pairKey } from '../config/constants';
import { haversine } from './haversine';
export type Mode = 'car'|'bus'|'train'|'plane';
export type Priority = 'fast'|'night'|'cheap'|'own';
export type RouteOption = {mode:Mode;distance:number;hours:number;price:number;direct:boolean;night:boolean;talgo?:boolean;coupe?:number;flightHours?:number;fuel?:number;fastest?:boolean;cheapest?:boolean};
export const withBreaks = (distance:number,speed:number,every:number,rest:number) => {const h=distance/speed; return h+Math.max(0,Math.ceil(h/every)-1)*rest;};
export function calculateRoutes(from:City,to:City,roadDistance?:number):RouteOption[] {
 const air=haversine(from,to), road=roadDistance??air*C.roadFactor, key=pairKey(from.id,to.id);
 const rail=RAIL_DISTANCES[key]??air*C.railFactor, talgo=TALGO_ROUTES.has(key), direct=DIRECT_FLIGHTS.has(key);
 const busHours=withBreaks(road,C.busSpeed,C.busBreakEvery,C.busBreak), trainHours=rail/(talgo?C.talgoSpeed:C.railSpeed), fuel=road*C.fuelPer100/100;
 const flightHours=air/C.airSpeed+C.airOverhead;
 const options:RouteOption[]=[
 {mode:'car',distance:road,hours:withBreaks(road,C.carSpeed,C.carBreakEvery,C.carBreak),price:fuel*FUEL_PRICE,fuel,direct:true,night:false},
 {mode:'bus',distance:road,hours:busHours,price:road*BUS_PRICE_PER_KM,direct:true,night:busHours>C.nightBusAfter&&busHours>=7&&busHours<=16},
 {mode:'train',distance:rail,hours:trainHours,price:rail*C.platzkartPerKm,coupe:rail*C.coupePerKm,talgo,direct:true,night:trainHours>=7&&trainHours<=16},
 ];
 if(from.hasAirport&&to.hasAirport) options.push({mode:'plane',distance:air,hours:flightHours+C.airportOverhead+(direct?0:C.transferOverhead),price:C.airBasePrice+air*C.airPricePerKm,flightHours,direct,night:false});
 const fastest=Math.min(...options.map(o=>o.hours)), cheapest=Math.min(...options.map(o=>o.price));
 return options.map(o=>({...o,fastest:o.hours===fastest,cheapest:o.price===cheapest}));
}
export function rankRoutes(options:RouteOption[],priority:Priority) {
 return [...options].sort((a,b)=>priority==='own'?Number(b.mode==='car')-Number(a.mode==='car')||a.hours-b.hours:priority==='cheap'?a.price-b.price:priority==='night'?Number(b.night)-Number(a.night)||Number(b.mode==='train')-Number(a.mode==='train')||a.hours-b.hours:a.hours-b.hours);
}
export const money = (value:number) => new Intl.NumberFormat('ru-KZ',{maximumFractionDigits:0}).format(value)+' ₸';
export const duration = (hours:number,lang:'ru'|'kz') => {const m=Math.round(hours*60);return `${Math.floor(m/60)} ${lang==='ru'?'ч':'сағ'} ${m%60} ${lang==='ru'?'мин':'мин'}`;};
