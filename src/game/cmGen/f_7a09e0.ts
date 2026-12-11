// 0x7a09e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b4f0=1, 5e8290=9, 5fa730=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=2, 9452ca=1t, 945333=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a09e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a09e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a09e0:
        R.esp = (R.sub((R.esp >>> 0), 0x214, 32)) | 0; // 7a09e0: sub esp, 0x214
        R.push((R.ebx >>> 0)); // 7a09e6: push ebx
        R.push((R.ebp >>> 0)); // 7a09e7: push ebp
        R.push((R.esi >>> 0)); // 7a09e8: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7a09e9: mov esi, ecx
        R.push((R.edi >>> 0)); // 7a09eb: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7a09ec: xor edi, edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7a09ee: xor ebx, ebx
        R.sub(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 0x7d0, 16); // 7a09f0: cmp word ptr [esi + 0x40], 0x7d0
        R.m.w32(((R.esi + 0xf2) | 0) >>> 0, 0x10); // 7a09f6: mov dword ptr [esi + 0xf2], 0x10
        if (!R.zf) { pc = 0x7a0ca7; continue; } // 7a0a00: jne 0x7a0ca7
        pc = 0x7a0a06; continue;
      case 0x7a0a06:
        R.push(0x40); // 7a0a06: push 0x40
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 7a0a08: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a0a0d: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7a0a10: cmp eax, edi
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.eax >>> 0)); // 7a0a12: mov dword ptr [esi + 0xee], eax
        if (!R.zf) { pc = 0x7a0a4d; continue; } // 7a0a18: jne 0x7a0a4d
        pc = 0x7a0a1a; continue;
      case 0x7a0a1a:
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 7a0a1a: lea eax, [esp + 0x24]
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 7a0a1e: lea ecx, [esp + 0x124]
        R.push((R.eax >>> 0)); // 7a0a25: push eax
        R.push((R.ecx >>> 0)); // 7a0a26: push ecx
        R.push((R.edi >>> 0)); // 7a0a27: push edi
        R.push((R.edi >>> 0)); // 7a0a28: push edi
        R.push(0xa6a360); // 7a0a29: push 0xa6a360
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7a0a2e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a0a33: add esp, 0x14
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 7a0a36: lea edx, [esp + 0x24]
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 7a0a3a: lea eax, [esp + 0x124]
        R.push(0x337); // 7a0a41: push 0x337
        R.push((R.edx >>> 0)); // 7a0a46: push edx
        R.push((R.eax >>> 0)); // 7a0a47: push eax
        pc = 0x7a0e74; continue; // 7a0a48: jmp 0x7a0e74
      case 0x7a0a4d:
        R.eax = (R.m.u32(((0x9cf224) | 0) >>> 0)) | 0; // 7a0a4d: mov eax, dword ptr [0x9cf224]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7a0a52: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7a0a58: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7a0a5b: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a0a5e: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 7a0a60: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 7a0a63: push eax
        R.call(0x53b4f0, { n: 0, thisEcx: false, calleeClean: false }); // 7a0a64: call 0x53b4f0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a0a69: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 7a0a6f: mov dword ptr [ecx], eax
        R.eax = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 7a0a71: mov eax, dword ptr [0x9cf360]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7a0a76: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7a0a79: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a0a7c: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7a0a7e: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 7a0a83: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 7a0a86: push ecx
        R.call(0x53b4f0, { n: 0, thisEcx: false, calleeClean: false }); // 7a0a87: call 0x53b4f0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a0a8c: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 7a0a92: mov dword ptr [edx + 4], eax
        R.eax = (R.m.u32(((0x9cf400) | 0) >>> 0)) | 0; // 7a0a95: mov eax, dword ptr [0x9cf400]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7a0a9a: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7a0aa0: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7a0aa3: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a0aa6: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 7a0aa8: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 7a0aab: push eax
        R.call(0x53b4f0, { n: 0, thisEcx: false, calleeClean: false }); // 7a0aac: call 0x53b4f0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a0ab1: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 7a0ab7: mov dword ptr [ecx + 8], eax
        R.eax = (R.m.u32(((0x9cf33c) | 0) >>> 0)) | 0; // 7a0aba: mov eax, dword ptr [0x9cf33c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7a0abf: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7a0ac2: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a0ac5: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7a0ac7: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 7a0acc: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 7a0acf: push ecx
        R.call(0x53b4f0, { n: 0, thisEcx: false, calleeClean: false }); // 7a0ad0: call 0x53b4f0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a0ad5: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 7a0adb: mov dword ptr [edx + 0xc], eax
        R.eax = (R.m.u32(((0x9cf4f8) | 0) >>> 0)) | 0; // 7a0ade: mov eax, dword ptr [0x9cf4f8]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7a0ae3: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7a0ae9: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7a0aec: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a0aef: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 7a0af1: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 7a0af4: push eax
        R.call(0x53b4f0, { n: 0, thisEcx: false, calleeClean: false }); // 7a0af5: call 0x53b4f0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a0afa: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7a0b00: mov dword ptr [ecx + 0x10], eax
        R.eax = (R.m.u32(((0x9cf2b8) | 0) >>> 0)) | 0; // 7a0b03: mov eax, dword ptr [0x9cf2b8]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7a0b08: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7a0b0b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a0b0e: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7a0b10: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 7a0b15: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 7a0b18: push ecx
        R.call(0x53b4f0, { n: 0, thisEcx: false, calleeClean: false }); // 7a0b19: call 0x53b4f0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a0b1e: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7a0b24: mov dword ptr [edx + 0x14], eax
        R.eax = (R.m.u32(((0x9cf27c) | 0) >>> 0)) | 0; // 7a0b27: mov eax, dword ptr [0x9cf27c]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7a0b2c: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7a0b32: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7a0b35: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a0b38: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 7a0b3a: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 7a0b3d: push eax
        R.call(0x53b4f0, { n: 0, thisEcx: false, calleeClean: false }); // 7a0b3e: call 0x53b4f0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a0b43: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 7a0b49: mov dword ptr [ecx + 0x18], eax
        R.eax = (R.m.u32(((0x9cf380) | 0) >>> 0)) | 0; // 7a0b4c: mov eax, dword ptr [0x9cf380]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7a0b51: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7a0b54: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a0b57: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7a0b59: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 7a0b5e: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 7a0b61: push ecx
        R.call(0x53b4f0, { n: 0, thisEcx: false, calleeClean: false }); // 7a0b62: call 0x53b4f0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a0b67: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 7a0b6d: mov dword ptr [edx + 0x1c], eax
        R.eax = (R.m.u32(((0x9cf480) | 0) >>> 0)) | 0; // 7a0b70: mov eax, dword ptr [0x9cf480]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7a0b75: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7a0b7b: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7a0b7e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a0b81: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 7a0b83: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 7a0b86: push eax
        R.call(0x53b4f0, { n: 0, thisEcx: false, calleeClean: false }); // 7a0b87: call 0x53b4f0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a0b8c: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 7a0b92: mov dword ptr [ecx + 0x20], eax
        R.eax = (R.m.u32(((0x9cf36c) | 0) >>> 0)) | 0; // 7a0b95: mov eax, dword ptr [0x9cf36c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7a0b9a: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7a0b9d: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a0ba0: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7a0ba2: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 7a0ba7: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 7a0baa: push ecx
        R.call(0x53b4f0, { n: 0, thisEcx: false, calleeClean: false }); // 7a0bab: call 0x53b4f0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a0bb0: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 7a0bb6: mov dword ptr [edx + 0x24], eax
        R.eax = (R.m.u32(((0x9cf260) | 0) >>> 0)) | 0; // 7a0bb9: mov eax, dword ptr [0x9cf260]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7a0bbe: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7a0bc4: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7a0bc7: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a0bca: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 7a0bcc: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 7a0bcf: push eax
        R.call(0x53b4f0, { n: 0, thisEcx: false, calleeClean: false }); // 7a0bd0: call 0x53b4f0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a0bd5: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 7a0bdb: mov dword ptr [ecx + 0x28], eax
        R.eax = (R.m.u32(((0x9cf470) | 0) >>> 0)) | 0; // 7a0bde: mov eax, dword ptr [0x9cf470]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7a0be3: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7a0be6: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a0be9: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7a0beb: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 7a0bf0: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 7a0bf3: push ecx
        R.call(0x53b4f0, { n: 0, thisEcx: false, calleeClean: false }); // 7a0bf4: call 0x53b4f0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a0bf9: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 7a0bff: mov dword ptr [edx + 0x2c], eax
        R.eax = (R.m.u32(((0x9cf294) | 0) >>> 0)) | 0; // 7a0c02: mov eax, dword ptr [0x9cf294]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7a0c07: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7a0c0d: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7a0c10: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a0c13: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 7a0c15: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 7a0c18: push eax
        R.call(0x53b4f0, { n: 0, thisEcx: false, calleeClean: false }); // 7a0c19: call 0x53b4f0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a0c1e: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 7a0c24: mov dword ptr [ecx + 0x30], eax
        R.eax = (R.m.u32(((0x9cf3d8) | 0) >>> 0)) | 0; // 7a0c27: mov eax, dword ptr [0x9cf3d8]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7a0c2c: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7a0c2f: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a0c32: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7a0c34: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 7a0c39: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 7a0c3c: push ecx
        R.call(0x53b4f0, { n: 0, thisEcx: false, calleeClean: false }); // 7a0c3d: call 0x53b4f0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a0c42: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 7a0c48: mov dword ptr [edx + 0x34], eax
        R.eax = (R.m.u32(((0x9cf484) | 0) >>> 0)) | 0; // 7a0c4b: mov eax, dword ptr [0x9cf484]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7a0c50: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7a0c56: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7a0c59: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a0c5c: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 7a0c5e: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 7a0c61: push eax
        R.call(0x53b4f0, { n: 0, thisEcx: false, calleeClean: false }); // 7a0c62: call 0x53b4f0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a0c67: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 7a0c6d: mov dword ptr [ecx + 0x38], eax
        R.eax = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 7a0c70: mov eax, dword ptr [0x9cf488]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7a0c75: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7a0c78: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a0c7b: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7a0c7d: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 7a0c82: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 7a0c85: push ecx
        R.call(0x53b4f0, { n: 16, thisEcx: false, calleeClean: false }); // 7a0c86: call 0x53b4f0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a0c8b: mov edx, dword ptr [esi + 0xee]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 7a0c91: add esp, 0x40
        R.m.w32(((R.edx + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 7a0c94: mov dword ptr [edx + 0x3c], eax
        R.eax = (0x1) | 0; // 7a0c97: mov eax, 1
        R.edi = (R.pop()) | 0; // 7a0c9c: pop edi
        R.esi = (R.pop()) | 0; // 7a0c9d: pop esi
        R.ebp = (R.pop()) | 0; // 7a0c9e: pop ebp
        R.ebx = (R.pop()) | 0; // 7a0c9f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 7a0ca0: add esp, 0x214
        return R.ret(0); // 7a0ca6: ret 
      case 0x7a0ca7:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 7a0ca7: mov eax, dword ptr [0xae2350]
        R.ecx = (((R.eax * 4) | 0)) | 0; // 7a0cac: lea ecx, [eax*4]
        R.push((R.ecx >>> 0)); // 7a0cb3: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 7a0cb4: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a0cb9: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7a0cbc: cmp eax, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7a0cbe: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x7a0cf7; continue; } // 7a0cc2: jne 0x7a0cf7
        pc = 0x7a0cc4; continue;
      case 0x7a0cc4:
        R.edx = (((R.esp + 0x124) | 0)) | 0; // 7a0cc4: lea edx, [esp + 0x124]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 7a0ccb: lea eax, [esp + 0x24]
        R.push((R.edx >>> 0)); // 7a0ccf: push edx
        R.push((R.eax >>> 0)); // 7a0cd0: push eax
        R.push((R.edi >>> 0)); // 7a0cd1: push edi
        R.push((R.edi >>> 0)); // 7a0cd2: push edi
        R.push(0xa6a360); // 7a0cd3: push 0xa6a360
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7a0cd8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a0cdd: add esp, 0x14
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 7a0ce0: lea ecx, [esp + 0x124]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 7a0ce7: lea edx, [esp + 0x24]
        R.push(0x356); // 7a0ceb: push 0x356
        R.push((R.ecx >>> 0)); // 7a0cf0: push ecx
        R.push((R.edx >>> 0)); // 7a0cf1: push edx
        pc = 0x7a0e74; continue; // 7a0cf2: jmp 0x7a0e74
      case 0x7a0cf7:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a0cf7: mov dx, word ptr [esi + 0x40]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 7a0cfb: lea eax, [esp + 0x20]
        R.push(0x1); // 7a0cff: push 1
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7a0d01: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 7a0d05: push eax
        R.eax = (R.m.u32(((0x9cf7a0) | 0) >>> 0)) | 0; // 7a0d06: mov eax, dword ptr [0x9cf7a0]
        R.push((R.ecx >>> 0)); // 7a0d0b: push ecx
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 7a0d0c: mov ecx, dword ptr [0xb5e134]
        R.push((R.edx >>> 0)); // 7a0d12: push edx
        R.push((R.eax >>> 0)); // 7a0d13: push eax
        R.call(0x5fa730, { n: 5, thisEcx: true, calleeClean: true }); // 7a0d14: call 0x5fa730
        R.ebp = ((R.ebp & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 7a0d19: movsx bp, al
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 7a0d1d: cmp bp, di
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a0d20: mov byte ptr [esp + 0x17], al
        if (R.cLE) { pc = 0x7a0d5b; continue; } // 7a0d24: jle 0x7a0d5b
        pc = 0x7a0d26; continue;
      case 0x7a0d26:
        R.edi = (((R.esp + 0x1c) | 0)) | 0; // 7a0d26: lea edi, [esp + 0x1c]
        pc = 0x7a0d2a; continue;
      case 0x7a0d2a:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7a0d2a: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7a0d2c: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7a0d32: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7a0d35: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a0d38: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 7a0d3a: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 7a0d3d: push eax
        R.call(0x53b4f0, { n: 1, thisEcx: false, calleeClean: false }); // 7a0d3e: call 0x53b4f0
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7a0d43: mov edx, dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a0d47: add esp, 4
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a0d4a: movsx ecx, bx
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 7a0d4d: inc ebx
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 7a0d4e: add edi, 4
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 7a0d51: cmp bx, bp
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 7a0d54: mov dword ptr [edx + ecx*4], eax
        if (R.cL) { pc = 0x7a0d2a; continue; } // 7a0d57: jl 0x7a0d2a
        pc = 0x7a0d59; continue;
      case 0x7a0d59:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7a0d59: xor edi, edi
        pc = 0x7a0d5b; continue;
      case 0x7a0d5b:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 7a0d5b: mov eax, dword ptr [0xae2350]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 7a0d60: mov dword ptr [esp + 0x18], edi
        R.edi = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7a0d64: mov edi, dword ptr [0xae23a8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a0d6a: test eax, eax
        if (R.cLE) { pc = 0x7a0e0f; continue; } // 7a0d6c: jle 0x7a0e0f
        pc = 0x7a0d72; continue;
      case 0x7a0d72:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7a0d72: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((0x9cf45c) | 0) >>> 0)) | 0; // 7a0d74: mov ecx, dword ptr [0x9cf45c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7a0d7a: cmp eax, ecx
        if (R.zf) { pc = 0x7a0def; continue; } // 7a0d7c: je 0x7a0def
        pc = 0x7a0d7e; continue;
      case 0x7a0d7e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2e4) | 0) >>> 0), 32); // 7a0d7e: cmp eax, dword ptr [0x9cf2e4]
        if (R.zf) { pc = 0x7a0def; continue; } // 7a0d84: je 0x7a0def
        pc = 0x7a0d86; continue;
      case 0x7a0d86:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf510) | 0) >>> 0), 32); // 7a0d86: cmp eax, dword ptr [0x9cf510]
        if (R.zf) { pc = 0x7a0def; continue; } // 7a0d8c: je 0x7a0def
        pc = 0x7a0d8e; continue;
      case 0x7a0d8e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2dc) | 0) >>> 0), 32); // 7a0d8e: cmp eax, dword ptr [0x9cf2dc]
        if (R.zf) { pc = 0x7a0def; continue; } // 7a0d94: je 0x7a0def
        pc = 0x7a0d96; continue;
      case 0x7a0d96:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf3e4) | 0) >>> 0), 32); // 7a0d96: cmp eax, dword ptr [0x9cf3e4]
        if (R.zf) { pc = 0x7a0def; continue; } // 7a0d9c: je 0x7a0def
        pc = 0x7a0d9e; continue;
      case 0x7a0d9e:
        R.sub(R.m.u8(((R.edi + 0x75) | 0) >>> 0), 0x6, 8); // 7a0d9e: cmp byte ptr [edi + 0x75], 6
        if (R.zf) { pc = 0x7a0def; continue; } // 7a0da2: je 0x7a0def
        pc = 0x7a0da4; continue;
      case 0x7a0da4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf408) | 0) >>> 0), 32); // 7a0da4: cmp eax, dword ptr [0x9cf408]
        if (R.zf) { pc = 0x7a0def; continue; } // 7a0daa: je 0x7a0def
        pc = 0x7a0dac; continue;
      case 0x7a0dac:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4a8) | 0) >>> 0), 32); // 7a0dac: cmp eax, dword ptr [0x9cf4a8]
        if (R.zf) { pc = 0x7a0def; continue; } // 7a0db2: je 0x7a0def
        pc = 0x7a0db4; continue;
      case 0x7a0db4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a0db4: mov cl, byte ptr [esp + 0x17]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7a0db8: xor edx, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7a0dba: test cl, cl
        if (R.cLE) { pc = 0x7a0ddb; continue; } // 7a0dbc: jle 0x7a0ddb
        pc = 0x7a0dbe; continue;
      case 0x7a0dbe:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a0dbe: mov eax, dword ptr [esp + 0x10]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7a0dc2: movsx ecx, cl
        pc = 0x7a0dc5; continue;
      case 0x7a0dc5:
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7a0dc5: mov ebp, dword ptr [eax]
        R.sub(R.m.u32(((R.ebp + 0x53) | 0) >>> 0), (R.edi >>> 0), 32); // 7a0dc7: cmp dword ptr [ebp + 0x53], edi
        if (!R.zf) { pc = 0x7a0dd1; continue; } // 7a0dca: jne 0x7a0dd1
        pc = 0x7a0dcc; continue;
      case 0x7a0dcc:
        R.edx = (0x1) | 0; // 7a0dcc: mov edx, 1
        pc = 0x7a0dd1; continue;
      case 0x7a0dd1:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 7a0dd1: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7a0dd4: dec ecx
        if (!R.zf) { pc = 0x7a0dc5; continue; } // 7a0dd5: jne 0x7a0dc5
        pc = 0x7a0dd7; continue;
      case 0x7a0dd7:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7a0dd7: test edx, edx
        if (!R.zf) { pc = 0x7a0def; continue; } // 7a0dd9: jne 0x7a0def
        pc = 0x7a0ddb; continue;
      case 0x7a0ddb:
        R.push((R.edi >>> 0)); // 7a0ddb: push edi
        R.call(0x53b4f0, { n: 1, thisEcx: false, calleeClean: false }); // 7a0ddc: call 0x53b4f0
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7a0de1: mov edx, dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a0de5: add esp, 4
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a0de8: movsx ecx, bx
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 7a0deb: inc ebx
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 7a0dec: mov dword ptr [edx + ecx*4], eax
        pc = 0x7a0def; continue;
      case 0x7a0def:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7a0def: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 7a0df3: mov ecx, dword ptr [0xae2350]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7a0df9: inc eax
        R.edi = (R.add((R.edi >>> 0), 0x122, 32)) | 0; // 7a0dfa: add edi, 0x122
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 7a0e00: mov dword ptr [esp + 0x18], eax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a0e04: movsx eax, ax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7a0e07: cmp eax, ecx
        if (R.cL) { pc = 0x7a0d72; continue; } // 7a0e09: jl 0x7a0d72
        pc = 0x7a0e0f; continue;
      case 0x7a0e0f:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a0e0f: mov ebp, dword ptr [esp + 0x10]
        R.push(0x4b07d0); // 7a0e13: push 0x4b07d0
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a0e18: movsx ecx, bx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7a0e1b: dec ecx
        R.push(0x4); // 7a0e1c: push 4
        R.edx = (((R.ebp + 0x4) | 0)) | 0; // 7a0e1e: lea edx, [ebp + 4]
        R.push((R.ecx >>> 0)); // 7a0e21: push ecx
        R.push((R.edx >>> 0)); // 7a0e22: push edx
        R.call(0x945333, { n: 0, thisEcx: false, calleeClean: false }); // 7a0e23: call 0x945333
        R.eax = (R.m.u32(((R.esi + 0xf2) | 0) >>> 0)) | 0; // 7a0e28: mov eax, dword ptr [esi + 0xf2]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 7a0e2e: shl eax, 2
        R.push((R.eax >>> 0)); // 7a0e31: push eax
        R.call(0x944e46, { n: 5, thisEcx: false, calleeClean: false }); // 7a0e32: call 0x944e46
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7a0e37: xor edi, edi
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a0e39: add esp, 0x14
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7a0e3c: cmp eax, edi
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.eax >>> 0)); // 7a0e3e: mov dword ptr [esi + 0xee], eax
        if (!R.zf) { pc = 0x7a0eaf; continue; } // 7a0e44: jne 0x7a0eaf
        pc = 0x7a0e46; continue;
      case 0x7a0e46:
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 7a0e46: lea ecx, [esp + 0x124]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 7a0e4d: lea edx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 7a0e51: push ecx
        R.push((R.edx >>> 0)); // 7a0e52: push edx
        R.push((R.edi >>> 0)); // 7a0e53: push edi
        R.push((R.edi >>> 0)); // 7a0e54: push edi
        R.push(0xa6a360); // 7a0e55: push 0xa6a360
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7a0e5a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a0e5f: add esp, 0x14
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 7a0e62: lea eax, [esp + 0x124]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 7a0e69: lea ecx, [esp + 0x24]
        R.push(0x38f); // 7a0e6d: push 0x38f
        R.push((R.eax >>> 0)); // 7a0e72: push eax
        R.push((R.ecx >>> 0)); // 7a0e73: push ecx
        pc = 0x7a0e74; continue;
      case 0x7a0e74:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7a0e74: call 0x90d130
        R.push((R.eax >>> 0)); // 7a0e79: push eax
        R.push(0x9870e8); // 7a0e7a: push 0x9870e8
        R.push(0xae24d0); // 7a0e7f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7a0e84: call 0x944c9f
        R.push((R.edi >>> 0)); // 7a0e89: push edi
        R.push(0xae24d0); // 7a0e8a: push 0xae24d0
        R.push(0x9870e0); // 7a0e8f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7a0e94: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7a0e99: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 7a0e9c: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a0ea2: xor eax, eax
        R.edi = (R.pop()) | 0; // 7a0ea4: pop edi
        R.esi = (R.pop()) | 0; // 7a0ea5: pop esi
        R.ebp = (R.pop()) | 0; // 7a0ea6: pop ebp
        R.ebx = (R.pop()) | 0; // 7a0ea7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 7a0ea8: add esp, 0x214
        return R.ret(0); // 7a0eae: ret 
      case 0x7a0eaf:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a0eaf: xor eax, eax
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 7a0eb1: test bx, bx
        if (R.cLE) { pc = 0x7a0ef3; continue; } // 7a0eb4: jle 0x7a0ef3
        pc = 0x7a0eb6; continue;
      case 0x7a0eb6:
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 7a0eb6: cmp ax, 5
        if (!R.cL) { pc = 0x7a0ef3; continue; } // 7a0eba: jge 0x7a0ef3
        pc = 0x7a0ebc; continue;
      case 0x7a0ebc:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a0ebc: movsx edx, di
        R.edx = (R.m.u32(((R.ebp + R.edx * 4) | 0) >>> 0)) | 0; // 7a0ebf: mov edx, dword ptr [ebp + edx*4]
        R.ecx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 7a0ec3: mov ecx, dword ptr [edx + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a0ec6: test ecx, ecx
        if (R.zf) { pc = 0x7a0eed; continue; } // 7a0ec8: je 0x7a0eed
        pc = 0x7a0eca; continue;
      case 0x7a0eca:
        R.ecx = (R.m.u32(((R.ecx + 0x71) | 0) >>> 0)) | 0; // 7a0eca: mov ecx, dword ptr [ecx + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a0ecd: test ecx, ecx
        if (R.zf) { pc = 0x7a0eed; continue; } // 7a0ecf: je 0x7a0eed
        pc = 0x7a0ed1; continue;
      case 0x7a0ed1:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7a0ed1: mov ecx, dword ptr [ecx]
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cfa10) | 0) >>> 0), 32); // 7a0ed3: cmp ecx, dword ptr [0x9cfa10]
        if (!R.zf) { pc = 0x7a0eed; continue; } // 7a0ed9: jne 0x7a0eed
        pc = 0x7a0edb; continue;
      case 0x7a0edb:
        R.ebp = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a0edb: mov ebp, dword ptr [esi + 0xee]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a0ee1: movsx ecx, ax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7a0ee4: inc eax
        R.m.w32(((R.ebp + R.ecx * 4) | 0) >>> 0, (R.edx >>> 0)); // 7a0ee5: mov dword ptr [ebp + ecx*4], edx
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a0ee9: mov ebp, dword ptr [esp + 0x10]
        pc = 0x7a0eed; continue;
      case 0x7a0eed:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7a0eed: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 7a0eee: cmp di, bx
        if (R.cL) { pc = 0x7a0eb6; continue; } // 7a0ef1: jl 0x7a0eb6
        pc = 0x7a0ef3; continue;
      case 0x7a0ef3:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7a0ef3: xor edi, edi
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 7a0ef5: test bx, bx
        if (R.cLE) { pc = 0x7a0f37; continue; } // 7a0ef8: jle 0x7a0f37
        pc = 0x7a0efa; continue;
      case 0x7a0efa:
        R.sub(((R.eax >>> 0) & 0xffff), 0x8, 16); // 7a0efa: cmp ax, 8
        if (!R.cL) { pc = 0x7a0f37; continue; } // 7a0efe: jge 0x7a0f37
        pc = 0x7a0f00; continue;
      case 0x7a0f00:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a0f00: movsx edx, di
        R.edx = (R.m.u32(((R.ebp + R.edx * 4) | 0) >>> 0)) | 0; // 7a0f03: mov edx, dword ptr [ebp + edx*4]
        R.ecx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 7a0f07: mov ecx, dword ptr [edx + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a0f0a: test ecx, ecx
        if (R.zf) { pc = 0x7a0f31; continue; } // 7a0f0c: je 0x7a0f31
        pc = 0x7a0f0e; continue;
      case 0x7a0f0e:
        R.ecx = (R.m.u32(((R.ecx + 0x71) | 0) >>> 0)) | 0; // 7a0f0e: mov ecx, dword ptr [ecx + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a0f11: test ecx, ecx
        if (R.zf) { pc = 0x7a0f31; continue; } // 7a0f13: je 0x7a0f31
        pc = 0x7a0f15; continue;
      case 0x7a0f15:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7a0f15: mov ecx, dword ptr [ecx]
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cfa08) | 0) >>> 0), 32); // 7a0f17: cmp ecx, dword ptr [0x9cfa08]
        if (!R.zf) { pc = 0x7a0f31; continue; } // 7a0f1d: jne 0x7a0f31
        pc = 0x7a0f1f; continue;
      case 0x7a0f1f:
        R.ebp = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a0f1f: mov ebp, dword ptr [esi + 0xee]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a0f25: movsx ecx, ax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7a0f28: inc eax
        R.m.w32(((R.ebp + R.ecx * 4) | 0) >>> 0, (R.edx >>> 0)); // 7a0f29: mov dword ptr [ebp + ecx*4], edx
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a0f2d: mov ebp, dword ptr [esp + 0x10]
        pc = 0x7a0f31; continue;
      case 0x7a0f31:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7a0f31: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 7a0f32: cmp di, bx
        if (R.cL) { pc = 0x7a0efa; continue; } // 7a0f35: jl 0x7a0efa
        pc = 0x7a0f37; continue;
      case 0x7a0f37:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7a0f37: xor edi, edi
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 7a0f39: test bx, bx
        if (R.cLE) { pc = 0x7a0f7b; continue; } // 7a0f3c: jle 0x7a0f7b
        pc = 0x7a0f3e; continue;
      case 0x7a0f3e:
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 7a0f3e: cmp ax, 0xa
        if (!R.cL) { pc = 0x7a0f7b; continue; } // 7a0f42: jge 0x7a0f7b
        pc = 0x7a0f44; continue;
      case 0x7a0f44:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a0f44: movsx edx, di
        R.edx = (R.m.u32(((R.ebp + R.edx * 4) | 0) >>> 0)) | 0; // 7a0f47: mov edx, dword ptr [ebp + edx*4]
        R.ecx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 7a0f4b: mov ecx, dword ptr [edx + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a0f4e: test ecx, ecx
        if (R.zf) { pc = 0x7a0f75; continue; } // 7a0f50: je 0x7a0f75
        pc = 0x7a0f52; continue;
      case 0x7a0f52:
        R.ecx = (R.m.u32(((R.ecx + 0x71) | 0) >>> 0)) | 0; // 7a0f52: mov ecx, dword ptr [ecx + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a0f55: test ecx, ecx
        if (R.zf) { pc = 0x7a0f75; continue; } // 7a0f57: je 0x7a0f75
        pc = 0x7a0f59; continue;
      case 0x7a0f59:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7a0f59: mov ecx, dword ptr [ecx]
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cfa14) | 0) >>> 0), 32); // 7a0f5b: cmp ecx, dword ptr [0x9cfa14]
        if (!R.zf) { pc = 0x7a0f75; continue; } // 7a0f61: jne 0x7a0f75
        pc = 0x7a0f63; continue;
      case 0x7a0f63:
        R.ebp = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a0f63: mov ebp, dword ptr [esi + 0xee]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a0f69: movsx ecx, ax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7a0f6c: inc eax
        R.m.w32(((R.ebp + R.ecx * 4) | 0) >>> 0, (R.edx >>> 0)); // 7a0f6d: mov dword ptr [ebp + ecx*4], edx
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a0f71: mov ebp, dword ptr [esp + 0x10]
        pc = 0x7a0f75; continue;
      case 0x7a0f75:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7a0f75: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 7a0f76: cmp di, bx
        if (R.cL) { pc = 0x7a0f3e; continue; } // 7a0f79: jl 0x7a0f3e
        pc = 0x7a0f7b; continue;
      case 0x7a0f7b:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7a0f7b: xor edi, edi
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 7a0f7d: test bx, bx
        if (R.cLE) { pc = 0x7a0fbf; continue; } // 7a0f80: jle 0x7a0fbf
        pc = 0x7a0f82; continue;
      case 0x7a0f82:
        R.sub(((R.eax >>> 0) & 0xffff), 0xc, 16); // 7a0f82: cmp ax, 0xc
        if (!R.cL) { pc = 0x7a0fbf; continue; } // 7a0f86: jge 0x7a0fbf
        pc = 0x7a0f88; continue;
      case 0x7a0f88:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a0f88: movsx edx, di
        R.edx = (R.m.u32(((R.ebp + R.edx * 4) | 0) >>> 0)) | 0; // 7a0f8b: mov edx, dword ptr [ebp + edx*4]
        R.ecx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 7a0f8f: mov ecx, dword ptr [edx + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a0f92: test ecx, ecx
        if (R.zf) { pc = 0x7a0fb9; continue; } // 7a0f94: je 0x7a0fb9
        pc = 0x7a0f96; continue;
      case 0x7a0f96:
        R.ecx = (R.m.u32(((R.ecx + 0x71) | 0) >>> 0)) | 0; // 7a0f96: mov ecx, dword ptr [ecx + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a0f99: test ecx, ecx
        if (R.zf) { pc = 0x7a0fb9; continue; } // 7a0f9b: je 0x7a0fb9
        pc = 0x7a0f9d; continue;
      case 0x7a0f9d:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7a0f9d: mov ecx, dword ptr [ecx]
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cfa1c) | 0) >>> 0), 32); // 7a0f9f: cmp ecx, dword ptr [0x9cfa1c]
        if (!R.zf) { pc = 0x7a0fb9; continue; } // 7a0fa5: jne 0x7a0fb9
        pc = 0x7a0fa7; continue;
      case 0x7a0fa7:
        R.ebp = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a0fa7: mov ebp, dword ptr [esi + 0xee]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a0fad: movsx ecx, ax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7a0fb0: inc eax
        R.m.w32(((R.ebp + R.ecx * 4) | 0) >>> 0, (R.edx >>> 0)); // 7a0fb1: mov dword ptr [ebp + ecx*4], edx
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a0fb5: mov ebp, dword ptr [esp + 0x10]
        pc = 0x7a0fb9; continue;
      case 0x7a0fb9:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7a0fb9: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 7a0fba: cmp di, bx
        if (R.cL) { pc = 0x7a0f82; continue; } // 7a0fbd: jl 0x7a0f82
        pc = 0x7a0fbf; continue;
      case 0x7a0fbf:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7a0fbf: xor edi, edi
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 7a0fc1: test bx, bx
        if (R.cLE) { pc = 0x7a1003; continue; } // 7a0fc4: jle 0x7a1003
        pc = 0x7a0fc6; continue;
      case 0x7a0fc6:
        R.sub(((R.eax >>> 0) & 0xffff), 0xf, 16); // 7a0fc6: cmp ax, 0xf
        if (!R.cL) { pc = 0x7a1003; continue; } // 7a0fca: jge 0x7a1003
        pc = 0x7a0fcc; continue;
      case 0x7a0fcc:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a0fcc: movsx edx, di
        R.edx = (R.m.u32(((R.ebp + R.edx * 4) | 0) >>> 0)) | 0; // 7a0fcf: mov edx, dword ptr [ebp + edx*4]
        R.ecx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 7a0fd3: mov ecx, dword ptr [edx + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a0fd6: test ecx, ecx
        if (R.zf) { pc = 0x7a0ffd; continue; } // 7a0fd8: je 0x7a0ffd
        pc = 0x7a0fda; continue;
      case 0x7a0fda:
        R.ecx = (R.m.u32(((R.ecx + 0x71) | 0) >>> 0)) | 0; // 7a0fda: mov ecx, dword ptr [ecx + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a0fdd: test ecx, ecx
        if (R.zf) { pc = 0x7a0ffd; continue; } // 7a0fdf: je 0x7a0ffd
        pc = 0x7a0fe1; continue;
      case 0x7a0fe1:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7a0fe1: mov ecx, dword ptr [ecx]
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cfa0c) | 0) >>> 0), 32); // 7a0fe3: cmp ecx, dword ptr [0x9cfa0c]
        if (!R.zf) { pc = 0x7a0ffd; continue; } // 7a0fe9: jne 0x7a0ffd
        pc = 0x7a0feb; continue;
      case 0x7a0feb:
        R.ebp = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a0feb: mov ebp, dword ptr [esi + 0xee]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a0ff1: movsx ecx, ax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7a0ff4: inc eax
        R.m.w32(((R.ebp + R.ecx * 4) | 0) >>> 0, (R.edx >>> 0)); // 7a0ff5: mov dword ptr [ebp + ecx*4], edx
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a0ff9: mov ebp, dword ptr [esp + 0x10]
        pc = 0x7a0ffd; continue;
      case 0x7a0ffd:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7a0ffd: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 7a0ffe: cmp di, bx
        if (R.cL) { pc = 0x7a0fc6; continue; } // 7a1001: jl 0x7a0fc6
        pc = 0x7a1003; continue;
      case 0x7a1003:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7a1003: xor edi, edi
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 7a1005: test bx, bx
        if (R.cLE) { pc = 0x7a1047; continue; } // 7a1008: jle 0x7a1047
        pc = 0x7a100a; continue;
      case 0x7a100a:
        R.sub(((R.eax >>> 0) & 0xffff), 0x10, 16); // 7a100a: cmp ax, 0x10
        if (!R.cL) { pc = 0x7a1047; continue; } // 7a100e: jge 0x7a1047
        pc = 0x7a1010; continue;
      case 0x7a1010:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a1010: movsx edx, di
        R.edx = (R.m.u32(((R.ebp + R.edx * 4) | 0) >>> 0)) | 0; // 7a1013: mov edx, dword ptr [ebp + edx*4]
        R.ecx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 7a1017: mov ecx, dword ptr [edx + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a101a: test ecx, ecx
        if (R.zf) { pc = 0x7a1041; continue; } // 7a101c: je 0x7a1041
        pc = 0x7a101e; continue;
      case 0x7a101e:
        R.ecx = (R.m.u32(((R.ecx + 0x71) | 0) >>> 0)) | 0; // 7a101e: mov ecx, dword ptr [ecx + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a1021: test ecx, ecx
        if (R.zf) { pc = 0x7a1041; continue; } // 7a1023: je 0x7a1041
        pc = 0x7a1025; continue;
      case 0x7a1025:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7a1025: mov ecx, dword ptr [ecx]
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cfa18) | 0) >>> 0), 32); // 7a1027: cmp ecx, dword ptr [0x9cfa18]
        if (!R.zf) { pc = 0x7a1041; continue; } // 7a102d: jne 0x7a1041
        pc = 0x7a102f; continue;
      case 0x7a102f:
        R.ebp = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a102f: mov ebp, dword ptr [esi + 0xee]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a1035: movsx ecx, ax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7a1038: inc eax
        R.m.w32(((R.ebp + R.ecx * 4) | 0) >>> 0, (R.edx >>> 0)); // 7a1039: mov dword ptr [ebp + ecx*4], edx
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a103d: mov ebp, dword ptr [esp + 0x10]
        pc = 0x7a1041; continue;
      case 0x7a1041:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7a1041: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 7a1042: cmp di, bx
        if (R.cL) { pc = 0x7a100a; continue; } // 7a1045: jl 0x7a100a
        pc = 0x7a1047; continue;
      case 0x7a1047:
        R.push((R.ebp >>> 0)); // 7a1047: push ebp
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 7a1048: call 0x9452ca
        R.edx = (R.m.u32(((R.esi + 0xf2) | 0) >>> 0)) | 0; // 7a104d: mov edx, dword ptr [esi + 0xf2]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 7a1053: shl edx, 2
        R.push((R.edx >>> 0)); // 7a1056: push edx
        R.call(0x944e46, { n: 2, thisEcx: false, calleeClean: false }); // 7a1057: call 0x944e46
        R.edi = ((R.eax >>> 0)) | 0; // 7a105c: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7a105e: add esp, 8
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7a1061: test edi, edi
        if (!R.zf) { pc = 0x7a10ce; continue; } // 7a1063: jne 0x7a10ce
        pc = 0x7a1065; continue;
      case 0x7a1065:
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 7a1065: lea eax, [esp + 0x124]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 7a106c: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 7a1070: push eax
        R.push((R.ecx >>> 0)); // 7a1071: push ecx
        R.push((R.edi >>> 0)); // 7a1072: push edi
        R.push((R.edi >>> 0)); // 7a1073: push edi
        R.push(0xa6a360); // 7a1074: push 0xa6a360
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7a1079: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a107e: add esp, 0x14
        R.edx = (((R.esp + 0x124) | 0)) | 0; // 7a1081: lea edx, [esp + 0x124]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 7a1088: lea eax, [esp + 0x24]
        R.push(0x3dd); // 7a108c: push 0x3dd
        R.push((R.edx >>> 0)); // 7a1091: push edx
        R.push((R.eax >>> 0)); // 7a1092: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7a1093: call 0x90d130
        R.push((R.eax >>> 0)); // 7a1098: push eax
        R.push(0x9870e8); // 7a1099: push 0x9870e8
        R.push(0xae24d0); // 7a109e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7a10a3: call 0x944c9f
        R.push((R.edi >>> 0)); // 7a10a8: push edi
        R.push(0xae24d0); // 7a10a9: push 0xae24d0
        R.push(0x9870e0); // 7a10ae: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7a10b3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7a10b8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 7a10bb: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a10c1: xor eax, eax
        R.edi = (R.pop()) | 0; // 7a10c3: pop edi
        R.esi = (R.pop()) | 0; // 7a10c4: pop esi
        R.ebp = (R.pop()) | 0; // 7a10c5: pop ebp
        R.ebx = (R.pop()) | 0; // 7a10c6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 7a10c7: add esp, 0x214
        return R.ret(0); // 7a10cd: ret 
      case 0x7a10ce:
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a10ce: mov ecx, dword ptr [esi + 0xee]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7a10d4: mov edx, dword ptr [ecx]
        R.m.w32(((R.edi) | 0) >>> 0, (R.edx >>> 0)); // 7a10d6: mov dword ptr [edi], edx
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a10d8: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 7a10de: mov ecx, dword ptr [eax + 0x14]
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 7a10e1: mov dword ptr [edi + 4], ecx
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a10e4: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.edx + 0x24) | 0) >>> 0)) | 0; // 7a10ea: mov eax, dword ptr [edx + 0x24]
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 7a10ed: mov dword ptr [edi + 8], eax
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a10f0: mov ecx, dword ptr [esi + 0xee]
        R.edx = (R.m.u32(((R.ecx + 0x34) | 0) >>> 0)) | 0; // 7a10f6: mov edx, dword ptr [ecx + 0x34]
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 7a10f9: mov dword ptr [edi + 0xc], edx
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a10fc: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7a1102: mov ecx, dword ptr [eax + 4]
        R.m.w32(((R.edi + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7a1105: mov dword ptr [edi + 0x10], ecx
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a1108: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.edx + 0x18) | 0) >>> 0)) | 0; // 7a110e: mov eax, dword ptr [edx + 0x18]
        R.m.w32(((R.edi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7a1111: mov dword ptr [edi + 0x14], eax
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a1114: mov ecx, dword ptr [esi + 0xee]
        R.edx = (R.m.u32(((R.ecx + 0x28) | 0) >>> 0)) | 0; // 7a111a: mov edx, dword ptr [ecx + 0x28]
        R.m.w32(((R.edi + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 7a111d: mov dword ptr [edi + 0x18], edx
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a1120: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 7a1126: mov ecx, dword ptr [eax + 0x38]
        R.m.w32(((R.edi + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 7a1129: mov dword ptr [edi + 0x1c], ecx
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a112c: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 7a1132: mov eax, dword ptr [edx + 8]
        R.m.w32(((R.edi + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 7a1135: mov dword ptr [edi + 0x20], eax
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a1138: mov ecx, dword ptr [esi + 0xee]
        R.edx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 7a113e: mov edx, dword ptr [ecx + 0x1c]
        R.m.w32(((R.edi + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 7a1141: mov dword ptr [edi + 0x24], edx
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a1144: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 7a114a: mov ecx, dword ptr [eax + 0x2c]
        R.m.w32(((R.edi + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 7a114d: mov dword ptr [edi + 0x28], ecx
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a1150: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.edx + 0x3c) | 0) >>> 0)) | 0; // 7a1156: mov eax, dword ptr [edx + 0x3c]
        R.m.w32(((R.edi + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 7a1159: mov dword ptr [edi + 0x2c], eax
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a115c: mov ecx, dword ptr [esi + 0xee]
        R.edx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 7a1162: mov edx, dword ptr [ecx + 0xc]
        R.m.w32(((R.edi + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 7a1165: mov dword ptr [edi + 0x30], edx
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a1168: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 7a116e: mov ecx, dword ptr [eax + 0x20]
        R.m.w32(((R.edi + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 7a1171: mov dword ptr [edi + 0x34], ecx
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a1174: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.edx + 0x30) | 0) >>> 0)) | 0; // 7a117a: mov eax, dword ptr [edx + 0x30]
        R.m.w32(((R.edi + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 7a117d: mov dword ptr [edi + 0x38], eax
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a1180: mov ecx, dword ptr [esi + 0xee]
        R.edx = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 7a1186: mov edx, dword ptr [ecx + 0x10]
        R.m.w32(((R.edi + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 7a1189: mov dword ptr [edi + 0x3c], edx
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a118c: mov eax, dword ptr [esi + 0xee]
        R.push((R.eax >>> 0)); // 7a1192: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7a1193: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a1198: add esp, 4
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.edi >>> 0)); // 7a119b: mov dword ptr [esi + 0xee], edi
        R.eax = (0x1) | 0; // 7a11a1: mov eax, 1
        R.edi = (R.pop()) | 0; // 7a11a6: pop edi
        R.esi = (R.pop()) | 0; // 7a11a7: pop esi
        R.ebp = (R.pop()) | 0; // 7a11a8: pop ebp
        R.ebx = (R.pop()) | 0; // 7a11a9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 7a11aa: add esp, 0x214
        return R.ret(0); // 7a11b0: ret 
      default: throw new Error(`f_7a09e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
