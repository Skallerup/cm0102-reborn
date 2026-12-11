// 0x401ab0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_401ab0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x401ab0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x401ab0:
        R.push(0xffffffff); // 401ab0: push -1
        R.push(0x9534d8); // 401ab2: push 0x9534d8
        R.eax = (0) | 0; // 401ab7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 401abd: push eax
        /* fs */ // 401abe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 401ac5: sub esp, 8
        R.push((R.ebx >>> 0)); // 401ac8: push ebx
        R.push((R.esi >>> 0)); // 401ac9: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 401aca: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 401acc: mov al, 2
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 401ace: xor ebx, ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 401ad0: mov cl, 3
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 401ad2: mov byte ptr [esi + 0x43], al
        R.m.w8(((R.esi + 0xc6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 401ad5: mov byte ptr [esi + 0xc6], al
        R.m.w8(((R.esi + 0xbe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 401adb: mov byte ptr [esi + 0xbe], al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 401ae1: mov ax, word ptr [esi + 0x40]
        R.eax = ((R.eax & 0xffff0000) | (((R.incdec(((R.eax >>> 0) & 0xffff), -1, 16)) & 0xffff) << 0)) | 0; // 401ae5: dec ax
        R.push(0x5); // 401ae7: push 5
        R.push((R.eax >>> 0)); // 401ae9: push eax
        R.m.w8(((R.esi + 0xc2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 401aea: mov byte ptr [esi + 0xc2], cl
        R.m.w8(((R.esi + 0xc7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 401af0: mov byte ptr [esi + 0xc7], cl
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 401af6: mov byte ptr [esi + 0x4a], cl
        R.push(0x9); // 401af9: push 9
        R.push(0x5); // 401afb: push 5
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 401afd: lea ecx, [esp + 0x18]
        R.m.w16(((R.esi + 0x3c) | 0) >>> 0, 0x1); // 401b01: mov word ptr [esi + 0x3c], 1
        R.m.w8(((R.esi + 0xc3) | 0) >>> 0, 0x1); // 401b07: mov byte ptr [esi + 0xc3], 1
        R.m.w8(((R.esi + 0xc4) | 0) >>> 0, 0xa); // 401b0e: mov byte ptr [esi + 0xc4], 0xa
        R.m.w8(((R.esi + 0xc5) | 0) >>> 0, 0x1); // 401b15: mov byte ptr [esi + 0xc5], 1
        R.m.w8(((R.esi + 0xbf) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 401b1c: mov byte ptr [esi + 0xbf], bl
        R.m.w8(((R.esi + 0xc0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 401b22: mov byte ptr [esi + 0xc0], bl
        R.m.w8(((R.esi + 0xc1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 401b28: mov byte ptr [esi + 0xc1], bl
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x7); // 401b2e: mov byte ptr [esi + 0x49], 7
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 401b32: call 0x549f70
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 401b37: mov cx, word ptr [esp + 8]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 401b3c: mov edx, dword ptr [esi]
        R.m.w16(((R.esi + 0xb6) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 401b3e: mov word ptr [esi + 0xb6], cx
        R.eax = (((R.esi + 0x3a) | 0)) | 0; // 401b45: lea eax, [esi + 0x3a]
        R.push((R.ebx >>> 0)); // 401b48: push ebx
        R.ecx = (((R.esi + 0xa9) | 0)) | 0; // 401b49: lea ecx, [esi + 0xa9]
        R.push((R.eax >>> 0)); // 401b4f: push eax
        R.push((R.ecx >>> 0)); // 401b50: push ecx
        R.push(0xffffffff); // 401b51: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 401b53: mov ecx, esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 401b55: mov dword ptr [esp + 0x28], ebx
        R.m.w16(((R.esi + 0xb8) | 0) >>> 0, 0xffff); // 401b59: mov word ptr [esi + 0xb8], 0xffff
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 401b62: call dword ptr [edx + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 401b65: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 401b69: mov dword ptr [esi + 0xba], eax
        R.esi = (R.pop()) | 0; // 401b6f: pop esi
        R.eax = (0x1) | 0; // 401b70: mov eax, 1
        R.ebx = (R.pop()) | 0; // 401b75: pop ebx
        /* fs */ // 401b76: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 401b7d: add esp, 0x14
        return R.ret(0); // 401b80: ret 
      default: throw new Error(`f_401ab0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
