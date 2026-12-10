// 0x8cb940 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cb940(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cb940;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8cb940:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8cb940: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 8cb944: sub esp, 8
        R.eax = (R.add((R.eax >>> 0), 0x1d, 32)) | 0; // 8cb947: add eax, 0x1d
        R.push((R.esi >>> 0)); // 8cb94a: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8cb94b: mov esi, ecx
        R.ecx = (R.m.u32(((R.eax + -0x1d) | 0) >>> 0)) | 0; // 8cb94d: mov ecx, dword ptr [eax - 0x1d]
        R.push((R.eax >>> 0)); // 8cb950: push eax
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 8cb951: mov dword ptr [esi], ecx
        R.edx = (R.m.u32(((R.eax + -0x19) | 0) >>> 0)) | 0; // 8cb953: mov edx, dword ptr [eax - 0x19]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 8cb956: mov dword ptr [esi + 4], edx
        R.ecx = (R.m.u32(((R.eax + -0x15) | 0) >>> 0)) | 0; // 8cb959: mov ecx, dword ptr [eax - 0x15]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 8cb95c: mov dword ptr [esi + 8], ecx
        R.edx = (R.m.u32(((R.eax + -0x11) | 0) >>> 0)) | 0; // 8cb95f: mov edx, dword ptr [eax - 0x11]
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 8cb962: mov dword ptr [esi + 0xc], edx
        R.ecx = (R.m.u32(((R.eax + -0xd) | 0) >>> 0)) | 0; // 8cb965: mov ecx, dword ptr [eax - 0xd]
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 8cb968: mov dword ptr [esi + 0x10], ecx
        R.edx = (R.m.u32(((R.eax + -0x9) | 0) >>> 0)) | 0; // 8cb96b: mov edx, dword ptr [eax - 9]
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 8cb96e: mov dword ptr [esi + 0x14], edx
        R.ecx = (R.m.u32(((R.eax + -0x5) | 0) >>> 0)) | 0; // 8cb971: mov ecx, dword ptr [eax - 5]
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 8cb974: mov dword ptr [esi + 0x18], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cb977: mov dl, byte ptr [eax - 1]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 8cb97a: lea eax, [esp + 8]
        R.ecx = (((R.esi + 0x1d) | 0)) | 0; // 8cb97e: lea ecx, [esi + 0x1d]
        R.push((R.eax >>> 0)); // 8cb981: push eax
        R.m.w8(((R.esi + 0x1c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8cb982: mov byte ptr [esi + 0x1c], dl
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8cb985: call 0x417c10
        R.eax = ((R.esi >>> 0)) | 0; // 8cb98a: mov eax, esi
        R.esi = (R.pop()) | 0; // 8cb98c: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cb98d: add esp, 8
        return R.ret(1); // 8cb990: ret 4
      default: throw new Error(`f_8cb940: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
