# QazRoute — полный исходный код

## src\App.tsx
```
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

```

## src\i18n.ts
```
export type Lang='ru'|'kz';
export const strings={
 ru:{tagline:'Қазақстан жолдары',eyebrow:'ПО КАЗАХСТАНУ — С УМОМ',title:'Ваш маршрут.',title2:'Ваш выбор.',intro:'Сравните дорогу, время и стоимость. Найдите свой способ путешествовать.',from:'Откуда',to:'Куда',choose:'Выберите город',swap:'Поменять города местами',popular:'Популярные маршруты',priority:'Что для вас важнее?',fast:'Быстрее',night:'Комфорт ночью',cheap:'Дешевле',own:'На своём авто',compare:'Варианты поездки',recommended:'Ваш лучший вариант',car:'Автомобиль',bus:'Автобус',train:'Поезд',plane:'Самолёт',fastest:'Самый быстрый',cheapest:'Самый бюджетный',overnight:'Удобно ночью',direct:'Без пересадок',approx:'ориентировочно',distance:'км',time:'от двери до двери',fallback:'Приблизительный расчёт: дорожный сервис недоступен.',tip:'Совет для вашей поездки',long:'На расстоянии более 1 000 км поезд или самолёт помогут сберечь силы. Автобус может быть утомительным.',short:'Для короткой поездки удобнее автомобиль или автобус: без регистрации и поездки в аэропорт.',medium:'Сравните время от двери до двери и бюджет. Поезд позволит отдохнуть в дороге.',transfer:'В модели нет прямого рейса: учтена пересадка через Алматы или Астану.',disclaimer:'Расчёты приблизительные. Актуальные цены, наличие рейсов и расписания уточняйте у перевозчиков.',empty:'Куда отправимся?',emptyText:'Выберите два города в полях или нажмите на маркеры карты.',map:'Карта маршрута',mapHint:'Нажмите на два города, чтобы построить маршрут',country:'ОТКРОЙТЕ КАЗАХСТАН',mapTitle:'Большая страна. Больше возможностей.',share:'Скопировать ссылку',copied:'Ссылка скопирована',copyError:'Ссылка доступна в адресной строке',theme:'Переключить тему',noResults:'Город не найден',nightBus:'Ночной рейс',dayBus:'Дневной рейс',fuel:'л топлива · за весь автомобиль',platz:'Плацкарт',coupe:'Купе',regular:'Обычный поезд',flight:'в полёте',airport:'+ 2,5 ч: аэропорт и регистрация',connection:'+ 2 ч на пересадку',railTransfer:'Станция Мангистау: нужен трансфер в Актау',loading:'Рассчитываем маршрут',transport:'Вид транспорта',road:'Дорога',rail:'Железная дорога',air:'Воздушный маршрут',clear:'Сбросить маршрут'},
 kz:{tagline:'Қазақстан жолдары',eyebrow:'ҚАЗАҚСТАН БОЙЫНША — ОЙМЕН',title:'Сіздің бағытыңыз.',title2:'Сіздің таңдауыңыз.',intro:'Жолды, уақытты және құнын салыстырыңыз. Саяхаттаудың өз тәсілін табыңыз.',from:'Қайдан',to:'Қайда',choose:'Қаланы таңдаңыз',swap:'Қалаларды ауыстыру',popular:'Танымал бағыттар',priority:'Сіз үшін не маңызды?',fast:'Жылдамырақ',night:'Түнгі жайлылық',cheap:'Арзанырақ',own:'Өз көлігіммен',compare:'Сапар нұсқалары',recommended:'Сізге ұсынылады',car:'Көлік',bus:'Автобус',train:'Пойыз',plane:'Ұшақ',fastest:'Ең жылдам',cheapest:'Ең үнемді',overnight:'Түнде ыңғайлы',direct:'Ауысып отырмай',approx:'шамамен',distance:'км',time:'есіктен есікке дейін',fallback:'Шамамен есептеу: жол сервисі қолжетімсіз.',tip:'Сапарыңызға кеңес',long:'1 000 км-ден ұзақ сапарға пойыз немесе ұшақ ыңғайлы. Автобуспен жүру шаршатуы мүмкін.',short:'Қысқа сапарға көлік немесе автобус ыңғайлы: тіркелу және әуежайға бару қажет емес.',medium:'Жалпы сапар уақытын және бюджетті салыстырыңыз. Пойызда демалуға болады.',transfer:'Модельде тікелей рейс жоқ: Алматы немесе Астана арқылы ауысу есептелген.',disclaimer:'Есептеулер шамамен берілген. Нақты бағаларды, рейстерді және кестені тасымалдаушылардан тексеріңіз.',empty:'Қайда барамыз?',emptyText:'Өрістерден екі қаланы таңдаңыз немесе картадағы белгілерді басыңыз.',map:'Бағыт картасы',mapHint:'Бағыт құру үшін екі қаланы басыңыз',country:'ҚАЗАҚСТАНДЫ АШЫҢЫЗ',mapTitle:'Кең байтақ ел. Мол мүмкіндік.',share:'Сілтемені көшіру',copied:'Сілтеме көшірілді',copyError:'Сілтеме мекенжай жолағында бар',theme:'Тақырыпты ауыстыру',noResults:'Қала табылмады',nightBus:'Түнгі рейс',dayBus:'Күндізгі рейс',fuel:'л жанармай · бүкіл көлікке',platz:'Плацкарт',coupe:'Купе',regular:'Қарапайым пойыз',flight:'ұшу уақыты',airport:'+ 2,5 сағ: әуежай және тіркелу',connection:'+ 2 сағ ауысуға',railTransfer:'Маңғыстау станциясы: Ақтауға трансфер қажет',loading:'Бағыт есептелуде',transport:'Көлік түрі',road:'Автожол',rail:'Теміржол',air:'Әуе бағыты',clear:'Бағытты тазалау'}
};

```

## src\main.tsx
```
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import 'leaflet/dist/leaflet.css';
import './styles.css';
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);

```

## src\styles.css
```
@tailwind base;
@tailwind components;
@tailwind utilities;
:root{font-family:Inter,Arial,sans-serif;color:#22372f;background:#f8faf9;font-synthesis:none}*{box-sizing:border-box}body{margin:0}button,input{font:inherit}button{cursor:pointer}button:disabled{cursor:default;opacity:.45}button,a,input{ -webkit-tap-highlight-color:transparent}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #d7953b;outline-offset:3px}button{transition:background .18s,border-color .18s,box-shadow .18s}h1,h2,h3,p{margin:0}.app{--bg:#fff;--page:#f8faf9;--ink:#22372f;--muted:#718078;--line:#e3e9e5;--soft:#f2f6f3;--green:#145c47;background:var(--page);color:var(--ink);min-height:100vh}.header{height:90px;background:var(--bg);border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;padding:0 36px;position:relative;z-index:1100}.brand{display:flex;align-items:center;gap:11px;text-decoration:none;color:var(--ink);font-size:27px;font-weight:800;letter-spacing:-1px}.brand-icon{width:43px;height:43px;background:var(--green);border-radius:13px;color:white;display:grid;place-items:center}.brand-green{color:var(--green)}.brand small{display:block;font-size:10px;letter-spacing:2px;text-transform:uppercase;font-weight:500;margin-top:2px;color:var(--muted)}.header-actions{display:flex;gap:20px;align-items:center}.language{display:flex;padding:4px;background:var(--soft);border-radius:8px}.language button{border:0;border-radius:5px;background:none;padding:7px 10px;color:var(--muted);font-size:12px;font-weight:700}.language .active{background:var(--bg);color:var(--green);box-shadow:0 1px 4px #0001}.icon-button{border:0;background:transparent;color:var(--muted);display:grid;place-items:center;padding:8px}.share-button{display:flex;gap:8px;align-items:center;background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:10px 15px;font-size:13px;color:var(--ink)}.workspace{display:grid;grid-template-columns:520px minmax(0,1fr);height:calc(100vh - 90px)}.planner{padding:34px 32px 18px;overflow:auto;scrollbar-width:thin;scrollbar-color:#ced8d0 transparent}.eyebrow{font-size:10px;letter-spacing:2px;font-weight:700;color:var(--green);display:flex;gap:8px;align-items:center}.eyebrow span{width:6px;height:6px;background:#b78b43;border-radius:50%}.intro h1{font-size:42px;line-height:1.13;letter-spacing:-1.6px;margin:15px 0}.intro h1 em{font-style:normal;color:var(--green)}.intro>p{font-size:14px;line-height:1.65;color:var(--muted);max-width:365px}.route-form{margin-top:25px}.fields{position:relative;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:5px 18px}.city-field{position:relative;padding:13px 0}.city-field:first-child{border-bottom:1px solid var(--line)}.city-field label{display:block;font-size:11px;color:var(--muted);margin-bottom:7px}.input-wrap{display:flex;align-items:center;gap:10px;color:var(--green)}.input-wrap input{border:0;background:transparent;min-width:0;width:100%;color:var(--ink);font-weight:600;font-size:16px;padding:2px 0}.input-wrap input::placeholder{color:var(--muted);font-weight:400}.input-wrap>svg:last-child{color:var(--muted)}.swap{position:absolute;right:42px;top:66px;z-index:5;background:var(--bg);border:1px solid var(--line);width:30px;height:30px;border-radius:8px;display:grid;place-items:center;color:var(--green)}.suggestions{position:absolute;top:100%;left:-18px;right:-18px;z-index:1200;background:var(--bg);box-shadow:0 12px 30px #0002;border:1px solid var(--line);border-radius:10px;max-height:240px;overflow:auto;padding:5px;margin:0;list-style:none}.suggestions li{padding:10px;font-size:14px;cursor:pointer;display:flex;justify-content:space-between;gap:8px}.suggestions li span{font-size:12px;color:var(--muted)}.suggestions li.active,.suggestions li:hover{background:var(--soft);border-radius:5px}.presets{margin-top:15px}.presets p{font-size:11px;color:var(--muted);margin-bottom:8px}.presets>div{display:flex;gap:7px;flex-wrap:wrap}.presets button{border:1px solid var(--line);background:var(--bg);border-radius:6px;font-size:11px;padding:7px 9px;color:var(--ink)}.presets button:hover{border-color:var(--green)}.presets button span{color:#9ba89f}.priority{margin:25px 0}.priority h2,.results-heading h2{font-size:14px;font-weight:700}.priority>div{display:grid;grid-template-columns:repeat(4,1fr);gap:3px;background:#edf1ee;border-radius:9px;padding:4px;margin-top:12px}.priority button{background:transparent;border:0;border-radius:6px;display:flex;flex-direction:column;gap:7px;align-items:center;padding:10px 2px;font-size:10px;color:#6b7b72}.priority button.selected{background:var(--bg);color:var(--green);box-shadow:0 1px 5px #0001}.results-heading{display:flex;justify-content:space-between;align-items:center;margin-bottom:13px}.results-heading h2 span{display:inline-grid;place-items:center;font-size:10px;background:#e8eee9;width:21px;height:21px;border-radius:50%;margin-left:6px;color:#667a6c}.transport-card{display:block;width:100%;text-align:left;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:17px;margin-bottom:11px;color:var(--ink);overflow:hidden}.transport-card:hover{box-shadow:0 4px 14px #163e2110;border-color:#9fb8a9}.transport-card.is-selected{border:1.5px solid var(--green);background:linear-gradient(120deg,#f2faf5,var(--bg))}.recommend{background:#e8f2eb;color:var(--green);margin:-17px -17px 14px;padding:7px 17px;font-size:10px;font-weight:700;letter-spacing:.3px}.recommend span{margin-right:4px}.card-top{display:flex;align-items:center;gap:11px}.transport-icon{width:42px;height:42px;border-radius:10px;background:var(--soft);color:var(--green);display:grid;place-items:center;flex-shrink:0}.transport-icon.plane{background:#e6efeb}.transport-icon.bus{color:#a17c39;background:#faf3e5}.transport-icon.train{color:#566d9b;background:#edf0f8}.card-top h3{font-size:15px;font-weight:700}.card-top p{font-size:10px;color:var(--muted);margin-top:4px;line-height:1.5}.radio{width:17px;height:17px;border:1px solid #cfdad2;border-radius:50%;margin-left:auto;flex-shrink:0;display:grid;place-items:center}.is-selected .radio{background:var(--green);color:white;border-color:var(--green)}.metrics{display:grid;grid-template-columns:1.2fr 1.2fr .6fr;margin-top:18px;gap:9px}.metrics>div:last-child{text-align:right}.metrics strong{display:block;font-size:17px;letter-spacing:-.4px}.metrics span{display:block;font-size:10px;color:var(--muted);margin-top:5px}.badges{display:flex;gap:5px;flex-wrap:wrap;margin-top:13px}.badges span{font-size:9px;padding:4px 6px;border-radius:4px;background:var(--soft);color:var(--muted)}.badges .green{background:#e3f0e8;color:#246a4a}.badges .amber{background:#faf0d9;color:#89672b}.detail{font-size:10px;color:var(--muted);margin-top:10px;line-height:1.6}.route-tip{display:flex;gap:12px;padding:17px;background:#edf3ed;border:1px solid #e0e8df;border-radius:10px;margin:20px 0;color:#53745a}.route-tip>svg{flex-shrink:0}.route-tip h3{font-size:12px;font-weight:700;margin-bottom:6px;color:var(--green)}.route-tip p{font-size:11px;line-height:1.75}.route-tip p+p{margin-top:6px}footer{font-size:10px;color:var(--muted);line-height:1.7;border-top:1px solid var(--line);padding-top:17px;margin-top:20px}footer span{display:block;font-size:9px;margin-top:10px;letter-spacing:1px}.map-panel{position:relative;overflow:hidden;background:#e7eee7}.map{width:100%;height:100%;min-height:300px;background:#e7eee7}.leaflet-tile-pane{filter:saturate(.35) contrast(.92) brightness(1.04)}.map-heading{position:absolute;top:27px;left:30px;right:85px;z-index:500;pointer-events:none;text-shadow:0 1px 8px #fff,0 0 16px #fff}.map-heading span{font-size:10px;letter-spacing:2px;color:#547160;font-weight:700}.map-heading h2{font-size:20px;font-weight:600;letter-spacing:-.4px;margin-top:7px;color:#284c3c}.map-caption{position:absolute;z-index:500;bottom:32px;left:30px;right:30px;border:1px solid #ffffffaa;background:#ffffffed;box-shadow:0 6px 20px #23452c0d;border-radius:10px;padding:15px 18px;display:flex;gap:10px;align-items:center;color:#284737;font-size:12px}.legend-dot{height:8px;width:8px;background:#16755e;border-radius:50%;flex-shrink:0}.map-mode{margin-left:auto;color:#7b8d7f;font-size:10px}.map-controls{position:absolute;right:22px;top:28px;z-index:600;display:flex;flex-direction:column;border-radius:8px;overflow:hidden;box-shadow:0 2px 7px #0002}.map-controls button{border:0;background:#fff;color:#345a46;width:36px;height:36px;font-size:23px}.map-controls button+button{border-top:1px solid #e2e7e2}.pin{display:grid;place-items:center;width:12px;height:12px;border-radius:50%;background:#fff;border:3px solid #6c8974;box-shadow:0 1px 5px #0003;margin:6px;font-size:11px;font-weight:700}.pin.start,.pin.end{width:28px;height:28px;margin:-2px;border:3px solid #fff;color:#fff;background:#1c7257;box-shadow:0 2px 8px #0003}.pin.end{background:#c18c45}.leaflet-tooltip{background:#ffffffd9;border:0;box-shadow:none;padding:2px 5px;color:#3c5547;font-size:10px;font-weight:600}.leaflet-tooltip::before{display:none}.empty{text-align:center;padding:35px 25px;border:1px dashed #cddbd0;border-radius:12px;color:var(--muted)}.empty svg{margin:auto auto 10px;color:var(--green)}.empty h3{font-weight:600;color:var(--ink);margin-bottom:8px}.empty p{font-size:13px;line-height:1.7}.skeleton{height:165px;background:linear-gradient(90deg,var(--soft),var(--bg),var(--soft));background-size:200%;border-radius:12px;margin-bottom:12px;animation:shimmer 1.4s infinite}.fallback{font-size:12px;background:#fff3dc;color:#886023;padding:12px;border-radius:8px;margin-bottom:12px}.toast{position:fixed;bottom:25px;left:50%;transform:translateX(-50%);z-index:2000;background:#183f30;color:#fff;padding:13px 20px;border-radius:10px;font-size:14px}.dark{--bg:#1d2c26;--page:#15241d;--ink:#e5eee7;--muted:#a1b4a6;--line:#34483b;--soft:#293c30;--green:#8fd1a8}.dark .brand-icon,.dark .is-selected .radio{background:#32664c}.dark .priority>div{background:#23382b}.dark .transport-card.is-selected{background:#243f30}.dark .recommend,.dark .route-tip{background:#29412e;border-color:#405b46}.dark .map .leaflet-tile-pane{filter:saturate(.35) brightness(.65)}.dark .map-heading{text-shadow:0 0 10px #fff}.dark .metrics strong{color:var(--ink)}@keyframes shimmer{to{background-position:-200%}}@media(min-width:1500px){.workspace{grid-template-columns:560px minmax(0,1fr)}.planner{padding-left:45px;padding-right:45px}}@media(max-width:1050px){.workspace{grid-template-columns:440px minmax(0,1fr)}.planner{padding:25px 24px}.header{padding:0 24px}.map-heading h2{font-size:17px}.map-mode{display:none}}@media(max-width:760px){.header{height:73px;padding:0 18px}.brand{font-size:23px}.brand-icon{width:37px;height:37px}.brand small{font-size:8px}.header-actions{gap:9px}.share-button{padding:9px}.share-button span{display:none}.workspace{display:flex;flex-direction:column;height:auto}.map-panel{order:-1;height:40vh;min-height:280px}.planner{overflow:visible;padding:27px 20px}.intro h1{font-size:36px}.intro>p{max-width:100%}.map-heading{top:18px;left:20px}.map-heading h2{font-size:16px}.map-caption{left:16px;right:16px;bottom:22px;padding:10px 12px;font-size:11px}.map-controls{top:17px;right:16px}.priority button{font-size:11px}.transport-card{padding:18px}.metrics strong{font-size:19px}}@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
.intro>p{font-size:16px}.city-field label,.presets p,.priority h2,.results-heading h2{font-size:14px}.presets button{font-size:13px}.priority button{font-size:12px}.card-top p,.metrics span,.detail,.route-tip p,footer{font-size:12px}.badges span,.recommend{font-size:12px}.route-tip h3{font-size:14px}.brand small{font-size:11px}.metrics strong{font-size:18px}.map-caption{font-size:14px}.map-mode{font-size:12px}

```

## src\components\CitySelect.tsx
```
import { useId, useState } from 'react';
import { MapPin, ChevronDown } from 'lucide-react';
import { cities, type City } from '../data/cities';
import { strings, type Lang } from '../i18n';
export function CitySelect({label,value,exclude,lang,onChange}:{label:string;value?:City;exclude?:City;lang:Lang;onChange:(city:City)=>void}) {
 const id=useId(),[open,setOpen]=useState(false),[query,setQuery]=useState(''),[active,setActive]=useState(0);
 const filtered=cities.filter(c=>c.id!==exclude?.id&&`${c.nameRu} ${c.nameKz}`.toLocaleLowerCase().includes(query.toLocaleLowerCase()));
 const name=(c:City)=>lang==='ru'?c.nameRu:c.nameKz;
 const select=(c:City)=>{onChange(c);setOpen(false);setQuery('');};
 return <div className="city-field"><label htmlFor={id}>{label}</label><div className="input-wrap"><MapPin size={18}/><input id={id} role="combobox" aria-expanded={open} aria-controls={`${id}-list`} aria-autocomplete="list" aria-activedescendant={open&&filtered[active]?`${id}-${filtered[active].id}`:undefined} value={open?query:value?name(value):''} placeholder={value?name(value):strings[lang].choose} onFocus={()=>{setQuery('');setActive(0);setOpen(true);}} onBlur={()=>setOpen(false)} onChange={e=>{setQuery(e.target.value);setActive(0);setOpen(true);}} onKeyDown={e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();setOpen(true);setActive(i=>Math.max(0,Math.min(filtered.length-1,i+(e.key==='ArrowDown'?1:-1))));}if(e.key==='Enter'&&open&&filtered[active]){e.preventDefault();select(filtered[active]);}if(e.key==='Escape')setOpen(false);}}/><ChevronDown size={16}/></div>{open&&<ul id={`${id}-list`} role="listbox" aria-label={label} className="suggestions">{filtered.map((c,i)=><li id={`${id}-${c.id}`} key={c.id} role="option" aria-selected={i===active} className={i===active?'active':''} onMouseDown={e=>e.preventDefault()} onClick={()=>select(c)}>{name(c)}<span>{lang==='ru'?c.nameKz:c.nameRu}</span></li>)}{!filtered.length&&<li>{strings[lang].noResults}</li>}</ul>}</div>;
}

```

## src\components\PrioritySwitch.tsx
```
import { Zap, Moon, Wallet, Car } from 'lucide-react';
import { type Priority } from '../utils/routeCalculator';
import { type Lang, strings } from '../i18n';
export function PrioritySwitch({value,onChange,lang}:{value:Priority;onChange:(v:Priority)=>void;lang:Lang}) {return <section className="priority"><h2>{strings[lang].priority}</h2><div role="group" aria-label={strings[lang].priority}>{(['fast','night','cheap','own'] as const).map((key,i)=>{const Icon=[Zap,Moon,Wallet,Car][i];return <button key={key} aria-pressed={value===key} className={value===key?'selected':''} onClick={()=>onChange(key)}><Icon size={17}/>{strings[lang][key]}</button>;})}</div></section>;}

```

## src\components\RouteMap.tsx
```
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

```

## src\components\RoutePresets.tsx
```
import { cityById, type City } from '../data/cities';
import { type Lang, strings } from '../i18n';
export function RoutePresets({lang,onSelect}:{lang:Lang;onSelect:(a:City,b:City)=>void}) {return <div className="presets"><p>{strings[lang].popular}</p><div>{[['almaty','astana'],['almaty','shymkent'],['astana','karaganda'],['atyrau','aktau']].map(([a,b])=>{const from=cityById(a)!,to=cityById(b)!;return <button key={a+b} onClick={()=>onSelect(from,to)}>{lang==='ru'?from.nameRu:from.nameKz} <span>—</span> {lang==='ru'?to.nameRu:to.nameKz}</button>;})}</div></div>;}

```

## src\components\RouteTip.tsx
```
import { Lightbulb } from 'lucide-react';
import { type Lang, strings } from '../i18n';
import { type RouteOption } from '../utils/routeCalculator';
export function RouteTip({routes,lang,aktau}:{routes:RouteOption[];lang:Lang;aktau:boolean}) {const t=strings[lang],distance=routes[0]?.distance??0;return <aside className="route-tip"><Lightbulb size={20}/><div><h3>{t.tip}</h3><p>{distance>1000?t.long:distance<300?t.short:t.medium}</p>{routes.some(r=>r.mode==='plane'&&!r.direct)&&<p>{t.transfer}</p>}{aktau&&<p>{t.railTransfer}</p>}</div></aside>;}

```

## src\components\TransportCard.tsx
```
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

```

## src\config\constants.ts
```
export const FUEL_PRICE = 245;
export const BUS_PRICE_PER_KM = 12;
export const CONFIG = { earthRadius:6371, roadFactor:1.25, railFactor:1.3, carSpeed:85, carBreakEvery:2.5, carBreak:0.25, fuelPer100:8, busSpeed:65, busBreakEvery:3, busBreak:1/3, nightBusAfter:8, railSpeed:60, talgoSpeed:100, platzkartPerKm:10, coupePerKm:17, airSpeed:750, airOverhead:0.5, airportOverhead:2.5, transferOverhead:2, airBasePrice:14000, airPricePerKm:20, timeoutMs:8000 };
export const pairKey = (a:string,b:string) => [a,b].sort().join(':');
// Illustrative planning assumptions, not live timetables.
export const RAIL_DISTANCES: Record<string,number> = { [pairKey('almaty','astana')]:1350, [pairKey('almaty','shymkent')]:970, [pairKey('astana','karaganda')]:215 };
export const TALGO_ROUTES = new Set([pairKey('almaty','astana'),pairKey('almaty','shymkent')]);
export const DIRECT_FLIGHTS = new Set([pairKey('almaty','astana'),pairKey('almaty','shymkent'),pairKey('almaty','aktau'),pairKey('astana','aktau'),pairKey('atyrau','aktau'),pairKey('almaty','atyrau'),pairKey('astana','shymkent')]);

```

## src\data\cities.ts
```
export type City = { id: string; nameRu: string; nameKz: string; lat: number; lng: number; hasAirport: boolean; railHub: boolean };
export const cities: City[] = [
 ['almaty','Алматы','Алматы',43.2389,76.8897,true,true],
 ['astana','Астана','Астана',51.1694,71.4491,true,true],
 ['shymkent','Шымкент','Шымкент',42.3417,69.5901,true,true],
 ['karaganda','Караганда','Қарағанды',49.8047,73.1094,true,true],
 ['aktobe','Актобе','Ақтөбе',50.2839,57.167,true,true],
 ['oskemen','Усть-Каменогорск','Өскемен',49.9481,82.6279,true,true],
 ['atyrau','Атырау','Атырау',47.1164,51.8833,true,true],
 ['pavlodar','Павлодар','Павлодар',52.2873,76.9674,true,true],
 ['taraz','Тараз','Тараз',42.9,71.3667,true,true],
 ['semey','Семей','Семей',50.4111,80.2275,true,true],
 ['aktau','Актау','Ақтау',43.6481,51.1722,true,false],
 ['kostanay','Костанай','Қостанай',53.2144,63.6246,true,true],
 ['kyzylorda','Кызылорда','Қызылорда',44.8488,65.4823,true,true],
 ['oral','Уральск','Орал',51.2333,51.3667,true,true],
 ['petropavl','Петропавловск','Петропавл',54.8667,69.15,true,true],
 ['turkistan','Туркестан','Түркістан',43.2973,68.2518,true,true],
 ['kokshetau','Кокшетау','Көкшетау',53.2833,69.3833,true,true],
].map(([id,nameRu,nameKz,lat,lng,hasAirport,railHub]) => ({id,nameRu,nameKz,lat,lng,hasAirport,railHub}) as City);
export const cityById = (id: string | null) => cities.find(c => c.id === id);

```

## src\hooks\useRoute.ts
```
import { useEffect, useState } from 'react';
import { type City } from '../data/cities';
import { getRoadRoute, type RoadRoute } from '../services/osrmApi';
export function useRoute(from?:City,to?:City) {
 const [state,setState]=useState<{key:string;road?:RoadRoute;loading:boolean}>({key:'',loading:false});
 const key=from&&to?`${from.id}:${to.id}`:'';
 useEffect(()=>{if(!from||!to)return;const controller=new AbortController();setState({key,loading:true});getRoadRoute(from,to,controller.signal).then(road=>{if(!controller.signal.aborted)setState({key,road,loading:false});}).catch(()=>{});return()=>controller.abort();},[from,to,key]);
 return {road:state.key===key?state.road:undefined,loading:!!key&&(state.key!==key||state.loading)};
}

```

## src\services\osrmApi.test.ts
```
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

```

## src\services\osrmApi.ts
```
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

```

## src\utils\haversine.ts
```
import { CONFIG } from '../config/constants';
export function haversine(a:{lat:number;lng:number},b:{lat:number;lng:number}) {
 const rad = (v:number) => v*Math.PI/180;
 const h = Math.sin(rad(b.lat-a.lat)/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(rad(b.lng-a.lng)/2)**2;
 return 2*CONFIG.earthRadius*Math.asin(Math.sqrt(Math.min(1,h)));
}

```

## src\utils\routeCalculator.test.ts
```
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

```

## src\utils\routeCalculator.ts
```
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

```

## index.html
```
<!doctype html><html lang="ru"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><meta name="theme-color" content="#125b48"/><meta name="description" content="QazRoute — сравнение междугородних маршрутов по Казахстану"/><title>QazRoute · Қазақстан жолдары</title></head><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>

```

## package.json
```
{"name":"qazroute","version":"1.0.0","private":true,"type":"module","scripts":{"dev":"vite --host 0.0.0.0","build":"tsc -b && vite build","test":"vitest run","preview":"vite preview"},"dependencies":{"leaflet":"^1.9.4","lucide-react":"^0.468.0","react":"^18.3.1","react-dom":"^18.3.1","react-leaflet":"^4.2.1"},"devDependencies":{"@types/leaflet":"^1.9.15","@types/react":"^18.3.12","@types/react-dom":"^18.3.1","@vitejs/plugin-react":"^6.3.1","autoprefixer":"^10.4.20","postcss":"^8.4.49","tailwindcss":"^3.4.17","typescript":"~5.6.3","vite":"^8.4.1","vitest":"^5.1.2"}}
```

## postcss.config.js
```
export default { plugins: { tailwindcss: {}, autoprefixer: {} } };

```

## tailwind.config.js
```
export default { content: ['./index.html','./src/**/*.{ts,tsx}'], theme: { extend: {} }, plugins: [] };

```

## tsconfig.json
```
{"compilerOptions":{"target":"ES2022","lib":["ES2022","DOM","DOM.Iterable"],"module":"ESNext","skipLibCheck":true,"moduleResolution":"Bundler","allowImportingTsExtensions":true,"resolveJsonModule":true,"isolatedModules":true,"noEmit":true,"jsx":"react-jsx","strict":true,"types":["vite/client"]},"include":["src","vite.config.ts"]}

```

## vite.config.ts
```
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({ plugins: [react()] });

```

## README.md
```
# QazRoute / Қазақстан жолдары

React 18 + TypeScript strict + Vite + Tailwind CSS + React Leaflet. Без бэкенда и API-ключей.

## Запуск

Требуется Node.js 22.12+.

```powershell
npm install
npm run dev
npm test
npm run build
```

Откройте http://localhost:5173. Пример: http://localhost:5173/?from=almaty&to=astana

## Структура

```text
src/
  components/
    CitySelect.tsx
    PrioritySwitch.tsx
    RouteMap.tsx
    RoutePresets.tsx
    RouteTip.tsx
    TransportCard.tsx
  config/constants.ts
  data/cities.ts
  hooks/useRoute.ts
  services/
    osrmApi.ts
    osrmApi.test.ts
  utils/
    haversine.ts
    routeCalculator.ts
    routeCalculator.test.ts
  App.tsx
  i18n.ts
  main.tsx
  styles.css
index.html
package.json
package-lock.json
postcss.config.js
tailwind.config.js
tsconfig.json
vite.config.ts
```

## Допущения

- Цены, RAIL_DISTANCES, TALGO_ROUTES и DIRECT_FLIGHTS — редактируемые модельные данные, не проверенное расписание. Топливо: 245 ₸/л; автобус: 12 ₸/км; плацкарт: 10 ₸/км; купе: 17 ₸/км; самолёт: 14 000 ₸ + 20 ₸/км. Константы находятся в src/config/constants.ts.
- Автомобиль рассчитан на весь автомобиль, остальные тарифы — на одного пассажира. Парковки, платные дороги, багаж и трансферы в цены не включены.
- Перерыв не добавляется в момент прибытия. Скоростной поезд выбирается автоматически для модельных пар Тальго.
- Время самолёта включает 2,5 часа наземных процедур и ещё 2 часа при пересадке. Для непрямого рейса дистанция и тариф остаются упрощённой оценкой между конечными городами.
- Аэропорт в городе не гарантирует наличие рейсов. Для Актау железнодорожная станция — Мангистау; необходим трансфер, его время в модель не включено.
- Поезд показан схематично, самолёт — кривой, автомобиль и автобус — геометрией OSRM. При ошибке OSRM используется прямая и haversine × 1,25. Неудачные запросы не кэшируются.
- Расчёты работают без OSRM, но для первоначальной загрузки сайта и картографических тайлов нужен интернет. Офлайн-кэш тайлов не реализован.
- Пустое состояние при первом открытии намеренное. Выберите пресет или два города; параметры URL сохраняют маршрут.

## Проверки

Vitest проверяет расстояния, отдых, топливо, бейджи, сортировку, пересадки, fallback, таймаут, отмену и кэш OSRM.

```
