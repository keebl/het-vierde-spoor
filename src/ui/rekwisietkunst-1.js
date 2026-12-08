// Nieuwe zit-, lig- en staanstukken voor geloofwaardige kamers
// (specs/believable-rooms.md, deel B), in de geschilderde stijl van
// meubelkunst-geschilderd.js. Deel 1 van 2.

import {
  romp, kelk, plaat, poot, bol, ovaal, ring, bak, ton, kruik,
  kussen, staaf, vlam, blad, doek, rol, zuilvorm, kap, hoop, rond1,
} from './vormen.js';

const v = (stof, d, extra) => (extra ? { stof, d, ...extra } : { stof, d });
const vloer = (stof, d) => ({ stof, d, grond: true });
const streep = (stof, dik, d) => ({ lijn: true, stof, dik, d });

// Een pluizige rand: een veelhoek waarvan elke zijde in bultjes uiteenvalt,
// zodat een vacht geen gladde ovaal wordt. Vast, niet willekeurig: het bord
// tekent elke keer hetzelfde vel.
function pluis(punten, perZijde, bult) {
  const delen = [];
  const k = punten.length;
  const midX = punten.reduce((s, p) => s + p[0], 0) / k;
  const midY = punten.reduce((s, p) => s + p[1], 0) / k;
  delen.push(`M${rond1(punten[0][0])} ${rond1(punten[0][1])}`);
  for (let i = 0; i < k; i++) {
    const [x1, y1] = punten[i];
    const [x2, y2] = punten[(i + 1) % k];
    for (let j = 0; j < perZijde; j++) {
      const a = j / perZijde;
      const b = (j + 1) / perZijde;
      const ex = x1 + (x2 - x1) * b;
      const ey = y1 + (y2 - y1) * b;
      const mx = x1 + (x2 - x1) * (a + b) / 2;
      const my = y1 + (y2 - y1) * (a + b) / 2;
      const dx = mx - midX;
      const dy = my - midY;
      const len = Math.hypot(dx, dy) || 1;
      // Om en om een dikke en een dunne pluk, anders is het een kartelrand.
      const h = bult * (((i * perZijde + j) % 3 === 1) ? 1.5 : 1);
      delen.push(`Q${rond1(mx + (dx / len) * h)} ${rond1(my + (dy / len) * h)} ${rond1(ex)} ${rond1(ey)}`);
    }
  }
  delen.push('Z');
  return delen.join(' ');
}

// Korte franjes rond een rond kleed: spaken van r1 naar r2.
function franjes(cx, cy, r1, r2, stap) {
  const delen = [];
  for (let g = 0; g < 360; g += stap) {
    const r = (g * Math.PI) / 180;
    delen.push(`M${rond1(cx + Math.cos(r) * r1)} ${rond1(cy + Math.sin(r) * r1)} L${rond1(cx + Math.cos(r) * r2)} ${rond1(cy + Math.sin(r) * r2)}`);
  }
  return delen.join(' ');
}

export const REKWISIETKUNST_1 = {
  keukenstoel: [
    // Een mintgroen geverfde keukenstoel met spijlen in de rug en een
    // rood-wit geruit kussentje.
    vloer('lakmint', plaat(10, 25, 28, 3.4, { zak: 0.7 })),
    v('lakmint', staaf(14.6, 26, 13.6, 7, 2.8)),
    v('lakmint', staaf(33.4, 26, 34.4, 7, 2.8)),
    v('lakmint', 'M12.4 7.6 Q24 2.6 35.6 7.6 L35.4 10.8 Q24 6.4 12.6 10.8 Z'),
    v('lakmint', staaf(19, 9.6, 19.4, 23, 1.7)),
    v('lakmint', staaf(24, 8.6, 24, 23, 1.7)),
    v('lakmint', staaf(29, 9.6, 28.6, 23, 1.7)),
    v('stof', kussen(11.5, 21.2, 25, 5.4)),
    v('papier', plaat(13.6, 21.8, 2.4, 1.6, { zak: 0.2 })),
    v('papier', plaat(18.4, 21.4, 2.4, 1.6, { zak: 0.2 })),
    v('papier', plaat(23.2, 21.3, 2.4, 1.6, { zak: 0.2 })),
    v('papier', plaat(28, 21.4, 2.4, 1.6, { zak: 0.2 })),
    v('papier', plaat(32.6, 21.8, 2.2, 1.6, { zak: 0.2 })),
    v('papier', plaat(16, 23.6, 2.4, 1.6, { zak: 0.2 })),
    v('papier', plaat(20.8, 23.6, 2.4, 1.6, { zak: 0.2 })),
    v('papier', plaat(25.6, 23.6, 2.4, 1.6, { zak: 0.2 })),
    v('papier', plaat(30.4, 23.6, 2.4, 1.6, { zak: 0.2 })),
    v('lakmint', poot(11, 28, 4, 14, { schuin: -1.4 })),
    v('lakmint', poot(33, 28, 4, 14, { schuin: 1.4 })),
    v('lakmint', plaat(12.4, 36, 23.2, 2.2, { zak: 0.4 })),
  ],

  keukenbank: [
    // Een berken keukenbank voor twee, met een lage spijlenrug en een lang
    // geel kussen.
    v('berk', staaf(7.6, 28, 7, 12, 2.8)),
    v('berk', staaf(40.4, 28, 41, 12, 2.8)),
    v('berk', plaat(5.6, 11, 36.8, 3.2, { zak: 0.6 })),
    v('berk', staaf(13, 14, 13, 25, 1.6)),
    v('berk', staaf(18.4, 14.2, 18.4, 25, 1.6)),
    v('berk', staaf(24, 14.3, 24, 25, 1.6)),
    v('berk', staaf(29.6, 14.2, 29.6, 25, 1.6)),
    v('berk', staaf(35, 14, 35, 25, 1.6)),
    vloer('berk', plaat(4, 26.4, 40, 3.6, { zak: 0.8 })),
    v('stofmosterd', kussen(6, 22.2, 36, 5.6)),
    streep('stofmosterd', 0.8, 'M24 23 Q24.3 25 24 27'),
    v('berk', poot(6, 29.8, 4.2, 12.4, { schuin: -1.2 })),
    v('berk', poot(37.8, 29.8, 4.2, 12.4, { schuin: 1.2 })),
    v('berk', plaat(8.6, 36.4, 30.8, 2.2, { zak: 0.5 })),
  ],

  sofa: [
    // Een ouderwetse kameelrugbank in rood fluweel, met een gebogen houten
    // lijst, gesneden pootjes en een mosterdgeel kussen.
    v('stof', 'M7 26 L7.4 17.6 Q8 14 13 14.2 Q19 14 22 10 Q24 7.6 26 10 Q29 14 35 14.2 Q40 14 40.6 17.6 L41 26 Z'),
    streep('houtdonker', 1.3, 'M7.8 17.4 Q8.4 14.4 13 14.6 Q19 14.4 22 10.4 Q24 8 26 10.4 Q29 14.4 35 14.6 Q39.6 14.4 40.2 17.4'),
    v('goud', bol(24, 11.4, 1.3), { glans: 1 }),
    v('stof', bol(16.6, 19, 0.7)),
    v('stof', bol(24, 16.4, 0.7)),
    v('stof', bol(31.4, 19, 0.7)),
    vloer('stof', romp(6, 26, 36, 8.6, { taps: 0.01 })),
    v('stof', kussen(9.6, 22.4, 28.8, 5.6), { glans: 0.6 }),
    v('stofmosterd', kussen(27.6, 17.6, 9, 8.2)),
    v('stof', 'M3.6 20.6 Q3.4 16.8 7 16.8 Q10.6 16.8 10.4 20.6 L10 34.2 Q7 35 4.2 34.2 Z'),
    v('stof', 'M44.4 20.6 Q44.6 16.8 41 16.8 Q37.4 16.8 37.6 20.6 L38 34.2 Q41 35 43.8 34.2 Z'),
    streep('houtdonker', 0.8, 'M5.4 20.8 Q5.4 18.6 7.2 18.7 Q8.8 18.9 8.6 20.4 Q8.2 21.6 7 21.2'),
    streep('houtdonker', 0.8, 'M42.6 20.8 Q42.6 18.6 40.8 18.7 Q39.2 18.9 39.4 20.4 Q39.8 21.6 41 21.2'),
    v('houtdonker', plaat(5.6, 33.6, 36.8, 2.6, { zak: 0.8 })),
    v('houtdonker', 'M22 35.8 Q24 39 26 35.8 Z'),
    v('houtdonker', poot(7, 35.8, 4.2, 7, { schuin: -1.4, krimp: 0.45, buik: 0.9 })),
    v('houtdonker', poot(36.8, 35.8, 4.2, 7, { schuin: 1.4, krimp: 0.45, buik: 0.9 })),
  ],

  schommelstoel: [
    // Een schommelstoel, schuin van opzij: een hoge spijlenrug, een
    // armleuning en twee gebogen schommels. Over de rug hangt een groen
    // gebreid dekentje.
    v('houtrood', staaf(19.4, 26, 16, 5.4, 2.4, { krimp: 0.2 })),
    v('houtrood', staaf(10.4, 22, 18.8, 21.6, 1.6, { krimp: 0 })),
    v('houtrood', staaf(9.8, 17.6, 18, 17.2, 1.6, { krimp: 0 })),
    v('houtrood', staaf(13.4, 39, 8.4, 5, 3, { krimp: 0.2 })),
    v('houtrood', bol(8.4, 4.8, 1.9)),
    v('houtrood', bol(16, 5.2, 1.6)),
    v('houtrood', 'M10.6 25 Q23 23.6 36.4 24.8 L36.2 28 Q23 27.2 11.2 28.4 Z'),
    v('houtrood', staaf(33.6, 27.6, 34.4, 38.4, 2.8, { krimp: 0.2 })),
    v('houtrood', staaf(14, 34.4, 33.8, 34, 1.6, { krimp: 0 })),
    v('stofgroen', 'M6 6.4 Q11.6 2.6 17.6 5.6 Q20.2 12.4 21.4 21.6 Q19.4 23.8 17.4 21.8 Q15.4 24.2 13.4 22 Q11.4 24.2 9.4 21.8 Q7.2 23.4 5 21 Q4.2 12.4 6 6.4 Z'),
    streep('stofmosterd', 1.2, 'M5.4 11 Q12 9 19.2 10.8 M5 16.6 Q12.4 14.6 20.2 16.4'),
    streep('papier', 0.7, 'M5.2 13.6 Q12.2 11.6 19.8 13.4 M5 19.2 Q12.6 17.4 20.8 19'),
    streep('stofmosterd', 0.8, 'M7.2 22.4 L7 24.6 M11.2 23 L11.2 25.2 M15.4 23 L15.6 25.2 M19.4 22.6 L19.8 24.8'),
    v('houtrood', staaf(32.4, 24.8, 33, 18, 2, { krimp: 0.1 })),
    v('houtrood', staaf(13.4, 16.4, 35, 17.6, 2.4, { krimp: 0.1 })),
    v('houtrood', bol(35, 17.6, 1.6)),
    vloer('houtrood', 'M3 34.2 Q22 45 45 33.2 L45.4 35.6 Q22 48.2 3.4 36.8 Z'),
  ],

  poef: [
    // Een ronde mintgroene leren poef, laag en breed, met gouden knoopjes in
    // het capitonné bovenop.
    vloer('lakmint', 'M6.6 25 Q6 34 9 38.4 Q24 44.4 39 38.4 Q42 34 41.4 25 Z'),
    streep('lakmint', 0.9, 'M14 28.6 Q13.4 35 15 40 M24 30 L24 42 M34 28.6 Q34.6 35 33 40'),
    v('lakmint', ovaal(24, 24.6, 17.6, 6.8), { glans: 1 }),
    streep('lakmint', 0.8, 'M16.4 23.2 L20 26.6 M20 21.6 L24 24.4 L28 21.6 M31.6 23.2 L28 26.6 M24 24.4 L24 28.6'),
    v('goud', bol(24, 24.4, 1), { glans: 1 }),
    v('goud', bol(16.4, 23.2, 0.9), { glans: 1 }),
    v('goud', bol(31.6, 23.2, 0.9), { glans: 1 }),
    v('goud', bol(20, 21.6, 0.9), { glans: 1 }),
    v('goud', bol(28, 21.6, 0.9), { glans: 1 }),
    v('goud', bol(20, 26.8, 0.9), { glans: 1 }),
    v('goud', bol(28, 26.8, 0.9), { glans: 1 }),
  ],

  chaiselongue: [
    // Een chaise longue in roze fluweel: aan één kant een hoge, omkrullende
    // leuning, dan een lange zitting op gouden pootjes.
    v('stofroze', 'M12 27 L12.6 22 Q20 20.2 28 23 L30 27 Z'),
    v('stofroze', 'M4.6 34 L5 17 Q5 10.2 10.4 10 Q15.4 10 14.8 15.4 Q14 18.6 12.4 21.4 L13.4 30 Z'),
    streep('goud', 1, 'M6.4 15.6 Q6.6 11.6 10 11.6 Q13 11.8 12.8 14.4 Q12.4 16.2 10.4 15.8 Q9 15.4 9.6 14'),
    vloer('stofroze', romp(5, 26.6, 38.4, 8, { taps: 0.01 })),
    v('stofroze', kussen(10, 22.6, 33, 5.6), { glans: 0.6 }),
    v('stofroze', romp(39.4, 22, 5, 12.4, { taps: 0.04 })),
    v('goud', plaat(5.4, 33.6, 37.6, 1.8, { zak: 0.6 })),
    v('goud', poot(6.4, 35, 3.6, 6.6, { schuin: -1.2, krimp: 0.45, buik: 0.8 })),
    v('goud', poot(22.4, 35.4, 3.2, 6, { krimp: 0.45 })),
    v('goud', poot(38.4, 35, 3.6, 6.6, { schuin: 1.2, krimp: 0.45, buik: 0.8 })),
  ],

  schapenvacht: [
    // Een witte schapenvacht plat op de vloer: een pluizige rand met vier
    // uitsteeksels waar de poten zaten, en krulletjes wol erop.
    vloer('papier', pluis([
      [4, 24], [9.6, 18.4], [6, 9.4], [13.4, 13.4], [24, 11.6], [34.6, 13.4], [42, 9.4],
      [38.4, 18.4], [44, 24], [38.4, 29.6], [42, 38.6], [34.6, 34.6], [24, 36.4], [13.4, 34.6],
      [6, 38.6], [9.6, 29.6],
    ], 2, 1.6)),
    v('papier', pluis([[13, 18], [24, 15.6], [35, 18], [35.6, 28.6], [24, 32.6], [12.4, 28.6]], 3, 1.3), { glans: 0.4 }),
    streep('steen', 0.6, 'M17 21 q1.4 -1.4 2.4 0.2 M26 19.6 q1.4 -1.4 2.4 0.2 M21 26 q1.4 -1.4 2.4 0.2 M29.6 25.4 q1.4 -1.4 2.4 0.2 M11 25 q1.4 -1.4 2.4 0.2 M35 25 q1.4 -1.4 2.4 0.2'),
  ],

  boekentrapje: [
    // Een bibliotheektrapje van drie treden, blauw geverfd met berken
    // treden. Op de bovenste ligt een opengeslagen rood boek.
    vloer('lakblauw', 'M5.6 42.4 L6 33.4 Q11.6 33 18 33.4 L18.2 24.4 Q24 24 30 24.4 L30.2 15.4 Q36 15 42.2 15.4 L43 42.4 Q24 43.8 5.6 42.4 Z'),
    streep('lakblauw', 0.9, 'M18 34 L18.2 42.8 M30 25 L30.4 43'),
    v('berk', plaat(4.6, 31.2, 14.6, 3.2, { zak: 0.4 })),
    v('berk', plaat(16.8, 22.2, 14.6, 3.2, { zak: 0.4 })),
    v('berk', plaat(29, 13.2, 14.6, 3.2, { zak: 0.4 })),
    v('lakrood', 'M27.4 12.8 Q36.2 9.4 45 12.8 L44.8 14.8 Q36.2 11.8 27.6 14.8 Z'),
    v('papier', 'M28.2 12.4 Q32 6.8 36.2 9.2 L36.2 11.6 Q32.2 10.2 28.2 13.2 Z', { glans: 1 }),
    v('papier', 'M44.2 12.4 Q40.4 6.8 36.2 9.2 L36.2 11.6 Q40.2 10.2 44.2 13.2 Z', { glans: 1 }),
    streep('steen', 0.5, 'M30 11 Q32.4 8.8 34.8 9.8 M37.6 9.8 Q40 8.8 42.4 11'),
    v('lakrood', staaf(36.2, 11.6, 37.4, 17.4, 1.2, { krimp: 0 })),
  ],

  chesterfield: [
    // Een cognac leren chesterfield met knopen in de rug, opgerolde
    // armleuningen even hoog als de rug, en een groen kussen.
    v('leer', romp(7, 11.6, 34, 16.4, { taps: 0.01, kroon: 1 })),
    streep('donker', 0.6, 'M12 14.4 L15 17.4 L18 14.4 L21 17.4 L24 14.4 L27 17.4 L30 14.4 L33 17.4 L36 14.4 M12 20.4 L15 17.4 L18 20.4 L21 17.4 L24 20.4 L27 17.4 L30 20.4 L33 17.4 L36 20.4'),
    v('donker', bol(15, 17.4, 0.7)),
    v('donker', bol(21, 17.4, 0.7)),
    v('donker', bol(27, 17.4, 0.7)),
    v('donker', bol(33, 17.4, 0.7)),
    v('donker', bol(18, 14.4, 0.7)),
    v('donker', bol(24, 14.4, 0.7)),
    v('donker', bol(30, 14.4, 0.7)),
    v('donker', bol(18, 20.4, 0.7)),
    v('donker', bol(24, 20.4, 0.7)),
    v('donker', bol(30, 20.4, 0.7)),
    vloer('leer', romp(5, 27, 38, 9, { taps: 0.01 })),
    v('leer', kussen(9, 22.8, 30, 5.6), { glans: 0.6 }),
    streep('leer', 0.8, 'M24 23.4 Q24.3 25.6 24 28'),
    v('stofgroen', kussen(11.4, 17, 9.4, 8)),
    v('leer', 'M2.6 17 Q2.4 12 7.4 12 Q12.2 12 11.8 17 L11.4 36 Q7.2 37 3.2 36 Z'),
    v('leer', 'M45.4 17 Q45.6 12 40.6 12 Q35.8 12 36.2 17 L36.6 36 Q40.8 37 44.8 36 Z'),
    v('leer', bol(7.2, 16.6, 3.4), { glans: 1 }),
    v('leer', bol(40.8, 16.6, 3.4), { glans: 1 }),
    streep('donker', 0.7, 'M5.6 16.8 Q5.8 15 7.4 15.2 Q8.8 15.4 8.6 16.8 M42.4 16.8 Q42.2 15 40.6 15.2 Q39.2 15.4 39.4 16.8'),
    v('houtdonker', poot(6, 35.8, 4, 5.6, { krimp: 0.2 })),
    v('houtdonker', poot(38, 35.8, 4, 5.6, { krimp: 0.2 })),
  ],

  stapelbed: [
    // Een berken stapelbed met een trapje opzij: boven een rode deken,
    // onder een blauwe.
    vloer('berk', staaf(7, 4.6, 7, 43, 3.4, { krimp: 0.1 })),
    v('berk', staaf(41, 4.6, 41, 43, 3.4, { krimp: 0.1 })),
    v('berk', bol(7, 4.4, 2)),
    v('berk', bol(41, 4.4, 2)),
    v('berk', plaat(6, 6.6, 36, 2, { zak: 0.4 })),
    v('papier', kussen(9.4, 9.6, 9, 4.6)),
    v('stof', 'M9 12.6 Q24 10.6 39.6 12.6 L39.8 18.4 Q24 20 9 18.4 Z'),
    streep('papier', 0.8, 'M18 12 Q18.4 15.4 18 19.2'),
    v('berk', plaat(5.4, 18.6, 37.2, 3.4, { zak: 0.6 })),
    v('papier', kussen(9.4, 26.4, 9, 4.6)),
    v('stofblauw', 'M9 29.4 Q24 27.4 39.6 29.4 L39.8 35.2 Q24 36.8 9 35.2 Z'),
    streep('papier', 0.8, 'M18 28.8 Q18.4 32.2 18 36'),
    v('berk', plaat(5.4, 35.4, 37.2, 3.4, { zak: 0.6 })),
    v('lakgeel', staaf(30.4, 8, 31, 42, 1.8, { krimp: 0.1 })),
    v('lakgeel', staaf(37.6, 8, 37.2, 42, 1.8, { krimp: 0.1 })),
    v('lakgeel', staaf(30.4, 14, 37.6, 14, 1.4, { krimp: 0 })),
    v('lakgeel', staaf(30.6, 24, 37.4, 24, 1.4, { krimp: 0 })),
    v('lakgeel', staaf(30.8, 31, 37.4, 31, 1.4, { krimp: 0 })),
  ],

  halbank: [
    // Een halbank met een hoge rug vol kapstokhaakjes. Aan één haak hangt
    // een rode sjaal, onder de zitting staan schoenen en gele laarsjes.
    v('berk', romp(8, 5.6, 32, 21, { taps: 0.01 })),
    v('berk', plaat(6, 3.6, 36, 3, { zak: 0.6 })),
    v('houtdonker', plaat(8.6, 9, 30.8, 2.4, { zak: 0.4 })),
    v('goud', staaf(13, 10.6, 13.8, 14.4, 1.2, { krimp: 0.1 })),
    v('goud', bol(13.9, 14.6, 1)),
    v('goud', staaf(20.4, 10.6, 21.2, 14.4, 1.2, { krimp: 0.1 })),
    v('goud', bol(21.3, 14.6, 1)),
    v('goud', staaf(35, 10.6, 35.8, 14.4, 1.2, { krimp: 0.1 })),
    v('goud', bol(35.9, 14.6, 1)),
    v('stof', 'M26 11.6 Q28.4 10 30.6 11.8 L31.8 24 Q30.4 25.4 29.2 24 L28.4 16.6 L27.4 23 Q26 24.4 25 22.8 Z'),
    streep('papier', 0.8, 'M26.2 17.4 L28.4 17 M29.2 19.4 L31 19.2'),
    v('goud', staaf(27.6, 10.6, 28.4, 13, 1.2, { krimp: 0.1 })),
    vloer('berk', plaat(5, 25.6, 38, 3.6, { zak: 0.7 })),
    v('berk', poot(7, 29, 4, 13.4, { schuin: -0.6 })),
    v('berk', poot(37, 29, 4, 13.4, { schuin: 0.6 })),
    v('houtdonker', 'M12.6 42 L12.8 38.6 Q14.4 37.8 16 38.6 Q16.6 40 19.2 40.4 Q20.4 41 20.2 42 Q16.4 42.8 12.6 42 Z'),
    v('houtdonker', 'M15.6 42.4 L15.8 39.2 Q17.4 38.4 19 39.2 Q19.6 40.6 22.2 41 Q23.4 41.6 23.2 42.4 Q19.4 43.2 15.6 42.4 Z'),
    v('lakgeel', 'M27 42 L27 34.6 Q28.6 34 30.2 34.6 L30.4 39.4 Q33.6 39.8 34 41.8 Q30.4 42.8 27 42 Z'),
    v('lakgeel', 'M30.4 42.4 L30.4 35.2 Q32 34.6 33.6 35.2 L33.8 39.8 Q36.8 40.2 37.2 42.2 Q33.8 43.2 30.4 42.4 Z'),
  ],

  // Een rond kleed van bovenaf, net als de andere kleden een plat dessin:
  // ringen in groen, crème en mosterd rond een bloem in het midden.
  kleedrond: [
    vloer('stofgroen', bol(24, 24, 21.6)),
    v('papier', bol(24, 24, 18.6)),
    v('stofmosterd', bol(24, 24, 16.8)),
    ...[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((g) => {
      const r = (g * Math.PI) / 180;
      return v('stofroze', bol(24 + Math.cos(r) * 14, 24 + Math.sin(r) * 14, 2));
    }),
    v('stofblauw', bol(24, 24, 11)),
    ...[0, 60, 120, 180, 240, 300].map((g) => v('papier', blad(24, 24, 9, 3.2, g - 90))),
    v('goud', bol(24, 24, 2.6), { glans: 1 }),
    streep('papier', 0.8, franjes(24, 24, 21.8, 23.6, 12)),
  ],
};
