// 0x448110 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_448110(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x448110;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x448110:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 448110: sub esp, 8
        R.eax = (((R.esp) | 0)) | 0; // 448113: lea eax, [esp]
        R.push((R.esi >>> 0)); // 448117: push esi
        R.push((R.edi >>> 0)); // 448118: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 448119: mov edi, dword ptr [esp + 0x14]
        R.esi = ((R.ecx >>> 0)) | 0; // 44811d: mov esi, ecx
        R.push((R.edi >>> 0)); // 44811f: push edi
        R.push((R.eax >>> 0)); // 448120: push eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 448121: call 0x417c10
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 448126: mov ecx, dword ptr [edi + 8]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 448129: mov dword ptr [esi + 8], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 44812c: mov dx, word ptr [edi + 0xc]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 448130: mov word ptr [esi + 0xc], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 448134: mov ax, word ptr [edi + 0xe]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 448138: mov word ptr [esi + 0xe], ax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44813c: mov cl, byte ptr [edi + 0x10]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 44813f: mov byte ptr [esi + 0x10], cl
        R.edx = (R.m.u32(((R.edi + 0x11) | 0) >>> 0)) | 0; // 448142: mov edx, dword ptr [edi + 0x11]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.edx >>> 0)); // 448145: mov dword ptr [esi + 0x11], edx
        R.eax = (R.m.u32(((R.edi + 0x15) | 0) >>> 0)) | 0; // 448148: mov eax, dword ptr [edi + 0x15]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.eax >>> 0)); // 44814b: mov dword ptr [esi + 0x15], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44814e: mov cl, byte ptr [edi + 0x19]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 448151: mov byte ptr [esi + 0x19], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 448154: mov dl, byte ptr [edi + 0x1a]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 448157: mov byte ptr [esi + 0x1a], dl
        R.eax = (R.m.u32(((R.edi + 0x1b) | 0) >>> 0)) | 0; // 44815a: mov eax, dword ptr [edi + 0x1b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 44815d: mov dword ptr [esi + 0x1b], eax
        R.eax = ((R.esi >>> 0)) | 0; // 448160: mov eax, esi
        R.edi = (R.pop()) | 0; // 448162: pop edi
        R.esi = (R.pop()) | 0; // 448163: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 448164: add esp, 8
        return R.ret(1); // 448167: ret 4
      default: throw new Error(`f_448110: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
