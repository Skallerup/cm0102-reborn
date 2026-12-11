// 0x778ef0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_778ef0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x778ef0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x778ef0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 778ef0: mov eax, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 778ef4: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 778ef5: mov esi, dword ptr [esp + 0xc]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 778ef9: xor edx, edx
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 778efb: mov eax, dword ptr [eax]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 778efd: xor ecx, ecx
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 778eff: mov esi, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 778f01: test eax, eax
        if (R.zf) { pc = 0x778f08; continue; } // 778f03: je 0x778f08
        pc = 0x778f05; continue;
      case 0x778f05:
        R.edx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 778f05: mov edx, dword ptr [eax + 0x39]
        pc = 0x778f08; continue;
      case 0x778f08:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 778f08: test esi, esi
        if (R.zf) { pc = 0x778f0f; continue; } // 778f0a: je 0x778f0f
        pc = 0x778f0c; continue;
      case 0x778f0c:
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 778f0c: mov ecx, dword ptr [esi + 0x39]
        pc = 0x778f0f; continue;
      case 0x778f0f:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 778f0f: test edx, edx
        if (!R.zf) { pc = 0x778f1b; continue; } // 778f11: jne 0x778f1b
        pc = 0x778f13; continue;
      case 0x778f13:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 778f13: test ecx, ecx
        if (!R.zf) { pc = 0x778f4c; continue; } // 778f15: jne 0x778f4c
        pc = 0x778f17; continue;
      case 0x778f17:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 778f17: xor eax, eax
        R.esi = (R.pop()) | 0; // 778f19: pop esi
        return R.ret(0); // 778f1a: ret 
      case 0x778f1b:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 778f1b: test ecx, ecx
        if (!R.zf) { pc = 0x778f24; continue; } // 778f1d: jne 0x778f24
        pc = 0x778f1f; continue;
      case 0x778f1f:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 778f1f: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 778f22: pop esi
        return R.ret(0); // 778f23: ret 
      case 0x778f24:
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 778f24: cmp edx, ecx
        if (R.zf) { pc = 0x778f30; continue; } // 778f26: je 0x778f30
        pc = 0x778f28; continue;
      case 0x778f28:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 778f28: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 778f2a: mov edx, dword ptr [ecx]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 778f2c: sub eax, edx
        R.esi = (R.pop()) | 0; // 778f2e: pop esi
        return R.ret(0); // 778f2f: ret 
      case 0x778f30:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x5e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 778f30: mov al, byte ptr [eax + 0x5e]
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 778f33: test al, 4
        if (R.zf) { pc = 0x778f42; continue; } // 778f35: je 0x778f42
        pc = 0x778f37; continue;
      case 0x778f37:
        R.logic(R.m.u8(((R.esi + 0x5e) | 0) >>> 0) & 0x8, 8); // 778f37: test byte ptr [esi + 0x5e], 8
        if (R.zf) { pc = 0x778f42; continue; } // 778f3b: je 0x778f42
        pc = 0x778f3d; continue;
      case 0x778f3d:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 778f3d: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 778f40: pop esi
        return R.ret(0); // 778f41: ret 
      case 0x778f42:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 778f42: test al, 8
        if (R.zf) { pc = 0x778f17; continue; } // 778f44: je 0x778f17
        pc = 0x778f46; continue;
      case 0x778f46:
        R.logic(R.m.u8(((R.esi + 0x5e) | 0) >>> 0) & 0x4, 8); // 778f46: test byte ptr [esi + 0x5e], 4
        if (R.zf) { pc = 0x778f17; continue; } // 778f4a: je 0x778f17
        pc = 0x778f4c; continue;
      case 0x778f4c:
        R.eax = (0x1) | 0; // 778f4c: mov eax, 1
        R.esi = (R.pop()) | 0; // 778f51: pop esi
        return R.ret(0); // 778f52: ret 
      default: throw new Error(`f_778ef0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
