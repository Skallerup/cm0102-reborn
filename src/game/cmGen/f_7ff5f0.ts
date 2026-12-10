// 0x7ff5f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77a890=0t, 7fc690=0t, 944c94=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7ff5f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7ff5f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7ff5f0:
        R.push((R.esi >>> 0)); // 7ff5f0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7ff5f1: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x3840) | 0) >>> 0)) | 0; // 7ff5f3: mov eax, dword ptr [esi + 0x3840]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ff5f9: test eax, eax
        if (R.zf) { pc = 0x7ff628; continue; } // 7ff5fb: je 0x7ff628
        pc = 0x7ff5fd; continue;
      case 0x7ff5fd:
        R.push((R.edi >>> 0)); // 7ff5fd: push edi
        R.call(0x7fc690, { n: 0, thisEcx: true, calleeClean: false }); // 7ff5fe: call 0x7fc690
        R.edi = (R.m.u32(((R.esi + 0x3840) | 0) >>> 0)) | 0; // 7ff603: mov edi, dword ptr [esi + 0x3840]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7ff609: test edi, edi
        if (R.zf) { pc = 0x7ff61d; continue; } // 7ff60b: je 0x7ff61d
        pc = 0x7ff60d; continue;
      case 0x7ff60d:
        R.ecx = ((R.edi >>> 0)) | 0; // 7ff60d: mov ecx, edi
        R.call(0x77a890, { n: 0, thisEcx: true, calleeClean: false }); // 7ff60f: call 0x77a890
        R.push((R.edi >>> 0)); // 7ff614: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7ff615: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ff61a: add esp, 4
        pc = 0x7ff61d; continue;
      case 0x7ff61d:
        R.m.w32(((R.esi + 0x3840) | 0) >>> 0, 0x0); // 7ff61d: mov dword ptr [esi + 0x3840], 0
        R.edi = (R.pop()) | 0; // 7ff627: pop edi
        pc = 0x7ff628; continue;
      case 0x7ff628:
        R.esi = (R.pop()) | 0; // 7ff628: pop esi
        return R.ret(0); // 7ff629: ret 
      default: throw new Error(`f_7ff5f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
