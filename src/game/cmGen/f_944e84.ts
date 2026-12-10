// 0x944e84 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 948ee4=0, 949987=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_944e84(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x944e84;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x944e84:
        R.eax = (R.m.u32(((0xde4404) | 0) >>> 0)) | 0; // 944e84: mov eax, dword ptr [0xde4404]
        R.push((R.esi >>> 0)); // 944e89: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 944e8a: mov esi, dword ptr [esp + 8]
        R.sub((R.eax >>> 0), 0x3, 32); // 944e8e: cmp eax, 3
        if (!R.zf) { pc = 0x944ea8; continue; } // 944e91: jne 0x944ea8
        pc = 0x944e93; continue;
      case 0x944e93:
        R.sub((R.esi >>> 0), R.m.u32(((0xde43fc) | 0) >>> 0), 32); // 944e93: cmp esi, dword ptr [0xde43fc]
        if (!R.cBE) { pc = 0x944eda; continue; } // 944e99: ja 0x944eda
        pc = 0x944e9b; continue;
      case 0x944e9b:
        R.push((R.esi >>> 0)); // 944e9b: push esi
        R.call(0x948ee4, { n: 0, thisEcx: false, calleeClean: false }); // 944e9c: call 0x948ee4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 944ea1: test eax, eax
        R.ecx = (R.pop()) | 0; // 944ea3: pop ecx
        if (R.zf) { pc = 0x944eda; continue; } // 944ea4: je 0x944eda
        pc = 0x944ea6; continue;
      case 0x944ea6:
        R.esi = (R.pop()) | 0; // 944ea6: pop esi
        return R.ret(0); // 944ea7: ret 
      case 0x944ea8:
        R.sub((R.eax >>> 0), 0x2, 32); // 944ea8: cmp eax, 2
        if (!R.zf) { pc = 0x944eda; continue; } // 944eab: jne 0x944eda
        pc = 0x944ead; continue;
      case 0x944ead:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 944ead: mov eax, dword ptr [esp + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 944eb1: test eax, eax
        if (R.zf) { pc = 0x944ebd; continue; } // 944eb3: je 0x944ebd
        pc = 0x944eb5; continue;
      case 0x944eb5:
        R.esi = (((R.eax + 0xf) | 0)) | 0; // 944eb5: lea esi, [eax + 0xf]
        R.esi = (R.logic((R.esi >>> 0) & 0xfffffff0, 32)) | 0; // 944eb8: and esi, 0xfffffff0
        pc = 0x944ec0; continue; // 944ebb: jmp 0x944ec0
      case 0x944ebd:
        R.push(0x10); // 944ebd: push 0x10
        R.esi = (R.pop()) | 0; // 944ebf: pop esi
        pc = 0x944ec0; continue;
      case 0x944ec0:
        R.sub((R.esi >>> 0), R.m.u32(((0xad8d7c) | 0) >>> 0), 32); // 944ec0: cmp esi, dword ptr [0xad8d7c]
        if (!R.cBE) { pc = 0x944ee7; continue; } // 944ec6: ja 0x944ee7
        pc = 0x944ec8; continue;
      case 0x944ec8:
        R.eax = ((R.esi >>> 0)) | 0; // 944ec8: mov eax, esi
        R.eax = (R.shr((R.eax >>> 0), 0x4, 32)) | 0; // 944eca: shr eax, 4
        R.push((R.eax >>> 0)); // 944ecd: push eax
        R.call(0x949987, { n: 0, thisEcx: true, calleeClean: false }); // 944ece: call 0x949987
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 944ed3: test eax, eax
        R.ecx = (R.pop()) | 0; // 944ed5: pop ecx
        if (!R.zf) { pc = 0x944ef6; continue; } // 944ed6: jne 0x944ef6
        pc = 0x944ed8; continue;
      case 0x944ed8:
        pc = 0x944ee7; continue; // 944ed8: jmp 0x944ee7
      case 0x944eda:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 944eda: test esi, esi
        if (!R.zf) { pc = 0x944ee1; continue; } // 944edc: jne 0x944ee1
        pc = 0x944ede; continue;
      case 0x944ede:
        R.push(0x1); // 944ede: push 1
        R.esi = (R.pop()) | 0; // 944ee0: pop esi
        pc = 0x944ee1; continue;
      case 0x944ee1:
        R.esi = (R.add((R.esi >>> 0), 0xf, 32)) | 0; // 944ee1: add esi, 0xf
        R.esi = (R.logic((R.esi >>> 0) & 0xfffffff0, 32)) | 0; // 944ee4: and esi, 0xfffffff0
        pc = 0x944ee7; continue;
      case 0x944ee7:
        R.push((R.esi >>> 0)); // 944ee7: push esi
        R.push(0x0); // 944ee8: push 0
        R.push(R.m.u32(((0xde4400) | 0) >>> 0)); // 944eea: push dword ptr [0xde4400]
        R.api('kernel32.dll!HeapAlloc'); // 944ef0: call dword ptr [0x967154]
        pc = 0x944ef6; continue;
      case 0x944ef6:
        R.esi = (R.pop()) | 0; // 944ef6: pop esi
        return R.ret(0); // 944ef7: ret 
      default: throw new Error(`f_944e84: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
