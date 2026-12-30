// Fremdriftsmeldinger fra en dags beregning (Continue Game): sættes kun af ui/dayWorker.ts. Rører hverken spillet eller tilfældighederne –
// kaldene står mellem dagens faser og ændrer ikke rækkefølgen (2001-fingeraftrykket er uændret).
export type DayPhase = 'daily' | 'transfers' | 'contracts' | 'finance' | 'market' | 'news' | 'matches';
export const DAY_PROGRESS: { cb?: (frac: number, phase: DayPhase, i?: number, n?: number) => void; step?: (name: string) => void } = {};
/** frac = brøkdelen af dagen (0..1), phase = hvad der sker (tekst: cl.run.ph.<phase>), i/n = tæller (kampe) */
export const dayProg = (frac: number, phase: DayPhase, i?: number, n?: number): void => {
  SLICE_STATS.phase = phase;
  // Hovedtrådens vagt ser ellers hele kampdagen som én kamp: dato og fase
  // er ens, selv når næste kamp starter. Arbejderen sender allerede fremdrift.
  if (phase === 'matches' && i !== undefined) SLICE_STATS.beat++;
  DAY_PROGRESS.cb?.(frac, phase, i, n);
};
/** Klubskift tæller lokalt som fremdrift. Send ikke klubbens id med i en rapport eller ved genoptagelse af et trin. */
export const reportStep = (name: string): string =>
  name.startsWith('sl.club ') || name.startsWith('sl.bids ') ? 'sl.clubs' : name;
/** (6/12, Continue-hæng) finere trin inden for en fase: kun en tekst i SLICE_STATS.phase (+ en valgfri melding fra arbejderen) – rører hverken spillet eller tilfældighederne */
export const dayStep = (name: string): void => { SLICE_STATS.phase = name; DAY_PROGRESS.step?.(reportStep(name)); };
/** målinger (sim.ts sliceDay): dagens længste trin mellem to yield (ms) og fasen, det sluttede i */
export const SLICE_STATS = { phase: '' as string, maxMs: 0, maxAt: '', beat: 0 };
/** (7/12, ContinueStalled: contractManager) fremdrift inden for et langt trin (pr. spiller): bjælken rykker (frac fra..til, tæller i/n som 'contracts'), og
 *  SLICE_STATS.beat tælles op, så hænge-vagten ser liv. Sætter ikke SLICE_STATS.phase (trinnets navn bevares) og rører hverken spillet eller tilfældighederne. */
export const dayBeat = (from: number, to: number, i: number, n: number, phase: DayPhase = 'contracts'): void => { SLICE_STATS.beat++; DAY_PROGRESS.cb?.(from + (to - from) * (n ? i / n : 1), phase, i, n); };
// Én skala for både arbejderen og hovedtråden. Den gamle klubløkke
// meldte 3–14 % efter 21 %, fordi den var flyttet til efter økonomien.
export const DAY_AT = {
  contracts: 0.09, staff: 0.34, finance: 0.39, transfers: 0.42, clubs: 0.47,
  bids: 0.61, daily: 0.62, offers: 0.65, market: 0.74, news: 0.77, matches: 0.8,
};
/** (13/12) levetegn inde i et ikke-afbrydeligt trin (engangsopbygninger af hukommelsen): kun SLICE_STATS.beat tælles op – ingen bjælke, ingen spil-/tilfældighedsændring */
export const dayTick = (): void => { SLICE_STATS.beat++; };

// (5/12, telefoner: Continue i hovedtråden frøs hele dagen – 8–35 s uden at siden reagerede, og spilleren genindlæste) dagens kode er også en
// generator: `yield` står kun MELLEM dagens trin (faser, klubber i ønskelisternes løkke, kampe) og ændrer hverken rækkefølgen eller tilfældighederne.
// Den synkrone dag (drain) og den, der giver browseren plads undervejs (sim.ts runUntil sliceMs), regner præcis det samme (scripts/day-worker-check.ts SLICE=n).
export type DayGen<T = void> = Generator<void, T, void>;
/** kør generatoren færdig i ét stræk (den synkrone dag, som før) */
export function drain<T>(it: DayGen<T>): T { for (;;) { const r = it.next(); if (r.done) return r.value; } }
/** generatoren inde i et af modulernes områder (withMemScope, withSharedPersons): området sættes kun, mens generatoren regner – ikke mens browseren
 *  har pladsen (skærmene ser aldrig et halvt område); `enter` sætter samme områdeobjekt hver gang og giver funktionen, der sætter det forrige tilbage */
export function* inScope<T>(enter: () => () => void, it: DayGen<T>): DayGen<T> {
  for (;;) {
    const leave = enter();
    let r: IteratorResult<void, T>;
    try { r = it.next(); } finally { leave(); }
    if (r.done) return r.value;
    yield;
  }
}
/** sand, mens en dag er midt i sin beregning i hovedtråden og har givet browseren plads (autogemmet venter – save.ts flushAutosave) */
export const IN_DAY = { on: false };
