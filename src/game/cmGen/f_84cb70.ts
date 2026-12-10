// 0x84cb70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_84cb70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x84cb70;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x84cb70:
        R.eax = (R.m.u32(((R.ecx + 0x28) | 0) >>> 0)) | 0; // 84cb70: mov eax, dword ptr [ecx + 0x28]
        R.push((R.esi >>> 0)); // 84cb73: push esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84cb74: test eax, eax
        if (R.zf) { pc = 0x84cbaf; continue; } // 84cb76: je 0x84cbaf
        pc = 0x84cb78; continue;
      case 0x84cb78:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 84cb78: mov al, byte ptr [esp + 8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 84cb7c: test al, al
        if (R.cL) { pc = 0x84cbaf; continue; } // 84cb7e: jl 0x84cbaf
        pc = 0x84cb80; continue;
      case 0x84cb80:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 84cb80: cmp al, 0xa
        if (!R.cL) { pc = 0x84cbaf; continue; } // 84cb82: jge 0x84cbaf
        pc = 0x84cb84; continue;
      case 0x84cb84:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 84cb84: movsx eax, al
        R.esi = (((R.ecx + R.eax * 4) | 0)) | 0; // 84cb87: lea esi, [ecx + eax*4]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 84cb8a: mov eax, dword ptr [ecx + eax*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84cb8d: test eax, eax
        if (R.zf) { pc = 0x84cbaf; continue; } // 84cb8f: je 0x84cbaf
        pc = 0x84cb91; continue;
      case 0x84cb91:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 84cb91: mov ecx, dword ptr [eax]
        R.push((R.eax >>> 0)); // 84cb93: push eax
        R.callInd(R.m.u32(((R.ecx + 0x48) | 0) >>> 0)); // 84cb94: call dword ptr [ecx + 0x48]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 84cb97: mov eax, dword ptr [esi]
        R.push(0x0); // 84cb99: push 0
        R.push((R.eax >>> 0)); // 84cb9b: push eax
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 84cb9c: mov edx, dword ptr [eax]
        R.callInd(R.m.u32(((R.edx + 0x34) | 0) >>> 0)); // 84cb9e: call dword ptr [edx + 0x34]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 84cba1: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 84cba3: push eax
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 84cba4: mov ecx, dword ptr [eax]
        R.callInd(R.m.u32(((R.ecx + 0x8) | 0) >>> 0)); // 84cba6: call dword ptr [ecx + 8]
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 84cba9: mov dword ptr [esi], 0
        pc = 0x84cbaf; continue;
      case 0x84cbaf:
        R.esi = (R.pop()) | 0; // 84cbaf: pop esi
        return R.ret(1); // 84cbb0: ret 4
      default: throw new Error(`f_84cb70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
