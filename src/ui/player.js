// De speler. Houdt de markeringen van de speler bij, tekent het bord dat bij
// de mechaniek hoort, en kan controleren, hinten en de oplossing geven.

import { el, renderBlok, renderMap, renderLatin, latinLegenda, cellKey } from './boards.js';
import { blokkenVan } from './blokken.js';
import {
  loadProgress, saveProgress, clearProgress, randAan, zetRand,
  paneelOpen, zetPaneel, kruisjesVanzelf, zetKruisjesVanzelf,
} from './state.js';
import { MECHANIC_BY_ID } from '../content/assignments.js';
import { spelregelsVan } from '../content/spelregels.js';
import { genreStijl } from './genre.js';
import { CATALOG, catalogSettings } from '../content/catalog.js';
import { puzzleId } from '../puzzle.js';
import { sceneVoor } from './scenes.js';
import { renderKamerbord, renderLegenda, PENNING } from './board-rooms.js';
import { portretElement, slachtofferElement } from './personenkunst-geschilderd.js';
import { geslachtVan } from '../content/namen.js';
import { LEVEL_IDS } from '../engine/difficulty.js';
import { telwoord, hoofdletter } from '../content/woorden.js';
import { extraAanwijzing, bekendAlsAanwijzingen } from '../engine/generate-rooms.js';
import { zinVoor } from '../content/rooms-text.js';
import { aanwijzingenPerPersoon, heeftIedereen } from '../aanwijzingen.js';
import { makeRng } from '../engine/rng.js';
import { openOntknoping, sluitOntknoping } from './ontknoping.js';
import { losStapOp, padStand } from './pad-voortgang.js';
import { volgendeZaak } from './volgende.js';
import { redeneer } from '../engine/redeneer.js';
import { oplossingInStappen } from '../content/redeneer-text.js';

// Welke versie van de kamergenerator de bewaarde stand maakte. Verandert
// de generator zo dat dezelfde seed een ander bord geeft, dan gaat dit
// getal omhoog. Een oude stand past dan niet meer: de figuren zouden op
// vakjes van een ander bord staan, en bewaarde hints zouden onware zinnen
// over het nieuwe bord worden - ook over het slachtoffer, waar sinds
// 2026-11-16 niets over gezegd mag worden. Opgelost blijft opgelost.
//
// Versie 3 (fase C, deel 1, 2026-12-06) verschoof alleen niveau drie en
// hoger: op niveau een en twee (en de padstappen van vijf en zes) is een
// stand van versie 2 nog gewoon hetzelfde bord.
//
// Versie 4 (geloofwaardige kamers, 2026-12-08) verschoof weer alleen niveau
// drie en hoger: de kleine borden houden hun inrichting en hun vorm.
const BORDVERSIE = 4;
const NOG_GELDIG = (puzzle, versie) => (versie === 2 || versie === 3) && puzzle.niveau <= 2;

function bewaardeStand(puzzle) {
  const saved = loadProgress(puzzle.id) ?? {};
  if (puzzle.kind !== 'kamer' || saved.bordversie === BORDVERSIE || NOG_GELDIG(puzzle, saved.bordversie)) return saved;
  return { solved: saved.solved, onthuld: saved.onthuld };
}

// Hoeveel stappen Terug onthoudt. De voortgang van tot 120 puzzels staat
// samen in één localStorage-sleutel, en een schrijfactie die niet past
// verliest alles; een opgeloste puzzel bewaart daarom geen geschiedenis.
const TERUG_MAX = 30;

// `pad`: deze puzzel is een stap op het pad (specs/level-path.md), geopend
// via #/pad/<k>. { k, aantal, maat, volgendeId }. Alleen dan telt oplossen
// voor het pad; dezelfde puzzel via een gedeelde link speelt gewoon.
export function renderPlayer(puzzle, mount, { pad = null } = {}) {
  const saved = bewaardeStand(puzzle);
  // Wie bij het openen vastgepakt is. Dat was altijd de eerste naam, en dat
  // is vaak het slachtoffer: over hem staat niets, dus het kastje onder de
  // namen opende leeg en het bord leek kapot (review 2026-12-03). Begin bij
  // de eerste naam waar wel iets over gezegd wordt.
  const eerste = puzzle.slachtofferIdx === 0 && puzzle.personen?.length > 1 ? 1 : 0;
  const state = {
    marks: saved.marks ?? (puzzle.kind === 'assign' ? emptyMarks(puzzle) : {}),
    // kamerraster: welke persoon staat op welk vakje, plus de kruisjes die
    // de speler zelf zet om een vakje uit te sluiten.
    plaats: saved.plaats ?? {},
    kruis: new Set(saved.kruis ?? []),
    schets: saved.schets ?? {},
    // Wat een klik op een vakje doet: 'zet' (de gekozen figuur neerzetten),
    // 'schets' (zijn beginletter erin) of 'kruis' (uitsluiten). Precies één
    // tegelijk. Dit waren eerst twee losse vlaggen - een kruis-keuze en een
    // schetsschakelaar - en neerzetten was wat je overhield als beide uit
    // stonden. Een tester zocht de knop daarvoor en vond hem niet: een stand
    // zonder knop bestaat voor wie het bord voor het eerst ziet niet.
    stand: 'zet',
    // De figuur waar Neerzetten en Schetsen mee werken. Altijd een verdachte;
    // Uitsluiten gooit hem niet meer weg, zodat je na een paar kruisjes
    // terugkomt bij wie je vasthad.
    gekozen: eerste,
    // Wiens aanwijzingen in het kastje onder de namen staan: een verdachte,
    // of 'iedereen'. Meestal dezelfde als gekozen, maar niet altijd: met
    // Iedereen heb je niemand vast om neer te zetten (gekozen is dan -1), en
    // het kastje moet dan toch iets laten zien.
    leesNaam: eerste,
    plaatsVanCel(cel) {
      for (const [p, c] of Object.entries(this.plaats)) if (c === cel) return Number(p);
      return null;
    },
    struck: new Set(saved.struck ?? []),
    note: null,
    wrong: new Set(),
    // Na een controle: welke vakjes goed staan en welke niet. Het bord leest
    // deze twee. Ze heetten eerder allebei 'wrong', en het kamerbord keek
    // naar 'fout' - dat bestond niet, dus kwam er na "drie kloppen niet"
    // geen enkele markering op het bord te staan. Daar was de controle dus
    // een mededeling in plaats van een aanwijzing.
    fout: new Set(),
    goed: new Set(),
    // Hints zijn extra aanwijzingen. Ze staan hier als ruwe aanwijzing en
    // niet als zin, want de zin kan de puzzel altijd opnieuw maken en de
    // ruwe vorm is wat de volgende hint nodig heeft om zichzelf niet te
    // herhalen. Ze blijven bewaard: wie terugkomt is zijn hints niet kwijt.
    extra: Array.isArray(saved.extra) ? saved.extra : [],
    solved: !!saved.solved,
    // Hoe vaak Hint of Controleer gebruikt is voordat hij opgelost was: dat
    // bepaalt de sterren op het pad. Bewaard, zodat herladen niet helpt.
    hulp: Number.isInteger(saved.hulp) && saved.hulp > 0 ? saved.hulp : 0,
    // Wie de oplossing opvraagt heeft hem niet zelf gevonden. Dat houden we
    // apart bij, zodat de lijst niet doet alsof je hem hebt opgelost.
    onthuld: !!saved.onthuld,
    // Terug: foto's van het bord van voor elke bordactie, de nieuwste
    // achteraan. Alleen bordacties - een naam of stand kiezen, een
    // aanwijzing wegstrepen of een hint vragen gaan er niet in.
    geschiedenis: Array.isArray(saved.geschiedenis)
      ? saved.geschiedenis.filter(isBordFoto).slice(-TERUG_MAX)
      : [],
  };

  const persist = () => {
    saveProgress(puzzle.id, {
      marks: state.marks,
      plaats: state.plaats,
      kruis: [...state.kruis],
      schets: state.schets,
      struck: [...state.struck],
      extra: state.extra,
      solved: state.solved,
      onthuld: state.onthuld,
      hulp: state.hulp,
      geschiedenis: state.solved ? [] : state.geschiedenis,
      titel: puzzle.title,
      bordversie: BORDVERSIE,
    });
  };

  mount.replaceChildren();
  const { decor, kop } = head(puzzle, pad);
  mount.append(decor);

  const boards = el('div', { class: 'boards' });
  const notes = el('div');
  const clueCol = el('div', { class: 'aanwijzingen-kolom' });
  // De legenda, de bediening en de regels staan onder de aanwijzingen, in
  // die volgorde, en alles dichtgeklapt (Guus, 2026-11-20). Ze stonden
  // tussen het bord en de aanwijzingen, en de regels stonden er twee keer:
  // ook boven de puzzel. Open zag je op een telefoon het net niet meer.
  const bordUitleg = el('div', { class: 'bord-uitleg' });

  // Op een breed scherm staan de vraag en de aanwijzingen in een kolom
  // rechts, die al naast de titel begint en meeloopt (zie .play in
  // app.css). Ze stonden eerst in een smalle kolom naast het bord, toen
  // eronder, toen naast het bord maar pas vanaf de namenrij - en elke keer
  // moest je scrollen om ze te zien. Nu staan ze er vanaf het begin. Op een
  // smal scherm staan ze onder het bord, plus een zwevende knop die ze als
  // blad over de onderkant van het scherm legt (zie aanwijzingenKnop).
  // De kop zit in hetzelfde raster, dus hij krijgt de kleuren van de wereld
  // hier mee en niet van de sfeerplaat.
  const play = el('div', { class: 'play', style: genreStijl(puzzle.world) }, [kop, boards, clueCol, bordUitleg, notes]);
  mount.append(play);
  const blad = aanwijzingenKnop(clueCol);
  mount.append(blad.knop);

  // Een dichtgeklapt blok drukt niet af. Wie de puzzel meeneemt naar de
  // trein moet de regels er wel bij hebben. Dit zat eerst alleen achter de
  // knop Printen, en wie Cmd+P gebruikte kreeg een lege kop op papier. Op
  // papier staan ze op het tweede vel, boven de aanwijzingen (de kopie in
  // de kolom, zie vraagBlok): op het eerste vel duwden ze het bord eraf.
  // De aanwijzingen gaan ook open mee: dichtgeklapt (sinds 2026-11-20 de
  // standaard) drukte alleen hun kop af.
  const openOpPapier = () => [...play.querySelectorAll('.aanwijzingen-vraag .spelregels, .aanwijzingen-kolom > .paneel')];
  let regelsStonden = null;
  // De genummerde oplossing gaat altijd mee op papier, op een eigen vel
  // achteraan (Guus, 2026-11-18): wie een geprint bord heeft opgegeven,
  // kan omslaan. Op het scherm staat hij pas na Oplossing of na het zelf
  // oplossen; zie oplossingBlok.
  let printen = false;
  const voorPrint = () => {
    if (!play.isConnected) { window.removeEventListener('beforeprint', voorPrint); return; }
    if (puzzle.kind === 'kamer') { printen = true; draw(); }
    const blokken = openOpPapier();
    regelsStonden = blokken.map((b) => b.open);
    for (const b of blokken) b.open = true;
  };
  const naPrint = () => {
    if (!play.isConnected) { window.removeEventListener('afterprint', naPrint); return; }
    if (regelsStonden) openOpPapier().forEach((b, i) => { if (i in regelsStonden) b.open = regelsStonden[i]; });
    regelsStonden = null;
    if (printen) { printen = false; draw(); }
  };
  window.addEventListener('beforeprint', voorPrint);
  window.addEventListener('afterprint', naPrint);

  // Waar "Volgende zaak" en "Volgende puzzel" heen gaan. Eén keer
  // uitgerekend per puzzel, anders kreeg de knop bij elke klik op het bord
  // een andere willekeurige puzzel achter zich - en dan wezen de knop op
  // het blad en die onder het bord ook niet meer naar dezelfde. Of deze
  // zaak zelf is opgelost doet er niet toe: hij telt nooit mee.
  let volgendeId = null;
  const naarVolgende = () => (pad ? pad.volgendeId : (volgendeId ??= volgendeZaak(puzzle)));
  // Zodat main.js de volgende alvast kan laten bouwen (bouwVooruit).
  if (naarVolgende()) mount.dataset.volgende = naarVolgende();
  else delete mount.dataset.volgende;

  // De menselijke solver redeneert de puzzel pas op als iemand de stappen
  // wil zien: op niveau vier kost dat tot een halve seconde, en wie zelf
  // speelt heeft er niets aan.
  let stappen = null;
  const oplossing = () => {
    if (!stappen) {
      const uit = redeneer(puzzle._rooster, puzzle._ruwe);
      stappen = { uit, tekst: oplossingInStappen(uit, puzzle) };
    }
    return stappen;
  };
  // Of de speler het blok open of dicht heeft gezet; null is de standaard
  // (open na Oplossing, dicht na zelf oplossen). Overleeft het hertekenen.
  let stappenOpen = null;

  // De ontknoping: alleen bij de Reconstructie, het enige speltype dat je
  // te zien krijgt. De andere houden hun regel onder het bord.
  const metOntknoping = puzzle.kind === 'kamer';
  // Op het pad: de sterren van deze keer (null bij heropenen) en wat er al
  // stond. losStapOp schrijft alleen bij zelf oplossen; Oplossing telt niet.
  const padOpties = (uitslag = null) => pad && {
    k: pad.k,
    aantal: pad.aantal,
    sterren: uitslag?.sterren ?? null,
    eerder: uitslag ? uitslag.eerder : (padStand().stappen[String(pad.k)]?.sterren ?? 0),
    opnieuwProberen: () => actions.reset({ zonderVragen: true }),
  };
  const toonOntknoping = (opties = {}) => {
    if (!metOntknoping) return;
    openOntknoping(puzzle, {
      onthuld: state.onthuld,
      volgende: naarVolgende(),
      terug: () => notes.querySelector('[data-ontknoping]'),
      pad: padOpties(),
      ...opties,
    });
  };
  // Net opgelost, door wat dan ook: een figuur, Controleer of een hint.
  const netOpgelost = () => {
    const uitslag = pad && !state.onthuld ? losStapOp(pad.k, state.hulp) : null;
    toonOntknoping({ feest: true, pad: padOpties(uitslag) });
  };

  // Eén knop per aanwijzing, voor de lijst en voor het kastje: allebei
  // strepen ze dezelfde state.struck weg, dus ze zijn het altijd eens.
  const knopVoorAanwijzing = (clue, waar) => aanwijzingKnop(clue, state, () => { persist(); draw(); }, waar);

  // Op een breed scherm staat er geen kastje: de hele lijst staat al naast
  // het bord. Kies je een naam, dan schuift de kolom naar zijn groep - de
  // kolom zelf, niet de pagina, want het bord moet blijven staan.
  let gelezen = state.leesNaam;
  const toonGroep = () => {
    if (gelezen === state.leesNaam) return;
    gelezen = state.leesNaam;
    if (!window.matchMedia('(min-width: 1100px)').matches) return;
    const groep = clueCol.querySelector(`.clue-groep[data-persoon="${state.leesNaam}"]`);
    if (!groep) return;
    const kolom = clueCol.getBoundingClientRect();
    const g = groep.getBoundingClientRect();
    // De kolom plakt pas als je ver genoeg gescrold bent; tot dan valt zijn
    // onderkant buiten het scherm, en wat daar staat is niet in beeld.
    if (g.top >= kolom.top && g.bottom <= Math.min(kolom.bottom, window.innerHeight)) return;
    clueCol.scrollTop += g.top - kolom.top - 8;
  };

  const draw = () => {
    const aantal = puzzle.clues.length + (state.extra?.length ?? 0);
    // Een aanwijzing wegklikken tekent de lijst opnieuw. In een kolom of
    // blad dat zelf scrolt sprong je dan terug naar de eerste zin.
    const scroll = clueCol.scrollTop;
    clueCol.replaceChildren(blad.sluiter(), vraagBlok(puzzle, 'aanwijzingen-vraag'), klepje(
      'aanwijzingen', `Aanwijzingen (${aantal})`, aanwijzingenStandaardOpen(), [cluePanel(puzzle, state, knopVoorAanwijzing)],
    ));
    clueCol.scrollTop = scroll;
    blad.knop.textContent = `Aanwijzingen (${aantal})`;
    // Hetzelfde voor het kastje onder de namen: wegstrepen tekent het
    // opnieuw, en dan sprong je terug naar de eerste zin. Alleen zolang het
    // over dezelfde naam gaat; een andere naam begint bovenaan. De focus
    // gaat mee terug, anders sprong je met Tab na elke tik naar het begin.
    const kastje = boards.querySelector('.palet-kastje');
    const kastScroll = kastje && kastje.dataset.van === String(state.leesNaam) ? kastje.scrollTop : 0;
    const focus = document.activeElement?.closest?.('[data-focus]')?.dataset.focus;
    boards.replaceChildren(...boardNodes(puzzle, state, onCell, toonMeubel, actions, knopVoorAanwijzing));
    bordUitleg.replaceChildren(...uitlegNodes(puzzle));
    const nieuwKastje = boards.querySelector('.palet-kastje');
    if (nieuwKastje) nieuwKastje.scrollTop = kastScroll;
    if (focus) boards.querySelector(`[data-focus="${focus}"]`)?.focus();
    toonGroep();
    const metStappen = puzzle.kind === 'kamer' && puzzle._rooster && (state.solved || printen);
    const blok = metStappen
      ? oplossingBlok(puzzle, oplossing(), {
        open: printen || (stappenOpen ?? state.onthuld),
        zelf: !state.onthuld,
        onToggle: (open) => { if (!printen) stappenOpen = open; },
      })
      : null;
    notes.replaceChildren(toolbar(puzzle, state, actions, !metOntknoping ? null
      : pad ? { href: '#/pad', tekst: 'Naar het pad' }
        : { href: `#/puzzel/${naarVolgende()}`, tekst: 'Volgende puzzel' }), noteNode(state), ...(blok ? [blok] : []));
  };

  // Tikken op een meubelstuk: de naam eronder. Aanwijzen met de muis geeft
  // hem als tooltip (zie het klikvlak in board-rooms.js), maar op een
  // telefoon bestaat aanwijzen niet.
  function toonMeubel(naam) {
    state.note = { kind: 'ok', text: `Dat is ${naam}.` };
    draw();
  }

  function onCell(...args) {
    // Een klik op het bord (geen palet-klik, die heeft cel null) die het
    // bord ook echt verandert, is een stap terug waard. Een figuur alleen
    // aantikken om hem vast te pakken verandert niets.
    const voor = puzzle.kind === 'kamer' && args[0] !== null ? bordFoto(state) : null;
    const voorTekst = voor && JSON.stringify(voor);
    if (puzzle.kind === 'latin') cycleLatin(puzzle, state, ...args);
    else if (puzzle.kind === 'kamer') zetNeer(puzzle, state, ...args);
    else cycleMark(puzzle, state, ...args);
    if (voor && voorTekst !== JSON.stringify(bordFoto(state))) {
      state.geschiedenis = [...state.geschiedenis, voor].slice(-TERUG_MAX);
    }
    state.wrong = new Set();
    state.fout = new Set();
    state.goed = new Set();
    state.note = null;
    // Alleen bij de overgang: wie na het oplossen nog een figuur verschuift
    // en terugzet, krijgt het blad niet bij elke klik opnieuw.
    const was = state.solved;
    if (isSolved(puzzle, state)) {
      state.solved = true;
      state.note = { kind: 'good', text: `Opgelost. Het antwoord: ${puzzle.question.answer}.` };
    }
    persist();
    draw();
    if (state.solved && !was) netOpgelost();
  }

  const actions = {
    terug() {
      const foto = state.geschiedenis.at(-1);
      if (foto == null) return;
      state.geschiedenis = state.geschiedenis.slice(0, -1);
      zetBordTerug(state, foto);
      state.wrong = new Set();
      state.fout = new Set();
      state.goed = new Set();
      state.note = null;
      // Opgelost blijft opgelost: wie na de ontknoping een figuur terugzet,
      // krijgt het blad niet opnieuw en verliest zijn zaak niet.
      persist();
      draw();
    },
    check() {
      const was = state.solved;
      if (!was) state.hulp += 1;
      const { wrong, goed, filled, total } = inspect(puzzle, state);
      state.wrong = wrong;
      state.fout = wrong;
      state.goed = goed;
      // Een controle hoort te laten zien wat er aan de hand is, niet het
      // alleen te tellen. Groen om wat klopt, rood om wat niet klopt, en in
      // het bericht staan beide aantallen - anders weet je na "vier kloppen
      // niet" nog steeds niet welke van je twaalf je mag laten staan.
      const juist = goed.size;
      if (wrong.size) {
        state.note = {
          kind: 'bad',
          text: juist
            ? hoofdletter(`${telwoord(juist)} ${juist === 1 ? 'staat' : 'staan'} goed (groen omcirkeld), ${telwoord(wrong.size)} ${wrong.size === 1 ? 'staat' : 'staan'} verkeerd (rood).`)
            : hoofdletter(`${telwoord(wrong.size)} ${wrong.size === 1 ? 'staat' : 'staan'} verkeerd. ${wrong.size === 1 ? 'Die is' : 'Die zijn'} rood omcirkeld.`),
        };
      } else if (filled < total) {
        state.note = {
          kind: 'ok',
          text: `Alles wat er staat is goed: ${telwoord(juist)} van de ${total}. Nog ${telwoord(total - filled)} te gaan.`,
        };
      } else {
        state.solved = true;
        state.note = { kind: 'good', text: `Helemaal goed. Het antwoord: ${puzzle.question.answer}.` };
      }
      persist();
      draw();
      if (state.solved && !was) netOpgelost();
    },
    hint() {
      if (!state.solved) state.hulp += 1;
      state.wrong = new Set();
      state.fout = new Set();
      state.goed = new Set();
      const hint = puzzle.kind === 'kamer' ? kamerHint(puzzle, state) : nextHint(puzzle, state);
      state.note = hint
        ? { kind: 'ok', text: hint.text }
        : { kind: 'ok', text: 'Er valt niets meer bij te zeggen: alles wat waar is, staat er al.' };
      const was = state.solved;
      if (isSolved(puzzle, state)) state.solved = true;
      persist();
      draw();
      if (state.solved && !was) netOpgelost();
    },
    reveal() {
      // Eén misklik mag een puzzel niet verpesten.
      const bezig = Object.keys(state.plaats).length || Object.keys(state.marks).length;
      if (bezig && !window.confirm('De hele oplossing invullen? Daarmee is de puzzel voorbij.')) return;
      fillSolution(puzzle, state);
      state.geschiedenis = [];
      state.onthuld = true;
      state.wrong = new Set();
      state.fout = new Set();
      state.goed = new Set();
      state.solved = true;
      state.note = { kind: 'ok', text: `De oplossing staat op het bord. Het antwoord: ${puzzle.question.answer}.` };
      persist();
      draw();
      toonOntknoping();
    },
    // `zonderVragen`: Opnieuw proberen op het blad van een padstap. Daar koos
    // de speler het al; nog eens vragen of alles weg mag is dubbel.
    reset(opties) {
      const bezig = Object.keys(state.plaats).length || Object.keys(state.marks).length || state.kruis.size;
      if (bezig && opties?.zonderVragen !== true && !window.confirm('Alles wissen en opnieuw beginnen?')) return;
      state.onthuld = false;
      state.marks = puzzle.kind === 'assign' ? emptyMarks(puzzle) : {};
      state.plaats = {};
      state.kruis = new Set();
      state.schets = {};
      state.geschiedenis = [];
      state.struck = new Set();
      state.wrong = new Set();
      state.fout = new Set();
      state.goed = new Set();
      state.solved = false;
      state.hulp = 0;
      state.note = null;
      stappenOpen = null;
      clearProgress(puzzle.id);
      sluitOntknoping();
      draw();
    },
    ontknoping() {
      toonOntknoping();
    },
    kruisjes() {
      // De kruisjes die het bord zelf zet zodra iemand staat. Ze volgen
      // dwingend uit de regel, dus ze schelen werk - maar ze nemen je ook
      // de stap af die je misschien juist zelf wilde zetten.
      zetKruisjesVanzelf(!kruisjesVanzelf());
      state.note = {
        kind: 'ok',
        text: kruisjesVanzelf()
          ? 'Het bord kruist weer zelf af waar niemand meer kan staan.'
          : 'Het bord kruist niets meer vanzelf af; je zet ze zelf met Uitsluiten.',
      };
      draw();
    },
    rand() {
      // De sierlijst eromheen aan of uit. Hij kost bij een klein bord ruim
      // een derde van de breedte; op een telefoon staat hij daarom vanzelf
      // uit, en wie hem wil kan hem aanzetten.
      zetRand(!randAan());
      state.note = {
        kind: 'ok',
        text: randAan()
          ? 'De lijst staat weer om het bord.'
          : 'De lijst is eraf; het bord mag de hele breedte hebben.',
      };
      draw();
    },
    print() {
      // De regels klappen open in opPrint hieronder, ook bij Cmd+P.
      window.print();
    },
    async share() {
      const url = location.href;
      try {
        await navigator.clipboard.writeText(url);
        state.note = {
          kind: 'ok',
          text: 'Link gekopieerd. Bewaar hem of maak er een bladwijzer van: deze link geeft altijd exact deze puzzel terug, met hetzelfde decor en dezelfde namen.',
        };
      } catch {
        state.note = { kind: 'ok', text: url };
      }
      draw();
    },
  };

  // Ctrl+Z (Cmd+Z op een Mac) doet hetzelfde als Terug. Niet in een
  // tekstveld, waar het van de browser is; zonder Shift, want dat is
  // opnieuw doen, en dat is er niet.
  if (puzzle.kind === 'kamer') {
    // Ingedrukt houden herhaalt niet: dat veegde in een tel dertig stappen
    // weg. En niet terwijl het blad van de ontknoping openstaat, want dan
    // verandert het bord erachter zonder dat je het ziet.
    const opToets = (e) => {
      if (!play.isConnected) { document.removeEventListener('keydown', opToets); return; }
      if ((e.key ?? '').toLowerCase() !== 'z' || e.shiftKey || e.altKey || !(e.ctrlKey || e.metaKey)) return;
      if (e.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
      if (e.repeat || document.querySelector('dialog[open]')) { e.preventDefault(); return; }
      e.preventDefault();
      actions.terug();
    };
    document.addEventListener('keydown', opToets);
  }

  draw();
  // Een opgeloste zaak opnieuw geopend: het blad staat er weer, zonder
  // confetti, in de vorm waarin hij is opgelost (zelf of met Oplossing).
  if (state.solved) toonOntknoping({ opnieuw: true });
}

// ----------------------------------------------------------------- kop

function head(puzzle, pad = null) {
  const mech = MECHANIC_BY_ID.get(puzzle.mechaniek);
  const deel = (tekst) => el('span', { text: tekst });
  const sep = () => el('span', { class: 'sep', text: '·' });

  // Een puzzel uit de bibliotheek heeft een eigen naam - "Eerste zaak",
  // "Natte voeten". Die stond nergens op de pagina; er stond alleen het
  // algemene "Regenstad: Wie deed het?". Nu staat de echte naam boven, en in
  // de tab, en het algemene eronder.
  const uitCatalogus = CATALOG.find((e) => puzzleId(catalogSettings(e)) === puzzle.id);
  const kop = uitCatalogus?.titel ?? puzzle.title;
  try {
    document.title = `${kop} · Reconstructie`;
  } catch {
    /* geen document, geen titel */
  }

  // Op het pad zegt de kruimel waar je bent op het pad (docs/UX.md).
  const crumbs = pad ? el('div', { class: 'crumbs crumbs-pad' }, [
    el('a', { href: '#/pad', text: 'Het pad' }),
    sep(),
    deel(`stap ${pad.k} van ${pad.aantal}`),
    sep(),
    deel(`${pad.maat} bij ${pad.maat}`),
  ]) : el('div', { class: 'crumbs' }, [
    el('a', { href: `#/puzzels?wereld=${puzzle.world.id}`, text: `${puzzle.world.icon} ${puzzle.world.name}` }),
    sep(),
    deel(mech?.name ?? puzzle.mechaniek),
    sep(),
    deel(`${puzzle.niveauLabel} (${puzzle.niveau}/${LEVEL_IDS.length})`),
    sep(),
    deel(puzzle.depth === 1 ? 'doorstrepen volstaat' : 'aanname nodig'),
  ]);

  return {
    decor: el('div', { class: 'puzzel-genre', style: genreStijl(puzzle.world) }, [
      el('div', { class: 'scene-wrap' }, sceneVoor(puzzle.world.id, puzzle.world.accent)),
    ]),
    // Het verhaal en de vraag. Op een breed scherm staat de vraag niet hier
    // maar boven aan de aanwijzingen (zie vraagBlok); app.css verbergt dan
    // de zijkant.
    kop: el('div', { class: 'puzzle-head' }, [
      el('div', { class: 'puzzle-verhaal' }, [
        crumbs,
        el('h1', { text: kop }),
        // De ondertitel is de algemene naam van de zaak ("Regenstad: Wie is
        // de dief?"). Bij een zelfgemaakte puzzel is dat precies wat er al
        // boven staat, en dan stond er twee keer dezelfde regel.
        kop === puzzle.title ? null : el('p', { class: 'puzzel-ondertitel', text: puzzle.title }),
        // Het hele verhaal, zonder Lees verder (Guus, 2026-11-18).
        el('p', { class: 'intro' }, el('span', { class: 'intro-tekst', text: puzzle.intro })),
      ]),
      el('div', { class: 'puzzle-zijkant' }, vraagBlok(puzzle)),
    ]),
  };
}

// De vraag. Hij staat twee keer in de pagina: in de kop, en boven aan de
// aanwijzingen (in het blad op een telefoon, waar je de kop niet ziet).
// Op het scherm staan de spelregels alleen onder de aanwijzingen
// (uitlegNodes); twee keer dezelfde regels was er één te veel (Guus,
// 2026-11-20). De kopie hier is alleen voor papier, waar ze op het tweede
// vel boven de aanwijzingen horen (app.css verbergt hem op het scherm).
function vraagBlok(puzzle, extra = '') {
  return el('div', { class: `vraagblok ${extra}`.trim() }, [
    el('div', { class: 'question' }, [
      el('span', { class: 'label', text: 'De vraag' }),
      el('b', { text: puzzle.question.text }),
    ]),
    extra === 'aanwijzingen-vraag' ? spelregelBlok(puzzle) : null,
  ]);
}

// De spelregels bij de puzzel. Dichtgeklapt, want wie het spel kent heeft ze
// niet nodig - maar wie zich afvraagt of "naast" ook door een muur heen gaat,
// hoeft er niet naar te raden.
function spelregelBlok(puzzle) {
  const regels = spelregelsVan(puzzle.mechaniek);
  if (!regels) return el('span', {});
  const lijst = el('ul', { class: 'regellijst' });
  for (const r of regels.regels) lijst.append(el('li', { text: r }));
  // De zin over de figuur waar het om draait, hangt af van wat voor zaak
  // het is: een moord, een verdwijning of een diefstal.
  if (puzzle.zaak?.regel) lijst.append(el('li', { text: puzzle.zaak.regel }));

  // Wat "tegen de rotswand" betekent.
  //
  // Elke wereld heeft eigen woorden voor de buitenrand van het bord: tegen
  // de buitenmuur, tegen de rotswand, aan de rand van het woud, tegen de
  // glazen gevel. Die staan in een aanwijzing alsof het een ding is - en
  // dan zoek je op het bord naar een rotswand die er niet staat. Het is
  // geen ding maar een plek: de buitenste ring vakjes. Dat stond nergens.
  const w = puzzle.woorden;
  if (w?.randZin) {
    lijst.append(el('li', {
      text: `"${hoofdletter(w.randZin)}" is geen voorwerp maar een plek: het betekent op de buitenste rij of kolom van het bord.`,
    }));
  }
  if (w?.hoekZin) {
    lijst.append(el('li', {
      text: `"${hoofdletter(w.hoekZin)}" betekent op een van de vier hoekvakjes.`,
    }));
  }
  const blok = el('details', { class: 'spelregels' }, [
    el('summary', { text: regels.kop }),
    lijst,
  ]);
  return blok;
}

function cluePanel(puzzle, state, knopVoorAanwijzing) {
  if (puzzle.kind === 'latin' && !puzzle.clues.length) {
    return el('div', {}, [
      el('p', { class: 'label', text: 'Hoe dit werkt' }),
      el('p', {
        class: 'row-sub',
        text: 'Elke naam komt in elke rij precies één keer voor, en in elke kolom precies één keer. De grijze vakjes staan vast. Klik een leeg vakje om er namen door te lopen.',
      }),
      el('p', { class: 'legend', text: 'Het omlijnde vakje is waar de vraag over gaat.' }),
      latinLegenda(puzzle),
    ]);
  }

  // De feiten uit de inleiding staan hier nog een keer. Ze beperken de
  // oplossing net zo hard als een aanwijzing; stonden ze alleen in het
  // verhaal, dan kom je bij het natellen een aanwijzing tekort.
  //
  // Zonder nummers, net als de aanwijzingen: V1, V2 en 1 tot en met 21
  // zeiden de speler niets, want de volgorde betekent niets
  // (specs/clues-on-phone.md).
  const feitenBlok = feitenVan(puzzle.feiten);

  const knopVoor = (clue) => knopVoorAanwijzing(clue, 'lijst');

  // De hints die de speler heeft opgevraagd, als gewone aanwijzingen achter
  // de andere, want ze zijn niet minder waar dan de rest - je hebt ze alleen
  // zelf gevraagd. Hun `n` loopt door na de vaste aanwijzingen; dat is
  // alleen de sleutel voor het wegstrepen, de speler ziet hem niet.
  const extraClues = (state.extra ?? []).map((c, i) => ({
    n: puzzle.clues.length + i + 1,
    text: zinVoor(c, puzzle.woorden),
    ruw: c,
  }));

  const blokken = [feitenBlok];

  if (puzzle.kind === 'kamer') {
    blokken.push(...perNaam(puzzle, state.extra ?? [], knopVoor));
  } else {
    const list = el('div', { class: 'clues' });
    for (const clue of puzzle.clues) list.append(knopVoor(clue));
    blokken.push(list);
  }

  // Bij het speurdoku staan de extra aanwijzingen al bij de naam waar ze
  // over gaan; nog een keer apart eronder zou dezelfde zin twee keer zijn.
  if (extraClues.length && puzzle.kind !== 'kamer') {
    const lijst = el('div', { class: 'clues' });
    for (const clue of extraClues) lijst.append(knopVoor(clue));
    blokken.push(
      el('p', { class: 'label', text: `Extra aanwijzingen (${extraClues.length})` }),
      lijst,
    );
  }

  blokken.push(el('p', { class: 'legend', text: 'Klik een aanwijzing weg als je hem hebt gebruikt.' }));
  return el('div', {}, blokken);
}

// Wat vaststaat, als blok. Ook in het kastje onder Iedereen.
function feitenVan(feiten = []) {
  if (!feiten.length) return null;
  return el('div', { class: 'feiten' }, [
    el('p', { class: 'label', text: 'Wat vaststaat' }),
    el('div', { class: 'clues' }, feiten.map((tekst) => el('div', { class: 'clue clue-feit' }, [
      el('span', { class: 'clue-text', text: tekst }),
    ]))),
  ]);
}

// Een aanwijzing om weg te strepen. `n` is alleen de sleutel in
// state.struck; de speler ziet geen nummer. `waar` ('lijst' of 'kastje')
// houdt de focussleutel uniek, want dezelfde zin staat op meer plekken.
function aanwijzingKnop(clue, state, opnieuw, waar) {
  const done = state.struck.has(clue.n);
  const btn = el('button', {
    class: 'clue',
    type: 'button',
    'aria-pressed': String(done),
    'data-focus': waar === 'kastje' ? `kastje-${clue.n}` : null,
  }, [el('span', { class: 'clue-text', text: clue.text })]);
  btn.addEventListener('click', () => {
    if (done) state.struck.delete(clue.n);
    else state.struck.add(clue.n);
    opnieuw();
  });
  return btn;
}

// Over het slachtoffer staat nooit iets (zie zet() in generate-rooms.js).
// Daar stond een zin bij die uitlegde waarom; Guus (2026-11-18): "dat hoeft
// niet". Het kopje met "de bestolene" zegt genoeg, dus bij hem staat niets.
function nietsOver(puzzle, p) {
  return p === puzzle.slachtofferIdx
    ? null
    : 'Hierover staat niets. Deze plek volgt uit de rest: als alle anderen staan, is er nog één vakje over.';
}

// De aanwijzingen op een hoop was bij zestien bij zestien een lijst van
// vierenvijftig zinnen waarin je niet terugvond wat er over Hendrik gezegd
// was. Nu staan ze onder de naam waar ze over gaan.
//
// Elke naam krijgt een kopje, ook als er niets over hem gezegd wordt.
//
// Een aanwijzing over twee mensen staat hier één keer, onder de naam waar de
// zin mee begint: "Ada stond ten noorden van Bram" staat bij Ada. Tot
// 2026-11-18 stond hij bij Ada én bij Bram, en dan leest een lijst van vijf
// namen als dezelfde zinnen twee keer (Guus, op het Rietveld College:
// "bij dezelfde personen dezelfde aanwijzingen"). Wie dan nergens meer een
// eigen regel heeft, krijgt een verwijzing naar de naam waar hij wel staat,
// geen nummer: die zeiden de speler niets.
//
// Het kastje onder de namen op een telefoon houdt de zin wel bij allebei
// (aanwijzingenPerPersoon in src/aanwijzingen.js): daar zie je maar één
// naam tegelijk, en wie Bram kiest wil lezen wat er over Bram gezegd is.
//
// Tellingen ("in de keuken stonden precies twee mensen") gaan over niemand
// in het bijzonder en staan apart, onderaan.
// "Ada", "Ada en Bram", "Ada, Bram en Cas".
function opsomming(namen) {
  return namen.length < 2 ? namen.join('') : `${namen.slice(0, -1).join(', ')} en ${namen.at(-1)}`;
}

function perNaam(puzzle, extra, knopVoor) {
  const { perPersoon, algemeen } = aanwijzingenPerPersoon(puzzle, extra);

  const uit = [];

  // Iedereen op het bord langs, in de volgorde van het palet, zodat de
  // lijst dezelfde volgorde heeft als de penningen erboven.
  // "Wie op het kleed stond, ..." heeft geen p maar één genoemde (ref).
  const eigenaar = (r) => r?.p ?? r?.ref;
  for (let p = 0; p < puzzle.personen.length; p++) {
    // De persoon om wie het draait (de dode, de vermiste, de bestolene)
    // staat niet in de lijst: geen aanwijzing noemt hem, dus er is niets
    // over hem te lezen (Guus, 2026-11-18: "die naam ... weg laten").
    if (p === puzzle.slachtofferIdx) continue;
    const mijn = perPersoon[p].filter((clue) => eigenaar(clue.ruw) === p);
    const elders = [...new Set(perPersoon[p]
      .filter((clue) => clue.ruw && eigenaar(clue.ruw) !== p)
      .map((clue) => puzzle.personen[eigenaar(clue.ruw)]))];
    // Een naam waar niets over gezegd wordt, werd hier overgeslagen. Op een
    // bord van vijf stonden er dan vier namen in de lijst, en dat leest als
    // een fout: alsof die ene vergeten is.
    //
    // Hij is niet vergeten, hij is overbodig. De aanwijzingen moeten samen de
    // oplossing vastleggen, en wat daarna nog weg kan, gaat weg (zie snoei in
    // generate-rooms.js) - dus als iemands plek al volgt uit de rest, blijft
    // er niets over om over hem te zeggen. Dat is geen gat maar het laatste
    // zetje, en het hoort er dus te staan.
    const leeg = !mijn.length;
    const kop = el('p', { class: 'clue-kop' }, [
      el('span', { class: 'clue-kop-naam', text: puzzle.personen[p] }),
      p === puzzle.slachtofferIdx
        ? el('span', { class: 'clue-kop-merk', text: puzzle.zaak?.rolwoord ?? 'het slachtoffer' })
        : null,
    ]);
    const lijst = el('div', { class: 'clues' });
    for (const clue of mijn) lijst.append(knopVoor(clue));
    const leegZin = elders.length
      ? `Staat in een aanwijzing bij ${opsomming(elders)}.`
      : nietsOver(puzzle, p);
    uit.push(el('div', { class: leeg ? 'clue-groep clue-groep-leeg' : 'clue-groep', 'data-persoon': String(p) }, [
      kop,
      leeg
        ? (leegZin ? el('p', { class: 'clue-leeg', text: leegZin }) : null)
        : lijst,
    ]));
  }

  if (algemeen.length) {
    const lijst = el('div', { class: 'clues' });
    for (const clue of algemeen) lijst.append(knopVoor(clue));
    uit.push(el('div', { class: 'clue-groep', 'data-persoon': 'iedereen' }, [
      el('p', { class: 'clue-kop' }, [el('span', { class: 'clue-kop-naam', text: 'Over iedereen' })]),
      lijst,
    ]));
  }
  return uit;
}



// Een blok achter een klepje, met de stand onthouden. De legenda en de
// aanwijzingen zijn allebei dingen die je soms nodig hebt en soms in de weg
// vindt zitten - en op een telefoon schelen ze een scherm.
function klepje(sleutel, kop, standaard, inhoud) {
  const open = paneelOpen(sleutel, standaard);
  const blok = el('details', { class: 'paneel', 'data-paneel': sleutel, open: open ? '' : null }, [
    el('summary', { text: kop }),
    el('div', { class: 'paneel-binnen' }, inhoud),
  ]);
  blok.addEventListener('toggle', () => zetPaneel(sleutel, blok.open));
  return blok;
}

// De bediening van het bord. Dit was één alinea van tien zinnen, en Guus
// (2026-11-18) vond het een lap tekst: nu een kopje per stand, met het
// woord van de knop vet, zodat je meteen ziet waar je moet lezen.
function bedieningUitleg(vanzelf) {
  const blok = (kop, delen) => el('div', { class: 'bediening-blok' }, [
    el('h4', { text: kop }),
    el('p', {}, delen.map((d) => (typeof d === 'string' ? d : el('b', { text: d.b })))),
  ]);
  return [
    el('div', { class: 'bediening' }, [
      blok('De regel', ['Precies ', { b: 'één verdachte per rij en per kolom' }, '. Op een meubelstuk staat niemand, behalve als je erop kunt zitten, liggen, staan of rijden: een stoel, een bed, een kleed, een paard.']),
      blok('Neerzetten', ['Kies onder de namen een figuur en klik een leeg vakje. ', { b: 'Klik op een figuur' }, ' op het bord om hem op te pakken, ', { b: 'nog een keer' }, ' en hij gaat eraf.']),
      blok('Schetsen', ['Zet de ', { b: 'beginletter' }, ' van een figuur in een vakje: een notitie van wie daar zou kunnen staan.']),
      blok('Uitsluiten', ['Zet je ', { b: 'eigen kruisjes' }, '. Tik daarna een naam aan en je staat weer op Neerzetten.']),
      blok('Terug', [{ b: 'Terug' }, ' of ', { b: 'Ctrl+Z' }, ' maakt je laatste zet ongedaan.']),
      vanzelf
        ? blok('Kruisjes vanzelf (aan)', ['Zet je iemand neer, dan ', { b: 'kruist het bord zelf af' }, ' waar niemand meer kan staan en verbergt het schetsletters die niet meer kunnen. Pak je hem op, dan komen ze terug. Uitzetten kan met de knop onder het bord.'])
        : blok('Kruisjes vanzelf (uit)', ['Het bord zet ', { b: 'zelf geen kruisjes' }, ' en laat al je schetsletters staan.']),
    ]),
  ];
}

// De zwevende knop op een smal scherm. Hij legt dezelfde kolom met
// aanwijzingen als blad over de onderste helft van het scherm, zodat je het
// bord erboven houdt en er zelfs op kunt blijven zetten. Geen kopie van de
// lijst: wegstrepen in het blad is wegstrepen in de lijst. De knop staat
// alleen in beeld zolang de lijst dat niet is - wie er al bij is gescrold,
// heeft hem niet nodig. Op een breed scherm verbergt app.css hem helemaal.
function aanwijzingenKnop(kolom) {
  const knop = el('button', { class: 'aanwijzingen-knop', type: 'button' });
  const zet = (open) => {
    kolom.classList.toggle('aanwijzingen-blad', open);
    if (open) {
      const paneel = kolom.querySelector('details.paneel');
      if (paneel) paneel.open = true;
      kolom.scrollTop = 0;
    }
  };
  knop.addEventListener('click', () => zet(true));
  const sluiter = () => {
    const dicht = el('button', { class: 'aanwijzingen-sluit', type: 'button', text: 'Sluiten', 'aria-label': 'Aanwijzingen sluiten' });
    dicht.addEventListener('click', () => zet(false));
    return dicht;
  };

  // Pas weg als de lijst de onderste derde van het scherm voorbij is: een
  // kop die net onderaan piept, is nog geen lijst die je kunt lezen.
  const kijker = new IntersectionObserver(([ding]) => {
    if (!knop.isConnected) { kijker.disconnect(); return; }
    knop.classList.toggle('aanwijzingen-knop-weg', ding.isIntersecting);
  }, { rootMargin: '0px 0px -35% 0px' });
  kijker.observe(kolom);
  const opEscape = (e) => {
    if (!knop.isConnected) { document.removeEventListener('keydown', opEscape); return; }
    if (e.key === 'Escape') zet(false);
  };
  document.addEventListener('keydown', opEscape);

  return { knop, sluiter };
}

// Dicht onder het bord, waar ze anders het net van je scherm duwen (Guus,
// 2026-11-20: "begin standaard met alles ingeklapt"). Op een breed scherm
// staan ze in een eigen kolom naast het bord en duwen ze niets weg; daar
// was dicht alleen een lege kolom met één kop.
function aanwijzingenStandaardOpen() {
  return window.matchMedia('(min-width: 1100px)').matches;
}

// Onder de aanwijzingen: wat er op het bord staat, hoe je het bedient en de
// regels, in die volgorde (Guus, 2026-11-20).
function uitlegNodes(puzzle) {
  const regels = el('div', { class: 'regels-onder' }, spelregelBlok(puzzle));
  if (puzzle.kind !== 'kamer') return [regels];
  return [
    klepje('legenda', 'Wat er op het bord staat', false, [renderLegenda(puzzle)]),
    klepje('uitleg', 'Hoe je dit bord bedient', false, bedieningUitleg(kruisjesVanzelf())),
    regels,
  ];
}

function boardNodes(puzzle, state, onCell, toonMeubel, actions, knopVoorAanwijzing) {
  if (puzzle.kind === 'kamer') {
    const vanzelf = kruisjesVanzelf();
    return [
      personenPalet(puzzle, state, onCell, knopVoorAanwijzing, actions.terug),
      el('div', { class: 'board-wrap' }, renderKamerbord(
        puzzle, state, { klikCel: onCell, klikMeubel: toonMeubel },
        { rand: randAan(), kruisjesVanzelf: vanzelf },
      )),
      bordschakelaars({
        kruisjes: actions.kruisjes, rand: actions.rand,
        kruisjesAan: vanzelf, randAan: randAan(),
      }),
    ];
  }
  if (puzzle.kind === 'latin') {
    return [renderLatin(puzzle, state.marks, onCell, state.wrong)];
  }
  const nodes = [];
  if (puzzle.graph) nodes.push(renderMap(puzzle));
  const blokken = blokkenVan(puzzle);
  for (const blok of blokken.filter((b) => b.soort === 'anker')) {
    nodes.push(renderBlok(puzzle, blok, state.marks[blok.id] ?? {}, onCell, state.wrong));
  }
  const paren = blokken.filter((b) => b.soort === 'paar');
  if (paren.length) {
    nodes.push(el('p', {
      class: 'label blok-kop',
      text: paren.length === 1 ? 'En tussen die twee onderling' : 'En tussen de categorieën onderling',
    }));
    // Het voorbeeld komt uit deze puzzel. Eerder stond er een vaste zin met
    // een hotel in, en dat hotel bestond in de meeste puzzels niet.
    const v = paren[0];
    const voorbeeld = `${v.rij.items[0]} en ${v.kolom.items[0]} bij elkaar horen`;
    nodes.push(el('p', {
      class: 'legend',
      text: `Hier noteer je wat je weet zonder dat er een verdachte bij genoemd wordt - bijvoorbeeld dat ${voorbeeld}. Je hebt deze blokken niet nodig om de vraag te beantwoorden, maar met zo'n aanwijzing kom je er wel sneller.`,
    }));
    for (const blok of paren) {
      nodes.push(renderBlok(puzzle, blok, state.marks[blok.id] ?? {}, onCell, state.wrong));
    }
  }
  nodes.push(el('p', {
    class: 'legend',
    text: 'Klik een vakje om te wisselen tussen leeg, kruis en vink. Een vink streept de rest van zijn rij en kolom automatisch door.',
  }));
  return nodes;
}

// De verdachten als penningen om op te pakken. De gekozen penning licht op.
//
// Onder de namen een kastje met de aanwijzingen over wie je net koos. Een
// tester op een telefoon (2026-11-16) scrolde heen en weer tussen de
// aanwijzingen onder het bord en het bord zelf, en wist onderweg niet meer
// over wie de zin ging. Nu staat de zin onder de naam die je aantikt, en op
// een smal scherm plakken namen en kastje samen bovenaan terwijl je langs
// het bord scrolt (zie .palet-plak in app.css). Op een breed scherm staat
// het kastje er niet: daar staat de hele lijst al naast het bord.
//
// Namen, kastje en standen plakken samen. In 2026-11-10 plakte de hele
// balk en lag hij te dik over het bord; daarna plakten alleen namen en
// kastje, en dan gleed het kastje over de standen heen (Guus, 2026-12-08,
// op een schermafdruk: "de pagina moet meeschuiven"). Een halve knop onder
// een zin is erger dan één rij bord minder.
//
// Twee rijen, niet één. Uitsluiten en Schetsen stonden achter de laatste
// verdachte aan, en op een bord met zestien namen betekende dat: eerst
// zestien penningen voorbij schuiven voordat je bij je potlood bent. Nu
// staan de namen boven en de standen eronder, altijd op dezelfde plek.
// Verder dan die standen gaat deze balk niet: wat je maar één keer instelt
// staat onder het bord, zie bordschakelaars.
//
// Drie standen, niet twee. Neerzetten was wat je kreeg als Uitsluiten en
// Schetsen allebei uit stonden, en had dus geen knop. Een tester op een
// telefoon (2026-11-16) zocht hem en vond hem niet, en zag ook niet in welke
// stand ze zat: twee lichte knoppen die allebei uit staan zeggen niets. Nu
// is het één keuze uit drie, en de gekozen stand is gevuld en vet, zodat je
// altijd ziet wat je volgende klik doet.
function personenPalet(puzzle, state, onCell, knopVoorAanwijzing, terug) {
  const balk = el('div', { class: 'palet' });
  const namen = el('div', { class: 'palet-namen' });
  const standen = el('div', { class: 'palet-standen', role: 'group', 'aria-label': 'Wat een klik op het bord doet' });
  const indeling = aanwijzingenPerPersoon(puzzle, state.extra ?? []);
  const kastje = aanwijzingenKastje(puzzle, state, indeling, knopVoorAanwijzing);
  // Terug staat naast de standen en niet erin: het is geen stand, het doet
  // meteen iets. Daarom omlijnd en niet gevuld, en grijs als er niets is
  // om terug te zetten.
  const terugKnop = el('button', {
    class: 'palet-terug',
    type: 'button',
    title: 'Laatste zet ongedaan maken (Ctrl+Z)',
    'aria-label': 'Terug',
    'aria-keyshortcuts': 'Control+Z Meta+Z',
    'data-focus': 'terug',
    disabled: state.geschiedenis.length ? null : '',
  }, [el('span', { class: 'palet-terug-pijl', 'aria-hidden': 'true' }), el('span', { class: 'palet-terug-woord', text: 'Terug' })]);
  // Een getekende pijl: het teken ↶ kwam in het lettertype van de knoppen
  // uit als een dun haakje dat je op een telefoon niet als pijl herkende.
  terugKnop.firstChild.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>';
  terugKnop.addEventListener('click', terug);
  // De standen plakken mee, onder het kastje (Guus, 2026-12-08). Bleven ze
  // achter, dan schoof het plakkende kastje er bij het scrollen overheen en
  // zag je Neerzetten en Schetsen half onder de zin verdwijnen.
  balk.append(
    el('div', { class: 'palet-plak' }, [namen, kastje, el('div', { class: 'palet-bediening' }, [standen, terugKnop])]),
  );
  puzzle.personen.forEach((naam, i) => {
    const geplaatst = state.plaats[i] != null;
    const isLijk = i === puzzle.slachtofferIdx;
    const knop = el('button', {
      class: isLijk ? 'palet-knop palet-lijk' : 'palet-knop',
      type: 'button',
      'aria-pressed': String(state.gekozen === i),
      'data-geplaatst': geplaatst ? '1' : null,
      'data-focus': `naam-${i}`,
    }, [
      el('span', { class: 'palet-portret' }, isLijk
        ? slachtofferElement(i, naam.charAt(0).toUpperCase(), 26, geslachtVan(naam), puzzle.zaak?.merk)
        : portretElement(i, naam.charAt(0).toUpperCase(), 26, geslachtVan(naam))),
      el('span', { text: naam }),
    ]);
    knop.addEventListener('click', () => onCell(null, i));
    namen.append(knop);
  });

  // Iedereen: de tellingen die over niemand in het bijzonder gaan, en wat
  // vaststaat. Geen figuur om neer te zetten, dus geen portret. Zonder
  // zulke zinnen is er niets te laten zien, en dan staat de knop er niet.
  if (heeftIedereen(indeling)) {
    const iedereen = el('button', {
      class: 'palet-knop palet-iedereen',
      type: 'button',
      'aria-pressed': String(state.leesNaam === 'iedereen'),
      'data-focus': 'iedereen',
    }, [el('span', { text: 'Iedereen' })]);
    iedereen.addEventListener('click', () => onCell(null, 'iedereen'));
    namen.append(iedereen);
  }

  // Neerzetten draagt de beginletter van wie je vasthebt: dat is wat er op
  // het bord komt te staan. Schetsen zet in plaats daarvan alleen die letter
  // als notitie in het vakje; Uitsluiten zet je eigen kruisje.
  const letter = (puzzle.personen[state.gekozen] ?? '?').charAt(0).toUpperCase();
  for (const [stand, klasse, fiche, naam] of [
    ['zet', 'palet-zet', letter, 'Neerzetten'],
    ['schets', 'palet-schets', '✎', 'Schetsen'],
    ['kruis', 'palet-kruis', '✕', 'Uitsluiten'],
  ]) {
    const knop = el('button', {
      class: `palet-stand ${klasse}`,
      type: 'button',
      'aria-pressed': String(state.stand === stand),
    }, [el('span', { class: 'palet-fiche', text: fiche, 'aria-hidden': 'true' }), el('span', { text: naam })]);
    knop.addEventListener('click', () => onCell(null, stand));
    standen.append(knop);
  }

  return balk;
}

// Het kastje onder de namen: wat er gezegd wordt over wie je net koos.
// Dezelfde knoppen als in de lijst, dus wegstrepen hier is wegstrepen daar.
function aanwijzingenKastje(puzzle, state, indeling, knopVoorAanwijzing) {
  const wie = state.leesNaam;
  const iedereen = wie === 'iedereen';
  const naam = iedereen ? 'iedereen' : puzzle.personen[wie];
  const kastje = el('div', {
    class: 'palet-kastje',
    role: 'region',
    // Geen aria-live: draw() vervangt het kastje bij elke tik, en een
    // vervangen knoop wordt niet voorgelezen. De gekozen naam staat al als
    // aria-pressed op zijn knop.
    'aria-label': `Aanwijzingen over ${naam ?? 'niemand'}`,
    'data-van': String(wie),
  });
  if (iedereen) {
    const feiten = feitenVan(indeling.feiten);
    if (feiten) kastje.append(feiten);
    if (indeling.algemeen.length) {
      kastje.append(el('div', { class: 'clues' }, indeling.algemeen.map((c) => knopVoorAanwijzing(c, 'kastje'))));
    }
    return kastje;
  }
  const mijn = indeling.perPersoon[wie] ?? [];
  const leegZin = nietsOver(puzzle, wie);
  if (mijn.length) kastje.append(el('div', { class: 'clues' }, mijn.map((c) => knopVoorAanwijzing(c, 'kastje'))));
  else if (leegZin) kastje.append(el('p', { class: 'clue-leeg', text: leegZin }));
  return kastje;
}

// De twee schakelaars die bij het bord horen, maar niet in de plakkende balk.
//
// Ze stonden er wel, naast Uitsluiten en Schetsen, en dat kostte te veel.
// (Sinds 2026-11-16 staat daar ook Neerzetten; het argument geldt nog steeds.)
// Op een telefoon braken hun teksten over twee en drie regels; de balk werd
// daardoor 144 pixels hoog en dekte samen met de kop een kwart van het scherm
// af - en die balk plakt, dus dat kwart zat permanent over de puzzel heen.
//
// Het verschil is wat je ermee doet. Uitsluiten en Schetsen zijn standen:
// je wisselt er voortdurend tussen terwijl je puzzelt, dus die horen binnen
// handbereik te blijven. Deze twee zet je één keer per puzzel goed. Die
// mogen onder het bord staan, waar ze de ruimte hebben.
//
// Ze zien er ook met opzet anders uit: hoekig, met het woordje "aan" of
// "uit" erin, omdat ze niets veranderen aan wat een klik op het bord doet.
function bordschakelaars(acties) {
  const schakel = (naam, aan, fn) => {
    const b = el('button', {
      class: 'palet-schakel',
      type: 'button',
      'aria-pressed': String(aan),
    }, [
      el('span', { class: 'palet-schakel-naam', text: naam }),
      el('span', { class: 'palet-schakel-stand', text: aan ? 'aan' : 'uit' }),
    ]);
    b.addEventListener('click', fn);
    return b;
  };
  return el('div', { class: 'bordschakelaars' }, [
    schakel('Kruisjes vanzelf', acties.kruisjesAan, acties.kruisjes),
    schakel('Lijst om het bord', acties.randAan, acties.rand),
  ]);
}

// `volgende`: { href, tekst } voor de knop achteraan, of null.
function toolbar(puzzle, state, actions, volgende = null) {
  const bar = el('div', { class: 'toolbar' });
  const add = (label, fn, primary) => {
    const b = el('button', { class: primary ? 'btn btn-primary' : 'btn', type: 'button', text: label });
    b.addEventListener('click', fn);
    bar.append(b);
    return b;
  };
  add('Controleer', actions.check, true);
  // Het blad weer openen nadat je het hebt dichtgedaan.
  if (volgende && state.solved) {
    add('Ontknoping', actions.ontknoping).dataset.ontknoping = '1';
  }
  add('Hint', actions.hint);
  add('Oplossing', actions.reveal);
  add('Begin opnieuw', actions.reset);
  add('Printen', actions.print);
  // Altijd een weg naar de volgende zaak, ook zonder deze eerst op te
  // lossen: een tester op een telefoon zocht hem naast Controleer en
  // Printen en vond hem niet. Zelfde doel als de knop op het blad.
  //
  // Achteraan en in een eigen kleur (Guus, 2026-11-18): de laatste stap,
  // niet een van de gereedschappen.
  add('Bewaar deze puzzel', actions.share);
  if (volgende) {
    bar.append(el('a', { class: 'btn btn-volgende', href: volgende.href, text: volgende.tekst }));
  }
  return bar;
}

// De oplossing als genummerde stappen (specs/engine-extension.md, fase A
// stap 4; schets in design/prototype/engine-extension/, goedgekeurd door
// Guus op 2026-11-18). Elke stap is één alinea: eerst de redenering, dan
// vet wie waar stond. Na Oplossing staat het blok open; wie zelf oploste
// krijgt het dicht, om te vergelijken. Op papier staat het op een eigen vel
// met de kop "Oplossing" en het antwoord eronder.
function oplossingBlok(puzzle, { uit, tekst }, { open, zelf, onToggle }) {
  const n = tekst.stappen.length;
  const sub = tekst.aanname
    ? `In ${n} stappen; vanaf een punt is een aanname nodig.`
    : uit.graad.perTechniek.aanname
      ? `In ${n} stappen; op een paar plekken moet je iets aannemen en kijken of het vastloopt.`
      : `In ${n} stappen, zonder te gokken.`;
  const lijst = el('ol', { class: 'stappenlijst' });
  for (const stap of tekst.stappen) {
    // Elke gedachte een eigen regel (zie sluit() in redeneer-text.js), de
    // plaatsing vet aan het eind van de laatste.
    const li = el('li');
    const regels = (stap.regels ?? [stap.zinnen]).map((r) => r.slice());
    const laatste = stap.geplaatst ? regels[regels.length - 1].pop() : null;
    regels.forEach((r, i) => {
      const eind = i === regels.length - 1;
      if (!r.length && !(eind && laatste)) return;
      const regel = el('span', { class: 'stap-regel' });
      if (r.length) regel.append(`${r.join(' ')}${eind && laatste ? ' ' : ''}`);
      if (eind && laatste) regel.append(el('b', { text: laatste }));
      li.append(regel);
    });
    lijst.append(li);
  }
  const blok = el('details', { class: 'spelregels oplossing-stappen' }, [
    el('summary', { text: zelf ? `Zo kon je hem oplossen (${n} stappen)` : 'Zo los je hem op' }),
    el('h2', { class: 'alleen-papier', text: 'Oplossing' }),
    el('p', { class: 'stappen-sub', text: sub }),
    lijst,
    el('p', { class: 'alleen-papier', text: `Het antwoord: ${puzzle.question.answer}.` }),
  ]);
  blok.open = open;
  blok.addEventListener('toggle', () => onToggle(blok.open));
  return blok;
}

function noteNode(state) {
  if (!state.note) return el('div');
  const cls = state.note.kind === 'good' ? 'note note-good' : state.note.kind === 'bad' ? 'note note-bad' : 'note';
  return el('div', { class: cls, text: state.note.text });
}

// Welk vakje hoort er in dit blok aan te staan? Bij een ankerblok is de rij
// een slot en zoeken we het item van de kolomcategorie op. Bij een paarblok
// is de rij zelf ook een item: dan zoeken we eerst bij welk slot die hoort.
function juisteKolom(puzzle, blok, rij) {
  const slot = blok.soort === 'anker' ? rij : puzzle.solution[blok.rij.id].indexOf(rij);
  return puzzle.solution[blok.kolom.id][slot];
}

// -------------------------------------------------------- markeringen

function emptyMarks(puzzle) {
  const marks = {};
  for (const blok of blokkenVan(puzzle)) marks[blok.id] = {};
  return marks;
}

function cycleMark(puzzle, state, catId, slot, item) {
  const n = puzzle.anchor.items.length;
  const cat = (state.marks[catId] ??= {});
  const key = cellKey(slot, item);
  const next = { '': 'no', no: 'yes', yes: '' }[cat[key] ?? ''];
  cat[key] = next;
  if (next === '') delete cat[key];
  if (next === 'yes') {
    for (let i = 0; i < n; i++) if (i !== item) cat[cellKey(slot, i)] = 'no';
    for (let s = 0; s < n; s++) if (s !== slot) cat[cellKey(s, item)] = 'no';
  }
}

function cycleLatin(puzzle, state, r, c) {
  const n = puzzle.rows.length;
  const key = `${r},${c}`;
  const cur = state.marks[key];
  const next = cur == null ? 0 : cur + 1 >= n ? null : cur + 1;
  if (next == null) delete state.marks[key];
  else state.marks[key] = next;
}

// Klik op het palet (cel === null) kiest een verdachte (een getal) of een
// stand ('zet', 'schets', 'kruis').
// Klik op een vakje zet die verdachte neer, haalt hem weg, of wisselt.
function zetNeer(puzzle, state, cel, keuze) {
  if (cel === null) {
    // Iedereen laat de algemene aanwijzingen zien en zet niemand klaar: er
    // is geen figuur die "iedereen" heet.
    if (keuze === 'iedereen') {
      state.leesNaam = 'iedereen';
      state.gekozen = -1;
      return;
    }
    if (typeof keuze === 'string') {
      state.stand = keuze;
      return;
    }
    state.gekozen = keuze;
    state.leesNaam = keuze;
    // Wie in Uitsluiten een naam aantikt, wil met die figuur iets doen, en
    // met kruisjes kan dat niet. Schetsen blijft wel staan: daar wissel je
    // juist van naam om meerdere letters in hetzelfde vakje te zetten.
    if (state.stand === 'kruis') state.stand = 'zet';
    return;
  }
  // Schetsen: de letter van de gekozen figuur erbij of eraf.
  if (state.stand === 'schets') {
    if (state.gekozen < 0) return;
    const lijst = state.schets[cel] ?? [];
    state.schets[cel] = lijst.includes(state.gekozen)
      ? lijst.filter((f) => f !== state.gekozen)
      : [...lijst, state.gekozen].sort((a, b) => a - b);
    if (!state.schets[cel].length) delete state.schets[cel];
    return;
  }
  if (state.stand === 'kruis') {
    if (state.kruis.has(cel)) state.kruis.delete(cel);
    else state.kruis.add(cel);
    return;
  }
  // Op een bezet vakje klikken pakt die figuur op; hij wordt niet overschreven.
  //
  // Hiervoor zette een klik op een bezet vakje de figuur neer die je eerder
  // had gekozen, en gooide hij degene die er stond eraf. Dat is wat een
  // stempel doet, en het is precies verkeerd om: wie op een poppetje klikt
  // bedoelt dát poppetje, niet het poppetje van drie klikken geleden. Je
  // verloor er bovendien zwijgend een zet mee.
  //
  // Nu is een bezet vakje een figuur om op te pakken. Nog een keer klikken
  // op dezelfde haalt hem van het bord. Neerzetten gaat alleen op een leeg
  // vakje - dat is de ene stap die je erbij krijgt, en in ruil daarvoor
  // kan een misklik nooit meer iemand wegvegen.
  const hier = state.plaatsVanCel(cel);
  if (hier != null) {
    if (hier === state.gekozen) delete state.plaats[hier];
    else state.gekozen = state.leesNaam = hier;
    return;
  }
  if (state.gekozen < 0) return;
  state.plaats[state.gekozen] = cel;
  state.kruis.delete(cel);
  // De schetsletters van dit vakje blijven bewaard: het bord laat ze niet
  // zien zolang hier iemand staat (zie board-rooms.js). Ze werden eerst
  // gewist, en wie een figuur alleen even uitprobeerde, was zijn notities
  // kwijt.
}

// ----------------------------------------------------------- terug
// Wat Terug terugzet: alleen het bord zelf. De automatische kruisjes en de
// verborgen schetsletters zitten er niet in, want het bord leidt die bij
// elke tekening af uit plaats - ze gaan dus vanzelf mee terug.
//
// Een foto is een gewoon object, geen JSON-tekst: tekst in de bewaarde
// voortgang wordt nog een keer gecodeerd, met een schuine streep voor elk
// aanhalingsteken, en die opslag is gedeeld door 120 puzzels.
function bordFoto(state) {
  return {
    plaats: { ...state.plaats },
    kruis: [...state.kruis].sort((a, b) => a - b),
    schets: Object.fromEntries(Object.entries(state.schets).map(([cel, l]) => [cel, [...l]])),
  };
}

// Wat uit localStorage komt, kan van alles zijn. Een foto die niet klopt
// wordt bij het laden overgeslagen, niet bij Terug pas ontdekt.
function isBordFoto(f) {
  return f != null && typeof f === 'object'
    && f.plaats != null && typeof f.plaats === 'object' && !Array.isArray(f.plaats)
    && Array.isArray(f.kruis) && f.kruis.every(Number.isInteger)
    && f.schets != null && typeof f.schets === 'object' && !Array.isArray(f.schets)
    && Object.values(f.schets).every((l) => Array.isArray(l) && l.every(Number.isInteger))
    && Object.values(f.plaats).every(Number.isInteger);
}

function zetBordTerug(state, foto) {
  state.plaats = { ...foto.plaats };
  state.kruis = new Set(foto.kruis);
  state.schets = Object.fromEntries(Object.entries(foto.schets).map(([cel, l]) => [cel, [...l]]));
}

function fillSolution(puzzle, state) {
  if (puzzle.kind === 'kamer') {
    state.plaats = {};
    puzzle.oplossing.forEach((cel, p) => { state.plaats[p] = cel; });
    return;
  }
  if (puzzle.kind === 'latin') {
    for (let r = 0; r < puzzle.rows.length; r++) {
      for (let c = 0; c < puzzle.rows.length; c++) {
        if (puzzle.givens[r][c] == null) state.marks[`${r},${c}`] = puzzle.full[r][c];
      }
    }
    return;
  }
  state.marks = emptyMarks(puzzle);
  const n = puzzle.anchor.items.length;
  for (const blok of blokkenVan(puzzle)) {
    for (let rij = 0; rij < n; rij++) {
      const item = juisteKolom(puzzle, blok, rij);
      for (let i = 0; i < n; i++) state.marks[blok.id][cellKey(rij, i)] = i === item ? 'yes' : 'no';
    }
  }
}

// Wat staat er fout, en hoe vol is het bord?
function inspect(puzzle, state) {
  const wrong = new Set();
  const goed = new Set();
  let filled = 0;
  let total = 0;
  if (puzzle.kind === 'kamer') {
    total = puzzle.n;
    for (let p = 0; p < puzzle.n; p++) {
      const cel = state.plaats[p];
      if (cel == null) continue;
      filled++;
      if (cel !== puzzle.oplossing[p]) wrong.add(cel);
      else goed.add(cel);
    }
    return { wrong, goed, filled, total };
  }
  if (puzzle.kind === 'latin') {
    const n = puzzle.rows.length;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (puzzle.givens[r][c] != null) continue;
        total++;
        const v = state.marks[`${r},${c}`];
        if (v == null) continue;
        filled++;
        if (v !== puzzle.full[r][c]) wrong.add(`${r},${c}`);
        else goed.add(`${r},${c}`);
      }
    }
    return { wrong, goed, filled, total };
  }
  const n = puzzle.anchor.items.length;
  for (const blok of blokkenVan(puzzle)) {
    const marks = state.marks[blok.id] ?? {};
    // De paarblokken zijn kladpapier: fouten erin wijzen we aan, maar je
    // hoeft ze niet in te vullen om de puzzel opgelost te hebben.
    const telt = blok.soort === 'anker';
    for (let slot = 0; slot < n; slot++) {
      if (telt) total++;
      const correct = juisteKolom(puzzle, blok, slot);
      let picked = null;
      for (let i = 0; i < n; i++) if (marks[cellKey(slot, i)] === 'yes') picked = i;
      if (picked == null) {
        // een kruis op het juiste vakje is ook fout
        if (marks[cellKey(slot, correct)] === 'no') wrong.add(`${blok.id}:${cellKey(slot, correct)}`);
        continue;
      }
      if (telt) filled++;
      if (picked !== correct) wrong.add(`${blok.id}:${cellKey(slot, picked)}`);
      else if (telt) goed.add(`${blok.id}:${cellKey(slot, picked)}`);
    }
  }
  return { wrong, goed, filled, total };
}

function isSolved(puzzle, state) {
  const { wrong, filled, total } = inspect(puzzle, state);
  return wrong.size === 0 && filled === total;
}

// Een hint bij het speurdoku: een extra aanwijzing, geen stukje oplossing.
//
// Hiervoor zette de hint de eerstvolgende figuur voor je neer. Dat werkt
// wel, maar je leert er niets van en je houdt er een kortere puzzel aan
// over in plaats van een begrijpelijkere. Nu komt er een zin bij, onderaan
// de lijst, net zo waar als de andere - en gekozen op wat hij jou oplevert
// vanaf de stand van jouw bord. De motor doet die afweging; zie
// extraAanwijzing in generate-rooms.js.
function kamerHint(puzzle, state) {
  if (!puzzle._rooster) return null;
  const bekend = bekendAlsAanwijzingen(puzzle._rooster, puzzle.oplossing, state.plaats);
  const bestaand = [...(puzzle._ruwe ?? []), ...state.extra];
  const extra = extraAanwijzing(
    puzzle._rooster,
    puzzle.oplossing,
    puzzle.slachtofferIdx,
    bestaand,
    bekend,
    makeRng(`${puzzle.id}:hint${state.extra.length}`),
  );
  if (!extra) return null;
  state.extra = [...state.extra, extra];
  // Zonder nummer: de aanwijzingen hebben er geen meer. De zin staat nu bij
  // de namen die erin voorkomen.
  return {
    text: `Erbij als aanwijzing: ${zinVoor(extra, puzzle.woorden)}`,
  };
}

// De eerstvolgende stap verklappen, met de aanwijzing die erover gaat.
// Dit is nog de hint van de andere soorten puzzels; het speurdoku heeft
// sinds kort een echte extra aanwijzing (zie kamerHint hierboven).
function nextHint(puzzle, state) {
  if (puzzle.kind === 'latin') {
    const n = puzzle.rows.length;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (puzzle.givens[r][c] != null) continue;
        if (state.marks[`${r},${c}`] === puzzle.full[r][c]) continue;
        state.marks[`${r},${c}`] = puzzle.full[r][c];
        return { text: `In ${puzzle.rows[r]} tijdens ${puzzle.cols[c]}: ${puzzle.symbols[puzzle.full[r][c]]}.` };
      }
    }
    return null;
  }

  const n = puzzle.anchor.items.length;
  const shown = (puzzle._rawClues ?? []).filter((c) => !c.intro);
  for (const cat of puzzle.cats) {
    const marks = (state.marks[cat.id] ??= {});
    for (let slot = 0; slot < n; slot++) {
      const correct = puzzle.solution[cat.id][slot];
      if (marks[cellKey(slot, correct)] === 'yes') continue;
      for (let i = 0; i < n; i++) marks[cellKey(slot, i)] = i === correct ? 'yes' : 'no';
      for (let s = 0; s < n; s++) if (s !== slot) marks[cellKey(s, correct)] = 'no';

      const idx = shown.findIndex((c) =>
        ['a', 'b', 'c2'].some((k) => c[k] && c[k].c === cat.id && c[k].i === correct)
      );
      const waar = `${puzzle.anchor.items[slot]}: ${cat.items[correct]}.`;
      return {
        // De zin zelf, geen nummer: de lijst nummert niet meer.
        text: idx >= 0 && puzzle.clues[idx]
          ? `${waar} Dat volgt uit "${puzzle.clues[idx].text}", samen met wat er al staat.`
          : waar,
      };
    }
  }
  return null;
}
