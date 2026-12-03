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
