// 0x8cbf40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cbf40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cbf40;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8cbf40:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 8cbf40: sub esp, 8
        R.eax = (((R.esp) | 0)) | 0; // 8cbf43: lea eax, [esp]
        R.push((R.esi >>> 0)); // 8cbf47: push esi
        R.push((R.edi >>> 0)); // 8cbf48: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8cbf49: mov edi, dword ptr [esp + 0x14]
        R.esi = ((R.ecx >>> 0)) | 0; // 8cbf4d: mov esi, ecx
        R.push((R.edi >>> 0)); // 8cbf4f: push edi
        R.push((R.eax >>> 0)); // 8cbf50: push eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8cbf51: call 0x417c10
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8cbf56: mov ecx, dword ptr [edi + 8]
        R.eax = ((R.esi >>> 0)) | 0; // 8cbf59: mov eax, esi
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 8cbf5b: mov dword ptr [esi + 8], ecx
        R.edi = (R.pop()) | 0; // 8cbf5e: pop edi
        R.esi = (R.pop()) | 0; // 8cbf5f: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cbf60: add esp, 8
        return R.ret(1); // 8cbf63: ret 4
      default: throw new Error(`f_8cbf40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
