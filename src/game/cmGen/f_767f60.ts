// 0x767f60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_767f60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x767f60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x767f60:
        R.push((R.esi >>> 0)); // 767f60: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 767f61: mov esi, ecx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 767f63: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 767f65: test eax, eax
        if (R.zf) { pc = 0x767f78; continue; } // 767f67: je 0x767f78
        pc = 0x767f69; continue;
      case 0x767f69:
        R.push((R.eax >>> 0)); // 767f69: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 767f6a: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 767f6f: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 767f72: mov dword ptr [esi], 0
        pc = 0x767f78; continue;
      case 0x767f78:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 767f78: mov al, byte ptr [esp + 8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 767f7c: mov cx, word ptr [esp + 0xc]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, 0x0); // 767f81: mov dword ptr [esi + 8], 0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x0); // 767f88: mov dword ptr [esi + 4], 0
        R.m.w8(((R.esi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 767f8f: mov byte ptr [esi + 0xc], al
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 767f92: mov word ptr [esi + 0xd], cx
        R.esi = (R.pop()) | 0; // 767f96: pop esi
        return R.ret(2); // 767f97: ret 8
      default: throw new Error(`f_767f60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
