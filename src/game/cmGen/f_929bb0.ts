// 0x929bb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_929bb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x929bb0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x929bb0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 929bb0: sub esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 929bb3: mov al, 2
        R.push((R.ebx >>> 0)); // 929bb5: push ebx
        R.push((R.esi >>> 0)); // 929bb6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 929bb7: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 929bb9: xor ebx, ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 929bbb: mov cl, 3
        R.push((R.ebx >>> 0)); // 929bbd: push ebx
        R.m.w8(((R.esi + 0xc2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 929bbe: mov byte ptr [esi + 0xc2], cl
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 929bc4: mov byte ptr [esi + 0x4a], cl
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 929bc7: lea ecx, [esi + 0x3a]
        R.edx = (((R.esi + 0xa9) | 0)) | 0; // 929bca: lea edx, [esi + 0xa9]
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 929bd0: mov byte ptr [esi + 0x43], al
        R.m.w8(((R.esi + 0xc6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 929bd3: mov byte ptr [esi + 0xc6], al
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 929bd9: mov eax, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 929bdb: push ecx
        R.push((R.edx >>> 0)); // 929bdc: push edx
        R.push(0xffffffff); // 929bdd: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 929bdf: mov ecx, esi
        R.m.w16(((R.esi + 0x3c) | 0) >>> 0, 0x1); // 929be1: mov word ptr [esi + 0x3c], 1
        R.m.w8(((R.esi + 0xc3) | 0) >>> 0, 0x1); // 929be7: mov byte ptr [esi + 0xc3], 1
        R.m.w8(((R.esi + 0xc4) | 0) >>> 0, 0x17); // 929bee: mov byte ptr [esi + 0xc4], 0x17
        R.m.w8(((R.esi + 0xc5) | 0) >>> 0, 0x1); // 929bf5: mov byte ptr [esi + 0xc5], 1
        R.m.w8(((R.esi + 0xc7) | 0) >>> 0, 0x4); // 929bfc: mov byte ptr [esi + 0xc7], 4
        R.m.w8(((R.esi + 0xbe) | 0) >>> 0, 0x1); // 929c03: mov byte ptr [esi + 0xbe], 1
        R.m.w8(((R.esi + 0xbf) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 929c0a: mov byte ptr [esi + 0xbf], bl
        R.m.w8(((R.esi + 0xc0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 929c10: mov byte ptr [esi + 0xc0], bl
        R.m.w8(((R.esi + 0xc1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 929c16: mov byte ptr [esi + 0xc1], bl
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x7); // 929c1c: mov byte ptr [esi + 0x49], 7
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x28); // 929c20: mov word ptr [esi + 0xd9], 0x28
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 929c29: call dword ptr [eax + 0x3c]
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 929c2c: mov dword ptr [esi + 0xba], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 929c32: mov ax, word ptr [esi + 0x40]
        R.push(0x5); // 929c36: push 5
        R.push((R.eax >>> 0)); // 929c38: push eax
        R.push(0x1); // 929c39: push 1
        R.push(0x5); // 929c3b: push 5
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 929c3d: lea ecx, [esp + 0x18]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 929c41: call 0x549f70
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 929c46: mov cx, word ptr [esp + 8]
        R.m.w16(((R.esi + 0xb8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 929c4b: mov word ptr [esi + 0xb8], bx
        R.m.w16(((R.esi + 0xb6) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 929c52: mov word ptr [esi + 0xb6], cx
        R.esi = (R.pop()) | 0; // 929c59: pop esi
        R.eax = (0x1) | 0; // 929c5a: mov eax, 1
        R.ebx = (R.pop()) | 0; // 929c5f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 929c60: add esp, 8
        return R.ret(0); // 929c63: ret 
      default: throw new Error(`f_929bb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
