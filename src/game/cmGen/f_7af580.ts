// 0x7af580 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7af580(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7af580;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7af580:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 7af580: sub esp, 8
        R.push((R.esi >>> 0)); // 7af583: push esi
        R.push((R.edi >>> 0)); // 7af584: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7af585: mov edi, dword ptr [esp + 0x14]
        R.esi = ((R.ecx >>> 0)) | 0; // 7af589: mov esi, ecx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7af58b: mov eax, dword ptr [edi]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 7af58d: mov dword ptr [esi], eax
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 7af58f: mov ecx, dword ptr [edi + 4]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 7af592: mov dword ptr [esi + 4], ecx
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 7af595: mov edx, dword ptr [edi + 8]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 7af598: mov dword ptr [esi + 8], edx
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 7af59b: mov eax, dword ptr [edi + 0xc]
        R.ecx = (((R.edi + 0x10) | 0)) | 0; // 7af59e: lea ecx, [edi + 0x10]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 7af5a1: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 7af5a5: push ecx
        R.push((R.edx >>> 0)); // 7af5a6: push edx
        R.ecx = (((R.esi + 0x10) | 0)) | 0; // 7af5a7: lea ecx, [esi + 0x10]
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 7af5aa: mov dword ptr [esi + 0xc], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7af5ad: call 0x417c10
        R.eax = (((R.edi + 0x18) | 0)) | 0; // 7af5b2: lea eax, [edi + 0x18]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 7af5b5: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 7af5b9: push eax
        R.push((R.ecx >>> 0)); // 7af5ba: push ecx
        R.ecx = (((R.esi + 0x18) | 0)) | 0; // 7af5bb: lea ecx, [esi + 0x18]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7af5be: call 0x417c10
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7af5c3: mov dl, byte ptr [edi + 0x20]
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7af5c6: mov byte ptr [esi + 0x20], dl
        R.eax = (R.m.u32(((R.edi + 0x21) | 0) >>> 0)) | 0; // 7af5c9: mov eax, dword ptr [edi + 0x21]
        R.m.w32(((R.esi + 0x21) | 0) >>> 0, (R.eax >>> 0)); // 7af5cc: mov dword ptr [esi + 0x21], eax
        R.ecx = (R.m.u32(((R.edi + 0x25) | 0) >>> 0)) | 0; // 7af5cf: mov ecx, dword ptr [edi + 0x25]
        R.m.w32(((R.esi + 0x25) | 0) >>> 0, (R.ecx >>> 0)); // 7af5d2: mov dword ptr [esi + 0x25], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x29) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7af5d5: mov dl, byte ptr [edi + 0x29]
        R.m.w8(((R.esi + 0x29) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7af5d8: mov byte ptr [esi + 0x29], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7af5db: mov al, byte ptr [edi + 0x2a]
        R.m.w8(((R.esi + 0x2a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7af5de: mov byte ptr [esi + 0x2a], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7af5e1: mov cl, byte ptr [edi + 0x2b]
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7af5e4: mov byte ptr [esi + 0x2b], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7af5e7: mov dl, byte ptr [edi + 0x2c]
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7af5ea: mov byte ptr [esi + 0x2c], dl
        R.eax = ((R.esi >>> 0)) | 0; // 7af5ed: mov eax, esi
        R.edi = (R.pop()) | 0; // 7af5ef: pop edi
        R.esi = (R.pop()) | 0; // 7af5f0: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7af5f1: add esp, 8
        return R.ret(1); // 7af5f4: ret 4
      default: throw new Error(`f_7af580: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
