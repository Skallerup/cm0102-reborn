// 0x54a3f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x54a3f0, 0x54a44c, 0x54a44d, 0x54a45c, 0x54a45e, 0x54a460, 0x54a465]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 1]);
function f_54a3f0_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 54a3f0
        R.push((R.esi >>> 0)); // 54a3f0: push esi
        R.push((R.edi >>> 0)); // 54a3f1: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 54a3f2: xor edi, edi
        R.eax = (0x51eb851f) | 0; // 54a3f4: mov eax, 0x51eb851f
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ecx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54a3f9: mov di, word ptr [ecx + 2]
        R.edi = (R.sub((R.edi >>> 0), 0x640, 32)) | 0; // 54a3fd: sub edi, 0x640
        { const p = BigInt(R.eax | 0) * BigInt((((R.edi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 54a403: imul edi
        R.esi = ((R.edx >>> 0)) | 0; // 54a405: mov esi, edx
        R.edx = (((R.edi + R.edi * 8) | 0)) | 0; // 54a407: lea edx, [edi + edi*8]
        R.esi = (R.sar((R.esi >>> 0), 0x7, 32)) | 0; // 54a40a: sar esi, 7
        R.eax = ((R.esi >>> 0)) | 0; // 54a40d: mov eax, esi
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 54a40f: shr eax, 0x1f
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 54a412: add esi, eax
        R.eax = (((R.edi + R.edx * 8) | 0)) | 0; // 54a414: lea eax, [edi + edx*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 54a417: lea eax, [eax + eax*4]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 54a41a: add esi, eax
        R.eax = (0x51eb851f) | 0; // 54a41c: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.edi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 54a421: imul edi
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 54a423: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 54a426: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 54a428: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 54a42b: add edx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 54a42d: mov eax, edi
        R.esi = (R.sub((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 54a42f: sub esi, edx
        R.edi = (R.pop()) | 0; // 54a431: pop edi
        R.edx = R.eax < 0 ? -1 : 0; // 54a432: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 54a433: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 54a436: add eax, edx
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 54a438: movsx edx, word ptr [ecx]
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 54a43b: sar eax, 2
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 54a43e: add esi, eax
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 54a440: add esi, edx
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 54a442: mov edx, dword ptr [ecx + 4]
        R.eax = ((R.esi >>> 0)) | 0; // 54a445: mov eax, esi
        R.esi = (R.pop()) | 0; // 54a447: pop esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 54a448: test edx, edx
        if (R.zf) { pc = 2; continue; } // 54a44a: je 0x54a44d
        pc = 1; continue;
      case 1: // 54a44c
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54a44c: dec eax
        pc = 2; continue;
      case 2: // 54a44d
        R.edx = R.eax < 0 ? -1 : 0; // 54a44d: cdq 
        R.ecx = (0x7) | 0; // 54a44e: mov ecx, 7
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54a453: idiv ecx
        R.eax = ((R.edx >>> 0)) | 0; // 54a455: mov eax, edx
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 54a457: test ax, ax
        if (R.cLE) { pc = 4; continue; } // 54a45a: jle 0x54a45e
        pc = 3; continue;
      case 3: // 54a45c
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54a45c: dec eax
        R.rv = R.ret(0); return -1; // 54a45d: ret 
      case 4: // 54a45e
        if (!R.zf) { pc = 6; continue; } // 54a45e: jne 0x54a465
        pc = 5; continue;
      case 5: // 54a460
        R.eax = (0x6) | 0; // 54a460: mov eax, 6
        pc = 6; continue;
      default: return pc;
    }
  }
}
function f_54a3f0_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 6: // 54a465
        R.rv = R.ret(0); return -1; // 54a465: ret 
      default: return pc;
    }
  }
}
export function f_54a3f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 7) throw new Error(`f_54a3f0: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_54a3f0_0(R, pc); break;
      case 1: np = f_54a3f0_1(R, pc); break;
      default: throw new Error(`f_54a3f0: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_54a3f0: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_54a3f0.shared = true;
