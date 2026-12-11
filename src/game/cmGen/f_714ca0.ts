// 0x714ca0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_714ca0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x714ca0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x714ca0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714ca0: mov dl, byte ptr [ecx + 0x101]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 714ca6: xor al, al
        R.push((R.esi >>> 0)); // 714ca8: push esi
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 714ca9: test dl, dl
        R.push((R.edi >>> 0)); // 714cab: push edi
        if (R.cLE) { pc = 0x714cef; continue; } // 714cac: jle 0x714cef
        pc = 0x714cae; continue;
      case 0x714cae:
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 714cae: mov esi, dword ptr [esp + 0xc]
        pc = 0x714cb2; continue;
      case 0x714cb2:
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 714cb2: movsx edi, al
        R.sub(R.m.u32(((R.ecx + R.edi * 4 + 0x1ae) | 0) >>> 0), (R.esi >>> 0), 32); // 714cb5: cmp dword ptr [ecx + edi*4 + 0x1ae], esi
        if (R.zf) { pc = 0x714cc9; continue; } // 714cbc: je 0x714cc9
        pc = 0x714cbe; continue;
      case 0x714cbe:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 714cbe: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 714cc0: cmp al, dl
        if (R.cL) { pc = 0x714cb2; continue; } // 714cc2: jl 0x714cb2
        pc = 0x714cc4; continue;
      case 0x714cc4:
        R.edi = (R.pop()) | 0; // 714cc4: pop edi
        R.esi = (R.pop()) | 0; // 714cc5: pop esi
        return R.ret(1); // 714cc6: ret 4
      case 0x714cc9:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 714cc9: cmp al, 0xff
        if (R.zf) { pc = 0x714cef; continue; } // 714ccb: je 0x714cef
        pc = 0x714ccd; continue;
      case 0x714ccd:
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 714ccd: movsx edx, dl
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 714cd0: movsx eax, al
        R.edx = (R.m.u32(((R.ecx + R.edx * 4 + 0x1aa) | 0) >>> 0)) | 0; // 714cd3: mov edx, dword ptr [ecx + edx*4 + 0x1aa]
        R.m.w32(((R.ecx + R.eax * 4 + 0x1ae) | 0) >>> 0, (R.edx >>> 0)); // 714cda: mov dword ptr [ecx + eax*4 + 0x1ae], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714ce1: mov al, byte ptr [ecx + 0x101]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 714ce7: dec al
        R.m.w8(((R.ecx + 0x101) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 714ce9: mov byte ptr [ecx + 0x101], al
        pc = 0x714cef; continue;
      case 0x714cef:
        R.edi = (R.pop()) | 0; // 714cef: pop edi
        R.esi = (R.pop()) | 0; // 714cf0: pop esi
        return R.ret(1); // 714cf1: ret 4
      default: throw new Error(`f_714ca0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
