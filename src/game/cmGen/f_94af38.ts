// 0x94af38 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94af38(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94af38;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94af38:
        R.push((R.esi >>> 0)); // 94af38: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 94af39: mov esi, dword ptr [esp + 8]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 94af3d: mov eax, dword ptr [esi + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & 0x83, 8); // 94af40: test al, 0x83
        if (R.zf) { pc = 0x94af61; continue; } // 94af42: je 0x94af61
        pc = 0x94af44; continue;
      case 0x94af44:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 94af44: test al, 8
        if (R.zf) { pc = 0x94af61; continue; } // 94af46: je 0x94af61
        pc = 0x94af48; continue;
      case 0x94af48:
        R.push(R.m.u32(((R.esi + 0x8) | 0) >>> 0)); // 94af48: push dword ptr [esi + 8]
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 94af4b: call 0x9452ca
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, R.logic(R.m.u16(((R.esi + 0xc) | 0) >>> 0) & 0xfbf7, 16)); // 94af50: and word ptr [esi + 0xc], 0xfbf7
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 94af56: xor eax, eax
        R.ecx = (R.pop()) | 0; // 94af58: pop ecx
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 94af59: mov dword ptr [esi], eax
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 94af5b: mov dword ptr [esi + 8], eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 94af5e: mov dword ptr [esi + 4], eax
        pc = 0x94af61; continue;
      case 0x94af61:
        R.esi = (R.pop()) | 0; // 94af61: pop esi
        return R.ret(0); // 94af62: ret 
      default: throw new Error(`f_94af38: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
