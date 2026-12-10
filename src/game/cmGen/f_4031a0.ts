// 0x4031a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e42b0=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4031a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4031a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4031a0:
        R.push((R.esi >>> 0)); // 4031a0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4031a1: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0xba6) | 0) >>> 0)) | 0; // 4031a3: mov eax, dword ptr [esi + 0xba6]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4031a9: test eax, eax
        if (R.zf) { pc = 0x4031c0; continue; } // 4031ab: je 0x4031c0
        pc = 0x4031ad; continue;
      case 0x4031ad:
        R.push((R.eax >>> 0)); // 4031ad: push eax
        R.call(0x5e42b0, { n: 1, thisEcx: false, calleeClean: false }); // 4031ae: call 0x5e42b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4031b3: add esp, 4
        R.m.w32(((R.esi + 0xba6) | 0) >>> 0, 0x0); // 4031b6: mov dword ptr [esi + 0xba6], 0
        pc = 0x4031c0; continue;
      case 0x4031c0:
        R.eax = (R.m.u32(((R.esi + 0x200) | 0) >>> 0)) | 0; // 4031c0: mov eax, dword ptr [esi + 0x200]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4031c6: test eax, eax
        if (R.zf) { pc = 0x4031dd; continue; } // 4031c8: je 0x4031dd
        pc = 0x4031ca; continue;
      case 0x4031ca:
        R.push((R.eax >>> 0)); // 4031ca: push eax
        R.call(0x5e42b0, { n: 1, thisEcx: false, calleeClean: false }); // 4031cb: call 0x5e42b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4031d0: add esp, 4
        R.m.w32(((R.esi + 0x200) | 0) >>> 0, 0x0); // 4031d3: mov dword ptr [esi + 0x200], 0
        pc = 0x4031dd; continue;
      case 0x4031dd:
        R.eax = (R.m.u32(((0xad9c58) | 0) >>> 0)) | 0; // 4031dd: mov eax, dword ptr [0xad9c58]
        R.esi = (R.add((R.esi >>> 0), 0xb7a, 32)) | 0; // 4031e2: add esi, 0xb7a
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 4031e8: cmp esi, eax
        R.esi = (R.pop()) | 0; // 4031ea: pop esi
        if (!R.zf) { pc = 0x4031f7; continue; } // 4031eb: jne 0x4031f7
        pc = 0x4031ed; continue;
      case 0x4031ed:
        R.m.w32(((0xad9c58) | 0) >>> 0, 0x0); // 4031ed: mov dword ptr [0xad9c58], 0
        pc = 0x4031f7; continue;
      case 0x4031f7:
        return R.ret(0); // 4031f7: ret 
      default: throw new Error(`f_4031a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
