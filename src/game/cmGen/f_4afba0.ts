// 0x4afba0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4afba0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4afba0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4afba0:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4afba0: mov ecx, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 4afba4: mov edx, dword ptr [esp + 8]
        R.fpush(R.f64(((R.ecx + 0x4) | 0))); // 4afba8: fld qword ptr [ecx + 4]
        R.fcom(R.st[0], R.f64(((R.edx + 0x4) | 0))); R.fpop(); // 4afbab: fcomp qword ptr [edx + 4]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4afbae: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4afbb0: test ah, 0x41
        if (!R.zf) { pc = 0x4afbb9; continue; } // 4afbb3: jne 0x4afbb9
        pc = 0x4afbb5; continue;
      case 0x4afbb5:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 4afbb5: or eax, 0xffffffff
        return R.ret(0); // 4afbb8: ret 
      case 0x4afbb9:
        R.fpush(R.f64(((R.ecx + 0x4) | 0))); // 4afbb9: fld qword ptr [ecx + 4]
        R.fcom(R.st[0], R.f64(((R.edx + 0x4) | 0))); R.fpop(); // 4afbbc: fcomp qword ptr [edx + 4]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4afbbf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 4afbc1: test ah, 1
        if (R.zf) { pc = 0x4afbcc; continue; } // 4afbc4: je 0x4afbcc
        pc = 0x4afbc6; continue;
      case 0x4afbc6:
        R.eax = (0x1) | 0; // 4afbc6: mov eax, 1
        return R.ret(0); // 4afbcb: ret 
      case 0x4afbcc:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4afbcc: xor eax, eax
        return R.ret(0); // 4afbce: ret 
      default: throw new Error(`f_4afba0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
