// 0x451570 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 448110=1tc, 448490=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_451570(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x451570;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x451570:
        R.push((R.esi >>> 0)); // 451570: push esi
        R.push((R.edi >>> 0)); // 451571: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 451572: mov edi, dword ptr [esp + 0xc]
        R.esi = ((R.ecx >>> 0)) | 0; // 451576: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 451578: mov al, byte ptr [edi]
        R.ecx = (((R.edi + 0x1) | 0)) | 0; // 45157a: lea ecx, [edi + 1]
        R.push((R.ecx >>> 0)); // 45157d: push ecx
        R.ecx = (((R.esi + 0x1) | 0)) | 0; // 45157e: lea ecx, [esi + 1]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 451581: mov byte ptr [esi], al
        R.call(0x448490, { n: 1, thisEcx: true, calleeClean: true }); // 451583: call 0x448490
        R.edi = (R.add((R.edi >>> 0), 0x19, 32)) | 0; // 451588: add edi, 0x19
        R.ecx = (((R.esi + 0x19) | 0)) | 0; // 45158b: lea ecx, [esi + 0x19]
        R.push((R.edi >>> 0)); // 45158e: push edi
        R.call(0x448110, { n: 1, thisEcx: true, calleeClean: true }); // 45158f: call 0x448110
        R.eax = ((R.esi >>> 0)) | 0; // 451594: mov eax, esi
        R.edi = (R.pop()) | 0; // 451596: pop edi
        R.esi = (R.pop()) | 0; // 451597: pop esi
        return R.ret(1); // 451598: ret 4
      default: throw new Error(`f_451570: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
