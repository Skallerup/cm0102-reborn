// 0x76d810 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76d810(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76d810;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x76d810:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76d810: mov al, byte ptr [esp + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76d814: test al, al
        if (!R.zf) { pc = 0x76d827; continue; } // 76d816: jne 0x76d827
        pc = 0x76d818; continue;
      case 0x76d818:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 76d818: mov eax, dword ptr [esp + 8]
        R.sub(R.m.u16(((R.eax) | 0) >>> 0), 0x64, 16); // 76d81c: cmp word ptr [eax], 0x64
        if (!R.cL) { pc = 0x76d836; continue; } // 76d820: jge 0x76d836
        pc = 0x76d822; continue;
      case 0x76d822:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76d822: xor al, al
        return R.ret(3); // 76d824: ret 0xc
      case 0x76d827:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 76d827: mov ecx, dword ptr [esp + 8]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), 0x32, 16); // 76d82b: cmp word ptr [ecx], 0x32
        if (!R.cL) { pc = 0x76d836; continue; } // 76d82f: jge 0x76d836
        pc = 0x76d831; continue;
      case 0x76d831:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76d831: xor al, al
        return R.ret(3); // 76d833: ret 0xc
      case 0x76d836:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 76d836: mov edx, dword ptr [esp + 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 76d83a: mov cl, 0xf
        R.eax = (R.m.u32(((R.edx + 0x61) | 0) >>> 0)) | 0; // 76d83c: mov eax, dword ptr [edx + 0x61]
        R.sub(R.m.u8(((R.eax + 0xf) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 76d83f: cmp byte ptr [eax + 0xf], cl
        if (R.cL) { pc = 0x76d849; continue; } // 76d842: jl 0x76d849
        pc = 0x76d844; continue;
      case 0x76d844:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76d844: xor al, al
        return R.ret(3); // 76d846: ret 0xc
      case 0x76d849:
        R.sub(R.m.u8(((R.eax + 0x10) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 76d849: cmp byte ptr [eax + 0x10], cl
        if (!R.cL) { pc = 0x76d86c; continue; } // 76d84c: jge 0x76d86c
        pc = 0x76d84e; continue;
      case 0x76d84e:
        R.sub(R.m.u8(((R.eax + 0x11) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 76d84e: cmp byte ptr [eax + 0x11], cl
        if (!R.cL) { pc = 0x76d86c; continue; } // 76d851: jge 0x76d86c
        pc = 0x76d853; continue;
      case 0x76d853:
        R.sub(R.m.u8(((R.eax + 0x12) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 76d853: cmp byte ptr [eax + 0x12], cl
        if (!R.cL) { pc = 0x76d867; continue; } // 76d856: jge 0x76d867
        pc = 0x76d858; continue;
      case 0x76d858:
        R.sub(R.m.u8(((R.eax + 0x13) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 76d858: cmp byte ptr [eax + 0x13], cl
        if (!R.cL) { pc = 0x76d867; continue; } // 76d85b: jge 0x76d867
        pc = 0x76d85d; continue;
      case 0x76d85d:
        R.sub(R.m.u8(((R.eax + 0x14) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 76d85d: cmp byte ptr [eax + 0x14], cl
        if (!R.cL) { pc = 0x76d867; continue; } // 76d860: jge 0x76d867
        pc = 0x76d862; continue;
      case 0x76d862:
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 76d862: mov al, 3
        return R.ret(3); // 76d864: ret 0xc
      case 0x76d867:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 76d867: mov al, 2
        return R.ret(3); // 76d869: ret 0xc
      case 0x76d86c:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 76d86c: mov al, 1
        return R.ret(3); // 76d86e: ret 0xc
      default: throw new Error(`f_76d810: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
