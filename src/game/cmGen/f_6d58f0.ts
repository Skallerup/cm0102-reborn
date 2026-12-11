// 0x6d58f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d58f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d58f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d58f0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d58f0: mov al, byte ptr [ecx + 0x8ea8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d58f6: mov cl, byte ptr [ecx + 0x8ea7]
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6d58fc: cmp cl, 2
        if (R.cL) { pc = 0x6d5926; continue; } // 6d58ff: jl 0x6d5926
        pc = 0x6d5901; continue;
      case 0x6d5901:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6d5901: cmp cl, 6
        if (!R.cLE) { pc = 0x6d5911; continue; } // 6d5904: jg 0x6d5911
        pc = 0x6d5906; continue;
      case 0x6d5906:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d5906: test al, al
        if (R.cL) { pc = 0x6d5911; continue; } // 6d5908: jl 0x6d5911
        pc = 0x6d590a; continue;
      case 0x6d590a:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6d590a: cmp al, 1
        if (!R.cLE) { pc = 0x6d5911; continue; } // 6d590c: jg 0x6d5911
        pc = 0x6d590e; continue;
      case 0x6d590e:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6d590e: mov al, 1
        return R.ret(0); // 6d5910: ret 
      case 0x6d5911:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6d5911: cmp cl, 2
        if (R.cL) { pc = 0x6d5926; continue; } // 6d5914: jl 0x6d5926
        pc = 0x6d5916; continue;
      case 0x6d5916:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6d5916: cmp cl, 6
        if (!R.cLE) { pc = 0x6d5926; continue; } // 6d5919: jg 0x6d5926
        pc = 0x6d591b; continue;
      case 0x6d591b:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6d591b: cmp al, 0xa
        if (R.cL) { pc = 0x6d5926; continue; } // 6d591d: jl 0x6d5926
        pc = 0x6d591f; continue;
      case 0x6d591f:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6d591f: cmp al, 0xb
        if (!R.cLE) { pc = 0x6d5926; continue; } // 6d5921: jg 0x6d5926
        pc = 0x6d5923; continue;
      case 0x6d5923:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 6d5923: or al, 0xff
        return R.ret(0); // 6d5925: ret 
      case 0x6d5926:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d5926: xor al, al
        return R.ret(0); // 6d5928: ret 
      default: throw new Error(`f_6d58f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
