// Import af den originale Championship Manager 01/02-database fra spillerens EGEN installation.
//
// Databasen er ophavsretligt beskyttet og følger derfor ikke med spillet: brugeren vælger sin
// "Data"-mappe fra den gratis udgave (2008), og filerne læses og konverteres lokalt i browseren.
// Filformatet (index.dat + faste poststørrelser) er beskrevet af fællesskabets værktøjer
// (TransferTool, CM0102Patcher); omregningen af "intrinsiske" evner følger CM0102Patcher.
import type { WorldData } from '../newgame';
import { CM_SPECIAL_CLUBS } from './cmSpecialClubs';

export const CM_REQUIRED = ['index.dat', 'staff.dat', 'club.dat', 'nation.dat', 'club_comp.dat', 'first_names.dat', 'second_names.dat', 'common_names.dat'];

/** Spillerevner fra CM-databasen (overskriver de afledte evner ved spilstart) */
export interface CMRatings { ca: number; pa: number; attrs: number[]; pos: number[]; side: number[]; /** databasens rå PA, når `pa` er et skøn (negativ: -2/-1 = tilfældig, 0 = mangler, eller under CA) – originalens regler køres i newgame.ts (playerInit.ts) */ paRaw?: number;
  /** databasens rå CA, når den er under 1 (ikke sat) for en klubspiller – newgame.ts kører originalens 0x536c72 (missingCA) */
  caRaw?: number;
  /** omdømme fra spillerposten (byte 9/11/13, 0-10000): hjemme, nuværende, verden – originalens værdi følger dem */
  rep?: [number, number, number];
  /** fødderne fra spillerposten (venstre, højre; 1-20) – bruges i originalens afbalancering (sub_538ec0) */
  feet?: [number, number];
  /** Free Role (spillerpost +0x1a, 1-20; udeladt = 1) – originalens udvælgelse 0x6e2f20 og positionsfaktoren læser den */
  fr?: number;
  /** staff +0x1e: anden nationalitet (indeks i world.nations; udeladt = ingen) – originalens EU-regel 0x53d740 og arbejdstilladelsens historik */
  n2?: number;
  /** staff +0x3e: datoen han kom til klubben (ISO; udeladt = mangler) – arbejdstilladelsens historik 0x8c6e60 og kontraktens dage i klubben */
  j?: string;
  /** sprogtabellens "dage" fra karrierehistorien (PlayerStats 0x7bfd50, 0x7c0b74–0x7c0c51 – cmLanguage.ts lgDaysOf): [klub, +dage, …] i
   *  tabellens rækkefølge (kun klubber i et andet land med et sprog 1..64) for spillere med mindst én historikpost i [1900, 2001) (tom = posterne
   *  findes, men gav ingen dage); udeladt = ingen poster */
  lg?: number[];
  /** (kun den originale database, klubløse – 0x524d70 ved databasestørrelsen Maximum som ejerens spil) om originalen har ham i hukommelsen som klubløs ved
   *  spilstarten: 1 = altid, [nation …] = når en af nationerne (world-indeks) er valgt, 0 = ikke i originalen (spillets gamle regel: klubløse
   *  og spillere i klubber uden for spillet med CA 120+ – kun i spil uden originalens systemer) */
  tf?: 1 | 0 | number[];
  /** (kun den originale database, spillere i en klub) 1 = 0x524d70 (Maximum) beholder ham i hukommelsen uanset de valgte lande (de 100 bedste i
   *  landet, landskampe, klubomdømme ≥ 7500, CA/PA/omdømme over grænserne, rand(30)) – ellers kun, når hans nationalitet eller klubbens land er
   *  valgt. Ønskelisternes positionslister (cmShortlistGame.ts loadedFilter) */
  tm?: 1;
  /** (kun den originale database, spillere i en klub) 0x524d70's svar for ham som for de klubløse (`tf`): 1 = altid, [nation …] = når en af
   *  nationerne (world-indeks) er valgt, 0 = aldrig. Bruges kun for klubber i de inaktive divisioner (de skjulte ligaer – fx Englands Conference og
   *  non-league, som originalen har i hukommelsen, når England er valgt) */
  tc?: 1 | 0 | number[];
  /** 1 = databasen har kun fødselsåret (staff +0x10 med år 1900): newgame.ts trækker dag og måned som originalens indlæsning (cmRandomDob) */
  rd?: 1 }

/** (kun den originale database) 0x524d70's tal til reserveposterne 0x52638a: antallet af beholdte personer uden valgte lande (`k0`) og
 *  det ekstra antal pr. valgt nation (world-indeks → antal), og nationaliteterne blandt de `k0` (world-indeks → antal) */
export interface CMTrim { k0: number; kn: Record<number, number>; nat0: Record<number, number>;
  /** 0x526402: reservepostens nationalitet er en tilfældig beholdt persons (rand(antal − reserver − 16) – de sidste 16 tælles ikke med). nat0 = de
   *  altid beholdtes nationaliteter, kx[land] = ændringen i nationaliteterne, når landet er valgt (de ekstra er ikke kun landets egne – fx udlændinge i
   *  landets klubber). Udeladt (ældre world-filer): de ekstra regnes som landets egne */
  kx?: Record<number, Record<number, number>>; /** reserveposternes andel (0x524dcf: 0,02 ved størrelse 1/2, ellers 0,01) – udeladt = 0,02 */ pct?: number }

/** officials.dat-post (se CMWorld.officials) */
export type OfficialRow = [string, string, number, number, number, number, ...number[]];

export interface CMWorld extends WorldData {
  kind: 'cm0102';
  /** 'stored' = egenskaberne står som i databasen (1-20); uden = ældre filer med de 18 allerede omregnet */
  attrScale?: 'stored';
  ratings: Record<number, CMRatings>;
  clubRep: Record<number, number>;
  /** databasens rå værdier, som originalens spilstart (sub_535a80) bruger til at udfylde manglende spilleromdømme: klubbens omdømme
   *  (club.dat +128, i16) og landets (nation.dat +0x8e, i16) pr. nationsindeks */
  cmRaw?: { clubRep: Record<number, number>; nationRep: number[];
    /** first_names.dat/second_names.dat (60 bytes: navn 51, +0x33 id, +0x37 land, +0x3b hyppighed) i filens rækkefølge: [navne '|'-adskilt,
     *  +0x3b (signed), pr. nationsindeks start/antal fladt] – navnevalget 0x539c60/0x53a1b0 (cmNames.ts) */
    names539?: { first: [string, number[], number[]]; second: [string, number[], number[]] };
    /** staff-id'erne (staff/staffX) med mindst én historikpost i [1900, 2001) – ikke-spillerne i 0x7c0748-løkken (cmLanguage.ts buildLangTable) */
    hist?: number[];
    /** databasens spillende trænere (staff.dat job 15) pr. klub-id – 0x527240's optælling af trænerpladserne +0x19f */
    coach15?: Record<number, number>;
    /** club.dat's trænerpladser +0xd3 (assistent) og +0x19f ×5 (staff-id'er, −1 = tom) pr. klub i spillet – spilstartens pladser (cmCoachSlots.ts) */
    slots?: Record<number, number[]>;
    /** club.dat's trup +0xd7 (spillernes id'er i pladsernes rækkefølge, kun spillere i world-filen) for klubberne i Spanien/Tyskland/Portugal –
     *  create_game 0x541e60 (cmBTeam.trimLinkedSquads) bygger sin liste i denne rækkefølge, før qsort 0x945333 (de lige omdømmer) */
    squadOrd?: Record<number, number[]>;
    /** club.dat +100 status (1 professionel, 2 semiprofessionel, 3 amatør) og +119 (mindste tilskuertal) – computerens trupplan 0x83cb40/0x7bca90 */
    clubStat?: Record<number, [number, number] | [number, number, number, number]>;
    /** club_comp.dat +105 (turneringens omdømme, i hukommelsen +0x69) pr. turnerings-id (ligaen `CM<id>`, Europa 326/328/330) */
    compRep?: Record<number, number>;
    /** (runde 9) tilskuertallet sub_85cba0: club.dat +115/+119/+123 (gns./mindst/højst), stadionet +105 (id) med stadium.dat +56 (byen) og +60
     *  (kapaciteten, rå), rivalerne +179/+183/+187 (klub-id'er, −1 = ingen) */
    crowd?: Record<number, [number, number, number, number, number, number, number, number, number]>;
    /** city.dat (56 bytes pr. by, i fil-rækkefølge = hukommelsens [0xae23ac]): +0x23 og +0x2b (doubles) fladt [c23, c2b, c23, c2b, …] */
    cities?: number[];
    /** city.dat +4 (navn, 31 bytes) for de byer, som spillende klubbers stadioner ligger i: by-id (= crowd[4]) → navn – Stages-skærmens by-kolonne */
    cityNames?: Record<number, string>;
    /** (14/12) city.dat +0x1f (byens land) som nationsindeks for de byer, som spillende klubbers stadioner ligger i: by-id (= crowd[4]) → land –
     *  0x5ab3c0 (stadionets land; byer uden kendt land mangler) */
    cityNat?: Record<number, number>;
    /** nation.dat +0x7e pr. nationsindeks (udeholdets land i afstandsleddet sub_85d8a0) */
    nation7e?: number[];
    /** nation.dat +0x85 (s8) pr. nationsindeks – staffStatens ungdomsled 0x5ce8f0 ((+0x85·0,2 + 0,6)·klubbens omdømme) */
    nation85?: number[];
    /** nation.dat +0x76 pr. nationsindeks (sprog-/regionsgruppen – lønnen 0x862720/0x864550: udlændinge fra en anden gruppe end klubbens land) */
    nation76?: number[];
    /** nation.dat +0x7f pr. nationsindeks (2 = EU/EØS – 0x53d740; spejdernes dækning 0x7b7490 og rapportens EU-pas 0x7b62a0) */
    nation7f?: number[];
    /** (forholdene, staff+0x65) personernes præferencer fra staff.dat +97..+144 (originaludgavens 157-bytes post): 12 id'er i hukommelsens
     *  rækkefølge – +4/+8/+0xc klubber (0x547d60), +0x10/+0x14/+0x18 klubber (0x547d30), +0x1c/+0x20/+0x24 personer (0x547810), +0x28/+0x2c/+0x30
     *  personer (0x547840); 0 = ingen (databasens −1). Kun personer i world-filen med mindst én præference. */
    prefs?: Record<number, number[]>;
    /** klubbens personer club.dat +155..+175 (= hukommelsens +0x9b/+0x9f/+0xa3 – 0x547790 – og +0xa7/+0xab/+0xaf – 0x5477d0); 0 = ingen */
    clubPrefs?: Record<number, number[]>;
    /** (0x59ed70) pr. stadion-id (cmRaw.crowd[3]): stadium.dat +64 siddepladserne og +68 udvidelsen (hukommelsens +0x40/+0x44) */
    seats?: Record<number, [number, number]>;
    /** (19/11) pr. stadion-id (cmRaw.crowd[3]): stadium.dat +72 nabostadionet (hukommelsens +0x48) – ligaens kampprogram 0x686a70 */
    stadNear?: Record<number, number>;
    /** (økonomien) pr. klub: [division club.dat +87 (turnerings-id), PLC +130 (s8), stadionets +76/+77 (stadium.dat, s8)] */
    fin?: Record<number, [number, number, number, number]>;
    /** (økonomien) klubbens formand (club.dat +191): [CA (np +4), PA (+6), de 21 egenskaber +0x0e..+0x22 (rå), jobkoden (personpost +61),
     *  yndlingsformationen +0x43, nationen (indeks), personpost +0x57 og +0x59 (s8)] – spilstarten udfylder de manglende (cmStaffInit) */
    chair?: Record<number, number[]>;
    /** (økonomien) turnerings-id'et for "A Lower Division" (nøgle-id'et [0x9cf764]; −1 = findes ikke) */
    lowerDiv?: number
    /** (sæsonskiftet, cmNonLeague.ts) turnerings-id'et for "English Conference" (nøgle-id'et [0x9cf69c], sat på navnet 0x60fac6; −1 = findes ikke) */
    confDiv?: number
    /** 0x5267c0 database_trim_club_table: pr. klub-id 1 = altid i hukommelsen, ellers de nationer (indeks), hvis valg beholder den (cm0102.ts) –
     *  byggescriptet beholder kun de skjulte klubber i de spilbare lande; newgame.ts lægger dem på verdenen efter de valgte lande */
    clubMem?: Record<number, 1 | number[]>;
    /** clubMem og CMRatings.tc gælder alle klubber/klubspillere (også de spilbare landes ligaer) – build-cm-data.mts, newgame.ts */
    memAll?: 1;
    /** (11/12) 0x5267c0 for klubberne uden land i club.dat (+0x53 < 0 – ikke i world.clubs): 1 = altid, ellers de nationer, hvis valg beholder
     *  dem (regel d/f i clubMem). Kun til klubtabellens nummerering (GameState.cmMemNoNat) */
    clubMemNoNat?: Record<number, 1 | number[]>;
    /** (MODERN_PARITY 5+6, kun 2026/27's world-cm.json – byggescriptet) stabens hele ikke-spillerpost (CMWorld.staff[11]) pr. person-id (staff[9]):
     *  originalens spilstart cmStaffInit.ts → Staff.cmNp/ca, som træningen 0x8b2880, udviklingen 0x5ce2d0 og fysioterapeuterne i injury.cpp læser.
     *  (Den originale database har posten i staff[11] i world-filen.) */
    staffNp?: Record<number, number[]>;
    /** (MODERN_PARITY 7, kun 2026/27's world-cm.json) bestyrelse/managerjob pr. person-id: [CMWorld.staff[12], [13] (ankomstdatoen), [14] (landsholdet
     *  +0x24/+0x28)] – omdømmet, de skjulte egenskaber og landsholdsjobbet, som cmBoard.ts og viljen 0x844780 læser */
    staffBx?: Record<number, [number[], string, number[]]>;
    /** (2026/27) landsholdenes klub-id'er: A-holdet = natOff + nationsindeks (nat_club.dat efter club.dat – antallet af klubber i club.dat) */
    natOff?: number;
    /** (20/11, MODERN_PARITY §0 A, 2026/27's world-cm.json) landsholdene som world-original.json's nationalTeams: nat_club.dat's A-hold (omdømme +0x80,
     *  stadion), FIFA-koefficienten nation +0xa8 og nation_comp_history.dat's slutrunder – landstræneren ('') sættes ved nyt spil fra staffBx */
    natTeams?: { nations: Record<number, import('../international').NatInfo>; history: import('../international').PastFinal[] };
    /** (MODERN_PARITY 13, kun 2026/27's world-cm.json) stabens hukommelse 0x524d70 pr. person-id (CMWorld.staff[15]: 1 = altid, ellers de nationer,
     *  hvis valg beholder ham) – Staff Search 0x7afa70. De øvrige ikke-spillere (staffX/clubNames) står i world-cm-staff.json. */
    staffMem?: Record<number, 1 | number[]>;
    /** viljen 0x844780: nation +0x71 (verdensdelens id) pr. nationsindeks, "Europe"s id ([0x9cfa10]) og byernes +0x33 (s8, city.dat-rækkefølge) */
    nationCont?: number[]; europe?: number; city33?: number[];
    /** (2026/27, MODERN_PARITY 12) originalens vejr (cmWeather.ts): Data-mappens weather.cfg (0x922c40/0x922d20 – [indeks, navn, fire perioder à 18])
     *  og pr. klub [byen, området, stadionets kapacitet +0x3c, overdækket +0x4c, undersoil heating +0x4d] (0x923010's kæde – build-cm-data.mts) */
    /** 2026/27: moderne pokalregler (FA Cup uden omkampe, Liga Cup direkte straffe) – cmCups.ts cmCupModernRound */
    cupModern?: boolean;
    wx?: { r: [number, string, number[][]][]; c: Record<number, [number, number, number, number, number]> };
    /** (2026/27, MODERN_PARITY 12) prisernes tidligere vindere (staff_comp_history.dat): [år, [1., 2., 3.]] pr. pris-id, nyeste først */
    awHist?: Record<number, [number, (string | null)[]][]>;
    /** (20/11, Bosman 0.7.2-tjeklisten) 2026/27: turneringernes tidligere vindere (club_comp_history.dat, som CMWorld.compHist for den originale
     *  database – årene skubbet til spillets ur) og navnene på klubberne uden for spillet [kort navn, nationsindeks] */
    compHist?: Record<string, [number, number, number][]>;
    histNames?: Record<number, [string, number]>;
    /** (2026/27, MODERN_PARITY 12) venskabskampene (Friendly 0x5c4680/0x5c4cb0/0x5c5040): nation.dat [+0x86, +0x84, +0x7e, +0x8e, +0x75, +0x71,
     *  +0x110, +0x114, +0x118] pr. nation-id – som scripts/build-preseason.mts' CM_NATION_FR for 3.9.60 */
    nationFr?: Record<number, number[]>;
    /** (20/11) 2026/27 (world-cm.json): Europas data til cmEurope.ts – nation.dat-koefficienterne, euro.cfg og club_comp_history.dat's seneste sæson
     *  pr. turnering [år, vinder, nr. 2] (build-cm-data.mts) */
    euro?: { coef: Record<string, number[]>; cfg: Record<string, string[]>; last: Record<number, [number, number, number]> };
    /** (20/11) 2026/27: de europæiske landes klubber uden liga i world.json (skjulte ligaer `HE<nation>`, trupperne i world-formatet) – Europas
     *  pladser (UefaSeeding) som i originalens hukommelse; newgame.ts lægger dem på verdenen i ægte tilstand */
    /** ligaer, der kun kører med deres land (build-cm-data.mts RUN_HIDDEN): skjult-id → kørende id, niveau og reglerne (også for ligaen over) */
    runWith?: Record<string, { id: string; tier: number; rules: Record<string, Record<string, unknown>> }>;
    euroClubs?: { leagues: CMWorld['leagues']; clubs: CMWorld['clubs']; players: CMWorld['players']; ratings: CMWorld['ratings']; clubRep: Record<number, number> };
    /** (28/11, kun 2026/27's world-cm.json) spilstartens trim som den originale databases (0x524d70 / 0x5267c0 – build-cm-data.mts): `p` spiller-id →
     *  0 = aldrig i hukommelsen, ellers de nationer, hvis valg beholder ham (mangler = altid); `c` klub-id → 1 = altid, ellers nationerne (mangler =
     *  aldrig). newgame.ts bruger det i ægte tilstand som CMRatings.tc/clubMem med memAll */
    mem26?: { p: Record<number, 0 | number[]>; c: Record<number, 1 | number[]> };
    /** (28/11, kun 2026/27's world-cm.json) reserveposterne ved spilstarten 0x52638a for samme trim (CMTrim som den originale databases cmTrim) */
    cmTrim?: CMTrim;
    /** (2026/27, MODERN_PARITY 12) nation +0x77/+0x78/+0x79 (sprogene) pr. nationsindeks – originalens sprogtabel (cmLanguage.ts) */
    nationLang?: number[][];
    /** (2026/27, MODERN_PARITY 4) originalens økonomi ved start (£) som CMWorld.clubFinance: [saldo (club.dat 101), gns. tilskuere (115), træningsanlæg (127)] */
    clubFin?: Record<number, [number, number, number]>;
    /** bestyrelse/managerjob (cmBoard.ts): nation +0x75 (u8), +0x85 (s8), +0x88 (i32) pr. nationsindeks */
    nationBoard?: [number, number, number][];
    /** bestyrelse/managerjob: formanden (club.dat +0xbf → staff.dat): [ikke-spillerpost +0x16, +0x1d (Patience), personpost +0x57 (Ambition),
     *  nationsindeks (−1)] pr. klub – kun formænd med ikke-spillerpost */
    chairBoard?: Record<number, [number, number, number, number]>;
    /** formandens navn (common name, ellers for- og efternavn) pr. klub – alle formænd (club.dat +0xbf) */
    chairName?: Record<number, string>;
    /** formandens staff-id (staff.dat +0 = club.dat +0xbf) pr. klub – 0x587800 vælger brødteksten 0x9c4ef4/0x9c4df0 efter ulige/lige */
    chairId?: Record<number, number>;
    /** formandens præferencepost (staff +0x65 = staff.dat +97..+144, 12 id'er: klubber/klubber/personer/personer) pr. klub */
    chairPrefs?: Record<number, number[]> };
  clubColors: Record<number, [string, string]>;
  /** originalens økonomi ved start (£): saldo (club.dat 101), gns. tilskuere (115), træningsanlæg 0-20 (127) */
  clubFinance?: Record<number, [number, number, number]>;
  /** originalens værdiformel (sub_4d0c60): [klubfaktor cf, landets omdømme (nation +0x8E), managerens vurdering af
   *  talent (Judging Player Potential vist, 0 = ingen manager), managerens staff-id] pr. klub */
  valueClub?: Record<number, [number, number, number, number]>;
  /** dommere fra officials.dat (alle poster): [fornavn, efternavn, nation (−1 = intet), Discipline (byte 0x25, 0 = ikke vurderet), 0x27, +0x1a,
   *  fødselsdag +0xc, fødselsår +0xe, +0x1e, +0x20, +0x22, +0x24, +0x26, +0x28, +0x29, +0x2a] – ældre world-filer har kun de første 6 */
  officials?: OfficialRow[];
  /** stab fra databasen (ikke-spillerposten): [klub (0 = ledig), fornavn, efternavn, nation, fødselsdato, job (5 manager,
   *  6 assistent, 8 træner, 9 spejder, 10 fysioterapeut), egenskaber [Coaching, Judging Player Ability, Judging Player Potential,
   *  Physiotherapy, Motivating, Discipline, Tactical Knowledge] (0 = ikke sat), CA, omdømme (0-200), staff-id] */
  /** … [10] = managerens taktiske egenskaber (ikke-spillerposten): [Attacking +0x0e, Directness +0x13, Free Roles +0x15, Marking +0x1a,
   *  Offside +0x1c, Pressing +0x1f, Tactics +0x21, yndlingsformation +0x43 (1..9)] – originalens computer-taktik (aiPrematch/aiTacticChoice) */
  /** … [11] = ikke-spillerposten til originalens spilstart: [PA +6, de 21 egenskaber +0x0e..+0x22 (rå 1..20, 0 = ikke sat), jobkoden, +0x43]
   *  (cmStaffInit.ts – kun den originale database) */
  /** … [12] = bestyrelse/managerjob (cmBoard.ts): [ikke-spillerpost +8, +0xc (rå), personpost +0x56..+0x5d, +0x22, løn +0x4e, kontraktens udløb +0x46 (dag, år)]; [13] = personpost +0x3e
   *  (ankomstdatoen, ISO; '' = mangler); [14] = personpost +0x24 (landsholdet, nations-id i filen; −1 = intet) og +0x28 (jobbet dér) – viljen 0x844780 –
   *  og [14][2] = anden nationalitet +0x1e (indeks i world.nations, −1 = ingen) – profilens fødselslinje 0x874d1e */
  staff?: [number, string, string, number, string, number, number[], number, number, number, (number[] | null)?, number[]?, number[]?, string?, number[]?, (1 | number[])?, number[]?][];
  /** (kun den originale database, Staff Search) [15] = om originalen har personen i hukommelsen efter 0x524d70 (1 = altid, ellers de nationer, hvis
   *  valg beholder ham), [16] = [klub (databasens id), job +0x3d]. `staffX` = ikke-spillere uden for spillets stab (formænd, direktører, stab i
   *  klubber uden for spillet …) i samme format med [0] = 0 og [5] = jobbet; `clubNames` = [kort navn, nationsindeks] for deres klubber. */
  staffX?: NonNullable<CMWorld['staff']>;
  /** (kun den originale database) reserveposterne ved spilstarten (0x52638a) – se CMTrim */
  cmTrim?: CMTrim;
  clubNames?: Record<number, [string, number]>;
  /** (kun den originale database) club_comp_history.dat (26 bytes: id, turnering, år, vinder, nr. 2, nr. 3, −1): tidligere vindere pr. turnering
   *  til "<turnering> History" → Winners. Nøgle: ligaens id (CM<id>), CL/UEFA/ESC og `cup:<pokalens navn>`; rækker [år, vinder, nr. 2] (klub-id'er
   *  i databasen – klubber uden for spillet står i clubNames) */
  compHist?: Record<string, [number, number, number][]>;
  rules: Record<string, { rounds: number; relegated?: number; below?: string; promoted?: number; above?: string; cup?: string; wealth: number }>;
}

const dec = new TextDecoder('windows-1252');
/** Antal rækker pr. land der importeres (flere gør simulationen langsom) */
const DEFAULT_TIERS = 2;

class Reader {
  v: DataView;
  buf: ArrayBuffer;
  constructor(buf: ArrayBuffer) { this.buf = buf; this.v = new DataView(buf); }
  i32(o: number) { return this.v.getInt32(o, true); }
  i16(o: number) { return this.v.getInt16(o, true); }
  u8(o: number) { return this.v.getUint8(o); }
  i8(o: number) { return this.v.getInt8(o); }
  str(o: number, len: number) {
    const bytes = new Uint8Array(this.buf, o, len);
    const end = bytes.indexOf(0);
    return dec.decode(bytes.subarray(0, end < 0 ? len : end)).trim();
  }
  /** CM-dato: dag i året (0-baseret) + år */
  date(o: number): string | null {
    const day = this.i16(o), year = this.i16(o + 2);
    if (year <= 1900 || year > 2100) return null;
    const d = new Date(Date.UTC(year, 0, 1 + Math.max(0, day)));
    return d.toISOString().slice(0, 10);
  }
}

// Databasen gemmer ALLE egenskaber som 1-20 (0 = mangler); de 18 interne omregnes først ved nyt spil med originalens
// kæde (playerInit.ts shownFromStored: intern → sub_538ec0 → sub_538bc0 → sub_544380).

// Player-postens felter fra offset 15 (efter ID, trøjenummer, CA, PA og tre omdømmer)
const PF = ['Goalkeeper', 'Sweeper', 'Defender', 'DefensiveMidfielder', 'Midfielder', 'AttackingMidfielder', 'Attacker', 'WingBack',
  'RightSide', 'LeftSide', 'Central', 'FreeRole', 'Acceleration', 'Aggression', 'Agility', 'Anticipation', 'Balance', 'Bravery',
  'Consistency', 'Corners', 'Crossing', 'Decisions', 'Dirtiness', 'Dribbling', 'Finishing', 'Flair', 'FreeKicks', 'Handling', 'Heading',
  'ImportantMatches', 'InjuryProneness', 'Jumping', 'Leadership', 'LeftFoot', 'LongShots', 'Marking', 'Movement', 'NaturalFitness',
  'OneOnOnes', 'Pace', 'Passing', 'Penalties', 'Positioning', 'Reflexes', 'RightFoot', 'Stamina', 'Strength', 'Tackling', 'Teamwork',
  'Technique', 'ThrowIns', 'Versatility', 'Vision', 'WorkRate'] as const;
type PField = (typeof PF)[number];

// Vores ATTRS-rækkefølge → kilde (P = player-post, S = staff-post)
const MAP: [string, 'P' | 'S', string][] = [
  ['crossing', 'P', 'Crossing'], ['dribbling', 'P', 'Dribbling'], ['finishing', 'P', 'Finishing'], ['heading', 'P', 'Heading'],
  ['longShots', 'P', 'LongShots'], ['marking', 'P', 'Marking'], ['offTheBall', 'P', 'Movement'], ['passing', 'P', 'Passing'],
  ['penalties', 'P', 'Penalties'], ['tackling', 'P', 'Tackling'], ['freeKicks', 'P', 'FreeKicks'], ['corners', 'P', 'Corners'],
  ['technique', 'P', 'Technique'], ['throwIns', 'P', 'ThrowIns'],
  ['aggression', 'P', 'Aggression'], ['anticipation', 'P', 'Anticipation'], ['bravery', 'P', 'Bravery'], ['creativity', 'P', 'Vision'],
  ['decisions', 'P', 'Decisions'], ['determination', 'S', 'Determination'], ['flair', 'P', 'Flair'], ['influence', 'P', 'Leadership'],
  ['positioning', 'P', 'Positioning'], ['teamwork', 'P', 'Teamwork'], ['workRate', 'P', 'WorkRate'],
  ['acceleration', 'P', 'Acceleration'], ['agility', 'P', 'Agility'], ['balance', 'P', 'Balance'], ['jumping', 'P', 'Jumping'],
  ['naturalFitness', 'P', 'NaturalFitness'], ['pace', 'P', 'Pace'], ['stamina', 'P', 'Stamina'], ['strength', 'P', 'Strength'],
  ['handling', 'P', 'Handling'], ['oneOnOnes', 'P', 'OneOnOnes'], ['reflexes', 'P', 'Reflexes'],
  ['consistency', 'P', 'Consistency'], ['importantMatches', 'P', 'ImportantMatches'], ['injuryProneness', 'P', 'InjuryProneness'],
  ['dirtiness', 'P', 'Dirtiness'], ['versatility', 'P', 'Versatility'], ['adaptability', 'S', 'Adaptability'], ['ambition', 'S', 'Ambition'],
  ['loyalty', 'S', 'Loyalty'], ['pressure', 'S', 'Pressure'], ['professionalism', 'S', 'Professionalism'], ['sportsmanship', 'S', 'Sportsmanship'],
  ['temperament', 'S', 'Temperament'],
];
const STAFF_ATTR_OFS: Record<string, number> = { Adaptability: 86, Ambition: 87, Determination: 88, Loyalty: 89, Pressure: 90, Professionalism: 91, Sportsmanship: 92, Temperament: 93 };

interface IndexRec { name: string; fileId: number; count: number; offset: number }

function readIndex(buf: ArrayBuffer): IndexRec[] {
  const r = new Reader(buf);
  const out: IndexRec[] = [];
  for (let o = 8; o + 67 <= buf.byteLength; o += 67) out.push({ name: r.str(o, 51), fileId: r.i32(o + 51), count: r.i32(o + 55), offset: r.i32(o + 59) });
  return out;
}

function hashStr(s: string) { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; }

/** sub_535a80 0x536859–0x53689c: en fødselsdato uden år (staff +0x10 står med år 1900 – kun fødselsåret +0x18 er sat) får ved indlæsningen
 *  dag rand(27) + 1 og måned rand(11) (januar–november) i fødselsåret (0x54a130). Originalen trækker dem med spillets tal ved hvert nyt spil
 *  (newgame.ts gør det samme for spillere med `CMRatings.rd`); i world-filen står en fast hash-dato (*estimeret*). */
export function cmRandomDob(yob: number, rand: (n: number) => number): string {
  const month = rand(11), day = rand(27) + 1;
  return `${yob}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}
/** sub_535a80 0x536804–0x53689c: fødselsdatoens kontrol ved indlæsningen mod spillets dato (databasens 1/1-2001: dag 0, år 2001). Alderen
 *  er bytes (år & 0xff, med fortegn): dag i året efter i dag → år − år − 1, ellers år − år; under 14 eller over 50 (også datoer med år
 *  1900 = ingen dato) → ny dato (cmRandomDob) i året +0x18, når det er > 1900, ellers 1967 (0x7af) med en ikke-spillerpost (+0x69) og 1980
 *  (0x7bc) uden. Giver året for den nye dato, eller undefined når datoen beholdes. */
/** sub_535a80 0x537c47–0x537d51 (ikke-spillere uden spillerpost): alderen = bytes som 0x536804 mod databasens 1/1-2001; under 29 eller over 75
 *  (også datoer med år 1900 = ingen dato: 101) → ny dato: året +0x18, når det er 1901..1966, ellers 1940 + rand(26); så måned rand(11) og dag
 *  rand(27) + 1 (0x54a130). Giver den nye dato, eller undefined når datoen beholdes. `rand` = spillets tal (rækkefølgen: år, måned, dag). */
export function cmStaffDob(day: number, year: number, yob18: number, rand: (n: number) => number, curDay = 0, curYear = 2001): string | undefined {
  const b = (x: number) => (x << 24) >> 24;
  const age = day - curDay > 0 ? b(curYear - year - 1) : b(curYear - year);
  if (age >= 29 && age <= 75) return undefined;
  const y = yob18 > 1900 && yob18 < 1967 ? yob18 : rand(26) + 1940;
  return cmRandomDob(y, rand);
}
export function cmDobRedateYear(day: number, year: number, yob18: number, nonPlayer: boolean, curDay = 0, curYear = 2001): number | undefined {
  const b = (x: number) => (x << 24) >> 24;
  const age = day - curDay > 0 ? b(curYear - year - 1) : b(curYear - year);
  if (age >= 14 && age <= 50) return undefined;
  return yob18 > 1900 ? yob18 : nonPlayer ? 1967 : 1980;
}
const hashRand = (key: string) => { let k = 0; return (n: number) => hashStr(`${key}:${k++}`) % n; };

/** Konverter CM 01/02's Data-mappe til spillets verdensformat */
/** `maxTiers`: rækker pr. land. `allClubs`: alle klubber og spillere kommer med – klubber uden for de importerede
 *  ligaer får liga-id `CMX<division>` (uden liga-post); byggescriptet afgør, hvad der beholdes. */
/** `staffMem` (MODERN_PARITY 13, 2026/27): kun stabens hukommelse 0x524d70 ([15]/[16] og staffX til Staff Search) – uden cmMem's øvrige følger
 *  (kontraktdatoer, compHist, cmTrim, spillernes tm/tf), så world.json er uændret. */
/** EngFaCup::collect_entrants' FA Trophy (club_comp.dat-navnet, nøgle-id [0x9cf6a0]) – cmCups.ts cmFaCupEntrants */
export const FA_TROPHY = 'English FA Trophy';

/** ORACLE_KEEP (scripts/lib/oracleKeep.ts, kun målefilen world-dbs2): én post i oraklets hukommelse ved spilstart */
export interface OracleKeepRow { fn: string; sn: string; cn: string; day: number; year: number; nat: number; club: string; p5?: number; p7?: number }
export function parseCM0102(files: Record<string, ArrayBuffer>, opts: { maxTiers?: number; allClubs?: boolean; cmMem?: boolean; staffMem?: boolean; compHist?: boolean; oracleKeep?: OracleKeepRow[]; trimReplay?: (k: number, i: number) => number } = {}): CMWorld {
  const MAX_TIERS = opts.maxTiers ?? DEFAULT_TIERS;
  const missing = CM_REQUIRED.filter((f) => !files[f]);
  if (missing.length) throw new Error(`missing:${missing.join(',')}`);
  // staff.dat-kopi: indlæseren 0x528540 retter personposter, før resten læser dem (0x52d37e nationen nedenfor) – kaldets buffer røres ikke
  files = { ...files, 'staff.dat': files['staff.dat'].slice(0) };
  const index = readIndex(files['index.dat']);
  // staff.dat rummer fire tabeller: personer, ikke-spillere, spillere og præferencer (i den rækkefølge)
  // Postens størrelse findes ud fra afstanden til næste tabel (originaludgaven: 157 bytes pr. person med
  // præferencerne indbygget; senere udgaver: 110 bytes + en separat præferencetabel)
  const staffTables = index.filter((x) => x.name.toLowerCase() === 'staff.dat' && x.count > 0).sort((a, b) => a.offset - b.offset);
  if (staffTables.length < 2) throw new Error('index');
  const sizes = staffTables.map((tb, i) => Math.round(((staffTables[i + 1]?.offset ?? files['staff.dat'].byteLength) - tb.offset) / tb.count));
  const tStaff = staffTables[0];
  const staffSize = sizes[0];
  const pi = sizes.findIndex((sz, i) => i > 0 && sz === 70);
  if (pi < 0) throw new Error('index');
  const tPlayer = staffTables[pi];
  const playerSize = 70;
  const S = new Reader(files['staff.dat']);
  // spillerdata findes via spillerpostens eget ID
  const playerAt = new Map<number, number>();
  for (let k = 0; k < tPlayer.count; k++) playerAt.set(S.i32(tPlayer.offset + k * playerSize), tPlayer.offset + k * playerSize);
  // Referencen til spillerdata ligger et sted i de sidste bytes (varierer med databaseversionen).
  // Faldgruber: (1) et nabofelt indeholder spillerens EGET id (id-feltet, ikke en peger), og
  // (2) et andet felt kan ramme mange poster, men kun få DISTINKTE (alle peger på samme default-post).
  // Det ægte peger-felt kendes på at det linker til flest FORSKELLIGE spiller-poster (tæt på 1-til-1),
  // uden at være en selvreference. Derfor scorer vi på antal distinkte poster, ikke på rå hits.
  const probe = Math.min(tStaff.count, 20000);
  const candidateOffsets = new Set<number>([97]);
  for (let off = staffSize - 24; off <= staffSize - 2; off++) if (off > 0) candidateOffsets.add(off);
  const scored = [...candidateOffsets].map((off) => {
    const seen = new Set<number>();
    for (let k = 0; k < probe; k++) {
      const o = tStaff.offset + k * staffSize;
      const ref = S.i32(o + off);
      if (ref === S.i32(o)) continue; // postens eget id-felt – ikke en spiller-reference
      const po = playerAt.get(ref);
      if (po !== undefined) seen.add(po);
    }
    return { off, distinct: seen.size };
  }).sort((a, b) => b.distinct - a.distinct);
  if (!scored[0] || scored[0].distinct < probe * 0.05) throw new Error('index');
  const PLAYER_REF = scored[0].off;
  // ikke-spillere (68 bytes: CA +4, Judging Player Potential +0x18) – referencen findes som spillerens (flest distinkte id'er)
  const tNon = staffTables.find((_, i) => i > 0 && sizes[i] === 68);
  const nonAt = new Map<number, number>();
  if (tNon) for (let k = 0; k < tNon.count; k++) nonAt.set(S.i32(tNon.offset + k * 68), tNon.offset + k * 68);
  let NON_REF = -1;
  if (tNon) {
    let bestN = 0;
    for (const off of candidateOffsets) {
      if (off === PLAYER_REF) continue;
      const seen = new Set<number>();
      for (let k = 0; k < probe; k++) { const o = tStaff.offset + k * staffSize; const v = S.i32(o + off); if (v !== S.i32(o) && nonAt.has(v)) seen.add(v); }
      if (seen.size > bestN) { bestN = seen.size; NON_REF = off; }
    }
    if (bestN < probe * 0.01) NON_REF = -1;
  }

  // navne
  const names = (file: string) => {
    const r = new Reader(files[file]);
    const out: string[] = [];
    for (let o = 0; o + 60 <= files[file].byteLength; o += 60) out[r.i32(o + 51)] = r.str(o, 51);
    return out;
  };
  const first = names('first_names.dat'), second = names('second_names.dat'), common = names('common_names.dat');

  // nationer
  const N = new Reader(files['nation.dat']);
  const nationIdx = new Map<number, number>();
  // lang: nation +0x77 (sproget, 8 = engelsk) og +0x78/+0x79 (andre sprog) – originalens sprogtabel 0x7bfd50/0x7c6930 (cmLanguage.ts)
  const nations: { name: string; code: string; lang: number[]; adj?: string; col?: [string, string]; pcol?: [string, string] }[] = [];
  const nationVal = new Map<number, [number, number, number]>(); // nation +0x7E (økonomisk niveau 1-3), +0x8E (omdømme, i16), +0x85 (s8 – staffState 0x5ce8f0)
  // bestyrelse/managerjob (cmBoard.ts): nation +0x75 (u8), +0x85 (s8), +0x88 (i32) pr. nationsindeks
  const nationBoard: [number, number, number][] = [];
  const cityName: string[] = [];
  // city.dat +0x1f: byens land (nation-id) – stadionets land i 0x5ab3c0 (sygdomsudbruddet ved kampoprettelsen)
  const cityNatId: number[] = [];
  if (files['city.dat']) { const Ci = new Reader(files['city.dat']); for (let o = 0; o + 56 <= files['city.dat'].byteLength; o += 56) { cityName.push(Ci.str(o + 4, 31).trim()); cityNatId.push(Ci.i32(o + 0x1f)); } }
  // viljen 0x844780: nation +0x71 (verdensdelen, continent.dat-id) og "Europe"s id
  const nationCont: number[] = [];
  const nation76: number[] = [];
  const nation7f: number[] = [];
  let europe = -1;
  if (files['continent.dat']) { const Co = new Reader(files['continent.dat']);                // 198 bytes pr. verdensdel: +0 id, +4 navnet
    for (let o = 0; o + 198 <= files['continent.dat'].byteLength; o += 198) if (Co.str(o + 4, 25) === 'Europe') europe = Co.i32(o); }
  for (let o = 0; o + 290 <= files['nation.dat'].byteLength; o += 290) {
    const id = N.i32(o);
    nationIdx.set(id, nations.length);
    nationVal.set(id, [N.u8(o + 0x7e), N.i16(o + 0x8e), N.i8(o + 0x85)]);
    nationBoard.push([N.u8(o + 0x75), (N.u8(o + 0x85) << 24) >> 24, N.i32(o + 0x88)]);
    nationCont.push(N.i32(o + 0x71));
    nation76.push(N.u8(o + 0x76));
    nation7f.push(N.u8(o + 0x7f));
    nations.push({ name: N.str(o + 4, 51), code: N.str(o + 83, 4) || N.str(o + 56, 3).toUpperCase(), lang: [N.u8(o + 0x77), N.u8(o + 0x78), N.u8(o + 0x79)],
      // nationalitetsordet (+87, 26 tegn: "English", "Danish") – spillerprofilens "Born … English."
      ...(N.str(o + 87, 26) ? { adj: N.str(o + 87, 26) } : {}) });
  }

  // turneringer (ligaer findes som de divisioner klubberne spiller i)
  const CC = new Reader(files['club_comp.dat']);
  const comps = new Map<number, { name: string; short: string; nation: number; rep: number }>();
  for (let o = 0; o + 107 <= files['club_comp.dat'].byteLength; o += 107) {
    comps.set(CC.i32(o), { name: CC.str(o + 4, 51), short: CC.str(o + 56, 26), nation: CC.i32(o + 93), rep: CC.i16(o + 105) });
  }
  // nation_comp.dat (samme 107-bytes-post som club_comp.dat): landsholdsturneringerne ligger i originalens turneringsliste efter klubturneringerne
  // med deres eget id (3.9.60: 390 VM-kval. … 404 VM, 406 EM, 401 U21) – omdømmet +0x69 (word) læses af 0x6d26b0/0x6d3610/0x6d3de0 (spillerens,
  // managerens og holdets omdømme efter landskampen), kampmotorens fixture +0x14 og landsholdsudtagelsen. Kun id'er uden en klubturnering.
  const natCompRep = new Map<number, number>();
  if (files['nation_comp.dat']) {
    const NC = new Reader(files['nation_comp.dat']);
    for (let o = 0; o + 107 <= files['nation_comp.dat'].byteLength; o += 107) if (!comps.has(NC.i32(o))) natCompRep.set(NC.i32(o), NC.i16(o + 105));
  }

  // farver
  const colours = new Map<number, string>();
  if (files['colour.dat']) {
    const C = new Reader(files['colour.dat']);
    for (let o = 0; o + 58 <= files['colour.dat'].byteLength; o += 58) {
      const hex = (n: number) => n.toString(16).padStart(2, '0');
      colours.set(C.i32(o), `#${hex(C.u8(o + 55))}${hex(C.u8(o + 56))}${hex(C.u8(o + 57))}`);
    }
  }
  // (3/12: turneringernes titelbjælke bruger nu pcol – 0x53b7c0 tager +0x90/+0x94; `col` bruges af landskampenes trøjer i Match.tsx)
  // landets farver til turneringernes titelbjælke (classic.tsx compColors): baggrund nation +0x94, tekst +0xa0 ('' = ikke sat – spillets
  // mørkeblå). *Estimeret* ud fra originalens skærme: Danish Superliga rød (+0x94 = Red 1) med hvid tekst (+0xa0 = White), FA Premier
  // League hvid (+0x94 = White, +0xa0 = −2) med mørkeblå tekst
  for (let o = 0, i = 0; o + 290 <= files['nation.dat'].byteLength; o += 290, i++) {
    // uden tekstfarve (+0xa0 = −2): nationens første farve +0x90 (Bulgarien hvid/grøn, England hvid/blå – som originalens skærme)
    const bg = colours.get(N.i32(o + 0x94)), fg = colours.get(N.i32(o + 0xa0)) ?? colours.get(N.i32(o + 0x90));
    if (bg && nations[i]) nations[i].col = [bg, fg ?? ''];
    // (1/12, ejerens billeder 24/25: Zatek/Nilsson) klubløse spillere og stab: titelbjælken er +0x94 som flade og +0x90 som tekst – også når +0xa0
    // er sat (Sverige 3.9.68: +0xa0 = gul, teksten er blå +0x90); Action-knappen er fyldt med tekstfarven og har fladen som tekst
    const pfg = colours.get(N.i32(o + 0x90));
    if (bg && pfg && nations[i]) nations[i].pcol = [bg, pfg];
  }

  // stadioner (kapacitet)
  const seatsOf = new Map<number, number>();
  const stadiumName = new Map<number, string>();
  const stadiumRaw = new Map<number, [number, number]>();   // (runde 9) stadium.dat +56 byen, +60 kapaciteten (rå)
  const stadiumFlags = new Map<number, [number, number]>(); // (økonomien) stadium.dat +76/+77 (s8) – månedens stadionudgift 0x59c3d4
  const stadiumSeats = new Map<number, [number, number]>(); // (0x59ed70) stadium.dat +64 siddepladserne, +68 udvidelsen – tribunelukningen
  const stadiumNear = new Map<number, number>();            // (19/11) stadium.dat +72 nabostadionet – 0x686a70
  if (files['stadium.dat']) {
    const St = new Reader(files['stadium.dat']);
    // post: id (4) · navn (51) · by (4) · 1 byte · kapacitet (4, byte 60) · siddepladser (4, byte 64) · …
    // (byte 59 gav et forkert tal for næsten alle stadioner, så alle endte på loftet 120.000)
    for (let o = 0; o + 78 <= files['stadium.dat'].byteLength; o += 78) {
      const cap = St.i32(o + 60);
      if (cap > 0 && cap <= 150_000) seatsOf.set(St.i32(o), cap);
      stadiumRaw.set(St.i32(o), [St.i32(o + 56), cap]);
      stadiumFlags.set(St.i32(o), [St.i8(o + 76), St.i8(o + 77)]);
      stadiumSeats.set(St.i32(o), [St.i32(o + 64), St.i32(o + 68)]);
      stadiumNear.set(St.i32(o), St.i32(o + 72));
      const nm = St.str(o + 4, 51).trim();
      if (nm) stadiumName.set(St.i32(o), nm);
    }
  }

  // (runde 9) byerne (city.dat): koordinaterne til tilskuertallets afstandsled
  let cities: number[] | null = null;
  if (files['city.dat']) {
    const Ci = new DataView(files['city.dat']);
    cities = [];
    for (let o = 0; o + 56 <= files['city.dat'].byteLength; o += 56) cities.push(Ci.getFloat64(o + 0x23, true), Ci.getFloat64(o + 0x2b, true));
  }
  // viljen 0x844780: byens +0x33 (s8) – klubbens grundled (stadion → by)
  const city33: number[] = [];
  if (files['city.dat']) { const Ci = new DataView(files['city.dat']); for (let o = 0; o + 56 <= files['city.dat'].byteLength; o += 56) city33.push(Ci.getInt8(o + 0x33)); }

  // klubber
  const CL = new Reader(files['club.dat']);
  type RawClub = { id: number; name: string; short: string; nation: number; division: number; lastDiv: number; lastPos: number; rep: number; status: number; stadium: number; maxAtt: number; fg: number; bg: number; balance: number; avgAtt: number; minAtt: number; training: number; manager: number; rivals: [number, number, number]; prefs: number[]; plc: number; chairman: number; slots: number[]; squad: number[] }
  // 0x52d37e (indlæseren 0x528540, før 0x524d70): en person uden nation (+0x1a = 0 – staff.dat's id findes ikke i nation.dat, fx −2) får klubbens
  // land (+0x39 → +0x53), ellers landsholdets (+0x24 → +0x53; 0x52d349–0x52d37b nulstiller først +0x24, når jobbet der +0x28 er 0, eller 5
  // (7 → 6) uden ikke-spillerpost +0x69), ellers et tilfældigt land rand([0xae2350]) med indlæsningens talrække – den gren er ikke porteret
  // (personen bliver uden nation som før). Oraklet 14/7-01: Stoicho Mladenov (Bulgariens landstræner, −2 i staff.dat) → Bulgarien.
  {
    const natIds = new Set<number>();
    for (let o = 0; o + 290 <= files['nation.dat'].byteLength; o += 290) natIds.add(N.i32(o));
    const clubNation = new Map<number, number>();
    for (const f of ['club.dat', 'nat_club.dat']) if (files[f]) { const R = new Reader(files[f]); for (let o = 0; o + 581 <= files[f].byteLength; o += 581) clubNation.set(R.i32(o), R.i32(o + 83)); }
    const W = new DataView(files['staff.dat']);
    for (let i = 0; i < tStaff.count; i++) {
      const o = tStaff.offset + i * staffSize;
      if (o + staffSize > files['staff.dat'].byteLength) break;
      if (natIds.has(S.i32(o + 26))) continue;
      const cn = clubNation.get(S.i32(o + 57));
      let nat: number | undefined = cn;
      if (cn === undefined) {
        const j = S.u8(o + 0x28) === 7 ? 6 : S.u8(o + 0x28);
        const nt = j === 0 || (j === 5 && !(NON_REF >= 0 && nonAt.has(S.i32(o + NON_REF)))) ? undefined : clubNation.get(S.i32(o + 0x24));
        nat = nt;
      }
      if (nat !== undefined && natIds.has(nat)) W.setInt32(o + 26, nat, true);
    }
  }
  const rawClubs: RawClub[] = [];
  for (let o = 0; o + 581 <= files['club.dat'].byteLength; o += 581) {
    rawClubs.push({
      id: CL.i32(o), name: CL.str(o + 4, 51), short: CL.str(o + 56, 26), nation: CL.i32(o + 83), division: CL.i32(o + 87),
      // sidste sæsons division (+0x5b) og placering (+0x5f) – Comp_Stats' +0x72 ved spilstart (klubbens stemning 0x5cd61d)
      lastDiv: CL.i32(o + 91), lastPos: CL.u8(o + 95),
      // omdømmet +0x80: club.dat-indlæseren 0x54db50 sætter 0 til 1 (0x54dc39–0x54dc45: `cmp word [eax], 0; jne; mov word [eax], 1`) – oraklet
      // efter indlæsningen (ldpost-0-0): alle 2.496 klubber uden omdømme i databasen har 1; create_game's 0x82996a (lav byte af rand(4000) + 1)
      // rammer derfor kun landsholdene (nat_club.dat læses uden) og negative tal
      stadium: CL.i32(o + 105), maxAtt: CL.i32(o + 123), rep: CL.i16(o + 128) || 1, fg: CL.i32(o + 131), bg: CL.i32(o + 135),
      balance: CL.i32(o + 101), status: CL.u8(o + 100), avgAtt: CL.i32(o + 115), minAtt: CL.i32(o + 119), training: CL.u8(o + 127),
      // klubbens manager (staff-id; ejerens Bosman-projekt, db.rs: club.dat 207)
      manager: CL.i32(o + 207),
      rivals: [CL.i32(o + 179), CL.i32(o + 183), CL.i32(o + 187)],
      // (forholdene) klubbens yndlings- og uønskede personer +155/+159/+163 og +167/+171/+175 (staff-id'er, −1 = ingen) = hukommelsens +0x9b..+0xaf
      prefs: [155, 159, 163, 167, 171, 175].map((k) => CL.i32(o + k)),
      // (økonomien) PLC +130 og formanden +191 (staff-id)
      plc: CL.i8(o + 130), chairman: CL.i32(o + 191),
      // trænerpladserne: assistenten +0xd3 og de fem trænere +0x19f (staff-id'er, −1 = tom) – klubposten i hukommelsen har samme opbygning (0x245)
      slots: [0xd3, 0x19f, 0x1a3, 0x1a7, 0x1ab, 0x1af].map((k) => CL.i32(o + k)),
      // truppens 50 pladser +0xd7 (staff-id'er, −1 = tom) i filens rækkefølge – klubposten i hukommelsen har samme (0x541e60 bygger sin liste herfra)
      squad: Array.from({ length: 50 }, (_, k) => CL.i32(o + 0xd7 + 4 * k)),
    });
  }
  // ligaer: divisioner med mindst 8 klubber; niveau efter omdømme inden for landet
  const divClubs = new Map<number, RawClub[]>();
  for (const c of rawClubs) if (comps.has(c.division) && nationIdx.has(c.nation)) divClubs.set(c.division, [...(divClubs.get(c.division) ?? []), c]);
  // rigtige ligaer: 8-30 klubber i et land (store samlepuljer for amatørklubber springes over)
  const allLeagues = [...divClubs.entries()].filter(([id, cs]) => cs.length >= 8 && cs.length <= 30 && nationIdx.has(comps.get(id)!.nation)).map(([id]) => id);
  const nationLeagues = new Map<number, number[]>();
  for (const id of allLeagues) { const n = comps.get(id)!.nation; nationLeagues.set(n, [...(nationLeagues.get(n) ?? []), id]); }
  const leagueComps = [...nationLeagues.values()].flatMap((ids) => ids.sort((a, b) => comps.get(b)!.rep - comps.get(a)!.rep || divClubs.get(b)!.length - divClubs.get(a)!.length).slice(0, MAX_TIERS));
  const byNation = new Map<number, number[]>();
  for (const id of leagueComps) {
    const n = comps.get(id)!.nation;
    byNation.set(n, [...(byNation.get(n) ?? []), id]);
  }
  const leagues: WorldData['leagues'] = [];
  const rules: CMWorld['rules'] = {};
  const lid = (compId: number) => `CM${compId}`;
  const maxCompRep = Math.max(1, ...leagueComps.map((id) => comps.get(id)!.rep));
  for (const [nation, ids] of byNation) {
    if (!nationIdx.has(nation)) continue;
    const sorted = ids.sort((a, b) => comps.get(b)!.rep - comps.get(a)!.rep || divClubs.get(b)!.length - divClubs.get(a)!.length);
    // pokalturnering: landets mest prestigefyldte nationale turnering der ikke er en liga
    const cup = [...comps.entries()].filter(([id, c]) => c.nation === nation && !leagueComps.includes(id) && /cup|pokal|copa|coppa|coupe|pokaal|taça|beker/i.test(c.name)).sort((a, b) => (/super/i.test(a[1].name) ? 1 : 0) - (/super/i.test(b[1].name) ? 1 : 0) || b[1].rep - a[1].rep)[0];
    sorted.forEach((id, i) => {
      const c = comps.get(id)!;
      const tier = i + 1;
      leagues.push({ id: lid(id), name: c.name, nation: nationIdx.get(nation)!, tier });
      const wealth = Math.max(0.25, Math.min(2, (c.rep / maxCompRep) * 2.1)) * (tier === 1 ? 1 : 0.6);
      const n = divClubs.get(id)!.length;
      rules[lid(id)] = {
        rounds: n > 24 ? 1 : n <= 10 ? 4 : 2,
        wealth: Math.round(wealth * 100) / 100,
        ...(i + 1 < sorted.length ? { relegated: 3, below: lid(sorted[i + 1]) } : {}),
        ...(i > 0 ? { promoted: 3, above: lid(sorted[i - 1]) } : {}),
        ...(tier === 1 && cup ? { cup: cup[1].name } : {}),
      };
    });
  }
  // tidligere vindere (club_comp_history.dat) for ligaerne, landspokalerne og de europæiske turneringer
  const compHist: Record<string, [number, number, number][]> = {};
  if ((opts.cmMem || opts.compHist) && files['club_comp_history.dat']) {
    const H = new Reader(files['club_comp_history.dat']);
    const cupNames = new Set(Object.values(rules).map((r) => r.cup).filter(Boolean));
    const EURO: Record<string, string> = { 'European Champions Cup': 'CL', 'UEFA Cup': 'UEFA', 'European Super Cup': 'ESC' };
    for (let o = 0; o + 26 <= files['club_comp_history.dat'].byteLength; o += 26) {
      const cid = H.i32(o + 4), year = H.i16(o + 8), w = H.i32(o + 10), ru = H.i32(o + 14);
      const c = comps.get(cid);
      if (!c || year < 1850 || w < 0) continue;
      // (22/11) English FA Trophy [0x9cf6a0]: EngFaCup::collect_entrants 0x56fab0 tager i 2001 sidste vinder og nr. 2 (0x4afd80) med i FA Cup'en
      const key = rules[lid(cid)] ? lid(cid) : EURO[c.name] ?? (cupNames.has(c.name) || (opts.cmMem && c.name === FA_TROPHY) ? `cup:${c.name}` : '');
      // samme sæson, vinder og nr. 2 to gange = en dobbeltpost (Swedish_fixed-udgaven af 3.9.60 har Allsvenskan 1999 to gange)
      if (key && !compHist[key]?.some((r) => r[0] === year && r[1] === w && r[2] === ru)) (compHist[key] ??= []).push([year, w, ru]);
    }
    for (const rows of Object.values(compHist)) rows.sort((a, b) => b[0] - a[0]);
  }
  const leagueSet = new Set(leagueComps);
  const maxClubRep = Math.max(1, ...rawClubs.map((c) => c.rep));
  const clubs: WorldData['clubs'] = [];
  const clubRep: Record<number, number> = {};
  const clubColors: Record<number, [string, string]> = {};
  const clubFinance: Record<number, [number, number, number]> = {};
  const valueClub: Record<number, [number, number, number, number]> = {};
  for (const c of rawClubs) {
    if (!leagueSet.has(c.division) && !(opts.allClubs && nationIdx.has(c.nation))) continue;
    const seats = seatsOf.get(c.stadium) || (c.maxAtt > 0 && c.maxAtt <= 150_000 ? c.maxAtt : 0);
    clubs.push([c.id, c.name, c.short || c.name, nationIdx.get(c.nation)!, leagueSet.has(c.division) ? lid(c.division) : `CMX${c.division}`, stadiumName.get(c.stadium) ?? '', Math.min(120_000, seats), '']);
    clubRep[c.id] = Math.max(3, Math.min(98, Math.round(Math.pow(c.rep / maxClubRep, 0.7) * 98)));
    const fg = colours.get(c.fg), bg = colours.get(c.bg);
    if (fg && bg) clubColors[c.id] = [bg, fg];
    clubFinance[c.id] = [c.balance, Math.max(0, c.avgAtt), Math.min(20, c.training)];
    // sub_4d0c60 0x4d110d..0x4d128a: cf = (25·divisionens omdømme² + klubbens omdømme) / (f·1000), f = (niveau+1)/2,
    // ×2 semiprofessionel, ×7,5 amatør. Klub uden division: nation +0x85 – ikke porteret (0x4d11xx, *ukendt*), bruger 1
    const nv = nationVal.get(c.nation);
    let f = ((nv && nv[0] >= 1 && nv[0] <= 3 ? nv[0] : 3) + 1) * 0.5;
    if (c.status === 2) f *= 2; else if (c.status === 3) f *= 7.5;
    const x = comps.get(c.division)?.rep ?? 1;
    valueClub[c.id] = [nv ? (25 * x * x + c.rep) / (f * 1000) : 0, nv?.[1] ?? 0, 0, c.manager];
  }
  const inGame = new Set(clubs.map((c) => c[0]));
  // klub-id → har klubben et land (club +0x53 ≠ 0) – 0x52d23c gør personer i en klub uden land klubløse
  const clubNatOk = new Map(rawClubs.map((c) => [c.id, nationIdx.has(c.nation)]));
  // personpostens klub +0x39 efter 0x52d23c (klub uden land → −1): trimmet 0x524d70 og spilstarten ser ham som klubløs (fx Ricky Otto/Bloxwich Town)
  const clubAt = (o: number) => { const c = S.i32(o + 57); return clubNatOk.get(c) === false ? -1 : c; };
  for (const id of Object.keys(valueClub)) if (!inGame.has(+id)) delete valueClub[+id];
  // managerne (club.dat 207 → staff.dat): navnet i clubs[7], så spillet bruger databasens rigtige managere
  {
    const want = new Map(rawClubs.filter((c) => inGame.has(c.id) && c.manager > 0).map((c) => [c.manager, c.id]));
    const coach = new Map<number, string>();
    for (let i = 0; i < tStaff.count && coach.size < want.size; i++) {
      const o = tStaff.offset + i * staffSize;
      if (o + staffSize > files['staff.dat'].byteLength) break;
      const club = want.get(S.i32(o));
      if (club === undefined) continue;
      // managerens Judging Player Potential (ikke-spiller +0x18) vist via sub_544410: display(CA + 2·trunc(clamp(10v−CA, ±200)/2))
      const np = NON_REF >= 0 ? nonAt.get(S.i32(o + NON_REF)) : undefined;
      if (np !== undefined && valueClub[club]) {
        const nca = S.i16(np + 4), jp = S.u8(np + 0x18);
        const t = (nca + 2 * Math.trunc(Math.max(-200, Math.min(200, 10 * jp - nca)) / 2)) * 0.05 + 10;
        valueClub[club][2] = Math.max(1, Math.min(20, Math.trunc((t * t * 0.1 + t) / 3 + 0.5)));
      }
      const cn = S.i32(o + 12) >= 0 ? common[S.i32(o + 12)] ?? '' : '';
      // "fornavn|efternavn|nation" (newgame deler ved |), så "Sir Alex" + "Ferguson" ikke bliver "Sir" + "Alex Ferguson"
      const nm = cn ? `|${cn}` : `${first[S.i32(o + 4)] ?? ''}|${second[S.i32(o + 8)] ?? ''}`;
      // tredje felt: managerens nationalitet (staff.dat 26 → nationens nummer i world.nations)
      const nat = nationIdx.get(S.i32(o + 26));
      if (nm.replace('|', '').trim()) coach.set(club, nat === undefined ? nm : `${nm}|${nat}`);
    }
    for (const c of clubs) c[7] = coach.get(c[0]) ?? '';
  }
  // formændene (club.dat +0xbf): bestyrelsens Patience m.m. (cmBoard.ts)
  const chairBoard: Record<number, [number, number, number, number]> = {};
  const chairName: Record<number, string> = {};
  const chairId: Record<number, number> = {};
  if (NON_REF >= 0) {
    const want = new Map(rawClubs.filter((c) => inGame.has(c.id) && c.chairman > 0).map((c) => [c.chairman, c.id]));
    for (let i = 0; i < tStaff.count && Object.keys(chairName).length < want.size; i++) {
      const o = tStaff.offset + i * staffSize;
      if (o + staffSize > files['staff.dat'].byteLength) break;
      const club = want.get(S.i32(o));
      if (club === undefined) continue;
      // formandens navn (0x6a1190's brødtekster: "{club} chairman X has announced …") – alle formænd, også uden ikke-spillerpost
      const ccn = S.i32(o + 12) >= 0 ? common[S.i32(o + 12)] ?? '' : '';
      const cnm = (ccn || `${first[S.i32(o + 4)] ?? ''} ${second[S.i32(o + 8)] ?? ''}`).trim();
      if (cnm) chairName[club] = cnm;
      chairId[club] = S.i32(o);
      const np = nonAt.get(S.i32(o + NON_REF));
      if (np === undefined) continue;
      chairBoard[club] = [(S.u8(np + 0x16) << 24) >> 24, (S.u8(np + 0x1d) << 24) >> 24, (S.u8(o + 0x57) << 24) >> 24, nationIdx.get(S.i32(o + 26)) ?? -1];
    }
  }

  // stab (ikke-spillerposten, 68 bytes): 21 egenskaber i alfabetisk rækkefølge fra +14 (bekræftet i originalens Non-Playing Staff);
  // jobkoden i personposten +61 (5 Manager, 6 Assistant Manager, 8 Coach, 9 Scout, 10 Physio – bekræftet for Man Utd 3.9.60)
  const staff: NonNullable<CMWorld['staff']> = [];
  const staffX: NonNullable<CMWorld['staff']> = [];
  const mem = opts.cmMem && NON_REF >= 0 ? trimMemory() : null;
  /** stabens hukommelse: cmMem (den originale database) eller staffMem (2026/27 – kun staben) */
  const sMem = mem ?? (opts.staffMem && NON_REF >= 0 ? trimMemory() : null);
  /** 0x524d70 database_trim_staff_tables med databasestørrelsen "Maximum" (game.cfg +4 & 7 = 4; ejerens indstilling – argumentet 4,
   *  [esp+0x17] = 0): hvem originalen beholder i hukommelsen ved et nyt spil, for alle personer (spillere og stab). Personer af type 6 aldrig (0).
   *  Uafhængigt af de valgte lande (1 = altid): de 10 bedste ikke-spillere (+4, type 1/3) og 100 bedste spillere (+5, type 2/3) pr. nationalitet
   *  (antal = clamp(nation +0x8e, 5, 15)·10/15 og ·100/15, 0x524ff5–0x525288), de sidste 16 poster (0x525368), Collin Samuel/Devon Mitchell
   *  (0x525394), landstræner (+0x24 og +0x28 = 5/12), klubomdømme +0x80 ≥ 7500, landskampe +0x22 > 0, ikke-spillerpost (type 1/3) +4 ≥ 150,
   *  +6 ≥ 150/−1/−2, +8 ≥ 160, +0xa ≥ 155, +0xc ≥ 150, spillerpost (type 2/3) +5/+7/+9/+0xb/+0xd tilsvarende (0x5257bd–0x525878: argumentet ≠ 2)
   *  og rand(30) = 0 for resten (0x5259a5 – *estimeret* som en fast hash pr. person). Ellers: de nationer (world-indeks), hvis valg beholder ham
   *  uden terning (0x525498–0x525586) – nationalitet +0x1a, anden nationalitet +0x1e og klubbens land (+0x39 → +0x53). */
  function trimMemory() {
    const clubOf = new Map(rawClubs.map((c) => [c.id, c]));
    type Top = { ids: number[]; v: number[]; min: number; cap: number };
    const top = new Map<number, Top>();
    const topP = new Map<number, Top>();
    const add = (t: Map<number, Top>, nat: number, mul: number, id: number, v: number) => {
      let e = t.get(nat);
      if (!e) { const r = nationVal.get(nat)?.[1] ?? 0; e = { ids: [], v: [], min: 0, cap: Math.trunc((Math.max(5, Math.min(15, r)) * mul) / 15) }; t.set(nat, e); }
      if (e.ids.length < e.cap) {
        if (e.ids.length === 0 || v < e.v[e.min]) e.min = e.ids.length;
        e.ids.push(id); e.v.push(v);
      } else if (v > e.v[e.min]) {
        e.ids[e.min] = id; e.v[e.min] = v;
        for (let k = 0; k < e.ids.length; k++) if (k === 0 || e.v[k] < e.v[e.min]) e.min = k;
      }
    };
    for (let i = 0; i < tStaff.count; i++) {
      const o = tStaff.offset + i * staffSize;
      if (o + staffSize > files['staff.dat'].byteLength) break;
      if (!nationIdx.has(S.i32(o + 26))) continue;
      const type = S.u8(o + 0x5f);
      const np = nonAt.get(S.i32(o + NON_REF)), pl = playerAt.get(S.i32(o + PLAYER_REF));
      if ((type === 1 || type === 3) && np !== undefined) add(top, S.i32(o + 26), 10, S.i32(o), S.i16(np + 4));
      if ((type === 2 || type === 3) && pl !== undefined) add(topP, S.i32(o + 26), 100, S.i32(o), S.i16(pl + 5));
    }
    const keep = new Set<number>();
    for (const t of [top, topP]) for (const e of t.values()) for (const id of e.ids) keep.add(id);
    return (o: number): 0 | 1 | number[] => {
      const id = S.i32(o), type = S.u8(o + 0x5f);
      if (type === 6) return 0;
      const np = type === 1 || type === 3 ? nonAt.get(S.i32(o + NON_REF)) : undefined;
      const pl = type === 2 || type === 3 ? playerAt.get(S.i32(o + PLAYER_REF)) : undefined;
      const fn = first[S.i32(o + 4)] ?? '', sn = second[S.i32(o + 8)] ?? '';
      const club = clubOf.get(clubAt(o));
      const big = (b: number, k: number, a: number, c: number, d: number, e: number) => S.i16(b + k) >= 150 || S.i16(b + k + 2) >= 150 || [-1, -2].includes(S.i16(b + k + 2))
        || S.i16(b + a) >= 160 || S.i16(b + c) >= 155 || S.i16(b + d) >= e;
      if (keep.has(id) || (fn === 'Collin' && sn === 'Samuel') || (fn === 'Devon' && sn === 'Mitchell')) return 1;
      const out: number[] = [];
      for (const n of [S.i32(o + 26), S.i32(o + 30), club?.nation ?? -1]) { const x = nationIdx.get(n); if (x !== undefined && !out.includes(x)) out.push(x); }
      if ((S.i32(o + 0x24) >= 0 && [5, 12].includes(S.u8(o + 0x28))) || (club && club.rep >= 7500) || S.u8(o + 0x22) > 0
        || (np !== undefined && big(np, 4, 8, 0xa, 0xc, 150)) || (pl !== undefined && big(pl, 5, 9, 0xb, 0xd, 150)) || hashStr(`trim${id}`) % 30 === 0) return 1;
      return out;
    };
  }
  if (NON_REF >= 0) {
    // Coaching +16, Discipline +20, Judging Ability +23, Judging Potential +24, Motivating +27, Physiotherapy +30, Tactics +33
    const OFS = [16, 23, 24, 30, 27, 20, 33];
    for (let i = 0; i < tStaff.count; i++) {
      const o = tStaff.offset + i * staffSize;
      if (o + staffSize > files['staff.dat'].byteLength) break;
      const np = nonAt.get(S.i32(o + NON_REF));
      if (np === undefined) continue;
      const club = clubAt(o), job = S.u8(o + 61);
      const ca = S.i16(np + 4);
      const att = OFS.map((k) => { const v = S.u8(np + k); return v >= 1 && v <= 20 ? v : 0; });
      const here = inGame.has(club);
      // kernen (spillets stab): de gamle regler; resten (opts.cmMem) kommer i staffX, når originalen kan have dem i hukommelsen
      // den originale database (mem): stab i spillets klubber er med, også uden egenskaber i databasen – originalen udfylder dem ved spilstarten
      // (sub_535a80 → cmStaffInit.ts) og har personen som klubbens manager (fx Nigel Spackman/Barnsley: 0x68f130 regner bestyrelsens tillid fra
      // hans omdømme np+0xa, ikke klubbens)
      // (jobkode 12 = spillende manager: Hessenthaler/Gillingham, Preece/Bury – klubbens manager +0xcf i originalen)
      const core = here ? ([5, 6, 8, 9, 10].includes(job) && att.some(Boolean)) || (!!mem && [5, 6, 8, 9, 10, 12].includes(job)) : att.some(Boolean) && ca >= 100;
      if (!core && !sMem) continue;
      const nation = nationIdx.get(S.i32(o + 26));
      if (nation === undefined) continue;
      const cn = S.i32(o + 12) >= 0 ? common[S.i32(o + 12)] ?? '' : '';
      const fn = cn ? '' : first[S.i32(o + 4)] ?? '', ln = cn || second[S.i32(o + 8)] || '';
      if (!ln) continue;
      let dob = S.date(o + 16);
      if (!dob) { const yob = S.i16(o + 24); dob = yob > 1900 && yob < 2100 ? cmRandomDob(yob, hashRand(`dob${S.i32(o)}`)) : ''; }
      const tac = [0x0e, 0x13, 0x15, 0x1a, 0x1c, 0x1f, 0x21, 0x43].map((k) => S.u8(np + k));
      // [11] = hele ikke-spillerposten til originalens spilstart (cmStaffInit.ts, sub_535a80 0x537d59–0x5388cf + 0x538a70): PA +6,
      // de 21 egenskaber +0x0e..+0x22 (rå, 0 = ikke sat) og databasens jobkode (personpost +61, også for ledige)
      const raw = [S.i16(np + 6)];
      for (let k = 0x0e; k <= 0x22; k++) raw.push(S.u8(np + k));
      raw.push(job);
      // [11][23] = yndlingsformationen +0x43 (1..9; 0 = ikke sat) for ALLE ikke-spillere – sub_535a80 0x538xxx (cmStaffInit.ts f43) beholder
      // databasens værdi og trækker kun en ny, når den mangler; før stod den kun i [10] (managere), så alle andre fik en trukket (Altafini 3 = 4-4-2)
      raw.push(S.u8(np + 0x43));
      // [12] = bestyrelse/managerjob (cmBoard.ts): ikke-spillerpostens omdømmer +8 (hjemme) og +0xc (verden) (rå, ×50 ved spilstart – +0xa er
      // [8]), personpostens skjulte egenskaber +0x56..+0x5d og +0x22 (landskampe)
      const bx = [S.i16(np + 8), S.i16(np + 12)];
      for (let k = 0x56; k <= 0x5d; k++) bx.push(S.u8(o + k));
      bx.push(S.u8(o + 0x22));
      // [11] = databasens ugeløn (staff.dat +78, £; −1/0 = ingen) – stabens startkontrakt 0x85e960 (K8: oraklets stab har databasens løn)
      bx.push(S.i32(o + 78));
      // [12][12..13] = kontraktens udløb (personpost +0x46: dag, år) – stabens startkontrakt 0x85e960 (0x85ec81/0x85ed8f: +0x2d ← +0x46)
      bx.push(S.i16(o + 70), S.i16(o + 72));
      // [12][14..17] (kun den originale database) = fødselsdatoen som i staff.dat (+0x10 dag, +0x12 år), fødselsåret +0x18 og spillerposten (+0x61
      // findes: 1) – sub_535a80's kontrol 0x537c47 for ikke-spillere (newgame.ts cmStaffDob): alder uden for 29..75 → ny dato
      if (opts.cmMem) { const pr = S.i32(o + PLAYER_REF); bx.push(S.i16(o + 16), S.i16(o + 18), S.i16(o + 24), pr >= 0 && playerAt.has(pr) ? 1 : 0); }
      // [13] ankomsten +0x3e – indlæseren 0x528540 (0x52d2d1): klubløs (+0x39 = 0, også klub uden land: 0x52d23c), uden landshold (+0x24) og med
      // ikke-spillerpost (+0x69), ankomst før 1/1-1998 (årstallet sammenlignes uden fortegn; intet årstal = 0) → 0x549f70(1, 8, 1997) = 1/9-1997
      const clubless = club < 0;
      const joined = clubless && S.i32(o + 0x24) < 0 && (S.i16(o + 64) & 0xffff) < 1998 ? '1997-09-01' : S.date(o + 62) ?? '';
      const row: NonNullable<CMWorld['staff']>[number] = [core && here ? club : 0, fn, ln, nation, dob, core ? (here ? job : 0) : job, att, ca, S.i16(np + 10), S.i32(o), tac, raw, bx, joined, [S.i32(o + 0x24), S.u8(o + 0x28), nationIdx.get(S.i32(o + 30)) ?? -1]];
      // [15] = hukommelsen (0x524d70), [16] = [klubben +0x39 (databasens id, −1 = ingen), jobbet +0x3d] – kun til Staff Search
      if (sMem) { const m = sMem(o); if (m === 0 && !core) continue; row.push(m === 0 ? [] : m, [club, job]); }
      (core ? staff : staffX).push(row);
    }
  }

  // sprogtabellens dage af karrierehistorien (PlayerStats::PlayerStats 0x7bfd50 0x7c0748–0x7c0c7f, kørt på databasens 1/1-2001): for hver
  // historikpost (staff_history.dat 17 bytes: +4 person, +8 sæsonens år, +10 klub, +15 kampe) før 2001 i en klub i et andet land (end
  // personens to nationaliteter) med sproget L (nation +0x77, 1..64): dage[L] += 2·(3·(kampe + 30) + år − 2001) (16 bit); er klubben den
  // nuværende: dage[L] = ftol(max(0,7·(365·(2001 − år ind) − dag ind), dage[L])). Resten (tærsklen af Adaptability, den nuværende klub
  // til startdatoen) i newgame.ts (cmLanguage.ts initialLanguages).
  const histLang = new Map<number, number[]>();
  if (files['staff_history.dat']) {
    const H = new DataView(files['staff_history.dat']);
    const natLang = new Map<number, number>();
    for (let o = 0; o + 290 <= files['nation.dat'].byteLength; o += 290) natLang.set(N.i32(o), N.u8(o + 0x77));
    const clubNat = new Map<number, number>(rawClubs.map((c) => [c.id, c.nation]));
    const who = new Map<number, number>();                                         // staff-id → postens offset i staff.dat
    for (let i = 0; i < tStaff.count; i++) { const o = tStaff.offset + i * staffSize; if (o + staffSize > files['staff.dat'].byteLength) break; who.set(S.i32(o), o); }
    const w16 = (v: number) => (v << 16) >> 16;
    // 0x7c05b5 qsort(0x11, 0x7c6de0): pr. person (pegeren +4 – her personen), år +8, postens id +0; 0x7c05e2 bytter derefter to poster i
    // samme år, når den næste (samme person, et andet år) er i den førstes klub (i−1/i/i+1 samme person, år(i−1) = år(i) ≠ år(i+1),
    // klub(i−1) ≠ klub(i) = … klub(i−1) = klub(i+1)) – alle år med; hovedløkken 0x7c0790 springer så år uden for [1900, 2001) over
    const rows = new Map<number, [number, number, number, number][]>();
    for (let o = 0; o + 17 <= files['staff_history.dat'].byteLength; o += 17) {
      const pid = H.getInt32(o + 4, true);
      if (!who.has(pid)) continue;
      // klubben +0xa er en peger: ukendte klubber = NULL (lige i byttepasset, −2 i 0x7c09fb)
      const club = H.getInt32(o + 10, true);
      (rows.get(pid) ?? rows.set(pid, []).get(pid)!).push([H.getInt16(o + 8, true), clubNat.has(club) ? club : -2, H.getUint8(o + 15), H.getInt32(o, true)]);
    }
    for (const [pid, all] of rows) {
      all.sort((a, b) => a[0] - b[0] || a[3] - b[3]);
      for (let i = 1; i + 1 < all.length; i++) {
        const [a, b, c] = [all[i - 1], all[i], all[i + 1]];
        if (a[0] !== c[0] && a[0] === b[0] && a[1] !== b[1] && a[1] === c[1]) { all[i - 1] = b; all[i] = a; }
      }
      const list = all.filter((r) => r[0] >= 1900 && r[0] < 2001);
      if (!list.length) continue;
      const so = who.get(pid)!;
      // posterne i rækkefølge som [klub, +dage] (16 bit) – klubbens sprog og maks-trinnet for den nuværende klub (0x7c0bf3) regnes ved spilstarten,
      // for klubben er kun med, hvis den er i hukommelsen (0x5267c0 efter de valgte lande; ellers NULL-peger → −2), og ankomstdatoen kan være
      // trukket om (sub_535a80 0x535c96) – cmLanguage.ts lgDaysOf. På hinanden følgende poster i samme klub lægges sammen (addition mod 2^16),
      // undtagen i den nuværende klub (maks-trinnet efter hver post)
      const out: number[] = [];
      const cur = S.i32(so + 57);
      for (const [year, club, apps] of list) {
        const cn = clubNat.get(club);
        if (club < 0 || cn === undefined || cn === S.i32(so + 26) || cn === S.i32(so + 30)) continue;
        const L = natLang.get(cn) ?? 0;
        if (L < 1 || L > 64) continue;
        const d = w16(2 * w16(3 * (apps + 30) - 2001 + year));
        if (out.length && out[out.length - 2] === club && club !== cur) out[out.length - 1] = w16(out[out.length - 1] + d);
        else out.push(club, d);
      }
      histLang.set(pid, out);
    }
  }

  /** 0x524d70 database_trim_staff_tables med databasestørrelsen 2 (game.cfg +4 & 7 = 2 – oraklets indstilling, hvor originalens 277 klubløse
   *  den 14/7 er målt; [esp+0x17] = 1, så topplisterne 0x524f55–0x525316 springes over) for alle personer i filens rækkefølge (= hukommelsens):
   *  sel = de valgte nationer (database-id, nation +0x11c). rand(k) = 0 er *estimeret* som en fast hash pr. person (originalens talrække ved
   *  indlæsningen kan ikke genskabes). [ebp] i 0x525880/0x525919/0x525975 er personen på pladsen "beholdt indtil nu" (koden læser
   *  skrivepegeren, ikke personen selv) – med som i koden. Giver keep[i] (0 = væk, 1 = af en regel uden valgte lande, 2 = af et valgt land). */
  const trimLower = [...comps.entries()].find(([, c]) => c.name === 'Lower Division')?.[0] ?? 357;
  const trimClub = new Map(rawClubs.map((c) => [c.id, c]));
  const mix = (h: number) => { h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); return (h ^ (h >>> 16)) >>> 0; };
  const r0h = (k: number, i: number, salt: number) => mix(hashStr(`t${salt}:${S.i32(tStaff.offset + i * staffSize)}`)) % k === 0;
  // ORACLE_KEEP (kun målefilen world-dbs2, scripts/lib/oracleKeep.ts): rand(k) = 0 ⇔ personen er i oraklets hukommelse ved spilstart – alle
  // porte i 0x524d70, der beholder ved rand = 0, beholder ham, og dem, der kasserer ved rand ≠ 0, lader ham passere (og omvendt for de andre)
  const ok = opts.oracleKeep;
  // parringen: hver orakelpost → den staff.dat-post (samme navne) efter forrige parrede (hukommelsen har filens rækkefølge; de genererede
  // personer står bagest) med flest ens felter (dato – år 1900 = ukendt –, nation, klub, spillerens +5/+7); lige godt → den første
  let okIdx: Set<number> | undefined;
  if (ok) {
    okIdx = new Set();
    const byName = new Map<string, number[]>();
    const nm = (a: string, b: string, c: string) => `${a}|${b}|${c}`;
    for (let i = 0; i < tStaff.count; i++) {
      const o = tStaff.offset + i * staffSize;
      if (o + staffSize > files['staff.dat'].byteLength) break;
      if (S.u8(o + 0x5f) === 6) continue;
      const k = nm((first[S.i32(o + 4)] ?? '').trim(), (second[S.i32(o + 8)] ?? '').trim(), (common[S.i32(o + 0xc)] ?? '').trim());
      (byName.get(k) ?? byName.set(k, []).get(k)!).push(i);
    }
    const clubName = new Map(rawClubs.map((c) => [c.id, c.name.trim()]));
    let prev = -1, exact = 0, none = 0; const ex: string[] = [], dbg: string[] = [];
    for (const r of ok) {
      if (!r.fn && !r.sn && !r.cn) continue;
      let best = -1, bs = -1;
      for (const i of byName.get(nm(r.fn, r.sn, r.cn)) ?? []) {
        if (i <= prev) continue;
        // ukendt dato (år 1900) med fødselsåret +0x18: indlæsningen trækker dag/måned i det år – året tæller som kendt (Matthew Rosier 66573
        // Southampton, kun 1983, mod navnebroren 66572 klubløs 7/1-1983: før vandt navnebroren på året, og spillet fik den forkerte person)
        const o = tStaff.offset + i * staffSize, pl = playerAt.get(S.i32(o + PLAYER_REF)), y0 = S.i16(o + 0x12), y = y0 === 1900 && S.i16(o + 24) > 1900 ? S.i16(o + 24) : y0;
        // de genererede personer (0x527240: trænere/spejdere/fysioterapeuter med navne fra navnetabellerne) har ingen post i staff.dat – en
        // navnebror tæller kun med samme dato, ved ukendt dato (år 1900) eller samme år med samme slags post og samme land eller klub, eller
        // som ikke-spiller med samme land og klub (indlæsningen giver unge ikke-spillere en ny fødselsdato: Andy Awford 194/1972 → 291/1950)
        const date = y === r.year && S.i16(o + 0x10) === r.day, kind = (pl !== undefined) === (r.p5 !== undefined);
        const nat = S.i32(o + 26) === r.nat, cl = (clubName.get(S.i32(o + 57)) ?? '') === r.club;
        if (!date && !((y === 1900 || y === r.year) && kind && (nat || cl)) && !(pl === undefined && r.p5 === undefined && nat && cl)) { if (dbg.length < 12) dbg.push(`${r.fn} ${r.sn} ${r.day}/${r.year} ${r.club} ~ ${S.i16(o + 0x10)}/${y} k${+kind} n${+nat} c${+cl}`); continue; }
        let sc = 0;
        if (date) sc += 16; else if (y === r.year) sc += 8; else sc += 4;
        if (nat) sc += 4;
        if (cl) sc += 4;
        if (kind) sc += 2;
        if (pl !== undefined && S.i16(pl + 5) === r.p5) sc += 2;
        if (pl !== undefined && S.i16(pl + 7) === r.p7) sc += 2;
        if (sc > bs) { bs = sc; best = i; }
      }
      if (best < 0) { none++; if (ex.length < 12) ex.push(`${r.fn} ${r.sn} ${r.cn} ${r.day}/${r.year} n${r.nat} ${r.club}`); continue; }
      if (bs >= 16) exact++;
      okIdx.add(best); prev = best;
    }
    console.error(`ORACLE_KEEP: ${okIdx.size} af ${ok.length} parret (${exact} med samme dato), ${none} uden modpart i staff.dat${ex.length ? ': ' + ex.join('; ') : ''}`);
    if (process.env.ORACLE_KEEP_DBG) console.error('ORACLE_KEEP afvist: ' + dbg.join('; '));
  }
  const okOf = (i: number) => okIdx!.has(i);
  // TRIM_REPLAY (kun målingen, scripts/trim-replay.ts): originalens egne rand(k)-svar i kaldsrækkefølge (optaget i oraklet, 0x90cfc0 inden i
  // 0x524d70) – sætter `rr` under ét trim2-kald og kontrollerer, at vi trækker samme k i samme rækkefølge
  let rr: ((k: number, i: number) => number) | undefined;
  const r0 = (k: number, i: number, salt: number) => (rr ? rr(k, i) === 0 : ok ? okOf(i) : r0h(k, i, salt));
  const BIG8 = new Set(['China PR', 'Mexico', 'Czech Republic', 'South Africa', 'South Korea', 'Yugoslavia', 'Austria', 'Switzerland']);
  const natName = new Map<number, string>();
  for (let o = 0; o + 290 <= files['nation.dat'].byteLength; o += 290) natName.set(N.i32(o), N.str(o + 4, 51));
  let memOv: Int32Array | undefined;   // TRIM_MEMNAT (kun målingen): oraklets nation/klub pr. person ved indgangen
  function trim2(sel: Set<number>) {
    const keep = new Uint8Array(tStaff.count);
    let kept = 0;
    const n85 = (i: number) => nationVal.get(memOv ? memOv[i * 3] : S.i32(tStaff.offset + i * staffSize + 26))?.[2] ?? 99;   // [ebp+0x1a] = 0 (ingen nation): 0x525883/0x52591c springer begge grænser over
    for (let i = 0; i < tStaff.count; i++) {
      const o = tStaff.offset + i * staffSize;
      if (o + staffSize > files['staff.dat'].byteLength) break;
      const type = S.u8(o + 0x5f);
      const club = trimClub.get(memOv ? memOv[i * 3 + 2] : clubAt(o));
      // +0x57 (divisionen) er 0, når klubbens division ikke findes (fx −2: Mullingar Town) – så trækker 0x5254dc rand(20) som uden klub
      const div = club && comps.has(club.division) ? club.division : 0, cnat = club?.nation ?? -1;
      const pl = playerAt.get(S.i32(o + PLAYER_REF)), np = NON_REF >= 0 ? nonAt.get(S.i32(o + NON_REF)) : undefined;
      const fn = first[S.i32(o + 4)] ?? '', sn = second[S.i32(o + 8)] ?? '';
      const nat = memOv ? memOv[i * 3] : S.i32(o + 26), nat2 = S.i32(o + 30);
      const k = (v: 1 | 2) => { keep[i] = v; kept++; };
      if (type === 6) continue;
      // 0x525368: id ≥ [0xae2364] − 16 beholdes – [0xae2364] er her 132.722 + 23.000 tomme reserveposter + 16, så det er de 16 tilføjede
      // menneskeposter (newgame/cmMemNumber: + 16), ikke staff.dat's sidste 16 personer (før: altid beholdt – P132706..132721)
      // ORACLE_KEEP: præcis oraklets personer (parringen ovenfor) – ingen regler
      if (okIdx && !rr) { if (okIdx.has(i)) k(1); continue; }
      if ((fn === 'Collin' && sn === 'Samuel') || (fn === 'Devon' && sn === 'Mitchell')) { k(1); continue; }
      if (sel.has(nat)) {
        // 0x5254c3–0x5254da: ingen klub, ingen division (+0x57 = 0) eller Lower Division → rand(20); ellers beholdt
        if (!club || !div || div === trimLower) { if (r0(20, i, 1)) { k(2); continue; } }
        else { k(2); continue; }
      }
      if (sel.has(nat2) && club && div && div !== trimLower && r0(50, i, 2)) { k(2); continue; }
      if (club && sel.has(cnat)) { if (!div || div === trimLower) { if (r0(35, i, 3)) { k(2); continue; } } else { k(2); continue; } }
      if (S.i32(o + 0x24) && [5, 12].includes(S.u8(o + 0x28))) { k(1); continue; }
      if (club && (nationVal.get(cnat)?.[2] ?? 0) > 10 && club.rep >= 7500 && r0(3, i, 4)) { k(1); continue; }
      // 0x525661/0x52567d: med [esp+0x17] = 1 når begge grene (landskampe eller ej) 0x525681
      if (club && sel.has(cnat) && type === 1) { k(2); continue; }
      if ((type === 1 || type === 3) && np !== undefined && S.i16(np + 0xc) >= 150) { k(1); continue; }
      if ((type === 2 || type === 3) && pl !== undefined && S.i16(pl + 5) >= 150) { k(1); continue; }
      if ((type === 2 || type === 3) && pl !== undefined && S.i16(pl + 0xd) >= 150) { k(1); continue; }
      if (n85(kept) < 6) continue;
      if (BIG8.has(natName.get(nat) ?? '') && !r0(20, i, 5)) continue;
      if (n85(kept) < 10 && pl !== undefined && (S.i16(pl + 7) < 40 || !r0(15, i, 6))) continue;
      const eb = playerAt.get(S.i32(tStaff.offset + kept * staffSize + PLAYER_REF));      // 0x525975: [ebp+0x61]
      if (eb !== undefined && S.i16(eb + 7) < 80 && !r0(12, i, 7)) continue;
      if (r0(100, i, 8)) k(1);
    }
    return { keep, kept };
  }
  // de klubløse (+0x39 = −1) med spillerpost: hvem originalen beholder (CMRatings.tf), og reserveposternes tal (CMTrim)
  const freeTf = new Map<number, 1 | number[]>();
  // klubspillerne (CMRatings.tc) pr. staff-indeks ved størrelse 2 (Maximum: mem(o))
  const clubTc: (1 | number[] | undefined)[] = [];
  let cmTrim: CMTrim | undefined;
  // Databasestørrelsen: Maximum (4) som ejerens CM 01/02 – `CM_DBSIZE=2` bygger med oraklets størrelse 2 (trim2) til sammenligninger
  const dbSize2 = typeof process !== 'undefined' && process.env?.CM_DBSIZE === '2';
  if (opts.cmMem && (dbSize2 || !mem)) {
    const none = trim2(new Set());
    const nat0: Record<number, number> = {};
    // nationaliteterne blandt de beholdte, reserveposterne trækker fra (0x526402: alle undtagen de 16 menneskeposter – ikke i staff.dat)
    const natsOf = (keep: Uint8Array) => {
      const out: Record<number, number> = {};
      for (let i = 0; i < tStaff.count; i++) if (keep[i]) { const x = nationIdx.get(S.i32(tStaff.offset + i * staffSize + 26)); if (x !== undefined) out[x] = (out[x] ?? 0) + 1; }
      return out;
    };
    Object.assign(nat0, natsOf(none.keep));
    cmTrim = { k0: none.kept, kn: {}, nat0, pct: 0.02, kx: {} };
    // de spilbare nationer (med en liga i spillet): det ekstra antal, når netop den er valgt
    const playable = new Set(clubs.map((c) => rawClubs.find((r) => r.id === c[0])?.nation).filter((x): x is number => x !== undefined));
    const dropIn = new Map<number, Set<number>>(), xs: number[] = [];
    for (const nid of playable) {
      const x = nationIdx.get(nid);
      if (x === undefined) continue;
      const t = trim2(new Set([nid]));
      cmTrim.kn[x] = t.kept - none.kept;
      const nt = natsOf(t.keep), d: Record<number, number> = {};
      for (const k of new Set([...Object.keys(nt), ...Object.keys(nat0)].map(Number))) { const v = (nt[k] ?? 0) - (nat0[k] ?? 0); if (v) d[k] = v; }
      cmTrim.kx![x] = d;
      // klubspillerne (CMRatings.tc): de nationer, hvis valg beholder ham (keep = 2)
      // (2/12, k7m) svaret for netop det valg: beholdt af enhver regel (keep 1 eller 2). Reglerne 0x525880/0x525919/0x525975 læser
      // personen på skrivepegeren [ebp] (antallet beholdt indtil nu), som afhænger af valget – en person kan beholdes af en regel uden
      // valgte lande (keep 1) med England valgt, men ikke uden lande, og omvendt. Før talte kun keep 2, og keep 1 uden lande gav "altid":
      // oraklets 14/7-01 (størrelse 2, England) havde ~110 klubber, vi ikke havde (én beholdt person hver – fx Kayserispor, Holbæk), og
      // vi 22, oraklet ikke havde (fx Lincoln Utd, Shanghai Shenhua) – også baggrundskampenes pulje 0x84b940 (cmReserves.ts)
      for (let i = 0; i < tStaff.count; i++) {
        if (t.keep[i] && !none.keep[i]) { const cur = clubTc[i]; if (Array.isArray(cur)) cur.push(x); else clubTc[i] = [x]; }
        else if (!t.keep[i] && none.keep[i]) (dropIn.get(i) ?? dropIn.set(i, new Set()).get(i)!).add(x);
      }
      xs.push(x);
    }
    // beholdt uden lande: "altid" (1), medmindre et spilbart lands valg kasserer ham – så de lande, hvis valg beholder ham
    for (let i = 0; i < tStaff.count; i++) if (none.keep[i]) { const d = dropIn.get(i); clubTc[i] = d ? xs.filter((x) => !d.has(x)) : 1; }
    // stabens hukommelse [15] ved størrelse 2: samme 0x524d70 (trim2) som spillerne – ellers fik staben Maximum-udvalget (fx Atalantas/Bolognas
    // stab i hukommelsen, som oraklet med størrelse 2 ikke har; udviklingens trænere 0x5d43b0 – cmDevelop.ts clubOf)
    if (dbSize2) {
      const ixOf = new Map<number, number>();
      for (let i = 0; i < tStaff.count; i++) ixOf.set(S.i32(tStaff.offset + i * staffSize), i);
      for (const row of [...staff, ...staffX]) if (row.length > 15) { const i = ixOf.get(row[9]); row[15] = i === undefined ? [] : clubTc[i] ?? []; }
    }
    for (let i = 0; i < tStaff.count; i++) {
      const o = tStaff.offset + i * staffSize;
      if (clubAt(o) !== -1 || !playerAt.has(S.i32(o + PLAYER_REF))) continue;
      const nat = nationIdx.get(S.i32(o + 26));
      if (none.keep[i]) freeTf.set(S.i32(o), 1);
      else if (nat !== undefined && r0(20, i, 1)) freeTf.set(S.i32(o), [nat]);
    }
    if (process.env.CM_TRIM_CHECK) {
      const eng = [...natName.entries()].find(([, v]) => v === 'England')![0];
      if (opts.trimReplay && process.env.TRIM_MEMNAT) {
        const M = new Int32Array((process as unknown as { getBuiltinModule(n: string): typeof import('fs') }).getBuiltinModule('fs').readFileSync(process.env.TRIM_MEMNAT).buffer.slice(0));
        const c: Record<string, number> = {}; const ex: string[] = [];
        for (let i = 0; i < tStaff.count; i++) {
          const o = tStaff.offset + i * staffSize, id = S.i32(o);
          const f = [S.i32(o + 26), S.i32(o + 30), S.i32(o + 57)], mm = [M[id * 3], M[id * 3 + 1], M[id * 3 + 2]];
          for (let j = 0; j < 3; j++) if (f[j] !== mm[j]) { const key = `${j}:${f[j] < 0 ? f[j] : 'pos'}`; c[key] = (c[key] ?? 0) + 1; if (ex.length < 12) ex.push(`${i}/${id} f${j} ${f[j]}→${mm[j]} (klub ${f[2]} land ${trimClub.get(f[2])?.nation})`); }
        }
        console.log('MEMNAT', tStaff.count, JSON.stringify(c), ex.join(' | '));
        memOv = M;
      }
      if (opts.trimReplay) {
        rr = opts.trimReplay;
        const t = trim2(new Set([eng]));
        rr = undefined; memOv = undefined;
        // mod oraklets hukommelse ved spilstart (ORACLE_KEEP, nøgle = navne/fødsel/nation): kun vi / kun oraklet / begge
        let onlyUs = 0, onlyOr = 0, both = 0;
        const first: number[] = [];
        if (ok) for (let i = 0; i < tStaff.count; i++) { const a = !!t.keep[i], b = okOf(i); if (a && b) both++; else if (a) onlyUs++; else if (b) onlyOr++; if (a !== b && first.length < 6) first.push(a ? i : -i); }
        (globalThis as { __trimReplayOut?: unknown }).__trimReplayOut = { kept: t.kept, onlyUs, onlyOr, both, first };
      }
      const e = trim2(new Set([eng]));
      let fe = 0, fo = 0;
      for (let i = 0; i < tStaff.count; i++) { const o = tStaff.offset + i * staffSize; if (e.keep[i] && clubAt(o) === -1 && playerAt.has(S.i32(o + PLAYER_REF))) { if (S.i32(o + 26) === eng) fe++; else fo++; } }
      console.log(`0x524d70 (størrelse 2), England valgt: ${e.kept} beholdt (originalen 8.729), klubløse spillere ${fe} engelske + ${fo} andre (originalen 63 + 28), uden lande ${none.kept}`);
    }
  } else if (opts.cmMem && mem) {
    // Maximum: trimMemory for alle personer; reserveposterne 0x52638a er 1 % af de beholdte (0x524de1: 0,01 ved argumentet ≠ 1/2)
    const nat0: Record<number, number> = {};
    const kx: Record<number, Record<number, number>> = {};
    cmTrim = { k0: 0, kn: {}, nat0, pct: 0.01, kx };
    const playable = new Set(clubs.map((c) => nationIdx.get(rawClubs.find((r) => r.id === c[0])?.nation ?? -1)).filter((x): x is number => x !== undefined));
    for (const x of playable) { cmTrim.kn[x] = 0; kx[x] = {}; }
    for (let i = 0; i < tStaff.count; i++) {
      const o = tStaff.offset + i * staffSize;
      if (o + staffSize > files['staff.dat'].byteLength) break;
      const m = mem(o);
      if (m === 0) continue;
      // reserveposternes nationalitet (0x526402): de beholdtes (de 16 menneskeposter er ikke i staff.dat)
      const pn = nationIdx.get(S.i32(o + 26));
      if (m === 1) {
        cmTrim.k0++;
        if (pn !== undefined) nat0[pn] = (nat0[pn] ?? 0) + 1;
      } else for (const x of m) if (cmTrim.kn[x] !== undefined) { cmTrim.kn[x]++; if (pn !== undefined) kx[x][pn] = (kx[x][pn] ?? 0) + 1; }
      // klubløse spillere: kun de lande, der kan vælges (en liga i spillet) – uden et af dem kan han aldrig komme i hukommelsen
      if (clubAt(o) === -1 && playerAt.has(S.i32(o + PLAYER_REF))) {
        const sel = m === 1 ? 1 : m.filter((x) => playable.has(x));
        if (sel === 1 || sel.length) freeTf.set(S.i32(o), sel);
      }
    }
    if (process.env.CM_TRIM_CHECK) {
      const eng = nationIdx.get([...natName.entries()].find(([, v]) => v === 'England')![0])!;
      let fe = 0, fo = 0, fa = 0;
      for (const [, m] of freeTf) { if (m === 1) fa++; else if (m.includes(eng)) { fe++; } else fo++; }
      console.log(`0x524d70 (Maximum): uden lande ${cmTrim.k0} beholdt, England valgt +${cmTrim.kn[eng]}; klubløse spillere: ${fa} altid, ${fe} via England, ${fo} via andre lande`);
    }
  }

  /** 0x5267c0 database_trim_club_table (efter 0x524d70; `size12` = databasestørrelse 1/2, Maximum ikke): hvilke klubber originalen har i
   *  hukommelsen ved et nyt spil. Pr. klub (club.dat-id): 1 = altid, ellers de nationer (world-indeks), hvis valg beholder den. Reglerne:
   *  (a) landet valgt (+0x11c) – undtagen engelske klubber med omdømme +0x80 ≤ 500 ved størrelse 1/2 (0x526df0–0x526e1c);
   *  (b) pr. land en liste (0x5269ea–0x526bc9, tabellens rækkefølge inkl. landsholdene i nat_club.dat): op til 20 (størrelse 2: 15) efter
   *      omdømme (fuld liste → erstat den første laveste, når strengt højere); ved størrelse 2 for et ikke-valgt land uden for de 15
   *      nøglelande (England, Italien, … 0x526a14–0x526a94) kun de første 5 i tabellen;
   *  (c) en beholdt persons klub +0x39 eller landshold +0x24 (0x526c53), (d) klub_comp_history +10/+14/+18 (0x526c95) – kun posterne, 0x539ae0
   *  har beholdt (internationale turneringer altid, ellers turneringens land valgt),
   *  (e) kun Maximum: staff_history +10, når personen er beholdt og hans nationalitet er valgt (0x526cfd – klubbens eget land er (a)),
   *  (f) originalens navngivne klubber (0x60ba80, cmSpecialClubs.ts) altid. Landsholdene (de sidste 2 × antal lande i tabellen, 0x526dcc) er
   *  ikke klubber i world-filen. */
  let clubMem: Record<number, 1 | number[]> | undefined;
  let clubMemNoNat: Record<number, 1 | number[]> | undefined;
  if (opts.cmMem && cmTrim) {
    const size12 = cmTrim.pct === 0.02;
    const KEY = new Set(['England', 'Italy', 'Germany', 'Spain', 'France', 'Norway', 'Brazil', 'Argentina', 'Denmark', 'Belgium', 'Holland', 'Japan', 'Portugal', 'Scotland', 'Sweden']);
    const engId = [...natName.entries()].find(([, v]) => v === 'England')?.[0];
    const acc = new Map<number, true | Set<number>>();
    const add = (club: number, nat: number | true) => {
      const cur = acc.get(club);
      if (cur === true) return;
      if (nat === true) { acc.set(club, true); return; }
      (cur ?? acc.set(club, new Set()).get(club) as Set<number>).add(nat);
    };
    // tabellen: club.dat + nat_club.dat (landsholdene står sidst og har land +0x53 som klubberne)
    const table: { id: number; nation: number; rep: number }[] = rawClubs.map((c) => ({ id: c.id, nation: c.nation, rep: c.rep }));
    // (11/12) indlæseren 0x528540 (@0x52d82c–0x52d884, før 0x524d70/0x5267c0) giver tabellens sidste [0xae2350] poster (det andet sæt landshold)
    // omdømmet = A-holdets (0x53b3d0(+0x53) = post nc − 2·antal lande + nationens id) / 2 (cdq/sub/sar = trunkeret). Før læste vi filens +0x80
    // (fx Norges 27136): det andet hold fyldte en plads på landets liste (b), så Molde FK manglede (oraklet 14/7-01: 205 af 213 = A/2, de 8
    // nedlagte lande uden A-omdømme har senere andre tal). Ved Maximum (listen på 20) det samme.
    if (files['nat_club.dat']) {
      const NC = new Reader(files['nat_club.dat']), nat0 = table.length, nNat = Math.floor(files['nat_club.dat'].byteLength / 581 / 2);
      for (let o = 0; o + 581 <= files['nat_club.dat'].byteLength; o += 581) table.push({ id: NC.i32(o), nation: NC.i32(o + 83), rep: NC.i16(o + 128) });
      for (let k = nat0 + nNat; k < table.length; k++) { const n = table[k].nation; if (n >= 0 && n < nNat) table[k].rep = Math.trunc(table[nat0 + n].rep / 2); }
    }
    // (a)
    for (const c of rawClubs) { const x = nationIdx.get(c.nation); if (x !== undefined && !(size12 && c.nation === engId && c.rep <= 500)) add(c.id, x); }
    // (b) – for et valgt land er klubberne med i forvejen (a), kun Englands under 501 kan afhænge af listen (nøgleland: listen er ens)
    const lists = new Map<number, { l: { id: number; rep: number }[]; min: number; first5: boolean }>();
    for (const c of table) {
      if (c.nation < 0) continue;
      let L = lists.get(c.nation);
      if (!L) lists.set(c.nation, (L = { l: [], min: 0, first5: size12 && !KEY.has(natName.get(c.nation) ?? '') }));
      if (L.first5 && L.l.length > 4) continue;
      const N2 = size12 ? 15 : 20;
      if (L.l.length < N2) {
        L.l.push(c);
        if (L.l.length === 1 || c.rep < L.l[L.min].rep) L.min = L.l.length - 1;
      } else if (c.rep > L.l[L.min].rep) {
        L.l[L.min] = c;
        L.min = 0;
        for (let k = 0; k < L.l.length; k++) if (L.l[k].rep < L.l[L.min].rep) L.min = k;
      }
    }
    for (const L of lists.values()) for (const c of L.l) add(c.id, true);
    // (c) de beholdte personer (størrelse 2: clubTc; Maximum: mem)
    const memOf = (i: number, o: number): 0 | 1 | number[] => (size12 || !mem ? clubTc[i] ?? 0 : mem(o));
    const memIdx = new Map<number, number>();
    for (let i = 0; i < tStaff.count; i++) {
      const o = tStaff.offset + i * staffSize;
      if (o + staffSize > files['staff.dat'].byteLength) break;
      memIdx.set(S.i32(o), i);
      const m = memOf(i, o);
      if (!m) continue;
      // (11/12) +0x39 er nulstillet for en klub uden land (0x52d23c, før trimmet – clubNatOk): fx Ricky Otto/Bloxwich Town er klubløs i oraklet,
      // og klubben er ikke i tabellen
      for (const club of [clubNatOk.get(S.i32(o + 57)) === false ? -1 : S.i32(o + 57), S.i32(o + 0x24)]) {
        if (club < 0) continue;
        if (m === 1) add(club, true); else for (const x of m) add(club, x);
      }
    }
    // (d)
    if (files['club_comp_history.dat']) {
      const H = new Reader(files['club_comp_history.dat']);
      // (24/11) 0x539ae0 (kaldt før 0x524d70/0x5267c0) har allerede fjernet posterne, hvis turnering (+4) mangler eller hører til et ikke-valgt land
      // (turneringens land +0x5d med +0x11c = 0) – kun de internationale turneringers poster (intet land) gælder altid. Før talte alle poster,
      // så fx Sveriges og Belgiens lavere klubber med en gammel divisionstitel var med uden landet (oraklet 14/7-01, England valgt)
      for (let o = 0; o + 26 <= files['club_comp_history.dat'].byteLength; o += 26) {
        const comp = comps.get(H.i32(o + 4));
        if (!comp) continue;
        const nat: number | true | undefined = comp.nation < 0 ? true : nationIdx.get(comp.nation);
        if (nat === undefined) continue;
        for (const k of [10, 14, 18]) { const c = H.i32(o + k); if (c >= 0 && c < table.length) add(c, nat); }
      }
    }
    // (e)
    if (!size12 && files['staff_history.dat']) {
      const H = new DataView(files['staff_history.dat']);
      for (let o = 0; o + 17 <= files['staff_history.dat'].byteLength; o += 17) {
        const i = memIdx.get(H.getInt32(o + 4, true)), club = H.getInt32(o + 10, true);
        if (i === undefined || club < 0) continue;
        const so = tStaff.offset + i * staffSize, m = memOf(i, so), x = nationIdx.get(S.i32(so + 26));
        if (x !== undefined && (m === 1 || (Array.isArray(m) && m.includes(x)))) add(club, x);
      }
    }
    // (f) (24/11) originalens navngivne klubber (0x6146b0: navnet stricmp en af exe'ens klubnavne – River Plate, Argentino de Rosario, Real Madrid B
    // …): 0x60ba80 beholder dem altid (0x526d94), før alle andre regler. Før manglede fx Argentinas, Spaniens og Tysklands B-hold og lavere klubber
    const fold = (s: string) => s.replace(/[A-Z]/g, (ch) => ch.toLowerCase());
    const special = new Set(CM_SPECIAL_CLUBS.map(fold));
    for (const c of rawClubs) if (special.has(fold(c.name))) add(c.id, true);
    clubMem = {};
    for (const c of rawClubs) { const v = acc.get(c.id); if (v && nationIdx.has(c.nation)) clubMem[c.id] = v === true ? 1 : [...v].sort((a, b) => a - b); }
    // (11/12) klubberne uden land (+0x53 = −2/−1109) er også i 0x5267c0's tabel: oraklet 14/7-01 (England valgt) har 25 af dem i [0xae23b4] –
    // 22 via (d) (FA Cup-/divisionsvindere som Royal Engineers/The Wednesday, Asiens/Afrikas/CONCACAF's turneringer: Yomiuri, Stella Abidjan …),
    // 3 via (f) (MLS All Stars East/West, C.P. Mérida). De er ikke i world.clubs; før manglede de i nummereringen (scripts/mem-clubs-check.ts)
    clubMemNoNat = {};
    for (const c of rawClubs) { const v = acc.get(c.id); if (v && !nationIdx.has(c.nation)) clubMemNoNat[c.id] = v === true ? 1 : [...v].sort((a, b) => a - b); }
  }

  // spillere
  const fields = ['id', 'first', 'last', 'dob', 'nation', 'club', 'pos', 'foot', 'height', 'value', 'maxValue', 'caps', 'intGoals', 'contract', 'apps', 'minutes', 'goals', 'assists', 'yellows', 'reds', 'number', 'wage'];
  const players: WorldData['players'] = [];
  const ratings: Record<number, CMRatings> = {};
  const pName = names; void pName;
  for (let i = 0; i < tStaff.count; i++) {
    const o = tStaff.offset + i * staffSize;
    if (o + staffSize > files['staff.dat'].byteLength) break;
    const pRef = S.i32(o + PLAYER_REF);
    const po = playerAt.get(pRef);
    if (pRef < 0 || po === undefined) continue;
    const id = S.i32(o);
    // nogle spillere (fx Cherno Samba i 3.9.60) har kun fødselsåret (byte 24) – datoens år står som 1900
    let dob = S.date(o + 16);
    // kun fødselsåret: originalen trækker dag og måned ved indlæsningen (cmRandomDob – før brugte vi datoens dag i året, så de 6.733
    // spillere af den slags i 3.9.60 alle var født 1. februar; originalen viste fx Stuart Edwards født 11.11.83)
    // (den originale database) originalens kontrol 0x536804 (cmDobRedateYear): uden dato eller under 14/over 50 år → ny dato; uden fødselsår
    // 1980 (1967 med ikke-spillerpost) – før sprang vi dem over (fx Oxfords otte unge født "1980" i originalen, Bury's Michael Nelson)
    const redateYear = opts.cmMem
      ? cmDobRedateYear(S.i16(o + 16), S.i16(o + 18), S.i16(o + 24), NON_REF >= 0 && nonAt.has(S.i32(o + NON_REF)))
      : !dob && S.i16(o + 24) > 1900 && S.i16(o + 24) < 2100 ? S.i16(o + 24) : undefined;
    const rdob = redateYear !== undefined;
    if (rdob) dob = cmRandomDob(redateYear, hashRand(`dob${id}`));
    const nation = nationIdx.get(S.i32(o + 26));
    let club = clubAt(o);
    // (den originale database) originalens klubløse ved spilstarten (0x524d70 – CMRatings.tf)
    const tf = club === -1 ? freeTf.get(id) : undefined;
    if (!dob || nation === undefined) continue;
    if (!inGame.has(club)) club = 0;
    const get = (f: PField) => S.i8(po + 15 + PF.indexOf(f));
    const ca = Math.max(1, S.i16(po + 5));
    // spillere uden for de importerede ligaer kommer kun med som fri agenter, hvis de er gode nok (eller originalen har dem som klubløse)
    if (!club && ca < 120 && tf === undefined) continue;
    let pa = S.i16(po + 7);
    const rawPa = pa;
    const age = 2001 - Number(dob.slice(0, 4));
    // negativ PA = tilfældig potentiale i originalen: et deterministisk skøn ud fra alder
    if (pa <= 0 || pa < ca) pa = Math.min(200, ca + Math.round(((hashStr(String(id)) % 1000) / 1000) * Math.max(5, (24 - age) * 6)));
    // databasens egen PA, når den ikke er brugbar som den står (negativ, 0 eller under CA) – newgame.ts kører originalens regler
    const paRaw = pa !== rawPa ? rawPa : undefined;
    // 0 betyder "ikke sat" i originaldatabasen (spillet finder selv på en værdi) – markeres med 0,
    // så spillet ved start bruger en rolleprofil ud fra position og CA i stedet
    const attrs = MAP.map(([, src, f]) => {
      if (src === 'S') { const v = S.i8(o + STAFF_ATTR_OFS[f]); return v > 0 ? Math.min(20, v) : 0; }
      const raw = get(f as PField);
      // uden for 1-20 = mangler (originalen udfylder dem ved spilstart)
      if (raw < 1 || raw > 20) return 0;
      // alle egenskaber gemmes som i databasen (1-20); de 18 interne regnes om ved nyt spil (playerInit.ts
      // shownFromStored – originalens kæde med afbalanceringen sub_538ec0/sub_538bc0)
      return raw;
    });
    // positionerne, siderne og Free Role som i databasen – 0 = ikke sat (dq-03: originalens spillerpost +0xf..+0x1a har 0'erne fra databasen; kun
    // sub_535a80's reparation 0x536f01 sætter 1'ere, og skabelonen 0x537640 regner 0 som ugyldig). Før blev 0 klemt til 1.
    const pos = ['Goalkeeper', 'Sweeper', 'Defender', 'DefensiveMidfielder', 'Midfielder', 'AttackingMidfielder', 'Attacker', 'WingBack'].map((f) => Math.max(0, Math.min(20, get(f as PField))));
    const side = [get('LeftSide'), get('Central'), get('RightSide')].map((v) => Math.max(0, Math.min(20, v)));
    const lf = get('LeftFoot'), rf = get('RightFoot');
    const foot = lf >= 15 && rf >= 15 ? 'B' : lf > rf ? 'L' : 'R';
    const firstName = first[S.i32(o + 4)] ?? '', lastName = second[S.i32(o + 8)] ?? '', commonName = S.i32(o + 12) >= 0 ? common[S.i32(o + 12)] ?? '' : '';
    const contract = S.date(o + 70);
    // 2001-værdier i pund → euro i nutidens prisniveau (×1,6 for valuta, ×2 for fodboldinflation)
    const value = Math.max(0, S.i32(o + 82)) * 3.2;
    players.push([
      id, commonName ? '' : firstName, commonName || lastName || firstName, dob, nation, club, subPos(pos, side), foot, 0,
      Math.round(value), Math.round(value), S.u8(o + 34), S.u8(o + 35), contract ? (opts.cmMem ? contract : `${contract.slice(0, 4)}-06-30`) : '', 0, 0, 0, 0, 0, 0,
      // trøjenummeret (byte 4 i spillerposten, 0 = intet)
      Math.max(0, Math.min(99, S.i8(po + 4))),
      // ugentlig løn i pund (staff.dat 78)
      Math.max(0, S.i32(o + 78)),
    ]);
    const rep: [number, number, number] = [S.i16(po + 9), S.i16(po + 11), S.i16(po + 13)];
    const feet: [number, number] = [Math.max(0, Math.min(20, lf)), Math.max(0, Math.min(20, rf))];
    const fr = Math.max(0, Math.min(20, get('FreeRole')));
    // 0x52d2d1 (som stabens [13]): klubløs, uden landshold, med ikke-spillerpost og ankomst før 1998 → 1/9-1997
    const c0 = S.i32(o + 57), np0 = NON_REF >= 0 && nonAt.has(S.i32(o + NON_REF));
    const reset52d = np0 && (c0 < 0 || (clubNatOk.has(c0) && !clubNatOk.get(c0))) && S.i32(o + 0x24) < 0 && (S.i16(o + 64) & 0xffff) < 1998;
    const n2 = nationIdx.get(S.i32(o + 30)), joined = reset52d ? '1997-09-01' : S.date(o + 62);
    // databasens CA under 1 (ikke sat) for en klubspiller: caRaw – originalens 0x536c72 (sub_535a80, CA uden for 1..200) finder på en (newgame.ts
    // missingCA); oraklet 14/7-01: 338 med CA 1 i hukommelsen mod vores 1.228, da den blev klemt til 1 (de klubløse har ca 0 – tf)
    const caRaw = S.i16(po + 5) < 1 && tf === undefined && opts.cmMem ? S.i16(po + 5) : undefined;
    ratings[id] = { ca: tf !== undefined && S.i16(po + 5) < 1 ? 0 : ca, pa, attrs, pos, side, ...(paRaw !== undefined ? { paRaw } : {}), ...(caRaw !== undefined ? { caRaw } : {}), rep, feet, ...(fr !== 1 ? { fr } : {}),
      ...(rdob ? { rd: 1 as const } : {}), ...(n2 !== undefined && n2 !== nation ? { n2 } : {}), ...(joined ? { j: joined } : {}), ...(histLang.has(id) ? { lg: histLang.get(id) } : {}),
      ...(opts.cmMem && !club ? { tf: tf ?? 0 } : {}), ...(club && (mem && !dbSize2 ? mem(o) === 1 : clubTc[i] === 1) ? { tm: 1 as const } : {}),
      ...(opts.cmMem && club && cmTrim ? { tc: dbSize2 || !mem ? clubTc[i] ?? 0 : mem(o) } : {}) };
  }

  // dommere (officials.dat, 43 bytes pr. post – alle poster i filens rækkefølge, som originalens officials-manager 0x79bf60 læser dem):
  // [0 fornavn, 1 efternavn, 2 nationsindeks (+0x16; −1 = intet), 3 +0x25 Discipline, 4 +0x27, 5 +0x1a (i32), 6 +0xc fødselsdag (dag i året),
  //  7 +0xe fødselsår, 8 +0x1e, 9 +0x20, 10 +0x22 (i16), 11 +0x24, 12 +0x26, 13 +0x28, 14 +0x29, 15 +0x2a (s8)]. Uden nation: fornavnets/efternavnets
  // land (navnepost +0x37 – 0x79caa0 0x79cac2), ellers −1 (spilstarten trækker et tilfældigt land).
  const officials: NonNullable<CMWorld['officials']> = [];
  if (files['officials.dat']) {
    const O = new DataView(files['officials.dat']);
    const nameNat = (file: string) => { const m = new Map<number, number>(); const D = new DataView(files[file]);
      for (let o = 0; o + 60 <= files[file].byteLength; o += 60) m.set(D.getInt32(o + 51, true), D.getInt32(o + 0x37, true)); return m; };
    let fNat: Map<number, number> | null = null, sNat: Map<number, number> | null = null;
    for (let o = 0; o + 43 <= files['officials.dat'].byteLength; o += 43) {
      let nat = nationIdx.get(O.getInt32(o + 0x16, true)) ?? -1;
      if (nat < 0) {
        fNat ??= nameNat('first_names.dat'); sNat ??= nameNat('second_names.dat');
        const a = fNat.get(O.getInt32(o + 4, true)) ?? -1, b = sNat.get(O.getInt32(o + 8, true)) ?? -1;
        nat = (a >= 0 ? nationIdx.get(a) : b >= 0 ? nationIdx.get(b) : undefined) ?? -1;
      }
      officials.push([first[O.getInt32(o + 4, true)] ?? '', second[O.getInt32(o + 8, true)] ?? '', nat, O.getInt8(o + 0x25), O.getInt8(o + 0x27),
        O.getInt32(o + 0x1a, true), O.getInt16(o + 0xc, true), O.getInt16(o + 0xe, true), O.getInt16(o + 0x1e, true), O.getInt16(o + 0x20, true),
        O.getInt16(o + 0x22, true), O.getInt8(o + 0x24), O.getInt8(o + 0x26), O.getInt8(o + 0x28), O.getInt8(o + 0x29), O.getInt8(o + 0x2a)]);
    }
  }

  // databasens spillende trænere (job 15) pr. klub, også dem uden for spillet/hukommelsen: 0x527240 tæller deres trænerplads +0x19f (oraklet
  // 14/7-01: Bromsgrove Rovers' Robert Hopkins og Ossett Towns Peter Swan er ikke i hukommelsen, men klubberne får ingen genereret træner)
  const coach15: Record<number, number> = {};
  { const SV = new DataView(files['staff.dat']);
    for (let i = 0; i < tStaff.count; i++) { const o = tStaff.offset + i * staffSize; if (o + staffSize > files['staff.dat'].byteLength) break;
      if (SV.getUint8(o + 61) === 15) { const c = SV.getInt32(o + 57, true); if (c >= 0) coach15[c] = (coach15[c] ?? 0) + 1; } } }
  // 0x539c60/0x53a1b0's navnetabeller: first/second_names.dat i filens rækkefølge (= hukommelsens [0xae23f0]/[0xae23f4]) og pr. land start/antal
  // ([0xae2338], 0x539862-0x539a03): en række (run) af poster med samme land skrives først, når landet skifter (0x5398b2/0x539984) – filens
  // SIDSTE række får derfor intet indeks (exe-fejl, Bosman item 305 – 3.9.60: Myanmars ene navn; 3.9.65/3.9.68: land 56's sidste 1-4 navne).
  // Poster uden gyldigt land springes over uden at bryde rækken; et land med flere rækker beholder den sidst skrevne.
  const nameTab = (file: string): [string, number[], number[]] => {
    const rd = new Reader(files[file]); const ns: string[] = [], cs: number[] = [], per: number[] = [];
    const n = Math.floor(files[file].byteLength / 60);
    let cur = -1, runStart = 0, runCnt = 0;
    for (let i = 0; i < n; i++) {
      const o = 60 * i; ns.push(rd.str(o, 51)); cs.push(rd.i8(o + 59));
      const nat = nationIdx.get(rd.i32(o + 55)) ?? -1;
      if (nat < 0) continue;
      if (nat === cur) { runCnt++; continue; }
      if (cur >= 0) { per[2 * cur] = runStart; per[2 * cur + 1] = runCnt; }
      cur = nat; runStart = i; runCnt = 1;
    }
    for (let i = 0; i < per.length; i++) per[i] ??= 0;
    return [ns.join('|'), cs, per];
  };
  const names539 = { first: nameTab('first_names.dat'), second: nameTab('second_names.dat') };

  // navnepuljer til regens (pr. nation)
  const pool: Record<string, [string[], string[]]> = {};
  const fi = fields.indexOf('first'), la = fields.indexOf('last'), na = fields.indexOf('nation');
  const counts = new Map<number, [Map<string, number>, Map<string, number>]>();
  for (const r of players) {
    const n = r[na] as number;
    if (!counts.has(n)) counts.set(n, [new Map(), new Map()]);
    const [fc, lc] = counts.get(n)!;
    if (r[fi]) fc.set(r[fi] as string, (fc.get(r[fi] as string) ?? 0) + 1);
    lc.set(r[la] as string, (lc.get(r[la] as string) ?? 0) + 1);
  }
  for (const [n, [fc, lc]] of counts) {
    if (lc.size < 15) continue;
    const top = (m: Map<string, number>, k: number) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, k).map(([s]) => s);
    pool[String(n)] = [top(fc, 250), top(lc, 400)];
  }

  // (forholdene) præferencerne +97..+144 for de personer, der kommer med (spillere og stab) – kun den originale udgaves 157-bytes post
  // (senere udgaver og fællesskabets rettelser: 110 bytes + en præferencetabel à 52 bytes (+0 id, +4..+51 de 12) – referencen findes som spillerens)
  const prefs: Record<number, number[]> = {};
  const tPref = staffTables.find((_, i) => i > 0 && sizes[i] === 52);
  const prefAt = new Map<number, number>();
  if (tPref) for (let k = 0; k < tPref.count; k++) prefAt.set(S.i32(tPref.offset + k * 52), tPref.offset + k * 52 + 4);
  let PREF_REF = -1;
  if (staffSize < 145 && tPref) {
    let bestP = 0;
    for (const off of candidateOffsets) {
      if (off === PLAYER_REF || off === NON_REF) continue;
      const seen = new Set<number>();
      for (let k = 0; k < probe; k++) { const v = S.i32(tStaff.offset + k * staffSize + off); if (prefAt.has(v)) seen.add(v); }   // (præferencepostens id = personens)
      if (seen.size > bestP) { bestP = seen.size; PREF_REF = off; }
    }
    if (bestP < probe * 0.05) PREF_REF = -1;
  }
  if (staffSize >= 145 || PREF_REF >= 0) {
    // 0x524d70/0x5267c0: præferenceposten følger hver person i hukommelsen – også ikke-spillerne uden for spillets stab (staffX: stab ved
    // skjulte klubber, ledige …), fx Dick Shakespeare (UCD) og Jimmy Rimmer (oraklets 0x844780 @0x8451d6)
    const keep = new Set<number>([...players.map((p) => p[0] as number), ...staff.map((x) => x[9]), ...staffX.map((x) => x[9])]);
    for (let i = 0; i < tStaff.count; i++) {
      const o = tStaff.offset + i * staffSize;
      if (o + staffSize > files['staff.dat'].byteLength) break;
      const id = S.i32(o);
      if (!keep.has(id)) continue;
      const at = staffSize >= 145 ? o + 97 : prefAt.get(S.i32(o + PREF_REF));
      if (at === undefined) continue;
      const v = Array.from({ length: 12 }, (_, k) => { const x = S.i32(at + 4 * k); return x > 0 ? x : 0; });
      if (v.some(Boolean)) prefs[id] = v;
    }
  }
  const clubPrefs = Object.fromEntries(rawClubs.filter((c) => clubRep[c.id] !== undefined && c.prefs.some((x) => x > 0)).map((c) => [c.id, c.prefs.map((x) => (x > 0 ? x : 0))]));
  // (økonomien, cmFinance.ts) formanden: personpost +0x57/+0x59 og ikke-spillerposten +0x0f (Business) / +0x20
  const chairOf = new Map<number, number[]>(), chairPrefOf = new Map<number, number[]>();
  {
    const want = new Set(rawClubs.filter((c) => inGame.has(c.id) && c.chairman > 0).map((c) => c.chairman));
    for (let i = 0; i < tStaff.count && want.size; i++) {
      const o = tStaff.offset + i * staffSize;
      if (o + staffSize > files['staff.dat'].byteLength) break;
      const sid = S.i32(o);
      if (!want.has(sid)) continue;
      want.delete(sid);
      const np = NON_REF >= 0 ? nonAt.get(S.i32(o + NON_REF)) : undefined;
      if (np === undefined) continue;
      const raw = [S.i16(np + 4), S.i16(np + 6)];
      for (let k = 0x0e; k <= 0x22; k++) raw.push(S.u8(np + k));
      raw.push(S.u8(o + 61), S.u8(np + 0x43), nationIdx.get(S.i32(o + 26)) ?? -1, S.i8(o + 0x57), S.i8(o + 0x59));
      chairOf.set(sid, raw);
      // (bestyrelsen) formandens præferencepost +97..+144 (0x547810/0x547840: yndlings-/uvenpersonerne i 0x697c40 §15 og 0x69d1b0)
      const at = staffSize >= 145 ? o + 97 : PREF_REF >= 0 ? prefAt.get(S.i32(o + PREF_REF)) : undefined;
      if (at !== undefined) { const v = Array.from({ length: 12 }, (_, k) => { const x = S.i32(at + 4 * k); return x > 0 ? x : 0; }); if (v.some(Boolean)) chairPrefOf.set(sid, v); }
    }
  }
  const lowerDiv = [...comps.entries()].find(([, c]) => c.name === 'A Lower Division')?.[0] ?? -1;
  const confDiv = [...comps.entries()].find(([, c]) => c.name === 'English Conference')?.[0] ?? -1;
  const finClubs = rawClubs.filter((c) => clubRep[c.id] !== undefined && inGame.has(c.id));
  const fin = Object.fromEntries(finClubs.map((c) => {
    const sf = stadiumFlags.get(c.stadium) ?? [0, 0];
    return [c.id, [c.division, c.plc, sf[0], sf[1]]];
  })) as Record<number, [number, number, number, number]>;
  const chair = Object.fromEntries(finClubs.filter((c) => chairOf.has(c.chairman)).map((c) => [c.id, chairOf.get(c.chairman)!])) as Record<number, number[]>;
  const chairPrefs = Object.fromEntries(finClubs.filter((c) => chairPrefOf.has(c.chairman)).map((c) => [c.id, chairPrefOf.get(c.chairman)!])) as Record<number, number[]>;

  // 0x540a50's lande (cmBTeam.ts B_NATIONS) – kun dér kan en klub have et B-hold
  const B_SQ = new Set(['Spain', 'Germany', 'Portugal']);
  const plIds = new Set(players.map((r) => r[0] as number));
  return {
    kind: 'cm0102', version: 1, attrScale: 'stored', source: 'Championship Manager 01/02 (brugerens egen installation)', season: 2001,
    nations, leagues, clubs, playerFields: fields, players, names: pool, ratings, clubRep, clubColors, clubFinance, valueClub,
    cmRaw: { names539, coach15, hist: [...staff, ...staffX].map((r) => r[9]).filter((id) => histLang.has(id)),
      slots: Object.fromEntries(rawClubs.filter((c) => inGame.has(c.id) && c.slots.some((x) => x >= 0)).map((c) => [c.id, c.slots])),
      squadOrd: Object.fromEntries(rawClubs.filter((c) => inGame.has(c.id) && B_SQ.has(natName.get(c.nation) ?? ''))
        .map((c) => [c.id, c.squad.filter((x) => x >= 0 && plIds.has(x))] as const).filter(([, l]) => l.length)),
      clubRep: Object.fromEntries(rawClubs.filter((c) => clubRep[c.id] !== undefined).map((c) => [c.id, c.rep])), nationRep: [...nationIdx.keys()].map((id) => nationVal.get(id)![1]),
      clubStat: Object.fromEntries(rawClubs.filter((c) => clubRep[c.id] !== undefined && inGame.has(c.id)).map((c) => [c.id, [c.status, c.minAtt, c.lastDiv, c.lastPos]])),
      compRep: Object.fromEntries([...[...comps.entries()].map(([id, c]) => [id, c.rep] as [number, number]), ...natCompRep]),
      crowd: Object.fromEntries(rawClubs.filter((c) => clubRep[c.id] !== undefined && inGame.has(c.id)).map((c) => {
        const st = stadiumRaw.get(c.stadium);
        return [c.id, [c.avgAtt, c.minAtt, c.maxAtt, st ? c.stadium : -1, st ? st[0] : -1, st ? st[1] : -1, ...c.rivals.map((r) => (r >= 0 ? r : -1))] as [number, number, number, number, number, number, number, number, number]];
      })),
      ...(cities ? { cities } : {}),
      ...(cityName.length ? { cityNames: Object.fromEntries([...new Set(rawClubs.filter((c) => clubRep[c.id] !== undefined && inGame.has(c.id)).map((c) => stadiumRaw.get(c.stadium)?.[0] ?? -1))].filter((i) => i >= 0 && cityName[i]).map((i) => [i, cityName[i]])) } : {}),
      // (14/12) 0x5ab3c0: stadionbyens land (city.dat +0x1f → nationsindeks) for de byer, som spillende klubbers stadioner ligger i
      ...(cityNatId.length ? { cityNat: Object.fromEntries([...new Set(rawClubs.filter((c) => clubRep[c.id] !== undefined && inGame.has(c.id)).map((c) => stadiumRaw.get(c.stadium)?.[0] ?? -1))].filter((i) => i >= 0 && nationIdx.has(cityNatId[i] ?? -1)).map((i) => [i, nationIdx.get(cityNatId[i])!])) } : {}),
      seats: Object.fromEntries([...new Set(rawClubs.filter((c) => clubRep[c.id] !== undefined && inGame.has(c.id) && stadiumRaw.has(c.stadium)).map((c) => c.stadium))]
        .filter((id) => stadiumSeats.has(id)).map((id) => [id, stadiumSeats.get(id)!])),
      stadNear: Object.fromEntries([...new Set(rawClubs.filter((c) => clubRep[c.id] !== undefined && inGame.has(c.id) && stadiumRaw.has(c.stadium)).map((c) => c.stadium))]
        .filter((id) => stadiumRaw.has(stadiumNear.get(id) ?? -1)).map((id) => [id, stadiumNear.get(id)!])),
      nation7e: [...nationIdx.keys()].map((id) => nationVal.get(id)![0]),
      nation85: [...nationIdx.keys()].map((id) => nationVal.get(id)![2]),
      nation76, nation7f,
      fin, chair, chairBoard, ...(Object.keys(chairName).length ? { chairName } : {}), ...(Object.keys(chairId).length ? { chairId } : {}), ...(Object.keys(chairPrefs).length ? { chairPrefs } : {}), nationBoard, lowerDiv, ...(confDiv >= 0 ? { confDiv } : {}), nationCont, europe, ...(clubMem ? { clubMem } : {}), ...(clubMemNoNat && Object.keys(clubMemNoNat).length ? { clubMemNoNat } : {}), ...(city33.length ? { city33 } : {}), ...(Object.keys(prefs).length ? { prefs, clubPrefs } : {}) }, ...(officials.length ? { officials } : {}), ...(cmTrim ? { cmTrim } : {}), ...(Object.keys(compHist).length ? { compHist } : {}), ...(staff.length ? { staff } : {}), ...(staffX.length ? { staffX, clubNames: Object.fromEntries(rawClubs.filter((c) => nationIdx.has(c.nation)).map((c) => [c.id, [c.short || c.name, nationIdx.get(c.nation)!]])) } : {}), rules,
  };
}

export function subPos(pos: number[], side: number[]): string {
  if (pos[0] >= 15) return 'GK';
  const [L, C, R] = side;
  const wide = Math.max(L, R) >= 15 && C < 15 ? (L >= R ? 'L' : 'R') : '';
  const best = [2, 3, 4, 5, 6, 7].sort((a, b) => pos[b] - pos[a])[0];
  switch (best) {
    case 2: return wide ? `${wide}B` : 'CB';
    case 7: return wide === 'L' ? 'LB' : 'RB';
    case 3: return 'DM';
    case 4: return wide ? `${wide}M` : 'CM';
    case 5: return wide ? `${wide}W` : 'AM';
    default: return pos[5] >= 15 ? 'SS' : 'CF';
  }
}
