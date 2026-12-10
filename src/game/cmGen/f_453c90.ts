// 0x453c90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a110=0t, 68d020=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_453c90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x453c90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x453c90:
        R.push(0xffffffff); // 453c90: push -1
        R.push(0x955778); // 453c92: push 0x955778
        R.eax = (0) | 0; // 453c97: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 453c9d: push eax
        /* fs */ // 453c9e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 453ca5: push ecx
        R.push((R.esi >>> 0)); // 453ca6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 453ca7: mov esi, ecx
        R.push((R.edi >>> 0)); // 453ca9: push edi
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 453caa: mov dword ptr [esp + 8], esi
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 453cae: call 0x54a110
        R.ecx = (((R.esi + 0x18) | 0)) | 0; // 453cb3: lea ecx, [esi + 0x18]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 453cb6: mov dword ptr [esp + 0x14], 0
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 453cbe: call 0x68d020
        R.ecx = (0xa) | 0; // 453cc3: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 453cc8: xor eax, eax
        R.edi = ((R.esi >>> 0)) | 0; // 453cca: mov edi, esi
        R.str('rep stosd'); // 453ccc: rep stosd dword ptr es:[edi], eax
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 453cce: mov ecx, dword ptr [esp + 0xc]
        R.str('stosw'); // 453cd2: stosw word ptr es:[edi], ax
        R.eax = ((R.esi >>> 0)) | 0; // 453cd4: mov eax, esi
        R.edi = (R.pop()) | 0; // 453cd6: pop edi
        R.esi = (R.pop()) | 0; // 453cd7: pop esi
        /* fs */ // 453cd8: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 453cdf: add esp, 0x10
        return R.ret(0); // 453ce2: ret 
      default: throw new Error(`f_453c90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
