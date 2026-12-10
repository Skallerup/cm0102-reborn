// 0x547f50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_547f50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x547f50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x547f50:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 547f50: mov eax, dword ptr [esp + 4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 547f54: xor edx, edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 547f56: cmp eax, edx
        if (R.zf) { pc = 0x547f83; continue; } // 547f58: je 0x547f83
        pc = 0x547f5a; continue;
      case 0x547f5a:
        R.eax = (R.m.u32(((R.eax + 0x65) | 0) >>> 0)) | 0; // 547f5a: mov eax, dword ptr [eax + 0x65]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 547f5d: cmp eax, edx
        if (R.zf) { pc = 0x547f83; continue; } // 547f5f: je 0x547f83
        pc = 0x547f61; continue;
      case 0x547f61:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 547f61: mov ecx, dword ptr [esp + 8]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 547f65: cmp ecx, edx
        if (R.zf) { pc = 0x547f83; continue; } // 547f67: je 0x547f83
        pc = 0x547f69; continue;
      case 0x547f69:
        R.sub(R.m.u32(((R.eax + 0x4) | 0) >>> 0), (R.ecx >>> 0), 32); // 547f69: cmp dword ptr [eax + 4], ecx
        if (!R.zf) { pc = 0x547f72; continue; } // 547f6c: jne 0x547f72
        pc = 0x547f6e; continue;
      case 0x547f6e:
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 547f6e: mov dword ptr [eax + 4], edx
        return R.ret(0); // 547f71: ret 
      case 0x547f72:
        R.sub(R.m.u32(((R.eax + 0x8) | 0) >>> 0), (R.ecx >>> 0), 32); // 547f72: cmp dword ptr [eax + 8], ecx
        if (!R.zf) { pc = 0x547f7b; continue; } // 547f75: jne 0x547f7b
        pc = 0x547f77; continue;
      case 0x547f77:
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 547f77: mov dword ptr [eax + 8], edx
        return R.ret(0); // 547f7a: ret 
      case 0x547f7b:
        R.sub(R.m.u32(((R.eax + 0xc) | 0) >>> 0), (R.ecx >>> 0), 32); // 547f7b: cmp dword ptr [eax + 0xc], ecx
        if (!R.zf) { pc = 0x547f83; continue; } // 547f7e: jne 0x547f83
        pc = 0x547f80; continue;
      case 0x547f80:
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 547f80: mov dword ptr [eax + 0xc], edx
        pc = 0x547f83; continue;
      case 0x547f83:
        return R.ret(0); // 547f83: ret 
      default: throw new Error(`f_547f50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
