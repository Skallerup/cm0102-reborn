// Skygge (exact-regenq2, 13/12): spillets 0x7abac0-port (cmRegen.regenPreClub – alt før klubben, 0x7abcd4–0x7ace62) på oraklets før-billede
// af fasen 0x7a65d0 med ORAKLETS rand pr. regen, sammenlignet med efter-billedet.
//   npx tsx scripts/regen-shadow.ts <snap-mappe> <dag> <år>        (ph-7abac0-keep-snap: 264 2001, 16 2002, 82 2002)
// Kø/pulje: PLAYER_REGEN [0xb7434c] +0x10/+0x14 (12 B: person, dato), +0x3c/+0x40 (16 B: spillerpostens nr. ([0xae23c4] + 70·nr), nation, anden nation, person).
// Rand: log-linjerne "R n kalder = v"; før-klub-delen = kaldere i [0x7abac0, 0x7ace65), klubdelen har altid ≥ 1 rand (0x7ace90 …) → segmenter.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadSnap } from './ct-snap';
import { regenPreClub, regenClub, regenSign, regenCanSign, notOfNation, type RegenEnv, type RegenClubEnv, type RegenView } from '../src/game/cmRegen';
import type { CmCtx } from '../src/game/cmMem';
import { GEN } from '../src/game/cmGen';
import { GEN_CT } from '../src/game/cmGen/indexCt';
import { registerImpl, TRACE } from '../src/game/cmGen/x86';
import { npShown } from '../src/game/cmBoard';
import { KEY_NATION_GLOBALS } from '../src/game/cmKeyIds';
import { regenRebalanceRec, REC_KEYS } from '../src/game/cmTraining';
import type { RegenSeed } from '../src/game/types';
import { initialContract_85e960 } from '../src/game/cmContractInit';
import { defaultStaffContract_864550, defaultWageUnset_862720, setStaffIdf } from '../src/game/cmWage';
import { cmMemCall } from '../src/game/cmWageGame';

const [dir, day, year] = process.argv.slice(2);
const tag = `7a65d0-${day}-${year}`;
const m = loadSnap(join(dir, `pre-${tag}.bin`)), mp = loadSnap(join(dir, `post-${tag}.bin`));
const s8 = (v: number) => (v << 24) >> 24;
const NAT = m.u32(0xae23a8), NN = m.s32(0xae2350), NS = 0x122;
const natIdx = (ptr: number) => (ptr ? (ptr - NAT) / NS : -1);
const env: RegenEnv = {
  year: +year, nNations: NN,
  cont: (n) => m.u32(NAT + NS * n + 0x71) !== 0,
  n88: (n) => m.s32(NAT + NS * n + 0x88),
  loaded: (n) => m.u8(NAT + NS * n + 0x11c) !== 0,
  k: { England: m.s32(0x9cf2e4), France: m.s32(0x9cf300), Germany: m.s32(0x9cf314), Italy: m.s32(0x9cf360), Spain: m.s32(0x9cf488),
    Holland: m.s32(0x9cf338), 'Pays Basque': m.s32(0x9cf424) },
};
// klub-adapter (0x7ad0e0/0x7ad590): klubtabellen [0xae23b4] (0x245 B), de oversatte primitiver (0x53c590 trup, 0x540a50 reserve, 0x600a50 menneske)
// på billedet; CLUBOFF=1 springer klubdelen over
const missing = new Map<number, number>();
const cx = { m, rand: () => { throw new Error('rand i en klub-primitiv'); }, call: (a: number) => { missing.set(a, (missing.get(a) ?? 0) + 1); return 0; } } as unknown as CmCtx;
for (const [kk, f] of Object.entries({ ...GEN, ...GEN_CT })) registerImpl(+kk, f as Parameters<typeof registerImpl>[1], true);
const GF = { ...GEN, ...GEN_CT } as unknown as Record<number, (c: CmCtx, e: number, a: number[]) => number>;
const CL = m.u32(0xae23b4), NCL = m.s32(0xae235c) - 2 * NN, cp = (c: number) => (CL + 0x245 * c) >>> 0;
const SCR = 0x7fff0000;
const kN: Record<string, number> = {};
for (const [a, nm] of KEY_NATION_GLOBALS) kN[nm] = m.s32(a);
const PRG = m.u32(0xb7434c);
const cenv: RegenClubEnv = {
  k: kN, ids: () => Array.from({ length: NCL }, (_, i) => i),
  list: (n) => {
    const out: number[] = [], L = m.u32(m.u32(PRG) + 4 * n);
    if (!L) return out;
    for (let nd = m.u32(L + 2), i = 0; nd && i < m.s16(L); nd = m.u32(nd + 6), i++) out.push(m.s32(m.u32(nd)));
    return out;
  },
  exists: () => true,
  nation: (c) => { const p = m.u32(cp(c) + 0x53); return p ? m.s32(p) : -1; },
  rep: (c) => m.s16(cp(c) + 0x80), fac: (c) => s8(m.u8(cp(c) + 0x7f)),
  squadN: (c) => s8(GF[0x53c590](cx, 0, [cp(c), 0, 0])),
  reserve: (c) => { m.w32(SCR, 0); return GF[0x540a50](cx, 0, [cp(c), SCR, 1]) !== 0 && m.u32(SCR) === 0; },
  divComp: (c) => { const d = m.u32(cp(c) + 0x57); return !!d && m.u32(m.u32(0xadadfc) + 4 * m.s32(d)) !== 0; },
  turkTop: (c) => { const d = m.u32(cp(c) + 0x57); return !!d && m.s32(d) === m.s32(0x9cf8d8); },
  human: (c) => GF[0x600a50](cx, 0, [cp(c), 1, 1, 0, 0]) !== 0,
  mood: (c) => s8(m.u8(m.u32(0xae2d14) + 6 * c + 4)),
  mgr: (c) => {
    const st = m.u32(cp(c) + 0xcf), np = st ? m.u32(st + 0x69) : 0;
    return np ? { b22: s8(m.u8(np + 0x22)), jp: npShown(m.s16(np + 4), m.u8(np + 0x18)) } : undefined;
  },
  is: (c, ...adr) => adr.some((a) => m.s32(a) === c),
};
const ctr = { rowAt97: 0, idf1: 0, noK: 0, wage: 0, wageBad: 0, bteam: 0, hand: 0, caps: 0, n: 0, bad: 0, left: 0, extra: 0, nBad: 0, off: {} as Record<string, number>, bonus: {} as Record<string, number>, cl: {} as Record<string, number> };
let clubBad = 0, clubRandBad = 0, xBad = 0;
const sign = { n: 0, fav: 0, favBad: 0, noPref: 0, dateBad: 0 };
const rest: Record<string, number> = {};
const KD: Record<string, number> = {};
// rand-segmenterne
const segs: { n: number; at: number; v: number }[][] = [], csegs: { n: number; at: number; v: number }[][] = [];
let inPre = false;
for (const l of readFileSync(join(dir, `log-${tag}.txt`), 'utf8').split('\n')) {
  if (!l.startsWith('R ')) continue;
  const [, n, at, , v] = l.split(' ');
  const a = parseInt(at, 16), pre = a >= 0x7abac0 && a < 0x7ace65;
  if (pre && !inPre) { segs.push([]); csegs.push([]); }
  if (pre) segs[segs.length - 1].push({ n: +n, at: a, v: +v });
  else if (csegs.length) csegs[csegs.length - 1].push({ n: +n, at: a, v: +v });
  inPre = pre;
}
const PR = m.u32(0xb7434c), Q = m.u32(PR + 0x10), P = m.u32(PR + 0x3c), S = m.u32(0xae23bc);
console.log(`${tag}: kø ${m.s32(PR + 0x14)} → ${mp.s32(PR + 0x14)}, pulje ${m.s32(PR + 0x40)} → ${mp.s32(PR + 0x40)}, før-klub-segmenter ${segs.length}`);
const RB = [0x1b, 0x1d, 0x1e, 0x21, 0x24, 0x2c, 0x2e, 0x2f, 0x34, 0x36, 0x3c, 0x3d, 0x44];
let bad = 0, randBad = 0;
const fails: Record<string, number> = {};
for (let i = 0; i < segs.length; i++) {
  const id = m.s32(Q + 12 * i), pe = P + 16 * i, post = m.u32(0xae23c4) + 70 * m.s32(pe);
  const rec = {
    nation: m.s32(pe + 4), n2: m.s32(pe + 8), pa: m.s16(post + 7),
    pos: Array.from({ length: 8 }, (_, k) => s8(m.u8(post + 0xf + k))),
    side: [s8(m.u8(post + 0x18)), s8(m.u8(post + 0x19)), s8(m.u8(post + 0x17))],
  } as unknown as RegenSeed;
  const seg = segs[i];
  let j = 0, rbad = '';
  const rand = (n: number) => {
    const o = seg[j++];
    if (!o) { if (!rbad) rbad = `ekstra rand(${n}) efter ${seg.length}`; return 0; }
    if (o.n !== n && !rbad) rbad = `rand #${j}: vi n=${n}, oraklet n=${o.n} @${o.at.toString(16)}`;
    return o.v;
  };
  const r = regenPreClub(env, rec, rand, (o) => s8(m.u8(post + o)));
  if (!rbad && j !== seg.length) rbad = `brugte ${j} af ${seg.length} (næste oraklets @${seg[j].at.toString(16)} n=${seg[j].n})`;
  // 0x7acf9b/0x7acfa1: sub_538ec0 + sub_538bc0 (regenRebalanceRec) på posten med de 13 bytes – NOBAL=1 uden
  const b: number[] = Array.from({ length: 0x46 }, (_, o) => s8(m.u8(post + o)));
  for (const o of RB) if (o in r.rb) b[o] = r.rb[o];
  // træningspladsen: [[0xde1f44] + 0x651d] + 6·spillerpostens id (+0 skema, +1 uge, +3..+5 effekter) – NOTRAIN=1 uden
  const te = m.u32(m.u32(0xde1f44) + 0x651d) + 6 * m.s32(post);
  const e = process.env.NOTRAIN ? null : { s: m.u8(te), w: m.u16(te + 1), b3: m.u8(te + 3), b4: m.u8(te + 4), b5: m.u8(te + 5) };
  const teP = mp.u32(mp.u32(0xde1f44) + 0x651d) + 6 * m.s32(post);
  for (let k = 0; k < 6; k++) if (m.u8(te + k) !== mp.u8(teP + k)) { fails['træning'] = (fails['træning'] ?? 0) + 1; break; }
  if (m.u8(te + 3) | m.u8(te + 4) | m.u8(te + 5)) fails['effekter≠0'] = (fails['effekter≠0'] ?? 0) + 1;
  if (!process.env.NOBAL) regenRebalanceRec({ ca: r.ca, pa: r.pa, rep: [0, 0, 0], b }, e);
  const st = S + 0x6e * id, pp = mp.u32(st + 0x61);
  const diff: string[] = [];
  const cmp = (k: string, a: number, b: number) => { if (a !== b) { diff.push(`${k} ${a}≠${b}`); fails[k] = (fails[k] ?? 0) + 1; } };
  cmp('post', post, pp);
  cmp('nation', r.nation, natIdx(mp.u32(st + 0x1a)));
  cmp('n2', r.n2, natIdx(mp.u32(st + 0x1e)));
  cmp('CA', r.ca, mp.s16(post + 5));
  for (const [o] of REC_KEYS) cmp(`b${o.toString(16)}`, b[o], s8(mp.u8(post + o)));
  const club = mp.u32(st + 0x39) !== 0;
  if (club || r.age >= 20) { cmp('home', r.home, mp.s16(post + 9)); cmp('cur', ((r.cur & 0xffff) << 16) >> 16, mp.s16(post + 0xb)); cmp('world', r.world, mp.s16(post + 0xd)); }
  const by = mp.s16(st + 0x12), bd = mp.s16(st + 0x10);
  const dobO = new Date(Date.UTC(by, 0, 1 + bd)).toISOString().slice(0, 10);
  cmp('dob', +r.dob.replaceAll('-', ''), +dobO.replaceAll('-', ''));
  if (!process.env.CLUBOFF) {
    // regen'ens nationer i staffposten (0x8ce990/0x53d980 læser dem) – til krydstjekket mod de oversatte
    const st0 = S + 0x6e * id;
    m.w32(st0 + 0x1a, r.nation >= 0 ? NAT + NS * r.nation : 0); m.w32(st0 + 0x1e, r.n2 >= 0 ? NAT + NS * r.n2 : 0);
    const view: RegenView = { nation: r.nation, n2: r.n2, pa: r.pa, ca: r.ca, rep: [r.home, ((r.cur & 0xffff) << 16) >> 16, r.world] };
    const cs = csegs[i];
    let cj = 0, cbad = '';
    const crand = (n: number) => {
      const o = cs[cj++];
      if (!o) { if (!cbad) cbad = `ekstra rand(${n}) efter ${cs.length}`; return 0; }
      if (o.n !== n && !cbad) cbad = `klub-rand #${cj}: vi n=${n}, oraklet n=${o.n} @${o.at.toString(16)}`;
      return o.v;
    };
    // krydstjek: håndportens 0x53d980/0x8ce990 mod de oversatte for alle klubber
    if (process.env.XCHK) for (let c = 0; c < NCL; c++) {
      const np = m.u32(cp(c) + 0x53);
      const h1 = notOfNation(kN, r.nation, r.n2, np ? m.s32(np) : -1), t1 = GF[0x53d980](cx, 0, [st0, np, 1]) !== 0 ? 1 : 0;
      if (h1 !== t1) { xBad++; if (xBad <= 5) console.log(`  x 53d980 klub ${c}: hånd ${h1} oversat ${t1}`); }
      if (!h1) {
        const h2 = regenCanSign(cenv, view, c), t2 = GF[0x8ce990](cx, m.u32(0xde1f54), [st0, cp(c), SCR, 0]) !== 0;
        if (h2 !== t2) { xBad++; if (xBad <= 5) console.log(`  x 8ce990 klub ${c}: hånd ${h2} oversat ${t2}`); }
      }
    }
    const ours = regenClub(cenv, r.age, r.loaded, view, crand);
    const cpO = mp.u32(S + 0x6e * id + 0x39), theirs = cpO ? (cpO - CL) / 0x245 : undefined;
    // 0x7a6f10 (vores klub = oraklets): rand(4) → yndlingsklubben, staff +0x46 (dag +0x46, år +0x48)
    const cj0 = cj;
    if (ours !== undefined && !cbad) {
      const sg = regenSign(r.age, +year, crand);
      const st1 = S + 0x6e * id, pref = m.u32(st1 + 0x65), prefP = mp.u32(st1 + 0x65);
      const favO = prefP ? [4, 8, 12].some((o) => mp.u32(prefP + o) === cpO) : false;
      const favPre = pref ? [4, 8, 12].some((o) => m.u32(pref + o) === cpO) : false;
      sign.n++;
      if (sg.fav) sign.fav++;
      if (sg.fav !== (favO && !favPre)) { sign.favBad++; if (sign.favBad <= 4) console.log(`  yndling #${i}: vi ${sg.fav} oraklet ${favO} (før ${favPre}, pref ${pref.toString(16)}/${prefP.toString(16)})`); }
      if (!pref) sign.noPref++;
      // RELBLK=1: præferenceposten +0x65 – den pensioneredes (før) mod regen'ens (efter): pegeren og de 12 pladser +4..+0x30
      if (process.env.RELBLK) {
        const slots = (mm: typeof m, b0: number) => Array.from({ length: 12 }, (_, q) => mm.u32(b0 + 4 + 4 * q));
        const a0 = slots(m, pref), a1 = slots(mp, prefP), nz = a0.some((v) => v), same = a0.every((v, q) => v === a1[q]);
        const k = `ptr ${pref === prefP ? '=' : '≠'} før ${nz ? 'fyldt' : 'tom'} efter ${same ? '=før' : a1.every((v, q) => q === 0 || q > 2 ? !v || v === a0[q] && false : true) ? 'ny' : 'anden'} +0=${m.u32(pref) === mp.u32(prefP) ? '=' : '≠'}`;
        KD[k] = (KD[k] ?? 0) + 1;
        if (nz && (KD['ex'] = (KD['ex'] ?? 0) + 1) <= 3) console.log(`  rel #${i}: før ${a0.map((v) => v.toString(16)).join(',')} efter ${a1.map((v) => v.toString(16)).join(',')} fav ${sg.fav} før-staff alder ${s8(m.u8(st1 + 0x18))} klub ${m.u32(st1 + 0x39) ? (m.u32(st1 + 0x39) - CL) / 0x245 : '-'} job ${m.u8(st1 + 0x3d)} post ${m.u32(st1 + 0x61).toString(16)} født ${m.s16(st1 + 0x12)}`);
      }
      const dy = mp.s16(st1 + 0x48), dd = mp.s16(st1 + 0x46);
      if (dy !== sg.y) { sign.dateBad++; if (sign.dateBad <= 4) console.log(`  dato #${i}: vi år ${sg.y} dag ${sg.day}, oraklet +0x46 ${dd} +0x48 ${dy}`); }
    }
    const nx = cs[cj];
    rest[nx ? nx.at.toString(16) : 'slut'] = (rest[nx ? nx.at.toString(16) : 'slut'] ?? 0) + 1;
    if (cbad) clubRandBad++;
    if (ours !== theirs || cbad) {
      clubBad++;
      if (clubBad <= 8) console.log(`  klub #${i} person ${id} alder ${r.age} indlæst ${r.loaded}: vi ${ours} oraklet ${theirs} ${cbad}`);
    }
    // CONTRACT=1: den oversatte 0x7a6f10 (→ 0x4c7950 → 0x85e960, 0x8626e0) på billedet med oraklets rand fra 0x7a6f10's første; kontrakten
    // [[0xae1050]] + 0x50·[[0xae2d0c] + 79·id] mod efter-billedet
    let ran = false;
    if (process.env.CONTRACT && theirs !== undefined && ours === theirs && !cbad) {
      const st1 = S + 0x6e * id, post1 = m.u32(0xae23c4) + 70 * m.s32(pe), pref0 = m.u32(st1 + 0x65);
      for (let o = 0; o < 0x6e; o++) m.w8(st1 + o, mp.u8(st1 + o));
      m.w32(st1 + 0x65, pref0); m.w32(st1 + 0x39, 0);
      for (let o = 0; o < 70; o++) m.w8(post1 + o, mp.u8(post1 + o));
      let k = cj0; const used: string[] = [];
      const cx2 = { m, rand: (n: number) => { const o = cs[k++]; if (!o) { ctr.extra++; return 0; } if (o.n !== n) ctr.nBad++; used.push(o.at.toString(16)); return o.v; },
        call: (a: number, ...ar: number[]) => { try { return cmMemCall(cx2, a, ...ar); } catch { missing.set(a, (missing.get(a) ?? 0) + 1); return 0; } } } as unknown as CmCtx;
      // håndporten (season.ts spawnCmRegen): standardlønnen 0x864550 på billedet før kontrakten, så initialContract_85e960 med oraklets rand
      // i 0x85e960: vores 0x864550 (cmWage.ts) ved 0x85ec97 på samme hukommelse; kontraktens klub = ebp (B-hold → moderklubben, 0x540a50)
      const cl0 = cp(theirs);
      let stdW = NaN, st751 = '', kcl = 0, handW = NaN, noKW = NaN, idfW = NaN;
      TRACE.on = true;
      TRACE.f = (pc: number, R: { eax: number; edi: number; ebp: number }) => {
        if (pc === 0x85ec97 && m.s32(m.u32(0xae2d0c) + 79 * m.s32(R.edi >>> 0)) >= 0) { ctr.rowAt97++; const ix = m.s32(m.u32(0xae2d0c) + 79 * m.s32(R.edi >>> 0)), k9 = m.u32(m.u32(0xae1050)) + 80 * ix; const key = `97: +4=${m.s32(k9 + 4) === ((R.ebp >>> 0) - CL) / 0x245 ? 'ebp' : m.s32(k9 + 4)} 35&3f=${m.u8(k9 + 0x35) & 0x3f} +0=${m.s32(k9) === m.s32(R.edi >>> 0)}`; KD[key] = (KD[key] ?? 0) + 1; }
        if (pc === 0x85ec97) { kcl = R.ebp >>> 0; if (kcl !== cl0) ctr.bteam++; }
        if (pc === 0x85ec97) stdW = Math.trunc(defaultStaffContract_864550(cx2, R.edi >>> 0, R.ebp >>> 0, 0, -1, 0xb, 0));
        // 0x7a70e1 (før call 0x8626e0, ebp = kontrakten, esi = staff): håndportens set_default_wage på samme hukommelse
        if (pc === 0x7a70e1) { const sf = (R as unknown as { esi: number }).esi >>> 0, w = Math.trunc(defaultWageUnset_862720(cx2, sf, m.u32(sf + 0x39), 1, -1, 0xb, 0)); handW = w < 0x37 ? 0x37 : w;
          // NOK=1: uden den nye kontrakt (som spillets cmRegenWages: addGenerated → noContract)
          if (process.env.KDUMP) { const k0 = (R as unknown as { ebp: number }).ebp >>> 0; const key = `+4=${m.s32(k0 + 4) === (sf && m.u32(sf + 0x39) ? (m.u32(sf + 0x39) - CL) / 0x245 : -9) ? 'klub' : 'anden'} 35=${m.u8(k0 + 0x35).toString(16)} 45=${m.u32(k0 + 0x45).toString(16)} 4f=${m.u8(k0 + 0x4f).toString(16)} c=${m.s32(k0 + 0xc)}`; KD[key] = (KD[key] ?? 0) + 1; }
          const rw = m.u32(0xae2d0c) + 79 * m.s32(sf), ix0 = m.s32(rw); m.w32(rw, -1);
          const w2 = Math.trunc(defaultWageUnset_862720(cx2, sf, m.u32(sf + 0x39), 1, -1, 0xb, 0)); m.w32(rw, ix0); noKW = w2 < 0x37 ? 0x37 : w2;
          // IDF1: regen'en med spillets id-brøk for genererede poster (≥ 1) i stedet for pladsens nummer / antal
          setStaffIdf(m, (q) => (q === m.s32(sf) ? 1.002 : undefined));
          const w3 = Math.trunc(defaultWageUnset_862720(cx2, sf, m.u32(sf + 0x39), 1, -1, 0xb, 0)); setStaffIdf(m, () => undefined); idfW = w3 < 0x37 ? 0x37 : w3; }
        if (pc === 0x85f751) { const e = (R as unknown as { ecx: number }).ecx >>> 0; st751 = `ecx ${((e - CL) / 0x245)} status ${m.u8(e + 0x64)}`; }
        return 0;
      };
      const k0 = k;
      GF[0x7a6f10](cx2, 0, [st1, cp(theirs)]);
      TRACE.on = false;
      let hk = k0 + (+r.age < 19 ? 2 : 3), hbad = '';
      const hrand = (n: number) => { const o = cs[hk++]; if (!o) { hbad ||= `ekstra rand(${n})`; return 0; } if (o.n !== n) hbad ||= `rand n ${n}≠${o.n} @${o.at.toString(16)}`; return o.v; };
      const dv = m.u32(kcl + 0x57), lg = dv ? m.u32(m.u32(0xadadfc) + 4 * m.s32(dv)) : 0;
      const ho = initialContract_85e960({ id: m.s32(st1), age: s8(m.u8(st1 + 0x18)), rep: m.s16(post1 + 0xb), value: m.s32(st1 + 0x52), dbWage: 0, fallbackWage: stdW,
        caps: m.u8(st1 + 0x22), nation85: null, amb: s8(m.u8(st1 + 0x57)), loy: s8(m.u8(st1 + 0x59)), det: s8(m.u8(st1 + 0x58)), prof: s8(m.u8(st1 + 0x5b)),
        pos: Array.from({ length: 7 }, (_, q) => s8(m.u8(post1 + 0xf + q))), clubRep: m.s16(kcl + 0x80), status: s8(m.u8(kcl + 0x64)),
        league: lg ? { promotion: true, relegation: true } : null }, hrand);
      if (m.u8(st1 + 0x22)) ctr.caps++;
      // regen-lønnen +0xc: håndporten (0x8626e0 → 0x862720) mod oraklet
      { const wO = mp.s32(mp.u32(mp.u32(0xae1050)) + 0x50 * mp.s32(mp.u32(0xae2d0c) + 79 * id) + 0xc);
        ctr.wage++; if (idfW !== wO) ctr.idf1++; if (noKW !== wO) { ctr.noK++; if (ctr.noK <= 5) console.log(`  uden kontrakt #${i}: ${noKW} oraklet ${wO}`); } if (handW !== wO) { ctr.wageBad++; if (ctr.wageBad <= 5) console.log(`  løn #${i}: hånd ${handW} oraklet ${wO} klub ${theirs} alder ${r.age}`); } }
      const ca1 = mp.u32(mp.u32(0xae1050)) + 0x50 * mp.s32(mp.u32(0xae2d0c) + 79 * id);
      const hb: string[] = [];
      for (const [o, v] of [[0x10, ho.goal], [0x14, ho.assist], [0x18, ho.cleanSheet]] as const) if (mp.s32(ca1 + o) !== v) hb.push(`+${o.toString(16)} ${v}≠${mp.s32(ca1 + o)}`);
      for (let q = 0; q < 5; q++) if (mp.u8(ca1 + 0x1c + q) !== ho.clauses[q]) hb.push(`kl${q}`);
      if (hk !== k) hbad ||= `rand ${hk - k0} ≠ ${k - k0}`;
      if (hb.length || hbad) { ctr.hand++; if (ctr.hand <= 5) console.log(`  hånd #${i}: ${hb.join(' ')} ${hbad} (std ${stdW}, løn ${mp.s32(ca1 + 0xc)}, status ${s8(m.u8(cl0 + 0x64))}, pos ${Array.from({ length: 7 }, (_, q) => s8(m.u8(post1 + 0xf + q)))}, kontraktklub ${(mp.u32(ca1 + 4) - CL) / 0x245} klub ${theirs} ${st751})`); }
      ran = true; ctr.n++;
      if (k !== cs.length) ctr.left++;
      const ci = (mm: typeof m) => mm.u32(mm.u32(0xae1050)) + 0x50 * mm.s32(mm.u32(0xae2d0c) + 79 * id);
      const a0 = ci(m), a1 = ci(mp), d: string[] = [];
      for (let o = 0; o < 0x50; o++) if (m.u8(a0 + o) !== mp.u8(a1 + o)) { d.push(o.toString(16)); ctr.off[o.toString(16)] = (ctr.off[o.toString(16)] ?? 0) + 1; }
      if (d.length) { ctr.bad++; if (ctr.bad <= 5) console.log(`  kontrakt #${i}: bytes ${d.join(',')} rand ${used.join(',')} (${k}/${cs.length})`); }
      for (const [o, nm] of [[0xc, 'løn'], [0x10, 'mål'], [0x14, 'assist'], [0x18, 'cs']] as const) if (mp.s32(a1 + o) > 0 && nm !== 'løn') ctr.bonus[nm] = (ctr.bonus[nm] ?? 0) + 1;
      for (let o = 0x1c; o <= 0x20; o++) if (mp.u8(a1 + o)) ctr.cl[o.toString(16)] = (ctr.cl[o.toString(16)] ?? 0) + 1;
    }
    // 0x7a6f10 (oraklets klub): spilleren på truppens første ledige plads (+0xd7) og staff +0x39 – til de næste regens' 0x53c590
    if (theirs !== undefined && !ran) {
      const c0 = cp(theirs);
      for (let k2 = 0; k2 < 50; k2++) if (!m.u32(c0 + 0xd7 + 4 * k2)) { m.w32(c0 + 0xd7 + 4 * k2, st0); break; }
      m.w32(st0 + 0x39, c0);
    }
  }
  if (rbad) randBad++;
  if (rbad || diff.length) {
    bad++;
    if (bad <= 8) console.log(`  #${i} person ${id} alder ${r.age} indlæst ${r.loaded}: ${rbad} ${diff.join(', ')}`);
  }
}
console.log(`regens ${segs.length}: afvigende ${bad} (rand ${randBad}); felter ${JSON.stringify(fails)}`);
if (!process.env.CLUBOFF) {
  console.log(`klub: afvigende ${clubBad} (rand ${clubRandBad}); krydstjek ${xBad}; oraklets næste rand efter 0x7a6f10's ${JSON.stringify(rest)}; 0x7a6f10 ${JSON.stringify(sign)}`);
  if (process.env.CONTRACT) console.log(`kontrakt (oversat 0x7a6f10): ${JSON.stringify(ctr)}`);
  if (process.env.KDUMP || process.env.RELBLK) console.log(KD);
  if (missing.size) console.log(`  ikke oversatte kald: ${[...missing].map(([a, n]) => `${a.toString(16)}×${n}`).join(' ')}`);
}
// REFS=1: referencer TIL den pensioneredes plads (staff-pegeren S + 0x6e·id) – andres præferenceposter +0x65 (+0x1c..+0x24 yndlinge,
// +0x28..+0x30 uvenner; formændene er staff med +0x65 som alle andre) og klubbernes +0x9b..+0xa3 / +0xa7..+0xaf. 0x7abac0 genbruger pladsen og
// rører dem ikke (oprydningen 0x775ba0/0x5afd00/0x7c6650/0x86fb80/0x55e1d0/0x631f90/0x56a090/0x556830/0x62bfa0/0x4d0b50/0x4d0bd0 er andre
// systemer) → efter regen'en peger de på ham. Spillet (Player.id) skal flytte dem fra den pensioneredes nøgle til regen'ens (season.ts regenRefs).
if (process.env.REFS) {
  const NST = m.s32(0xae2364), NC = m.s32(0xae235c);
  const want = new Map<number, number>();                      // staff-peger → regen-nr.
  for (let i = 0; i < segs.length; i++) want.set((S + 0x6e * m.s32(Q + 12 * i)) >>> 0, i);
  const R = { pFav: 0, pDis: 0, cFav: 0, cDis: 0, kept: 0, lost: 0, newPost: 0, regensWithRef: 0 };
  const hit = new Set<number>();
  const look = (a0: number, a1: number, at: number, k: 'pFav' | 'pDis' | 'cFav' | 'cDis') => {
    const v = m.u32(a0 + at);
    if (want.has(v)) { R[k]++; hit.add(want.get(v)!); if (mp.u32(a1 + at) === v) R.kept++; else R.lost++; }
    else { const w = mp.u32(a1 + at); if (want.has(w)) R.newPost++; }
  };
  for (let s = 0; s < NST; s++) {
    const st = S + 0x6e * s, pr = m.u32(st + 0x65), prp = mp.u32(st + 0x65);
    if (!pr || pr !== prp) continue;
    for (let q = 0; q < 3; q++) { look(pr, pr, 0x1c + 4 * q, 'pFav'); look(pr, pr, 0x28 + 4 * q, 'pDis'); }
  }
  for (let c = 0; c < NC; c++) for (let q = 0; q < 3; q++) { look(cp(c), cp(c), 0x9b + 4 * q, 'cFav'); look(cp(c), cp(c), 0xa7 + 4 * q, 'cDis'); }
  R.regensWithRef = hit.size;
  console.log(`referencer til de pensioneredes pladser (før → efter): ${JSON.stringify(R)}`);
}
