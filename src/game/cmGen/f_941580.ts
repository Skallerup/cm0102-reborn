// 0x941580 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_941580(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x941580;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x941580:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 941580: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 941584: mov edx, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 941587: mov ecx, dword ptr [eax]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 941589: add ecx, edx
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 94158b: add edx, 4
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 94158e: mov dword ptr [eax + 4], edx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 941591: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 941593: mov al, byte ptr [ecx]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 941595: inc ecx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 941596: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 941598: mov dl, byte ptr [ecx]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 94159a: shl eax, 8
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 94159d: or eax, edx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 94159f: inc ecx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 9415a0: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9415a2: mov dl, byte ptr [ecx]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 9415a4: shl eax, 8
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 9415a7: or eax, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 9415a9: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9415ab: mov dl, byte ptr [ecx + 1]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 9415ae: shl eax, 8
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 9415b1: or eax, edx
        return R.ret(0); // 9415b3: ret 
      default: throw new Error(`f_941580: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
