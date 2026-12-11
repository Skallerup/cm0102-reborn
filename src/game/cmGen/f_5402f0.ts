// 0x5402f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5402f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5402f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5402f0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5402f0: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5402f4: mov ecx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 5402f8: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5402f9: xor esi, esi
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5402fb: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5402fd: mov ecx, dword ptr [ecx]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5402ff: xor edx, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 540301: test eax, eax
        if (!R.zf) { pc = 0x54030c; continue; } // 540303: jne 0x54030c
        pc = 0x540305; continue;
      case 0x540305:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 540305: test ecx, ecx
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 540307: setne al
        R.esi = (R.pop()) | 0; // 54030a: pop esi
        return R.ret(0); // 54030b: ret 
      case 0x54030c:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 54030c: test ecx, ecx
        if (!R.zf) { pc = 0x540315; continue; } // 54030e: jne 0x540315
        pc = 0x540310; continue;
      case 0x540310:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 540310: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 540313: pop esi
        return R.ret(0); // 540314: ret 
      case 0x540315:
        R.eax = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 540315: mov eax, dword ptr [eax + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 540318: test eax, eax
        if (R.zf) { pc = 0x540320; continue; } // 54031a: je 0x540320
        pc = 0x54031c; continue;
      case 0x54031c:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54031c: mov si, word ptr [eax + 0xb]
        pc = 0x540320; continue;
      case 0x540320:
        R.ecx = (R.m.u32(((R.ecx + 0x61) | 0) >>> 0)) | 0; // 540320: mov ecx, dword ptr [ecx + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 540323: test ecx, ecx
        if (R.zf) { pc = 0x54032b; continue; } // 540325: je 0x54032b
        pc = 0x540327; continue;
      case 0x540327:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 540327: mov dx, word ptr [ecx + 0xb]
        pc = 0x54032b; continue;
      case 0x54032b:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 54032b: movsx eax, dx
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 54032e: movsx edx, si
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 540331: sub eax, edx
        R.esi = (R.pop()) | 0; // 540333: pop esi
        return R.ret(0); // 540334: ret 
      default: throw new Error(`f_5402f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
