import { Lightbulb } from 'lucide-react';
import { type Lang, strings } from '../i18n';
import { type RouteOption } from '../utils/routeCalculator';
export function RouteTip({routes,lang,aktau}:{routes:RouteOption[];lang:Lang;aktau:boolean}) {const t=strings[lang],distance=routes[0]?.distance??0;return <aside className="route-tip"><Lightbulb size={20}/><div><h3>{t.tip}</h3><p>{distance>1000?t.long:distance<300?t.short:t.medium}</p>{routes.some(r=>r.mode==='plane'&&!r.direct)&&<p>{t.transfer}</p>}{aktau&&<p>{t.railTransfer}</p>}</div></aside>;}
