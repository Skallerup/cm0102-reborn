// 0x48df40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_48df40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x48df40;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x48df40:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 48df40: mov eax, dword ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 48df44: push ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48df45: test eax, eax
        if (R.zf) { pc = 0x48df7f; continue; } // 48df47: je 0x48df7f
        pc = 0x48df49; continue;
      case 0x48df49:
        R.eax = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 48df49: mov eax, dword ptr [eax + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48df4c: test eax, eax
        if (R.zf) { pc = 0x48df7f; continue; } // 48df4e: je 0x48df7f
        pc = 0x48df50; continue;
      case 0x48df50:
        R.edx = (R.m.u32(((R.eax + 0x1f) | 0) >>> 0)) | 0; // 48df50: mov edx, dword ptr [eax + 0x1f]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 48df53: test edx, edx
        if (R.zf) { pc = 0x48df7f; continue; } // 48df55: je 0x48df7f
        pc = 0x48df57; continue;
      case 0x48df57:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 48df57: xor cl, cl
        pc = 0x48df59; continue;
      case 0x48df59:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 48df59: movsx eax, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 48df5c: lea eax, [eax + eax*8]
        R.eax = (R.m.u32(((R.eax * 8 + 0xb63d60) | 0) >>> 0)) | 0; // 48df5f: mov eax, dword ptr [eax*8 + 0xb63d60]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48df66: test eax, eax
        if (R.zf) { pc = 0x48df78; continue; } // 48df68: je 0x48df78
        pc = 0x48df6a; continue;
      case 0x48df6a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48df6a: mov bl, byte ptr [eax + 0x11c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 48df70: test bl, bl
        if (R.zf) { pc = 0x48df78; continue; } // 48df72: je 0x48df78
        pc = 0x48df74; continue;
      case 0x48df74:
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 48df74: cmp eax, edx
        if (R.zf) { pc = 0x48df83; continue; } // 48df76: je 0x48df83
        pc = 0x48df78; continue;
      case 0x48df78:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 48df78: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x23, 8); // 48df7a: cmp cl, 0x23
        if (R.cL) { pc = 0x48df59; continue; } // 48df7d: jl 0x48df59
        pc = 0x48df7f; continue;
      case 0x48df7f:
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 48df7f: mov al, 3
        R.ebx = (R.pop()) | 0; // 48df81: pop ebx
        return R.ret(0); // 48df82: ret 
      case 0x48df83:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 48df83: movsx eax, cl
        R.ebx = (R.pop()) | 0; // 48df86: pop ebx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 48df87: lea ecx, [eax + eax*8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx * 8 + 0xb63d74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48df8a: mov al, byte ptr [ecx*8 + 0xb63d74]
        return R.ret(0); // 48df91: ret 
      default: throw new Error(`f_48df40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
