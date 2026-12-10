// 0x84cb10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_84cb10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x84cb10;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x84cb10:
        R.push((R.edi >>> 0)); // 84cb10: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 84cb11: mov edi, ecx
        R.eax = (R.m.u32(((R.edi + 0x28) | 0) >>> 0)) | 0; // 84cb13: mov eax, dword ptr [edi + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84cb16: test eax, eax
        if (R.zf) { pc = 0x84cb62; continue; } // 84cb18: je 0x84cb62
        pc = 0x84cb1a; continue;
      case 0x84cb1a:
        R.push((R.ebx >>> 0)); // 84cb1a: push ebx
        R.push((R.esi >>> 0)); // 84cb1b: push esi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 84cb1c: xor ebx, ebx
        pc = 0x84cb1e; continue;
      case 0x84cb1e:
        R.eax = (R.m.u32(((R.edi + 0x28) | 0) >>> 0)) | 0; // 84cb1e: mov eax, dword ptr [edi + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84cb21: test eax, eax
        if (R.zf) { pc = 0x84cb59; continue; } // 84cb23: je 0x84cb59
        pc = 0x84cb25; continue;
      case 0x84cb25:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 84cb25: test bl, bl
        if (R.cL) { pc = 0x84cb59; continue; } // 84cb27: jl 0x84cb59
        pc = 0x84cb29; continue;
      case 0x84cb29:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 84cb29: cmp bl, 0xa
        if (!R.cL) { pc = 0x84cb59; continue; } // 84cb2c: jge 0x84cb59
        pc = 0x84cb2e; continue;
      case 0x84cb2e:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 84cb2e: movsx eax, bl
        R.esi = (((R.edi + R.eax * 4) | 0)) | 0; // 84cb31: lea esi, [edi + eax*4]
        R.eax = (R.m.u32(((R.edi + R.eax * 4) | 0) >>> 0)) | 0; // 84cb34: mov eax, dword ptr [edi + eax*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84cb37: test eax, eax
        if (R.zf) { pc = 0x84cb59; continue; } // 84cb39: je 0x84cb59
        pc = 0x84cb3b; continue;
      case 0x84cb3b:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 84cb3b: mov ecx, dword ptr [eax]
        R.push((R.eax >>> 0)); // 84cb3d: push eax
        R.callInd(R.m.u32(((R.ecx + 0x48) | 0) >>> 0)); // 84cb3e: call dword ptr [ecx + 0x48]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 84cb41: mov eax, dword ptr [esi]
        R.push(0x0); // 84cb43: push 0
        R.push((R.eax >>> 0)); // 84cb45: push eax
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 84cb46: mov edx, dword ptr [eax]
        R.callInd(R.m.u32(((R.edx + 0x34) | 0) >>> 0)); // 84cb48: call dword ptr [edx + 0x34]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 84cb4b: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 84cb4d: push eax
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 84cb4e: mov ecx, dword ptr [eax]
        R.callInd(R.m.u32(((R.ecx + 0x8) | 0) >>> 0)); // 84cb50: call dword ptr [ecx + 8]
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 84cb53: mov dword ptr [esi], 0
        pc = 0x84cb59; continue;
      case 0x84cb59:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 84cb59: inc ebx
        R.sub(((R.ebx >>> 0) & 0xffff), 0xa, 16); // 84cb5a: cmp bx, 0xa
        if (R.cL) { pc = 0x84cb1e; continue; } // 84cb5e: jl 0x84cb1e
        pc = 0x84cb60; continue;
      case 0x84cb60:
        R.esi = (R.pop()) | 0; // 84cb60: pop esi
        R.ebx = (R.pop()) | 0; // 84cb61: pop ebx
        pc = 0x84cb62; continue;
      case 0x84cb62:
        R.edi = (R.pop()) | 0; // 84cb62: pop edi
        return R.ret(0); // 84cb63: ret 
      default: throw new Error(`f_84cb10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
