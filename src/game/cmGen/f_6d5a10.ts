// 0x6d5a10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 714d30=0t, 7160f0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d5a10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d5a10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d5a10:
        R.push((R.ebx >>> 0)); // 6d5a10: push ebx
        R.push((R.esi >>> 0)); // 6d5a11: push esi
        R.push((R.edi >>> 0)); // 6d5a12: push edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6d5a13: mov edi, dword ptr [esp + 0x10]
        R.esi = ((R.ecx >>> 0)) | 0; // 6d5a17: mov esi, ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 6d5a19: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6d5a1b: call 0x714d30
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d5a20: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6d5a22: sbb eax, eax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6d5a24: inc eax
        R.ecx = ((R.eax >>> 0)) | 0; // 6d5a25: mov ecx, eax
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6d5a27: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d5a2e: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6d5a30: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d5a33: sub eax, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d5a35: xor bl, bl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d5a37: lea eax, [eax + eax*4]
        R.esi = (((R.esi + R.eax * 8 + 0x4796) | 0)) | 0; // 6d5a3a: lea esi, [esi + eax*8 + 0x4796]
        pc = 0x6d5a41; continue;
      case 0x6d5a41:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d5a41: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d5a44: test al, al
        if (R.cL) { pc = 0x6d5a53; continue; } // 6d5a46: jl 0x6d5a53
        pc = 0x6d5a48; continue;
      case 0x6d5a48:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d5a48: mov ecx, esi
        R.call(0x7160f0, { n: 0, thisEcx: true, calleeClean: false }); // 6d5a4a: call 0x7160f0
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6d5a4f: cmp eax, edi
        if (R.zf) { pc = 0x6d5a68; continue; } // 6d5a51: je 0x6d5a68
        pc = 0x6d5a53; continue;
      case 0x6d5a53:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d5a53: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6d5a55: add esi, 0x1be
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6d5a5b: cmp bl, 0x14
        if (R.cL) { pc = 0x6d5a41; continue; } // 6d5a5e: jl 0x6d5a41
        pc = 0x6d5a60; continue;
      case 0x6d5a60:
        R.edi = (R.pop()) | 0; // 6d5a60: pop edi
        R.esi = (R.pop()) | 0; // 6d5a61: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d5a62: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6d5a64: pop ebx
        return R.ret(1); // 6d5a65: ret 4
      case 0x6d5a68:
        R.eax = ((R.esi >>> 0)) | 0; // 6d5a68: mov eax, esi
        R.edi = (R.pop()) | 0; // 6d5a6a: pop edi
        R.esi = (R.pop()) | 0; // 6d5a6b: pop esi
        R.ebx = (R.pop()) | 0; // 6d5a6c: pop ebx
        return R.ret(1); // 6d5a6d: ret 4
      default: throw new Error(`f_6d5a10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
