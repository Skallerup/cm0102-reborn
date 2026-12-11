// 0x53db40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_53db40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x53db40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x53db40:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53db40: mov al, byte ptr [esp + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 53db44: test al, al
        if (R.zf) { pc = 0x53db7c; continue; } // 53db46: je 0x53db7c
        pc = 0x53db48; continue;
      case 0x53db48:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 53db48: mov ecx, dword ptr [0xae235c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53db4e: xor eax, eax
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 53db50: test ecx, ecx
        if (R.cLE) { pc = 0x53db7c; continue; } // 53db52: jle 0x53db7c
        pc = 0x53db54; continue;
      case 0x53db54:
        R.push((R.esi >>> 0)); // 53db54: push esi
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 53db55: xor ecx, ecx
        pc = 0x53db57; continue;
      case 0x53db57:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 53db57: mov edx, dword ptr [0xae23b4]
        R.esi = (R.m.u32(((0xae2d1c) | 0) >>> 0)) | 0; // 53db5d: mov esi, dword ptr [0xae2d1c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 53db63: inc eax
        R.edx = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 53db64: mov edx, dword ptr [ecx + edx]
        R.ecx = (R.add((R.ecx >>> 0), 0x245, 32)) | 0; // 53db67: add ecx, 0x245
        R.m.w32(((R.esi + R.eax * 4 + -0x4) | 0) >>> 0, (R.edx >>> 0)); // 53db6d: mov dword ptr [esi + eax*4 - 4], edx
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 53db71: mov edx, dword ptr [0xae235c]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 53db77: cmp eax, edx
        if (R.cL) { pc = 0x53db57; continue; } // 53db79: jl 0x53db57
        pc = 0x53db7b; continue;
      case 0x53db7b:
        R.esi = (R.pop()) | 0; // 53db7b: pop esi
        pc = 0x53db7c; continue;
      case 0x53db7c:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 53db7c: mov eax, dword ptr [0xae235c]
        R.ecx = (R.m.u32(((0xae2d1c) | 0) >>> 0)) | 0; // 53db81: mov ecx, dword ptr [0xae2d1c]
        R.push(0x540020); // 53db87: push 0x540020
        R.push(0x4); // 53db8c: push 4
        R.push((R.eax >>> 0)); // 53db8e: push eax
        R.push((R.ecx >>> 0)); // 53db8f: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 53db90: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 53db95: add esp, 0x10
        return R.ret(0); // 53db98: ret 
      default: throw new Error(`f_53db40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
