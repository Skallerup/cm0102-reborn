// 0x547c50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_547c50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x547c50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x547c50:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 547c50: mov eax, dword ptr [esp + 4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 547c54: xor edx, edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 547c56: cmp eax, edx
        if (R.zf) { pc = 0x547c83; continue; } // 547c58: je 0x547c83
        pc = 0x547c5a; continue;
      case 0x547c5a:
        R.eax = (R.m.u32(((R.eax + 0x65) | 0) >>> 0)) | 0; // 547c5a: mov eax, dword ptr [eax + 0x65]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 547c5d: cmp eax, edx
        if (R.zf) { pc = 0x547c83; continue; } // 547c5f: je 0x547c83
        pc = 0x547c61; continue;
      case 0x547c61:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 547c61: mov ecx, dword ptr [esp + 8]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 547c65: cmp ecx, edx
        if (R.zf) { pc = 0x547c83; continue; } // 547c67: je 0x547c83
        pc = 0x547c69; continue;
      case 0x547c69:
        R.sub(R.m.u32(((R.eax + 0x28) | 0) >>> 0), (R.ecx >>> 0), 32); // 547c69: cmp dword ptr [eax + 0x28], ecx
        if (!R.zf) { pc = 0x547c72; continue; } // 547c6c: jne 0x547c72
        pc = 0x547c6e; continue;
      case 0x547c6e:
        R.m.w32(((R.eax + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 547c6e: mov dword ptr [eax + 0x28], edx
        return R.ret(0); // 547c71: ret 
      case 0x547c72:
        R.sub(R.m.u32(((R.eax + 0x2c) | 0) >>> 0), (R.ecx >>> 0), 32); // 547c72: cmp dword ptr [eax + 0x2c], ecx
        if (!R.zf) { pc = 0x547c7b; continue; } // 547c75: jne 0x547c7b
        pc = 0x547c77; continue;
      case 0x547c77:
        R.m.w32(((R.eax + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 547c77: mov dword ptr [eax + 0x2c], edx
        return R.ret(0); // 547c7a: ret 
      case 0x547c7b:
        R.sub(R.m.u32(((R.eax + 0x30) | 0) >>> 0), (R.ecx >>> 0), 32); // 547c7b: cmp dword ptr [eax + 0x30], ecx
        if (!R.zf) { pc = 0x547c83; continue; } // 547c7e: jne 0x547c83
        pc = 0x547c80; continue;
      case 0x547c80:
        R.m.w32(((R.eax + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 547c80: mov dword ptr [eax + 0x30], edx
        pc = 0x547c83; continue;
      case 0x547c83:
        return R.ret(0); // 547c83: ret 
      default: throw new Error(`f_547c50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
