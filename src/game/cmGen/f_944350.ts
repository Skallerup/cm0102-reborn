// 0x944350 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_944350(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x944350;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x944350:
        R.push((R.ebp >>> 0)); // 944350: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 944351: mov ebp, dword ptr [esp + 8]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 944355: test ebp, ebp
        if (R.zf) { pc = 0x944391; continue; } // 944357: je 0x944391
        pc = 0x944359; continue;
      case 0x944359:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 944359: mov eax, dword ptr [ebp + 8]
        R.push((R.ebx >>> 0)); // 94435c: push ebx
        R.ebx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 94435d: mov ebx, dword ptr [ebp + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 944360: test eax, eax
        if (R.cLE) { pc = 0x944381; continue; } // 944362: jle 0x944381
        pc = 0x944364; continue;
      case 0x944364:
        R.push((R.esi >>> 0)); // 944364: push esi
        R.push((R.edi >>> 0)); // 944365: push edi
        R.esi = ((R.ebx >>> 0)) | 0; // 944366: mov esi, ebx
        R.edi = ((R.eax >>> 0)) | 0; // 944368: mov edi, eax
        pc = 0x94436a; continue;
      case 0x94436a:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 94436a: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94436c: test eax, eax
        if (R.zf) { pc = 0x944379; continue; } // 94436e: je 0x944379
        pc = 0x944370; continue;
      case 0x944370:
        R.push((R.eax >>> 0)); // 944370: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 944371: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 944376: add esp, 4
        pc = 0x944379; continue;
      case 0x944379:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 944379: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 94437c: dec edi
        if (!R.zf) { pc = 0x94436a; continue; } // 94437d: jne 0x94436a
        pc = 0x94437f; continue;
      case 0x94437f:
        R.edi = (R.pop()) | 0; // 94437f: pop edi
        R.esi = (R.pop()) | 0; // 944380: pop esi
        pc = 0x944381; continue;
      case 0x944381:
        R.push((R.ebx >>> 0)); // 944381: push ebx
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 944382: call 0x9452ca
        R.push((R.ebp >>> 0)); // 944387: push ebp
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 944388: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 94438d: add esp, 8
        R.ebx = (R.pop()) | 0; // 944390: pop ebx
        pc = 0x944391; continue;
      case 0x944391:
        R.ebp = (R.pop()) | 0; // 944391: pop ebp
        return R.ret(0); // 944392: ret 
      default: throw new Error(`f_944350: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
