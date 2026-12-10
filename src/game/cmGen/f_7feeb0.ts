// 0x7feeb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7feeb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7feeb0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7feeb0:
        R.eax = (((R.m.u16(((R.ecx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7feeb0: movsx eax, word ptr [ecx + 0x382a]
        R.push((R.edi >>> 0)); // 7feeb7: push edi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7feeb8: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7feebb: shl eax, 8
        R.ecx = (R.m.u32(((R.eax + R.ecx + 0x7e2) | 0) >>> 0)) | 0; // 7feebe: mov ecx, dword ptr [eax + ecx + 0x7e2]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7feec5: test ecx, ecx
        if (R.zf) { pc = 0x7fef01; continue; } // 7feec7: je 0x7fef01
        pc = 0x7feec9; continue;
      case 0x7feec9:
        R.edi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 7feec9: mov edi, dword ptr [esp + 8]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7feecd: test edi, edi
        if (R.zf) { pc = 0x7feefa; continue; } // 7feecf: je 0x7feefa
        pc = 0x7feed1; continue;
      case 0x7feed1:
        R.edx = (((R.ecx + 0x1fc) | 0)) | 0; // 7feed1: lea edx, [ecx + 0x1fc]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7feed7: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7feeda: xor eax, eax
        R.push((R.esi >>> 0)); // 7feedc: push esi
        R.str('repne scasb'); // 7feedd: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7feedf: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7feee1: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 7feee3: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 7feee5: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 7feee7: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7feee9: shr ecx, 2
        R.str('rep movsd'); // 7feeec: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 7feeee: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 7feef0: and ecx, 3
        R.str('rep movsb'); // 7feef3: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.esi = (R.pop()) | 0; // 7feef5: pop esi
        R.edi = (R.pop()) | 0; // 7feef6: pop edi
        return R.ret(1); // 7feef7: ret 4
      case 0x7feefa:
        R.m.w8(((R.ecx + 0x1fc) | 0) >>> 0, 0x0); // 7feefa: mov byte ptr [ecx + 0x1fc], 0
        pc = 0x7fef01; continue;
      case 0x7fef01:
        R.edi = (R.pop()) | 0; // 7fef01: pop edi
        return R.ret(1); // 7fef02: ret 4
      default: throw new Error(`f_7feeb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
