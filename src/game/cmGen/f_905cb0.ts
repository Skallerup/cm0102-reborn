// 0x905cb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_905cb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x905cb0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x905cb0:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 905cb0: mov ecx, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 905cb4: mov edx, dword ptr [esp + 8]
        R.fpush(R.f32(((R.ecx + 0x8) | 0))); // 905cb8: fld dword ptr [ecx + 8]
        R.fcom(R.st[0], R.f32(((R.edx + 0x8) | 0))); R.fpop(); // 905cbb: fcomp dword ptr [edx + 8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 905cbe: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 905cc0: test ah, 0x41
        if (!R.zf) { pc = 0x905cc9; continue; } // 905cc3: jne 0x905cc9
        pc = 0x905cc5; continue;
      case 0x905cc5:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 905cc5: or eax, 0xffffffff
        return R.ret(0); // 905cc8: ret 
      case 0x905cc9:
        R.fpush(R.f32(((R.ecx + 0x8) | 0))); // 905cc9: fld dword ptr [ecx + 8]
        R.fcom(R.st[0], R.f32(((R.edx + 0x8) | 0))); R.fpop(); // 905ccc: fcomp dword ptr [edx + 8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 905ccf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 905cd1: test ah, 1
        if (R.zf) { pc = 0x905cdc; continue; } // 905cd4: je 0x905cdc
        pc = 0x905cd6; continue;
      case 0x905cd6:
        R.eax = (0x1) | 0; // 905cd6: mov eax, 1
        return R.ret(0); // 905cdb: ret 
      case 0x905cdc:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 905cdc: xor eax, eax
        return R.ret(0); // 905cde: ret 
      default: throw new Error(`f_905cb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
