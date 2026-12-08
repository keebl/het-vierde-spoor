// Alle zeventig meubelstukken, getekend voor de geschilderde motor.
//
// Dit is geen vertaling van de oude set. De oude tekeningen zijn gebouwd uit
// rechthoeken: `M17 6h14v2H17Z`, kaarsrecht, haaks, met één kleur. Die vorm is
// de helft van waarom het stram oogt - de andere helft was het licht, en dat
// zit in geschilderd.js.
//
// Hier staat geen enkele haakse rechthoek in. Een kast loopt naar boven iets
// taps toe, een plank zakt door, een poot wordt naar onder dunner. Die
// kromming komt uit vormen.js, zodat zeventig meubelstukken niet zeventig
// verschillende handschriften worden.
//
// Elk onderdeel noemt zijn materiaal, en de motor doet het licht. `grond`
// betekent: dit stuk raakt de vloer, zet er een contactschaduw onder - één
// keer per meubelstuk, want tien schaduwen onder elkaar is modder.

import {
  romp, kelk, plaat, poot, bol, ovaal, ring, bak, ton, kruik,
  kussen, staaf, vlam, blad, doek, rol, zuilvorm, kap, hoop,
} from './vormen.js';
import { REKWISIETKUNST_1 } from './rekwisietkunst-1.js';
import { REKWISIETKUNST_2 } from './rekwisietkunst-2.js';
import { REKWISIETKUNST_3 } from './rekwisietkunst-3.js';
import { REKWISIETKUNST_4 } from './rekwisietkunst-4.js';

// Drie schrijfwijzen, zodat de lijsten hieronder te lezen blijven als een
// opsomming van onderdelen en niet als een hoop accolades.
const v = (stof, d, extra) => (extra ? { stof, d, ...extra } : { stof, d });
const vloer = (stof, d) => ({ stof, d, grond: true });
const streep = (stof, dik, d) => ({ lijn: true, stof, dik, d });

export const GESCHILDERD = {
  // ================================================================= keuken

  fornuis: [
    // Emaille, geen zwart gietijzer: een mintgroen fornuis met een gele
    // fluitketel erop. Het blijft een fornuis met vier pitten en een oven.
    vloer('lakmint', romp(8, 15, 32, 25)),
    v('donker', plaat(6, 12.5, 36, 4.2)),
    v('donker', bol(20, 13.6, 2.4)),
    v('donker', bol(28, 13.6, 2.4)),
    v('donker', bol(35, 14, 2.4)),
    v('vuur', bol(28, 13.6, 1.3), { glans: 1 }),
    v('lakgeel', ovaal(13, 9.6, 5, 4)),
    v('lakgeel', staaf(17, 9.4, 21, 6.4, 1.6)),
    v('donker', plaat(9.6, 5.2, 6.8, 1.6, { zak: 0.3 })),
    streep('donker', 1, 'M9.4 7.6 Q13 1.8 16.6 7.6'),
    v('metaal', romp(12, 23.6, 24, 13.4, { taps: 0.02 })),
    v('donker', romp(14.5, 26, 19, 8.6, { taps: 0.02 })),
    v('vuur', plaat(16.5, 29, 15, 4.4, { zak: 0.4 }), { glans: 1 }),
    v('metaal', plaat(11, 21.4, 26, 2.2)),
    v('lakroze', bol(12.6, 18.8, 1.5)),
    v('lakroze', bol(35.4, 18.8, 1.5)),
    v('metaal', poot(10, 40, 5, 4)),
    v('metaal', poot(33, 40, 5, 4)),
  ],

  gootsteen: [
    // Blauwe kastdeurtjes onder een stalen bak, en een plantje op de rand.
    vloer('berk', romp(8, 22, 32, 18)),
    v('lakblauw', romp(10.5, 24, 12.5, 14, { taps: 0.01 })),
    v('lakblauw', romp(25, 24, 12.5, 14, { taps: 0.01 })),
    v('goud', bol(21, 31, 1.1)),
    v('goud', bol(27, 31, 1.1)),
    v('metaal', plaat(5, 18.5, 38, 4)),
    v('donker', bak(24, 20, 21, 16, 7.6)),
    v('water', plaat(13.5, 24.5, 21, 2.6, { zak: 0.5 }), { glans: 1 }),
    v('metaal', staaf(30, 8, 30, 18.6, 2.4)),
    v('metaal', staaf(30, 8.6, 23.4, 10.6, 2)),
    v('metaal', bol(30, 7.4, 1.8)),
    v('lakblauw', plaat(7.5, 39.5, 33, 3.4)),
    v('lakrood', bak(39, 13.6, 4.4, 3.2, 4.4)),
    v('blad', blad(39, 13.8, 4.4, 1.4, -120)),
    v('blad', blad(39, 13.8, 4.4, 1.4, -60)),
  ],

  koelkast: [
    // Een ronde koelkast in pastelroze, met chroom en een kindertekening
    // onder een magneet: het ding in de keuken waar je naar kijkt.
    vloer('lakpastel', romp(12, 6, 24, 35, { kroon: 3.4, bol: 1.2 })),
    v('lakpastel', romp(13.6, 8.6, 20.8, 8.8, { taps: 0.01, kroon: 2 })),
    v('lakpastel', romp(13.6, 19.2, 20.8, 19.6, { taps: 0.01 })),
    v('metaal', plaat(13, 17.2, 22, 1.6)),
    v('metaal', staaf(32, 10, 32, 15.4, 2.2), { glans: 1 }),
    v('metaal', staaf(32, 21.4, 32, 29, 2.2), { glans: 1 }),
    v('papier', romp(16, 22.4, 9.4, 8, { taps: 0.02 })),
    v('lakgeel', bol(19, 25.2, 1.7)),
    v('stofgroen', plaat(17, 28.4, 7.4, 1.2, { zak: 0.4 })),
    v('lakblauw', plaat(21.6, 24.6, 2.6, 2.6, { zak: 0.2 })),
    v('lakrood', bol(20.6, 22.4, 1.2), { glans: 1 }),
    v('metaal', plaat(15, 36.4, 18, 1.6)),
    v('metaal', poot(14, 41, 4, 3)),
    v('metaal', poot(30, 41, 4, 3)),
  ],

  aanrecht: [
    // Gele kastjes, een berken blad met kruiden en een fles erop.
    vloer('berk', romp(6, 21, 36, 19)),
    v('lakgeel', romp(8, 23, 14, 15, { taps: 0.01 })),
    v('lakgeel', romp(26, 23, 14, 15, { taps: 0.01 })),
    v('goud', bol(19, 31, 1.2)),
    v('goud', bol(29, 31, 1.2)),
    v('steen', plaat(4, 17.5, 40, 4)),
    v('lakgeel', plaat(8, 13.4, 11, 3.6, { zak: 0.5 })),
    v('blad', bol(13.4, 11.6, 2.2)),
    v('glas', kruik(34, 8.6, 3, 2.4, 11.6, 7, 6)),
    v('stofgroen', plaat(31, 14.6, 6, 2.4, { zak: 0.4 })),
    v('lakgeel', plaat(5.5, 39.5, 37, 3.4)),
  ],

  provisiekast: [
    // Een mintgroene voorraadkast vol potten, met een rood vaatje.
    vloer('lakmint', romp(9, 5, 30, 37)),
    v('donker', romp(12, 8, 24, 31, { taps: 0.01 })),
    v('berk', plaat(11, 17, 26, 2.4)),
    v('berk', plaat(11, 27, 26, 2.4)),
    v('glas', kruik(16, 10, 2, 2.6, 12.5, 7, 4.5)),
    v('glas', kruik(24, 10.5, 1.8, 2.2, 12.8, 6, 4.2)),
    v('koper', kruik(31, 10, 2.2, 2.6, 12.4, 7, 4.6)),
    v('touw', hoop(17, 27, 13, 6.5)),
    v('blad', hoop(30, 27, 10, 5)),
    v('lakrood', ton(16, 30, 9, 7, 8)),
    v('papier', rol(26, 32, 9, 6)),
    v('berk', plaat(8, 41.6, 32, 3.4)),
  ],

  vaatkast: [
    // Een Hollands blauw buffet met borden in het rek en mintgroene deurtjes.
    vloer('lakblauw', romp(8, 22, 32, 18)),
    v('lakblauw', romp(10, 5, 28, 16)),
    v('donker', romp(12.5, 7, 23, 12, { taps: 0.01 })),
    v('papier', ovaal(17, 10.5, 3.6, 3.6)),
    v('papier', ovaal(24, 10.2, 3.8, 3.8)),
    v('lakroze', ovaal(31, 10.6, 3.4, 3.4)),
    v('lakblauw', plaat(11.5, 13, 25, 2.2)),
    v('papier', bak(16, 15.4, 4.4, 3, 3.4)),
    v('papier', bak(23, 15.4, 4.4, 3, 3.4)),
    v('papier', bak(30, 15.4, 4.4, 3, 3.4)),
    v('lakblauw', plaat(6, 19.4, 36, 3)),
    v('lakmint', romp(10.5, 24, 12.5, 14, { taps: 0.01 })),
    v('lakmint', romp(25, 24, 12.5, 14, { taps: 0.01 })),
    v('goud', bol(21, 31, 1.1)),
    v('goud', bol(27, 31, 1.1)),
    v('lakblauw', plaat(7.5, 39.6, 33, 3.4)),
  ],

  // =================================================================== zaal

  // De haard en de fauteuil zijn met de hand uitgetekend voordat vormen.js
  // bestond; hun silhouet is gebleven. Op 2026-12-07 kregen ze, met acht
  // andere stukken, kleur in plaats van bruin hout (specs/lively-furniture.md).
  // De oude versies staan in meubelkunst-1930.js, voor vergelijk.html.
  haard: [
    // Een tegelschouw in Delfts blauw met witte voegen, een berken
    // schoorsteenmantel met een vaas bloemen en een klokje erop, en een vuur
    // dat van rood naar geel loopt. De vorm is die van de oude haard.
    { stof: 'lakblauw', grond: true, d: 'M7 14.5 q17 -2.6 34.4 0 l1.2 28.6 q-18.4 2.1 -36.8 0 Z' },
    streep('papier', 0.6, 'M7.3 21.6 q16.8 -1.6 34.4 0 M7.5 28.6 q17 -1.4 34.6 0 M7.7 35.6 q17.2 -1.2 34.8 0'),
    streep('papier', 0.6, 'M12.6 15 l0.3 27.4 M18.4 14.4 l0.2 28.4 M29.8 14.4 l0.2 28.4 M35.8 15 l0.4 27.4'),
    { stof: 'berk', d: 'M3.4 9.6 q20.6 -3.2 41.2 0 q0.4 2.6 0 5.2 q-20.6 -2.8 -41.2 0 q-0.5 -2.6 0 -5.2 Z' },
    { stof: 'donker', d: 'M14.6 25.4 q9.4 -9.6 19.2 0 l0.7 17.8 q-10.2 1 -20.6 0 Z' },
    { stof: 'donker', glans: 0.3, d: 'M16.8 26.6 q7.2 -7 14.8 0 l0.3 5 q-7.6 -5.4 -15.4 0 Z' },
    { stof: 'houtdonker', d: 'M16.4 37.4 q7.6 -2.8 15.4 0 q0.4 2.4 0 4.6 q-7.8 2 -15.4 0 q-0.5 -2.3 0 -4.6 Z' },
    { stof: 'hout', d: 'M18.6 34.2 q5.6 -2.4 11.2 0 q0.3 1.7 0 3.2 q-5.6 1.6 -11.2 0 q-0.4 -1.6 0 -3.2 Z' },
    { stof: 'lakrood', glans: 1, d: 'M24 39.4 q-5.6 -0.6 -6.4 -5.4 q-0.7 -4.6 3.2 -8.4 q0.2 2.8 1.8 3.8 q0.4 -4.2 3.6 -7.2 q-0.3 3.8 1.4 5.6 q2.8 2.8 2.4 6.4 q-0.5 4.6 -6 5.2 Z' },
    { stof: 'vuur', glans: 1, d: 'M24 39.4 q-4.6 -0.6 -5.4 -5 q-0.7 -4.2 2.8 -7.4 q0.2 2.6 1.6 3.4 q0.4 -3.6 3.2 -6.2 q-0.3 3.4 1.2 5 q2.6 2.6 2.2 6 q-0.5 3.8 -5.6 4.2 Z' },
    { stof: 'lakgeel', glans: 1, d: 'M24 37.6 q-2.8 -0.4 -3 -3 q-0.2 -2.4 1.8 -4.6 q0.4 1.8 1.4 2.2 q0.5 -2 2 -3.4 q0 2.4 1 3.6 q1 1.3 0.8 2.6 q-0.3 2.2 -4 2.6 Z' },
    { stof: 'steen', d: 'M3.8 42.4 q20.2 -2 40.4 0 q0.4 1.6 0 3.2 q-20.2 1.8 -40.4 0 q-0.4 -1.6 0 -3.2 Z' },
    // op de mantel
    v('blad', blad(11.6, 4.6, 4.4, 1.3, -140)),
    v('blad', blad(12.6, 4.6, 4.4, 1.3, -40)),
    v('lakgeel', kruik(12, 3.4, 1.6, 2, 4.8, 5, 4)),
    v('lakroze', bol(10.2, 2, 1.7), { glans: 1 }),
    v('lakrood', bol(13.6, 1.4, 1.5), { glans: 1 }),
    v('lakroze', bol(12.2, 0.8, 1.3), { glans: 1 }),
    v('goud', romp(32, 3.4, 7, 5, { taps: 0.12, kroon: 1.6 })),
    v('papier', bol(35.5, 5.6, 1.9)),
    streep('donker', 0.6, 'M35.5 5.6 L35.5 4.2 M35.5 5.6 L36.6 6.2'),
  ],

  fauteuil: [
    // Cognac leer met een roze kussen met stippen, op berken poten.
    { stof: 'leer', grond: true, d: 'M12.4 11.4 q11.8 -4.2 23.6 0 q2.2 0.8 1.8 6.6 l-0.8 10.6 q-12.4 2.6 -25.6 0 l-0.8 -10.6 q-0.4 -5.8 1.8 -6.6 Z' },
    { stof: 'leer', glans: 1, d: 'M15.6 14.2 q8.6 -2.6 17 0 q0.6 0.5 0.4 3.6 l-0.4 4.6 q-8.6 1.6 -17 0 l-0.4 -4.6 q-0.2 -3.1 0.4 -3.6 Z' },
    streep('leer', 0.9, 'M20.4 13.6 l0 10 M24 13.2 l0 10.4 M27.6 13.6 l0 10'),
    { stof: 'berk', d: 'M4.4 21.6 q3.4 -2.8 7.4 -1.2 l0.6 13.4 q-4.4 1.6 -8.6 0 Z' },
    { stof: 'berk', d: 'M43.6 21.6 q-3.4 -2.8 -7.4 -1.2 l-0.6 13.4 q4.4 1.6 8.6 0 Z' },
    v('stofroze', kussen(17.4, 17.6, 13.2, 9.4)),
    v('papier', bol(20.6, 20.4, 0.8)),
    v('papier', bol(24.6, 19.6, 0.8)),
    v('papier', bol(28, 21.2, 0.8)),
    v('papier', bol(22.4, 23.8, 0.8)),
    v('papier', bol(26.6, 24.2, 0.8)),
    { stof: 'leer', d: 'M10 26.8 q14 -3.2 28 0 q1.6 3.8 0.4 8.4 q-14.4 2.8 -28.8 0 q-1.2 -4.6 0.4 -8.4 Z' },
    { stof: 'leer', glans: 1, d: 'M13 28.6 q11 -2 22 0 q0.6 1.4 0.2 3 q-11.2 1.6 -22.4 0 q-0.4 -1.6 0.2 -3 Z' },
    { stof: 'berk', d: 'M12.6 34.8 q2.4 -0.6 4.6 0 l-0.8 8.6 q-1.6 0.5 -3.2 0 Z' },
    { stof: 'berk', d: 'M35.4 34.8 q-2.4 -0.6 -4.6 0 l0.8 8.6 q1.6 0.5 3.2 0 Z' },
  ],

  staandeklok: [
    // Een beschilderde Friese klok: blauwe kast, gouden wijzerplaat met roze
    // rozen, en achter een ruitje de slinger.
    vloer('lakblauw', romp(15, 6, 18, 36)),
    v('lakblauw', kap(24, 1.6, 20, 5)),
    v('goud', bol(24, 1.8, 1.4), { glans: 1 }),
    v('berk', plaat(13.5, 5.4, 21, 3)),
    v('goud', bol(24, 16, 8.4), { glans: 1 }),
    v('papier', bol(24, 16, 6.6)),
    v('lakroze', bol(19.6, 9.4, 1.4)),
    v('lakroze', bol(28.4, 9.4, 1.4)),
    v('donker', bol(24, 11, 0.6)),
    v('donker', bol(29, 16, 0.6)),
    v('donker', bol(24, 21, 0.6)),
    v('donker', bol(19, 16, 0.6)),
    streep('donker', 1.4, 'M24 16 L24 11.8'),
    streep('donker', 1.2, 'M24 16 L27.4 18.2'),
    v('lakrood', bol(24, 16, 1.2)),
    v('glas', romp(18, 26, 12, 13, { taps: 0.01 })),
    v('goud', staaf(24, 26.4, 24, 34.8, 1.6)),
    v('goud', bol(24, 35.4, 2.8), { glans: 1 }),
    v('lakgeel', blad(16.4, 41, 3, 1.1, -60)),
    v('lakgeel', blad(31.6, 41, 3, 1.1, -120)),
    v('berk', plaat(13.5, 41.6, 21, 3.4)),
  ],

  vleugel: [
    // Een rood gelakte vleugel met bladmuziek en een vaas bloemen erop.
    vloer('lakrood', 'M7 9.6 Q18 8.8 27.4 9.4 Q41.4 10.2 41.8 19.8 Q42 29 28.6 29.8 Q17 30.4 7 29.8 Z'),
    v('lakrood', 'M9.4 11.4 Q19 10.8 26.8 11.4 Q38.4 12 38.8 19.6 Q39 26.6 28 27.4 Q18 28 9.4 27.4 Z', { glans: 1 }),
    v('lakrood', plaat(16, 6, 14, 3.2, { zak: 0.6 })),
    v('papier', plaat(17, 3.6, 12, 3, { zak: 0.5 })),
    v('papier', plaat(6, 29.6, 23, 5, { zak: 0.5 })),
    v('donker', romp(8.4, 29.8, 1.8, 3, { taps: 0, bol: 0.1 })),
    v('donker', romp(12.2, 29.8, 1.8, 3, { taps: 0, bol: 0.1 })),
    v('donker', romp(17, 29.8, 1.8, 3, { taps: 0, bol: 0.1 })),
    v('donker', romp(20.8, 29.8, 1.8, 3, { taps: 0, bol: 0.1 })),
    v('donker', romp(24.6, 29.8, 1.8, 3, { taps: 0, bol: 0.1 })),
    v('lakrood', poot(9, 34.4, 4.6, 8, { krimp: 0.25 })),
    v('lakrood', poot(22, 34.4, 4, 8, { krimp: 0.25 })),
    v('lakrood', poot(33, 29.8, 4.6, 12.6, { krimp: 0.25 })),
    v('lakblauw', kruik(35, 14, 1.4, 2, 15.4, 4.8, 4.4)),
    v('lakgeel', bol(34, 13, 1.5), { glans: 1 }),
    v('lakroze', bol(36.4, 12.6, 1.4), { glans: 1 }),
    streep('donker', 0.6, 'M19 5.4 L19 4.4 M22 5.2 L22 4.2 M25.4 5.2 L25.4 4.4')
  ],

  // Een spiegel aan de wand heeft geen vloer om op te staan, en dat zag je:
  // hij zweefde. De lambrisering en de plint eronder vertellen dat dit een
  // wand is, en zetten hem tegelijk op de grond.
  wandspiegel: [
    // Een gouden spiegel aan een roze lint, boven een mintgroene plank met een plant.
    v('goud', ring(24, 16, 13.4, 3), { gat: true }),
    v('spiegel', bol(24, 16, 10.6)),
    v('spiegel', 'M17 24.8 Q14.6 20 16.4 14 Q18 8.6 23 6.2 L27.4 6.4 Q19.6 10 18.8 17 Q18.2 21.6 20.6 25.6 Z', { glans: 1 }),
    v('goud', kap(24, 1.4, 9, 4)),
    v('goud', bol(24, 29.8, 2.2)),
    streep('lakroze', 1.2, 'M24 2.6 L18.4 6.6 M24 2.6 L29.6 6.6'),
    v('berk', plaat(3, 38, 42, 3.4)),
    vloer('lakmint', plaat(3, 41, 42, 4)),
    v('lakrood', bak(37, 33.4, 5, 3.6, 4.6)),
    v('blad', blad(37, 33.6, 4.4, 1.4, -120)),
    v('blad', blad(37, 33.6, 4.4, 1.4, -60)),
    v('lakroze', bol(24, 2.6, 1.6), { glans: 1 }),
  ],

  buste: [
    // Een marmeren borstbeeld met een lauwerkrans, op een blauwe sokkel.
    vloer('lakblauw', romp(16, 26, 16, 14)),
    v('lakblauw', plaat(14, 23, 20, 3.4)),
    v('goud', plaat(18, 24.6, 12, 2.4)),
    v('steenkoel', 'M15.6 23.2 Q18 16.4 24 15.8 Q30 16.4 32.4 23.2 Q24 25 15.6 23.2 Z'),
    v('steenkoel', zuilvorm(24, 12.4, 5.6, 7, 4)),
    v('steen', ovaal(24, 8.6, 5.4, 6.4)),
    v('steenkoel', 'M18.6 7 Q19.4 1.8 24 2 Q28.8 2 29.6 7.2 Q27 4.6 24 4.8 Q21 4.6 18.6 7 Z'),
    v('steenkoel', 'M23.2 7.6 Q24.4 7.4 24.8 10.4 Q24 10.8 23 10.4 Z'),
    v('donker', ovaal(21.8, 8.4, 0.9, 0.7)),
    v('donker', ovaal(26.2, 8.4, 0.9, 0.7)),
    v('berk', plaat(13.5, 39.6, 21, 3.4)),
    v('blad', blad(19.6, 5.6, 3.6, 1.2, -150)),
    v('blad', blad(20.6, 3.8, 3.6, 1.2, -120)),
    v('blad', blad(28.4, 5.6, 3.6, 1.2, -30)),
    v('blad', blad(27.4, 3.8, 3.6, 1.2, -60)),
  ],

  // ============================================================ bibliotheek

  boekenkast: [
    // Een mintgroen geverfde kast met berken planken, boeken in alle kleuren
    // en een plant in een rode pot op de bovenste plank.
    { stof: 'lakmint', grond: true, d: 'M8.4 6.6 q15.8 -2.2 31.6 0 l1.2 36.6 q-17 2 -34 0 Z' },
    { stof: 'donker', d: 'M11.6 9.4 q12.4 -1.6 24.8 0 l0.8 31 q-13.2 1.6 -26.4 0 Z' },
    { stof: 'berk', d: 'M5.6 3 q18.4 -2.6 36.8 0 q0.5 2 0 4 q-18.4 -2.2 -36.8 0 q-0.5 -2 0 -4 Z' },
    { stof: 'lakrood', d: 'M13 11.4 q1.8 -0.5 3.4 0 l0 8 q-1.7 0.4 -3.4 0 Z' },
    { stof: 'lakgeel', d: 'M16.6 11.2 q1.6 -0.4 3 0 l0.2 8.2 q-1.5 0.4 -3 0 Z' },
    { stof: 'lakblauw', d: 'M20 11.6 q2 -0.5 3.8 0 l0.2 7.8 q-1.9 0.4 -3.8 0 Z' },
    { stof: 'lakroze', d: 'M24.2 12.6 q1.7 -0.4 3.2 0 l1.6 6.9 q-1.6 0.4 -3.2 0 Z' },
    v('lakrood', bak(33, 15, 5.4, 3.8, 4.4)),
    v('blad', blad(33, 15.2, 5, 1.6, -135)),
    v('blad', blad(33, 15.2, 5.6, 1.6, -90)),
    v('blad', blad(33, 15.2, 5, 1.6, -45)),
    { stof: 'berk', d: 'M11 19.2 q13 -1.4 26 0 q0.3 1.2 0 2.4 q-13 1.3 -26 0 q-0.3 -1.2 0 -2.4 Z' },
    { stof: 'stofgroen', d: 'M13.4 23.2 q1.9 -0.5 3.6 0 l0.2 7.6 q-1.8 0.4 -3.6 0 Z' },
    { stof: 'lakroze', d: 'M17.4 23.6 q1.6 -0.4 3 0 l0.2 7.2 q-1.5 0.4 -3 0 Z' },
    { stof: 'lakgeel', d: 'M21 23.2 q2 -0.5 3.8 0 l0.2 7.6 q-1.9 0.4 -3.8 0 Z' },
    { stof: 'lakblauw', d: 'M25.4 23.8 q1.7 -0.4 3.2 0 l0.2 7 q-1.6 0.4 -3.2 0 Z' },
    { stof: 'stofroze', d: 'M29.2 29.6 q3.4 -1.4 6.4 0 q0.2 0.6 0 1.4 q-3.2 1 -6.4 0 Z' },
    { stof: 'lakmint', d: 'M29.6 27.4 q3 -1.2 5.6 0 q0.2 0.6 0 1.4 q-2.8 0.9 -5.6 0 Z' },
    { stof: 'berk', d: 'M11.2 30.6 q12.8 -1.4 25.6 0 q0.3 1.2 0 2.4 q-12.8 1.3 -25.6 0 q-0.3 -1.2 0 -2.4 Z' },
    { stof: 'lakblauw', d: 'M14 34.4 q2 -0.5 3.8 0 l0.2 5.6 q-1.9 0.4 -3.8 0 Z' },
    { stof: 'goud', d: 'M18.2 34.8 q1.6 -0.4 3 0 l0.2 5.2 q-1.5 0.4 -3 0 Z' },
    { stof: 'lakrood', d: 'M22 34.2 q2.1 -0.5 4 0 l0.2 5.8 q-2 0.4 -4 0 Z' },
    { stof: 'stofgroen', d: 'M26.6 35 q1.7 -0.4 3.2 0 l0.2 5 q-1.6 0.4 -3.2 0 Z' },
    v('lakgeel', bol(33.4, 37.6, 2.4)),
    { stof: 'berk', d: 'M8.8 42 q16.4 -1.8 32.8 0 q0.4 1.8 0 3.6 q-16.4 1.6 -32.8 0 q-0.4 -1.8 0 -3.6 Z' },
  ],

  lessenaar: [
    // Een berken lessenaar op een rode voet, met een open boek en een leeslint.
    vloer('lakrood', plaat(12.6, 39.4, 22.8, 3.8)),
    v('berk', zuilvorm(24, 18, 5.4, 8.4, 22)),
    v('berk', plaat(17, 16.5, 14, 2.6)),
    v('berk', 'M9.4 13.6 Q24 11.6 38.6 9 L39.8 13.4 Q24 16.2 8.4 18 Z'),
    v('goud', plaat(9.4, 17, 30, 2)),
    v('papier', 'M12.4 11.6 Q18 10.6 23.4 10 L23.8 13.6 Q18 14.4 12.6 15.4 Z'),
    v('papier', 'M24.2 10 Q29.6 9.2 35.4 8.2 L36.2 11.6 Q30 12.8 24.6 13.6 Z'),
    streep('donker', 0.7, 'M14 12.6 Q18.6 11.8 22.4 11.2 M14.4 13.8 Q18.8 13 22.6 12.4 M26 11 Q30.4 10.2 34.2 9.4 M26.4 12.2 Q30.8 11.4 34.6 10.6'),
    v('goud', bol(24, 20.4, 1.6)),
    v('lakrood', staaf(29, 11.6, 29.6, 18.6, 1.2)),
  ],

  globe: [
    // Een wereldbol in een gouden ring op een rode poot.
    { stof: 'berk', grond: true, d: 'M18.6 40.4 q5.4 -1.6 10.8 0 q1.4 2.4 1 4.8 q-6.4 1.4 -12.8 0 q-0.4 -2.4 1 -4.8 Z' },
    { stof: 'lakrood', d: 'M22.4 29.4 q1.8 -0.6 3.6 0 l0.8 11.8 q-2.6 0.8 -5.2 0 Z' },
    { stof: 'water', d: 'M10.6 19 a13.4 13.4 0 0 1 26.8 0 a13.4 13.4 0 0 1 -26.8 0 Z' },
    { stof: 'blad', d: 'M15 13.4 q4.4 -3.4 8.4 -1.2 q2.6 1.4 1 3.6 q-1.8 2.4 -5.4 2.2 q-3.6 -0.2 -4 -4.6 Z' },
    { stof: 'blad', d: 'M27 19.4 q4.6 -1.4 6.6 1.6 q1.6 2.4 -0.6 4.6 q-2.6 2.6 -5.2 1 q-2.8 -1.8 -0.8 -7.2 Z' },
    { stof: 'blad', d: 'M17.4 24.6 q3 -0.8 4.2 1.6 q1.2 2.4 -1 3.6 q-2.6 1.4 -4 -0.8 q-1.2 -2 0.8 -4.4 Z' },
    { lijn: true, stof: 'water', dik: 0.8, d: 'M11 18.6 q13 3.4 26 0 M11.6 24.4 q12.4 3.2 24.8 0' },
    { stof: 'goud', gat: true, d: 'M24 3.6 q14 0 14 15.4 q0 15.4 -14 15.4 q-14 0 -14 -15.4 q0 -15.4 14 -15.4 Z M24 6 q11.6 0 11.6 13 q0 13 -11.6 13 q-11.6 0 -11.6 -13 q0 -13 11.6 -13 Z' },
    { stof: 'goud', d: 'M20.4 32.4 q3.6 -1 7.2 0 q0.3 1.4 0 2.8 q-3.6 1 -7.2 0 Z' },
  ],

  ladekast: [
    // Een mintgroene commode met laden in geel en roze, gouden knoppen, en
    // een blauwe vaas met bloemen erop.
    vloer('lakmint', romp(8, 10, 32, 30)),
    v('berk', plaat(6, 7, 36, 3.6)),
    v('lakgeel', plaat(10.5, 12.6, 27, 5.6, { zak: 0.5 })),
    v('lakroze', plaat(10.5, 19.4, 27, 5.6, { zak: 0.5 })),
    v('lakgeel', plaat(10.5, 26.2, 27, 5.6, { zak: 0.5 })),
    v('lakroze', plaat(10.5, 33, 27, 5.6, { zak: 0.5 })),
    v('goud', bol(17, 15.6, 1.2), { glans: 1 }),
    v('goud', bol(31, 15.6, 1.2), { glans: 1 }),
    v('goud', bol(17, 22.4, 1.2), { glans: 1 }),
    v('goud', bol(31, 22.4, 1.2), { glans: 1 }),
    v('goud', bol(17, 29.2, 1.2), { glans: 1 }),
    v('goud', bol(31, 29.2, 1.2), { glans: 1 }),
    v('goud', bol(17, 36, 1.2), { glans: 1 }),
    v('goud', bol(31, 36, 1.2), { glans: 1 }),
    v('blad', blad(30, 2.6, 4, 1.2, -150)),
    v('blad', blad(30, 2.6, 4, 1.2, -30)),
    v('lakblauw', kruik(30, 1.8, 1.4, 2.2, 3, 5.4, 4.2)),
    v('lakrood', bol(28.6, 0.6, 1.4), { glans: 1 }),
    v('lakgeel', bol(31.6, 0.4, 1.3), { glans: 1 }),
    v('berk', plaat(7.6, 39.6, 32.8, 3.4)),
  ],

  stoel: [
    // Een blauw geverfde leesstoel met een geel kussen.
    vloer('lakblauw', plaat(10, 24, 28, 3.4, { zak: 0.7 })),
    v('lakblauw', staaf(14, 24.6, 15.6, 6, 3)),
    v('lakblauw', staaf(34, 24.6, 32.4, 6, 3)),
    v('lakblauw', plaat(14.6, 5, 18.8, 3.2, { zak: 0.6 })),
    v('lakblauw', staaf(19, 8.4, 19.4, 22, 2)),
    v('lakblauw', staaf(24, 8.4, 24, 22, 2)),
    v('lakblauw', staaf(29, 8.4, 28.6, 22, 2)),
    v('lakblauw', plaat(15.4, 14, 17.2, 2.6, { zak: 0.5 })),
    v('stofmosterd', kussen(11.5, 21, 25, 5)),
    v('lakblauw', poot(11, 27, 4, 15, { schuin: -1.2 })),
    v('lakblauw', poot(33, 27, 4, 15, { schuin: 1.2 })),
    v('lakblauw', plaat(12, 38, 24, 2.6, { zak: 0.4 })),
  ],

  kaartentafel: [
    // Een speeltafel met groen laken, kaarten en een geel bakje fiches.
    v('lakrood', ovaal(24, 21.4, 17, 5.6)),
    vloer('berk', ovaal(24, 20, 17, 5.6)),
    v('stofgroen', ovaal(24, 19.6, 14.4, 4.2)),
    v('papier', 'M18 17.4 Q20.8 16.6 23.6 16.4 Q24.4 18.2 24.6 20 Q21.6 20.6 19 21 Z'),
    v('papier', 'M26 16.8 Q28.8 17 31.4 17.6 Q31 19.4 30.6 21.2 Q27.8 20.8 25.2 20.4 Z'),
    v('lakgeel', bak(32, 16.8, 4.6, 3.2, 3.6)),
    v('lakrood', poot(13, 24, 4.4, 17, { schuin: -1.6 })),
    v('lakrood', poot(21.8, 25, 4.4, 16)),
    v('lakrood', poot(30.6, 24, 4.4, 17, { schuin: 1.6 })),
    v('lakrood', plaat(14, 36, 20, 2.4, { zak: 0.5 })),
    v('lakrood', bol(21, 18.6, 0.9)),
    v('donker', bol(28.4, 19, 0.9)),
  ],

  // ================================================================= kelder

  wijnrek: [
    vloer('lakrood', romp(8, 10, 32, 30, { taps: 0.01 })),
    v('donker', romp(10.5, 12.4, 27, 25, { taps: 0.01 })),
    streep('berk', 2.2, 'M11 12.8 L37 37 M37 12.8 L11 37'),
    streep('berk', 2.2, 'M24 12.8 L11.4 24.8 M24 12.8 L36.6 24.8 M24 37 L11.4 25.2 M24 37 L36.6 25.2'),
    v('glas', bol(24, 19.6, 3.2)),
    v('glas', bol(16.4, 25, 3)),
    v('glas', bol(31.6, 25, 3)),
    v('glas', bol(24, 30.6, 3.2)),
    v('touw', bol(24, 19.6, 1.3)),
    v('touw', bol(31.6, 25, 1.2)),
    v('berk', plaat(7.6, 39.6, 32.8, 3.4)),
  ],

  vat: [
    vloer('berk', ton(24, 10, 34, 26, 31)),
    streep('lakrood', 1, 'M15.4 11.4 Q13.6 25 15.4 39.6 M24 10.4 L24 40.8 M32.6 11.4 Q34.4 25 32.6 39.6'),
    v('berk', ovaal(24, 10.6, 13, 2.6)),
    v('metaal', plaat(8.6, 14.6, 30.8, 3, { zak: 1.4 })),
    v('metaal', plaat(7, 24, 34, 3.4, { zak: 1.6 })),
    v('metaal', plaat(8.6, 34, 30.8, 3, { zak: 1.4 })),
    v('lakrood', bol(24, 20.6, 2.6)),
    v('goud', staaf(24, 29, 24, 33.4, 2.4)),
    v('goud', bol(24, 28.4, 1.6)),
  ],

  kolenkist: [
    vloer('lakmint', romp(7, 22, 34, 18)),
    v('berk', 'M6.6 21 Q24 19.4 41.4 21 L38.8 13.8 Q24 11.6 9.2 13.8 Z'),
    v('donker', hoop(24, 22.6, 27, 7)),
    v('donker', bol(18, 19, 2.4), { glans: 0.5 }),
    v('donker', bol(25, 17.8, 2.8), { glans: 0.5 }),
    v('donker', bol(31, 19.4, 2.2), { glans: 0.5 }),
    v('metaal', plaat(8, 25, 32, 2.4)),
    v('metaal', plaat(8, 34, 32, 2.4)),
    v('goud', bol(24, 29.8, 1.6)),
    v('lakmint', plaat(6.6, 39.6, 34.8, 3.4)),
  ],

  werkbank: [
    vloer('berk', plaat(4, 20, 40, 5, { zak: 0.8 })),
    v('lakblauw', poot(7, 25, 5.4, 16)),
    v('lakblauw', poot(35.6, 25, 5.4, 16)),
    v('lakblauw', plaat(8, 34, 32, 2.6, { zak: 0.5 })),
    v('metaal', romp(6, 25.6, 10, 7, { taps: 0.05 })),
    v('metaal', staaf(11, 29, 3.4, 29, 2.4)),
    v('metaal', bol(2.6, 29, 1.8)),
    v('metaal', 'M26 14.6 Q29 13.4 31.4 14.6 Q31.8 16.4 31.4 18 Q29 19.2 26 18 Z'),
    v('berk', staaf(27, 17, 19.4, 19.8, 2.4)),
    v('lakrood', plaat(29.4, 11.4, 3.4, 4.6)),
    v('metaal', plaat(32.4, 12, 9, 3.6)),
    streep('metaal', 0.7, 'M33 15.8 L34 14.6 M35 15.8 L36 14.6 M37 15.8 L38 14.6 M39 15.8 L40 14.6'),
  ],

  touwhaspel: [
    vloer('lakrood', poot(9, 20, 5, 20, { schuin: -1.4 })),
    v('lakrood', poot(34, 20, 5, 20, { schuin: 1.4 })),
    v('lakrood', plaat(8, 38, 32, 2.8, { zak: 0.5 })),
    v('touw', bol(24, 20.6, 13.4)),
    streep('lakrood', 1.4, 'M12.6 17 Q24 14.4 35.4 17 M11.6 21 Q24 18.6 36.4 21 M12.2 25.2 Q24 22.8 35.8 25.2 M14 29.2 Q24 27.4 34 29.2'),
    v('berk', bol(24, 20.6, 5)),
    v('metaal', bol(24, 20.6, 2)),
    v('berk', staaf(24, 20.6, 31.6, 27, 2.4)),
    v('berk', bol(32, 27.4, 1.8)),
    v('touw', staaf(24, 33.6, 33.4, 39.4, 2.6)),
  ],

  krat: [
    vloer('berk', romp(9, 27, 28, 13, { taps: 0.02 })),
    streep('lakgeel', 1.2, 'M9.6 31 Q23 29.8 36.4 31 M9.8 35.4 Q23 34.2 36.6 35.4'),
    v('lakgeel', plaat(9, 25.6, 28, 2)),
    v('berk', romp(11, 16, 24, 11, { taps: 0.02 })),
    streep('lakgeel', 1.2, 'M11.6 20 Q23 19 34.4 20 M11.8 23.6 Q23 22.8 34.2 23.6'),
    v('berk', romp(14, 6, 22, 10, { taps: 0.02 })),
    v('donker', plaat(14.6, 6.4, 21, 2.4)),
    streep('lakgeel', 1.2, 'M14.8 12.6 Q25 11.8 35.2 12.6'),
    v('lakrood', bol(20, 6.2, 2.4)),
    v('lakrood', bol(26, 5.8, 2.2)),
    v('blad', blad(23, 5.4, 5, 1.8, -120)),
  ],

  // ============================================================= slaapkamer

  bed: [
    // Een berken bed met een lappendeken in vier kleuren en twee kussens.
    vloer('berk', romp(4, 7, 9, 34, { taps: 0.03 })),
    v('berk', plaat(3, 5.4, 11, 3)),
    v('lakroze', bol(8.5, 4, 2.2), { glans: 1 }),
    v('berk', romp(38, 20, 7, 21, { taps: 0.03 })),
    v('berk', plaat(37, 18.4, 9, 2.6)),
    v('lakroze', bol(41.5, 17.4, 1.8), { glans: 1 }),
    v('houtdonker', plaat(10, 26, 30, 4, { zak: 0.8 })),
    v('stofblauw', 'M12 25.4 Q26 22.4 40 25.4 L40.4 32.6 Q26 35.4 11.6 32.6 Z'),
    v('stofroze', plaat(13, 25, 6.4, 3.6, { zak: 0.4 })),
    v('stofmosterd', plaat(19.4, 24.4, 6.6, 3.6, { zak: 0.4 })),
    v('stofgroen', plaat(26, 24.4, 6.6, 3.6, { zak: 0.4 })),
    v('stofroze', plaat(32.6, 25, 6.8, 3.6, { zak: 0.4 })),
    v('stofmosterd', plaat(13, 28.8, 6.4, 3.4, { zak: 0.4 })),
    v('stofgroen', plaat(19.4, 28.6, 6.6, 3.6, { zak: 0.4 })),
    v('stofroze', plaat(26, 28.6, 6.6, 3.6, { zak: 0.4 })),
    v('stofmosterd', plaat(32.6, 28.8, 6.8, 3.4, { zak: 0.4 })),
    v('papier', kussen(11, 18.2, 13, 7.4)),
    v('lakgeel', kussen(14, 20.6, 8.4, 5)),
    v('houtdonker', poot(11, 32, 4.4, 9)),
    v('houtdonker', poot(36, 32, 4.4, 9)),
  ],

  kleerkast: [
    // Een blauw geverfde kast: links een spiegel over de hele deur, rechts
    // twee panelen met een geschilderde roos.
    vloer('lakblauw', romp(9, 6, 30, 35)),
    v('berk', plaat(7, 3.6, 34, 3.6)),
    v('lakblauw', romp(11.5, 8.4, 13, 30, { taps: 0.01 })),
    v('lakblauw', romp(24.5, 8.4, 13, 30, { taps: 0.01 })),
    v('spiegel', romp(13.5, 11, 9, 24, { taps: 0.01 }), { glans: 1 }),
    streep('papier', 1, 'M15.6 14 L19.4 18.4 M15.6 18.6 L17.6 21'),
    v('lakmint', romp(26, 11, 9, 11, { taps: 0.01 })),
    v('lakmint', romp(26, 24, 9, 11, { taps: 0.01 })),
    v('blad', blad(30.5, 16.6, 3.2, 1, 150)),
    v('blad', blad(30.5, 16.6, 3.2, 1, 30)),
    v('lakroze', bol(30.5, 16, 1.9), { glans: 1 }),
    v('blad', blad(30.5, 29.6, 3.2, 1, 150)),
    v('blad', blad(30.5, 29.6, 3.2, 1, 30)),
    v('lakgeel', bol(30.5, 29, 1.9), { glans: 1 }),
    v('goud', bol(23, 22, 1.2), { glans: 1 }),
    v('goud', bol(26, 22, 1.2), { glans: 1 }),
    v('berk', poot(11, 41, 5, 3.4)),
    v('berk', poot(33, 41, 5, 3.4)),
  ],

  nachtkastje: [
    // Een mintgroen nachtkastje met een gele la, een kaars en een blauw boek.
    vloer('lakmint', romp(13, 22, 22, 18)),
    v('lakmint', plaat(11, 19, 26, 3.4)),
    v('lakgeel', plaat(15, 24, 18, 5.4, { zak: 0.5 })),
    v('lakgeel', romp(15, 31, 18, 7, { taps: 0.01 })),
    v('goud', plaat(21, 26, 6, 1.6)),
    v('goud', bol(24, 34.4, 1.2)),
    v('goud', bak(20, 17, 6.4, 3.6, 2)),
    v('papier', zuilvorm(20, 9, 2.6, 3.2, 8)),
    v('vuur', vlam(20, 9, 3.4, 5)),
    v('lakblauw', rol(27, 14.6, 8, 4.4)),
    v('lakmint', plaat(12.6, 39.6, 22.8, 3.4)),
  ],

  wastafel: [
    // Een berken wastafel met een wit lampetstel met blauwe bloemetjes en een blauwe handdoek.
    vloer('berk', poot(10, 22, 4.6, 19, { schuin: -1 })),
    v('berk', poot(33.4, 22, 4.6, 19, { schuin: 1 })),
    v('berk', plaat(7, 18.6, 34, 3.4, { zak: 0.7 })),
    v('berk', plaat(9, 30, 30, 2.6, { zak: 0.5 })),
    v('papier', bak(19, 13, 17, 11, 6)),
    v('water', plaat(11.6, 15.4, 14.8, 2, { zak: 0.4 }), { glans: 1 }),
    v('papier', kruik(34, 8, 2.6, 3, 11.4, 8, 8)),
    v('goud', staaf(37.6, 11.4, 38.6, 16.4, 1.8)),
    v('stofblauw', doek(28, 31.4, 10, 8, { golf: 1.6 })),
    v('berk', plaat(9.6, 39.4, 28.8, 2.4, { zak: 0.4 })),
    v('lakblauw', bol(15, 16.4, 0.9)),
    v('lakblauw', bol(19, 17.2, 0.9)),
    v('lakblauw', bol(23, 16.4, 0.9)),
    v('lakblauw', bol(34, 16.4, 1.2)),
  ],

  hutkoffer: [
    // Een rood gelakte reiskoffer met gele riemen, een gouden slot en
    // reisstickers erop: hij is ergens geweest.
    vloer('lakrood', romp(7, 24, 34, 16, { taps: 0.02 })),
    v('lakrood', 'M7.4 24.4 Q7 14.4 24 13.6 Q41 14.4 40.6 24.4 Q24 22.4 7.4 24.4 Z'),
    v('lakrood', 'M10.6 22.6 Q10.6 16.6 24 16 Q37.4 16.6 37.4 22.6 Q24 21 10.6 22.6 Z', { glans: 0.8 }),
    v('papier', ovaal(26, 18.6, 3.4, 2.2)),
    v('lakblauw', ovaal(26, 18.6, 2.2, 1.2)),
    v('lakgeel', romp(9.6, 30.4, 5, 4.6, { taps: 0.04 })),
    v('stofgroen', bol(29, 33.6, 2.6)),
    v('papier', bol(29, 33.6, 1.2)),
    v('lakmint', romp(20.4, 32.6, 6.2, 4.4, { taps: 0.06 })),
    v('lakgeel', romp(15.4, 14.6, 4.4, 25.4, { taps: 0, bol: 0.2 })),
    v('lakgeel', romp(32.2, 14.6, 4.4, 25.4, { taps: 0, bol: 0.2 })),
    v('goud', plaat(7, 27.4, 34, 2.6, { zak: 0.5 }), { glans: 1 }),
    v('goud', romp(21, 26, 6, 5, { taps: 0.05 })),
    v('donker', bol(24, 28.6, 1)),
    v('houtdonker', plaat(7, 39.6, 34, 3)),
  ],

  voetenbank: [
    // Een roze bankje met gele franjes op berken pootjes.
    vloer('stofroze', kussen(11, 22, 26, 10, { bol: 2.2 })),
    v('stofroze', kussen(14, 23.4, 20, 5, { bol: 1.4 }), { glans: 1 }),
    v('goud', bol(24, 26.6, 1.2)),
    streep('stofroze', 1, 'M17 23.4 Q17.6 28 17 31 M31 23.4 Q30.4 28 31 31'),
    v('berk', plaat(9, 30.6, 30, 3.4, { zak: 0.6 })),
    streep('lakgeel', 1.4, 'M13 33.4 L12.4 36.6 M18 33.8 L17.6 37 M30 33.8 L30.4 37 M35 33.4 L35.6 36.6'),
    v('berk', poot(11, 33.6, 5, 8, { krimp: 0.35, schuin: -1 })),
    v('berk', poot(32, 33.6, 5, 8, { krimp: 0.35, schuin: 1 })),
  ],

  // =================================================================== gang

  kapstok: [
    // Een berken kapstok met een groene jas, een gele sjaal en een blauwe hoed.
    vloer('lakrood', poot(21.4, 32, 5, 9)),
    v('lakrood', staaf(24, 32.6, 13, 41, 3)),
    v('lakrood', staaf(24, 32.6, 35, 41, 3)),
    v('berk', zuilvorm(24, 6, 4.4, 6, 28)),
    v('berk', bol(24, 4.6, 2.6)),
    v('berk', staaf(24, 10, 14.4, 7.4, 2.4)),
    v('berk', staaf(24, 10, 33.6, 7.4, 2.4)),
    v('berk', staaf(24, 14, 15.4, 12, 2.2)),
    v('berk', staaf(24, 14, 32.6, 12, 2.2)),
    v('berk', bol(14.4, 7.4, 1.5)),
    v('berk', bol(33.6, 7.4, 1.5)),
    v('stofgroen', doek(28, 12, 13, 20, { golf: 2.4 })),
    v('stofgroen', plaat(29, 13.4, 11, 3, { zak: 0.6 }), { glans: 0.8 }),
    v('stofblauw', bak(16, 4.6, 6.4, 7, 3.8)),
    v('stofblauw', ovaal(16, 8.6, 5.4, 2.2)),
    v('lakroze', plaat(13.4, 7.4, 5.2, 1.4, { zak: 0.2 })),
    v('lakgeel', staaf(31, 13, 29.6, 30, 2.2)),
  ],

  paraplubak: [
    // Een mintgroene bak met drie gekleurde paraplu's.
    v('lakgeel', staaf(22, 22, 19, 6, 4)),
    v('hout', staaf(19, 6.4, 17.6, 2.6, 1.8)),
    v('stofroze', staaf(25, 22, 28.6, 7.4, 3.8)),
    v('hout', staaf(28.6, 7.6, 30, 4, 1.8)),
    v('stofgroen', staaf(24, 22, 24.6, 9, 3)),
    v('hout', bol(24.8, 7.6, 1.6)),
    vloer('lakmint', bak(24, 22, 19, 15, 19)),
    v('lakmint', plaat(15.4, 21.6, 17.2, 2.6, { zak: 0.6 }), { glans: 1 }),
    v('donker', ovaal(24, 22.4, 8.4, 2.2)),
    v('lakmint', plaat(15, 37, 18, 2.6, { zak: 0.5 })),
    v('lakmint', plaat(14.6, 40.4, 18.8, 3, { zak: 0.5 })),
  ],

  wandtafel: [
    // Een mintgroene wandtafel met een schaal bloemen en een opgerolde brief.
    v('lakblauw', bak(24, 13.4, 13, 7, 6)),
    v('blad', bol(21, 12.4, 2.6)),
    v('lakroze', bol(26, 12, 2.4)),
    v('papier', rol(8, 16.4, 8, 3.6)),
    vloer('berk', plaat(6, 20, 36, 4, { zak: 0.8 })),
    v('goud', plaat(6.6, 22.4, 34.8, 1.4)),
    v('lakmint', plaat(9, 24.4, 30, 3.6, { zak: 0.7 })),
    v('lakmint', poot(10, 27.8, 5.4, 14, { schuin: -0.8 })),
    v('lakmint', poot(32.6, 27.8, 5.4, 14, { schuin: 0.8 })),
    v('lakmint', plaat(11, 36.6, 26, 2.4, { zak: 0.5 })),
    v('lakgeel', bol(23.6, 10.4, 2), { glans: 1 }),
  ],

  staandespiegel: [
    // Een spiegel op een roze standaard met een berken lijst.
    { stof: 'lakroze', grond: true, d: 'M24 2.6 q11.6 0 11.6 13.2 l0 14.4 q0 12.4 -11.6 12.4 q-11.6 0 -11.6 -12.4 l0 -14.4 q0 -13.2 11.6 -13.2 Z' },
    { stof: 'berk', d: 'M24 4.6 q9.6 0 9.6 11.4 l0 14.2 q0 10.6 -9.6 10.6 q-9.6 0 -9.6 -10.6 l0 -14.2 q0 -11.4 9.6 -11.4 Z' },
    { stof: 'spiegel', d: 'M24 6.6 q7.8 0 7.8 9.6 l0 14 q0 8.8 -7.8 8.8 q-7.8 0 -7.8 -8.8 l0 -14 q0 -9.6 7.8 -9.6 Z' },
    { stof: 'spiegel', glans: 1, d: 'M18.4 29.6 q-2 -1.6 -2 -5.6 l0 -8.4 q0 -7 4.6 -8.6 l5.2 0 q-6.6 2.6 -6.6 10 Z' },
    { stof: 'glas', glans: 1, d: 'M28.6 10.6 q2.8 2.6 2.8 8 l0 6.4 l-7.6 11 l-3.4 0 Z' },
    { stof: 'goud', d: 'M21.2 13.4 q2.8 -1.4 5.6 0 q-2.8 0.8 -5.6 0 Z' },
    { stof: 'lakroze', d: 'M11 39.8 q13 -2 26 0 q0.4 1.5 0 3 q-13 1.8 -26 0 q-0.4 -1.5 0 -3 Z' },
    { stof: 'lakroze', d: 'M8.4 42.2 q4 -1.2 7.6 0 l0.6 3.4 q-4.4 0.8 -8.8 0 Z' },
    { stof: 'lakroze', d: 'M39.6 42.2 q-4 -1.2 -7.6 0 l-0.6 3.4 q4.4 0.8 8.8 0 Z' },
    { lijn: true, stof: 'berk', dik: 1.2, d: 'M20.4 39.6 q3.6 -1 7.2 0' },
  ],

  // De gangklok hangt: een ronde kast met een korte romp eronder, waar de
  // staande klok juist een hoge kast heeft die op de vloer staat.
  gangklok: [
    // Een mintgroene hangklok met roze rozen en een slinger achter glas.
    v('lakmint', kap(24, 1.4, 10, 3)),
    v('lakmint', bol(24, 13, 10.4)),
    v('papier', bol(24, 13, 8.4)),
    streep('donker', 0.9, 'M24 6.4 L24 7.6 M30.2 13 L29 13 M24 19.6 L24 18.4 M17.8 13 L19 13'),
    streep('donker', 1.3, 'M24 13 L24 7.6'),
    streep('donker', 1.2, 'M24 13 L28.2 15.4'),
    v('goud', bol(24, 13, 1.2)),
    v('lakmint', romp(18, 22, 12, 16, { taps: 0.03 })),
    v('glas', romp(20, 24, 8, 12, { taps: 0.02 })),
    v('goud', staaf(24, 24.6, 24, 31.4, 1.6)),
    v('goud', bol(24, 32.6, 2.6)),
    vloer('berk', plaat(16.6, 37.6, 14.8, 3.4)),
    v('lakroze', bol(24, 42, 2)),
    v('lakroze', bol(16.6, 6.4, 1.3), { glans: 1 }),
    v('lakroze', bol(31.4, 6.4, 1.3), { glans: 1 }),
  ],

  harnas: [
    // Een harnas met een rode pluim en een blauw schild met een gouden kruis.
    vloer('metaal', zuilvorm(19, 26, 6.4, 5.4, 14)),
    v('metaal', zuilvorm(29, 26, 6.4, 5.4, 14)),
    v('metaal', plaat(13.6, 39.6, 9, 3, { zak: 0.4 })),
    v('metaal', plaat(25.4, 39.6, 9, 3, { zak: 0.4 })),
    v('metaal', kelk(14, 20.6, 20, 7, { taps: 0.18 })),
    v('metaal', 'M14.6 11.4 Q24 8.6 33.4 11.4 Q35 17 33 21.6 Q24 24 15 21.6 Q13 17 14.6 11.4 Z'),
    v('metaal', 'M18 12.6 Q22 11 24 11.4 Q22 16 21.6 21.6 Q19.4 21 18 19.6 Z', { glans: 1 }),
    v('metaal', ovaal(13.4, 13, 4.4, 3.4)),
    v('metaal', ovaal(34.6, 13, 4.4, 3.4)),
    v('metaal', zuilvorm(11.6, 16, 4.6, 4, 10)),
    v('metaal', zuilvorm(36.4, 16, 4.6, 4, 10)),
    v('metaal', bol(11.6, 27.4, 2.4)),
    v('metaal', bol(36.4, 27.4, 2.4)),
    v('metaal', 'M18.4 9.6 Q18 2.4 24 2 Q30 2.4 29.6 9.6 Q24 11.4 18.4 9.6 Z'),
    v('donker', plaat(19.4, 6, 9.2, 1.8)),
    v('lakrood', doek(21.6, 0.4, 5, 3.4, { golf: 0.8 })),
    v('berk', staaf(42, 8, 41, 40, 2.4)),
    v('metaal', kap(42.2, 3.6, 3.4, 4.6)),
    v('lakblauw', 'M3.6 22 Q9 20.4 14.4 22 Q14.6 30 9 34.4 Q3.4 30 3.6 22 Z'),
    v('goud', 'M8.2 22.6 L9.8 22.6 L9.8 26.4 L13 26.4 L13 28 L9.8 28 L9.6 32.4 L8.4 32.4 L8.2 28 L5 28 L5 26.4 L8.2 26.4 Z'),
    v('lakrood', doek(20.6, -0.4, 7, 4.2, { golf: 1.2 })),
  ],

  // ============================================================= werkplaats

  gereedschapskist: [
    vloer('lakrood', romp(7, 24, 34, 16, { taps: 0.03 })),
    v('berk', plaat(5.6, 21.4, 36.8, 3.4)),
    v('lakrood', staaf(14, 21.6, 14, 12.4, 3)),
    v('lakrood', staaf(34, 21.6, 34, 12.4, 3)),
    v('lakrood', plaat(11, 10.6, 26, 3, { zak: 0.6 })),
    v('lakgeel', staaf(24, 21.4, 24, 14, 2.6)),
    v('metaal', plaat(20.6, 12.4, 7, 3.4)),
    v('metaal', staaf(31, 21.4, 33.4, 13.6, 2)),
    v('metaal', kap(33.6, 11.6, 2.6, 2.6)),
    v('lakgeel', plaat(16.6, 14.6, 3.4, 4.4)),
    v('metaal', plaat(10.4, 15.6, 7, 2.6)),
    v('berk', plaat(7.4, 27.4, 33.2, 2.4)),
    v('goud', romp(21, 31, 6, 5, { taps: 0.05 })),
    v('berk', plaat(7, 39.6, 34, 3)),
  ],

  ketel: [
    vloer('metaal', zuilvorm(24, 10, 24, 26, 26)),
    v('metaal', ovaal(24, 10.6, 12, 3)),
    v('metaal', plaat(11, 16, 26, 2.6, { zak: 1 })),
    v('metaal', plaat(10.6, 26, 26.8, 2.6, { zak: 1 })),
    v('metaal', bol(14, 17.4, 0.9)),
    v('metaal', bol(24, 17.2, 0.9)),
    v('metaal', bol(34, 17.4, 0.9)),
    v('lakrood', staaf(35.6, 20.4, 43, 14.4, 3.4)),
    v('lakrood', bol(43.4, 13.4, 2.4)),
    v('metaal', staaf(24, 8.6, 24, 4.4, 2)),
    v('metaal', plaat(20.6, 2.6, 7, 2.4)),
    v('lakrood', bol(24, 9, 2.6)),
    v('glas', bol(15, 20.6, 3.4)),
    v('metaal', ring(15, 20.6, 4, 1.2), { gat: true }),
    v('donker', romp(19, 28, 10, 7, { taps: 0.03 })),
    v('vuur', plaat(20.4, 30, 7.2, 3, { zak: 0.4 }), { glans: 1 }),
    v('metaal', poot(13, 35, 5, 7, { schuin: -1 })),
    v('metaal', poot(30, 35, 5, 7, { schuin: 1 })),
  ],

  schakelkast: [
    vloer('lakblauw', romp(9, 7, 30, 33)),
    v('metaal', plaat(8.6, 4.6, 30.8, 3)),
    v('metaal', romp(11.5, 9.4, 25, 28, { taps: 0.01 })),
    v('glas', bol(17, 15, 4)),
    v('papier', bol(17, 15, 3)),
    streep('donker', 1, 'M17 15 L19 12.6'),
    v('glas', bol(30, 15, 4)),
    v('papier', bol(30, 15, 3)),
    streep('donker', 1, 'M30 15 L28.4 12.4'),
    v('vuur', bol(36, 11.4, 1.6), { glans: 1 }),
    v('metaal', plaat(12, 28.6, 24, 3, { zak: 0.4 })),
    v('metaal', staaf(16, 30, 13.6, 23, 2.6)),
    v('metaal', staaf(24, 30, 24.6, 22.4, 2.6)),
    v('metaal', staaf(32, 30, 34.4, 23.4, 2.6)),
    v('lakrood', bol(13.6, 22.4, 1.6)),
    v('lakrood', bol(24.6, 21.8, 1.6)),
    v('lakrood', bol(34.4, 22.8, 1.6)),
    streep('donker', 1.6, 'M39 18 Q44 22 43 30 Q42 36 38 38'),
    v('metaal', plaat(8.6, 39.6, 30.8, 3.4)),
  ],

  laadrek: [
    vloer('lakblauw', romp(8, 4, 4.6, 38, { taps: 0, bol: 0.2 })),
    v('lakblauw', romp(35.4, 4, 4.6, 38, { taps: 0, bol: 0.2 })),
    v('berk', romp(14, 8, 9, 6, { taps: 0.02 })),
    v('berk', romp(25, 7, 10, 7, { taps: 0.02 })),
    streep('lakrood', 1, 'M14.6 10.6 Q18.6 10 22.4 10.6 M25.6 9.6 Q30 9 34.4 9.6'),
    v('lakblauw', plaat(7, 14, 34, 3, { zak: 0.5 })),
    v('berk', romp(14, 19, 20, 6, { taps: 0.02 })),
    v('lakblauw', plaat(7, 25, 34, 3, { zak: 0.5 })),
    v('papier', rol(15, 30, 12, 6)),
    v('touw', hoop(32, 36, 10, 5)),
    v('lakblauw', plaat(7, 36, 34, 3, { zak: 0.5 })),
  ],

  slijpsteen: [
    vloer('lakrood', poot(10, 26, 5.4, 15, { schuin: -1.4 })),
    v('lakrood', poot(32.6, 26, 5.4, 15, { schuin: 1.4 })),
    v('lakrood', plaat(9, 37, 30, 2.6, { zak: 0.5 })),
    v('steen', bol(24, 16, 11.4)),
    v('steenkoel', ring(24, 16, 11.4, 2.4), { gat: true }),
    v('metaal', bol(24, 16, 2.2)),
    v('lakrood', staaf(24, 16, 33, 21.4, 2.6)),
    v('lakrood', bol(33.4, 22, 1.8)),
    v('lakrood', plaat(8, 21.6, 32, 2.2, { zak: 0.5 })),
    v('lakrood', bak(24, 24.6, 22, 17, 6.4)),
    v('water', plaat(14.4, 25.4, 19.2, 2.2, { zak: 0.5 }), { glans: 1 }),
  ],

  draaibank: [
    vloer('lakmint', plaat(4, 22, 40, 5, { zak: 0.8 })),
    v('lakmint', poot(8, 27.4, 6.4, 14, { schuin: -1 })),
    v('lakmint', poot(33.6, 27.4, 6.4, 14, { schuin: 1 })),
    v('lakmint', plaat(9, 37.6, 30, 2.4, { zak: 0.5 })),
    v('metaal', bol(10.4, 8.4, 5.4)),
    v('metaal', ring(10.4, 8.4, 5.4, 1.6), { gat: true }),
    streep('donker', 1.8, 'M5.6 7.6 Q3.4 16 6.6 21.6 M15 7.6 Q18 16 14.6 21.6'),
    v('metaal', romp(6, 13, 9, 9, { taps: 0.04 })),
    v('metaal', bol(16.6, 17.4, 3.4)),
    v('berk', rol(19, 15.6, 15, 4.4)),
    v('metaal', romp(34, 15, 8, 7, { taps: 0.04 })),
    v('metaal', staaf(24, 22, 24, 18.6, 2.4)),
  ],

  // ================================================================= buiten

  houtstapel: [
    // Natuurlijk hout blijft hout; de kleur komt van de paddenstoelen ervoor.
    vloer('houtdonker', romp(6.6, 16, 4, 24, { taps: 0, bol: 0.2 })),
    v('houtdonker', romp(37.4, 16, 4, 24, { taps: 0, bol: 0.2 })),
    v('hout', bol(13.6, 35.4, 3.7)),
    v('hout', bol(21, 35.4, 3.7)),
    v('houtdonker', bol(28.4, 35.4, 3.7)),
    v('hout', bol(35.8, 35.4, 3.7)),
    v('houtdonker', bol(13.6, 28, 3.7)),
    v('hout', bol(21, 28, 3.7)),
    v('hout', bol(28.4, 28, 3.7)),
    v('houtdonker', bol(35.8, 28, 3.7)),
    v('hout', bol(17.4, 20.6, 3.7)),
    v('houtdonker', bol(24.6, 20.6, 3.7)),
    v('hout', bol(31.8, 20.6, 3.7)),
    streep('houtdonker', 0.8, 'M19.4 34.4 Q22.6 35.4 19.4 36.4 M26.8 27 Q30 28 26.8 29 M23 19.6 Q26.2 20.6 23 21.6'),
    v('papier', zuilvorm(40.4, 38.4, 2, 2.6, 3.4)),
    v('lakrood', ovaal(40.4, 38.4, 3.6, 2.2), { glans: 1 }),
    v('papier', bol(39.2, 37.8, 0.7)),
    v('papier', bol(41.7, 38.1, 0.6)),
    v('papier', zuilvorm(35.4, 40.4, 2, 2.6, 3.4)),
    v('lakrood', ovaal(35.4, 40.4, 2.6, 1.6), { glans: 1 }),
    v('papier', bol(34.2, 39.8, 0.7)),
    v('papier', bol(36.7, 40.1, 0.6)),
  ],

  drinkbak: [
    vloer('steen', bak(24, 20, 38, 32, 20)),
    v('steenkoel', plaat(4.6, 19.4, 38.8, 3.4, { zak: 0.8 })),
    v('water', plaat(7, 22.6, 34, 4, { zak: 0.8 })),
    v('water', plaat(9, 23, 14, 1.6, { zak: 0.4 }), { glans: 1 }),
    streep('steenkoel', 1, 'M14 25.4 L13.4 38 M24 26 L24 39 M34 25.4 L34.6 38'),
    v('blad', blad(7.4, 22.4, 6, 2.4, -70)),
    v('blad', blad(9.4, 22.4, 5, 2, -40)),
    v('steenkoel', plaat(5, 39, 38, 3.4)),
    v('steen', bol(40.6, 33.6, 2.6)),
    v('blad', blad(8, 37.6, 3.4, 1.2, -130)),
    v('papier', bol(8.0, 34.5, 1.15)),
    v('papier', bol(9.4, 35.5, 1.15)),
    v('papier', bol(8.9, 37.2, 1.15)),
    v('papier', bol(7.1, 37.2, 1.15)),
    v('papier', bol(6.6, 35.5, 1.15)),
    v('lakgeel', bol(8, 36, 0.95), { glans: 1 }),
    v('blad', blad(40.4, 38.2, 3.4, 1.2, -130)),
    v('lakpastel', bol(40.4, 35.1, 1.15)),
    v('lakpastel', bol(41.8, 36.1, 1.15)),
    v('lakpastel', bol(41.3, 37.8, 1.15)),
    v('lakpastel', bol(39.5, 37.8, 1.15)),
    v('lakpastel', bol(39.0, 36.1, 1.15)),
    v('lakgeel', bol(40.4, 36.6, 0.95), { glans: 1 }),
  ],

  vuur: [
    vloer('steen', bol(10.6, 36.6, 4)),
    v('steen', bol(18, 38.4, 4.2)),
    v('steen', bol(26, 38.6, 4)),
    v('steen', bol(34, 37.4, 4.2)),
    v('steen', bol(39.6, 34, 3.6)),
    v('steen', bol(7.4, 32.6, 3.4)),
    v('donker', hoop(24, 35.4, 17, 3.4)),
    v('houtdonker', staaf(13, 36, 33, 27, 4)),
    v('houtdonker', staaf(33, 36, 15, 27, 4)),
    v('vuur', vlam(24, 33.6, 17, 20)),
    v('goud', vlam(23, 32.6, 10, 13), { glans: 1 }),
    v('papier', vlam(23.6, 31, 5, 7), { glans: 1 }),
    v('vuur', vlam(31, 34, 6, 8, { wind: 1.6 })),
    v('goud', bol(29, 10, 0.9)),
    v('goud', bol(19, 8.6, 0.8)),
  ],

  stam: [
    vloer('hout', rol(4, 23, 38, 15, { rond: 3 })),
    streep('houtdonker', 1, 'M12 26.4 Q22 28 32 26 M12 31.4 Q24 33 36 31 M14 35.4 Q24 36.6 34 35'),
    v('houtdonker', ovaal(5.4, 30.6, 3.4, 7.4)),
    v('hout', ovaal(5.4, 30.6, 2.2, 5), { glans: 0.7 }),
    v('houtdonker', ovaal(5.4, 30.6, 1, 2.2)),
    v('hout', staaf(30, 24, 38, 13.4, 4)),
    v('blad', blad(38.6, 12.6, 7, 2.6, -50)),
    v('blad', blad(38.6, 13, 6, 2.4, -10)),
    v('blad', hoop(14, 38.4, 12, 4)),
    v('blad', bol(26, 22.6, 2.4)),
    v('papier', zuilvorm(14, 31.4, 2, 2.6, 3.4)),
    v('lakrood', ovaal(14, 31.4, 2.8, 1.7), { glans: 1 }),
    v('papier', bol(12.8, 30.8, 0.7)),
    v('papier', bol(15.3, 31.1, 0.6)),
    v('blad', blad(37, 37.6, 3.4, 1.2, -130)),
    v('papier', bol(37.0, 34.5, 1.15)),
    v('papier', bol(38.4, 35.5, 1.15)),
    v('papier', bol(37.9, 37.2, 1.15)),
    v('papier', bol(36.1, 37.2, 1.15)),
    v('papier', bol(35.6, 35.5, 1.15)),
    v('lakgeel', bol(37, 36, 0.95), { glans: 1 }),
  ],

  mosbank: [
    vloer('steen', romp(8, 28, 10, 13, { taps: 0.04 })),
    v('steen', romp(30, 28, 10, 13, { taps: 0.04 })),
    streep('steenkoel', 1, 'M10 31.4 L10.6 40 M15 31 L14.4 40 M32 31.4 L32.6 40 M37 31 L36.4 40'),
    v('steen', plaat(5, 23, 38, 5, { zak: 0.9 })),
    v('steenkoel', plaat(5.4, 27, 37.2, 1.8)),
    v('blad', hoop(14, 23.4, 13, 4.4)),
    v('blad', hoop(32, 23.4, 11, 3.6)),
    v('blad', blad(20, 23.6, 6, 2.4, -75)),
    v('blad', hoop(12, 41.4, 13, 4.4)),
    v('blad', hoop(35, 41.4, 12, 4)),
    v('blad', blad(12, 34.2, 3.4, 1.2, -130)),
    v('papier', bol(12.0, 31.1, 1.15)),
    v('papier', bol(13.4, 32.1, 1.15)),
    v('papier', bol(12.9, 33.8, 1.15)),
    v('papier', bol(11.1, 33.8, 1.15)),
    v('papier', bol(10.6, 32.1, 1.15)),
    v('lakgeel', bol(12, 32.6, 0.95), { glans: 1 }),
    v('blad', blad(36, 34.6, 3.4, 1.2, -130)),
    v('lakpastel', bol(36.0, 31.5, 1.15)),
    v('lakpastel', bol(37.4, 32.5, 1.15)),
    v('lakpastel', bol(36.9, 34.2, 1.15)),
    v('lakpastel', bol(35.1, 34.2, 1.15)),
    v('lakpastel', bol(34.6, 32.5, 1.15)),
    v('lakgeel', bol(36, 33, 0.95), { glans: 1 }),
  ],

  regenton: [
    v('metaal', romp(37, 0, 6, 10, { taps: 0.02 })),
    v('metaal', staaf(40, 10, 29, 12.6, 4.4)),
    v('water', staaf(27.6, 12.6, 25.6, 16, 2.6)),
    vloer('lakblauw', ton(22, 14, 26, 20, 27)),
    streep('berk', 1, 'M16 15.4 Q14.6 27 16 39.4 M22 14.4 L22 40.8 M28 15.4 Q29.4 27 28 39.4'),
    v('water', ovaal(22, 14.6, 12.6, 3)),
    v('water', plaat(14, 14.4, 10, 1.6, { zak: 0.4 }), { glans: 1 }),
    v('metaal', plaat(9.6, 19, 24.8, 2.6, { zak: 1.2 })),
    v('metaal', plaat(8.6, 27, 26.8, 3, { zak: 1.4 })),
    v('metaal', plaat(9.6, 36, 24.8, 2.6, { zak: 1.2 })),
    v('blad', hoop(12, 41.4, 10, 3.6)),
  ],

  kruiwagen: [
    vloer('lakrood', 'M9 18.6 Q24 16 39 18.6 L34.6 30.4 Q23.6 32.4 13.4 30.4 Z'),
    v('berk', plaat(10, 18.6, 28, 2.4), { glans: 0.6 }),
    v('berk', hoop(24, 19, 24, 6)),
    v('metaal', staaf(30, 18, 33, 9, 2.6)),
    v('metaal', plaat(29.4, 7, 7, 3)),
    v('lakrood', staaf(37.4, 21.4, 44.6, 30, 3.2)),
    v('lakrood', staaf(35, 27.4, 43, 34.6, 3)),
    v('lakrood', poot(36.6, 33, 4.4, 8, { schuin: 0.6 })),
    v('lakrood', staaf(16, 24, 13.6, 34.4, 3)),
    v('metaal', bol(13.6, 34.4, 7.4)),
    v('metaal', ring(13.6, 34.4, 7.4, 2), { gat: true }),
    streep('metaal', 1, 'M13.6 28 L13.6 40.8 M8.4 31.4 L18.8 37.4 M8.4 37.4 L18.8 31.4'),
    v('metaal', bol(13.6, 34.4, 1.8)),
  ],

  boomstronk: [
    vloer('houtdonker', zuilvorm(24, 16, 26, 30, 24)),
    streep('houtdonker', 1.2, 'M13 21 Q11.6 30 13.4 39 M19 20.4 Q18 30 19 40 M29 20.4 Q30 30 29 40 M35 21 Q36.4 30 34.6 39'),
    v('houtdonker', staaf(13, 36, 5.4, 41.4, 5)),
    v('houtdonker', staaf(35, 36, 42.6, 41.4, 5)),
    v('houtdonker', staaf(24, 38, 24, 43, 5)),
    v('hout', ovaal(24, 16.6, 13, 4.4)),
    v('hout', ovaal(24, 16.8, 9.4, 3.2), { glans: 0.7 }),
    v('houtdonker', ovaal(24, 17, 5.6, 2)),
    v('hout', ovaal(24, 17, 2.4, 0.9)),
    v('blad', staaf(28, 17, 31, 9.4, 2)),
    v('blad', blad(31, 9.4, 6, 2.4, -30)),
    v('blad', blad(31, 10.4, 5.4, 2.2, 20)),
    v('blad', hoop(10, 41.4, 10, 3.4)),
    v('papier', zuilvorm(38.6, 38.2, 2, 2.6, 3.4)),
    v('lakrood', ovaal(38.6, 38.2, 3.6, 2.2), { glans: 1 }),
    v('papier', bol(37.4, 37.6, 0.7)),
    v('papier', bol(39.9, 37.9, 0.6)),
    v('papier', zuilvorm(10.4, 39.6, 2, 2.6, 3.4)),
    v('lakrood', ovaal(10.4, 39.6, 2.6, 1.6), { glans: 1 }),
    v('papier', bol(9.2, 39.0, 0.7)),
    v('papier', bol(11.7, 39.3, 0.6)),
  ],

  vogelverschrikker: [
    vloer('hout', zuilvorm(24, 18, 4.4, 5, 24)),
    v('hout', plaat(8, 16, 32, 3.2, { zak: 0.7 })),
    v('stofblauw', 'M15.6 17.4 Q24 14.6 32.4 17.4 Q34 24 32 31.4 Q24 34 16 31.4 Q14 24 15.6 17.4 Z'),
    v('stofblauw', plaat(17, 18.6, 14, 3, { zak: 0.6 }), { glans: 0.8 }),
    streep('touw', 1.4, 'M9 17 L5.4 20.6 M10.4 17.4 L7.4 22 M38.6 17 L42.6 20.6 M37.6 17.4 L40.6 22'),
    streep('touw', 1.4, 'M18 32 L17 36.6 M22 33 L21.6 37.4 M26 33 L26.6 37.4 M30 32 L31.4 36.4'),
    v('touw', ovaal(24, 9.4, 6.4, 6.8)),
    v('donker', ovaal(21.6, 8.4, 1.2, 1)),
    v('donker', ovaal(26.4, 8.4, 1.2, 1)),
    streep('donker', 1.1, 'M21.4 12.4 Q24 14.4 26.6 12.4'),
    v('touw', bak(24, -0.4, 8, 7, 4.6)),
    v('touw', ovaal(24, 4.2, 9, 2.4)),
    streep('houtdonker', 1.2, 'M18.4 5 Q24 6.6 29.6 5'),
    v('lakgeel', plaat(21, 26, 4.4, 3.6, { zak: 0.3 })),
    v('lakroze', bol(28.6, 4, 1.4), { glans: 1 }),
  ],

  put: [
    // Een put met een rood dakje en een blauwe emmer, en bloemen ernaast.
    { stof: 'lakrood', d: 'M11.6 15.4 q1.6 -0.6 3.2 0 l0.8 23 q-2 0.6 -4 0 Z' },
    { stof: 'lakrood', d: 'M36.4 15.4 q-1.6 -0.6 -3.2 0 l-0.8 23 q2 0.6 4 0 Z' },
    { stof: 'berk', d: 'M24 3.4 q1.4 0 2.6 0.8 l15.4 9.4 q-1.4 1.8 -3.4 2.4 l-14.6 -8.4 l-14.6 8.4 q-2 -0.6 -3.4 -2.4 l15.4 -9.4 q1.2 -0.8 2.6 -0.8 Z' },
    { stof: 'lakrood', d: 'M8.2 13.6 q15.8 -9.2 31.6 0 q0.3 1.2 -0.4 2 q-15.4 -8.4 -30.8 0 q-0.7 -0.8 -0.4 -2 Z' },
    { lijn: true, stof: 'touw', dik: 1.3, d: 'M24 14.6 l0 9.6' },
    { stof: 'steen', grond: true, d: 'M9.4 26.8 q14.6 -5 29.2 0 l-1.4 12.8 q-13.2 3.6 -26.4 0 Z' },
    { stof: 'steenkoel', d: 'M9.4 26.8 q14.6 -5 29.2 0 q-14.6 4.2 -29.2 0 Z' },
    { stof: 'donker', d: 'M12.8 27 q11.2 -3 22.4 0 q-11.2 2.8 -22.4 0 Z' },
    { lijn: true, stof: 'steen', dik: 0.9, d: 'M16.4 30.6 l-0.6 8 M24.2 31.4 l0 8.4 M31.8 30.4 l0.6 8' },
    { stof: 'lakrood', d: 'M20.8 20.4 q3.2 -1 6.4 0 l-0.8 5.2 q-2.4 0.8 -4.8 0 Z' },
    { stof: 'lakblauw', d: 'M20.6 20.2 q3.4 -1 6.8 0 q0 0.8 0 1.2 q-3.4 0.8 -6.8 0 Z' },
    v('blad', blad(6.6, 40.2, 3.4, 1.2, -130)),
    v('lakpastel', bol(6.6, 37.1, 1.15)),
    v('lakpastel', bol(8.0, 38.1, 1.15)),
    v('lakpastel', bol(7.5, 39.8, 1.15)),
    v('lakpastel', bol(5.7, 39.8, 1.15)),
    v('lakpastel', bol(5.2, 38.1, 1.15)),
    v('lakgeel', bol(6.6, 38.6, 0.95), { glans: 1 }),
    v('blad', blad(41.4, 40.6, 3.4, 1.2, -130)),
    v('papier', bol(41.4, 37.5, 1.15)),
    v('papier', bol(42.8, 38.5, 1.15)),
    v('papier', bol(42.3, 40.2, 1.15)),
    v('papier', bol(40.5, 40.2, 1.15)),
    v('papier', bol(40.0, 38.5, 1.15)),
    v('lakgeel', bol(41.4, 39, 0.95), { glans: 1 }),
  ],

  // ============================================================= grafkelder

  sarcofaag: [
    vloer('steen', romp(5, 22, 38, 18, { taps: 0.03 })),
    v('steenkoel', romp(9, 27.4, 9, 8, { taps: 0.02 })),
    v('steenkoel', romp(20, 27.4, 9, 8, { taps: 0.02 })),
    v('steenkoel', romp(31, 27.4, 9, 8, { taps: 0.02 })),
    streep('steenkoel', 1, 'M7 26.4 Q24 25 41 26.4 M7.4 36.4 Q24 35 40.6 36.4'),
    v('donker', plaat(5, 21.4, 38, 1.6)),
    v('steenkoel', 'M3.6 22.4 Q24 19.4 44.4 22.4 L42.6 15.4 Q24 12.6 5.4 15.4 Z'),
    v('steen', 'M16 15.4 Q26 13.4 36 15.4 Q36.6 17.6 36 18.6 Q26 17 16 18.6 Z'),
    v('steen', ovaal(12.6, 16.4, 3.4, 2.6)),
    v('steenkoel', ovaal(26, 16.4, 3.4, 1.4)),
    v('steen', plaat(4, 39.6, 40, 3.4)),
    v('goud', bol(24, 18, 1.8), { glans: 1 }),
    v('lakblauw', bol(24, 18, 0.9)),
  ],

  knekelnis: [
    vloer('steen', romp(6, 6, 36, 34, { taps: 0.01 })),
    v('donker', 'M12 38.6 L12 20 Q12 10.4 24 10 Q36 10.4 36 20 L36 38.6 Q24 40 12 38.6 Z'),
    v('steen', kap(24, 4.6, 16, 5)),
    v('steen', plaat(11, 25, 26, 2.6, { zak: 0.5 })),
    v('papier', ovaal(17, 21.4, 3.6, 3.4)),
    v('papier', plaat(15.4, 23.4, 3.2, 1.6)),
    v('donker', bol(15.8, 21.2, 0.9)),
    v('donker', bol(18.2, 21.2, 0.9)),
    v('papier', ovaal(24, 21.6, 3.4, 3.2)),
    v('donker', bol(22.9, 21.4, 0.8)),
    v('donker', bol(25.1, 21.4, 0.8)),
    v('papier', ovaal(31, 21.4, 3.6, 3.4)),
    v('donker', bol(29.8, 21.2, 0.9)),
    v('donker', bol(32.2, 21.2, 0.9)),
    v('papier', rol(13, 30, 20, 3.4, { rond: 1.8 })),
    v('papier', rol(15, 34.6, 18, 3, { rond: 1.6 })),
    v('papier', bol(13.4, 30.4, 1.8)),
    v('papier', bol(33.4, 31.4, 1.8)),
    v('steen', plaat(5.6, 39.6, 36.8, 3.4)),
  ],

  zuil: [
    v('steenkoel', 'M10.6 2 Q19 0.6 24 2 Q31 3.6 37.4 1.6 Q37.6 3.6 37.4 5.4 Q31 7 24 5.6 Q19 4.4 10.6 5.6 Z'),
    v('steen', zuilvorm(24, 5.4, 19, 22, 30.6)),
    streep('steenkoel', 1.1, 'M17 7.4 Q15.4 21 17 34.6 M21 6.4 Q20.4 21 21 35.4 M27 6.4 Q27.6 21 27 35.4 M31 7.4 Q32.6 21 31 34.6'),
    v('steenkoel', kelk(13, 5, 22, 5.4, { taps: 0.2 })),
    v('steenkoel', plaat(13, 35.6, 22, 4, { zak: 0.5 })),
    vloer('steen', plaat(11, 39.4, 26, 3.6, { zak: 0.6 })),
    streep('steenkoel', 1, 'M24 14 Q22.4 18 24.6 21.4'),
    v('steen', bol(41, 40.6, 2.6)),
    v('blad', blad(19, 30, 4.4, 1.4, -150)),
    v('blad', blad(29, 24, 4.4, 1.4, -30)),
    v('blad', blad(19.6, 18, 4, 1.3, -160)),
    v('lakroze', bol(18.6, 29.6, 1.2), { glans: 1 }),
  ],

  bidbank: [
    vloer('lakrood', romp(11, 22, 26, 19, { taps: 0.03 })),
    v('lakrood', 'M8.6 18.6 Q24 15.4 39.4 12.4 L40.4 17.4 Q24 20.6 8 23.6 Z'),
    v('papier', 'M15 17 Q24 15.4 33 13.6 L33.6 16.6 Q24 18.4 15.4 20 Z'),
    streep('donker', 0.7, 'M17 17.4 Q22 16.6 26.4 15.6 M17.4 18.6 Q22.4 17.8 26.8 16.8'),
    v('goud', staaf(24, 6.6, 24, 13.4, 2.4)),
    v('goud', staaf(20.6, 9.4, 27.4, 9.4, 2.2)),
    v('stofblauw', kussen(13, 26.6, 22, 4.8, { bol: 1.6 })),
    v('lakrood', plaat(10.4, 31.4, 27.2, 3, { zak: 0.6 })),
    v('goud', bol(24, 24, 1.4)),
    v('lakrood', romp(13, 34.4, 6, 6.6, { taps: 0.02 })),
    v('lakrood', romp(29, 34.4, 6, 6.6, { taps: 0.02 })),
  ],

  kaarsentafel: [
    v('papier', zuilvorm(21, 6, 3.2, 3.8, 18)),
    v('vuur', vlam(21, 6, 3.6, 5.4)),
    v('papier', zuilvorm(14, 11, 3, 3.6, 13)),
    v('vuur', vlam(14, 11, 3.4, 5)),
    v('papier', zuilvorm(28, 14, 2.8, 3.4, 10)),
    v('vuur', vlam(28, 14, 3.2, 4.6)),
    v('papier', zuilvorm(34, 17, 2.6, 3.2, 7)),
    v('donker', bol(34, 16.6, 1)),
    v('papier', hoop(14, 24.4, 6, 2)),
    v('papier', hoop(21, 24.4, 5, 1.8)),
    vloer('lakrood', plaat(8, 24, 32, 4, { zak: 0.8 })),
    v('lakrood', poot(11, 28.4, 5, 13, { schuin: -1 })),
    v('lakrood', poot(32, 28.4, 5, 13, { schuin: 1 })),
    v('lakrood', plaat(12, 37, 24, 2.4, { zak: 0.5 })),
  ],

  grafzerk: [
    vloer('steen', 'M12.6 40.4 Q12 24 14.6 14.6 Q17.2 5.4 26 6 Q34.2 6.6 35 16 Q36 26 35.6 40.6 Q24 42.4 12.6 40.4 Z'),
    v('steenkoel', 'M16.4 37.6 Q16 24 18 16.6 Q19.6 10 25.6 10.4 Q31.2 11 32 17 Q33 26 32.6 37.8 Q24 39.4 16.4 37.6 Z'),
    v('steenkoel', staaf(24.4, 12.6, 24.4, 18.4, 2.2)),
    v('steenkoel', staaf(21.4, 14.8, 27.4, 14.8, 2)),
    streep('steen', 1.2, 'M19.6 22 Q24.4 21.2 29.2 20.6 M20 26 Q24.4 25.2 29.4 24.6 M20.4 30 Q24.4 29.2 29 28.6 M21.4 34 Q24.4 33.4 28 33'),
    streep('steenkoel', 1.1, 'M31 14 Q32.6 20 31.4 25'),
    v('blad', hoop(13, 42, 13, 4.4)),
    v('blad', hoop(35, 42, 12, 4)),
    v('blad', blad(16, 40, 7, 2.4, -80)),
    v('blad', blad(32, 40, 6, 2.2, -100)),
    v('steen', bol(40, 40.4, 2.6)),
    v('blad', blad(13.6, 39.6, 3.4, 1.2, -130)),
    v('papier', bol(13.6, 36.5, 1.15)),
    v('papier', bol(15.0, 37.5, 1.15)),
    v('papier', bol(14.5, 39.2, 1.15)),
    v('papier', bol(12.7, 39.2, 1.15)),
    v('papier', bol(12.2, 37.5, 1.15)),
    v('lakgeel', bol(13.6, 38, 0.95), { glans: 1 }),
    v('blad', blad(19.4, 40.6, 3.4, 1.2, -130)),
    v('lakpastel', bol(19.4, 37.5, 1.15)),
    v('lakpastel', bol(20.8, 38.5, 1.15)),
    v('lakpastel', bol(20.3, 40.2, 1.15)),
    v('lakpastel', bol(18.5, 40.2, 1.15)),
    v('lakpastel', bol(18.0, 38.5, 1.15)),
    v('lakgeel', bol(19.4, 39, 0.95), { glans: 1 }),
    v('blad', blad(33.4, 40.0, 3.4, 1.2, -130)),
    v('papier', bol(33.4, 36.9, 1.15)),
    v('papier', bol(34.8, 37.9, 1.15)),
    v('papier', bol(34.3, 39.6, 1.15)),
    v('papier', bol(32.5, 39.6, 1.15)),
    v('papier', bol(32.0, 37.9, 1.15)),
    v('lakgeel', bol(33.4, 38.4, 0.95), { glans: 1 }),
  ],

  // =========================================================== laboratorium

  kweekbak: [
    vloer('berk', bak(24, 24, 36, 32, 15)),
    v('lakgeel', plaat(5.6, 23.4, 36.8, 3, { zak: 0.7 })),
    v('lakgeel', plaat(8, 26, 32, 4.4, { zak: 0.8 })),
    v('blad', staaf(14, 26, 14, 18.6, 2)),
    v('blad', blad(14, 18.6, 5.4, 2.2, -40)),
    v('blad', blad(14, 19.4, 5, 2, -140)),
    v('blad', staaf(23, 26, 23.6, 16, 2.2)),
    v('blad', blad(23.6, 16, 6, 2.4, -55)),
    v('blad', blad(23.6, 16.8, 5.4, 2.2, -125)),
    v('blad', staaf(32, 26, 31.4, 19.4, 2)),
    v('blad', blad(31.4, 19.4, 5, 2, -30)),
    v('blad', blad(31.4, 20.2, 4.6, 1.8, -150)),
    v('glas', 'M7 22.6 Q7.4 14.6 24 10.6 L25 13.4 Q10 17.4 9.6 23.4 Z', { glans: 1 }),
    streep('metaal', 1.2, 'M7.4 22.6 Q8 15 24.4 11'),
    v('papier', romp(9, 30, 7, 4.6, { taps: 0.03 })),
    streep('donker', 0.7, 'M10.6 32 Q12.4 31.6 14.4 32'),
    v('berk', plaat(5.6, 38.6, 36.8, 3.4)),
    v('lakroze', bol(16, 13, 1.4), { glans: 1 }),
    v('lakrood', bol(30, 12.6, 1.4), { glans: 1 }),
  ],

  // Veel kleine laatjes: dat is wat een kruidenkast is. Eén grote deur erop
  // en het is een kleerkast.
  kruidenkast: [
    vloer('lakmint', romp(7, 7, 34, 33)),
    v('berk', plaat(5.6, 4.4, 36.8, 3.4)),
    v('blad', hoop(24, 4.6, 11, 3.6)),
    v('lakmint', romp(9.6, 9.8, 8, 8, { taps: 0.01 })),
    v('lakmint', romp(20, 9.8, 8, 8, { taps: 0.01 })),
    v('lakmint', romp(30.4, 9.8, 8, 8, { taps: 0.01 })),
    v('goud', plaat(12, 13.4, 3.4, 1.4)),
    v('goud', plaat(22.4, 13.4, 3.4, 1.4)),
    v('goud', plaat(32.8, 13.4, 3.4, 1.4)),
    v('lakmint', romp(9.6, 19.4, 8, 8, { taps: 0.01 })),
    v('lakmint', romp(20, 19.4, 8, 8, { taps: 0.01 })),
    v('lakmint', romp(30.4, 19.4, 8, 8, { taps: 0.01 })),
    v('goud', plaat(12, 23, 3.4, 1.4)),
    v('goud', plaat(22.4, 23, 3.4, 1.4)),
    v('goud', plaat(32.8, 23, 3.4, 1.4)),
    v('lakmint', romp(9.6, 29, 8, 8, { taps: 0.01 })),
    v('lakmint', romp(20, 29, 8, 8, { taps: 0.01 })),
    v('lakmint', romp(30.4, 29, 8, 8, { taps: 0.01 })),
    v('goud', plaat(12, 32.6, 3.4, 1.4)),
    v('goud', plaat(22.4, 32.6, 3.4, 1.4)),
    v('goud', plaat(32.8, 32.6, 3.4, 1.4)),
    v('papier', romp(10.6, 10.6, 5, 2.4, { taps: 0 })),
    v('papier', romp(21, 20.2, 5, 2.4, { taps: 0 })),
    v('berk', plaat(6.6, 39.6, 34.8, 3.4)),
  ],

  distilleerketel: [
    vloer('steen', bak(17, 32, 20, 16, 8)),
    v('koper', zuilvorm(17, 16, 20, 14, 16)),
    v('metaal', plaat(8, 23, 18, 2.4, { zak: 0.8 })),
    v('koper', zuilvorm(17, 10, 10, 16, 7)),
    v('koper', ovaal(17, 10.2, 5, 1.8)),
    v('koper', 'M20 11.4 Q30.4 8 33.4 16 Q36 23 30.6 27.6 L28 25 Q32.4 21.4 30.4 16.4 Q28.4 11.6 21.6 14.6 Z'),
    v('vuur', vlam(17, 39, 11, 7)),
    v('goud', vlam(17, 38, 6, 4.4), { glans: 1 }),
    v('glas', kruik(36, 25, 3, 3, 28.6, 10, 9)),
    v('water', plaat(32, 33.4, 8, 3.4, { zak: 0.6 }), { glans: 1 }),
    streep('koper', 1, 'M10 20 Q8.6 26 10.4 31'),
  ],

  weegschaal: [
    vloer('goud', plaat(13, 39.4, 22, 3.6, { zak: 0.7 })),
    v('goud', zuilvorm(24, 14, 4, 6.4, 26)),
    v('goud', kap(24, 8.6, 6, 4)),
    streep('goud', 1.1, 'M24 13 L24 9.4'),
    v('goud', plaat(10, 12.6, 28, 2.4, { zak: 0.8 })),
    v('goud', bol(24, 13.8, 2.2)),
    streep('goud', 1, 'M12 14.8 L13.4 20.4 M12 14.8 L10.6 20.4 M36 14.8 L37.4 20.4 M36 14.8 L34.6 20.4'),
    v('lakrood', bak(12, 20.4, 13, 9, 3.4)),
    v('lakrood', bak(36, 20.4, 13, 9, 3.4)),
    v('blad', hoop(12, 21.4, 8, 3)),
    v('goud', bol(36, 21.8, 1.8)),
    v('goud', bol(33.6, 22.2, 1.4)),
  ],

  proeventafel: [
    v('glas', kruik(12, 9.4, 3, 2.6, 14, 10, 7.4)),
    v('stofgroen', plaat(8, 18, 8, 3.4, { zak: 0.6 })),
    v('glas', zuilvorm(23, 13, 3, 2.6, 8)),
    v('glas', zuilvorm(27, 13, 3, 2.6, 8)),
    v('glas', zuilvorm(31, 13, 3, 2.6, 8)),
    v('lakrood', plaat(21.6, 17.4, 2.8, 2.4)),
    v('stofblauw', plaat(25.6, 17.4, 2.8, 2.4)),
    v('vuur', plaat(29.6, 17.4, 2.8, 2.4)),
    v('berk', plaat(21, 18.4, 13, 3.6, { zak: 0.4 })),
    v('metaal', bak(39, 18.4, 7, 5, 3.6)),
    v('vuur', vlam(39, 18.4, 4, 5)),
    v('papier', plaat(14, 20, 6, 1.8, { zak: 0.3 })),
    vloer('berk', plaat(4, 22, 40, 4.6, { zak: 0.8 })),
    v('lakblauw', poot(8, 26.6, 5.4, 15, { schuin: -1 })),
    v('lakblauw', poot(34.6, 26.6, 5.4, 15, { schuin: 1 })),
    v('lakblauw', plaat(9, 37, 30, 2.4, { zak: 0.5 })),
  ],

  plantenbak: [
    v('blad', staaf(24, 28, 24, 14, 3)),
    v('blad', blad(24, 18, 9, 3.4, -150)),
    v('blad', blad(24, 16, 9, 3.4, -30)),
    v('blad', blad(24, 21, 8, 3, 170)),
    v('blad', blad(24, 23, 8, 3, 10)),
    v('blad', blad(24, 13.4, 7, 2.6, -95)),
    v('lakroze', bol(20.4, 14.6, 2.2)),
    v('lakroze', bol(28, 17, 2)),
    vloer('lakblauw', bak(24, 26, 26, 20, 15)),
    v('lakblauw', plaat(10.4, 25.4, 27.2, 3, { zak: 0.7 })),
    v('berk', plaat(12, 28, 24, 2.6, { zak: 0.5 })),
    streep('lakblauw', 1, 'M15 31 L14.4 40 M24 31.4 L24 41 M33 31 L33.6 40'),
    v('lakblauw', plaat(13, 40.6, 22, 2.6)),
  ],

  // ============================================================ sterrenwacht

  telescoop: [
    vloer('berk', staaf(24, 22, 12, 41.4, 4)),
    v('berk', staaf(24, 22, 36, 41.4, 4)),
    v('berk', staaf(24, 22, 24, 43, 3.6)),
    v('berk', plaat(14, 39.6, 20, 2.6, { zak: 0.5 })),
    v('lakblauw', staaf(24, 25, 24, 20.6, 3)),
    v('lakblauw', staaf(15.4, 28.6, 38.6, 7.4, 9.4, { krimp: 0.12 })),
    v('lakblauw', staaf(16.6, 27, 37.4, 7.2, 2.6, { krimp: 0.2 }), { glans: 1 }),
    v('glas', ovaal(39, 7.6, 3.6, 4.4), { glans: 1 }),
    v('lakblauw', ovaal(15, 29, 3.2, 4)),
    v('donker', bol(13.8, 30, 1.8)),
    v('goud', plaat(20.6, 20.4, 7, 3, { zak: 0.4 })),
    v('lakblauw', bol(24, 21.4, 3.4)),
  ],

  hemelbol: [
    vloer('lakrood', staaf(24, 30, 14, 41.4, 4)),
    v('lakrood', staaf(24, 30, 34, 41.4, 4)),
    v('lakrood', staaf(24, 30, 24, 43, 3.6)),
    v('lakrood', plaat(16, 37.4, 16, 2.4, { zak: 0.5 })),
    v('stofblauw', bol(24, 19, 13)),
    streep('goud', 0.9, 'M19 13 L27 11.4 L30 20 M21 24 L19 13'),
    v('goud', bol(19, 13, 1.5), { glans: 1 }),
    v('goud', bol(27, 11.4, 1.7), { glans: 1 }),
    v('goud', bol(30, 20, 1.5), { glans: 1 }),
    v('goud', bol(21, 24, 1.6), { glans: 1 }),
    v('papier', bol(25, 17, 1.2), { glans: 1 }),
    v('papier', bol(16.4, 21.4, 1.3), { glans: 1 }),
    v('goud', ring(24, 19, 14, 1.8), { gat: true }),
    v('goud', plaat(10, 18.4, 28, 2.2, { zak: 0.5 })),
    v('goud', bol(24, 32.4, 2.4)),
    v('goud', bol(24, 4.6, 1.8)),
  ],

  sterrenkaart: [
    vloer('berk', staaf(18, 10, 12, 41.4, 4)),
    v('berk', staaf(30, 10, 36, 41.4, 4)),
    v('berk', staaf(24, 20, 24, 43, 3.6)),
    v('berk', plaat(13, 30, 22, 2.6, { zak: 0.5 })),
    v('papier', romp(10, 6, 28, 24, { taps: 0.015 })),
    v('stofblauw', romp(11.6, 7.6, 24.8, 20.8, { taps: 0.01 })),
    streep('goud', 0.7, 'M17 12 L23 10.4 L29 13.6 L27 21 L20 18 L17 12'),
    v('goud', bol(17, 12, 1.1)),
    v('papier', bol(23, 10.4, 1)),
    v('goud', bol(29, 13.6, 1.2)),
    v('papier', bol(20, 18, 0.9)),
    v('goud', bol(27, 21, 1.1)),
    v('papier', bol(32, 18.6, 0.9)),
    v('goud', bol(15, 22.4, 1)),
    v('koper', plaat(21, 4.6, 6, 2.4)),
    v('berk', plaat(9, 28.4, 30, 2.6, { zak: 0.5 })),
  ],

  kaartenkast: [
    v('papier', rol(12, 6.6, 18, 4.4, { rond: 2 })),
    v('papier', rol(8, 11.4, 16, 4.4, { rond: 2 })),
    v('papier', rol(26, 12, 14, 4, { rond: 1.8 })),
    streep('touw', 1.2, 'M14 11 Q14.6 13.6 14 16 M20 6.2 Q20.6 8.8 20 11.2'),
    vloer('berk', romp(5, 20, 38, 20)),
    v('berk', plaat(3.4, 17, 41.2, 3.4)),
    v('lakblauw', plaat(7, 21.6, 34, 3.4, { zak: 0.5 })),
    v('lakblauw', plaat(7, 25.6, 34, 3.4, { zak: 0.5 })),
    v('lakblauw', plaat(7, 29.6, 34, 3.4, { zak: 0.5 })),
    v('lakblauw', plaat(7, 33.6, 34, 3.4, { zak: 0.5 })),
    v('goud', plaat(20, 22.8, 8, 1.4)),
    v('goud', plaat(20, 26.8, 8, 1.4)),
    v('goud', plaat(20, 30.8, 8, 1.4)),
    v('goud', plaat(20, 34.8, 8, 1.4)),
    v('berk', plaat(4.6, 39.6, 38.8, 3.4)),
  ],

  schrijflessenaar: [
    v('donker', kruik(36, 12.6, 2, 2.2, 14.6, 5.4, 4.4)),
    v('papier', staaf(37, 13.4, 41.4, 5.4, 2.4)),
    v('papier', blad(41.4, 5.4, 5, 1.8, -50)),
    vloer('berk', romp(9, 22, 30, 18)),
    v('berk', 'M7.4 20.6 Q24 17.6 40.6 14.4 L41.6 20 Q24 23.4 6.6 26 Z'),
    v('papier', 'M15 19.4 Q24 17.8 32.6 16.2 L33.4 19.8 Q24 21.4 15.6 23 Z'),
    streep('donker', 0.7, 'M17 19.8 Q22 19 27.4 18 M17.4 21 Q22.4 20.2 27.8 19.2'),
    v('lakrood', plaat(11, 27.6, 26, 4, { zak: 0.6 })),
    v('goud', plaat(20, 29.4, 8, 1.6)),
    v('lakrood', plaat(11, 33.4, 26, 4, { zak: 0.6 })),
    v('goud', plaat(20, 35.2, 8, 1.6)),
    v('berk', plaat(8.6, 39.6, 30.8, 3.4)),
  ],

  chronometer: [
    vloer('lakblauw', romp(8, 20, 32, 20, { taps: 0.03 })),
    v('lakblauw', 'M7 19.4 Q24 17 41 19.4 L39.6 10.6 Q24 8 8.4 10.6 Z'),
    v('goud', romp(20, 11.6, 8, 5.4, { taps: 0.05 })),
    streep('donker', 0.7, 'M21.4 14 Q24 13.6 26.6 14'),
    v('goud', bol(24, 25.4, 9.4)),
    v('goud', ring(24, 25.4, 10.8, 1.8), { gat: true }),
    v('papier', bol(24, 25.4, 7.4)),
    streep('donker', 0.9, 'M24 19.6 L24 20.6 M29.8 25.4 L28.8 25.4 M24 31.2 L24 30.2 M18.2 25.4 L19.2 25.4'),
    streep('donker', 1.2, 'M24 25.4 L24 20.8'),
    streep('donker', 1.1, 'M24 25.4 L27.4 27.4'),
    v('goud', bol(24, 25.4, 1.1)),
    v('goud', bol(13.2, 25.4, 1.4)),
    v('goud', bol(34.8, 25.4, 1.4)),
    v('metaal', plaat(9, 38.6, 30, 3, { zak: 0.5 })),
  ],

  // =================================================== ruimtestation Meridiaan
  //
  // Zeven stukken die het station van zichzelf heeft. De rest van het
  // meubilair krijgt daar een andere naam en een ander materiaal (zie
  // WERELDMEUBELS en WERELDSTOF), maar deze zeven silhouetten liegen als je
  // ze alleen omdoopt: een bed is geen slaapcapsule en een vleugel is geen
  // luchtbehandelaar, hoeveel staal je er ook over heen giet.

  serverrek: [
    v('metaal', romp(9, 4, 30, 36, { taps: 0.01 })),
    v('donker', romp(11.5, 6.4, 25, 31, { taps: 0.01 })),
    v('metaal', plaat(12, 8, 24, 4.4, { zak: 0.4 })),
    v('vuur', bol(33.4, 10.2, 1.1), { glans: 1 }),
    v('metaal', plaat(12, 14, 24, 4.4, { zak: 0.4 })),
    v('water', bol(33.4, 16.2, 1.1), { glans: 1 }),
    v('metaal', plaat(12, 20, 24, 4.4, { zak: 0.4 })),
    v('vuur', bol(33.4, 22.2, 1.1), { glans: 1 }),
    v('metaal', plaat(12, 26, 24, 4.4, { zak: 0.4 })),
    v('water', bol(33.4, 28.2, 1.1), { glans: 1 }),
    v('metaal', plaat(12, 32, 24, 4.4, { zak: 0.4 })),
    streep('donker', 0.8, 'M14 10.4 Q20 10 26 10.4 M14 16.4 Q20 16 26 16.4 M14 22.4 Q20 22 26 22.4 M14 28.4 Q20 28 26 28.4'),
    vloer('metaal', plaat(8.6, 39.6, 30.8, 3.4)),
  ],

  cilinderrek: [
    v('metaal', zuilvorm(15, 12, 7.4, 7.8, 28)),
    v('metaal', zuilvorm(24, 10, 7.4, 7.8, 30)),
    v('metaal', zuilvorm(33, 13, 7.4, 7.8, 27)),
    v('koper', bol(15, 10.6, 2)),
    v('koper', bol(24, 8.6, 2)),
    v('koper', bol(33, 11.6, 2)),
    v('donker', plaat(7.6, 21, 32.8, 2.6, { zak: 0.4 })),
    v('donker', plaat(7.6, 32, 32.8, 2.6, { zak: 0.4 })),
    v('water', bol(28.6, 16.4, 1.2), { glans: 1 }),
    vloer('metaal', plaat(7.6, 39.6, 32.8, 3.4)),
  ],

  slaapcapsule: [
    v('metaal', romp(6, 18, 36, 16, { taps: 0.02 })),
    v('donker', romp(8.5, 20.4, 31, 11, { taps: 0.01 })),
    v('water', romp(10, 21.4, 22, 8.6, { taps: 0.02 }), { glans: 1 }),
    v('stofblauw', plaat(11, 26, 20, 3, { zak: 0.6 })),
    v('metaal', ring(35.4, 26, 3.6, 1.2), { gat: true }),
    v('metaal', bol(35.4, 26, 1.4)),
    v('vuur', bol(9.6, 16.4, 1.2), { glans: 1 }),
    v('metaal', poot(10, 34, 6, 6)),
    v('metaal', poot(32, 34, 6, 6)),
    vloer('metaal', plaat(7, 39.6, 34, 3.4)),
  ],

  pakkenrek: [
    v('metaal', zuilvorm(12, 6, 3.4, 4.4, 34)),
    v('metaal', zuilvorm(36, 6, 3.4, 4.4, 34)),
    streep('metaal', 2, 'M12 9 Q24 8 36 9'),
    v('water', bol(22, 14, 4.4), { glans: 1 }),
    v('metaal', romp(16, 17, 14, 14, { taps: 0.1 })),
    v('stofblauw', romp(17.2, 18, 11.6, 12, { taps: 0.1 })),
    v('metaal', staaf(18, 19.4, 14.4, 28, 3.4)),
    v('metaal', staaf(28, 19.4, 31.6, 28, 3.4)),
    v('koper', bol(23, 22.4, 1.4)),
    vloer('metaal', plaat(10, 39.6, 28, 3.4)),
  ],

  massameter: [
    v('metaal', zuilvorm(31, 14, 4, 5.4, 20)),
    v('donker', romp(20, 5, 22, 12, { taps: 0.03 })),
    v('glas', romp(22, 7, 18, 6.6, { taps: 0.02 }), { glans: 1 }),
    streep('vuur', 1.4, 'M24 10.6 L27.6 10.6 M29.6 10.6 L33 10.6 M35 10.6 L37.4 10.6'),
    v('metaal', romp(7, 30, 25, 7, { taps: 0.02 })),
    v('metaal', plaat(5.4, 27.2, 28, 3.4, { zak: 0.6 })),
    v('vuur', bol(39.4, 7.4, 1.1), { glans: 1 }),
    vloer('metaal', plaat(6, 39.4, 30, 3.6, { zak: 0.7 })),
  ],

  navigatieconsole: [
    v('donker', romp(9, 24, 30, 16, { taps: 0.04 })),
    v('donker', romp(14, 4, 20, 13, { taps: 0.03 })),
    v('glas', romp(16, 6, 16, 7, { taps: 0.02 }), { glans: 1 }),
    streep('water', 1, 'M18 9 L24 9 M26 9 L30 9 M18 11.4 L22 11.4'),
    v('metaal', 'M7.4 22.6 Q24 19.6 40.6 16.4 L41.6 22 Q24 25.4 6.6 28 Z'),
    v('glas', 'M15 19.4 Q24 17.8 32.6 16.2 L33.4 19.8 Q24 21.4 15.6 23 Z', { glans: 1 }),
    streep('vuur', 1.1, 'M17 19.8 Q22 19 27.4 18 M17.4 21 Q22.4 20.2 27.8 19.2'),
    v('donker', romp(12, 28.4, 11, 4.6, { taps: 0.02 })),
    streep('metaal', 0.7, 'M13.4 30.2 Q17.6 29.8 21.6 30.2 M13.4 31.6 Q17.6 31.2 21.6 31.6'),
    v('vuur', bol(35, 26.4, 1.2), { glans: 1 }),
    v('metaal', plaat(10, 34.4, 28, 3, { zak: 0.5 })),
    vloer('metaal', plaat(8.6, 39.6, 30.8, 3.4)),
  ],

  luchtmenger: [
    v('metaal', romp(7, 12, 34, 28, { taps: 0.01 })),
    v('donker', romp(9.5, 14.4, 29, 23, { taps: 0.01 })),
    v('metaal', ring(22, 24, 9, 1.6), { gat: true }),
    v('donker', bol(22, 24, 7.4)),
    v('metaal', staaf(22, 24, 22, 17.4, 3.4)),
    v('metaal', staaf(22, 24, 28, 28.6, 3.4)),
    v('metaal', staaf(22, 24, 16, 28.6, 3.4)),
    v('metaal', bol(22, 24, 2.2)),
    v('metaal', zuilvorm(36, 15, 6, 6, 9)),
    v('vuur', bol(36, 34.4, 1.2), { glans: 1 }),
    vloer('metaal', plaat(6.6, 39.6, 34.8, 3.4)),
  ],

  // ================================================ de catacomben van Sint-Oda
  //
  // Beneden hangt geen gangklok en staat geen schakelkast. Drie stukken die
  // het gewelf van zichzelf heeft, op de plek waar de uitwijk anders iets uit
  // een huis naar binnen trok.

  lampenstaander: [
    v('metaal', zuilvorm(24, 8, 3.4, 5.4, 32)),
    v('metaal', staaf(24, 9.4, 34, 11.4, 2.4)),
    v('metaal', staaf(34, 11.4, 34, 15.4, 1.6)),
    v('koper', bak(34, 15.4, 9.4, 6, 5)),
    v('vuur', vlam(34, 15.8, 6, 8), { glans: 1 }),
    v('metaal', bol(24, 6.6, 2.2)),
    v('metaal', bol(24, 24, 2)),
    vloer('metaal', plaat(15, 39.4, 18, 3.6, { zak: 0.7 })),
  ],

  zandloper: [
    v('houtdonker', plaat(12, 8, 24, 3.4, { zak: 0.5 })),
    v('houtdonker', plaat(12, 34, 24, 3.4, { zak: 0.5 })),
    v('houtdonker', staaf(15, 9.6, 15, 35, 2.6)),
    v('houtdonker', staaf(33, 9.6, 33, 35, 2.6)),
    v('water', 'M18 12.4 Q24 13.4 30 12.4 Q26 20 24 22.4 Q22 20 18 12.4 Z', { glans: 1 }),
    v('water', 'M24 22.4 Q26 25 30 33.4 Q24 34.4 18 33.4 Q22 25 24 22.4 Z', { glans: 1 }),
    v('touw', 'M20 29 Q24 27.6 28 29 Q26 32.6 24 32.8 Q22 32.6 20 29 Z'),
    v('touw', staaf(24, 22.8, 24, 29, 1)),
    v('koper', bol(24, 22.4, 1.2)),
    vloer('houtdonker', plaat(13, 39.4, 22, 3.6, { zak: 0.7 })),
  ],

  reliekkast: [
    v('houtdonker', romp(10, 7, 28, 33)),
    v('houtdonker', plaat(8.6, 4.6, 30.8, 3.2)),
    v('donker', romp(13, 10, 22, 26, { taps: 0.01 })),
    v('water', romp(14.5, 11.4, 19, 16, { taps: 0.01 }), { glans: 1 }),
    v('steen', bol(24, 19.4, 4.4)),
    v('donker', bol(22.2, 18.8, 1.1)),
    v('donker', bol(25.8, 18.8, 1.1)),
    v('steen', plaat(20.6, 23, 6.8, 2.4, { zak: 0.4 })),
    v('houtdonker', plaat(13, 28, 22, 3, { zak: 0.5 })),
    v('koper', bol(33.6, 20, 1.2)),
    vloer('houtdonker', poot(12, 40, 5, 3.4)),
    v('houtdonker', poot(31, 40, 5, 3.4)),
  ],

  // ======================================= wat er in een gebouw van nu staat
  //
  // Twintig stukken voor het Rietveld College, Sint-Joris en De
  // Spiegeltoren. Ze staan hier bij elkaar en niet bij een soort ruimte,
  // omdat die drie werelden ze delen: een locker, een bureaustoel en een
  // brandblusser zien er op een school, in een ziekenhuis en in een
  // kantoortoren hetzelfde uit.
  //
  // Ze zijn er omdat omdopen alleen niet genoeg is. Een haard die "de
  // radiator" gaat heten is nog steeds een haard met vuur erin, en dat zie
  // je. Waar het silhouet liegt, komt er een nieuwe tekening; waar het niet
  // liegt - een koelkast, een fornuis, een bureaustoel bij een boekenkast -
  // blijft de oude staan.

  radiator: [
    v('metaal', plaat(7, 18, 34, 3)),
    v('papier', romp(8, 20, 32, 17, { taps: 0.01 })),
    streep('metaal', 1.5, 'M12 21 V36 M17 21 V36 M22 21 V36 M27 21 V36 M32 21 V36 M36.6 21 V36'),
    v('metaal', plaat(7.4, 36, 33.2, 2.6, { zak: 0.3 })),
    v('metaal', staaf(11, 38.6, 11, 41, 2)),
    v('metaal', staaf(37, 38.6, 37, 41, 2)),
    vloer('metaal', plaat(8, 41, 32, 2.6, { zak: 0.4 })),
  ],

  bureaustoel: [
    v('stofblauw', romp(14, 8, 20, 16, { taps: 0.04 })),
    v('donker', plaat(13.4, 7, 21.2, 2.4, { zak: 0.5 })),
    v('stofblauw', kussen(12, 23, 24, 6)),
    v('donker', plaat(11.6, 28, 24.8, 2.2, { zak: 0.4 })),
    v('metaal', staaf(24, 30, 24, 37, 2.6)),
    v('metaal', staaf(13, 39.4, 35, 39.4, 2.2)),
    v('metaal', staaf(17, 40.6, 31, 37.6, 2)),
    v('metaal', staaf(17, 37.6, 31, 40.6, 2)),
    v('donker', bol(13, 40.6, 1.6)),
    v('donker', bol(35, 40.6, 1.6)),
    vloer('metaal', ovaal(24, 41.6, 13, 2.2)),
  ],

  klokzuil: [
    v('metaal', zuilvorm(24, 14, 5, 8, 24)),
    v('donker', bol(24, 11, 10)),
    v('papier', bol(24, 11, 8.2)),
    streep('donker', 1.3, 'M24 11 V5.6 M24 11 L28.4 13.6'),
    v('donker', bol(24, 11, 1.2)),
    streep('donker', 0.8, 'M24 3.4 V4.8 M32 11 H30.6 M24 19 V17.6 M16 11 H17.4'),
    v('metaal', plaat(15, 37.4, 18, 3, { zak: 0.4 })),
    vloer('donker', ovaal(24, 41, 11, 2.4)),
  ],

  whiteboard: [
    v('papier', romp(7, 6, 34, 23, { taps: 0.005 })),
    v('metaal', plaat(6, 4.6, 36, 2.6)),
    streep('water', 1.2, 'M12 12 H26 M12 16 L21 16 M12 20 H30 M28 23.4 H34'),
    streep('vuur', 1.2, 'M12 24.6 H19'),
    v('metaal', plaat(10, 28.4, 28, 2.4, { zak: 0.4 })),
    v('metaal', staaf(14, 30, 11, 40, 2.2)),
    v('metaal', staaf(34, 30, 37, 40, 2.2)),
    v('donker', bol(11, 41, 1.8)),
    v('donker', bol(37, 41, 1.8)),
    vloer('metaal', plaat(10, 40.4, 28, 2.4, { zak: 0.5 })),
  ],

  archiefkast: [
    vloer('metaal', romp(12, 8, 24, 33)),
    v('donker', romp(13.6, 10, 20.8, 6.6, { taps: 0.01 })),
    v('donker', romp(13.6, 17.6, 20.8, 6.6, { taps: 0.01 })),
    v('donker', romp(13.6, 25.2, 20.8, 6.6, { taps: 0.01 })),
    v('donker', romp(13.6, 32.8, 20.8, 6.6, { taps: 0.01 })),
    v('metaal', plaat(20, 12.6, 8, 1.8)),
    v('metaal', plaat(20, 20.2, 8, 1.8)),
    v('metaal', plaat(20, 27.8, 8, 1.8)),
    v('metaal', plaat(20, 35.4, 8, 1.8)),
    v('metaal', plaat(11, 6.4, 26, 2.6)),
  ],

  lockerkast: [
    vloer('stofblauw', romp(9, 6, 30, 35)),
    v('donker', romp(11, 8, 12.6, 14.6, { taps: 0.01 })),
    v('donker', romp(24.4, 8, 12.6, 14.6, { taps: 0.01 })),
    v('donker', romp(11, 24, 12.6, 14.6, { taps: 0.01 })),
    v('donker', romp(24.4, 24, 12.6, 14.6, { taps: 0.01 })),
    streep('metaal', 0.9, 'M13.4 10.4 H21 M13.4 12 H21 M26.8 10.4 H34.4 M26.8 12 H34.4 M13.4 26.4 H21 M13.4 28 H21 M26.8 26.4 H34.4 M26.8 28 H34.4'),
    v('metaal', bol(21.4, 17.4, 1.3)),
    v('metaal', bol(34.8, 17.4, 1.3)),
    v('metaal', bol(21.4, 33.4, 1.3)),
    v('metaal', bol(34.8, 33.4, 1.3)),
  ],

  brandblusser: [
    v('vuur', ton(24, 14, 15, 11.6, 22)),
    v('donker', romp(21.6, 9.4, 4.8, 5, { taps: 0.04 })),
    v('metaal', staaf(23, 10, 30.6, 12.4, 1.8)),
    v('donker', staaf(30.6, 12.4, 31.4, 24, 1.6)),
    v('papier', romp(19.6, 22, 9, 7, { taps: 0.01 })),
    streep('donker', 0.7, 'M21.2 24.4 H27.4 M21.2 26.2 H25.8'),
    v('metaal', plaat(16.6, 36, 15, 2.4, { zak: 0.3 })),
    vloer('donker', ovaal(24, 40, 10.6, 2.4)),
  ],

  lantaarnpaal: [
    v('metaal', zuilvorm(24, 13, 2.2, 3.8, 26)),
    v('donker', romp(18, 6, 12, 8, { taps: 0.14 })),
    v('vuur', romp(19.4, 7.4, 9.2, 5.6, { taps: 0.12 }), { glans: 1 }),
    v('goud', ovaal(24, 10.4, 3.2, 2), { glans: 1 }),
    v('donker', kap(24, 2.4, 14, 4)),
    v('metaal', bol(24, 2.2, 1.2)),
    v('metaal', plaat(19.6, 37, 9, 2.6, { zak: 0.3 })),
    vloer('steen', ovaal(24, 40.4, 8.6, 2.4)),
  ],

  wachtbank: [
    v('stofblauw', romp(6, 14, 11, 11, { taps: 0.03 })),
    v('stofblauw', romp(18.6, 14, 11, 11, { taps: 0.03 })),
    v('stofblauw', romp(31.2, 14, 11, 11, { taps: 0.03 })),
    v('stofblauw', kussen(5, 25.4, 38, 5.4)),
    v('metaal', plaat(4, 30.4, 40, 2.2, { zak: 0.3 })),
    v('metaal', staaf(9, 32, 9, 40, 2.2)),
    v('metaal', staaf(39, 32, 39, 40, 2.2)),
    vloer('metaal', plaat(5, 39.8, 38, 2.4, { zak: 0.5 })),
  ],

  afvalcontainer: [
    vloer('stofgroen', bak(24, 12, 34, 27, 26)),
    v('donker', plaat(6.6, 9.6, 34.8, 3.4, { zak: 0.5 })),
    v('metaal', staaf(16, 9.6, 16, 7, 1.6)),
    v('metaal', staaf(32, 9.6, 32, 7, 1.6)),
    streep('donker', 1.1, 'M12 20 H36 M12.8 27 H35.2'),
    v('donker', bol(13.4, 40, 2.6)),
    v('donker', bol(34.6, 40, 2.6)),
  ],

  vlaggenmast: [
    v('metaal', zuilvorm(14, 3, 1.8, 3, 35)),
    v('metaal', bol(14, 2.2, 1.6)),
    v('stofblauw', doek(15.4, 4.4, 21, 13)),
    streep('papier', 1.1, 'M18 9 L33 8.4 M18 13 L32.6 12.4'),
    streep('touw', 0.7, 'M13 5 Q11.4 20 12.6 33'),
    v('steen', plaat(7.4, 36.6, 14, 3.2, { zak: 0.3 })),
    vloer('steen', ovaal(14.4, 40.4, 11.6, 2.6)),
  ],

  dossierrek: [
    v('metaal', staaf(9, 7, 9, 41, 2.2)),
    v('metaal', staaf(39, 7, 39, 41, 2.2)),
    v('metaal', plaat(8, 17.4, 32, 2.2, { zak: 0.3 })),
    v('metaal', plaat(8, 28.4, 32, 2.2, { zak: 0.3 })),
    v('papier', romp(11, 9, 3.4, 8.4)),
    v('houtrood', romp(15, 8.4, 3.4, 9)),
    v('stofblauw', romp(19, 9.4, 3.4, 8)),
    v('papier', romp(23, 8.6, 3.4, 8.8)),
    v('houtrood', romp(27.4, 9.6, 3.4, 7.8)),
    v('stofblauw', romp(12, 20.4, 3.4, 8)),
    v('papier', romp(16, 19.6, 3.4, 8.8)),
    v('houtrood', romp(20, 20.6, 3.4, 7.8)),
    v('stofgroen', romp(24.4, 19.8, 3.4, 8.6)),
    vloer('metaal', plaat(8, 40.6, 32, 2.6, { zak: 0.4 })),
  ],

  // Hier stond eerst het dossierrek met zijn gekleurde ordners. Dat leest als
  // een boekenkast, en in een giraffenstal is dat een leugen. Een hooirek is
  // een schuin wandrek met hooi dat eruit steekt; nu staat het er ook zo bij.
  hooirek: [
    vloer('houtdonker', staaf(8.4, 11, 8.4, 41, 2.6)),
    v('houtdonker', staaf(39.6, 11, 39.6, 41, 2.6)),
    v('hout', staaf(9.4, 17.4, 38.6, 13.4, 1.8)),
    v('hout', staaf(9.4, 24.4, 38.6, 20.4, 1.8)),
    v('hout', staaf(9.4, 31.4, 38.6, 27.4, 1.8)),
    v('blad', hoop(17, 16.6, 16, 8)),
    v('blad', hoop(29, 13.6, 14, 7)),
    streep('houtdonker', 0.9, 'M14 20.6 L14 34.4 M21 19.6 L21 33.4 M28 18.6 L28 32.4 M35 17.6 L35 31.4'),
    streep('blad', 0.8, 'M13.4 15 L11 10.6 M20 13.4 L18.4 9 M27 11.6 L25.6 7.4 M33 11 L35.4 7'),
  ],

  // Een mand met zwembanden. Hier stond het borstbeeld uit de zaal; die
  // naam is naar de badmeesterstoel gegaan toen die een eigen plaats kreeg
  // in soort `bad`.
  zwembandenmand: [
    vloer('metaal', bak(24, 27, 28, 23, 14)),
    v('stofblauw', ring(14.4, 21.4, 6.4, 2.2), { gat: true }),
    v('houtrood', ring(24, 18.4, 7, 2.4), { gat: true }),
    v('stofgroen', ring(33.4, 21.4, 6.4, 2.2), { gat: true }),
    streep('donker', 0.9, 'M12.4 31 H35.6'),
  ],

  // ------------------------------------------------------------ in het bad
  //
  // De twee baden en het pinguinbad hadden de soort `buiten`, net als de
  // ligweide. Daardoor kon alles wat op een grasveld hoort ook in het water
  // staan: een barbecue, een prullenbak, een plantenbak. De vloer was wel
  // apart geregeld, het meubilair niet. Deze tien horen in of aan het water,
  // en soort `bad` wijkt naar niets uit - er lekt dus niets van de kant in.
  startblok: [
    vloer('steenkoel', romp(10, 32, 28, 9, { taps: 0.02 })),
    v('steenkoel', romp(13, 25, 22, 7.4, { taps: 0.03 })),
    v('lakblauw', plaat(11.4, 22.4, 25.2, 3, { zak: 0.4 })),
    v('metaal', staaf(16.4, 23, 16.4, 11.4, 2.2)),
    v('metaal', staaf(31.6, 23, 31.6, 11.4, 2.2)),
    v('lakrood', staaf(14.6, 10.4, 33.4, 10.4, 3)),
    streep('donker', 0.8, 'M13 32.4 H37'),
  ],

  zwemtrapje: [
    vloer('steenkoel', plaat(9, 38.4, 30, 3, { zak: 0.5 })),
    v('metaal', staaf(15, 12.4, 15, 38.6, 2.2)),
    v('metaal', staaf(33, 12.4, 33, 38.6, 2.2)),
    v('metaal', staaf(15, 12.4, 20, 7.4, 2.2)),
    v('metaal', staaf(33, 12.4, 28, 7.4, 2.2)),
    v('metaal', staaf(20, 7.4, 28, 7.4, 2.2)),
    v('metaal', plaat(15.4, 20.4, 17.2, 2, { zak: 0.3 })),
    v('metaal', plaat(15.4, 27.4, 17.2, 2, { zak: 0.3 })),
    v('metaal', plaat(15.4, 34.4, 17.2, 2, { zak: 0.3 })),
  ],

  duikplank: [
    vloer('metaal', romp(10, 26, 10, 15, { taps: 0.04 })),
    v('metaal', staaf(15, 26.4, 15, 20.4, 1.8)),
    v('lakblauw', plaat(11, 17, 31, 3.4, { zak: 0.6 })),
    v('metaal', staaf(12.4, 20.6, 12.4, 26.4, 1.6)),
    streep('donker', 0.8, 'M14 21 H41'),
  ],

  reddingsboei: [
    vloer('metaal', romp(18, 36, 12, 5, { taps: 0.05 })),
    v('metaal', staaf(24, 36.4, 24, 16.4, 2.2)),
    v('lakrood', ring(24, 15.4, 10.4, 3.4), { gat: true }),
    streep('papier', 2.4, 'M16.6 9.6 L20 13.4 M28 17.4 L31.4 21.2'),
  ],

  reddingshaak: [
    vloer('steenkoel', plaat(10, 37.4, 28, 3.6, { zak: 0.5 })),
    v('metaal', staaf(16, 37.6, 16, 14, 2.4)),
    v('metaal', staaf(16, 24, 33, 24, 2)),
    v('lakgeel', staaf(16, 14, 27, 7.4, 2.6)),
    v('lakgeel', staaf(27, 7.4, 33.4, 12.4, 2.6)),
    v('lakgeel', staaf(33.4, 12.4, 29.4, 16.4, 2.6)),
    streep('donker', 0.8, 'M18 30 H31'),
  ],

  peilpaal: [
    vloer('steenkoel', romp(16, 36.4, 16, 5, { taps: 0.05 })),
    v('metaal', staaf(24, 37, 24, 15.4, 3.4)),
    v('papier', romp(12.4, 4.4, 23.2, 11, { taps: 0.02 })),
    streep('donker', 2.4, 'M16 9 H32'),
    streep('donker', 1.6, 'M16 12.6 H27'),
    streep('lakblauw', 2.8, 'M20.6 19 H27.4 M20.6 25 H27.4 M20.6 31 H27.4'),
  ],

  lijnenhaspel: [
    vloer('metaal', plaat(9, 38.4, 30, 3, { zak: 0.5 })),
    v('metaal', staaf(13, 38.6, 16.4, 24, 2.2)),
    v('metaal', staaf(35, 38.6, 31.6, 24, 2.2)),
    v('lakblauw', ovaal(24, 23, 11.4, 11)),
    v('papier', ovaal(24, 23, 4, 3.8)),
    streep('donker', 1, 'M14.6 18.6 Q24 15 33.4 18.6 M14.6 27.4 Q24 31 33.4 27.4'),
  ],

  kickplankbak: [
    vloer('metaal', bak(24, 24, 26, 21, 17)),
    v('lakblauw', romp(14.4, 14, 5, 11, { taps: 0.02 })),
    v('lakroze', romp(20.4, 12.4, 5, 12.6, { taps: 0.02 })),
    v('papier', romp(26.4, 13.4, 5, 11.6, { taps: 0.02 })),
    v('lakgeel', romp(32, 15, 5, 10, { taps: 0.02 })),
    streep('donker', 0.9, 'M12.4 28 H35.6'),
  ],

  wedstrijdklok: [
    vloer('lakgeel', romp(17.4, 36.4, 13.2, 5, { taps: 0.06 })),
    v('lakgeel', staaf(24, 37, 24, 22.4, 2.6)),
    v('papier', bol(24, 14.4, 11.4)),
    streep('donker', 1.1, 'M24 14.4 L24 7.6 M24 14.4 L29.2 17'),
    streep('donker', 0.8, 'M24 4.6 V6.2 M34.2 14.4 H32.6 M24 24.2 V22.6 M13.8 14.4 H15.4'),
  ],

  automaat: [
    vloer('donker', romp(7, 4, 34, 37)),
    v('glas', romp(9.4, 6.4, 20, 27, { taps: 0.004 }), { glans: 1 }),
    v('metaal', plaat(9.4, 13.4, 20, 1.4, { zak: 0.2 })),
    v('metaal', plaat(9.4, 20.4, 20, 1.4, { zak: 0.2 })),
    v('metaal', plaat(9.4, 27.4, 20, 1.4, { zak: 0.2 })),
    v('vuur', romp(11, 8.6, 4, 4.6)),
    v('water', romp(16.4, 8.6, 4, 4.6)),
    v('stofgroen', romp(21.8, 8.6, 4, 4.6)),
    v('papier', romp(11, 15.6, 4, 4.6)),
    v('houtrood', romp(16.4, 15.6, 4, 4.6)),
    v('water', romp(21.8, 15.6, 4, 4.6)),
    v('stofgroen', romp(11, 22.6, 4, 4.6)),
    v('papier', romp(16.4, 22.6, 4, 4.6)),
    v('metaal', romp(31.4, 7, 7.6, 16, { taps: 0.01 })),
    v('vuur', bol(35.2, 9.6, 1.1), { glans: 1 }),
    streep('donker', 0.8, 'M33 13 H37.4 M33 15.6 H37.4 M33 18.2 H37.4'),
    v('donker', romp(31.4, 25.4, 7.6, 5.4, { taps: 0.01 })),
    v('donker', romp(9.4, 34.6, 20, 4.6, { taps: 0.01 })),
  ],

  beeldscherm: [
    v('donker', romp(5, 7, 38, 22, { taps: 0.004 })),
    v('glas', romp(6.6, 8.6, 34.8, 18.8, { taps: 0.004 }), { glans: 1 }),
    streep('water', 1.2, 'M11 14 H24 M11 18 H31 M11 22 H19'),
    v('vuur', bol(39.6, 27.6, 1)),
    v('metaal', staaf(24, 29, 24, 37.4, 3)),
    v('metaal', plaat(15, 37.4, 18, 2.6, { zak: 0.3 })),
    vloer('donker', ovaal(24, 40.8, 12.6, 2.4)),
  ],

  fietsenrek: [
    v('metaal', 'M7 41 V26 Q7 21 12 21 Q17 21 17 26 V41 L15 41 V26 Q15 23 12 23 Q9 23 9 26 V41 Z'),
    v('metaal', 'M19 41 V26 Q19 21 24 21 Q29 21 29 26 V41 L27 41 V26 Q27 23 24 23 Q21 23 21 26 V41 Z'),
    v('metaal', 'M31 41 V26 Q31 21 36 21 Q41 21 41 26 V41 L39 41 V26 Q39 23 36 23 Q33 23 33 26 V41 Z'),
    v('donker', ring(24, 30, 8, 1.6)),
    streep('metaal', 0.8, 'M24 23 V37 M17 30 H31 M19 25.4 L29 34.6 M19 34.6 L29 25.4'),
    vloer('steen', plaat(5, 40.6, 38, 2.4, { zak: 0.4 })),
  ],

  prullenbak: [
    vloer('metaal', bak(24, 16, 22, 17, 23)),
    v('donker', plaat(12, 13.6, 24, 3)),
    v('donker', romp(21.6, 10.6, 4.8, 3.2, { taps: 0.04 })),
    streep('metaal', 0.9, 'M15.6 22 V36 M24 21.4 V37 M32.4 22 V36'),
    v('metaal', staaf(13, 38, 15, 41.4, 1.6)),
  ],

  ziekenhuisbed: [
    v('metaal', romp(4, 12, 4.4, 15, { taps: 0.01 })),
    v('papier', kussen(9.4, 13.6, 14, 7)),
    v('stofblauw', plaat(6.6, 20.4, 35, 6.4, { zak: 0.5 })),
    v('papier', plaat(21, 20.8, 20.4, 2.8, { zak: 0.3 })),
    v('metaal', plaat(6, 26.6, 36, 2.2, { zak: 0.4 })),
    streep('metaal', 1.5, 'M12 26.6 V19.4 M18 26.6 V19.4 M12 19.4 H18'),
    streep('metaal', 1.5, 'M30 26.6 V19.4 M36 26.6 V19.4 M30 19.4 H36'),
    v('metaal', staaf(9.4, 28.6, 9.4, 38.4, 2.2)),
    v('metaal', staaf(38.6, 28.6, 38.6, 38.4, 2.2)),
    v('donker', bol(9.4, 40, 2.2)),
    v('donker', bol(38.6, 40, 2.2)),
    vloer('metaal', plaat(8, 38, 32, 2, { zak: 0.5 })),
  ],

  infuusstandaard: [
    v('metaal', staaf(24, 5, 24, 37, 1.6)),
    v('metaal', staaf(24, 5.6, 30.4, 5.6, 1.6)),
    v('metaal', 'M29.4 6.4 q1.4 1.6 0 3 q-1.4 -1.4 0 -3 Z'),
    v('water', 'M25.6 9 H34 L33 22.4 Q29.8 26 26.6 22.4 Z', { glans: 1 }),
    v('papier', romp(27.4, 11.4, 2.4, 8)),
    v('glas', romp(28.4, 24.4, 3.2, 4.6), { glans: 1 }),
    streep('water', 0.9, 'M30 29 Q33 33 29.6 36'),
    v('metaal', staaf(16, 40, 32, 40, 2),),
    v('metaal', staaf(19, 41.2, 29, 38.4, 1.8)),
    vloer('metaal', ovaal(24, 41, 9.6, 2)),
  ],

  balie: [
    vloer('houtdonker', romp(5, 18, 38, 23)),
    v('papier', plaat(3.6, 15, 40.8, 3.6)),
    v('metaal', plaat(5, 22.4, 38, 1.6, { zak: 0.3 })),
    v('donker', romp(8, 26, 14, 13, { taps: 0.01 })),
    v('donker', romp(26, 26, 14, 13, { taps: 0.01 })),
    v('glas', romp(28, 7.4, 13, 7.4, { taps: 0.01 }), { glans: 1 }),
    v('donker', staaf(34.4, 14.8, 34.4, 15.4, 2.6)),
  ],

  koffieautomaat: [
    vloer('donker', romp(11, 10, 26, 31)),
    v('metaal', plaat(9.6, 8, 28.8, 3)),
    v('glas', romp(13.4, 12, 9, 8, { taps: 0.01 }), { glans: 1 }),
    streep('vuur', 1.1, 'M15 15 H20 M15 17.4 H18.6'),
    v('donker', romp(25, 12, 9, 8, { taps: 0.01 })),
    v('metaal', bol(29.4, 14.4, 1.6)),
    v('metaal', bol(29.4, 18, 1.2)),
    v('metaal', plaat(14, 22.4, 20, 2.2)),
    v('papier', romp(20.4, 24.6, 7, 8, { taps: 0.03 })),
    v('metaal', plaat(13, 34, 22, 2.4, { zak: 0.4 })),
  ],

  // Drie stukken voor buiten in een gebouw van nu: een binnentuin en een
  // dakterras hebben geen waterput en geen boomstronk.

  plantenbakrond: [
    vloer('steen', bak(24, 22, 30, 24, 19)),
    v('steenkoel', plaat(8.4, 20.4, 31.2, 3.4)),
    v('blad', hoop(24, 20.4, 26, 9)),
    v('blad', blad(16, 14.6, 11, 4.4, 212)),
    v('blad', blad(31, 13.4, 12, 4.6, 332)),
    v('blad', blad(24, 10.6, 10, 4, 268)),
    streep('steenkoel', 0.9, 'M12 29 H36 M13 35 H35'),
  ],

  rolkar: [
    v('metaal', staaf(13, 7, 13, 36, 2.4)),
    v('metaal', staaf(13, 7, 25, 7, 2.2)),
    v('metaal', plaat(11, 33, 28, 3, { zak: 0.4 })),
    v('houtdonker', romp(16, 20, 20, 13, { taps: 0.02 })),
    v('houtdonker', romp(18, 11, 16, 9, { taps: 0.02 })),
    streep('metaal', 0.9, 'M17.4 24 H34.6 M19 15 H33'),
    v('donker', bol(15.6, 38.6, 3.4)),
    v('donker', bol(35.4, 38.6, 3.4)),
    vloer('metaal', plaat(12, 36, 26, 2.2, { zak: 0.3 })),
  ],

  zitblok: [
    vloer('hout', romp(10, 22, 28, 19)),
    v('houtdonker', plaat(8.6, 19.4, 30.8, 3.6)),
    v('hout', plaat(10.4, 23.4, 27.2, 2, { zak: 0.2 })),
    streep('houtdonker', 0.8, 'M16 24.4 V40 M24 24 V40.6 M32 24.4 V40'),
    v('houtdonker', plaat(11, 38.6, 26, 2.4, { zak: 0.3 })),
  ],

  // ================================================== onder glas: de serre
  //
  // Een orangerie, een wintertuin en een serre stonden als "buiten" te boek.
  // Ze kregen daardoor gras onder zich en konden een kampvuur, een
  // omgevallen stam, een waterput en een vogelverschrikker krijgen. Dit is
  // wat er wél staat in een ruimte van glas met planten erin.

  palmkuip: [
    vloer('lakblauw', ton(24, 26, 27, 20, 15)),
    v('goud', plaat(9.4, 24.6, 29.2, 3)),
    v('goud', plaat(10.6, 35.4, 26.8, 2.6)),
    v('goud', staaf(24, 26, 24, 17, 3.2)),
    v('blad', blad(24, 17, 17, 5.4, 252)),
    v('blad', blad(24, 17, 16, 5, 288)),
    v('blad', blad(24, 17.4, 15, 4.6, 215)),
    v('blad', blad(24, 17.4, 15, 4.6, 325)),
    v('blad', blad(24, 18, 12, 4, 180)),
    v('blad', blad(24, 18, 12, 4, 0)),
  ],

  rietenstoel: [
    v('hout', romp(12, 5, 24, 21, { taps: 0.06 })),
    streep('berk', 0.8, 'M14.4 9.4 H33.6 M14.4 13.4 H33.6 M14.4 17.4 H33.6 M14.4 21.4 H33.6'),
    streep('berk', 0.8, 'M19 6 V25 M24 6 V25 M29 6 V25'),
    v('hout', kussen(10.6, 24, 26.8, 7)),
    v('stofroze', plaat(13, 25.4, 22, 3, { zak: 0.4 })),
    v('berk', poot(13.4, 30.6, 4.4, 9)),
    v('berk', poot(30.2, 30.6, 4.4, 9)),
    vloer('berk', plaat(11, 38.4, 26, 2.4, { zak: 0.4 })),
  ],

  oppotbak: [
    vloer('berk', romp(6, 22, 36, 18)),
    v('donker', plaat(8, 20, 32, 3.4, { zak: 0.5 })),
    v('lakmint', plaat(6.6, 18.4, 34.8, 2.6)),
    v('lakrood', bak(15, 11, 11, 7.4, 8)),
    v('lakrood', bak(28.6, 13.4, 9, 6, 6.4)),
    v('blad', blad(15, 10.4, 10, 3.6, 250)),
    v('blad', blad(15, 10.6, 8.4, 3.2, 300)),
    v('blad', blad(28.6, 12.6, 9, 3.4, 288)),
    v('metaal', staaf(33.4, 16.6, 38.6, 19.4, 1.6)),
    v('lakmint', staaf(36.6, 18.6, 40, 20.4, 2.6)),
  ],

  gieterplank: [
    v('berk', staaf(10, 7, 10, 40, 2.6)),
    v('berk', staaf(38, 7, 38, 40, 2.6)),
    v('berk', plaat(8, 17.4, 32, 2.6, { zak: 0.3 })),
    v('berk', plaat(8, 28.4, 32, 2.6, { zak: 0.3 })),
    v('metaal', bak(17, 9, 11, 8.6, 8.4)),
    v('metaal', staaf(22, 10.6, 27.4, 7.4, 1.8)),
    v('metaal', kap(27.4, 6, 4.4, 2.4)),
    v('lakgeel', bak(30.4, 11.4, 8.6, 6.6, 6)),
    v('lakrood', bak(15, 23.4, 8, 5.6, 5)),
    v('blad', blad(15, 23, 8.6, 3.2, 255)),
    v('lakrood', bak(27, 24, 7.4, 5.4, 4.4)),
    vloer('houtdonker', plaat(8, 39.4, 32, 2.6, { zak: 0.4 })),
  ],

  marmerbank: [
    v('steen', plaat(4.6, 20, 38.8, 2.6)),
    v('steenkoel', plaat(6, 22, 36, 5, { zak: 0.3 })),
    v('steenkoel', romp(10, 27, 7.4, 12, { taps: 0.03 })),
    v('steenkoel', romp(30.6, 27, 7.4, 12, { taps: 0.03 })),
    streep('steen', 0.7, 'M12 30 Q14 33 12.6 36 M33 31 Q35 34 33.4 37'),
    vloer('steen', plaat(8, 38.4, 32, 2.6, { zak: 0.4 })),
  ],

  citrusboom: [
    v('lakblauw', bak(24, 26, 25, 18, 15)),
    v('lakblauw', plaat(11, 24.4, 26, 3)),
    v('berk', staaf(24, 26, 24, 18, 3)),
    v('blad', hoop(24, 18, 29, 15)),
    v('blad', bol(15.4, 12.6, 4.4)),
    v('blad', bol(32, 11.6, 4.6)),
    v('blad', bol(24, 6.6, 5)),
    v('vuur', bol(18, 14, 2.1), { glans: 1 }),
    v('vuur', bol(29.4, 10.4, 2.1), { glans: 1 }),
    v('vuur', bol(24.4, 15.6, 1.9), { glans: 1 }),
    vloer('lakblauw', plaat(12.4, 38.6, 23.2, 2.6, { zak: 0.4 })),
  ],

  // ============================================== zomer, zon en plastic
  // Drie dingen voor het openluchtbad. De rest van het terrein leent van
  // de moderne set hierboven: een prullenbak is een prullenbak.

  parasol: [
    v('metaal', zuilvorm(24, 14, 2, 3, 25)),
    v('houtrood', kap(24, 2.4, 34, 11)),
    streep('papier', 1, 'M24 4 L8 13 M24 4 L17 13.4 M24 4 L31 13.4 M24 4 L40 13'),
    v('papier', kap(24, 3.4, 17, 5.4)),
    v('metaal', bol(24, 2, 1.4)),
    v('steenkoel', plaat(17.4, 36.6, 13, 3, { zak: 0.3 })),
    vloer('steenkoel', ovaal(24, 40.4, 10.6, 2.6)),
  ],

  ligbed: [
    v('stofblauw', 'M8 30 L19 30 L27 14.6 L21.4 12.6 Z'),
    streep('papier', 0.9, 'M11.6 27.4 L22 27.4 M13.6 23 L23.6 23 M15.6 18.6 L25.4 18.6'),
    v('stofblauw', plaat(7, 29.4, 33, 4.6, { zak: 0.4 })),
    streep('papier', 0.9, 'M14 31.6 H36 M14 33 H36'),
    v('metaal', staaf(10, 34, 10, 40, 1.8)),
    v('metaal', staaf(37, 34, 37, 40, 1.8)),
    v('metaal', staaf(22, 12.4, 26.4, 13.6, 1.6)),
    vloer('metaal', plaat(8.6, 39.4, 30, 2.2, { zak: 0.4 })),
  ],

  badmeesterstoel: [
    v('metaal', staaf(13, 18, 11, 40, 2.2)),
    v('metaal', staaf(35, 18, 37, 40, 2.2)),
    streep('metaal', 1.4, 'M12 26 H36 M11.6 33 H36.4'),
    v('lakrood', romp(13, 5, 22, 13, { taps: 0.04 })),
    streep('houtdonker', 0.8, 'M15.4 9 H32.6 M15.4 12.4 H32.6'),
    v('lakrood', plaat(11.6, 17.4, 24.8, 3.4, { zak: 0.4 })),
    v('metaal', staaf(11.6, 20.4, 11.6, 25, 1.4)),
    v('metaal', staaf(36.4, 20.4, 36.4, 25, 1.4)),
    vloer('metaal', plaat(10, 39.4, 28, 2.4, { zak: 0.5 })),
  ],

  douchepaal: [
    v('metaal', zuilvorm(24, 12, 2.6, 4, 27)),
    v('metaal', staaf(24, 11, 31, 11, 2.2)),
    v('metaal', kap(31, 9.4, 11, 4.4)),
    streep('water', 0.9, 'M28 15 V21 M31 15 V23 M34 15 V21'),
    v('water', bol(31, 24.4, 1.2), { glans: 1 }),
    v('metaal', romp(21.4, 20, 5.2, 5, { taps: 0.04 })),
    v('metaal', plaat(17.6, 37, 13, 2.6, { zak: 0.3 })),
    vloer('steenkoel', ovaal(24, 40.4, 10, 2.4)),
  ],

  // ============================================================ van nu
  //
  // De moderne set (specs/modern-worlds.md). Het ruimtestation, de school,
  // het ziekenhuis, het kantoor en het zwembad leenden voor de helft het
  // meubilair van een landhuis uit 1930 en gaven het een nieuwe naam: een
  // ridderharnas heette "het ruimtepak", een staande klok "de tijdzuil",
  // een vogelverschrikker "de antennemast". Een naam verandert niets aan wat
  // je ziet. Deze stukken zijn wat die namen beloofden.
  //
  // Van nu betekent hier: gegoten in plaats van getimmerd (de kunststoffen
  // uit STOFFEN), schermen en ledjes die zelf licht geven, en strakke
  // vormen - maar wel uit dezelfde bouwstenen als de rest, met het licht uit
  // linksboven, anders vallen ze op het bord uit de toon.

  // Een pak aan een standaard, met de helm erop. Geen vizier met spleten en
  // geen pluim: een bol glas en een oranje streep.
  ruimtepak: [
    v('metaal', zuilvorm(24, 28, 2.6, 3.4, 10)),
    v('kunststofwit', staaf(17.4, 17, 13, 27.6, 4.2)),
    v('kunststofwit', staaf(30.6, 17, 35, 27.6, 4.2)),
    v('kunststof', bol(12.8, 28.4, 2.4)),
    v('kunststof', bol(35.2, 28.4, 2.4)),
    v('kunststofwit', poot(17.4, 28, 6, 9, { krimp: 0.1 })),
    v('kunststofwit', poot(24.6, 28, 6, 9, { krimp: 0.1 })),
    v('kunststofwit', romp(16, 15.4, 16, 14, { taps: 0.06 })),
    v('kunststof', plaat(16.4, 24, 15.2, 2.4, { zak: 0.3 })),
    v('donker', romp(20, 17.6, 8, 5, { taps: 0.02 })),
    v('water', bol(22, 20, 0.9), { glans: 1 }),
    v('vuur', bol(25.6, 20, 0.9), { glans: 1 }),
    v('kunststofwit', bol(24, 9.6, 6.6)),
    v('scherm', ovaal(24.8, 10, 4.4, 3.4), { glans: 1 }),
    v('donker', romp(16.2, 36.4, 7.6, 3.6, { taps: 0.04 })),
    v('donker', romp(24.2, 36.4, 7.6, 3.6, { taps: 0.04 })),
    vloer('metaal', plaat(12, 39.8, 24, 2.6, { zak: 0.4 })),
  ],

  // Vier schermen in een rek: een controlekamer, een studio, een etalage.
  monitorwand: [
    v('metaal', staaf(8.6, 5, 8.6, 40, 2.2)),
    v('metaal', staaf(39.4, 5, 39.4, 40, 2.2)),
    v('donker', romp(7, 5, 16.6, 11.6, { taps: 0.004 })),
    v('donker', romp(24.4, 5, 16.6, 11.6, { taps: 0.004 })),
    v('donker', romp(7, 18, 16.6, 11.6, { taps: 0.004 })),
    v('donker', romp(24.4, 18, 16.6, 11.6, { taps: 0.004 })),
    v('scherm', romp(8.2, 6.2, 14.2, 9.2, { taps: 0.004 }), { glans: 1 }),
    v('scherm', romp(25.6, 6.2, 14.2, 9.2, { taps: 0.004 }), { glans: 1 }),
    v('scherm', romp(8.2, 19.2, 14.2, 9.2, { taps: 0.004 }), { glans: 1 }),
    v('scherm', romp(25.6, 19.2, 14.2, 9.2, { taps: 0.004 }), { glans: 1 }),
    streep('water', 1, 'M10.4 9.4 H17 M10.4 12 H20'),
    streep('neon', 1.1, 'M27.4 13.4 L30.4 10 L33.4 12 L37.6 8.2'),
    v('vuur', bol(15.4, 23.8, 2.4), { glans: 1 }),
    streep('kunststof', 1, 'M27.6 26 V23 M30.6 26 V21.6 M33.6 26 V24 M36.6 26 V22.4'),
    v('metaal', plaat(8, 31.4, 32, 2, { zak: 0.3 })),
    vloer('donker', plaat(6, 39.6, 36, 3, { zak: 0.4 })),
  ],

  // Een klok van nu heeft geen wijzers: rode cijfers op een zwart bord.
  tijdscherm: [
    v('metaal', staaf(13, 25, 12, 38.6, 2.2)),
    v('metaal', staaf(35, 25, 36, 38.6, 2.2)),
    v('donker', romp(6, 10, 36, 16, { taps: 0.01 })),
    v('donker', romp(8.4, 12.4, 31.2, 11.2, { taps: 0.004 })),
    streep('vuur', 1.7, 'M11.4 14.4 V21.6 M14.4 14.4 H18.4 V18 H14.4 V21.6 H18.4 M23 14.4 H27 V21.6 H23 M23 18 H27 M29.8 14.4 H33.8 V21.6 H29.8 V14.4'),
    v('vuur', bol(20.7, 16.2, 0.8), { glans: 1 }),
    v('vuur', bol(20.7, 19.8, 0.8), { glans: 1 }),
    streep('water', 1, 'M35.8 21.6 H37.6'),
    vloer('metaal', plaat(9, 38.4, 30, 2.6, { zak: 0.4 })),
  ],

  // Een sporttas op de grond: geen leren koffer met beslag.
  sporttas: [
    vloer('stofblauw', rol(10.4, 22, 27.2, 16, { rond: 5 })),
    v('donker', ovaal(9.8, 30, 2.6, 7.2)),
    v('donker', ovaal(38.2, 30, 2.6, 7.2)),
    v('kunststof', plaat(10.6, 29, 26.8, 2.6, { zak: 0.3 })),
    streep('metaal', 0.9, 'M12.4 23.6 Q24 21.8 35.6 23.6'),
    v('donker', 'M16.6 22.8 Q19.4 13.6 24 14.2 Q28.6 13.6 31.4 22.8 L29.2 22.8 Q27.2 16.4 24 16.4 Q20.8 16.4 18.8 22.8 Z'),
    v('papier', bol(24, 34, 1.6)),
  ],

  // Een rolkoffer met een uitschuifbare beugel. Gegoten schaal, ribbels,
  // twee wieltjes.
  rolkoffer: [
    v('metaal', staaf(19, 4.4, 19, 14, 1.6, { krimp: 0 })),
    v('metaal', staaf(29, 4.4, 29, 14, 1.6, { krimp: 0 })),
    v('donker', plaat(17.4, 3, 13.2, 2.6, { zak: 0.3 })),
    vloer('kunststofroze', romp(13, 13, 22, 25, { taps: 0.01, bol: 0.9 })),
    streep('kunststofroze', 1, 'M17.6 15.4 V35.6 M24 15 V36.2 M30.4 15.4 V35.6'),
    v('donker', plaat(21, 16.6, 6, 1.8, { zak: 0.2 })),
    v('donker', bol(16.4, 39.6, 2.2)),
    v('donker', bol(31.6, 39.6, 2.2)),
  ],

  // Een vat van nu: blauw gegoten kunststof, twee ribbels, een etiket en
  // twee doppen bovenop. Het eikenhouten vat met hoepels is van vroeger.
  drum: [
    vloer('kunststofblauw', zuilvorm(24, 10, 22, 22, 29, { bol: 0.7 })),
    v('kunststofblauw', ovaal(24, 10.2, 11, 2.4)),
    v('kunststofblauw', plaat(12.4, 19, 23.2, 2.2, { zak: 0.4 })),
    v('kunststofblauw', plaat(12.4, 30, 23.2, 2.2, { zak: 0.4 })),
    v('kunststofwit', romp(18.6, 22.6, 10.8, 6, { taps: 0.02 })),
    streep('donker', 0.8, 'M20.4 24.8 H27.6 M20.4 26.8 H25.6'),
    v('kunststofwit', bol(18.4, 9.6, 1.5)),
    v('kunststofwit', bol(29.4, 9.8, 1.1)),
  ],

  // Een drukvat op poten: bolle kop, een meter, een kraan, een gele band.
  gastank: [
    v('metaal', staaf(16, 31, 13.6, 39.8, 2.2)),
    v('metaal', staaf(32, 31, 34.4, 39.8, 2.2)),
    v('metaal', 'M14 14 Q14 6.4 24 6.4 Q34 6.4 34 14 L34 31.4 Q34 37.4 24 37.4 Q14 37.4 14 31.4 Z'),
    v('kunststof', plaat(14, 22.4, 20, 3.6, { zak: 0.4 })),
    streep('donker', 1, 'M16.4 23.4 L18 25.4 M20.4 23.4 L22 25.4 M24.4 23.4 L26 25.4 M28.4 23.4 L30 25.4'),
    v('kunststofwit', bol(28.4, 14.6, 3.4)),
    streep('vuur', 0.8, 'M28.4 14.6 L30.2 12.6'),
    v('koper', romp(22.2, 2.6, 3.6, 4, { taps: 0.04 })),
    v('koper', ovaal(24, 2.8, 4.2, 1.2)),
    vloer('donker', plaat(10, 39.4, 28, 2.6, { zak: 0.4 })),
  ],

  // Een wastafel van nu: een witte kom op een kastje en een kraan uit de
  // muur. Geen lampetkan, geen marmeren blad.
  wasbak: [
    v('spiegel', ovaal(24, 6.4, 9, 5), { glans: 1 }),
    vloer('kunststofwit', romp(10, 25.4, 28, 15.6, { taps: 0.01 })),
    streep('metaal', 0.8, 'M24 27.6 V39.4'),
    v('metaal', plaat(20, 29.6, 2.6, 1.6, { zak: 0.1 })),
    v('metaal', plaat(25.4, 29.6, 2.6, 1.6, { zak: 0.1 })),
    v('kunststofwit', plaat(8, 22, 32, 3.8, { zak: 0.4 })),
    v('kunststofwit', bak(24, 17.6, 20, 15, 5.4)),
    v('water', plaat(17.6, 18.6, 12.8, 1.6, { zak: 0.3 }), { glans: 1 }),
    v('metaal', staaf(24, 11.6, 24, 17.6, 1.8, { krimp: 0 })),
    v('metaal', staaf(24, 12.2, 27.8, 13.6, 1.6)),
  ],

  // Het opstapje van nu is van plastic, met twee treden en een handgreep.
  opstapkrukje: [
    vloer('kunststof', 'M10 40 L10 26.4 Q10 25.4 11 25.4 L23.6 25.4 L23.6 14.6 Q23.6 13.6 24.6 13.6 L37 13.6 Q38 13.6 38 14.6 L38 40 Q24 40.8 10 40 Z'),
    v('donker', plaat(9.4, 24.2, 15.6, 2.6, { zak: 0.3 })),
    v('donker', plaat(23, 12.4, 15.6, 2.6, { zak: 0.3 })),
    v('donker', romp(28, 18.4, 6, 3, { taps: 0 })),
    v('donker', 'M13.4 40 Q13.4 36.4 16.4 36.4 L32 36.4 Q35 36.4 35 40 Z'),
    streep('kunststof', 0.8, 'M12.6 30.6 H21 M26.4 25 H35.4 M26.4 30.6 H35.4'),
  ],

  // Een vakwerkmast met een schotel en een knipperlicht.
  antennemast: [
    v('metaal', staaf(18, 40, 22.4, 7, 2.2, { krimp: 0.2 })),
    v('metaal', staaf(30, 40, 25.6, 7, 2.2, { krimp: 0.2 })),
    streep('metaal', 0.9, 'M18.9 34 H29.1 M18.9 34 L28.2 28 M19.8 28 H28.2 M19.8 28 L27.4 22 M20.6 22 H27.4 M20.6 22 L26.5 16 M21.5 16 H26.5 M21.5 16 L25.6 10.4'),
    v('metaal', staaf(26.4, 17, 31, 17.4, 1.4)),
    v('kunststofwit', 'M29.4 11.6 Q36.8 9 40.6 15.8 Q41.8 21 37.6 23.4 Q34.2 18 29.4 11.6 Z'),
    v('metaal', staaf(35.4, 16.6, 31.4, 18.4, 1.2)),
    v('metaal', romp(22.4, 5.4, 3.2, 2.6, { taps: 0.04 })),
    v('vuur', bol(24, 4.2, 1.7), { glans: 1 }),
    vloer('donker', plaat(13, 39.4, 22, 3, { zak: 0.4 })),
  ],

  // Buizen op een stapel, met de kopse kanten naar je toe: dan zie je dat
  // het buizen zijn en geen boomstammen.
  buizenstapel: [
    v('metaal', ring(13.4, 34.2, 5.2, 1.6), { gat: true }),
    v('metaal', ring(24, 34.2, 5.2, 1.6), { gat: true }),
    v('metaal', ring(34.6, 34.2, 5.2, 1.6), { gat: true }),
    v('kunststof', ring(18.7, 25.2, 5.2, 1.6), { gat: true }),
    v('kunststof', ring(29.3, 25.2, 5.2, 1.6), { gat: true }),
    v('metaal', ring(24, 16.2, 5.2, 1.6), { gat: true }),
    v('donker', 'M5 39.6 L8 33.6 L8.6 39.6 Z'),
    v('donker', 'M43 39.6 L40 33.6 L39.4 39.6 Z'),
    vloer('donker', plaat(5, 39.4, 38, 2.6, { zak: 0.3 })),
  ],

  // Tegels op een pallet, met een spanband eromheen.
  tegelstapel: [
    v('hout', romp(8, 37.2, 5, 3.2, { taps: 0 })),
    v('hout', romp(21.5, 37.2, 5, 3.2, { taps: 0 })),
    v('hout', romp(35, 37.2, 5, 3.2, { taps: 0 })),
    v('hout', plaat(7, 34.8, 34, 2.6, { zak: 0.3 })),
    v('steen', plaat(8.6, 32, 30.8, 2.8, { zak: 0.2 })),
    v('steenkoel', plaat(8.6, 29.2, 30.8, 2.8, { zak: 0.2 })),
    v('steen', plaat(8.6, 26.4, 30.8, 2.8, { zak: 0.2 })),
    v('steenkoel', plaat(8.6, 23.6, 30.8, 2.8, { zak: 0.2 })),
    v('steen', plaat(8.6, 20.8, 30.8, 2.8, { zak: 0.2 })),
    v('steenkoel', plaat(8.6, 18, 30.8, 2.8, { zak: 0.2 })),
    streep('kunststof', 1.2, 'M15 17.8 V34.6 M33 17.8 V34.6'),
    vloer('hout', plaat(7, 39.6, 34, 2.4, { zak: 0.3 })),
  ],

  // Vier tuinstoelen van plastic in elkaar geschoven.
  stoelenstapel: [
    v('kunststofwit', staaf(15.6, 30, 12.6, 40, 2)),
    v('kunststofwit', staaf(30.4, 30, 33.4, 40, 2)),
    v('kunststofwit', staaf(30.6, 29, 32.4, 16.4, 2.6)),
    v('kunststofwit', plaat(13, 28, 19.6, 2.6, { zak: 0.5 })),
    v('kunststofwit', staaf(30.6, 25.4, 32.4, 12.8, 2.6)),
    v('kunststofwit', plaat(13, 24.6, 19.6, 2.6, { zak: 0.5 })),
    v('kunststofwit', staaf(30.6, 22, 32.4, 9.4, 2.6)),
    v('kunststofwit', plaat(13, 21.2, 19.6, 2.6, { zak: 0.5 })),
    v('kunststofwit', 'M29.4 18.4 L31 5.4 Q34 4.8 36 6.4 L33.8 18.8 Z'),
    v('kunststofwit', plaat(13, 17.8, 19.6, 2.6, { zak: 0.5 })),
    streep('kunststofwit', 0.8, 'M31.6 8.6 L34.4 9 M31.2 11.6 L34 12'),
    vloer('metaal', plaat(10, 39.6, 26, 2, { zak: 0.4 })),
  ],

  // Een drinkfontein op een zuil: een kom, een straaltje, een drukknop.
  drinkfontein: [
    v('metaal', zuilvorm(24, 18, 8, 10, 20)),
    v('kunststofblauw', plaat(19.6, 26, 8.8, 2.2, { zak: 0.2 })),
    v('kunststofblauw', bol(30.6, 21.6, 1.6)),
    v('metaal', bak(24, 12.6, 21, 14, 6)),
    v('water', plaat(16.6, 13.2, 14.8, 1.4, { zak: 0.4 }), { glans: 1 }),
    v('metaal', staaf(28.4, 14, 26.4, 10.4, 1.6)),
    streep('water', 1.1, 'M26 9.8 Q21.4 3.6 17.6 11.4'),
    v('metaal', plaat(17, 37.4, 14, 2.6, { zak: 0.3 })),
    vloer('steenkoel', ovaal(24, 40.6, 10.6, 2.4)),
  ],

  // Een kogelbarbecue op drie poten, met rook die onder het deksel uit kruipt.
  barbecue: [
    v('metaal', staaf(16, 27, 11.6, 39.6, 1.8)),
    v('metaal', staaf(32, 27, 36.4, 39.6, 1.8)),
    v('metaal', staaf(24, 29, 24, 39.4, 1.8)),
    v('donker', bak(24, 19.4, 25, 13, 10)),
    v('vuur', plaat(12.6, 17.8, 22.8, 1.4, { zak: 0.2 }), { glans: 1 }),
    v('donker', 'M11.6 17.6 Q11.6 6.6 24 6.6 Q36.4 6.6 36.4 17.6 Z'),
    v('metaal', plaat(20.6, 4.4, 6.8, 2, { zak: 0.2 })),
    streep('metaal', 0.9, 'M16 12 H19 M29 12 H32'),
    streep('papier', 1, 'M37.4 15.4 Q41 12 38.6 8.6 Q36.6 5.4 40 2.6'),
    v('donker', bol(11.6, 38.8, 1.8)),
    vloer('metaal', ovaal(24, 40.2, 12.6, 1.8)),
  ],

  // Een terrasverwarmer: een gasfles als voet, een paal, een gloeiende
  // kooi en een schotel erboven. Geen kampvuur.
  terrasheater: [
    vloer('metaal', zuilvorm(24, 30, 10, 11.4, 9)),
    v('metaal', zuilvorm(24, 13, 2.4, 3, 18)),
    v('vuur', romp(20.4, 8, 7.2, 7, { taps: 0.08 }), { glans: 1 }),
    streep('donker', 0.7, 'M22.2 8.4 V14.6 M24 8.2 V15 M25.8 8.4 V14.6'),
    v('metaal', kap(24, 1.6, 30, 6, { buik: 0.6 })),
    v('metaal', bol(24, 1.6, 1.2)),
    v('donker', plaat(19.6, 33.4, 8.8, 2.2, { zak: 0.2 })),
  ],

  // Een laadpaal: een witte zuil met een schermpje, een groen lichtje, de
  // bliksem en een kabel die in een lus naar beneden hangt.
  laadpaal: [
    vloer('kunststofwit', romp(16, 9, 16, 31, { taps: 0.03 })),
    v('stofgroen', plaat(15, 6.4, 18, 3.2, { zak: 0.3 })),
    v('scherm', romp(18.6, 11.6, 10.8, 7, { taps: 0.01 }), { glans: 1 }),
    v('kunststof', 'M24.8 20.4 L21.4 26.2 L24 26.2 L22.8 31 L26.8 24.6 L24.2 24.6 Z'),
    v('donker', bol(24, 34.2, 2.2)),
    v('water', bol(29.4, 15, 0.9), { glans: 1 }),
    streep('donker', 1.8, 'M31.6 28 Q41 30 39.2 36.4 Q38 40.6 32 39.4'),
    v('donker', romp(29.4, 37.6, 3.6, 3.4, { taps: 0.04 })),
  ],

  // Een onderhoudsrobot op rupsbanden, met een vizier en een sprietje.
  robot: [
    v('metaal', staaf(24, 6.6, 24, 3.4, 1)),
    v('vuur', bol(24, 2.8, 1.3), { glans: 1 }),
    v('metaal', staaf(15.4, 19.4, 10.4, 27, 2.6)),
    v('metaal', staaf(32.6, 19.4, 37.6, 27, 2.6)),
    v('kunststof', bol(10, 28, 1.8)),
    v('kunststof', bol(38, 28, 1.8)),
    v('metaal', zuilvorm(24, 15, 4, 4, 3)),
    v('kunststofwit', romp(15, 17, 18, 15, { taps: 0.06 })),
    v('neon', bol(24, 23, 2.2), { glans: 1 }),
    streep('donker', 0.8, 'M19 27.4 H29'),
    v('kunststofwit', romp(16.6, 6.4, 14.8, 9.4, { taps: 0.04 })),
    v('scherm', romp(18.2, 8.2, 11.6, 5.4, { taps: 0.02 }), { glans: 1 }),
    v('water', bol(21.6, 10.8, 1.1), { glans: 1 }),
    v('water', bol(26.4, 10.8, 1.1), { glans: 1 }),
    vloer('donker', rol(13.4, 32, 21.2, 7.6, { rond: 3.4 })),
    v('metaal', bol(16.4, 35.8, 2)),
    v('metaal', bol(24, 35.8, 2)),
    v('metaal', bol(31.6, 35.8, 2)),
  ],

  // Een pingpongtafel voor buiten: een blauw blad, een netje, een batje en
  // een balletje.
  pingpongtafel: [
    v('metaal', staaf(10, 24, 9, 39.6, 2.2)),
    v('metaal', staaf(38, 24, 39, 39.6, 2.2)),
    v('metaal', staaf(10, 31, 38, 31, 1.6)),
    v('kunststofblauw', plaat(4, 20, 40, 4, { zak: 0.4 })),
    streep('kunststofwit', 0.9, 'M5.4 20.6 H42.6'),
    v('donker', romp(23, 12.6, 2, 7.6, { taps: 0 })),
    streep('kunststofwit', 0.6, 'M23.2 15 H24.8 M23.2 17.4 H24.8'),
    v('kunststofroze', ovaal(11.4, 15.6, 3.2, 2.8)),
    v('hout', staaf(13.6, 17.4, 15.4, 19.6, 1.4)),
    v('kunststofwit', bol(33, 12.6, 1.3)),
    vloer('steenkoel', plaat(6, 39.4, 36, 2.6, { zak: 0.3 })),
  ],

  // Een zitzak: een zak vol bolletjes met een kuil waar je in zakt.
  zitzak: [
    vloer('stof', 'M10 40 Q5.4 31 11 22.6 Q16.4 14.4 25 15 Q34.6 15.4 38 23.6 Q42.6 32.6 38.4 40 Q24 42 10 40 Z'),
    v('stof', 'M13.4 28.4 Q24 34.4 34.6 27.4 Q30.4 22.4 24 22.6 Q17.4 22.6 13.4 28.4 Z'),
    streep('stof', 0.9, 'M25 15.4 Q22 20 23.6 22.6 M10.8 33 Q16 36.4 22 35.4'),
    v('papier', romp(31.4, 33, 4, 3, { taps: 0.02 })),
  ],

  // Een witte kast met glazen deuren en flesjes erachter. Geen eiken
  // kabinet met laatjes vol kruiden.
  glaskast: [
    vloer('kunststofwit', romp(10, 5, 28, 36, { taps: 0.01 })),
    v('glas', romp(12.4, 7.4, 11, 20, { taps: 0.004 }), { glans: 0.6 }),
    v('glas', romp(24.6, 7.4, 11, 20, { taps: 0.004 }), { glans: 0.6 }),
    v('metaal', plaat(12.4, 16.6, 23.2, 1.2, { zak: 0.2 })),
    v('water', kruik(15.4, 9.6, 1.8, 1.6, 11.8, 4, 4.6)),
    v('kunststofroze', kruik(20, 10.2, 1.6, 1.4, 12.2, 3.4, 4.2)),
    v('stofgroen', kruik(28, 9.4, 2, 1.6, 11.6, 4.4, 4.8)),
    v('kunststof', romp(31.4, 11.6, 3, 4.8, { taps: 0.02 })),
    v('kunststofwit', romp(14, 19.6, 5, 6.4, { taps: 0.02 })),
    v('water', kruik(23.6, 18.8, 1.8, 1.6, 21, 4.4, 5)),
    v('kunststofroze', romp(28.6, 20, 5, 6, { taps: 0.02 })),
    streep('kunststofwit', 0.8, 'M14 25.6 L21.6 9.6 M26.6 25.6 L33.4 11'),
    v('kunststofwit', romp(12.4, 29.4, 11, 9.6, { taps: 0.004 })),
    v('kunststofwit', romp(24.6, 29.4, 11, 9.6, { taps: 0.004 })),
    v('metaal', plaat(20.6, 31.4, 1.8, 3, { zak: 0 })),
    v('metaal', plaat(25.6, 31.4, 1.8, 3, { zak: 0 })),
  ],

  // Een zuurkast: een kast met een glazen schuifraam en een afzuigbuis
  // erboven. Het laboratorium van nu kookt niet in een koperen ketel.
  zuurkast: [
    v('metaal', zuilvorm(31, 1.8, 5, 5, 7)),
    v('kunststofwit', romp(6, 8, 36, 17, { taps: 0.01 })),
    v('donker', romp(8.4, 10.4, 31.2, 12.6, { taps: 0.004 })),
    v('stofgroen', kruik(16, 12.6, 2, 1.6, 15.6, 6, 6.2), { glans: 1 }),
    v('metaal', staaf(22, 22.6, 22, 13, 1)),
    v('water', kruik(28, 14.6, 1.6, 1.4, 17, 4.4, 5), { glans: 1 }),
    v('glas', romp(8.4, 10.4, 31.2, 7, { taps: 0.004 }), { glans: 0.7 }),
    v('metaal', plaat(9.4, 16.6, 29.2, 1.6, { zak: 0.2 })),
    v('donker', plaat(5, 24.4, 38, 2.8, { zak: 0.4 })),
    vloer('kunststofwit', romp(6, 27, 36, 14, { taps: 0.01 })),
    streep('metaal', 0.8, 'M24 29 V39.4'),
    v('kunststof', 'M14.4 30.4 L17.6 36 L11.2 36 Z'),
    v('donker', plaat(31, 31.4, 5, 1.6, { zak: 0.1 })),
  ],

  // Een autoclaaf: een witte doos met een ronde deur, een display en een
  // hendel. Hij steriliseert met stoom.
  autoclaaf: [
    vloer('kunststofwit', romp(7, 10, 34, 31, { taps: 0.01 })),
    v('glas', bol(20, 26, 7.4), { glans: 1 }),
    v('metaal', ring(20, 26, 9.4, 2.2), { gat: true }),
    v('metaal', staaf(29.6, 26, 33.4, 26, 2.2)),
    v('scherm', romp(29.4, 13, 8.6, 5, { taps: 0.01 }), { glans: 1 }),
    streep('water', 0.9, 'M31 15.6 H35.8'),
    v('kunststof', bol(31.4, 21.4, 1.2)),
    v('stofgroen', bol(35.4, 21.4, 1.2), { glans: 1 }),
    streep('kunststofwit', 1, 'M15 3.4 Q13 6 15.4 8.4 M20 2.4 Q18 5.4 20.4 8.4'),
    v('metaal', plaat(6, 8, 36, 2.6, { zak: 0.3 })),
  ],

  // Een slijpmachine op een zuil: twee schijven onder een kap, en vonken.
  slijpmachine: [
    v('metaal', zuilvorm(24, 22, 5, 7, 16)),
    v('steenkoel', bol(12, 16, 5)),
    v('steenkoel', bol(36, 16, 5)),
    v('metaal', 'M6.4 16.4 Q6.4 9.4 12 9.4 Q17.6 9.4 17.6 16.4 Z'),
    v('metaal', 'M30.4 16.4 Q30.4 9.4 36 9.4 Q41.6 9.4 41.6 16.4 Z'),
    v('kunststofblauw', romp(16.6, 10.6, 14.8, 10.6, { taps: 0.03 })),
    v('donker', plaat(17, 20.4, 14, 2, { zak: 0.2 })),
    v('vuur', bol(27.6, 14, 1), { glans: 1 }),
    streep('vuur', 0.9, 'M9.6 21.4 L5.4 27 M11.6 22 L9.6 29.4 M13.8 21.6 L15.2 27.4'),
    v('metaal', plaat(16.4, 37.6, 15.2, 2.4, { zak: 0.3 })),
    vloer('donker', ovaal(24, 40.6, 11, 2.2)),
  ],

  // Een microscoop van nu: wit gegoten, met een lampje onder de tafel.
  microscoop: [
    v('kunststofwit', 'M28.4 34.6 Q35 26 31.6 16 Q29.6 10.4 25 8.6 L23.2 11.8 Q26.8 13.8 27.6 18 Q29.4 26.4 23.6 34.6 Z'),
    v('metaal', staaf(22.6, 7, 17.4, 20.6, 4.6, { krimp: 0.1 })),
    v('donker', staaf(23.6, 3, 22.2, 8, 3.2, { krimp: 0 })),
    v('metaal', romp(15.6, 19.6, 3.4, 3.4, { taps: 0.1 })),
    v('donker', plaat(11.4, 24, 18.6, 2.6, { zak: 0.2 })),
    v('glas', plaat(14.6, 22.8, 10, 1.4, { zak: 0 }), { glans: 1 }),
    v('donker', bol(30.4, 26.4, 2.4)),
    v('water', bol(19.4, 29.4, 1.6), { glans: 1 }),
    vloer('kunststofwit', romp(11.6, 34.4, 23, 6, { taps: 0.06 })),
  ],

  // Een staande fietspomp met een drukmeter en een slang.
  fietspomp: [
    v('donker', staaf(14, 7.6, 34, 7.6, 2.8, { krimp: 0 })),
    v('metaal', staaf(24, 8.6, 24, 13, 1.4, { krimp: 0 })),
    v('kunststofroze', zuilvorm(24, 12, 5, 5.6, 25)),
    v('kunststofwit', bol(24, 30.4, 3.4)),
    streep('vuur', 0.8, 'M24 30.4 L25.8 28.6'),
    streep('donker', 1.5, 'M26.8 33.6 Q37 35 36 25 Q35 16.4 30.4 14.6'),
    v('donker', romp(28.6, 12.6, 3.2, 3.4, { taps: 0.04 })),
    v('donker', plaat(14, 36.6, 20, 2, { zak: 0.2 })),
    vloer('donker', plaat(12.6, 38.6, 22.8, 2.4, { zak: 0.3 })),
  ],

  // Een radarscherm in een console: ringen, een veeg licht en twee stipjes.
  radar: [
    v('donker', romp(9, 24, 30, 15.6, { taps: 0.04 })),
    v('donker', bol(24, 13.6, 10)),
    v('scherm', bol(24, 13.6, 8.2), { glans: 1 }),
    streep('water', 0.6, 'M19 13.6 a5 5 0 0 1 10 0 a5 5 0 0 1 -10 0 M21.4 13.6 a2.6 2.6 0 0 1 5.2 0 a2.6 2.6 0 0 1 -5.2 0 M16 13.6 H32 M24 5.6 V21.6'),
    streep('stofgroen', 1.3, 'M24 13.6 L29.6 7.8'),
    v('vuur', bol(28.6, 16.4, 1), { glans: 1 }),
    v('kunststof', bol(19.4, 9.6, 0.9), { glans: 1 }),
    streep('metaal', 0.8, 'M13 29 H22 M13 32 H19 M26 29 H35'),
    v('stofgroen', bol(30.6, 32.6, 1.2), { glans: 1 }),
    v('vuur', bol(34.4, 32.6, 1.2), { glans: 1 }),
    vloer('donker', plaat(8, 39.2, 32, 2.8, { zak: 0.4 })),
  ],

  // Een linnenkar: een zak aan een frame op wieltjes, schone handdoeken
  // erbovenop.
  linnenkar: [
    v('metaal', staaf(10.4, 9, 10.4, 37.6, 2, { krimp: 0 })),
    v('metaal', staaf(37.6, 9, 37.6, 37.6, 2, { krimp: 0 })),
    v('stofblauw', doek(11.6, 10.6, 24.8, 22, { golf: 1.6 })),
    v('metaal', plaat(9, 8.6, 30, 2.2, { zak: 0.4 })),
    v('papier', romp(12.4, 3.8, 11, 4.8, { taps: 0.02 })),
    v('kunststofwit', romp(25, 4.8, 10.4, 3.8, { taps: 0.02 })),
    v('stof', plaat(12.8, 2.4, 10.2, 1.8, { zak: 0.2 })),
    vloer('metaal', plaat(9, 35.6, 30, 2.2, { zak: 0.3 })),
    v('donker', bol(11.6, 39.6, 2.2)),
    v('donker', bol(36.4, 39.6, 2.2)),
  ],

  // Een informatiezuil met een aanraakscherm vol tegeltjes en een i.
  infozuil: [
    v('kunststofwit', romp(16, 5.6, 16, 33, { taps: 0.02 })),
    v('scherm', romp(18.2, 8.2, 11.6, 13.4, { taps: 0.004 }), { glans: 1 }),
    v('kunststof', romp(19.6, 10, 3.6, 3.4, { taps: 0 })),
    v('kunststofroze', romp(24.4, 10, 3.6, 3.4, { taps: 0 })),
    v('stofgroen', romp(19.6, 14.6, 3.6, 3.4, { taps: 0 })),
    v('kunststofwit', romp(24.4, 14.6, 3.6, 3.4, { taps: 0 })),
    v('kunststofblauw', bol(24, 28.6, 2.8)),
    streep('kunststofwit', 1, 'M24 27.6 V30.4'),
    vloer('donker', plaat(13, 38.4, 22, 2.8, { zak: 0.4 })),
  ],

  // Een basketbalpaal: een bord met een vierkantje, een ring met netje, en
  // de bal eronder.
  basketbalpaal: [
    v('metaal', zuilvorm(13, 9, 2.6, 3.6, 29)),
    v('metaal', staaf(13, 10, 21, 10, 2)),
    v('kunststofwit', romp(20, 3, 21, 14, { taps: 0.004 })),
    streep('vuur', 1, 'M26.4 13.4 V8.4 H34.6 V13.4'),
    v('vuur', plaat(25.4, 16.4, 10, 1.8, { zak: 0.4 })),
    streep('kunststofwit', 0.7, 'M26 18.2 L27.6 24 M29 18.2 L29.6 24 M32 18.2 L31.4 24 M35 18.2 L33.4 24 M26.6 21 H34.4 M27.4 24 H33.4'),
    v('kunststof', bol(33.4, 35, 3.6)),
    streep('donker', 0.6, 'M29.8 35 H37 M33.4 31.4 Q31 35 33.4 38.6'),
    v('metaal', plaat(7.6, 37, 11, 2.6, { zak: 0.3 })),
    vloer('steenkoel', ovaal(13.2, 40.4, 8.4, 2.2)),
  ],

  // Een waterkoeler: een blauwe fles ondersteboven op een wit kastje, een
  // koude en een warme kraan.
  waterkoeler: [
    v('water', zuilvorm(24, 14.4, 5, 5, 6), { glans: 1 }),
    v('water', 'M18.4 15 Q15.6 15 15.6 11.6 L15.6 6.4 Q15.6 2.4 24 2.4 Q32.4 2.4 32.4 6.4 L32.4 11.6 Q32.4 15 29.6 15 Z', { glans: 1 }),
    streep('kunststofwit', 0.8, 'M16.4 6.4 Q24 7.6 31.6 6.4 M16.4 10.4 Q24 11.6 31.6 10.4'),
    vloer('kunststofwit', romp(15, 19.6, 18, 21.4, { taps: 0.02 })),
    v('kunststofblauw', bol(20.4, 24.4, 1.5)),
    v('stof', bol(27.6, 24.4, 1.5)),
    v('donker', romp(17.4, 27.4, 13.2, 6, { taps: 0.01 })),
    v('kunststofwit', bak(22, 29, 3.6, 2.8, 3.4)),
    v('metaal', plaat(17.4, 33, 13.2, 1.4, { zak: 0.1 })),
  ],

  // Een handdoekrek met drie handdoeken eroverheen.
  handdoekrek: [
    v('metaal', staaf(10, 8, 10, 39.6, 2, { krimp: 0 })),
    v('metaal', staaf(38, 8, 38, 39.6, 2, { krimp: 0 })),
    v('stofblauw', doek(12, 9.6, 8.6, 22, { golf: 1.2 })),
    v('stof', doek(21.2, 9.6, 7.6, 17, { golf: 1.2 })),
    v('stofgroen', doek(29.4, 9.6, 7, 24, { golf: 1.2 })),
    streep('papier', 0.9, 'M12.4 26 H20.2 M21.6 22 H28.4 M29.8 29 H36'),
    v('metaal', plaat(8.6, 8.2, 30.8, 2.2, { zak: 0.3 })),
    vloer('metaal', plaat(6.6, 39.4, 34.8, 2.4, { zak: 0.4 })),
  ],

  // Een wit kastje met een la en een lampje erop. Het nachtkastje uit de
  // basisset heeft een kaars, en een kaars hoort niet naast een
  // ziekenhuisbed of in een kantoor.
  kastje: [
    vloer('kunststofwit', romp(13, 22, 22, 18.6, { taps: 0.01 })),
    v('kunststofwit', plaat(11.6, 19.6, 24.8, 3, { zak: 0.3 })),
    v('kunststofwit', romp(15, 24.4, 18, 5.6, { taps: 0.004 })),
    v('metaal', plaat(21, 26.4, 6, 1.4, { zak: 0.1 })),
    v('kunststofwit', romp(15, 31.6, 18, 7, { taps: 0.004 })),
    v('metaal', bol(30.4, 35, 1)),
    v('metaal', zuilvorm(19, 12.6, 1.4, 2, 7)),
    v('metaal', ovaal(19, 19.4, 3.6, 1)),
    v('kunststof', 'M14.4 13.4 Q14.4 8.2 19 8.2 Q23.6 8.2 23.6 13.4 Z', { glans: 1 }),
    v('donker', romp(26, 17.2, 6.4, 2.4, { taps: 0.02 })),
    v('scherm', romp(26.8, 17.6, 4.8, 1.2, { taps: 0 }), { glans: 1 }),
  ],

  // Een scanner: een grote witte ring met een ligbank erdoorheen.
  scanner: [
    vloer('kunststofwit', romp(8, 31, 24, 9.6, { taps: 0.02 })),
    v('kunststofwit', ring(20, 19.4, 13.6, 5.2), { gat: true }),
    v('kunststofblauw', ring(20, 19.4, 8.8, 1.4), { gat: true }),
    streep('water', 1.1, 'M10 10.6 Q20 3.6 30 10.6'),
    v('kunststofwit', romp(31, 27.6, 9, 12, { taps: 0.04 })),
    v('kunststofwit', plaat(13, 24.4, 33, 3.4, { zak: 0.4 })),
    v('stofblauw', plaat(16, 22.6, 26, 2, { zak: 0.3 })),
    v('scherm', romp(23, 33, 6, 3.6, { taps: 0.01 }), { glans: 1 }),
  ],

  // Een kopieerapparaat: lades met papier, een klep, een paneeltje.
  kopieerapparaat: [
    vloer('kunststofwit', romp(8, 16, 32, 25, { taps: 0.01 })),
    v('donker', plaat(7, 12.4, 34, 3.6, { zak: 0.3 })),
    v('donker', romp(28.4, 16.6, 10, 4.6, { taps: 0.02 })),
    v('scherm', romp(29.6, 17.4, 5, 2.8, { taps: 0 }), { glans: 1 }),
    v('stofgroen', bol(36.4, 18.8, 0.9), { glans: 1 }),
    v('donker', plaat(10, 21.4, 16, 1.6, { zak: 0.2 })),
    v('papier', romp(11.4, 18.6, 13, 2.8, { taps: 0.01 })),
    v('kunststofwit', romp(10, 25.6, 28, 5.4, { taps: 0.004 })),
    v('kunststofwit', romp(10, 32.4, 28, 5.4, { taps: 0.004 })),
    v('metaal', plaat(20, 27.4, 8, 1.4, { zak: 0.1 })),
    v('metaal', plaat(20, 34.2, 8, 1.4, { zak: 0.1 })),
  ],

  // ============================================ Sterrenschip Zwaluw
  //
  // Een schip dat reist, geen station dat hangt. Vijf stukken die het schip
  // van zichzelf heeft, en vier die in de gedeelde moderne set horen
  // (projector, gamestoel, speaker, spelcomputer): een ontspanningsdek op
  // een sterrenschip ziet er niet anders uit dan een woonkamer van nu.

  // De stoel van de piloot: hoge rug, gordels, twee stuurknuppels.
  stuurstoel: [
    v('metaal', zuilvorm(24, 30, 4, 5.4, 8)),
    v('donker', romp(15, 5, 18, 21, { taps: 0.1 })),
    v('donker', romp(18.6, 2.4, 10.8, 4.4, { taps: 0.04 })),
    streep('neon', 1.1, 'M17.6 7.4 V23.6 M30.4 7.4 V23.6'),
    streep('kunststof', 1, 'M19.4 8.4 L28.4 22 M28.6 8.4 L19.6 22'),
    v('donker', kussen(12.6, 23.6, 22.8, 6.4)),
    v('metaal', plaat(8.6, 22.4, 8.4, 2.4, { zak: 0.3 })),
    v('metaal', plaat(31, 22.4, 8.4, 2.4, { zak: 0.3 })),
    v('donker', staaf(12.2, 22.6, 12.8, 16.6, 1.8)),
    v('donker', staaf(35.8, 22.6, 35.2, 16.6, 1.8)),
    v('vuur', bol(12.8, 16, 1.7), { glans: 1 }),
    v('water', bol(35.2, 16, 1.7), { glans: 1 }),
    vloer('metaal', ovaal(24, 40, 11.4, 2.4)),
  ],

  // Een hologramtafel: een schijf die licht omhoog werpt, en daarboven
  // draait een planeet met een ring.
  hologram: [
    v('metaal', romp(14, 30, 20, 9.6, { taps: -0.12 })),
    v('donker', ovaal(24, 29.4, 13, 3)),
    v('water', ovaal(24, 29, 9, 1.8), { glans: 1 }),
    streep('water', 0.7, 'M16.4 28.4 L19.6 15 M31.6 28.4 L28.4 15 M24 28 V22'),
    v('scherm', bol(24, 13.6, 7), { glans: 1 }),
    streep('water', 0.6, 'M17.4 12.6 Q24 15.4 30.6 12.6 M24 6.8 Q19.6 13.6 24 20.4'),
    streep('neon', 1.2, 'M13.6 16.6 Q24 21 34.4 11.4'),
    v('neon', bol(34, 6.4, 1.7), { glans: 1 }),
    vloer('metaal', plaat(12, 39.2, 24, 2.8, { zak: 0.4 })),
  ],

  // De energiekern: een glazen buis met een gloeiende kern en een
  // bliksemstraal erin, tussen twee stalen kappen.
  energiekern: [
    v('metaal', staaf(13.4, 34.4, 6.6, 30, 2.4)),
    v('metaal', staaf(34.6, 34.4, 41.4, 30, 2.4)),
    v('neon', romp(16.4, 9, 15.2, 23.4, { taps: 0 }), { glans: 1 }),
    v('water', romp(21.2, 10, 5.6, 21.4, { taps: 0 }), { glans: 1 }),
    streep('kunststofwit', 1, 'M24 11 L21.8 15.4 L26 18.6 L22 22.4 L26 26 L24 30'),
    v('metaal', plaat(14.4, 15, 19.2, 2.2, { zak: 0.3 })),
    v('metaal', plaat(14.4, 24.4, 19.2, 2.2, { zak: 0.3 })),
    v('metaal', romp(14, 3, 20, 6.4, { taps: 0.08 })),
    v('vuur', bol(24, 5.8, 1.2), { glans: 1 }),
    vloer('metaal', romp(12.6, 32, 22.8, 8.6, { taps: -0.06 })),
  ],

  // Een vrachtcontainer van nu: gegoten, met hoekstukken, een lichtstrip en
  // een streepjescode. Een kleinere kist erbovenop.
  vrachtcontainer: [
    vloer('kunststof', romp(7, 17, 34, 24, { taps: 0.01 })),
    streep('donker', 1, 'M14 19 V39 M34 19 V39'),
    v('water', plaat(9, 21, 30, 1.6, { zak: 0.2 }), { glans: 1 }),
    v('kunststofwit', romp(17, 27, 13, 7.4, { taps: 0.01 })),
    streep('donker', 0.7, 'M18.6 28.6 V32.6 M19.8 28.6 V32.6 M21.6 28.6 V32.6 M22.6 28.6 V32.6 M24.4 28.6 V32.6 M26 28.6 V32.6 M27.6 28.6 V32.6'),
    v('donker', romp(6.4, 16, 4, 4, { taps: 0 })),
    v('donker', romp(37.6, 16, 4, 4, { taps: 0 })),
    v('kunststofblauw', romp(11, 7.6, 19, 9.4, { taps: 0.02 })),
    v('donker', plaat(17, 9.4, 7, 1.6, { zak: 0.1 })),
    v('neon', bol(27, 11.4, 0.9), { glans: 1 }),
  ],

  // Een voedselprinter: een witte kast met een raam, en daarachter wordt
  // laag voor laag een roze taart geprint.
  voedselprinter: [
    vloer('kunststofwit', romp(8, 7, 32, 34, { taps: 0.01 })),
    v('glas', romp(11, 11, 26, 19, { taps: 0.004 }), { glans: 0.6 }),
    v('metaal', plaat(13, 13, 22, 2.2, { zak: 0.2 })),
    v('donker', romp(23, 15, 2.4, 3.4, { taps: 0.1 })),
    v('kunststofroze', bak(24, 21.4, 11, 9, 6.4)),
    streep('kunststofwit', 0.8, 'M19.6 23.6 H28.4 M20 26 H28'),
    v('donker', plaat(13, 28.4, 22, 1.6, { zak: 0.2 })),
    v('scherm', romp(26, 32.4, 10, 5, { taps: 0.01 }), { glans: 1 }),
    v('stofgroen', bol(14.6, 34.8, 1.4), { glans: 1 }),
    v('kunststof', bol(19, 34.8, 1.4)),
  ],

  // Een projector op een statief, met de lichtbundel ervoor.
  projector: [
    v('metaal', staaf(23, 22, 13.6, 39.6, 1.8)),
    v('metaal', staaf(25, 22, 34.4, 39.6, 1.8)),
    v('metaal', staaf(24, 22, 24, 39.6, 1.8)),
    v('kunststofwit', romp(11, 13, 21, 9.6, { taps: 0.02 })),
    streep('donker', 0.7, 'M13.4 16 H20 M13.4 18.2 H20'),
    v('stofgroen', bol(16, 20.2, 0.8), { glans: 1 }),
    v('donker', ring(29.6, 17.8, 3.8, 1.2), { gat: true }),
    v('glas', bol(29.6, 17.8, 2.6), { glans: 1 }),
    streep('kunststof', 0.8, 'M33.6 16 L46 9.6 M33.6 19.6 L46 26 M33.8 17.8 H46'),
    vloer('donker', ovaal(24, 40.6, 12, 2)),
  ],

  // Een gamestoel: hoog, zwart en roze, met een kussen in de nek.
  gamestoel: [
    v('donker', romp(14.6, 3, 18.8, 23, { taps: 0.12 })),
    v('kunststofroze', romp(19.6, 5.6, 8.8, 18, { taps: 0.06 })),
    v('kunststofroze', kussen(18.6, 6, 10.8, 4.4)),
    v('donker', kussen(12, 24.4, 24, 6.2)),
    v('kunststofroze', plaat(14, 25.6, 20, 1.6, { zak: 0.4 })),
    v('metaal', staaf(12, 25, 12, 19.4, 2)),
    v('metaal', staaf(36, 25, 36, 19.4, 2)),
    v('donker', plaat(9.4, 18.4, 6, 2.2, { zak: 0.2 })),
    v('donker', plaat(32.6, 18.4, 6, 2.2, { zak: 0.2 })),
    v('metaal', staaf(24, 30.6, 24, 37, 2.6)),
    v('metaal', staaf(13, 39.4, 35, 39.4, 2.2)),
    v('donker', bol(13, 40.6, 1.6)),
    v('donker', bol(35, 40.6, 1.6)),
    vloer('metaal', ovaal(24, 41.4, 13, 2.2)),
  ],

  // Een speakertoren met een ledstrip en noten die eruit dansen.
  luidspreker: [
    vloer('donker', romp(14, 5, 19, 36, { taps: 0.02 })),
    streep('neon', 1, 'M15.8 7.4 V38.4'),
    v('metaal', bol(24, 9.4, 1.9)),
    v('metaal', ring(24, 18, 4.8, 1.1), { gat: true }),
    v('donker', bol(24, 18, 3.6)),
    v('metaal', ring(24, 30, 6.6, 1.4), { gat: true }),
    v('donker', bol(24, 30, 5.2)),
    v('metaal', bol(24, 30, 1.6)),
    v('kunststof', bol(37.2, 11.6, 1.6)),
    streep('kunststof', 0.9, 'M38.6 11.4 V5 L42.4 4 V8.6'),
    v('kunststof', bol(41, 8.8, 1.4)),
  ],

  // Een tv-meubel met een spelcomputer, een controller en twee spellen.
  spelcomputer: [
    vloer('kunststofwit', romp(5, 27, 38, 14, { taps: 0.01 })),
    streep('donker', 0.8, 'M24 29 V39'),
    v('metaal', plaat(18, 33, 4, 1.2, { zak: 0.1 })),
    v('metaal', plaat(26, 33, 4, 1.2, { zak: 0.1 })),
    v('donker', romp(9, 20.4, 15, 6.6, { taps: 0.02 })),
    v('water', plaat(10.6, 24, 11.8, 1, { zak: 0.1 }), { glans: 1 }),
    v('kunststofroze', 'M27.4 24.6 Q27.4 21.4 30.6 21.4 L36.8 21.4 Q40 21.4 40 24.6 Q40 27.6 37.8 27.6 Q36 27.6 35.4 25.8 L32 25.8 Q31.4 27.6 29.6 27.6 Q27.4 27.6 27.4 24.6 Z'),
    v('donker', bol(31, 23.6, 1)),
    v('kunststofwit', bol(36.4, 23.2, 0.8)),
    v('kunststofwit', bol(37.6, 24.6, 0.8)),
    v('kunststofblauw', romp(7.4, 15.6, 9, 4.8, { taps: 0.01 })),
    v('kunststof', romp(9, 11.6, 7.4, 4, { taps: 0.01 })),
  ],

  // ======================================================== Hoogstad
  //
  // Een stad van nu bij avond: metro, skatepark, wasserette en een flat
  // met een loungebank. De slimme koelkast, de loungebank en de ledlamp
  // horen ook bij de gedeelde moderne set.

  // Een toegangspoortje in de metro: twee zuilen, twee glazen klepjes en
  // een kaartlezer met een groen lichtje.
  poortje: [
    v('metaal', romp(5, 17, 10, 23.4, { taps: 0.02 })),
    v('metaal', romp(33, 17, 10, 23.4, { taps: 0.02 })),
    v('glas', 'M15 21.4 L23 23.6 L23 31.6 L15 33.8 Z', { glans: 1 }),
    v('glas', 'M33 21.4 L25 23.6 L25 31.6 L33 33.8 Z', { glans: 1 }),
    v('donker', romp(7, 13.4, 6, 4.4, { taps: 0.04 })),
    v('stofgroen', bol(10, 15.4, 1.1), { glans: 1 }),
    v('donker', romp(35, 13.4, 6, 4.4, { taps: 0.04 })),
    v('stof', bol(38, 15.4, 1.1), { glans: 1 }),
    streep('water', 1, 'M7 24 V37 M41 24 V37'),
    vloer('donker', plaat(3.6, 39.6, 40.8, 2.6, { zak: 0.3 })),
  ],

  // Een skateramp: een kwartpijp met een stalen rand, een tag erop en een
  // skateboard aan de voet.
  skateramp: [
    vloer('hout', 'M5 40 L5 35.4 Q22 35.4 29 20 Q32 13 32 8 L41 8 L41 40 Z'),
    streep('houtdonker', 0.9, 'M12 40 V35.6 M20 40 V32.6 M27 40 V24 M34 40 V9'),
    v('metaal', staaf(31.4, 7.6, 41.6, 7.6, 2.2, { krimp: 0 })),
    streep('kunststofroze', 1.3, 'M33.6 19 q2 -3 4 0 q-2 3 2 4 M34.4 27 h4'),
    streep('donker', 1.4, 'M8 36.4 Q14 38 20 36.4'),
    v('kunststof', bol(10, 38.6, 1.3)),
    v('kunststof', bol(18, 38.6, 1.3)),
  ],

  // Een deelscooter: een plankje, twee wielen, een stuur met een schermpje.
  deelscooter: [
    v('stofgroen', staaf(33.4, 34.6, 30, 8.4, 2.4)),
    v('donker', staaf(25.6, 8.4, 35.4, 8.4, 2, { krimp: 0 })),
    v('scherm', bol(30.4, 9.6, 1.4), { glans: 1 }),
    v('kunststofwit', bol(31.4, 14.4, 1.2), { glans: 1 }),
    v('kunststofwit', romp(29.6, 18.4, 3.6, 5.2, { taps: 0.04 })),
    v('stofgroen', plaat(9.4, 33.4, 26, 3, { zak: 0.3 })),
    v('donker', bol(11.6, 38.2, 3.4)),
    v('metaal', bol(11.6, 38.2, 1.3)),
    v('donker', bol(34.6, 38.2, 3.4)),
    v('metaal', bol(34.6, 38.2, 1.3)),
    vloer('donker', ovaal(23, 41.6, 15, 1.4)),
  ],

  // Een slimme koelkast: twee deuren, een scherm in de linker en een
  // waterkraantje in de rechter.
  slimmekoelkast: [
    vloer('metaal', romp(8.6, 4, 30.8, 37, { taps: 0.01 })),
    streep('donker', 0.9, 'M24 6 V39'),
    v('metaal', staaf(21.4, 10, 21.4, 22, 1.6, { krimp: 0 })),
    v('metaal', staaf(26.6, 10, 26.6, 22, 1.6, { krimp: 0 })),
    v('scherm', romp(11.4, 9, 8.6, 12, { taps: 0.004 }), { glans: 1 }),
    streep('kunststofwit', 0.8, 'M13 12.4 H18.4 M13 15 H17 M13 17.6 H18'),
    v('donker', romp(28.6, 12, 7.6, 9, { taps: 0.01 })),
    v('water', bol(32.4, 15.4, 1.3), { glans: 1 }),
    v('stofgroen', bol(36.4, 7.4, 0.8), { glans: 1 }),
  ],

  // Een wasmachine: een strookje knoppen bovenaan en een ronde deur met
  // was die ronddraait.
  wasmachine: [
    vloer('kunststofwit', romp(9, 7, 30, 34, { taps: 0.01 })),
    v('kunststofwit', plaat(9, 7, 30, 6, { zak: 0.2 })),
    v('scherm', romp(14, 8.6, 10, 3.4, { taps: 0 }), { glans: 1 }),
    v('metaal', bol(32.4, 10.2, 2.2)),
    v('water', bol(24, 27, 7.4), { glans: 1 }),
    v('kunststofroze', 'M17.6 30.6 Q18 26 22.4 26.4 Q25.4 27 24.6 31.4 Q21 33.4 17.6 30.6 Z'),
    v('kunststof', 'M24.4 24.4 Q27.4 21.6 30 24.2 Q31 27.4 27.6 28.2 Q24.6 27.6 24.4 24.4 Z'),
    v('kunststofwit', bol(28.4, 31, 0.9)),
    v('metaal', ring(24, 27, 9.4, 2.2), { gat: true }),
  ],

  // Een loungebank: laag en breed, met grote kussens en een roze kussen
  // in de hoek.
  loungebank: [
    v('stofgroen', kussen(6, 14.6, 17.4, 12)),
    v('stofgroen', kussen(24.6, 14.6, 17.4, 12)),
    v('kunststofroze', kussen(31, 17, 8.4, 7.4)),
    vloer('stofgroen', romp(4, 26, 40, 10, { taps: 0.01 })),
    v('stofgroen', kussen(7, 23, 17, 5.4)),
    v('stofgroen', kussen(24, 23, 17, 5.4)),
    v('stofgroen', romp(2.4, 19, 5.4, 17, { taps: 0.04 })),
    v('stofgroen', romp(40.2, 19, 5.4, 17, { taps: 0.04 })),
    v('metaal', staaf(8, 36, 7, 40.4, 1.4)),
    v('metaal', staaf(40, 36, 41, 40.4, 1.4)),
  ],

  // Een booglamp: een zware voet, een boog en een witte kap met een ledje.
  ledlamp: [
    streep('metaal', 2.2, 'M13.6 38.6 Q12.4 6 33.6 7.4'),
    v('kunststofwit', kap(34, 6.4, 11, 5.4)),
    v('kunststof', ovaal(34, 12, 3.4, 1.2), { glans: 1 }),
    streep('kunststof', 0.7, 'M31 13.6 L28 22 M34 13.6 V23 M37 13.6 L40 22'),
    v('metaal', zuilvorm(13.6, 35.6, 3, 4, 3.6)),
    vloer('donker', ovaal(13.6, 40.4, 7.4, 2)),
  ],

  // ============================================= Escaperoom Klokslag
  //
  // Een escaperoom is een gebouw van nu waarin alles een puzzel is. De
  // spiegels zijn panelen met een ledrand, geen vergulde lijsten; de kluis
  // heeft een cijferslot.

  // Een spiegelpaneel zonder lijst, met een ledrand en twee pootjes.
  spiegelpaneel: [
    v('metaal', staaf(15, 34, 12, 39.8, 2)),
    v('metaal', staaf(33, 34, 36, 39.8, 2)),
    v('spiegel', romp(12, 3, 24, 32, { taps: 0.004 }), { glans: 1 }),
    streep('neon', 1, 'M12.8 4.4 V33.6 M35.2 4.4 V33.6'),
    streep('kunststofwit', 1.4, 'M16 26 L26 8 M20 30 L31 11'),
    v('kunststof', bol(30, 9.4, 1.4), { glans: 1 }),
    vloer('metaal', plaat(9.6, 39.4, 28.8, 2.4, { zak: 0.3 })),
  ],

  // Een vitrine op een sokkel, met een edelsteen onder het glas.
  vitrine: [
    vloer('kunststofwit', romp(14, 26, 20, 15, { taps: 0.02 })),
    v('donker', plaat(13, 23.6, 22, 2.6, { zak: 0.3 })),
    v('glas', romp(15, 7, 18, 16.8, { taps: 0 }), { glans: 0.5 }),
    v('stof', kussen(19.4, 19.6, 9.2, 3.4)),
    v('neon', 'M24 11.6 L28 16 L24 20.6 L20 16 Z', { glans: 1 }),
    streep('kunststofwit', 0.8, 'M21 16 H27 M24 11.8 L22 16 L24 20.4 M24 11.8 L26 16 L24 20.4'),
    streep('kunststofwit', 1.2, 'M16.6 21 L22 8.6'),
    v('donker', plaat(14, 5.4, 20, 2.2, { zak: 0.2 })),
    v('kunststof', bol(24, 6.6, 0.9), { glans: 1 }),
  ],

  // Een laserpaal: rode stralen dwars door de gang naar een ontvanger.
  laserpaal: [
    v('donker', zuilvorm(40, 10, 3, 4, 29)),
    streep('vuur', 1, 'M14.6 12 L38.6 16 M14.6 20 L38.6 22.4 M14.6 28 L38.6 26.4'),
    v('donker', zuilvorm(12, 6, 4.4, 5.4, 33)),
    v('vuur', bol(14, 12, 1.5), { glans: 1 }),
    v('vuur', bol(14, 20, 1.5), { glans: 1 }),
    v('vuur', bol(14, 28, 1.5), { glans: 1 }),
    v('kunststof', bol(12, 5.4, 1.2), { glans: 1 }),
    vloer('donker', plaat(6, 39.6, 38, 2.4, { zak: 0.3 })),
  ],

  // Een bewakingscamera op een paal, met een rood opnamelichtje.
  camerapaal: [
    v('metaal', zuilvorm(16, 10, 2.4, 3.6, 28)),
    v('metaal', staaf(16, 10.4, 24, 10.4, 2)),
    v('donker', plaat(20.4, 3.6, 18, 2.2, { zak: 0.2 })),
    v('kunststofwit', 'M21 6.6 L37 5.4 L37.6 12.4 L22 13.6 Z'),
    v('donker', romp(17.6, 7.4, 4.6, 5, { taps: 0.04 })),
    v('scherm', bol(19.4, 9.8, 1.5), { glans: 1 }),
    v('vuur', bol(34.4, 8.4, 0.9), { glans: 1 }),
    v('metaal', plaat(11, 37, 10, 2.6, { zak: 0.3 })),
    vloer('steenkoel', ovaal(16, 40.4, 8.4, 2.2)),
  ],

  // Een kluis met een cijferslot, een draaiwiel en een groen lichtje.
  kluis: [
    vloer('donker', romp(8, 8, 32, 33, { taps: 0.01 })),
    v('metaal', romp(11, 11, 26, 27, { taps: 0.004 })),
    v('donker', romp(13.6, 13.4, 10, 12.6, { taps: 0.01 })),
    v('scherm', romp(14.6, 14.4, 8, 3, { taps: 0 }), { glans: 1 }),
    streep('kunststofwit', 1.3, 'M16 20 h.01 M18.6 20 h.01 M21.2 20 h.01 M16 22.6 h.01 M18.6 22.6 h.01 M21.2 22.6 h.01'),
    v('metaal', ring(30, 24, 4.6, 1.3), { gat: true }),
    streep('metaal', 1, 'M30 19.8 V28.2 M25.8 24 H34.2'),
    v('metaal', bol(30, 24, 1.4)),
    v('stofgroen', bol(18.6, 31, 1), { glans: 1 }),
    v('metaal', plaat(10.2, 14, 1.8, 4, { zak: 0 })),
    v('metaal', plaat(10.2, 30, 1.8, 4, { zak: 0 })),
  ],

  // Een kostuumrek op wieltjes: twee blouses en een cape aan hangertjes.
  kledingrek: [
    v('metaal', staaf(9, 8, 9, 38, 2, { krimp: 0 })),
    v('metaal', staaf(39, 8, 39, 38, 2, { krimp: 0 })),
    v('metaal', staaf(8, 8, 40, 8, 2, { krimp: 0 })),
    streep('metaal', 0.8, 'M16.4 8 V10.4 M25 8 V10.4 M33 8 V10.4'),
    v('stofblauw', 'M11.4 12.4 L14.6 10.8 Q16.4 12.8 18.2 10.8 L21.4 12.4 L22 16 L20.2 16.4 L20.2 31 L12.6 31 L12.6 16.4 L10.8 16 Z'),
    v('kunststof', 'M20 12.4 L23.2 10.8 Q25 12.8 26.8 10.8 L30 12.4 L30.6 16 L28.8 16.4 L28.8 27 L21.2 27 L21.2 16.4 L19.4 16 Z'),
    v('stof', doek(28.6, 10.4, 9, 26, { golf: 1.6 })),
    v('goud', bol(33, 12, 1)),
    vloer('metaal', plaat(7, 37.4, 34, 2.2, { zak: 0.3 })),
    v('donker', bol(9.4, 40.6, 1.8)),
    v('donker', bol(38.6, 40.6, 1.8)),
  ],

  // ================================================ Pretpark Zonnestraal
  //
  // Daglicht, suikerspin en harde muziek. Tien stukken die je alleen op
  // een pretpark of een festival ziet.

  // Een suikerspinkraam: een gestreept dakje, een kom met roze wolk erin.
  suikerspin: [
    v('metaal', staaf(12, 23, 12, 8.4, 1.4, { krimp: 0 })),
    v('metaal', staaf(36, 23, 36, 8.4, 1.4, { krimp: 0 })),
    v('kunststofwit', doek(9, 4.4, 30, 6.4, { golf: 1.4 })),
    streep('stof', 2.4, 'M14 5 V9.6 M21 5 V9.8 M28 5 V9.8 M35 5 V9.6'),
    v('kunststofroze', hoop(24, 18.4, 15, 6)),
    v('metaal', bak(24, 17.4, 19, 12, 5.4)),
    v('kunststofroze', romp(9, 22.4, 30, 13.6, { taps: 0.02 })),
    streep('kunststofwit', 1.6, 'M14 23.6 V35 M20 23.6 V35.4 M26 23.6 V35.4 M32 23.6 V35'),
    v('kunststofroze', ovaal(40.4, 15, 3.6, 3.4)),
    v('papier', staaf(40.4, 18.4, 40.4, 23.4, 0.9, { krimp: 0 })),
    v('donker', bol(14.6, 38.4, 3)),
    v('donker', bol(33.4, 38.4, 3)),
    vloer('donker', ovaal(24, 41.2, 15, 1.4)),
  ],

  // Een tros ballonnen aan een gewicht.
  ballonnen: [
    streep('kunststofwit', 0.7, 'M24 34 L15 17.4 M24 34 L24 13.6 M24 34 L33 17.4 M24 34 L19.6 25 M24 34 L28.6 25'),
    v('kunststofroze', ovaal(15, 11.6, 5, 6)),
    v('kunststof', ovaal(24, 7.6, 5, 6)),
    v('kunststofblauw', ovaal(33, 11.6, 5, 6)),
    v('neon', ovaal(19.6, 20, 4.4, 5.2)),
    v('stof', ovaal(28.6, 20, 4.4, 5.2)),
    vloer('kunststofwit', romp(18, 33.4, 12, 7.6, { taps: 0.06 })),
    v('kunststof', plaat(18.4, 35.6, 11.2, 1.6, { zak: 0.2 })),
  ],

  // Een botsautootje met een paal naar het plafond en een vonkje.
  botsauto: [
    v('metaal', staaf(36, 24, 36, 4, 1.4, { krimp: 0 })),
    v('vuur', bol(36, 3.4, 1.5), { glans: 1 }),
    streep('kunststof', 0.8, 'M33.6 2 L31.4 0.6 M38.4 2 L40.6 0.6'),
    v('donker', romp(26, 15, 9, 10, { taps: 0.06 })),
    v('kunststofroze', 'M6 32 Q6 24 14 24 L34 24 Q42 24 42 32 L42 35.6 L6 35.6 Z'),
    v('donker', staaf(19, 24.4, 16.4, 18.6, 1.4)),
    v('donker', ovaal(15.6, 18, 3.2, 1.3)),
    v('kunststofwit', bol(12.4, 29.4, 2.8)),
    streep('donker', 0.9, 'M11.2 28 H13.6 L12 31'),
    v('kunststof', 'M30 27.4 L31 29.4 L33.2 29.6 L31.6 31 L32 33.2 L30 32.2 L28 33.2 L28.4 31 L26.8 29.6 L29 29.4 Z'),
    vloer('donker', plaat(4, 34.4, 40, 4.6, { zak: 0.5 })),
  ],

  // Een wegwijzer met drie bordjes in drie kleuren.
  wegwijzer: [
    v('hout', zuilvorm(20, 5, 2.6, 3.2, 34)),
    v('kunststof', 'M22 7.4 L37 7.4 L40.6 11 L37 14.6 L22 14.6 Z'),
    v('kunststofblauw', 'M18.6 17.4 L7.4 17.4 L3.8 21 L7.4 24.6 L18.6 24.6 Z'),
    v('kunststofroze', 'M22 27 L35 27 L38.6 30.4 L35 33.8 L22 33.8 Z'),
    streep('donker', 0.9, 'M24.4 11 H34 M8.6 21 H16.4 M24.4 30.4 H32'),
    vloer('steenkoel', ovaal(20, 40.4, 7.4, 2)),
  ],

  // Een foodtruck: een geel busje met een luik, een luifel en een menubord.
  foodtruck: [
    v('kunststof', 'M4 34.6 L4 12.4 Q4 10 6.4 10 L33.6 10 Q36 10 36 12.4 L36 34.6 Z'),
    v('kunststof', 'M36 34.6 L36 18 L41.6 18 Q45 20 45 26 L45 34.6 Z'),
    v('glas', 'M37.4 19.6 L41.4 19.6 Q43.4 21 43.6 25 L37.4 25 Z', { glans: 1 }),
    v('donker', romp(8, 15.6, 22, 9.6, { taps: 0.004 })),
    v('kunststofroze', bol(13, 22.8, 1.8)),
    v('kunststofwit', bol(18, 23, 1.6)),
    v('metaal', plaat(7, 25, 24, 2, { zak: 0.2 })),
    v('stof', plaat(6, 12.4, 26, 3.2, { zak: 1.1 })),
    streep('kunststofwit', 1.4, 'M10 12.8 V15 M16 13 V15.4 M22 13 V15.4 M28 12.8 V15'),
    v('donker', romp(10, 3.6, 18, 6, { taps: 0.01 })),
    streep('kunststofwit', 0.8, 'M12.4 6 H25 M12.4 7.8 H21'),
    v('donker', bol(12, 37, 3.6)),
    v('metaal', bol(12, 37, 1.4)),
    v('donker', bol(39, 37, 3.6)),
    v('metaal', bol(39, 37, 1.4)),
    vloer('donker', ovaal(24, 41.2, 20, 1.2)),
  ],

  // Een spotlamp op een statief, met een gekleurde bundel.
  spot: [
    v('metaal', staaf(23, 22, 13.6, 39.6, 1.8)),
    v('metaal', staaf(25, 22, 34.4, 39.6, 1.8)),
    v('metaal', staaf(24, 22, 24, 39.6, 1.8)),
    v('metaal', staaf(24, 15, 24, 22.4, 2)),
    v('donker', 'M17 9.4 L31 5 L34.4 15 L20.4 19.4 Z'),
    v('kunststof', ovaal(18.6, 14.4, 2.6, 5.2), { glans: 1 }),
    streep('kunststof', 0.8, 'M16 10 L5 4.4 M16.6 18.6 L5 23.6'),
    streep('neon', 0.8, 'M16.2 14.2 L4.4 14'),
    vloer('donker', ovaal(24, 40.6, 12, 2)),
  ],

  // Een dj-tafel: twee draaitafels, een mengpaneel, een koptelefoon, en
  // lampjes die op de maat meespringen.
  djtafel: [
    vloer('donker', romp(4, 22, 40, 19, { taps: 0.01 })),
    streep('neon', 1.2, 'M5.4 25.6 H42.6'),
    streep('kunststof', 1.6, 'M12 37 V33 M15 37 V30.4 M18 37 V32 M21 37 V29 M27 37 V31 M30 37 V28.4 M33 37 V32.4 M36 37 V30'),
    v('metaal', plaat(5, 19.4, 15, 2.6, { zak: 0.2 })),
    v('donker', ovaal(12.4, 19.4, 5.2, 1.1)),
    v('metaal', plaat(28, 19.4, 15, 2.6, { zak: 0.2 })),
    v('donker', ovaal(35.6, 19.4, 5.2, 1.1)),
    v('donker', romp(20.6, 16.2, 6.8, 4.6, { taps: 0.04 })),
    v('kunststofroze', bol(22.6, 18, 0.9)),
    v('water', bol(25.4, 18, 0.9), { glans: 1 }),
    streep('donker', 1.6, 'M30.4 13.6 Q34 7.4 37.6 13.6'),
    v('donker', bol(30.4, 14.4, 1.8)),
    v('donker', bol(37.6, 14.4, 1.8)),
  ],

  // Een rek vol knuffels die je kunt winnen.
  knuffelrek: [
    vloer('kunststofwit', romp(7, 6, 34, 35, { taps: 0.01 })),
    v('donker', romp(9, 8, 30, 31, { taps: 0.004 })),
    v('kunststofwit', plaat(8, 19, 32, 2, { zak: 0.3 })),
    v('kunststofwit', plaat(8, 30.4, 32, 2, { zak: 0.3 })),
    v('kunststofroze', bol(10.8, 11.6, 1.4)),
    v('kunststofroze', bol(15.2, 11.6, 1.4)),
    v('kunststofroze', bol(13, 14.6, 3.8)),
    v('kunststof', bol(21.8, 11.6, 1.4)),
    v('kunststof', bol(26.2, 11.6, 1.4)),
    v('kunststof', bol(24, 14.6, 3.8)),
    v('kunststofblauw', bol(32.8, 11.6, 1.4)),
    v('kunststofblauw', bol(37.2, 11.6, 1.4)),
    v('kunststofblauw', bol(35, 14.6, 3.8)),
    v('stofgroen', bol(14, 26, 4)),
    v('neon', bol(24, 26, 4)),
    v('stof', bol(34, 26, 4)),
    streep('donker', 1, 'M12 14 h.01 M14 14 h.01 M23 14 h.01 M25 14 h.01 M34 14 h.01 M36 14 h.01 M13 25.4 h.01 M15 25.4 h.01 M23 25.4 h.01 M25 25.4 h.01 M33 25.4 h.01 M35 25.4 h.01'),
    v('kunststof', romp(13, 33.4, 22, 5, { taps: 0.02 })),
  ],

  // Een kassa op een toonbankje: een scherm op een steeltje, een la, een
  // pinapparaat met een groen lichtje en een bonnetje.
  kassa: [
    vloer('kunststofwit', romp(8, 24, 32, 17, { taps: 0.01 })),
    v('donker', plaat(7, 21.4, 34, 3, { zak: 0.3 })),
    v('donker', romp(13, 12.6, 18, 9, { taps: 0.06 })),
    streep('kunststofwit', 1.1, 'M16 15.4 h.01 M19 15.4 h.01 M22 15.4 h.01 M16 18 h.01 M19 18 h.01 M22 18 h.01'),
    v('metaal', staaf(27, 12.8, 29, 8.4, 1.6)),
    v('scherm', romp(25, 3, 11, 6.4, { taps: 0.01 }), { glans: 1 }),
    v('metaal', plaat(13, 19.6, 18, 1.8, { zak: 0.1 })),
    v('donker', romp(34, 15.4, 4.4, 6, { taps: 0.04 })),
    v('stofgroen', bol(36.2, 17.2, 0.9), { glans: 1 }),
    v('papier', romp(13.6, 9.4, 3.4, 3.6, { taps: 0 })),
  ],

  // Een grijpmachine: een glazen kast vol knuffels, een grijper aan een
  // draad, en een knop om het te proberen.
  grijpmachine: [
    vloer('kunststofroze', romp(9, 26, 30, 15, { taps: 0.01 })),
    v('glas', romp(9.6, 6, 28.8, 20, { taps: 0 }), { glans: 0.5 }),
    v('kunststof', bol(14.6, 22.6, 3)),
    v('kunststofblauw', bol(20.4, 23, 3)),
    v('stofgroen', bol(29.6, 22.8, 3)),
    v('kunststofroze', bol(35, 23, 2.6)),
    v('metaal', staaf(24, 6.6, 24, 12, 0.8, { krimp: 0 })),
    v('metaal', 'M20.6 12 L27.4 12 L29 15.6 L27.4 15.6 L25.8 13.6 L22.2 13.6 L20.6 15.6 L19 15.6 Z'),
    v('kunststof', plaat(8, 2.6, 32, 4, { zak: 0.3 })),
    v('vuur', bol(14, 4.6, 0.9), { glans: 1 }),
    v('water', bol(24, 4.6, 0.9), { glans: 1 }),
    v('vuur', bol(34, 4.6, 0.9), { glans: 1 }),
    v('kunststof', bol(16, 31, 2)),
    v('donker', staaf(23, 33, 23, 29, 1.2)),
    v('donker', bol(23, 28.6, 1.4)),
    v('donker', romp(29, 31, 6.6, 6, { taps: 0.02 })),
  ],

  // ===================================================== de gedeelde set
  //
  // De laatste twee van de moderne set: een bureau met een laptop en een
  // sta-bureau. Ze staan in de school, het kantoor en het ziekenhuis, waar
  // eerst een kaartentafel met groen laken en een katheder stonden.

  // Een bureau met een opengeklapte laptop, een mok en een ladeblok.
  laptopbureau: [
    v('metaal', staaf(9, 24.6, 9, 40, 2, { krimp: 0 })),
    vloer('kunststofwit', romp(29, 24.6, 11, 15.8, { taps: 0.01 })),
    streep('metaal', 0.8, 'M31 29.6 H38 M31 34.6 H38'),
    v('kunststofwit', plaat(5, 21.6, 38, 3.2, { zak: 0.4 })),
    v('donker', romp(13.6, 7.6, 20, 13, { taps: 0 })),
    v('scherm', romp(15, 9, 17.2, 10.2, { taps: 0 }), { glans: 1 }),
    streep('kunststofwit', 0.7, 'M17 12 H25 M17 14.4 H29 M17 16.8 H23'),
    v('metaal', 'M12.4 19.4 L35.6 19.4 L39 22.2 L9 22.2 Z'),
    streep('donker', 0.6, 'M14 20.8 H34'),
    v('kunststofroze', romp(36, 16.6, 4, 5, { taps: 0.04 })),
  ],

  // Een sta-bureau: hoog, op twee telescooppoten, met een scherm en een
  // toetsenbord erop en twee knopjes om hem hoger of lager te zetten.
  stabureau: [
    v('metaal', staaf(12, 21, 12, 38.6, 2.6, { krimp: 0.1 })),
    v('metaal', staaf(36, 21, 36, 38.6, 2.6, { krimp: 0.1 })),
    v('metaal', plaat(7, 38.4, 10, 2.4, { zak: 0.2 })),
    vloer('metaal', plaat(31, 38.4, 10, 2.4, { zak: 0.2 })),
    v('hout', plaat(5, 17.6, 38, 3.4, { zak: 0.4 })),
    v('donker', romp(33.4, 21, 5, 2.2, { taps: 0 })),
    v('stofgroen', bol(35, 22.1, 0.6), { glans: 1 }),
    v('metaal', staaf(22, 12.4, 22, 17.6, 2)),
    v('donker', romp(12, 2.6, 20, 11, { taps: 0 })),
    v('scherm', romp(13.2, 3.8, 17.6, 8.6, { taps: 0 }), { glans: 1 }),
    v('kunststofwit', plaat(14, 15.8, 14, 1.6, { zak: 0.1 })),
  ],
  // ================================================= om op te zitten en te staan
  //
  // specs/props-and-either-clues.md, deel A. Op deze stukken kan iemand
  // zitten, liggen, staan of rijden; het bord tekent de penning er kleiner
  // overheen, dus de vorm moet ook half bedekt nog te lezen zijn: een
  // zitting, een kleedrand, een paardenhoofd dat boven de penning uitsteekt.

  // Een ronde kruk op drie poten, met een ring tussen de poten.
  kruk: [
    v('lakgeel', poot(13, 24, 4, 17, { schuin: -2.4 })),
    v('lakgeel', poot(31, 24, 4, 17, { schuin: 2.4 })),
    v('berk', poot(22, 25, 4, 15)),
    v('berk', plaat(14, 32, 20, 2, { zak: 0.3 })),
    vloer('lakgeel', ovaal(24, 22, 13, 4.4)),
    v('stofroze', ovaal(24, 20.6, 11, 3.2), { glans: 0.6 }),
  ],

  // Drie kleden, elk met een eigen dessin. Op het bord ligt een kleed over
  // zijn hele rechthoek (board-rooms.js); dit is het stuk zoals het in de
  // legenda staat.
  kleedperzisch: [
    // Een kleed is van stof: geen houtnerf meer, wel rood, blauw en roze.
    vloer('stof', romp(5, 9, 38, 30, { taps: 0.01, bol: 0.3 })),
    v('goud', romp(8, 12, 32, 24, { taps: 0.01, bol: 0.2 })),
    v('stofblauw', romp(10.4, 14.4, 27.2, 19.2, { taps: 0.01, bol: 0.2 })),
    v('stofroze', 'M24 16 L33 24 L24 32 L15 24 Z'),
    v('goud', 'M24 19.4 L29.4 24 L24 28.6 L18.6 24 Z'),
    streep('goud', 0.9, 'M5 10 L3 8 M5 38 L3 40 M43 10 L45 8 M43 38 L45 40'),
  ],
  kleedstreep: [
    vloer('stofroze', romp(5, 9, 38, 30, { taps: 0.01, bol: 0.3 })),
    v('stofmosterd', plaat(5.4, 14, 37.2, 3.4, { zak: 0.2 })),
    v('stofblauw', plaat(5.4, 20, 37.2, 2.4, { zak: 0.2 })),
    v('stofmosterd', plaat(5.4, 25, 37.2, 3.4, { zak: 0.2 })),
    v('stofblauw', plaat(5.4, 31, 37.2, 2.4, { zak: 0.2 })),
    streep('papier', 0.9, 'M7 39 L7 42 M13 39 L13 42 M19 39 L19 42 M25 39 L25 42 M31 39 L31 42 M37 39 L37 42'),
  ],
  kleedruit: [
    vloer('stofblauw', romp(5, 9, 38, 30, { taps: 0.01, bol: 0.3 })),
    v('stofmosterd', 'M5.4 9.4 L14 9.4 L5.4 19 Z'),
    v('stofmosterd', 'M18 9.4 L30 9.4 L24 16 Z'),
    v('stofmosterd', 'M34 9.4 L42.6 9.4 L42.6 19 Z'),
    v('stofmosterd', 'M24 18 L32 24 L24 30 L16 24 Z'),
    v('stofmosterd', 'M5.4 29 L14 38.6 L5.4 38.6 Z'),
    v('stofmosterd', 'M24 32 L30 38.6 L18 38.6 Z'),
    v('stofmosterd', 'M42.6 29 L42.6 38.6 L34 38.6 Z'),
  ],

  // Een lappenkleed: banen in alle kleuren die er nog lagen, franjes aan de
  // korte kanten.
  kleedlappen: [
    vloer('papier', romp(9, 12, 30, 26, { taps: 0.01, bol: 0.3 })),
    v('stofroze', plaat(9.4, 15, 29.2, 3.4, { zak: 0.2 })),
    v('stofblauw', plaat(9.4, 20.4, 29.2, 3.4, { zak: 0.2 })),
    v('stofmosterd', plaat(9.4, 25.8, 29.2, 3.4, { zak: 0.2 })),
    v('stofgroen', plaat(9.4, 31.2, 29.2, 3.4, { zak: 0.2 })),
    streep('papier', 0.9, 'M11 12 L11 9 M16 12 L16 9 M21 12 L21 9 M27 12 L27 9 M32 12 L32 9 M37 12 L37 9 M11 38 L11 41 M16 38 L16 41 M21 38 L21 41 M27 38 L27 41 M32 38 L32 41 M37 38 L37 41'),
  ],

  // Een kokosmat met een rode rand.
  deurmat: [
    vloer('stof', romp(7, 16, 34, 20, { taps: 0.01, bol: 0.3 })),
    v('touw', romp(9.4, 18.4, 29.2, 15.2, { taps: 0.01, bol: 0.2 })),
    streep('houtdonker', 0.6, 'M12 21 H36 M12 24 H36 M12 27 H36 M12 30 H36'),
    v('stofroze', 'M24 30 Q19 26 21 23 Q23 21.6 24 23.6 Q25 21.6 27 23 Q29 26 24 30 Z'),
  ],

  // Een mat van mos: een groene, bobbelige plak met een paar steeltjes.
  mosmat: [
    vloer('blad', 'M6 30 Q5 21 13 19 Q18 14 26 17 Q35 14 40 21 Q45 27 40 33 Q33 38 24 36 Q12 38 6 30 Z'),
    v('blad', bol(15, 25, 4), { glans: 0.5 }),
    v('blad', bol(29, 23, 4.6), { glans: 0.5 }),
    v('blad', bol(35, 30, 3.4), { glans: 0.5 }),
    streep('houtdonker', 0.8, 'M20 28 L19 23 M24 30 L25 25 M31 31 L31 27'),
    v('papier', bol(13.0, 28.5, 1.15)),
    v('papier', bol(14.4, 29.5, 1.15)),
    v('papier', bol(13.9, 31.2, 1.15)),
    v('papier', bol(12.1, 31.2, 1.15)),
    v('papier', bol(11.6, 29.5, 1.15)),
    v('lakgeel', bol(13, 30, 0.95), { glans: 1 }),
    v('lakpastel', bol(34.0, 23.5, 1.15)),
    v('lakpastel', bol(35.4, 24.5, 1.15)),
    v('lakpastel', bol(34.9, 26.2, 1.15)),
    v('lakpastel', bol(33.1, 26.2, 1.15)),
    v('lakpastel', bol(32.6, 24.5, 1.15)),
    v('lakgeel', bol(34, 25, 0.95), { glans: 1 }),
    v('papier', bol(25.0, 31.9, 1.15)),
    v('papier', bol(26.4, 32.9, 1.15)),
    v('papier', bol(25.9, 34.6, 1.15)),
    v('papier', bol(24.1, 34.6, 1.15)),
    v('papier', bol(23.6, 32.9, 1.15)),
    v('lakgeel', bol(25, 33.4, 0.95), { glans: 1 }),
  ],

  // Een hangmat tussen twee palen.
  hangmat: [
    vloer('berk', poot(3, 8, 3.6, 33)),
    v('berk', poot(41.4, 8, 3.6, 33)),
    streep('touw', 0.9, 'M5 12 L10 22 M43 12 L38 22'),
    v('stofroze', 'M9 21 Q24 36 39 21 L39 25 Q24 40 9 25 Z'),
    v('stofmosterd', 'M11 23.4 Q24 34.6 37 23.4 L37 24.6 Q24 36 11 24.6 Z'),
  ],

  // Een schommel: een plankje aan twee touwen onder een balk.
  schommel: [
    v('lakrood', plaat(3, 4, 42, 4, { zak: 0.4 })),
    vloer('berk', poot(4, 7, 3.4, 34, { schuin: -1 })),
    v('berk', poot(40.6, 7, 3.4, 34, { schuin: 1 })),
    streep('touw', 1, 'M15 8 L15 29 M33 8 L33 29'),
    v('lakgeel', plaat(12, 28, 24, 4, { zak: 0.6 })),
  ],

  // Een paard van opzij, met zadel, zodat er iemand op kan.
  paard: [
    vloer('houtrood', poot(12, 30, 4, 13)),
    v('houtrood', poot(32, 30, 4, 13)),
    v('houtdonker', poot(16, 30, 3.4, 12)),
    v('houtdonker', poot(28, 30, 3.4, 12)),
    v('houtrood', romp(9, 19, 30, 14, { taps: -0.04, bol: 2, kroon: 2, voet: 2 })),
    v('houtrood', 'M33 22 Q35 12 39 8 L45 10 Q46 14 42 15 L39 16 Q38 22 37 26 Z'),
    v('donker', 'M33 21 Q34 12 38 7 L37 13 Q35 18 35 23 Z'),
    v('donker', 'M9 21 Q4 26 6 34 Q8 28 10 24 Z'),
    v('donker', bol(41, 11, 0.9)),
    v('stofroze', 'M17 19 Q22 15 28 19 L27 25 Q22 27 18 25 Z'),
  ],

  // Een pony: lager en ronder dan het paard, met een volle manen.
  pony: [
    vloer('papier', poot(13, 32, 4.4, 10)),
    v('papier', poot(30, 32, 4.4, 10)),
    v('steen', poot(17, 32, 3.6, 9)),
    v('steen', poot(26, 32, 3.6, 9)),
    v('papier', romp(10, 22, 26, 13, { taps: -0.04, bol: 2.4, kroon: 2, voet: 2 })),
    v('papier', 'M31 25 Q33 16 37 13 L43 15 Q44 19 40 20 L37 21 Q36 26 35 29 Z'),
    v('houtdonker', 'M30 24 Q31 15 37 11 L36 17 Q33 21 33 27 Z'),
    v('houtdonker', 'M10 24 Q5 28 7 36 Q9 30 11 27 Z'),
    v('donker', bol(39.6, 16, 0.9)),
  ],

  // Een ezel: grijs, met lange oren.
  ezel: [
    vloer('steen', poot(13, 31, 4, 11)),
    v('steen', poot(30, 31, 4, 11)),
    v('steenkoel', poot(17, 31, 3.4, 10)),
    v('steenkoel', poot(26, 31, 3.4, 10)),
    v('steen', romp(10, 21, 26, 13, { taps: -0.04, bol: 2, kroon: 1.6, voet: 2 })),
    v('steen', 'M31 24 Q33 16 36 14 L42 16 Q43 20 40 21 L37 22 Q36 26 35 28 Z'),
    v('steen', 'M34 15 L33 5 L36 6 L36.4 14 Z'),
    v('steen', 'M36.6 14.6 L38 5 L40.4 6.4 L38.4 15 Z'),
    v('papier', ovaal(41, 18.6, 2, 1.6)),
    v('donker', bol(38.4, 17, 0.8)),
    streep('donker', 0.8, 'M10 24 Q6 28 7 34'),
  ],

  // Een paard van de draaimolen: aan een gouden paal, met sierzadel.
  draaimolenpaard: [
    v('goud', staaf(24, 2, 24, 44, 1.8, { krimp: 0 })),
    vloer('goud', ovaal(24, 43, 6, 1.6)),
    v('papier', poot(13, 28, 3.4, 10, { schuin: -3 })),
    v('papier', poot(33, 28, 3.4, 10, { schuin: 3 })),
    v('papier', romp(10, 19, 28, 11, { taps: -0.04, bol: 2, kroon: 1.6, voet: 1.6 })),
    v('papier', 'M33 21 Q35 12 39 9 L44 11 Q45 15 41 16 L38 17 Q37 22 36 25 Z'),
    v('kunststofroze', 'M32 20 Q33 12 38 8 L37 14 Q35 18 35 22 Z'),
    v('kunststofblauw', 'M17 18 Q24 14 30 18 L29 24 Q24 26 18 24 Z'),
    v('donker', bol(41, 12, 0.9)),
  ],

  // Een fiets van opzij.
  fiets: [
    vloer('donker', ring(12, 32, 8, 1.8), { gat: true }),
    v('donker', ring(36, 32, 8, 1.8), { gat: true }),
    streep('kunststofblauw', 1.8, 'M12 32 L20 20 L32 20 L36 32 M20 20 L24 32 L32 20 M24 32 L12 32'),
    streep('metaal', 1.4, 'M32 20 L31 13 M28 13 L35 12'),
    v('donker', ovaal(20, 18.6, 3.6, 1.4)),
    v('metaal', bol(24, 32, 1.6)),
  ],

};

// De zit-, lig- en staanstukken van specs/believable-rooms.md, in eigen
// bestanden zodat deze lijst leesbaar blijft.
Object.assign(GESCHILDERD, REKWISIETKUNST_1, REKWISIETKUNST_2, REKWISIETKUNST_3, REKWISIETKUNST_4);
