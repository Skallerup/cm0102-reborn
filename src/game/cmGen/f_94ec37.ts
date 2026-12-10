// 0x94ec37 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944e46=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94ec37(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94ec37;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94ec37:
        R.m.w32(((0xde3144) | 0) >>> 0, R.incdec(R.m.u32(((0xde3144) | 0) >>> 0), 1, 32)); // 94ec37: inc dword ptr [0xde3144]
        R.push(0x1000); // 94ec3d: push 0x1000
        R.call(0x944e46, { n: 0, thisEcx: false, calleeClean: false }); // 94ec42: call 0x944e46
        R.ecx = (R.pop()) | 0; // 94ec47: pop ecx
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 94ec48: mov ecx, dword ptr [esp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94ec4c: test eax, eax
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 94ec4e: mov dword ptr [ecx + 8], eax
        if (R.zf) { pc = 0x94ec60; continue; } // 94ec51: je 0x94ec60
        pc = 0x94ec53; continue;
      case 0x94ec53:
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, R.logic(R.m.u32(((R.ecx + 0xc) | 0) >>> 0) | 0x8, 32)); // 94ec53: or dword ptr [ecx + 0xc], 8
        R.m.w32(((R.ecx + 0x18) | 0) >>> 0, 0x1000); // 94ec57: mov dword ptr [ecx + 0x18], 0x1000
        pc = 0x94ec71; continue; // 94ec5e: jmp 0x94ec71
      case 0x94ec60:
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, R.logic(R.m.u32(((R.ecx + 0xc) | 0) >>> 0) | 0x4, 32)); // 94ec60: or dword ptr [ecx + 0xc], 4
        R.eax = (((R.ecx + 0x14) | 0)) | 0; // 94ec64: lea eax, [ecx + 0x14]
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 94ec67: mov dword ptr [ecx + 8], eax
        R.m.w32(((R.ecx + 0x18) | 0) >>> 0, 0x2); // 94ec6a: mov dword ptr [ecx + 0x18], 2
        pc = 0x94ec71; continue;
      case 0x94ec71:
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 94ec71: mov eax, dword ptr [ecx + 8]
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ecx + 0x4) | 0) >>> 0) & 0x0, 32)); // 94ec74: and dword ptr [ecx + 4], 0
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 94ec78: mov dword ptr [ecx], eax
        return R.ret(0); // 94ec7a: ret 
      default: throw new Error(`f_94ec37: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
