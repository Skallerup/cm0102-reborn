// 0x4185f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d040=0t, 944c94=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4185f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4185f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4185f0:
        R.push((R.esi >>> 0)); // 4185f0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4185f1: mov esi, ecx
        R.push((R.edi >>> 0)); // 4185f3: push edi
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4185f4: mov eax, dword ptr [esi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4185f7: test eax, eax
        if (R.zf) { pc = 0x41860b; continue; } // 4185f9: je 0x41860b
        pc = 0x4185fb; continue;
      case 0x4185fb:
        R.push((R.eax >>> 0)); // 4185fb: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 4185fc: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 418601: add esp, 4
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, 0x0); // 418604: mov dword ptr [esi + 0xc], 0
        pc = 0x41860b; continue;
      case 0x41860b:
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 41860b: mov edi, dword ptr [esi]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 41860d: test edi, edi
        if (R.zf) { pc = 0x418627; continue; } // 41860f: je 0x418627
        pc = 0x418611; continue;
      case 0x418611:
        R.ecx = ((R.edi >>> 0)) | 0; // 418611: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 418613: call 0x68d040
        R.push((R.edi >>> 0)); // 418618: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 418619: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41861e: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 418621: mov dword ptr [esi], 0
        pc = 0x418627; continue;
      case 0x418627:
        R.edi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 418627: mov edi, dword ptr [esi + 4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 41862a: test edi, edi
        if (R.zf) { pc = 0x418645; continue; } // 41862c: je 0x418645
        pc = 0x41862e; continue;
      case 0x41862e:
        R.ecx = ((R.edi >>> 0)) | 0; // 41862e: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 418630: call 0x68d040
        R.push((R.edi >>> 0)); // 418635: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 418636: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41863b: add esp, 4
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x0); // 41863e: mov dword ptr [esi + 4], 0
        pc = 0x418645; continue;
      case 0x418645:
        R.edi = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 418645: mov edi, dword ptr [esi + 8]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 418648: test edi, edi
        if (R.zf) { pc = 0x418663; continue; } // 41864a: je 0x418663
        pc = 0x41864c; continue;
      case 0x41864c:
        R.ecx = ((R.edi >>> 0)) | 0; // 41864c: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 41864e: call 0x68d040
        R.push((R.edi >>> 0)); // 418653: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 418654: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 418659: add esp, 4
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, 0x0); // 41865c: mov dword ptr [esi + 8], 0
        pc = 0x418663; continue;
      case 0x418663:
        R.edi = (R.pop()) | 0; // 418663: pop edi
        R.esi = (R.pop()) | 0; // 418664: pop esi
        return R.ret(0); // 418665: ret 
      default: throw new Error(`f_4185f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
