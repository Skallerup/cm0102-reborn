// 0x5c5290 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c5290(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c5290;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c5290:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5c5290: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5c5294: mov edx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 5c5298: push esi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c5299: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5c529b: mov edx, dword ptr [edx]
        R.eax = (R.m.u32(((R.ecx + 0x6) | 0) >>> 0)) | 0; // 5c529d: mov eax, dword ptr [ecx + 6]
        R.esi = (R.m.u32(((R.edx + 0x6) | 0) >>> 0)) | 0; // 5c52a0: mov esi, dword ptr [edx + 6]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5c52a3: sub eax, esi
        R.esi = (R.pop()) | 0; // 5c52a5: pop esi
        if (!R.zf) { pc = 0x5c52c2; continue; } // 5c52a6: jne 0x5c52c2
        pc = 0x5c52a8; continue;
      case 0x5c52a8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c52a8: mov cl, byte ptr [ecx + 5]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 5c52ab: cmp cl, 0xff
        if (R.zf) { pc = 0x5c52c0; continue; } // 5c52ae: je 0x5c52c0
        pc = 0x5c52b0; continue;
      case 0x5c52b0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c52b0: mov al, byte ptr [edx + 5]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 5c52b3: cmp al, 0xff
        if (R.zf) { pc = 0x5c52c0; continue; } // 5c52b5: je 0x5c52c0
        pc = 0x5c52b7; continue;
      case 0x5c52b7:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c52b7: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c52ba: movsx ecx, cl
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c52bd: sub eax, ecx
        return R.ret(0); // 5c52bf: ret 
      case 0x5c52c0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c52c0: xor eax, eax
        pc = 0x5c52c2; continue;
      case 0x5c52c2:
        return R.ret(0); // 5c52c2: ret 
      default: throw new Error(`f_5c5290: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
