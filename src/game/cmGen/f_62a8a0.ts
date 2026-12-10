// 0x62a8a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 58e330=0t, 68d040=0t, 944c94=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62a8a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62a8a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x62a8a0:
        R.push((R.esi >>> 0)); // 62a8a0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 62a8a1: mov esi, ecx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62a8a3: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62a8a5: test eax, eax
        if (R.zf) { pc = 0x62a8b2; continue; } // 62a8a7: je 0x62a8b2
        pc = 0x62a8a9; continue;
      case 0x62a8a9:
        R.push((R.eax >>> 0)); // 62a8a9: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 62a8aa: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62a8af: add esp, 4
        pc = 0x62a8b2; continue;
      case 0x62a8b2:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 62a8b2: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62a8b5: test eax, eax
        if (R.zf) { pc = 0x62a8c2; continue; } // 62a8b7: je 0x62a8c2
        pc = 0x62a8b9; continue;
      case 0x62a8b9:
        R.push((R.eax >>> 0)); // 62a8b9: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 62a8ba: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62a8bf: add esp, 4
        pc = 0x62a8c2; continue;
      case 0x62a8c2:
        R.push((R.edi >>> 0)); // 62a8c2: push edi
        R.edi = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 62a8c3: mov edi, dword ptr [esi + 0xc]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 62a8c6: test edi, edi
        if (R.zf) { pc = 0x62a8da; continue; } // 62a8c8: je 0x62a8da
        pc = 0x62a8ca; continue;
      case 0x62a8ca:
        R.ecx = ((R.edi >>> 0)) | 0; // 62a8ca: mov ecx, edi
        R.call(0x58e330, { n: 0, thisEcx: true, calleeClean: false }); // 62a8cc: call 0x58e330
        R.push((R.edi >>> 0)); // 62a8d1: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 62a8d2: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62a8d7: add esp, 4
        pc = 0x62a8da; continue;
      case 0x62a8da:
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 62a8da: mov eax, dword ptr [esi + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62a8dd: test eax, eax
        if (R.zf) { pc = 0x62a8ea; continue; } // 62a8df: je 0x62a8ea
        pc = 0x62a8e1; continue;
      case 0x62a8e1:
        R.push((R.eax >>> 0)); // 62a8e1: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 62a8e2: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62a8e7: add esp, 4
        pc = 0x62a8ea; continue;
      case 0x62a8ea:
        R.edi = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 62a8ea: mov edi, dword ptr [esi + 0x28]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 62a8ed: test edi, edi
        if (R.zf) { pc = 0x62a901; continue; } // 62a8ef: je 0x62a901
        pc = 0x62a8f1; continue;
      case 0x62a8f1:
        R.ecx = ((R.edi >>> 0)) | 0; // 62a8f1: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 62a8f3: call 0x68d040
        R.push((R.edi >>> 0)); // 62a8f8: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 62a8f9: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62a8fe: add esp, 4
        pc = 0x62a901; continue;
      case 0x62a901:
        R.esi = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 62a901: mov esi, dword ptr [esi + 0x1c]
        R.edi = (R.pop()) | 0; // 62a904: pop edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 62a905: test esi, esi
        if (R.zf) { pc = 0x62a912; continue; } // 62a907: je 0x62a912
        pc = 0x62a909; continue;
      case 0x62a909:
        R.push((R.esi >>> 0)); // 62a909: push esi
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 62a90a: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62a90f: add esp, 4
        pc = 0x62a912; continue;
      case 0x62a912:
        R.esi = (R.pop()) | 0; // 62a912: pop esi
        return R.ret(0); // 62a913: ret 
      default: throw new Error(`f_62a8a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
