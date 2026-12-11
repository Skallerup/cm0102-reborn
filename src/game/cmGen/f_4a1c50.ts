// 0x4a1c50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 448110=1tc, 448170=1tc, 451570=1tc, 49f160=0t, 4a1f40=1tc, 4a1f70=1tc, 4a1fb0=1tc, 4a2050=1tc, 4a2090=0t, 4ab5d0=1tc, 4ad8c0=1, 58e340=3tc, 5a53c0=158, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4a1c50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4a1c50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4a1c50:
        R.push(0xffffffff); // 4a1c50: push -1
        R.push(0x95670b); // 4a1c52: push 0x95670b
        R.eax = (0) | 0; // 4a1c57: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 4a1c5d: push eax
        /* fs */ // 4a1c5e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x26c, 32)) | 0; // 4a1c65: sub esp, 0x26c
        R.push((R.ebx >>> 0)); // 4a1c6b: push ebx
        R.push((R.ebp >>> 0)); // 4a1c6c: push ebp
        R.push((R.edi >>> 0)); // 4a1c6d: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 4a1c6e: mov edi, ecx
        R.ecx = (((R.esp + 0xe) | 0)) | 0; // 4a1c70: lea ecx, [esp + 0xe]
        R.call(0x49f160, { n: 0, thisEcx: true, calleeClean: false }); // 4a1c74: call 0x49f160
        R.eax = (R.m.u32(((R.esp + 0x288) | 0) >>> 0)) | 0; // 4a1c79: mov eax, dword ptr [esp + 0x288]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 4a1c80: xor ebp, ebp
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 4a1c82: cmp eax, ebp
        R.m.w32(((R.esp + 0x280) | 0) >>> 0, (R.ebp >>> 0)); // 4a1c84: mov dword ptr [esp + 0x280], ebp
        if (R.zf) { pc = 0x4a1e7a; continue; } // 4a1c8b: je 0x4a1e7a
        pc = 0x4a1c91; continue;
      case 0x4a1c91:
        R.eax = (R.m.u32(((R.edi + 0x502) | 0) >>> 0)) | 0; // 4a1c91: mov eax, dword ptr [edi + 0x502]
        R.push((R.esi >>> 0)); // 4a1c97: push esi
        R.esi = (((R.edi + 0x28f) | 0)) | 0; // 4a1c98: lea esi, [edi + 0x28f]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a1c9e: mov cx, word ptr [eax + 0x40]
        R.edx = ((R.esi >>> 0)) | 0; // 4a1ca2: mov edx, esi
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4a1ca4: mov word ptr [esp + 0x10], cx
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4a1ca9: mov eax, dword ptr [edx]
        R.m.w32(((R.esp + 0x12) | 0) >>> 0, (R.eax >>> 0)); // 4a1cab: mov dword ptr [esp + 0x12], eax
        R.eax = (R.m.u32(((R.esi + 0x9) | 0) >>> 0)) | 0; // 4a1caf: mov eax, dword ptr [esi + 9]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1cb2: mov cl, byte ptr [edx + 4]
        R.edx = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 4a1cb5: mov edx, dword ptr [esi + 5]
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a1cb8: mov byte ptr [esp + 0x16], cl
        R.ecx = (R.m.u32(((R.esi + 0xd) | 0) >>> 0)) | 0; // 4a1cbc: mov ecx, dword ptr [esi + 0xd]
        R.m.w32(((R.esp + 0x17) | 0) >>> 0, (R.edx >>> 0)); // 4a1cbf: mov dword ptr [esp + 0x17], edx
        R.edx = (R.m.u32(((R.esi + 0x11) | 0) >>> 0)) | 0; // 4a1cc3: mov edx, dword ptr [esi + 0x11]
        R.m.w32(((R.esp + 0x1f) | 0) >>> 0, (R.ecx >>> 0)); // 4a1cc6: mov dword ptr [esp + 0x1f], ecx
        R.ecx = (R.m.u32(((R.esi + 0x19) | 0) >>> 0)) | 0; // 4a1cca: mov ecx, dword ptr [esi + 0x19]
        R.m.w32(((R.esp + 0x23) | 0) >>> 0, (R.edx >>> 0)); // 4a1ccd: mov dword ptr [esp + 0x23], edx
        R.edx = (R.m.u32(((R.esi + 0x1d) | 0) >>> 0)) | 0; // 4a1cd1: mov edx, dword ptr [esi + 0x1d]
        R.m.w32(((R.esp + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 4a1cd4: mov dword ptr [esp + 0x1b], eax
        R.eax = (R.m.u32(((R.esi + 0x15) | 0) >>> 0)) | 0; // 4a1cd8: mov eax, dword ptr [esi + 0x15]
        R.m.w32(((R.esp + 0x2b) | 0) >>> 0, (R.ecx >>> 0)); // 4a1cdb: mov dword ptr [esp + 0x2b], ecx
        R.ecx = (R.m.u32(((R.esi + 0x25) | 0) >>> 0)) | 0; // 4a1cdf: mov ecx, dword ptr [esi + 0x25]
        R.m.w32(((R.esp + 0x2f) | 0) >>> 0, (R.edx >>> 0)); // 4a1ce2: mov dword ptr [esp + 0x2f], edx
        R.m.w32(((R.esp + 0x27) | 0) >>> 0, (R.eax >>> 0)); // 4a1ce6: mov dword ptr [esp + 0x27], eax
        R.eax = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 4a1cea: mov eax, dword ptr [esi + 0x21]
        R.edx = (((R.esi + 0x29) | 0)) | 0; // 4a1ced: lea edx, [esi + 0x29]
        R.m.w32(((R.esp + 0x37) | 0) >>> 0, (R.ecx >>> 0)); // 4a1cf0: mov dword ptr [esp + 0x37], ecx
        R.push((R.edx >>> 0)); // 4a1cf4: push edx
        R.ecx = (((R.esp + 0x3f) | 0)) | 0; // 4a1cf5: lea ecx, [esp + 0x3f]
        R.m.w32(((R.esp + 0x37) | 0) >>> 0, (R.eax >>> 0)); // 4a1cf9: mov dword ptr [esp + 0x37], eax
        R.call(0x448110, { n: 1, thisEcx: true, calleeClean: true }); // 4a1cfd: call 0x448110
        R.eax = (R.m.u32(((R.esi + 0x48) | 0) >>> 0)) | 0; // 4a1d02: mov eax, dword ptr [esi + 0x48]
        R.ecx = (((R.esi + 0x4c) | 0)) | 0; // 4a1d05: lea ecx, [esi + 0x4c]
        R.push((R.ecx >>> 0)); // 4a1d08: push ecx
        R.ecx = (((R.esp + 0x62) | 0)) | 0; // 4a1d09: lea ecx, [esp + 0x62]
        R.m.w32(((R.esp + 0x5e) | 0) >>> 0, (R.eax >>> 0)); // 4a1d0d: mov dword ptr [esp + 0x5e], eax
        R.call(0x448110, { n: 1, thisEcx: true, calleeClean: true }); // 4a1d11: call 0x448110
        R.edx = (((R.esi + 0x6b) | 0)) | 0; // 4a1d16: lea edx, [esi + 0x6b]
        R.eax = (R.m.u32(((R.esi + 0x6b) | 0) >>> 0)) | 0; // 4a1d19: mov eax, dword ptr [esi + 0x6b]
        R.m.w32(((R.esp + 0x7d) | 0) >>> 0, (R.eax >>> 0)); // 4a1d1c: mov dword ptr [esp + 0x7d], eax
        R.eax = (((R.esi + 0x75) | 0)) | 0; // 4a1d20: lea eax, [esi + 0x75]
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 4a1d23: mov ecx, dword ptr [edx + 4]
        R.push((R.eax >>> 0)); // 4a1d26: push eax
        R.m.w32(((R.esp + 0x85) | 0) >>> 0, (R.ecx >>> 0)); // 4a1d27: mov dword ptr [esp + 0x85], ecx
        R.ecx = (((R.esp + 0x8b) | 0)) | 0; // 4a1d2e: lea ecx, [esp + 0x8b]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a1d35: mov dx, word ptr [edx + 8]
        R.m.w16(((R.esp + 0x89) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4a1d39: mov word ptr [esp + 0x89], dx
        R.call(0x448110, { n: 1, thisEcx: true, calleeClean: true }); // 4a1d41: call 0x448110
        R.ecx = (((R.esi + 0x94) | 0)) | 0; // 4a1d46: lea ecx, [esi + 0x94]
        R.push((R.ecx >>> 0)); // 4a1d4c: push ecx
        R.ecx = (((R.esp + 0xaa) | 0)) | 0; // 4a1d4d: lea ecx, [esp + 0xaa]
        R.call(0x448110, { n: 1, thisEcx: true, calleeClean: true }); // 4a1d54: call 0x448110
        R.ebx = (((R.esi + 0xb3) | 0)) | 0; // 4a1d59: lea ebx, [esi + 0xb3]
        R.ecx = (((R.esp + 0xc5) | 0)) | 0; // 4a1d5f: lea ecx, [esp + 0xc5]
        R.push((R.ebx >>> 0)); // 4a1d66: push ebx
        R.call(0x448170, { n: 1, thisEcx: true, calleeClean: true }); // 4a1d67: call 0x448170
        R.edx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 4a1d6c: mov edx, dword ptr [ebx + 0x14]
        R.ebx = (((R.esi + 0xcb) | 0)) | 0; // 4a1d6f: lea ebx, [esi + 0xcb]
        R.push((R.ebx >>> 0)); // 4a1d75: push ebx
        R.ecx = (((R.esp + 0xe1) | 0)) | 0; // 4a1d76: lea ecx, [esp + 0xe1]
        R.m.w32(((R.esp + 0xdd) | 0) >>> 0, (R.edx >>> 0)); // 4a1d7d: mov dword ptr [esp + 0xdd], edx
        R.call(0x448170, { n: 1, thisEcx: true, calleeClean: true }); // 4a1d84: call 0x448170
        R.eax = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 4a1d89: mov eax, dword ptr [ebx + 0x14]
        R.ebx = (((R.esi + 0xe3) | 0)) | 0; // 4a1d8c: lea ebx, [esi + 0xe3]
        R.push((R.ebx >>> 0)); // 4a1d92: push ebx
        R.ecx = (((R.esp + 0xf9) | 0)) | 0; // 4a1d93: lea ecx, [esp + 0xf9]
        R.m.w32(((R.esp + 0xf5) | 0) >>> 0, (R.eax >>> 0)); // 4a1d9a: mov dword ptr [esp + 0xf5], eax
        R.call(0x448170, { n: 1, thisEcx: true, calleeClean: true }); // 4a1da1: call 0x448170
        R.ecx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 4a1da6: mov ecx, dword ptr [ebx + 0x14]
        R.edx = (((R.esi + 0xfb) | 0)) | 0; // 4a1da9: lea edx, [esi + 0xfb]
        R.m.w32(((R.esp + 0x109) | 0) >>> 0, (R.ecx >>> 0)); // 4a1daf: mov dword ptr [esp + 0x109], ecx
        R.push((R.edx >>> 0)); // 4a1db6: push edx
        R.ecx = (((R.esp + 0x111) | 0)) | 0; // 4a1db7: lea ecx, [esp + 0x111]
        R.call(0x4ab5d0, { n: 1, thisEcx: true, calleeClean: true }); // 4a1dbe: call 0x4ab5d0
        R.eax = (((R.esi + 0x113) | 0)) | 0; // 4a1dc3: lea eax, [esi + 0x113]
        R.ecx = (((R.esp + 0x125) | 0)) | 0; // 4a1dc9: lea ecx, [esp + 0x125]
        R.push((R.eax >>> 0)); // 4a1dd0: push eax
        R.call(0x4a1f40, { n: 1, thisEcx: true, calleeClean: true }); // 4a1dd1: call 0x4a1f40
        R.ecx = (((R.esi + 0x132) | 0)) | 0; // 4a1dd6: lea ecx, [esi + 0x132]
        R.push((R.ecx >>> 0)); // 4a1ddc: push ecx
        R.ecx = (((R.esp + 0x148) | 0)) | 0; // 4a1ddd: lea ecx, [esp + 0x148]
        R.call(0x451570, { n: 1, thisEcx: true, calleeClean: true }); // 4a1de4: call 0x451570
        R.edx = (((R.esi + 0x16a) | 0)) | 0; // 4a1de9: lea edx, [esi + 0x16a]
        R.ecx = (((R.esp + 0x17c) | 0)) | 0; // 4a1def: lea ecx, [esp + 0x17c]
        R.push((R.edx >>> 0)); // 4a1df6: push edx
        R.call(0x4a1f40, { n: 1, thisEcx: true, calleeClean: true }); // 4a1df7: call 0x4a1f40
        R.eax = (((R.esi + 0x189) | 0)) | 0; // 4a1dfc: lea eax, [esi + 0x189]
        R.ecx = (((R.esp + 0x19b) | 0)) | 0; // 4a1e02: lea ecx, [esp + 0x19b]
        R.push((R.eax >>> 0)); // 4a1e09: push eax
        R.call(0x4a2050, { n: 1, thisEcx: true, calleeClean: true }); // 4a1e0a: call 0x4a2050
        R.ecx = (((R.esi + 0x1ac) | 0)) | 0; // 4a1e0f: lea ecx, [esi + 0x1ac]
        R.push((R.ecx >>> 0)); // 4a1e15: push ecx
        R.ecx = (((R.esp + 0x1c2) | 0)) | 0; // 4a1e16: lea ecx, [esp + 0x1c2]
        R.call(0x4a1f40, { n: 1, thisEcx: true, calleeClean: true }); // 4a1e1d: call 0x4a1f40
        R.edx = (((R.esi + 0x1cb) | 0)) | 0; // 4a1e22: lea edx, [esi + 0x1cb]
        R.ecx = (((R.esp + 0x1dd) | 0)) | 0; // 4a1e28: lea ecx, [esp + 0x1dd]
        R.push((R.edx >>> 0)); // 4a1e2f: push edx
        R.call(0x4a1f70, { n: 1, thisEcx: true, calleeClean: true }); // 4a1e30: call 0x4a1f70
        R.eax = (((R.esi + 0x1eb) | 0)) | 0; // 4a1e35: lea eax, [esi + 0x1eb]
        R.ecx = (((R.esp + 0x1fd) | 0)) | 0; // 4a1e3b: lea ecx, [esp + 0x1fd]
        R.push((R.eax >>> 0)); // 4a1e42: push eax
        R.call(0x4a1fb0, { n: 1, thisEcx: true, calleeClean: true }); // 4a1e43: call 0x4a1fb0
        R.esi = (R.add((R.esi >>> 0), 0x22a, 32)) | 0; // 4a1e48: add esi, 0x22a
        R.ecx = (((R.esp + 0x23c) | 0)) | 0; // 4a1e4e: lea ecx, [esp + 0x23c]
        R.push((R.esi >>> 0)); // 4a1e55: push esi
        R.call(0x4a1fb0, { n: 1, thisEcx: true, calleeClean: true }); // 4a1e56: call 0x4a1fb0
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4a1e5b: lea ecx, [esp + 0x10]
        R.edx = (((R.edi + 0x4fc) | 0)) | 0; // 4a1e5f: lea edx, [edi + 0x4fc]
        R.push((R.ecx >>> 0)); // 4a1e65: push ecx
        R.ecx = (R.m.u32(((0xadae14) | 0) >>> 0)) | 0; // 4a1e66: mov ecx, dword ptr [0xadae14]
        R.eax = (((R.edi + 0x4f8) | 0)) | 0; // 4a1e6c: lea eax, [edi + 0x4f8]
        R.push((R.edx >>> 0)); // 4a1e72: push edx
        R.push((R.eax >>> 0)); // 4a1e73: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 4a1e74: call 0x58e340
        R.esi = (R.pop()) | 0; // 4a1e79: pop esi
        pc = 0x4a1e7a; continue;
      case 0x4a1e7a:
        R.ecx = (((R.edi + 0x28f) | 0)) | 0; // 4a1e7a: lea ecx, [edi + 0x28f]
        R.push((R.ecx >>> 0)); // 4a1e80: push ecx
        R.call(0x4ad8c0, { n: 1, thisEcx: false, calleeClean: false }); // 4a1e81: call 0x4ad8c0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a1e86: add esp, 4
        R.ecx = ((R.edi >>> 0)) | 0; // 4a1e89: mov ecx, edi
        R.call(0x4a2090, { n: 0, thisEcx: true, calleeClean: false }); // 4a1e8b: call 0x4a2090
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 4a1e90: mov eax, dword ptr [edi + 0xc]
        R.ebx = ((R.ebx & 0xffffff00) | (((0xfe) & 0xff) << 0)) | 0; // 4a1e93: mov bl, 0xfe
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 4a1e95: cmp eax, ebp
        if (R.zf) { pc = 0x4a1eae; continue; } // 4a1e97: je 0x4a1eae
        pc = 0x4a1e99; continue;
      case 0x4a1e99:
        R.push((R.eax >>> 0)); // 4a1e99: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 4a1e9a: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a1e9f: add esp, 4
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 4a1ea2: mov dword ptr [edi + 0xc], ebp
        R.m.w32(((R.edi + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 4a1ea5: mov dword ptr [edi + 0x10], ebp
        R.m.w32(((R.edi + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 4a1ea8: mov dword ptr [edi + 0x14], ebp
        R.m.w8(((R.edi + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4a1eab: mov byte ptr [edi + 0x18], bl
        pc = 0x4a1eae; continue;
      case 0x4a1eae:
        R.eax = (R.m.u32(((R.edi + 0x19) | 0) >>> 0)) | 0; // 4a1eae: mov eax, dword ptr [edi + 0x19]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 4a1eb1: cmp eax, ebp
        if (R.zf) { pc = 0x4a1eca; continue; } // 4a1eb3: je 0x4a1eca
        pc = 0x4a1eb5; continue;
      case 0x4a1eb5:
        R.push((R.eax >>> 0)); // 4a1eb5: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 4a1eb6: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a1ebb: add esp, 4
        R.m.w32(((R.edi + 0x19) | 0) >>> 0, (R.ebp >>> 0)); // 4a1ebe: mov dword ptr [edi + 0x19], ebp
        R.m.w32(((R.edi + 0x1d) | 0) >>> 0, (R.ebp >>> 0)); // 4a1ec1: mov dword ptr [edi + 0x1d], ebp
        R.m.w32(((R.edi + 0x21) | 0) >>> 0, (R.ebp >>> 0)); // 4a1ec4: mov dword ptr [edi + 0x21], ebp
        R.m.w8(((R.edi + 0x25) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4a1ec7: mov byte ptr [edi + 0x25], bl
        pc = 0x4a1eca; continue;
      case 0x4a1eca:
        R.ecx = (((R.esp + 0x1f9) | 0)) | 0; // 4a1eca: lea ecx, [esp + 0x1f9]
        R.call(0x5a53c0, { n: 0, thisEcx: false, calleeClean: false }); // 4a1ed1: call 0x5a53c0
        R.ecx = (((R.esp + 0x140) | 0)) | 0; // 4a1ed6: lea ecx, [esp + 0x140]
        R.call(0x5a53c0, { n: 0, thisEcx: false, calleeClean: false }); // 4a1edd: call 0x5a53c0
        R.ecx = (((R.esp + 0x109) | 0)) | 0; // 4a1ee2: lea ecx, [esp + 0x109]
        R.call(0x5a53c0, { n: 0, thisEcx: false, calleeClean: false }); // 4a1ee9: call 0x5a53c0
        R.ecx = (((R.esp + 0xf1) | 0)) | 0; // 4a1eee: lea ecx, [esp + 0xf1]
        R.call(0x5a53c0, { n: 0, thisEcx: false, calleeClean: false }); // 4a1ef5: call 0x5a53c0
        R.ecx = (((R.esp + 0xd9) | 0)) | 0; // 4a1efa: lea ecx, [esp + 0xd9]
        R.call(0x5a53c0, { n: 0, thisEcx: false, calleeClean: false }); // 4a1f01: call 0x5a53c0
        R.ecx = (((R.esp + 0xc1) | 0)) | 0; // 4a1f06: lea ecx, [esp + 0xc1]
        R.call(0x5a53c0, { n: 158, thisEcx: false, calleeClean: false }); // 4a1f0d: call 0x5a53c0
        R.ecx = (R.m.u32(((R.esp + 0x278) | 0) >>> 0)) | 0; // 4a1f12: mov ecx, dword ptr [esp + 0x278]
        R.edi = (R.pop()) | 0; // 4a1f19: pop edi
        R.ebp = (R.pop()) | 0; // 4a1f1a: pop ebp
        R.eax = (0x1) | 0; // 4a1f1b: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4a1f20: pop ebx
        /* fs */ // 4a1f21: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x278, 32)) | 0; // 4a1f28: add esp, 0x278
        return R.ret(1); // 4a1f2e: ret 4
      default: throw new Error(`f_4a1c50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
