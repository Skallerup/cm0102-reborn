// 0x8d0d90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8d0d90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8d0d90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8d0d90:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8d0d90: mov ecx, dword ptr [esp + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d0d94: mov al, byte ptr [ecx + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8d0d97: cmp al, 2
        if (R.zf) { pc = 0x8d0db4; continue; } // 8d0d99: je 0x8d0db4
        pc = 0x8d0d9b; continue;
      case 0x8d0d9b:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8d0d9b: cmp al, 3
        if (R.zf) { pc = 0x8d0db4; continue; } // 8d0d9d: je 0x8d0db4
        pc = 0x8d0d9f; continue;
      case 0x8d0d9f:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8d0d9f: cmp al, 0x14
        if (R.zf) { pc = 0x8d0db4; continue; } // 8d0da1: je 0x8d0db4
        pc = 0x8d0da3; continue;
      case 0x8d0da3:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8d0da3: cmp al, 0xf
        if (R.zf) { pc = 0x8d0db8; continue; } // 8d0da5: je 0x8d0db8
        pc = 0x8d0da7; continue;
      case 0x8d0da7:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8d0da7: cmp al, 0x10
        if (R.zf) { pc = 0x8d0db4; continue; } // 8d0da9: je 0x8d0db4
        pc = 0x8d0dab; continue;
      case 0x8d0dab:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8d0dab: cmp al, 4
        if (R.zf) { pc = 0x8d0db4; continue; } // 8d0dad: je 0x8d0db4
        pc = 0x8d0daf; continue;
      case 0x8d0daf:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d0daf: xor eax, eax
        return R.ret(1); // 8d0db1: ret 4
      case 0x8d0db4:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8d0db4: cmp al, 0xf
        if (!R.zf) { pc = 0x8d0dc3; continue; } // 8d0db6: jne 0x8d0dc3
        pc = 0x8d0db8; continue;
      case 0x8d0db8:
        R.sub(R.m.u8(((R.ecx + 0x2e) | 0) >>> 0), 0x3, 8); // 8d0db8: cmp byte ptr [ecx + 0x2e], 3
        if (!R.cf) { pc = 0x8d0dc3; continue; } // 8d0dbc: jae 0x8d0dc3
        pc = 0x8d0dbe; continue;
      case 0x8d0dbe:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d0dbe: xor eax, eax
        return R.ret(1); // 8d0dc0: ret 4
      case 0x8d0dc3:
        R.eax = (0x1) | 0; // 8d0dc3: mov eax, 1
        return R.ret(1); // 8d0dc8: ret 4
      default: throw new Error(`f_8d0d90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
