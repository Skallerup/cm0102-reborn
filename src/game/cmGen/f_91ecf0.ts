// 0x91ecf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_91ecf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x91ecf0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x91ecf0:
        R.push(0xffffffff); // 91ecf0: push -1
        R.push(0x965af8); // 91ecf2: push 0x965af8
        R.eax = (0) | 0; // 91ecf7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 91ecfd: push eax
        /* fs */ // 91ecfe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 91ed05: sub esp, 8
        R.push((R.ebx >>> 0)); // 91ed08: push ebx
        R.push((R.esi >>> 0)); // 91ed09: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 91ed0a: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 91ed0c: mov al, 3
        R.ecx = ((R.ecx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 91ed0e: mov cl, 2
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 91ed10: xor ebx, ebx
        R.m.w8(((R.esi + 0xc2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 91ed12: mov byte ptr [esi + 0xc2], al
        R.m.w8(((R.esi + 0xc7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 91ed18: mov byte ptr [esi + 0xc7], al
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 91ed1e: mov byte ptr [esi + 0x4a], al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91ed21: mov ax, word ptr [esi + 0x40]
        R.push(0x5); // 91ed25: push 5
        R.push((R.eax >>> 0)); // 91ed27: push eax
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 91ed28: mov byte ptr [esi + 0x43], cl
        R.m.w8(((R.esi + 0xc6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 91ed2b: mov byte ptr [esi + 0xc6], cl
        R.push((R.ebx >>> 0)); // 91ed31: push ebx
        R.push(0xf); // 91ed32: push 0xf
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 91ed34: lea ecx, [esp + 0x18]
        R.m.w16(((R.esi + 0x3c) | 0) >>> 0, 0x1); // 91ed38: mov word ptr [esi + 0x3c], 1
        R.m.w8(((R.esi + 0xc3) | 0) >>> 0, 0x1); // 91ed3e: mov byte ptr [esi + 0xc3], 1
        R.m.w8(((R.esi + 0xc4) | 0) >>> 0, 0xa); // 91ed45: mov byte ptr [esi + 0xc4], 0xa
        R.m.w8(((R.esi + 0xc5) | 0) >>> 0, 0x1); // 91ed4c: mov byte ptr [esi + 0xc5], 1
        R.m.w8(((R.esi + 0xbe) | 0) >>> 0, 0x1); // 91ed53: mov byte ptr [esi + 0xbe], 1
        R.m.w8(((R.esi + 0xbf) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 91ed5a: mov byte ptr [esi + 0xbf], bl
        R.m.w8(((R.esi + 0xc0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 91ed60: mov byte ptr [esi + 0xc0], bl
        R.m.w8(((R.esi + 0xc1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 91ed66: mov byte ptr [esi + 0xc1], bl
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x7); // 91ed6c: mov byte ptr [esi + 0x49], 7
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 91ed70: call 0x549f70
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91ed75: mov cx, word ptr [esp + 8]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 91ed7a: mov edx, dword ptr [esi]
        R.m.w16(((R.esi + 0xb6) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 91ed7c: mov word ptr [esi + 0xb6], cx
        R.eax = (((R.esi + 0x3a) | 0)) | 0; // 91ed83: lea eax, [esi + 0x3a]
        R.push((R.ebx >>> 0)); // 91ed86: push ebx
        R.ecx = (((R.esi + 0xa9) | 0)) | 0; // 91ed87: lea ecx, [esi + 0xa9]
        R.push((R.eax >>> 0)); // 91ed8d: push eax
        R.push((R.ecx >>> 0)); // 91ed8e: push ecx
        R.push(0xffffffff); // 91ed8f: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 91ed91: mov ecx, esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 91ed93: mov dword ptr [esp + 0x28], ebx
        R.m.w16(((R.esi + 0xb8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 91ed97: mov word ptr [esi + 0xb8], bx
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 91ed9e: call dword ptr [edx + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 91eda1: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 91eda5: mov dword ptr [esi + 0xba], eax
        R.esi = (R.pop()) | 0; // 91edab: pop esi
        R.eax = (0x1) | 0; // 91edac: mov eax, 1
        R.ebx = (R.pop()) | 0; // 91edb1: pop ebx
        /* fs */ // 91edb2: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91edb9: add esp, 0x14
        return R.ret(0); // 91edbc: ret 
      default: throw new Error(`f_91ecf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
