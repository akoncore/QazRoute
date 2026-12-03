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
