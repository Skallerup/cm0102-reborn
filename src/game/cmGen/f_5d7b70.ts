// 0x5d7b70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 41bad0=0, 5e2cc0=0, 84caf0=0t, 84cb10=0t, 944c94=1, 9462bb=4c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5d7b70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5d7b70;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5d7b70:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 5d7b70: cmp dword ptr [ecx], 0
        if (!R.zf) { pc = 0x5d7bb9; continue; } // 5d7b73: jne 0x5d7bb9
        pc = 0x5d7b75; continue;
      case 0x5d7b75:
        R.call(0x41bad0, { n: 0, thisEcx: false, calleeClean: false }); // 5d7b75: call 0x41bad0
        R.ecx = (R.m.u32(((0xdd7eec) | 0) >>> 0)) | 0; // 5d7b7a: mov ecx, dword ptr [0xdd7eec]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5d7b80: test ecx, ecx
        if (R.zf) { pc = 0x5d7baf; continue; } // 5d7b82: je 0x5d7baf
        pc = 0x5d7b84; continue;
      case 0x5d7b84:
        R.push((R.esi >>> 0)); // 5d7b84: push esi
        R.call(0x84cb10, { n: 0, thisEcx: true, calleeClean: false }); // 5d7b85: call 0x84cb10
        R.esi = (R.m.u32(((0xdd7eec) | 0) >>> 0)) | 0; // 5d7b8a: mov esi, dword ptr [0xdd7eec]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5d7b90: test esi, esi
        if (R.zf) { pc = 0x5d7ba4; continue; } // 5d7b92: je 0x5d7ba4
        pc = 0x5d7b94; continue;
      case 0x5d7b94:
        R.ecx = ((R.esi >>> 0)) | 0; // 5d7b94: mov ecx, esi
        R.call(0x84caf0, { n: 0, thisEcx: true, calleeClean: false }); // 5d7b96: call 0x84caf0
        R.push((R.esi >>> 0)); // 5d7b9b: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5d7b9c: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d7ba1: add esp, 4
        pc = 0x5d7ba4; continue;
      case 0x5d7ba4:
        R.m.w32(((0xdd7eec) | 0) >>> 0, 0x0); // 5d7ba4: mov dword ptr [0xdd7eec], 0
        R.esi = (R.pop()) | 0; // 5d7bae: pop esi
        pc = 0x5d7baf; continue;
      case 0x5d7baf:
        R.call(0x5e2cc0, { n: 0, thisEcx: false, calleeClean: false }); // 5d7baf: call 0x5e2cc0
        pc = 0x66e9c0; continue; // 5d7bb4: jmp 0x66e9c0
      case 0x5d7bb9:
        return R.ret(0); // 5d7bb9: ret 
      case 0x66e9c0:
        R.eax = (R.m.u32(((0xb679f0) | 0) >>> 0)) | 0; // 66e9c0: mov eax, dword ptr [0xb679f0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66e9c5: test eax, eax
        if (R.zf) { pc = 0x66e9fd; continue; } // 66e9c7: je 0x66e9fd
        pc = 0x66e9c9; continue;
      case 0x66e9c9:
        R.ecx = (R.m.u32(((R.eax + -0x4) | 0) >>> 0)) | 0; // 66e9c9: mov ecx, dword ptr [eax - 4]
        R.push((R.esi >>> 0)); // 66e9cc: push esi
        R.esi = (((R.eax + -0x4) | 0)) | 0; // 66e9cd: lea esi, [eax - 4]
        R.push(0x66ea10); // 66e9d0: push 0x66ea10
        R.push((R.ecx >>> 0)); // 66e9d5: push ecx
        R.push(0x34); // 66e9d6: push 0x34
        R.push((R.eax >>> 0)); // 66e9d8: push eax
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 66e9d9: call 0x9462bb
        R.push((R.esi >>> 0)); // 66e9de: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 66e9df: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 66e9e4: add esp, 4
        R.m.w32(((0xb679f0) | 0) >>> 0, 0x0); // 66e9e7: mov dword ptr [0xb679f0], 0
        R.m.w32(((0x9eb2dc) | 0) >>> 0, 0xffffffff); // 66e9f1: mov dword ptr [0x9eb2dc], 0xffffffff
        R.esi = (R.pop()) | 0; // 66e9fb: pop esi
        return R.ret(0); // 66e9fc: ret 
      case 0x66e9fd:
        R.m.w32(((0x9eb2dc) | 0) >>> 0, 0xffffffff); // 66e9fd: mov dword ptr [0x9eb2dc], 0xffffffff
        return R.ret(0); // 66ea07: ret 
      default: throw new Error(`f_5d7b70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
