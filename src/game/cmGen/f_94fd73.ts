// 0x94fd73 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94fd73(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94fd73;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94fd73:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 94fd73: mov ecx, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 94fd77: push esi
        R.sub((R.ecx >>> 0), R.m.u32(((0xde43e0) | 0) >>> 0), 32); // 94fd78: cmp ecx, dword ptr [0xde43e0]
        R.push((R.edi >>> 0)); // 94fd7e: push edi
        if (!R.cf) { pc = 0x94fdd6; continue; } // 94fd7f: jae 0x94fdd6
        pc = 0x94fd81; continue;
      case 0x94fd81:
        R.eax = ((R.ecx >>> 0)) | 0; // 94fd81: mov eax, ecx
        R.esi = ((R.ecx >>> 0)) | 0; // 94fd83: mov esi, ecx
        R.eax = (R.sar((R.eax >>> 0), 0x5, 32)) | 0; // 94fd85: sar eax, 5
        R.esi = (R.logic((R.esi >>> 0) & 0x1f, 32)) | 0; // 94fd88: and esi, 0x1f
        R.edi = (((R.eax * 4 + 0xde42e0) | 0)) | 0; // 94fd8b: lea edi, [eax*4 + 0xde42e0]
        R.esi = (R.shl((R.esi >>> 0), 0x3, 32)) | 0; // 94fd92: shl esi, 3
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 94fd95: mov eax, dword ptr [edi]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 94fd97: add eax, esi
        R.logic(R.m.u8(((R.eax + 0x4) | 0) >>> 0) & 0x1, 8); // 94fd99: test byte ptr [eax + 4], 1
        if (R.zf) { pc = 0x94fdd6; continue; } // 94fd9d: je 0x94fdd6
        pc = 0x94fd9f; continue;
      case 0x94fd9f:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xffffffff, 32); // 94fd9f: cmp dword ptr [eax], -1
        if (R.zf) { pc = 0x94fdd6; continue; } // 94fda2: je 0x94fdd6
        pc = 0x94fda4; continue;
      case 0x94fda4:
        R.sub(R.m.u32(((0xad6c44) | 0) >>> 0), 0x1, 32); // 94fda4: cmp dword ptr [0xad6c44], 1
        if (!R.zf) { pc = 0x94fdcc; continue; } // 94fdab: jne 0x94fdcc
        pc = 0x94fdad; continue;
      case 0x94fdad:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 94fdad: xor eax, eax
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 94fdaf: sub ecx, eax
        if (R.zf) { pc = 0x94fdc3; continue; } // 94fdb1: je 0x94fdc3
        pc = 0x94fdb3; continue;
      case 0x94fdb3:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 94fdb3: dec ecx
        if (R.zf) { pc = 0x94fdbe; continue; } // 94fdb4: je 0x94fdbe
        pc = 0x94fdb6; continue;
      case 0x94fdb6:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 94fdb6: dec ecx
        if (!R.zf) { pc = 0x94fdcc; continue; } // 94fdb7: jne 0x94fdcc
        pc = 0x94fdb9; continue;
      case 0x94fdb9:
        R.push((R.eax >>> 0)); // 94fdb9: push eax
        R.push(0xfffffff4); // 94fdba: push -0xc
        pc = 0x94fdc6; continue; // 94fdbc: jmp 0x94fdc6
      case 0x94fdbe:
        R.push((R.eax >>> 0)); // 94fdbe: push eax
        R.push(0xfffffff5); // 94fdbf: push -0xb
        pc = 0x94fdc6; continue; // 94fdc1: jmp 0x94fdc6
      case 0x94fdc3:
        R.push((R.eax >>> 0)); // 94fdc3: push eax
        R.push(0xfffffff6); // 94fdc4: push -0xa
        pc = 0x94fdc6; continue;
      case 0x94fdc6:
        R.api('kernel32.dll!SetStdHandle'); // 94fdc6: call dword ptr [0x967068]
        pc = 0x94fdcc; continue;
      case 0x94fdcc:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 94fdcc: mov eax, dword ptr [edi]
        R.m.w32(((R.eax + R.esi) | 0) >>> 0, R.logic(R.m.u32(((R.eax + R.esi) | 0) >>> 0) | 0xffffffff, 32)); // 94fdce: or dword ptr [eax + esi], 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 94fdd2: xor eax, eax
        pc = 0x94fdea; continue; // 94fdd4: jmp 0x94fdea
      case 0x94fdd6:
        R.m.w32(((0xde2f90) | 0) >>> 0, R.logic(R.m.u32(((0xde2f90) | 0) >>> 0) & 0x0, 32)); // 94fdd6: and dword ptr [0xde2f90], 0
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0x9); // 94fddd: mov dword ptr [0xde2f8c], 9
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 94fde7: or eax, 0xffffffff
        pc = 0x94fdea; continue;
      case 0x94fdea:
        R.edi = (R.pop()) | 0; // 94fdea: pop edi
        R.esi = (R.pop()) | 0; // 94fdeb: pop esi
        return R.ret(0); // 94fdec: ret 
      default: throw new Error(`f_94fd73: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
