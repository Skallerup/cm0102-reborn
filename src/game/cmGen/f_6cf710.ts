// 0x6cf710 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cf710(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cf710;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cf710:
        R.edx = (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf710: movsx edx, byte ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 6cf715: push ebx
        R.eax = (((R.edx * 8) | 0)) | 0; // 6cf716: lea eax, [edx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cf71d: sub eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6cf71f: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cf722: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6cf724: mov edx, dword ptr [esp + 0xc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6cf728: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 8 + 0x4796) | 0)) | 0; // 6cf72b: lea eax, [ecx + eax*8 + 0x4796]
        R.ecx = (0x14) | 0; // 6cf732: mov ecx, 0x14
        R.eax = (R.add((R.eax >>> 0), 0x35, 32)) | 0; // 6cf737: add eax, 0x35
        pc = 0x6cf73a; continue;
      case 0x6cf73a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + -0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf73a: mov bl, byte ptr [eax - 0x1c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cf73d: test bl, bl
        if (R.cL) { pc = 0x6cf744; continue; } // 6cf73f: jl 0x6cf744
        pc = 0x6cf741; continue;
      case 0x6cf741:
        R.m.w16(((R.eax) | 0) >>> 0, R.add(R.m.u16(((R.eax) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 6cf741: add word ptr [eax], dx
        pc = 0x6cf744; continue;
      case 0x6cf744:
        R.eax = (R.add((R.eax >>> 0), 0x1be, 32)) | 0; // 6cf744: add eax, 0x1be
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6cf749: dec ecx
        if (!R.zf) { pc = 0x6cf73a; continue; } // 6cf74a: jne 0x6cf73a
        pc = 0x6cf74c; continue;
      case 0x6cf74c:
        R.ebx = (R.pop()) | 0; // 6cf74c: pop ebx
        return R.ret(2); // 6cf74d: ret 8
      default: throw new Error(`f_6cf710: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
