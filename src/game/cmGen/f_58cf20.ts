// 0x58cf20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58cf20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58cf20;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x58cf20:
        R.push((R.ebx >>> 0)); // 58cf20: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 58cf21: mov ebx, ecx
        R.sub(R.m.u32(((R.ebx) | 0) >>> 0), 0x0, 32); // 58cf23: cmp dword ptr [ebx], 0
        if (R.zf) { pc = 0x58cf64; continue; } // 58cf26: je 0x58cf64
        pc = 0x58cf28; continue;
      case 0x58cf28:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 58cf28: mov eax, dword ptr [0xae2350]
        R.push((R.edi >>> 0)); // 58cf2d: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 58cf2e: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58cf30: test eax, eax
        if (R.cLE) { pc = 0x58cf58; continue; } // 58cf32: jle 0x58cf58
        pc = 0x58cf34; continue;
      case 0x58cf34:
        R.push((R.esi >>> 0)); // 58cf34: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 58cf35: xor esi, esi
        pc = 0x58cf37; continue;
      case 0x58cf37:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 58cf37: mov eax, dword ptr [ebx]
        R.eax = (R.m.u32(((R.esi + R.eax + 0x4) | 0) >>> 0)) | 0; // 58cf39: mov eax, dword ptr [esi + eax + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58cf3d: test eax, eax
        if (R.zf) { pc = 0x58cf4a; continue; } // 58cf3f: je 0x58cf4a
        pc = 0x58cf41; continue;
      case 0x58cf41:
        R.push((R.eax >>> 0)); // 58cf41: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 58cf42: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58cf47: add esp, 4
        pc = 0x58cf4a; continue;
      case 0x58cf4a:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 58cf4a: mov eax, dword ptr [0xae2350]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 58cf4f: inc edi
        R.esi = (R.add((R.esi >>> 0), 0x2c, 32)) | 0; // 58cf50: add esi, 0x2c
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 58cf53: cmp edi, eax
        if (R.cL) { pc = 0x58cf37; continue; } // 58cf55: jl 0x58cf37
        pc = 0x58cf57; continue;
      case 0x58cf57:
        R.esi = (R.pop()) | 0; // 58cf57: pop esi
        pc = 0x58cf58; continue;
      case 0x58cf58:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 58cf58: mov ecx, dword ptr [ebx]
        R.push((R.ecx >>> 0)); // 58cf5a: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 58cf5b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58cf60: add esp, 4
        R.edi = (R.pop()) | 0; // 58cf63: pop edi
        pc = 0x58cf64; continue;
      case 0x58cf64:
        R.ebx = (R.pop()) | 0; // 58cf64: pop ebx
        return R.ret(0); // 58cf65: ret 
      default: throw new Error(`f_58cf20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
