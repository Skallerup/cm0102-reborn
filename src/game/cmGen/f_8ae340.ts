// 0x8ae340 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944c3a=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8ae340(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8ae340;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8ae340:
        R.push((R.esi >>> 0)); // 8ae340: push esi
        R.push((R.edi >>> 0)); // 8ae341: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8ae342: mov edi, ecx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8ae344: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ae346: test eax, eax
        if (R.zf) { pc = 0x8ae369; continue; } // 8ae348: je 0x8ae369
        pc = 0x8ae34a; continue;
      case 0x8ae34a:
        R.esi = (((R.m.u16(((R.esp + 0xc) | 0) >>> 0)) << 16 >> 16)) | 0; // 8ae34a: movsx esi, word ptr [esp + 0xc]
        R.esi = (R.shl((R.esi >>> 0), 0x2, 32)) | 0; // 8ae34f: shl esi, 2
        R.eax = (R.m.u32(((R.esi + R.eax) | 0) >>> 0)) | 0; // 8ae352: mov eax, dword ptr [esi + eax]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 8ae355: cmp eax, -1
        if (R.zf) { pc = 0x8ae369; continue; } // 8ae358: je 0x8ae369
        pc = 0x8ae35a; continue;
      case 0x8ae35a:
        R.push((R.eax >>> 0)); // 8ae35a: push eax
        R.call(0x944c3a, { n: 0, thisEcx: false, calleeClean: false }); // 8ae35b: call 0x944c3a
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8ae360: mov eax, dword ptr [edi]
        R.m.w32(((R.esi + R.eax) | 0) >>> 0, 0xffffffff); // 8ae362: mov dword ptr [esi + eax], 0xffffffff
        pc = 0x8ae369; continue;
      case 0x8ae369:
        R.edi = (R.pop()) | 0; // 8ae369: pop edi
        R.esi = (R.pop()) | 0; // 8ae36a: pop esi
        return R.ret(1); // 8ae36b: ret 4
      default: throw new Error(`f_8ae340: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
