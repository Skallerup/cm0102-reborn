// 0x76d940 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x76d940, 0x76d948, 0x76d954, 0x76d95c, 0x76d964, 0x76d96c, 0x76d974, 0x76d97c, 0x76d984, 0x76d98c, 0x76d994, 0x76d99c]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
function f_76d940_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 76d940
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 76d940: mov eax, dword ptr [esp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76d944: test eax, eax
        if (R.zf) { pc = 11; continue; } // 76d946: je 0x76d99c
        pc = 1; continue;
      case 1: // 76d948
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76d948: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 76d94a: mov ecx, dword ptr [0x9cf79c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 76d950: cmp eax, ecx
        if (R.zf) { pc = 10; continue; } // 76d952: je 0x76d994
        pc = 2; continue;
      case 2: // 76d954
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a0) | 0) >>> 0), 32); // 76d954: cmp eax, dword ptr [0x9cf7a0]
        if (R.zf) { pc = 10; continue; } // 76d95a: je 0x76d994
        pc = 3; continue;
      case 3: // 76d95c
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a4) | 0) >>> 0), 32); // 76d95c: cmp eax, dword ptr [0x9cf7a4]
        if (R.zf) { pc = 10; continue; } // 76d962: je 0x76d994
        pc = 4; continue;
      case 4: // 76d964
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a8) | 0) >>> 0), 32); // 76d964: cmp eax, dword ptr [0x9cf7a8]
        if (R.zf) { pc = 10; continue; } // 76d96a: je 0x76d994
        pc = 5; continue;
      case 5: // 76d96c
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7ac) | 0) >>> 0), 32); // 76d96c: cmp eax, dword ptr [0x9cf7ac]
        if (R.zf) { pc = 10; continue; } // 76d972: je 0x76d994
        pc = 6; continue;
      case 6: // 76d974
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf790) | 0) >>> 0), 32); // 76d974: cmp eax, dword ptr [0x9cf790]
        if (R.zf) { pc = 10; continue; } // 76d97a: je 0x76d994
        pc = 7; continue;
      case 7: // 76d97c
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf8a0) | 0) >>> 0), 32); // 76d97c: cmp eax, dword ptr [0x9cf8a0]
        if (R.zf) { pc = 10; continue; } // 76d982: je 0x76d994
        pc = 8; continue;
      case 8: // 76d984
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf78c) | 0) >>> 0), 32); // 76d984: cmp eax, dword ptr [0x9cf78c]
        if (R.zf) { pc = 10; continue; } // 76d98a: je 0x76d994
        pc = 9; continue;
      case 9: // 76d98c
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf964) | 0) >>> 0), 32); // 76d98c: cmp eax, dword ptr [0x9cf964]
        if (!R.zf) { pc = 11; continue; } // 76d992: jne 0x76d99c
        pc = 10; continue;
      case 10: // 76d994
        R.eax = (0x1) | 0; // 76d994: mov eax, 1
        R.rv = R.ret(1); return -1; // 76d999: ret 4
      case 11: // 76d99c
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76d99c: xor eax, eax
        R.rv = R.ret(1); return -1; // 76d99e: ret 4
      default: return pc;
    }
  }
}
export function f_76d940(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 12) throw new Error(`f_76d940: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_76d940_0(R, pc); break;
      default: throw new Error(`f_76d940: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_76d940: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_76d940.shared = true;
