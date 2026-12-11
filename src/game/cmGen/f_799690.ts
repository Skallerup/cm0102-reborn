// 0x799690 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_799690(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x799690;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x799690:
        R.push(0xffffffff); // 799690: push -1
        R.push(0x95ebb8); // 799692: push 0x95ebb8
        R.eax = (0) | 0; // 799697: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 79969d: push eax
        /* fs */ // 79969e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 7996a5: sub esp, 8
        R.push((R.ebx >>> 0)); // 7996a8: push ebx
        R.push((R.esi >>> 0)); // 7996a9: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7996aa: mov esi, ecx
        R.eax = (0x2) | 0; // 7996ac: mov eax, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 7996b1: mov cl, 3
        R.push(0x5); // 7996b3: push 5
        R.m.w8(((R.esi + 0xc2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7996b5: mov byte ptr [esi + 0xc2], cl
        R.m.w8(((R.esi + 0xc7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7996bb: mov byte ptr [esi + 0xc7], cl
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7996c1: mov byte ptr [esi + 0x4a], cl
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7996c4: mov cx, word ptr [esi + 0x40]
        R.push((R.ecx >>> 0)); // 7996c8: push ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7996c9: xor ebx, ebx
        R.push((R.eax >>> 0)); // 7996cb: push eax
        R.push(0x5); // 7996cc: push 5
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7996ce: lea ecx, [esp + 0x18]
        R.m.w16(((R.esi + 0x3c) | 0) >>> 0, 0x1); // 7996d2: mov word ptr [esi + 0x3c], 1
        R.m.w8(((R.esi + 0xc3) | 0) >>> 0, 0x1); // 7996d8: mov byte ptr [esi + 0xc3], 1
        R.m.w8(((R.esi + 0xc4) | 0) >>> 0, 0xa); // 7996df: mov byte ptr [esi + 0xc4], 0xa
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7996e6: mov byte ptr [esi + 0x43], al
        R.m.w8(((R.esi + 0xc5) | 0) >>> 0, 0x1); // 7996e9: mov byte ptr [esi + 0xc5], 1
        R.m.w8(((R.esi + 0xc6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7996f0: mov byte ptr [esi + 0xc6], al
        R.m.w8(((R.esi + 0xbe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7996f6: mov byte ptr [esi + 0xbe], al
        R.m.w8(((R.esi + 0xbf) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7996fc: mov byte ptr [esi + 0xbf], bl
        R.m.w8(((R.esi + 0xc0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 799702: mov byte ptr [esi + 0xc0], bl
        R.m.w8(((R.esi + 0xc1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 799708: mov byte ptr [esi + 0xc1], bl
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x7); // 79970e: mov byte ptr [esi + 0x49], 7
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 799712: call 0x549f70
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 799717: mov dx, word ptr [esp + 8]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79971c: mov eax, dword ptr [esi]
        R.m.w16(((R.esi + 0xb6) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 79971e: mov word ptr [esi + 0xb6], dx
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 799725: lea ecx, [esi + 0x3a]
        R.push((R.ebx >>> 0)); // 799728: push ebx
        R.edx = (((R.esi + 0xa9) | 0)) | 0; // 799729: lea edx, [esi + 0xa9]
        R.push((R.ecx >>> 0)); // 79972f: push ecx
        R.push((R.edx >>> 0)); // 799730: push edx
        R.push(0xffffffff); // 799731: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 799733: mov ecx, esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 799735: mov dword ptr [esp + 0x28], ebx
        R.m.w16(((R.esi + 0xb8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 799739: mov word ptr [esi + 0xb8], bx
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 799740: call dword ptr [eax + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 799743: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 799747: mov dword ptr [esi + 0xba], eax
        R.esi = (R.pop()) | 0; // 79974d: pop esi
        R.eax = (0x1) | 0; // 79974e: mov eax, 1
        R.ebx = (R.pop()) | 0; // 799753: pop ebx
        /* fs */ // 799754: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 79975b: add esp, 0x14
        return R.ret(0); // 79975e: ret 
      default: throw new Error(`f_799690: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
