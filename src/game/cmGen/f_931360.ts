// 0x931360 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 931390=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_931360(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x931360;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x931360:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 931360: mov ax, word ptr [esp + 4]
        R.push((R.esi >>> 0)); // 931365: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 931366: mov esi, ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 931368: xor ecx, ecx
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93136a: mov word ptr [esi + 0xc], ax
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 93136e: mov eax, dword ptr [esp + 0xc]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 931372: cmp eax, ecx
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 931374: mov dword ptr [esi], ecx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 931376: mov dword ptr [esi + 4], ecx
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 931379: mov dword ptr [esi + 8], ecx
        if (R.zf) { pc = 0x931386; continue; } // 93137c: je 0x931386
        pc = 0x93137e; continue;
      case 0x93137e:
        R.push((R.eax >>> 0)); // 93137e: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 93137f: mov ecx, esi
        R.call(0x931390, { n: 1, thisEcx: true, calleeClean: true }); // 931381: call 0x931390
        pc = 0x931386; continue;
      case 0x931386:
        R.eax = ((R.esi >>> 0)) | 0; // 931386: mov eax, esi
        R.esi = (R.pop()) | 0; // 931388: pop esi
        return R.ret(2); // 931389: ret 8
      default: throw new Error(`f_931360: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
