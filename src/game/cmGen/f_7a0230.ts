// 0x7a0230 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a0230(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a0230;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a0230:
        R.push(0xffffffff); // 7a0230: push -1
        R.push(0x95eff8); // 7a0232: push 0x95eff8
        R.eax = (0) | 0; // 7a0237: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7a023d: push eax
        /* fs */ // 7a023e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 7a0245: sub esp, 8
        R.push((R.ebx >>> 0)); // 7a0248: push ebx
        R.push((R.esi >>> 0)); // 7a0249: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7a024a: mov esi, ecx
        R.eax = (0x2) | 0; // 7a024c: mov eax, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 7a0251: mov cl, 3
        R.push(0x5); // 7a0253: push 5
        R.m.w8(((R.esi + 0xc2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7a0255: mov byte ptr [esi + 0xc2], cl
        R.m.w8(((R.esi + 0xc7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7a025b: mov byte ptr [esi + 0xc7], cl
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7a0261: mov byte ptr [esi + 0x4a], cl
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a0264: mov cx, word ptr [esi + 0x40]
        R.push((R.ecx >>> 0)); // 7a0268: push ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7a0269: xor ebx, ebx
        R.push((R.eax >>> 0)); // 7a026b: push eax
        R.push(0x14); // 7a026c: push 0x14
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7a026e: lea ecx, [esp + 0x18]
        R.m.w16(((R.esi + 0x3c) | 0) >>> 0, 0x1); // 7a0272: mov word ptr [esi + 0x3c], 1
        R.m.w8(((R.esi + 0xc3) | 0) >>> 0, 0x1); // 7a0278: mov byte ptr [esi + 0xc3], 1
        R.m.w8(((R.esi + 0xc4) | 0) >>> 0, 0xa); // 7a027f: mov byte ptr [esi + 0xc4], 0xa
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a0286: mov byte ptr [esi + 0x43], al
        R.m.w8(((R.esi + 0xc5) | 0) >>> 0, 0x1); // 7a0289: mov byte ptr [esi + 0xc5], 1
        R.m.w8(((R.esi + 0xc6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a0290: mov byte ptr [esi + 0xc6], al
        R.m.w8(((R.esi + 0xbe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a0296: mov byte ptr [esi + 0xbe], al
        R.m.w8(((R.esi + 0xbf) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7a029c: mov byte ptr [esi + 0xbf], bl
        R.m.w8(((R.esi + 0xc0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7a02a2: mov byte ptr [esi + 0xc0], bl
        R.m.w8(((R.esi + 0xc1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7a02a8: mov byte ptr [esi + 0xc1], bl
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x7); // 7a02ae: mov byte ptr [esi + 0x49], 7
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 7a02b2: call 0x549f70
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a02b7: mov dx, word ptr [esp + 8]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7a02bc: mov eax, dword ptr [esi]
        R.m.w16(((R.esi + 0xb6) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 7a02be: mov word ptr [esi + 0xb6], dx
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 7a02c5: lea ecx, [esi + 0x3a]
        R.push((R.ebx >>> 0)); // 7a02c8: push ebx
        R.edx = (((R.esi + 0xa9) | 0)) | 0; // 7a02c9: lea edx, [esi + 0xa9]
        R.push((R.ecx >>> 0)); // 7a02cf: push ecx
        R.push((R.edx >>> 0)); // 7a02d0: push edx
        R.push(0xffffffff); // 7a02d1: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 7a02d3: mov ecx, esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 7a02d5: mov dword ptr [esp + 0x28], ebx
        R.m.w16(((R.esi + 0xb8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7a02d9: mov word ptr [esi + 0xb8], bx
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 7a02e0: call dword ptr [eax + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a02e3: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 7a02e7: mov dword ptr [esi + 0xba], eax
        R.esi = (R.pop()) | 0; // 7a02ed: pop esi
        R.eax = (0x1) | 0; // 7a02ee: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7a02f3: pop ebx
        /* fs */ // 7a02f4: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a02fb: add esp, 0x14
        return R.ret(0); // 7a02fe: ret 
      default: throw new Error(`f_7a0230: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
