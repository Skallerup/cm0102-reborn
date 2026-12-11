// 0x912eb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_912eb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x912eb0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x912eb0:
        R.push(0xffffffff); // 912eb0: push -1
        R.push(0x965748); // 912eb2: push 0x965748
        R.eax = (0) | 0; // 912eb7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 912ebd: push eax
        /* fs */ // 912ebe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 912ec5: sub esp, 8
        R.push((R.ebx >>> 0)); // 912ec8: push ebx
        R.push((R.esi >>> 0)); // 912ec9: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 912eca: mov esi, ecx
        R.eax = (0x2) | 0; // 912ecc: mov eax, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 912ed1: mov cl, 3
        R.push(0x5); // 912ed3: push 5
        R.m.w8(((R.esi + 0xc2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 912ed5: mov byte ptr [esi + 0xc2], cl
        R.m.w8(((R.esi + 0xc7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 912edb: mov byte ptr [esi + 0xc7], cl
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 912ee1: mov cx, word ptr [esi + 0x40]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 912ee5: xor ebx, ebx
        R.push((R.ecx >>> 0)); // 912ee7: push ecx
        R.push((R.eax >>> 0)); // 912ee8: push eax
        R.push(0x19); // 912ee9: push 0x19
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 912eeb: lea ecx, [esp + 0x18]
        R.m.w16(((R.esi + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 912eef: mov word ptr [esi + 0x3c], ax
        R.m.w8(((R.esi + 0xc3) | 0) >>> 0, 0x1); // 912ef3: mov byte ptr [esi + 0xc3], 1
        R.m.w8(((R.esi + 0xc4) | 0) >>> 0, 0xa); // 912efa: mov byte ptr [esi + 0xc4], 0xa
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 912f01: mov byte ptr [esi + 0x43], al
        R.m.w8(((R.esi + 0xc5) | 0) >>> 0, 0x1); // 912f04: mov byte ptr [esi + 0xc5], 1
        R.m.w8(((R.esi + 0xc6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 912f0b: mov byte ptr [esi + 0xc6], al
        R.m.w8(((R.esi + 0xbe) | 0) >>> 0, 0x1); // 912f11: mov byte ptr [esi + 0xbe], 1
        R.m.w8(((R.esi + 0xbf) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 912f18: mov byte ptr [esi + 0xbf], bl
        R.m.w8(((R.esi + 0xc0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 912f1e: mov byte ptr [esi + 0xc0], bl
        R.m.w8(((R.esi + 0xc1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 912f24: mov byte ptr [esi + 0xc1], bl
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 912f2a: call 0x549f70
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 912f2f: mov dx, word ptr [esp + 8]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 912f34: mov eax, dword ptr [esi]
        R.m.w16(((R.esi + 0xb6) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 912f36: mov word ptr [esi + 0xb6], dx
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 912f3d: lea ecx, [esi + 0x3a]
        R.push((R.ebx >>> 0)); // 912f40: push ebx
        R.edx = (((R.esi + 0xa9) | 0)) | 0; // 912f41: lea edx, [esi + 0xa9]
        R.push((R.ecx >>> 0)); // 912f47: push ecx
        R.push((R.edx >>> 0)); // 912f48: push edx
        R.push(0xffffffff); // 912f49: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 912f4b: mov ecx, esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 912f4d: mov dword ptr [esp + 0x28], ebx
        R.m.w16(((R.esi + 0xb8) | 0) >>> 0, 0x1); // 912f51: mov word ptr [esi + 0xb8], 1
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 912f5a: call dword ptr [eax + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 912f5d: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 912f61: mov dword ptr [esi + 0xba], eax
        R.esi = (R.pop()) | 0; // 912f67: pop esi
        R.eax = (0x1) | 0; // 912f68: mov eax, 1
        R.ebx = (R.pop()) | 0; // 912f6d: pop ebx
        /* fs */ // 912f6e: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 912f75: add esp, 0x14
        return R.ret(0); // 912f78: ret 
      default: throw new Error(`f_912eb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
