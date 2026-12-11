// 0x8e84a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e84a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e84a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8e84a0:
        R.eax = ((R.ecx >>> 0)) | 0; // 8e84a0: mov eax, ecx
        R.push((R.esi >>> 0)); // 8e84a2: push esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e84a3: mov cl, byte ptr [esp + 8]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8e84a7: xor esi, esi
        R.m.w8(((R.eax + 0x9) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8e84a9: mov byte ptr [eax + 9], cl
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8e84ac: mov ecx, dword ptr [esp + 0xc]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 8e84b0: cmp ecx, -1
        R.m.w32(((R.eax) | 0) >>> 0, 0x970458); // 8e84b3: mov dword ptr [eax], 0x970458
        if (R.cLE) { pc = 0x8e84eb; continue; } // 8e84b9: jle 0x8e84eb
        pc = 0x8e84bb; continue;
      case 0x8e84bb:
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 8e84bb: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e84be: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8e84c1: add edx, ecx
        R.ecx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 8e84c3: mov ecx, dword ptr [0xae23a8]
        R.ecx = (((R.ecx + R.edx * 2) | 0)) | 0; // 8e84c9: lea ecx, [ecx + edx*2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8e84cc: mov dword ptr [eax + 0xa], ecx
        R.edx = (R.m.u32(((R.ecx + 0x71) | 0) >>> 0)) | 0; // 8e84cf: mov edx, dword ptr [ecx + 0x71]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 8e84d2: mov dword ptr [eax + 4], esi
        R.m.w32(((R.eax + 0x15) | 0) >>> 0, (R.esi >>> 0)); // 8e84d5: mov dword ptr [eax + 0x15], esi
        R.m.w32(((R.eax + 0xe) | 0) >>> 0, (R.edx >>> 0)); // 8e84d8: mov dword ptr [eax + 0xe], edx
        R.m.w8(((R.eax + 0x12) | 0) >>> 0, 0x1); // 8e84db: mov byte ptr [eax + 0x12], 1
        R.m.w8(((R.eax + 0x13) | 0) >>> 0, 0x32); // 8e84df: mov byte ptr [eax + 0x13], 0x32
        R.m.w8(((R.eax + 0x14) | 0) >>> 0, 0x1e); // 8e84e3: mov byte ptr [eax + 0x14], 0x1e
        R.esi = (R.pop()) | 0; // 8e84e7: pop esi
        return R.ret(5); // 8e84e8: ret 0x14
      case 0x8e84eb:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8e84eb: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.esi >>> 0)); // 8e84ef: mov dword ptr [eax + 0xa], esi
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 8e84f2: cmp edx, -1
        if (R.cLE) { pc = 0x8e8523; continue; } // 8e84f5: jle 0x8e8523
        pc = 0x8e84f7; continue;
      case 0x8e84f7:
        R.ecx = ((R.edx >>> 0)) | 0; // 8e84f7: mov ecx, edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 8e84f9: shl ecx, 5
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8e84fc: add ecx, edx
        R.edx = (R.m.u32(((0xae23a4) | 0) >>> 0)) | 0; // 8e84fe: mov edx, dword ptr [0xae23a4]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 8e8504: mov dword ptr [eax + 4], esi
        R.m.w32(((R.eax + 0x15) | 0) >>> 0, (R.esi >>> 0)); // 8e8507: mov dword ptr [eax + 0x15], esi
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 8e850a: lea ecx, [ecx + ecx*2]
        R.m.w8(((R.eax + 0x12) | 0) >>> 0, 0x2); // 8e850d: mov byte ptr [eax + 0x12], 2
        R.m.w8(((R.eax + 0x13) | 0) >>> 0, 0x32); // 8e8511: mov byte ptr [eax + 0x13], 0x32
        R.m.w8(((R.eax + 0x14) | 0) >>> 0, 0x1e); // 8e8515: mov byte ptr [eax + 0x14], 0x1e
        R.ecx = (((R.edx + R.ecx * 2) | 0)) | 0; // 8e8519: lea ecx, [edx + ecx*2]
        R.esi = (R.pop()) | 0; // 8e851c: pop esi
        R.m.w32(((R.eax + 0xe) | 0) >>> 0, (R.ecx >>> 0)); // 8e851d: mov dword ptr [eax + 0xe], ecx
        return R.ret(5); // 8e8520: ret 0x14
      case 0x8e8523:
        R.m.w32(((R.eax + 0xe) | 0) >>> 0, (R.esi >>> 0)); // 8e8523: mov dword ptr [eax + 0xe], esi
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 8e8526: mov dword ptr [eax + 4], esi
        R.m.w32(((R.eax + 0x15) | 0) >>> 0, (R.esi >>> 0)); // 8e8529: mov dword ptr [eax + 0x15], esi
        R.m.w8(((R.eax + 0x12) | 0) >>> 0, 0x4); // 8e852c: mov byte ptr [eax + 0x12], 4
        R.m.w8(((R.eax + 0x13) | 0) >>> 0, 0x32); // 8e8530: mov byte ptr [eax + 0x13], 0x32
        R.m.w8(((R.eax + 0x14) | 0) >>> 0, 0x1e); // 8e8534: mov byte ptr [eax + 0x14], 0x1e
        R.esi = (R.pop()) | 0; // 8e8538: pop esi
        return R.ret(5); // 8e8539: ret 0x14
      default: throw new Error(`f_8e84a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
