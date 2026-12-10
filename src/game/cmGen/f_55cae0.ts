// 0x55cae0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_55cae0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x55cae0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x55cae0:
        R.eax = (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) << 24 >> 24)) | 0; // 55cae0: movsx eax, byte ptr [esp + 8]
        R.push((R.esi >>> 0)); // 55cae5: push esi
        R.ecx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 55cae6: mov ecx, dword ptr [ecx + 0x14]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 55cae9: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 55caec: mov eax, dword ptr [esp + 8]
        R.esi = (((R.eax * 8) | 0)) | 0; // 55caf0: lea esi, [eax*8]
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 55caf7: sub esi, eax
        R.eax = (((R.eax + R.esi * 4) | 0)) | 0; // 55caf9: lea eax, [eax + esi*4]
        R.esi = (R.pop()) | 0; // 55cafc: pop esi
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 55cafd: add edx, eax
        R.eax = (((R.edx + R.ecx) | 0)) | 0; // 55caff: lea eax, [edx + ecx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55cb02: mov cl, byte ptr [esp + 0xc]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55cb06: mov dl, byte ptr [eax]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 55cb08: cmp dl, cl
        if (!R.zf) { pc = 0x55cb12; continue; } // 55cb0a: jne 0x55cb12
        pc = 0x55cb0c; continue;
      case 0x55cb0c:
        R.eax = (R.m.u32(((R.eax + 0x1) | 0) >>> 0)) | 0; // 55cb0c: mov eax, dword ptr [eax + 1]
        return R.ret(3); // 55cb0f: ret 0xc
      case 0x55cb12:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 55cb12: or eax, 0xffffffff
        return R.ret(3); // 55cb15: ret 0xc
      default: throw new Error(`f_55cae0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
