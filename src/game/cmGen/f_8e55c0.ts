// 0x8e55c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e55c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e55c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8e55c0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8e55c0: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 8e55c4: mov ecx, dword ptr [esp + 8]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e55c8: mov eax, dword ptr [eax]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 8e55ca: cmp eax, -1
        if (!R.zf) { pc = 0x8e55d7; continue; } // 8e55cd: jne 0x8e55d7
        pc = 0x8e55cf; continue;
      case 0x8e55cf:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0xffffffff, 32); // 8e55cf: cmp dword ptr [ecx], -1
        if (!R.zf) { pc = 0x8e55d7; continue; } // 8e55d2: jne 0x8e55d7
        pc = 0x8e55d4; continue;
      case 0x8e55d4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e55d4: xor eax, eax
        return R.ret(0); // 8e55d6: ret 
      case 0x8e55d7:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 8e55d7: cmp eax, -1
        if (!R.zf) { pc = 0x8e55e2; continue; } // 8e55da: jne 0x8e55e2
        pc = 0x8e55dc; continue;
      case 0x8e55dc:
        R.eax = (0x1) | 0; // 8e55dc: mov eax, 1
        return R.ret(0); // 8e55e1: ret 
      case 0x8e55e2:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8e55e2: mov ecx, dword ptr [ecx]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 8e55e4: cmp ecx, -1
        if (!R.zf) { pc = 0x8e55ec; continue; } // 8e55e7: jne 0x8e55ec
        pc = 0x8e55e9; continue;
      case 0x8e55e9:
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 8e55e9: or eax, ecx
        return R.ret(0); // 8e55eb: ret 
      case 0x8e55ec:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8e55ec: sub eax, ecx
        return R.ret(0); // 8e55ee: ret 
      default: throw new Error(`f_8e55c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
