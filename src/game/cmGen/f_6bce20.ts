// 0x6bce20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6f4600=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6bce20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6bce20;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6bce20:
        R.push((R.esi >>> 0)); // 6bce20: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6bce21: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 6bce23: mov ecx, dword ptr [esp + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6bce27: test ecx, ecx
        if (R.zf) { pc = 0x6bce79; continue; } // 6bce29: je 0x6bce79
        pc = 0x6bce2b; continue;
      case 0x6bce2b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bce2b: mov al, byte ptr [ecx + 0x102]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bce31: mov dl, byte ptr [esp + 0xc]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6bce35: cmp al, dl
        if (!R.zf) { pc = 0x6bce47; continue; } // 6bce37: jne 0x6bce47
        pc = 0x6bce39; continue;
      case 0x6bce39:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bce39: mov dl, byte ptr [ecx + 0x103]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bce3f: mov al, byte ptr [esp + 0x10]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6bce43: cmp dl, al
        if (R.zf) { pc = 0x6bce79; continue; } // 6bce45: je 0x6bce79
        pc = 0x6bce47; continue;
      case 0x6bce47:
        R.sub(R.m.u8(((R.ecx + 0x2b) | 0) >>> 0), 0x2, 8); // 6bce47: cmp byte ptr [ecx + 0x2b], 2
        if (!R.cL) { pc = 0x6bce79; continue; } // 6bce4b: jge 0x6bce79
        pc = 0x6bce4d; continue;
      case 0x6bce4d:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esi + 0xf582) | 0) >>> 0), 32); // 6bce4d: cmp ecx, dword ptr [esi + 0xf582]
        if (R.zf) { pc = 0x6bce79; continue; } // 6bce53: je 0x6bce79
        pc = 0x6bce55; continue;
      case 0x6bce55:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esi + 0xf57a) | 0) >>> 0), 32); // 6bce55: cmp ecx, dword ptr [esi + 0xf57a]
        if (R.zf) { pc = 0x6bce79; continue; } // 6bce5b: je 0x6bce79
        pc = 0x6bce5d; continue;
      case 0x6bce5d:
        R.call(0x6f4600, { n: 0, thisEcx: true, calleeClean: false }); // 6bce5d: call 0x6f4600
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bce62: test al, al
        if (R.zf) { pc = 0x6bce79; continue; } // 6bce64: je 0x6bce79
        pc = 0x6bce66; continue;
      case 0x6bce66:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bce66: mov al, byte ptr [esi + 0x8eb2]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bce6c: test al, al
        if (!R.zf) { pc = 0x6bce79; continue; } // 6bce6e: jne 0x6bce79
        pc = 0x6bce70; continue;
      case 0x6bce70:
        R.eax = (0x1) | 0; // 6bce70: mov eax, 1
        R.esi = (R.pop()) | 0; // 6bce75: pop esi
        return R.ret(3); // 6bce76: ret 0xc
      case 0x6bce79:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6bce79: xor eax, eax
        R.esi = (R.pop()) | 0; // 6bce7b: pop esi
        return R.ret(3); // 6bce7c: ret 0xc
      default: throw new Error(`f_6bce20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
