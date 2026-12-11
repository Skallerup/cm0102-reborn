// 0x6cb6c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cb6c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cb6c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cb6c0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb6c0: mov al, byte ptr [esp + 0xc]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb6c4: mov dl, byte ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 6cb6c8: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb6c9: mov bl, byte ptr [esp + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cb6cd: sub al, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb6cf: mov dl, byte ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cb6d3: sub dl, bl
        R.ebx = (R.pop()) | 0; // 6cb6d5: pop ebx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cb6d6: test al, al
        if (!R.zf) { pc = 0x6cb6e8; continue; } // 6cb6d8: jne 0x6cb6e8
        pc = 0x6cb6da; continue;
      case 0x6cb6da:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cb6da: test dl, dl
        if (!R.zf) { pc = 0x6cb6e8; continue; } // 6cb6dc: jne 0x6cb6e8
        pc = 0x6cb6de; continue;
      case 0x6cb6de:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x8ed8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6cb6de: mov ax, word ptr [ecx + 0x8ed8]
        return R.ret(4); // 6cb6e5: ret 0x10
      case 0x6cb6e8:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cb6e8: movsx eax, al
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cb6eb: movsx ecx, dl
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6cb6ee: lea eax, [eax + eax*2]
        R.edx = (((R.ecx + R.eax * 8) | 0)) | 0; // 6cb6f1: lea edx, [ecx + eax*8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx * 2 + 0xb67c30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6cb6f4: mov ax, word ptr [edx*2 + 0xb67c30]
        return R.ret(4); // 6cb6fc: ret 0x10
      default: throw new Error(`f_6cb6c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
