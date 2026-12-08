// Tekeningen voor hernoemde stukken waarvan de oude tekening loog
// ("If a drawing lies, draw it"). In de dierentuin heette de houtstapel
// "de stapel balen stro" en de koelkast "de ijsvitrine", maar ze bleven
// een stapel blokken en een roze koelkast. Zelfde geschilderde stijl als
// meubelkunst-geschilderd.js.

import { romp, plaat, poot, bol, ovaal, staaf } from './vormen.js';

const v = (stof, d, extra) => (extra ? { stof, d, ...extra } : { stof, d });
const vloer = (stof, d) => ({ stof, d, grond: true });
const streep = (stof, dik, d) => ({ lijn: true, stof, dik, d });

// Een strobaal: blok stro met twee touwtjes en sprieten. Geen kopie van
// de strobaal uit rekwisietkunst-2: die is een zitplaats, dit is een blok.
const baal = (x, y, b, h) => [
  v('stofmosterd', romp(x, y, b, h, { taps: 0.01, bol: 0.2, kroon: 0.6 })),
  streep('lakgeel', 0.5, `M${x + 2} ${y + h * 0.35} Q${x + b / 2} ${y + h * 0.3} ${x + b - 2} ${y + h * 0.35} M${x + 2} ${y + h * 0.7} Q${x + b / 2} ${y + h * 0.65} ${x + b - 2} ${y + h * 0.7}`),
  v('houtrood', staaf(x + b * 0.28, y + 0.4, x + b * 0.28, y + h - 0.4, 1.1, { krimp: 0 })),
  v('houtrood', staaf(x + b * 0.72, y + 0.4, x + b * 0.72, y + h - 0.4, 1.1, { krimp: 0 })),
];

export const REKWISIETKUNST_4 = {
  // Vijf balen stro, drie onder en twee erop, met losse strootjes en
  // een hooivork ertegenaan.
  balenstapel: [
    vloer('stofmosterd', romp(4, 28, 40, 13, { taps: 0, bol: 0.4 })),
    ...baal(4, 28, 13.4, 13),
    ...baal(17.3, 28, 13.4, 13),
    ...baal(30.6, 28, 13.4, 13),
    ...baal(10.6, 15.4, 13.4, 13),
    ...baal(24, 15.4, 13.4, 13),
    v('metaal', staaf(40.6, 9, 36.4, 27.6, 1.2)),
    v('hout', staaf(36.6, 27, 32.6, 44, 1.6)),
    streep('metaal', 0.9, 'M38.6 9.6 L39.6 4.6 M40.6 9 L41.8 4.2 M42.6 9.6 L44 5'),
    streep('lakgeel', 0.6, 'M6 43.4 L13 42 M20 43.6 L27 42.4 M8 41.6 L4 44 M29 43 L34 44.2 M12 14.8 L16 12.4 M30 14.6 L27 11.8'),
  ],

  // Een ijsvitrine: een lage toonbank met een gebogen glazen kap en
  // daaronder bakken ijs in roze, geel, mint en chocola; een schepje en
  // een hoorntje erbovenop.
  ijsvitrine: [
    vloer('kunststofwit', romp(4, 26, 40, 15, { taps: 0.01 })),
    v('lakblauw', plaat(4, 30.4, 40, 2.4)),
    v('lakmint', plaat(4, 35, 40, 2.4)),
    v('metaal', plaat(3.4, 24.6, 41.2, 2.2)),
    v('glas', 'M4.6 24.8 L4.6 17 Q4.6 11.6 10 11.6 L43.4 11.6 L43.4 24.8 Z'),
    v('lakroze', 'M6.8 24.6 Q6.6 17.4 10.6 17.6 Q14.6 17.4 14.4 24.6 Z', { glans: 1 }),
    v('lakgeel', 'M15.2 24.6 Q15 18.4 19 18.6 Q23 18.4 22.8 24.6 Z', { glans: 1 }),
    v('lakmint', 'M23.6 24.6 Q23.4 17.6 27.4 17.8 Q31.4 17.6 31.2 24.6 Z', { glans: 1 }),
    v('houtdonker', 'M32 24.6 Q31.8 18.6 35.8 18.8 Q39.8 18.6 39.6 24.6 Z', { glans: 1 }),
    v('lakroze', bol(13, 19.4, 1)),
    v('lakgeel', bol(28.6, 18.8, 0.9)),
    streep('kunststofwit', 0.8, 'M7.4 16 Q8 13.4 11 13'),
    v('metaal', plaat(4, 10.8, 40, 1.6)),
    v('metaal', staaf(30.6, 10.4, 36.4, 5.6, 1.1), { glans: 1 }),
    v('metaal', bol(37.2, 5, 1.6), { glans: 1 }),
    v('hout', 'M14.6 10.4 L17.2 3.6 L12 3.6 Z'),
    streep('houtdonker', 0.5, 'M13 5 L16.4 5.4 M13.6 7 L15.8 7.2'),
    v('lakroze', bol(14.6, 3, 2.6), { glans: 1 }),
    v('metaal', poot(7, 41, 3, 3)),
    v('metaal', poot(38, 41, 3, 3)),
  ],
};
