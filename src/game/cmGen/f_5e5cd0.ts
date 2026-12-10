// 0x5e5cd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e5cd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e5cd0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e5cd0:
        R.sub(R.m.u32(((0x9cc2c4) | 0) >>> 0), 0xffffffff, 32); // 5e5cd0: cmp dword ptr [0x9cc2c4], -1
        if (R.zf) { pc = 0x5e5d14; continue; } // 5e5cd7: je 0x5e5d14
        pc = 0x5e5cd9; continue;
      case 0x5e5cd9:
        R.eax = (((R.m.u16(((R.esp + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5e5cd9: movsx eax, word ptr [esp + 4]
        R.sub((R.eax >>> 0), 0x7, 32); // 5e5cde: cmp eax, 7
        if (!R.cBE) { pc = 0x5e5d1f; continue; } // 5e5ce1: ja 0x5e5d1f
        pc = 0x5e5ce3; continue;
      case 0x5e5ce3:
        pc = [0x5e5cea, 0x5e5cea, 0x5e5cf0, 0x5e5cf6, 0x5e5cfc, 0x5e5d02, 0x5e5d08, 0x5e5d0e][R.eax >>> 0]; continue; // 5e5ce3: jmp dword ptr [eax*4 + 0x5e5d38]
      case 0x5e5cea:
        R.eax = (0xf) | 0; // 5e5cea: mov eax, 0xf
        return R.ret(0); // 5e5cef: ret 
      case 0x5e5cf0:
        R.eax = (0x12) | 0; // 5e5cf0: mov eax, 0x12
        return R.ret(0); // 5e5cf5: ret 
      case 0x5e5cf6:
        R.eax = (0x15) | 0; // 5e5cf6: mov eax, 0x15
        return R.ret(0); // 5e5cfb: ret 
      case 0x5e5cfc:
        R.eax = (0x18) | 0; // 5e5cfc: mov eax, 0x18
        return R.ret(0); // 5e5d01: ret 
      case 0x5e5d02:
        R.eax = (0x1b) | 0; // 5e5d02: mov eax, 0x1b
        return R.ret(0); // 5e5d07: ret 
      case 0x5e5d08:
        R.eax = (0x27) | 0; // 5e5d08: mov eax, 0x27
        return R.ret(0); // 5e5d0d: ret 
      case 0x5e5d0e:
        R.eax = (0x2d) | 0; // 5e5d0e: mov eax, 0x2d
        return R.ret(0); // 5e5d13: ret 
      case 0x5e5d14:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e5d14: mov ax, word ptr [esp + 4]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 5e5d19: cmp ax, 0xffff
        if (!R.zf) { pc = 0x5e5d22; continue; } // 5e5d1d: jne 0x5e5d22
        pc = 0x5e5d1f; continue;
      case 0x5e5d1f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e5d1f: xor eax, eax
        return R.ret(0); // 5e5d21: ret 
      case 0x5e5d22:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e5d22: movsx eax, ax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5e5d25: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 5e5d28: shl ecx, 8
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e5d2b: add ecx, eax
        R.eax = (R.m.u32(((R.ecx * 4 + 0xae1dac) | 0) >>> 0)) | 0; // 5e5d2d: mov eax, dword ptr [ecx*4 + 0xae1dac]
        return R.ret(0); // 5e5d34: ret 
      default: throw new Error(`f_5e5cd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
