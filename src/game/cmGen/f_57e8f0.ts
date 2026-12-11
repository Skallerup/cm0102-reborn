// 0x57e8f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57e8f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57e8f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57e8f0:
        R.push(0xffffffff); // 57e8f0: push -1
        R.push(0x9588a8); // 57e8f2: push 0x9588a8
        R.eax = (0) | 0; // 57e8f7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 57e8fd: push eax
        /* fs */ // 57e8fe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 57e905: sub esp, 8
        R.push((R.ebx >>> 0)); // 57e908: push ebx
        R.push((R.esi >>> 0)); // 57e909: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 57e90a: mov esi, ecx
        R.eax = (0x2) | 0; // 57e90c: mov eax, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 57e911: mov cl, 3
        R.push(0x5); // 57e913: push 5
        R.m.w8(((R.esi + 0xc2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 57e915: mov byte ptr [esi + 0xc2], cl
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 57e91b: mov byte ptr [esi + 0x4a], cl
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57e91e: mov cx, word ptr [esi + 0x40]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 57e922: xor ebx, ebx
        R.push((R.ecx >>> 0)); // 57e924: push ecx
        R.push((R.eax >>> 0)); // 57e925: push eax
        R.push(0xa); // 57e926: push 0xa
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 57e928: lea ecx, [esp + 0x18]
        R.m.w16(((R.esi + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 57e92c: mov word ptr [esi + 0x3c], ax
        R.m.w8(((R.esi + 0xc3) | 0) >>> 0, 0x1); // 57e930: mov byte ptr [esi + 0xc3], 1
        R.m.w8(((R.esi + 0xc4) | 0) >>> 0, 0xa); // 57e937: mov byte ptr [esi + 0xc4], 0xa
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 57e93e: mov byte ptr [esi + 0x43], al
        R.m.w8(((R.esi + 0xc5) | 0) >>> 0, 0x1); // 57e941: mov byte ptr [esi + 0xc5], 1
        R.m.w8(((R.esi + 0xc6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 57e948: mov byte ptr [esi + 0xc6], al
        R.m.w8(((R.esi + 0xc7) | 0) >>> 0, 0x4); // 57e94e: mov byte ptr [esi + 0xc7], 4
        R.m.w8(((R.esi + 0xc8) | 0) >>> 0, 0x5); // 57e955: mov byte ptr [esi + 0xc8], 5
        R.m.w8(((R.esi + 0xbe) | 0) >>> 0, 0x1); // 57e95c: mov byte ptr [esi + 0xbe], 1
        R.m.w8(((R.esi + 0xbf) | 0) >>> 0, 0x1); // 57e963: mov byte ptr [esi + 0xbf], 1
        R.m.w8(((R.esi + 0xc0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57e96a: mov byte ptr [esi + 0xc0], bl
        R.m.w8(((R.esi + 0xc1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57e970: mov byte ptr [esi + 0xc1], bl
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x7); // 57e976: mov byte ptr [esi + 0x49], 7
        R.m.w16(((R.esi + 0xa7) | 0) >>> 0, 0xffff); // 57e97a: mov word ptr [esi + 0xa7], 0xffff
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 57e983: call 0x549f70
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57e988: mov dx, word ptr [esp + 8]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 57e98d: mov eax, dword ptr [esi]
        R.m.w16(((R.esi + 0xb6) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 57e98f: mov word ptr [esi + 0xb6], dx
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 57e996: lea ecx, [esi + 0x3a]
        R.push((R.ebx >>> 0)); // 57e999: push ebx
        R.edx = (((R.esi + 0xa9) | 0)) | 0; // 57e99a: lea edx, [esi + 0xa9]
        R.push((R.ecx >>> 0)); // 57e9a0: push ecx
        R.push((R.edx >>> 0)); // 57e9a1: push edx
        R.push(0xffffffff); // 57e9a2: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 57e9a4: mov ecx, esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 57e9a6: mov dword ptr [esp + 0x28], ebx
        R.m.w16(((R.esi + 0xb8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57e9aa: mov word ptr [esi + 0xb8], bx
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 57e9b1: call dword ptr [eax + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 57e9b4: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 57e9b8: mov dword ptr [esi + 0xba], eax
        R.esi = (R.pop()) | 0; // 57e9be: pop esi
        R.eax = (0x1) | 0; // 57e9bf: mov eax, 1
        R.ebx = (R.pop()) | 0; // 57e9c4: pop ebx
        /* fs */ // 57e9c5: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57e9cc: add esp, 0x14
        return R.ret(0); // 57e9cf: ret 
      default: throw new Error(`f_57e8f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
