// 0x76d780 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5409b0=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76d780(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76d780;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x76d780:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 76d780: mov eax, dword ptr [esp + 4]
        R.push((R.eax >>> 0)); // 76d784: push eax
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 76d785: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76d78a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76d78d: test eax, eax
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 76d78f: mov eax, dword ptr [esp + 8]
        if (!R.zf) { pc = 0x76d79e; continue; } // 76d793: jne 0x76d79e
        pc = 0x76d795; continue;
      case 0x76d795:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76d795: test eax, eax
        if (!R.zf) { pc = 0x76d7a2; continue; } // 76d797: jne 0x76d7a2
        pc = 0x76d799; continue;
      case 0x76d799:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76d799: xor al, al
        return R.ret(2); // 76d79b: ret 8
      case 0x76d79e:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76d79e: test eax, eax
        if (R.zf) { pc = 0x76d7a7; continue; } // 76d7a0: je 0x76d7a7
        pc = 0x76d7a2; continue;
      case 0x76d7a2:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 76d7a2: mov al, 1
        return R.ret(2); // 76d7a4: ret 8
      case 0x76d7a7:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 76d7a7: mov al, 2
        return R.ret(2); // 76d7a9: ret 8
      default: throw new Error(`f_76d780: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
