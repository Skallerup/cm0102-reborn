// 0x58bdb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58bdb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58bdb0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x58bdb0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 58bdb0: sub esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 58bdb3: mov al, 2
        R.push((R.ebx >>> 0)); // 58bdb5: push ebx
        R.push((R.esi >>> 0)); // 58bdb6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 58bdb7: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 58bdb9: xor ebx, ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 58bdbb: mov cl, 3
        R.push((R.ebx >>> 0)); // 58bdbd: push ebx
        R.m.w8(((R.esi + 0xc2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 58bdbe: mov byte ptr [esi + 0xc2], cl
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 58bdc4: mov byte ptr [esi + 0x4a], cl
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 58bdc7: lea ecx, [esi + 0x3a]
        R.edx = (((R.esi + 0xa9) | 0)) | 0; // 58bdca: lea edx, [esi + 0xa9]
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 58bdd0: mov byte ptr [esi + 0x43], al
        R.m.w8(((R.esi + 0xc7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 58bdd3: mov byte ptr [esi + 0xc7], al
        R.m.w8(((R.esi + 0xbe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 58bdd9: mov byte ptr [esi + 0xbe], al
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58bddf: mov eax, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 58bde1: push ecx
        R.push((R.edx >>> 0)); // 58bde2: push edx
        R.push(0xffffffff); // 58bde3: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 58bde5: mov ecx, esi
        R.m.w16(((R.esi + 0x3c) | 0) >>> 0, 0x1); // 58bde7: mov word ptr [esi + 0x3c], 1
        R.m.w8(((R.esi + 0xc3) | 0) >>> 0, 0x1); // 58bded: mov byte ptr [esi + 0xc3], 1
        R.m.w8(((R.esi + 0xc4) | 0) >>> 0, 0xa); // 58bdf4: mov byte ptr [esi + 0xc4], 0xa
        R.m.w8(((R.esi + 0xc5) | 0) >>> 0, 0x4); // 58bdfb: mov byte ptr [esi + 0xc5], 4
        R.m.w8(((R.esi + 0xc6) | 0) >>> 0, 0x1); // 58be02: mov byte ptr [esi + 0xc6], 1
        R.m.w8(((R.esi + 0xbf) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 58be09: mov byte ptr [esi + 0xbf], bl
        R.m.w8(((R.esi + 0xc0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 58be0f: mov byte ptr [esi + 0xc0], bl
        R.m.w8(((R.esi + 0xc1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 58be15: mov byte ptr [esi + 0xc1], bl
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x7); // 58be1b: mov byte ptr [esi + 0x49], 7
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x28); // 58be1f: mov word ptr [esi + 0xd9], 0x28
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 58be28: call dword ptr [eax + 0x3c]
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 58be2b: mov dword ptr [esi + 0xba], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58be31: mov ax, word ptr [esi + 0x40]
        R.push(0x5); // 58be35: push 5
        R.push((R.eax >>> 0)); // 58be37: push eax
        R.push(0x1); // 58be38: push 1
        R.push(0x14); // 58be3a: push 0x14
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58be3c: lea ecx, [esp + 0x18]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 58be40: call 0x549f70
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58be45: mov cx, word ptr [esp + 8]
        R.m.w16(((R.esi + 0xb8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 58be4a: mov word ptr [esi + 0xb8], bx
        R.m.w16(((R.esi + 0xb6) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 58be51: mov word ptr [esi + 0xb6], cx
        R.esi = (R.pop()) | 0; // 58be58: pop esi
        R.eax = (0x1) | 0; // 58be59: mov eax, 1
        R.ebx = (R.pop()) | 0; // 58be5e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58be5f: add esp, 8
        return R.ret(0); // 58be62: ret 
      default: throw new Error(`f_58bdb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
