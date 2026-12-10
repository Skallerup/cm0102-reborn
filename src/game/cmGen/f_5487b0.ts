// 0x5487b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5487b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5487b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5487b0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5487b0: mov eax, dword ptr [esp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5487b4: test eax, eax
        if (R.zf) { pc = 0x5487cd; continue; } // 5487b6: je 0x5487cd
        pc = 0x5487b8; continue;
      case 0x5487b8:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 5487b8: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5487bb: test eax, eax
        if (R.zf) { pc = 0x5487cd; continue; } // 5487bd: je 0x5487cd
        pc = 0x5487bf; continue;
      case 0x5487bf:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5487bf: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf218) | 0) >>> 0)) | 0; // 5487c1: mov ecx, dword ptr [0x9cf218]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5487c7: cmp eax, ecx
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5487c9: setne al
        return R.ret(0); // 5487cc: ret 
      case 0x5487cd:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5487cd: xor al, al
        return R.ret(0); // 5487cf: ret 
      default: throw new Error(`f_5487b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
