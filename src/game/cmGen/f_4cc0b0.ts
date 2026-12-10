// 0x4cc0b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cbb60=2tc, 4cbd20=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4cc0b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4cc0b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4cc0b0:
        R.push((R.ebx >>> 0)); // 4cc0b0: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 4cc0b1: mov ebx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 4cc0b5: push esi
        R.push((R.edi >>> 0)); // 4cc0b6: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4cc0b7: mov edi, dword ptr [esp + 0x14]
        R.esi = ((R.ecx >>> 0)) | 0; // 4cc0bb: mov esi, ecx
        R.push((R.edi >>> 0)); // 4cc0bd: push edi
        R.push((R.ebx >>> 0)); // 4cc0be: push ebx
        R.call(0x4cbb60, { n: 2, thisEcx: true, calleeClean: true }); // 4cc0bf: call 0x4cbb60
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 4cc0c4: cmp al, 1
        if (R.zf) { pc = 0x4cc0d4; continue; } // 4cc0c6: je 0x4cc0d4
        pc = 0x4cc0c8; continue;
      case 0x4cc0c8:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 4cc0c8: cmp al, 3
        if (R.zf) { pc = 0x4cc0d4; continue; } // 4cc0ca: je 0x4cc0d4
        pc = 0x4cc0cc; continue;
      case 0x4cc0cc:
        R.edi = (R.pop()) | 0; // 4cc0cc: pop edi
        R.esi = (R.pop()) | 0; // 4cc0cd: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cc0ce: xor eax, eax
        R.ebx = (R.pop()) | 0; // 4cc0d0: pop ebx
        return R.ret(2); // 4cc0d1: ret 8
      case 0x4cc0d4:
        R.push(0x0); // 4cc0d4: push 0
        R.push((R.edi >>> 0)); // 4cc0d6: push edi
        R.push((R.ebx >>> 0)); // 4cc0d7: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 4cc0d8: mov ecx, esi
        R.call(0x4cbd20, { n: 3, thisEcx: true, calleeClean: true }); // 4cc0da: call 0x4cbd20
        R.edi = (R.pop()) | 0; // 4cc0df: pop edi
        R.esi = (R.pop()) | 0; // 4cc0e0: pop esi
        R.ebx = (R.pop()) | 0; // 4cc0e1: pop ebx
        return R.ret(2); // 4cc0e2: ret 8
      default: throw new Error(`f_4cc0b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
