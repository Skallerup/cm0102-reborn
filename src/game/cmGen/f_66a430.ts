// 0x66a430 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_66a430(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x66a430;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x66a430:
        R.eax = (R.m.u32(((R.ecx + 0xa) | 0) >>> 0)) | 0; // 66a430: mov eax, dword ptr [ecx + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66a433: test eax, eax
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 66a435: mov eax, dword ptr [esp + 4]
        if (R.zf) { pc = 0x66a448; continue; } // 66a439: je 0x66a448
        pc = 0x66a43b; continue;
      case 0x66a43b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66a43b: mov dl, byte ptr [eax + 0x38]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66a43e: mov al, byte ptr [ecx]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 66a440: cmp dl, al
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 66a442: setg al
        return R.ret(1); // 66a445: ret 4
      case 0x66a448:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66a448: mov dl, byte ptr [eax + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66a44b: mov al, byte ptr [ecx]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 66a44d: cmp dl, al
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 66a44f: setg al
        return R.ret(1); // 66a452: ret 4
      default: throw new Error(`f_66a430: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
