// 0x7672e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7672e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7672e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7672e0:
        R.push((R.ebx >>> 0)); // 7672e0: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xa1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7672e1: mov bl, byte ptr [ecx + 0xa1]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 7672e7: test bl, bl
        if (R.cLE) { pc = 0x76731d; continue; } // 7672e9: jle 0x76731d
        pc = 0x7672eb; continue;
      case 0x7672eb:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7672eb: mov dx, word ptr [esp + 8]
        R.eax = (((R.ecx + 0x26) | 0)) | 0; // 7672f0: lea eax, [ecx + 0x26]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 7672f3: cmp dx, word ptr [eax]
        if (R.zf) { pc = 0x76731d; continue; } // 7672f6: je 0x76731d
        pc = 0x7672f8; continue;
      case 0x7672f8:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7672f8: xor edx, edx
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 7672fa: test bl, bl
        if (R.cLE) { pc = 0x76731d; continue; } // 7672fc: jle 0x76731d
        pc = 0x7672fe; continue;
      case 0x7672fe:
        R.push((R.esi >>> 0)); // 7672fe: push esi
        R.push((R.edi >>> 0)); // 7672ff: push edi
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 767300: or esi, 0xffffffff
        pc = 0x767303; continue;
      case 0x767303:
        R.m.w16(((R.eax) | 0) >>> 0, R.incdec(R.m.u16(((R.eax) | 0) >>> 0), 1, 16)); // 767303: inc word ptr [eax]
        R.m.w32(((R.eax + -0x9) | 0) >>> 0, (R.esi >>> 0)); // 767306: mov dword ptr [eax - 9], esi
        R.m.w32(((R.eax + -0x5) | 0) >>> 0, (R.esi >>> 0)); // 767309: mov dword ptr [eax - 5], esi
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 76730c: inc edx
        R.edi = (((R.m.u8(((R.ecx + 0xa1) | 0) >>> 0)) << 24 >> 24)) | 0; // 76730d: movsx edi, byte ptr [ecx + 0xa1]
        R.eax = (R.add((R.eax >>> 0), 0xb, 32)) | 0; // 767314: add eax, 0xb
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 767317: cmp edx, edi
        if (R.cL) { pc = 0x767303; continue; } // 767319: jl 0x767303
        pc = 0x76731b; continue;
      case 0x76731b:
        R.edi = (R.pop()) | 0; // 76731b: pop edi
        R.esi = (R.pop()) | 0; // 76731c: pop esi
        pc = 0x76731d; continue;
      case 0x76731d:
        R.ebx = (R.pop()) | 0; // 76731d: pop ebx
        return R.ret(1); // 76731e: ret 4
      default: throw new Error(`f_7672e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
