// 0x94eaab – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94eae4=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94eaab(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94eaab;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94eaab:
        R.eax = (R.m.u32(((0xde3000) | 0) >>> 0)) | 0; // 94eaab: mov eax, dword ptr [0xde3000]
        R.sub((R.eax >>> 0), 0x1, 32); // 94eab0: cmp eax, 1
        if (R.zf) { pc = 0x94eac2; continue; } // 94eab3: je 0x94eac2
        pc = 0x94eab5; continue;
      case 0x94eab5:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94eab5: test eax, eax
        if (!R.zf) { pc = 0x94eae3; continue; } // 94eab7: jne 0x94eae3
        pc = 0x94eab9; continue;
      case 0x94eab9:
        R.sub(R.m.u32(((0xad6c44) | 0) >>> 0), 0x1, 32); // 94eab9: cmp dword ptr [0xad6c44], 1
        if (!R.zf) { pc = 0x94eae3; continue; } // 94eac0: jne 0x94eae3
        pc = 0x94eac2; continue;
      case 0x94eac2:
        R.push(0xfc); // 94eac2: push 0xfc
        R.call(0x94eae4, { n: 0, thisEcx: false, calleeClean: false }); // 94eac7: call 0x94eae4
        R.eax = (R.m.u32(((0xde3254) | 0) >>> 0)) | 0; // 94eacc: mov eax, dword ptr [0xde3254]
        R.ecx = (R.pop()) | 0; // 94ead1: pop ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94ead2: test eax, eax
        if (R.zf) { pc = 0x94ead8; continue; } // 94ead4: je 0x94ead8
        pc = 0x94ead6; continue;
      case 0x94ead6:
        R.callInd((R.eax >>> 0)); // 94ead6: call eax
        pc = 0x94ead8; continue;
      case 0x94ead8:
        R.push(0xff); // 94ead8: push 0xff
        R.call(0x94eae4, { n: 0, thisEcx: false, calleeClean: false }); // 94eadd: call 0x94eae4
        R.ecx = (R.pop()) | 0; // 94eae2: pop ecx
        pc = 0x94eae3; continue;
      case 0x94eae3:
        return R.ret(0); // 94eae3: ret 
      default: throw new Error(`f_94eaab: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
