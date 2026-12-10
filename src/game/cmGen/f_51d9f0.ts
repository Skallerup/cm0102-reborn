// 0x51d9f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=0, 66f4e0=0, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t, 945333=5, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_51d9f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x51d9f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x51d9f0:
        R.esp = (R.sub((R.esp >>> 0), 0x230, 32)) | 0; // 51d9f0: sub esp, 0x230
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 51d9f6: mov eax, dword ptr [0xae2350]
        R.push((R.ebx >>> 0)); // 51d9fb: push ebx
        R.push((R.ebp >>> 0)); // 51d9fc: push ebp
        R.push((R.esi >>> 0)); // 51d9fd: push esi
        R.push((R.edi >>> 0)); // 51d9fe: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 51d9ff: xor edi, edi
        R.push(0x1); // 51da01: push 1
        R.esi = ((R.ecx >>> 0)) | 0; // 51da03: mov esi, ecx
        R.push((R.eax >>> 0)); // 51da05: push eax
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edi >>> 0)); // 51da06: mov dword ptr [esp + 0x40], edi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edi >>> 0)); // 51da0a: mov dword ptr [esp + 0x38], edi
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 51da0e: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 51da13: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 51da16: cmp eax, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 51da18: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x51dabd; continue; } // 51da1c: jne 0x51dabd
        pc = 0x51da22; continue;
      case 0x51da22:
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 51da22: lea ecx, [esp + 0x40]
        R.edx = (((R.esp + 0x140) | 0)) | 0; // 51da26: lea edx, [esp + 0x140]
        R.push((R.ecx >>> 0)); // 51da2d: push ecx
        R.push((R.edx >>> 0)); // 51da2e: push edx
        R.push((R.edi >>> 0)); // 51da2f: push edi
        R.push((R.edi >>> 0)); // 51da30: push edi
        R.push(0x9b55ac); // 51da31: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51da36: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51da3b: add esp, 0x14
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 51da3e: lea eax, [esp + 0x40]
        R.ecx = (((R.esp + 0x140) | 0)) | 0; // 51da42: lea ecx, [esp + 0x140]
        R.push(0x9b5710); // 51da49: push 0x9b5710
        R.push(0xd27); // 51da4e: push 0xd27
        R.push((R.eax >>> 0)); // 51da53: push eax
        R.push((R.ecx >>> 0)); // 51da54: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 51da55: call 0x90d130
        R.push((R.eax >>> 0)); // 51da5a: push eax
        R.push(0x9a8120); // 51da5b: push 0x9a8120
        R.push(0xae24d0); // 51da60: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 51da65: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 51da6a: add esp, 0x1c
        R.push(0x9a8108); // 51da6d: push 0x9a8108
        R.push(0xae28bc); // 51da72: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 51da77: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 51da7c: add esp, 8
        R.push(0xae24d0); // 51da7f: push 0xae24d0
        R.push(0x9a7ff8); // 51da84: push 0x9a7ff8
        R.push(0xae26c4); // 51da89: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 51da8e: call 0x66f4e0
        R.push((R.edi >>> 0)); // 51da93: push edi
        R.push(0xae26c4); // 51da94: push 0xae26c4
        R.push(0xae28bc); // 51da99: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 51da9e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 51daa3: add esp, 0x18
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 51daa6: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 51daac: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 51dab1: call 0x5a8f60
        R.push(0xffffffff); // 51dab6: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 51dab8: call 0x945934
        pc = 0x51dabd; continue;
      case 0x51dabd:
        R.ebp = (((R.m.u16(((R.esp + 0x244) | 0) >>> 0)) << 16 >> 16)) | 0; // 51dabd: movsx ebp, word ptr [esp + 0x244]
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51dac5: mov ecx, dword ptr [esi + 0xa3]
        R.edx = (((R.ebp + R.ebp * 2) | 0)) | 0; // 51dacb: lea edx, [ebp + ebp*2]
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 51dacf: lea eax, [ebp + edx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 51dad3: shl eax, 3
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 51dad6: mov dword ptr [esp + 0x20], eax
        R.eax = (((R.m.u16(((R.ecx + R.eax + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 51dada: movsx eax, word ptr [ecx + eax + 0x18]
        R.edx = (((R.eax * 8) | 0)) | 0; // 51dadf: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 51dae6: sub edx, eax
        R.push((R.edx >>> 0)); // 51dae8: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 51dae9: call 0x944e46
        R.ebx = ((R.eax >>> 0)) | 0; // 51daee: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51daf0: add esp, 4
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 51daf3: test ebx, ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 51daf5: mov dword ptr [esp + 0x18], ebx
        if (!R.zf) { pc = 0x51db9a; continue; } // 51daf9: jne 0x51db9a
        pc = 0x51daff; continue;
      case 0x51daff:
        R.eax = (((R.esp + 0x140) | 0)) | 0; // 51daff: lea eax, [esp + 0x140]
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 51db06: lea ecx, [esp + 0x40]
        R.push((R.eax >>> 0)); // 51db0a: push eax
        R.push((R.ecx >>> 0)); // 51db0b: push ecx
        R.push((R.ebx >>> 0)); // 51db0c: push ebx
        R.push((R.ebx >>> 0)); // 51db0d: push ebx
        R.push(0x9b55ac); // 51db0e: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51db13: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51db18: add esp, 0x14
        R.edx = (((R.esp + 0x140) | 0)) | 0; // 51db1b: lea edx, [esp + 0x140]
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 51db22: lea eax, [esp + 0x40]
        R.push(0x9b56dc); // 51db26: push 0x9b56dc
        R.push(0xd34); // 51db2b: push 0xd34
        R.push((R.edx >>> 0)); // 51db30: push edx
        R.push((R.eax >>> 0)); // 51db31: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 51db32: call 0x90d130
        R.push((R.eax >>> 0)); // 51db37: push eax
        R.push(0x9a8120); // 51db38: push 0x9a8120
        R.push(0xae24d0); // 51db3d: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 51db42: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 51db47: add esp, 0x1c
        R.push(0x9a8108); // 51db4a: push 0x9a8108
        R.push(0xae28bc); // 51db4f: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 51db54: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 51db59: add esp, 8
        R.push(0xae24d0); // 51db5c: push 0xae24d0
        R.push(0x9a7ff8); // 51db61: push 0x9a7ff8
        R.push(0xae26c4); // 51db66: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 51db6b: call 0x66f4e0
        R.push((R.ebx >>> 0)); // 51db70: push ebx
        R.push(0xae26c4); // 51db71: push 0xae26c4
        R.push(0xae28bc); // 51db76: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 51db7b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 51db80: add esp, 0x18
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 51db83: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 51db89: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 51db8e: call 0x5a8f60
        R.push(0xffffffff); // 51db93: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 51db95: call 0x945934
        pc = 0x51db9a; continue;
      case 0x51db9a:
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51db9a: mov ecx, dword ptr [esi + 0xa3]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 51dba0: mov edx, dword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 51dba4: mov dword ptr [esp + 0x14], 0
        R.sub(R.m.u16(((R.ecx + R.edx + 0x1a) | 0) >>> 0), 0x0, 16); // 51dbac: cmp word ptr [ecx + edx + 0x1a], 0
        if (R.cLE) { pc = 0x51dd69; continue; } // 51dbb2: jle 0x51dd69
        pc = 0x51dbb8; continue;
      case 0x51dbb8:
        R.ecx = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 51dbb8: movsx ecx, word ptr [esp + 0x14]
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51dbbd: lea eax, [ecx + ecx*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 51dbc0: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 51dbc3: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 51dbc5: sub eax, ecx
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51dbc7: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51dbcd: mov edx, dword ptr [ecx + ebp*4]
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51dbd0: movsx ecx, di
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51dbd3: mov dx, word ptr [edx + eax]
        R.sub(((R.edx >>> 0) & 0xffff), 0xffff, 16); // 51dbd7: cmp dx, -1
        if (R.zf) { pc = 0x51dc6e; continue; } // 51dbdb: je 0x51dc6e
        pc = 0x51dbe1; continue;
      case 0x51dbe1:
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 51dbe1: lea ebx, [ecx*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 51dbe8: sub ebx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 51dbea: mov ecx, dword ptr [esp + 0x18]
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 51dbee: add ecx, ebx
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 51dbf0: inc edi
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51dbf1: mov word ptr [ecx], dx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51dbf4: mov edx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51dbfa: mov edx, dword ptr [edx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51dbfd: mov dx, word ptr [edx + eax + 0xe]
        R.m.w16(((R.ecx + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51dc02: mov word ptr [ecx + 2], dx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51dc06: mov edx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51dc0c: mov edx, dword ptr [edx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51dc0f: mov dx, word ptr [edx + eax + 0xa]
        R.m.w16(((R.ecx + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51dc14: mov word ptr [ecx + 4], dx
        R.ebx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51dc18: mov ebx, dword ptr [esi + 0xa7]
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 51dc1e: movsx edx, word ptr [ecx]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 51dc21: lea edx, [edx + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + R.edx * 2 + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51dc24: mov dl, byte ptr [ebx + edx*2 + 4]
        R.m.w8(((R.ecx + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 51dc28: mov byte ptr [ecx + 6], dl
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51dc2b: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51dc31: mov edx, dword ptr [ecx + ebp*4]
        R.ecx = (((R.m.u16(((R.edx + R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 51dc34: movsx ecx, word ptr [edx + eax]
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51dc38: mov edx, dword ptr [esi + 0xa7]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51dc3e: lea ecx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 2) | 0) >>> 0)) | 0; // 51dc41: mov ecx, dword ptr [edx + ecx*2]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 51dc44: test ecx, ecx
        if (R.zf) { pc = 0x51dc59; continue; } // 51dc46: je 0x51dc59
        pc = 0x51dc48; continue;
      case 0x51dc48:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 51dc48: mov ecx, dword ptr [ecx + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 51dc4b: test ecx, ecx
        if (R.zf) { pc = 0x51dc59; continue; } // 51dc4d: je 0x51dc59
        pc = 0x51dc4f; continue;
      case 0x51dc4f:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 51dc4f: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51dc51: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 51dc55: add ecx, edx
        R.m.w8(((R.ecx) | 0) >>> 0, R.incdec(R.m.u8(((R.ecx) | 0) >>> 0), 1, 8)); // 51dc57: inc byte ptr [ecx]
        pc = 0x51dc59; continue;
      case 0x51dc59:
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51dc59: mov ecx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 51dc5f: mov ebx, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51dc63: mov edx, dword ptr [ecx + ebp*4]
        R.m.w16(((R.edx + R.eax) | 0) >>> 0, 0xfffe); // 51dc66: mov word ptr [edx + eax], 0xfffe
        pc = 0x51dc84; continue; // 51dc6c: jmp 0x51dc84
      case 0x51dc6e:
        R.edx = (((R.ecx * 8) | 0)) | 0; // 51dc6e: lea edx, [ecx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 51dc75: sub edx, ecx
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 51dc77: inc edi
        R.ecx = (((R.edx + R.ebx) | 0)) | 0; // 51dc78: lea ecx, [edx + ebx]
        R.m.w16(((R.ecx) | 0) >>> 0, 0xffff); // 51dc7b: mov word ptr [ecx], 0xffff
        R.m.w8(((R.ecx + 0x6) | 0) >>> 0, 0xff); // 51dc80: mov byte ptr [ecx + 6], 0xff
        pc = 0x51dc84; continue;
      case 0x51dc84:
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51dc84: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51dc8a: mov edx, dword ptr [ecx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51dc8d: mov dx, word ptr [edx + eax + 2]
        R.sub(((R.edx >>> 0) & 0xffff), 0xffff, 16); // 51dc92: cmp dx, -1
        if (R.zf) { pc = 0x51dd2e; continue; } // 51dc96: je 0x51dd2e
        pc = 0x51dc9c; continue;
      case 0x51dc9c:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51dc9c: movsx ecx, di
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 51dc9f: lea ebx, [ecx*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 51dca6: sub ebx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 51dca8: mov ecx, dword ptr [esp + 0x18]
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 51dcac: add ecx, ebx
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 51dcae: inc edi
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51dcaf: mov word ptr [ecx], dx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51dcb2: mov edx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51dcb8: mov edx, dword ptr [edx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51dcbb: mov dx, word ptr [edx + eax + 0x10]
        R.m.w16(((R.ecx + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51dcc0: mov word ptr [ecx + 2], dx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51dcc4: mov edx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51dcca: mov edx, dword ptr [edx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51dccd: mov dx, word ptr [edx + eax + 0xc]
        R.m.w16(((R.ecx + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51dcd2: mov word ptr [ecx + 4], dx
        R.ebx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51dcd6: mov ebx, dword ptr [esi + 0xa7]
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 51dcdc: movsx edx, word ptr [ecx]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 51dcdf: lea edx, [edx + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + R.edx * 2 + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51dce2: mov dl, byte ptr [ebx + edx*2 + 4]
        R.m.w8(((R.ecx + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 51dce6: mov byte ptr [ecx + 6], dl
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51dce9: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51dcef: mov edx, dword ptr [ecx + ebp*4]
        R.ecx = (((R.m.u16(((R.edx + R.eax + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 51dcf2: movsx ecx, word ptr [edx + eax + 2]
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51dcf7: mov edx, dword ptr [esi + 0xa7]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51dcfd: lea ecx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 2) | 0) >>> 0)) | 0; // 51dd00: mov ecx, dword ptr [edx + ecx*2]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 51dd03: test ecx, ecx
        if (R.zf) { pc = 0x51dd18; continue; } // 51dd05: je 0x51dd18
        pc = 0x51dd07; continue;
      case 0x51dd07:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 51dd07: mov ecx, dword ptr [ecx + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 51dd0a: test ecx, ecx
        if (R.zf) { pc = 0x51dd18; continue; } // 51dd0c: je 0x51dd18
        pc = 0x51dd0e; continue;
      case 0x51dd0e:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 51dd0e: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51dd10: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 51dd14: add ecx, edx
        R.m.w8(((R.ecx) | 0) >>> 0, R.incdec(R.m.u8(((R.ecx) | 0) >>> 0), 1, 8)); // 51dd16: inc byte ptr [ecx]
        pc = 0x51dd18; continue;
      case 0x51dd18:
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51dd18: mov ecx, dword ptr [esi + 0xad]
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 51dd1e: mov ebx, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51dd22: mov edx, dword ptr [ecx + ebp*4]
        R.m.w16(((R.edx + R.eax + 0x2) | 0) >>> 0, 0xfffe); // 51dd25: mov word ptr [edx + eax + 2], 0xfffe
        pc = 0x51dd47; continue; // 51dd2c: jmp 0x51dd47
      case 0x51dd2e:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51dd2e: movsx eax, di
        R.ecx = (((R.eax * 8) | 0)) | 0; // 51dd31: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51dd38: sub ecx, eax
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 51dd3a: inc edi
        R.eax = (((R.ecx + R.ebx) | 0)) | 0; // 51dd3b: lea eax, [ecx + ebx]
        R.m.w16(((R.eax) | 0) >>> 0, 0xffff); // 51dd3e: mov word ptr [eax], 0xffff
        R.m.w8(((R.eax + 0x6) | 0) >>> 0, 0xff); // 51dd43: mov byte ptr [eax + 6], 0xff
        pc = 0x51dd47; continue;
      case 0x51dd47:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 51dd47: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51dd4b: mov edx, dword ptr [esi + 0xa3]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 51dd51: mov ecx, dword ptr [esp + 0x20]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 51dd55: inc eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 51dd56: mov dword ptr [esp + 0x14], eax
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edx + R.ecx + 0x1a) | 0) >>> 0), 16); // 51dd5a: cmp ax, word ptr [edx + ecx + 0x1a]
        if (R.cL) { pc = 0x51dbb8; continue; } // 51dd5f: jl 0x51dbb8
        pc = 0x51dd65; continue;
      case 0x51dd65:
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edi >>> 0)); // 51dd65: mov dword ptr [esp + 0x38], edi
        pc = 0x51dd69; continue;
      case 0x51dd69:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 51dd69: test di, di
        if (R.cLE) { pc = 0x51ddb0; continue; } // 51dd6c: jle 0x51ddb0
        pc = 0x51dd6e; continue;
      case 0x51dd6e:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51dd6e: movsx edx, di
        R.ecx = ((R.ebx >>> 0)) | 0; // 51dd71: mov ecx, ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 51dd73: mov dword ptr [esp + 0x1c], edx
        pc = 0x51dd77; continue;
      case 0x51dd77:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51dd77: mov ax, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 51dd7a: cmp ax, 0xffff
        if (R.zf) { pc = 0x51dda2; continue; } // 51dd7e: je 0x51dda2
        pc = 0x51dd80; continue;
      case 0x51dd80:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51dd80: mov edx, dword ptr [esi + 0xa7]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51dd86: movsx eax, ax
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 51dd89: lea eax, [eax + eax*2]
        R.eax = (R.m.u32(((R.edx + R.eax * 2) | 0) >>> 0)) | 0; // 51dd8c: mov eax, dword ptr [edx + eax*2]
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 51dd8f: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51dd92: test eax, eax
        if (R.zf) { pc = 0x51dda2; continue; } // 51dd94: je 0x51dda2
        pc = 0x51dd96; continue;
      case 0x51dd96:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 51dd96: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51dd98: mov eax, dword ptr [esp + 0x10]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51dd9c: mov dl, byte ptr [edx + eax]
        R.m.w8(((R.ecx + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 51dd9f: mov byte ptr [ecx + 6], dl
        pc = 0x51dda2; continue;
      case 0x51dda2:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 51dda2: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.add((R.ecx >>> 0), 0x7, 32)) | 0; // 51dda6: add ecx, 7
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 51dda9: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 51ddaa: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x51dd77; continue; } // 51ddae: jne 0x51dd77
        pc = 0x51ddb0; continue;
      case 0x51ddb0:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51ddb0: mov eax, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 51ddb4: push eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 51ddb5: call 0x9452ca
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51ddba: movsx ecx, di
        R.push(0x51ebc0); // 51ddbd: push 0x51ebc0
        R.push(0x7); // 51ddc2: push 7
        R.push((R.ecx >>> 0)); // 51ddc4: push ecx
        R.push((R.ebx >>> 0)); // 51ddc5: push ebx
        R.call(0x945333, { n: 5, thisEcx: false, calleeClean: false }); // 51ddc6: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51ddcb: add esp, 0x14
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 51ddce: mov dword ptr [esp + 0x1c], 0
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 51ddd6: test di, di
        if (R.cLE) { pc = 0x51e203; continue; } // 51ddd9: jle 0x51e203
        pc = 0x51dddf; continue;
      case 0x51dddf:
        R.eax = (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) << 16 >> 16)) | 0; // 51dddf: movsx eax, word ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x1); // 51dde4: mov dword ptr [esp + 0x2c], 1
        R.edx = (((R.eax * 8) | 0)) | 0; // 51ddec: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 51ddf3: sub edx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51ddf5: mov ax, word ptr [edx + ebx]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 51ddf9: cmp ax, 0xffff
        R.edi = (((R.edx + R.ebx) | 0)) | 0; // 51ddfd: lea edi, [edx + ebx]
        if (R.zf) { pc = 0x51de17; continue; } // 51de00: je 0x51de17
        pc = 0x51de02; continue;
      case 0x51de02:
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51de02: mov ecx, dword ptr [esi + 0xa7]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51de08: movsx eax, ax
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 51de0b: lea eax, [eax + eax*2]
        R.edx = (R.m.u32(((R.ecx + R.eax * 2) | 0) >>> 0)) | 0; // 51de0e: mov edx, dword ptr [ecx + eax*2]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 51de11: mov dword ptr [esp + 0x28], edx
        pc = 0x51de1f; continue; // 51de15: jmp 0x51de1f
      case 0x51de17:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 51de17: mov dword ptr [esp + 0x28], 0
        pc = 0x51de1f; continue;
      case 0x51de1f:
        R.sub(R.m.u8(((R.edi + 0x6) | 0) >>> 0), 0xff, 8); // 51de1f: cmp byte ptr [edi + 6], 0xff
        if (R.zf) { pc = 0x51e203; continue; } // 51de23: je 0x51e203
        pc = 0x51de29; continue;
      case 0x51de29:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51de29: mov eax, dword ptr [esi + 0xa3]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 51de2f: mov ecx, dword ptr [esp + 0x20]
        R.edx = (((R.m.u16(((R.eax + R.ecx + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 51de33: movsx edx, word ptr [eax + ecx + 0x1a]
        R.push((R.edx >>> 0)); // 51de38: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 51de39: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 51de3e: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51de40: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 51de43: mov dword ptr [esp + 0x14], ebx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ebx >>> 0)); // 51de47: mov dword ptr [esp + 0x3c], ebx
        pc = 0x51de4b; continue;
      case 0x51de4b:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 51de4b: mov eax, dword ptr [esp + 0x30]
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51de4f: mov edx, dword ptr [esi + 0xad]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51de55: test eax, eax
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51de57: movsx eax, bx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 51de5a: mov dword ptr [esp + 0x10], 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51de62: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51de65: lea ecx, [ecx + ecx*8]
        if (R.zf) { pc = 0x51df30; continue; } // 51de68: je 0x51df30
        pc = 0x51de6e; continue;
      case 0x51de6e:
        R.edx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51de6e: mov edx, dword ptr [edx + ebp*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51de71: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51de73: sub ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51de75: mov ax, word ptr [ecx + edx]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 51de79: add ecx, edx
        R.sub(((R.eax >>> 0) & 0xffff), 0xfffe, 16); // 51de7b: cmp ax, 0xfffe
        if (!R.zf) { pc = 0x51dec8; continue; } // 51de7f: jne 0x51dec8
        pc = 0x51de81; continue;
      case 0x51de81:
        R.eax = (0x1) | 0; // 51de81: mov eax, 1
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 51de86: mov dword ptr [esp + 0x24], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 51de8a: mov dword ptr [esp + 0x10], eax
        pc = 0x51de8e; continue;
      case 0x51de8e:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x0); // 51de8e: mov dword ptr [esp + 0x34], 0
        pc = 0x51de96; continue;
      case 0x51de96:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51de96: mov cx, word ptr [ecx + 2]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xfffe, 16); // 51de9a: cmp cx, -2
        if (!R.zf) { pc = 0x51dee3; continue; } // 51de9e: jne 0x51dee3
        pc = 0x51dea0; continue;
      case 0x51dea0:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51dea0: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51dea4: test eax, eax
        if (R.zf) { pc = 0x51deb6; continue; } // 51dea6: je 0x51deb6
        pc = 0x51dea8; continue;
      case 0x51dea8:
        R.push(0x2); // 51dea8: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 51deaa: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51deaf: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51deb2: test eax, eax
        if (!R.zf) { pc = 0x51defa; continue; } // 51deb4: jne 0x51defa
        pc = 0x51deb6; continue;
      case 0x51deb6:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 51deb6: mov dword ptr [esp + 0x24], 0
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x1); // 51debe: mov dword ptr [esp + 0x10], 1
        pc = 0x51defa; continue; // 51dec6: jmp 0x51defa
      case 0x51dec8:
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 51dec8: cmp ax, 0xffff
        if (R.zf) { pc = 0x51de8e; continue; } // 51decc: je 0x51de8e
        pc = 0x51dece; continue;
      case 0x51dece:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51dece: mov edx, dword ptr [esi + 0xa7]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51ded4: movsx eax, ax
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 51ded7: lea eax, [eax + eax*2]
        R.eax = (R.m.u32(((R.edx + R.eax * 2) | 0) >>> 0)) | 0; // 51deda: mov eax, dword ptr [edx + eax*2]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 51dedd: mov dword ptr [esp + 0x34], eax
        pc = 0x51de96; continue; // 51dee1: jmp 0x51de96
      case 0x51dee3:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffff, 16); // 51dee3: cmp cx, -1
        if (R.zf) { pc = 0x51defa; continue; } // 51dee7: je 0x51defa
        pc = 0x51dee9; continue;
      case 0x51dee9:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51dee9: mov edx, dword ptr [esi + 0xa7]
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51deef: movsx eax, cx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51def2: lea ecx, [eax + eax*2]
        R.eax = (R.m.u32(((R.edx + R.ecx * 2) | 0) >>> 0)) | 0; // 51def5: mov eax, dword ptr [edx + ecx*2]
        pc = 0x51defc; continue; // 51def8: jmp 0x51defc
      case 0x51defa:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51defa: xor eax, eax
        pc = 0x51defc; continue;
      case 0x51defc:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 51defc: mov ecx, dword ptr [esp + 0x28]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 51df00: test ecx, ecx
        if (R.zf) { pc = 0x51df65; continue; } // 51df02: je 0x51df65
        pc = 0x51df04; continue;
      case 0x51df04:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 51df04: mov edx, dword ptr [esp + 0x2c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 51df08: test edx, edx
        if (R.zf) { pc = 0x51df65; continue; } // 51df0a: je 0x51df65
        pc = 0x51df0c; continue;
      case 0x51df0c:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 51df0c: mov edx, dword ptr [esp + 0x34]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 51df10: test edx, edx
        if (R.zf) { pc = 0x51df20; continue; } // 51df12: je 0x51df20
        pc = 0x51df14; continue;
      case 0x51df14:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 51df14: mov ecx, dword ptr [ecx + 0x53]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edx + 0x53) | 0) >>> 0), 32); // 51df17: cmp ecx, dword ptr [edx + 0x53]
        if (R.zf) { pc = 0x51df71; continue; } // 51df1a: je 0x51df71
        pc = 0x51df1c; continue;
      case 0x51df1c:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 51df1c: mov ecx, dword ptr [esp + 0x28]
        pc = 0x51df20; continue;
      case 0x51df20:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51df20: test eax, eax
        if (R.zf) { pc = 0x51df65; continue; } // 51df22: je 0x51df65
        pc = 0x51df24; continue;
      case 0x51df24:
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 51df24: mov edx, dword ptr [ecx + 0x53]
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 51df27: mov ecx, dword ptr [eax + 0x53]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 51df2a: cmp edx, ecx
        if (!R.zf) { pc = 0x51df65; continue; } // 51df2c: jne 0x51df65
        pc = 0x51df2e; continue;
      case 0x51df2e:
        pc = 0x51df71; continue; // 51df2e: jmp 0x51df71
      case 0x51df30:
        R.edx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51df30: mov edx, dword ptr [edx + ebp*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51df33: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51df35: sub ecx, eax
        R.eax = (((R.edx + R.ecx) | 0)) | 0; // 51df37: lea eax, [edx + ecx]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51df3a: mov cx, word ptr [edx + ecx]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 51df3e: test cx, cx
        if (!R.cL) { pc = 0x51df71; continue; } // 51df41: jge 0x51df71
        pc = 0x51df43; continue;
      case 0x51df43:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51df43: mov ax, word ptr [eax + 2]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 51df47: test ax, ax
        if (!R.cL) { pc = 0x51df71; continue; } // 51df4a: jge 0x51df71
        pc = 0x51df4c; continue;
      case 0x51df4c:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xfffe, 16); // 51df4c: cmp cx, -2
        if (!R.zf) { pc = 0x51df5f; continue; } // 51df50: jne 0x51df5f
        pc = 0x51df52; continue;
      case 0x51df52:
        R.ecx = (0x1) | 0; // 51df52: mov ecx, 1
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 51df57: mov dword ptr [esp + 0x24], ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 51df5b: mov dword ptr [esp + 0x10], ecx
        pc = 0x51df5f; continue;
      case 0x51df5f:
        R.sub(((R.eax >>> 0) & 0xffff), 0xfffe, 16); // 51df5f: cmp ax, 0xfffe
        if (R.zf) { pc = 0x51dfc6; continue; } // 51df63: je 0x51dfc6
        pc = 0x51df65; continue;
      case 0x51df65:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51df65: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51df69: test eax, eax
        if (!R.zf) { pc = 0x51e0bf; continue; } // 51df6b: jne 0x51e0bf
        pc = 0x51df71; continue;
      case 0x51df71:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51df71: mov eax, dword ptr [esi + 0xa3]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 51df77: mov ecx, dword ptr [esp + 0x20]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 51df7b: inc ebx
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.eax + R.ecx + 0x1a) | 0) >>> 0), 16); // 51df7c: cmp bx, word ptr [eax + ecx + 0x1a]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 51df81: mov dword ptr [esp + 0x14], ebx
        if (R.cL) { pc = 0x51df8d; continue; } // 51df85: jl 0x51df8d
        pc = 0x51df87; continue;
      case 0x51df87:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 51df87: xor ebx, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 51df89: mov dword ptr [esp + 0x14], ebx
        pc = 0x51df8d; continue;
      case 0x51df8d:
        R.sub(R.m.u16(((R.esp + 0x3c) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 51df8d: cmp word ptr [esp + 0x3c], bx
        if (!R.zf) { pc = 0x51de4b; continue; } // 51df92: jne 0x51de4b
        pc = 0x51df98; continue;
      case 0x51df98:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 51df98: mov eax, dword ptr [esp + 0x30]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51df9c: test eax, eax
        if (!R.zf) { pc = 0x51dfad; continue; } // 51df9e: jne 0x51dfad
        pc = 0x51dfa0; continue;
      case 0x51dfa0:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x1); // 51dfa0: mov dword ptr [esp + 0x30], 1
        pc = 0x51de4b; continue; // 51dfa8: jmp 0x51de4b
      case 0x51dfad:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 51dfad: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51dfb1: test eax, eax
        if (R.zf) { pc = 0x51e189; continue; } // 51dfb3: je 0x51e189
        pc = 0x51dfb9; continue;
      case 0x51dfb9:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 51dfb9: mov dword ptr [esp + 0x2c], 0
        pc = 0x51de4b; continue; // 51dfc1: jmp 0x51de4b
      case 0x51dfc6:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51dfc6: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51dfca: test eax, eax
        if (R.zf) { pc = 0x51dfe0; continue; } // 51dfcc: je 0x51dfe0
        pc = 0x51dfce; continue;
      case 0x51dfce:
        R.push(0x2); // 51dfce: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 51dfd0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51dfd5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51dfd8: test eax, eax
        if (!R.zf) { pc = 0x51e0bf; continue; } // 51dfda: jne 0x51e0bf
        pc = 0x51dfe0; continue;
      case 0x51dfe0:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 51dfe0: mov dword ptr [esp + 0x24], 0
        pc = 0x51dfe8; continue;
      case 0x51dfe8:
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51dfe8: movsx ecx, bx
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51dfeb: lea eax, [ecx + ecx*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 51dfee: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 51dff1: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 51dff3: sub eax, ecx
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51dff5: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51dffb: mov edx, dword ptr [ecx + ebp*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51dffe: mov cx, word ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51e001: mov word ptr [edx + eax + 2], cx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e006: mov edx, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51e00c: mov ecx, dword ptr [edx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e00f: mov dx, word ptr [edi + 2]
        R.m.w16(((R.ecx + R.eax + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51e013: mov word ptr [ecx + eax + 0x10], dx
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e018: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51e01e: mov edx, dword ptr [ecx + ebp*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e021: mov cx, word ptr [edi + 4]
        R.m.w16(((R.edx + R.eax + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51e025: mov word ptr [edx + eax + 0xc], cx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e02a: mov ax, word ptr [edi + 2]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 51e02e: cmp ax, 0xffff
        if (R.zf) { pc = 0x51e0a2; continue; } // 51e032: je 0x51e0a2
        pc = 0x51e034; continue;
      case 0x51e034:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e034: movsx edx, ax
        R.eax = (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e037: movsx eax, word ptr [edi + 4]
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e03b: mov ebx, dword ptr [esi + 0xad]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51e041: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 51e044: mov edx, dword ptr [ebx + edx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51e047: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51e04a: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51e04c: sub ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x244) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e04e: mov ax, word ptr [esp + 0x244]
        R.m.w16(((R.edx + R.ecx + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51e056: mov word ptr [edx + ecx + 0x12], ax
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e05b: mov ebx, dword ptr [esi + 0xad]
        R.eax = (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e061: movsx eax, word ptr [edi + 4]
        R.edx = (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e065: movsx edx, word ptr [edi + 2]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51e069: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 51e06c: mov edx, dword ptr [ebx + edx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51e06f: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51e072: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51e074: sub ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e076: mov ax, word ptr [esp + 0x14]
        R.m.w16(((R.edx + R.ecx + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51e07b: mov word ptr [edx + ecx + 6], ax
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e080: mov ebx, dword ptr [esi + 0xad]
        R.eax = (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e086: movsx eax, word ptr [edi + 4]
        R.edx = (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e08a: movsx edx, word ptr [edi + 2]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51e08e: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 51e091: mov edx, dword ptr [ebx + edx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51e094: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51e097: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51e099: sub ecx, eax
        R.m.w16(((R.edx + R.ecx + 0x8) | 0) >>> 0, 0x0); // 51e09b: mov word ptr [edx + ecx + 8], 0
        pc = 0x51e0a2; continue;
      case 0x51e0a2:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 51e0a2: mov eax, dword ptr [esp + 0x1c]
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 51e0a6: mov ebx, dword ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 51e0aa: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x38) | 0) >>> 0), 16); // 51e0ab: cmp ax, word ptr [esp + 0x38]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 51e0b0: mov dword ptr [esp + 0x1c], eax
        if (R.cL) { pc = 0x51dddf; continue; } // 51e0b4: jl 0x51dddf
        pc = 0x51e0ba; continue;
      case 0x51e0ba:
        pc = 0x51e203; continue; // 51e0ba: jmp 0x51e203
      case 0x51e0bf:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 51e0bf: mov eax, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51e0c3: test eax, eax
        if (R.zf) { pc = 0x51dfe8; continue; } // 51e0c5: je 0x51dfe8
        pc = 0x51e0cb; continue;
      case 0x51e0cb:
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e0cb: movsx ecx, bx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e0ce: mov edx, dword ptr [esi + 0xad]
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51e0d4: lea eax, [ecx + ecx*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 51e0d7: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 51e0da: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 51e0dc: sub eax, ecx
        R.ecx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51e0de: mov ecx, dword ptr [edx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e0e1: mov dx, word ptr [edi]
        R.m.w16(((R.ecx + R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51e0e4: mov word ptr [ecx + eax], dx
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e0e8: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51e0ee: mov edx, dword ptr [ecx + ebp*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e0f1: mov cx, word ptr [edi + 2]
        R.m.w16(((R.edx + R.eax + 0xe) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51e0f5: mov word ptr [edx + eax + 0xe], cx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e0fa: mov edx, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51e100: mov ecx, dword ptr [edx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e103: mov dx, word ptr [edi + 4]
        R.m.w16(((R.ecx + R.eax + 0xa) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51e107: mov word ptr [ecx + eax + 0xa], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e10c: mov ax, word ptr [edi + 2]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 51e110: cmp ax, 0xffff
        if (R.zf) { pc = 0x51e0a2; continue; } // 51e114: je 0x51e0a2
        pc = 0x51e116; continue;
      case 0x51e116:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e116: movsx edx, ax
        R.eax = (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e119: movsx eax, word ptr [edi + 4]
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e11d: mov ebx, dword ptr [esi + 0xad]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51e123: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 51e126: mov edx, dword ptr [ebx + edx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51e129: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51e12c: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51e12e: sub ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x244) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e130: mov ax, word ptr [esp + 0x244]
        R.m.w16(((R.edx + R.ecx + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51e138: mov word ptr [edx + ecx + 0x12], ax
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e13d: mov ebx, dword ptr [esi + 0xad]
        R.eax = (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e143: movsx eax, word ptr [edi + 4]
        R.edx = (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e147: movsx edx, word ptr [edi + 2]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51e14b: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 51e14e: mov edx, dword ptr [ebx + edx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51e151: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51e154: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51e156: sub ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e158: mov ax, word ptr [esp + 0x14]
        R.m.w16(((R.edx + R.ecx + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51e15d: mov word ptr [edx + ecx + 6], ax
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e162: mov ebx, dword ptr [esi + 0xad]
        R.eax = (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e168: movsx eax, word ptr [edi + 4]
        R.edx = (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e16c: movsx edx, word ptr [edi + 2]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51e170: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 51e173: mov edx, dword ptr [ebx + edx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51e176: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51e179: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51e17b: sub ecx, eax
        R.m.w16(((R.edx + R.ecx + 0x8) | 0) >>> 0, 0x1); // 51e17d: mov word ptr [edx + ecx + 8], 1
        pc = 0x51e0a2; continue; // 51e184: jmp 0x51e0a2
      case 0x51e189:
        R.eax = (((R.esp + 0x140) | 0)) | 0; // 51e189: lea eax, [esp + 0x140]
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 51e190: lea ecx, [esp + 0x40]
        R.push((R.eax >>> 0)); // 51e194: push eax
        R.push((R.ecx >>> 0)); // 51e195: push ecx
        R.push(0x0); // 51e196: push 0
        R.push(0x0); // 51e198: push 0
        R.push(0x9b55ac); // 51e19a: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51e19f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51e1a4: add esp, 0x14
        R.edx = (((R.esp + 0x140) | 0)) | 0; // 51e1a7: lea edx, [esp + 0x140]
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 51e1ae: lea eax, [esp + 0x40]
        R.push(0xe5c); // 51e1b2: push 0xe5c
        R.push((R.edx >>> 0)); // 51e1b7: push edx
        R.push((R.eax >>> 0)); // 51e1b8: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 51e1b9: call 0x90d130
        R.push((R.eax >>> 0)); // 51e1be: push eax
        R.push(0x9870e8); // 51e1bf: push 0x9870e8
        R.push(0xae24d0); // 51e1c4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 51e1c9: call 0x944c9f
        R.push(0x0); // 51e1ce: push 0
        R.push(0xae24d0); // 51e1d0: push 0xae24d0
        R.push(0x9870e0); // 51e1d5: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 51e1da: call 0x5e8290
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 51e1df: mov ecx, dword ptr [esp + 0x3c]
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 51e1e3: mov dword ptr [0xb67a34], 0
        R.push((R.ecx >>> 0)); // 51e1ed: push ecx
        R.call(0x9452ca, { n: 10, thisEcx: true, calleeClean: false }); // 51e1ee: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 51e1f3: add esp, 0x28
        R.edi = (R.pop()) | 0; // 51e1f6: pop edi
        R.esi = (R.pop()) | 0; // 51e1f7: pop esi
        R.ebp = (R.pop()) | 0; // 51e1f8: pop ebp
        R.ebx = (R.pop()) | 0; // 51e1f9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x230, 32)) | 0; // 51e1fa: add esp, 0x230
        return R.ret(1); // 51e200: ret 4
      case 0x51e203:
        R.push((R.ebx >>> 0)); // 51e203: push ebx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 51e204: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51e209: add esp, 4
        R.edi = (R.pop()) | 0; // 51e20c: pop edi
        R.esi = (R.pop()) | 0; // 51e20d: pop esi
        R.ebp = (R.pop()) | 0; // 51e20e: pop ebp
        R.ebx = (R.pop()) | 0; // 51e20f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x230, 32)) | 0; // 51e210: add esp, 0x230
        return R.ret(1); // 51e216: ret 4
      default: throw new Error(`f_51d9f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
