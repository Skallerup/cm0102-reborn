// 0x4d0bd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4d0bd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4d0bd0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4d0bd0:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4d0bd0: mov edx, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 4d0bd4: push esi
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4d0bd5: mov eax, dword ptr [edx]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 4d0bd7: lea esi, [eax + eax*4]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 4d0bda: shl esi, 4
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 4d0bdd: sub esi, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4d0bdf: mov eax, dword ptr [0xae2d0c]
        R.eax = (R.m.u32(((R.esi + R.eax + 0x4) | 0) >>> 0)) | 0; // 4d0be4: mov eax, dword ptr [esi + eax + 4]
        R.esi = (R.pop()) | 0; // 4d0be8: pop esi
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4d0be9: cmp eax, -1
        if (R.zf) { pc = 0x4d0c14; continue; } // 4d0bec: je 0x4d0c14
        pc = 0x4d0bee; continue;
      case 0x4d0bee:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4d0bee: mov ecx, dword ptr [ecx]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d0bf0: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4d0bf3: shl eax, 4
        R.m.w32(((R.eax + R.ecx) | 0) >>> 0, 0xffffffff); // 4d0bf6: mov dword ptr [eax + ecx], 0xffffffff
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4d0bfd: mov eax, dword ptr [edx]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d0bff: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4d0c02: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d0c05: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4d0c07: mov eax, dword ptr [0xae2d0c]
        R.m.w32(((R.edx + R.eax + 0x4) | 0) >>> 0, 0xffffffff); // 4d0c0c: mov dword ptr [edx + eax + 4], 0xffffffff
        pc = 0x4d0c14; continue;
      case 0x4d0c14:
        return R.ret(1); // 4d0c14: ret 4
      default: throw new Error(`f_4d0bd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
