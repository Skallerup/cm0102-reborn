// 0x547c90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_547c90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x547c90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x547c90:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 547c90: mov ecx, dword ptr [esp + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 547c94: xor al, al
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 547c96: test ecx, ecx
        R.push((R.esi >>> 0)); // 547c98: push esi
        if (R.zf) { pc = 0x547cd4; continue; } // 547c99: je 0x547cd4
        pc = 0x547c9b; continue;
      case 0x547c9b:
        R.ecx = (R.m.u32(((R.ecx + 0x65) | 0) >>> 0)) | 0; // 547c9b: mov ecx, dword ptr [ecx + 0x65]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 547c9e: test ecx, ecx
        if (R.zf) { pc = 0x547cd4; continue; } // 547ca0: je 0x547cd4
        pc = 0x547ca2; continue;
      case 0x547ca2:
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 547ca2: mov esi, dword ptr [esp + 0xc]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 547ca6: test esi, esi
        if (R.zf) { pc = 0x547cd4; continue; } // 547ca8: je 0x547cd4
        pc = 0x547caa; continue;
      case 0x547caa:
        R.edx = (R.m.u32(((R.ecx + 0x28) | 0) >>> 0)) | 0; // 547caa: mov edx, dword ptr [ecx + 0x28]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 547cad: test edx, edx
        if (R.zf) { pc = 0x547cb8; continue; } // 547caf: je 0x547cb8
        pc = 0x547cb1; continue;
      case 0x547cb1:
        R.sub(R.m.u32(((R.edx + 0x39) | 0) >>> 0), (R.esi >>> 0), 32); // 547cb1: cmp dword ptr [edx + 0x39], esi
        if (!R.zf) { pc = 0x547cb8; continue; } // 547cb4: jne 0x547cb8
        pc = 0x547cb6; continue;
      case 0x547cb6:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 547cb6: mov al, 1
        pc = 0x547cb8; continue;
      case 0x547cb8:
        R.edx = (R.m.u32(((R.ecx + 0x2c) | 0) >>> 0)) | 0; // 547cb8: mov edx, dword ptr [ecx + 0x2c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 547cbb: test edx, edx
        if (R.zf) { pc = 0x547cc6; continue; } // 547cbd: je 0x547cc6
        pc = 0x547cbf; continue;
      case 0x547cbf:
        R.sub(R.m.u32(((R.edx + 0x39) | 0) >>> 0), (R.esi >>> 0), 32); // 547cbf: cmp dword ptr [edx + 0x39], esi
        if (!R.zf) { pc = 0x547cc6; continue; } // 547cc2: jne 0x547cc6
        pc = 0x547cc4; continue;
      case 0x547cc4:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 547cc4: inc al
        pc = 0x547cc6; continue;
      case 0x547cc6:
        R.ecx = (R.m.u32(((R.ecx + 0x30) | 0) >>> 0)) | 0; // 547cc6: mov ecx, dword ptr [ecx + 0x30]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 547cc9: test ecx, ecx
        if (R.zf) { pc = 0x547cd4; continue; } // 547ccb: je 0x547cd4
        pc = 0x547ccd; continue;
      case 0x547ccd:
        R.sub(R.m.u32(((R.ecx + 0x39) | 0) >>> 0), (R.esi >>> 0), 32); // 547ccd: cmp dword ptr [ecx + 0x39], esi
        if (!R.zf) { pc = 0x547cd4; continue; } // 547cd0: jne 0x547cd4
        pc = 0x547cd2; continue;
      case 0x547cd2:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 547cd2: inc al
        pc = 0x547cd4; continue;
      case 0x547cd4:
        R.esi = (R.pop()) | 0; // 547cd4: pop esi
        return R.ret(0); // 547cd5: ret 
      default: throw new Error(`f_547c90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
