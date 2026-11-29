// tlife.mts: trupplanens mål (+0xf) på spillerpladser (rolle 0xb, mål ≠ indehaver) på to datoer – oraklets dagsbilleder mod vores snapshots:
// målets dato (+0x1b/+0x1d) i forhold til dagen, budmærket +0x17, og hvad der skete med målene fra dag 1 til dag 2 (står endnu / væk).
// L = de 92 ligaklubber, NL = non-league; planlagt = klubbens tæller +8 på dag 2 < dagene imellem. Kun engelske klubber.   D1=2003-11-30 D2=2003-12-14 S1=<snap.v8.gz> S2=<snap.v8.gz> [ROWS=1] npx tsx scripts/k7u24/tlife.mts
import { join } from 'node:path'; import { homedir } from 'node:os'; import { readFileSync } from 'node:fs'; import { gunzipSync } from 'node:zlib'; import { deserialize } from 'node:v8';
const R = new URL('../../', import.meta.url).pathname;
const { loadDaySnap, readDaySnapIndex } = await import(R + 'scripts/oracle-days');
const D1 = process.env.D1 ?? '2003-11-30', D2 = process.env.D2 ?? '2003-12-14';
const doy = (iso: string) => { const d = new Date(iso + 'T00:00:00Z'); return [Math.round((d.getTime() - Date.UTC(d.getUTCFullYear(), 0, 1)) / 864e5), d.getUTCFullYear()]; };
const rel = (day: number, year: number, iso: string) => { const [d, y] = doy(iso); return (year - y) * 365 + (day - d); };
type T = { club: string; f: number; rel: number; bm: number; g: number; pc: string; cnt: number };
const str = (m: any, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const ENG = new Set<string>(); const LG = new Set<string>(); const CNT2 = new Map<string, number>();
function oracle(iso: string): T[] {
  const ix = readDaySnapIndex(join(homedir(), 'cm0102-engine/oracle/daysnap/s1-3.9.60-y23-e14'))!;
  const m = loadDaySnap(ix, ix.snaps.find((x: any) => x.iso === iso)) as any;
  const slm = m.u32(m.u32(0xde1f54) + 0x856), C = m.u32(0xae23b4), ST = m.u32(0xae23bc);
  const out: T[] = [];
  for (let c = 0; c < 6000; c++) {
    const ca = C + 0x245 * c; const nm = str(m, ca + 4); if (!ENG.has(nm)) continue;
    const base = m.u32(m.u32(slm + 0xdc) + 9 * c); if (!base) continue;
    for (let i = 0; i < 40; i++) {
      const s = base + 0x25 * i; if (m.u8(s) !== 0xb) continue;
      const f = m.s32(s + 0xf), h = m.s32(s + 0x13); if (f < 0 || f === h) continue;
      const pcl = m.u32(ST + 0x6e * f + 0x39);
      out.push({ club: nm, f, rel: rel(m.s16(s + 0x1b), m.u16(s + 0x1d), iso), bm: m.s32(s + 0x17), g: m.u8(s + 0x24), pc: pcl ? str(m, pcl + 4) : '-', cnt: m.u8(m.u32(slm + 0xdc) + 9 * c + 8) });
    }
  }
  return out;
}
function ours(file: string, iso: string): T[] {
  const x = deserialize(gunzipSync(readFileSync(file))) as any; const g = x.g;
  const eng = g.nations.findIndex((n: any) => n.name === 'England');
  const out: T[] = [];
  for (const [cid, st] of Object.entries(g.cmPlan ?? {}) as any) {
    const c = g.clubs[cid]; if (!c || c.nation !== eng) continue;
    ENG.add(c.name); const ln = g.comps?.[c.league]?.name ?? g.leagues?.[c.league]?.name ?? ''; if (/^English (Premier|First|Second|Third) Division$/.test(ln)) LG.add(c.name);
    for (const r of st.s) {
      const [role, , b24, f, h, s17, , day, year] = r; if (role !== 0xb || f < 0 || f === h) continue;
      const p = g.players[f];
      out.push({ club: c.name, f, rel: rel(day, year, iso), bm: s17, g: b24, pc: p && p.club >= 0 ? g.clubs[p.club]?.name ?? '?' : '-', cnt: st.c });
    }
  }
  return out;
}
function rep(tag: string, a: T[], b: T[]) {
  const h = (xs: T[]) => { const o: Record<string, number> = {}; for (const t of xs) { const k = t.rel < 0 ? '<0' : t.rel < 30 ? '0-29' : t.rel < 90 ? '30-89' : t.rel < 130 ? '90-129' : '130+'; o[k] = (o[k] ?? 0) + 1; } return o; };
  const bm = (xs: T[]) => xs.filter((t) => t.bm > -1).length;
  console.log(tag, D1, 'n', a.length, 'bm', bm(a), JSON.stringify(h(a)), '|', D2, 'n', b.length, 'bm', bm(b), JSON.stringify(h(b)));
  const key = (t: T) => t.club + '#' + t.f, kb = new Map(b.map((t) => [key(t), t]));
  let st = 0; const pl: Record<string, number> = {}; for (const t of a) if (kb.has(key(t))) st++;
  // planlagt i vinduet: klubbens tæller på dag 2 < dagene imellem (klubber uden mål på dag 2 slås op i CNT2)
  const days = (Date.parse(D2) - Date.parse(D1)) / 864e5;
  for (const t of a) { const u = kb.get(key(t)); const c2 = CNT2.get(tag + t.club) ?? 999; const k = (LG.has(t.club) ? 'L ' : 'NL ') + (u ? 'står' : 'væk') + (c2 < days ? ' planlagt' : ' ikke planlagt') + (t.bm > -1 ? ' bm' : ''); pl[k] = (pl[k] ?? 0) + 1; }
  console.log(tag, JSON.stringify(pl));
  const lg = (xs: T[]) => xs.filter((t) => LG.has(t.club)).length;
  console.log(tag, 'ligaklubber (92)', D1, lg(a), 'bm', a.filter((t) => LG.has(t.club) && t.bm > -1).length, D2, lg(b), 'bm', b.filter((t) => LG.has(t.club) && t.bm > -1).length, '| non-league', D1, a.length - lg(a), D2, b.length - lg(b));
  const gg = (xs: T[]) => { const o: Record<string, number> = {}; for (const t of xs) { const k = 'g' + ((t.g >> 1) & 0xf) + (t.bm > -1 ? 'b' : ''); o[k] = (o[k] ?? 0) + 1; } return JSON.stringify(o); };
  console.log(tag, 'grupper', D1, gg(a), D2, gg(b));
  console.log(tag, 'mål fra', D1, 'står', st, 'væk', a.length - st, 'nye', b.filter((t) => !a.some((u) => key(u) === key(t))).length);
  if (process.env.ROWS) for (const t of a) console.log(' ', tag, t.club, t.f, 'rel', t.rel, 'bm', t.bm, 'g', t.g, 'nu', t.pc, kb.get(key(t)) ? 'STÅR rel2 ' + kb.get(key(t))!.rel : 'væk');
}
const U1 = ours(process.env.S1!, D1), U2 = ours(process.env.S2!, D2);
// tællerne (+8: dage siden planen, op til 200) og tilstanden (+4) på dag 2 for de engelske klubber
{
  const ix = readDaySnapIndex(join(homedir(), 'cm0102-engine/oracle/daysnap/s1-3.9.60-y23-e14'))!;
  const m = loadDaySnap(ix, ix.snaps.find((x: any) => x.iso === D2)) as any;
  const slm = m.u32(m.u32(0xde1f54) + 0x856), C = m.u32(0xae23b4);
  const hc = (xs: number[]) => { const o: Record<string, number> = {}; for (const v of xs) { const k = v < 14 ? '<14' : v < 50 ? '14-49' : v < 100 ? '50-99' : v < 200 ? '100-199' : '200'; o[k] = (o[k] ?? 0) + 1; } return JSON.stringify(o); };
  const oc: number[] = [], os: Record<number, number> = {};
  for (let c = 0; c < 6000; c++) { const ca = C + 0x245 * c; if (!ENG.has(str(m, ca + 4))) continue; const e = m.u32(slm + 0xdc) + 9 * c; if (!m.u32(e)) continue; oc.push(m.u8(e + 8)); CNT2.set('oraklet' + str(m, ca + 4), m.u8(e + 8)); os[m.u8(e + 4)] = (os[m.u8(e + 4)] ?? 0) + 1; }
  const x = deserialize(gunzipSync(readFileSync(process.env.S2!))) as any; const g = x.g; const eng = g.nations.findIndex((n: any) => n.name === 'England');
  const uc: number[] = [], us: Record<number, number> = {};
  for (const [cid, st] of Object.entries(g.cmPlan ?? {}) as any) { if (g.clubs[cid]?.nation !== eng) continue; uc.push(st.c); CNT2.set('vores' + g.clubs[cid].name, st.c); us[st.st] = (us[st.st] ?? 0) + 1; }
  console.log('tæller', D2, 'oraklet', oc.length, hc(oc), 'tilst', JSON.stringify(os), '| vores', uc.length, hc(uc), 'tilst', JSON.stringify(us));
}

rep('oraklet', oracle(D1), oracle(D2));
rep('vores', U1, U2);
