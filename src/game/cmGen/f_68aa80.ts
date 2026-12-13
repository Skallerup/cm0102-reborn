// 0x68aa80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6a3770=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68aa80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68aa80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x68aa80:
        R.eax = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 68aa80: mov eax, dword ptr [0xb67a44]
        R.push((R.esi >>> 0)); // 68aa85: push esi
        R.push((R.edi >>> 0)); // 68aa86: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 68aa87: mov edi, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68aa89: test eax, eax
        if (R.zf) { pc = 0x68aac5; continue; } // 68aa8b: je 0x68aac5
        pc = 0x68aa8d; continue;
      case 0x68aa8d:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 68aa8d: xor esi, esi
        R.sub(R.m.u16(((R.edi + 0x3e) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 68aa8f: cmp word ptr [edi + 0x3e], si
        if (R.cLE) { pc = 0x68aac5; continue; } // 68aa93: jle 0x68aac5
        pc = 0x68aa95; continue;
      case 0x68aa95:
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68aa95: movsx eax, si
        R.push(0x1); // 68aa98: push 1
        R.ecx = (((R.eax * 8) | 0)) | 0; // 68aa9a: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 68aaa1: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 68aaa3: lea edx, [eax + ecx*4]
        R.ecx = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 68aaa6: mov ecx, dword ptr [edi + 0xb1]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 68aaac: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.eax + R.ecx) | 0) >>> 0)) | 0; // 68aaaf: mov edx, dword ptr [eax + ecx]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 68aab2: mov ecx, dword ptr [0xb67a44]
        R.push((R.edx >>> 0)); // 68aab8: push edx
        R.call(0x6a3770, { n: 2, thisEcx: true, calleeClean: true }); // 68aab9: call 0x6a3770
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 68aabe: inc esi
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.edi + 0x3e) | 0) >>> 0), 16); // 68aabf: cmp si, word ptr [edi + 0x3e]
        if (R.cL) { pc = 0x68aa95; continue; } // 68aac3: jl 0x68aa95
        pc = 0x68aac5; continue;
      case 0x68aac5:
        R.edi = (R.pop()) | 0; // 68aac5: pop edi
        R.esi = (R.pop()) | 0; // 68aac6: pop esi
        return R.ret(0); // 68aac7: ret 
      default: throw new Error(`f_68aa80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
