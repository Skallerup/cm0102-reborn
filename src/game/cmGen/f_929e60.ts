// 0x929e60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=0t, 68b100=22tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_929e60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x929e60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x929e60:
        R.eax = (0) | 0; // 929e60: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 929e66: push -1
        R.push(0x965ebc); // 929e68: push 0x965ebc
        R.push((R.eax >>> 0)); // 929e6d: push eax
        /* fs */ // 929e6e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x40c, 32)) | 0; // 929e75: sub esp, 0x40c
        R.push((R.ebx >>> 0)); // 929e7b: push ebx
        R.push((R.ebp >>> 0)); // 929e7c: push ebp
        R.push((R.esi >>> 0)); // 929e7d: push esi
        R.push((R.edi >>> 0)); // 929e7e: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 929e7f: mov esi, ecx
        R.push(0x10); // 929e81: push 0x10
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 929e83: call 0x944e46
        R.ebx = ((R.eax >>> 0)) | 0; // 929e88: mov ebx, eax
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 929e8a: xor ebp, ebp
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 929e8c: add esp, 4
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 929e8f: cmp ebx, ebp
        if (!R.zf) { pc = 0x929ec5; continue; } // 929e91: jne 0x929ec5
        pc = 0x929e93; continue;
      case 0x929e93:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 929e93: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 929e97: lea ecx, [esp + 0x11c]
        R.push((R.eax >>> 0)); // 929e9e: push eax
        R.push((R.ecx >>> 0)); // 929e9f: push ecx
        R.push((R.ebp >>> 0)); // 929ea0: push ebp
        R.push((R.ebp >>> 0)); // 929ea1: push ebp
        R.push(0xad5764); // 929ea2: push 0xad5764
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 929ea7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 929eac: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 929eaf: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 929eb3: lea eax, [esp + 0x11c]
        R.push(0x302); // 929eba: push 0x302
        R.push((R.edx >>> 0)); // 929ebf: push edx
        pc = 0x92a0d0; continue; // 929ec0: jmp 0x92a0d0
      case 0x929ec5:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 929ec5: xor eax, eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 929ec7: mov ecx, ebx
        pc = 0x929ec9; continue;
      case 0x929ec9:
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 929ec9: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.add((R.eax >>> 0), 0xc, 32)) | 0; // 929ecf: add eax, 0xc
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 929ed2: add ecx, 4
        R.sub((R.eax >>> 0), 0x30, 32); // 929ed5: cmp eax, 0x30
        R.edx = (R.m.u32(((R.eax + R.edx + -0x8) | 0) >>> 0)) | 0; // 929ed8: mov edx, dword ptr [eax + edx - 8]
        R.m.w32(((R.ecx + -0x4) | 0) >>> 0, (R.edx >>> 0)); // 929edc: mov dword ptr [ecx - 4], edx
        if (R.cL) { pc = 0x929ec9; continue; } // 929edf: jl 0x929ec9
        pc = 0x929ee1; continue;
      case 0x929ee1:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 929ee1: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 929ee3: lea ecx, [esp + 0x14]
        R.push((R.ebp >>> 0)); // 929ee7: push ebp
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 929ee8: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 929eec: push ecx
        R.push((R.edx >>> 0)); // 929eed: push edx
        R.push((R.ebp >>> 0)); // 929eee: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 929eef: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 929ef1: call dword ptr [eax + 0x3c]
        R.push(0xee); // 929ef4: push 0xee
        R.edi = ((R.eax >>> 0)) | 0; // 929ef9: mov edi, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 929efb: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 929f00: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 929f03: mov dword ptr [esp + 0x18], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 929f07: cmp eax, ebp
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, (R.ebp >>> 0)); // 929f09: mov dword ptr [esp + 0x424], ebp
        if (R.zf) { pc = 0x929f6d; continue; } // 929f10: je 0x929f6d
        pc = 0x929f12; continue;
      case 0x929f12:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0xd9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 929f12: mov cx, word ptr [esi + 0xd9]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x51) | 0) >>> 0)) & 0xff) << 0)) | 0; // 929f19: mov dl, byte ptr [esi + 0x51]
        R.push(0x2); // 929f1c: push 2
        R.push((R.ebp >>> 0)); // 929f1e: push ebp
        R.push(0xffffffff); // 929f1f: push -1
        R.push((R.ecx >>> 0)); // 929f21: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 929f22: mov ecx, dword ptr [esp + 0x24]
        R.push((R.ebp >>> 0)); // 929f26: push ebp
        R.push(0x2); // 929f27: push 2
        R.push((R.edx >>> 0)); // 929f29: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 929f2a: mov dx, word ptr [esi + 0x40]
        R.push((R.ecx >>> 0)); // 929f2e: push ecx
        R.push((R.ebp >>> 0)); // 929f2f: push ebp
        R.push((R.edx >>> 0)); // 929f30: push edx
        R.ecx = (((R.esi + 0xbe) | 0)) | 0; // 929f31: lea ecx, [esi + 0xbe]
        R.edx = (((R.esi + 0xc5) | 0)) | 0; // 929f37: lea edx, [esi + 0xc5]
        R.push((R.ecx >>> 0)); // 929f3d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 929f3e: mov cl, byte ptr [esi + 0xc4]
        R.push((R.edx >>> 0)); // 929f44: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 929f45: mov dl, byte ptr [esi + 0xc3]
        R.push((R.ecx >>> 0)); // 929f4b: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 929f4c: mov cl, byte ptr [esi + 0xc2]
        R.push((R.edx >>> 0)); // 929f52: push edx
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 929f53: mov edx, dword ptr [esp + 0x48]
        R.push((R.ecx >>> 0)); // 929f57: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 929f58: mov ecx, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 929f5b: push edx
        R.push((R.edi >>> 0)); // 929f5c: push edi
        R.push((R.ecx >>> 0)); // 929f5d: push ecx
        R.push(0x1); // 929f5e: push 1
        R.push((R.ebx >>> 0)); // 929f60: push ebx
        R.push(0x4); // 929f61: push 4
        R.push((R.esi >>> 0)); // 929f63: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 929f64: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 929f66: call 0x68b100
        pc = 0x929f6f; continue; // 929f6b: jmp 0x929f6f
      case 0x929f6d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 929f6d: xor eax, eax
        pc = 0x929f6f; continue;
      case 0x929f6f:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 929f6f: mov edx, dword ptr [esi + 0xc]
        R.push((R.edi >>> 0)); // 929f72: push edi
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0xffffffff); // 929f73: mov dword ptr [esp + 0x428], 0xffffffff
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 929f7e: mov dword ptr [edx], eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 929f80: call 0x9452ca
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 929f85: mov eax, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 929f88: add esp, 4
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebp >>> 0), 32); // 929f8b: cmp dword ptr [eax], ebp
        if (!R.zf) { pc = 0x929fc1; continue; } // 929f8d: jne 0x929fc1
        pc = 0x929f8f; continue;
      case 0x929f8f:
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 929f8f: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 929f96: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 929f9a: push eax
        R.push((R.ecx >>> 0)); // 929f9b: push ecx
        R.push((R.ebp >>> 0)); // 929f9c: push ebp
        R.push((R.ebp >>> 0)); // 929f9d: push ebp
        R.push(0xad5764); // 929f9e: push 0xad5764
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 929fa3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 929fa8: add esp, 0x14
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 929fab: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 929fb2: lea eax, [esp + 0x1c]
        R.push(0x318); // 929fb6: push 0x318
        R.push((R.edx >>> 0)); // 929fbb: push edx
        pc = 0x92a0d0; continue; // 929fbc: jmp 0x92a0d0
      case 0x929fc1:
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.ebp >>> 0)); // 929fc1: mov dword ptr [esi + 0x30], ebp
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 929fc4: mov ecx, dword ptr [eax]
        R.call(0x684230, { n: 0, thisEcx: true, calleeClean: false }); // 929fc6: call 0x684230
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 929fcb: xor eax, eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 929fcd: mov ecx, ebx
        pc = 0x929fcf; continue;
      case 0x929fcf:
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 929fcf: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.add((R.eax >>> 0), 0xc, 32)) | 0; // 929fd5: add eax, 0xc
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 929fd8: add ecx, 4
        R.sub((R.eax >>> 0), 0x30, 32); // 929fdb: cmp eax, 0x30
        R.edx = (R.m.u32(((R.eax + R.edx + -0x4) | 0) >>> 0)) | 0; // 929fde: mov edx, dword ptr [eax + edx - 4]
        R.m.w32(((R.ecx + -0x4) | 0) >>> 0, (R.edx >>> 0)); // 929fe2: mov dword ptr [ecx - 4], edx
        if (R.cL) { pc = 0x929fcf; continue; } // 929fe5: jl 0x929fcf
        pc = 0x929fe7; continue;
      case 0x929fe7:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 929fe7: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 929fe9: lea ecx, [esp + 0x14]
        R.push((R.ebp >>> 0)); // 929fed: push ebp
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 929fee: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 929ff2: push ecx
        R.push((R.edx >>> 0)); // 929ff3: push edx
        R.push(0x1); // 929ff4: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 929ff6: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 929ff8: call dword ptr [eax + 0x3c]
        R.push(0xee); // 929ffb: push 0xee
        R.edi = ((R.eax >>> 0)) | 0; // 92a000: mov edi, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 92a002: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92a007: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 92a00a: mov dword ptr [esp + 0x18], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 92a00e: cmp eax, ebp
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0x1); // 92a010: mov dword ptr [esp + 0x424], 1
        if (R.zf) { pc = 0x92a079; continue; } // 92a01b: je 0x92a079
        pc = 0x92a01d; continue;
      case 0x92a01d:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0xd9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92a01d: mov cx, word ptr [esi + 0xd9]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x51) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92a024: mov dl, byte ptr [esi + 0x51]
        R.push(0x2); // 92a027: push 2
        R.push((R.ebp >>> 0)); // 92a029: push ebp
        R.push(0xffffffff); // 92a02a: push -1
        R.push((R.ecx >>> 0)); // 92a02c: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 92a02d: mov ecx, dword ptr [esp + 0x24]
        R.push((R.ebp >>> 0)); // 92a031: push ebp
        R.push(0x2); // 92a032: push 2
        R.push((R.edx >>> 0)); // 92a034: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92a035: mov dx, word ptr [esi + 0x40]
        R.push((R.ecx >>> 0)); // 92a039: push ecx
        R.push(0x1); // 92a03a: push 1
        R.push((R.edx >>> 0)); // 92a03c: push edx
        R.ecx = (((R.esi + 0xbe) | 0)) | 0; // 92a03d: lea ecx, [esi + 0xbe]
        R.edx = (((R.esi + 0xc5) | 0)) | 0; // 92a043: lea edx, [esi + 0xc5]
        R.push((R.ecx >>> 0)); // 92a049: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92a04a: mov cl, byte ptr [esi + 0xc4]
        R.push((R.edx >>> 0)); // 92a050: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92a051: mov dl, byte ptr [esi + 0xc3]
        R.push((R.ecx >>> 0)); // 92a057: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92a058: mov cl, byte ptr [esi + 0xc2]
        R.push((R.edx >>> 0)); // 92a05e: push edx
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 92a05f: mov edx, dword ptr [esp + 0x48]
        R.push((R.ecx >>> 0)); // 92a063: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 92a064: mov ecx, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 92a067: push edx
        R.push((R.edi >>> 0)); // 92a068: push edi
        R.push((R.ecx >>> 0)); // 92a069: push ecx
        R.push(0x1); // 92a06a: push 1
        R.push((R.ebx >>> 0)); // 92a06c: push ebx
        R.push(0x4); // 92a06d: push 4
        R.push((R.esi >>> 0)); // 92a06f: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 92a070: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 92a072: call 0x68b100
        pc = 0x92a07b; continue; // 92a077: jmp 0x92a07b
      case 0x92a079:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92a079: xor eax, eax
        pc = 0x92a07b; continue;
      case 0x92a07b:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 92a07b: mov edx, dword ptr [esi + 0xc]
        R.push((R.edi >>> 0)); // 92a07e: push edi
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0xffffffff); // 92a07f: mov dword ptr [esp + 0x428], 0xffffffff
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 92a08a: mov dword ptr [edx + 4], eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 92a08d: call 0x9452ca
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 92a092: mov eax, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92a095: add esp, 4
        R.sub(R.m.u32(((R.eax + 0x4) | 0) >>> 0), (R.ebp >>> 0), 32); // 92a098: cmp dword ptr [eax + 4], ebp
        if (!R.zf) { pc = 0x92a103; continue; } // 92a09b: jne 0x92a103
        pc = 0x92a09d; continue;
      case 0x92a09d:
        R.eax = (((R.esp + 0x21c) | 0)) | 0; // 92a09d: lea eax, [esp + 0x21c]
        R.ecx = (((R.esp + 0x31c) | 0)) | 0; // 92a0a4: lea ecx, [esp + 0x31c]
        R.push((R.eax >>> 0)); // 92a0ab: push eax
        R.push((R.ecx >>> 0)); // 92a0ac: push ecx
        R.push((R.ebp >>> 0)); // 92a0ad: push ebp
        R.push((R.ebp >>> 0)); // 92a0ae: push ebp
        R.push(0xad5764); // 92a0af: push 0xad5764
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92a0b4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92a0b9: add esp, 0x14
        R.edx = (((R.esp + 0x21c) | 0)) | 0; // 92a0bc: lea edx, [esp + 0x21c]
        R.eax = (((R.esp + 0x31c) | 0)) | 0; // 92a0c3: lea eax, [esp + 0x31c]
        R.push(0x332); // 92a0ca: push 0x332
        R.push((R.edx >>> 0)); // 92a0cf: push edx
        pc = 0x92a0d0; continue;
      case 0x92a0d0:
        R.push((R.eax >>> 0)); // 92a0d0: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92a0d1: call 0x90d130
        R.push((R.eax >>> 0)); // 92a0d6: push eax
        R.push(0x9870e8); // 92a0d7: push 0x9870e8
        R.push(0xae24d0); // 92a0dc: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92a0e1: call 0x944c9f
        R.push((R.ebp >>> 0)); // 92a0e6: push ebp
        R.push(0xae24d0); // 92a0e7: push 0xae24d0
        R.push(0x9870e0); // 92a0ec: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92a0f1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92a0f6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 92a0f9: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92a0ff: xor eax, eax
        pc = 0x92a120; continue; // 92a101: jmp 0x92a120
      case 0x92a103:
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0x1); // 92a103: mov dword ptr [esi + 0x30], 1
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 92a10a: mov ecx, dword ptr [eax + 4]
        R.call(0x684230, { n: 0, thisEcx: true, calleeClean: false }); // 92a10d: call 0x684230
        R.push((R.ebx >>> 0)); // 92a112: push ebx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 92a113: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92a118: add esp, 4
        R.eax = (0x1) | 0; // 92a11b: mov eax, 1
        pc = 0x92a120; continue;
      case 0x92a120:
        R.ecx = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 92a120: mov ecx, dword ptr [esp + 0x41c]
        R.edi = (R.pop()) | 0; // 92a127: pop edi
        R.esi = (R.pop()) | 0; // 92a128: pop esi
        R.ebp = (R.pop()) | 0; // 92a129: pop ebp
        R.ebx = (R.pop()) | 0; // 92a12a: pop ebx
        /* fs */ // 92a12b: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x418, 32)) | 0; // 92a132: add esp, 0x418
        return R.ret(0); // 92a138: ret 
      default: throw new Error(`f_929e60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
