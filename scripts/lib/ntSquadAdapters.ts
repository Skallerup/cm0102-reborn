// Landsholdsudtagelsen 0x76c120 (select_squad, thiscall NationalTeams (nation, slot, dato, kamp)) i skygge (exact-phase --phase 76b100 --port 76c120):
// den oversatte kører uændret (= oraklet); under den fanges kandidatlisten til 0x6e2000 (arg0 staff[], arg1 n, arg2 pladsmasker, arg3 k, arg5 ud)
// og 0x5b7d20's positionsmaske pr. udtaget spiller. Pr. kald: land, slot, kandidater, pladser, udtagne efter maskefilteret (0x76d074–0x76d0b3 → +0xd7)
// og spillets naturalMask (cmIntlSquad playerMask) af spillerpostens +0xf..+0x19 mod 0x5b7d20. NTSQ=<navn> viser kandidaterne for det land.
// (scoren 0x6e2f20 og fordelingen 0x6e2000 er ens med spillets roleScore/assignSquad på 229-2001: --port 6e2f20,6e2000 --shadow, 12/12)
import type { CmCtx } from '../../src/game/cmMem';
import { implGet, implIsGen, registerImpl, FASTHOST, SHARED } from '../../src/game/cmGen/x86';
import { naturalMask } from '../../src/game/engine/grid/aiTacticChoice';
import type { PortAd } from './portAdapters';
import { squadCandOk } from '../../src/game/cmIntlSquad';

type M = CmCtx['m'];
export const NTSQ_STATS = { calls: 0, lines: [] as string[], maskBad: 0, maskN: 0, members: 0, bad: 0, why: new Map<string, number>() };
process.on('exit', () => {
  if (!NTSQ_STATS.calls) return;
  console.log(`NTSQ 0x76c120: ${NTSQ_STATS.calls} kald, 0x5b7d20 ≠ naturalMask ${NTSQ_STATS.maskBad}/${NTSQ_STATS.maskN}; kandidatfilter: ${NTSQ_STATS.members} puljespillere, uenige ${NTSQ_STATS.bad} (${[...NTSQ_STATS.why].map(([k, v]) => `${k}:${v}`).join(' ')})`);
  for (const l of NTSQ_STATS.lines) console.log('  ' + l);
});
const str = (m: M, a: number) => { let t = ''; for (let i = 0; i < 40 && m.u8(a + i); i++) t += String.fromCharCode(m.u8(a + i)); return t; };
function hook(adr: number, f: (orig: (c: CmCtx, e: number, a: number[]) => number, c: CmCtx, e: number, a: number[]) => number): () => void {
  const orig = implGet(adr)!, gen = implIsGen(adr), fh = FASTHOST.f.get(adr);
  FASTHOST.f.delete(adr);
  registerImpl(adr, (c, e, a) => f(orig, c, e, a), false);
  return () => { registerImpl(adr, orig, gen); if (fh) FASTHOST.f.set(adr, fh); };
}
function shadow(cp: CmCtx, ecx: number, ar: number[]): number {
  const m = cp.m, nat = ar[0] >>> 0, slot = ar[1] & 0xff, fx = ar[3] >>> 0;
  NTSQ_STATS.calls++;
  let cand: number[] = [], k = 0, outA = 0, masksA = 0;
  const exeMask = new Map<number, number>();
  let inLoop = false;
  const k3d = new Map<number, number | null>();
  const snap = new Map<number, number[]>(), inj = new Map<number, number>(), ret = new Map<number, number>(), irt = new Map<number, number>(), ban = new Map<number, number>(), order: number[] = [];
  const rec = (mp: Map<number, number>, push = false) => (o: (c: CmCtx, e: number, a: number[]) => number, c: CmCtx, e: number, a: number[]) => {
    const v = o(c, e, a), st = a[0] >>> 0; if (push && inLoop && !mp.has(st)) { order.push(st); snap.set(st, [m.u32(st + 0x24) >>> 0, m.u8(st + 0x28), m.u8(st + 0x5e)]); } mp.set(st, v); return v;
  };
  const un = [
    hook(0x53b620, (o, c, e, a) => { inLoop = true; return o(c, e, a); }),   // kun i puljeløkken (0x76cb90; 0x76c630 er den gamle trup +0xd7)
    hook(0x62c400, rec(inj, true)),
    hook(0x4cf5a0, (o, c, e, a) => { const v = o(c, e, a) >>> 0; if (inLoop) k3d.set(a[0] >>> 0, v ? (m.u8(v + 0x3d) << 24) >> 24 : null); return v; }), hook(0x7a7eb0, rec(ret)), hook(0x547d30, rec(irt)), hook(0x55d270, rec(ban)),
    hook(0x6e2000, (o, c, e, a) => {
      const n = (a[1] << 24) >> 24;
      cand = Array.from({ length: Math.max(n, 0) }, (_, i) => m.u32((a[0] >>> 0) + 4 * i) >>> 0);
      masksA = a[2] >>> 0; k = (a[3] << 24) >> 24; outA = a[5] >>> 0;
      return o(c, e, a);
    }),
    hook(0x5b7d20, (o, c, e, a) => {
      const v = o(c, e, a), post = a[0] >>> 0;
      const rec = Array.from({ length: 11 }, (_, i) => m.u8(post + 0xf + i));
      NTSQ_STATS.maskN++; exeMask.set(post, v & 0xffff);
      if ((naturalMask(rec) & 0xffff) !== (v & 0xffff)) { NTSQ_STATS.maskBad++; if (NTSQ_STATS.maskBad < 6) NTSQ_STATS.lines.push(`maske ${rec.join(',')}: exe ${(v & 0xffff).toString(16)} spil ${naturalMask(rec).toString(16)}`); }
      return v;
    }),
  ];
  // delt ramme (GENF) går uden om IMPL – slået fra under kaldet, så krogene ser 0x6e2000/0x5b7d20
  const sh = SHARED.on; SHARED.on = false;
  let v: number;
  try { v = cp.call(0x76c120, ecx >>> 0, ...ar); } finally { for (const u of un) u(); SHARED.on = sh; }
  const name = str(m, nat + 4), out = outA ? Array.from({ length: k }, (_, j) => m.u32(outA + 4 * j) >>> 0) : [];
  let kept = 0;
  let keptX = 0;
  out.forEach((s, j) => {
    if (!s) return;
    const post = m.u32(s + 0x61) >>> 0, rec = Array.from({ length: 11 }, (_, i) => m.u8(post + 0xf + i)), slotM = m.u16(masksA + 2 * j), ex = exeMask.get(post);
    if (naturalMask(rec) & slotM) kept++;
    if (ex !== undefined && ex & slotM) keptX++;
    if (ex !== undefined && (ex & slotM) !== (naturalMask(rec) & slotM)) NTSQ_STATS.lines.push(`  udtaget staff ${m.s32(s)} plads ${slotM.toString(16)} post ${rec.join(',')}: 0x5b7d20 ${ex.toString(16)} naturalMask ${naturalMask(rec).toString(16)}`);
  });
  // kandidatfiltret: puljespillerne (0x62c400 i løkken) mod spillets squadCandOk med billedets inddata
  const candSet = new Set(cand), nt0 = (x: number) => x >>> 0;
  const fxComp = fx ? m.u32(fx) : 0, friendly = fx && (fxComp === m.u32(0x9cf668) || fxComp === m.u32(0x9cf794) || fxComp === m.u32(0x9cf798));
  const contOf = (np: number) => np ? m.s32(np + 0x71) : -1;
  // A-holdet: landsholdsklubben, hvis +0xd7 er A-truppen – her: klubben med landets navn uden 'U21'/'B'
  const isA = (c: number) => !/ U21$| B$/.test(str(m, c + 4));
  for (const st of order) {
    const club = nt0(m.u32(st + 0x39)), cn = club ? nt0(m.u32(club + 0x53)) : 0, [nt, b28, b5e] = snap.get(st)!, lg = club ? nt0(m.u32(club + 0x57)) : 0;
    const opp = () => { if (!fx) return 0; const h = nt0(m.u32(fx + 0x1c)), a2 = nt0(m.u32(fx + 0x20)); return nt0(m.u32(h + 0x53)) === nat ? a2 : h; };
    const game = squadCandOk({
      injured: (inj.get(st)! & 0xff) !== 0, retiring: (ret.get(st) ?? 0) !== 0 && (ret.get(st)! & 0xff) !== 0, hasClub: !!club, intlRetired: () => (irt.get(st) ?? 0) !== 0,
      otherDuty: () => !!nt && nt0(m.u32(nt + 0x53)) !== nat, age: () => (m.u8(st + 0x18) << 24) >> 24, slot: slot as 0 | 1 | 2,
      fixture: fx ? { kind: friendly ? 'friendly' : 'tour' } : null, clubCont: contOf(cn), myCont: contOf(nat),
      clubRep: () => m.s16(club + 0x80), oppRep: () => m.s16(opp() + 0x80), leagueRep: () => lg ? m.s16(lg + 0x69) : null,
      compRep: () => fx && m.u32(fx + 0x14) ? m.s16(nt0(m.u32(fx + 0x14)) + 0x69) : undefined,
      nation: nt0(m.u32(st + 0x1a)), n: nat, caps: m.u8(st + 0x22), nation2: nt0(m.u32(st + 0x1e)), myRep: m.s16(nat + 0x8e),
      n85: () => m.u8(nat + 0x85), inSquad: () => !!nt, inOwnA: () => !!nt && nt0(m.u32(nt + 0x53)) === nat && !!(b5e & 4) && m.u8(nt + 0x0) >= 0 && nt !== 0 && isA(nt),
      clubBusy: () => { const tab = nt0(m.u32((ecx >>> 0) + 0x24)); if (!club || !tab || !m.u8(tab + m.s32(club))) return false; const b = k3d.get(st); return b === undefined ? true : b !== null && b > -10; },
      nat1Rep: () => m.s16(nt0(m.u32(st + 0x1a)) + 0x8e), rep: () => m.s16(nt0(m.u32(st + 0x61)) + 9), minRep: name === 'Australia' ? 2250 : -1, maxRep: name === 'Australia' ? 8500 : 10001,
    });
    NTSQ_STATS.members++;
    const exe = candSet.has(st);
    // NTK3D=<land>: pr. puljespiller klubbens [this+0x24] og hovedkontraktens +0x3d (0x76cd44) – til sammenligning med spillets b3d
    if (process.env.NTK3D && name.startsWith(process.env.NTK3D)) {
      const tab = nt0(m.u32((ecx >>> 0) + 0x24)), ct = club && tab ? m.u8(tab + m.s32(club)) : -1;
      const nm = str(m, nt0(m.u32(st + 0xc))) || `${str(m, nt0(m.u32(st + 4)))} ${str(m, nt0(m.u32(st + 8)))}`.trim();
      NTSQ_STATS.lines.push(`K3D ${name} slot ${slot} ${nm} [${club ? str(m, club + 4) : '-'}] klubtab ${ct} k3d ${k3d.get(st)} exe ${exe ? 'med' : 'ude'} spil ${game ? 'med' : 'ude'}`);
    }
    if (game !== exe) {
      NTSQ_STATS.bad++;
      const tab = nt0(m.u32((ecx >>> 0) + 0x24)), ct = club && tab ? m.u8(tab + m.s32(club)) : -1;
      const why = `${exe ? 'exe+' : 'exe-'}${(ban.get(st) ?? 0) ? ' ban' : ''}${nt ? ` nt(${nt0(m.u32(nt + 0x53)) === nat ? 'eget' : 'andet'},28=${b28})` : ''}${b5e & 0xc ? ` 5e=${b5e}` : ''}${ct > 0 ? ' klubkamp' : ''}`;
      NTSQ_STATS.why.set(why, (NTSQ_STATS.why.get(why) ?? 0) + 1);
      if (NTSQ_STATS.bad <= +(process.env.NTSQN ?? 15)) NTSQ_STATS.lines.push(`  ${name} slot ${slot} staff ${m.s32(st)}: exe ${exe ? 'med' : 'ude'}, spil ${game ? 'med' : 'ude'} – ${why} job ${m.u8(st + 0x3d)} nat2 ${nt0(m.u32(st + 0x1e)) === nat ? 1 : 0} caps ${m.u8(st + 0x22)} b2d0c ${m.u8(nt0(m.u32(0xae2d0c)) + 79 * m.s32(st) + 0xc)} n85 ${m.u8(nat + 0x85)} nrep ${m.s16(nat + 0x8e)}/${m.s16(nt0(m.u32(st + 0x1a)) + 0x8e)} klubtab ${ct} alder ${m.u8(st + 0x18)} skade ${inj.get(st)! & 0xff} kont ${contOf(cn)}/${contOf(nat)} venskab ${friendly ? 1 : 0} klubomd ${club ? m.s16(club + 0x80) : '-'} modst ${fx ? m.s16(opp() + 0x80) : '-'} liga ${lg ? m.s16(lg + 0x69) : '-'} egen nation ${nt0(m.u32(st + 0x1a)) === nat ? 1 : 0} rep ${m.s16(nt0(m.u32(st + 0x61)) + 9)} irt ${irt.get(st)} ret ${ret.get(st)}`);
    }
  }
  NTSQ_STATS.lines.push(`${name} slot ${slot} ${fx ? 'kamp' : 'uden kamp'}: kandidater ${cand.length}, pladser ${k}, udfyldt ${out.filter(Boolean).length}, maske ok exe ${keptX} spil ${kept}`);
  // NTWHO=Efternavn,Efternavn: staff-felterne, puljeopbygningen 0x76abf0 tjekker (+0x18 alder, +0x1a/+0x1e nationer, +0x22 landskampe, +0x24/+0x28,
  // +0x3d job, +0x39 klub, +0x61 → +9 hjemmeomdømme) – til at se, hvorfor en spiller mangler i oraklets pulje
  if (process.env.NTWHO && NTSQ_STATS.calls === 1) {
    const want = process.env.NTWHO.split(','), base = nt0(m.u32(0xae23bc)), cnt = m.s32(0xae2364);
    for (let i = 0; i < cnt; i++) {
      const st = base + 0x6e * i, nm = str(m, nt0(m.u32(st + 0xc))) || `${str(m, nt0(m.u32(st + 4)))} ${str(m, nt0(m.u32(st + 8)))}`.trim();
      if (!want.some((w) => nm.endsWith(w))) continue;
      const n1 = nt0(m.u32(st + 0x1a)), n2 = nt0(m.u32(st + 0x1e)), club = nt0(m.u32(st + 0x39)), rec = nt0(m.u32(st + 0x61));
      NTSQ_STATS.lines.push(`WHO ${nm} id ${m.s32(st)} alder ${m.s8(st + 0x18)} f. dag ${m.u16(st + 0x10)} år ${m.u16(st + 0x12)} nat ${n1 ? str(m, n1 + 4) : '-'} nat2 ${n2 ? `${str(m, n2 + 4)} (${m.s32(n2)})` : '-'} caps ${m.u8(st + 0x22)} +24 ${m.u32(st + 0x24) >>> 0} +28 ${m.u8(st + 0x28)} job ${m.u8(st + 0x3d)} klub ${club ? str(m, club + 4) : '-'} rep9 ${rec ? m.s16(rec + 9) : '-'} pos ${rec ? Array.from({ length: 11 }, (_, j) => m.s8(rec + 0xf + j)).join(',') : '-'} 9cf434 ${m.s32(0x9cf434)}`);
    }
  }
  if (process.env.NTSQ && name.startsWith(process.env.NTSQ)) {
    NTSQ_STATS.lines.push(`  kandidater ${cand.map((s) => m.s32(s)).join(' ')}`);
    NTSQ_STATS.lines.push(`  pulje ${order.map((s) => m.s32(s)).join(' ')}`);
  }
  return v;
}
export function ntSquadAdapters(closure: Set<number>): PortAd[] {
  return closure.has(0x76c120) ? [{ adr: 0x76c120, name: 'cmIntlSquad.selectSquad (skygge: kandidater/udtagne, ntSquadAdapters)', f: shadow }] : [];
}
