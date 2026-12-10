// 0x9368e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 936930=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9368e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9368e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9368e0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 9368e0: mov eax, dword ptr [esp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9368e4: test eax, eax
        if (R.zf) { pc = 0x9368fc; continue; } // 9368e6: je 0x9368fc
        pc = 0x9368e8; continue;
      case 0x9368e8:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xa5a0f5a5, 32); // 9368e8: cmp dword ptr [eax], 0xa5a0f5a5
        if (!R.zf) { pc = 0x9368fc; continue; } // 9368ee: jne 0x9368fc
        pc = 0x9368f0; continue;
      case 0x9368f0:
        R.sub(R.m.u32(((R.eax + 0x44c) | 0) >>> 0), 0xfa55af0, 32); // 9368f0: cmp dword ptr [eax + 0x44c], 0xfa55af0
        if (R.zf) { pc = 0x936900; continue; } // 9368fa: je 0x936900
        pc = 0x9368fc; continue;
      case 0x9368fc:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 9368fc: or eax, 0xffffffff
        return R.ret(0); // 9368ff: ret 
      case 0x936900:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 936900: mov ecx, dword ptr [esp + 8]
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 936904: mov edx, dword ptr [esp + 0xc]
        R.m.w32(((R.eax + 0x29e) | 0) >>> 0, (R.ecx >>> 0)); // 936908: mov dword ptr [eax + 0x29e], ecx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93690e: mov ecx, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 936912: push ecx
        R.push(0x1); // 936913: push 1
        R.push((R.eax >>> 0)); // 936915: push eax
        R.m.w32(((R.eax + 0x2a2) | 0) >>> 0, (R.edx >>> 0)); // 936916: mov dword ptr [eax + 0x2a2], edx
        R.call(0x936930, { n: 3, thisEcx: false, calleeClean: false }); // 93691c: call 0x936930
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 936921: add esp, 0xc
        return R.ret(0); // 936924: ret 
      default: throw new Error(`f_9368e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
