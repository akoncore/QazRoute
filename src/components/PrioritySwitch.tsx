import { Zap, Moon, Wallet, Car } from 'lucide-react';
import { type Priority } from '../utils/routeCalculator';
import { type Lang, strings } from '../i18n';
export function PrioritySwitch({value,onChange,lang}:{value:Priority;onChange:(v:Priority)=>void;lang:Lang}) {return <section className="priority"><h2>{strings[lang].priority}</h2><div role="group" aria-label={strings[lang].priority}>{(['fast','night','cheap','own'] as const).map((key,i)=>{const Icon=[Zap,Moon,Wallet,Car][i];return <button key={key} aria-pressed={value===key} className={value===key?'selected':''} onClick={()=>onChange(key)}><Icon size={17}/>{strings[lang][key]}</button>;})}</div></section>;}
