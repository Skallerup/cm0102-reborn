// 0x6d5d00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6d6f70=7tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d5d00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d5d00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d5d00:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d5d00: mov ax, word ptr [ecx + 8]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6d5d04: test ax, ax
        if (!R.zf) { pc = 0x6d5d11; continue; } // 6d5d07: jne 0x6d5d11
        pc = 0x6d5d09; continue;
      case 0x6d5d09:
        R.m.w16(((R.ecx + 0x8) | 0) >>> 0, 0xb); // 6d5d09: mov word ptr [ecx + 8], 0xb
        pc = 0x6d5d16; continue; // 6d5d0f: jmp 0x6d5d16
      case 0x6d5d11:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6d5d11: dec eax
        R.m.w16(((R.ecx + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6d5d12: mov word ptr [ecx + 8], ax
        pc = 0x6d5d16; continue;
      case 0x6d5d16:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d5d16: mov dx, word ptr [ecx + 6]
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 6d5d1a: test dx, dx
        if (R.cLE) { pc = 0x6d5d50; continue; } // 6d5d1d: jle 0x6d5d50
        pc = 0x6d5d1f; continue;
      case 0x6d5d1f:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d5d1f: movsx eax, dx
        R.push((R.esi >>> 0)); // 6d5d22: push esi
        R.push((R.edi >>> 0)); // 6d5d23: push edi
        R.esi = (((R.eax * 8) | 0)) | 0; // 6d5d24: lea esi, [eax*8]
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 6d5d2b: sub esi, eax
        R.eax = (((R.m.u16(((R.ecx + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d5d2d: movsx eax, word ptr [ecx + 8]
        R.edi = (((R.eax * 8) | 0)) | 0; // 6d5d31: lea edi, [eax*8]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6d5d38: sub edi, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + R.esi * 2 + 0x712) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d5d3a: mov ax, word ptr [ecx + esi*2 + 0x712]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ecx + R.edi * 2 + 0x30) | 0) >>> 0), 16); // 6d5d42: cmp ax, word ptr [ecx + edi*2 + 0x30]
        R.edi = (R.pop()) | 0; // 6d5d47: pop edi
        R.esi = (R.pop()) | 0; // 6d5d48: pop esi
        if (!R.zf) { pc = 0x6d5d50; continue; } // 6d5d49: jne 0x6d5d50
        pc = 0x6d5d4b; continue;
      case 0x6d5d4b:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6d5d4b: dec edx
        R.m.w16(((R.ecx + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6d5d4c: mov word ptr [ecx + 6], dx
        pc = 0x6d5d50; continue;
      case 0x6d5d50:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6d5d50: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6d5d54: mov eax, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 6d5d58: push edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6d5d59: mov edx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 6d5d5d: push eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6d5d5e: mov eax, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 6d5d62: push edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6d5d63: mov edx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 6d5d67: push eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6d5d68: mov eax, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 6d5d6c: push edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6d5d6d: mov edx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 6d5d71: push eax
        R.push((R.edx >>> 0)); // 6d5d72: push edx
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6d5d73: call 0x6d6f70
        return R.ret(7); // 6d5d78: ret 0x1c
      default: throw new Error(`f_6d5d00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
