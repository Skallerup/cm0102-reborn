// Originalens poster som maskinlæsbart skema (4/12-2026) – én kilde til (1) hukommelsesbroen, der bygger posterne af spillets tilstand
// (cmSlMem.ts writeRec/writeWant/writePref/zeroId bruger forskydningerne herfra), og (2) navnene i den mekanisk oversatte kode
// (~/cm0102-engine/tools/x86lift.py læser denne fil: typer følges fra globalerne, argumenterne og pegerfelterne, og felter skrives som
// `(esi + 0x39 /*staff.club*/)`). Formatet læses af et regulært udtryk i x86lift.py – hold én post pr. `rec(…)` og ét felt pr. linje:
//   navn: [forskydning, 'type']   typer: u8 s8 u16 s16 u32 s32 f32 f64 date (8 bytes: dag s16, år s16, skudår s32) ptr:<post> arr:<post>
// Kun felter, hvis betydning er kendt fra koden/noterne; ukendte felter vises som `post+0x…` i den oversatte kode.
// Kilder: cmMem.ts G, cmSlMem.ts (buildSlMem/buildSlWantMem), cmWageGame.ts, ~/cm0102-engine/notes/board/notes-E2-score.md.

type FieldType = string;
type Fields = Record<string, readonly [number, FieldType]>;
type Offsets<F extends Fields> = { readonly [K in keyof F]: number } & { readonly size: number; readonly name: string };
function rec<F extends Fields>(name: string, size: number, fields: F): Offsets<F> {
  const o: Record<string, number | string> = { size, name };
  for (const [k, v] of Object.entries(fields)) o[k] = v[0];
  return o as unknown as Offsets<F>;
}

/** personen (staff) à 0x6e bytes – [0xae23bc] + 0x6e · id */
export const STAFF = rec('staff', 0x6e, {
  id: [0x00, 's32'],
  dob: [0x10, 'date'],
  age: [0x18, 'u8'],
  nation: [0x1a, 'ptr:nation'],
  nation2: [0x1e, 'ptr:nation'],
  caps: [0x22, 'u8'],
  intClub: [0x24, 'ptr:club'],          // landsholdets klubpost (writeNatClubs, cmMediaGame.ts)
  club: [0x39, 'ptr:club'],
  job: [0x3d, 'u8'],                    // 0xb = spiller
  joined: [0x3e, 'date'],               // klubløs siden / ankomst
  contractEnd: [0x46, 'date'],
  value: [0x52, 's32'],
  adaptability: [0x56, 'u8'],
  ambition: [0x57, 'u8'],
  determination: [0x58, 'u8'],
  loyalty: [0x59, 'u8'],
  pressure: [0x5a, 'u8'],
  professionalism: [0x5b, 'u8'],
  sportsmanship: [0x5c, 'u8'],
  temperament: [0x5d, 'u8'],
  player: [0x61, 'ptr:player'],
  pref: [0x65, 'ptr:pref'],
  nonPlayer: [0x69, 'ptr:nonplayer'],
});

/** spillerposten (staff +0x61) à 0x46 bytes */
export const PLAYER = rec('player', 0x46, {
  b4: [0x04, 'u8'],
  ca: [0x05, 's16'],
  pa: [0x07, 's16'],
  repCurrent: [0x09, 's16'],
  repHome: [0x0b, 's16'],
  repWorld: [0x0d, 's16'],
  posGk: [0x0f, 's8'],
  posSweeper: [0x10, 's8'],
  posDefender: [0x11, 's8'],
  posDefMid: [0x12, 's8'],
  posMidfielder: [0x13, 's8'],
  posAttMid: [0x14, 's8'],
  posAttacker: [0x15, 's8'],
  posWingBack: [0x16, 's8'],
  sideRight: [0x17, 's8'],
  sideLeft: [0x18, 's8'],
  sideCentre: [0x19, 's8'],
});

/** ikke-spillerposten (staff +0x69): managerens/trænerens egenskaber */
export const NONPLAYER = rec('nonplayer', 0x40, {
  ca: [0x04, 's16'],
  pa: [0x06, 's16'],
});

/** præferenceposten (staff +0x65) à 0x40 bytes: +4 + 4k favoritterne (k < 6 klubber, ellers personer) */
export const PREF = rec('pref', 0x40, {
  favClubs: [0x04, 'ptr:club'],
  favStaff: [0x1c, 'ptr:staff'],
});

/** CONTRACT_MANAGER-rækken pr. person à 79 bytes – [0xae2d0c] + 79 · id */
export const ROW = rec('row', 79, {
  contract: [0x00, 's32'],              // kontraktens indeks (−1 = ingen)
  loan: [0x04, 's32'],                  // lejekontraktens indeks (−1 = ingen)
  staffState: [0x0a, 'u8'],
  slFlags: [0x0b, 'u8'],                // bit 0x10 pension meldt, nederste 4 bit ønskelisternes tæller
});

/** kontrakten à 80 bytes – CONTRACT_MANAGER [0xae1050] +0 + 80 · indeks */
export const CONTRACT = rec('contract', 80, {
  staffId: [0x00, 's32'],
  clubId: [0x04, 's32'],
  wage: [0x0c, 's32'],
  bonus: [0x10, 's32'],                 // 3 × s32
  clauses: [0x1c, 'u8'],                // 5 × u8
  clauseFee: [0x21, 's32'],
  start: [0x25, 'date'],
  end: [0x2d, 'date'],
  type: [0x35, 'u8'],                   // & 0x3f: 1 udløbet, 2 normal, 5 prøve; 0x80 deltid
  b3d: [0x3d, 'u8'],
  b3e: [0x3e, 'u8'],
  b3f: [0x3f, 'u8'],
  b44: [0x44, 'u8'],
  b45: [0x45, 's32'],
  bosman: [0x49, 'u8'],
  b4a: [0x4a, 's32'],
  b4e: [0x4e, 'u8'],
  b4f: [0x4f, 'u8'],
});

/** CONTRACT_MANAGER ([0xae1050]): +0 kontrakterne */
export const CONTRACT_MGR = rec('contractMgr', 0x10, {
  contracts: [0x00, 'arr:contract'],
});

/** klubben à 0x245 bytes – [0xae23b4] + 0x245 · id */
export const CLUB = rec('club', 0x245, {
  id: [0x00, 's32'],
  nation: [0x53, 'ptr:nation'],
  stadium: [0x69, 'ptr:stadium'],
  crowd: [0x73, 's32'],
  rivals: [0xb3, 'ptr:club'],           // 3 × peger
  manager: [0xcf, 'ptr:staff'],
  euro: [0x1db, 's32'],
});

/** landet à 0x200 bytes */
export const NATION = rec('nation', 0x200, {
  id: [0x00, 's32'],
  continent: [0x71, 'ptr:continent'],
  b76: [0x76, 'u8'],
  language: [0x77, 'u8'],
  b7e: [0x7e, 'u8'],
  b7f: [0x7f, 'u8'],
  b85: [0x85, 'u8'],
  w8e: [0x8e, 's16'],
  loaded: [0xfc, 's32'],
  selected: [0x11c, 'u8'],              // 2 = indlæst (Select League(s))
});

/** stadion (club +0x69) */
export const STADIUM = rec('stadium', 0x80, {
  city: [0x38, 'ptr:city'],
});

/** globalerne: adresse og type (arr: en peger til poster i række; ptr: en peger til én post) */
export const GLOBALS = rec('globals', 0, {
  STAFF_COUNT: [0xae2364, 's32'],
  STAFF: [0xae23bc, 'arr:staff'],
  CLUBS: [0xae23b4, 'arr:club'],
  TODAY: [0xae2c90, 'date'],
  SLICE: [0xae2c88, 's32'],
  CONTRACT_MANAGER: [0xae1050, 'ptr:contractMgr'],
  ROWS: [0xae2d0c, 'arr:row'],
  LAST_CONTRACT: [0xae1080, 'ptr:contract'],
  DATE_2330: [0xae2330, 'date'],
  AFTER_2330: [0xae233c, 's32'],
});

/** kendte argumenter (stakkens ord efter returadressen; this = ecx) – typerne følges ind i funktionen */
export const ARGS: Record<number, { this?: string; args: string[] }> = {
  0x846920: { args: ['ptr:staff', 'ptr:club'] },
  0x844780: { args: ['ptr:staff', 'ptr:club'] },
  0x69d1b0: { args: ['ptr:staff', 'ptr:club', 'ptr:staff'] },
  0x69fc60: { args: ['ptr:staff'] },
  0x5407e0: { args: ['ptr:staff'] },
  0x5a0590: { args: ['ptr:club'] },
  0x53b900: { args: ['ptr:club'] },
  0x600a50: { args: ['ptr:club'] },
};
