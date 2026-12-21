// Samme tilladte felter ved udgivelse og import. Ingen spiller-id'er, dødboldsskytter
// eller modstandere følger med til en anden database.
type Slot = { pos: 'GK'|'SW'|'D'|'DM'|'M'|'AM'|'ST'|'WB'; side: 'L'|'C'|'R'; x: number; y: number };
export interface SharedTactic {
  slots: Slot[];
  team: { mentality: number; passing: number; tempo: number; width: number; closingDown: number; tackling: number;
    marking: 'man'|'zonal'; offside: boolean; counter: boolean; menBehind?: boolean };
  individual: { runs: number; runWithBall: boolean; longShots: number; throughBalls: boolean; crossing: number;
    tightMarking: boolean; freeRole: boolean; holdUp?: boolean; run?: {x: number; y: number};
    passing?: number; tackling?: number; closingDown?: number; setPieces?: number; cm?: { lo: number; hi: number; tb: number } }[];
  cmFlags?: number;
  positions?: { masks: number[]; masks2: number[]; posts: number[][] };
}
const point = (n: unknown) => typeof n === 'number' && n >= 0 && n <= 100;
const num = (n: number, max = 2) => Number.isInteger(n) && n >= 0 && n <= max ? n : 1;
const word = (n: number) => Number.isInteger(n) && n >= -2147483648 && n <= 4294967295;
export function sharedTactic(raw: unknown): SharedTactic | undefined {
  const t = raw as SharedTactic | undefined;
  if (!t?.team || !Array.isArray(t.slots) || !Array.isArray(t.individual) ||
      t.slots.length !== 11 || t.individual.length !== 11) return;
  const slots: Slot[] = [];
  for (const s of t.slots) {
    if (!s || !point(s.x) || !point(s.y) || !['L','C','R'].includes(s.side) ||
      !(slots.length ? ['SW','D','DM','M','AM','ST','WB'] : ['GK']).includes(s.pos)) return;
    slots.push({ pos: s.pos, side: s.side, x: s.x, y: s.y });
  }
  if (t.individual.some(i => !i || typeof i !== 'object')) return;
  const b = t.team;
  const result: SharedTactic = {
    slots,
    team: { mentality: num(b.mentality, 4), passing: num(b.passing), tempo: num(b.tempo), width: num(b.width),
      closingDown: num(b.closingDown), tackling: num(b.tackling), marking: b.marking === 'man' ? 'man' : 'zonal',
      offside: !!b.offside, counter: !!b.counter, menBehind: !!b.menBehind },
    individual: t.individual.map(i => ({
      runs: num(i.runs), runWithBall: !!i.runWithBall, longShots: num(i.longShots), throughBalls: !!i.throughBalls,
      crossing: num(i.crossing), tightMarking: !!i.tightMarking, freeRole: !!i.freeRole, holdUp: !!i.holdUp,
      ...(i.run && point(i.run.x) && point(i.run.y) ? { run: { x: i.run.x, y: i.run.y } } : {}),
      ...(i.passing !== undefined ? { passing: num(i.passing) } : {}),
      ...(i.tackling !== undefined ? { tackling: num(i.tackling) } : {}),
      ...(i.closingDown !== undefined ? { closingDown: num(i.closingDown) } : {}),
      ...(i.setPieces !== undefined ? { setPieces: num(i.setPieces) } : {}),
      ...(i.cm && word(i.cm.lo) && word(i.cm.hi) ? { cm: { lo: i.cm.lo, hi: i.cm.hi, tb: num(i.cm.tb, 255) } } : {}),
    })),
  };
  if (t.cmFlags !== undefined && word(t.cmFlags)) result.cmFlags = t.cmFlags;
  const p = t.positions;
  if (p && [p.masks,p.masks2].every(a => Array.isArray(a) && a.length === 11 && a.every(word)) &&
    Array.isArray(p.posts) && p.posts.length === 11 && p.posts.every(a => Array.isArray(a) && a.length === 24 &&
      a.every(v => Number.isInteger(v) && v >= 0 && v <= 35 * 256 + 26 && (v & 255) <= 26))) {
    result.positions = { masks: p.masks, masks2: p.masks2, posts: p.posts };
  }
  return result;
}
