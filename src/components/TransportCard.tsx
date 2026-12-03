import { Car, Bus, TrainFront, Plane, Check } from 'lucide-react';
import { type RouteOption, duration, money } from '../utils/routeCalculator';
import { type Lang, strings } from '../i18n';
export function TransportCard({route:r,lang,selected,recommended,onSelect}:{route:RouteOption;lang:Lang;selected:boolean;recommended:boolean;onSelect:()=>void}) {
 const t=strings[lang],Icon={car:Car,bus:Bus,train:TrainFront,plane:Plane}[r.mode];
 return <button className={`transport-card ${selected?'is-selected':''}`} aria-pressed={selected} onClick={onSelect}>
 {recommended&&<div className="recommend"><span>✦</span> {t.recommended}</div>}
 <div className="card-top"><span className={`transport-icon ${r.mode}`}><Icon size={23}/></span><div><h3>{t[r.mode]}</h3><p>{r.mode==='car'?`${Math.round(r.fuel!)} ${t.fuel}`:r.mode==='bus'?(r.hours>8?t.nightBus:t.dayBus):r.mode==='train'?(r.talgo?'Тальго':t.regular):r.direct?t.direct:t.transfer}</p></div><span className="radio">{selected&&<Check size={13}/>}</span></div>
 <div className="metrics"><div><strong>{duration(r.hours,lang)}</strong><span>{t.time}</span></div><div><strong>{money(r.price)}</strong><span>{t.approx}</span></div><div><strong>{Math.round(r.distance).toLocaleString('ru-KZ')}</strong><span>{t.distance}</span></div></div>
 {r.mode==='plane'&&<p className="detail">{duration(r.flightHours!,lang)} {t.flight} · {t.airport}{!r.direct&&` · ${t.connection}`}</p>}
 {r.mode==='train'&&<p className="detail">{t.platz}: {money(r.price)} · {t.coupe}: {money(r.coupe!)}</p>}
 <div className="badges">{r.fastest&&<span className="green">{t.fastest}</span>}{r.cheapest&&<span className="amber">{t.cheapest}</span>}{r.night&&<span>{t.overnight}</span>}{r.direct&&<span>{t.direct}</span>}</div></button>;
}
