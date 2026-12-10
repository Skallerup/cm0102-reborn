// 0x6619e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6619e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6619e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x6619e0:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 6619e0: mov edx, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 6619e4: push edi
        R.ecx = (0xa) | 0; // 6619e5: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 6619ea: or eax, 0xffffffff
        R.edi = ((R.edx >>> 0)) | 0; // 6619ed: mov edi, edx
        R.str('rep stosd'); // 6619ef: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 6619f1: stosw word ptr es:[edi], ax
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 6619f3: mov eax, dword ptr [esp + 8]
        R.edi = (R.pop()) | 0; // 6619f7: pop edi
        R.ecx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6619f8: mov ecx, dword ptr [eax + 0x14]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6619fb: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((0x9cf574) | 0) >>> 0)) | 0; // 6619fd: mov ecx, dword ptr [0x9cf574]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 661a03: cmp eax, ecx
        if (R.zf) { pc = 0x661a1a; continue; } // 661a05: je 0x661a1a
        pc = 0x661a07; continue;
      case 0x661a07:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf570) | 0) >>> 0), 32); // 661a07: cmp eax, dword ptr [0x9cf570]
        if (R.zf) { pc = 0x661a1a; continue; } // 661a0d: je 0x661a1a
        pc = 0x661a0f; continue;
      case 0x661a0f:
        R.m.w8(((R.edx + 0x6) | 0) >>> 0, 0x15); // 661a0f: mov byte ptr [edx + 6], 0x15
        R.m.w8(((R.edx + 0x8) | 0) >>> 0, 0x5); // 661a13: mov byte ptr [edx + 8], 5
        return R.ret(2); // 661a17: ret 8
      case 0x661a1a:
        R.m.w8(((R.edx + 0x6) | 0) >>> 0, 0x15); // 661a1a: mov byte ptr [edx + 6], 0x15
        R.m.w8(((R.edx + 0x8) | 0) >>> 0, 0x4); // 661a1e: mov byte ptr [edx + 8], 4
        return R.ret(2); // 661a22: ret 8
      default: throw new Error(`f_6619e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
