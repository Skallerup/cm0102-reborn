// 0x4484d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 448490=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4484d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4484d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4484d0:
        R.push((R.esi >>> 0)); // 4484d0: push esi
        R.push((R.edi >>> 0)); // 4484d1: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4484d2: mov edi, dword ptr [esp + 0xc]
        R.esi = ((R.ecx >>> 0)) | 0; // 4484d6: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4484d8: mov al, byte ptr [edi]
        R.ecx = (((R.edi + 0x1) | 0)) | 0; // 4484da: lea ecx, [edi + 1]
        R.push((R.ecx >>> 0)); // 4484dd: push ecx
        R.ecx = (((R.esi + 0x1) | 0)) | 0; // 4484de: lea ecx, [esi + 1]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4484e1: mov byte ptr [esi], al
        R.call(0x448490, { n: 1, thisEcx: true, calleeClean: true }); // 4484e3: call 0x448490
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x19) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4484e8: mov dx, word ptr [edi + 0x19]
        R.eax = ((R.esi >>> 0)) | 0; // 4484ec: mov eax, esi
        R.m.w16(((R.esi + 0x19) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4484ee: mov word ptr [esi + 0x19], dx
        R.edi = (R.pop()) | 0; // 4484f2: pop edi
        R.esi = (R.pop()) | 0; // 4484f3: pop esi
        return R.ret(1); // 4484f4: ret 4
      default: throw new Error(`f_4484d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
