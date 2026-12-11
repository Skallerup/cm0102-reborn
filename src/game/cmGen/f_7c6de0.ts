// 0x7c6de0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7c6de0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7c6de0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7c6de0:
        R.push((R.esi >>> 0)); // 7c6de0: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 7c6de1: mov esi, dword ptr [esp + 8]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7c6de5: test esi, esi
        if (!R.zf) { pc = 0x7c6df0; continue; } // 7c6de7: jne 0x7c6df0
        pc = 0x7c6de9; continue;
      case 0x7c6de9:
        R.eax = (0x1) | 0; // 7c6de9: mov eax, 1
        R.esi = (R.pop()) | 0; // 7c6dee: pop esi
        return R.ret(0); // 7c6def: ret 
      case 0x7c6df0:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7c6df0: mov edx, dword ptr [esp + 0xc]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7c6df4: test edx, edx
        if (R.zf) { pc = 0x7c6e29; continue; } // 7c6df6: je 0x7c6e29
        pc = 0x7c6df8; continue;
      case 0x7c6df8:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7c6df8: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 7c6dfb: mov ecx, dword ptr [edx + 4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7c6dfe: cmp eax, ecx
        if (R.cBE) { pc = 0x7c6e09; continue; } // 7c6e00: jbe 0x7c6e09
        pc = 0x7c6e02; continue;
      case 0x7c6e02:
        R.eax = (0x1) | 0; // 7c6e02: mov eax, 1
        R.esi = (R.pop()) | 0; // 7c6e07: pop esi
        return R.ret(0); // 7c6e08: ret 
      case 0x7c6e09:
        if (R.cf) { pc = 0x7c6e29; continue; } // 7c6e09: jb 0x7c6e29
        pc = 0x7c6e0b; continue;
      case 0x7c6e0b:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c6e0b: mov ax, word ptr [esi + 8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c6e0f: mov cx, word ptr [edx + 8]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 7c6e13: cmp ax, cx
        if (R.cLE) { pc = 0x7c6e1f; continue; } // 7c6e16: jle 0x7c6e1f
        pc = 0x7c6e18; continue;
      case 0x7c6e18:
        R.eax = (0x1) | 0; // 7c6e18: mov eax, 1
        R.esi = (R.pop()) | 0; // 7c6e1d: pop esi
        return R.ret(0); // 7c6e1e: ret 
      case 0x7c6e1f:
        if (!R.zf) { pc = 0x7c6e29; continue; } // 7c6e1f: jne 0x7c6e29
        pc = 0x7c6e21; continue;
      case 0x7c6e21:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7c6e21: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7c6e23: mov ecx, dword ptr [edx]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c6e25: sub eax, ecx
        R.esi = (R.pop()) | 0; // 7c6e27: pop esi
        return R.ret(0); // 7c6e28: ret 
      case 0x7c6e29:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 7c6e29: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 7c6e2c: pop esi
        return R.ret(0); // 7c6e2d: ret 
      default: throw new Error(`f_7c6de0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
