// Nieuwe zit-, lig- en staanstukken voor geloofwaardige kamers
// (specs/believable-rooms.md, deel B), in de geschilderde stijl van
// meubelkunst-geschilderd.js. Deel 2 van 2.

import {
  romp, kelk, plaat, poot, bol, ovaal, ring, bak, ton, kruik,
  kussen, staaf, vlam, blad, doek, rol, zuilvorm, kap, hoop,
} from './vormen.js';

const v = (stof, d, extra) => (extra ? { stof, d, ...extra } : { stof, d });
const vloer = (stof, d) => ({ stof, d, grond: true });
const streep = (stof, dik, d) => ({ lijn: true, stof, dik, d });

export const REKWISIETKUNST_2 = {
  // Een groen geverfde tuinbank met krullende gietijzeren zijkanten,
  // en een bloempotje met een rode bloem op de zitting.
  tuinbank: [
    v('donker', staaf(9.6, 9, 9, 27, 2.2)),
    v('donker', staaf(38.4, 9, 39, 27, 2.2)),
    v('lakmint', plaat(6, 10.4, 36, 3.4)),
    v('lakmint', plaat(6, 15, 36, 3.4)),
    v('lakmint', plaat(6, 19.6, 36, 3.4)),
    v('donker', bol(9.6, 8.6, 1.6)),
    v('donker', bol(38.4, 8.6, 1.6)),
    vloer('lakmint', plaat(4, 25.4, 40, 3.4)),
    v('lakmint', plaat(4.6, 29, 38.8, 3)),
    v('donker', staaf(9.6, 28, 7.4, 42, 2.4)),
    v('donker', staaf(38.4, 28, 40.6, 42, 2.4)),
    streep('donker', 1.2, 'M9.4 32 Q14 31.4 13.6 35.4 Q13.2 38.4 10.6 37.6 Q9.6 36.6 11 35.6'),
    streep('donker', 1.2, 'M38.6 32 Q34 31.4 34.4 35.4 Q34.8 38.4 37.4 37.6 Q38.4 36.6 37 35.6'),
    streep('donker', 1.1, 'M9.4 26 Q4.4 25.4 4.6 22 Q5 19.4 7.4 20.4'),
    streep('donker', 1.1, 'M38.6 26 Q43.6 25.4 43.4 22 Q43 19.4 40.6 20.4'),
    v('blad', blad(33, 19, 4.4, 1.4, -130)),
    v('blad', blad(33, 19, 4.4, 1.4, -50)),
    streep('blad', 0.8, 'M33 21 L33 13'),
    v('houtrood', bak(33, 20, 5.6, 4, 5.4)),
    v('lakrood', bol(33, 12.4, 2.4), { glans: 1 }),
    v('lakgeel', bol(33, 12.4, 0.9)),
  ],

  // Een strobaal met twee touwtjes eromheen, losse strootjes ervoor,
  // en een rode klaproos erin gestoken.
  strobaal: [
    v('lakgeel', 'M9 21 Q24 19.6 39 21 L36.4 14.6 Q24 13.2 11.6 14.6 Z'),
    vloer('stofmosterd', romp(6, 20.4, 36, 20, { taps: 0.01, bol: 1.2, kroon: 1 })),
    streep('lakgeel', 0.6, 'M9 25 Q16 24.4 22 25.2 M26 24.8 Q33 24.4 39 25 M8 30 Q14 29.4 20 30.2 M27 30 Q34 29.4 40 30 M9 35 Q17 34.4 23 35.2 M25 35 Q32 34.6 39 35.2'),
    streep('lakgeel', 0.5, 'M13 17 Q18 16.4 22 17 M27 16.6 Q31 16.2 35 16.8'),
    v('houtrood', staaf(15, 14.4, 13.8, 21, 1.4, { krimp: 0 })),
    v('houtrood', staaf(13.8, 20.6, 14, 40.6, 1.6, { krimp: 0 })),
    v('houtrood', staaf(33, 14.4, 34.2, 21, 1.4, { krimp: 0 })),
    v('houtrood', staaf(34.2, 20.6, 34, 40.6, 1.6, { krimp: 0 })),
    streep('lakgeel', 0.6, 'M8 42.6 L15 41.2 M30 42.4 L38 43.6 M34 41.4 L41 40.4 M5 39.6 L9 41.4'),
    streep('blad', 0.8, 'M27 17 Q26 12 24.6 7.6'),
    v('blad', blad(26.4, 13, 3.4, 1.1, -10)),
    v('lakrood', 'M24.6 9.4 Q20.4 9.6 20.8 6.4 Q21.4 3.4 24.4 4.6 Q27.4 2.8 28.4 5.6 Q29 9 24.6 9.4 Z', { glans: 1 }),
    v('donker', bol(24.6, 6.6, 1)),
  ],

  // Een oude houten kist met ijzeren banden en een koperen slot. Je zit
  // erop, dus de deksel is dicht.
  kist: [
    vloer('houtrood', romp(7, 19, 34, 21, { taps: 0.02 })),
    v('houtrood', romp(5.6, 12, 36.8, 8.4, { taps: 0.03, kroon: 2.4 })),
    streep('houtdonker', 0.6, 'M8 26 Q24 25.4 40 26 M8 33 Q24 32.4 40 33'),
    v('donker', staaf(12.4, 11.2, 12.4, 40, 2.6, { krimp: 0 })),
    v('donker', staaf(35.6, 11.2, 35.6, 40, 2.6, { krimp: 0 })),
    v('donker', plaat(5.4, 18.6, 37.2, 2)),
    v('goud', romp(20.4, 17, 7.2, 8, { taps: 0.1, kroon: 1 }), { glans: 1 }),
    v('donker', 'M24 19.6 Q25.4 19.6 25.4 21 Q25.4 21.8 24.6 22.2 L25 24 Q24 24.4 23 24 L23.4 22.2 Q22.6 21.8 22.6 21 Q22.6 19.6 24 19.6 Z'),
    v('goud', bol(12.4, 15, 0.9)),
    v('goud', bol(35.6, 15, 0.9)),
    v('goud', bol(12.4, 30, 0.9)),
    v('goud', bol(35.6, 30, 0.9)),
    v('houtdonker', poot(8, 39.6, 4, 4, { krimp: 0.1 })),
    v('houtdonker', poot(36, 39.6, 4, 4, { krimp: 0.1 })),
  ],

  // Een ouderwetse strandstoel: een houten klapframe met een
  // rood-wit gestreept doek dat doorzakt.
  ligstoel: [
    v('hout', staaf(11, 43, 17.4, 4.6, 2.4, { krimp: 0.1 })),
    v('hout', staaf(24, 43, 19.6, 27, 2.2, { krimp: 0.1 })),
    v('papier', 'M15.2 6 Q17.4 4.4 20.4 5.4 Q22.4 27.6 27 28.8 Q30.4 29 32 22.4 L36 23.4 Q33.4 34.6 26.4 34 Q17.4 32 15.2 6 Z'),
    streep('lakrood', 1.3, 'M16.6 5.4 Q18.4 31 26.4 32.6 Q31.6 33 34.4 23'),
    streep('lakrood', 1.3, 'M19 5.2 Q20.6 28.8 26.6 30.6 Q30.6 31 33 22.8'),
    v('hout', staaf(38, 43, 32.4, 21, 2.4, { krimp: 0.1 })),
    v('hout', staaf(12.6, 33, 35, 26.6, 2, { krimp: 0.05 })),
    vloer('hout', plaat(9.4, 41.6, 30, 1.8, { zak: 0.2 })),
  ],

  // Een draaikruk zoals bij de piano: een rode zitting op een
  // schroefspil, met drie zwarte poten.
  draaikruk: [
    v('houtdonker', poot(22, 26, 4, 16)),
    v('houtdonker', poot(12, 27, 4, 15.4, { schuin: -2.8 })),
    v('houtdonker', poot(32, 27, 4, 15.4, { schuin: 2.8 })),
    v('houtdonker', plaat(13, 35, 22, 2, { zak: 0.4 })),
    vloer('houtdonker', romp(14, 24.4, 20, 4, { taps: 0.08 })),
    v('metaal', zuilvorm(24, 14, 3.6, 3.6, 11, { bol: 0.2 })),
    streep('donker', 0.6, 'M22.2 16 L25.8 15 M22.2 18 L25.8 17 M22.2 20 L25.8 19 M22.2 22 L25.8 21'),
    v('houtdonker', ovaal(24, 14, 11, 2.6)),
    v('lakrood', ovaal(24, 11.4, 11.4, 3.6), { glans: 1 }),
    v('lakrood', plaat(12.6, 11.4, 22.8, 2.6, { zak: 0.8 })),
  ],

  // NU: een hoge chromen barkruk met een oranjegele zitting en een
  // voetenring.
  barkruk: [
    streep('metaal', 1.4, 'M14.6 30 Q14.8 27.6 24 27.4 Q33.2 27.6 33.4 30'),
    v('metaal', staaf(24, 11, 24, 41, 2.8, { krimp: 0.1 }), { glans: 1 }),
    streep('metaal', 1.6, 'M14.6 30 Q14.8 32.6 24 32.8 Q33.2 32.6 33.4 30'),
    streep('metaal', 1, 'M15.2 31 L23 30.6 M32.8 31 L25 30.6'),
    vloer('metaal', ovaal(24, 41.6, 9.6, 2)),
    v('metaal', kelk(20, 11, 8, 3, { taps: 0.25 })),
    v('kunststof', ovaal(24, 9.6, 10.4, 3.4), { glans: 1 }),
    v('kunststof', plaat(13.6, 9.6, 20.8, 2.2, { zak: 0.9 })),
  ],

  // NU: een gegoten kuipstoel van roze plastic op dunne houten pootjes.
  kuipstoel: [
    v('berk', staaf(20, 28, 17, 40, 1.6)),
    v('berk', staaf(28, 28, 31, 40, 1.6)),
    v('kunststofroze', 'M12.6 13 Q13 6 24 6 Q35 6 35.4 13 L36.4 22 Q36.6 26 33 27 Q24 29 15 27 Q11.4 26 11.6 22 Z'),
    v('kunststofroze', 'M15 18 Q24 15.6 33 18 L33.6 23 Q24 25 14.4 23 Z', { glans: 0.3 }),
    vloer('kunststofroze', ovaal(24, 25, 13.4, 3.8)),
    v('metaal', staaf(15, 31.6, 33, 31.6, 0.9, { krimp: 0 })),
    v('berk', staaf(16, 27.6, 10.6, 42, 2)),
    v('berk', staaf(32, 27.6, 37.4, 42, 2)),
  ],

  // NU: een paarse yogamat plat op de vloer, achteraan nog half opgerold.
  yogamat: [
    vloer('neon', 'M7 41 Q22 42 37 40.6 L33.4 28 Q21 27.4 11.6 28.4 Z'),
    streep('kunststofroze', 0.8, 'M9.6 39.2 Q22 40 34.6 38.8 M10.6 30.4 Q21 29.4 32.6 30'),
    v('neon', rol(11.6, 23, 21.8, 6.2, { rond: 2.4 })),
    v('neon', ovaal(33.8, 26.1, 2.2, 3.2)),
    streep('kunststofroze', 0.6, 'M33.8 26.1 Q35 25.6 34.6 27 Q33 28 32.6 26 Q33 23.8 35.2 24.6'),
    v('kunststofroze', romp(37, 32, 4.2, 9, { taps: 0.05 })),
    v('kunststofwit', plaat(37.4, 30.4, 3.4, 2, { zak: 0.2 })),
  ],

  // NU: een grote blauwe zitbal, onderaan een beetje platgedrukt.
  zitbal: [
    vloer('kunststofblauw', 'M9 26 Q9 19.8 13.4 15.4 Q17.8 11 24 11 Q30.2 11 34.6 15.4 Q39 19.8 39 26 Q39 32.2 34.6 36.6 Q24 43.4 13.4 36.6 Q9 32.2 9 26 Z'),
    streep('kunststofwit', 0.7, 'M24 11.2 Q16.6 25 23 40.8'),
    v('kunststofwit', ovaal(17.4, 16.8, 3.6, 2.2), { glans: 1 }),
    v('kunststofwit', bol(13.6, 21, 0.9)),
    v('kunststof', bol(30.6, 14.4, 1.2)),
  ],

  // Een groot vloerkussen met kwastjes op de hoeken en een
  // geborduurd ruitpatroon, plat op de vloer.
  vloerkussen: [
    vloer('stofmosterd', kussen(6, 24, 36, 17, { bol: 2.4 })),
    v('stofroze', 'M24 26.4 L35 32.6 L24 38.8 L13 32.6 Z'),
    v('stofmosterd', 'M24 29 L30.4 32.6 L24 36.2 L17.6 32.6 Z'),
    v('lakrood', bol(24, 32.6, 1.4), { glans: 1 }),
    streep('stofroze', 0.6, 'M9 27.4 Q24 25.8 39 27.4 M9 37.8 Q24 39.4 39 37.8'),
    v('lakrood', blad(7.6, 25.4, 4, 1.4, -140)),
    v('lakrood', blad(40.4, 25.4, 4, 1.4, -40)),
    v('lakrood', blad(7.6, 39.6, 4, 1.4, 150)),
    v('lakrood', blad(40.4, 39.6, 4, 1.4, 30)),
  ],

  // Een klassieke stenen pilaar met krullen bovenaan, groeven in de
  // schacht en klimop die zich om de voet slingert.
  pilaar: [
    v('steen', zuilvorm(24, 8.4, 11.6, 13, 28.4, { bol: 0.4 })),
    streep('steenkoel', 0.9, 'M20.4 10 Q19.6 23 20.2 36 M23 9.6 Q22.8 23 22.9 36.4 M25.6 9.6 Q25.8 23 25.6 36.4 M28.2 10 Q28.8 23 28.2 36'),
    v('steen', kelk(17, 5, 14, 4, { taps: 0.15 })),
    v('steen', plaat(15, 2, 18, 3.2, { zak: 0.3 })),
    v('steenkoel', bol(16.4, 6.4, 2.4)),
    v('steenkoel', bol(31.6, 6.4, 2.4)),
    streep('steen', 0.6, 'M16.4 6.4 Q17.6 5.6 17.6 6.8 Q17 8 15.6 7 M31.6 6.4 Q30.4 5.6 30.4 6.8 Q31 8 32.4 7'),
    v('steen', plaat(15.4, 36.4, 17.2, 3, { zak: 0.4 })),
    vloer('steenkoel', plaat(14, 39.4, 20, 4, { zak: 0.5 })),
    streep('blad', 0.9, 'M17.6 39.4 Q21 36 27 35 Q31 33 29 28.6 Q26 25.4 21 27 Q18.6 25 20 21.6'),
    v('blad', blad(19.6, 37.4, 3.6, 1.3, -170)),
    v('blad', blad(24, 35.6, 3.6, 1.3, 70)),
    v('blad', blad(29.8, 32, 3.6, 1.3, 10)),
    v('blad', blad(26.6, 26.4, 3.4, 1.2, -60)),
    v('blad', blad(21, 26.8, 3.4, 1.2, -170)),
    v('blad', blad(20, 22, 3.2, 1.1, -110)),
    v('lakroze', bol(29.4, 30, 1.2), { glans: 1 }),
  ],

  // NU: een vierkante betonpilaar met een geel-zwarte waarschuwingsband
  // en een rood bordje voor de brandblusser.
  betonpilaar: [
    v('steenkoel', 'M29.8 3 L33.2 4.6 L33 41.4 L29.8 42.6 Z'),
    vloer('steenkoel', romp(15, 3, 15, 39.6, { taps: 0.005, bol: 0.2, kroon: 0.3 })),
    streep('steen', 0.5, 'M17 12 L19 12.4 M26 22 L27.4 21.6 M18.4 30 L19.4 30.6'),
    v('lakrood', romp(18.4, 9, 8.4, 9.6, { taps: 0.01, bol: 0.1, kroon: 0.2 })),
    v('kunststofwit', 'M21.6 11.6 Q22.6 11 23.6 11.6 L23.8 16.6 Q22.6 17 21.4 16.6 Z'),
    streep('kunststofwit', 0.6, 'M23.4 11.8 Q25 11.4 24.8 13.6'),
    v('kunststof', 'M14.8 29 Q22.4 28.4 30 29 L33.2 28.4 L33.2 32.4 L30 33.4 Q22.4 32.8 14.8 33.4 Z'),
    v('donker', 'M16.4 28.8 L18.6 28.8 L15.6 33.4 L14.8 33.4 L14.8 31.4 Z'),
    v('donker', 'M21.4 28.6 L23.8 28.6 L20.6 33.2 L18.2 33.2 Z'),
    v('donker', 'M26.6 28.7 L29 28.9 L25.8 33.2 L23.4 33.2 Z'),
    v('donker', 'M31.6 28.4 L33.2 28.4 L33.2 29.6 L31 32.8 L29 33.2 Z'),
  ],

  // Een trapgat in de vloer: houten treden die het donker in gaan, met
  // een leuning langs twee kanten en een rode knop op de hoekpaal.
  trapgat: [
    vloer('berk', romp(4, 14, 40, 29, { taps: 0.09, bol: 0.4 })),
    v('donker', romp(8, 16.4, 32, 24.4, { taps: 0.12, bol: 0.2 })),
    v('houtdonker', plaat(12, 22, 24, 2.2, { zak: 0.2 }), { glans: 0.2 }),
    v('houtdonker', plaat(11.2, 26.4, 25.6, 2.8, { zak: 0.2 }), { glans: 0.3 }),
    v('hout', plaat(10.4, 30.8, 27.2, 3.4, { zak: 0.2 })),
    v('berk', plaat(9.4, 35.8, 29.2, 4.4, { zak: 0.2 })),
    v('houtdonker', staaf(8.6, 16, 8.6, 6.6, 1.4, { krimp: 0 })),
    v('houtdonker', staaf(16.6, 15.4, 16.6, 6.6, 1.2, { krimp: 0 })),
    v('houtdonker', staaf(24, 15.2, 24, 6.6, 1.2, { krimp: 0 })),
    v('houtdonker', staaf(31.4, 15.4, 31.4, 6.6, 1.2, { krimp: 0 })),
    v('houtdonker', staaf(39.4, 16, 39.4, 6.6, 1.4, { krimp: 0 })),
    v('hout', staaf(8.6, 6.6, 39.4, 6.6, 2, { krimp: 0 })),
    v('houtdonker', staaf(7.6, 27, 7.6, 18, 1.2, { krimp: 0 })),
    v('houtdonker', staaf(6.6, 39, 6.6, 30, 1.4, { krimp: 0 })),
    v('hout', staaf(8.6, 6.6, 6.6, 30.6, 2, { krimp: 0 })),
    v('lakrood', bol(8.6, 6, 2), { glans: 1 }),
  ],
};
