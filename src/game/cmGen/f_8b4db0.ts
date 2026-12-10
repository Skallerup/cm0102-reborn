// 0x8b4db0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 8b4b20=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8b4db0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8b4db0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8b4db0:
        R.push((R.ecx >>> 0)); // 8b4db0: push ecx
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 8b4db1: mov edx, dword ptr [esp + 8]
        R.eax = (((R.esp) | 0)) | 0; // 8b4db5: lea eax, [esp]
        R.push((R.esi >>> 0)); // 8b4db9: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8b4dba: xor esi, esi
        R.push((R.eax >>> 0)); // 8b4dbc: push eax
        R.push((R.edx >>> 0)); // 8b4dbd: push edx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 8b4dbe: mov dword ptr [esp + 0xc], esi
        R.call(0x8b4b20, { n: 2, thisEcx: true, calleeClean: true }); // 8b4dc2: call 0x8b4b20
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8b4dc7: xor ecx, ecx
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8b4dc9: cmp eax, esi
        if (R.cLE) { pc = 0x8b4de1; continue; } // 8b4dcb: jle 0x8b4de1
        pc = 0x8b4dcd; continue;
      case 0x8b4dcd:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8b4dcd: mov edx, dword ptr [esp + 4]
        R.edx = (R.add((R.edx >>> 0), 0x7, 32)) | 0; // 8b4dd1: add edx, 7
        pc = 0x8b4dd4; continue;
      case 0x8b4dd4:
        R.sub(R.m.u8(((R.edx) | 0) >>> 0), 0x32, 8); // 8b4dd4: cmp byte ptr [edx], 0x32
        if (!R.cLE) { pc = 0x8b4de8; continue; } // 8b4dd7: jg 0x8b4de8
        pc = 0x8b4dd9; continue;
      case 0x8b4dd9:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 8b4dd9: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0x8, 32)) | 0; // 8b4dda: add edx, 8
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8b4ddd: cmp ecx, eax
        if (R.cL) { pc = 0x8b4dd4; continue; } // 8b4ddf: jl 0x8b4dd4
        pc = 0x8b4de1; continue;
      case 0x8b4de1:
        R.eax = ((R.esi >>> 0)) | 0; // 8b4de1: mov eax, esi
        R.esi = (R.pop()) | 0; // 8b4de3: pop esi
        R.ecx = (R.pop()) | 0; // 8b4de4: pop ecx
        return R.ret(1); // 8b4de5: ret 4
      case 0x8b4de8:
        R.esi = (R.pop()) | 0; // 8b4de8: pop esi
        R.eax = (0x1) | 0; // 8b4de9: mov eax, 1
        R.ecx = (R.pop()) | 0; // 8b4dee: pop ecx
        return R.ret(1); // 8b4def: ret 4
      default: throw new Error(`f_8b4db0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
