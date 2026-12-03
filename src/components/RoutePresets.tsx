import { cityById, type City } from '../data/cities';
import { type Lang, strings } from '../i18n';
export function RoutePresets({lang,onSelect}:{lang:Lang;onSelect:(a:City,b:City)=>void}) {return <div className="presets"><p>{strings[lang].popular}</p><div>{[['almaty','astana'],['almaty','shymkent'],['astana','karaganda'],['atyrau','aktau']].map(([a,b])=>{const from=cityById(a)!,to=cityById(b)!;return <button key={a+b} onClick={()=>onSelect(from,to)}>{lang==='ru'?from.nameRu:from.nameKz} <span>—</span> {lang==='ru'?to.nameRu:to.nameKz}</button>;})}</div></div>;}
