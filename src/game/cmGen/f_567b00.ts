// 0x567b00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_567b00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x567b00;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x567b00:
        R.logic(R.m.u8(((R.ecx + 0xc) | 0) >>> 0) & 0x8, 8); // 567b00: test byte ptr [ecx + 0xc], 8
        if (R.zf) { pc = 0x567b34; continue; } // 567b04: je 0x567b34
        pc = 0x567b06; continue;
      case 0x567b06:
        R.edx = (R.m.u32(((R.ecx + 0x54) | 0) >>> 0)) | 0; // 567b06: mov edx, dword ptr [ecx + 0x54]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 567b09: test edx, edx
        if (R.zf) { pc = 0x567b34; continue; } // 567b0b: je 0x567b34
        pc = 0x567b0d; continue;
      case 0x567b0d:
        R.push((R.esi >>> 0)); // 567b0d: push esi
        R.push((R.edi >>> 0)); // 567b0e: push edi
        R.edi = (((R.ecx + 0x80) | 0)) | 0; // 567b0f: lea edi, [ecx + 0x80]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 567b15: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 567b18: xor eax, eax
        R.str('repne scasb'); // 567b1a: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 567b1c: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 567b1e: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 567b20: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 567b22: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 567b24: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 567b26: shr ecx, 2
        R.str('rep movsd'); // 567b29: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 567b2b: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 567b2d: and ecx, 3
        R.str('rep movsb'); // 567b30: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 567b32: pop edi
        R.esi = (R.pop()) | 0; // 567b33: pop esi
        pc = 0x567b34; continue;
      case 0x567b34:
        return R.ret(0); // 567b34: ret 
      default: throw new Error(`f_567b00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
