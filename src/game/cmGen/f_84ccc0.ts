// 0x84ccc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_84ccc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x84ccc0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x84ccc0:
        R.eax = (R.m.u32(((R.ecx + 0x28) | 0) >>> 0)) | 0; // 84ccc0: mov eax, dword ptr [ecx + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84ccc3: test eax, eax
        if (R.zf) { pc = 0x84cd00; continue; } // 84ccc5: je 0x84cd00
        pc = 0x84ccc7; continue;
      case 0x84ccc7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 84ccc7: mov al, byte ptr [esp + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 84cccb: test al, al
        if (R.cL) { pc = 0x84cd00; continue; } // 84cccd: jl 0x84cd00
        pc = 0x84cccf; continue;
      case 0x84cccf:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 84cccf: cmp al, 0xa
        if (!R.cL) { pc = 0x84cd00; continue; } // 84ccd1: jge 0x84cd00
        pc = 0x84ccd3; continue;
      case 0x84ccd3:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 84ccd3: mov edx, dword ptr [esp + 8]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 84ccd7: test edx, edx
        if (R.cL) { pc = 0x84cd00; continue; } // 84ccd9: jl 0x84cd00
        pc = 0x84ccdb; continue;
      case 0x84ccdb:
        R.sub((R.edx >>> 0), 0x64, 32); // 84ccdb: cmp edx, 0x64
        if (!R.cLE) { pc = 0x84cd00; continue; } // 84ccde: jg 0x84cd00
        pc = 0x84cce0; continue;
      case 0x84cce0:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 84cce0: movsx eax, al
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 84cce3: mov eax, dword ptr [ecx + eax*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84cce6: test eax, eax
        if (R.zf) { pc = 0x84cd00; continue; } // 84cce8: je 0x84cd00
        pc = 0x84ccea; continue;
      case 0x84ccea:
        R.ecx = (((R.edx + R.edx * 4 + -0x1f4) | 0)) | 0; // 84ccea: lea ecx, [edx + edx*4 - 0x1f4]
        R.push((R.esi >>> 0)); // 84ccf1: push esi
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 84ccf2: mov esi, dword ptr [eax]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 84ccf4: lea ecx, [ecx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 84ccf7: shl ecx, 2
        R.push((R.ecx >>> 0)); // 84ccfa: push ecx
        R.push((R.eax >>> 0)); // 84ccfb: push eax
        R.callInd(R.m.u32(((R.esi + 0x3c) | 0) >>> 0)); // 84ccfc: call dword ptr [esi + 0x3c]
        R.esi = (R.pop()) | 0; // 84ccff: pop esi
        pc = 0x84cd00; continue;
      case 0x84cd00:
        return R.ret(2); // 84cd00: ret 8
      default: throw new Error(`f_84ccc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
