// 0x83a730 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 83b6e0=1tc, 83cb40=4tc, 844660=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_83a730(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x83a730;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x83a730:
        R.push((R.esi >>> 0)); // 83a730: push esi
        R.push((R.edi >>> 0)); // 83a731: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 83a732: mov edi, dword ptr [esp + 0xc]
        R.esi = ((R.ecx >>> 0)) | 0; // 83a736: mov esi, ecx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83a738: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esi + 0xdc) | 0) >>> 0)) | 0; // 83a73a: mov ecx, dword ptr [esi + 0xdc]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 83a740: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 83a743: add eax, ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 83a745: mov ecx, esi
        R.push((R.eax >>> 0)); // 83a747: push eax
        R.push((R.edi >>> 0)); // 83a748: push edi
        R.call(0x844660, { n: 2, thisEcx: true, calleeClean: true }); // 83a749: call 0x844660
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83a74e: mov eax, dword ptr [edi]
        R.push(0x0); // 83a750: push 0
        R.push(0x1); // 83a752: push 1
        R.push((R.edi >>> 0)); // 83a754: push edi
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 83a755: lea ecx, [eax + eax*8]
        R.eax = (R.m.u32(((R.esi + 0xdc) | 0) >>> 0)) | 0; // 83a758: mov eax, dword ptr [esi + 0xdc]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 83a75e: add ecx, eax
        R.push((R.ecx >>> 0)); // 83a760: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 83a761: mov ecx, esi
        R.call(0x83cb40, { n: 4, thisEcx: true, calleeClean: true }); // 83a763: call 0x83cb40
        R.push((R.edi >>> 0)); // 83a768: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 83a769: mov ecx, esi
        R.call(0x83b6e0, { n: 1, thisEcx: true, calleeClean: true }); // 83a76b: call 0x83b6e0
        R.edi = (R.pop()) | 0; // 83a770: pop edi
        R.esi = (R.pop()) | 0; // 83a771: pop esi
        return R.ret(1); // 83a772: ret 4
      default: throw new Error(`f_83a730: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
