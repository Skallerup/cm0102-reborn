// 0x757f30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_757f30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x757f30;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x757f30:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 757f30: mov eax, dword ptr [esp + 4]
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x186a, 16); // 757f34: cmp word ptr [eax + 0x80], 0x186a
        if (R.cLE) { pc = 0x757f7b; continue; } // 757f3d: jle 0x757f7b
        pc = 0x757f3f; continue;
      case 0x757f3f:
        R.push(0x64); // 757f3f: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 757f41: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 757f46: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 757f49: test al, al
        if (!R.zf) { pc = 0x757f53; continue; } // 757f4b: jne 0x757f53
        pc = 0x757f4d; continue;
      case 0x757f4d:
        R.eax = (0x6) | 0; // 757f4d: mov eax, 6
        return R.ret(0); // 757f52: ret 
      case 0x757f53:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 757f53: cmp al, 8
        if (!R.cL) { pc = 0x757f5d; continue; } // 757f55: jge 0x757f5d
        pc = 0x757f57; continue;
      case 0x757f57:
        R.eax = (0x3) | 0; // 757f57: mov eax, 3
        return R.ret(0); // 757f5c: ret 
      case 0x757f5d:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 757f5d: cmp al, 0xf
        if (!R.cL) { pc = 0x757f67; continue; } // 757f5f: jge 0x757f67
        pc = 0x757f61; continue;
      case 0x757f61:
        R.eax = (0x5) | 0; // 757f61: mov eax, 5
        return R.ret(0); // 757f66: ret 
      case 0x757f67:
        R.sub(((R.eax >>> 0) & 0xff), 0x28, 8); // 757f67: cmp al, 0x28
        if (!R.cL) { pc = 0x757f71; continue; } // 757f69: jge 0x757f71
        pc = 0x757f6b; continue;
      case 0x757f6b:
        R.eax = (0x2) | 0; // 757f6b: mov eax, 2
        return R.ret(0); // 757f70: ret 
      case 0x757f71:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 757f71: xor ecx, ecx
        R.sub(((R.eax >>> 0) & 0xff), 0x3c, 8); // 757f73: cmp al, 0x3c
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 757f75: setge cl
        R.eax = ((R.ecx >>> 0)) | 0; // 757f78: mov eax, ecx
        return R.ret(0); // 757f7a: ret 
      case 0x757f7b:
        R.push(0x4); // 757f7b: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 757f7d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 757f82: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 757f85: test eax, eax
        if (R.cL) { pc = 0x757f93; continue; } // 757f87: jl 0x757f93
        pc = 0x757f89; continue;
      case 0x757f89:
        R.sub((R.eax >>> 0), 0x2, 32); // 757f89: cmp eax, 2
        R.eax = (0x2) | 0; // 757f8c: mov eax, 2
        if (R.cLE) { pc = 0x757f98; continue; } // 757f91: jle 0x757f98
        pc = 0x757f93; continue;
      case 0x757f93:
        R.eax = (0x4) | 0; // 757f93: mov eax, 4
        pc = 0x757f98; continue;
      case 0x757f98:
        return R.ret(0); // 757f98: ret 
      default: throw new Error(`f_757f30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
