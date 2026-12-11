// 0x685cf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_685cf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x685cf0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x685cf0:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 685cf0: mov edx, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 685cf4: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 685cf5: mov esi, dword ptr [esp + 0xc]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 685cf9: mov ax, word ptr [edx + 2]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 685cfd: mov cx, word ptr [esi + 2]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 685d01: cmp ax, cx
        if (!R.cf) { pc = 0x685d0b; continue; } // 685d04: jae 0x685d0b
        pc = 0x685d06; continue;
      case 0x685d06:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 685d06: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 685d09: pop esi
        return R.ret(0); // 685d0a: ret 
      case 0x685d0b:
        if (R.cBE) { pc = 0x685d14; continue; } // 685d0b: jbe 0x685d14
        pc = 0x685d0d; continue;
      case 0x685d0d:
        R.eax = (0x1) | 0; // 685d0d: mov eax, 1
        R.esi = (R.pop()) | 0; // 685d12: pop esi
        return R.ret(0); // 685d13: ret 
      case 0x685d14:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 685d14: mov ax, word ptr [edx]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 685d17: mov cx, word ptr [esi]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 685d1a: cmp ax, cx
        if (!R.cL) { pc = 0x685d24; continue; } // 685d1d: jge 0x685d24
        pc = 0x685d1f; continue;
      case 0x685d1f:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 685d1f: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 685d22: pop esi
        return R.ret(0); // 685d23: ret 
      case 0x685d24:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 685d24: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 685d26: cmp ax, cx
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 685d29: setg dl
        R.eax = ((R.edx >>> 0)) | 0; // 685d2c: mov eax, edx
        R.esi = (R.pop()) | 0; // 685d2e: pop esi
        return R.ret(0); // 685d2f: ret 
      default: throw new Error(`f_685cf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
