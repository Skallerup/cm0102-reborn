// (hastighed, 28/11) 0x842e10 (kontraktmanagerens tilbud, f_842e10.ts): løkken over de 0x28 pladser à 0x25 byte 0x843063–0x8436de – de
// pladser, løkkens første prøver afviser (+0x24 bit 0, +0 ≠ 0xb, +0x17 ≠ −1, +1 = 0 eller (+1 & [esp+0xc0]) ≠ +1 → 0x8436cf), springes over i
// TS i stedet for instruktion for instruktion (og frem og tilbage mellem f_842e10's stykker). Samme registre, flag og stakceller, som når de
// oversatte instruktioner forlader 0x8436cf: eax = tælleren, esi = næste plads, [esp+0x30] = tælleren, [esp+0x34] = −1, edi/ecx fra den sidste
// plads, der nåede 0x843096, og flagene fra `cmp eax, 0x28`. Den første plads, der ikke afvises, kører de oversatte instruktioner som før.
// Ejerens spil marts 2004: løkken var ~15 % af de oversatte instruktioner. CM_GEN_FAST=0: som oversat.
import { TRACE, type X86, enter, pendingX86 } from './x86';
import type { CmCtx } from '../cmMem';
import { f_842e10 } from './f_842e10';
import { MEMO84 } from './fast_84b6f0';

/** PC_HOOK ved 0x843063: 0 = fortsæt i de oversatte instruktioner (pladsen ved esi), 0x8436e4 = løkken er slut (x86lift-krog: næste adresse) */
export function skip842e10Slots(R: X86): number {
  if (TRACE.on) return 0;
  const m = R.m, esp = R.esp >>> 0;
  let esi = R.esi >>> 0, eax = R.eax | 0, c = 0, n = 0;
  for (;;) {
    if (m.u8((esi + 0x24) >>> 0) & 1) { /* 84306e */ }
    else if (m.u8(esi) !== 0xb) { /* 843076 */ }
    else if ((m.u32((esi + 0x17) >>> 0) >>> 0) !== 0xffffffff) { /* 84307f */ }
    else {
      const ax = m.u16((esi + 1) >>> 0) & 0xffff;
      if (ax !== 0) {                                                          // 84308d: test ax, ax
        const edi = m.u32((esp + 0xc0) >>> 0) | 0;                           // 843096: mov edi, [esp + 0xc0]
        const ecx = (((eax & 0xffff0000) | ax) & edi) | 0;                   // 84309d/84309f: mov ecx, eax / and ecx, edi
        if ((ecx & 0xffff) === ax) break;                                    // 8430a1: cmp cx, ax / jne → pladsen bruges
        R.edi = edi; R.ecx = ecx;
      }
    }
    // afvist: 843066 [esp+0x34] = −1; 8436cf–8436de – (hastighed, stall2003 runde 5) tælleren [esp+0x30] læses kun ved den første afviste plads og
    // holdes i c; de to stakceller skrives én gang efter løkken (intet i løkken læser dem igen – samme slutbytes som en skrivning pr. plads)
    c = ((n === 0 ? m.u32((esp + 0x30) >>> 0) : c) + 1) | 0;
    esi = (esi + 0x25) >>> 0;
    eax = c; n++;
    if (!(c < 0x28)) break;
  }
  if (n === 0) return 0;
  m.w32((esp + 0x34) >>> 0, 0xffffffff);
  m.w32((esp + 0x30) >>> 0, c >>> 0);
  R.esi = esi | 0; R.eax = eax;
  R.sub(c >>> 0, 0x28, 32);                                                  // 8436d7: cmp eax, 0x28 (sætter alle fire flag)
  return c < 0x28 ? 0 : 0x8436e4;
}

// (hastighed, trin 5n 1/12) 0x842e10's indgang: alle veje før 0x842f44 ender enten i 0x8436e4 (svar 0) eller ved 0x842f44, hvor klubbens
// trupplanspost ([this+0xdc] + 9·[klub]) skal have +4 = 1 og +8 < 100 – ellers 0x8436e4. Holder posten ikke, er svaret altså 0 uanset
// indgangens kald (0x85e410 på en lokal, 0x600a50, 0x53ca90, 0x5fd210, 0x7f7490, 0x5fea50, 0x4cf5a0 – kun læsninger; fejlstierne skriver
// 0xb67a34), og kaldet afsluttes som 0x8436e4–0x8436fe: eax = 0, ecx = den gemte fs-værdi (0), ebx/ebp/esi/edi som ved indgangen, ret 0xc.
// Ellers den oversatte som før. Historiernes 0x842c00 kalder 0x842e10 for hver klub, til fem tager spilleren. CM_GEN_FAST=0: som oversat.
export const FAST842E10 = { calls: 0, quick: 0 };
export function fast_842e10(c: CmCtx, ecx: number, args: number[]): number {
  if (!TRACE.on) {
    const P = pendingX86(), m = c.m;
    const club = P ? m.u32(((P.esp >>> 0) + 8) >>> 0) : args[1] >>> 0;
    FAST842E10.calls++;
    if (club) {
      const e = (m.u32(((ecx >>> 0) + 0xdc) >>> 0) + 9 * m.u32(club)) >>> 0;
      if (m.u8((e + 4) >>> 0) !== 1 || m.u8((e + 8) >>> 0) >= 0x64) {
        FAST842E10.quick++;
        const R = enter(c, ecx, args);
        R.eax = 0; R.ecx = 0;
        return R.ret(3);
      }
    }
  }
  // et nyt kald: 0x84b6f0's genbrug (fast_84b6f0.ts) gælder kun inden for ét kald – og ikke for kald, der kommer efter det
  MEMO84.epoch++;
  try { return f_842e10(c, ecx, args); } finally { MEMO84.epoch++; }
}

// (hastighed, nytår del 4 – 6/12) 0x842c00's klubløkke 0x842d97–0x842df5 i TS for de klubber, der afvises uden 0x842e10's arbejde: landshold
// (0x53b900: id ≥ [0xae235c] − 2·[0xae2350]), spillerens egen kontraktklub ([esp+0x2c]), [spiller+0x39] og klubber, hvis trupplanspost afviser
// (+4 ≠ 1 eller +8 ≥ 100 – fast_842e10's hurtige svar 0, uden skrivninger). Nytårsdagene: ~34 mio. klubber pr. dag, 95 % afvises sådan.
// Samme tæller [esp+0x10] og ebp; ved løkkens slutning eax = ecx = [0xae235c] og flagene fra `cmp eax, ecx` (0x842de5–0x842def), edx som
// 0x842da2–0x842da8 (kaldenes skrald på stakken under esp skrives ikke). Når en klub skal have det fulde kald (eller fem har taget spilleren,
// 0x842dae), fortsætter de oversatte instruktioner ved 0x842d97 for den klub. CM_GEN_FAST=0 / CM_842C00_LOOP=0: som oversat. Ikke med fnreplay.
export const LOOP842C00 = { on: (typeof process !== 'undefined' ? process.env?.CM_842C00_LOOP : undefined) ?? '1', skipped: 0 };
export function loop842c00(R: X86): number {
  if (TRACE.on || LOOP842C00.on === '0') return 0;
  const c = R.c;
  if (c.probe || (c.useLog && (c.useLog(0x53b900) || c.useLog(0x842e10)))) return 0;
  const m = R.m, esp = R.esp >>> 0;
  if (((m.u8((esp + 0x28) >>> 0) << 24) >> 24) >= 5) return 0;
  const n = m.s32(0xae235c), nat = (n - 2 * m.s32(0xae2350)) | 0, base = m.u32(0xae23b4) >>> 0;
  const plan = m.u32((m.u32((esp + 0x18) >>> 0) + 0xdc) >>> 0) >>> 0;
  const own = m.u32((esp + 0x2c) >>> 0) >>> 0, p39 = m.u32(((R.edi >>> 0) + 0x39) >>> 0) >>> 0;
  let i = m.s32((esp + 0x10) >>> 0), ebp = R.ebp >>> 0, k = 0, edx = R.edx | 0;
  for (;;) {
    const id = m.u32(ebp) | 0;
    const club = (base + id + 4 * Math.imul(id, 0x91)) >>> 0;
    if (!(club !== 0 && m.s32(club) >= nat) && own !== club && p39 !== club) {
      if (club === 0) break;
      const e = (plan + 9 * m.u32(club)) >>> 0;
      if (m.u8((e + 4) >>> 0) === 1 && m.u8((e + 8) >>> 0) < 0x64) break;            // det fulde kald
      FAST842E10.calls++; FAST842E10.quick++;
    }
    edx = Math.imul(id, 0x91);
    k++; i = (i + 1) | 0; ebp = (ebp + 4) >>> 0;
    if (!(i < n)) {
      m.w32((esp + 0x10) >>> 0, i >>> 0);
      R.ebp = ebp | 0; R.esi = club | 0; R.edx = edx; R.eax = i; R.ecx = n;
      R.sub(i >>> 0, n >>> 0, 32);
      LOOP842C00.skipped += k;
      return 0x842df7;                                                       // løkken slut (x86lift-krog: næste adresse)
    }
  }
  // (hastighed, stall2003 runde 5) tælleren [esp+0x10] skrives én gang ved løkkens udgang i stedet for pr. klub (intet i løkken læser den)
  if (k) m.w32((esp + 0x10) >>> 0, i >>> 0);
  LOOP842C00.skipped += k;
  R.ebp = ebp | 0;
  return 0;
}
