// Wat voor ruimte is dit?
//
// Zonder dit weet het bord alleen dat een vakje bij kamer 3 hoort, en dan
// krijgt een keuken net zo goed een jukebox als een jazzkelder. Met een soort
// erbij kan de vloer kloppen (tegels in de keuken, parket in de bibliotheek,
// gras buiten) en kan het meubilair kloppen (een koelkast in de keuken, een
// sarcofaag in het grafvertrek).
//
// Net als bij de iconen is dit met de hand gekoppeld en wordt het afgedwongen
// door een toets: tools/check-kamers.mjs faalt zodra er een plek bijkomt
// zonder soort, of een meubelstuk zonder icoon.

export const SOORT_VAN = {
  // Regenstad
  'de jazzkelder': 'zaal',
  'het pandjeshuis': 'zaal',
  'de bovenkamer': 'slaapkamer',
  'het natte steegje': 'buiten',
  'de nachtapotheek': 'laboratorium',
  'de brugwachtershut': 'werkplaats',
  'het hotel aan de kade': 'gang',
  'de verlaten loods': 'werkplaats',
  'de bedrijfskeuken': 'keuken',
  'de biljartzaal boven': 'zaal',
  'het kantoor van de rechercheur': 'bibliotheek',
  'de regenachtige binnenplaats': 'buiten',
  // Huize Valkenhorst
  'de bibliotheek': 'bibliotheek',
  'de wintertuin': 'serre',
  'de biljartkamer': 'zaal',
  'de dienstgang': 'gang',
  'de wijnkelder': 'kelder',
  'het rookkabinet': 'zaal',
  'de muziekzaal': 'zaal',
  'de koetshuiszolder': 'werkplaats',
  'de keuken': 'keuken',
  'de jachtkamer': 'zaal',
  'de orangerie': 'serre',
  'de dienstbodentrap': 'gang',
  // Ruimtestation Meridiaan
  'de centrifuge': 'werkplaats',
  'de hydrocultuur': 'laboratorium',
  'de machinekamer': 'werkplaats',
  'de observatiekoepel': 'sterrenwacht',
  'de medische post': 'laboratorium',
  'het vrachtruim': 'kelder',
  'de slaapcabines': 'slaapkamer',
  'de communicatiekoker': 'gang',
  'de kombuis': 'keuken',
  'het laadruim': 'kelder',
  'de reactorgang': 'werkplaats',
  'de kweekcel': 'laboratorium',
  // Het Verstilde Woud
  'de doornenkom': 'buiten',
  'het wilgenhoofd': 'buiten',
  'de omgevallen toren': 'kelder',
  'de dampende poel': 'buiten',
  'het hertenpad': 'buiten',
  'de steenkring': 'grafkelder',
  'het verzonken bruggetje': 'buiten',
  'de holle eik': 'buiten',
  'het mosdal': 'buiten',
  'de vossenburcht': 'kelder',
  'de beek met de keien': 'buiten',
  // De Catacomben van Sint-Oda
  'het beenderengewelf': 'grafkelder',
  'de verzakte trap': 'kelder',
  'de droge put': 'kelder',
  'de bidkapel': 'grafkelder',
  'het waterpeilgat': 'kelder',
  'de ingestorte nis': 'grafkelder',
  'de smalle schacht': 'gang',
  'het grafvertrek': 'grafkelder',
  'de knekelnis': 'grafkelder',
  'de verzonken crypte': 'grafkelder',
  'de kaarsenkamer': 'kelder',
  // Academie Morgenstond
  'de spiegelzaal': 'zaal',
  'het ketelhok': 'werkplaats',
  'de verboden trappenhal': 'gang',
  'het herbarium': 'laboratorium',
  'de studiecel': 'bibliotheek',
  'de sterrenkoepel': 'sterrenwacht',
  'de eetzaal': 'keuken',
  'het archief': 'bibliotheek',
  'de alchemiekamer': 'laboratorium',
  'de klokkentoren': 'sterrenwacht',
  'de leeszaal': 'bibliotheek',
  // Kerstavond en Halloweennacht
  'de eetkamer': 'zaal',
  'de serre': 'serre',
  'de bijkeuken': 'keuken',
  'de logeerkamer': 'slaapkamer',
  'de hal met de boom': 'gang',
  'de kelderkast': 'kelder',
  'de besneeuwde tuin': 'buiten',
  'de zolderkamer': 'slaapkamer',
  'de kerstkeuken': 'keuken',
  'de koetshuisstal': 'werkplaats',
  'de naaikamer': 'slaapkamer',
  'het besneeuwde terras': 'buiten',
  'de donkere veranda': 'buiten',
  'de pompoenkamer': 'zaal',
  'de spinnenwebzolder': 'kelder',
  'de kaarsengang': 'gang',
  'de kelder met het luik': 'kelder',
  'de achtertuin bij het hek': 'buiten',
  'de garage': 'werkplaats',
  'de slaapkamer boven': 'slaapkamer',
  'de griezelkeuken': 'keuken',
  'de heksenkeuken': 'laboratorium',
  'het vleermuizenhok': 'kelder',
  'de verwaarloosde eetkamer': 'zaal',
  // Het Rietveld College
  'de aula': 'zaal',
  'het scheikundepracticum': 'laboratorium',
  'de kleedkamer': 'slaapkamer',
  'de mediatheek': 'bibliotheek',
  'de fietsenkelder': 'kelder',
  'de kantine': 'keuken',
  'de hoofdgang': 'gang',
  'het schoolplein': 'buiten',
  'de gymzaal': 'zaal',
  'het repetitiehok': 'zaal',
  'de conciërgewerkplaats': 'werkplaats',
  'de doka': 'laboratorium',
  // Sint-Joris, nachtdienst
  'de spoedpost': 'laboratorium',
  'de operatiekamer': 'laboratorium',
  'de patiëntenkamer': 'slaapkamer',
  'het laboratorium': 'laboratorium',
  'de linnenkamer': 'kelder',
  'de personeelskantine': 'keuken',
  'de wachthal': 'zaal',
  'de verbindingsgang': 'gang',
  'de binnentuin': 'buiten',
  'de röntgenkamer': 'werkplaats',
  'de apotheek': 'bibliotheek',
  'de kelderberging': 'kelder',
  // De Spiegeltoren
  'de open werkvloer': 'zaal',
  'de directiekamer': 'bibliotheek',
  'de serverhal': 'werkplaats',
  'het bedrijfsrestaurant': 'keuken',
  'de vergaderzaal': 'zaal',
  'de parkeerkelder': 'kelder',
  'de liftlobby': 'gang',
  'het dakterras': 'buiten',
  'de postkamer': 'werkplaats',
  'de stiltecabine': 'slaapkamer',
  'de receptie': 'gang',
  'het archiefdepot': 'bibliotheek',
  // Het Openluchtbad
  'het ondiepe bad': 'bad',
  'de ligweide': 'buiten',
  'de kiosk': 'keuken',
  'de kleedhokjes': 'slaapkamer',
  'de doucheruimte': 'gang',
  'de glijbaan': 'buiten',
  'het zonneterras': 'zaal',
  'de materiaalberging': 'kelder',
  'de EHBO-post': 'laboratorium',
  'het diepe bad': 'bad',
  'de fietsenstalling': 'werkplaats',
  'de tribune': 'zaal',
  // Dierenpark De Wildhoek
  'het apenverblijf': 'buiten',
  'de giraffenstal': 'kelder',
  'het vlindertuintje': 'serre',
  'de kinderboerderij': 'buiten',
  'het pinguïnbad': 'bad',
  'de speeltuin': 'buiten',
  'het parkrestaurant': 'keuken',
  'de dierenkliniek': 'laboratorium',
  'het voerhok': 'kelder',
  'de uilenvolière': 'buiten',
  'de picknickweide': 'buiten',
  'de souvenirwinkel': 'bibliotheek',
  // Sterrenschip Zwaluw
  'de cockpit': 'sterrenwacht',
  'de hyperkern': 'werkplaats',
  'het slaapdek': 'slaapkamer',
  'de laadbaai': 'kelder',
  'het holodek': 'zaal',
  'de messzaal': 'keuken',
  'de luchtsluis': 'gang',
  'het observatiedek': 'sterrenwacht',
  'de loopbrug': 'gang',
  'de reddingscapsule': 'slaapkamer',
  'de motorkamer': 'werkplaats',
  'de bemanningslounge': 'zaal',
  // Hoogstad
  'de gamekamer': 'zaal',
  'het metrostation': 'gang',
  'het winkelcentrum': 'zaal',
  'de daktuin': 'buiten',
  'het skatepark': 'buiten',
  'de foodcourt': 'keuken',
  'de bioscoop': 'zaal',
  'de lift': 'gang',
  'de parkeergarage': 'kelder',
  'de wasserette': 'werkplaats',
  'de sportschool': 'zaal',
  'het appartement': 'slaapkamer',
  // Escaperoom Klokslag
  'de lobby': 'zaal',
  'de lasergang': 'gang',
  'het spiegeldoolhof': 'zaal',
  'het geheime lab': 'laboratorium',
  'de controlekamer': 'werkplaats',
  'de puzzelkamer': 'bibliotheek',
  'de schuilkelder': 'kelder',
  'de wachtzaal': 'zaal',
  'de kluiskamer': 'werkplaats',
  'de verborgen gang': 'gang',
  'de archiefkamer': 'bibliotheek',
  'de kostuumkamer': 'slaapkamer',
  // Pretpark Zonnestraal
  'de achtbaan': 'buiten',
  'het spookhuis': 'gang',
  'de foodtrucks': 'keuken',
  'het podium': 'zaal',
  'de botsautobaan': 'zaal',
  'het kassahokje': 'gang',
  'het reuzenrad': 'buiten',
  'de draaimolen': 'buiten',
  'het festivalterrein': 'buiten',
  'de EHBO-tent': 'laboratorium',
  'de backstage': 'kelder',
  'de souvenirkraam': 'bibliotheek',
};

// De vloer per soort. dessin verwijst naar een patroon in board-rooms.js.
//
// Deze kleuren zijn met opzet verzadigd en warm, en sinds 2026-11-10 nog
// een slag feller: zonnig geel in de keuken, roze vloerbedekking in de
// slaapkamer, mintgroen in het lab (specs/visual-liveliness.md). De eerste versie was een
// rij pastels, en dan ziet een plattegrond eruit als een bouwtekening: kaal
// en kil. Een keuken hoort warm te zijn, een grafkelder koud, een bos groen.
// Dat verschil tussen de kamers is wat een bord sfeer geeft.
export const VLOER_VAN = {
  keuken:       { vul: '#f4d47f', lijn: '#d1ad55', dessin: 'tegels' },
  zaal:         { vul: '#e6a95c', lijn: '#c4873a', dessin: 'planken' },
  bibliotheek:  { vul: '#c98a4a', lijn: '#a46a2e', dessin: 'planken-dwars' },
  kelder:       { vul: '#b9a27a', lijn: '#977f58', dessin: 'steen' },
  slaapkamer:   { vul: '#f0a0b4', lijn: '#cf7d93', dessin: 'tapijt' },
  gang:         { vul: '#e8c48a', lijn: '#c4a066', dessin: 'ruiten' },
  werkplaats:   { vul: '#9fb7d4', lijn: '#7b95b4', dessin: 'beton' },
  buiten:       { vul: '#8fd16a', lijn: '#6cae49', dessin: 'gras' },
  grafkelder:   { vul: '#a3a6b8', lijn: '#808396', dessin: 'steen' },
  laboratorium: { vul: '#8ee0cf', lijn: '#64bcaa', dessin: 'tegels' },
  sterrenwacht: { vul: '#c48f55', lijn: '#a06e36', dessin: 'planken' },
  // Een serre is binnen. Terracotta tegels, geen gras - en al helemaal
  // geen kampvuur, zie MEUBELS_VAN.serre.
  serre:        { vul: '#f0a679', lijn: '#cc8457', dessin: 'tegels' },
  // Een bad is water. De drie baden hadden hiervoor de soort `buiten`, en
  // kregen hun water alleen via VLOER_VAN_PLEK - terwijl hun meubilair van
  // het gazon bleef komen. Nu is het een soort op zichzelf.
  bad:          { vul: '#3fc6ee', lijn: '#1fa3cc', dessin: 'water' },
};

// Wat staat er in zo'n ruimte? Naam plus de tekening die erbij hoort.
//
// Elke naam heeft zijn eigen tekening. Een aanrecht is geen tafel en een
// slijpsteen is geen touwhaspel, dus ze mogen ook niet hetzelfde plaatje
// delen: tools/check-kamers.mjs faalt zodra dat gebeurt.
export const MEUBELS_VAN = {
  keuken: [
    ['het fornuis', 'fornuis'], ['de gootsteen', 'gootsteen'], ['de koelkast', 'koelkast'],
    ['het aanrecht', 'aanrecht'], ['de spinde', 'provisiekast'], ['het serviesbuffet', 'vaatkast'],
  ],
  zaal: [
    ['de haard', 'haard'], ['de leren fauteuil', 'fauteuil'], ['de staande klok', 'staandeklok'],
    ['de vleugel', 'vleugel'], ['de wandspiegel', 'wandspiegel'], ['het borstbeeld', 'buste'],
  ],
  bibliotheek: [
    ['de boekenkast', 'boekenkast'], ['de katheder', 'lessenaar'], ['de globe', 'globe'],
    ['de commode', 'ladekast'], ['de leesstoel', 'stoel'], ['de kaartentafel', 'kaartentafel'],
  ],
  kelder: [
    ['het wijnrek', 'wijnrek'], ['het eikenhouten vat', 'vat'], ['de kolenbunker', 'kolenkist'],
    ['de werktafel', 'werkbank'], ['de touwhaspel', 'touwhaspel'], ['de stapel kratten', 'krat'],
  ],
  slaapkamer: [
    ['het bed', 'bed'], ['de kleerkast', 'kleerkast'], ['het nachtkastje', 'nachtkastje'],
    ['het wasstel', 'wastafel'], ['de hutkoffer', 'hutkoffer'], ['de voetenbank', 'voetenbank'],
  ],
  gang: [
    ['de kapstok', 'kapstok'], ['de paraplubak', 'paraplubak'], ['de console', 'wandtafel'],
    ['de spiegelstandaard', 'staandespiegel'], ['het uurwerk', 'gangklok'], ['het harnas', 'harnas'],
  ],
  werkplaats: [
    ['de gereedschapskist', 'gereedschapskist'], ['de stookpot', 'ketel'],
    ['het schakelpaneel', 'schakelkast'], ['de magazijnstelling', 'laadrek'],
    ['het slijpwiel', 'slijpsteen'], ['de draaibank', 'draaibank'],
  ],
  buiten: [
    ['de houtstapel', 'houtstapel'], ['de drinkbak', 'drinkbak'], ['de vuurplaats', 'vuur'],
    ['de omgevallen stam', 'stam'], ['de waterput', 'put'], ['de mosrichel', 'mosbank'],
    ['de regenton', 'regenton'], ['de kruiwagen', 'kruiwagen'],
    ['de boomstronk', 'boomstronk'], ['de vogelverschrikker', 'vogelverschrikker'],
  ],
  grafkelder: [
    ['de stenen sarcofaag', 'sarcofaag'], ['de knekelnis', 'knekelnis'], ['de zuil', 'zuil'],
    ['het bidbankje', 'bidbank'], ['de kaarsenstandaard', 'kaarsentafel'], ['de grafzerk', 'grafzerk'],
  ],
  laboratorium: [
    ['de kweekbak', 'kweekbak'], ['het kruidenkabinet', 'kruidenkast'],
    ['de distilleerketel', 'distilleerketel'], ['de weegschaal', 'weegschaal'],
    ['de kolvenrij', 'proeventafel'], ['de kuipplant', 'plantenbak'],
  ],
  sterrenwacht: [
    ['de telescoop', 'telescoop'], ['de hemelbol', 'hemelbol'], ['de sterrenkaart', 'sterrenkaart'],
    ['het kaartenkabinet', 'kaartenkast'], ['de schrijflessenaar', 'schrijflessenaar'],
    ['de chronometer', 'chronometer'],
  ],
  // Een serre, een orangerie, een wintertuin: binnen, onder glas, vol
  // planten. Deze stonden als `buiten` te boek en kregen daardoor gras
  // onder zich en een kampvuur, een omgevallen stam en een
  // vogelverschrikker erin.
  serre: [
    ['de palmkuip', 'palmkuip'], ['de rieten stoel', 'rietenstoel'],
    ['de oppotbak', 'oppotbak'], ['de gieterplank', 'gieterplank'],
    ['de marmeren bank', 'marmerbank'], ['de citrusboom', 'citrusboom'],
  ],
  // Tien, en geen uitwijkroute (zie VERWANTE_SOORTEN). Een soort moet er
  // tien kunnen leveren, anders raakt een vol bord door zijn namen heen -
  // en alles wat van een andere soort leent, staat hier in het water.
  bad: [
    ['het startblok', 'startblok'], ['het zwemtrapje', 'zwemtrapje'],
    ['de duikplank', 'duikplank'], ['de reddingsboei', 'reddingsboei'],
    ['de reddingshaak', 'reddingshaak'], ['de peilpaal', 'peilpaal'],
    ['de badmeesterstoel', 'badmeesterstoel'], ['de lijnenhaspel', 'lijnenhaspel'],
    ['de kickplankbak', 'kickplankbak'], ['de wedstrijdklok', 'wedstrijdklok'],
  ],
};

export const soortVan = (plek) => SOORT_VAN[plek] ?? 'zaal';

// Raakt het meubilair van een soort ruimte op, dan wijken we uit naar een
// soort die ernaast ligt - niet naar het eerste het beste. Anders staat er
// een koelkast in het bos, en dat is precies wat er gebeurde.
export const VERWANTE_SOORTEN = {
  keuken: ['kelder', 'zaal'],
  zaal: ['bibliotheek', 'gang'],
  bibliotheek: ['zaal', 'sterrenwacht'],
  kelder: ['werkplaats', 'keuken'],
  slaapkamer: ['zaal', 'gang'],
  gang: ['zaal', 'slaapkamer'],
  werkplaats: ['kelder', 'buiten'],
  buiten: ['werkplaats', 'kelder'],
  // Een bad wijkt naar niets uit. Elke andere soort zou iets opleveren
  // dat niet in het water hoort te staan, en daar begon dit mee.
  bad: [],
  grafkelder: ['kelder', 'buiten'],
  laboratorium: ['werkplaats', 'bibliotheek'],
  sterrenwacht: ['bibliotheek', 'zaal'],
  // Naar binnen, nooit naar buiten: anders staat het kampvuur er alsnog.
  serre: ['zaal', 'bibliotheek'],
};

// De namen die in deze soort ruimte mogen staan, in volgorde van voorkeur, en
// zoals deze wereld ze noemt. Zonder wereld krijg je de namen zoals ze in de
// lijsten hierboven staan - dat is de legenda en de vergelijkpagina, waar geen
// wereld bij hoort.
export function meubelsVoor(soort, wereld) {
  const eigen = MEUBELS_VAN[soort] ?? MEUBELS_VAN.zaal;
  const verwant = (WERELDVERWANT[wereld]?.[soort] ?? VERWANTE_SOORTEN[soort] ?? [])
    .flatMap((s) => MEUBELS_VAN[s] ?? []);
  const laag = WERELDMEUBELS[wereld];
  if (!laag) return [eigen, verwant];
  return [eigen.map((p) => omdopen(p, laag)), verwant.map((p) => omdopen(p, laag))];
}

// Je staat niet IN een bruggetje en niet IN een zolder. De meeste plekken
// krijgen "in"; hier staan de uitzonderingen. Zonder dit leest een aanwijzing
// als "Joris stond niet in het verzonken bruggetje", en dan gelooft een
// puzzelaar de rest van de zinnen ook niet meer.
export const VOORZETSEL_VAN = {
  'het hertenpad': 'op',
  'het verzonken bruggetje': 'op',
  'het wilgenhoofd': 'bij',
  'de dampende poel': 'bij',
  'de droge put': 'bij',
  'het waterpeilgat': 'bij',
  'de verzakte trap': 'op',
  'de koetshuiszolder': 'op',
  'de spinnenwebzolder': 'op',
  'de donkere veranda': 'op',
  'de achtertuin bij het hek': 'in',
  'de steenkring': 'in',
  // Op een dek sta je, net als op een loopbrug.
  'het slaapdek': 'op',
  'het observatiedek': 'op',
  'het holodek': 'op',
  'de loopbrug': 'op',
  // Je staat óp een station, ook onder de grond.
  'het metrostation': 'op',
  // Je staat óp een podium en bíj de foodtrucks, niet erin.
  'het festivalterrein': 'op',
  'het podium': 'op',
  'de botsautobaan': 'op',
  'de foodtrucks': 'bij',
  // Buiten op een open plek of een trap sta je óp, niet erin. Guus las
  // "in het schoolplein" in de genummerde oplossing (2026-11-18); de hele
  // lijst plekken is toen nagelopen op hetzelfde soort woord.
  'het schoolplein': 'op',
  'de regenachtige binnenplaats': 'op',
  'de kinderboerderij': 'op',
  'de dienstbodentrap': 'op',
  'het besneeuwde terras': 'op',
  'het dakterras': 'op',
  'het zonneterras': 'op',
  'de glijbaan': 'op',
  'de tribune': 'op',
};

// Een "of-aanwijzing" noemt twee plekken in één adem: "het hertenpad of de
// steenkring". Dan geldt het voorzetsel van de eerste.
export function voorzetselVan(plek) {
  if (VOORZETSEL_VAN[plek]) return VOORZETSEL_VAN[plek];
  for (const [naam, voor] of Object.entries(VOORZETSEL_VAN)) {
    if (plek.startsWith(`${naam} `)) return voor;
  }
  return 'in';
}


// Welke vórm hoort bij die naam?
//
// De generator tekent eerst een plattegrond en plakt er daarna namen op. Zet
// je die willekeurig neer, dan heet een vierkante klodder van tien vakjes
// "het verzonken bruggetje" en een lange strook "de droge put". Dat is
// precies het soort scheefheid waar je overheen leest tot iemand het
// aanwijst - en daarna zie je niets anders meer.
//
// Daarom heeft elke plek een vorm, en kiest de generator per kamer de naam
// die bij de vorm past: de langste strook wordt het bruggetje, het grootste
// vlak de zaal, het kleinste hoekje de put. Wat hier niet in staat is
// 'vrij': die naam past overal. Afgedwongen door tools/check-regels.mjs.
//
//   smal   een strook: gang, trap, pad, brug, beek, koker, schacht
//   groot  een vlak waar je in kunt lopen: zaal, keuken, tuin, ruim
//   klein  een hoek of een gat: put, nis, cel, hok, kast
export const VORM_VAN = {
  // Het Rietveld College, Sint-Joris en De Spiegeltoren
  'de hoofdgang': 'smal',
  'de verbindingsgang': 'smal',
  'de liftlobby': 'smal',
  'de receptie': 'smal',
  'de aula': 'groot',
  'de gymzaal': 'groot',
  'de kantine': 'groot',
  'het schoolplein': 'groot',
  'de wachthal': 'groot',
  'de binnentuin': 'groot',
  'de open werkvloer': 'groot',
  'het bedrijfsrestaurant': 'groot',
  'het dakterras': 'groot',
  'de doka': 'klein',
  'de stiltecabine': 'klein',
  'de kelderberging': 'klein',
  'de linnenkamer': 'klein',
  'de postkamer': 'klein',
  // Het Openluchtbad en Dierenpark De Wildhoek
  'de glijbaan': 'smal',
  'de doucheruimte': 'smal',
  'de tribune': 'smal',
  'de ligweide': 'groot',
  'het ondiepe bad': 'groot',
  'het diepe bad': 'groot',
  'de picknickweide': 'groot',
  'de speeltuin': 'groot',
  'het apenverblijf': 'groot',
  'de kinderboerderij': 'groot',
  'de kleedhokjes': 'klein',
  'de EHBO-post': 'klein',
  'de materiaalberging': 'klein',
  'het voerhok': 'klein',
  'het vlindertuintje': 'klein',
  'het natte steegje': 'smal',
  'de dienstgang': 'smal',
  'de dienstbodentrap': 'smal',
  'de slaapcabines': 'smal',
  'de communicatiekoker': 'smal',
  'de reactorgang': 'smal',
  'de omgevallen toren': 'smal',
  'het hertenpad': 'smal',
  'het verzonken bruggetje': 'smal',
  'de beek met de keien': 'smal',
  'de verzakte trap': 'smal',
  'de smalle schacht': 'smal',
  'de verboden trappenhal': 'smal',
  'de klokkentoren': 'smal',
  'het besneeuwde terras': 'smal',
  'de donkere veranda': 'smal',
  'de kaarsengang': 'smal',
  'het hotel aan de kade': 'groot',
  'de verlaten loods': 'groot',
  'de bedrijfskeuken': 'groot',
  'de biljartzaal boven': 'groot',
  'de jazzkelder': 'groot',
  'de bibliotheek': 'groot',
  'de wintertuin': 'groot',
  'de muziekzaal': 'groot',
  'de koetshuiszolder': 'groot',
  'de keuken': 'groot',
  'de orangerie': 'groot',
  'de hydrocultuur': 'groot',
  'het vrachtruim': 'groot',
  'het laadruim': 'groot',
  'het mosdal': 'groot',
  'het beenderengewelf': 'groot',
  'de verzonken crypte': 'groot',
  'de spiegelzaal': 'groot',
  'de eetzaal': 'groot',
  'het archief': 'groot',
  'de leeszaal': 'groot',
  'de serre': 'groot',
  'de hal met de boom': 'groot',
  'de besneeuwde tuin': 'groot',
  'de kerstkeuken': 'groot',
  'de koetshuisstal': 'groot',
  'de spinnenwebzolder': 'groot',
  'de achtertuin bij het hek': 'groot',
  'de griezelkeuken': 'groot',
  'de nachtapotheek': 'klein',
  'de brugwachtershut': 'klein',
  'het kantoor van de rechercheur': 'klein',
  'het rookkabinet': 'klein',
  'de observatiekoepel': 'klein',
  'de medische post': 'klein',
  'de kweekcel': 'klein',
  'de dampende poel': 'klein',
  'de holle eik': 'klein',
  'de vossenburcht': 'klein',
  'de droge put': 'klein',
  'het waterpeilgat': 'klein',
  'de ingestorte nis': 'klein',
  'de knekelnis': 'klein',
  'het ketelhok': 'klein',
  'de studiecel': 'klein',
  'de sterrenkoepel': 'klein',
  'de bijkeuken': 'klein',
  'de kelderkast': 'klein',
  'de naaikamer': 'klein',
  'het vleermuizenhok': 'klein',
  // Sterrenschip Zwaluw
  'de luchtsluis': 'smal',
  'de loopbrug': 'smal',
  'het slaapdek': 'smal',
  'de laadbaai': 'groot',
  'het holodek': 'groot',
  'de messzaal': 'groot',
  'het observatiedek': 'groot',
  'de cockpit': 'klein',
  'de reddingscapsule': 'klein',
  // Hoogstad
  'het metrostation': 'smal',
  'het winkelcentrum': 'groot',
  'de bioscoop': 'groot',
  'het skatepark': 'groot',
  'de parkeergarage': 'groot',
  'de lift': 'klein',
  'de gamekamer': 'klein',
  'de wasserette': 'klein',
  // Escaperoom Klokslag
  'de lasergang': 'smal',
  'de verborgen gang': 'smal',
  'de lobby': 'groot',
  'het spiegeldoolhof': 'groot',
  'de wachtzaal': 'groot',
  'de kluiskamer': 'klein',
  'de schuilkelder': 'klein',
  // Pretpark Zonnestraal
  'de achtbaan': 'smal',
  'het festivalterrein': 'groot',
  'de botsautobaan': 'groot',
  'het podium': 'groot',
  'de foodtrucks': 'groot',
  'het kassahokje': 'klein',
  'de draaimolen': 'klein',
  'de EHBO-tent': 'klein',
};

export const vormVan = (plek) => VORM_VAN[plek] ?? 'vrij';

// ------------------------------------------------- dezelfde ruimte, andere wereld
//
// Een soort ruimte zegt wat er gebeurt, niet waar het van gemaakt is. Een
// werkplaats in een landhuis is hout, steen en roest; dezelfde werkplaats op
// een ruimtestation is geperforeerd staal. Zolang alleen de soort de vloer
// bepaalde, stapte je in een scifi-puzzel een willekeurige huiskamer binnen:
// parket in de machinekamer, een tapijt in de slaapcabines.
//
// `tint` is de kleur waar de hele wereld naartoe schuift, `kracht` hoe ver.
// `dessin` vervangt per wereld een patroon door een ander - staal in plaats
// van planken, steen in plaats van tegels. Wat er niet in staat blijft wat de
// soort zegt, want de soort moet herkenbaar blijven: een keuken hoort ook op
// een ruimtestation lichter te zijn dan het vrachtruim.
export const WERELDVLOER = {
  noir: { tint: '#6d7a88', kracht: 0.3 },
  landhuis: { tint: '#9a7244', kracht: 0.16 },
  station: {
    tint: '#7d8da0',
    kracht: 0.66,
    dessin: { planken: 'plaat', 'planken-dwars': 'plaat', steen: 'plaat', tapijt: 'beton', ruiten: 'tegels' },
  },
  woud: {
    tint: '#6f9456',
    kracht: 0.36,
    dessin: { tegels: 'steen', beton: 'steen', ruiten: 'steen' },
  },
  catacomben: {
    tint: '#8b8a84',
    kracht: 0.46,
    dessin: { planken: 'steen', 'planken-dwars': 'steen', tapijt: 'steen', ruiten: 'steen', beton: 'steen', tegels: 'steen' },
  },
  academie: { tint: '#a98a5e', kracht: 0.26 },
  kerst: { tint: '#b9cbd6', kracht: 0.28 },
  halloween: { tint: '#8a6a62', kracht: 0.32 },
  // Een school is linoleum en gietvloer, geen parket en geen gras - behalve
  // op het plein, en daar mag het gras blijven.
  school: {
    tint: '#8f9aa6',
    kracht: 0.42,
    dessin: { planken: 'tegels', 'planken-dwars': 'tegels', steen: 'beton', tapijt: 'tegels' },
  },
  // Vinyl, overal, in hetzelfde flauwe groen. Dat is precies wat een
  // ziekenhuis is en waarom niemand er graag is.
  ziekenhuis: {
    tint: '#9fc6bd',
    kracht: 0.52,
    dessin: { planken: 'tegels', 'planken-dwars': 'tegels', steen: 'tegels', tapijt: 'tegels', gras: 'gras', ruiten: 'tegels' },
  },
  // Tapijttegels op de werkvloer, beton in de kelder. Grijs met een koele
  // zweem, want alles hier wordt van bovenaf verlicht.
  // Zomer: alles een slag lichter en warmer, zonder de kleuren plat te
  // slaan. Dit is het enige waar "lichter" letterlijk licht betekent.
  zwembad: { tint: '#cfe7ef', kracht: 0.3 },
  dierentuin: { tint: '#cfe0b4', kracht: 0.24 },
  kantoor: {
    tint: '#8d8fa0',
    kracht: 0.44,
    dessin: { planken: 'tapijt', 'planken-dwars': 'tapijt', steen: 'beton', ruiten: 'tapijt' },
  },
  // Een schip dat reist: staalplaat overal, in het violet van de
  // ledstrips. Geen hout, geen tapijt, geen steen.
  ruimteschip: {
    tint: '#6a55b8',
    kracht: 0.6,
    dessin: { planken: 'plaat', 'planken-dwars': 'plaat', steen: 'plaat', tapijt: 'tegels', ruiten: 'tegels', beton: 'plaat' },
  },
  // Een stad bij avond: alles schuift naar het blauw van de schemering.
  // Beton in de garage, tegels op het station; het parket in de flat en de
  // gamekamer mag blijven.
  stad: {
    tint: '#5d6fb0',
    kracht: 0.32,
    dessin: { steen: 'beton', ruiten: 'tegels' },
  },
  // Binnen, en het licht komt uit ledstrips: alles schuift naar een koel
  // groenblauw. De kelder is beton, de gangen zijn tegels.
  escaperoom: {
    tint: '#3d8c86',
    kracht: 0.4,
    dessin: { steen: 'beton', ruiten: 'tegels', tapijt: 'tegels' },
  },
  // Zomer in een pretpark: alles een slag zonniger, en de paden zijn
  // klinkers in plaats van tegels.
  pretpark: { tint: '#ffe6a0', kracht: 0.22, dessin: { ruiten: 'bestrating', steen: 'beton' } },
};

// De vloer van één bepaalde plek, als de soort hem niet goed raadt.
//
// De soort bepaalt drie dingen tegelijk: de vloer, het meubilair, en wat de
// wereld daarin nog mag omruilen. Dat gaat goed zolang een soort één ding
// is, en mis zodra hij er meerdere tegelijk moet zijn. `buiten` moest een
// open plek in een bos, een nat steegje, een besneeuwde tuin, een
// schoolplein en een dakterras bedienen - en die kregen dus allemaal gras.
//
// Voor de meeste van die kamers klopt het meubilair wel degelijk: op een
// schoolplein staat een vlaggenmast en een fietsenrek, op een dakterras een
// terrasbank. Alleen de grond eronder klopte niet. Daar is een hele nieuwe
// soort te zwaar voor; dit is het lichte gereedschap. Staat een plek hier,
// dan wint deze vloer van zijn soort én van de wereldlaag - specifieker
// dan dit wordt het niet.
//
// Waar het méubilair ook niet klopt, hoort wel een eigen soort. Zie `serre`
// hieronder: in een orangerie stond een kampvuur.
export const VLOER_VAN_PLEK = {
  // Bestrating in plaats van gras.
  'het natte steegje': { vul: '#7f858c', lijn: '#616770', dessin: 'bestrating' },
  'de regenachtige binnenplaats': { vul: '#868d95', lijn: '#686f78', dessin: 'bestrating' },
  'het schoolplein': { vul: '#9a9a93', lijn: '#7a7a73', dessin: 'bestrating' },
  'het dakterras': { vul: '#9ba0a8', lijn: '#7b8089', dessin: 'bestrating' },
  // Sneeuw in plaats van gras. Een besneeuwde tuin met groen gras erin was
  // het eerste wat opviel.
  'de besneeuwde tuin': { vul: '#e8eef4', lijn: '#bfcbd8', dessin: 'sneeuw' },
  'het besneeuwde terras': { vul: '#e3eaf1', lijn: '#b8c5d3', dessin: 'sneeuw' },
  // Een kast onder de trap is geen gewelf. Hij hoort bij de kelder qua
  // spullen - potten, kratten, een wijnrek - maar je staat er op een
  // houten vloer, niet op natuursteen.
  'de kelderkast': { vul: '#ab9068', lijn: '#88714c', dessin: 'planken' },
  // Een zolder is geen kelder en een veranda geen grasveld: planken.
  'de spinnenwebzolder': { vul: '#9c8763', lijn: '#7b684a', dessin: 'planken' },
  'de koetshuiszolder': { vul: '#a68e66', lijn: '#836e4c', dessin: 'planken' },
  'het vleermuizenhok': { vul: '#8f7c5c', lijn: '#6f5f44', dessin: 'planken' },
  'de donkere veranda': { vul: '#7e6b52', lijn: '#5f503c', dessin: 'planken' },
  // Stro over de staldeel. Hetzelfde patroon als gras, maar dan geel: dat
  // is precies wat stro is.
  'de koetshuisstal': { vul: '#c8a860', lijn: '#a08440', dessin: 'gras' },
  // Een gymzaal heeft een houten vloer. De school ruilt planken normaal om
  // voor tegels, en dat klopt overal behalve hier.
  'de gymzaal': { vul: '#c9a469', lijn: '#a38248', dessin: 'planken' },
  // Water waar water hoort. Zonder dit is een zwembad een grasveld.
  'het ondiepe bad': { vul: '#5ec4e0', lijn: '#3ea2bf', dessin: 'water' },
  'het diepe bad': { vul: '#2f9fc4', lijn: '#1f7e9e', dessin: 'water' },
  'het pinguïnbad': { vul: '#6ec8dd', lijn: '#4aa6bd', dessin: 'water' },
  // Natte tegels bij het bad, en bestrating waar je op je slippers loopt.
  'de doucheruimte': { vul: '#bcd3d6', lijn: '#93aeb3', dessin: 'tegels' },
  'de kleedhokjes': { vul: '#cfd8d2', lijn: '#a6b1ac', dessin: 'tegels' },
  'de glijbaan': { vul: '#b7bcbd', lijn: '#93989a', dessin: 'bestrating' },
  'het zonneterras': { vul: '#c9bea8', lijn: '#a4997f', dessin: 'bestrating' },
  'de fietsenstalling': { vul: '#aab0b2', lijn: '#878d90', dessin: 'bestrating' },
  'de tribune': { vul: '#bdb6a6', lijn: '#98917f', dessin: 'bestrating' },
  'de materiaalberging': { vul: '#b1b5b7', lijn: '#8d9194', dessin: 'beton' },
  // Stro op de staldeel, net als bij de koetshuisstal.
  'de giraffenstal': { vul: '#cfae63', lijn: '#a78a44', dessin: 'gras' },
  'het voerhok': { vul: '#c0a673', lijn: '#9a8454', dessin: 'planken' },
  'de speeltuin': { vul: '#d8c48e', lijn: '#b09d6b', dessin: 'gras' },
  // Hoogstad: beton onder het skatepark, tegels op het perron.
  'het skatepark': { vul: '#a9aeb4', lijn: '#868b91', dessin: 'beton' },
  'het metrostation': { vul: '#c6cbd2', lijn: '#9ea4ac', dessin: 'tegels' },
  // Pretpark Zonnestraal: een stalen vloer onder de botsauto's, klinkers
  // bij de foodtrucks, en een houten vloer op het podium.
  'de botsautobaan': { vul: '#9aa3ad', lijn: '#79828c', dessin: 'plaat' },
  'de foodtrucks': { vul: '#d4c6a6', lijn: '#ad9f80', dessin: 'bestrating' },
  'het kassahokje': { vul: '#d8cbb0', lijn: '#b1a488', dessin: 'bestrating' },
};

// Waar het meubilair van gemaakt is, per wereld. De namen zijn de materialen
// uit STOFFEN in src/ui/geschilderd.js; wat er niet in staat blijft zoals het
// is. Een wereld die hier niet in staat krijgt gewoon het materiaal dat bij
// de tekening hoort - dat klopt voor een landhuis, een detectiveverhaal en
// een kerstavond, want die spelen zich alle drie in een huis af.
//
// De geverfde stoffen van specs/lively-furniture.md (lakmint, berk, ...).
// Waar hout staal wordt, wordt lak gegoten kunststof en berk staal: een
// mintgroene houten kast op het station is dezelfde fout als een houten ton.
// Waar hout met opzet donker wordt (grafkelder, Halloween), wordt lak dat ook.
const LAK_WORDT_KUNSTSTOF = {
  berk: 'metaal', lakmint: 'kunststofblauw', lakblauw: 'kunststofblauw', lakgeel: 'kunststof',
  lakroze: 'kunststofroze', lakrood: 'kunststofroze', lakpastel: 'kunststofwit',
  stofmosterd: 'stofblauw', stofroze: 'stofblauw', leer: 'stofblauw',
};
const LAK_WORDT_DONKER = {
  berk: 'houtdonker', lakmint: 'houtdonker', lakblauw: 'houtdonker', lakgeel: 'koper',
  lakroze: 'houtrood', lakrood: 'houtrood',
};
export const WERELDSTOF = {
  station: {
    hout: 'metaal', houtdonker: 'donker', houtrood: 'koper',
    steen: 'metaal', steenkoel: 'donker', touw: 'metaal',
    stof: 'stofblauw', goud: 'metaal',
    ...LAK_WORDT_KUNSTSTOF,
  },
  woud: {
    metaal: 'steenkoel', donker: 'houtdonker', steen: 'steenkoel',
    stof: 'stofgroen', goud: 'koper', glas: 'water',
  },
  catacomben: {
    hout: 'houtdonker', houtrood: 'steen', papier: 'steen',
    stof: 'steenkoel', glas: 'steenkoel',
    ...LAK_WORDT_DONKER, lakpastel: 'steen', stofmosterd: 'steenkoel', stofroze: 'steenkoel', leer: 'steenkoel',
  },
  halloween: {
    hout: 'houtdonker', stof: 'stofgroen', goud: 'koper',
    // Halloween is oranje, paars en groen, niet bruin: lak wordt pompoen,
    // heksenpaars en slijmgroen. Berk blijft donker hout.
    berk: 'houtdonker', lakmint: 'stofgroen', lakblauw: 'neon', lakgeel: 'vuur',
    lakroze: 'neon', lakrood: 'vuur', lakpastel: 'stofgroen',
    stofmosterd: 'stofgroen', stofroze: 'neon', leer: 'houtrood',
  },
  academie: {
    houtrood: 'houtdonker', stof: 'stofblauw', metaal: 'koper',
  },
  // In een ziekenhuis is niets van hout. Alles is staal, kunststof of wit
  // gelakt, want alles moet schoon te maken zijn - en dat zie je meteen
  // als er een houten bak in de operatiekamer staat.
  ziekenhuis: {
    hout: 'metaal', houtdonker: 'donker', houtrood: 'metaal',
    steen: 'papier', goud: 'metaal', touw: 'metaal',
    ...LAK_WORDT_KUNSTSTOF, lakmint: 'kunststofwit', lakroze: 'kunststofwit', lakrood: 'kunststofwit',
  },
  // Een school heeft wel hout, maar geen mahonie en geen verguldsel.
  school: { houtrood: 'hout', goud: 'metaal', steen: 'steenkoel' },
  // Kantoor: donker fineer, staal, en nergens iets dat glimt.
  kantoor: { houtrood: 'houtdonker', goud: 'metaal', steen: 'steenkoel' },
  // Een zwembad is kunststof en roestvrij staal. Hout rot er weg, en dat
  // zie je: een eikenhouten vat naast een glijbaan klopt niet.
  zwembad: { hout: 'metaal', houtdonker: 'donker', houtrood: 'stofblauw', goud: 'metaal', ...LAK_WORDT_KUNSTSTOF },
  // Een dierentuin mag juist wél hout hebben - hekken, stallen, bakken -
  // dus die staat hier met opzet niet in.
  // Het schip is staal en gegoten plastic. Wat in de basisset rood hout is,
  // wordt hier roze kunststof - de kleur van de ledstrips.
  ruimteschip: {
    hout: 'metaal', houtdonker: 'donker', houtrood: 'kunststofroze',
    steen: 'metaal', steenkoel: 'donker', touw: 'metaal', koper: 'metaal',
    stof: 'stofblauw', goud: 'metaal', papier: 'kunststofwit',
    ...LAK_WORDT_KUNSTSTOF,
  },
  // Een stad van nu: donker fineer en staal, niets dat glimt als goud.
  stad: { houtrood: 'houtdonker', goud: 'metaal', steen: 'steenkoel' },
  // Een escaperoom is ingericht als decor, maar met spullen van nu: donker
  // fineer, staal, en niets wat van goud glimt behalve een kostuum.
  escaperoom: { houtrood: 'houtdonker', steen: 'steenkoel' },
  // Een pretpark mag hout hebben (een wegwijzer, een kraam), maar geen
  // mahonie en geen goud: alles is geverfd, gegoten of van staal.
  pretpark: { houtrood: 'kunststofroze', goud: 'kunststof', steen: 'steenkoel' },
};

// ------------------------------------------------ hetzelfde meubel, andere wereld
//
// Een soort ruimte zegt wat er staat, niet hoe het heet. Een voorraadkast is
// een voorraadkast, maar in een landhuis is het de provisiekast en op een
// ruimtestation de rantsoenkast. Zolang alleen de soort de naam bepaalde,
// stond er op Meridiaan een eikenhouten vat, een harnas en een
// schrijflessenaar - van staal gemaakt door WERELDSTOF, maar met de naam van
// een landhuis erop. Dat is dezelfde fout als een parketvloer in de
// machinekamer, één laag verder naar binnen.
//
// `zelfde` zijn de namen die in deze wereld al kloppen; ze staan er met opzet
// bij, want een naam die blijft is een keuze en geen vergeten regel. `anders`
// geeft de nieuwe naam, en waar het silhouet zelf liegt ook een andere
// tekening: een bed is geen slaapcapsule, hoe staal je het ook maakt.
//
// Een wereld met `volledig: true` dekt élke naam die er kan opduiken - ook de
// namen die uit een verwante soort komen vallen. tools/check-kamers.mjs
// rekent dat na, zodat er nooit een houten ton op het station staat omdat we
// aan de uitwijkroute niet gedacht hadden.

export const WERELDMEUBELS = {
  station: {
    volledig: true,
    zelfde: [
      'de gereedschapskist', 'het schakelpaneel', 'de magazijnstelling', 'de draaibank',
      'de kweekbak', 'de telescoop', 'de sterrenkaart',     ],
    anders: {
      'de chronometer': ['het radarscherm', 'radar'],
      // de kombuis
      'het fornuis': ['de warmteplaat'],
      'de gootsteen': ['de watertap'],
      'de koelkast': ['de koelcel'],
      'het aanrecht': ['het werkblad'],
      'de spinde': ['de rantsoenkast'],
      'het serviesbuffet': ['de sterilisator', 'autoclaaf'],
      // het vrachtruim
      'het wijnrek': ['het cilinderrek', 'cilinderrek'],
      'het eikenhouten vat': ['de druktank', 'gastank'],
      'de kolenbunker': ['de afvalbunker', 'afvalcontainer'],
      'de werktafel': ['de montagetafel'],
      'de touwhaspel': ['de kabelhaspel'],
      'de stapel kratten': ['de stapel vrachtkisten'],
      // de slaapcabines
      'het bed': ['de slaapcapsule', 'slaapcapsule'],
      'de kleerkast': ['de uitrustingskast'],
      'het nachtkastje': ['het wandkastje', 'kastje'],
      'het wasstel': ['de wasunit', 'wasbak'],
      'de hutkoffer': ['de persoonlijke locker', 'lockerkast'],
      'de voetenbank': ['het opstapje', 'opstapkrukje'],
      // de communicatiekoker
      'de kapstok': ['de pakkenstandaard', 'pakkenrek'],
      'de paraplubak': ['de gereedschapsbus'],
      'de console': ['de klaptafel'],
      'de spiegelstandaard': ['het staande scherm', 'beeldscherm'],
      'het uurwerk': ['de wachtklok', 'tijdscherm'],
      'het harnas': ['het ruimtepak', 'ruimtepak'],
      // de machinekamer
      'de stookpot': ['de reactorketel'],
      'het slijpwiel': ['de slijpmachine', 'slijpmachine'],
      // de hydrocultuur en de medische post
      'het kruidenkabinet': ['het monsterkabinet', 'glaskast'],
      'de distilleerketel': ['de afzuigkap', 'zuurkast'],
      'de weegschaal': ['de massameter', 'massameter'],
      'de kolvenrij': ['het analysestation'],
      'de kuipplant': ['de voedingsgoot'],
      // de observatiekoepel
      'de hemelbol': ['de holobol'],
      'het kaartenkabinet': ['het data-archief'],
      'de schrijflessenaar': ['de navigatieconsole', 'navigatieconsole'],
      // uitwijk: de grote ruimten
      'de haard': ['de warmtewand', 'radiator'],
      'de leren fauteuil': ['de rustbank'],
      'de staande klok': ['de tijdzuil', 'klokzuil'],
      'de vleugel': ['de luchtmenger', 'luchtmenger'],
      'de wandspiegel': ['de monitorwand', 'monitorwand'],
      'het borstbeeld': ['het gedenkbeeld'],
      // uitwijk: waar papier lag staat nu data
      'de boekenkast': ['het serverrek', 'serverrek'],
      'de katheder': ['de terminalstandaard'],
      'de globe': ['de projectiesfeer'],
      'de commode': ['de dossierkast'],
      'de leesstoel': ['de verankerde stoel'],
      'de kaartentafel': ['de plantafel'],
      // uitwijk: de buitenkant van het station is nog steeds binnen
      'de houtstapel': ['de buizenstapel', 'buizenstapel'],
      'de drinkbak': ['het drinkpunt', 'drinkfontein'],
      'de vuurplaats': ['het laadstation', 'laadpaal'],
      'de omgevallen stam': ['de onderhoudsrobot', 'robot'],
      'de waterput': ['de afvalemmer', 'prullenbak'],
      'de mosrichel': ['de zithoek', 'wachtbank'],
      'de regenton': ['de waterdispenser', 'waterkoeler'],
      'de kruiwagen': ['de transportkar', 'rolkar'],
      'de boomstronk': ['het ankerblok', 'zitblok'],
      'de vogelverschrikker': ['de antennemast', 'antennemast'],
    },
  },

  catacomben: {
    volledig: true,
    zelfde: [
      'de stenen sarcofaag', 'de zuil', 'het bidbankje', 'de kaarsenstandaard',
      'de grafzerk', 'de touwhaspel', 'de gereedschapskist', 'het slijpwiel',
    ],
    anders: {
      // "de knekelnis" is op het bord van zestien bij zestien ook een kamer.
      // Dan noemt een aanwijzing twee verschillende dingen bij dezelfde naam.
      'de knekelnis': ['de botnis'],
      // de verzakte trap, de droge put, de kaarsenkamer
      'het wijnrek': ['het kruikenrek'],
      'het eikenhouten vat': ['het regenvat'],
      'de kolenbunker': ['de puinbak'],
      'de werktafel': ['de steentafel'],
      'de stapel kratten': ['de stapel kisten'],
      // de smalle schacht
      'de kapstok': ['de lampenstaander', 'lampenstaander'],
      'de paraplubak': ['de stokkenbus'],
      'de console': ['de muurplank'],
      'de spiegelstandaard': ['de opgerichte grafplaat'],
      'het uurwerk': ['de zandloper', 'zandloper'],
      'het harnas': ['het grafharnas'],
      // uitwijk: wat er aan gereedschap beneden staat
      'de stookpot': ['de pekketel'],
      'het schakelpaneel': ['de reliekkast', 'reliekkast'],
      'de magazijnstelling': ['de stenen schappen'],
      'de draaibank': ['de steenzaag'],
    },
  },

  woud: {
    volledig: true,
    zelfde: [
      'de houtstapel', 'de drinkbak', 'de vuurplaats', 'de omgevallen stam',
      'de waterput', 'de mosrichel', 'de regenton', 'de kruiwagen',
      'de boomstronk', 'de vogelverschrikker',
      'de touwhaspel', 'de stapel kratten',
      'de stenen sarcofaag', 'de knekelnis', 'de zuil', 'het bidbankje',
      'de kaarsenstandaard', 'de grafzerk',
    ],
    anders: {
      // de omgevallen toren en de vossenburcht: een kelder zonder huis erboven
      'het wijnrek': ['het droogrek'],
      'het eikenhouten vat': ['de verweerde ton'],
      'de kolenbunker': ['de voedertrog'],
      'de werktafel': ['de zaagtafel'],
    },
  },

  noir: {
    anders: {
      // de regenachtige binnenplaats is een binnenplaats, geen boerenerf
      // Op 2026-12-06 bleken twee namen hier niet te kloppen met hun tekening
      // (specs/lively-furniture.md): "de stapel pallets" was een stapel
      // boomstammen en "de etalagepop" een vogelverschrikker. Brandhout op
      // een binnenplaats en een straatlantaarn kloppen in 1940 wel.
      'de houtstapel': ['de stapel brandhout'],
      'de drinkbak': ['de stenen goot'],
      'de vuurplaats': ['het vuurvat'],
      'de omgevallen stam': ['de omgevallen paal'],
      'de mosrichel': ['de bank onder het afdak'],
      'de kruiwagen': ['de steekwagen'],
      'de vogelverschrikker': ['de straatlantaarn', 'lantaarnpaal'],
    },
  },

  academie: {
    anders: {
      // het ketelhok is een stookhok met buizen, geen meterkast
      'de koelkast': ['de ijskast'],
      'het schakelpaneel': ['de buizenwand'],
      'de stookpot': ['de smeltkroes'],
    },
  },
  // --------------------------------------------------- Het Rietveld College
  // Een gewone middelbare school op een avond. Alles wat hier van hout en
  // kaarslicht was, is nu staal, linoleum en tl.
  school: {
    volledig: true,
    zelfde: [
      'het serviesbuffet',
      'de koelkast', 'de vleugel', 'de boekenkast',
      'de katheder', 'de globe',       'de stapel kratten', 'de kapstok', 'de gereedschapskist',
      'het schakelpaneel', 'de magazijnstelling',       'de draaibank', 'de kruiwagen', 'de kweekbak',
      'de weegschaal', 'de kolvenrij', 'de kuipplant',
    ],
    anders: {
      'het borstbeeld': ['de beamer', 'projector'],
      'het slijpwiel': ['de slijpmachine', 'slijpmachine'],
      'de distilleerketel': ['de afzuigkap', 'zuurkast'],
      'de werktafel': ['het werkblad'],
      'het fornuis': ['de grootkeukenoven'],
      'de gootsteen': ['de spoelbak'],
      'het aanrecht': ['de uitgiftebalie', 'balie'],
      'de spinde': ['de snoepautomaat', 'automaat'],
      'de haard': ['de radiator', 'radiator'],
      'de leren fauteuil': ['de bureaustoel', 'bureaustoel'],
      'de staande klok': ['de klokzuil', 'klokzuil'],
      'de wandspiegel': ['het whiteboard', 'whiteboard'],
      'de commode': ['het ladenblok', 'archiefkast'],
      'de kaartentafel': ['de laptoptafel', 'laptopbureau'],
      'de leesstoel': ['de leeszitzak', 'zitzak'],
      'het wijnrek': ['het fietsenrek', 'fietsenrek'],
      'het eikenhouten vat': ['de zoutton', 'drum'],
      'de kolenbunker': ['de afvalcontainer', 'afvalcontainer'],
      'de touwhaspel': ['de kabelhaspel'],
      'het bed': ['de behandelbank', 'ziekenhuisbed'],
      'de kleerkast': ['de lockerkast', 'lockerkast'],
      'het nachtkastje': ['het schoenenkastje', 'kastje'],
      'het wasstel': ['de wasbak', 'wasbak'],
      'de hutkoffer': ['de sporttas', 'sporttas'],
      'de voetenbank': ['het opstapkrukje', 'opstapkrukje'],
      'de paraplubak': ['de parapluhouder'],
      'de console': ['het tafeltje bij de ingang'],
      'de spiegelstandaard': ['het mededelingenscherm', 'beeldscherm'],
      'het uurwerk': ['de schoolklok', 'tijdscherm'],
      'het harnas': ['de brandblusser', 'brandblusser'],
      'de stookpot': ['de cv-ketel'],
      'de houtstapel': ['de stapel stoeptegels', 'tegelstapel'],
      'de drinkbak': ['de drinkfontein', 'drinkfontein'],
      'de vuurplaats': ['de lantaarnpaal', 'lantaarnpaal'],
      'de omgevallen stam': ['de pingpongtafel', 'pingpongtafel'],
      'de waterput': ['de prullenbak', 'prullenbak'],
      'de mosrichel': ['de bank bij de ingang', 'marmerbank'],
      'de regenton': ['de basketbalpaal', 'basketbalpaal'],
      'de vogelverschrikker': ['de vlaggenmast', 'vlaggenmast'],
      'de boomstronk': ['het zitblok', 'zitblok'],
      'het kruidenkabinet': ['het stoffenkabinet', 'glaskast'],
    },
  },

  // ------------------------------------------------ Sint-Joris, nachtdienst
  // Vinyl, roestvrij staal en apparaten op wielen. Niets staat hier voor de
  // sier; alles kan verplaatst worden en alles is af te nemen.
  ziekenhuis: {
    volledig: true,
    zelfde: [
      'het serviesbuffet',
      'de kapstok', 'de stapel kratten', 'de kruiwagen',
      'de kweekbak', 'de weegschaal', 'de kolvenrij',
      'de kuipplant',
    ],
    anders: {
      'de koelkast': ['de medicijnkoelkast', 'slimmekoelkast'],
      'het fornuis': ['de kookplaat'],
      'de gootsteen': ['de spoelbak'],
      'het aanrecht': ['het werkblad'],
      'de spinde': ['de snackautomaat', 'automaat'],
      'de haard': ['de radiator', 'radiator'],
      'de leren fauteuil': ['de bureaustoel', 'bureaustoel'],
      'de staande klok': ['de klokzuil', 'klokzuil'],
      'de vleugel': ['het informatiescherm', 'beeldscherm'],
      'de wandspiegel': ['het prikbord', 'whiteboard'],
      'het borstbeeld': ['de loungebank', 'loungebank'],
      'de boekenkast': ['de naslagkast'],
      'de katheder': ['het sta-bureau', 'stabureau'],
      'de globe': ['de wereldbol'],
      'de commode': ['het ladenblok', 'archiefkast'],
      'de leesstoel': ['de bezoekersfauteuil', 'fauteuil'],
      'de kaartentafel': ['de computerwerkplek', 'laptopbureau'],
      'het wijnrek': ['de linnenkar', 'linnenkar'],
      'het eikenhouten vat': ['de wascontainer', 'afvalcontainer'],
      'de kolenbunker': ['de afvalemmer', 'prullenbak'],
      'de werktafel': ['de inpaktafel'],
      'de touwhaspel': ['de slangenhaspel'],
      'het bed': ['het ziekenhuisbed', 'ziekenhuisbed'],
      'de kleerkast': ['de patiëntenkast', 'lockerkast'],
      'het nachtkastje': ['het nachtkastje', 'kastje'],
      'het wasstel': ['de wasbak', 'wasbak'],
      'de hutkoffer': ['de infuusstandaard', 'infuusstandaard'],
      'de voetenbank': ['het opstapkrukje', 'opstapkrukje'],
      'de paraplubak': ['de parapluhouder'],
      'de console': ['de overdrachtskar', 'rolkar'],
      'de spiegelstandaard': ['het aanmeldscherm', 'infozuil'],
      'het uurwerk': ['de digitale klok', 'tijdscherm'],
      'het harnas': ['de brandblusser', 'brandblusser'],
      'de gereedschapskist': ['de instrumentenkist'],
      'de stookpot': ['de cv-ketel'],
      'het schakelpaneel': ['het bedieningspaneel'],
      'de magazijnstelling': ['de voorraadstelling'],
      'het slijpwiel': ['de microscoop', 'microscoop'],
      'de draaibank': ['de scanner', 'scanner'],
      'de houtstapel': ['de stapel tegels', 'tegelstapel'],
      'de drinkbak': ['de drinkfontein', 'drinkfontein'],
      'de vuurplaats': ['de lantaarnpaal', 'lantaarnpaal'],
      'de omgevallen stam': ['de parasol', 'parasol'],
      'de boomstronk': ['het zitblok', 'zitblok'],
      'de waterput': ['de ronde plantenbak', 'plantenbakrond'],
      'de mosrichel': ['de tuinbank', 'wachtbank'],
      'de regenton': ['de laadpaal', 'laadpaal'],
      'de vogelverschrikker': ['de vlaggenmast', 'vlaggenmast'],
      'het kruidenkabinet': ['het verbandkabinet', 'glaskast'],
      'de distilleerketel': ['de autoclaaf', 'autoclaaf'],
    },
  },

  // ------------------------------------------------------ De Spiegeltoren
  // Kantoor na sluitingstijd: tapijttegels, systeemplafond, en alles in
  // hetzelfde grijs dat niemand ooit gekozen heeft.
  kantoor: {
    volledig: true,
    zelfde: [
      'de globe', 'de kapstok',
    ],
    anders: {
      'de koelkast': ['de slimme koelkast', 'slimmekoelkast'],
      'de katheder': ['het sta-bureau', 'stabureau'],
      'het fornuis': ['de kookplaat'],
      'de gootsteen': ['de spoelbak'],
      'het aanrecht': ['de uitgiftebalie', 'balie'],
      'de spinde': ['de snackautomaat', 'automaat'],
      'het serviesbuffet': ['de koffieautomaat', 'koffieautomaat'],
      'de haard': ['de radiator', 'radiator'],
      'de leren fauteuil': ['de bureaustoel', 'bureaustoel'],
      'de staande klok': ['de klokzuil', 'klokzuil'],
      'de vleugel': ['het presentatiescherm', 'beeldscherm'],
      'de wandspiegel': ['het whiteboard', 'whiteboard'],
      'het borstbeeld': ['het kunstwerk op sokkel'],
      'de boekenkast': ['de dossierkast'],
      'de commode': ['het ladenblok', 'archiefkast'],
      'de leesstoel': ['de directiefauteuil', 'fauteuil'],
      'de kaartentafel': ['de flexplek', 'laptopbureau'],
      'het wijnrek': ['de fietsenstalling', 'fietsenrek'],
      'het eikenhouten vat': ['het olievat', 'drum'],
      'de kolenbunker': ['de afvalcontainer', 'afvalcontainer'],
      'de werktafel': ['de montagetafel'],
      'de touwhaspel': ['de kabelhaspel'],
      'de stapel kratten': ['de stapel verhuisdozen'],
      'het bed': ['de loungebank', 'loungebank'],
      'de kleerkast': ['de lockerkast', 'lockerkast'],
      'het nachtkastje': ['het kastje', 'kastje'],
      'het wasstel': ['de wasbak', 'wasbak'],
      'de hutkoffer': ['de rolkoffer', 'rolkoffer'],
      'de voetenbank': ['het opstapkrukje', 'opstapkrukje'],
      'de paraplubak': ['de parapluhouder'],
      'de console': ['de wandconsole'],
      'de spiegelstandaard': ['het infopunt', 'infozuil'],
      'het uurwerk': ['de digitale klok', 'tijdscherm'],
      'het harnas': ['de brandblusser', 'brandblusser'],
      'de gereedschapskist': ['de gereedschapskoffer'],
      'de stookpot': ['het noodaggregaat'],
      'het schakelpaneel': ['het patchpaneel'],
      'de magazijnstelling': ['de pakketstelling'],
      'het slijpwiel': ['het dossierrek', 'dossierrek'],
      'de draaibank': ['het kopieerapparaat', 'kopieerapparaat'],
      'de houtstapel': ['de stapel tegels', 'tegelstapel'],
      'de drinkbak': ['de drinkfontein', 'drinkfontein'],
      'de vuurplaats': ['de terrasverwarmer', 'terrasheater'],
      'de omgevallen stam': ['de terrasparasol', 'parasol'],
      'de waterput': ['de ronde plantenbak', 'plantenbakrond'],
      'de mosrichel': ['de terrasbank', 'wachtbank'],
      'de regenton': ['de laadpaal', 'laadpaal'],
      'de kruiwagen': ['de bagagekar', 'rolkar'],
      'de boomstronk': ['de houten kubus', 'zitblok'],
      'de vogelverschrikker': ['de vlaggenmast', 'vlaggenmast'],
    },
  },
  // ------------------------------------------------------ Het Openluchtbad
  // Zomer, chloor en plastic. Niets van hout, niets van vroeger.
  zwembad: {
    volledig: true,
    zelfde: [
      'de draaibank',
      'de kapstok', 'de stapel kratten', 'de gereedschapskist',
      'het schakelpaneel', 'de kuipplant',
      // De soort `bad` is al in zwembadtaal geschreven; hier valt niets
      // om te dopen.
      'het startblok', 'het zwemtrapje', 'de duikplank', 'de reddingsboei',
      'de reddingshaak', 'de peilpaal', 'de badmeesterstoel',
      'de lijnenhaspel', 'de kickplankbak', 'de wedstrijdklok',
    ],
    anders: {
      'het fornuis': ['de frituur'],
      'de gootsteen': ['de spoelbak'],
      'de koelkast': ['de ijskast'],
      'het aanrecht': ['de uitgiftebalie', 'balie'],
      'de spinde': ['de snoepautomaat', 'automaat'],
      'het serviesbuffet': ['de koffiemachine', 'koffieautomaat'],
      'de haard': ['de parasol', 'parasol'],
      'de leren fauteuil': ['het ligbed', 'ligbed'],
      'de staande klok': ['de klokzuil', 'klokzuil'],
      'de vleugel': ['het scorebord', 'beeldscherm'],
      'de wandspiegel': ['het mededelingenbord', 'whiteboard'],
      'het borstbeeld': ['de zwembandenmand', 'zwembandenmand'],
      'het wijnrek': ['de voorraadstelling', 'dossierrek'],
      'het eikenhouten vat': ['de chloorton', 'drum'],
      'de kolenbunker': ['de afvalcontainer', 'afvalcontainer'],
      'de werktafel': ['de montagetafel'],
      'de touwhaspel': ['de slanghaspel'],
      'het bed': ['de kleedbank', 'wachtbank'],
      'de kleerkast': ['de lockerkast', 'lockerkast'],
      'het nachtkastje': ['het kastje', 'kastje'],
      'het wasstel': ['de wasbak', 'wasbak'],
      'de hutkoffer': ['de zwemtas', 'sporttas'],
      'de voetenbank': ['het opstapkrukje', 'opstapkrukje'],
      'de paraplubak': ['de parapluhouder'],
      'de console': ['het handdoekrek', 'handdoekrek'],
      'de spiegelstandaard': ['de douchepaal', 'douchepaal'],
      'het uurwerk': ['de radiator', 'radiator'],
      'het harnas': ['de brandblusser', 'brandblusser'],
      'de stookpot': ['de boiler'],
      'de magazijnstelling': ['het fietsenrek', 'fietsenrek'],
      'het slijpwiel': ['de fietspomp', 'fietspomp'],
      'de houtstapel': ['de stapel tuinstoelen', 'stoelenstapel'],
      'de drinkbak': ['de drinkfontein', 'drinkfontein'],
      'de vuurplaats': ['de barbecue', 'barbecue'],
      'de omgevallen stam': ['de zitzak', 'zitzak'],
      'de waterput': ['de ronde plantenbak', 'plantenbakrond'],
      'de mosrichel': ['de bank bij de ingang', 'marmerbank'],
      'de regenton': ['de prullenbak', 'prullenbak'],
      'de kruiwagen': ['de schoonmaakkar', 'rolkar'],
      'de boomstronk': ['het zitblok bij de ingang', 'zitblok'],
      'de vogelverschrikker': ['de vlaggenmast', 'vlaggenmast'],
      'de kweekbak': ['de brancard', 'ziekenhuisbed'],
      'het kruidenkabinet': ['het verbandkabinet', 'glaskast'],
      'de distilleerketel': ['de infuusstandaard', 'infuusstandaard'],
      'de weegschaal': ['de weegschaal', 'massameter'],
      'de kolvenrij': ['de medicijntafel'],
    },
  },

  // --------------------------------------------- Dierenpark De Wildhoek
  // Hout en gaas en emmers, maar van nu: een dierentuin is geen landhuis.
  dierentuin: {
    volledig: true,
    zelfde: [
      'de drinkbak', 'de omgevallen stam', 'de regenton', 'de kruiwagen',
      'de boomstronk', 'de stapel kratten', 'de globe', 'de kuipplant',
      'de gootsteen',
      'de palmkuip', 'de rieten stoel', 'de gieterplank', 'de marmeren bank',
      'de citrusboom',
      'de reddingsboei', 'de peilpaal',
    ],
    anders: {
      'het fornuis': ['de grill', 'barbecue'],
      'de koelkast': ['de ijsvitrine', 'ijsvitrine'],
      'het aanrecht': ['de uitgiftebalie', 'balie'],
      'de spinde': ['de drankautomaat', 'automaat'],
      'het serviesbuffet': ['de dienbladenkar', 'rolkar'],
      'de houtstapel': ['de stapel balen stro', 'balenstapel'],
      'de vuurplaats': ['de lantaarnpaal', 'lantaarnpaal'],
      // Een dierentuin van nu: een drinkfontein en een kunststof ton, geen
      // waterput, eiken vat of kolenbunker (specs/lively-furniture.md).
      'de waterput': ['de drinkfontein', 'drinkfontein'],
      'de mosrichel': ['de picknickbank', 'wachtbank'],
      'de vogelverschrikker': ['de vlaggenmast', 'vlaggenmast'],
      'het wijnrek': ['het hooirek', 'hooirek'],
      'het eikenhouten vat': ['het watervat', 'drum'],
      'de kolenbunker': ['de voedercontainer', 'afvalcontainer'],
      'de werktafel': ['de verzorgingstafel'],
      'de touwhaspel': ['de slanghaspel'],
      'de boekenkast': ['het souvenirrek'],
      // Het pinguinbad deelt de soort `bad` met het zwembad, maar niet zijn
      // taal: een wedstrijdklok hangt niet bij de pinguins. Zelfde tekening,
      // andere naam - en elke naam moet nog steeds kloppen met wat je ziet.
      'het startblok': ['het opstapblok', 'startblok'],
      'het zwemtrapje': ['de klimtrap', 'zwemtrapje'],
      'de duikplank': ['de voerplank', 'duikplank'],
      'de reddingshaak': ['de vangstok', 'reddingshaak'],
      'de badmeesterstoel': ['de uitkijkstoel', 'badmeesterstoel'],
      'de lijnenhaspel': ['de netrol', 'lijnenhaspel'],
      'de kickplankbak': ['de speelgoedbak', 'kickplankbak'],
      'de wedstrijdklok': ['de voerklok', 'wedstrijdklok'],
      'de katheder': ['de kassazuil'],
      'de commode': ['de ladenkast', 'archiefkast'],
      'de leesstoel': ['de winkelkruk'],
      'de kaartentafel': ['de uitstaltafel'],
      'de kweekbak': ['de behandelbank', 'ziekenhuisbed'],
      'het kruidenkabinet': ['het medicijnkabinet'],
      'de distilleerketel': ['de sterilisator', 'autoclaaf'],
      'de weegschaal': ['de dierenweegschaal'],
      'de kolvenrij': ['de monsterplank'],
      'de oppotbak': ['de potgrondzak'],
    },
  },

  // ------------------------------------------------ Sterrenschip Zwaluw
  // Een schip dat reist, met een gamehoek op het ontspanningsdek. Elke naam
  // hier heeft een tekening van nu; niets is een omgedoopt landhuisstuk.
  ruimteschip: {
    volledig: true,
    zelfde: ['de gereedschapskist', 'het schakelpaneel'],
    anders: {
      // de cockpit en het observatiedek
      'de telescoop': ['de stoel van de piloot', 'stuurstoel'],
      'de hemelbol': ['het hologram', 'hologram'],
      'de sterrenkaart': ['het navigatiescherm', 'monitorwand'],
      'het kaartenkabinet': ['de stuurconsole', 'navigatieconsole'],
      'de schrijflessenaar': ['het radarscherm', 'radar'],
      'de chronometer': ['de scheepsklok', 'tijdscherm'],
      // de hyperkern en de motorkamer
      'de stookpot': ['de energiekern', 'energiekern'],
      'de magazijnstelling': ['de onderdelenstelling', 'laadrek'],
      'het slijpwiel': ['de slijpmachine', 'slijpmachine'],
      'de draaibank': ['de reparatierobot', 'robot'],
      // het slaapdek en de reddingscapsule
      'het bed': ['de slaapcapsule', 'slaapcapsule'],
      'de kleerkast': ['de lockerkast', 'lockerkast'],
      'het nachtkastje': ['het kastje', 'kastje'],
      'het wasstel': ['de wasunit', 'wasbak'],
      'de hutkoffer': ['de plunjezak', 'sporttas'],
      'de voetenbank': ['het opstapje', 'opstapkrukje'],
      // de laadbaai
      'het wijnrek': ['het cilinderrek', 'cilinderrek'],
      'het eikenhouten vat': ['de brandstoftank', 'gastank'],
      'de kolenbunker': ['de afvalcontainer', 'afvalcontainer'],
      'de werktafel': ['de montagetafel', 'werkbank'],
      'de touwhaspel': ['de kabelhaspel', 'touwhaspel'],
      'de stapel kratten': ['de vrachtcontainer', 'vrachtcontainer'],
      // de messzaal
      'het fornuis': ['de voedselprinter', 'voedselprinter'],
      'de gootsteen': ['de spoelbak', 'gootsteen'],
      'de koelkast': ['de koelcel', 'koelkast'],
      'het aanrecht': ['het werkblad', 'aanrecht'],
      'de spinde': ['de snackautomaat', 'automaat'],
      'het serviesbuffet': ['de koffiemachine', 'koffieautomaat'],
      // het holodek en de bemanningslounge
      'de haard': ['de holoprojector', 'projector'],
      'de leren fauteuil': ['de gamestoel', 'gamestoel'],
      'de staande klok': ['de tijdzuil', 'klokzuil'],
      'de vleugel': ['de speakertoren', 'luidspreker'],
      'de wandspiegel': ['het grote scherm', 'beeldscherm'],
      'het borstbeeld': ['de spelcomputer', 'spelcomputer'],
      // de luchtsluis en de loopbrug
      'de kapstok': ['de pakkenstandaard', 'pakkenrek'],
      'de paraplubak': ['de afvalemmer', 'prullenbak'],
      'de console': ['het infopunt', 'infozuil'],
      'de spiegelstandaard': ['het laadpunt', 'laadpaal'],
      'het uurwerk': ['de brandblusser', 'brandblusser'],
      'het harnas': ['het ruimtepak', 'ruimtepak'],
    },
  },

  // --------------------------------------------------------- Hoogstad
  // Metro, skatepark, foodcourt en een flat met een loungebank. Hout mag
  // hier (een bank, een bed, een skateramp), ouderwets niet.
  stad: {
    volledig: true,
    zelfde: [
      'de gereedschapskist', 'de gootsteen', 'het bed', 'de kleerkast',
      'de stapel kratten',
    ],
    anders: {
      // de gamekamer, de bioscoop, het winkelcentrum, de sportschool
      'de haard': ['de beamer', 'projector'],
      'de leren fauteuil': ['de gamestoel', 'gamestoel'],
      'de staande klok': ['de loungebank', 'loungebank'],
      'de vleugel': ['de speakerbox', 'luidspreker'],
      'de wandspiegel': ['de monitorwand', 'monitorwand'],
      'het borstbeeld': ['de spelcomputer', 'spelcomputer'],
      // het metrostation en de lift
      'de kapstok': ['het toegangspoortje', 'poortje'],
      'de paraplubak': ['de prullenbak', 'prullenbak'],
      'de console': ['het infopunt', 'infozuil'],
      'de spiegelstandaard': ['het vertrekbord', 'beeldscherm'],
      'het uurwerk': ['de stationsklok', 'tijdscherm'],
      'het harnas': ['de brandblusser', 'brandblusser'],
      // de daktuin en het skatepark
      'de houtstapel': ['de skateramp', 'skateramp'],
      'de drinkbak': ['de drinkfontein', 'drinkfontein'],
      'de vuurplaats': ['de barbecue', 'barbecue'],
      'de omgevallen stam': ['de pingpongtafel', 'pingpongtafel'],
      'de waterput': ['de ronde plantenbak', 'plantenbakrond'],
      'de mosrichel': ['de zitbank', 'wachtbank'],
      'de regenton': ['de laadpaal', 'laadpaal'],
      'de kruiwagen': ['de deelscooter', 'deelscooter'],
      'de boomstronk': ['de zitzak', 'zitzak'],
      'de vogelverschrikker': ['de lantaarnpaal', 'lantaarnpaal'],
      // de foodcourt
      'het fornuis': ['de kookplaat'],
      'de koelkast': ['de slimme koelkast', 'slimmekoelkast'],
      'het aanrecht': ['de uitgiftebalie', 'balie'],
      'de spinde': ['de snoepautomaat', 'automaat'],
      'het serviesbuffet': ['de koffiemachine', 'koffieautomaat'],
      // de parkeergarage
      'het wijnrek': ['het fietsenrek', 'fietsenrek'],
      'het eikenhouten vat': ['het olievat', 'drum'],
      'de kolenbunker': ['de afvalcontainer', 'afvalcontainer'],
      'de werktafel': ['het werkblad', 'werkbank'],
      'de touwhaspel': ['de slanghaspel', 'touwhaspel'],
      // het appartement
      'het nachtkastje': ['het nachtkastje', 'kastje'],
      'het wasstel': ['de wastafel', 'wasbak'],
      'de hutkoffer': ['de rolkoffer', 'rolkoffer'],
      'de voetenbank': ['de booglamp', 'ledlamp'],
      // de wasserette
      'de stookpot': ['de wasmachine', 'wasmachine'],
      'het schakelpaneel': ['de meterkast', 'schakelkast'],
      'de magazijnstelling': ['de opslagstelling', 'laadrek'],
      'het slijpwiel': ['de fietspomp', 'fietspomp'],
      'de draaibank': ['de droogtrommel', 'autoclaaf'],
    },
  },

  // ---------------------------------------------- Escaperoom Klokslag
  // Elke kamer is een puzzel: een kluis met een cijferslot, een gang vol
  // lasers, een wand van spiegels. Ingericht als decor, maar alles van nu.
  escaperoom: {
    volledig: true,
    zelfde: [
      'de kapstok', 'de gereedschapskist', 'het schakelpaneel', 'de boekenkast',
      'de globe', 'de stapel kratten', 'de kweekbak', 'de kuipplant',
    ],
    anders: {
      // de lobby, het spiegeldoolhof, de wachtzaal
      'de haard': ['de loungebank', 'loungebank'],
      'de leren fauteuil': ['de leunstoel', 'fauteuil'],
      'de staande klok': ['de aftelklok', 'tijdscherm'],
      'de vleugel': ['de speakerbox', 'luidspreker'],
      'de wandspiegel': ['de spiegelwand', 'spiegelpaneel'],
      'het borstbeeld': ['de vitrine', 'vitrine'],
      // de lasergang en de verborgen gang
      'de paraplubak': ['de prullenbak', 'prullenbak'],
      'de console': ['het infopunt', 'infozuil'],
      'de spiegelstandaard': ['de laserpaal', 'laserpaal'],
      'het uurwerk': ['de bewakingscamera', 'camerapaal'],
      'het harnas': ['de brandblusser', 'brandblusser'],
      // het geheime lab
      'het kruidenkabinet': ['de glazen kast', 'glaskast'],
      'de distilleerketel': ['de afzuigkap', 'zuurkast'],
      'de weegschaal': ['de microscoop', 'microscoop'],
      'de kolvenrij': ['de proefopstelling', 'proeventafel'],
      // de controlekamer en de kluiskamer
      'de stookpot': ['de camerawand', 'monitorwand'],
      'de magazijnstelling': ['de stelling met rekwisieten', 'laadrek'],
      'het slijpwiel': ['de regietafel', 'navigatieconsole'],
      'de draaibank': ['het kopieerapparaat', 'kopieerapparaat'],
      // de puzzelkamer en de archiefkamer
      'de katheder': ['de lessenaar', 'lessenaar'],
      'de commode': ['het ladenblok', 'archiefkast'],
      'de leesstoel': ['de zitzak', 'zitzak'],
      'de kaartentafel': ['de codekluis', 'kluis'],
      // de schuilkelder
      'het wijnrek': ['het ordnerrek', 'dossierrek'],
      'het eikenhouten vat': ['het watervat', 'drum'],
      'de kolenbunker': ['de noodvoorraad', 'vrachtcontainer'],
      'de werktafel': ['de werkbank', 'werkbank'],
      'de touwhaspel': ['de kabelhaspel', 'touwhaspel'],
      // de kostuumkamer
      'het bed': ['het kostuumrek', 'kledingrek'],
      'de kleerkast': ['de lockerkast', 'lockerkast'],
      'het nachtkastje': ['het kastje', 'kastje'],
      'het wasstel': ['de wastafel', 'wasbak'],
      'de hutkoffer': ['de rolkoffer', 'rolkoffer'],
      'de voetenbank': ['het opstapkrukje', 'opstapkrukje'],
    },
  },

  // ---------------------------------------------- Pretpark Zonnestraal
  // Suikerspin, botsauto's en een podium met een dj. Overdag, en alles
  // even fel als het eruitziet.
  pretpark: {
    volledig: true,
    zelfde: [
      'de koelkast', 'de gootsteen', 'de kuipplant', 'de touwhaspel',
    ],
    anders: {
      // de achtbaan, het reuzenrad, de draaimolen, het festivalterrein
      'de houtstapel': ['de stapel tuinstoelen', 'stoelenstapel'],
      'de drinkbak': ['de drinkfontein', 'drinkfontein'],
      'de vuurplaats': ['de suikerspinkraam', 'suikerspin'],
      'de omgevallen stam': ['de tros ballonnen', 'ballonnen'],
      'de waterput': ['de ronde plantenbak', 'plantenbakrond'],
      'de mosrichel': ['de rij stoeltjes', 'wachtbank'],
      'de regenton': ['de prullenbak', 'prullenbak'],
      'de kruiwagen': ['het botsautootje', 'botsauto'],
      'de boomstronk': ['de zitzak', 'zitzak'],
      'de vogelverschrikker': ['de wegwijzer', 'wegwijzer'],
      // de foodtrucks
      'het fornuis': ['de foodtruck', 'foodtruck'],
      'het aanrecht': ['de uitgiftebalie', 'balie'],
      'de spinde': ['de drankautomaat', 'automaat'],
      'het serviesbuffet': ['de koffiemachine', 'koffieautomaat'],
      // het podium en de botsautobaan
      'de haard': ['de spotlamp', 'spot'],
      'de leren fauteuil': ['de loungebank', 'loungebank'],
      'de staande klok': ['de klokzuil', 'klokzuil'],
      'de vleugel': ['de speakertoren', 'luidspreker'],
      'de wandspiegel': ['het grote scherm', 'beeldscherm'],
      'het borstbeeld': ['de dj-tafel', 'djtafel'],
      // het spookhuis en het kassahokje
      'de kapstok': ['het toegangspoortje', 'poortje'],
      'de paraplubak': ['de parapluhouder', 'paraplubak'],
      'de console': ['het infopunt', 'infozuil'],
      'de spiegelstandaard': ['de lachspiegel', 'spiegelpaneel'],
      'het uurwerk': ['de wachttijdklok', 'tijdscherm'],
      'het harnas': ['de brandblusser', 'brandblusser'],
      // de EHBO-tent
      'de kweekbak': ['de brancard', 'ziekenhuisbed'],
      'het kruidenkabinet': ['het verbandkabinet', 'glaskast'],
      'de distilleerketel': ['de infuusstandaard', 'infuusstandaard'],
      'de weegschaal': ['de waterkoeler', 'waterkoeler'],
      'de kolvenrij': ['de medicijntafel', 'proeventafel'],
      // de backstage
      'het wijnrek': ['het kostuumrek', 'kledingrek'],
      'het eikenhouten vat': ['het watervat', 'drum'],
      'de kolenbunker': ['de afvalcontainer', 'afvalcontainer'],
      'de werktafel': ['het werkblad', 'werkbank'],
      'de stapel kratten': ['de stapel flightcases', 'vrachtcontainer'],
      // de souvenirkraam
      'de boekenkast': ['het knuffelrek', 'knuffelrek'],
      'de katheder': ['de kassa', 'kassa'],
      'de globe': ['de grijpmachine', 'grijpmachine'],
      'de commode': ['het ladenblok', 'archiefkast'],
      'de leesstoel': ['de draaistoel', 'bureaustoel'],
      'de kaartentafel': ['de ronde tafel', 'kaartentafel'],
    },
  },
};



// Welke soorten een wereld aanspreekt als zijn eigen meubilair opraakt.
//
// Boven staat VERWANTE_SOORTEN: wat er in het algemeen naast elkaar hoort in
// een huis. Onder de grond en in het bos staat geen huis. Een gang in de
// catacomben die uitwijkt naar een slaapkamer levert een nachtkastje op, en
// een kelder in het woud een wijnrek: dat is precies hoe een vleugel in een
// grafgewelf terechtkomt. Hier blijft de uitwijk in de wereld zelf.
export const WERELDVERWANT = {
  // Vier soorten die naar elkaar uitwijken. Drie was te krap: een gewelf met
  // dertien meubelstukken op het bord van zestien bij zestien kwam zonder
  // namen te zitten, en dan valt de hele puzzel om.
  catacomben: {
    grafkelder: ['kelder', 'gang', 'werkplaats'],
    kelder: ['grafkelder', 'gang', 'werkplaats'],
    gang: ['grafkelder', 'kelder', 'werkplaats'],
  },
  woud: {
    buiten: ['kelder', 'grafkelder'],
    kelder: ['grafkelder', 'buiten'],
    grafkelder: ['buiten', 'kelder'],
  },
  // In een school, een ziekenhuis en een kantoortoren staat geen
  // sterrenwacht. Dat die hier van oudsher de uitwijk van de bibliotheek
  // is, zou betekenen dat er een telescoop in de mediatheek kan opduiken.
  school: { bibliotheek: ['zaal', 'gang'] },
  ziekenhuis: { bibliotheek: ['zaal', 'gang'] },
  kantoor: { bibliotheek: ['zaal', 'gang'] },
  // Bij deze twee snoeien we het bereik stevig terug. Een zwembad heeft
  // geen bibliotheek en een dierentuin geen werkplaats; laat je de
  // standaarduitwijk staan, dan komt er via een omweg alsnog een
  // boekenkast of een draaibank op het terrein.
  zwembad: {
    zaal: ['gang', 'slaapkamer'],
    laboratorium: ['werkplaats', 'keuken'],
  },
  dierentuin: {
    bibliotheek: ['serre', 'keuken'],
    kelder: ['buiten', 'keuken'],
    keuken: ['kelder', 'buiten'],
    buiten: ['kelder', 'serre'],
    laboratorium: ['keuken', 'bibliotheek'],
    serre: ['keuken', 'bibliotheek'],
  },
  // Het schip heeft geen bibliotheek, geen tuin en geen kelder met
  // wijnrekken: alles wijkt uit naar een ruimte die het schip zelf heeft.
  ruimteschip: {
    sterrenwacht: ['werkplaats', 'zaal'],
    werkplaats: ['kelder', 'sterrenwacht'],
    zaal: ['gang', 'slaapkamer'],
  },
  // In Hoogstad staat geen bibliotheek: de grote zalen wijken uit naar de
  // gangen en de flat.
  stad: { zaal: ['gang', 'slaapkamer'] },
  // Een escaperoom heeft geen sterrenwacht, geen keuken en geen tuin: elke
  // uitwijk blijft binnen het gebouw.
  escaperoom: {
    bibliotheek: ['zaal', 'gang'],
    werkplaats: ['kelder', 'laboratorium'],
    kelder: ['werkplaats', 'gang'],
  },
  // Een pretpark heeft geen werkplaats en geen sterrenwacht: het terrein
  // wijkt uit naar de opslag achter het podium, de EHBO naar de kraampjes.
  pretpark: {
    buiten: ['kelder', 'zaal'],
    gang: ['zaal', 'buiten'],
    laboratorium: ['keuken', 'bibliotheek'],
    kelder: ['keuken', 'buiten'],
    bibliotheek: ['zaal', 'gang'],
  },
};

// ------------------------------------------------- tekeningen van vroeger
//
// Een wereldlaag kan namen omdopen, geen beeld. Op het ruimtestation heette
// het harnas "het ruimtepak", de staande klok "de tijdzuil" en de
// vogelverschrikker "de antennemast" - en op het bord stond gewoon een
// ridder, een staande klok en een vogelverschrikker. Guus: "een ridder in
// een ruimteschip, dat kan niet".
//
// Dit zijn de tekeningen die bij een landhuis van 1930 horen, een bos of een
// grafkelder, en in een wereld van nu niets anders kunnen zijn dan wat ze
// zijn. tools/check-kamers.mjs faalt zodra een wereld uit MODERNE_WERELDEN
// er eentje op een bord kan zetten, onder welke naam ook.
export const OUDERWETS = [
  // het landhuis
  'harnas', 'staandespiegel', 'wandspiegel', 'haard', 'staandeklok', 'gangklok',
  'hutkoffer', 'vat', 'kolenkist', 'wastafel', 'voetenbank', 'wijnrek',
  'kruidenkast', 'distilleerketel', 'slijpsteen', 'chronometer',
  // het erf en het bos
  'vogelverschrikker', 'put', 'houtstapel', 'vuur', 'stam', 'boomstronk',
  'regenton', 'mosbank', 'drinkbak',
  // de grafkelder
  'zandloper', 'sarcofaag', 'knekelnis', 'grafzerk', 'bidbank', 'kaarsentafel',
  'lampenstaander', 'reliekkast',
];

// De werelden die nu spelen. Hier mag niets uit OUDERWETS op een bord komen.
export const MODERNE_WERELDEN = [
  'station', 'school', 'ziekenhuis', 'kantoor', 'zwembad',
  'ruimteschip',
  'stad',
  'escaperoom',
  'pretpark',
];

// De naam en de tekening die in deze wereld bij een meubelstuk horen.
const omdopen = ([naam, icoon], laag) => {
  const nieuw = laag?.anders?.[naam];
  return nieuw ? [nieuw[0], nieuw[1] ?? icoon] : [naam, icoon];
};

// ---------------------------------------------- waar je op kunt zitten
//
// specs/props-and-either-clues.md, deel A. Tot nu toe was elk meubelstuk een
// muur in vermomming: op een vakje met een stoel kon niemand staan, ook niet
// zitten. Nu heeft elk stuk een houding:
//
//   blok   niemand staat erop (alles wat hieronder niet staat)
//   zit    een stoel, een bank, een kruk, een schommel
//   lig    een bed, een ligbed, een hangmat
//   sta    een kleed, een mat, de duikplank
//   rijd   een paard, een pony, een fiets, een botsauto
//
// De houding hangt aan de tekening, niet aan de naam. Een wereld kan een
// stuk omdopen ("de leesstoel" heet op het kantoor "de draaistoel"), maar
// wat je op het bord ziet is een stoel, dus je zit erop. Zo lieg een
// omgedoopt stuk nooit over wat je ermee kunt (CLAUDE.md: if a drawing lies,
// draw it).
//
// Het type is wat een aanwijzing noemt: "Pien zat op een stoel" geldt voor
// de leesstoel, de leren fauteuil en de bureaustoel tegelijk.
export const TYPE_VAN_TEKENING = {
  stoel: 'stoel', fauteuil: 'stoel', rietenstoel: 'stoel', bureaustoel: 'stoel',
  gamestoel: 'stoel', stuurstoel: 'stoel',
  zitzak: 'zitzak',
  marmerbank: 'bank', wachtbank: 'bank', loungebank: 'bank', mosbank: 'bank', bidbank: 'bank',
  zitblok: 'kruk', kruk: 'kruk',
  stam: 'boomstam',
  schommel: 'schommel',
  bed: 'bed', ziekenhuisbed: 'bed', slaapcapsule: 'slaapcapsule', ligbed: 'ligbed', hangmat: 'hangmat',
  kleedperzisch: 'kleed', kleedstreep: 'kleed', kleedruit: 'kleed', kleedlappen: 'kleed',
  deurmat: 'mat', mosmat: 'mat', duikplank: 'duikplank',
  paard: 'paard', pony: 'pony', ezel: 'ezel', draaimolenpaard: 'draaimolenpaard',
  botsauto: 'botsauto', fiets: 'fiets', deelscooter: 'step',
  // specs/believable-rooms.md, deel B. Een keukenstoel en een schommelstoel
  // zijn stoelen en een chesterfield is een bank, net als de leren fauteuil
  // een stoel is: "Pien zat op een bank" geldt voor allemaal.
  keukenstoel: 'stoel', schommelstoel: 'stoel', kuipstoel: 'stoel',
  keukenbank: 'bank', sofa: 'bank', chesterfield: 'bank', halbank: 'bank', tuinbank: 'bank', chaiselongue: 'bank',
  draaikruk: 'kruk', barkruk: 'kruk',
  stapelbed: 'bed', ligstoel: 'ligstoel',
  poef: 'poef', strobaal: 'strobaal', kist: 'kist', zitbal: 'zitbal', vloerkussen: 'vloerkussen',
  schapenvacht: 'mat', yogamat: 'mat', boekentrapje: 'trapje',
  kleedrond: 'kleed',
};

// Per type: de houding, hoe het heet (lidwoord, enkelvoud, meervoud) en hoe
// je erop bent. Het werkwoord komt van het type, niet van de aanwijzing: je
// zit op een stoel, je ligt in een bed maar op een ligbed, je rijdt op een
// paard en je zit in een botsauto. `kleed` beslaat meer vakjes (zie
// richIn in rooms.js); alle andere stukken één.
export const REKWISIETTYPEN = {
  stoel:           { houding: 'zit', lw: 'de', een: 'stoel', meer: 'stoelen', was: 'zat', is: 'zit', vz: 'op' },
  zitzak:          { houding: 'zit', lw: 'de', een: 'zitzak', meer: 'zitzakken', was: 'zat', is: 'zit', vz: 'in' },
  bank:            { houding: 'zit', lw: 'de', een: 'bank', meer: 'banken', was: 'zat', is: 'zit', vz: 'op' },
  kruk:            { houding: 'zit', lw: 'de', een: 'kruk', meer: 'krukken', was: 'zat', is: 'zit', vz: 'op' },
  boomstam:        { houding: 'zit', lw: 'de', een: 'boomstam', meer: 'boomstammen', was: 'zat', is: 'zit', vz: 'op' },
  schommel:        { houding: 'zit', lw: 'de', een: 'schommel', meer: 'schommels', was: 'zat', is: 'zit', vz: 'op' },
  bed:             { houding: 'lig', lw: 'het', een: 'bed', meer: 'bedden', was: 'lag', is: 'ligt', vz: 'in' },
  slaapcapsule:    { houding: 'lig', lw: 'de', een: 'slaapcapsule', meer: 'slaapcapsules', was: 'lag', is: 'ligt', vz: 'in' },
  ligbed:          { houding: 'lig', lw: 'het', een: 'ligbed', meer: 'ligbedden', was: 'lag', is: 'ligt', vz: 'op' },
  hangmat:         { houding: 'lig', lw: 'de', een: 'hangmat', meer: 'hangmatten', was: 'lag', is: 'ligt', vz: 'in' },
  kleed:           { houding: 'sta', lw: 'het', een: 'kleed', meer: 'kleden', was: 'stond', is: 'staat', vz: 'op', kleed: true },
  mat:             { houding: 'sta', lw: 'de', een: 'mat', meer: 'matten', was: 'stond', is: 'staat', vz: 'op' },
  duikplank:       { houding: 'sta', lw: 'de', een: 'duikplank', meer: 'duikplanken', was: 'stond', is: 'staat', vz: 'op' },
  paard:           { houding: 'rijd', lw: 'het', een: 'paard', meer: 'paarden', was: 'reed', is: 'rijdt', vz: 'op' },
  pony:            { houding: 'rijd', lw: 'de', een: 'pony', meer: "pony's", was: 'reed', is: 'rijdt', vz: 'op' },
  ezel:            { houding: 'rijd', lw: 'de', een: 'ezel', meer: 'ezels', was: 'reed', is: 'rijdt', vz: 'op' },
  draaimolenpaard: { houding: 'rijd', lw: 'het', een: 'draaimolenpaard', meer: 'draaimolenpaarden', was: 'zat', is: 'zit', vz: 'op' },
  botsauto:        { houding: 'rijd', lw: 'de', een: 'botsauto', meer: "botsauto's", was: 'zat', is: 'zit', vz: 'in' },
  fiets:           { houding: 'rijd', lw: 'de', een: 'fiets', meer: 'fietsen', was: 'reed', is: 'rijdt', vz: 'op' },
  step:            { houding: 'rijd', lw: 'de', een: 'step', meer: 'steps', was: 'reed', is: 'rijdt', vz: 'op' },
  ligstoel:        { houding: 'lig', lw: 'de', een: 'ligstoel', meer: 'ligstoelen', was: 'lag', is: 'ligt', vz: 'in' },
  poef:            { houding: 'zit', lw: 'de', een: 'poef', meer: 'poefs', was: 'zat', is: 'zit', vz: 'op' },
  strobaal:        { houding: 'zit', lw: 'de', een: 'strobaal', meer: 'strobalen', was: 'zat', is: 'zit', vz: 'op' },
  kist:            { houding: 'zit', lw: 'de', een: 'kist', meer: 'kisten', was: 'zat', is: 'zit', vz: 'op' },
  zitbal:          { houding: 'zit', lw: 'de', een: 'zitbal', meer: 'zitballen', was: 'zat', is: 'zit', vz: 'op' },
  vloerkussen:     { houding: 'zit', lw: 'het', een: 'vloerkussen', meer: 'vloerkussens', was: 'zat', is: 'zit', vz: 'op' },
  trapje:          { houding: 'sta', lw: 'het', een: 'trapje', meer: 'trapjes', was: 'stond', is: 'staat', vz: 'op' },
};

export const houdingVanTekening = (icoon) => REKWISIETTYPEN[TYPE_VAN_TEKENING[icoon]]?.houding ?? 'blok';

// Wat er naast de zitstukken uit MEUBELS_VAN nog in een soort ruimte kan
// liggen of staan. `tijd: 'nu'` alleen in een wereld van nu, `tijd:
// 'vroeger'` alleen daarbuiten. Elke naam één tekening, zoals overal.
export const REKWISIETEN_VAN = {
  keuken: [['de kruk', 'kruk']],
  zaal: [['het Perzische kleed', 'kleedperzisch'], ['de kruk', 'kruk']],
  bibliotheek: [['het geruite kleed', 'kleedruit'], ['de kruk', 'kruk']],
  sterrenwacht: [['het geruite kleed', 'kleedruit'], ['de kruk', 'kruk']],
  slaapkamer: [['het gestreepte kleed', 'kleedstreep']],
  gang: [['de deurmat', 'deurmat'], ['het gestreepte kleed', 'kleedstreep']],
  kelder: [['de kruk', 'kruk']],
  werkplaats: [['de kruk', 'kruk']],
  laboratorium: [['de kruk', 'kruk']],
  buiten: [
    ['de hangmat', 'hangmat'], ['de schommel', 'schommel'], ['de mosmat', 'mosmat', { tijd: 'vroeger' }],
    ['de fiets', 'fiets', { tijd: 'nu' }],
  ],
  serre: [['de hangmat', 'hangmat']],
  grafkelder: [],
  bad: [],
};

// De rijke inrichting (specs/believable-rooms.md, deel B): wat er vanaf
// zeven bij zeven nog bij komt. Eerst stond er in een keuken, een kelder,
// een werkplaats en een laboratorium alleen een kruk, en dan worden het op
// een groot bord twintig krukken. Kleine borden (niveau een en twee, de
// padstappen van vijf en zes) houden de lijst hierboven, zodat ze niet
// verschuiven.
export const REKWISIETEN_RIJK = {
  keuken: [
    ['de keukenstoel', 'keukenstoel', { tijd: 'vroeger' }], ['de keukenbank', 'keukenbank', { tijd: 'vroeger' }],
    ['de barkruk', 'barkruk', { tijd: 'nu' }], ['de kuipstoel', 'kuipstoel', { tijd: 'nu' }],
  ],
  zaal: [
    ['de sofa', 'sofa', { tijd: 'vroeger' }], ['de schommelstoel', 'schommelstoel', { tijd: 'vroeger' }], ['de poef', 'poef'],
    ['de chaise longue', 'chaiselongue', { tijd: 'vroeger' }], ['het vloerkussen', 'vloerkussen'],
    ['het ronde kleed', 'kleedrond'], ['de zitbal', 'zitbal', { tijd: 'nu' }], ['de yogamat', 'yogamat', { tijd: 'nu' }],
  ],
  bibliotheek: [
    ['het boekentrapje', 'boekentrapje'], ['de chesterfield', 'chesterfield', { tijd: 'vroeger' }],
    ['de poef', 'poef'], ['het ronde kleed', 'kleedrond'], ['de kuipstoel', 'kuipstoel', { tijd: 'nu' }],
  ],
  sterrenwacht: [['de ligstoel', 'ligstoel'], ['de draaikruk', 'draaikruk'], ['het boekentrapje', 'boekentrapje']],
  slaapkamer: [
    ['de schapenvacht', 'schapenvacht'], ['het stapelbed', 'stapelbed'], ['de schommelstoel', 'schommelstoel', { tijd: 'vroeger' }],
    ['de poef', 'poef'], ['het vloerkussen', 'vloerkussen'],
  ],
  gang: [['de halbank', 'halbank', { tijd: 'vroeger' }], ['de kuipstoel', 'kuipstoel', { tijd: 'nu' }]],
  kelder: [['de houten kist', 'kist', { tijd: 'vroeger' }]],
  werkplaats: [['de houten kist', 'kist', { tijd: 'vroeger' }], ['de draaikruk', 'draaikruk'], ['de barkruk', 'barkruk', { tijd: 'nu' }]],
  laboratorium: [['de draaikruk', 'draaikruk'], ['de kuipstoel', 'kuipstoel', { tijd: 'nu' }]],
  buiten: [
    ['de tuinbank', 'tuinbank'], ['de strobaal', 'strobaal', { tijd: 'vroeger' }], ['de ligstoel', 'ligstoel'],
  ],
  serre: [['de ligstoel', 'ligstoel'], ['de schommelstoel', 'schommelstoel', { tijd: 'vroeger' }], ['de poef', 'poef']],
  grafkelder: [],
  bad: [['de ligstoel', 'ligstoel']],
};

// Hoe vaak een stuk hoogstens op één bord mag staan, in de rijke inrichting.
// Wat hier niet staat, komt één keer voor (een stuk met een eigen naam).
// Een kleed telt per maat (KLEED_VAN_MAAT): elke maat één keer, dus het
// getal hier remt een kleed niet af.
export const MAX_OP_BORD = {
  kruk: 3, deurmat: 2, mosmat: 2, bidbank: 4, zitblok: 3, botsauto: 6,
  keukenstoel: 3, kuipstoel: 3, barkruk: 3, draaikruk: 2, poef: 2, vloerkussen: 2,
  tuinbank: 2, strobaal: 3, kist: 2, schapenvacht: 2, stapelbed: 2, ligstoel: 3, yogamat: 2,
  kleedperzisch: 5, kleedstreep: 5, kleedruit: 5, kleedlappen: 5, kleedrond: 5,
};

// Wat vaker op één bord mag liggen, onder dezelfde naam. Een keuken met drie
// krukken heeft drie krukken; een aanwijzing zegt dan "op een kruk", nooit
// "op de kruk" (zie zinVoor in rooms-text.js). Een stuk met een eigen naam
// ("de leren fauteuil") komt maar één keer voor.
export const VAKER = ['kruk', 'kleedperzisch', 'kleedstreep', 'kleedruit', 'kleedlappen', 'deurmat', 'mosmat', 'bidbank', 'zitblok', 'botsauto',
  'kleedrond', 'keukenstoel', 'kuipstoel', 'barkruk', 'draaikruk', 'poef', 'vloerkussen', 'tuinbank', 'strobaal', 'kist',
  'schapenvacht', 'stapelbed', 'ligstoel', 'yogamat'];

// Welk kleed er ligt volgt uit zijn maat, gedraaid of niet: elke maat één
// dessin, elk dessin één maat (specs/rug-variety.md). Hetzelfde Perzische
// kleed lag op het ene bord als 2x2 en op het volgende als 2x3 (Guus,
// 2026-11-19). De motor kiest de maat en zet het kleed neer; puzzle.js
// kiest daarna alleen naam en tekening. Zo verschuift er geen bord: wat
// alleen van uiterlijk verandert, hoeft de puzzel niet opnieuw te verzinnen.
// De sleutel is de maat met de korte kant eerst. Het ronde kleed (3x3) en
// de schapenvacht (1x1) komen met de volgende verschuiving (fase C): die
// maten maakt de motor nu niet.
export const KLEED_VAN_MAAT = {
  '2x3': ['het Perzische kleed', 'kleedperzisch'],
  '2x2': ['het geruite kleed', 'kleedruit'],
  '1x3': ['het gestreepte kleed', 'kleedstreep'],
  '1x2': ['het lappenkleed', 'kleedlappen'],
  // Alleen in de rijke inrichting (specs/believable-rooms.md): het ronde
  // kleed waar fase C al op wachtte.
  '3x3': ['het ronde kleed', 'kleedrond'],
};
export const kleedMaat = (h, b) => `${Math.min(h, b)}x${Math.max(h, b)}`;

// Rijdieren alleen waar een plek het eerlijk maakt (Guus, 2026-11-17): een
// stal, een binnenplaats, een weide, de kermis. Niet binnen in een landhuis.
export const RIJDIEREN_VAN_PLEK = {
  'de koetshuisstal': [['het paard', 'paard']],
  'de regenachtige binnenplaats': [['het paard', 'paard']],
  'de kinderboerderij': [['de pony', 'pony'], ['de ezel', 'ezel']],
  'de picknickweide': [['de pony', 'pony']],
  'de draaimolen': [['het draaimolenpaard', 'draaimolenpaard']],
  'de botsautobaan': [['het botsautootje', 'botsauto']],
};

// Een wereld die maar een paar typen eerlijk kan tekenen. Een ruimteschip
// en een ruimtestation hebben stoelen, banken en kooien, geen Perzisch kleed
// (spec, deel A: "seats and bunks only").
export const WERELDREKWISIETEN = {
  station: ['stoel', 'bank', 'kruk', 'bed', 'slaapcapsule', 'zitzak'],
  ruimteschip: ['stoel', 'bank', 'kruk', 'bed', 'slaapcapsule', 'zitzak'],
};

// Een wereld waar elke plek buiten is, ook als de soort iets anders zegt:
// in het woud heet een holle eik een kelder (voor zijn vloer en zijn
// meubilair), maar er staat geen kruk in. Daar komt alles van buiten.
export const WERELDREKWISIETSOORT = { woud: 'buiten' };

// Buiten heeft geen muur, dus ook geen raam. Een bad ook niet.
export const BUITEN_SOORTEN = ['buiten', 'bad'];

// Alles waar je in deze plek op kunt zitten, liggen, staan of rijden, met
// de namen van deze wereld: de zitstukken die de soort zelf al had, wat
// REKWISIETEN_VAN erbij zet, en de rijdieren van de plek.
export function rekwisietenVoor(plek, wereld, { rijk = true } = {}) {
  const soort = WERELDREKWISIETSOORT[wereld] ?? soortVan(plek);
  const modern = MODERNE_WERELDEN.includes(wereld);
  const [eigen] = meubelsVoor(soort, wereld);
  const zitstukken = eigen.filter(([, icoon]) => TYPE_VAN_TEKENING[icoon]);
  const extra = [...(REKWISIETEN_VAN[soort] ?? []), ...(rijk ? REKWISIETEN_RIJK[soort] ?? [] : [])]
    .filter(([, , o]) => !o?.tijd || o.tijd === (modern ? 'nu' : 'vroeger'))
    .map(([naam, icoon]) => [naam, icoon]);
  let alles = [...zitstukken, ...extra, ...(RIJDIEREN_VAN_PLEK[plek] ?? [])];
  if (modern) alles = alles.filter(([, icoon]) => !OUDERWETS.includes(icoon));
  const alleen = WERELDREKWISIETEN[wereld];
  if (alleen) alles = alles.filter(([, icoon]) => alleen.includes(TYPE_VAN_TEKENING[icoon]));
  const gezien = new Set();
  return alles.filter(([naam]) => (gezien.has(naam) ? false : gezien.add(naam)));
}

// Het meubilair waar niemand op kan: wat overblijft als de zitstukken eruit
// zijn. Daaruit kiest buildKamerPuzzle de blokken.
export function blokMeubelsVoor(soort, wereld) {
  return meubelsVoor(soort, wereld).map((lijst) => lijst.filter(([, icoon]) => !TYPE_VAN_TEKENING[icoon]));
}

// ------------------------------------------------ vaste obstakels
//
// specs/believable-rooms.md, deel D. Een grote zaal of een gewelf met
// alleen meubels is een meubelzaak; een pilaar of een trapgat maakt er een
// gebouw van. Ze komen alleen op de naamloze blokken (de vakjes waar niemand
// kan staan en die geen aanwijzing noemt), dus er verschuift geen bord en
// er komt geen nieuwe soort aanwijzing bij. Per stuk het plafond op een bord.
export const ARCHITECTUUR_VAN = {
  zaal: [['de pilaar', 'pilaar', 3]],
  bibliotheek: [['de pilaar', 'pilaar', 2]],
  kelder: [['de pilaar', 'pilaar', 2]],
  gang: [['het trapgat', 'trapgat', 1]],
  werkplaats: [['de pilaar', 'pilaar', 2]],
  // Buiten zijn de vaste obstakels een boom, een struik en een rotsblok. In
  // het woud kwamen anders de namen op: negentien namen voor veertig blokken
  // gaven vier kruiwagens op één open plek.
  buiten: [['de boom', 'boom', 4], ['de struik', 'struik', 4], ['het rotsblok', 'rotsblok', 3]],
};

// Niet in een grafkelder: daar staat de zuil al als meubelstuk, en een
// naamloze pilaar die er net zo uitziet naast een aanwijzing over "de zuil"
// maakt die aanwijzing dubbelzinnig. Om dezelfde reden slaat puzzle.js de
// pilaar over op een bord waar een zuil staat.
//
// Met de tekening van deze wereld: in een wereld van nu een betonnen
// pilaar, geen Griekse zuil. In het water staat niets.
export function architectuurVoor(soort, wereld) {
  // Een wereld waar alles buiten is (het woud): daar staat nergens een
  // pilaar, ook niet in een holle eik die voor zijn meubels een kelder heet.
  const eigen = WERELDREKWISIETSOORT[wereld] ?? soort;
  const modern = MODERNE_WERELDEN.includes(wereld);
  return (ARCHITECTUUR_VAN[eigen] ?? []).map(([naam, ic, max]) => (
    modern && ic === 'pilaar' ? ['de betonpilaar', 'betonpilaar', max] : [naam, ic, max]));
}
