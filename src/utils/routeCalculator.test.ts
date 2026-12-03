import { describe,it,expect } from 'vitest';
import { cityById } from '../data/cities';
import { CONFIG, FUEL_PRICE } from '../config/constants';
import { haversine } from './haversine';
import { calculateRoutes, rankRoutes, withBreaks, duration } from './routeCalculator';
const a=cityById('almaty')!,b=cityById('astana')!;
describe('route calculations',()=>{
 it('calculates great circle distances symmetrically',()=>{expect(haversine(a,a)).toBe(0);expect(haversine(a,b)).toBeCloseTo(haversine(b,a));expect(haversine(a,b)).toBeGreaterThan(950);expect(haversine(a,b)).toBeLessThan(1000);});
 it('uses OSRM distance, fuel and rest stops for cars',()=>{const r=calculateRoutes(a,b,850)[0];expect(r.distance).toBe(850);expect(r.hours).toBe(10.75);expect(r.price).toBe(68*FUEL_PRICE);});
 it('does not add a break at arrival',()=>{expect(withBreaks(212.5,85,2.5,.25)).toBe(2.5);expect(withBreaks(213,85,2.5,.25)).toBeGreaterThan(2.75);});
 it('uses fallback distance',()=>expect(calculateRoutes(a,b)[0].distance).toBeCloseTo(haversine(a,b)*CONFIG.roadFactor));
 it('returns four modes and computed badges',()=>{const r=calculateRoutes(a,b);expect(r).toHaveLength(4);expect(r.find(x=>x.fastest)?.mode).toBe('plane');expect(r.filter(x=>x.cheapest)).toHaveLength(1);expect(r.find(x=>x.mode==='train')).toMatchObject({talgo:true,distance:1350,hours:13.5,night:true});});
 it('includes airport and connection time',()=>{const r=calculateRoutes(a,cityById('oral')!).find(x=>x.mode==='plane')!;expect(r.direct).toBe(false);expect(r.hours).toBeCloseTo(r.flightHours!+4.5);});
 it('ranks without mutating results',()=>{const r=calculateRoutes(a,b);expect(rankRoutes(r,'own')[0].mode).toBe('car');expect(rankRoutes(r,'night')[0].mode).toBe('train');expect(rankRoutes(r,'cheap')[0].cheapest).toBe(true);expect(r[0].mode).toBe('car');});
 it('normalizes rounded minutes',()=>expect(duration(1.999,'ru')).toBe('2 ч 0 мин'));
 it('omits planes without airports',()=>expect(calculateRoutes({...a,hasAirport:false},b)).toHaveLength(3));
});
