import { afterEach,describe,expect,it,vi } from 'vitest';
import { cityById } from '../data/cities';
import { getRoadRoute } from './osrmApi';
const a=cityById('almaty')!,b=cityById('astana')!;
afterEach(()=>{vi.unstubAllGlobals();vi.useRealTimers();});
describe('OSRM',()=>{
 it('falls back when offline',async()=>{vi.stubGlobal('fetch',vi.fn().mockRejectedValue(new Error('offline')));const result=await getRoadRoute(a,b,new AbortController().signal);expect(result.fallback).toBe(true);expect(result.distance).toBeGreaterThan(1000);expect(result.geometry).toEqual([[a.lat,a.lng],[b.lat,b.lng]]);});
 it('does not swallow caller cancellation',async()=>{vi.stubGlobal('fetch',vi.fn().mockRejectedValue(new DOMException('Aborted','AbortError')));const c=new AbortController();c.abort();await expect(getRoadRoute(a,b,c.signal)).rejects.toThrow();});
 it('falls back after the eight second timeout',async()=>{vi.useFakeTimers();vi.stubGlobal('fetch',vi.fn((_url,init)=>new Promise((_resolve,reject)=>init.signal.addEventListener('abort',()=>reject(new DOMException('Aborted','AbortError'))))));const pending=getRoadRoute(a,b,new AbortController().signal);await vi.advanceTimersByTimeAsync(8000);expect((await pending).fallback).toBe(true);});
 it('converts geometry and caches successful results',async()=>{const fetcher=vi.fn().mockResolvedValue({ok:true,json:async()=>({code:'Ok',routes:[{distance:1200000,geometry:{coordinates:[[76,43],[71,51]]}}]})});vi.stubGlobal('fetch',fetcher);const first=await getRoadRoute(a,b,new AbortController().signal);const second=await getRoadRoute(a,b,new AbortController().signal);expect(first).toEqual({distance:1200,geometry:[[43,76],[51,71]],fallback:false});expect(second).toBe(first);expect(fetcher).toHaveBeenCalledTimes(1);});
});
