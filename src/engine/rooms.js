// Het kamerraster: personen staan op vakjes in plaats van in een tabel.
//
// De spelregels, op een rij - dit is de enige plek waar ze staan, en
// tools/check-regels.mjs rekent ze na over elke puzzel:
//
//   1. Een rooster van n bij n vakjes, verdeeld in aaneengesloten kamers.
//   2. Op sommige vakjes staat een meubelstuk; daar staat niemand, behalve
//      als je erop kunt zitten, liggen, staan of rijden (een stoel, een bed,
//      een kleed, een paard). Op zo'n stuk past één persoon, op een kleed
//      één per vakje (specs/props-and-either-clues.md).
//   3. Er staat precies een figuur per rij en precies een figuur per kolom.
//   4. Het slachtoffer is zelf een van die figuren: waar het lichaam ligt moet
//      je dus net zo goed uitpuzzelen. De dader is de enige verdachte die
//      uiteindelijk bij het slachtoffer in de kamer blijkt te staan.
//   5. NAAST betekent pal boven, onder, links of rechts EN in dezelfde kamer.
//      Een muur ertussen is geen "naast": je staat niet naast de werkbank als
//      die aan de andere kant van de muur staat. Dat geldt voor mensen naast
//      een meubelstuk en voor twee mensen naast elkaar. Diagonaal is nooit
//      naast. Wie op een stuk zit, staat er niet naast.
//   6. RIJ, KOLOM, NOORD, WEST, BUITENMUUR en HOEK gaan over de plattegrond
//      als geheel en lopen dus wel door muren heen. Noord is boven.
//
// De oplossing is dus een plaatsing: welke persoon staat op welk vakje. Dat
// is een ander probleem dan de toewijzingspuzzels in assign.js, vandaar een
// eigen solver.

import { makeRng } from './rng.js';

export const idx = (n, r, c) => r * n + c;
export const rijVan = (n, i) => Math.floor(i / n);
export const kolVan = (n, i) => i % n;

const BUREN = [[-1, 0], [1, 0], [0, -1], [0, 1]];

// Buurvakjes op het raster, muren niet meegerekend. Alleen voor het bouwen
// van kamers en voor regels die over de plattegrond als geheel gaan.
function rasterBuren(n, i) {
  const r = rijVan(n, i);
  const c = kolVan(n, i);
  const uit = [];
  for (const [dr, dc] of BUREN) {
    const nr = r + dr;
    const nc = c + dc;
    if (nr >= 0 && nr < n && nc >= 0 && nc < n) uit.push(idx(n, nr, nc));
  }
  return uit;
}

// Buurvakjes binnen dezelfde kamer. Dit is wat "naast" betekent: door een
// muur heen sta je niet naast iets. Elke aanwijzing met het woord "naast"
// erin rekent hiermee, zodat de zin klopt met het plaatje.
// Deze stond bovenaan in de meting: hij werd voor elk vakje van elke
// aanwijzing opnieuw uitgerekend, en maakte daarbij twee lijstjes aan. De
// plattegrond verandert tijdens het bouwen nooit, dus nu rekenen we hem een
// keer per rooster uit en kijken we daarna alleen nog op.
function burenTabel(rooster) {
  if (rooster._buren) return rooster._buren;
  const { n, kamerVan } = rooster;
  const tabel = new Array(n * n);
  for (let i = 0; i < n * n; i++) {
    tabel[i] = rasterBuren(n, i).filter((b) => kamerVan[b] === kamerVan[i]);
  }
  rooster._buren = tabel;
  return tabel;
}

export function kamerBuren(rooster, i) {
  return burenTabel(rooster)[i];
}

// Welke meubelstukken naast dit vakje staan, ook een keer per rooster.
function meubelBurenTabel(rooster) {
  if (rooster._meubelBuren) return rooster._meubelBuren;
  const { n, meubelOp } = rooster;
  const buren = burenTabel(rooster);
  const tabel = new Array(n * n);
  for (let i = 0; i < n * n; i++) {
    const uit = [];
    for (const b of buren[i]) {
      const m = meubelOp[b];
      // Wie op het kleed staat, staat er niet naast - ook al ligt het
      // vakje naast hem ook onder het kleed.
      if (m != null && m !== meubelOp[i] && !uit.includes(m)) uit.push(m);
    }
    tabel[i] = uit;
  }
  rooster._meubelBuren = tabel;
  return tabel;
}

// Staat dit vakje naast dit meubelstuk? Een meubelstuk aan de andere kant van
// de muur telt niet mee.
export function naastMeubel(rooster, cel, m) {
  return meubelBurenTabel(rooster)[cel].includes(m);
}

// Op welke rijen en kolommen staat een meubelstuk? Hiermee is "staat op
// dezelfde rij als" een opzoeking in plaats van een scan over het hele
// rooster, en dat scheelt bij zestien bij zestien zestien keer zoveel werk.
function meubelAssen(rooster) {
  if (rooster._meubelAssen) return rooster._meubelAssen;
  const { n, meubelOp } = rooster;
  const rijen = new Map();
  const kolommen = new Map();
  for (let i = 0; i < n * n; i++) {
    const m = meubelOp[i];
    if (m == null) continue;
    if (!rijen.has(m)) rijen.set(m, new Set());
    if (!kolommen.has(m)) kolommen.set(m, new Set());
    rijen.get(m).add(rijVan(n, i));
    kolommen.get(m).add(kolVan(n, i));
  }
  rooster._meubelAssen = { rijen, kolommen };
  return rooster._meubelAssen;
}

// ------------------------------------------------------------- het rooster

// Kamers groeien vanuit losse zaadvakjes tot het hele rooster verdeeld is.
// Daardoor is elke kamer gegarandeerd aaneengesloten.
// `leeg`: de vakjes die buiten het huis vallen (zie vormMasker). Die
// krijgen geen kamer: kamerVan is daar -1, ook na afloop.
function verdeelKamers(n, aantal, rng, leeg = null) {
  const totaal = n * n;
  const kamerVan = new Array(totaal).fill(-1);
  if (leeg) for (let i = 0; i < totaal; i++) if (leeg[i]) kamerVan[i] = -2;
  const zaden = rng.sample([...Array(totaal).keys()].filter((i) => !leeg?.[i]), aantal);
  const randen = zaden.map((z) => [z]);
  zaden.forEach((z, k) => { kamerVan[z] = k; });

  let open = totaal - aantal;
  while (open > 0) {
    let gegroeid = false;
    for (let k = 0; k < aantal && open > 0; k++) {
      const kandidaten = [];
      for (const cel of randen[k]) {
        for (const b of rasterBuren(n, cel)) if (kamerVan[b] === -1) kandidaten.push(b);
      }
      if (!kandidaten.length) continue;
      const keuze = rng.pick(kandidaten);
      kamerVan[keuze] = k;
      randen[k].push(keuze);
      open--;
      gegroeid = true;
    }
    if (!gegroeid) break;
  }
  // Mocht er iets overblijven (kan bij ongelukkige zaden), hang het aan een buur.
  for (let i = 0; i < totaal; i++) {
    if (kamerVan[i] !== -1) continue;
    const b = rasterBuren(n, i).find((x) => kamerVan[x] >= 0);
    kamerVan[i] = b !== undefined ? kamerVan[b] : 0;
  }
  if (leeg) for (let i = 0; i < totaal; i++) if (leeg[i]) kamerVan[i] = -1;
  return kamerVan;
}

// Bestaat er uberhaupt een geldige plaatsing? (Een per rij, een per kolom,
// alleen op vrije vakjes.) Zonder die garantie heeft genereren geen zin.
function heeftPlaatsing(n, vrij) {
  const kolVoorRij = new Array(n).fill(-1);
  const kolBezet = new Array(n).fill(false);
  const zoek = (r) => {
    if (r === n) return true;
    for (let c = 0; c < n; c++) {
      if (kolBezet[c] || !vrij[idx(n, r, c)]) continue;
      kolBezet[c] = true;
      kolVoorRij[r] = c;
      if (zoek(r + 1)) return true;
      kolBezet[c] = false;
    }
    return false;
  };
  return zoek(0);
}

// maxMeubels begrenst hoeveel verschillende meubels er in het rooster komen.
// De wereld levert de namen, en er mogen er nooit meer gevraagd worden dan er
// namen zijn - anders staat er "undefined" in een aanwijzing.
// extraDeel: daarbovenop nog zoveel naamloze blokken (een deel van de
// vakjes). Die komen in geen enkele aanwijzing ("naast de kast" moet één kast
// zijn), maar maken een groot bord dichter: op twaalf bij twaalf stonden er
// hooguit twintig meubels, want zoveel namen heeft een wereld, en dan is
// een bord te open om met één aanwijzing per persoon rond te krijgen
// (diagnose fase B, 2026-11-18).
// ------------------------------------------------------- de vorm van het huis
//
// specs/believable-rooms.md, deel C. Elk huis was een vierkant van n bij n.
// Nu valt er op een deel van de grote borden een blok vakjes weg: een hoek
// (een L), twee hoeken aan dezelfde kant (een T), twee hoeken schuin
// tegenover elkaar (een Z) of een hap uit het midden van een zijde (een U).
// Op die vakjes staat niemand en niets; voor de puzzel zijn het vakjes waar
// niemand kan staan, zoals onder een kast. Een hap is nooit een hele rij of
// kolom breed, dus elke rij en kolom houdt plek voor zijn ene persoon.
//
// Met een eigen rng (`vormRng`), zodat het rooster daarna uit dezelfde
// trekking blijft komen als het huis wel vierkant is.
export function vormMasker(n, vormRng) {
  if (!vormRng || vormRng() < 0.35) return null;
  const leeg = new Array(n * n).fill(false);
  const lo = Math.max(2, Math.ceil(n * 0.2));
  const hi = Math.max(lo, Math.floor(n * 0.36));
  const maat = () => lo + vormRng.int(hi - lo + 1);
  const blok = (r0, c0, h, b) => {
    for (let r = r0; r < r0 + h; r++) for (let c = c0; c < c0 + b; c++) leeg[idx(n, r, c)] = true;
  };
  // Een hoek: linksboven (0), rechtsboven (1), rechtsonder (2), linksonder (3).
  const hoek = (h, b, welke) => blok(welke >= 2 ? n - h : 0, welke === 1 || welke === 2 ? n - b : 0, h, b);
  const vorm = vormRng.pick(['L', 'L', 'T', 'Z', 'U']);
  if (vorm === 'L') {
    hoek(maat(), maat(), vormRng.int(4));
  } else if (vorm === 'T') {
    const kant = vormRng.int(4);
    const [a, b] = [[0, 1], [1, 2], [2, 3], [3, 0]][kant];
    const h = maat();
    const bb = Math.min(maat(), Math.floor((n - 2) / 2));
    hoek(h, bb, a);
    hoek(kant % 2 ? bb : h, kant % 2 ? h : bb, b);
  } else if (vorm === 'Z') {
    const welke = vormRng.int(2);
    hoek(maat(), maat(), welke);
    hoek(maat(), maat(), welke + 2);
  } else {
    // Een hap uit het midden van een zijde.
    const breed = Math.max(2, Math.min(n - 4, Math.round(n * 0.3) + vormRng.int(2)));
    const diep = Math.max(2, Math.min(hi, Math.round(n * 0.25)));
    const start = Math.floor((n - breed) / 2) + vormRng.int(3) - 1;
    const kant = vormRng.int(4);
    if (kant === 0) blok(0, start, diep, breed);
    else if (kant === 1) blok(start, n - diep, breed, diep);
    else if (kant === 2) blok(n - diep, start, diep, breed);
    else blok(start, 0, breed, diep);
  }
  return leeg;
}

// Staat dit vakje tegen de buitenmuur: grenst het aan de rand van het bord,
// of aan een vakje buiten het huis? Op een vierkant huis is dat precies de
// rand van het bord, zoals het altijd was.
const buitenHuis = (rooster, r, c) => {
  const { n } = rooster;
  return r < 0 || c < 0 || r >= n || c >= n || !!rooster.leeg?.[idx(n, r, c)];
};
export function aanBuitenmuur(rooster, cel) {
  const r = rijVan(rooster.n, cel);
  const c = kolVan(rooster.n, cel);
  return buitenHuis(rooster, r - 1, c) || buitenHuis(rooster, r + 1, c)
    || buitenHuis(rooster, r, c - 1) || buitenHuis(rooster, r, c + 1);
}
// In een hoek van het gebouw: buitenmuur aan twee kanten die haaks op
// elkaar staan. Ook de buitenhoek van een L telt; de binnenhoek niet, want
// daar raakt het vakje de buitenmuur alleen schuin.
export function inGebouwhoek(rooster, cel) {
  const r = rijVan(rooster.n, cel);
  const c = kolVan(rooster.n, cel);
  return (buitenHuis(rooster, r - 1, c) || buitenHuis(rooster, r + 1, c))
    && (buitenHuis(rooster, r, c - 1) || buitenHuis(rooster, r, c + 1));
}

export function bouwRooster(n, rng, { kamers, meubelDeel = 0.22, maxMeubels = Infinity, extraDeel = 0, vormRng = null }) {
  const leeg = vormMasker(n, vormRng);
  for (let poging = 0; poging < 40; poging++) {
    const kamerVan = verdeelKamers(n, kamers, rng, leeg);
    const meubelOp = new Array(n * n).fill(null);
    const vrij = new Array(n * n).fill(true);
    if (leeg) for (let i = 0; i < n * n; i++) if (leeg[i]) vrij[i] = false;

    const aantalMeubels = Math.min(maxMeubels, Math.max(2, Math.round(n * n * meubelDeel)));

    // Hoeveel meubels er hoogstens in één kamer mogen.
    //
    // Hiervoor werden ze alleen over het hele bord uitgestrooid, en dan
    // komt er bij toeval een kamer van drie vakjes met vier dingen erin.
    // Dat ziet eruit als een rommelhok, en erger: een aanwijzing als "Bram
    // stond naast de weegschaal" helpt je niet meer als er drie dingen
    // naast elkaar staan. Een meubelstuk moet een herkenningspunt zijn,
    // geen stapel.
    //
    // Eén per vier vakjes, en nooit meer dan drie. Dat laat een grote zaal
    // nog steeds gevuld ogen en houdt een nis leeg.
    const grootte = new Array(kamers).fill(0);
    for (let i = 0; i < n * n; i++) if (kamerVan[i] >= 0) grootte[kamerVan[i]]++;
    const ruimteVoor = grootte.map((g) => Math.min(3, Math.max(1, Math.floor(g / 4))));
    const inKamer = new Array(kamers).fill(0);

    const volgorde = rng.shuffle([...Array(n * n).keys()]);
    let gezet = 0;
    for (const cel of volgorde) {
      if (gezet >= aantalMeubels) break;
      if (leeg?.[cel]) continue;
      const kamer = kamerVan[cel];
      if (inKamer[kamer] >= ruimteVoor[kamer]) continue;
      // Niet elke kamer volbouwen: elke kamer houdt minstens twee vrije vakjes.
      const vrijInKamer = vrij.filter((v, i) => v && kamerVan[i] === kamer).length;
      if (vrijInKamer <= 2) continue;
      meubelOp[cel] = gezet;
      vrij[cel] = false;
      inKamer[kamer]++;
      gezet++;
    }
    if (gezet < 2) continue;
    const benoemd = gezet;
    if (extraDeel > 0) {
      // Zelfde regels: een kamer houdt minstens twee vrije vakjes, en er
      // moet een plaatsing blijven bestaan.
      const extra = Math.round(n * n * extraDeel);
      const ruimte2 = grootte.map((g) => Math.max(1, Math.floor(g / (extraDeel > 0.32 ? 1.9 : 2.2))));
      let bij = 0;
      for (const cel of rng.shuffle([...Array(n * n).keys()])) {
        if (bij >= extra) break;
        if (!vrij[cel]) continue;
        const kamer = kamerVan[cel];
        if (inKamer[kamer] >= ruimte2[kamer]) continue;
        const vrijInKamer = vrij.filter((v, i) => v && kamerVan[i] === kamer).length;
        if (vrijInKamer <= 3) continue;
        vrij[cel] = false;
        if (!heeftPlaatsing(n, vrij)) { vrij[cel] = true; continue; }
        meubelOp[cel] = gezet;
        inKamer[kamer]++;
        gezet++;
        bij++;
      }
    }
    if (!heeftPlaatsing(n, vrij)) continue;

    // Per stuk wat je ermee kunt. Deze blokken staan in de weg; wat je
    // erop kunt, zet richIn erbij.
    const stukken = Array.from({ length: gezet }, (_, m) => (m < benoemd
      ? { houding: 'blok', type: null, cellen: [] }
      : { houding: 'blok', type: null, cellen: [], naamloos: true }));
    for (let i = 0; i < n * n; i++) if (meubelOp[i] != null) stukken[meubelOp[i]].cellen.push(i);
    const uit = {
      n, kamerVan, meubelOp, vrij, kamers, meubelAantal: gezet,
      blokAantal: gezet, benoemdAantal: benoemd, stukken, ramen: [],
    };
    // Alleen als het huis een vorm heeft: een vierkant bord blijft als data
    // precies wat het was (pool/, vingerafdrukken).
    if (leeg) uit.leeg = leeg;
    return uit;
  }
  throw new Error('kon geen bruikbaar rooster bouwen');
}

// Een willekeurige geldige plaatsing: persoon p staat op plaats[p].
export function tekenPlaatsing(rooster, rng) {
  const { n, vrij } = rooster;
  const kolBezet = new Array(n).fill(false);
  const kolVoorRij = new Array(n).fill(-1);

  const zoek = (r) => {
    if (r === n) return true;
    for (const c of rng.shuffle([...Array(n).keys()])) {
      if (kolBezet[c] || !vrij[idx(n, r, c)]) continue;
      kolBezet[c] = true;
      kolVoorRij[r] = c;
      if (zoek(r + 1)) return true;
      kolBezet[c] = false;
    }
    return false;
  };
  if (!zoek(0)) return null;

  // Wie staat op welke rij? Dat is nog een vrije keuze.
  const personen = rng.shuffle([...Array(n).keys()]);
  const plaats = new Array(n);
  personen.forEach((p, r) => { plaats[p] = idx(n, r, kolVoorRij[r]); });
  return plaats;
}

// --------------------------------------------------------- de inrichting
//
// Wat er naast de blokken nog in een kamer staat: stukken waar je op kunt
// zitten, liggen, staan of rijden, en ramen in de buitenmuur
// (specs/props-and-either-clues.md deel A, specs/engine-extension.md stap 6).
//
// De motor weet niet wat een stoel is. Hij krijgt per kamer een aanbod van
// de inhoud (puzzle.js, uit kamersoorten.js): per stuk een sleutel (de naam,
// voor hem een label), het type, de houding en of het een kleed is. Hij
// kiest, zet neer en onthoudt; wat het heet is aan de inhoud.
//
// Alles hier trekt uit eigen rngs (rngStukken, rngRamen): het rooster en de
// blokken van bouwRooster verschuiven er niet door (CLAUDE.md: everything
// follows from the seed).
//
// Een stuk komt alleen op een vrij vakje, dus waar iemand kan staan
// verandert niet: heeftPlaatsing blijft waar.
export const HOUDINGEN = ['zit', 'lig', 'sta', 'rijd'];

// Kleden: een rechthoek van twee tot zes vakjes (vanaf zeven bij zeven ook het ronde kleed van drie bij drie), helemaal binnen één kamer.
const KLEEDMATEN = [[2, 3], [3, 2], [2, 2], [1, 3], [3, 1], [1, 2], [2, 1]];

// Met het ronde kleed van drie bij drie erbij (specs/believable-rooms.md).
// Alleen voor de rijke inrichting: de oude lijst blijft zoals hij was, anders
// verschuiven de borden van niveau een en twee.
const KLEEDMATEN_RIJK = [[3, 3], [2, 3], [3, 2], [2, 2], [1, 3], [3, 1], [1, 2], [2, 1]];
const maatSleutel = (h, b) => `${Math.min(h, b)}x${Math.max(h, b)}`;

function zoekKleed(rooster, k, bezet, rng, { rijk = false, bezetteMaten = null } = {}) {
  const { n, kamerVan, vrij } = rooster;
  const kan = (i) => kamerVan[i] === k && vrij[i] && !bezet[i];
  // Een kleed laat minstens twee vrije vakjes in de kamer over: anders past
  // de kamernaam nergens meer (een kamer van 2x2 die helemaal kleed was,
  // stond zonder naam op het bord, 2026-11-18).
  let los = 0;
  for (let i = 0; i < n * n; i++) if (kan(i)) los++;
  const maten = rijk
    ? rng.shuffle(KLEEDMATEN_RIJK.slice(0, 4)).concat(rng.shuffle(KLEEDMATEN_RIJK.slice(4)))
    : rng.shuffle(KLEEDMATEN.slice(0, 3)).concat(rng.shuffle(KLEEDMATEN.slice(3)));
  for (const [h, b] of maten) {
    // Elke maat is een eigen dessin (KLEED_VAN_MAAT), en drie dezelfde
    // Perzische kleden op één bord is een tapijtwinkel, geen huis.
    if (bezetteMaten?.has(maatSleutel(h, b))) continue;
    const starts = [];
    for (let r = 0; r + h <= n; r++) {
      for (let c = 0; c + b <= n; c++) {
        let ok = true;
        for (let dr = 0; dr < h && ok; dr++) for (let dc = 0; dc < b && ok; dc++) ok = kan(idx(n, r + dr, c + dc));
        if (ok) starts.push([r, c]);
      }
    }
    if (!starts.length || los - h * b < 2) continue;
    const [r, c] = rng.pick(starts);
    const cellen = [];
    for (let dr = 0; dr < h; dr++) for (let dc = 0; dc < b; dc++) cellen.push(idx(n, r + dr, c + dc));
    return cellen;
  }
  return null;
}

// De rijke inrichting (specs/believable-rooms.md, deel A). De oude vulde
// elke kamer tot zijn minimum aan met wat vaker mag, en omdat de meeste
// soorten ruimte maar één zo'n stuk hadden (de kruk), stonden er op een
// bord van zestien bij zestien twintig krukjes. Gemeten op veertig borden
// van niveau zes: het vaakst herhaalde stuk stond er zes tot twintig keer.
//
// Nu heeft elk stuk een plafond per bord (`max`, uit de inhoud) en per kamer
// hooguit twee van hetzelfde. Eerst krijgt elke kamer verschillende stukken;
// is er onder de plafonds niets meer over, dan krijgt de kamer er minder.
// Een kleed van een maat die al ligt, komt er niet nog eens bij.
function zetRijk(rooster, inrichting, rng, bezet, [lo, hi]) {
  const { n, kamerVan, kamers, meubelOp, vrij } = rooster;
  const stukken = rooster.stukken;
  const teller = new Map();
  const bezetteMaten = new Set();
  for (let k = 0; k < kamers; k++) {
    const aanbod = (inrichting.aanbod?.[k] ?? []);
    if (!aanbod.length) continue;
    const vrijHier = [];
    for (let i = 0; i < n * n; i++) if (kamerVan[i] === k && vrij[i]) vrijHier.push(i);
    let doel = lo + rng.int(hi - lo + 1);
    doel = Math.min(doel, Math.max(1, Math.floor(vrijHier.length / 2)));
    const opties = rng.shuffle(aanbod);
    const ruimte = (o) => (teller.get(o.sleutel) ?? 0) < (o.max ?? 1);
    const keuzes = [];
    for (const o of opties) {
      if (keuzes.length >= doel) break;
      if (ruimte(o) && !keuzes.includes(o)) keuzes.push(o);
    }
    // Een tweede van hetzelfde alleen tot het minimum, en alleen wat vaker
    // mag: twee keukenstoelen in een keuken, nooit een derde.
    for (const o of opties) {
      if (keuzes.length >= Math.min(doel, lo)) break;
      if ((o.max ?? 1) > 1 && !o.kleed && keuzes.filter((x) => x === o).length < 2
        && (teller.get(o.sleutel) ?? 0) + keuzes.filter((x) => x === o).length < o.max) keuzes.push(o);
    }
    keuzes.sort((a, b) => Number(!!b.kleed) - Number(!!a.kleed));
    let kleedHier = false;
    for (const o of keuzes) {
      if (!o.kleed && (teller.get(o.sleutel) ?? 0) >= (o.max ?? 1)) continue;
      let cellen;
      if (o.kleed) {
        // Eén kleed per kamer.
        if (kleedHier) continue;
        cellen = zoekKleed(rooster, k, bezet, rng, { rijk: true, bezetteMaten });
        if (cellen) {
          const rijen = cellen.map((c) => rijVan(n, c));
          const kols = cellen.map((c) => kolVan(n, c));
          bezetteMaten.add(maatSleutel(Math.max(...rijen) - Math.min(...rijen) + 1, Math.max(...kols) - Math.min(...kols) + 1));
          kleedHier = true;
        }
      } else {
        const los = vrijHier.filter((i) => !bezet[i]);
        cellen = los.length > 1 ? [rng.pick(los)] : null;
      }
      if (!cellen) continue;
      const m = stukken.length;
      for (const i of cellen) { meubelOp[i] = m; bezet[i] = true; }
      stukken.push({ houding: o.houding, type: o.type, sleutel: o.sleutel, cellen });
      teller.set(o.sleutel, (teller.get(o.sleutel) ?? 0) + 1);
    }
  }
  vulZitplaatsenAan(rooster, inrichting, bezet, teller);
}

// In minstens de helft van de kamers iets om op te zitten, liggen of staan
// (twee stukken vanaf negen bij negen, één daaronder). De maxima per stuk
// maakten dat in een bos of op een station soms zes van de elf kamers leeg
// bleven: de krukken waren op, en een kruiwagen is een blok (de veegronde,
// 2026-12-08). Dit vult alleen aan waar het bord die regel anders mist, met
// een eigen rng, zodat een bord dat hem al haalt precies hetzelfde blijft.
export const AANVUL_RUIMTE = 2;
function vulZitplaatsenAan(rooster, inrichting, bezet, teller) {
  const { n, kamerVan, kamers, vrij, meubelOp, stukken } = rooster;
  const drempel = n >= 9 ? 2 : 1;
  const telling = new Array(kamers).fill(0);
  for (const st of stukken) if (st.houding !== 'blok' && kamerVan[st.cellen[0]] >= 0) telling[kamerVan[st.cellen[0]]]++;
  const genoeg = () => telling.filter((x) => x >= drempel).length * 2 >= kamers;
  if (genoeg()) return;
  const rng = makeRng(`aanvul:${n}:${kamerVan.join(',')}:${stukken.map((s) => s.sleutel).join(',')}`);
  // De kamers die het dichtst bij de drempel zitten eerst: daar is één stuk
  // genoeg.
  const volgorde = [...Array(kamers).keys()].filter((k) => telling[k] < drempel)
    .sort((a, b) => telling[b] - telling[a] || a - b);
  for (const k of volgorde) {
    if (genoeg()) return;
    const opties = rng.shuffle((inrichting.aanbod?.[k] ?? []).filter((o) => o.houding !== 'blok' && !o.kleed));
    while (telling[k] < drempel) {
      const hier = (o) => stukken.filter((s) => s.sleutel === o.sleutel && kamerVan[s.cellen[0]] === k).length;
      // Eerst binnen het maximum; is dat op, dan mag wat vaker mag er
      // AANVUL_RUIMTE boven (vijf strobalen in een bos van elf open plekken
      // is een bos, twintig krukken in één kamer was het probleem).
      const past = (x, extra) => (teller.get(x.sleutel) ?? 0) < (x.max ?? 1) + ((x.max ?? 1) > 1 ? extra : 0) && hier(x) < 2;
      const o = opties.find((x) => past(x, 0)) ?? opties.find((x) => past(x, AANVUL_RUIMTE));
      const los = [];
      for (let i = 0; i < n * n; i++) if (kamerVan[i] === k && vrij[i] && !bezet[i]) los.push(i);
      if (!o || los.length < 2) break;
      const cel = rng.pick(los);
      const m = stukken.length;
      meubelOp[cel] = m; bezet[cel] = true;
      stukken.push({ houding: o.houding, type: o.type, sleutel: o.sleutel, cellen: [cel] });
      teller.set(o.sleutel, (teller.get(o.sleutel) ?? 0) + 1);
      telling[k]++;
    }
  }
}

// inrichting: { aanbod: per kamer een lijst { sleutel, type, houding, kleed },
//               binnen: per kamer true als er muren (en dus ramen) zijn }
// perKamer: [min, max] stukken per kamer (KAMER_LEVELS.rekwisieten).
export function richIn(rooster, inrichting, rngStukken, rngRamen, { perKamer = [1, 3] } = {}) {
  const { n, kamerVan, kamers, meubelOp, vrij } = rooster;
  const bezet = meubelOp.map((m) => m != null);
  const gebruikt = new Set();
  const stukken = rooster.stukken;
  if (inrichting.rijk) {
    zetRijk(rooster, inrichting, rngStukken, bezet, perKamer);
  } else for (let k = 0; k < kamers; k++) {
    const aanbod = (inrichting.aanbod?.[k] ?? []);
    if (!aanbod.length) continue;
    const vrijHier = [];
    for (let i = 0; i < n * n; i++) if (kamerVan[i] === k && vrij[i]) vrijHier.push(i);
    const [lo, hi] = perKamer;
    let doel = lo + rngStukken.int(hi - lo + 1);
    doel = Math.min(doel, Math.max(1, Math.floor(vrijHier.length / 2)));
    // Eerst de kleden: die hebben ruimte nodig, en een kruk past daarna
    // nog wel ergens.
    const keuzes = [];
    const opties = rngStukken.shuffle(aanbod);
    // Een stuk met een eigen naam één keer per bord; wat vaker mag (een
    // kruk, een kleed) vult aan tot het doel.
    for (const o of opties) {
      if (keuzes.length >= doel) break;
      if (gebruikt.has(o.sleutel) || keuzes.includes(o)) continue;
      keuzes.push(o);
    }
    const vaker = opties.filter((o) => o.vaker);
    // Herhalen alleen tot het minimum: drie krukken in een keuken is een
    // keuken, zes is een rommelhok (gezien in de dierentuin, 2026-11-18).
    for (let j = 0; keuzes.length < Math.min(doel, lo) && vaker.length && j < doel; j++) keuzes.push(vaker[j % vaker.length]);
    keuzes.sort((a, b) => Number(!!b.kleed) - Number(!!a.kleed));
    for (const o of keuzes) {
      let cellen;
      if (o.kleed) {
        cellen = zoekKleed(rooster, k, bezet, rngStukken);
      } else {
        const los = vrijHier.filter((i) => !bezet[i]);
        cellen = los.length > 1 ? [rngStukken.pick(los)] : null;
      }
      if (!cellen) continue;
      const m = stukken.length;
      for (const i of cellen) { meubelOp[i] = m; bezet[i] = true; }
      stukken.push({ houding: o.houding, type: o.type, sleutel: o.sleutel, cellen });
      if (!o.vaker) gebruikt.add(o.sleutel);
    }
  }
  rooster.meubelAantal = stukken.length;

  // Ramen: in een kamer met muren die aan de buitenrand ligt, hooguit één,
  // en alleen voor een vakje waar iemand kan staan (anders zegt "voor het
  // raam" niets).
  const ramen = [];
  for (let k = 0; k < kamers; k++) {
    if (!inrichting.binnen?.[k]) continue;
    const kanten = [];
    for (let i = 0; i < n * n; i++) {
      if (kamerVan[i] !== k || !vrij[i]) continue;
      const r = rijVan(n, i);
      const c = kolVan(n, i);
      // Ook in de buitenmuur langs een hap uit het huis (believable-rooms,
      // deel C). Op een vierkant huis is dat de rand, zoals altijd.
      const L = rooster.leeg;
      if (r === 0 || L?.[i - n]) kanten.push({ cel: i, kant: 'n' });
      if (r === n - 1 || L?.[i + n]) kanten.push({ cel: i, kant: 'z' });
      if (c === 0 || (c > 0 && L?.[i - 1])) kanten.push({ cel: i, kant: 'w' });
      if (c === n - 1 || (c < n - 1 && L?.[i + 1])) kanten.push({ cel: i, kant: 'o' });
    }
    if (!kanten.length || rngRamen() < 0.35) continue;
    ramen.push(rngRamen.pick(kanten));
  }
  rooster.ramen = ramen;
  rooster.raamCel = new Set(ramen.map((r) => r.cel));
  delete rooster._meubelBuren;
  delete rooster._meubelAssen;
  delete rooster._typeTelling;
  return rooster;
}

// Het stuk op dit vakje, of null. Een blok telt ook (houding 'blok').
export const stukOp = (rooster, cel) => (rooster.meubelOp[cel] == null ? null : rooster.stukken?.[rooster.meubelOp[cel]] ?? null);
export const typeOp = (rooster, cel) => stukOp(rooster, cel)?.type ?? null;

// Hoeveel stukken van elk type er op het bord liggen. Een aanwijzing over
// "het paard" kan alleen als er één paard is; bij drie krukken wordt het
// "een kruk".
export function typeTelling(rooster) {
  if (rooster._typeTelling) return rooster._typeTelling;
  const t = new Map();
  for (const s of rooster.stukken ?? []) if (s.type) t.set(s.type, (t.get(s.type) ?? 0) + 1);
  rooster._typeTelling = t;
  return t;
}

// ------------------------------------------------------------ aanwijzingen

export const SOORTEN = {
  // 'kamer' zegt in welke kamer iemand stond, 'kamerNiet' in welke niet. Het
  // is dezelfde berekening; ze staan los van elkaar omdat de generator de
  // directe variant op hoge niveaus wil kunnen schrappen zonder de
  // uitsluiting kwijt te raken. Zie KAMER_LEVELS in engine/difficulty.js.
  kamer: {
    eval(c, ctx) {
      const cel = ctx.plaats[c.p];
      if (cel == null) return null;
      return (ctx.rooster.kamerVan[cel] === c.kamerIdx) === c.ja;
    },
  },
  kamerNiet: {
    eval(c, ctx) {
      const cel = ctx.plaats[c.p];
      if (cel == null) return null;
      return (ctx.rooster.kamerVan[cel] === c.kamerIdx) === c.ja;
    },
  },
  zelfdeKamer: {
    eval(c, ctx) {
      const a = ctx.plaats[c.p];
      const b = ctx.plaats[c.q];
      if (a == null || b == null) return null;
      return (ctx.rooster.kamerVan[a] === ctx.rooster.kamerVan[b]) === c.ja;
    },
  },
  // Hoeveel mensen stonden er in deze kamer? Een aanwijzing over iedereen
  // tegelijk, in plaats van over een persoon.
  aantalKamer: {
    eval(c, ctx) {
      let zeker = 0;
      let onbekend = 0;
      for (let p = 0; p < ctx.plaats.length; p++) {
        const cel = ctx.plaats[p];
        if (cel == null) { onbekend++; continue; }
        if (ctx.rooster.kamerVan[cel] === c.kamerIdx) zeker++;
      }
      if (zeker > c.aantal) return false;
      if (zeker + onbekend < c.aantal) return false;
      return onbekend === 0 ? zeker === c.aantal : null;
    },
  },

  // Hoeveel mensen stonden er naast dit meubelstuk?
  aantalNaast: {
    eval(c, ctx) {
      let zeker = 0;
      let onbekend = 0;
      for (let p = 0; p < ctx.plaats.length; p++) {
        const cel = ctx.plaats[p];
        if (cel == null) { onbekend++; continue; }
        if (naastMeubel(ctx.rooster, cel, c.m)) zeker++;
      }
      if (zeker > c.aantal) return false;
      if (zeker + onbekend < c.aantal) return false;
      return onbekend === 0 ? zeker === c.aantal : null;
    },
  },

  // Tegen de buitenmuur, of juist niet.
  rand: {
    eval(c, ctx) {
      const cel = ctx.plaats[c.p];
      if (cel == null) return null;
      return aanBuitenmuur(ctx.rooster, cel) === c.ja;
    },
  },

  // In een hoek van het gebouw.
  hoek: {
    eval(c, ctx) {
      const cel = ctx.plaats[c.p];
      if (cel == null) return null;
      return inGebouwhoek(ctx.rooster, cel) === c.ja;
    },
  },

  // Dezelfde kolom als een meubelstuk (de tegenhanger van opRij).
  opKolom: {
    eval(c, ctx) {
      const cel = ctx.plaats[c.p];
      if (cel == null) return null;
      const n = ctx.rooster.n;
      const k = kolVan(n, cel);
      for (let r = 0; r < n; r++) if (ctx.rooster.meubelOp[idx(n, r, k)] === c.m) return true;
      return false;
    },
  },

  naast: {
    eval(c, ctx) {
      const cel = ctx.plaats[c.p];
      if (cel == null) return null;
      return naastMeubel(ctx.rooster, cel, c.m) === c.ja;
    },
  },
  opRij: {
    eval(c, ctx) {
      const cel = ctx.plaats[c.p];
      if (cel == null) return null;
      const n = ctx.rooster.n;
      const r = rijVan(n, cel);
      let raak = false;
      for (let k = 0; k < n; k++) if (ctx.rooster.meubelOp[idx(n, r, k)] === c.m) raak = true;
      return raak;
    },
  },
  noord: {
    eval(c, ctx) {
      const a = ctx.plaats[c.p];
      const b = ctx.plaats[c.q];
      if (a == null || b == null) return null;
      return rijVan(ctx.rooster.n, a) < rijVan(ctx.rooster.n, b);
    },
  },
  west: {
    eval(c, ctx) {
      const a = ctx.plaats[c.p];
      const b = ctx.plaats[c.q];
      if (a == null || b == null) return null;
      return kolVan(ctx.rooster.n, a) < kolVan(ctx.rooster.n, b);
    },
  },
  buren: {
    eval(c, ctx) {
      const a = ctx.plaats[c.p];
      const b = ctx.plaats[c.q];
      if (a == null || b == null) return null;
      return kamerBuren(ctx.rooster, a).includes(b) === c.ja;
    },
  },
};

// ------------------------------------------- aanwijzingen over stukken
//
// Fase B (specs/engine-extension.md stap 7, specs/props-and-either-clues.md
// A2 en B1). Een aanwijzing over één persoon heeft een `eval` die alleen
// naar die persoon kijkt; staat hij nog niet, dan null. Een aanwijzing die
// ook iets over de anderen zegt ("de enige op een stoel") geeft null zolang
// dat nog niet vaststaat, en zegt met `ookAnderen` welke vakjes de anderen
// daardoor kwijt zijn.

const typeVan = (ctx, cel) => typeOp(ctx.rooster, cel);

// Ligt dit vakje in een hoek van zijn kamer: aan twee kanten die haaks op
// elkaar staan een muur of de buitenrand.
export function inKamerhoek(rooster, cel) {
  const { n, kamerVan } = rooster;
  const r = rijVan(n, cel);
  const k = kolVan(n, cel);
  const muur = (dr, dc) => {
    const nr = r + dr;
    const nc = k + dc;
    return nr < 0 || nc < 0 || nr >= n || nc >= n || kamerVan[idx(n, nr, nc)] !== kamerVan[cel];
  };
  return (muur(-1, 0) || muur(1, 0)) && (muur(0, -1) || muur(0, 1));
}

// Staat iemand op dit vakje naast een stuk van type t (dezelfde kamer, pal
// ernaast, en niet op dat stuk zelf)?
export function naastType(rooster, cel, t) {
  const eigen = rooster.meubelOp[cel];
  return kamerBuren(rooster, cel).some((b) => rooster.meubelOp[b] !== eigen && typeOp(rooster, b) === t);
}

// De helft van een `en`, `ofwelPersoon` of `typeOf`: een gewone aanwijzing
// over één persoon, zonder p. Hier ingevuld voor die persoon.
const half = (h, p) => ({ ...h, p });

Object.assign(SOORTEN, {
  op: {
    eval(c, ctx) {
      const cel = ctx.plaats[c.p];
      if (cel == null) return null;
      return typeVan(ctx, cel) === c.t;
    },
  },
  nietOp: {
    eval(c, ctx) {
      const cel = ctx.plaats[c.p];
      if (cel == null) return null;
      return typeVan(ctx, cel) !== c.t;
    },
  },
  enigeOp: {
    eval(c, ctx) {
      const cel = ctx.plaats[c.p];
      if (cel == null) return null;
      if (typeVan(ctx, cel) !== c.t) return false;
      let open = false;
      for (let q = 0; q < ctx.plaats.length; q++) {
        if (q === c.p) continue;
        const x = ctx.plaats[q];
        if (x == null) open = true;
        else if (typeVan(ctx, x) === c.t) return false;
      }
      return open ? null : true;
    },
    // Niemand anders staat op een stuk van dit type.
    ookAnderen: (c, rooster) => cellenVanType(rooster, c.t),
  },
  aantalOp: {
    eval(c, ctx) {
      let zeker = 0;
      let onbekend = 0;
      for (const cel of ctx.plaats) {
        if (cel == null) { onbekend++; continue; }
        if (typeVan(ctx, cel) === c.t) zeker++;
      }
      if (zeker > c.aantal || zeker + onbekend < c.aantal) return false;
      return onbekend === 0 ? zeker === c.aantal : null;
    },
  },
  naastType: {
    eval(c, ctx) {
      const cel = ctx.plaats[c.p];
      if (cel == null) return null;
      return naastType(ctx.rooster, cel, c.t) === c.ja;
    },
  },
  voorRaam: {
    eval(c, ctx) {
      const cel = ctx.plaats[c.p];
      if (cel == null) return null;
      return (ctx.rooster.raamCel?.has(cel) ?? false) === c.ja;
    },
  },
  hoekKamer: {
    eval(c, ctx) {
      const cel = ctx.plaats[c.p];
      if (cel == null) return null;
      return inKamerhoek(ctx.rooster, cel) === c.ja;
    },
  },
  rijEnKamerAls: {
    eval(c, ctx) {
      const cel = ctx.plaats[c.p];
      if (cel == null) return null;
      const { n, kamerVan, meubelOp } = ctx.rooster;
      const r = rijVan(n, cel);
      for (let k = 0; k < n; k++) {
        const x = idx(n, r, k);
        if (meubelOp[x] === c.m && kamerVan[x] === kamerVan[cel] && x !== cel) return true;
      }
      return false;
    },
  },
  kamerOf: {
    eval(c, ctx) {
      const cel = ctx.plaats[c.p];
      if (cel == null) return null;
      const k = ctx.rooster.kamerVan[cel];
      return k === c.kamerIdx || k === c.kamer2;
    },
  },
  nietNiet: {
    eval(c, ctx) {
      const cel = ctx.plaats[c.p];
      if (cel == null) return null;
      const k = ctx.rooster.kamerVan[cel];
      return k !== c.kamerIdx && k !== c.kamer2;
    },
  },
  typeOf: {
    eval(c, ctx) {
      const cel = ctx.plaats[c.p];
      if (cel == null) return null;
      const t = typeVan(ctx, cel);
      return t === c.t || t === c.t2;
    },
  },
  en: {
    eval(c, ctx) {
      const a = evalAanwijzing(half(c.a, c.p), ctx);
      const b = evalAanwijzing(half(c.b, c.p), ctx);
      if (a === false || b === false) return false;
      if (a == null || b == null) return null;
      return true;
    },
  },
  // Precies één van de twee: "Ofwel Joep, ofwel Imke reed op het paard."
  ofwelPersoon: {
    eval(c, ctx) {
      const a = evalAanwijzing(half(c.a, c.p), ctx);
      const b = evalAanwijzing(half(c.a, c.q), ctx);
      if (a == null || b == null) {
        if (a === true && b == null) return null;
        return a === false && b === false ? false : null;
      }
      return a !== b;
    },
  },
  // "Wie op het kleed stond, stond ten noorden van Pien." Over één onbekende
  // (wie er op dat type staat, er is er precies één) en één genoemde (ref).
  wieOp: {
    eval(c, ctx) {
      let wie = -1;
      let open = false;
      for (let q = 0; q < ctx.plaats.length; q++) {
        const x = ctx.plaats[q];
        if (x == null) { open = true; continue; }
        if (typeVan(ctx, x) === c.t) {
          if (wie >= 0) return false;
          wie = q;
        }
      }
      if (wie === c.ref) return false;
      if (wie < 0) return open ? null : false;
      const a = ctx.plaats[wie];
      const b = ctx.plaats[c.ref];
      if (b == null) return null;
      const n = ctx.rooster.n;
      let waar;
      if (c.rel === 'noord') waar = rijVan(n, a) < rijVan(n, b);
      else if (c.rel === 'west') waar = kolVan(n, a) < kolVan(n, b);
      else waar = ctx.rooster.kamerVan[a] === ctx.rooster.kamerVan[b];
      if (!waar) return false;
      return open ? null : true;
    },
  },
});

// ------------------------------------------- aanwijzingen die mensen koppelen
//
// Fase C, deel 1 (specs/engine-extension.md, "clues that link people"). De
// dochter vond de hints te recht-toe-recht-aan (2026-12-06): bijna elke
// aanwijzing zette één persoon in zijn eentje op een paar vakjes, en dan is
// het invullen. Deze soorten zeggen iets over twee mensen samen, zodat je de
// een pas kunt plaatsen als je de ander hebt.
//
// Elke rij en elke kolom heeft precies één persoon, dus "in dezelfde kolom
// als" kan hier niet; een afstand in rijen of kolommen wel.
const tweeVakjes = (c, ctx) => {
  const a = ctx.plaats[c.p];
  const b = ctx.plaats[c.q];
  return a == null || b == null ? null : [a, b];
};

Object.assign(SOORTEN, {
  // "Bram stond precies twee rijen ten noorden of ten zuiden van Lies."
  rijenAfstand: {
    eval(c, ctx) {
      const ab = tweeVakjes(c, ctx);
      if (!ab) return null;
      const n = ctx.rooster.n;
      return Math.abs(rijVan(n, ab[0]) - rijVan(n, ab[1])) === c.aantal;
    },
  },
  // "Bram stond precies drie kolommen ten westen of ten oosten van Lies."
  kolommenAfstand: {
    eval(c, ctx) {
      const ab = tweeVakjes(c, ctx);
      if (!ab) return null;
      const n = ctx.rooster.n;
      return Math.abs(kolVan(n, ab[0]) - kolVan(n, ab[1])) === c.aantal;
    },
  },
  // "Bram en Lies stonden schuin naast elkaar, hoek aan hoek."
  schuin: {
    eval(c, ctx) {
      const ab = tweeVakjes(c, ctx);
      if (!ab) return null;
      const n = ctx.rooster.n;
      return Math.abs(rijVan(n, ab[0]) - rijVan(n, ab[1])) === 1 && Math.abs(kolVan(n, ab[0]) - kolVan(n, ab[1])) === 1;
    },
  },
  // "Bram stond ten noordwesten van Lies": verder naar het noorden én verder
  // naar het westen. rel 'noordwest' of 'noordoost'; zuid is dezelfde zin
  // met de twee namen omgedraaid.
  richting: {
    eval(c, ctx) {
      const ab = tweeVakjes(c, ctx);
      if (!ab) return null;
      const n = ctx.rooster.n;
      if (rijVan(n, ab[0]) >= rijVan(n, ab[1])) return false;
      return c.rel === 'noordwest' ? kolVan(n, ab[0]) < kolVan(n, ab[1]) : kolVan(n, ab[0]) > kolVan(n, ab[1]);
    },
  },
});

// Soorten over twee mensen die de oude propagatie niet kent: die strepen met
// eval, paar voor paar (zie propageerAanwijzing). Twee mensen staan nooit
// op dezelfde rij of kolom; dat telt hier mee.
export const OVER_TWEE = new Set(['rijenAfstand', 'kolommenAfstand', 'schuin', 'richting']);

export function cellenVanType(rooster, t) {
  const uit = [];
  for (let i = 0; i < rooster.meubelOp.length; i++) if (typeOp(rooster, i) === t) uit.push(i);
  return uit;
}

// Soorten die over één persoon gaan en die de oude propagatie niet kent:
// die strepen met eval, vakje voor vakje.
const OVER_EEN = new Set(['op', 'nietOp', 'enigeOp', 'naastType', 'voorRaam', 'hoekKamer', 'rijEnKamerAls', 'kamerOf', 'nietNiet', 'typeOf', 'en']);

export const evalAanwijzing = (c, ctx) => SOORTEN[c.soort].eval(c, ctx);

// Welke personen raakt deze aanwijzing?
export function personenIn(c) {
  const uit = [];
  if (c.p != null) uit.push(c.p);
  if (c.q != null) uit.push(c.q);
  return uit;
}

// --------------------------------------------------------------- de solver

// Telt plaatsingen tot aan cap. Rij voor rij: wie staat hier, en in welke
// kolom? Rijen zijn daarmee automatisch allemaal verschillend.
// budget begrenst hoeveel stappen de solver mag doen. Zonder zo'n grens kan
// een ongelukkige combinatie van rooster en aanwijzingen minutenlang doorgaan,
// en dan staat iemand te wachten op een puzzel. Loopt hij eruit, dan zegt hij
// eerlijk "ik weet het niet" (opgegeven) en gooit de generator die poging weg.
// stappen zegt hoeveel werk de telling kostte; de tweede snoeironde in de
// generator houdt daarmee zijn budget bij.
export function telPlaatsingen(rooster, aanwijzingen, cap = 2, budget = 120000) {
  const { n } = rooster;
  const plaats = new Array(n).fill(null);
  const ctx = { rooster, plaats };

  // Eerst doorstrepen wat aantoonbaar onmogelijk is. Dat maakt de lijst
  // kandidaten per figuur meestal klein, en daarmee de zoektocht kort. Blind
  // rij voor rij zoeken liep boven acht bij acht vast: negen bij negen kostte
  // dertig seconden.
  const { dom, kapot } = domeinenVan(rooster, aanwijzingen);
  if (kapot) return { count: 0, plaatsing: null, stappen: 0 };
  const kandidaten = dom.map((d) => [...d]);

  const perPersoon = new Map();
  const altijd = [];
  for (const c of aanwijzingen) {
    const pers = personenIn(c);
    if (!pers.length) { altijd.push(c); continue; }
    for (const p of pers) {
      if (!perPersoon.has(p)) perPersoon.set(p, []);
      perPersoon.get(p).push(c);
    }
  }

  const rijVrij = new Array(n).fill(true);
  const kolVrij = new Array(n).fill(true);
  let gevonden = 0;
  let eerste = null;
  let stappen = 0;
  let opgegeven = false;

  const magNog = (p) => {
    for (const c of perPersoon.get(p) ?? []) if (evalAanwijzing(c, ctx) === false) return false;
    for (const c of altijd) if (evalAanwijzing(c, ctx) === false) return false;
    return true;
  };

  const zoek = (gedaan) => {
    if (opgegeven) return;
    if (++stappen > budget) { opgegeven = true; return; }
    if (gedaan === n) {
      for (const c of aanwijzingen) if (evalAanwijzing(c, ctx) !== true) return;
      gevonden++;
      if (!eerste) eerste = plaats.slice();
      return;
    }

    // Pak de figuur met de minste mogelijkheden: die kapt de boom het snelst.
    let beste = -1;
    let besteOpties = null;
    for (let p = 0; p < n; p++) {
      if (plaats[p] != null) continue;
      const opties = [];
      for (const cel of kandidaten[p]) {
        if (rijVrij[rijVan(n, cel)] && kolVrij[kolVan(n, cel)]) opties.push(cel);
      }
      if (!opties.length) return;
      if (beste === -1 || opties.length < besteOpties.length) {
        beste = p;
        besteOpties = opties;
      }
      if (opties.length === 1) break;
    }

    for (const cel of besteOpties) {
      const r = rijVan(n, cel);
      const k = kolVan(n, cel);
      plaats[beste] = cel;
      rijVrij[r] = false;
      kolVrij[k] = false;
      if (magNog(beste)) zoek(gedaan + 1);
      plaats[beste] = null;
      rijVrij[r] = true;
      kolVrij[k] = true;
      if (gevonden >= cap) return;
    }
  };

  zoek(0);
  return { count: gevonden, plaatsing: eerste, opgegeven, stappen };
}

// ------------------------------------------------- menselijk doorredeneren

// Mogelijkhedenraster: per persoon de vakjes waar die nog kan staan. Alleen
// wegstrepen wat aantoonbaar onmogelijk is, net als bij de andere puzzels.
export function beginDomeinen(rooster) {
  const { n, vrij } = rooster;
  const dom = [];
  for (let p = 0; p < n; p++) {
    const s = new Set();
    for (let i = 0; i < n * n; i++) if (vrij[i]) s.add(i);
    dom.push(s);
  }
  return dom;
}

// Tijdens het lopen uit een Set verwijderen mag: wat al weg is wordt niet
// meer bezocht. Hier stond eerst `[...set]`, en dat maakte bij elke aanroep
// een lijst van maximaal tweehonderdzesenvijftig vakjes aan - per aanwijzing,
// per ronde. Dat was de derde hete plek in de meting.
function filter(set, test) {
  let veranderd = false;
  for (const v of set) if (!test(v)) { set.delete(v); veranderd = true; }
  return veranderd;
}

// De steun voor de koppelsoorten over twee mensen (OVER_TWEE): heeft vakje x
// nog een vakje in het domein van de ander dat in een andere rij en kolom
// ligt en de aanwijzing waar maakt? Eerst stond hier een dubbele lus met
// evalAanwijzing per paar vakjes: op zestien bij zestien tot 65.000 aanroepen
// per aanwijzing per ronde, twee derde van de bouwtijd van niveau zes (40 s
// voor keur-3, fase C). De relatie hangt alleen af van rij en kolom, dus
// telt dit de vakjes van de ander per rij, per kolom en als rechthoek
// (prefixsom), en kijkt elk vakje alleen daarin. check-redeneer.mjs toetst
// het tegen alle plaatsingen.
function steunOverTwee(c, n, domAnder, ikBenP) {
  const bezet = new Uint8Array(n * n);
  const perRij = new Int32Array(n);
  const perKol = new Int32Array(n);
  for (const y of domAnder) {
    bezet[y] = 1;
    perRij[rijVan(n, y)]++;
    perKol[kolVan(n, y)]++;
  }
  const rij = (r, k) => r >= 0 && r < n && perRij[r] - bezet[r * n + k] > 0;
  const kol = (k, r) => k >= 0 && k < n && perKol[k] - bezet[r * n + k] > 0;
  const op = (r, k) => r >= 0 && r < n && k >= 0 && k < n && bezet[r * n + k] === 1;
  switch (c.soort) {
    case 'rijenAfstand':
      return (x) => rij(rijVan(n, x) - c.aantal, kolVan(n, x)) || rij(rijVan(n, x) + c.aantal, kolVan(n, x));
    case 'kolommenAfstand':
      return (x) => kol(kolVan(n, x) - c.aantal, rijVan(n, x)) || kol(kolVan(n, x) + c.aantal, rijVan(n, x));
    case 'schuin':
      return (x) => {
        const r = rijVan(n, x);
        const k = kolVan(n, x);
        return op(r - 1, k - 1) || op(r - 1, k + 1) || op(r + 1, k - 1) || op(r + 1, k + 1);
      };
    case 'richting': {
      // som[r * (n + 1) + k]: bezette vakjes in rij < r en kolom < k.
      const m = n + 1;
      const som = new Int32Array(m * m);
      for (let r = 0; r < n; r++) {
        for (let k = 0; k < n; k++) som[(r + 1) * m + k + 1] = bezet[r * n + k] + som[r * m + k + 1] + som[(r + 1) * m + k] - som[r * m + k];
      }
      const blok = (r0, r1, k0, k1) => (r0 >= r1 || k0 >= k1 ? 0 : som[r1 * m + k1] - som[r0 * m + k1] - som[r1 * m + k0] + som[r0 * m + k0]);
      // p staat ten noorden van q; bij noordwest ook ten westen, bij noordoost ten oosten.
      const pWest = c.rel === 'noordwest';
      return (x) => {
        const r = rijVan(n, x);
        const k = kolVan(n, x);
        const [r0, r1] = ikBenP ? [r + 1, n] : [0, r];
        const naarOost = ikBenP === pWest;
        const [k0, k1] = naarOost ? [k + 1, n] : [0, k];
        return blok(r0, r1, k0, k1) > 0;
      };
    }
    default:
      throw new Error(`geen steun voor ${c.soort}`);
  }
}

function propageerAanwijzing(rooster, dom, c) {
  const { n, kamerVan, meubelOp } = rooster;
  let veranderd = false;
  switch (c.soort) {
    case 'kamer':
    case 'kamerNiet':
      veranderd = filter(dom[c.p], (cel) => (kamerVan[cel] === c.kamerIdx) === c.ja) || veranderd;
      break;
    case 'zelfdeKamer': {
      const kamersQ = new Set();
      for (const cel of dom[c.q]) kamersQ.add(kamerVan[cel]);
      const kamersP = new Set();
      for (const cel of dom[c.p]) kamersP.add(kamerVan[cel]);
      if (c.ja) {
        veranderd = filter(dom[c.p], (cel) => kamersQ.has(kamerVan[cel])) || veranderd;
        veranderd = filter(dom[c.q], (cel) => kamersP.has(kamerVan[cel])) || veranderd;
      } else {
        if (kamersQ.size === 1) {
          const [k] = kamersQ;
          veranderd = filter(dom[c.p], (cel) => kamerVan[cel] !== k) || veranderd;
        }
        if (kamersP.size === 1) {
          const [k] = kamersP;
          veranderd = filter(dom[c.q], (cel) => kamerVan[cel] !== k) || veranderd;
        }
      }
      break;
    }
    case 'aantalKamer':
      // Alleen de nul is makkelijk door te rekenen: dan kan niemand daar staan.
      if (c.aantal === 0) {
        for (const d of dom) veranderd = filter(d, (cel) => kamerVan[cel] !== c.kamerIdx) || veranderd;
      }
      break;
    case 'rand':
      veranderd = filter(dom[c.p], (cel) => aanBuitenmuur(rooster, cel) === c.ja) || veranderd;
      break;
    case 'hoek':
      veranderd = filter(dom[c.p], (cel) => inGebouwhoek(rooster, cel) === c.ja) || veranderd;
      break;
    case 'opKolom': {
      const kolommen = meubelAssen(rooster).kolommen.get(c.m) ?? new Set();
      veranderd = filter(dom[c.p], (cel) => kolommen.has(kolVan(n, cel))) || veranderd;
      break;
    }
    case 'naast':
      veranderd = filter(dom[c.p], (cel) =>
        naastMeubel(rooster, cel, c.m) === c.ja) || veranderd;
      break;
    case 'opRij': {
      const rijen = meubelAssen(rooster).rijen.get(c.m) ?? new Set();
      veranderd = filter(dom[c.p], (cel) => rijen.has(rijVan(n, cel))) || veranderd;
      break;
    }
    case 'noord': {
      let maxQ = -Infinity;
      for (const cel of dom[c.q]) { const r = rijVan(n, cel); if (r > maxQ) maxQ = r; }
      let minP = Infinity;
      for (const cel of dom[c.p]) { const r = rijVan(n, cel); if (r < minP) minP = r; }
      veranderd = filter(dom[c.p], (cel) => rijVan(n, cel) < maxQ) || veranderd;
      veranderd = filter(dom[c.q], (cel) => rijVan(n, cel) > minP) || veranderd;
      break;
    }
    case 'west': {
      let maxQ = -Infinity;
      for (const cel of dom[c.q]) { const k = kolVan(n, cel); if (k > maxQ) maxQ = k; }
      let minP = Infinity;
      for (const cel of dom[c.p]) { const k = kolVan(n, cel); if (k < minP) minP = k; }
      veranderd = filter(dom[c.p], (cel) => kolVan(n, cel) < maxQ) || veranderd;
      veranderd = filter(dom[c.q], (cel) => kolVan(n, cel) > minP) || veranderd;
      break;
    }
    case 'aantalOp':
      if (c.aantal === 0) {
        for (const d of dom) veranderd = filter(d, (cel) => typeOp(rooster, cel) !== c.t) || veranderd;
      }
      break;
    case 'buren': {
      if (c.ja) {
        veranderd = filter(dom[c.p], (cel) => kamerBuren(rooster, cel).some((b) => dom[c.q].has(b))) || veranderd;
        veranderd = filter(dom[c.q], (cel) => kamerBuren(rooster, cel).some((b) => dom[c.p].has(b))) || veranderd;
      }
      break;
    }
    default:
      if (OVER_TWEE.has(c.soort)) {
        veranderd = filter(dom[c.p], steunOverTwee(c, n, dom[c.q], true)) || veranderd;
        veranderd = filter(dom[c.q], steunOverTwee(c, n, dom[c.p], false)) || veranderd;
      } else if (OVER_EEN.has(c.soort)) {
        const plaats = new Array(n).fill(null);
        const ctx = { rooster, plaats };
        veranderd = filter(dom[c.p], (cel) => {
          plaats[c.p] = cel;
          return evalAanwijzing(c, ctx) !== false;
        }) || veranderd;
        const anderen = SOORTEN[c.soort].ookAnderen?.(c, rooster);
        if (anderen) {
          const weg = new Set(anderen);
          for (let q = 0; q < n; q++) if (q !== c.p) veranderd = filter(dom[q], (cel) => !weg.has(cel)) || veranderd;
        }
      }
  }
  return veranderd;
}

// Een rij en een kolom bevatten elk precies een persoon.
function propageerRijenKolommen(rooster, dom) {
  const { n } = rooster;
  let veranderd = false;

  for (let p = 0; p < n; p++) {
    if (dom[p].size !== 1) continue;
    const [cel] = dom[p];
    const r = rijVan(n, cel);
    const k = kolVan(n, cel);
    for (let q = 0; q < n; q++) {
      if (q === p) continue;
      veranderd = filter(dom[q], (x) => rijVan(n, x) !== r && kolVan(n, x) !== k) || veranderd;
    }
  }

  // Kan maar een persoon op deze rij staan, dan staat die daar ook.
  //
  // Dit telde per rij en per kolom opnieuw, en maakte daarbij voor elke
  // persoon een lijst van al zijn vakjes aan: bij zestien bij zestien zijn
  // dat zestien rijen keer zestien personen keer een lijst van maximaal
  // tweehonderdzesenvijftig. Het telt nog steeds per rij opnieuw - een rij
  // die hierboven is dichtgetrokken moet de volgende rij wél zien, anders
  // komt er een ronde bij en verandert de moeilijkheidsgraad - maar nu
  // zonder lijstjes en met afbreken zodra er een tweede kandidaat is.
  for (let r = 0; r < n; r++) {
    let enige = -1;
    let aantal = 0;
    for (let p = 0; p < n; p++) {
      let heeft = false;
      for (const cel of dom[p]) if (rijVan(n, cel) === r) { heeft = true; break; }
      if (!heeft) continue;
      aantal++;
      enige = p;
      if (aantal > 1) break;
    }
    if (aantal === 1) veranderd = filter(dom[enige], (cel) => rijVan(n, cel) === r) || veranderd;
  }
  for (let k = 0; k < n; k++) {
    let enige = -1;
    let aantal = 0;
    for (let p = 0; p < n; p++) {
      let heeft = false;
      for (const cel of dom[p]) if (kolVan(n, cel) === k) { heeft = true; break; }
      if (!heeft) continue;
      aantal++;
      enige = p;
      if (aantal > 1) break;
    }
    if (aantal === 1) veranderd = filter(dom[enige], (cel) => kolVan(n, cel) === k) || veranderd;
  }
  return veranderd;
}

// De mogelijkhedenlijst per figuur na alles wat je puur doorstrepend kunt
// afleiden. De solver gebruikt hem om niet blind te hoeven zoeken.
export function domeinenVan(rooster, aanwijzingen) {
  const dom = beginDomeinen(rooster);
  let veranderd = true;
  while (veranderd && !isKapot(rooster, dom)) {
    veranderd = false;
    for (const c of aanwijzingen) veranderd = propageerAanwijzing(rooster, dom, c) || veranderd;
    veranderd = propageerRijenKolommen(rooster, dom) || veranderd;
  }
  return { dom, kapot: isKapot(rooster, dom) };
}

function isKapot(rooster, dom) {
  const n = rooster.n;
  for (let p = 0; p < n; p++) if (dom[p].size === 0) return true;
  return false;
}

export function graad(rooster, aanwijzingen) {
  const dom = beginDomeinen(rooster);
  let rondes = 0;
  let veranderd = true;
  const kapot = () => dom.some((d) => d.size === 0);

  while (veranderd && !kapot()) {
    veranderd = false;
    for (const c of aanwijzingen) veranderd = propageerAanwijzing(rooster, dom, c) || veranderd;
    veranderd = propageerRijenKolommen(rooster, dom) || veranderd;
    if (veranderd) rondes++;
  }
  const opgelost = dom.every((d) => d.size === 1);
  return { opgelost, rondes, open: dom.filter((d) => d.size > 1).length };
}
