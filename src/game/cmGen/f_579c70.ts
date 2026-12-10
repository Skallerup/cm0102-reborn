// 0x579c70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc, 54cfb0=0t, 8e8bd0=7c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_579c70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x579c70;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x579c70:
        R.push(0xffffffff); // 579c70: push -1
        R.push(0x958708); // 579c72: push 0x958708
        R.eax = (0) | 0; // 579c77: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 579c7d: push eax
        /* fs */ // 579c7e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 579c85: sub esp, 8
        R.push((R.esi >>> 0)); // 579c88: push esi
        R.push(0xffffffff); // 579c89: push -1
        R.esi = ((R.ecx >>> 0)) | 0; // 579c8b: mov esi, ecx
        R.push(0x7ce); // 579c8d: push 0x7ce
        R.push(0x5); // 579c92: push 5
        R.push(0x13); // 579c94: push 0x13
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 579c96: lea ecx, [esp + 0x14]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 579c9a: call 0x549f70
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c90) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 579c9f: mov ax, word ptr [0xae2c90]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 579ca5: mov dword ptr [esp + 0x14], 0
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x4) | 0) >>> 0), 16); // 579cad: cmp ax, word ptr [esp + 4]
        if (R.cLE) { pc = 0x579cf6; continue; } // 579cb2: jle 0x579cf6
        pc = 0x579cb4; continue;
      case 0x579cb4:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 579cb4: mov eax, dword ptr [esp + 0x34]
        R.sub(R.m.u8(((R.eax + 0x18) | 0) >>> 0), 0x18, 8); // 579cb8: cmp byte ptr [eax + 0x18], 0x18
        if (!R.cL) { pc = 0x579cf6; continue; } // 579cbc: jge 0x579cf6
        pc = 0x579cbe; continue;
      case 0x579cbe:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 579cbe: mov ecx, dword ptr [esp + 0x30]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 579cc2: mov edx, dword ptr [esp + 0x2c]
        R.push((R.eax >>> 0)); // 579cc6: push eax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 579cc7: mov eax, dword ptr [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 579ccb: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 579ccc: mov ecx, dword ptr [esp + 0x2c]
        R.push((R.edx >>> 0)); // 579cd0: push edx
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 579cd1: mov edx, dword ptr [esp + 0x2c]
        R.push((R.eax >>> 0)); // 579cd5: push eax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 579cd6: mov eax, dword ptr [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 579cda: push ecx
        R.push((R.edx >>> 0)); // 579cdb: push edx
        R.push((R.eax >>> 0)); // 579cdc: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 579cdd: mov ecx, esi
        R.call(0x8e8bd0, { n: 7, thisEcx: false, calleeClean: true }); // 579cdf: call 0x8e8bd0
        R.esi = (R.pop()) | 0; // 579ce4: pop esi
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 579ce5: mov ecx, dword ptr [esp + 8]
        /* fs */ // 579ce9: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 579cf0: add esp, 0x14
        return R.ret(7); // 579cf3: ret 0x1c
      case 0x579cf6:
        R.ecx = (0xae2c90) | 0; // 579cf6: mov ecx, 0xae2c90
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 579cfb: call 0x54cfb0
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 579d00: mov ecx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 579d04: mov edx, dword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 579d08: inc al
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 579d0a: mov byte ptr [ecx], al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 579d0c: mov ax, word ptr [0xae2c92]
        R.m.w16(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 579d12: mov word ptr [edx], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 579d15: mov al, byte ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 579d17: cmp al, 0xb
        if (R.cLE) { pc = 0x579d22; continue; } // 579d19: jle 0x579d22
        pc = 0x579d1b; continue;
      case 0x579d1b:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0xc, 8)) & 0xff) << 0)) | 0; // 579d1b: sub al, 0xc
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 579d1d: mov byte ptr [ecx], al
        R.m.w16(((R.edx) | 0) >>> 0, R.incdec(R.m.u16(((R.edx) | 0) >>> 0), 1, 16)); // 579d1f: inc word ptr [edx]
        pc = 0x579d22; continue;
      case 0x579d22:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 579d22: mov al, byte ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 579d24: mov ecx, dword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 579d28: add al, 3
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 579d2a: mov byte ptr [ecx], al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 579d2c: mov ax, word ptr [edx]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 579d2f: mov edx, dword ptr [esp + 0x30]
        R.m.w16(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 579d33: mov word ptr [edx], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 579d36: mov al, byte ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 579d38: cmp al, 0xb
        if (R.cLE) { pc = 0x579d43; continue; } // 579d3a: jle 0x579d43
        pc = 0x579d3c; continue;
      case 0x579d3c:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0xc, 8)) & 0xff) << 0)) | 0; // 579d3c: sub al, 0xc
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 579d3e: mov byte ptr [ecx], al
        R.m.w16(((R.edx) | 0) >>> 0, R.incdec(R.m.u16(((R.edx) | 0) >>> 0), 1, 16)); // 579d40: inc word ptr [edx]
        pc = 0x579d43; continue;
      case 0x579d43:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 579d43: mov ecx, dword ptr [esp + 0xc]
        R.esi = (R.pop()) | 0; // 579d47: pop esi
        /* fs */ // 579d48: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 579d4f: add esp, 0x14
        return R.ret(7); // 579d52: ret 0x1c
      default: throw new Error(`f_579c70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
