// 0x7751e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7751e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7751e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7751e0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7751e0: mov eax, dword ptr [esp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7751e4: test eax, eax
        if (R.zf) { pc = 0x775216; continue; } // 7751e6: je 0x775216
        pc = 0x7751e8; continue;
      case 0x7751e8:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7751e8: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 7751ea: mov ecx, dword ptr [ecx + 4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7751ed: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 7751f0: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7751f3: lea eax, [eax + eax*4]
        R.eax = (R.m.u32(((R.ecx + R.eax * 2 + 0x4) | 0) >>> 0)) | 0; // 7751f6: mov eax, dword ptr [ecx + eax*2 + 4]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7751fa: cmp eax, -1
        if (R.cLE) { pc = 0x775216; continue; } // 7751fd: jle 0x775216
        pc = 0x7751ff; continue;
      case 0x7751ff:
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7751ff: lea edx, [eax + eax*2]
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 775202: lea ecx, [eax + edx*4]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 775205: lea edx, [eax + ecx*4]
        R.ecx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 775208: mov ecx, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 77520e: add ecx, eax
        R.eax = (((R.ecx + R.edx * 2) | 0)) | 0; // 775210: lea eax, [ecx + edx*2]
        return R.ret(1); // 775213: ret 4
      case 0x775216:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 775216: xor eax, eax
        return R.ret(1); // 775218: ret 4
      default: throw new Error(`f_7751e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
