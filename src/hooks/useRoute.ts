import { useEffect, useState } from 'react';
import { type City } from '../data/cities';
import { getRoadRoute, type RoadRoute } from '../services/osrmApi';
export function useRoute(from?:City,to?:City) {
 const [state,setState]=useState<{key:string;road?:RoadRoute;loading:boolean}>({key:'',loading:false});
 const key=from&&to?`${from.id}:${to.id}`:'';
 useEffect(()=>{if(!from||!to)return;const controller=new AbortController();setState({key,loading:true});getRoadRoute(from,to,controller.signal).then(road=>{if(!controller.signal.aborted)setState({key,road,loading:false});}).catch(()=>{});return()=>controller.abort();},[from,to,key]);
 return {road:state.key===key?state.road:undefined,loading:!!key&&(state.key!==key||state.loading)};
}
