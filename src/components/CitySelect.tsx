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
