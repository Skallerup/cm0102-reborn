// 0x90e020 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90e020(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90e020;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x90e020:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 90e020: mov eax, dword ptr [esp + 4]
        R.eax = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 90e024: mov eax, dword ptr [eax + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90e027: test eax, eax
        if (!R.zf) { pc = 0x90e030; continue; } // 90e029: jne 0x90e030
        pc = 0x90e02b; continue;
      case 0x90e02b:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 90e02b: or al, 0xff
        return R.ret(1); // 90e02d: ret 4
      case 0x90e030:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90e030: mov dl, byte ptr [eax + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 90e033: mov cl, 0xf
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 90e035: cmp dl, cl
        if (R.cL) { pc = 0x90e03e; continue; } // 90e037: jl 0x90e03e
        pc = 0x90e039; continue;
      case 0x90e039:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 90e039: xor al, al
        return R.ret(1); // 90e03b: ret 4
      case 0x90e03e:
        R.sub(R.m.u8(((R.eax + 0x11) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 90e03e: cmp byte ptr [eax + 0x11], cl
        if (!R.cL) { pc = 0x90e07b; continue; } // 90e041: jge 0x90e07b
        pc = 0x90e043; continue;
      case 0x90e043:
        R.sub(R.m.u8(((R.eax + 0x10) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 90e043: cmp byte ptr [eax + 0x10], cl
        if (!R.cL) { pc = 0x90e07b; continue; } // 90e046: jge 0x90e07b
        pc = 0x90e048; continue;
      case 0x90e048:
        R.sub(R.m.u8(((R.eax + 0x12) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 90e048: cmp byte ptr [eax + 0x12], cl
        if (!R.cL) { pc = 0x90e065; continue; } // 90e04b: jge 0x90e065
        pc = 0x90e04d; continue;
      case 0x90e04d:
        R.sub(R.m.u8(((R.eax + 0x13) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 90e04d: cmp byte ptr [eax + 0x13], cl
        if (!R.cL) { pc = 0x90e065; continue; } // 90e050: jge 0x90e065
        pc = 0x90e052; continue;
      case 0x90e052:
        R.sub(R.m.u8(((R.eax + 0x14) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 90e052: cmp byte ptr [eax + 0x14], cl
        if (!R.cL) { pc = 0x90e065; continue; } // 90e055: jge 0x90e065
        pc = 0x90e057; continue;
      case 0x90e057:
        R.sub(R.m.u8(((R.eax + 0x15) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 90e057: cmp byte ptr [eax + 0x15], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 90e05a: setl al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 90e05d: dec eax
        R.eax = (R.logic((R.eax >>> 0) & 0x8, 32)) | 0; // 90e05e: and eax, 8
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 90e061: dec eax
        return R.ret(1); // 90e062: ret 4
      case 0x90e065:
        R.sub(R.m.u8(((R.eax + 0x18) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 90e065: cmp byte ptr [eax + 0x18], cl
        if (R.cL) { pc = 0x90e06f; continue; } // 90e068: jl 0x90e06f
        pc = 0x90e06a; continue;
      case 0x90e06a:
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 90e06a: mov al, 4
        return R.ret(1); // 90e06c: ret 4
      case 0x90e06f:
        R.sub(R.m.u8(((R.eax + 0x17) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 90e06f: cmp byte ptr [eax + 0x17], cl
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 90e072: setge al
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 90e075: add eax, 5
        return R.ret(1); // 90e078: ret 4
      case 0x90e07b:
        R.sub(R.m.u8(((R.eax + 0x18) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 90e07b: cmp byte ptr [eax + 0x18], cl
        if (R.cL) { pc = 0x90e085; continue; } // 90e07e: jl 0x90e085
        pc = 0x90e080; continue;
      case 0x90e080:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 90e080: mov al, 1
        return R.ret(1); // 90e082: ret 4
      case 0x90e085:
        R.sub(R.m.u8(((R.eax + 0x17) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 90e085: cmp byte ptr [eax + 0x17], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 90e088: setl al
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 90e08b: add eax, 2
        return R.ret(1); // 90e08e: ret 4
      default: throw new Error(`f_90e020: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
