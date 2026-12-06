// (hastighed, 29/11) 0x84b6f0 (kontraktmanagerens kandidattjek fra 0x842e10's pladsløkke, 0x8430c1) og dens rene blade i TS i stedet for
// instruktion for instruktion: f_84b6f0's instruktioner med samme push/pop (stakkens bytes), samme registre ved ret (eax = svaret; ebx, ebp, esi,
// edi som ved indgangen) og samme x87-sammenligning; underkaldene 0x868210, 0x8d0780, 0x8d0a70 går gennem R.call som før (oversatte), 0x867d30
// (aldersgruppen) og datobladene 0x456740 (this > dato), 0x4a7f20 (this = dato) samt 0x544670 er værtsfunktioner (FASTHOST – rene: læser kun).
// Profil (gem 20/6-2003, 7 dage): 0x84b6f0 var 2,8 s af 0x842e10's 10,6 s. CM_GEN_FAST=0: som oversat.
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';
import { f_84b6f0 } from './f_84b6f0';

const C3 = { n: 3, thisEcx: true, calleeClean: true };   // 868210
const C3c = { n: 3, thisEcx: false, calleeClean: true }; // 8d0780
const C1c = { n: 1, thisEcx: false, calleeClean: true }; // 8d0a70
const C0t = { n: 0, thisEcx: true, calleeClean: false }; // 867d30
/** 0x84b8a0: aldersgruppen (0..0xe) → springtabellen 0x84b888 */
const GRP = [0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 5, 5, 5, 5];
const FAC = [0, 0.5, 0.65, 0.8, 0.9];

/** den fælles udgang: pop edi/esi/ebp, eax = svaret, pop ebx, ret 0x10 (modulfunktion – ingen lukning pr. kald) */
function done(R: X86, v: number): number {
  R.edi = R.pop() | 0; R.esi = R.pop() | 0; R.ebp = R.pop() | 0; R.eax = v; R.ebx = R.pop() | 0;
  R.rv = R.ret(4); return R.rv;
}

/** (hastighed, 6/12 – Continue-hæng nytår: kontraktmanagerens 0x842c00 for tusinder af spillere × alle klubber) 0x842e10's pladsløkke kalder
 *  0x84b6f0 for hver plads med samme kontrakt og klub – underkaldene 0x868210(kontrakt, klub), 0x8d0a70(person) og 0x8d0780(person, klub, flag)
 *  afhænger ikke af pladsen, så svarene (og ecx/edx efter det sidste kald) genbruges for det næste kald med samme kontrakt og klub inden for samme
 *  0x842e10-kald (`epoch` – fast_842e10.ts tæller op ved hvert kald). Underkaldene skriver kun deres stak og 0x54cc30's faste datofelter
 *  [0xae2428..] (samme værdier ved samme inddata). Spillet 2026-12-28: 11,1 mio. kald, 9,2 mio. gentagelser. CM_84B6F0_MEMO=0: uden;
 *  CM_84B6F0_MEMO=check: kalder alligevel og tæller afvigelser (MEMO84.bad). */
export const MEMO84 = { epoch: 0, on: (typeof process !== 'undefined' ? process.env?.CM_84B6F0_MEMO : undefined) ?? '1', hits: 0, bad: 0 };
const memo = { epoch: -1, con: 0, club: 0, a: 0, b: 0, d: 0, ecx: 0, edx: 0 };
/** (hastighed, 6/12 – nytår del 2) 0x868210(kontrakten; klub, 0, 0) læser ikke klubben (1. argument – kun [esp+0x38]/[esp+0x40] = 2./3.
 *  argument, her 0): svaret afhænger kun af kontrakten, personens fødselsdato og datoerne [0xae233c]/[0xae2330]/i dag. 0x842c00 kalder
 *  0x842e10 for hver af de ~12.000 klubber med samme spiller, så svaret genbruges inden for ét 0x842c00-kald (`EP842C00` – cmShortlistGame.ts
 *  tæller op ved ind- og udgang). Det, kaldet efterlader: eax, ecx, edx (genbrugt, når kaldet ændrede den; ellers kun ved samme edx ind) og
 *  0x54cc30's statiske dato [0xae2428..0xae242f]/[0xae249d] (skrives tilbage, når kaldet ændrede dem; ellers kun, når de stadig er de samme).
 *  Stakken under esp (skrald) som MEMO84. Ikke med fnreplay (probe/useLog). CM_868210_MEMO=0: uden; =check: kalder alligevel og tæller
 *  afvigelser (MEMO868.bad). */
export const EP842C00 = { n: 0 };
export const MEMO868 = { on: (typeof process !== 'undefined' ? process.env?.CM_868210_MEMO : undefined) ?? '1', hits: 0, bad: 0 };
const m868 = { ep: -1, con: 0, eax: 0, ecx: 0, edx0: 0, edx: 0, d0: 0, d1: 0, f: 0, wr: false };
function call868210(R: X86, con: number): void {
  const m = R.m, c = R.c;
  if (MEMO868.on === '0' || c.probe || c.useLog?.(0x868210)) { R.call(0x868210, C3); return; }
  const edx0 = R.edx | 0;
  const hit = m868.ep === EP842C00.n && m868.con === con
    && (m868.edx !== m868.edx0 || edx0 === m868.edx0)
    && (m868.wr || (m.u32(0xae2428) === m868.d0 && m.u32(0xae242c) === m868.d1 && m.u8(0xae249d) === m868.f));
  if (hit && MEMO868.on !== 'check') {
    MEMO868.hits++;
    R.esp = (R.esp + 12) | 0;                                                // ret 0xc
    R.eax = m868.eax; R.ecx = m868.ecx; if (m868.edx !== m868.edx0) R.edx = m868.edx;
    m.w32(0xae2428, m868.d0); m.w32(0xae242c, m868.d1); m.w8(0xae249d, m868.f);
    return;
  }
  const p0 = m.u32(0xae2428), p1 = m.u32(0xae242c), pf = m.u8(0xae249d);
  R.call(0x868210, C3);
  const d0 = m.u32(0xae2428), d1 = m.u32(0xae242c), f = m.u8(0xae249d);
  if (hit && ((R.eax | 0) !== m868.eax || (R.ecx | 0) !== m868.ecx || (m868.edx !== m868.edx0 && (R.edx | 0) !== m868.edx)
    || d0 !== m868.d0 || d1 !== m868.d1 || f !== m868.f)) MEMO868.bad++;
  m868.ep = EP842C00.n; m868.con = con; m868.eax = R.eax | 0; m868.ecx = R.ecx | 0; m868.edx0 = edx0; m868.edx = R.edx | 0;
  m868.d0 = d0; m868.d1 = d1; m868.f = f; m868.wr = d0 !== p0 || d1 !== p1 || f !== pf;
}
export function fast_84b6f0(c: CmCtx, ecx: number, args: number[]): number {
  if (TRACE.on) return f_84b6f0(c, ecx, args);
  const R = enter(c, ecx, args), m = R.m;
  const ebx0 = R.ebx, ebp0 = R.ebp, esi0 = R.esi, edi0 = R.edi;
  R.push(ebx0 >>> 0);                                                        // 84b6f0
  const E = (R.esp + 4) >>> 0;                                               // returadressen
  const out = m.u32(E + 0x10);                                               // ebx = 4. argument
  R.ebx = out | 0;
  R.push(ebp0 >>> 0); R.push(esi0 >>> 0);
  const esi = m.u32(E + 8) | 0;                                              // esi = 2. argument
  R.esi = esi;
  R.push(edi0 >>> 0);
  m.w32(out, 0);                                                             // 84b6fe: mov [ebx], 0
  R.logic(esi >>> 0, 32);
  if (esi === 0) return done(R, 1);
  const ebp = m.u32(E + 4) | 0; R.ebp = ebp;                                 // 84b70a: 1. argument
  R.logic(ebp >>> 0, 32);
  if (ebp === 0) return done(R, 1);
  const al = m.u8((esi + 0x49) >>> 0);                                       // 84b716
  R.eax = (R.eax & 0xffffff00) | al;
  R.logic(al, 8);
  if (al !== 0) return done(R, 1);
  const edi = m.u32(E + 0xc) | 0; R.edi = edi;                               // 84b721: 3. argument
  // 868210 → (0: 8d0780(rec, klub, 0)) / (≠ 0: 8d0a70(rec) → ≠ 0: 8d0780(rec, klub, 1)); a, b, d = svarene
  let a: number, b = 0, d = 0;
  const hit = MEMO84.on !== '0' && memo.epoch === MEMO84.epoch && memo.con === esi && memo.club === edi;
  if (hit && MEMO84.on !== 'check') {
    MEMO84.hits++;
    a = memo.a; b = memo.b; d = memo.d; R.ecx = memo.ecx; R.edx = memo.edx;
  } else {
    R.push(0); R.push(0); R.push(edi >>> 0); R.ecx = esi;
    call868210(R, esi);
    a = R.eax | 0;
    if (a === 0) {
      // 84b735
      R.push(0);
      R.push(edi >>> 0);
      R.push(((m.u32(0xae23bc) + 110 * m.u32(esi >>> 0)) | 0) >>> 0);
      R.ecx = m.u32(0xde1f54) | 0;
      R.call(0x8d0780, C3c);
      d = R.eax | 0;
    } else {
      // 84b77d
      R.push(((m.u32(0xae23bc) + 110 * m.u32(esi >>> 0)) | 0) >>> 0);
      R.ecx = m.u32(0xde1f54) | 0;
      R.call(0x8d0a70, C1c);
      b = R.eax | 0;
      if (b !== 0) {
        // 84b7a4
        R.push(1); R.push(edi >>> 0); R.push(((m.u32(0xae23bc) + 110 * m.u32(esi >>> 0)) | 0) >>> 0);
        R.ecx = m.u32(0xde1f54) | 0;
        R.call(0x8d0780, C3c);
        d = R.eax | 0;
      }
    }
    if (hit && (a !== memo.a || b !== memo.b || d !== memo.d || (R.ecx | 0) !== memo.ecx || (R.edx | 0) !== memo.edx)) MEMO84.bad++;
    memo.epoch = MEMO84.epoch; memo.con = esi; memo.club = edi; memo.a = a; memo.b = b; memo.d = d; memo.ecx = R.ecx | 0; memo.edx = R.edx | 0;
  }
  if (a === 0) {
    m.w32(out, d >>> 0);                                                     // 84b756
    const rec = (m.u32(0xae23bc) + 110 * m.u32(esi >>> 0)) | 0;
    R.sub(d >>> 0, m.u32((rec + 0x52) >>> 0), 32);                            // 84b76f: cmp eax, [rec + 0x52]
    const lt = R.cL ? 1 : 0;
    return done(R, lt);
  }
  R.eax = b; R.logic(b >>> 0, 32);
  if (b === 0) return done(R, 0);
  R.eax = d;
  m.w32(out, d >>> 0);                                                       // 84b7c7
  const rec = (m.u32(0xae23bc) + 110 * m.u32(esi >>> 0)) | 0;
  R.sub(d >>> 0, m.u32((rec + 0x52) >>> 0), 32);                              // 84b7da
  if (!R.cLE) return done(R, 0);
  R.ecx = esi;                                                               // 84b7e4
  R.call(0x867d30, C0t);
  const g = (R.eax << 24) >> 24;                                             // movsx eax, al
  R.eax = g;
  R.sub(g >>> 0, 0xe, 32);
  if ((g >>> 0) > 0xe) return done(R, 0);
  const k = GRP[g];
  R.ecx = k;
  if (k === 0) return done(R, 0);
  if (k === 5) return done(R, 1);
  R.fpush(m.s32((ebp + 0xb) >>> 0));                                         // fild [ebp + 0xb]
  R.fpush(m.s32((ebp + 0x3) >>> 0));                                         // fild [ebp + 3]
  R.st[0] = R.st[0] * FAC[k];
  R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop();                              // fcompp
  R.eax = (R.eax & 0xffff0000) | R.sw();                                     // fnstsw ax
  R.logic((R.eax >>> 8) & 0x41, 8);
  return done(R, R.zf ? 1 : 0);
}

// ---- værtsfunktionerne (FASTHOST: R.esp = første argument, R.ecx = this)
/** 0x456740 DATE::operator>(dato): this-datoen ligger efter argumentet (år ubetinget, så dag med fortegn) */
export function host_456740(R: X86): number {
  const m = R.m, sp = R.esp >>> 0, t = R.ecx >>> 0;
  const ay = m.u16(sp + 2), ty = m.u16(t + 2);
  if (ay < ty) return 1;
  if (ay > ty) return 0;
  return ((m.u16(sp) << 16) >> 16) < ((m.u16(t) << 16) >> 16) ? 1 : 0;
}
/** 0x4a7f20 DATE::operator==(dato) */
export function host_4a7f20(R: X86): number {
  const m = R.m, sp = R.esp >>> 0, t = R.ecx >>> 0;
  return m.u16(sp + 2) === m.u16(t + 2) && m.u16(sp) === m.u16(t) ? 1 : 0;
}
/** 0x544670(post) cdecl */
export function host_544670(R: X86): number {
  const m = R.m;
  if (m.u8(0xae233c) === 1) return 1;
  const p = m.u32(R.esp >>> 0);
  const a = m.u32(p) | 0;
  if (a === (m.u32(0x9cf260) | 0)) return 1;
  const q = m.u32((p + 0x71) >>> 0);
  if (q === 0) return 0;
  if (a === (m.u32(0x9cf430) | 0) || a === (m.u32(0x9cf4dc) | 0) || a === (m.u32(0x9cf2ac) | 0) || a === (m.u32(0x9cf448) | 0)) return 0;
  return (m.u32(q) | 0) === (m.u32(0x9cfa10) | 0) ? 1 : 0;
}
/** this > dato / this = dato for datoen ved adr (2 ord) */
function after(m: X86['m'], t: number, d: number): boolean {
  const ay = m.u16(d + 2), ty = m.u16(t + 2);
  if (ay !== ty) return ay < ty;
  return ((m.u16(d) << 16) >> 16) < ((m.u16(t) << 16) >> 16);
}
function same(m: X86['m'], t: number, d: number): boolean { return m.u16(d + 2) === m.u16(t + 2) && m.u16(d) === m.u16(t); }
/** 0x867d30 (thiscall, ingen argumenter): aldersgruppen ud fra fødselsdatoen (+0x2d) og datogrænserne 0xae10xx/0xae2c90; al = svaret (eax's
 *  øvre bytes som de oversatte instruktioner efterlader dem) */
export function host_867d30(R: X86): number {
  const m = R.m, edi = R.ecx >>> 0, s = (edi + 0x2d) >>> 0;
  const t0 = m.u8(edi + 0x35) & 0x3f;
  if (t0 === 1) return (R.eax & 0xffffff00) | 0xe;
  if (!after(m, s, 0xae2c90)) return 0xe;
  if ((m.u8(edi + 0x35) & 0x3f) !== 2) return 0;
  if (after(m, s, 0xae1090)) return 0;
  if (after(m, s, 0xae1010)) {
    if (!after(m, s, 0xae1060)) return same(m, s, 0xae1060) ? 5 : 6;
    if (!after(m, s, 0xae1040)) return same(m, s, 0xae1040) ? 3 : 4;
    return same(m, s, 0xae1090) ? 1 : 2;
  }
  if (!after(m, s, 0xae1030)) return same(m, s, 0xae1030) ? 0xb : (same(m, s, 0xae1048) ? 0xd : 0xc);
  if (!after(m, s, 0xae1058)) return same(m, s, 0xae1058) ? 9 : 0xa;
  return same(m, s, 0xae1010) ? 7 : 8;
}
