// 0x448550 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_448550(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x448550;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x448550:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 448550: sub esp, 8
        R.push((R.esi >>> 0)); // 448553: push esi
        R.push((R.edi >>> 0)); // 448554: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 448555: mov edi, dword ptr [esp + 0x14]
        R.esi = ((R.ecx >>> 0)) | 0; // 448559: mov esi, ecx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 44855b: mov eax, dword ptr [edi]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 44855d: mov dword ptr [esi], eax
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 44855f: mov ecx, dword ptr [edi + 4]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 448562: mov dword ptr [esi + 4], ecx
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 448565: mov edx, dword ptr [edi + 8]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 448568: mov dword ptr [esi + 8], edx
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 44856b: mov eax, dword ptr [edi + 0xc]
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 44856e: mov dword ptr [esi + 0xc], eax
        R.ecx = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 448571: mov ecx, dword ptr [edi + 0x10]
        R.edx = (((R.edi + 0x14) | 0)) | 0; // 448574: lea edx, [edi + 0x14]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 448577: lea eax, [esp + 8]
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 44857b: mov dword ptr [esi + 0x10], ecx
        R.push((R.edx >>> 0)); // 44857e: push edx
        R.push((R.eax >>> 0)); // 44857f: push eax
        R.ecx = (((R.esi + 0x14) | 0)) | 0; // 448580: lea ecx, [esi + 0x14]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 448583: call 0x417c10
        R.ecx = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 448588: mov ecx, dword ptr [edi + 0x1c]
        R.edx = (((R.edi + 0x20) | 0)) | 0; // 44858b: lea edx, [edi + 0x20]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 44858e: lea eax, [esp + 8]
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 448592: mov dword ptr [esi + 0x1c], ecx
        R.push((R.edx >>> 0)); // 448595: push edx
        R.push((R.eax >>> 0)); // 448596: push eax
        R.ecx = (((R.esi + 0x20) | 0)) | 0; // 448597: lea ecx, [esi + 0x20]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 44859a: call 0x417c10
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44859f: mov cl, byte ptr [edi + 0x28]
        R.eax = ((R.esi >>> 0)) | 0; // 4485a2: mov eax, esi
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4485a4: mov byte ptr [esi + 0x28], cl
        R.edi = (R.pop()) | 0; // 4485a7: pop edi
        R.esi = (R.pop()) | 0; // 4485a8: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4485a9: add esp, 8
        return R.ret(1); // 4485ac: ret 4
      default: throw new Error(`f_448550: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
