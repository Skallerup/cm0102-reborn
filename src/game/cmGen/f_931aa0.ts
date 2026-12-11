// 0x931aa0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_931aa0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x931aa0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x931aa0:
        R.push((R.esi >>> 0)); // 931aa0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 931aa1: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 931aa3: mov ecx, dword ptr [esp + 8]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 931aa7: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 931aa9: mov ax, word ptr [esi + 0xc]
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 931aad: movsx edx, word ptr [ecx]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 931ab0: cmp edx, eax
        if (!R.zf) { pc = 0x931ad7; continue; } // 931ab2: jne 0x931ad7
        pc = 0x931ab4; continue;
      case 0x931ab4:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 931ab4: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 931ab6: test eax, eax
        if (R.zf) { pc = 0x931ac9; continue; } // 931ab8: je 0x931ac9
        pc = 0x931aba; continue;
      case 0x931aba:
        R.push((R.eax >>> 0)); // 931aba: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 931abb: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 931ac0: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 931ac3: mov dword ptr [esi], 0
        pc = 0x931ac9; continue;
      case 0x931ac9:
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x0); // 931ac9: mov dword ptr [esi + 4], 0
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, 0x0); // 931ad0: mov dword ptr [esi + 8], 0
        pc = 0x931ad7; continue;
      case 0x931ad7:
        R.esi = (R.pop()) | 0; // 931ad7: pop esi
        return R.ret(1); // 931ad8: ret 4
      default: throw new Error(`f_931aa0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
