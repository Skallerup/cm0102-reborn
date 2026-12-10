// 0x7ae350 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7ae350(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7ae350;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7ae350:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7ae350: mov eax, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 7ae354: push esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ae355: test eax, eax
        R.push((R.edi >>> 0)); // 7ae357: push edi
        if (R.zf) { pc = 0x7ae378; continue; } // 7ae358: je 0x7ae378
        pc = 0x7ae35a; continue;
      case 0x7ae35a:
        R.esi = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 7ae35a: mov esi, dword ptr [ecx + 8]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7ae35d: test esi, esi
        if (R.zf) { pc = 0x7ae378; continue; } // 7ae35f: je 0x7ae378
        pc = 0x7ae361; continue;
      case 0x7ae361:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7ae361: xor edx, edx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7ae363: test esi, esi
        if (R.cLE) { pc = 0x7ae378; continue; } // 7ae365: jle 0x7ae378
        pc = 0x7ae367; continue;
      case 0x7ae367:
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7ae367: mov edi, dword ptr [eax]
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 7ae369: mov eax, dword ptr [ecx + 4]
        pc = 0x7ae36c; continue;
      case 0x7ae36c:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edi >>> 0), 32); // 7ae36c: cmp dword ptr [eax], edi
        if (R.zf) { pc = 0x7ae37f; continue; } // 7ae36e: je 0x7ae37f
        pc = 0x7ae370; continue;
      case 0x7ae370:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 7ae370: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x1a, 32)) | 0; // 7ae371: add eax, 0x1a
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 7ae374: cmp edx, esi
        if (R.cL) { pc = 0x7ae36c; continue; } // 7ae376: jl 0x7ae36c
        pc = 0x7ae378; continue;
      case 0x7ae378:
        R.edi = (R.pop()) | 0; // 7ae378: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7ae379: xor al, al
        R.esi = (R.pop()) | 0; // 7ae37b: pop esi
        return R.ret(1); // 7ae37c: ret 4
      case 0x7ae37f:
        R.edi = (R.pop()) | 0; // 7ae37f: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7ae380: mov al, 1
        R.esi = (R.pop()) | 0; // 7ae382: pop esi
        return R.ret(1); // 7ae383: ret 4
      default: throw new Error(`f_7ae350: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
