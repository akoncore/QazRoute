export const FUEL_PRICE = 245;
export const BUS_PRICE_PER_KM = 12;
export const CONFIG = { earthRadius:6371, roadFactor:1.25, railFactor:1.3, carSpeed:85, carBreakEvery:2.5, carBreak:0.25, fuelPer100:8, busSpeed:65, busBreakEvery:3, busBreak:1/3, nightBusAfter:8, railSpeed:60, talgoSpeed:100, platzkartPerKm:10, coupePerKm:17, airSpeed:750, airOverhead:0.5, airportOverhead:2.5, transferOverhead:2, airBasePrice:14000, airPricePerKm:20, timeoutMs:8000 };
export const pairKey = (a:string,b:string) => [a,b].sort().join(':');
// Illustrative planning assumptions, not live timetables.
export const RAIL_DISTANCES: Record<string,number> = { [pairKey('almaty','astana')]:1350, [pairKey('almaty','shymkent')]:970, [pairKey('astana','karaganda')]:215 };
export const TALGO_ROUTES = new Set([pairKey('almaty','astana'),pairKey('almaty','shymkent')]);
export const DIRECT_FLIGHTS = new Set([pairKey('almaty','astana'),pairKey('almaty','shymkent'),pairKey('almaty','aktau'),pairKey('astana','aktau'),pairKey('atyrau','aktau'),pairKey('almaty','atyrau'),pairKey('astana','shymkent')]);
