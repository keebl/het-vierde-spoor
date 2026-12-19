// Bezoeken tellen met GoatCounter (Guus, 2026-12-19: "hoe vaak wordt de
// site bezocht"). Zonder cookies en zonder iets in localStorage: GoatCounter
// maakt van IP en browser een hash die na acht uur verloopt, en bewaart geen
// IP. Er staat dus niets op het apparaat van de speler dat hem herkent.
//
// Geen count.js van gc.zgo.at: de CSP laat alleen scripts van de site zelf
// toe (ADR-0006, de sessie van een ingelogde speler staat in localStorage).
// Dit bestand stuurt dezelfde ping zelf, naar het eindpunt dat
// count.js ook gebruikt.
//
// De router werkt met de hash. count.js telt location.pathname, en dat is
// hier altijd "/": elke pagina zou "/" heten. Daarom tellen we per soort
// pagina, en nooit de puzzel-id zelf: die heeft een zaad erin en elke
// puzzel zou een eigen regel in het overzicht worden.

const EINDPUNT = 'https://reconstructie.goatcounter.com/count';

// Alleen de echte site telt. Lokaal (npm start, de keuring met Chromium,
// een preview) zou anders elke testrun als bezoek meetellen.
const AAN = typeof location !== 'undefined' && location.hostname === 'reconstructie.app';

// Van de hash (zonder '#/') naar de naam in het overzicht.
export function paginaVan(path) {
  const p = path.split('?')[0];
  if (p === '') return '/';
  if (p === 'pad') return '/pad';
  if (p.startsWith('pad/')) return '/pad/stap';
  if (p.startsWith('puzzel/')) return '/puzzel';
  if (p.startsWith('puzzels')) return '/puzzels';
  if (p === 'maken' || p === 'uitleg' || p === 'account') return `/${p}`;
  return '/';
}

// Van het beginscherm geopend: als app, zonder adresbalk. Dat zie je aan
// display-mode (Android, en later de Play-app als TWA) of aan
// navigator.standalone (iPhone). Zonder manifest gebeurt dit nu nog niet;
// de teller staat klaar voor als dat er komt.
function alsApp() {
  try {
    if (matchMedia('(display-mode: standalone)').matches) return true;
    if (matchMedia('(display-mode: fullscreen)').matches) return true;
  } catch { /* geen matchMedia */ }
  return navigator.standalone === true;
}

function stuur(velden) {
  const q = new URLSearchParams({ ...velden, rnd: Math.random().toString(36).slice(2) });
  const url = `${EINDPUNT}?${q}`;
  try {
    if (navigator.sendBeacon && navigator.sendBeacon(url)) return;
  } catch { /* valt terug op het plaatje */ }
  const img = new Image();
  img.src = url;
}

let vorige = null;
let appGeteld = false;

// Eén keer per route; een filter of een andere puzzel van dezelfde soort
// telt niet dubbel zolang je op die soort pagina blijft. De verwijzer
// alleen bij de eerste: daarna is dat de site zelf.
export function telBezoek(path) {
  if (!AAN) return;
  const p = paginaVan(path);
  if (p === vorige && p !== '/puzzel' && p !== '/pad/stap') return;
  const eerste = vorige == null;
  vorige = p;
  const app = alsApp();
  stuur({
    p: app ? `/app${p === '/' ? '' : p}` : p,
    t: document.title,
    r: eerste ? document.referrer : '',
    s: String(screen?.width ?? ''),
  });
  // Een opstart als app als losse gebeurtenis, één keer per keer openen,
  // zodat het overzicht "app-geopend" los van de pagina's laat zien.
  if (app && !appGeteld) {
    appGeteld = true;
    stuur({ p: 'app-geopend', t: 'Geopend vanaf het beginscherm', e: 'true' });
  }
}
