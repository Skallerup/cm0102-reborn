// 0x448500 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 448490=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_448500(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x448500;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x448500:
        R.push((R.esi >>> 0)); // 448500: push esi
        R.push((R.edi >>> 0)); // 448501: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 448502: mov edi, dword ptr [esp + 0xc]
        R.esi = ((R.ecx >>> 0)) | 0; // 448506: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 448508: mov al, byte ptr [edi]
        R.edx = (((R.edi + 0x2) | 0)) | 0; // 44850a: lea edx, [edi + 2]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 44850d: mov byte ptr [esi], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44850f: mov cl, byte ptr [edi + 1]
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 448512: mov byte ptr [esi + 1], cl
        R.push((R.edx >>> 0)); // 448515: push edx
        R.ecx = (((R.esi + 0x2) | 0)) | 0; // 448516: lea ecx, [esi + 2]
        R.call(0x448490, { n: 1, thisEcx: true, calleeClean: true }); // 448519: call 0x448490
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 44851e: mov ax, word ptr [edi + 0x1a]
        R.edi = (R.pop()) | 0; // 448522: pop edi
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 448523: mov word ptr [esi + 0x1a], ax
        R.eax = ((R.esi >>> 0)) | 0; // 448527: mov eax, esi
        R.esi = (R.pop()) | 0; // 448529: pop esi
        return R.ret(1); // 44852a: ret 4
      default: throw new Error(`f_448500: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
