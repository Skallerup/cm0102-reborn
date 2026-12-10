// 0x4cc0f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cbb60=2tc, 4cbd20=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4cc0f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4cc0f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4cc0f0:
        R.push((R.ebx >>> 0)); // 4cc0f0: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 4cc0f1: mov ebx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 4cc0f5: push esi
        R.push((R.edi >>> 0)); // 4cc0f6: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4cc0f7: mov edi, dword ptr [esp + 0x14]
        R.esi = ((R.ecx >>> 0)) | 0; // 4cc0fb: mov esi, ecx
        R.push((R.edi >>> 0)); // 4cc0fd: push edi
        R.push((R.ebx >>> 0)); // 4cc0fe: push ebx
        R.call(0x4cbb60, { n: 2, thisEcx: true, calleeClean: true }); // 4cc0ff: call 0x4cbb60
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 4cc104: cmp al, 2
        if (R.zf) { pc = 0x4cc114; continue; } // 4cc106: je 0x4cc114
        pc = 0x4cc108; continue;
      case 0x4cc108:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 4cc108: cmp al, 4
        if (R.zf) { pc = 0x4cc114; continue; } // 4cc10a: je 0x4cc114
        pc = 0x4cc10c; continue;
      case 0x4cc10c:
        R.edi = (R.pop()) | 0; // 4cc10c: pop edi
        R.esi = (R.pop()) | 0; // 4cc10d: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cc10e: xor eax, eax
        R.ebx = (R.pop()) | 0; // 4cc110: pop ebx
        return R.ret(2); // 4cc111: ret 8
      case 0x4cc114:
        R.push(0x0); // 4cc114: push 0
        R.push((R.edi >>> 0)); // 4cc116: push edi
        R.push((R.ebx >>> 0)); // 4cc117: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 4cc118: mov ecx, esi
        R.call(0x4cbd20, { n: 3, thisEcx: true, calleeClean: true }); // 4cc11a: call 0x4cbd20
        R.edi = (R.pop()) | 0; // 4cc11f: pop edi
        R.esi = (R.pop()) | 0; // 4cc120: pop esi
        R.ebx = (R.pop()) | 0; // 4cc121: pop ebx
        return R.ret(2); // 4cc122: ret 8
      default: throw new Error(`f_4cc0f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
