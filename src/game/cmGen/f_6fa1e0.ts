// 0x6fa1e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6fa1e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6fa1e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6fa1e0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa1e0: mov al, byte ptr [ecx + 0x27]
        R.push((R.esi >>> 0)); // 6fa1e3: push esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa1e4: test al, al
        R.eax = (((R.m.u8(((R.ecx + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fa1e6: movsx eax, byte ptr [ecx + 0x103]
        if (!R.zf) { pc = 0x6fa21a; continue; } // 6fa1ed: jne 0x6fa21a
        pc = 0x6fa1ef; continue;
      case 0x6fa1ef:
        R.eax = (R.sub((R.eax >>> 0), 0xb, 32)) | 0; // 6fa1ef: sub eax, 0xb
        R.edx = R.eax < 0 ? -1 : 0; // 6fa1f2: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fa1f3: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fa1f5: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fa1f7: movsx eax, al
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 6fa1fa: lea esi, [eax + eax*8]
        R.eax = (((R.m.u8(((R.ecx + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fa1fd: movsx eax, byte ptr [ecx + 0x102]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6fa204: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6fa207: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fa208: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fa20a: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fa20c: movsx eax, al
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 6fa20f: add esi, eax
        R.fpush(R.f32(((R.esi * 4 + 0xa15e44) | 0))); // 6fa211: fld dword ptr [esi*4 + 0xa15e44]
        R.esi = (R.pop()) | 0; // 6fa218: pop esi
        return R.ret(0); // 6fa219: ret 
      case 0x6fa21a:
        R.edx = R.eax < 0 ? -1 : 0; // 6fa21a: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fa21b: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fa21d: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fa21f: movsx eax, al
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 6fa222: lea esi, [eax + eax*8]
        R.eax = (((R.m.u8(((R.ecx + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fa225: movsx eax, byte ptr [ecx + 0x102]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6fa22c: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6fa22f: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fa230: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fa232: sub eax, edx
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fa234: movsx ecx, al
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6fa237: add esi, ecx
        R.fpush(R.f32(((R.esi * 4 + 0xa15e44) | 0))); // 6fa239: fld dword ptr [esi*4 + 0xa15e44]
        R.esi = (R.pop()) | 0; // 6fa240: pop esi
        return R.ret(0); // 6fa241: ret 
      default: throw new Error(`f_6fa1e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
