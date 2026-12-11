// naboer i hukommelsens rækkefølge med historik: tsx scripts/_lang-nb.ts <pre.bin> <world.json> <id…>
import { readFileSync } from 'node:fs';
import { loadSnap } from './ct-snap';
import { createGame } from '../src/game/newgame';
import { gs } from '../src/game/state';
const s8 = (v: number) => (v << 24) >> 24;
const m = loadSnap(process.argv[2]);
const ps = m.u32(0xb74350), b = m.u32(ps + 0x3c), n = m.u32(ps + 0x44);
const orc = new Map<number, string[]>();
for (let i = 0; i < n; i++) { const e = b + 6 * i; const id = m.s32(e); (orc.get(id) ?? orc.set(id, []).get(id)!).push(`${s8(m.u8(e + 4))}:${s8(m.u8(e + 5))}`); }
const w = JSON.parse(readFileSync(process.argv[3], 'utf8'));
const eng = w.nations.findIndex((x: { name: string }) => x.name === 'England');
const user = w.clubs.find((c: unknown[]) => c[1] === 'Arsenal')[0];
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' } as never);
const g = gs();
const h = new Set(w.cmRaw?.hist ?? []);
const ours = new Map<number, string[]>();
for (const e of g.cmLangTab ?? []) { const id = Math.floor(e / 65536); (ours.get(id) ?? ours.set(id, []).get(id)!).push(`${s8(Math.floor((e % 65536) / 256))}:${s8(e % 256)}`); }
const pp = new Map<number, string>();
for (const p of Object.values(g.players)) if (p.cmMemId !== undefined) { const lg = w.ratings?.[p.id]?.lg; if (lg) pp.set(p.cmMemId, `P${p.id} lg=${lg.join(',')}`); }
for (const s of Object.values(g.staff)) if (s.cmMemId !== undefined && !pp.has(s.cmMemId) && s.cmId !== undefined && h.has(s.cmId)) pp.set(s.cmMemId, `S${s.cmId} club=${s.club}`);
const ids = [...pp.keys()].sort((a, c) => a - c);
for (const want of process.argv.slice(4).map(Number)) {
  const k = ids.findIndex((x) => x >= want);
  for (const id of ids.slice(Math.max(0, k - 3), k + 3)) console.log(id === want ? '>' : ' ', id, pp.get(id), 'O', (orc.get(id) ?? []).join(' '), 'U', (ours.get(id) ?? []).join(' '));
  console.log('--');
}
// hukommelsens personer omkring de ønskede: oraklets +0x61 og vores type
const S0 = m.u32(0xae23bc);
const byMem = new Map<number, string>();
for (const p of Object.values(g.players)) if (p.cmMemId !== undefined) byMem.set(p.cmMemId, `P${p.id}${w.ratings?.[p.id]?.lg ? ' H' : ''}`);
for (const s of Object.values(g.staff)) if (s.cmMemId !== undefined && !byMem.has(s.cmMemId)) byMem.set(s.cmMemId, `S${s.cmId}${s.cmId !== undefined && h.has(s.cmId) ? ' H' : ''}`);
for (const want of process.argv.slice(4).map(Number)) console.log(want, [...Array(9).keys()].map((d) => want - 4 + d).map((i) => `${i}:${m.u32(S0 + 0x6e * i + 0x61) ? 'p' : 'n'}/${byMem.get(i) ?? '?'}`).join(' '));
