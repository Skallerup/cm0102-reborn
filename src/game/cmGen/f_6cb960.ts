// 0x6cb960 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cb960(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cb960;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cb960:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb960: mov al, byte ptr [esp + 4]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6cb964: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb966: mov al, byte ptr [esp + 8]
        if (!R.zf) { pc = 0x6cb985; continue; } // 6cb96a: jne 0x6cb985
        pc = 0x6cb96c; continue;
      case 0x6cb96c:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6cb96c: cmp al, 2
        if (R.cL) { pc = 0x6cb99e; continue; } // 6cb96e: jl 0x6cb99e
        pc = 0x6cb970; continue;
      case 0x6cb970:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6cb970: cmp al, 6
        if (!R.cLE) { pc = 0x6cb99e; continue; } // 6cb972: jg 0x6cb99e
        pc = 0x6cb974; continue;
      case 0x6cb974:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb974: mov al, byte ptr [esp + 0xc]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6cb978: cmp al, 0xa
        if (R.cL) { pc = 0x6cb99e; continue; } // 6cb97a: jl 0x6cb99e
        pc = 0x6cb97c; continue;
      case 0x6cb97c:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6cb97c: cmp al, 0xb
        if (!R.cLE) { pc = 0x6cb99e; continue; } // 6cb97e: jg 0x6cb99e
        pc = 0x6cb980; continue;
      case 0x6cb980:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6cb980: mov al, 1
        return R.ret(3); // 6cb982: ret 0xc
      case 0x6cb985:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6cb985: cmp al, 2
        if (R.cL) { pc = 0x6cb99e; continue; } // 6cb987: jl 0x6cb99e
        pc = 0x6cb989; continue;
      case 0x6cb989:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6cb989: cmp al, 6
        if (!R.cLE) { pc = 0x6cb99e; continue; } // 6cb98b: jg 0x6cb99e
        pc = 0x6cb98d; continue;
      case 0x6cb98d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb98d: mov al, byte ptr [esp + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cb991: test al, al
        if (R.cL) { pc = 0x6cb99e; continue; } // 6cb993: jl 0x6cb99e
        pc = 0x6cb995; continue;
      case 0x6cb995:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6cb995: cmp al, 1
        if (!R.cLE) { pc = 0x6cb99e; continue; } // 6cb997: jg 0x6cb99e
        pc = 0x6cb999; continue;
      case 0x6cb999:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6cb999: mov al, 1
        return R.ret(3); // 6cb99b: ret 0xc
      case 0x6cb99e:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cb99e: xor al, al
        return R.ret(3); // 6cb9a0: ret 0xc
      default: throw new Error(`f_6cb960: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
