// 0x6dbb10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5fd480=1c, 600a50=5, 8984d0=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6dbb10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6dbb10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6dbb10:
        R.push((R.esi >>> 0)); // 6dbb10: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6dbb11: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6dbb13: mov eax, dword ptr [esi + 0x2f]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dbb16: test eax, eax
        if (R.zf) { pc = 0x6dbb71; continue; } // 6dbb18: je 0x6dbb71
        pc = 0x6dbb1a; continue;
      case 0x6dbb1a:
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6dbb1a: mov ecx, dword ptr [0xde1d08]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6dbb20: test ecx, ecx
        if (R.zf) { pc = 0x6dbb71; continue; } // 6dbb22: je 0x6dbb71
        pc = 0x6dbb24; continue;
      case 0x6dbb24:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dbb24: mov cl, byte ptr [esi + 0x19]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6dbb27: test cl, cl
        if (R.zf) { pc = 0x6dbb59; continue; } // 6dbb29: je 0x6dbb59
        pc = 0x6dbb2b; continue;
      case 0x6dbb2b:
        R.push(0x0); // 6dbb2b: push 0
        R.push(0x0); // 6dbb2d: push 0
        R.push(0x1); // 6dbb2f: push 1
        R.push(0x1); // 6dbb31: push 1
        R.push((R.eax >>> 0)); // 6dbb33: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6dbb34: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6dbb39: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dbb3c: test eax, eax
        if (R.zf) { pc = 0x6dbb59; continue; } // 6dbb3e: je 0x6dbb59
        pc = 0x6dbb40; continue;
      case 0x6dbb40:
        R.eax = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6dbb40: mov eax, dword ptr [esi + 0x2f]
        R.ecx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 6dbb43: mov ecx, dword ptr [eax + 0xcf]
        R.push((R.ecx >>> 0)); // 6dbb49: push ecx
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6dbb4a: mov ecx, dword ptr [0xb63c98]
        R.call(0x5fd480, { n: 1, thisEcx: false, calleeClean: true }); // 6dbb50: call 0x5fd480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dbb55: test eax, eax
        if (R.zf) { pc = 0x6dbb71; continue; } // 6dbb57: je 0x6dbb71
        pc = 0x6dbb59; continue;
      case 0x6dbb59:
        R.edx = (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dbb59: movsx edx, byte ptr [esi + 0x19]
        R.ecx = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6dbb5d: mov ecx, dword ptr [esi + 0x2f]
        R.eax = (((R.esi + 0x3f) | 0)) | 0; // 6dbb60: lea eax, [esi + 0x3f]
        R.push((R.edx >>> 0)); // 6dbb63: push edx
        R.push((R.eax >>> 0)); // 6dbb64: push eax
        R.push((R.ecx >>> 0)); // 6dbb65: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6dbb66: mov ecx, dword ptr [0xde1d08]
        R.call(0x8984d0, { n: 3, thisEcx: true, calleeClean: true }); // 6dbb6c: call 0x8984d0
        pc = 0x6dbb71; continue;
      case 0x6dbb71:
        R.esi = (R.pop()) | 0; // 6dbb71: pop esi
        return R.ret(0); // 6dbb72: ret 
      default: throw new Error(`f_6dbb10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
