// 0x5e1cd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=1, 5e8290=9, 5fa730=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e1cd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e1cd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5e1cd0:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 5e1cd0: sub esp, 0x210
        R.push((R.ebx >>> 0)); // 5e1cd6: push ebx
        R.push((R.esi >>> 0)); // 5e1cd7: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5e1cd8: mov esi, ecx
        R.push(0x30); // 5e1cda: push 0x30
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5e1cdc: xor ebx, ebx
        R.m.w32(((R.esi + 0xf2) | 0) >>> 0, 0xc); // 5e1cde: mov dword ptr [esi + 0xf2], 0xc
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5e1ce8: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e1ced: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5e1cf0: cmp eax, ebx
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.eax >>> 0)); // 5e1cf2: mov dword ptr [esi + 0xee], eax
        if (!R.zf) { pc = 0x5e1d61; continue; } // 5e1cf8: jne 0x5e1d61
        pc = 0x5e1cfa; continue;
      case 0x5e1cfa:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 5e1cfa: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 5e1cfe: lea ecx, [esp + 0x118]
        R.push((R.eax >>> 0)); // 5e1d05: push eax
        R.push((R.ecx >>> 0)); // 5e1d06: push ecx
        R.push((R.ebx >>> 0)); // 5e1d07: push ebx
        R.push((R.ebx >>> 0)); // 5e1d08: push ebx
        R.push(0x9cd640); // 5e1d09: push 0x9cd640
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5e1d0e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e1d13: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 5e1d16: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 5e1d1a: lea eax, [esp + 0x118]
        R.push(0x37b); // 5e1d21: push 0x37b
        R.push((R.edx >>> 0)); // 5e1d26: push edx
        R.push((R.eax >>> 0)); // 5e1d27: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5e1d28: call 0x90d130
        R.push((R.eax >>> 0)); // 5e1d2d: push eax
        R.push(0x9870e8); // 5e1d2e: push 0x9870e8
        R.push(0xae24d0); // 5e1d33: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5e1d38: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5e1d3d: push ebx
        R.push(0xae24d0); // 5e1d3e: push 0xae24d0
        R.push(0x9870e0); // 5e1d43: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5e1d48: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5e1d4d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5e1d50: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e1d56: xor eax, eax
        R.esi = (R.pop()) | 0; // 5e1d58: pop esi
        R.ebx = (R.pop()) | 0; // 5e1d59: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 5e1d5a: add esp, 0x210
        return R.ret(0); // 5e1d60: ret 
      case 0x5e1d61:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e1d61: mov ax, word ptr [esi + 0x40]
        R.sub(((R.eax >>> 0) & 0xffff), 0x7d1, 16); // 5e1d65: cmp ax, 0x7d1
        if (!R.zf) { pc = 0x5e1f35; continue; } // 5e1d69: jne 0x5e1f35
        pc = 0x5e1d6f; continue;
      case 0x5e1d6f:
        R.eax = (R.m.u32(((0x9cf29c) | 0) >>> 0)) | 0; // 5e1d6f: mov eax, dword ptr [0x9cf29c]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5e1d74: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5e1d7a: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5e1d7d: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e1d80: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 5e1d82: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 5e1d85: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 5e1d86: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 5e1d8b: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 5e1d91: mov dword ptr [ecx], eax
        R.eax = (R.m.u32(((0x9cf260) | 0) >>> 0)) | 0; // 5e1d93: mov eax, dword ptr [0x9cf260]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5e1d98: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5e1d9b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e1d9e: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5e1da0: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 5e1da5: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 5e1da8: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 5e1da9: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 5e1dae: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5e1db4: mov dword ptr [edx + 4], eax
        R.eax = (R.m.u32(((0x9cf2a8) | 0) >>> 0)) | 0; // 5e1db7: mov eax, dword ptr [0x9cf2a8]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5e1dbc: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5e1dc2: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5e1dc5: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e1dc8: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 5e1dca: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 5e1dcd: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 5e1dce: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 5e1dd3: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 5e1dd9: mov dword ptr [ecx + 8], eax
        R.eax = (R.m.u32(((0x9cf294) | 0) >>> 0)) | 0; // 5e1ddc: mov eax, dword ptr [0x9cf294]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5e1de1: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5e1de4: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e1de7: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5e1de9: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 5e1dee: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 5e1df1: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 5e1df2: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 5e1df7: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 5e1dfd: mov dword ptr [edx + 0xc], eax
        R.eax = (R.m.u32(((0x9cf3d0) | 0) >>> 0)) | 0; // 5e1e00: mov eax, dword ptr [0x9cf3d0]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5e1e05: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5e1e0b: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5e1e0e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e1e11: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 5e1e13: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 5e1e16: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 5e1e17: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 5e1e1c: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5e1e22: mov dword ptr [ecx + 0x10], eax
        R.eax = (R.m.u32(((0x9cf33c) | 0) >>> 0)) | 0; // 5e1e25: mov eax, dword ptr [0x9cf33c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5e1e2a: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5e1e2d: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e1e30: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5e1e32: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 5e1e37: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 5e1e3a: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 5e1e3b: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 5e1e40: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5e1e46: mov dword ptr [edx + 0x14], eax
        R.eax = (R.m.u32(((0x9cf2d4) | 0) >>> 0)) | 0; // 5e1e49: mov eax, dword ptr [0x9cf2d4]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5e1e4e: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5e1e54: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5e1e57: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e1e5a: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 5e1e5c: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 5e1e5f: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 5e1e60: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 5e1e65: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5e1e6b: mov dword ptr [ecx + 0x18], eax
        R.eax = (R.m.u32(((0x9cf428) | 0) >>> 0)) | 0; // 5e1e6e: mov eax, dword ptr [0x9cf428]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5e1e73: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5e1e76: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e1e79: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5e1e7b: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 5e1e80: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 5e1e83: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 5e1e84: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 5e1e89: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5e1e8f: mov dword ptr [edx + 0x1c], eax
        R.eax = (R.m.u32(((0x9cf4f4) | 0) >>> 0)) | 0; // 5e1e92: mov eax, dword ptr [0x9cf4f4]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5e1e97: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5e1e9d: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5e1ea0: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e1ea3: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 5e1ea5: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 5e1ea8: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 5e1ea9: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 5e1eae: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5e1eb4: mov dword ptr [ecx + 0x20], eax
        R.eax = (R.m.u32(((0x9cf504) | 0) >>> 0)) | 0; // 5e1eb7: mov eax, dword ptr [0x9cf504]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5e1ebc: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5e1ebf: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e1ec2: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5e1ec4: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 5e1ec9: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 5e1ecc: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 5e1ecd: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 5e1ed2: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5e1ed8: mov dword ptr [edx + 0x24], eax
        R.eax = (R.m.u32(((0x9cf420) | 0) >>> 0)) | 0; // 5e1edb: mov eax, dword ptr [0x9cf420]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5e1ee0: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5e1ee6: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5e1ee9: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e1eec: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 5e1eee: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 5e1ef1: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 5e1ef2: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 5e1ef7: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5e1efd: mov dword ptr [ecx + 0x28], eax
        R.eax = (R.m.u32(((0x9cf254) | 0) >>> 0)) | 0; // 5e1f00: mov eax, dword ptr [0x9cf254]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5e1f05: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5e1f08: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e1f0b: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5e1f0d: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 5e1f12: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 5e1f15: push ecx
        R.call(0x53b3d0, { n: 12, thisEcx: false, calleeClean: false }); // 5e1f16: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 5e1f1b: mov edx, dword ptr [esi + 0xee]
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 5e1f21: add esp, 0x30
        R.m.w32(((R.edx + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 5e1f24: mov dword ptr [edx + 0x2c], eax
        R.esi = (R.pop()) | 0; // 5e1f27: pop esi
        R.eax = (0x1) | 0; // 5e1f28: mov eax, 1
        R.ebx = (R.pop()) | 0; // 5e1f2d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 5e1f2e: add esp, 0x210
        return R.ret(0); // 5e1f34: ret 
      case 0x5e1f35:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5e1f35: or ecx, 0xffffffff
        R.push((R.ebp >>> 0)); // 5e1f38: push ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5e1f39: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 5e1f3d: mov dword ptr [esp + 0x18], ecx
        R.push((R.edi >>> 0)); // 5e1f41: push edi
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5e1f42: lea ecx, [esp + 0x1c]
        R.push(0x1); // 5e1f46: push 1
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 5e1f48: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 5e1f4c: push ecx
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 5e1f4d: mov ecx, dword ptr [0xb5e134]
        R.push((R.edx >>> 0)); // 5e1f53: push edx
        R.push((R.eax >>> 0)); // 5e1f54: push eax
        R.eax = (R.m.u32(((0x9cf7a8) | 0) >>> 0)) | 0; // 5e1f55: mov eax, dword ptr [0x9cf7a8]
        R.push((R.eax >>> 0)); // 5e1f5a: push eax
        R.call(0x5fa730, { n: 5, thisEcx: true, calleeClean: true }); // 5e1f5b: call 0x5fa730
        R.ebp = ((R.ebp & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5e1f60: movsx bp, al
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 5e1f64: cmp bp, bx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e1f67: mov byte ptr [esp + 0x13], al
        if (R.cLE) { pc = 0x5e1fa2; continue; } // 5e1f6b: jle 0x5e1fa2
        pc = 0x5e1f6d; continue;
      case 0x5e1f6d:
        R.edi = (((R.esp + 0x18) | 0)) | 0; // 5e1f6d: lea edi, [esp + 0x18]
        pc = 0x5e1f71; continue;
      case 0x5e1f71:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5e1f71: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5e1f73: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5e1f79: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5e1f7c: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e1f7f: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 5e1f81: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 5e1f84: push eax
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 5e1f85: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 5e1f8a: mov edx, dword ptr [esi + 0xee]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e1f90: add esp, 4
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e1f93: movsx ecx, bx
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5e1f96: inc ebx
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 5e1f97: add edi, 4
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 5e1f9a: cmp bx, bp
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 5e1f9d: mov dword ptr [edx + ecx*4], eax
        if (R.cL) { pc = 0x5e1f71; continue; } // 5e1fa0: jl 0x5e1f71
        pc = 0x5e1fa2; continue;
      case 0x5e1fa2:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5e1fa2: mov eax, dword ptr [0xae2350]
        R.edi = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5e1fa7: mov edi, dword ptr [0xae23a8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e1fad: test eax, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 5e1faf: mov dword ptr [esp + 0x14], 0
        if (R.cLE) { pc = 0x5e2072; continue; } // 5e1fb7: jle 0x5e2072
        pc = 0x5e1fbd; continue;
      case 0x5e1fbd:
        R.ecx = (R.m.u32(((R.esi + 0xf2) | 0) >>> 0)) | 0; // 5e1fbd: mov ecx, dword ptr [esi + 0xf2]
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e1fc3: movsx eax, bx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5e1fc6: cmp eax, ecx
        if (!R.cL) { pc = 0x5e2072; continue; } // 5e1fc8: jge 0x5e2072
        pc = 0x5e1fce; continue;
      case 0x5e1fce:
        R.eax = (R.m.u32(((R.edi + 0x71) | 0) >>> 0)) | 0; // 5e1fce: mov eax, dword ptr [edi + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e1fd1: test eax, eax
        if (R.zf) { pc = 0x5e1fe1; continue; } // 5e1fd3: je 0x5e1fe1
        pc = 0x5e1fd5; continue;
      case 0x5e1fd5:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e1fd5: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 5e1fd7: mov ecx, dword ptr [0x9cfa1c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5e1fdd: cmp eax, ecx
        if (R.zf) { pc = 0x5e2013; continue; } // 5e1fdf: je 0x5e2013
        pc = 0x5e1fe1; continue;
      case 0x5e1fe1:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e1fe1: mov ax, word ptr [esi + 0x40]
        R.sub(((R.eax >>> 0) & 0xffff), 0x7cf, 16); // 5e1fe5: cmp ax, 0x7cf
        if (!R.zf) { pc = 0x5e1ffc; continue; } // 5e1fe9: jne 0x5e1ffc
        pc = 0x5e1feb; continue;
      case 0x5e1feb:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5e1feb: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((0x9cf36c) | 0) >>> 0)) | 0; // 5e1fed: mov edx, dword ptr [0x9cf36c]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5e1ff3: cmp ecx, edx
        if (R.zf) { pc = 0x5e2013; continue; } // 5e1ff5: je 0x5e2013
        pc = 0x5e1ff7; continue;
      case 0x5e1ff7:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5e1ff7: cmp ax, ax
        if (R.zf) { pc = 0x5e2007; continue; } // 5e1ffa: je 0x5e2007
        pc = 0x5e1ffc; continue;
      case 0x5e1ffc:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5e1ffc: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((0x9cf280) | 0) >>> 0)) | 0; // 5e1ffe: mov eax, dword ptr [0x9cf280]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5e2003: cmp edx, eax
        if (R.zf) { pc = 0x5e2013; continue; } // 5e2005: je 0x5e2013
        pc = 0x5e2007; continue;
      case 0x5e2007:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5e2007: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((0x9cf3d0) | 0) >>> 0)) | 0; // 5e2009: mov ecx, dword ptr [0x9cf3d0]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5e200f: cmp eax, ecx
        if (!R.zf) { pc = 0x5e2052; continue; } // 5e2011: jne 0x5e2052
        pc = 0x5e2013; continue;
      case 0x5e2013:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e2013: mov cl, byte ptr [esp + 0x13]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5e2017: xor ebp, ebp
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5e2019: test cl, cl
        if (R.cLE) { pc = 0x5e203c; continue; } // 5e201b: jle 0x5e203c
        pc = 0x5e201d; continue;
      case 0x5e201d:
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 5e201d: mov eax, dword ptr [esi + 0xee]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5e2023: movsx ecx, cl
        pc = 0x5e2026; continue;
      case 0x5e2026:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e2026: mov edx, dword ptr [eax]
        R.sub(R.m.u32(((R.edx + 0x53) | 0) >>> 0), (R.edi >>> 0), 32); // 5e2028: cmp dword ptr [edx + 0x53], edi
        if (!R.zf) { pc = 0x5e2032; continue; } // 5e202b: jne 0x5e2032
        pc = 0x5e202d; continue;
      case 0x5e202d:
        R.ebp = (0x1) | 0; // 5e202d: mov ebp, 1
        pc = 0x5e2032; continue;
      case 0x5e2032:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 5e2032: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5e2035: dec ecx
        if (!R.zf) { pc = 0x5e2026; continue; } // 5e2036: jne 0x5e2026
        pc = 0x5e2038; continue;
      case 0x5e2038:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5e2038: test ebp, ebp
        if (!R.zf) { pc = 0x5e2052; continue; } // 5e203a: jne 0x5e2052
        pc = 0x5e203c; continue;
      case 0x5e203c:
        R.push((R.edi >>> 0)); // 5e203c: push edi
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 5e203d: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 5e2042: mov edx, dword ptr [esi + 0xee]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e2048: add esp, 4
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e204b: movsx ecx, bx
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5e204e: inc ebx
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 5e204f: mov dword ptr [edx + ecx*4], eax
        pc = 0x5e2052; continue;
      case 0x5e2052:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e2052: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5e2056: mov ecx, dword ptr [0xae2350]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e205c: inc eax
        R.edi = (R.add((R.edi >>> 0), 0x122, 32)) | 0; // 5e205d: add edi, 0x122
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5e2063: mov dword ptr [esp + 0x14], eax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e2067: movsx eax, ax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5e206a: cmp eax, ecx
        if (R.cL) { pc = 0x5e1fbd; continue; } // 5e206c: jl 0x5e1fbd
        pc = 0x5e2072; continue;
      case 0x5e2072:
        R.ecx = (R.m.u32(((R.esi + 0xf2) | 0) >>> 0)) | 0; // 5e2072: mov ecx, dword ptr [esi + 0xf2]
        R.edi = (R.pop()) | 0; // 5e2078: pop edi
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e2079: movsx eax, bx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5e207c: cmp eax, ecx
        R.ebp = (R.pop()) | 0; // 5e207e: pop ebp
        if (R.zf) { pc = 0x5e20ef; continue; } // 5e207f: je 0x5e20ef
        pc = 0x5e2081; continue;
      case 0x5e2081:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 5e2081: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 5e2088: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 5e208c: push ecx
        R.push((R.edx >>> 0)); // 5e208d: push edx
        R.push(0x0); // 5e208e: push 0
        R.push(0x0); // 5e2090: push 0
        R.push(0x9cd640); // 5e2092: push 0x9cd640
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5e2097: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e209c: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 5e209f: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5e20a6: lea ecx, [esp + 0x18]
        R.push(0x3bc); // 5e20aa: push 0x3bc
        R.push((R.eax >>> 0)); // 5e20af: push eax
        R.push((R.ecx >>> 0)); // 5e20b0: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5e20b1: call 0x90d130
        R.push((R.eax >>> 0)); // 5e20b6: push eax
        R.push(0x9870e8); // 5e20b7: push 0x9870e8
        R.push(0xae24d0); // 5e20bc: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5e20c1: call 0x944c9f
        R.push(0x0); // 5e20c6: push 0
        R.push(0xae24d0); // 5e20c8: push 0xae24d0
        R.push(0x9870e0); // 5e20cd: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5e20d2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5e20d7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5e20da: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e20e4: xor eax, eax
        R.esi = (R.pop()) | 0; // 5e20e6: pop esi
        R.ebx = (R.pop()) | 0; // 5e20e7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 5e20e8: add esp, 0x210
        return R.ret(0); // 5e20ee: ret 
      case 0x5e20ef:
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 5e20ef: mov edx, dword ptr [esi + 0xee]
        R.push(0x4b07d0); // 5e20f5: push 0x4b07d0
        R.push(0x4); // 5e20fa: push 4
        R.push((R.eax >>> 0)); // 5e20fc: push eax
        R.push((R.edx >>> 0)); // 5e20fd: push edx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 5e20fe: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5e2103: add esp, 0x10
        R.eax = (0x1) | 0; // 5e2106: mov eax, 1
        R.esi = (R.pop()) | 0; // 5e210b: pop esi
        R.ebx = (R.pop()) | 0; // 5e210c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 5e210d: add esp, 0x210
        return R.ret(0); // 5e2113: ret 
      default: throw new Error(`f_5e1cd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
