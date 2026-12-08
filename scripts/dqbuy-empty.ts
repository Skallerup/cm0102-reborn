// dq-buy: oraklets tomme spillerpladser (+0x13 = −1, +0xf = −1) i gruppe 2/3 på DATE – pladsens (+0x23) tidligere indehaver bagud dag for dag
// og hvad der er sket med ham (klub nu, job, lejet). ORACLE-only.  DATE=2001-11-12 GROUPS=2,3 npx tsx scripts/dqbuy-empty.ts
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { SparseMem } from '../src/game/cmMem';
const DATE = process.env.DATE ?? '2001-11-12', FROM = process.env.FROM ?? '2001-07-14';
const GROUPS = new Set((process.env.GROUPS ?? '2,3').split(','));
const TIER: Record<string, string> = { 'English Premier Division': 'P', 'English First Division': '1', 'English Second Division': '2', 'English Third Division': '3' };
const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!;
const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
type Sl = { k: number; role: number; f: number; h: number; b17: number; g: number };
function slots(m: SparseMem, cix: number): Sl[] { const slm = m.u32(m.u32(0xde1f54) + 0x856); const b = m.u32(m.u32(slm + 0xdc) + 9 * cix); const o: Sl[] = []; if (!b) return o;
  for (let i = 0; i < 40; i++) { const s = b + 0x25 * i; o.push({ k: m.u8(s + 0x23), role: m.u8(s), f: m.s32(s + 0xf), h: m.s32(s + 0x13), b17: m.s32(s + 0x17), g: (m.u8(s + 0x24) >> 1) & 0xf }); } return o; }
const days = ix.snaps.filter((x) => x.iso >= FROM && x.iso <= DATE);
const mE = loadDaySnap(ix, days[days.length - 1]);
const C = mE.u32(0xae23b4), nc = mE.s32(0xae235c), St = mE.u32(0xae23bc);
const grp = (m: SparseMem, cix: number) => { const a = C + 0x245 * cix; if (str(m, m.u32(a + 0x53) + 4) !== 'England') return 'X'; const dv = m.u32(a + 0x57); return TIER[dv ? str(m, dv + 4) : ''] ?? 'NL'; };
const pn = (m: SparseMem, id: number) => { const st = St + 0x6e * id; return str(m, m.u32(st + 0xc)) || `${str(m, m.u32(st + 4))} ${str(m, m.u32(st + 8))}`; };
const empty: { cix: number; k: number; g: number }[] = [];
let nEmpty = 0, nSlots = 0;
for (let c = 0; c < nc; c++) { if (!GROUPS.has(grp(mE, c))) continue; for (const s of slots(mE, c)) { if (s.role !== 0xb) continue; nSlots++; if (s.h === -1 && s.f === -1) { nEmpty++; empty.push({ cix: c, k: s.k, g: s.g }); } } }
console.log(`${DATE}: spillerpladser ${nSlots}, tomme (h=f=−1) ${nEmpty}`);
// bagud: sidste dag med en indehaver i samme +0x23
const last = new Map<string, { d: string; h: number; f: number }>(); const firstEmpty = new Map<string, string>();
for (let i = days.length - 1; i >= 0 && last.size < empty.length; i--) {
  const m = loadDaySnap(ix, days[i]);
  for (const e of empty) { const key = `${e.cix}:${e.k}`; if (last.has(key)) continue; const s = slots(m, e.cix).find((x) => x.k === e.k); if (!s) continue;
    if (s.h >= 0 || s.f >= 0) last.set(key, { d: days[i].iso, h: s.h, f: s.f }); else firstEmpty.set(key, days[i].iso); }
}
const cnt = new Map<string, number>();
for (const e of empty) { const key = `${e.cix}:${e.k}`, L = last.get(key), club = str(mE, C + 0x245 * e.cix + 4);
  let what = 'tom hele perioden';
  if (L) { const id = L.h >= 0 ? L.h : L.f; const st = St + 0x6e * id, ca = mE.u32(st + 0x39), cl = ca ? str(mE, ca + 4) : '-', job = mE.u8(st + 0x3d);
    const still = holdsElsewhere(e.cix, id); const mL = loadDaySnap(ix, days.find((x) => x.iso === L.d)!); const caL = mL.u32(St + 0x6e * id + 0x39); const clL = caL ? str(mL, caL + 4) : '-';
    what = `${L.h >= 0 ? 'indehaver' : 'mål'} ${pn(mE, id)} → ${cl === club ? 'samme klub' + still : cl === '-' ? 'klubløs' : 'anden klub ' + cl} job${job} [sidst: klub ${clL}]`;
    const k = (L.h >= 0 ? 'h:' : 'f:') + (cl === club ? 'samme' + still : cl === '-' ? 'fri' : 'anden'); cnt.set(k, (cnt.get(k) ?? 0) + 1); }
  else cnt.set('tom', (cnt.get('tom') ?? 0) + 1);
  console.log(`${club.padEnd(22)} #${String(e.k).padStart(2)} g${e.g} tom fra ${firstEmpty.get(key) ?? '?'} (sidst ${L?.d ?? '-'}): ${what}`);
}
function holdsElsewhere(cix: number, id: number) { const s = slots(mE, cix).find((x) => x.h === id); return s ? ` (nu indehaver #${s.k})` : ' (ingen plads)'; }
console.log([...cnt].map(([k, v]) => `${k} ${v}`).join(', '));
