// sprogtabellen GameState.cmLangTab mod oraklets PlayerStats +0x3c (pre-billedet): poster i rækkefølge. Brug: tsx scripts/_lang-tabcmp.ts <pre.bin> <world.json>
import { readFileSync } from 'node:fs';
import { loadSnap } from './ct-snap';
import { createGame } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { buildLangTable } from '../src/game/cmLanguage';
import { ATTRS } from '../src/game/attributes';
const s8 = (v: number) => (v << 24) >> 24;
const m = loadSnap(process.argv[2]);
const ps = m.u32(0xb74350), b = m.u32(ps + 0x3c), n = m.u32(ps + 0x44);
const orc: string[] = [];
for (let i = 0; i < n; i++) { const e = b + 6 * i; orc.push(`${m.s32(e)}:${s8(m.u8(e + 4))}:${s8(m.u8(e + 5))}`); }
const w = JSON.parse(readFileSync(process.argv[3], 'utf8'));
const eng = w.nations.findIndex((x: { name: string }) => x.name === 'England');
const user = w.clubs.find((c: unknown[]) => c[1] === 'Arsenal')[0];
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' } as never);
const g = gs();
if (process.env.INJ) {
  // oraklets Adaptability (+0x56 – 0x535ea4 trækker de skjulte egenskaber tilfældigt ved starten) skrevet ind, så tabellen bygges forfra
  const S = m.u32(0xae23bc), ai = ATTRS.indexOf('adaptability' as never);
  for (const p of Object.values(g.players)) if (p.cmMemId !== undefined) p.attrs[ai] = s8(m.u8(S + 0x6e * p.cmMemId + 0x56));
  for (const st of Object.values(g.staff)) if (st.cmMemId !== undefined && st.cmHid) st.cmHid[0] = s8(m.u8(S + 0x6e * st.cmMemId + 0x56));
  // INJ=2: også oraklets ankomstdato +0x3e/+0x40 (sub_535a80 0x535cd7 trækker 1996-datoen om med rand(2) – tilfældigt inddata)
  if (process.env.INJ === '2') {
    const jd = (id: number) => { const o = S + 0x6e * id, y = m.u16(o + 0x40), d = (m.u16(o + 0x3e) << 16) >> 16; return y > 1900 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : undefined; };
    for (const x of [...Object.values(g.players), ...Object.values(g.staff)]) if (x.cmMemId !== undefined && x.cmJoined) x.cmJoined = jd(x.cmMemId) ?? x.cmJoined;
  }
  { const h = new Set(w.cmRaw?.hist ?? []); g.cmLangTab = buildLangTable(g, (p) => w.ratings?.[p.id]?.lg, (s) => s.cmId !== undefined && h.has(s.cmId)); }
}
const ours = (g.cmLangTab ?? []).map((e) => `${Math.floor(e / 65536)}:${s8(Math.floor((e % 65536) / 256))}:${s8(e % 256)}`);
let pos = 0; for (let i = 0; i < Math.min(ours.length, orc.length); i++) if (ours[i] === orc[i]) pos++;
const O = new Set(orc), U = new Set(ours);
const onlyO = orc.filter((x) => !U.has(x)), onlyU = ours.filter((x) => !O.has(x));
const who = new Map<number, { k: string; x: any }>();
for (const p of Object.values(g.players)) if (p.cmMemId !== undefined) who.set(p.cmMemId, { k: 'P', x: p });
for (const s of Object.values(g.staff)) if (s.cmMemId !== undefined && !who.has(s.cmMemId)) who.set(s.cmMemId, { k: 'S', x: s });
const kind = (l: string[]) => { const r: Record<string, number> = {}; for (const x of l) { const k = who.get(+x.split(':')[0])?.k ?? '?'; r[k] = (r[k] ?? 0) + 1; } return JSON.stringify(r); };
console.log({ orc: orc.length, ours: ours.length, samePos: pos, inBoth: orc.length - onlyO.length, onlyO: onlyO.length, onlyU: onlyU.length }, 'onlyO', kind(onlyO), 'onlyU', kind(onlyU));
const desc = (s: string) => { const id = +s.split(':')[0]; const w2 = who.get(id); const x = w2?.x; return `${s}${w2?.k ?? '?'} nat=${x ? g.nations[x.nation]?.lang : ''} n2=${x?.cmNation2 ?? ''} cl=${x ? g.nations[g.clubs[x.club || x.cmClub]?.nation]?.lang?.[0] : ''} j=${x?.cmJoined ?? ''} ad=${x?.cmHid?.[0] ?? ''}`; };
console.log('O:', onlyO.slice(0, 15).map(desc).join('\n   '));
console.log('U:', onlyU.slice(0, 15).map(desc).join('\n   '));
