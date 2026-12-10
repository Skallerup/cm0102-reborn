// 0x68a160 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68a160(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68a160;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x68a160:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 68a160: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 68a164: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 68a168: mov edx, dword ptr [esp + 0x10]
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 68a16c: sub esp, 8
        R.push((R.esi >>> 0)); // 68a16f: push esi
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 68a170: mov esi, dword ptr [esp + 0x2c]
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 68a174: add ecx, esi
        R.push((R.eax >>> 0)); // 68a176: push eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 68a177: mov eax, dword ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 68a17b: push ecx
        R.push((R.edx >>> 0)); // 68a17c: push edx
        R.push((R.eax >>> 0)); // 68a17d: push eax
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 68a17e: lea ecx, [esp + 0x14]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 68a182: call 0x549f70
        R.eax = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a187: movsx eax, word ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 68a18c: mov edx, dword ptr [esp + 0x10]
        R.ecx = ((R.eax >>> 0)) | 0; // 68a190: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 68a192: shl ecx, 6
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 68a195: add edx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68a197: mov cx, word ptr [esp + 4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 68a19c: add eax, edx
        R.edx = (R.m.u32(((R.esp + 0x6) | 0) >>> 0)) | 0; // 68a19e: mov edx, dword ptr [esp + 6]
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 68a1a2: sub edx, esi
        R.esi = (R.pop()) | 0; // 68a1a4: pop esi
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 68a1a5: mov word ptr [eax], cx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a1a8: mov cl, byte ptr [esp + 0x24]
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 68a1ac: mov word ptr [eax + 2], dx
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 68a1b0: mov edx, dword ptr [esp + 0x2c]
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 68a1b4: mov byte ptr [eax + 4], cl
        R.m.w32(((R.eax + 0x3d) | 0) >>> 0, (R.edx >>> 0)); // 68a1b7: mov dword ptr [eax + 0x3d], edx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 68a1ba: add esp, 8
        return R.ret(0); // 68a1bd: ret 
      default: throw new Error(`f_68a160: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
