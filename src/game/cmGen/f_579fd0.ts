// 0x579fd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_579fd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x579fd0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x579fd0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 579fd0: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 579fd4: mov edx, dword ptr [0xae23b4]
        R.eax = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 579fda: mov eax, dword ptr [eax + 8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 579fdd: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 579fdf: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 579fe2: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 579fe5: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 579fe7: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4 + 0x53) | 0) >>> 0)) | 0; // 579fea: mov ecx, dword ptr [edx + ecx*4 + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 579fee: test ecx, ecx
        if (R.zf) { pc = 0x57a011; continue; } // 579ff0: je 0x57a011
        pc = 0x579ff2; continue;
      case 0x579ff2:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 579ff2: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 579ff4: mov edx, dword ptr [0x9cf2e4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 579ffa: cmp ecx, edx
        if (!R.zf) { pc = 0x57a011; continue; } // 579ffc: jne 0x57a011
        pc = 0x579ffe; continue;
      case 0x579ffe:
        R.edx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 579ffe: mov edx, dword ptr [0xde1f54]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 57a004: mov eax, dword ptr [eax]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 57a006: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.edx + 0x91c) | 0) >>> 0), 32)) | 0; // 57a009: add eax, dword ptr [edx + 0x91c]
        R.m.w8(((R.eax) | 0) >>> 0, R.incdec(R.m.u8(((R.eax) | 0) >>> 0), 1, 8)); // 57a00f: inc byte ptr [eax]
        pc = 0x57a011; continue;
      case 0x57a011:
        return R.ret(1); // 57a011: ret 4
      default: throw new Error(`f_579fd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
