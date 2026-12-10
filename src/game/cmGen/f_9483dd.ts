// 0x9483dd – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9483a8=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9483dd(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9483dd;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9483dd:
        R.push((R.esi >>> 0)); // 9483dd: push esi
        R.push((R.edi >>> 0)); // 9483de: push edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9483df: mov edi, dword ptr [esp + 0x10]
        R.eax = ((R.edi >>> 0)) | 0; // 9483e3: mov eax, edi
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 9483e5: dec edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9483e6: test eax, eax
        if (R.cLE) { pc = 0x94840b; continue; } // 9483e8: jle 0x94840b
        pc = 0x9483ea; continue;
      case 0x9483ea:
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 9483ea: mov esi, dword ptr [esp + 0x18]
        pc = 0x9483ee; continue;
      case 0x9483ee:
        R.push((R.esi >>> 0)); // 9483ee: push esi
        R.push(R.m.u32(((R.esp + 0x18) | 0) >>> 0)); // 9483ef: push dword ptr [esp + 0x18]
        R.push(R.m.u32(((R.esp + 0x14) | 0) >>> 0)); // 9483f3: push dword ptr [esp + 0x14]
        R.call(0x9483a8, { n: 3, thisEcx: false, calleeClean: false }); // 9483f7: call 0x9483a8
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 9483fc: add esp, 0xc
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0xffffffff, 32); // 9483ff: cmp dword ptr [esi], -1
        if (R.zf) { pc = 0x94840b; continue; } // 948402: je 0x94840b
        pc = 0x948404; continue;
      case 0x948404:
        R.eax = ((R.edi >>> 0)) | 0; // 948404: mov eax, edi
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 948406: dec edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 948407: test eax, eax
        if (!R.cLE) { pc = 0x9483ee; continue; } // 948409: jg 0x9483ee
        pc = 0x94840b; continue;
      case 0x94840b:
        R.edi = (R.pop()) | 0; // 94840b: pop edi
        R.esi = (R.pop()) | 0; // 94840c: pop esi
        return R.ret(0); // 94840d: ret 
      default: throw new Error(`f_9483dd: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
