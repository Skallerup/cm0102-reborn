// 0x859dc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4b0700=1, 859e20=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_859dc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x859dc0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x859dc0:
        R.push((R.ebp >>> 0)); // 859dc0: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 859dc1: mov ebp, ecx
        R.push((R.edi >>> 0)); // 859dc3: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 859dc4: xor edi, edi
        R.m.w16(((R.ebp) | 0) >>> 0, 0x0); // 859dc6: mov word ptr [ebp], 0
        R.eax = (R.m.u32(((0xadadf8) | 0) >>> 0)) | 0; // 859dcc: mov eax, dword ptr [0xadadf8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859dd1: test eax, eax
        if (R.cLE) { pc = 0x859e11; continue; } // 859dd3: jle 0x859e11
        pc = 0x859dd5; continue;
      case 0x859dd5:
        R.push((R.esi >>> 0)); // 859dd5: push esi
        pc = 0x859dd6; continue;
      case 0x859dd6:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 859dd6: mov eax, dword ptr [0xadadfc]
        R.esi = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 859ddb: mov esi, dword ptr [eax + edi*4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 859dde: test esi, esi
        if (R.zf) { pc = 0x859e06; continue; } // 859de0: je 0x859e06
        pc = 0x859de2; continue;
      case 0x859de2:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 859de2: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 859de5: mov edx, dword ptr [ecx]
        R.push((R.edx >>> 0)); // 859de7: push edx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 859de8: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 859ded: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859df0: test eax, eax
        if (R.zf) { pc = 0x859e06; continue; } // 859df2: je 0x859e06
        pc = 0x859df4; continue;
      case 0x859df4:
        R.logic(R.m.u8(((R.esi + 0x52) | 0) >>> 0) & 0x2, 8); // 859df4: test byte ptr [esi + 0x52], 2
        if (R.zf) { pc = 0x859e06; continue; } // 859df8: je 0x859e06
        pc = 0x859dfa; continue;
      case 0x859dfa:
        R.push(0x0); // 859dfa: push 0
        R.push(0x1); // 859dfc: push 1
        R.push((R.esi >>> 0)); // 859dfe: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 859dff: mov ecx, ebp
        R.call(0x859e20, { n: 3, thisEcx: true, calleeClean: true }); // 859e01: call 0x859e20
        pc = 0x859e06; continue;
      case 0x859e06:
        R.eax = (R.m.u32(((0xadadf8) | 0) >>> 0)) | 0; // 859e06: mov eax, dword ptr [0xadadf8]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 859e0b: inc edi
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 859e0c: cmp edi, eax
        if (R.cL) { pc = 0x859dd6; continue; } // 859e0e: jl 0x859dd6
        pc = 0x859e10; continue;
      case 0x859e10:
        R.esi = (R.pop()) | 0; // 859e10: pop esi
        pc = 0x859e11; continue;
      case 0x859e11:
        R.edi = (R.pop()) | 0; // 859e11: pop edi
        R.ebp = (R.pop()) | 0; // 859e12: pop ebp
        return R.ret(0); // 859e13: ret 
      default: throw new Error(`f_859dc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
