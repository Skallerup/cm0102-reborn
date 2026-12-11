// 0x8b4e50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8b4e50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8b4e50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8b4e50:
        R.eax = (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b4e50: movsx eax, byte ptr [esp + 4]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 8b4e55: mov dword ptr [ecx], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b4e57: mov al, byte ptr [esp + 8]
        R.m.w8(((R.ecx + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4e5b: mov byte ptr [ecx + 0x15], al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b4e5e: movsx eax, al
        R.sub((R.eax >>> 0), 0x7, 32); // 8b4e61: cmp eax, 7
        if (!R.cBE) { pc = 0x8b4f05; continue; } // 8b4e64: ja 0x8b4f05
        pc = 0x8b4e6a; continue;
      case 0x8b4e6a:
        pc = [0x8b4ef4, 0x8b4e71, 0x8b4e86, 0x8b4eb2, 0x8b4ec8, 0x8b4e9c, 0x8b4ede, 0x8b4ef4][R.eax >>> 0]; continue; // 8b4e6a: jmp dword ptr [eax*4 + 0x8b4f08]
      case 0x8b4e71:
        R.eax = ((R.eax & 0xffffff00) | (((0x19) & 0xff) << 0)) | 0; // 8b4e71: mov al, 0x19
        R.m.w8(((R.ecx + 0x8) | 0) >>> 0, 0x0); // 8b4e73: mov byte ptr [ecx + 8], 0
        R.m.w8(((R.ecx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4e77: mov byte ptr [ecx + 4], al
        R.m.w8(((R.ecx + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4e7a: mov byte ptr [ecx + 5], al
        R.m.w8(((R.ecx + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4e7d: mov byte ptr [ecx + 6], al
        R.m.w8(((R.ecx + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4e80: mov byte ptr [ecx + 7], al
        return R.ret(2); // 8b4e83: ret 8
      case 0x8b4e86:
        R.eax = ((R.eax & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 8b4e86: mov al, 0xa
        R.m.w8(((R.ecx + 0x4) | 0) >>> 0, 0x32); // 8b4e88: mov byte ptr [ecx + 4], 0x32
        R.m.w8(((R.ecx + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4e8c: mov byte ptr [ecx + 5], al
        R.m.w8(((R.ecx + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4e8f: mov byte ptr [ecx + 6], al
        R.m.w8(((R.ecx + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4e92: mov byte ptr [ecx + 7], al
        R.m.w8(((R.ecx + 0x8) | 0) >>> 0, 0x0); // 8b4e95: mov byte ptr [ecx + 8], 0
        return R.ret(2); // 8b4e99: ret 8
      case 0x8b4e9c:
        R.eax = ((R.eax & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 8b4e9c: mov al, 0xa
        R.m.w8(((R.ecx + 0x5) | 0) >>> 0, 0x32); // 8b4e9e: mov byte ptr [ecx + 5], 0x32
        R.m.w8(((R.ecx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4ea2: mov byte ptr [ecx + 4], al
        R.m.w8(((R.ecx + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4ea5: mov byte ptr [ecx + 6], al
        R.m.w8(((R.ecx + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4ea8: mov byte ptr [ecx + 7], al
        R.m.w8(((R.ecx + 0x8) | 0) >>> 0, 0x0); // 8b4eab: mov byte ptr [ecx + 8], 0
        return R.ret(2); // 8b4eaf: ret 8
      case 0x8b4eb2:
        R.eax = ((R.eax & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 8b4eb2: mov al, 0xa
        R.m.w8(((R.ecx + 0x6) | 0) >>> 0, 0x32); // 8b4eb4: mov byte ptr [ecx + 6], 0x32
        R.m.w8(((R.ecx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4eb8: mov byte ptr [ecx + 4], al
        R.m.w8(((R.ecx + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4ebb: mov byte ptr [ecx + 5], al
        R.m.w8(((R.ecx + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4ebe: mov byte ptr [ecx + 7], al
        R.m.w8(((R.ecx + 0x8) | 0) >>> 0, 0x0); // 8b4ec1: mov byte ptr [ecx + 8], 0
        return R.ret(2); // 8b4ec5: ret 8
      case 0x8b4ec8:
        R.eax = ((R.eax & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 8b4ec8: mov al, 0xa
        R.m.w8(((R.ecx + 0x7) | 0) >>> 0, 0x32); // 8b4eca: mov byte ptr [ecx + 7], 0x32
        R.m.w8(((R.ecx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4ece: mov byte ptr [ecx + 4], al
        R.m.w8(((R.ecx + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4ed1: mov byte ptr [ecx + 5], al
        R.m.w8(((R.ecx + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4ed4: mov byte ptr [ecx + 6], al
        R.m.w8(((R.ecx + 0x8) | 0) >>> 0, 0x0); // 8b4ed7: mov byte ptr [ecx + 8], 0
        return R.ret(2); // 8b4edb: ret 8
      case 0x8b4ede:
        R.eax = ((R.eax & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 8b4ede: mov al, 0xa
        R.m.w8(((R.ecx + 0x6) | 0) >>> 0, 0x0); // 8b4ee0: mov byte ptr [ecx + 6], 0
        R.m.w8(((R.ecx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4ee4: mov byte ptr [ecx + 4], al
        R.m.w8(((R.ecx + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4ee7: mov byte ptr [ecx + 5], al
        R.m.w8(((R.ecx + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4eea: mov byte ptr [ecx + 7], al
        R.m.w8(((R.ecx + 0x8) | 0) >>> 0, 0x32); // 8b4eed: mov byte ptr [ecx + 8], 0x32
        return R.ret(2); // 8b4ef1: ret 8
      case 0x8b4ef4:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b4ef4: xor al, al
        R.m.w8(((R.ecx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4ef6: mov byte ptr [ecx + 4], al
        R.m.w8(((R.ecx + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4ef9: mov byte ptr [ecx + 5], al
        R.m.w8(((R.ecx + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4efc: mov byte ptr [ecx + 6], al
        R.m.w8(((R.ecx + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4eff: mov byte ptr [ecx + 7], al
        R.m.w8(((R.ecx + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b4f02: mov byte ptr [ecx + 8], al
        pc = 0x8b4f05; continue;
      case 0x8b4f05:
        return R.ret(2); // 8b4f05: ret 8
      default: throw new Error(`f_8b4e50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
