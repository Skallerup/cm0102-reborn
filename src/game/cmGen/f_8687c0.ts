// 0x8687c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 58e330=0t, 944c94=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8687c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8687c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8687c0:
        R.push((R.esi >>> 0)); // 8687c0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8687c1: mov esi, ecx
        R.push((R.edi >>> 0)); // 8687c3: push edi
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8687c4: mov edi, dword ptr [esi]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8687c6: test edi, edi
        if (R.zf) { pc = 0x8687da; continue; } // 8687c8: je 0x8687da
        pc = 0x8687ca; continue;
      case 0x8687ca:
        R.ecx = ((R.edi >>> 0)) | 0; // 8687ca: mov ecx, edi
        R.call(0x58e330, { n: 0, thisEcx: true, calleeClean: false }); // 8687cc: call 0x58e330
        R.push((R.edi >>> 0)); // 8687d1: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8687d2: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8687d7: add esp, 4
        pc = 0x8687da; continue;
      case 0x8687da:
        R.edi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8687da: mov edi, dword ptr [esi + 4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8687dd: test edi, edi
        if (R.zf) { pc = 0x8687f1; continue; } // 8687df: je 0x8687f1
        pc = 0x8687e1; continue;
      case 0x8687e1:
        R.ecx = ((R.edi >>> 0)) | 0; // 8687e1: mov ecx, edi
        R.call(0x58e330, { n: 0, thisEcx: true, calleeClean: false }); // 8687e3: call 0x58e330
        R.push((R.edi >>> 0)); // 8687e8: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8687e9: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8687ee: add esp, 4
        pc = 0x8687f1; continue;
      case 0x8687f1:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8687f1: mov eax, dword ptr [esi + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8687f4: test eax, eax
        if (R.zf) { pc = 0x868801; continue; } // 8687f6: je 0x868801
        pc = 0x8687f8; continue;
      case 0x8687f8:
        R.push((R.eax >>> 0)); // 8687f8: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8687f9: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8687fe: add esp, 4
        pc = 0x868801; continue;
      case 0x868801:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 868801: mov eax, dword ptr [esi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 868804: test eax, eax
        if (R.zf) { pc = 0x868811; continue; } // 868806: je 0x868811
        pc = 0x868808; continue;
      case 0x868808:
        R.push((R.eax >>> 0)); // 868808: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 868809: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 86880e: add esp, 4
        pc = 0x868811; continue;
      case 0x868811:
        R.esi = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 868811: mov esi, dword ptr [esi + 0x10]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 868814: test esi, esi
        if (R.zf) { pc = 0x868821; continue; } // 868816: je 0x868821
        pc = 0x868818; continue;
      case 0x868818:
        R.push((R.esi >>> 0)); // 868818: push esi
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 868819: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 86881e: add esp, 4
        pc = 0x868821; continue;
      case 0x868821:
        R.edi = (R.pop()) | 0; // 868821: pop edi
        R.esi = (R.pop()) | 0; // 868822: pop esi
        return R.ret(0); // 868823: ret 
      default: throw new Error(`f_8687c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
