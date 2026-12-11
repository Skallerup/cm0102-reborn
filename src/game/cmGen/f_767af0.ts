// 0x767af0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 767b20=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_767af0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x767af0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x767af0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 767af0: mov eax, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 767af4: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 767af5: mov esi, ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 767af7: xor ecx, ecx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 767af9: cmp eax, ecx
        R.m.w8(((R.esi + 0xc) | 0) >>> 0, 0xff); // 767afb: mov byte ptr [esi + 0xc], 0xff
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 767aff: mov word ptr [esi + 0xd], cx
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 767b03: mov dword ptr [esi], ecx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 767b05: mov dword ptr [esi + 4], ecx
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 767b08: mov dword ptr [esi + 8], ecx
        if (R.zf) { pc = 0x767b15; continue; } // 767b0b: je 0x767b15
        pc = 0x767b0d; continue;
      case 0x767b0d:
        R.push((R.eax >>> 0)); // 767b0d: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 767b0e: mov ecx, esi
        R.call(0x767b20, { n: 1, thisEcx: true, calleeClean: true }); // 767b10: call 0x767b20
        pc = 0x767b15; continue;
      case 0x767b15:
        R.eax = ((R.esi >>> 0)) | 0; // 767b15: mov eax, esi
        R.esi = (R.pop()) | 0; // 767b17: pop esi
        return R.ret(1); // 767b18: ret 4
      default: throw new Error(`f_767af0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
