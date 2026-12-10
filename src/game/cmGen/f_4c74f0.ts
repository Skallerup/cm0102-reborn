// 0x4c74f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d040=0t, 944c94=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4c74f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4c74f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4c74f0:
        R.push((R.esi >>> 0)); // 4c74f0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4c74f1: mov esi, ecx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4c74f3: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c74f5: test eax, eax
        if (R.zf) { pc = 0x4c7502; continue; } // 4c74f7: je 0x4c7502
        pc = 0x4c74f9; continue;
      case 0x4c74f9:
        R.push((R.eax >>> 0)); // 4c74f9: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 4c74fa: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c74ff: add esp, 4
        pc = 0x4c7502; continue;
      case 0x4c7502:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4c7502: mov eax, dword ptr [esi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c7505: test eax, eax
        if (R.zf) { pc = 0x4c7512; continue; } // 4c7507: je 0x4c7512
        pc = 0x4c7509; continue;
      case 0x4c7509:
        R.push((R.eax >>> 0)); // 4c7509: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 4c750a: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c750f: add esp, 4
        pc = 0x4c7512; continue;
      case 0x4c7512:
        R.eax = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 4c7512: mov eax, dword ptr [esi + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c7515: test eax, eax
        if (R.zf) { pc = 0x4c7522; continue; } // 4c7517: je 0x4c7522
        pc = 0x4c7519; continue;
      case 0x4c7519:
        R.push((R.eax >>> 0)); // 4c7519: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 4c751a: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c751f: add esp, 4
        pc = 0x4c7522; continue;
      case 0x4c7522:
        R.push((R.edi >>> 0)); // 4c7522: push edi
        R.edi = (R.m.u32(((R.esi + 0x34) | 0) >>> 0)) | 0; // 4c7523: mov edi, dword ptr [esi + 0x34]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4c7526: test edi, edi
        if (R.zf) { pc = 0x4c753a; continue; } // 4c7528: je 0x4c753a
        pc = 0x4c752a; continue;
      case 0x4c752a:
        R.ecx = ((R.edi >>> 0)) | 0; // 4c752a: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 4c752c: call 0x68d040
        R.push((R.edi >>> 0)); // 4c7531: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 4c7532: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c7537: add esp, 4
        pc = 0x4c753a; continue;
      case 0x4c753a:
        R.esi = (R.m.u32(((R.esi + 0x38) | 0) >>> 0)) | 0; // 4c753a: mov esi, dword ptr [esi + 0x38]
        R.edi = (R.pop()) | 0; // 4c753d: pop edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4c753e: test esi, esi
        if (R.zf) { pc = 0x4c7552; continue; } // 4c7540: je 0x4c7552
        pc = 0x4c7542; continue;
      case 0x4c7542:
        R.ecx = ((R.esi >>> 0)) | 0; // 4c7542: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 4c7544: call 0x68d040
        R.push((R.esi >>> 0)); // 4c7549: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 4c754a: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c754f: add esp, 4
        pc = 0x4c7552; continue;
      case 0x4c7552:
        R.esi = (R.pop()) | 0; // 4c7552: pop esi
        return R.ret(0); // 4c7553: ret 
      default: throw new Error(`f_4c74f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
