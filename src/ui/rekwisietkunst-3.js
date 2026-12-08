// Drie hindernissen voor buiten: een boom, een struik en een rotsblok, in
// de geschilderde stijl van meubelkunst-geschilderd.js. Deel 3.

import {
  romp, kelk, plaat, poot, bol, ovaal, ring, bak, ton, kruik,
  kussen, staaf, vlam, blad, doek, rol, zuilvorm, kap, hoop,
} from './vormen.js';

const v = (stof, d, extra) => (extra ? { stof, d, ...extra } : { stof, d });
const vloer = (stof, d) => ({ stof, d, grond: true });
const streep = (stof, dik, d) => ({ lijn: true, stof, dik, d });

export const REKWISIETKUNST_3 = {
  // Een kleine appelboom van voren: een korte stam onder een grote, ronde
  // kruin van overlappende bollen, met rode appels erin.
  boom: [
    vloer('houtdonker', 'M21.2 27 Q24 27.8 26.8 27 Q26 35 27.4 39.6 Q28.6 42.4 31 43 Q24 44.4 17 43 Q19.4 42.4 20.6 39.6 Q22 35 21.2 27 Z'),
    streep('hout', 0.7, 'M23 31 Q22.4 36 23.2 41 M25.6 30 Q26.2 35 25.4 40'),
    v('blad', bol(14.4, 21, 8.2)),
    v('blad', bol(33.6, 21, 8.2)),
    v('blad', bol(17.6, 11.6, 7.4)),
    v('blad', bol(30.4, 11.6, 7.4)),
    v('blad', bol(24, 9.6, 6.6)),
    v('blad', bol(24, 19.4, 10)),
    v('blad', bol(18.4, 25, 6.4)),
    v('blad', bol(29.6, 25, 6.4)),
    streep('houtdonker', 0.6, 'M15 13 L14.6 11.4 M30.8 17.4 L31.4 15.8 M20.4 25 L20 23.4'),
    v('lakrood', bol(15, 14.6, 2.1), { glans: 1 }),
    v('lakrood', bol(31, 19, 2.1), { glans: 1 }),
    v('lakrood', bol(20.4, 26.6, 2), { glans: 1 }),
    v('lakrood', bol(26.4, 13, 1.8), { glans: 1 }),
  ],

  // Een lage, brede struik met een paar roze en gele bloemen erin. Geen pot en
  // geen stam: hij groeit zo uit de grond.
  struik: [
    vloer('blad', 'M5 42.6 Q3.4 37 8.6 33.4 Q16 29 24 29.4 Q33 29.2 39.6 33.4 Q44.6 37 43 42.6 Q24 44.6 5 42.6 Z'),
    v('blad', bol(12.4, 31, 7.4)),
    v('blad', bol(23.4, 25, 8.4)),
    v('blad', bol(34.6, 29, 7.6)),
    v('blad', bol(17.6, 36, 6.4)),
    v('blad', bol(30.4, 36.4, 6.6)),
    v('blad', blad(5.4, 38, 3.4, 1.3, -160)),
    v('blad', blad(42.4, 37, 3.4, 1.3, -20)),
    v('lakgeel', 'M13.7 25.3 C12.1 22.1 17.1 22.1 15.5 25.3 C18.1 22.9 19.6 27.5 16.1 27.1 C19.2 28.8 15.3 31.7 14.6 28.2 C13.9 31.7 10 28.8 13.1 27.1 C9.6 27.5 11.1 22.9 13.7 25.3 Z', { glans: 0.4 }),
    v('lakroze', bol(14.6, 26.6, 1.3)),
    v('lakroze', 'M26.5 20.1 C24.9 16.9 29.9 16.9 28.3 20.1 C30.9 17.7 32.4 22.3 28.9 21.9 C32 23.6 28.1 26.5 27.4 23 C26.7 26.5 22.8 23.6 25.9 21.9 C22.4 22.3 23.9 17.7 26.5 20.1 Z', { glans: 0.4 }),
    v('lakgeel', bol(27.4, 21.4, 1.3)),
    v('lakgeel', 'M34.5 32.1 C32.9 28.9 37.9 28.9 36.3 32.1 C38.9 29.7 40.4 34.3 36.9 33.9 C40 35.6 36.1 38.5 35.4 35 C34.7 38.5 30.8 35.6 33.9 33.9 C30.4 34.3 31.9 29.7 34.5 32.1 Z', { glans: 0.4 }),
    v('lakroze', bol(35.4, 33.4, 1.3)),
    v('lakroze', 'M20.6 34.9 C19.3 32.2 23.5 32.2 22.2 34.9 C24.4 32.9 25.6 36.8 22.7 36.4 C25.3 37.8 22 40.3 21.4 37.3 C20.8 40.3 17.5 37.8 20.1 36.4 C17.2 36.8 18.4 32.9 20.6 34.9 Z', { glans: 0.4 }),
    v('lakgeel', bol(21.4, 36, 1.1)),
  ],

  // Een groot grijs rotsblok met een barst, mos bovenop en een rood
  // paddenstoeltje aan de voet.
  rotsblok: [
    vloer('steen', 'M4.6 43 Q3 35 7.4 28 Q10.6 19 19.6 16 Q28 13.4 35.4 17.4 Q42.4 21.4 43.2 30.4 Q44.4 38 42 43 Q24 44.8 4.6 43 Z'),
    v('steenkoel', 'M33 19 Q40.6 22 42 30.6 Q43.4 37.6 41.4 42.6 Q36 43.6 30.6 43.6 Q34.6 36 33.6 28 Q33.4 23 33 19 Z'),
    streep('steen', 0.6, 'M10 33 Q13 30 16.4 30.6 M25 38 Q28 36.6 30 37.4'),
    streep('donker', 1.2, 'M24 16.2 L22.6 21 L25.4 24.6 L23 29.6 L24.6 33'),
    streep('donker', 0.8, 'M25.4 24.6 L28.4 26.4'),
    v('blad', 'M10.6 24 Q12.6 17.6 19.6 15.8 Q28 13.4 35.2 17.4 Q38 19 38.6 21 Q36.4 22.6 34 21.6 Q33 25 31.4 22 Q28.6 20.4 27 22.4 Q24.4 19.6 21.4 22.2 Q19.6 26 18.2 22 Q15.6 21.6 14.4 24.4 Q12.6 22.6 10.6 24 Z'),
    v('blad', bol(18, 20.8, 1.2)),
    v('blad', bol(30.4, 20.6, 1.1)),
    v('papier', zuilvorm(12.4, 38.4, 2.2, 2.8, 4.4)),
    v('lakrood', 'M8.4 38.8 Q8.6 34 12.4 33.8 Q16.2 34 16.4 38.8 Q12.4 39.8 8.4 38.8 Z', { glans: 1 }),
    v('papier', bol(11, 36.2, 0.7)),
    v('papier', bol(13.9, 36.6, 0.6)),
    v('papier', bol(12.6, 35, 0.5)),
  ],
};
