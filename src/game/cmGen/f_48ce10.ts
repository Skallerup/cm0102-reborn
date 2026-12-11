// 0x48ce10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_48ce10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x48ce10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x48ce10:
        R.push((R.esi >>> 0)); // 48ce10: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 48ce11: mov esi, ecx
        R.sub(R.m.u32(((R.esi + 0x1c) | 0) >>> 0), 0xffffffff, 32); // 48ce13: cmp dword ptr [esi + 0x1c], -1
        if (R.cLE) { pc = 0x48ce1d; continue; } // 48ce17: jle 0x48ce1d
        pc = 0x48ce19; continue;
      case 0x48ce19:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 48ce19: xor al, al
        R.esi = (R.pop()) | 0; // 48ce1b: pop esi
        return R.ret(0); // 48ce1c: ret 
      case 0x48ce1d:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 48ce1d: mov eax, dword ptr [esi]
        R.push(0x1); // 48ce1f: push 1
        R.push(0x1); // 48ce21: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 48ce23: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x10) | 0) >>> 0)); // 48ce25: call dword ptr [eax + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 48ce28: test al, al
        if (!R.zf) { pc = 0x48ce30; continue; } // 48ce2a: jne 0x48ce30
        pc = 0x48ce2c; continue;
      case 0x48ce2c:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 48ce2c: xor al, al
        R.esi = (R.pop()) | 0; // 48ce2e: pop esi
        return R.ret(0); // 48ce2f: ret 
      case 0x48ce30:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 48ce30: mov eax, dword ptr [esi + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48ce33: test eax, eax
        if (R.cL) { pc = 0x48ce56; continue; } // 48ce35: jl 0x48ce56
        pc = 0x48ce37; continue;
      case 0x48ce37:
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 48ce37: mov ecx, dword ptr [0xadadfc]
        R.push(0x1); // 48ce3d: push 1
        R.push(0x1); // 48ce3f: push 1
        R.esi = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 48ce41: mov esi, dword ptr [ecx + eax*4]
        R.ecx = ((R.esi >>> 0)) | 0; // 48ce44: mov ecx, esi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 48ce46: mov edx, dword ptr [esi]
        R.callInd(R.m.u32(((R.edx + 0x10) | 0) >>> 0)); // 48ce48: call dword ptr [edx + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 48ce4b: test al, al
        if (R.zf) { pc = 0x48ce2c; continue; } // 48ce4d: je 0x48ce2c
        pc = 0x48ce4f; continue;
      case 0x48ce4f:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 48ce4f: mov eax, dword ptr [esi + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48ce52: test eax, eax
        if (!R.cL) { pc = 0x48ce37; continue; } // 48ce54: jge 0x48ce37
        pc = 0x48ce56; continue;
      case 0x48ce56:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 48ce56: mov al, 1
        R.esi = (R.pop()) | 0; // 48ce58: pop esi
        return R.ret(0); // 48ce59: ret 
      default: throw new Error(`f_48ce10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
