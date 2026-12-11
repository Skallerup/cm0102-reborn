// 0x92d200 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_92d200(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x92d200;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x92d200:
        R.push(0xffffffff); // 92d200: push -1
        R.push(0x965fd0); // 92d202: push 0x965fd0
        R.eax = (0) | 0; // 92d207: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 92d20d: push eax
        /* fs */ // 92d20e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 92d215: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 92d218: push ebx
        R.push((R.esi >>> 0)); // 92d219: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 92d21a: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 92d21c: mov al, 2
        R.push((R.edi >>> 0)); // 92d21e: push edi
        R.ecx = ((R.ecx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 92d21f: mov cl, 3
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 92d221: mov byte ptr [esi + 0x43], al
        R.m.w8(((R.esi + 0xc7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 92d224: mov byte ptr [esi + 0xc7], al
        R.m.w8(((R.esi + 0xbe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 92d22a: mov byte ptr [esi + 0xbe], al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92d230: mov ax, word ptr [esi + 0x40]
        R.push(0xffffffff); // 92d234: push -1
        R.edi = (((R.esi + 0x3a) | 0)) | 0; // 92d236: lea edi, [esi + 0x3a]
        R.push((R.eax >>> 0)); // 92d239: push eax
        R.m.w8(((R.esi + 0xc2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 92d23a: mov byte ptr [esi + 0xc2], cl
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 92d240: xor ebx, ebx
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 92d242: mov byte ptr [esi + 0x4a], cl
        R.push(0xb); // 92d245: push 0xb
        R.push(0xf); // 92d247: push 0xf
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 92d249: lea ecx, [esp + 0x1c]
        R.m.w16(((R.esi + 0x3c) | 0) >>> 0, 0x1); // 92d24d: mov word ptr [esi + 0x3c], 1
        R.m.w8(((R.esi + 0xc3) | 0) >>> 0, 0x1); // 92d253: mov byte ptr [esi + 0xc3], 1
        R.m.w8(((R.esi + 0xc4) | 0) >>> 0, 0xa); // 92d25a: mov byte ptr [esi + 0xc4], 0xa
        R.m.w8(((R.esi + 0xc5) | 0) >>> 0, 0x4); // 92d261: mov byte ptr [esi + 0xc5], 4
        R.m.w8(((R.esi + 0xc6) | 0) >>> 0, 0x1); // 92d268: mov byte ptr [esi + 0xc6], 1
        R.m.w8(((R.esi + 0xc8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92d26f: mov byte ptr [esi + 0xc8], bl
        R.m.w8(((R.esi + 0xbf) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92d275: mov byte ptr [esi + 0xbf], bl
        R.m.w8(((R.esi + 0xc0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92d27b: mov byte ptr [esi + 0xc0], bl
        R.m.w8(((R.esi + 0xc1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92d281: mov byte ptr [esi + 0xc1], bl
        R.m.w16(((R.edi) | 0) >>> 0, 0x3e8); // 92d287: mov word ptr [edi], 0x3e8
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x7); // 92d28c: mov byte ptr [esi + 0x49], 7
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 92d290: call 0x549f70
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92d295: mov dx, word ptr [esi + 0x40]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92d299: mov cx, word ptr [esp + 0xc]
        R.push(0xffffffff); // 92d29e: push -1
        R.push((R.edx >>> 0)); // 92d2a0: push edx
        R.m.w16(((R.esi + 0x18e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 92d2a1: mov word ptr [esi + 0x18e], cx
        R.push(0xb); // 92d2a8: push 0xb
        R.push(0x1b); // 92d2aa: push 0x1b
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 92d2ac: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 92d2b0: mov dword ptr [esp + 0x34], ebx
        R.m.w16(((R.esi + 0x190) | 0) >>> 0, 0xffff); // 92d2b4: mov word ptr [esi + 0x190], 0xffff
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 92d2bd: call 0x549f70
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92d2c2: mov ax, word ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 92d2c7: mov edx, dword ptr [esi]
        R.m.w16(((R.esi + 0xb6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 92d2c9: mov word ptr [esi + 0xb6], ax
        R.push((R.ebx >>> 0)); // 92d2d0: push ebx
        R.eax = (((R.esi + 0xa9) | 0)) | 0; // 92d2d1: lea eax, [esi + 0xa9]
        R.push((R.edi >>> 0)); // 92d2d7: push edi
        R.push((R.eax >>> 0)); // 92d2d8: push eax
        R.push(0xffffffff); // 92d2d9: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 92d2db: mov ecx, esi
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, 0x1); // 92d2dd: mov byte ptr [esp + 0x34], 1
        R.m.w16(((R.esi + 0xb8) | 0) >>> 0, 0xffff); // 92d2e2: mov word ptr [esi + 0xb8], 0xffff
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 92d2eb: call dword ptr [edx + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 92d2ee: mov ecx, dword ptr [esp + 0x1c]
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 92d2f2: mov dword ptr [esi + 0xba], eax
        R.edi = (R.pop()) | 0; // 92d2f8: pop edi
        R.esi = (R.pop()) | 0; // 92d2f9: pop esi
        R.eax = (0x1) | 0; // 92d2fa: mov eax, 1
        R.ebx = (R.pop()) | 0; // 92d2ff: pop ebx
        /* fs */ // 92d300: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 92d307: add esp, 0x1c
        return R.ret(0); // 92d30a: ret 
      default: throw new Error(`f_92d200: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
