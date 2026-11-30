// 0x757ea0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_757ea0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x757ea0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x757ea0:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 757ea0: mov edx, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 757ea4: push esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 757ea5: test edx, edx
        if (!R.zf) { pc = 0x757eae; continue; } // 757ea7: jne 0x757eae
        pc = 0x757ea9; continue;
      case 0x757ea9:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 757ea9: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 757eac: pop esi
        return R.ret(0); // 757ead: ret 
      case 0x757eae:
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 757eae: mov esi, dword ptr [esp + 0xc]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 757eb2: test esi, esi
        if (!R.zf) { pc = 0x757ebd; continue; } // 757eb4: jne 0x757ebd
        pc = 0x757eb6; continue;
      case 0x757eb6:
        R.eax = (0x1) | 0; // 757eb6: mov eax, 1
        R.esi = (R.pop()) | 0; // 757ebb: pop esi
        return R.ret(0); // 757ebc: ret 
      case 0x757ebd:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 757ebd: mov eax, dword ptr [edx]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 757ebf: mov ecx, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 757ec1: cmp eax, ecx
        if (!R.zf) { pc = 0x757ed9; continue; } // 757ec3: jne 0x757ed9
        pc = 0x757ec5; continue;
      case 0x757ec5:
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 757ec5: mov eax, dword ptr [edx + 4]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 757ec8: cmp eax, -1
        if (R.zf) { pc = 0x757ed5; continue; } // 757ecb: je 0x757ed5
        pc = 0x757ecd; continue;
      case 0x757ecd:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 757ecd: mov ecx, dword ptr [esi + 4]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 757ed0: cmp ecx, -1
        if (!R.zf) { pc = 0x757ed9; continue; } // 757ed3: jne 0x757ed9
        pc = 0x757ed5; continue;
      case 0x757ed5:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 757ed5: xor eax, eax
        R.esi = (R.pop()) | 0; // 757ed7: pop esi
        return R.ret(0); // 757ed8: ret 
      case 0x757ed9:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 757ed9: sub eax, ecx
        R.esi = (R.pop()) | 0; // 757edb: pop esi
        return R.ret(0); // 757edc: ret 
      default: throw new Error(`f_757ea0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
