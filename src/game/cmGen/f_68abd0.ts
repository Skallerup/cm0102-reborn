// 0x68abd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68abd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68abd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x68abd0:
        R.push((R.ebx >>> 0)); // 68abd0: push ebx
        R.push((R.esi >>> 0)); // 68abd1: push esi
        R.esi = (R.m.u32(((R.ecx + 0xb1) | 0) >>> 0)) | 0; // 68abd2: mov esi, dword ptr [ecx + 0xb1]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68abd8: mov cx, word ptr [ecx + 0x3e]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 68abdc: xor edx, edx
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 68abde: test cx, cx
        R.push((R.edi >>> 0)); // 68abe1: push edi
        if (R.cLE) { pc = 0x68ac04; continue; } // 68abe2: jle 0x68ac04
        pc = 0x68abe4; continue;
      case 0x68abe4:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 68abe4: mov edi, dword ptr [esp + 0x10]
        pc = 0x68abe8; continue;
      case 0x68abe8:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68abe8: movsx eax, dx
        R.ebx = (((R.eax * 8) | 0)) | 0; // 68abeb: lea ebx, [eax*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 68abf2: sub ebx, eax
        R.ebx = (((R.eax + R.ebx * 4) | 0)) | 0; // 68abf4: lea ebx, [eax + ebx*4]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 68abf7: add eax, esi
        R.sub(R.m.u32(((R.eax + R.ebx * 2) | 0) >>> 0), (R.edi >>> 0), 32); // 68abf9: cmp dword ptr [eax + ebx*2], edi
        if (R.zf) { pc = 0x68ac15; continue; } // 68abfc: je 0x68ac15
        pc = 0x68abfe; continue;
      case 0x68abfe:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 68abfe: inc edx
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 68abff: cmp dx, cx
        if (R.cL) { pc = 0x68abe8; continue; } // 68ac02: jl 0x68abe8
        pc = 0x68ac04; continue;
      case 0x68ac04:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68ac04: xor eax, eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 68ac06: xor ecx, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68ac08: test eax, eax
        R.edi = (R.pop()) | 0; // 68ac0a: pop edi
        R.esi = (R.pop()) | 0; // 68ac0b: pop esi
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 68ac0c: setne cl
        R.eax = ((R.ecx >>> 0)) | 0; // 68ac0f: mov eax, ecx
        R.ebx = (R.pop()) | 0; // 68ac11: pop ebx
        return R.ret(1); // 68ac12: ret 4
      case 0x68ac15:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68ac15: movsx eax, dx
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 68ac18: add esi, eax
        R.edi = (R.pop()) | 0; // 68ac1a: pop edi
        R.ecx = (((R.eax * 8) | 0)) | 0; // 68ac1b: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 68ac22: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 68ac24: lea edx, [eax + ecx*4]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 68ac27: xor ecx, ecx
        R.eax = (((R.esi + R.edx * 2) | 0)) | 0; // 68ac29: lea eax, [esi + edx*2]
        R.esi = (R.pop()) | 0; // 68ac2c: pop esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68ac2d: test eax, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 68ac2f: setne cl
        R.eax = ((R.ecx >>> 0)) | 0; // 68ac32: mov eax, ecx
        R.ebx = (R.pop()) | 0; // 68ac34: pop ebx
        return R.ret(1); // 68ac35: ret 4
      default: throw new Error(`f_68abd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
