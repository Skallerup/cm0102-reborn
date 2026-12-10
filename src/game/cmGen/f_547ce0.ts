// 0x547ce0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_547ce0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x547ce0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x547ce0:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 547ce0: mov ecx, dword ptr [esp + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 547ce4: xor al, al
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 547ce6: test ecx, ecx
        R.push((R.esi >>> 0)); // 547ce8: push esi
        if (R.zf) { pc = 0x547d24; continue; } // 547ce9: je 0x547d24
        pc = 0x547ceb; continue;
      case 0x547ceb:
        R.ecx = (R.m.u32(((R.ecx + 0x65) | 0) >>> 0)) | 0; // 547ceb: mov ecx, dword ptr [ecx + 0x65]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 547cee: test ecx, ecx
        if (R.zf) { pc = 0x547d24; continue; } // 547cf0: je 0x547d24
        pc = 0x547cf2; continue;
      case 0x547cf2:
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 547cf2: mov esi, dword ptr [esp + 0xc]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 547cf6: test esi, esi
        if (R.zf) { pc = 0x547d24; continue; } // 547cf8: je 0x547d24
        pc = 0x547cfa; continue;
      case 0x547cfa:
        R.edx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 547cfa: mov edx, dword ptr [ecx + 0x1c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 547cfd: test edx, edx
        if (R.zf) { pc = 0x547d08; continue; } // 547cff: je 0x547d08
        pc = 0x547d01; continue;
      case 0x547d01:
        R.sub(R.m.u32(((R.edx + 0x39) | 0) >>> 0), (R.esi >>> 0), 32); // 547d01: cmp dword ptr [edx + 0x39], esi
        if (!R.zf) { pc = 0x547d08; continue; } // 547d04: jne 0x547d08
        pc = 0x547d06; continue;
      case 0x547d06:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 547d06: mov al, 1
        pc = 0x547d08; continue;
      case 0x547d08:
        R.edx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 547d08: mov edx, dword ptr [ecx + 0x20]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 547d0b: test edx, edx
        if (R.zf) { pc = 0x547d16; continue; } // 547d0d: je 0x547d16
        pc = 0x547d0f; continue;
      case 0x547d0f:
        R.sub(R.m.u32(((R.edx + 0x39) | 0) >>> 0), (R.esi >>> 0), 32); // 547d0f: cmp dword ptr [edx + 0x39], esi
        if (!R.zf) { pc = 0x547d16; continue; } // 547d12: jne 0x547d16
        pc = 0x547d14; continue;
      case 0x547d14:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 547d14: inc al
        pc = 0x547d16; continue;
      case 0x547d16:
        R.ecx = (R.m.u32(((R.ecx + 0x24) | 0) >>> 0)) | 0; // 547d16: mov ecx, dword ptr [ecx + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 547d19: test ecx, ecx
        if (R.zf) { pc = 0x547d24; continue; } // 547d1b: je 0x547d24
        pc = 0x547d1d; continue;
      case 0x547d1d:
        R.sub(R.m.u32(((R.ecx + 0x39) | 0) >>> 0), (R.esi >>> 0), 32); // 547d1d: cmp dword ptr [ecx + 0x39], esi
        if (!R.zf) { pc = 0x547d24; continue; } // 547d20: jne 0x547d24
        pc = 0x547d22; continue;
      case 0x547d22:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 547d22: inc al
        pc = 0x547d24; continue;
      case 0x547d24:
        R.esi = (R.pop()) | 0; // 547d24: pop esi
        return R.ret(0); // 547d25: ret 
      default: throw new Error(`f_547ce0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
