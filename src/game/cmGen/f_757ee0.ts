// 0x757ee0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x757ee0, 0x757ee9, 0x757eee, 0x757ef6, 0x757efd, 0x757f07, 0x757f11, 0x757f1b, 0x757f27]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0]);
function f_757ee0_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 757ee0
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 757ee0: mov edx, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 757ee4: push esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 757ee5: test edx, edx
        if (!R.zf) { pc = 2; continue; } // 757ee7: jne 0x757eee
        pc = 1; continue;
      case 1: // 757ee9
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 757ee9: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 757eec: pop esi
        R.rv = R.ret(0); return -1; // 757eed: ret 
      case 2: // 757eee
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 757eee: mov ecx, dword ptr [esp + 0xc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 757ef2: test ecx, ecx
        if (!R.zf) { pc = 4; continue; } // 757ef4: jne 0x757efd
        pc = 3; continue;
      case 3: // 757ef6
        R.eax = (0x1) | 0; // 757ef6: mov eax, 1
        R.esi = (R.pop()) | 0; // 757efb: pop esi
        R.rv = R.ret(0); return -1; // 757efc: ret 
      case 4: // 757efd
        R.eax = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 757efd: mov eax, dword ptr [edx + 8]
        R.esi = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 757f00: mov esi, dword ptr [ecx + 8]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 757f03: cmp eax, esi
        if (!R.zf) { pc = 8; continue; } // 757f05: jne 0x757f27
        pc = 5; continue;
      case 5: // 757f07
        R.eax = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 757f07: mov eax, dword ptr [edx + 0xc]
        R.esi = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 757f0a: mov esi, dword ptr [ecx + 0xc]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 757f0d: cmp eax, esi
        if (!R.zf) { pc = 8; continue; } // 757f0f: jne 0x757f27
        pc = 6; continue;
      case 6: // 757f11
        R.eax = (R.m.u32(((R.edx + 0x13) | 0) >>> 0)) | 0; // 757f11: mov eax, dword ptr [edx + 0x13]
        R.esi = (R.m.u32(((R.ecx + 0x13) | 0) >>> 0)) | 0; // 757f14: mov esi, dword ptr [ecx + 0x13]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 757f17: cmp eax, esi
        if (!R.zf) { pc = 8; continue; } // 757f19: jne 0x757f27
        pc = 7; continue;
      case 7: // 757f1b
        R.eax = (((R.m.u16(((R.edx + 0x11) | 0) >>> 0)) << 16 >> 16)) | 0; // 757f1b: movsx eax, word ptr [edx + 0x11]
        R.ecx = (((R.m.u16(((R.ecx + 0x11) | 0) >>> 0)) << 16 >> 16)) | 0; // 757f1f: movsx ecx, word ptr [ecx + 0x11]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 757f23: sub eax, ecx
        R.esi = (R.pop()) | 0; // 757f25: pop esi
        R.rv = R.ret(0); return -1; // 757f26: ret 
      case 8: // 757f27
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 757f27: sub eax, esi
        R.esi = (R.pop()) | 0; // 757f29: pop esi
        R.rv = R.ret(0); return -1; // 757f2a: ret 
      default: return pc;
    }
  }
}
export function f_757ee0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 9) throw new Error(`f_757ee0: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_757ee0_0(R, pc); break;
      default: throw new Error(`f_757ee0: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_757ee0: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_757ee0.shared = true;
