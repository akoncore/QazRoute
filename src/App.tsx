import { useEffect, useRef, useState } from 'react';
import { ArrowDownUp, Route, Moon, Sun, Share2, MapPin, RotateCcw } from 'lucide-react';
import { cityById, type City } from './data/cities';
import { type Lang, strings } from './i18n';
import { CitySelect } from './components/CitySelect';
import { RoutePresets } from './components/RoutePresets';
import { PrioritySwitch } from './components/PrioritySwitch';
import { TransportCard } from './components/TransportCard';
import { RouteTip } from './components/RouteTip';
import { RouteMap } from './components/RouteMap';
import { useRoute } from './hooks/useRoute';
import { calculateRoutes, rankRoutes, type Mode, type Priority } from './utils/routeCalculator';
function readRoute(){const p=new URLSearchParams(location.search),from=cityById(p.get('from')),to=cityById(p.get('to'));return {from,to:to?.id===from?.id?undefined:to};}
export default function App() {
 const [lang,setLang]=useState<Lang>('ru'),[dark,setDark]=useState(false),[selection,setSelection]=useState(readRoute),[priority,setPriority]=useState<Priority>('fast'),[mode,setMode]=useState<Mode>('plane'),[notice,setNotice]=useState('');
 const nextMapFrom=useRef(true);const {from,to}=selection,t=strings[lang];const {road,loading}=useRoute(from,to);
 const routes=from&&to?calculateRoutes(from,to,road?.distance):[],ranked=rankRoutes(routes,priority);
 useEffect(()=>{document.documentElement.lang=lang==='kz'?'kk':'ru';},[lang]);
 useEffect(()=>{const onPop=()=>setSelection(readRoute());addEventListener('popstate',onPop);return()=>removeEventListener('popstate',onPop);},[]);
 useEffect(()=>{const url=new URL(location.href);from?url.searchParams.set('from',from.id):url.searchParams.delete('from');to?url.searchParams.set('to',to.id):url.searchParams.delete('to');history.replaceState(null,'',url);},[from,to]);
 useEffect(()=>{if(!notice)return;const timer=setTimeout(()=>setNotice(''),3000);return()=>clearTimeout(timer);},[notice]);
 const selectPair=(a:City,b:City)=>{setSelection({from:a,to:b});nextMapFrom.current=true;};
 const mapClick=(c:City)=>{if(nextMapFrom.current){setSelection({from:c,to:undefined});nextMapFrom.current=false;}else if(c.id!==from?.id){setSelection({from,to:c});nextMapFrom.current=true;}};
 return <div className={`app ${dark?'dark':''}`}><header className="header"><a href="./" className="brand"><span className="brand-icon"><Route size={25}/></span><span>Qaz<span className="brand-green">Route</span><small>{t.tagline}</small></span></a><div className="header-actions"><div className="language" role="group" aria-label="Language"><button aria-pressed={lang==='ru'} className={lang==='ru'?'active':''} onClick={()=>setLang('ru')}>RU</button><button aria-pressed={lang==='kz'} className={lang==='kz'?'active':''} onClick={()=>setLang('kz')}>KZ</button></div><button className="icon-button" aria-label={t.theme} onClick={()=>setDark(!dark)}>{dark?<Sun size={20}/>:<Moon size={20}/>}</button><button className="share-button" disabled={!from||!to} onClick={()=>navigator.clipboard?.writeText(location.href).then(()=>setNotice(t.copied)).catch(()=>setNotice(t.copyError))}><Share2 size={17}/><span>{t.share}</span></button></div></header>
 <main className="workspace"><div className="planner"><section className="intro"><div className="eyebrow"><span/>{t.eyebrow}</div><h1>{t.title}<br/><em>{t.title2}</em></h1><p>{t.intro}</p></section><section className="route-form" aria-label={t.map}><div className="fields"><CitySelect label={`${t.from} / ${lang==='ru'?'Қайдан':'Откуда'}`} value={from} exclude={to} lang={lang} onChange={c=>setSelection({from:c,to})}/><button className="swap" aria-label={t.swap} onClick={()=>setSelection({from:to,to:from})}><ArrowDownUp size={18}/></button><CitySelect label={`${t.to} / ${lang==='ru'?'Қайда':'Куда'}`} value={to} exclude={from} lang={lang} onChange={c=>setSelection({from,to:c})}/></div><RoutePresets lang={lang} onSelect={selectPair}/></section><PrioritySwitch value={priority} onChange={p=>{setPriority(p);const best=rankRoutes(routes,p)[0];if(best)setMode(best.mode);}} lang={lang}/><div className="results-heading"><h2>{t.compare} {routes.length>0&&<span>{routes.length}</span>}</h2>{from&&<button className="icon-button" aria-label={t.clear} onClick={()=>{setSelection({from:undefined,to:undefined});nextMapFrom.current=true;}}><RotateCcw size={16}/></button>}</div><div className="results" aria-live="polite" aria-busy={loading}>{!from||!to?<div className="empty"><MapPin size={30}/><h3>{t.empty}</h3><p>{t.emptyText}</p></div>:loading?<div aria-label={t.loading}>{[0,1,2,3].map(i=><div key={i} className="skeleton"/>)}</div>:<>{road?.fallback&&<p className="fallback">{t.fallback}</p>}{ranked.map((route,i)=><TransportCard key={route.mode} route={route} lang={lang} selected={mode===route.mode} recommended={i===0} onSelect={()=>setMode(route.mode)}/>)}<RouteTip routes={routes} lang={lang} aktau={from.id==='aktau'||to.id==='aktau'}/></>}</div><footer>{t.disclaimer}<span>QazRoute · Қазақстан жолдары</span></footer></div><RouteMap from={from} to={to} road={road} mode={mode} lang={lang} onCity={mapClick}/></main>{notice&&<div role="status" className="toast">{notice}</div>}</div>;
}
