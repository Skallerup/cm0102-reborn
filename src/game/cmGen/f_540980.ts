// 0x540980 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_540980(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x540980;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x540980:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 540980: mov cl, byte ptr [esp + 8]
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 540984: mov eax, dword ptr [esp + 4]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x3, 8); // 540988: test cl, 3
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 54098b: mov dl, byte ptr [eax + 0x5e]
        if (R.zf) { pc = 0x54099c; continue; } // 54098e: je 0x54099c
        pc = 0x540990; continue;
      case 0x540990:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xc, 8)) & 0xff) << 0)) | 0; // 540990: and dl, 0xc
        R.m.w8(((R.eax + 0x5e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 540993: mov byte ptr [eax + 0x5e], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 540996: or dl, cl
        R.m.w8(((R.eax + 0x5e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 540998: mov byte ptr [eax + 0x5e], dl
        return R.ret(0); // 54099b: ret 
      case 0x54099c:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3, 8)) & 0xff) << 0)) | 0; // 54099c: and dl, 3
        R.m.w8(((R.eax + 0x5e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 54099f: mov byte ptr [eax + 0x5e], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5409a2: or dl, cl
        R.m.w8(((R.eax + 0x5e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5409a4: mov byte ptr [eax + 0x5e], dl
        return R.ret(0); // 5409a7: ret 
      default: throw new Error(`f_540980: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
