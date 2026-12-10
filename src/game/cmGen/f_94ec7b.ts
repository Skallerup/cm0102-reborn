// 0x94ec7b – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94ec7b(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94ec7b;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94ec7b:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 94ec7b: mov eax, dword ptr [esp + 4]
        R.sub((R.eax >>> 0), R.m.u32(((0xde43e0) | 0) >>> 0), 32); // 94ec7f: cmp eax, dword ptr [0xde43e0]
        if (R.cf) { pc = 0x94ec8a; continue; } // 94ec85: jb 0x94ec8a
        pc = 0x94ec87; continue;
      case 0x94ec87:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 94ec87: xor eax, eax
        return R.ret(0); // 94ec89: ret 
      case 0x94ec8a:
        R.ecx = ((R.eax >>> 0)) | 0; // 94ec8a: mov ecx, eax
        R.eax = (R.logic((R.eax >>> 0) & 0x1f, 32)) | 0; // 94ec8c: and eax, 0x1f
        R.ecx = (R.sar((R.ecx >>> 0), 0x5, 32)) | 0; // 94ec8f: sar ecx, 5
        R.ecx = (R.m.u32(((R.ecx * 4 + 0xde42e0) | 0) >>> 0)) | 0; // 94ec92: mov ecx, dword ptr [ecx*4 + 0xde42e0]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 8 + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94ec99: mov al, byte ptr [ecx + eax*8 + 4]
        R.eax = (R.logic((R.eax >>> 0) & 0x40, 32)) | 0; // 94ec9d: and eax, 0x40
        return R.ret(0); // 94eca0: ret 
      default: throw new Error(`f_94ec7b: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
