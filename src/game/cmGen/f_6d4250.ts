// 0x6d4250 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d4250(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d4250;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d4250:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x8ed4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d4250: mov ax, word ptr [ecx + 0x8ed4]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1ef, 16); // 6d4257: cmp ax, 0x1ef
        if (R.zf) { pc = 0x6d4275; continue; } // 6d425b: je 0x6d4275
        pc = 0x6d425d; continue;
      case 0x6d425d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x3de, 16); // 6d425d: cmp ax, 0x3de
        if (R.zf) { pc = 0x6d4275; continue; } // 6d4261: je 0x6d4275
        pc = 0x6d4263; continue;
      case 0x6d4263:
        R.eax = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6d4263: mov eax, dword ptr [ecx + 0x4792]
        R.logic(R.m.u8(((R.eax + 0x38) | 0) >>> 0) & 0x80, 8); // 6d4269: test byte ptr [eax + 0x38], 0x80
        if (R.zf) { pc = 0x6d4275; continue; } // 6d426d: je 0x6d4275
        pc = 0x6d426f; continue;
      case 0x6d426f:
        R.eax = (0x1) | 0; // 6d426f: mov eax, 1
        return R.ret(0); // 6d4274: ret 
      case 0x6d4275:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d4275: xor eax, eax
        return R.ret(0); // 6d4277: ret 
      default: throw new Error(`f_6d4250: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
