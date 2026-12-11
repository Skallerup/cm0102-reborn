// 0x57b630 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57b630(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57b630;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57b630:
        R.push(0xffffffff); // 57b630: push -1
        R.push(0x9587d0); // 57b632: push 0x9587d0
        R.eax = (0) | 0; // 57b637: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 57b63d: push eax
        /* fs */ // 57b63e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 57b645: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 57b648: push ebx
        R.push((R.esi >>> 0)); // 57b649: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 57b64a: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 57b64c: mov al, 2
        R.push((R.edi >>> 0)); // 57b64e: push edi
        R.ecx = ((R.ecx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 57b64f: mov cl, 3
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 57b651: mov byte ptr [esi + 0x43], al
        R.m.w8(((R.esi + 0xc7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 57b654: mov byte ptr [esi + 0xc7], al
        R.m.w8(((R.esi + 0xbe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 57b65a: mov byte ptr [esi + 0xbe], al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57b660: mov ax, word ptr [esi + 0x40]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 57b664: xor ebx, ebx
        R.push(0x5); // 57b666: push 5
        R.edi = (((R.esi + 0x3a) | 0)) | 0; // 57b668: lea edi, [esi + 0x3a]
        R.push((R.eax >>> 0)); // 57b66b: push eax
        R.m.w8(((R.esi + 0xc2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 57b66c: mov byte ptr [esi + 0xc2], cl
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 57b672: mov byte ptr [esi + 0x4a], cl
        R.push((R.ebx >>> 0)); // 57b675: push ebx
        R.push(0xa); // 57b676: push 0xa
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 57b678: lea ecx, [esp + 0x1c]
        R.m.w16(((R.esi + 0x3c) | 0) >>> 0, 0x1); // 57b67c: mov word ptr [esi + 0x3c], 1
        R.m.w8(((R.esi + 0xc3) | 0) >>> 0, 0x1); // 57b682: mov byte ptr [esi + 0xc3], 1
        R.m.w8(((R.esi + 0xc4) | 0) >>> 0, 0xa); // 57b689: mov byte ptr [esi + 0xc4], 0xa
        R.m.w8(((R.esi + 0xc5) | 0) >>> 0, 0x4); // 57b690: mov byte ptr [esi + 0xc5], 4
        R.m.w8(((R.esi + 0xc6) | 0) >>> 0, 0x1); // 57b697: mov byte ptr [esi + 0xc6], 1
        R.m.w8(((R.esi + 0xbf) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57b69e: mov byte ptr [esi + 0xbf], bl
        R.m.w8(((R.esi + 0xc0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57b6a4: mov byte ptr [esi + 0xc0], bl
        R.m.w8(((R.esi + 0xc1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57b6aa: mov byte ptr [esi + 0xc1], bl
        R.m.w16(((R.edi) | 0) >>> 0, 0x3e8); // 57b6b0: mov word ptr [edi], 0x3e8
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x7); // 57b6b5: mov byte ptr [esi + 0x49], 7
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 57b6b9: call 0x549f70
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57b6be: mov dx, word ptr [esi + 0x40]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57b6c2: mov cx, word ptr [esp + 0xc]
        R.push(0x5); // 57b6c7: push 5
        R.push((R.edx >>> 0)); // 57b6c9: push edx
        R.m.w16(((R.esi + 0x13e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 57b6ca: mov word ptr [esi + 0x13e], cx
        R.push(0x1); // 57b6d1: push 1
        R.push(0xa); // 57b6d3: push 0xa
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 57b6d5: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 57b6d9: mov dword ptr [esp + 0x34], ebx
        R.m.w16(((R.esi + 0x140) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57b6dd: mov word ptr [esi + 0x140], bx
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 57b6e4: call 0x549f70
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57b6e9: mov ax, word ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 57b6ee: mov edx, dword ptr [esi]
        R.m.w16(((R.esi + 0xb6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 57b6f0: mov word ptr [esi + 0xb6], ax
        R.push((R.ebx >>> 0)); // 57b6f7: push ebx
        R.eax = (((R.esi + 0xa9) | 0)) | 0; // 57b6f8: lea eax, [esi + 0xa9]
        R.push((R.edi >>> 0)); // 57b6fe: push edi
        R.push((R.eax >>> 0)); // 57b6ff: push eax
        R.push(0xffffffff); // 57b700: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 57b702: mov ecx, esi
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, 0x1); // 57b704: mov byte ptr [esp + 0x34], 1
        R.m.w16(((R.esi + 0xb8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57b709: mov word ptr [esi + 0xb8], bx
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 57b710: call dword ptr [edx + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 57b713: mov ecx, dword ptr [esp + 0x1c]
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 57b717: mov dword ptr [esi + 0xba], eax
        R.edi = (R.pop()) | 0; // 57b71d: pop edi
        R.esi = (R.pop()) | 0; // 57b71e: pop esi
        R.eax = (0x1) | 0; // 57b71f: mov eax, 1
        R.ebx = (R.pop()) | 0; // 57b724: pop ebx
        /* fs */ // 57b725: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 57b72c: add esp, 0x1c
        return R.ret(0); // 57b72f: ret 
      default: throw new Error(`f_57b630: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
