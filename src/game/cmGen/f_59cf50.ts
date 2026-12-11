// 0x59cf50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 598370=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_59cf50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x59cf50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x59cf50:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 59cf50: mov eax, dword ptr [0xae235c]
        R.push((R.ebx >>> 0)); // 59cf55: push ebx
        R.push((R.esi >>> 0)); // 59cf56: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 59cf57: xor esi, esi
        R.push((R.edi >>> 0)); // 59cf59: push edi
        R.edi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 59cf5a: mov edi, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59cf5c: test eax, eax
        if (R.cLE) { pc = 0x59cf94; continue; } // 59cf5e: jle 0x59cf94
        pc = 0x59cf60; continue;
      case 0x59cf60:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 59cf60: xor ebx, ebx
        pc = 0x59cf62; continue;
      case 0x59cf62:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 59cf62: mov eax, dword ptr [0xae23b4]
        R.ecx = (((R.ebx + R.eax) | 0)) | 0; // 59cf67: lea ecx, [ebx + eax]
        R.push((R.ecx >>> 0)); // 59cf6a: push ecx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 59cf6b: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59cf70: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59cf73: test eax, eax
        if (!R.zf) { pc = 0x59cf94; continue; } // 59cf75: jne 0x59cf94
        pc = 0x59cf77; continue;
      case 0x59cf77:
        R.ecx = ((R.edi >>> 0)) | 0; // 59cf77: mov ecx, edi
        R.call(0x598370, { n: 0, thisEcx: true, calleeClean: false }); // 59cf79: call 0x598370
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 59cf7e: mov eax, dword ptr [0xae235c]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 59cf83: inc esi
        R.ebx = (R.add((R.ebx >>> 0), 0x245, 32)) | 0; // 59cf84: add ebx, 0x245
        R.edi = (R.add((R.edi >>> 0), 0x167, 32)) | 0; // 59cf8a: add edi, 0x167
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 59cf90: cmp esi, eax
        if (R.cL) { pc = 0x59cf62; continue; } // 59cf92: jl 0x59cf62
        pc = 0x59cf94; continue;
      case 0x59cf94:
        R.edi = (R.pop()) | 0; // 59cf94: pop edi
        R.esi = (R.pop()) | 0; // 59cf95: pop esi
        R.ebx = (R.pop()) | 0; // 59cf96: pop ebx
        return R.ret(0); // 59cf97: ret 
      default: throw new Error(`f_59cf50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
