// 0x844740 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_844740(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x844740;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x844740:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 844740: mov edx, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 844744: push esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 844745: test edx, edx
        if (!R.zf) { pc = 0x84474e; continue; } // 844747: jne 0x84474e
        pc = 0x844749; continue;
      case 0x844749:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 844749: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 84474c: pop esi
        return R.ret(0); // 84474d: ret 
      case 0x84474e:
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 84474e: mov esi, dword ptr [esp + 0xc]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 844752: test esi, esi
        if (!R.zf) { pc = 0x84475d; continue; } // 844754: jne 0x84475d
        pc = 0x844756; continue;
      case 0x844756:
        R.eax = (0x1) | 0; // 844756: mov eax, 1
        R.esi = (R.pop()) | 0; // 84475b: pop esi
        return R.ret(0); // 84475c: ret 
      case 0x84475d:
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 84475d: mov eax, dword ptr [edx + 4]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 844760: mov ecx, dword ptr [esi + 4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 844763: cmp eax, ecx
        if (!R.zf) { pc = 0x844779; continue; } // 844765: jne 0x844779
        pc = 0x844767; continue;
      case 0x844767:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 844767: mov eax, dword ptr [edx]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 844769: cmp eax, -1
        if (R.zf) { pc = 0x844775; continue; } // 84476c: je 0x844775
        pc = 0x84476e; continue;
      case 0x84476e:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 84476e: mov ecx, dword ptr [esi]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 844770: cmp ecx, -1
        if (!R.zf) { pc = 0x844779; continue; } // 844773: jne 0x844779
        pc = 0x844775; continue;
      case 0x844775:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 844775: xor eax, eax
        R.esi = (R.pop()) | 0; // 844777: pop esi
        return R.ret(0); // 844778: ret 
      case 0x844779:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 844779: sub eax, ecx
        R.esi = (R.pop()) | 0; // 84477b: pop esi
        return R.ret(0); // 84477c: ret 
      default: throw new Error(`f_844740: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
