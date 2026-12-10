// 0x5a5120 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d040=0t, 944c94=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5a5120(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5a5120;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5a5120:
        R.push((R.esi >>> 0)); // 5a5120: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5a5121: mov esi, ecx
        R.push((R.edi >>> 0)); // 5a5123: push edi
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5a5124: mov edi, dword ptr [esi]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5a5126: test edi, edi
        if (R.zf) { pc = 0x5a5140; continue; } // 5a5128: je 0x5a5140
        pc = 0x5a512a; continue;
      case 0x5a512a:
        R.ecx = ((R.edi >>> 0)) | 0; // 5a512a: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5a512c: call 0x68d040
        R.push((R.edi >>> 0)); // 5a5131: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5a5132: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a5137: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 5a513a: mov dword ptr [esi], 0
        pc = 0x5a5140; continue;
      case 0x5a5140:
        R.edi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5a5140: mov edi, dword ptr [esi + 4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5a5143: test edi, edi
        if (R.zf) { pc = 0x5a515e; continue; } // 5a5145: je 0x5a515e
        pc = 0x5a5147; continue;
      case 0x5a5147:
        R.ecx = ((R.edi >>> 0)) | 0; // 5a5147: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5a5149: call 0x68d040
        R.push((R.edi >>> 0)); // 5a514e: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5a514f: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a5154: add esp, 4
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x0); // 5a5157: mov dword ptr [esi + 4], 0
        pc = 0x5a515e; continue;
      case 0x5a515e:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 5a515e: mov eax, dword ptr [esi + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a5161: test eax, eax
        if (R.zf) { pc = 0x5a5175; continue; } // 5a5163: je 0x5a5175
        pc = 0x5a5165; continue;
      case 0x5a5165:
        R.push((R.eax >>> 0)); // 5a5165: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5a5166: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a516b: add esp, 4
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, 0x0); // 5a516e: mov dword ptr [esi + 8], 0
        pc = 0x5a5175; continue;
      case 0x5a5175:
        R.edi = (R.pop()) | 0; // 5a5175: pop edi
        R.esi = (R.pop()) | 0; // 5a5176: pop esi
        return R.ret(0); // 5a5177: ret 
      default: throw new Error(`f_5a5120: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
