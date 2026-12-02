// Lejeaftaler, der slutter FØR slutdatoen i oraklet (daglige billeder s1-3.9.60-e1): hvad sker der den dag?
//   npx tsx scripts/k7-loan-early.ts [fra] [til]
// Pr. tidligt sluttet leje: dagen, slutdatoen, lejekontraktens +0x35 (dagen før), hovedkontraktens klub før/efter (salg?), og om spilleren
// stadig har en lejekontrakt (ny leje).
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
const ix = readDaySnapIndex(process.env.DIR ?? DEFAULT_DAYSNAP)!;
const from = process.argv[2] ?? '2001-07-14', to = process.argv[3] ?? '2002-06-30';
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : `?${y}`);
interface L { end: string; st: number; lclub: number; pclub: number; raw: string }
let prev: Map<number, L> | null = null, prevIso = '';
const why: Record<string, number> = {};
for (const e of ix.snaps.filter((s) => s.iso >= from && s.iso <= to)) {
  const m = loadDaySnap(ix, e);
  const n = m.s32(0xae2364), rows = m.u32(0xae2d0c), K = m.u32(m.u32(0xae1050));
  const cur = new Map<number, L>(), main = new Map<number, number>();
  for (let id = 0; id < n; id++) {
    const ki = m.s32(rows + 79 * id), li = m.s32(rows + 79 * id + 4);
    if (ki >= 0) main.set(id, m.s32(K + 80 * ki + 4));
    if (li < 0) continue;
    const k = K + 80 * li;
    let raw = ''; for (let i = 0; i < 80; i++) raw += m.u8(k + i).toString(16).padStart(2, '0');
    cur.set(id, { end: dayIso(m.s16(k + 0x2d), m.u16(k + 0x2f)), st: m.u8(k + 0x35), lclub: m.s32(k + 4), pclub: ki >= 0 ? m.s32(K + 80 * ki + 4) : -1, raw });
  }
  if (prev) for (const [id, v] of prev) {
    if (cur.has(id) && cur.get(id)!.lclub === v.lclub) continue;
    if (v.end <= e.iso) continue;                               // slutdatoen nået: normal
    const nowMain = main.get(id) ?? -2;
    const kind = cur.has(id) ? 'ny leje' : nowMain !== v.pclub ? (nowMain === v.lclub ? 'købt af lejeren' : nowMain < 0 ? 'ingen kontrakt' : 'solgt/anden klub') : 'tilbage hos moderklubben';
    const key = `${kind} st=${(v.st & 0x3f)}`;
    why[key] = (why[key] ?? 0) + 1;
    if (process.env.V) console.log(`${e.iso} id ${id} slut ${v.end} st ${v.st.toString(16)} leje ${v.lclub} mor ${v.pclub} → ${nowMain} ${kind}${process.env.RAW ? ' ' + v.raw : ''}`);
  }
  prev = cur; prevIso = e.iso;
}
console.log(prevIso, JSON.stringify(why));
