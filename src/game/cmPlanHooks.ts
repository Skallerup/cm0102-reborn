// Trupplanens kroge (cmSquadPlanGame.ts kalder, cmStaffMove.ts registrerer) – eget bladmodul uden kørselsimports,
// så importcirklen cmStaffMove ↔ cmSquadPlanGame ikke kan møde arrays, der endnu ikke er oprettet.
import type { GameState } from './types';

/** 0x84a020's tal for buddets lodtrækning: klubbens omdømme +0x80, [esp+0xf] (0x844540(klub, 0xb) + 0x53c590(klub, 0, 0) + løkkens spillerbud)
 *  og om klubbens division er gyldig (+0x57 → indeks i [0, [0xae2378]) med [0xadadfc][indeks] ≠ 0) */
export interface StaffBidCtx { rep: number; cnt: number; div: boolean }
/** efter en kørsel af trupplanen: (spil, klub, 0x7bca90's T, åbne spillerpladser, første kørsel efter et managerskifte i en computerklub,
 *  kørslens 0x600a50(klub, 1, 1, 0, 0) – menneskets klub, også på ferie: halens menneskegrene 0x83ede7/0x83eef7/0x83f22a) */
export const afterPlanHooks: ((g: GameState, cid: number, T: number, openPlayerSlots: number, fire: boolean, hum: boolean) => void)[] = [];
/** efter 0x83b6e0 for klubben (ønskelisterne – pladsernes budget +7 er sat): stabens pladser – cmStaffMove.ts (0x83f3a0's stabsgren i TS) */
export const afterBudgetHooks: ((g: GameState, cid: number) => void)[] = [];
/** 0x84a020's gren for stabspladserne (cmStaffMove.ts): kaldes på klubbens budtidspunkt (cmShortlistGame.ts makeBids) */
export const staffBidHooks: ((g: GameState, cid: number, at: StaffBidCtx) => void)[] = [];
