// 0x922d20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90cba0=2, 90d130=0, 944c9f=0, 944cff=5t, 946fd8=21
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_922d20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x922d20;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x922d20:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 922d20: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0xae0, 32)) | 0; // 922d24: sub esp, 0xae0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 922d2a: test eax, eax
        if (!R.zf) { pc = 0x922d9c; continue; } // 922d2c: jne 0x922d9c
        pc = 0x922d2e; continue;
      case 0x922d2e:
        R.eax = (((R.esp + 0x148) | 0)) | 0; // 922d2e: lea eax, [esp + 0x148]
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 922d35: lea ecx, [esp + 0x48]
        R.push((R.eax >>> 0)); // 922d39: push eax
        R.push((R.ecx >>> 0)); // 922d3a: push ecx
        R.push(0x0); // 922d3b: push 0
        R.push(0x0); // 922d3d: push 0
        R.push(0xad4dec); // 922d3f: push 0xad4dec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 922d44: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 922d49: add esp, 0x14
        R.edx = (((R.esp + 0x148) | 0)) | 0; // 922d4c: lea edx, [esp + 0x148]
        R.eax = (((R.esp + 0x48) | 0)) | 0; // 922d53: lea eax, [esp + 0x48]
        R.push(0xea); // 922d57: push 0xea
        R.push((R.edx >>> 0)); // 922d5c: push edx
        R.push((R.eax >>> 0)); // 922d5d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 922d5e: call 0x90d130
        R.push((R.eax >>> 0)); // 922d63: push eax
        R.push(0x9870e8); // 922d64: push 0x9870e8
        R.push(0xae24d0); // 922d69: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 922d6e: call 0x944c9f
        R.push(0x0); // 922d73: push 0
        R.push(0xae24d0); // 922d75: push 0xae24d0
        R.push(0x9870e0); // 922d7a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 922d7f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 922d84: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 922d87: mov dword ptr [0xb67a34], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 922d91: xor al, al
        R.esp = (R.add((R.esp >>> 0), 0xae0, 32)) | 0; // 922d93: add esp, 0xae0
        return R.ret(2); // 922d99: ret 8
      case 0x922d9c:
        R.ecx = (((R.esp + 0x310) | 0)) | 0; // 922d9c: lea ecx, [esp + 0x310]
        R.push((R.ecx >>> 0)); // 922da3: push ecx
        R.push((R.eax >>> 0)); // 922da4: push eax
        R.call(0x90cba0, { n: 2, thisEcx: false, calleeClean: false }); // 922da5: call 0x90cba0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 922daa: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 922dad: test eax, eax
        if (!R.zf) { pc = 0x922dbc; continue; } // 922daf: jne 0x922dbc
        pc = 0x922db1; continue;
      case 0x922db1:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 922db1: xor al, al
        R.esp = (R.add((R.esp >>> 0), 0xae0, 32)) | 0; // 922db3: add esp, 0xae0
        return R.ret(2); // 922db9: ret 8
      case 0x922dbc:
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 922dbc: lea edx, [esp + 0x40]
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 922dc0: lea eax, [esp + 0x3c]
        R.push((R.edx >>> 0)); // 922dc4: push edx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 922dc5: lea ecx, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 922dc9: push eax
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 922dca: lea edx, [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 922dce: push ecx
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 922dcf: lea eax, [esp + 0x3c]
        R.push((R.edx >>> 0)); // 922dd3: push edx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 922dd4: lea ecx, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 922dd8: push eax
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 922dd9: lea edx, [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 922ddd: push ecx
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 922dde: lea eax, [esp + 0x3c]
        R.push((R.edx >>> 0)); // 922de2: push edx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 922de3: lea ecx, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 922de7: push eax
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 922de8: lea edx, [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 922dec: push ecx
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 922ded: lea eax, [esp + 0x3c]
        R.push((R.edx >>> 0)); // 922df1: push edx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 922df2: lea ecx, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 922df6: push eax
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 922df7: lea edx, [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 922dfb: push ecx
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 922dfc: lea eax, [esp + 0x3c]
        R.push((R.edx >>> 0)); // 922e00: push edx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 922e01: lea ecx, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 922e05: push eax
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 922e06: lea edx, [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 922e0a: push ecx
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 922e0b: lea eax, [esp + 0x3c]
        R.push((R.edx >>> 0)); // 922e0f: push edx
        R.ecx = (((R.esp + 0x84) | 0)) | 0; // 922e10: lea ecx, [esp + 0x84]
        R.push((R.eax >>> 0)); // 922e17: push eax
        R.edx = (((R.esp + 0x28c) | 0)) | 0; // 922e18: lea edx, [esp + 0x28c]
        R.push((R.ecx >>> 0)); // 922e1f: push ecx
        R.push((R.edx >>> 0)); // 922e20: push edx
        R.eax = (((R.esp + 0x35c) | 0)) | 0; // 922e21: lea eax, [esp + 0x35c]
        R.push(0xad4e2c); // 922e28: push 0xad4e2c
        R.push((R.eax >>> 0)); // 922e2d: push eax
        R.call(0x946fd8, { n: 21, thisEcx: false, calleeClean: false }); // 922e2e: call 0x946fd8
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 922e33: add esp, 0x54
        R.sub((R.eax >>> 0), 0x13, 32); // 922e36: cmp eax, 0x13
        if (R.zf) { pc = 0x922e46; continue; } // 922e39: je 0x922e46
        pc = 0x922e3b; continue;
      case 0x922e3b:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 922e3b: xor al, al
        R.esp = (R.add((R.esp >>> 0), 0xae0, 32)) | 0; // 922e3d: add esp, 0xae0
        return R.ret(2); // 922e43: ret 8
      case 0x922e46:
        R.eax = (R.m.u32(((R.esp + 0xae8) | 0) >>> 0)) | 0; // 922e46: mov eax, dword ptr [esp + 0xae8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x44) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 922e4d: mov cx, word ptr [esp + 0x44]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 922e52: mov dl, byte ptr [esp]
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 922e56: mov word ptr [eax], cx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 922e59: mov cl, byte ptr [esp + 4]
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 922e5d: mov byte ptr [eax + 2], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 922e60: mov dl, byte ptr [esp + 8]
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 922e64: mov byte ptr [eax + 3], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 922e67: mov cl, byte ptr [esp + 0xc]
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 922e6b: mov byte ptr [eax + 4], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 922e6e: mov dl, byte ptr [esp + 0x10]
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 922e72: mov byte ptr [eax + 5], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 922e75: mov cl, byte ptr [esp + 0x14]
        R.m.w8(((R.eax + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 922e79: mov byte ptr [eax + 6], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 922e7c: mov dl, byte ptr [esp + 0x18]
        R.m.w8(((R.eax + 0x7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 922e80: mov byte ptr [eax + 7], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 922e83: mov cl, byte ptr [esp + 0x1c]
        R.m.w8(((R.eax + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 922e87: mov byte ptr [eax + 8], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 922e8a: mov dl, byte ptr [esp + 0x20]
        R.m.w8(((R.eax + 0x9) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 922e8e: mov byte ptr [eax + 9], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 922e91: mov cl, byte ptr [esp + 0x24]
        R.m.w8(((R.eax + 0xa) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 922e95: mov byte ptr [eax + 0xa], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 922e98: mov dl, byte ptr [esp + 0x28]
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 922e9c: mov byte ptr [eax + 0xb], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 922e9f: mov cl, byte ptr [esp + 0x2c]
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 922ea3: mov byte ptr [eax + 0xc], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 922ea6: mov dl, byte ptr [esp + 0x30]
        R.m.w8(((R.eax + 0xd) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 922eaa: mov byte ptr [eax + 0xd], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 922ead: mov cl, byte ptr [esp + 0x34]
        R.m.w8(((R.eax + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 922eb1: mov byte ptr [eax + 0xe], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 922eb4: mov dl, byte ptr [esp + 0x38]
        R.m.w8(((R.eax + 0xf) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 922eb8: mov byte ptr [eax + 0xf], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 922ebb: mov cl, byte ptr [esp + 0x3c]
        R.m.w8(((R.eax + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 922ebf: mov byte ptr [eax + 0x10], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 922ec2: mov dl, byte ptr [esp + 0x40]
        R.m.w8(((R.eax + 0x11) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 922ec6: mov byte ptr [eax + 0x11], cl
        R.m.w8(((R.eax + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 922ec9: mov byte ptr [eax + 0x12], dl
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 922ecc: mov al, 1
        R.esp = (R.add((R.esp >>> 0), 0xae0, 32)) | 0; // 922ece: add esp, 0xae0
        return R.ret(2); // 922ed4: ret 8
      default: throw new Error(`f_922d20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
