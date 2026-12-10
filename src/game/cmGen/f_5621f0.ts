// 0x5621f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5621f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5621f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5621f0:
        R.eax = (R.m.u32(((0xad9c58) | 0) >>> 0)) | 0; // 5621f0: mov eax, dword ptr [0xad9c58]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5621f5: xor edx, edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5621f7: cmp eax, edx
        if (R.zf) { pc = 0x56228a; continue; } // 5621f9: je 0x56228a
        pc = 0x5621ff; continue;
      case 0x5621ff:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5621ff: mov ecx, dword ptr [esp + 8]
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x1); // 562203: mov dword ptr [0xb67a34], 1
        R.m.w32(((0xb67a3c) | 0) >>> 0, (R.ecx >>> 0)); // 56220d: mov dword ptr [0xb67a3c], ecx
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 562213: mov ecx, dword ptr [esp + 4]
        R.sub((R.ecx >>> 0), 0x3, 32); // 562217: cmp ecx, 3
        if (!R.cBE) { pc = 0x56227e; continue; } // 56221a: ja 0x56227e
        pc = 0x56221c; continue;
      case 0x56221c:
        pc = [0x562238, 0x562223, 0x562250, 0x562268][R.ecx >>> 0]; continue; // 56221c: jmp dword ptr [ecx*4 + 0x562290]
      case 0x562223:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 562223: mov edx, dword ptr [eax]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 562225: inc edx
        R.m.w32(((0xb67a20) | 0) >>> 0, (R.edx >>> 0)); // 562226: mov dword ptr [0xb67a20], edx
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 56222c: mov eax, dword ptr [eax + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 56222f: inc eax
        R.m.w32(((0xb67a14) | 0) >>> 0, (R.eax >>> 0)); // 562230: mov dword ptr [0xb67a14], eax
        return R.ret(2); // 562235: ret 8
      case 0x562238:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 562238: mov ecx, dword ptr [eax]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 56223a: inc ecx
        R.m.w32(((0xb67a20) | 0) >>> 0, (R.ecx >>> 0)); // 56223b: mov dword ptr [0xb67a20], ecx
        R.edx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 562241: mov edx, dword ptr [eax + 0x14]
        R.edx = (R.add((R.edx >>> 0), 0x2, 32)) | 0; // 562244: add edx, 2
        R.m.w32(((0xb67a14) | 0) >>> 0, (R.edx >>> 0)); // 562247: mov dword ptr [0xb67a14], edx
        return R.ret(2); // 56224d: ret 8
      case 0x562250:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 562250: mov ecx, dword ptr [eax]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 562252: inc ecx
        R.m.w32(((0xb67a20) | 0) >>> 0, (R.ecx >>> 0)); // 562253: mov dword ptr [0xb67a20], ecx
        R.edx = (R.m.u32(((R.eax + 0x28) | 0) >>> 0)) | 0; // 562259: mov edx, dword ptr [eax + 0x28]
        R.edx = (R.add((R.edx >>> 0), 0x2, 32)) | 0; // 56225c: add edx, 2
        R.m.w32(((0xb67a14) | 0) >>> 0, (R.edx >>> 0)); // 56225f: mov dword ptr [0xb67a14], edx
        return R.ret(2); // 562265: ret 8
      case 0x562268:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 562268: mov ecx, dword ptr [eax]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 56226a: inc ecx
        R.m.w32(((0xb67a20) | 0) >>> 0, (R.ecx >>> 0)); // 56226b: mov dword ptr [0xb67a20], ecx
        R.edx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 562271: mov edx, dword ptr [eax + 0x10]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 562274: inc edx
        R.m.w32(((0xb67a14) | 0) >>> 0, (R.edx >>> 0)); // 562275: mov dword ptr [0xb67a14], edx
        return R.ret(2); // 56227b: ret 8
      case 0x56227e:
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edx >>> 0)); // 56227e: mov dword ptr [0xb67a34], edx
        R.m.w32(((0xb67a3c) | 0) >>> 0, (R.edx >>> 0)); // 562284: mov dword ptr [0xb67a3c], edx
        pc = 0x56228a; continue;
      case 0x56228a:
        return R.ret(2); // 56228a: ret 8
      default: throw new Error(`f_5621f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
