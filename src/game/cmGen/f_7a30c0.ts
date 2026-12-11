// 0x7a30c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 7a3a10=4, 90bde0=2, 945a09=1, 945b00=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a30c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a30c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a30c0:
        R.esp = (R.sub((R.esp >>> 0), 0x3e8, 32)) | 0; // 7a30c0: sub esp, 0x3e8
        R.push((R.esi >>> 0)); // 7a30c6: push esi
        R.push(0x9899fc); // 7a30c7: push 0x9899fc
        R.push(0xa6b2e4); // 7a30cc: push 0xa6b2e4
        R.push(0x9b5348); // 7a30d1: push 0x9b5348
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 7a30d6: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7a30db: add esp, 8
        R.push((R.eax >>> 0)); // 7a30de: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 7a30df: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 7a30e4: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7a30e6: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7a30e9: test esi, esi
        if (R.zf) { pc = 0x7a3130; continue; } // 7a30eb: je 0x7a3130
        pc = 0x7a30ed; continue;
      case 0x7a30ed:
        R.push((R.ebx >>> 0)); // 7a30ed: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x3f4) | 0) >>> 0)) | 0; // 7a30ee: mov ebx, dword ptr [esp + 0x3f4]
        R.push((R.edi >>> 0)); // 7a30f5: push edi
        R.edi = (R.m.u32(((R.esp + 0x3fc) | 0) >>> 0)) | 0; // 7a30f6: mov edi, dword ptr [esp + 0x3fc]
        R.push((R.edi >>> 0)); // 7a30fd: push edi
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7a30fe: lea eax, [esp + 0x10]
        R.push((R.ebx >>> 0)); // 7a3102: push ebx
        R.push((R.eax >>> 0)); // 7a3103: push eax
        R.push((R.esi >>> 0)); // 7a3104: push esi
        R.call(0x7a3a10, { n: 4, thisEcx: false, calleeClean: false }); // 7a3105: call 0x7a3a10
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7a310a: add esp, 0x10
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7a310d: test al, al
        if (R.zf) { pc = 0x7a3125; continue; } // 7a310f: je 0x7a3125
        pc = 0x7a3111; continue;
      case 0x7a3111:
        R.push((R.edi >>> 0)); // 7a3111: push edi
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7a3112: lea ecx, [esp + 0x10]
        R.push((R.ebx >>> 0)); // 7a3116: push ebx
        R.push((R.ecx >>> 0)); // 7a3117: push ecx
        R.push((R.esi >>> 0)); // 7a3118: push esi
        R.call(0x7a3a10, { n: 4, thisEcx: false, calleeClean: false }); // 7a3119: call 0x7a3a10
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7a311e: add esp, 0x10
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7a3121: test al, al
        if (!R.zf) { pc = 0x7a3111; continue; } // 7a3123: jne 0x7a3111
        pc = 0x7a3125; continue;
      case 0x7a3125:
        R.push((R.esi >>> 0)); // 7a3125: push esi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 7a3126: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a312b: add esp, 4
        R.edi = (R.pop()) | 0; // 7a312e: pop edi
        R.ebx = (R.pop()) | 0; // 7a312f: pop ebx
        pc = 0x7a3130; continue;
      case 0x7a3130:
        R.esi = (R.pop()) | 0; // 7a3130: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x3e8, 32)) | 0; // 7a3131: add esp, 0x3e8
        return R.ret(0); // 7a3137: ret 
      default: throw new Error(`f_7a30c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
