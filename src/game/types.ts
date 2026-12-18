import type { SquadStatus } from './squadStatus';
// Central datamodel for hele spillet. Alt i GameState skal kunne serialiseres (gemmes i IndexedDB).
import type { PressConf } from './press';
import type { SeasonScore } from './rating';

export type Lang = 'da' | 'en' | 'es' | 'fr' | 'de' | 'it' | 'pt' | 'tr' | 'sv' | 'nb';
export type Foot = 'R' | 'L' | 'B' | '';

/** Positioner som i CM 01/02 */
export const POSITIONS = ['GK', 'SW', 'D', 'DM', 'M', 'AM', 'ST', 'WB'] as const;
export type PosKey = (typeof POSITIONS)[number];
export const SIDES = ['L', 'C', 'R'] as const;
export type Side = (typeof SIDES)[number];

export type Role = 'GK' | 'CB' | 'FB' | 'DM' | 'CM' | 'WM' | 'AM' | 'W' | 'ST';

export interface Contract {
  wage: number; // ugeløn i €
  expires: string; // ISO-dato
  /** Fremtidig klub (Bosman/pre-contract) */
  futureClub?: number;
  futureWage?: number;
  futureExpires?: string;
  /** trupstatus fra kontrakttilbuddet (Set Role At Club) – den nye kontrakts +0x4f ved skiftet (sign_contract 0x4cf720) */
  futureRole?: import('./squadStatus').SquadStatus;
  /** Klausuler: frikøbsklausul (€), årlig lønstigning (%), bonus pr. kamp og pr. mål (€), lønnedgang ved nedrykning (%) */
  release?: number;
  wageRise?: number;
  appBonus?: number;
  goalBonus?: number;
  relegationCut?: number;
  /** lønstigning ved oprykning (%) og bonus pr. kamp uden indkasserede mål (kun når spilleren spiller) */
  promotionRise?: number;
  cleanSheetBonus?: number;
  /** deltidskontrakt (CM 01/02 Part Time) */
  partTime?: boolean;
  /** CM 01/02 (den originale database i ægte tilstand, 0x85e960): assistbonus (€, kontrakt +0x14) */
  cmAssistBonus?: number;
  /** CM 01/02 kontraktens klausuler +0x1c..+0x20 (1 = aktiv): Non Promotion, Minimum Fee, Non Playing, Relegation, Manager Job Release Clause */
  cmClauses?: number[];
  /** klausulens beløb (€, kontrakt +0x21 – fælles for klausulerne) */
  cmClauseFee?: number;
  /** originalens bonusser i pund (+0x10 mål, +0x14 assist, +0x18 clean sheet; −1 = ingen) – kampværdierne 0x6ec010 læser dem */
  cmBonusGbp?: [number, number, number];
  /** CONTRACT_MANAGER 0x4c7ac0 (cmContractManager.ts): kontraktens type +0x35 & 0x3f, når den ikke er 2 (1 = udløbet – spilleren bliver i klubben),
   *  +0x49 (sat fri/vil væk: fri transfer ved udløbet) og startdatoen +0x25 (aftalt start eller forlængelse; ellers ankomsten) */
  cmType?: number;
  cmB49?: number;
  cmStart?: string;
}

/** Klausuler i et kontrakttilbud */
/** CM 01/02 "Go on holiday": hvad assistenten gør imens */
export interface HolidaySettings { rejectAll?: boolean; rejectBelow?: boolean; noBuy?: boolean; onlyShortlist?: boolean; applyJobs?: boolean; useTactics?: boolean; useSelection?: boolean;
  /** HUMAN_MANAGER +0x9b28 (0x5feb60 ved bekræftelsen): managerens 11 + SB1–SB5 med pladsernes positionsmasker (cmHoliday.ts holidaySelection) */
  sel?: { id: number; pos: number }[] }

export interface ContractClauses {
  /** CM 01/02 Contract Type: deltid (klik på "Full Time") */
  partTime?: boolean;
  /** CM 01/02 Signing On Fee: engangsbeløb ved underskrift (betales med det samme, tæller som løn fordelt over kontrakten) */
  signOn?: number;
  release?: number;
  wageRise?: number;
  appBonus?: number;
  goalBonus?: number;
  relegationCut?: number;
  /** lønstigning ved oprykning (%) og bonus pr. kamp uden indkasserede mål (kun når spilleren spiller) */
  promotionRise?: number;
  cleanSheetBonus?: number;
  /** CM 01/02 (cmLogic): klausulbytes +0x1c..+0x20 fra spillerens krav 0x85fc50, som tilbuddet bærer videre (Offer Contract er en kopi af kravet);
   *  Minimum Fee (+0x1d) styres af `release` */
  cmClauses?: number[];
  /** +0x21 klausulbeløbet (€) til cmClauses */
  cmClauseFee?: number;
}

export interface SeasonStats {
  apps: number;
  subs: number;
  minutes: number;
  goals: number;
  assists: number;
  mom: number;
  yellows: number;
  reds: number;
  ratingSum: number;
  ratingCount: number;
  lgGoals: number;
  lgApps: number;
  /** ligaens assists, kampens spiller og karakterer (snit pr. turnering på spillerprofilen – mangler i ældre gemte spil) */
  lgAssists?: number;
  lgMom?: number;
  lgRatingSum?: number;
  lgRatingCount?: number;
  /** landskampe og -mål i denne sæson (spillerprofilens International-række – mangler i ældre gemte spil) */
  intApps?: number;
  intGoals?: number;
}

export interface PlayerMove {
  season: number;
  date: string;
  from: number;
  to: number;
  fee: number;
  loan?: boolean;
  /** Indgik i en byttehandel */
  swap?: boolean;
  /** Historikkens art 4 (0x8c9720 @0x8c9996): forkontrakt-skiftet ved kontraktens udløb (kontrakttilbud, sum 0, tidsnibble 3/4) – en fri transfer, ikke et køb */
  bosman?: boolean;
}

export interface CareerLine {
  season: number;
  club: number;
  apps: number;
  goals: number;
  assists: number;
  avg: number;
  minutes?: number;
  /** kampens spiller (Playing Career-kolonnen MoM) */
  mom?: number;
  /** På leje i klubben */
  loan?: boolean;
  /** hvordan han forlod klubben (originalens arkivpost 0x7c5fe0): beløbet (arg2; mangler = −1) og arten (+0x2a & 7: 1 lejens start/fri
   *  transfer, 2 bytte, 3 Bosman). Playing Career (0x7c3e40) viser mærket på rækken over – klubben, han kom til */
  fee?: number;
  kind?: 1 | 2 | 3;
}

export interface Injury {
  key: string;
  days: number;
  /** skadens oprindelige længde (dage) */
  total?: number;
}

export interface Player {
  /** den originale database: omdømmet fra spillerposten [hjemme, nuværende, verden] (0-200) – bruges af originalValue.ts */
  cmRep?: [number, number, number];
  /** originalens spillerdata til computerens holdudtagelse (cmPlayerData.ts; kun den originale database i ægte tilstand): omdømmet efter
   *  spilstartens udfyldning (sub_535a80, 1-200 – ×50 i hukommelsen), Free Role (+0x1a), kampstatistikken pr. kategori 1–6 (PlayerStats-
   *  posterne, 0x7c0d70), formens nibbles (+0x24..+0x26) og kontraktens tællere (+0x3d/+0x3e/+0x3f/+0x44/+0x45, 0x4ca6d0) */
  cmRepMem?: [number, number, number];
  /** originalens 18 INTERNE egenskaber (s8, −125..125) som i spillerposten i hukommelsen, i postens rækkefølge: +0x1e Anticipation,
   *  +0x23 Crossing, +0x24 Decisions, +0x26 Dribbling, +0x27 Finishing, +0x2a Handling, +0x2b Heading, +0x31 Long Shots, +0x32 Marking,
   *  +0x33 Off the Ball, +0x35 One on Ones, +0x37 Passing, +0x38 Penalties, +0x39 Positioning, +0x3a Reflexes, +0x3e Tackling,
   *  +0x41 Throw Ins, +0x43 Creativity (= playerInit.ts INTRINSIC_KEYS / CM_INT_OFFSETS). Vist = display(CA + 2·intern) (sub_544380; målmænd
   *  0,1·CA for Crossing/Creativity/Off the Ball). Sat ved spilstart (sub_535a80 → sub_538ec0/sub_538bc0, playerInit.ts shownFromStored) for den
   *  originale database; opdateret af træningen (cmTraining.ts). Udeladt = ukendt (motoren skønner af de viste). */
  cmInt?: number[];
  cmFree?: number;
  /** staff +0x5e bit 0 (0x4cbb60): 1 reserverne, 2 førsteholdet – skrevet af computerens trupplan 0x83cb40 (0x4cc0b0/0x4cc0f0, cmSquadPlanGame.ts).
   *  Originalens udtagelse udelukker ikke reserverne (Player.reserves er spillets egen); læses af kontraktens 0x4cb250 (cmPlayerData.ts) */
  cmPlace?: number;
  /** TRAINING_MANAGER-posten (6 bytes, cmTraining.ts): skemaet +0, ugen ved sidste opdatering +1, de fem træningseffekter (4 bit) +3/+4/+5 */
  cmTrain?: { s: number; w: number; b3: number; b4: number; b5: number };
  cmStats?: Record<number, number[]>;
  cmForm?: number;
  /** (gemte spil før 12/12) spillerens sprogposter – flyttes ved indlæsningen til GameState.cmLangTab (save.ts) */
  cmLang?: Record<number, number>;
  cmContract?: { b3d: number; b3e: number; b3f: number; b44: number; b45: number;
    /** +0x4e (bit 1 transferlistet, bit 2 lejelistet) og +0x4f (trupstatus i høj nibble) – computerens trupplan 0x83cb40 (cmSquadPlan.ts) */
    b4e?: number; b4f?: number };
  /** originalens konditionspost (Injury, 31 bytes pr. spiller – cmFitness.ts; kun den originale database i ægte tilstand) */
  cmFit?: import('./cmFitness').CmFit;
  /** staffState +0xb bit 0x10 (0x7a7eb0 ≠ 0): pensioneringen er meldt (cmRetire.ts – PLAYER_REGEN 0x7a59e0); uden for den originale database i
   *  ægte tilstand: en skade har sluttet karrieren (pensioneres ved sæsonslut) */
  cmRetire?: boolean;
  /** staff +0x3e/+0x40 for en klubløs: datoen, han blev klubløs (0x53c190 database_remove_staff_from_club – cmRetire.ts) */
  cmFreeSince?: string;
  /** (den originale database i ægte tilstand) 0x524d70 (Maximum) havde ham i hukommelsen ved spilstarten uanset de valgte lande (CMRatings.tm,
   *  klubløse tf = 1, reserveposterne) – ønskelisternes positionslister (cmShortlistGame.ts loadedFilter) */
  cmMem?: 1;
  /** nummeret i originalens hukommelse (staff +0 efter 0x524d70 – cmWageGame.ts cmMemNumber; 0x864550's id / [0xae2364]) */
  cmMemId?: number;
  /** (gemte spil fra før injury-order 11/12) en regen uden cmMemId (køposten kendte ikke den pensioneredes plads): fast plads bag [0xae2364]
   *  i 0x62b7b0's/0x5d6aa0's tabel (cmFitnessGame.ts injuryPool), tildelt én gang i id-rækkefølge – så han stadig kan trækkes */
  cmSlot?: number;
  /** spillerpostens id (+0, [staff+0x61]→+0): 0x524d70 nummererer spillerposterne fortløbende i staff-rækkefølgen blandt de beholdte (oraklets
   *  dagsbillede 14/7-01: 0..6780 uden huller, stigende med staff-indekset); en regen (0x7abac0) får den pensioneredes post (RegenSeed.rec).
   *  cmWageGame.ts cmMemNumber; computerens opstilling før kampen (matchSubs.ts recordId) */
  cmRec?: number;
  /** staff +0x1e: anden nationalitet fra den originale database (eller fået efter fem år i Storbritannien, 0x8c7330) – cmPermit.ts */
  cmNation2?: number;
  /** staff +0x3e: datoen han kom til klubben ifølge den originale database – cmPermit.ts */
  cmJoined?: string;
  /** [0xae2d0c] + 79·id + 0xa: originalens "indkøringsbyte" (0..255; spilstarten 0x828110, dagligt 0x5ce2d0, ferie-/skadedage 0x62c680/0x62d250 –
   *  cmPlayerData.ts staffState*); sub_6ec010 trækker den fra kamp-CA'en. Kun den originale database i ægte tilstand. */
  cmStaffState?: number;
  /** rækkens klubhistorik +0xe..+0x26 (5 × [s32 klub, u8 år]): TRANSFER_MANAGER::move_player_to_club 0x8c9720 @0x8ca00d–0x8ca0a0 skubber
   *  pladserne én tilbage og skriver kontraktklubben + (årstal − ankomstår) & 0xff sidst. Par [klub, år], ældste først, højst 5 */
  cmClubHist?: number[];
  /** staff +0x6d: Europas tilmelding (cmEuroReg.ts) – 2 tilmeldt, 8 skiftet klub efter kampe i Europa, 0x10 tilmeldt og udlejet, 4 hjem fra lejen,
   *  1 foreslået (menneskets skærm); mangler = 0 */
  cmEuroReg?: number;
  /** staff+0x65: originalens forhold (12 id'er i hukommelsens rækkefølge – cmRelations.ts): +4/+8/+0xc klubber (0x547d60), +0x10/+0x14/+0x18
   *  klubber (0x547d30), +0x1c/+0x20/+0x24 personer (0x547810), +0x28/+0x2c/+0x30 personer (0x547840); 0 = tom plads. Personer = databasens
   *  person-id (Player.id / Staff.cmId). Kun den originale database i ægte tilstand. */
  cmRel?: number[];
  id: number;
  first: string;
  last: string;
  dob: string;
  nation: number;
  club: number; // 0 = klubløs
  foot: Foot;
  /** fødderne 1-20 [venstre, højre] fra den originale database (spillerposten +0x30/+0x3b efter sub_535a80) – kampmotoren og computerens opstilling */
  feet?: [number, number];
  height: number;
  attrs: number[]; // float 1-20, se attributes.ts
  pos: number[]; // 1-20 pr. POSITIONS
  side: number[]; // 1-20 pr. SIDES
  ca: number; // 1-200
  pa: number; // 1-200
  rep: number; // 0-100
  value: number;
  contract: Contract | null;
  condition: number; // 0-100
  morale: number; // 1-20
  form: number[]; // seneste kampkarakterer
  injury: Injury | null;
  banned: number; // karantæne (kampe)
  /** skader og karantæner i karrieren (klassisk History → Injuries/Bans), nyeste sidst, højst 30 */
  injuryLog?: { d: string; k: string; days: number }[];
  banLog?: { d: string; n: number; red: boolean }[];
  yellowCount: number; // gule kort mod karantæne
  training: string; // træningsskema-nøgle
  listed: boolean; // transferlistet
  /** Månedlige øjebliksbilleder af attributterne (kun menneskestyrede klubbers spillere) */
  dev?: { d: string; a: number[] }[];
  /** Trøjenummer i klubben (Squad Numbers, som i CM 01/02) – unikt i truppen, følger spilleren til det skifter klub */
  number?: number;
  /** Udbudspris sat af manageren når spilleren er til salg */
  listPrice?: number;
  /** den originale database i ægte tilstand: menneskets udbudspris = originalens værdi +0x52 (0x8ce0e0 – cmTransferList.ts), gælder i klubben */
  /** `f`: formlens værdi 0x4d0c60 (€) imens – cmValueGame.ts regner den videre, men +0x52 er udbudsprisen (training.ts valueTarget) */
  cmAsk?: { v: number; club: number; f?: number };
  /** den originale database i ægte tilstand: transferanmodningens nyhed (0xbbf) venter på svar (id) – cmTransferList.ts */
  cmReq?: number;
  /** Status i truppen sat af manageren (Squad Status) og udlejningsliste */
  squadStatus?: SquadStatus;
  /** Set Role At Club (0x4dd6c0): rollen er tilbudt spilleren (trupstatus + dato) – låser trupstatus, indtil svaret kommer */
  roleOffer?: { status?: SquadStatus; on: string };
  loanListed?: boolean;
  /** share = andel af lønnen lejeklubben betaler (0-1, standard 1) */
  /** noCup/noAgainst: lejekontraktens +0x1c/+0x1d = 0 ("Cannot play in cup matches" / "… against <moderklub>" – cmLoan.ts cmLoanBar) */
  /** res: hovedkontraktens +0x35 bit 0x40 – han stod på moderklubbens reservehold ved lejens start (state.ts loanPlacement) */
  loan: { from: number; until: string; share?: number; fee?: number; option?: number; noCup?: true; noAgainst?: true; res?: 1;
    /** lejekontraktens art 7 (+0x35): Recall/Terminate 0x4ccca0 har sat slutdatoen til dagen efter – 0x4c8077 sender ingen "loan finishes" */
    ended?: 1;
    /** lejekontraktens egne felter (rækken +4, 0x4cf5f0(staff, lejeklub)): +0x3d/+0x3e/+0x3f/+0x44/+0x45/+0x4e/+0x4f, som lejeklubbens trupplan
     *  0x83cb40 skriver og læser (cmSquadPlanGame.ts) – hovedkontrakten (Player.cmContract) er moderklubbens */
    cmK?: { b3d: number; b3e: number; b3f: number; b44: number; b45: number; b4e: number; b4f: number } } | null;
  stats: SeasonStats;
  history: CareerLine[];
  /** Klubskifter i spillet: hvorhen, hvornår og for hvad */
  moves?: PlayerMove[];
  caps: number;
  intGoals: number;
  regen?: boolean;
  /** (den originale database i ægte tilstand) regen'en har den pensionerede spillers post (RegenSeed.fromId) – CA-fordelingen cmDevelop.ts */
  regenOf?: number;
  /** originalens genererede fyldspiller (virtual_staff.cpp 0x90dae0/0x90e0a0 – cmVirtual.ts; staff-id ≥ [0xae2364]): findes kun omkring
   *  klubbens kampe og når truppen vises, fjernes ved dagens start. 'active' = klubbens land har spilbare ligaer (nation +0x11c) */
  virtual?: 'active' | 'other';
  /** CM 01/02 "Set Nickname": det rigtige navn, mens et kælenavn bruges i stedet */
  realName?: { first: string; last: string };
  /** CM 01/02 Set Role At Club: spiller/assistent/træner – fortsætter i klubbens stab, når han stopper */
  jobRole?: 'player' | 'assistant' | 'coach';
  notes?: string;
  /** CM 01/02 "Relegate To Reserves": står uden for førsteholdet (kan ikke udtages, før han kaldes op) */
  reserves?: boolean;
  /** ægte CM 01/02 (cmBTeam.ts): kontraktens klub, når spilleren er flyttet mellem moderklub og B-hold ("Relegate To 'B' Team"/"Promote To
   *  'A' Team", 0x4cbd20) – kontrakten bliver hos den klub, der betaler lønnen (FinanceTable 0x598370 tæller kontrakterne pr. klub) */
  cmCon?: number;
  joined?: string; // dato for ankomst til klub
  /** ikke-tilfredshed pga. spilletid (0-100) */
  unhappy?: number;
  /** Stjerne der vil sælges (ambitiøs spiller i en klub uden succes) */
  wantsAway?: boolean;
  /** har anket sin nuværende karantæne (CM 01/02) */
  appealed?: boolean;
  /** Manageren har lovet titler – frist */
  promiseUntil?: string;
  /** Sæsonstatistik allerede bogført på en tidligere klub (ved skifte midt i sæsonen) */
  split?: { apps: number; goals: number; assists: number; minutes: number; ratingSum: number; ratingCount: number; mom?: number };
  /** Kontraktkrav fra spilleren/agenten efter en god periode */
  demand?: { since: string; wage: number; leaked?: boolean };
  /** Seneste uro i spillerens gruppering (dato) */
  cliqueAlert?: string;
  /** Spillerens henvendelse til manageren (klage) der venter på svar, og et løfte om spilletid */
  complaint?: { kind: 'time' | 'morale' | 'press' | 'blocked' | 'renewal'; date: string; club?: number };
  /** Sæson hvor spilleren sidst overvejede at forlænge */
  renewalChecked?: number;
  /** Spilleren vil ikke (eller tøver med at) forlænge sin kontrakt – og hvorfor */
  renewal?: { stance: 'refuses' | 'hesitant'; reason: 'ambition' | 'time' | 'money'; since: string; convinced?: boolean; wageFactor?: number; season: number };
  playPromise?: { until: string; apps: number };
  /** Seneste ros/henvendelse (for ikke at gentage sig) */
  lastContact?: string;
  /** Videresalgsprocent til en tidligere klub (af fortjenesten over base) */
  sellOn?: { club: number; pct: number; base: number };
  /** Ekstra transfersum når spilleren har spillet et antal kampe for køberen */
  addOn?: { club: number; payer: number; fee: number; left: number };
  /** CM 01/02 (0x8cac40/0x8cad90): beløb efter N klub-/landskampe til den sælgende klub; `left` tæller ned (landskampe: caps ved handlen i `caps`) */
  cmApps?: { kind: 'lg' | 'int'; club: number; payer: number; fee: number; left: number; caps?: number }[];
  /** Klausuler i en aftalt Bosman-kontrakt (træder i kraft ved skiftet) */
  futureClauses?: ContractClauses;
  /** Seneste samtale med manageren (cooldown) */
  lastTalk?: string;
  /** Seneste gang manageren sagde "du er fremtiden" */
  toldFuture?: string;
  /** Seneste episode (ballade) og seneste røde kort – grundlag for at straffe */
  lastIncident?: string;
  lastRed?: string;
  /** Rehabilitering af et problembarn/hidsig spiller (0-100; ved 100 falder han til ro: temperament +1) */
  reform?: number;
  /** Kortvarigt "tændt" efter kritik/ros: bonus på stabilitet til og med dato */
  fired?: string;
  /** Navngivet af en supporter (vises med en stjerne) */
  supporterNamed?: string;
}

export interface StaffAttrs {
  coaching: number;
  judgingAbility: number;
  judgingPotential: number;
  physio: number;
  motivating: number;
  discipline: number;
  tactics: number;
}

export type CoachArea = 'fitness' | 'tactics' | 'shooting' | 'skills' | 'goalkeeping';

export type StaffRole = 'manager' | 'assistant' | 'coach' | 'physio' | 'scout';

export interface ScoutAssignment {
  /** CM 01/02: spiller, klub (alle dens kampe), næste modstander, turnering/liga, land, region og ungdomsspillere */
  kind: 'player' | 'nation' | 'league' | 'club' | 'nextOpp' | 'region' | 'youth';
  target: number | string;
  /** Opgaven slutter (scouten vender hjem med en rapport); udeladt = indtil kaldt hjem */
  until?: string;
  since?: string;
  /** næste modstander: rapporten om denne klub er afleveret */
  reported?: number;
  /** Fokus: kun unge eller etablerede spillere */
  focus?: 'any' | 'young' | 'prime';
  /** Søgekriterier: position, attributkrav (index i ATTRS + minimum) og maks. værdi */
  role?: Role;
  attr?: number;
  attrMin?: number;
  maxValue?: number;
  /** Spillere scouten har afdækket på denne tur, og dem han følger lige nu */
  found?: number[];
  queue?: number[];
}

export interface StoryItem { d: string; k: string; w: number; p: Record<string, string | number>; fixture?: number; pid?: number }
export interface SeasonStory {
  season: number; club: number; clubName: string; league: string; pos: number;
  record: [number, number, number]; gf: number; ga: number; top?: { name: string; goals: number };
  items: StoryItem[]; fanMood: number;
}

export interface TrainingCamp {
  dest: string; start: string; end: string; cost: number; status: 'planned' | 'running' | 'done';
  report?: { morale: number; cond: number; bond: number; star?: number; injured?: number; incident?: number; income: number };
}

export interface RecMatch { fixture: number; gf: number; ga: number; opp: number; date: string; comp: string }
export interface RecMove { pid: number; name: string; fee: number; club: number; date: string }
export interface ClubRecords {
  since: string;
  /** spillere, der har spillet for klubben: navn (huskes efter karrieren), kampe og mål */
  players: Record<number, { name: string; apps: number; goals: number; from: string; to?: string; legend?: boolean }>;
  bigWin?: RecMatch;
  bigLoss?: RecMatch;
  topAtt?: { att: number; opp: number; date: string };
  /** laveste tilskuertal hjemme i en turneringskamp (originalens "… is a new record low") */
  lowAtt?: { att: number; opp: number; date: string };
  buy?: RecMove;
  sale?: RecMove;
  seasonGoals?: { pid: number; name: string; goals: number; season: number };
  bestFinish?: { season: number; pos: number; league: string; tier: number };
}

export interface Staff {
  /** managerens taktiske egenskaber fra den originale database (ikke-spillerposten): [Attacking, Directness, Free Roles, Marking, Offside,
   *  Pressing, Tactics, yndlingsformation 1..9] – originalens computer-taktik i gittermotoren (aiPrematch/aiTacticChoice) */
  tac?: number[];
  /** den originale databases CA (ikke-spillerposten +4) – de viste stabsegenskaber regnes af den (sub_544410, aiTeam.ts) */
  ca?: number;
  /** ikke-spillerposten i hukommelsen efter originalens spilstart (cmStaffInit.ts, sub_535a80): de 21 bytes +0x0e..+0x22 (de 8 interne
   *  +0x10 +0x11 +0x17 +0x18 +0x19 +0x1b +0x1e +0x21 som interne værdier – vist = sub_544410(CA, intern)) og [21] = +0x43 (formationen).
   *  Kun nye spil med den originale database (world-filen med staff[11]); ellers bruges `tac`/`attrs` som før. */
  cmNp?: number[];
  /** ikke-spillerpostens PA +6 efter spilstarten */
  cmPa?: number;
  /** databasens person-id (staff.dat +0) – forholdene (cmRelations.ts) peger på personer med det */
  cmId?: number;
  /** nummeret i originalens hukommelse (staff +0 efter 0x524d70/0x527240 – cmWageGame.ts cmMemNumber) */
  cmMemId?: number;
  /** staff+0x65 som Player.cmRel */
  cmRel?: number[];
  /** Staff Search (den originale database i ægte tilstand): personen er i originalens hukommelse efter 0x524d70/0x527240 med de valgte lande */
  cmMem?: boolean;
  /** kun til Staff Search og profilen: en ikke-spiller uden for spillets stab (formand, direktør, stab i en klub uden for spillet …) */
  cmExtra?: boolean;
  /** originalens job +0x3d (0x53ad00), når det ikke følger af rollen (cmExtra) */
  cmJob?: number;
  /** staffState +0xb bit 0x20 (PLAYER_REGEN 0x7a59e0 0x7a63da): stabspensionen er afgjort – personen står klubløs med jobkode 0 i regen-køen
   *  (cmRegenQ), til 0x7abac0 tager hans plads eller springer ham over, fordi en klub har ansat ham imens (cmStaffRetire.ts) */
  cmRetQ?: boolean;
  /** databasens jobkode (staff.dat) – også for ledige; 0x4cb990's +0x3d (Set Role At Club) */
  cmDbJob?: number;
  /** databasens klub +0x39 for en cmExtra-person (navnet i g.clubs eller g.cmClubNames) */
  cmClub?: number;
  id: number;
  first: string;
  last: string;
  nation: number;
  dob: string;
  club: number; // 0 = ledig
  role: StaffRole;
  attrs: StaffAttrs;
  rep: number;
  wage: number;
  expires: string;
  assignment?: ScoutAssignment | null;
  /** CM 01/02 Coaches: de træningsområder, træneren står for (udeladt = alle) */
  coachAreas?: CoachArea[];
  /** AI-managerens foretrukne formation */
  style?: { formation: string; mentality: number };
  /** Trænerkarriere: klubber, trofæer og seneste sæsons form (placering mod forventning) */
  career?: { club: number; from: string; to?: string; why?: 'sacked' | 'poached' | 'left' }[];
  trophies?: number;
  form?: number;
  /** de seneste klubskifter (Staff In/Out på klubbens Transfers-skærm) – staffMoves.ts */
  moves?: PlayerMove[];
  /** tidligere spiller (evt. legende i en klub) */
  exPlayer?: { pid: number; legendOf?: number };
  /** ikke-spillerpostens omdømmer [+8 hjemme, +0xa aktuel, +0xc verden] i hukommelsens skala (1..10000) – cmBoard.ts (kun den originale database) */
  cmRep?: [number, number, number];
  /** personpostens skjulte egenskaber +0x56..+0x5d (Adaptability, Ambition, Determination, Loyalty, Pressure, Professionalism, Sportsmanship,
   *  Temperament) og +0x22 */
  cmHid?: number[];
  /** personpostens +0x3e (ankomstdatoen, ISO) */
  cmJoined?: string;
  /** rækkens klubhistorik +0xe..+0x26 (0x8c9720 @0x8ca00d, cmStaffClubHistPush): [klub, u8 år] × højst 5, ældste først */
  cmClubHist?: number[];
  /** personpost +0x24/+0x28: landsholdet (nations-id i databasen, −1 = intet) og jobbet dér – viljen 0x844780 (cmBoardInterest.ts) */
  cmNat?: [number, number];
  /** personpost +0x1e: anden nationalitet (indeks i nations; udeladt = ingen) – profilens fødselslinje 0x874d1e ("Brazilian/Italian.") */
  cmNation2?: number;
  /** spejderens seneste liste (Scout #n), når søgningen er færdig eller han er kaldt hjem */
  scoutList?: number[];
  /** spillere, spejderen er sat til at vurdere (Action → Scout Player): de afdækkes én ad gangen ved siden af en eventuel søgning, og en rapport kommer, når kendskabet er fuldt */
  watch?: number[];
  /** CM 01/02 (klassisk): Set Nickname og Create Manager Note på en stabsperson */
  nick?: string;
  notes?: string;
}

export interface ClubFinance {
  gate: number;
  tv: number;
  prize: number;
  sponsor: number;
  merch: number;
  transfersIn: number; // salg
  transfersOut: number; // køb
  wages: number;
  other: number;
  // CM 01/02's egne poster (Expenditure): spillerbonusser, signing on fees, udbytte, stadionets drift (før: wages/other)
  bonuses?: number;
  signOn?: number;
  dividends?: number;
  maintenance?: number;
  /** renter af saldoen (Income: Interest) */
  interest?: number;
  /** (cmFinance.ts, original DB i ægte tilstand) Season Tickets, Investments, Other (indtægt), League Fines, Interest (udgift) */
  seasonTickets?: number;
  investments?: number;
  otherIncome?: number;
  fines?: number;
  interestOut?: number;
}

export interface ClubSeasonHistory {
  season: number;
  league: string;
  pos: number;
  pts: number;
  /** Sæsonens økonomi og tilskuere */
  fin?: SeasonFinance;
}

export interface SeasonFinance {
  gate: number; tv: number; sponsor: number; merch: number; prize: number;
  wages: number; sales: number; buys: number; other: number;
  avgAtt: number; seats: number; homeGames: number; ticket: number; balance: number;
}

export type ProjectKind = 'stadium' | 'training' | 'youth';

export interface ClubProject {
  kind: ProjectKind;
  started: string;
  done: string;
  cost: number;
  amount: number; // nye pladser eller niveau-stigning
}

export interface ClubSeasonStats {
  n: number;
  shots: number;
  sot: number;
  xg: number;
  xga: number;
  poss: number;
  cs: number;
  yel: number;
  red: number;
}

/** TRAINING_SCHEDULE (0x9b bytes): +0x15 typen (−1 Overview, 0 No Training, 1 General, 2 Fitness, 3 Shooting, 4 Skill, 5 Tactics, 6 Gk,
 *  7 Unused, 8 eget), +9 navnet (højst 11 tegn – kun type 8 beholder det, 0x8b50f0), +4..+8 områdernes intensitet (0/10/25/50: Fitness, Tactics,
 *  Shooting, Skills, Goalkeeping), +0x2e filen (.tsh) */
export interface CmSchedule { t: number; n: string; lv: number[]; f?: string }

export interface Club {
  /** club +0x9b/+0x9f/+0xa3 (0x547790) og +0xa7/+0xab/+0xaf (0x5477d0): klubbens personer (databasens person-id'er, 0 = tom) – cmRelations.ts */
  cmPrefs?: number[];
  id: number;
  name: string;
  short: string;
  nation: number;
  league: string;
  stadium: string;
  seats: number;
  rep: number; // 0-100
  /** originalens værdiformel (kun den originale database): WorldData.valueClub – [cf, landets omdømme, managerens vurdering, manager] */
  vc?: [number, number, number, number];
  /** Squad Numbers (CM 01/02): sæsonen, hvor klubben skal sende sin trøjenummerliste (beskeden 4/8), og de sendte sæsoner */
  sqnDue?: number;
  sqnDone?: number[];
  /** European Squad (CM 01/02): sæsonen, hvor klubben skal tilmelde sin europæiske trup (31/8, 1/2), og de tilmeldte */
  euroDue?: number;
  euroSquad?: { season: number; ids: number[] };
  /** originalens logik: nyheden 0x85b020 (cmEuroReg.ts' fasedage) – fasen (param 2), max (param 4) og de tilmeldte (param 5) til European Squad */
  euroReq?: { season: number; stage: number; max: number; cnt: number };
  /** CM 01/02's træningsskemaer for en menneskeklub (TRAINING_MANAGER: 10 pladser á 0x9b bytes pr. menneske, 0x8b3d40) – cmTraining.ts */
  cmSched?: CmSchedule[];
  /** Opsparet omdømmeændring i løbet af sæsonen (brøkdele, før de bliver til hele point) */
  repDrift?: number;
  /** Spillere klubben holder øje med (AI-klubbernes shortliste) */
  shortlist?: number[];
  /** Holdstatistik for sæsonens ligakampe (nulstilles ved sæsonstart) */
  lgStats?: ClubSeasonStats;
  balance: number;
  transferBudget: number;
  wageBudget: number; // pr. uge
  youth: number; // 1-20
  facilities: number; // 1-20
  colors: [string, string];
  manager: number; // staff-id, -1 = menneske
  tactic: Tactic | null;
  finance: ClubFinance;
  history: ClubSeasonHistory[];
  /** måneder i træk med negativ saldo (nyheden "financial mess") */
  negMonths?: number;
  /** børsnoteret (CM 01/02: "[klub] become a PLC") */
  plc?: boolean;
  /** placering ved sidste månedsklumme ("climbing to safety" m.m.) */
  columnPos?: number;
  /** udbytte betalt til ejerne ved sidste sæsonstart */
  lastDividend?: number;
  /** CM 01/02's økonomiskærm: tallene ved de seneste månedsskift (This Month / Last Month) – kun menneskestyrede klubber */
  finMonths?: { m: string; f: ClubFinance }[];
  /** sidste sæsons tal (Last Year) */
  lastFinance?: ClubFinance;
  ticketPrice: number;
  boardTrust?: number;
  /** Igangværende byggeprojekter (stadion, træningsanlæg, ungdomsakademi) */
  projects?: ClubProject[];
  /** Klubrekorder (kun menneskestyrede klubber, siden spillets start) */
  records?: ClubRecords;
  /** CM 01/02 klubhistorik: afsluttede sæsoners tal (game/clubHistory.ts; kun menneskeklubber) */
  seasonRecs?: Record<number, import('./clubHistory').SeasonRec>;
  /** Sæson, hvor bestyrelsen har betalt for ekstra ungdomsrekruttering (større og bedre årgang i marts) */
  youthDrive?: number;
  /** Træningslejr (planlagt, i gang eller afsluttet med rapport) og dens løft til holdkemien resten af sæsonen */
  camp?: TrainingCamp;
  campBond?: { season: number; pts: number };
  sponsor?: SponsorDeal;
  /** Merchandise-boost efter stjernekøb */
  merchBoost?: { until: string; factor: number };
  /** Financial Fair Play: resultat for seneste sæsoner og evt. straf */
  ffp?: { results: number[]; sanction?: string };
  /** Draft-liga: logo-skabelon for den fiktive klub */
  crest?: number;
  /** Fansenes humør 0-100 (kun menneskestyrede klubber) og hvad der har påvirket det */
  fanMood?: number;
  /** fanstemningen ved sidste månedsskifte (til sæsonfortællingen) */
  fanMoodPrev?: number;
  fanEvents?: { d: string; k: string; v: number }[];
  /** Modstanderen er ekstra motiveret efter managerens pressemøde (til og med dato) */
  motivatedUntil?: string;
}

export interface TeamInstructions {
  mentality: number; // 0-4 (meget defensiv..meget offensiv)
  passing: number; // 0 kort, 1 blandet, 2 lang
  tempo: number; // 0-2
  width: number; // 0-2
  closingDown: number; // 0-2
  tackling: number; // 0 forsigtig, 1 normal, 2 hård
  marking: 'zonal' | 'man';
  offside: boolean;
  counter: boolean;
  /** Fast boldfordeler: bolden søger ham på midtbanen (spiller-id, 0 = ingen) */
  playmaker?: number;
  /** Target-angriber: lange bolde og indlæg søger ham (spiller-id, 0 = ingen) */
  targetMan?: number;
  /** Mænd bag bolden: midtbane og backer bliver hjemme, når holdet angriber */
  menBehind?: boolean;
}

export interface PlayerInstructions {
  runs: number; // 0 sjældent, 1 blandet, 2 ofte
  /** CM 01/02's løbepil (højreklik og træk på taktikbanen): pladsen i gitteret, spilleren løber til, når holdet har bolden */
  run?: { x: number; y: number };
  runWithBall: boolean;
  longShots: number; // 0-2
  throughBalls: boolean;
  crossing: number; // 0-2
  tightMarking: boolean;
  freeRole: boolean;
  /** Hold bolden: venter på medspillere i stedet for at spille hurtigt videre */
  holdUp?: boolean;
  /** Spillerens egne indstillinger (udeladt = holdets) */
  passing?: number;
  tackling?: number;
  closingDown?: number;
  /** Dødbolde: 0 bliver hjemme, 1 normal, 2 går med frem i feltet */
  setPieces?: number;
  /** CM 01/02's spillerinstruktionsdialog (højreklik på en af de 11 i listen, 0x8a5330): hele pladsens instruktionsord +0x188b (lo/hi) og
   *  taktikbyten +0x5b4 (Marking) – motoren bruger dem som de er (tacticTable.ts instrOf/tbOf). Udeladt = felterne ovenfor oven på pladsens værdi. */
  cm?: { lo: number; hi: number; tb: number; /** +0x5bf: den mandsopdækkede modstanders spiller-id (Marking Man → en modstander, taktikbyte bit 8) */ mark?: number };
}

export interface Slot {
  pos: PosKey;
  side: Side;
  x: number; // 0 (eget mål) .. 100 (modstanderens mål)
  y: number; // 0 (venstre) .. 100 (højre)
}

export interface Tactic {
  formation: string;
  /** navn på en gemt formation (Save Formation) */
  name?: string;
  slots: Slot[]; // 11
  lineup: number[]; // spiller-id pr. slot (0 = tom)
  bench: number[];
  team: TeamInstructions;
  individual: PlayerInstructions[]; // pr. slot
  captain: number;
  penalties: number;
  /** CM 01/02 Penalty Takers: skytternes rækkefølge (den første på banen tager straffespark, og den bruges i straffesparkskonkurrencen) */
  penOrder?: number[];
  freeKicks: number;
  /** frispark fra højre (CM 01/02 Free Kicks (R)); ellers freeKicks */
  freeKicksR?: number;
  corners: number;
  /** hjørnespark fra højre; ellers corners */
  cornersR?: number;
  /** andetvalgene "or <navn>" på taktikskærmen (0x8a3e1d–0x8a4338, tabellen 0x97039c: række k, kolonne 3 = j 1) i rækkefølgen
   *  Free Kicks (L), Free Kicks (R), Corners (L), Corners (R) = taktikpladserne sub_897990 k 0..3, j 1 (0 = ingen) */
  takers2?: number[];
  /** Instruktioner mod modstanderen – gælder kun kampen med dette id */
  opp?: OppInstructions;
  /** CM 01/02 With Ball / Without Ball: taktikkens positionsgitter (taktikfilens blok +0x164), kun når brugeren har flyttet en position.
   *  Gælder kun, så længe pladsernes masker er `positions.masks` (ellers bruges formationens forudindstilling som før). */
  positions?: TacticPositions;
  /** holdflagene (+0x584) fra den indlæste forudindstilling (CM 01/02: menneskets taktik ved spilstart og Set To Default – tacticTable.ts
   *  cmLoadPreset). Grupperne, mennesket ikke har ændret siden, bruges som de er (fx "direkte" afleveringer, som spillets tre trin ikke har). */
  cmFlags?: number;
}

/** Taktikfilens grove positionsgitter (+0x164) og pladsernes masker (+0x12d/+0x14e) – se engine/grid/tacticPositions.ts */
export interface TacticPositions {
  /** pr. plads 24 punkter: indeks 12·medBold + 4·boldzoneX (0..2) + boldzoneY (0..3) → x | y << 8 (x 0..26 venstre → højre, y 0..35 fra eget mål) */
  posts: number[][];
  /** pladsernes masker (+0x12d) */
  masks: number[];
  /** de sekundære masker (+0x14e) */
  masks2: number[];
  /** forudindstillingen (indeks i PRESET_TACTICS), gitteret blev taget fra, og hver plads' nummer i den */
  preset?: number;
  presetSlot?: number[];
}

export type OppKind = 'tight' | 'press' | 'hard' | 'weakFoot';
export interface OppInstructions {
  fixture: number;
  /** højst tre af modstanderens spillere */
  targets: { pid: number; kind: OppKind }[];
  /** angrib især denne side (0 venstre, 1 centralt, 2 højre – set fra os) */
  focusLane?: number;
}

export interface Fixture {
  id: number;
  comp: string;
  date: string;
  home: number;
  away: number;
  round: number;
  stage?: string; // 'group-A', 'R16', 'F', 'PO' ...
  leg?: number;
  tieId?: number;
  result?: MatchResultShort;
  /** (runde 10A) tidspunktet på dagen i originalens kalender: 0 formiddag, 1 eftermiddag, 2 aften (skemaets +4 / tv-pladsen) */
  slot?: number;
  /** fixture +0x3b: tv-flytningens art (League::move_fixtures_for_tv 0x685640 0x685c4a: tv-pladsens +0xb) – mangler = 0xff (ingen tv) */
  tv?: number;
  /** (cmWeather.ts) vejret og banen ved kampstarten som originalens engine+0x4756/+1: [vind, nedbør, temperatur, byens vind, banen] */
  wx?: number[];
  /** fixture +0x2e: kampens dommer (indeks i g.cmRefs.recs) – 0x79c7b0 fra MATCH_DAY 0x6b3c10 (cmOfficials.ts cmPickOfficial) */
  ref?: number;
  /** (cmWeather.ts) originalens "P-P"-post: den udsatte kamps gamle post med fixture +0x43 = 0xfe (MATCH_DAY 0x6b3d43) – kun i GameState.cmPP */
  pp?: 1;
  /** (kalenderen, runde 10C) originalens fixture-koder fra turneringens rundetabel (Cup-runden +0x07/+0x09/+0x0d/+0x0f/+0x17, skemaet) –
   *  sat, når kampen oprettes efter originalens format (kun den originale database i ægte tilstand); gameInputs.ts fixtureCodesOf bruger dem
   *  før afbildningen af spillets egne formater. w30 = fixture +0x30 (runde-id, +3/+4 for første/andet ben), w32 = +0x32 (stage-id), b34 =
   *  +0x34 (rundens indeks), b3a = +0x3a (kamptypen), b3c = +0x3c (neutral bane), f38 = +0x38 (kampflag ved oprettelsen), f38dec = rundens
   *  +0x0f (flag for den afgørende kamp: OR'es ind i andet ben, når første ben er spillet / omkampens flag) */
  cm?: { w30: number; w32?: number; b34: number; b3a: number; b3c?: number; f38: number; f38dec?: number;
    /** (runde 10D) pokalernes omkampe: omkampens nummer, tilladte omkampe (+0x20), dage til omkampen (+0x22), flagene for omkamp 1/2 (+0x0f/+0x11) */
    rep?: number; reps?: number; days?: number; fRep?: number[] };
}

export interface MatchResultShort {
  hg: number;
  ag: number;
  et?: boolean;
  /** udeholdets mål efter 90 minutter (kun ved forlænget) – udebanemålsreglen tæller ikke forlængelsens mål (0x51f2f0) */
  ag90?: number;
  pens?: [number, number];
  scorers: ([number, number, number] | [number, number, number, 1])[]; // [minut, team(0/1), spiller-id, 1 = selvmål]
  att?: number;
  /** Hjemmeholdets billetindtægt (efter deling i pokalkampe) */
  gate?: number;
  /** kort i kampen [gule, røde] (CM 01/02 Referee Stats; ikke i ældre gem) */
  cards?: [number, number];
}

export interface TableRow {
  club: number;
  p: number;
  w: number;
  d: number;
  l: number;
  gf: number;
  ga: number;
  pts: number;
  form: string; // fx "WWDLW"
}

export interface Tie {
  id: number;
  a: number;
  b: number;
  legs: number;
  winner?: number;
  stage: string;
  fx: number[];
  /** (4/12) pladsen i lodtrækningen (originalens pokaler – næste rundes hold tages i den rækkefølge, competitions.ts cmCupTie) */
  k?: number;
}

export interface Competition {
  id: string;
  name: string;
  type: 'league' | 'cup' | 'continental' | 'playoff';
  nation: number; // -1 for kontinental
  tier: number;
  clubs: number[];
  table: TableRow[]; // ligaer
  groups?: Record<string, TableRow[]>; // gruppespil / split-faser
  ties: Tie[];
  stage: string;
  finished: boolean;
  /** antal uspillede kampe */
  pending: number;
  winner?: number;
  /** split-liga: fase 2 er genereret */
  splitDone?: boolean;
  playoffFor?: string; // playoff: hvilken liga pladsen gælder
  meta?: Record<string, unknown>;
}

export type NewsCategory = 'general' | 'transfer' | 'match' | 'injury' | 'board' | 'contract' | 'scout' | 'award' | 'finance' | 'job' | 'youth';

export interface NewsItem {
  id: number;
  date: string;
  cat: NewsCategory;
  key: string; // i18n-nøgle for overskrift/tekst
  params: Record<string, string | number>;
  read: boolean;
  /** link til spiller/klub/kamp/tilbud */
  link?: { kind: 'player' | 'staff' | 'club' | 'fixture' | 'offer' | 'comp' | 'awards' | 'press' | 'chat'; id: number | string };
  /** Ugentligt transferoverblik: ugens handler mellem andre klubber */
  deals?: TransferDeal[];
  /** originalens kalender: tidspunktet på dagen, da nyheden kom (0 AM, 1 PM, 2 EVE – News-listens dato) */
  tod?: 0 | 1 | 2;
  /** Dæmpet kategori: markeret som læst og kun vist, når man filtrerer på kategorien */
  muted?: boolean;
}

export interface TransferDeal { player: number; from: number; to: number; fee: number; loan?: boolean }

export type OfferStatus = 'pending' | 'accepted' | 'rejected' | 'countered' | 'negotiating' | 'completed' | 'withdrawn' | 'collapsed';

/** et lukket bud i TRANSFER_MANAGER's tabel (GameState.cmTmKept) */
export interface CmTmKept { id: number; buyer: number; player: number; seller: number; fee: number; loan?: true; created: string; st: number; r: number; until: string; pub?: 1 | 2 }

export interface TransferOffer {
  id: number;
  player: number;
  buyer: number;
  seller: number; // 0 = fri agent
  fee: number;
  loan: boolean;
  status: OfferStatus;
  counter?: number;
  created: string;
  respondBy: string;
  /** For købers kontraktforhandling */
  rounds?: number;
  demand?: { wage: number; years: number };
  preContract?: boolean;
  /** Det højeste en AI-køber vil betale (bruges i prisforhandling) */
  maxFee?: number;
  /** Antal forhandlingsrunder om prisen */
  priceRounds?: number;
  /** Budkrig: en rivaliserende klubs bud på samme spiller */
  rival?: { club: number; fee: number };
  /** Leje med købsoption (pris) */
  option?: number;
  /** Lejebuddet (CM 01/02 "Loan bid"): udløbsdato og lejeklubbens andel af lønnen (0..1) */
  loanUntil?: string;
  loanShare?: number;
  /** "Player can play in cup matches" / "… in matches against <sælger>" slået fra (lejebudskærmens handling 8/9 → lejekontrakten +0x1c/+0x1d) */
  loanNoCup?: true;
  loanNoAgainst?: true;
  /** Klausuler i buddet: videresalgsprocent til sælger og ekstra beløb efter 25 kampe */
  sellOn?: number;
  addOn?: number;
  /** Lukket budrunde mellem managere om samme spiller */
  auction?: boolean;
  /** budkrig mellem managere: fri spiller/Bosman (auction bruges for spillere i AI-klubber) */
  war?: boolean;
  /** buddet er hævet i budkrigen (kun én gang) */
  raised?: boolean;
  /** Tabte budrunden til en anden manager */
  outbid?: boolean;
  /** Byttehandel: spillere fra køberen, der indgår i handlen */
  swap?: number[];
  /** Multiplayer: et kontrakttilbud til en fri spiller (eller Bosman), som spilleren svarer på dagen efter */
  signing?: { wage: number; years: number; clauses?: ContractClauses };
  /** live-forhandling: antal bud i samme forhandling, og om klubben har sagt 'ikke til salg' */
  bidRounds?: number;
  nfs?: boolean;
  /** CM 01/02 (cmTransferBid.ts, kun den originale database i ægte tilstand): månedlige rater (+0x40), beløb efter N ligakampe (+0x35/+0x39)
   *  og landskampe (+0x3a/+0x3e), offentligt bud (+0x2d: 2 ja, 1 låst ja) og et modbud med klausuler */
  months?: number;
  lgFee?: number;
  lgApps?: number;
  intFee?: number;
  intApps?: number;
  pub?: 1 | 2;
  cmCounter?: import('./cmTransferBid').BidTerms;
  /** buddet er endeligt (timing-nibble 2, 0x8c0810) */
  final?: boolean;
  /** CM 01/02 (cmTransferTalks.ts): kontraktforhandlingen efter et accepteret bud (0x8c0080 → Offer contract to …) */
  cmTalks?: import('./cmTransferTalks').CmTalks;
  /** CM 01/02 (0x8d7cd0/0x8c63a0 tilstand 8): computerens bud på menneskets spiller med bytte-spillere – mennesket forhandler med hver af dem
   *  (nøgle = bytte-spillerens id); handlen gennemføres, når alle er enige (0x8c2f50) */
  cmSwapTalks?: Record<number, import('./cmTransferTalks').CmTalks & { role?: import('./squadStatus').SquadStatus }>;
  /** Set Role At Club (0x4dd0f0): rollen, spilleren tilbydes hos køberen – bruges som trupstatus i kravet 0x85fc50, "no interest"-reglen 0x4e06e0 og svaret 0x4ce4e0, og han får den ved underskrift */
  cmRole?: import('./squadStatus').SquadStatus;
  /** CM 01/02 (cmShortlistGame.ts): computer → computer-bud fra ønskelisterne, der lever til svaret (TRANSFER_MANAGER 0x8c63a0): pending =
   *  sælgeren svarer på respondBy (0x8cc5b0's svartid), countered = køberen vurderer modbuddet (0x8c0810, 2 dage), negotiating = accepteret,
   *  spillerens beslutning (0x4cd230) */
  cmAi?: boolean;
  /** CM 01/02: menneskets lejebud til en computerklub – 1 = svartiden (0x8be300 → 0x8cc5b0) er ikke regnet endnu, 2 = venter på svaret
   *  (process_due_offer 0x8c63a0 → 0x84af00) */
  cmLoan?: 1 | 2;
  /** CM 01/02: menneskets lejebud, sælgeren har sagt ja – tilstand 8: lejekontrakten venter på spillerens beslutning (0x4cd230/0x4ce4e0) og
   *  lejegrenen i 0x8c2180 (cmAiAiDue) */
  cmLoanH?: true;
  /** CM 01/02: computerens lejebud på menneskets spiller, som ferieassistenten har sagt ja til (auto_respond 0x784100 → 0x8c0660): tilstand 8
   *  UDEN beslutningsdag – lejekontrakten (0x4cc490) lægges først på listen efter svaret, så 0x4cc930 finder den ikke. Buddet står til fristen
   *  (0x8c4e10 → 0xfb4) */
  cmLoan8?: true;
  /** computer → computer: køberens kontrakttilbud (0x8c1e40 → 0x4cda70, kontraktens 0x50 bytes), når sælgeren har accepteret – spilleren
   *  afgør det på respondBy (0x4ce4e0); TRANSFER_MANAGER-tilstand 7 */
  cmK?: number[];
  /** computer → computer, tilstand 7 til en spiller MED kontrakt: build_bid's tidsnibble (+0x30 & 0xf; 4 = forkontrakt/Bosman ved udløbet)
   *  og kontraktens udløb (+0x2d) – get_offer_completion_date 0x8cee70 */
  cmTime?: number;
  cmUntil?: string;
  /** add_future_transfer 0x8cb9a0: aftalt skifte på datoen (tilstand 0x13, status 'accepted'); process_due_future_transfers 0x8cbbe0 */
  cmFut?: string;
  /** try_complete_offer 0x8c34e0 → 0x8c36b0 (pengene i 0x8cfc90 svarede 1): tilstand 0x12 – på dagen (0x8c63a0) sælgerens svar 0x84af00 igen;
   *  `cmR` = +0x2e (antallet af udsættelser) */
  cmDelay?: true;
  cmR?: number;
  /** build_bid's kontrakttilbud (+0x2f ≠ 0, tilstand 7 – 0x8be81e) til en spiller hos MENNESKETS klub: ingen Respond (sælgeren spørges aldrig),
   *  kun nyheden 0x8d3090; spilleren beslutter selv (0x4ce4e0) som hos computerens klubber */
  cm7?: boolean;
  /** CM 01/02: computerens køber, MENNESKETS sælger – spilleren har aftalt vilkår (0x8c2180 → 0x8c2f50): køberen har bekræftet (0x8c3310,
   *  tilstand 0xb → 0xd), og mennesket skal bekræfte (Confirm Transfer Offer 0x8f2ec0 "Sell X to Y for Z?"). state 1 = venter, 2 = Yes
   *  (0xe – skiftet i næste dagsbehandling); delayUntil = Delay (0x8c36b0) */
  cmSell?: { state: 1 | 2; delayUntil?: string };
  /** CM 01/02: menneskets sælger har accepteret computerens bud (accept_transfer_bid 0x8c0080 → tilstand 5, schedule_offer 0x8c6220(bud, 0, 1)):
   *  i næste dagsbehandling køberens kontrakttilbud (0x8c1e40) med spillerens beslutningsdag 0x4cd230 = min(rand(5) + 1, 0x8cc5b0) dage; på
   *  dagen 0x4ce4e0 → 0x8c2180 → 0x8c2f50 (cmSellAgreed) eller 0x8c28c0 (afslag). `due` = beslutningsdagen, `k` = køberens kontrakt (0x50 bytes; begge sat i første dagsbehandling) */
  cmSellWait?: { due?: string; k?: number[] };
}

/** En AI-klub der jagter en spiller (vender tilbage med højere bud) */
export interface Pursuit {
  club: number;
  player: number;
  lastFee: number;
  maxFee: number;
  tries: number;
  next: string;
}

export interface JobTalk {
  stage: 'applied' | 'offer';
  /** applied: hvornår klubben svarer, og om svaret bliver ja */
  answerOn?: string;
  ok?: boolean;
  exp: string;
  expectedPos: number;
  budget: number;
  wageBudget: number;
  /** Hvad man allerede har forhandlet om */
  asked: ('budget' | 'exp')[];
}

export interface ManagerProfile {
  name: string;
  nation: number;
  rep: number; // 0-100
  /** Seneste jobtilbud (mens man er i job) – der går mindst et par måneder mellem dem */
  lastJobOffer?: string;
  /** `clubName`: forhistorie fra et spil med 2026/27-databasen, hvis klub ikke findes i den originale (cmConvert.ts – club = 0) */
  history: { season: number; club: number; league: string; pos: number; clubName?: string }[];
  trophies: { season: number; comp: string; club: number; clubName?: string }[];
  sacked: number;
  /** originalens menneskerække (cmBoard.ts): ikke-spillerpostens omdømmer [+8, +0xa, +0xc], ankomstdato +0x3e og +0x59 */
  cmRep?: [number, number, number];
  cmJoined?: string;
  cmB59?: number;
  /** kendskabet (cmKnow.ts, fog_of_war 0x5aff00): datoen objektet blev oprettet og spillere set siden (tabellens +1..+8, ISO) */
  cmKnowStart?: string;
  cmKnowSeen?: Record<number, string>;
  /** Indbyrdes resultater mod AI-trænere: staff-id → [V, U, T] */
  rivals?: Record<number, [number, number, number]>;
  /** Klubber der har fyret manageren */
  sackedBy?: number[];
  /** (originalens bestyrelse) klub → datoen han blev fyret (Staff_Records type 150 – 0x69ca00 afviser ansøgninger inden for 180 dage) */
  cmDismissed?: Record<number, string>;
  /** Afviste jobtilbud: klub-id → dato (klubben spørger ikke igen foreløbig) */
  declinedJobs?: Record<number, string>;
  /** Jobsamtaler: søgte stillinger (venter på svar) og tilbud med vilkår, man kan forhandle om */
  jobTalks?: Record<number, JobTalk>;
  /** landstrænerjob (CM 01/02: man kan træne et landshold ved siden af klubben) og et åbent tilbud */
  national?: { nation: number; since: string; played: number; won: number; picks?: number[]; form?: number[] };
  /** på ferie (CM 01/02) – assistenten svarer på bud efter indstillingerne */
  holiday?: HolidaySettings;
  /** CM 01/02 HUMAN_MANAGER +0x9b23: ferievalgene fra sidste ferie (skærmen viser dem igen) */
  holidayPrefs?: HolidaySettings;
  /** CM 01/02 "Control Reserve Team" (managermenuen 0x75ebd5, HUMAN_MANAGER +0x9a05 – 0x5fd480/0x5fd590): mennesket styrer også reserveholdet */
  ctrlRes?: boolean;
  nationalOffer?: number;
  /** Svar på forespørgsler om spillere: spiller-id → klubbens pris (nfs = ikke til salg under prisen) */
  enquiries?: Record<number, { date: string; club: number; fee: number; nfs: boolean }>;
  /** Forholdet til pressen (0-100, start 50) og et løfte om sejr givet på et pressemøde */
  media?: number;
  pressRecent?: string[];
  pressPromise?: { fixture: number; opp: number };
  /** Manager Score pr. sæson (ranglister) og udgangspunktet for den igangværende sæson */
  scores?: SeasonScore[];
  /** Præstationer: id → dato for oplåsning, og tællere til dem */
  ach?: Record<string, string>;
  achStats?: { wins: number; streak: number; unbeaten: number; lastPromotion?: number };
  /** Sæsonfortælling: årets vendepunkter (igangværende) og tidligere sæsoners kort */
  story?: { season: number; items: StoryItem[] };
  stories?: SeasonStory[];
  /** Prøvespillere (op til tre ad gangen) og venskabskampe */
  trials?: { pid: number; start: string; end: string; startK: number }[];
  friendlies?: { opp: number; date: string; kind: 'easy' | 'big'; done?: boolean; result?: [number, number] }[];
  /** Første arbejdsdag: opgaver og assistentens oplæg */
  onboard?: { weak?: boolean; style?: string; needs?: string[]; briefed?: boolean; plan?: { weakest: string; style: string; fit: number; bestStyle: string; targets: Record<string, number[]> } };
  /** Managerprofil: motto (vises på den offentlige profil) */
  motto?: string;
  /** Til ugens overblik: placering og saldo sidste mandag */
  week?: { pos: number; balance: number };
  seasonStart?: { season: number; club: number; balance: number; sacked: number };
}

export type BoardAsk = 'lowerExp' | 'confidenceVote' | 'youthDrive';

export interface BoardState {
  /** Ungdomschefens rapport om den kommende årgang */
  youthPreview?: { season: number; verdict: 'golden' | 'good' | 'average' | 'poor'; n: number; standout?: string; wonderkid?: boolean };
  /** Årets ungdomsårgang (ungdomsdagen) */
  lastIntake?: { season: number; ids: number[]; verdict: 'golden' | 'good' | 'average' | 'poor' };
  /** Seneste holdmøde */
  lastTeamTalk?: string;
  /** Seneste rygte om interesse for ens spillere */
  lastRumour?: string;
  /** Dato for bestyrelsens seneste kampkommentar */
  lastComment?: string;
  /** Spillere bestyrelsen allerede har kommenteret som dyre bænkevarmere (spiller-id → sæson) og seneste advarsel om lønsummen */
  wasteNoted?: Record<number, number>;
  lastWageWarning?: string;
  confidence: number; // 0-100
  /** Seneste svar på budgetanmodninger (måned pr. type) og et åbent modbud */
  budgetAsked?: { transfer?: string; wage?: string };
  /** CM 01/02: kampen, man sidst har klaget over dommeren i (én klage pr. kamp) */
  faComplained?: number;
  /** CM 01/02: antal FA-anmodninger i sæsonen (gentagne afvises – originalens tekster) */
  faAsked?: { season: number; referee: number; postpone: number };
  budgetCounter?: { kind: 'transfer' | 'wage'; pct: number; until: string };
  /** Seneste svar på de øvrige ønsker til bestyrelsen (dato pr. ønske) */
  asked?: Partial<Record<BoardAsk, string>>;
  expectation: string; // nøgle: 'title' | 'top3' | 'tophalf' | 'mid' | 'survive' | 'promotion' | 'playoffs'
  expectedPos: number;
  warnings: number;
}

export interface MatchStatsSide {
  goals: number;
  shots: number;
  onTarget: number;
  xg: number;
  possession: number;
  corners: number;
  fouls: number;
  yellows: number;
  reds: number;
  offsides: number;
  passes: number;
  passesCompleted: number;
  /** CM 01/02's kampstatistik (ikke i ældre rapporter) */
  throwIns?: number;
  tackles?: number;
  tacklesWon?: number;
  headers?: number;
  headersWon?: number;
}

export interface PlayerMatchLine {
  id: number;
  team: number;
  rating: number;
  goals: number;
  assists: number;
  minutes: number;
  yellow: number;
  red: boolean;
  injured: boolean;
  sub: boolean;
  slot: number;
  shots: number;
  tackles: number;
  passes: number;
  passesOk: number;
  cond: number;
  /** CM 01/02's Team Stats (ikke i ældre rapporter): tacklingsforsøg, hovedstød (forsøg/vundne), skud på mål */
  tckA?: number;
  hea?: number;
  heaW?: number;
  on?: number;
  /** gittermotoren: MATCH_PLAYER +0x24 gule kort (2 = udvist for andet gule) og +0x25/+0x26 kortenes årsagskoder – Discipline Player (cmFine.ts) */
  cy?: number;
  cw?: [number, number];
  /** gittermotoren: MATCH_PLAYER-tællerne, som resultatposten 0x729ff0 kopierer til spillerstatistikken 0x7c0d70 (cmPlayerData.ts StatLine):
   *  [mål imod +0xf, straffe taget +0xd, straffemål +0xe, assists +0x10, skud +0xa, på mål +0xb, driblinger +0x11, gule +0x24, røde +0x23] */
  cmr?: number[];
  /** gittermotoren: MATCH_PLAYER-tællerne, som resultatposten 0x729ff0 kopierer til +0x40/+0x43/+0x46/+0x47/+0x29/+0x2a/+0x2b (0x72a8d1–0x72a9a3,
   *  spejdernes kampnoter 0x7bd310): [nøgleafleveringer +3, nøgletacklinger +6, nøglehovedstød +9, opsnapninger +0x12, frispark begået +0x14,
   *  frispark fået +0x15, fanget offside +0x13] */
  cmx?: number[];
  /** gittermotoren: resultatpostens +0x36 = ftol(MATCH_PLAYER +0x4d) (0x72a934–0x72a93c), konditionen ved slutfløjt 0..10000 uden afrunding –
   *  0x62c080 sender den til Injury::set_match_condition 0x62bd10 (kampkonditionen Injury +0xa) */
  cmc?: number;
  /** hurtigkampen (engine+0 ≠ 0, quickSim.ts 0x6beeb0): spillerstatistikkens minutter +0x1c (0x7c11ee–0x7c1251). Hurtigkampen tæller engine+0x8ed0 i
   *  MINUTTER (0x6bfe01), men 0x729ff0 (0x72a1a4) deler med 11 som for tiks → resultatpost +0x4d = trunc(minut/11) = 8 (10 efter forlængelse) for
   *  hver starter (ingen +0x30/+0x34 – udvisningens minut +0x21 skrives ikke, 0x6cda20(p, 1)); udskiftere har intet indskiftningsminut → 0 */
  cmMin?: number;
  /** gittermotoren: CONTRACT_MANAGER::update_after_match 0x4ca6d0's minutter bl (0x4ca9e4–0x4caa0d) – starter: resultatposten +0x30 (skiftet ud)
   *  > −1 ? den : 90; indskiftet: max(90 − +0x32, 0). Kontraktens +0x3d (trunc(10·bl/90)) og tilfredsheden (bl > 30) – cmPlayerData.ts cmAfterMatch */
  cmBl?: number;
  /** gittermotoren, startere: kamppostens holdblok +0x35 + 2·række (0x729ff0) = starttaktikkens pladsmaske +0x12d (engine+0xc3a8, kopieret
   *  ved kampstart) – Team of the Week 0x769c70 (+0x404). Ikke i ældre rapporter */
  pm?: number;
}

export interface MatchEvent {
  m: number;
  t: number; // hold 0/1
  k: string; // 'goal' | 'yellow' | 'red' | 'sub' | 'injury' | 'pen-miss' | ...
  p?: number;
  p2?: number;
  /** selvmål: p er forsvareren, t er holdet der fik målet */
  og?: boolean;
  /** mål på straffespark */
  pen?: boolean;
}

export interface ShotRecord {
  m: number;
  t: number;
  zone: number;
  xg: number;
  outcome: 'goal' | 'saved' | 'off' | 'blocked' | 'offside';
  p: number;
  kind: string;
  /** skuddet kom efter et hjørnespark taget af denne spiller */
  corner?: number;
  /** hvordan chancen opstod: counter, through, cross, dribble, press */
  origin?: string;
  /** ramte stolpen/overliggeren */
  post?: boolean;
  /** redningen: målmanden griber, slår ud (returbold), taber bolden eller tipper den til hjørnespark */
  save?: 'hold' | 'parry' | 'spill' | 'corner';
  /** forsvareren, der blokerede skuddet (eller lavede selvmål) */
  blocker?: number;
  /** selvmål: forsvareren der fik bolden i eget net (p er stadig den, der skød/slog indlægget) */
  og?: number;
  /** opspillet lige før afslutningen (2D): layoff, knockdown, lowcross, longthrow, shortcorner, edge, holdup – og hvem der lavede det */
  setup?: string;
  setupBy?: number;
}

export interface CommentaryLine {
  m: number;
  k: string;
  a?: string;
  b?: string;
  t?: number;
  hi?: boolean;
  /** originalens begivenhed (navnet uden EVENT_ i matchTexts.json) og varianten, som originalens kommentarkø valgte (gittermotoren, grid/matchEvents.ts) */
  ev?: string;
  v?: number;
  /** side2 (holdet for <t2>; mangler = modstanderen) og extra (<d>/<N>: yards, minutter …) */
  t2?: number;
  x?: number;
}

export interface MatchReport {
  fixture: number;
  /** gittermotoren: kampens tilskuertal sub_85cba0 (samme tal bruges af økonomien) */
  crowd?: number;
  home: number;
  away: number;
  stats: [MatchStatsSide, MatchStatsSide];
  players: PlayerMatchLine[];
  events: MatchEvent[];
  shots: ShotRecord[];
  momentum: number[]; // pr. 5 min (+ hjemme, - ude)
  heat: [number[], number[]]; // 15 zoner pr. hold
  zoneControl: number[]; // 15 zoner: andel hjemmebesiddelse
  mom: number;
  commentary: CommentaryLine[];
  et?: boolean;
  pens?: [number, number];
  /** sparkene i straffesparkskonkurrencen, i rækkefølge (hold, skytte, målmand, udfald) */
  shootout?: ShootoutKick[];
  /** vejret under kampen (se weather.ts) */
  weather?: string;
  /** Banens tilstand og dagens dommer */
  pitch?: string;
  referee?: { name: string; strict: number };
  /** taktiske ændringer undervejs */
  changes?: TacticChange[];
  formations: [string, string];
  /** kampmotoren, der spillede kampen (fejlsøgning): 'original' = gittermotoren; mangler = 'zone' (vores zonemotor) */
  engine?: 'zone' | 'original';
  /** gittermotorens kamprapport efter slutfløjt (originalens 0x6d1cc0/0x6d26b0, engine/grid/postMatch.ts) – cmPlayerData.ts cmApplyPost */
  cmPost?: CmPostResult;
  /** engine+0 = 1: kampen var «hurtig» (cmQuickMatch.ts 0x6b66a0) – resultatposten +0x4c, 0x7c0d70's karaktersnit */
  cmQuick?: boolean;
  /** run_match_steps 0x6ba906: kampen blev afbrudt (fixture +0x43 = 0xfd – "Match Abandoned"); 0x6b6021 lægger en kopi på en ny dato */
  abandoned?: boolean;
  /** stillingen efter 90 minutter, når kampen gik i forlænget (udebanemål tæller kun dem, F414) */
  goals90?: [number, number];
  /** udskiftere, der ikke kom på (CM 01/02 Player Ratings viser dem grå), og anføreren pr. hold – ikke i ældre rapporter */
  bench?: [number[], number[]];
  capt?: [number, number];
  /** trøjenumrene ved kampen (kun rapporter pakket ud af MiniReport) */
  nums?: Record<number, number>;
}

/** Kompakt kamprapport for computerklubbernes kampe (miniReport.ts) – nok til CM 01/02's kampskærm efter slutfløjt:
 *  s = holdstatistik, p = spillerlinjer pr. hold [id, karakter, mål, assists, flag, skud, tacklinger, afl., afl. ok, kondition, nr, tckA, hea, heaW, on], b = ubrugte udskiftere [id, nr, …], e = begivenheder [m, t, art, p, p2, flag, …],
 *  z = Action Zones (bolden pr. tredjedel og hold), so = straffesparkskonkurrencen [t, p, gk, udfald, …] */
export interface MiniReport {
  s: [number[], number[]];
  p: [number[][], number[][]];
  b: [number[], number[]];
  e: number[];
  z: number[];
  mom: number;
  c: [number, number];
  so?: number[];
}

/** originalens kamprapport (postMatch.ts): moralen (MATCH_PLAYER +0x17) og omdømmet [+9, +0xb, +0xd] i hukommelsens skala pr. spiller-id,
 *  klubbernes omdømme (engine+0x1d6, null = ikke regnet) og dommerens karakter (0x6d4a20) */
export interface CmPostResult {
  players: Record<number, { morale: number; rep: [number, number, number] }>;
  clubRep: [number | null, number | null];
  referee: number | null;
  /** 0x6d3610: managerens nye [+0xa, +8, +0xc] pr. side (0x6b6cc0 → cmBoardGame.ts cmManagerRepPost) */
  managers?: [[number, number, number] | null, [number, number, number] | null];
  /** [0xb67dc8] efter rapporten (0x6d1cc0): historieposterne og begivenhederne 0xa/0xb – til efterkampsfunktionen 0x6b74a0 */
  items?: { staff: number; club: number; d8: number; type: number }[];
}

export interface TacticChange { m: number; t: number; kind: 'formation' | 'mentality' | 'instructions'; from?: string; to?: string }

export interface ShootoutKick { t: number; p: number; gk: number; outcome: 'goal' | 'saved' | 'off' }

export interface ChallengeState {
  id: string;
  deadlineSeason: number;
  /** udfordringens klub (målet gælder den, også hvis manageren skifter job) */
  club?: number;
  done?: 'won' | 'lost';
}

export interface Options {
  /** online: minutter pr. halvleg i kampe mellem to managere (fast tempo) */
  h2hHalfMinutes?: number;
  masking: boolean;
  autosave: boolean;
  /** Hvor ofte der gemmes automatisk (standard: efter hver ændring) */
  autosaveMode?: 'changes' | 'daily' | 'weekly' | 'monthly' | 'off';
  matchSpeed: number; // ms pr. kommentarlinje
  /** CM Reborn (Game Options): kampen fortsætter i en skjult browserfane (standard fra) */
  bgMatch?: boolean;
  /** CM Reborn-valg (Game Options): moderne udskiftningsregler (5 udskiftninger, 9 på bænken) i stedet for originalens 3/5. Fra som standard. */
  modernSubs?: boolean;
  fullCommentary: boolean;
  /** Hvilke nyheder om andre klubber man får (standard: kun eget land) */
  newsScope?: 'league' | 'nation' | 'world';
  /** Transfernyheder om andre klubber: kun egen klub, store handler i egen liga (standard) eller alle (efter nyhedsfilteret) */
  transferNews?: 'own' | 'big' | 'all';
  /** Dæmpede nyhedskategorier (vælges i indbakken) */
  mutedNews?: NewsCategory[];
  /** Transfervinduer: rigtige (sommer + januar, standard) eller næsten hele året som i CM 01/02 */
  transferWindows?: 'real' | 'classic';
  /** Højdepunkter i 2D: kun mål, store chancer (standard) eller alt (også små chancer, offside, kort og skader) */
  highlights?: 'goals' | 'big' | 'all';
  /** Kampregler: moderne (5 udskiftninger, 9 på bænken) eller klassiske CM-regler (3 og 5). Standard: moderne – klassisk med CM 01/02-databasen */
  rules?: 'modern' | 'classic';
  /** spiltilstand: 'authentic' = så tæt på CM 01/02 som muligt (kun originalens funktioner), 'extended' (standard) = alt */
  mode?: 'authentic' | 'extended';
  /** CM Reborns egne visnings-tilvalg (Game Options → CM Reborn; kun visning, ingen logik). Mangler et valg: fra i klassisk udseende, ellers til */
  reborn?: Partial<Record<RebornKey, boolean>>;
  /** AI-skrevne tekster (pressemøder, samtaler, artikler) – standard: til */
  ai?: boolean;
  /** Kampmotor: 'zone' (standard, vores egen) eller 'original' (porten af originalens motor – kun original database i ægte
   * tilstand, se gridEngineOn i sim.ts). Gamle gemte spil = 'zone'. */
  engine?: 'zone' | 'original';
}

export type RebornKey = 'achievements' | 'matchExtras' | 'firstDay' | 'articles' | 'menus' | 'searchPresets' | 'helpTexts';

export type BotStyle = 'ambitious' | 'developer' | 'trader' | 'pragmatic';

export interface HumanSlot {
  pid: string;
  name: string;
  /** AI-manager der spiller som et menneske (samme handlinger) */
  bot?: { style: BotStyle; lastDay?: string };
  /** Spilleren nåede ikke at trykke Klar: assistenten styrer dette træk */
  autopilot?: boolean;
  autopilotDay?: string;
  userClub: number;
  manager: ManagerProfile;
  board: BoardState;
  tactic: Tactic | null;
  savedTactics: Tactic[];
  knowledge: Record<number, number>;
  scoutFinds?: Record<number, string>;
  shortlist: number[];
  news: NewsItem[];
  jobOffers: number[];
  challenge: ChallengeState | null;
  pendingFixture: number | null;
  press?: PressConf | null;
  matchTalk?: MatchTalk | null;
  /** Seneste læste chatbesked (id) */
  chatRead?: number;
  transferDigest?: TransferDeal[];
  /** menneskets reserveudtagelse (0x8968f0(klub, plads, 1)) – pr. manager, som førsteholdets taktik */
  resTactic?: Tactic;
}

export interface GameState {
  /** originalens tilstand til computerens holdudtagelse (cmPlayerData.ts): spillets karaktersnit [sum, antal] (PlayerStats +0x10/+0x18),
   *  klubbernes og landenes rå omdømme fra databasen (club +0x80, nation +0x8e) og taktiklistens statistik (0x896290, 45 poster) */
  cmRatingAvg?: [number, number];
  /** [0xb74350]+0x20/+0x28: karaktersummen og -antallet for kampene med engine+0 ≠ 0 (cmQuickMatch.ts) – 680/100 ved spilstart (0x7c0073) */
  cmRatingAvgQ?: [number, number];
  /** [0xae2d14] + 6·klub + 4: klubbens stemning (0x5cd61d, ugentligt – cmPlayerData.ts clubMood) */
  cmClubMood?: Record<number, number>;
  /** TRAINING_MANAGER +0x688d: ugetælleren (0x8b1730 – dag-i-året % 7 = 0) */
  cmTrainWeek?: number;
  cmClubRep?: Record<number, number>;
  /** (runde 12) Staff_Records: turneringer, hvis sæsonslut er behandlet (id → sæson) – cmMedia.ts cmRecordsDaily */
  cmRecDone?: Record<string, number>;
  /** ligaer (id → 1), hvis sæson er sat op med 0x684cd0's status → vt+0x40 0x686670 → vt+0x44 (0x576c50/0x686940): mester/oprykning/nedrykning
   *  gives, når status 5/0/3 sættes (cmBoardGame.ts updateTablePositions → cmMedia.ts), ikke ved sæsonslut (cmRecordsDaily) */
  cmRecSt?: Record<string, 1>;
  /** (cmScout.ts) SCOUT_MANAGER +0x5c: spejderanmodningerne (Scout Player) og spejderlisternes +0x1a5 (næste dag, spejderen må se en kamp) */
  cmScoutReq?: import('./cmScout').CmScoutReq[];
  cmScoutWatch?: Record<number, string>;
  /** (cmScoutNotes.ts) PLAYER_SEARCH +0x170: spejderens kampnoter om den overvågede klubs spillere (0x7bd310) pr. spejder – «Scout Report» */
  cmScoutNotes?: Record<number, import('./cmScoutNotes').CmScoutNoteList>;
  /** spejderlisternes opgaver og resultattabeller (PLAYER_SEARCH +0x18c..+0x1ee, cmScoutAsg.ts) pr. spejder */
  cmScoutAsg?: Record<number, import('./cmScoutAsg').CmAsg>;
  /** originalens bestyrelse og managerjob (cmBoard.ts/cmBoardGame.ts – kun den originale database i ægte tilstand): MANAGER_MANAGER's poster og lister */
  cmBoard?: import('./cmBoard').CmBoardState;
  /** Fine-objektet [0xae2a3c] (Discipline Player – cmFine.ts): posterne, trænerens rapporter og tælleren pr. klub */
  cmFine?: import('./cmFine').CmFineState;
  /** CM 01/02's transferrygter (mediets kø [0xb6b7c8]+0xc – cmRumours.ts, kun den originale database i ægte tilstand) */
  cmRum?: import('./cmRumours').CmRumState;
  /** (MODERN_PARITY 8) 2026/27 i ægte tilstand: spillet er startet med originalens forhold/medier/rygter/moral/nyhedsomfang (cmMediaOn) */
  cmMedia?: 1;
  /** spillet er startet med originalens trøjenumre (databasens byte staff +0x61 → +0x4 uændret ved start, klubskifte og indtag – cmNumbersOn) */
  cmNum?: 1;
  /** (medieporten trin 5f) spillet er startet med mediets historier 0x5ce2d0 → 0x72c1f0 (cmStories.ts) – databaseuafhængig kontakt;
   *  0 = slået fra i Game Options → Settings (CM Reborns egen kontakt for fart) */
  cmStories?: 0 | 1;
  /** spillet er startet med originalens hjemve-/tilpasningsklager 0x5ce2d0 0x5d304e (+0x45 0x20000/0x20, AWOL – cmHomesick.ts) – databaseuafhængig kontakt */
  cmHomesick?: 0 | 1;
  /** spillet er startet med 0x5ce2d0's "vil til udlandet" 0x5d20d5 (+0x45 0x100) og klagernes aftagen 0x5d2d9f (0x200/0x400/0x80/0x10000/
   *  0x800000/0x4000 – cmPlayerData.ts) – databaseuafhængig kontakt */
  cmGrievDecay?: 0 | 1;
  /** spillet er startet med 0x5ce2d0's spiller uden trupstatus 0x5d11aa (+0x44 −20 pr. dag – cmPlayerData.ts; 1 kun computerklubber, 2 også menneskets klub + nyheden 0xbc1) – databaseuafhængig kontakt */
  cmSquadSt0?: 0 | 1 | 2;
  /** spillet er startet med originalens klub i krise 0x59c212 (+0x45 0x400000, nyheden 0x74ae60 – cmFinCrisis.ts) – databaseuafhængig kontakt */
  cmFinCrisis?: 0 | 1;
  /** spillet er startet med originalens AI-bøder: for sent til træning 0x5d6aa0/0x41a360 og dårlig form 0x5d3786/0x41add0 (cmLate.ts) – databaseuafhængig kontakt */
  cmLate?: 0 | 1;
  /** cmLate.ts: [AWOL+4]'s poster og bit 2 (for sent) */
  cmLateS?: { recs: { pid: number; d: string }[]; late: number[]; l8?: { pid: number; club: number; d: string }[] };
  /** spillet er startet med originalens holdkammerat-reaktion på klubskifter 0x758200 (+0x45 0x20000000/0x40000000/0x80000000 – cmSaleUpset.ts) – databaseuafhængig kontakt */
  cmSaleUpset?: 0 | 1;
  /** spillet er startet med 0x5ce2d0's aftagen af holdkammerat-klagerne 0x5cf6dc–0x5cf8c8 (+0x45 0x40000000/0x20000000/0x80000000) og hjemvens
   *  0x5d24b3 (0x20000 ryddes i et land med samme kultur, nation +0x75) – cmPlayerData.ts; databaseuafhængig kontakt */
  cmFlagDecay?: 0 | 1;
  /** spillet er startet med tilskuersnittets opdatering ved sæsonskiftet 0x5d6280 (club +0x73/+0x77/+0x7b = cmCrowd[0..2] – cmCrowdSeason.ts) – databaseuafhængig kontakt */
  cmCrowdSeason?: 0 | 1;
  /** spillet er startet med 0x758200's mediedel: bestyrelsesposten +8 ved stjernekøbet og historierne 0x75b6e0/0x75cfc0 (cmStoriesGame.ts cmSaleStory) – databaseuafhængig kontakt */
  cmSaleStory?: 0 | 1;
  /** mediets log [0xb6b7c8] (0x757a50/0x757da0): [dag (dayNum), spiller-id, klub-id, undertype +0x11, nyhedstype +0x13, +0x10] – cmStoriesGame.ts */
  cmMediaLog?: [number, number, number, number, number, number][];
  /** (medieporten, historietype 0x34) slutrundernes Comp_Stats pr. turnering (0x76d940-listen) – kun med cmStories (cmStory34.ts) */
  cmIntlCs?: Record<number, import('./cmStory34').CmIntlCs>;
  /** CM 01/02's karantæner (discipline.cpp/RulingBody) og appeller – cmDiscipline.ts (kun den originale database i ægte tilstand) */
  cmDisc?: import('./cmDiscipline').CmDiscState;
  /** CM 01/02's priser (cmAwards.ts – original DB i ægte tilstand): månedens karakterer, Comp_Stats, managernes point og vinderne */
  cmAw?: import('./cmAwards').CmAwState;
  /** (MODERN_PARITY 12) 2026/27: databasens tidligere vindere for prisskærmen (staff_comp_history.dat i world-cm.json) – ellers cmAwards.json */
  cmAwHist?: Record<number, [number, (string | null)[]][]>;
  /** formændene (world.cmRaw.chair: [np +0x16, np +0x1d Patience, staff +0x57 Ambition, nation, (np +0x0e..+0x22 efter spilstarten sub_535a80 –
   *  0x69d1b0's forenelighed; mangler i ældre spil)]) og nationernes +0x75/+0x85/+0x88 */
  cmChair?: Record<number, [number, number, number, number, number[]?]>;
  /** formændenes navne pr. klub (club.dat +0xbf → staff.dat; world cmRaw.chairName) – "{club} chairman X …" (0x6a1190) */
  cmChairName?: Record<number, string>;
  /** formændenes staff-id pr. klub (club.dat +0xbf; world cmRaw.chairId) – 0x587800 plads 7: ulige 0x9c4ef4 / lige 0x9c4df0; mangler i ældre spil */
  cmChairId?: Record<number, number>;
  /** formændenes præferencepost pr. klub (staff +0x65: 12 databaseid'er – +0x1c..+0x24 yndlingspersoner = [6..8], +0x28..+0x30 uvenner = [9..11];
   *  world cmRaw.chairPrefs) – 0x547810/0x547840 i bestyrelsen */
  cmChairPrefs?: Record<number, number[]>;
  cmNationBoard?: [number, number, number][];
  /** Staff Search: world-filen havde originalens hukommelse (Staff.cmMem) – og navnene på klubber uden for spillet [kort navn, nation] */
  cmStaffMem?: boolean;
  cmClubNames?: Record<number, [string, number]>;
  /** (den originale database) tidligere vindere (club_comp_history.dat): CM<id>/CL/UEFA/ESC/`cup:<navn>` → [år, vinder, nr. 2] */
  cmCompHist?: Record<string, [number, number, number][]>;
  /** [0xdd6ec8] spillets start (ISO) */
  cmBoardStart?: string;
  /** club.dat +100/+119 (status, mindste tilskuertal) og club_comp.dat +105 (turneringens omdømme) – computerens trupplan (cmSquadPlanGame.ts) */
  cmClubStat?: Record<number, [number, number] | [number, number, number, number]>;
  /** (økonomien, cmFinance.ts) originalens Finance-post pr. klub (pund), databasens felter [division, PLC, stadion +0x4c/+0x4d],
   *  nation +0x85, "A Lower Division", tilhængernes tillid (MANAGER_MANAGER +8) og spilstartens år */
  cmFin?: Record<number, import('./cmFinance').CmFinRec>;
  /** pokalernes præmiepulje cup +0x28 (Cup::pay_round_prize_money 0x522240 trækker fra; sat én gang af konstruktøren i spilstarten) pr. tabel-nøgle */
  cmCupFund?: Record<string, number>;
  /** CM 01/02: transfersummens resterende månedlige rater (TRANSFER_MANAGER +0x872, 0x8caee0) */
  cmInstalments?: { amount: number; buyer: number; seller: number; left: number; player: number }[];
  cmFinRaw?: Record<number, number[]>;
  /** (0x59ed70) stadionernes sæder +0x40 og udvidelse +0x44 pr. stadion-id – oprettes, når en tribune lukkes (cmFinEvents.ts) */
  cmStadium?: Record<number, [number, number]>;
  /** (19/11) stadion +0x48 (stadium.dat +72, nabostadionets id) pr. stadion-id – ligaens kampprogram 0x686a70 (cmFixtures.ts) */
  cmStadNear?: Record<number, number>;
  /** (19/11) ligaernes kampprogram er originalens (League::create_fixtures 0x6835c0, cmFixtures.ts) – nye spil, alle databaser */
  cmPairs?: boolean;
  cmLowerDiv?: number;
  /** (sæsonskiftet, cmNonLeague.ts) "English Conference"s turnerings-id [0x9cf69c] (world-filens cmRaw.confDiv; −1 = findes ikke) */
  cmConfDiv?: number;
  /** viljen 0x844780 (cmBoardInterest.ts): nation +0x71 (verdensdelens id) pr. nationsindeks, "Europe"s id, byernes +0x33 og klubbernes
   *  mål-omdømme Shortlist_Manager +0xdc[9·klub]+5 (0x83bf40, skrevet når computerens trupplan 0x83cb40 kører) */
  cmNationCont?: number[]; cmEurope?: number; cmCity33?: number[]; cmTargetRep?: Record<number, number>;
  cmSup?: Record<number, number>;
  cmFinStartYear?: number;
  cmCompRep?: Record<number, number>;
  /** (runde 9) tilskuertallet sub_85cba0 (crowd.ts): pr. klub [gns., mindst, højst, stadion-id, by-id, stadionets kapacitet +0x3c (init kan hæve den),
   *  rival 1–3] (club.dat 115/119/123/105/179–187, stadium.dat +56/+60), byernes koordinater (city.dat +0x23/+0x2b fladt) og nation +0x7e */
  /** (kalender runde 10C) originalens UEFA-seeding (cmEurope.ts): landenes seks sæsonkoefficienter (nation +0xe0..+0x108), sæsonens point/
   *  deltagere og titelforsvarerne */
  cmUefa?: import('./cmEurope').CmUefaState;
  /** [0xae2d14] + 6·klub (+0 dword): næste sæsons europæiske turnering (comp.dat-id 326/328; mangler = −1) – cmEuroQual.ts */
  cmEuroQ?: Record<number, number>;
  /** (runde 10C) de europæiske kampe før spillets start skal spilles (forkørslen – cmEurope.ts cmEuroCatchUp) */
  cmEuroCatchUp?: boolean;
  /** (20/11, "Altid som originalen") spillet er startet med originalens kalender (cmCalendar.ts: ligaernes skemaer, pokalerne, sæsonskiftet pr. land
   *  og Europas turneringer) – nye spil med en CM-database i ægte tilstand; den originale database har den altid (cmActive), ældre 2026/27-spil ikke */
  cmCal?: 1;
  /** (22/11) spillet er startet med originalens engelske play-off (cmCalendar.ts cmPlayoffRules, competitions.ts setupPlayoff) – nye spil med en
   *  CM-database; ældre spil beholder den direkte oprykning af play-off-pladsen */
  cmPlayoff?: 1;
  /** (22/11) spillet er startet med originalens FA Cup (EngFaCup 0x56fab0/0x570550: 152 deltagere fra 4. kvalifikationsrunde – competitions.ts
   *  cmFaCupDay) og Liga Cup'ens europæiske klubber inkl. Intertoto (EngCcCup 0x56ccc0: club +0x1db ≠ −1) – nye spil (newgame.ts) */
  cmCupPort?: 1;
  /** (22/11) spillet er startet med originalens sammenstødsregel (cmCalendar.ts cmClashOn: find_fixture_clashes 0x5ad780/0x5adba0, add_fixture
   *  0x5aa680's grene, 0x5ab510's vinduer pr. kamptype, 0x5ae380, landsholdenes udtagelser 0x7771c0/0x776fc0) – nye spil (newgame.ts) */
  cmClash?: 1;
  /** (29/11) add_fixture 0x5aa680 for en landskamp (venskabskamp/U21, 0x5cbdf0/0x7e6720) flytter klubkampene for landenes klubber med omdømme > 5000
   *  dagen før/samme dag/dagen efter (0x5adba0's landsholdsgren 0x5ae17b – cmCalendar.ts cmIntlFixtureAdded) – nye spil (newgame.ts) */
  cmClashNt?: 1;
  /** (29/11) venskabskampene oprettes af 0x5c5f40 med fixture +0x4d = (… & 0xff99) | 0x99 (0x5c6266–0x5c6272): 9 navngivne udskiftere og 9
   *  udskiftninger (rules.ts fixtureSubRule – pick_team's bænk og 0x6dbac0's hold+0x17) – nye spil (newgame.ts) */
  cmFrSubs?: 1;
  /** (30/11) pick_team 0x6dbc50's kandidater er hele klubbens trup – også spillerne på reserveholdet (+0x5e; oraklet pick4: ~45 kandidater pr.
   *  udtagelse i Premier League) – gridMatch.ts; ældre spil udelukker Player.reserves fra computerens førsteholdsudtagelse – nye spil (newgame.ts) */
  cmPickRes?: 1;
  /** (30/11) pick_team 0x6dbc50's kandidatløkke 0x6dc9fc–0x6dcd74 også: under 16 år udelukket på førsteholdet, når turneringens +0x69 > 10
   *  (0x6dca15), og landsholdsopholdet 0x7757d0 (0x6dcbc9 – A-truppens spillere med en A-landskamp dagen før til dagen efter) – gridMatch.ts,
   *  sim.ts matchOnly; nye spil (newgame.ts) */
  cmPickNt?: 1;
  /** (30/11) English Vans Trophy (EngAutoglassTrophy 0x56aa30 – competitions.ts setupCmVans/cmVansDay, cmCups.ts cmVansEntrants): 2. og 3. division,
   *  Conference-nedrykkeren og Conference-klubber efter omdømme i to sektioner (nord/syd) – nye spil (newgame.ts) */
  cmVans?: 1;
  /** (3/12-2026) landenes pokaler med originalens deltagerliste og lodtrækning (competitions.ts cmNatCupOn – DenCup 0x551240) – nye spil */
  cmNatCups?: 1;
  /** (3/12-2026) Liga Cup'en med originalens deltagerliste og seedede lodtrækning (EngCcCup::collect_entrants 0x56ccc0, sort_round_teams 0x51d2d0 –
   *  competitions.ts setupCmLeagueCup) – nye spil */
  cmLcSeed?: 1;
  /** (30/11) fyldspillerne 0x90dae0 laves også til reserveholdet (0x90df46: +0x5e = 2, CA −30 − rand(41) igen) – med g.cmPickRes er de kandidater
   *  i pick_team (oraklet pick4: 8,75 kandidater på 15–17 år pr. PL-udtagelse, næsten alle fyldspillere) – cmVirtual.ts; nye spil (newgame.ts) */
  cmVirtRes?: 1;
  /** (30/11) klubbernes trænerpladser [assistent +0xd3, trænere +0x19f ×5] som staff-id'er (0 = tom) – udviklingen og træningen læser dem
   *  (cmCoachSlots.ts: spilstartens id-orden inkl. spillende trænere/assistenter, nye på første tomme plads); nye spil (newgame.ts) */
  cmCoachSlot?: Record<number, number[]>;
  /** NationalTeams +0x20 (0x7771c0): pr. klub [dato, antal udtagne spillere] for landskampene (cmCalendar.ts cmCallupRecord – 0x776fc0) */
  cmCallup?: Record<number, [string, number][]>;
  /** (20/11, "Altid som originalen", MODERN_PARITY §0 C+D) spillet er startet med originalens kampregler: turneringernes udskiftninger/bænk
   *  (rules.ts classicRules – 3/5 som 2001) og zonemotorens originale kampkonstanter (sim.ts ORIGINAL/ORIGINAL_LOWER) – nye spil med en CM-database
   *  i ægte tilstand; den originale database har dem altid, ældre 2026/27-spil ikke (5/9 og MODERN) */
  cmMatch?: 1;
  /** (20/11, "Altid som originalen", MODERN_PARITY §0 B) spillet er startet med originalens CONTRACT_MANAGER (cmContractManager.ts cmCmOn: startkontrakterne
   *  0x4c7560 og computerklubbernes daglige forlængelser/udløb/frigivelser 0x4c7ac0) – nye spil med en CM-database i ægte tilstand; den originale
   *  database har den altid (cmActive), ældre 2026/27-spil beholder spillets egne forlængelser og udløbet 1/7 */
  cmCmMgr?: 1;
  /** (30/11) FIFA's nye transfersystem (cmTransferRules.ts, 0x5cdb2c/0x82cd83): 0 = nyt spil, systemet ikke trådt i kraft endnu; 1 = trådt i kraft
   *  (nyheden "FIFA announce transfer system change" er kommet, [0xa83608] = 5). Ældre spil: undefined (ingen nyheder, kontraktlængde 10). */
  cmFifa?: 0 | 1;
  /** (20/11, "Altid som originalen", MODERN_PARITY §0 E) spillet er startet med originalens fyldspillere (cmVirtual.ts cmVirtualOn, 0x90dae0) – nye
   *  spil med en CM-database i ægte tilstand; den originale database har dem altid (cmActive), ældre 2026/27-spil beholder reserveholdets fyldspillere */
  cmVirt?: 1;
  /** (20/11, "Altid som originalen", MODERN_PARITY §0 A) spillet er startet med originalens landshold (cmIntl.ts cmIntlOn: landskampkalenderen
   *  0x5ca4f0/0x5cbb00, U21 0x7e6720, NationalTeams-udtagelsen, FIFA_RANKINGS, landsholdenes fyldspillere 0x90dc66, landstrænerne i bestyrelsen og
   *  EM-kvalifikationens kampagner 0x57ce10) – nye spil med en CM-database i ægte tilstand; den originale database har det altid (cmActive), ældre
   *  2026/27-spil beholder spillets egne landsholdsvinduer */
  cmIntl?: 1;
  /** (20/11) databasens Europa-data for cmEurope.ts, når det ikke er den originale database: landenes seks koefficienter (nation.dat +0xe0..+0x108),
   *  euro.cfg og den seneste sæsons vindere i club_comp_history.dat (turnerings-id → [år, vinder, nr. 2]) – world-cm.json `euro` */
  cmEuroDb?: { coef: Record<string, number[]>; cfg: Record<string, string[]>; last: Record<number, [number, number, number]> };
  /** (16/11) næste sæsons europæiske turneringer er oprettet i juni (cmEurope.ts cmEuroNextSeason): den afsluttede sæsons CL/UEFA/Intertoto/Super Cup
   *  ligger her til sæsonskiftet 1/7 (så historikken, priserne og omdømmet regnes af dem) */
  cmEuroPrev?: Record<string, Competition>;
  /** (16/11) kun under seasonRollover: de nye turneringer og deres kampe, mens den gamle sæson afsluttes (cmEuroRolloverStart → cmEuroRestoreNext) */
  cmEuroNext?: { comps: Record<string, Competition>; fixtures: Fixture[]; mini: Record<number, MiniReport> };
  /** (16/11) sæsonskiftet pr. land (cmSeason.ts): de spilbare lande med egen sæsondag (Norge 27/11, Sverige 27/12, Japan 25/1 …) → året for
   *  landets nuværende sæson (ligaernes create_schedule-år); Europa og lande uden egen dag følger g.season */
  cmNatSeason?: Record<number, number>;
  /** (16/11) kampene før startdatoen er ikke spillet endnu (nyt spil i arbejderen uden sim.ts – continueGame spiller dem, newgame.ts cmPlayStartOverdue) */
  cmOverdue?: boolean;
  /** (16/11) de lande med egen sæsondag: de senest afsluttede ligatabeller og pokalvindere – til Europas seeding ved hovedskiftet 20/6 */
  cmLastTables?: Record<string, number[]>;
  cmLastCupWin?: Record<number, number>;
  cmCrowd?: Record<number, [number, number, number, number, number, number, number, number, number]>;
  cmCities?: number[];
  /** by-id (cmCrowd[klub][4]) → bynavn (city.dat +4) – turneringsskærmens by-kolonne; mangler i ældre spil (så stadionnavnet) */
  cmCityNames?: Record<number, string>;
  cmNation7e?: number[];
  /** (14/12) stadionbyens land: by-id (cmCrowd[klub][4]) → nationsindeks (city.dat +0x1f) – 0x5ab3c0's sygdomsudbrud ved kampoprettelsen
   *  (cmCalendar.fixtureOutbreak); mangler i ældre spil (så intet udbrud) */
  cmCityNat?: Record<number, number>;
  /** nation +0x85 pr. nationsindeks (staffStatens ungdomsled 0x5ce8f0 – cmPlayerData.ts) */
  cmNation85?: number[];
  /** nation +0x76 pr. nationsindeks (sprog-/regionsgruppen – lønnen 0x862720, cmWageGame.ts) */
  cmNation76?: number[];
  /** (11/12) 0x5267c0: klubberne uden land i club.dat (+0x53 = −2/−1109), som originalen alligevel har i klubtabellen [0xae23b4] – via
   *  klub_comp_history (d: fx Newton Heath, Royal Engineers, Yomiuri) eller de navngivne klubber 0x60ba80 (f: MLS All Stars, C.P. Mérida).
   *  Ikke spillets klubber (ingen liga/land – vises ingen steder); kun deres plads i hukommelsens nummerering (cmMediaGame.ts clubTable). */
  cmMemNoNat?: number[];
  /** nation +0x7f pr. nationsindeks (2 = EU/EØS) – 2026/27 i ægte tilstand: spejdernes dækning 0x7b7490 og rapportens EU-pas (cmScout.ts) */
  cmNation7f?: number[];
  /** (MODERN_PARITY 9) spillet er startet med originalens kendskab (0x5aff00) og SCOUT_MANAGER på en CM-database i ægte tilstand (cmScoutLogic) */
  cmScoutStart?: string;
  /** (MODERN_PARITY 10) spillet er startet med originalens karantæner/appel (discipline.cpp) og bøder (Fine.cpp) (cmDiscLogic) */
  cmDiscStart?: string;
  /** computerens trupplan 0x83cb40 pr. klub: de 40 pladser [rolle, maske, +0x24, +0xf, +0x13, +0x17, +0x23, dag, år], +4, +7, +8 */
  /** (den originale database i ægte tilstand) spillet er startet med databasestørrelsen Maximum – Player.cmMem er sat (loadedFilter) */
  cmMaxMem?: true;
  /** [0xae2364] ved spilstarten: personerne i originalens hukommelse + 16 (cmWageGame.ts cmMemNumber) – nævneren for Player/Staff.cmMemId */
  cmMemN?: number;
  /** originalens sprogtabel PlayerStats +0x3c/+0x44 (cmLanguage.ts): alle personers poster [staff-id, sprog, flydende] i listens rækkefølge,
   *  pakket som id·0x10000 + (L & 0xff)·0x100 + (v & 0xff) – bygget af 0x7bfd50, ændret af add_language 0x7c6a30/improve_language 0x7c6ca0 */
  cmLangTab?: number[];
  cmPlan?: Record<number, { s: number[][]; st: number; fm: number; c: number }>;
  /** CONTRACT_MANAGER's tilstand mellem dagene (cmContractManager.ts CmCmState): beslutningsdatoerne, forlængelsestilbuddene, rækkernes +0xb */
  cmCm?: { dec: number[][]; off: [number, string][]; row: Record<number, number> };
  /** Shortlist_Manager's par (spiller, klub) – computerklubbernes ønskelister (0x8423f0, cmShortlistGame.ts) */
  cmSlPairs?: [number, number][];
  /** [0xae2d1c]: klubberne efter omdømmet +0x80, størst først – 0x53db40 sorterer gårsdagens rækkefølge igen hver dag (0x5cdab0, MSVC-qsort, ikke
   *  stabil); Shortlist_Manager 0x842c00 tilbyder spilleren til klubberne i den rækkefølge (cmShortlistGame.ts clubOrder) */
  cmClubOrder?: number[];
  /** Shortlist_Manager's positionslister (slm +0x18/+0x58, +0x98, +0xd8): 0x839e60 bygger dem kun ved spilstarten og når dagen i året % 30 = 0
   *  (0x5cda25); 0x83a780 regner værdierne igen hver dag og sorterer gårsdagens rækkefølge (MSVC-qsort, ikke stabil). d = dagen for sidste
   *  sortering, cap = +0xd8, a/b[pos] = [person, landets id, værdien +8]… i listens rækkefølge; person = spillets id, staff −1 − id
   *  (cmShortlistGame.ts buildPositionLists) */
  cmPosLists?: { d: string; cap: number; a: number[][]; b: number[][] };
  /** TRANSFER_MANAGER: de lukkede computer → computer-bud, originalen beholder i budtabellen, til den planlagte remove_offer 0x8d0f60 (0x8c63a0):
   *  tilstanden +0x2c, runderne +0x2e og dagen, de fjernes (cmShortlistGame.ts writeOffers, transfers.ts cmTmClose) */
  cmTmKept?: CmTmKept[];
  /** club_records +0x313 (0x452710): klubbens rekordgebyr betalt (£, −1 = intet endnu – 0x452fe0), sat af 0x448760 i finalise_transfer 0x8c9390
   *  ved et køb med en sælgerklub og et gebyr > rekorden; læses af 0x4486c0 (budnyhedens "smash their transfer record", plads 0x10 bit 2) */
  cmRecFee?: Record<number, number>;
  /** spillets startdato ([0xdd6ec8]) */
  cmStart?: string;
  cmNationRep?: number[];
  aiTacticStats?: { games: number; won: number; drawn: number; lost: number; gf: number; ga: number; pts: number; perf: [number, number, number] }[];
  /** konditionsmodulet (cmFitness.ts): spillets startdato [0xdd6ec8] og sygdomsudbruddene (Injury +0x1c, 17-bytes poster) */
  cmFitStart?: string;
  /** (forsæsonen) originalens hjemlige venskabskampe, der venter på at blive oprettet en uge før datoen (Friendly +0x34d8 – cmFriendly.ts) */
  cmFrPending?: { d: string; h: number; a: number; o?: number }[];
  /** originalens tilbud om venskabskampe (Friendly +0x34c8/+0x34d4) og menneskets turnéer (+0x34cc) – cmFriendlyOffers.ts */
  cmFrH?: { m: import('./cmFriendlyOffers').CmFrMatch[]; t: import('./cmFriendlyOffers').CmFrTour[] };
  cmOutbreaks?: import('./cmFitness').CmOutbreak[];
  /** originalens arbejdstilladelses-historik (TRANSFER_MANAGER +0x93a, cmPermit.ts): staff-id → [kampe spillet, ikke spillet, året, landet] */
  cmPermit?: Record<number, import('./cmPermit').PermitEntry>;
  /** Comp_Stats-posternes +8 for pokalerne med pokalbundne spillere (cmEligibility.ts): turnering → sæson og spiller → klubben, han sidst spillede for */
  cmCupTied?: Record<string, { s: number; m: Record<number, number> }>;
  /** Europas tilmelding for computerklubberne (cmEuroReg.ts) er i gang: sat af den første tilmelding (fase 1, 0x85a9b0 nulstiller alle +0x6d) –
   *  før den (ældre spil midt i sæsonen) regnes computerklubbernes spillere som tilmeldte */
  cmEuroRegOn?: boolean;
  /** (cmBoardGame.ts cmFaDisciplineAfterMatch) Comp_Stats-rækkens +0x70 gule / +0x71 røde kort (u8) pr. turnering og sæson og klub */
  cmCompCards?: Record<string, { s: number; m: Record<number, [number, number]> }>;
  /** menneskets åbne prøvetidstilbud (Offer Trial 0x8fb9e0 → CONTRACT_MANAGER-tilbud type 5, svaret 0x4ce4e0 – cmTrial.ts) */
  cmTrials?: import('./cmTrial').CmTrialOffer[];
  /** 0x8c7950's tilstand (cmPermit.ts cmWorkPermit): landskampshistorikken TRANSFER_MANAGER +0x86e[id·8] +3/+5, landsholdenes kamptal
   *  [[0xb74318]+4] nation·110 + 2 og (uden originalens FIFA-liste g.intl.cmFifa) FIFA_RANKINGS' resultatliste – findes = modulet er slået til */
  cmWp?: import('./cmPermit').CmWp;
  /** [0xae2d14] + 6·klub +5 (cmPlayerData.ts): truppens utilfredse nøglespillere – 0x5cccd0 hver 7. dag */
  cmClubUnhappy?: Record<number, number>;
  version: number;
  /** Prisniveau (2001-priser i den originale database, se econ.ts) – mangler = nutidens priser */
  econ?: import("./econ").Economy;
  /** den kalibrerede moderne økonomi (econ26.ts, kun nye spil uden originalens økonomi): ugelønskurvens faktor pr. liga (`*` = standard) */
  m26?: Modern26;
  /** 2026/27 i ægte tilstand (cmLogic, cmMoney.ts): € → originalens £ pr. liga, målt ved spilstart (databasens løn / spillets løn); mangler = 0,86 */
  cmGbp?: { k: number; leagues: Record<string, number> };
  id: string; // save-id
  seed: number;
  rng: number;
  /** modulernes tilstand uden for GameState (carry.ts) – kun i et gemt/kopieret spil; setGame lægger den tilbage og fjerner feltet */
  cmCarry?: Record<string, unknown>;
  date: string;
  season: number; // startår for sæsonen
  lang: Lang;
  userClub: number; // 0 = arbejdsløs
  manager: ManagerProfile;
  board: BoardState;
  options: Options;
  activeNations: number[];
  /** lang = nation.dat +0x77/+0x78/+0x79 (den originale database – cmLanguage.ts) */
  nations: { name: string; code: string; lang?: number[]; /** nationalitetsordet fra nation.dat (+87) – kun den originale database */ adj?: string; /** (original DB) titelbjælkens farver [baggrund, tekst] fra nation.dat +0x94/+0xa0 */ col?: [string, string]; /** (original DB) klubløse personers titelbjælke [flade +0x94, tekst +0x90] */ pcol?: [string, string] }[];
  leagueOrder: string[];
  leagues: Record<string, { name: string; nation: number; tier: number; hidden?: boolean }>;
  players: Record<number, Player>;
  clubs: Record<number, Club>;
  staff: Record<number, Staff>;
  comps: Record<string, Competition>;
  fixtures: Record<number, Fixture>;
  news: NewsItem[];
  knowledge: Record<number, number>;
  /** Spillere scouterne har afdækket: id → dato */
  scoutFinds?: Record<number, string>;
  shortlist: number[];
  offers: TransferOffer[];
  /** menneskets sidste bud pr. spiller (vilkår) – budskærmen åbner med dem igen, også efter afslag */
  lastBid?: Record<number, import('./cmTransferBid').BidTerms>;
  tactic: Tactic | null; // brugerens taktik
  /** startopstillingen fra brugerens seneste kamp (klassisk Last Match) */
  lastMatchTactic?: Tactic;
  /** reserveholdets udtagelse (klassisk truppen → Reserves) – originalen spiller ingen reservekampe for klubber i de spilbare ligaer, så
   *  udtagelsen gemmes kun (som i originalen) */
  resTactic?: Tactic;
  /** originalens baggrundskampe (fixture −2, 0x84b940/0x84be20 – cmReserves.ts): grupperne af klubber uden for de spilbare ligaer */
  cmRes?: import('./cmReserves').CmResState;
  /** (20/11) originalens reservekampe (turneringen Reserve, 0x7e6380 – cmReserveMatches.ts): de oprettede kampe; nye spil, alle databaser */
  cmRsv?: import('./cmReserveMatches').CmRsvState;
  /** (MODERN_PARITY 12) 2026/27 i ægte tilstand: B-holdene og reserveholdet som originalen (cmBTeam.ts bTeamsOn) */
  cmBTeams?: true;
  /** (MODERN_PARITY 12) 2026/27: nation.dat-felterne, venskabskampene læser (cmFriendly.ts) pr. nation-id – slår originalens venskabskampe til */
  cmNationFr?: Record<number, number[]>;
  savedTactics: Tactic[];
  reports: Record<number, MatchReport>;
  /** computerklubbernes kampe i den aktuelle sæson (kompakte rapporter, miniReport.ts) – ryddes med kampprogrammet i prune() */
  miniReports?: Record<number, MiniReport>;
  seasonHistory: SeasonSummary[];
  /** turneringernes rekorder pr. afsluttet sæson (compHistory.ts): turnering → sæson → rekorder */
  compRecs?: Record<string, Record<number, import('./compHistory').CompSeasonRec>>;
  challenge: ChallengeState | null;
  names: Record<number, [string[], string[]]>;
  /** Supporternes regen-navne (hentet fra serveren) og hvilke der allerede er brugt i dette spil */
  supporterRegens?: { first: string; last: string; by: string; used?: boolean }[];
  /** pensionerede stjerner, der "genopstår" som regens ved næste ungdomsårgang (CM 01/02) */
  regenQueue?: RegenSeed[];
  /** (cmRegen.ts) PLAYER_REGEN's pulje af de pensionerede spilleres poster (+0x3c, FIFO) og regen-køen (+0x10: forfaldsdag, person) */
  cmRegenPool?: RegenSeed[];
  cmRegenQ?: import('./cmRegen').CmRegenQ[];
  /** PLAYER_REGEN's reservepulje af ikke-spillerposter (+0x1c/+0x20 – cmStaffRetire.ts); sat = spillet er startet med stabens pensioner */
  cmNpRes?: import('./cmStaffRetire').CmNpRes[];
  /** PLAYER_REGEN 0x7acfc0's klublister pr. land (bygget ved spilstarten, cmRegen.ts cmRegenListsInit) */
  cmRegenLists?: Record<number, number[]>;
  /** (den originale database i ægte tilstand) PLAYER_REGEN's pensioneringsliste (cmRetire.ts) */
  cmRet?: import('./cmRetire').CmRetState;
  /** (den originale database i ægte tilstand) de gennemførte pensioneringer: [dato, alder, årsag, klubben (0 klubløs), nationalitet] */
  cmRetLog?: [string, number, number, number, number][];
  /** landsholdsfodbold: resultater, slutrunde og historik (international.ts) */
  intl?: import('./international').IntlState;
  nextId: { player: number; staff: number; news: number; fixture: number; offer: number; tie: number };
  pendingFixture: number | null; // brugerens kamp i dag (ikke spillet)
  /** CM 01/02: kontrakttilbud til egne spillere – svaret kommer som nyhed næste dag */
  pendingRenewals?: { pid: number; club: number; wage: number; years: number; clauses?: ContractClauses; date: string }[];
  /** CM 01/02 (cmStaff.ts, original DB i ægte tilstand): kontrakttilbud til stabsfolk – svaret kommer som nyhed næste dag */
  cmStaffOffers?: import('./cmStaff').CmStaffOffer[];
  /** computerklubbernes bud på stab (cmStaffMove.ts: 0x84a020/0x8e5d60 – kompensationen 0x8d0780), besvares på `due` */
  cmStaffMoves?: import('./cmStaffMove').CmStaffMove[];
  /** Lokalt spil mod AI-managere (ingen server): værten spiller sine kampe live */
  localMp?: boolean;
  /** Beskeder mellem managere, der går gennem spillet (AI-managere og lokale spil) */
  chat?: ChatMsg[];
  /** Multiplayer: tilbud til staff, der afgøres dagen efter */
  staffBids?: { staff: number; club: number; date: string; wage?: number; war?: boolean; raised?: boolean }[];
  /** Stikpiller i pressen mellem managere */
  jabs?: { id: number; from: string; to: string; date: string; line: number; text: string; fixture?: number; resolved?: boolean }[];
  /** Prestige-væddemål om næste indbyrdes kamp */
  bets?: { id: number; from: string; to: string; fixture: number; amount: number; status: 'proposed' | 'accepted' | 'declined' | 'settled' | 'void'; date: string }[];
  chatRead?: number;
  /** Andre klubbers handler samlet til ugens transferoverblik */
  transferDigest?: TransferDeal[];
  /** Indbyrdes regnskab mellem managere (nøgle "pidA|pidB", sorteret) */
  h2h?: Record<string, H2HRecord>;
  /** Holdsnak til dagens kamp (før kampen / i pausen / efter kampen) */
  matchTalk?: MatchTalk | null;
  dayDone: boolean;
  vacancies: number[]; // klubber uden manager
  /** Hvornår hver stilling blev ledig (klub-id → dato) */
  vacancySince?: Record<number, string>;
  jobOffers: number[];
  lastMonthAward?: string;
  /** Online multiplayer: menneskelige managere og hvem der er "aktiv" lige nu */
  /** engangsrettelser, der er kørt på dette gem (save.ts) */
  fixes?: string[];
  humans?: HumanSlot[];
  active?: string;
  /** Månedens priser i indeværende sæson */
  monthAwards?: MonthAward[];
  /** Øjebliksbillede ved månedens start til månedens priser */
  monthSnap?: { players: Record<number, [number, number, number]>; tables: Record<string, Record<number, number>> };
  /** Sidste handlings-index fra serveren der er indarbejdet i dette øjebliksbillede */
  lastActionIdx?: number;
  pursuits?: Pursuit[];
  /** Ventende pressemøde for den aktive manager */
  press?: PressConf | null;
  /** Databasen spillet er startet fra (udeladt = den moderne) og dens ligaregler */
  /** originalens systemer ved spilstarten (newgame.ts CM_SAVE_VER) – mangler i gamle gemte spil, der kan konverteres (cmConvert.ts) */
  cmSaveVer?: number;
  /** (21/11) ønskelisternes hængende pladser og reservekampene er rettet/slået til (save.ts repairOldMarket; nye spil fra start) */
  cmSlFix?: 1;
  /** originalens vejr (cmWeather.ts, Weather 0x922810/0x922ee0): sidste opdaterede dag (dagnummer) og byernes fire bytes pakket (by-id → b0|b1<<8|b2<<16|b3<<24) */
  cmWx?: { d: number; c: Record<number, number> };
  /** (cmWeather.ts) de vejrudsatte kampes gamle poster (+0x43 = 0xfe, vist som "P-P" på den oprindelige dato) – kopien med den nye dato er
   *  kampen i `fixtures` */
  cmPP?: Fixture[];
  /** (MODERN_PARITY 12) 2026/27 i ægte tilstand: databasens vejrtabeller (world-cm.json `wx` – weather.cfg's områder og pr. klub [by, område,
   *  kapacitet, overdækket, undersoil heating]); slår originalens vejr til (cmWxOn) */
  /** moderne pokalregler (2026/27-databasen): FA Cup uden omkampe, Liga Cup direkte straffe */
  cmCupModern?: boolean;
  cmWxTab?: { r: [number, string, number[][]][]; c: Record<number, [number, number, number, number, number]> };
  dbKind?: 'cm0102';
  /** den originale databases udgave ('3.9.60' | '3.9.65' | '3.9.68'); mangler = 3.9.60 (eller 3.9.68 i meget gamle spil) */
  dbVersion?: string;
  /** Sæsonen databasen startede i (2001 = den originale 01/02, 2026 = October 2026-opdateringen) */
  dbYear?: number;
  /** dommere fra databasen (officials.dat – CMWorld.officials): [fornavn, efternavn, nation, Discipline 0-20 (0 = ikke vurderet), 0x27, +0x1a, …] */
  officials?: [string, string, number, number, number, number, ...number[]][];
  /** originalens dommerpuljer (officials-manager [0xb74340], bygget ved spilstarten 0x79bf60 – cmOfficials.ts) */
  cmRefs?: import('./cmOfficials').CmOfficials;
  customRules?: Record<string, import('./leagues').LeagueRules>;
  /** Kosmetiske AI-tekster (artikler, fanindlæg …) – påvirker ikke spillets regler */
  aiText?: Record<string, string>;
  /** Draft-liga: fiktive klubber draftet fra de 500 bedste spillere (ingen økonomi, transfers eller staff) */
  draft?: DraftInfo;
}

export interface DraftSettings {
  /** Antal gange hvert hold møder hinanden */
  rounds: number;
  playoff: 'none' | 'final' | 'semis';
  /** Spillere hvert hold må beholde til næste sæsons draft */
  keepers: number;
  injuries: boolean;
  /** Draftform: skiftevis (snake) eller auktion med budget */
  format?: 'snake' | 'auction';
  /** Spillerpulje: tom = hele verden, en ligas id (fx 'DK1') eller en nationalitet ('n:<nationens indeks>') */
  pool?: string;
}

export interface DraftHistoryEntry {
  season: number;
  champion: number;
  runnerUp?: number;
  playoffWinner?: number;
  topScorer?: { name: string; goals: number; club: number };
  table: { club: number; pts: number; gd: number }[];
}

export interface DraftAllTime { club: number; p: number; w: number; d: number; l: number; gf: number; ga: number; pts: number; titles: number; playoffs: number }

export interface DraftInfo {
  settings: DraftSettings;
  /** Draft-sæson (1, 2, …) */
  season: number;
  history: DraftHistoryEntry[];
  allTime: Record<number, DraftAllTime>;
  seasonOver?: boolean;
}

export interface SeasonSummary {
  season: number;
  comps: { id: string; name: string; winner: number; runnerUp?: number; topScorer?: [number, number]; best?: number; young?: number; teamOfYear?: number[]; surprise?: { club: number; expected: number; actual: number } }[];
  /** Årets spiller i verden (top 10) */
  ballonDor?: number[];
  ballonDorNames?: [string, number][];
  managerOfYear?: { name: string; club: number; comp: string };
  monthAwards?: MonthAward[];
}

export interface MonthAward {
  month: string; // YYYY-MM
  comp: string;
  player: number;
  manager: number; // klub-id
  managerName: string;
}

export type SponsorKind = 'safe' | 'bonus' | 'ambitious';

export interface SponsorDeal {
  kind: SponsorKind;
  base: number; // pr. måned
  winBonus: number; // pr. ligasejr
  trophyBonus: number; // pr. trofæ / opfyldt mål ved sæsonslut
  season: number;
}

export type TalkStage = 'pre' | 'half' | 'post';
export type TalkTone = 'noPressure' | 'motivate' | 'demand' | 'focus' | 'passionate' | 'praise' | 'calm' | 'criticise' | 'disappointed';
export type TalkReaction = 'fired' | 'focused' | 'neutral' | 'complacent' | 'nervous' | 'angry' | 'deflated';

export interface MatchTalk {
  fixture: number;
  /** Faktor pr. spiller til kampmotoren (fra seneste snak før/under kampen) */
  boosts: Record<number, number>;
  done: TalkStage[];
}

/** Besked mellem managere. Tekst fra mennesker, eller en tekstnøgle (AI-managere) så den vises på læserens sprog */
export interface ChatMsg {
  id: number;
  from: string;
  to: string;
  date: string;
  text?: string;
  key?: string;
  params?: Record<string, string | number>;
}

/** Indbyrdes regnskab mellem to managere – set fra den første (a) i nøglen */
export interface H2HRecord {
  a: string; b: string;
  w: number; d: number; l: number;
  gf: number; ga: number;
  /** Største sejr for hver: [mål for, mål imod, dato] */
  bestA?: [number, number, string];
  bestB?: [number, number, string];
  last?: { date: string; fixture: number; gf: number; ga: number; comp: string };
}

/** Det en regen arver fra den pensionerede spiller: land, positioner, ben, potentiale og egenskabsprofil */
export interface RegenSeed { from: string; nation: number; pos: number[]; side: number[]; foot: 'L' | 'R' | 'B'; pa: number; attrs: number[];
  /** (cmRetire.ts) queue_staff_for_regen 0x7a87d0's dato – regen'en laves den dag (uden: ved næste kø-gennemløb) */
  due?: string;
  /** (cmRetire.ts) den pensionerede spillers id – regen'en får hans spillerpost (0x7abac0: staff +0x61 = posten fra køens indgang) */
  fromId?: number;
  /** den pensionerede spillers spillerpost-id (Player.cmRec) – regen'en får posten (0x7abac0: staff +0x61 = puljens post) */
  rec?: number;
  /** (cmRegen.ts) puljepostens anden nation (+8, staff +0x1e) */
  n2?: number;
  /** (cmRegen.ts) puljepostens øvrige bytes, som regen'en arver (0x7abac0): de interne (Player.cmInt), fødderne +0x30/+0x3b, Free Role */
  cmInt?: number[]; feet?: [number, number]; cmFree?: number;
  /** (cmRetire.ts) postens træningsplads (Player.cmTrain – [TM+0x651d] + 6·postens id følger posten): regen'en arver den, og 0x7abac0's
   *  0x538ec0/0x538bc0 trækker effekterne fra og lægger dem på igen (cmTraining.ts regenRebalanceRec) */
  train?: { s: number; w: number; b3: number; b4: number; b5: number } }

/** Den moderne økonomis kalibrering (econ26.ts) */
export interface Modern26 { kw: Record<string, number> }
