// 0x75db00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 414340=1c, 415600=1tc, 415640=4tc, 53b4f0=1, 53dba0=4, 5409b0=1, 540a50=3, 542740=1, 54a950=3tc, 55f990=18tc, 55fba0=11tc, 5e8290=9, 5fd210=1c, 5fd480=1c, 5fd6b0=2c, 5fdd30=2c, 6177f0=4, 66a0c0=1, 66a280=3tc, 66a350=0t, 66a360=3c, 66a430=1tc, 66f4e0=4, 761260=1tc, 7612c0=3, 765010=3, 7651e0=3, 786fe0=2tc, 7feb70=0t, 7febb0=0t, 7fec60=1tc, 7fed30=0t, 7fedd0=0t, 7ffe40=1tc, 800000=0t, 800160=1tc, 803d50=0t, 8040a0=11tc, 804100=9tc, 838c60=0, 838d10=1, 838de0=0, 90bde0=0, 90bf90=3, 90c510=217t, 90cb20=7t, 90d130=0, 944c9f=3, 944cff=5t, 946ebb=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_75db00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x75db00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x75db00:
        R.esp = (R.sub((R.esp >>> 0), 0x364, 32)) | 0; // 75db00: sub esp, 0x364
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75db06: movsx eax, word ptr [0xb77c7a]
        R.push((R.ebp >>> 0)); // 75db0d: push ebp
        R.push((R.edi >>> 0)); // 75db0e: push edi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75db0f: lea eax, [eax + eax*2]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 75db12: xor ebp, ebp
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75db14: shl eax, 8
        R.push(0xb74310); // 75db17: push 0xb74310
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 75db1c: xor edi, edi
        R.ecx = (R.m.u32(((R.eax + 0xb74c26) | 0) >>> 0)) | 0; // 75db1e: mov ecx, dword ptr [eax + 0xb74c26]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 75db24: mov dword ptr [esp + 0x24], ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 75db28: mov dword ptr [esp + 0x20], ecx
        R.call(0x946ebb, { n: 1, thisEcx: false, calleeClean: false }); // 75db2c: call 0x946ebb
        R.eax = (R.m.u32(((0xdd7118) | 0) >>> 0)) | 0; // 75db31: mov eax, dword ptr [0xdd7118]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75db36: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 75db39: cmp eax, edi
        R.m.w32(((0xb77c3e) | 0) >>> 0, 0x823930); // 75db3b: mov dword ptr [0xb77c3e], 0x823930
        R.m.w32(((0xb77c42) | 0) >>> 0, 0x423); // 75db45: mov dword ptr [0xb77c42], 0x423
        R.m.w32(((0xb77c46) | 0) >>> 0, 0x424); // 75db4f: mov dword ptr [0xb77c46], 0x424
        if (R.zf) { pc = 0x75dbf1; continue; } // 75db59: je 0x75dbf1
        pc = 0x75db5f; continue;
      case 0x75db5f:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75db5f: movsx eax, word ptr [0xb77c7a]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 75db66: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 75db69: shl edx, 8
        R.eax = (R.m.u32(((R.edx + 0xb74c26) | 0) >>> 0)) | 0; // 75db6c: mov eax, dword ptr [edx + 0xb74c26]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 75db72: cmp eax, edi
        if (R.zf) { pc = 0x75dbeb; continue; } // 75db74: je 0x75dbeb
        pc = 0x75db76; continue;
      case 0x75db76:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 75db76: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 75db78: mov edx, dword ptr [0xae2364]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 75db7e: sub eax, edx
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 75db80: add eax, 0x10
        if (R.sf) { pc = 0x75dbeb; continue; } // 75db83: js 0x75dbeb
        pc = 0x75db85; continue;
      case 0x75db85:
        R.sub((R.eax >>> 0), 0x10, 32); // 75db85: cmp eax, 0x10
        if (!R.cL) { pc = 0x75dbeb; continue; } // 75db88: jge 0x75dbeb
        pc = 0x75db8a; continue;
      case 0x75db8a:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 75db8a: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 75db8d: lea eax, [eax + ecx*8]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 75db90: lea edx, [eax + eax*2]
        R.ebp = (((R.edx * 2 + 0xb73390) | 0)) | 0; // 75db93: lea ebp, [edx*2 + 0xb73390]
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 75db9a: cmp ebp, edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 75db9c: mov dword ptr [esp + 0x20], ebp
        if (R.zf) { pc = 0x75dbf1; continue; } // 75dba0: je 0x75dbf1
        pc = 0x75dba2; continue;
      case 0x75dba2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x370) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75dba2: mov al, byte ptr [esp + 0x370]
        R.m.w32(((R.ebp + 0xee) | 0) >>> 0, (R.edi >>> 0)); // 75dba9: mov dword ptr [ebp + 0xee], edi
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 75dbaf: cmp al, 4
        if (!R.zf) { pc = 0x75dbf9; continue; } // 75dbb1: jne 0x75dbf9
        pc = 0x75dbb3; continue;
      case 0x75dbb3:
        R.sub(R.m.u8(((R.ebp) | 0) >>> 0), 0x0, 8); // 75dbb3: cmp byte ptr [ebp], 0
        if (R.zf) { pc = 0x75dd6a; continue; } // 75dbb7: je 0x75dd6a
        pc = 0x75dbbd; continue;
      case 0x75dbbd:
        R.push(0x1); // 75dbbd: push 1
        R.ecx = (0xb74450) | 0; // 75dbbf: mov ecx, 0xb74450
        R.call(0x7fec60, { n: 1, thisEcx: true, calleeClean: true }); // 75dbc4: call 0x7fec60
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75dbc9: test eax, eax
        if (R.zf) { pc = 0x75dbdf; continue; } // 75dbcb: je 0x75dbdf
        pc = 0x75dbcd; continue;
      case 0x75dbcd:
        R.ecx = (0xb74450) | 0; // 75dbcd: mov ecx, 0xb74450
        R.call(0x7febb0, { n: 0, thisEcx: true, calleeClean: false }); // 75dbd2: call 0x7febb0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75dbd7: test eax, eax
        if (!R.zf) { pc = 0x75dd6a; continue; } // 75dbd9: jne 0x75dd6a
        pc = 0x75dbdf; continue;
      case 0x75dbdf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75dbdf: mov al, byte ptr [ebp]
        R.m.w8(((R.esp + 0x370) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 75dbe2: mov byte ptr [esp + 0x370], al
        pc = 0x75dbf9; continue; // 75dbe9: jmp 0x75dbf9
      case 0x75dbeb:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 75dbeb: xor ebp, ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 75dbed: mov dword ptr [esp + 0x20], ebp
        pc = 0x75dbf1; continue;
      case 0x75dbf1:
        R.m.w8(((R.esp + 0x370) | 0) >>> 0, 0x1); // 75dbf1: mov byte ptr [esp + 0x370], 1
        pc = 0x75dbf9; continue;
      case 0x75dbf9:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75dbf9: movsx eax, word ptr [0xb77c7a]
        R.push((R.ebx >>> 0)); // 75dc00: push ebx
        R.push((R.esi >>> 0)); // 75dc01: push esi
        R.push(0xffffffff); // 75dc02: push -1
        R.push((R.edi >>> 0)); // 75dc04: push edi
        R.push(0x1); // 75dc05: push 1
        R.push((R.edi >>> 0)); // 75dc07: push edi
        R.push(0x1); // 75dc08: push 1
        R.push((R.edi >>> 0)); // 75dc0a: push edi
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75dc0b: lea ecx, [eax + eax*2]
        R.push(0x1); // 75dc0e: push 1
        R.push(0x257); // 75dc10: push 0x257
        R.push(0x59); // 75dc15: push 0x59
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75dc17: shl ecx, 8
        R.push((R.edi >>> 0)); // 75dc1a: push edi
        R.push((R.edi >>> 0)); // 75dc1b: push edi
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75dc1c: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.call(0x55fba0, { n: 11, thisEcx: true, calleeClean: true }); // 75dc22: call 0x55fba0
        R.push(0xa5a7cc); // 75dc27: push 0xa5a7cc
        R.push(0x9b5348); // 75dc2c: push 0x9b5348
        R.esi = ((R.eax >>> 0)) | 0; // 75dc31: mov esi, eax
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 75dc33: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75dc38: add esp, 8
        R.push((R.esi >>> 0)); // 75dc3b: push esi
        R.push((R.edi >>> 0)); // 75dc3c: push edi
        R.push((R.edi >>> 0)); // 75dc3d: push edi
        R.push((R.edi >>> 0)); // 75dc3e: push edi
        R.push((R.eax >>> 0)); // 75dc3f: push eax
        R.push((R.edi >>> 0)); // 75dc40: push edi
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75dc41: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 75dc48: push 1
        R.push(0xc); // 75dc4a: push 0xc
        R.push((R.edi >>> 0)); // 75dc4c: push edi
        R.push((R.edi >>> 0)); // 75dc4d: push edi
        R.push(0x1); // 75dc4e: push 1
        R.push((R.edi >>> 0)); // 75dc50: push edi
        R.push((R.edi >>> 0)); // 75dc51: push edi
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 75dc52: lea edx, [eax + eax*2]
        R.push((R.edi >>> 0)); // 75dc55: push edi
        R.push((R.edi >>> 0)); // 75dc56: push edi
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 75dc57: shl edx, 8
        R.push((R.edi >>> 0)); // 75dc5a: push edi
        R.push((R.edi >>> 0)); // 75dc5b: push edi
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 75dc5c: mov ecx, dword ptr [edx + 0xb74c4c]
        R.push(0x400); // 75dc62: push 0x400
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75dc67: call 0x55f990
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75dc6c: movsx eax, word ptr [0xb77c7a]
        R.push(0xffffffff); // 75dc73: push -1
        R.push((R.edi >>> 0)); // 75dc75: push edi
        R.push(0x1); // 75dc76: push 1
        R.push((R.edi >>> 0)); // 75dc78: push edi
        R.push(0xd); // 75dc79: push 0xd
        R.push((R.edi >>> 0)); // 75dc7b: push edi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75dc7c: lea eax, [eax + eax*2]
        R.push(0x1); // 75dc7f: push 1
        R.push(0x24e); // 75dc81: push 0x24e
        R.push(0x55); // 75dc86: push 0x55
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75dc88: shl eax, 8
        R.push(0xa); // 75dc8b: push 0xa
        R.push(0x5); // 75dc8d: push 5
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75dc8f: mov ecx, dword ptr [eax + 0xb74c4c]
        R.call(0x55fba0, { n: 11, thisEcx: true, calleeClean: true }); // 75dc95: call 0x55fba0
        R.ebx = ((R.eax >>> 0)) | 0; // 75dc9a: mov ebx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x378) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75dc9c: mov al, byte ptr [esp + 0x378]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 75dca3: cmp al, 1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 75dca5: mov dword ptr [esp + 0x1c], ebx
        if (!R.zf) { pc = 0x75e04b; continue; } // 75dca9: jne 0x75e04b
        pc = 0x75dcaf; continue;
      case 0x75dcaf:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 75dcaf: mov dword ptr [esp + 0x10], edi
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 75dcb3: call 0x90d130
        R.push((R.eax >>> 0)); // 75dcb8: push eax
        R.push(0xa5a7b4); // 75dcb9: push 0xa5a7b4
        R.push(0xde1f64); // 75dcbe: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 75dcc3: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75dcc8: mov cx, word ptr [0xaebdec]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 75dccf: mov edx, dword ptr [esp + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 75dcd3: add esp, 0xc
        R.push(0xde1f64); // 75dcd6: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75dcdb: push ecx
        R.push(0x1); // 75dcdc: push 1
        R.push(0xc); // 75dcde: push 0xc
        R.push((R.edi >>> 0)); // 75dce0: push edi
        R.push(0x1061); // 75dce1: push 0x1061
        R.push((R.edx >>> 0)); // 75dce6: push edx
        R.push((R.edi >>> 0)); // 75dce7: push edi
        R.push((R.ebx >>> 0)); // 75dce8: push ebx
        R.ecx = (0xb74450) | 0; // 75dce9: mov ecx, 0xb74450
        R.call(0x804100, { n: 9, thisEcx: true, calleeClean: true }); // 75dcee: call 0x804100
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75dcf3: movsx eax, word ptr [0xb77c7a]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75dcfa: mov ecx, dword ptr [esp + 0x10]
        R.push(0xffffffff); // 75dcfe: push -1
        R.push((R.edi >>> 0)); // 75dd00: push edi
        R.push(0x1); // 75dd01: push 1
        R.push((R.edi >>> 0)); // 75dd03: push edi
        R.push(0xd); // 75dd04: push 0xd
        R.push((R.edi >>> 0)); // 75dd06: push edi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75dd07: lea eax, [eax + eax*2]
        R.push(0x2); // 75dd0a: push 2
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 75dd0c: inc ecx
        R.push(0x24e); // 75dd0d: push 0x24e
        R.push(0x55); // 75dd12: push 0x55
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75dd14: shl eax, 8
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 75dd17: mov dword ptr [esp + 0x34], ecx
        R.push(0xa); // 75dd1b: push 0xa
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75dd1d: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x5); // 75dd23: push 5
        R.call(0x55fba0, { n: 11, thisEcx: true, calleeClean: true }); // 75dd25: call 0x55fba0
        R.esi = ((R.eax >>> 0)) | 0; // 75dd2a: mov esi, eax
        R.eax = (R.m.u32(((0x9cc2c4) | 0) >>> 0)) | 0; // 75dd2c: mov eax, dword ptr [0x9cc2c4]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 75dd31: cmp eax, -1
        if (R.zf) { pc = 0x75dd77; continue; } // 75dd34: je 0x75dd77
        pc = 0x75dd36; continue;
      case 0x75dd36:
        R.push(0x28); // 75dd36: push 0x28
        R.push(0x99ec1c); // 75dd38: push 0x99ec1c
        R.push(0xde1f64); // 75dd3d: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 75dd42: call 0x944c9f
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75dd47: mov cx, word ptr [0xaebdec]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 75dd4e: add esp, 0xc
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75dd51: mov edx, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 75dd55: push edi
        R.push(0xfffffffe); // 75dd56: push -2
        R.push(0xde1f64); // 75dd58: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75dd5d: push ecx
        R.push((R.edi >>> 0)); // 75dd5e: push edi
        R.push(0xc); // 75dd5f: push 0xc
        R.push((R.edi >>> 0)); // 75dd61: push edi
        R.push(0x1021); // 75dd62: push 0x1021
        R.push((R.edx >>> 0)); // 75dd67: push edx
        pc = 0x75dd95; continue; // 75dd68: jmp 0x75dd95
      case 0x75dd6a:
        R.m.w8(((R.esp + 0x370) | 0) >>> 0, 0x2); // 75dd6a: mov byte ptr [esp + 0x370], 2
        pc = 0x75dbf9; continue; // 75dd72: jmp 0x75dbf9
      case 0x75dd77:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75dd77: mov ax, word ptr [0xae3184]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75dd7d: mov ecx, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 75dd81: push edi
        R.push(0xfffffffe); // 75dd82: push -2
        R.push(0xa16444); // 75dd84: push 0xa16444
        R.push((R.eax >>> 0)); // 75dd89: push eax
        R.push(0x1); // 75dd8a: push 1
        R.push(0xc); // 75dd8c: push 0xc
        R.push((R.edi >>> 0)); // 75dd8e: push edi
        R.push(0x1021); // 75dd8f: push 0x1021
        R.push((R.ecx >>> 0)); // 75dd94: push ecx
        pc = 0x75dd95; continue;
      case 0x75dd95:
        R.push((R.edi >>> 0)); // 75dd95: push edi
        R.push((R.esi >>> 0)); // 75dd96: push esi
        R.ecx = (0xb74450) | 0; // 75dd97: mov ecx, 0xb74450
        R.call(0x8040a0, { n: 11, thisEcx: true, calleeClean: true }); // 75dd9c: call 0x8040a0
        R.sub(R.m.u32(((0x9cc2c4) | 0) >>> 0), 0xffffffff, 32); // 75dda1: cmp dword ptr [0x9cc2c4], -1
        if (R.zf) { pc = 0x75ddde; continue; } // 75dda8: je 0x75ddde
        pc = 0x75ddaa; continue;
      case 0x75ddaa:
        R.push(0x29); // 75ddaa: push 0x29
        R.push(0x99ec1c); // 75ddac: push 0x99ec1c
        R.push(0xde1f64); // 75ddb1: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 75ddb6: call 0x944c9f
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ddbb: mov dx, word ptr [0xaebdec]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 75ddc2: add esp, 0xc
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75ddc5: mov eax, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 75ddc9: push edi
        R.push(0xfffffffd); // 75ddca: push -3
        R.push(0xde1f64); // 75ddcc: push 0xde1f64
        R.push((R.edx >>> 0)); // 75ddd1: push edx
        R.push((R.edi >>> 0)); // 75ddd2: push edi
        R.push(0xc); // 75ddd3: push 0xc
        R.push((R.edi >>> 0)); // 75ddd5: push edi
        R.push(0x1021); // 75ddd6: push 0x1021
        R.push((R.eax >>> 0)); // 75dddb: push eax
        pc = 0x75ddfd; continue; // 75dddc: jmp 0x75ddfd
      case 0x75ddde:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ddde: mov cx, word ptr [0xae3184]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75dde5: mov edx, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 75dde9: push edi
        R.push(0xfffffffd); // 75ddea: push -3
        R.push(0xa16440); // 75ddec: push 0xa16440
        R.push((R.ecx >>> 0)); // 75ddf1: push ecx
        R.push(0x1); // 75ddf2: push 1
        R.push(0xc); // 75ddf4: push 0xc
        R.push((R.edi >>> 0)); // 75ddf6: push edi
        R.push(0x1021); // 75ddf7: push 0x1021
        R.push((R.edx >>> 0)); // 75ddfc: push edx
        pc = 0x75ddfd; continue;
      case 0x75ddfd:
        R.push(0x1); // 75ddfd: push 1
        R.push((R.esi >>> 0)); // 75ddff: push esi
        R.ecx = (0xb74450) | 0; // 75de00: mov ecx, 0xb74450
        R.call(0x8040a0, { n: 11, thisEcx: true, calleeClean: true }); // 75de05: call 0x8040a0
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75de0a: mov eax, dword ptr [esp + 0x10]
        R.push(0xa5a7a8); // 75de0e: push 0xa5a7a8
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 75de13: inc eax
        R.push(0xde1f64); // 75de14: push 0xde1f64
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 75de19: mov dword ptr [esp + 0x18], eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75de1d: call 0x66f4e0
        R.eax = (R.m.u32(((0xdd711c) | 0) >>> 0)) | 0; // 75de22: mov eax, dword ptr [0xdd711c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75de27: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 75de2a: cmp eax, edi
        if (R.zf) { pc = 0x75de7a; continue; } // 75de2c: je 0x75de7a
        pc = 0x75de2e; continue;
      case 0x75de2e:
        R.call(0x838c60, { n: 0, thisEcx: false, calleeClean: false }); // 75de2e: call 0x838c60
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75de33: test eax, eax
        if (R.zf) { pc = 0x75de7a; continue; } // 75de35: je 0x75de7a
        pc = 0x75de37; continue;
      case 0x75de37:
        R.call(0x838de0, { n: 0, thisEcx: false, calleeClean: false }); // 75de37: call 0x838de0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75de3c: test eax, eax
        if (!R.zf) { pc = 0x75de7a; continue; } // 75de3e: jne 0x75de7a
        pc = 0x75de40; continue;
      case 0x75de40:
        R.eax = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 75de40: mov eax, dword ptr [0xb63c98]
        R.sub(R.m.u32(((R.eax + 0x8) | 0) >>> 0), (R.edi >>> 0), 32); // 75de45: cmp dword ptr [eax + 8], edi
        if (!R.zf) { pc = 0x75de7a; continue; } // 75de48: jne 0x75de7a
        pc = 0x75de4a; continue;
      case 0x75de4a:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75de4a: mov cx, word ptr [0xae3184]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75de51: mov edx, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 75de55: push edi
        R.push(0x3fb); // 75de56: push 0x3fb
        R.push(0xde1f64); // 75de5b: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75de60: push ecx
        R.push(0x1); // 75de61: push 1
        R.push(0xc); // 75de63: push 0xc
        R.push((R.edi >>> 0)); // 75de65: push edi
        R.push(0x1021); // 75de66: push 0x1021
        R.push((R.edx >>> 0)); // 75de6b: push edx
        R.push((R.edi >>> 0)); // 75de6c: push edi
        R.push((R.ebx >>> 0)); // 75de6d: push ebx
        R.ecx = (0xb74450) | 0; // 75de6e: mov ecx, 0xb74450
        R.call(0x8040a0, { n: 11, thisEcx: true, calleeClean: true }); // 75de73: call 0x8040a0
        pc = 0x75dea1; continue; // 75de78: jmp 0x75dea1
      case 0x75de7a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75de7a: mov ax, word ptr [0xae3184]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75de80: mov ecx, dword ptr [esp + 0x10]
        R.push(0xde1f64); // 75de84: push 0xde1f64
        R.push((R.eax >>> 0)); // 75de89: push eax
        R.push(0x1); // 75de8a: push 1
        R.push(0x2c); // 75de8c: push 0x2c
        R.push((R.edi >>> 0)); // 75de8e: push edi
        R.push(0x1021); // 75de8f: push 0x1021
        R.push((R.ecx >>> 0)); // 75de94: push ecx
        R.push((R.edi >>> 0)); // 75de95: push edi
        R.push((R.ebx >>> 0)); // 75de96: push ebx
        R.ecx = (0xb74450) | 0; // 75de97: mov ecx, 0xb74450
        R.call(0x804100, { n: 9, thisEcx: true, calleeClean: true }); // 75de9c: call 0x804100
        pc = 0x75dea1; continue;
      case 0x75dea1:
        R.sub(R.m.u32(((0xb77c90) | 0) >>> 0), (R.edi >>> 0), 32); // 75dea1: cmp dword ptr [0xb77c90], edi
        if (R.zf) { pc = 0x75df18; continue; } // 75dea7: je 0x75df18
        pc = 0x75dea9; continue;
      case 0x75dea9:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75dea9: movsx eax, word ptr [0xb77c7a]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 75deb0: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 75deb3: shl edx, 8
        R.eax = (R.m.u32(((R.edx + 0xb74c26) | 0) >>> 0)) | 0; // 75deb6: mov eax, dword ptr [edx + 0xb74c26]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 75debc: cmp eax, edi
        if (R.zf) { pc = 0x75df18; continue; } // 75debe: je 0x75df18
        pc = 0x75dec0; continue;
      case 0x75dec0:
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 75dec0: mov ecx, dword ptr [eax + 4]
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), 0x0, 8); // 75dec3: cmp byte ptr [ecx], 0
        if (!R.zf) { pc = 0x75ded0; continue; } // 75dec6: jne 0x75ded0
        pc = 0x75dec8; continue;
      case 0x75dec8:
        R.edx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 75dec8: mov edx, dword ptr [eax + 8]
        R.sub(R.m.u8(((R.edx) | 0) >>> 0), 0x0, 8); // 75decb: cmp byte ptr [edx], 0
        if (R.zf) { pc = 0x75df18; continue; } // 75dece: je 0x75df18
        pc = 0x75ded0; continue;
      case 0x75ded0:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75ded0: mov edx, dword ptr [esp + 0x10]
        R.push(0xa5a7a0); // 75ded4: push 0xa5a7a0
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 75ded9: inc edx
        R.push(0xde1f64); // 75deda: push 0xde1f64
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 75dedf: mov dword ptr [esp + 0x18], edx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75dee3: call 0x66f4e0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebde8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75dee8: mov ax, word ptr [0xaebde8]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75deee: add esp, 8
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75def1: mov ecx, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 75def5: push edi
        R.push(0x421); // 75def6: push 0x421
        R.push(0xde1f64); // 75defb: push 0xde1f64
        R.push((R.eax >>> 0)); // 75df00: push eax
        R.push(0x1); // 75df01: push 1
        R.push(0xc); // 75df03: push 0xc
        R.push((R.edi >>> 0)); // 75df05: push edi
        R.push(0x1021); // 75df06: push 0x1021
        R.push((R.ecx >>> 0)); // 75df0b: push ecx
        R.push((R.edi >>> 0)); // 75df0c: push edi
        R.push((R.ebx >>> 0)); // 75df0d: push ebx
        R.ecx = (0xb74450) | 0; // 75df0e: mov ecx, 0xb74450
        R.call(0x8040a0, { n: 11, thisEcx: true, calleeClean: true }); // 75df13: call 0x8040a0
        pc = 0x75df18; continue;
      case 0x75df18:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75df18: mov ecx, dword ptr [esp + 0x10]
        R.push(0xa5a790); // 75df1c: push 0xa5a790
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 75df21: inc ecx
        R.push(0xde1f64); // 75df22: push 0xde1f64
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 75df27: mov dword ptr [esp + 0x18], ecx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75df2b: call 0x66f4e0
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75df30: movsx eax, word ptr [0xb77c7a]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75df37: add esp, 8
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 75df3a: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 75df3d: shl edx, 8
        R.sub(R.m.u16(((R.edx + 0xb74c24) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 75df40: cmp word ptr [edx + 0xb74c24], di
        if (!R.zf) { pc = 0x75df87; continue; } // 75df47: jne 0x75df87
        pc = 0x75df49; continue;
      case 0x75df49:
        R.ecx = (0xb74450) | 0; // 75df49: mov ecx, 0xb74450
        R.call(0x803d50, { n: 0, thisEcx: true, calleeClean: false }); // 75df4e: call 0x803d50
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 75df53: test ax, ax
        if (!R.zf) { pc = 0x75df87; continue; } // 75df56: jne 0x75df87
        pc = 0x75df58; continue;
      case 0x75df58:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75df58: mov ax, word ptr [0xaebdec]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75df5e: mov ecx, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 75df62: push edi
        R.push(0x42f); // 75df63: push 0x42f
        R.push(0xde1f64); // 75df68: push 0xde1f64
        R.push((R.eax >>> 0)); // 75df6d: push eax
        R.push(0x1); // 75df6e: push 1
        R.push(0xc); // 75df70: push 0xc
        R.push((R.edi >>> 0)); // 75df72: push edi
        R.push(0x1021); // 75df73: push 0x1021
        R.push((R.ecx >>> 0)); // 75df78: push ecx
        R.push((R.edi >>> 0)); // 75df79: push edi
        R.push((R.ebx >>> 0)); // 75df7a: push ebx
        R.ecx = (0xb74450) | 0; // 75df7b: mov ecx, 0xb74450
        R.call(0x8040a0, { n: 11, thisEcx: true, calleeClean: true }); // 75df80: call 0x8040a0
        pc = 0x75dfaf; continue; // 75df85: jmp 0x75dfaf
      case 0x75df87:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75df87: mov dx, word ptr [0xaebdec]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75df8e: mov eax, dword ptr [esp + 0x10]
        R.push(0xde1f64); // 75df92: push 0xde1f64
        R.push((R.edx >>> 0)); // 75df97: push edx
        R.push(0x1); // 75df98: push 1
        R.push(0x2c); // 75df9a: push 0x2c
        R.push((R.edi >>> 0)); // 75df9c: push edi
        R.push(0x1021); // 75df9d: push 0x1021
        R.push((R.eax >>> 0)); // 75dfa2: push eax
        R.push((R.edi >>> 0)); // 75dfa3: push edi
        R.push((R.ebx >>> 0)); // 75dfa4: push ebx
        R.ecx = (0xb74450) | 0; // 75dfa5: mov ecx, 0xb74450
        R.call(0x804100, { n: 9, thisEcx: true, calleeClean: true }); // 75dfaa: call 0x804100
        pc = 0x75dfaf; continue;
      case 0x75dfaf:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75dfaf: mov ecx, dword ptr [esp + 0x10]
        R.push(0xa5a784); // 75dfb3: push 0xa5a784
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 75dfb8: inc ecx
        R.push(0xde1f64); // 75dfb9: push 0xde1f64
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 75dfbe: mov dword ptr [esp + 0x18], ecx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75dfc2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75dfc7: add esp, 8
        R.ecx = (0xb74450) | 0; // 75dfca: mov ecx, 0xb74450
        R.call(0x803d50, { n: 0, thisEcx: true, calleeClean: false }); // 75dfcf: call 0x803d50
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 75dfd4: test ax, ax
        if (!R.zf) { pc = 0x75e009; continue; } // 75dfd7: jne 0x75e009
        pc = 0x75dfd9; continue;
      case 0x75dfd9:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75dfd9: mov cx, word ptr [0xaebdec]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75dfe0: mov edx, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 75dfe4: push edi
        R.push(0x402); // 75dfe5: push 0x402
        R.push(0xde1f64); // 75dfea: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75dfef: push ecx
        R.push(0x1); // 75dff0: push 1
        R.push(0xc); // 75dff2: push 0xc
        R.push((R.edi >>> 0)); // 75dff4: push edi
        R.push(0x1021); // 75dff5: push 0x1021
        R.push((R.edx >>> 0)); // 75dffa: push edx
        R.push((R.edi >>> 0)); // 75dffb: push edi
        R.push((R.ebx >>> 0)); // 75dffc: push ebx
        R.ecx = (0xb74450) | 0; // 75dffd: mov ecx, 0xb74450
        R.call(0x8040a0, { n: 11, thisEcx: true, calleeClean: true }); // 75e002: call 0x8040a0
        pc = 0x75e030; continue; // 75e007: jmp 0x75e030
      case 0x75e009:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e009: mov ax, word ptr [0xaebdec]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75e00f: mov ecx, dword ptr [esp + 0x10]
        R.push(0xde1f64); // 75e013: push 0xde1f64
        R.push((R.eax >>> 0)); // 75e018: push eax
        R.push(0x1); // 75e019: push 1
        R.push(0x2c); // 75e01b: push 0x2c
        R.push((R.edi >>> 0)); // 75e01d: push edi
        R.push(0x1021); // 75e01e: push 0x1021
        R.push((R.ecx >>> 0)); // 75e023: push ecx
        R.push((R.edi >>> 0)); // 75e024: push edi
        R.push((R.ebx >>> 0)); // 75e025: push ebx
        R.ecx = (0xb74450) | 0; // 75e026: mov ecx, 0xb74450
        R.call(0x804100, { n: 9, thisEcx: true, calleeClean: true }); // 75e02b: call 0x804100
        pc = 0x75e030; continue;
      case 0x75e030:
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 75e030: cmp ebp, edi
        if (R.zf) { pc = 0x7611ff; continue; } // 75e032: je 0x7611ff
        pc = 0x75e038; continue;
      case 0x75e038:
        R.edx = (R.m.u32(((R.esp + 0x37c) | 0) >>> 0)) | 0; // 75e038: mov edx, dword ptr [esp + 0x37c]
        R.m.w8(((R.ebp) | 0) >>> 0, 0x1); // 75e03f: mov byte ptr [ebp], 1
        R.m.w32(((R.ebp + 0x1) | 0) >>> 0, (R.edx >>> 0)); // 75e043: mov dword ptr [ebp + 1], edx
        pc = 0x760d03; continue; // 75e046: jmp 0x760d03
      case 0x75e04b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x378) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75e04b: mov al, byte ptr [esp + 0x378]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 75e052: cmp al, 2
        if (!R.zf) { pc = 0x760a29; continue; } // 75e054: jne 0x760a29
        pc = 0x75e05a; continue;
      case 0x75e05a:
        R.edi = (R.m.u32(((R.ebp + 0xe2) | 0) >>> 0)) | 0; // 75e05a: mov edi, dword ptr [ebp + 0xe2]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 75e060: mov dword ptr [esp + 0x10], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75e068: mov al, byte ptr [ebp + 5]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 75e06b: mov dword ptr [esp + 0x20], edi
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 75e06f: cmp al, 1
        R.m.w8(((R.esp + 0x2f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 75e071: mov byte ptr [esp + 0x2f], al
        if (!R.zf) { pc = 0x75e0f3; continue; } // 75e075: jne 0x75e0f3
        pc = 0x75e077; continue;
      case 0x75e077:
        R.esi = (R.m.u32(((0xb67a50) | 0) >>> 0)) | 0; // 75e077: mov esi, dword ptr [0xb67a50]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 75e07d: test esi, esi
        if (R.zf) { pc = 0x75e0f3; continue; } // 75e07f: je 0x75e0f3
        pc = 0x75e081; continue;
      case 0x75e081:
        R.ecx = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 75e081: mov ecx, dword ptr [esi + 0x21]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 75e084: test ecx, ecx
        if (R.zf) { pc = 0x75e09b; continue; } // 75e086: je 0x75e09b
        pc = 0x75e088; continue;
      case 0x75e088:
        R.eax = (R.m.u32(((R.esi + 0x25) | 0) >>> 0)) | 0; // 75e088: mov eax, dword ptr [esi + 0x25]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 75e08b: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 75e08e: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 75e091: shl eax, 2
        R.edx = R.eax < 0 ? -1 : 0; // 75e094: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 75e095: idiv ecx
        R.sub(((R.eax >>> 0) & 0xff), 0x64, 8); // 75e097: cmp al, 0x64
        if (!R.cL) { pc = 0x75e0f3; continue; } // 75e099: jge 0x75e0f3
        pc = 0x75e09b; continue;
      case 0x75e09b:
        R.eax = (R.m.u32(((0xb67a4c) | 0) >>> 0)) | 0; // 75e09b: mov eax, dword ptr [0xb67a4c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75e0a0: test eax, eax
        if (R.zf) { pc = 0x75e0f3; continue; } // 75e0a2: je 0x75e0f3
        pc = 0x75e0a4; continue;
      case 0x75e0a4:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 75e0a4: test ecx, ecx
        if (R.zf) { pc = 0x75e0b9; continue; } // 75e0a6: je 0x75e0b9
        pc = 0x75e0a8; continue;
      case 0x75e0a8:
        R.eax = (R.m.u32(((R.esi + 0x25) | 0) >>> 0)) | 0; // 75e0a8: mov eax, dword ptr [esi + 0x25]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 75e0ab: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 75e0ae: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 75e0b1: shl eax, 2
        R.edx = R.eax < 0 ? -1 : 0; // 75e0b4: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 75e0b5: idiv ecx
        pc = 0x75e0bb; continue; // 75e0b7: jmp 0x75e0bb
      case 0x75e0b9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 75e0b9: xor eax, eax
        pc = 0x75e0bb; continue;
      case 0x75e0bb:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 75e0bb: movsx eax, al
        R.push((R.eax >>> 0)); // 75e0be: push eax
        R.push(0xa5a764); // 75e0bf: push 0xa5a764
        R.push(0xde1f64); // 75e0c4: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 75e0c9: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e0ce: mov cx, word ptr [0xaebdec]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 75e0d5: mov edx, dword ptr [esp + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 75e0d9: add esp, 0xc
        R.push(0xde1f64); // 75e0dc: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75e0e1: push ecx
        R.push(0x1); // 75e0e2: push 1
        R.push(0xc); // 75e0e4: push 0xc
        R.push(0x0); // 75e0e6: push 0
        R.push(0x1061); // 75e0e8: push 0x1061
        R.push((R.edx >>> 0)); // 75e0ed: push edx
        pc = 0x75e177; continue; // 75e0ee: jmp 0x75e177
      case 0x75e0f3:
        R.sub(R.m.u8(((R.esp + 0x2f) | 0) >>> 0), 0x1, 8); // 75e0f3: cmp byte ptr [esp + 0x2f], 1
        if (R.zf) { pc = 0x75e109; continue; } // 75e0f8: je 0x75e109
        pc = 0x75e0fa; continue;
      case 0x75e0fa:
        R.ecx = (R.m.u32(((0xae3138) | 0) >>> 0)) | 0; // 75e0fa: mov ecx, dword ptr [0xae3138]
        R.logic(R.m.u32(((R.ecx + 0x4) | 0) >>> 0) & 0x10000, 32); // 75e100: test dword ptr [ecx + 4], 0x10000
        if (R.zf) { pc = 0x75e13f; continue; } // 75e107: je 0x75e13f
        pc = 0x75e109; continue;
      case 0x75e109:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 75e109: test edi, edi
        if (R.zf) { pc = 0x75e13f; continue; } // 75e10b: je 0x75e13f
        pc = 0x75e10d; continue;
      case 0x75e10d:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 75e10d: mov ecx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.ecx + 0x24) | 0) >>> 0)) | 0; // 75e111: mov eax, dword ptr [ecx + 0x24]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 75e114: mov ecx, dword ptr [ecx + 0x20]
        R.edx = (((R.m.u8(((R.eax + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 75e117: movsx edx, byte ptr [eax + 0x52]
        R.esi = (((R.m.u8(((R.ecx + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 75e11b: movsx esi, byte ptr [ecx + 0x52]
        R.eax = (R.add((R.eax >>> 0), 0x38, 32)) | 0; // 75e11f: add eax, 0x38
        R.ecx = (R.add((R.ecx >>> 0), 0x38, 32)) | 0; // 75e122: add ecx, 0x38
        R.push((R.eax >>> 0)); // 75e125: push eax
        R.push((R.ecx >>> 0)); // 75e126: push ecx
        R.push((R.edx >>> 0)); // 75e127: push edx
        R.push((R.edx >>> 0)); // 75e128: push edx
        R.push((R.esi >>> 0)); // 75e129: push esi
        R.push((R.esi >>> 0)); // 75e12a: push esi
        R.push(0xa5a738); // 75e12b: push 0xa5a738
        R.push(0xde1f64); // 75e130: push 0xde1f64
        R.call(0x66f4e0, { n: 8, thisEcx: false, calleeClean: false }); // 75e135: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 75e13a: add esp, 0x20
        pc = 0x75e15a; continue; // 75e13d: jmp 0x75e15a
      case 0x75e13f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((0xae2c88) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75e13f: mov cl, byte ptr [0xae2c88]
        R.push((R.ecx >>> 0)); // 75e145: push ecx
        R.push(0x7d0); // 75e146: push 0x7d0
        R.push(0xde1f64); // 75e14b: push 0xde1f64
        R.ecx = (0xae2c90) | 0; // 75e150: mov ecx, 0xae2c90
        R.call(0x54a950, { n: 3, thisEcx: true, calleeClean: true }); // 75e155: call 0x54a950
        pc = 0x75e15a; continue;
      case 0x75e15a:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e15a: mov dx, word ptr [0xaebdec]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75e161: mov eax, dword ptr [esp + 0x10]
        R.push(0xde1f64); // 75e165: push 0xde1f64
        R.push((R.edx >>> 0)); // 75e16a: push edx
        R.push(0x1); // 75e16b: push 1
        R.push(0xc); // 75e16d: push 0xc
        R.push(0x0); // 75e16f: push 0
        R.push(0x1061); // 75e171: push 0x1061
        R.push((R.eax >>> 0)); // 75e176: push eax
        pc = 0x75e177; continue;
      case 0x75e177:
        R.push(0x0); // 75e177: push 0
        R.push((R.ebx >>> 0)); // 75e179: push ebx
        R.ecx = (0xb74450) | 0; // 75e17a: mov ecx, 0xb74450
        R.call(0x804100, { n: 9, thisEcx: true, calleeClean: true }); // 75e17f: call 0x804100
        R.m.w16(((R.ebp + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 75e184: mov word ptr [ebp + 0xa], ax
        R.edi = (0xde1f64) | 0; // 75e188: mov edi, 0xde1f64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 75e18d: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 75e190: xor eax, eax
        R.str('repne scasb'); // 75e192: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 75e194: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 75e196: sub edi, ecx
        R.edx = (((R.ebp + 0xc) | 0)) | 0; // 75e198: lea edx, [ebp + 0xc]
        R.eax = ((R.ecx >>> 0)) | 0; // 75e19b: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 75e19d: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 75e19f: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 75e1a1: shr ecx, 2
        R.str('rep movsd'); // 75e1a4: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 75e1a6: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 75e1a8: and ecx, 3
        R.str('rep movsb'); // 75e1ab: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75e1ad: movsx eax, word ptr [0xb77c7a]
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 75e1b4: or edi, 0xffffffff
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75e1b7: mov edx, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 75e1bb: push edi
        R.push(0x0); // 75e1bc: push 0
        R.push(0x1); // 75e1be: push 1
        R.push(0x0); // 75e1c0: push 0
        R.push(0xd); // 75e1c2: push 0xd
        R.push(0x0); // 75e1c4: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75e1c6: lea ecx, [eax + eax*2]
        R.push(0x2); // 75e1c9: push 2
        R.push(0x24e); // 75e1cb: push 0x24e
        R.push(0x55); // 75e1d0: push 0x55
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75e1d2: shl ecx, 8
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 75e1d5: inc edx
        R.push(0xa); // 75e1d6: push 0xa
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75e1d8: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.push(0x5); // 75e1de: push 5
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 75e1e0: mov dword ptr [esp + 0x3c], edx
        R.call(0x55fba0, { n: 11, thisEcx: true, calleeClean: true }); // 75e1e4: call 0x55fba0
        R.esi = ((R.eax >>> 0)) | 0; // 75e1e9: mov esi, eax
        R.eax = (R.m.u32(((0x9cc2c4) | 0) >>> 0)) | 0; // 75e1eb: mov eax, dword ptr [0x9cc2c4]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 75e1f0: cmp eax, edi
        if (R.zf) { pc = 0x75e22b; continue; } // 75e1f2: je 0x75e22b
        pc = 0x75e1f4; continue;
      case 0x75e1f4:
        R.push(0x28); // 75e1f4: push 0x28
        R.push(0x99ec1c); // 75e1f6: push 0x99ec1c
        R.push(0xde1f64); // 75e1fb: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 75e200: call 0x944c9f
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e205: mov dx, word ptr [0xaebdec]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 75e20c: add esp, 0xc
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75e20f: mov eax, dword ptr [esp + 0x10]
        R.push(0x0); // 75e213: push 0
        R.push(0xfffffffe); // 75e215: push -2
        R.push(0xde1f64); // 75e217: push 0xde1f64
        R.push((R.edx >>> 0)); // 75e21c: push edx
        R.push(0x0); // 75e21d: push 0
        R.push(0xc); // 75e21f: push 0xc
        R.push(0x0); // 75e221: push 0
        R.push(0x1021); // 75e223: push 0x1021
        R.push((R.eax >>> 0)); // 75e228: push eax
        pc = 0x75e24c; continue; // 75e229: jmp 0x75e24c
      case 0x75e22b:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e22b: mov cx, word ptr [0xae3184]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75e232: mov edx, dword ptr [esp + 0x10]
        R.push(0x0); // 75e236: push 0
        R.push(0xfffffffe); // 75e238: push -2
        R.push(0xa16444); // 75e23a: push 0xa16444
        R.push((R.ecx >>> 0)); // 75e23f: push ecx
        R.push(0x1); // 75e240: push 1
        R.push(0xc); // 75e242: push 0xc
        R.push(0x0); // 75e244: push 0
        R.push(0x1021); // 75e246: push 0x1021
        R.push((R.edx >>> 0)); // 75e24b: push edx
        pc = 0x75e24c; continue;
      case 0x75e24c:
        R.push(0x0); // 75e24c: push 0
        R.push((R.esi >>> 0)); // 75e24e: push esi
        R.ecx = (0xb74450) | 0; // 75e24f: mov ecx, 0xb74450
        R.call(0x8040a0, { n: 11, thisEcx: true, calleeClean: true }); // 75e254: call 0x8040a0
        R.sub(R.m.u32(((0x9cc2c4) | 0) >>> 0), (R.edi >>> 0), 32); // 75e259: cmp dword ptr [0x9cc2c4], edi
        if (R.zf) { pc = 0x75e297; continue; } // 75e25f: je 0x75e297
        pc = 0x75e261; continue;
      case 0x75e261:
        R.push(0x29); // 75e261: push 0x29
        R.push(0x99ec1c); // 75e263: push 0x99ec1c
        R.push(0xde1f64); // 75e268: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 75e26d: call 0x944c9f
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e272: mov ax, word ptr [0xaebdec]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 75e278: add esp, 0xc
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75e27b: mov ecx, dword ptr [esp + 0x10]
        R.push(0x0); // 75e27f: push 0
        R.push(0xfffffffd); // 75e281: push -3
        R.push(0xde1f64); // 75e283: push 0xde1f64
        R.push((R.eax >>> 0)); // 75e288: push eax
        R.push(0x0); // 75e289: push 0
        R.push(0xc); // 75e28b: push 0xc
        R.push(0x0); // 75e28d: push 0
        R.push(0x1021); // 75e28f: push 0x1021
        R.push((R.ecx >>> 0)); // 75e294: push ecx
        pc = 0x75e2b8; continue; // 75e295: jmp 0x75e2b8
      case 0x75e297:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e297: mov dx, word ptr [0xae3184]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75e29e: mov eax, dword ptr [esp + 0x10]
        R.push(0x0); // 75e2a2: push 0
        R.push(0xfffffffd); // 75e2a4: push -3
        R.push(0xa16440); // 75e2a6: push 0xa16440
        R.push((R.edx >>> 0)); // 75e2ab: push edx
        R.push(0x1); // 75e2ac: push 1
        R.push(0xc); // 75e2ae: push 0xc
        R.push(0x0); // 75e2b0: push 0
        R.push(0x1021); // 75e2b2: push 0x1021
        R.push((R.eax >>> 0)); // 75e2b7: push eax
        pc = 0x75e2b8; continue;
      case 0x75e2b8:
        R.push(0x1); // 75e2b8: push 1
        R.push((R.esi >>> 0)); // 75e2ba: push esi
        R.ecx = (0xb74450) | 0; // 75e2bb: mov ecx, 0xb74450
        R.call(0x8040a0, { n: 11, thisEcx: true, calleeClean: true }); // 75e2c0: call 0x8040a0
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75e2c5: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((0xb67a50) | 0) >>> 0)) | 0; // 75e2c9: mov eax, dword ptr [0xb67a50]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 75e2ce: inc edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75e2cf: test eax, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 75e2d1: mov dword ptr [esp + 0x10], edx
        if (R.zf) { pc = 0x75e37c; continue; } // 75e2d5: je 0x75e37c
        pc = 0x75e2db; continue;
      case 0x75e2db:
        R.eax = (R.m.u32(((R.eax + 0x34) | 0) >>> 0)) | 0; // 75e2db: mov eax, dword ptr [eax + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75e2de: test eax, eax
        if (R.zf) { pc = 0x75e37c; continue; } // 75e2e0: je 0x75e37c
        pc = 0x75e2e6; continue;
      case 0x75e2e6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x67) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75e2e6: mov al, byte ptr [eax + 0x67]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 75e2e9: cmp al, 2
        if (R.zf) { pc = 0x75e37c; continue; } // 75e2eb: je 0x75e37c
        pc = 0x75e2f1; continue;
      case 0x75e2f1:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 75e2f1: cmp al, 8
        if (R.zf) { pc = 0x75e37c; continue; } // 75e2f3: je 0x75e37c
        pc = 0x75e2f9; continue;
      case 0x75e2f9:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 75e2f9: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75e2fd: test eax, eax
        if (!R.zf) { pc = 0x75e37c; continue; } // 75e2ff: jne 0x75e37c
        pc = 0x75e301; continue;
      case 0x75e301:
        R.push(0xa5a728); // 75e301: push 0xa5a728
        R.push(0xde1f64); // 75e306: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75e30b: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e310: mov cx, word ptr [0xae3184]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75e317: add esp, 8
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75e31a: mov eax, dword ptr [esp + 0x10]
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 75e31e: mov word ptr [esp + 0x14], cx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 75e323: mov edx, dword ptr [esp + 0x14]
        R.push((R.ebx >>> 0)); // 75e327: push ebx
        R.push(0x0); // 75e328: push 0
        R.push(0x418); // 75e32a: push 0x418
        R.push(0x0); // 75e32f: push 0
        R.push(0xde1f64); // 75e331: push 0xde1f64
        R.push((R.edx >>> 0)); // 75e336: push edx
        R.push(0x1); // 75e337: push 1
        R.push(0xc); // 75e339: push 0xc
        R.push(0x0); // 75e33b: push 0
        R.push(0x0); // 75e33d: push 0
        R.push(0x1021); // 75e33f: push 0x1021
        R.push((R.eax >>> 0)); // 75e344: push eax
        R.push(0x0); // 75e345: push 0
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75e347: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 75e34e: push 0
        R.push(0x0); // 75e350: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75e352: lea ecx, [eax + eax*2]
        R.push(0x0); // 75e355: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75e357: shl ecx, 8
        R.push(0x0); // 75e35a: push 0
        R.push(0x2); // 75e35c: push 2
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75e35e: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75e364: call 0x55f990
        R.m.w16(((R.ebp + 0xd4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 75e369: mov word ptr [ebp + 0xd4], ax
        R.m.w8(((R.ebp + 0xd6) | 0) >>> 0, 0x3); // 75e370: mov byte ptr [ebp + 0xd6], 3
        pc = 0x75e618; continue; // 75e377: jmp 0x75e618
      case 0x75e37c:
        R.call(0x838de0, { n: 0, thisEcx: false, calleeClean: false }); // 75e37c: call 0x838de0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75e381: test eax, eax
        if (!R.zf) { pc = 0x75e5a5; continue; } // 75e383: jne 0x75e5a5
        pc = 0x75e389; continue;
      case 0x75e389:
        R.ecx = (0xb74450) | 0; // 75e389: mov ecx, 0xb74450
        R.call(0x7fed30, { n: 0, thisEcx: true, calleeClean: false }); // 75e38e: call 0x7fed30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75e393: test eax, eax
        if (R.zf) { pc = 0x75e3a9; continue; } // 75e395: je 0x75e3a9
        pc = 0x75e397; continue;
      case 0x75e397:
        R.ecx = (0xb74450) | 0; // 75e397: mov ecx, 0xb74450
        R.call(0x7fedd0, { n: 0, thisEcx: true, calleeClean: false }); // 75e39c: call 0x7fedd0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75e3a1: test eax, eax
        if (R.zf) { pc = 0x75e5a5; continue; } // 75e3a3: je 0x75e5a5
        pc = 0x75e3a9; continue;
      case 0x75e3a9:
        R.eax = (R.m.u32(((R.esp + 0x37c) | 0) >>> 0)) | 0; // 75e3a9: mov eax, dword ptr [esp + 0x37c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75e3b0: test eax, eax
        if (!R.zf) { pc = 0x75e5a5; continue; } // 75e3b2: jne 0x75e5a5
        pc = 0x75e3b8; continue;
      case 0x75e3b8:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75e3b8: movsx eax, word ptr [0xb77c7a]
        R.ecx = (0xb74450) | 0; // 75e3bf: mov ecx, 0xb74450
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75e3c4: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75e3c7: shl eax, 8
        R.eax = (R.m.u32(((R.eax + 0xb74c26) | 0) >>> 0)) | 0; // 75e3ca: mov eax, dword ptr [eax + 0xb74c26]
        R.push((R.eax >>> 0)); // 75e3d0: push eax
        R.call(0x7ffe40, { n: 1, thisEcx: true, calleeClean: true }); // 75e3d1: call 0x7ffe40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75e3d6: test eax, eax
        if (R.zf) { pc = 0x75e455; continue; } // 75e3d8: je 0x75e455
        pc = 0x75e3da; continue;
      case 0x75e3da:
        R.push(0xa16d34); // 75e3da: push 0xa16d34
        R.push(0xde1f64); // 75e3df: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75e3e4: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e3e9: mov cx, word ptr [0xae3184]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75e3f0: add esp, 8
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75e3f3: mov eax, dword ptr [esp + 0x10]
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 75e3f7: mov word ptr [esp + 0x14], cx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 75e3fc: mov edx, dword ptr [esp + 0x14]
        R.push((R.ebx >>> 0)); // 75e400: push ebx
        R.push(0x0); // 75e401: push 0
        R.push(0x3e8); // 75e403: push 0x3e8
        R.push(0x0); // 75e408: push 0
        R.push(0xde1f64); // 75e40a: push 0xde1f64
        R.push((R.edx >>> 0)); // 75e40f: push edx
        R.push(0x1); // 75e410: push 1
        R.push(0xc); // 75e412: push 0xc
        R.push(0x0); // 75e414: push 0
        R.push(0x0); // 75e416: push 0
        R.push(0x1061); // 75e418: push 0x1061
        R.push((R.eax >>> 0)); // 75e41d: push eax
        R.push(0x0); // 75e41e: push 0
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75e420: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 75e427: push 0
        R.push(0x0); // 75e429: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75e42b: lea ecx, [eax + eax*2]
        R.push(0x0); // 75e42e: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75e430: shl ecx, 8
        R.push(0x0); // 75e433: push 0
        R.push(0x2); // 75e435: push 2
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75e437: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75e43d: call 0x55f990
        R.m.w16(((R.ebp + 0xd4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 75e442: mov word ptr [ebp + 0xd4], ax
        R.m.w8(((R.ebp + 0xd6) | 0) >>> 0, 0x1); // 75e449: mov byte ptr [ebp + 0xd6], 1
        pc = 0x75e618; continue; // 75e450: jmp 0x75e618
      case 0x75e455:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e455: mov ax, word ptr [0xae3184]
        R.push(0xa16d24); // 75e45b: push 0xa16d24
        R.push(0xde1f64); // 75e460: push 0xde1f64
        R.esi = (0x1) | 0; // 75e465: mov esi, 1
        R.m.w16(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 75e46a: mov word ptr [esp + 0x20], ax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75e46f: call 0x66f4e0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0xd6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75e474: mov al, byte ptr [ebp + 0xd6]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75e47a: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 75e47d: cmp al, 3
        if (!R.zf) { pc = 0x75e49d; continue; } // 75e47f: jne 0x75e49d
        pc = 0x75e481; continue;
      case 0x75e481:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75e481: movsx eax, word ptr [0xb77c7a]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75e488: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75e48b: shl ecx, 8
        R.ecx = (R.add((R.ecx >>> 0), 0xb74c50, 32)) | 0; // 75e48e: add ecx, 0xb74c50
        R.push((R.ecx >>> 0)); // 75e494: push ecx
        R.call(0x946ebb, { n: 1, thisEcx: false, calleeClean: false }); // 75e495: call 0x946ebb
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75e49a: add esp, 4
        pc = 0x75e49d; continue;
      case 0x75e49d:
        R.eax = (R.m.u32(((0xb77c90) | 0) >>> 0)) | 0; // 75e49d: mov eax, dword ptr [0xb77c90]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75e4a2: test eax, eax
        if (R.zf) { pc = 0x75e549; continue; } // 75e4a4: je 0x75e549
        pc = 0x75e4aa; continue;
      case 0x75e4aa:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75e4aa: movsx eax, word ptr [0xb77c7a]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 75e4b1: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 75e4b4: shl edx, 8
        R.sub(R.m.u32(((R.edx + 0xb74c50) | 0) >>> 0), (R.edi >>> 0), 32); // 75e4b7: cmp dword ptr [edx + 0xb74c50], edi
        if (R.zf) { pc = 0x75e549; continue; } // 75e4bd: je 0x75e549
        pc = 0x75e4c3; continue;
      case 0x75e4c3:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 75e4c3: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75e4c7: test eax, eax
        if (!R.zf) { pc = 0x75e549; continue; } // 75e4c9: jne 0x75e549
        pc = 0x75e4cb; continue;
      case 0x75e4cb:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 75e4cb: mov ecx, dword ptr [0xb63c98]
        R.push(0x0); // 75e4d1: push 0
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 75e4d3: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75e4d8: test eax, eax
        if (!R.zf) { pc = 0x75e549; continue; } // 75e4da: jne 0x75e549
        pc = 0x75e4dc; continue;
      case 0x75e4dc:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 75e4dc: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 75e4e0: push eax
        R.call(0x946ebb, { n: 1, thisEcx: false, calleeClean: false }); // 75e4e1: call 0x946ebb
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75e4e6: movsx eax, word ptr [0xb77c7a]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75e4ed: add esp, 4
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75e4f0: lea ecx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 75e4f3: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75e4f7: shl ecx, 8
        R.eax = (R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0xb74c50) | 0) >>> 0), 32)) | 0; // 75e4fa: sub eax, dword ptr [ecx + 0xb74c50]
        R.sub((R.eax >>> 0), 0x5, 32); // 75e500: cmp eax, 5
        R.m.w32(((R.ebp + 0xf2) | 0) >>> 0, (R.eax >>> 0)); // 75e503: mov dword ptr [ebp + 0xf2], eax
        if (!R.cL) { pc = 0x75e535; continue; } // 75e509: jge 0x75e535
        pc = 0x75e50b; continue;
      case 0x75e50b:
        R.edx = (0x5) | 0; // 75e50b: mov edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 75e510: sub edx, eax
        R.push((R.edx >>> 0)); // 75e512: push edx
        R.push(0x98806c); // 75e513: push 0x98806c
        R.push(0xde1f64); // 75e518: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 75e51d: call 0x944c9f
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31a8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e522: mov ax, word ptr [0xae31a8]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 75e528: add esp, 0xc
        R.esi = (0x4) | 0; // 75e52b: mov esi, 4
        R.m.w16(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 75e530: mov word ptr [esp + 0x18], ax
        pc = 0x75e535; continue;
      case 0x75e535:
        R.ecx = (0xb74450) | 0; // 75e535: mov ecx, 0xb74450
        R.m.w32(((R.ebp + 0xee) | 0) >>> 0, 0x1); // 75e53a: mov dword ptr [ebp + 0xee], 1
        R.call(0x800000, { n: 0, thisEcx: true, calleeClean: false }); // 75e544: call 0x800000
        pc = 0x75e549; continue;
      case 0x75e549:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 75e549: mov ecx, dword ptr [esp + 0x18]
        R.push((R.ebx >>> 0)); // 75e54d: push ebx
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75e54e: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 75e555: push 0
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 75e557: mov edx, dword ptr [esp + 0x18]
        R.push(0x3e8); // 75e55b: push 0x3e8
        R.push(0x0); // 75e560: push 0
        R.push(0xde1f64); // 75e562: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75e567: push ecx
        R.push((R.esi >>> 0)); // 75e568: push esi
        R.push(0xc); // 75e569: push 0xc
        R.push(0x0); // 75e56b: push 0
        R.push(0x0); // 75e56d: push 0
        R.push(0x1021); // 75e56f: push 0x1021
        R.push((R.edx >>> 0)); // 75e574: push edx
        R.push(0x0); // 75e575: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75e577: lea eax, [eax + eax*2]
        R.push(0x0); // 75e57a: push 0
        R.push(0x0); // 75e57c: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75e57e: shl eax, 8
        R.push(0x0); // 75e581: push 0
        R.push(0x0); // 75e583: push 0
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75e585: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x2); // 75e58b: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75e58d: call 0x55f990
        R.m.w16(((R.ebp + 0xd4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 75e592: mov word ptr [ebp + 0xd4], ax
        R.m.w8(((R.ebp + 0xd6) | 0) >>> 0, 0x1); // 75e599: mov byte ptr [ebp + 0xd6], 1
        pc = 0x75e62b; continue; // 75e5a0: jmp 0x75e62b
      case 0x75e5a5:
        R.push(0xa16d24); // 75e5a5: push 0xa16d24
        R.push(0xde1f64); // 75e5aa: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75e5af: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e5b4: mov cx, word ptr [0xae3184]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75e5bb: add esp, 8
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75e5be: mov eax, dword ptr [esp + 0x10]
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 75e5c2: mov word ptr [esp + 0x14], cx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 75e5c7: mov edx, dword ptr [esp + 0x14]
        R.push((R.ebx >>> 0)); // 75e5cb: push ebx
        R.push(0x0); // 75e5cc: push 0
        R.push(0x0); // 75e5ce: push 0
        R.push(0x0); // 75e5d0: push 0
        R.push(0xde1f64); // 75e5d2: push 0xde1f64
        R.push((R.edx >>> 0)); // 75e5d7: push edx
        R.push(0x1); // 75e5d8: push 1
        R.push(0x2c); // 75e5da: push 0x2c
        R.push(0x0); // 75e5dc: push 0
        R.push(0x0); // 75e5de: push 0
        R.push(0x1021); // 75e5e0: push 0x1021
        R.push((R.eax >>> 0)); // 75e5e5: push eax
        R.push(0x0); // 75e5e6: push 0
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75e5e8: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 75e5ef: push 0
        R.push(0x0); // 75e5f1: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75e5f3: lea ecx, [eax + eax*2]
        R.push(0x0); // 75e5f6: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75e5f8: shl ecx, 8
        R.push(0x0); // 75e5fb: push 0
        R.push(0x1); // 75e5fd: push 1
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75e5ff: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75e605: call 0x55f990
        R.m.w16(((R.ebp + 0xd4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 75e60a: mov word ptr [ebp + 0xd4], ax
        R.m.w8(((R.ebp + 0xd6) | 0) >>> 0, 0x2); // 75e611: mov byte ptr [ebp + 0xd6], 2
        pc = 0x75e618; continue;
      case 0x75e618:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75e618: movsx eax, word ptr [0xb77c7a]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 75e61f: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 75e622: shl edx, 8
        R.m.w32(((R.edx + 0xb74c50) | 0) >>> 0, (R.edi >>> 0)); // 75e625: mov dword ptr [edx + 0xb74c50], edi
        pc = 0x75e62b; continue;
      case 0x75e62b:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75e62b: mov edi, dword ptr [esp + 0x10]
        R.push(0x0); // 75e62f: push 0
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 75e631: inc edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 75e632: mov dword ptr [esp + 0x14], edi
        R.call(0x838d10, { n: 1, thisEcx: false, calleeClean: false }); // 75e636: call 0x838d10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75e63b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75e63e: test eax, eax
        if (R.zf) { pc = 0x75f563; continue; } // 75e640: je 0x75f563
        pc = 0x75e646; continue;
      case 0x75e646:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 75e646: mov eax, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75e64a: test eax, eax
        if (R.zf) { pc = 0x75f563; continue; } // 75e64c: je 0x75f563
        pc = 0x75e652; continue;
      case 0x75e652:
        R.call(0x838de0, { n: 0, thisEcx: false, calleeClean: false }); // 75e652: call 0x838de0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75e657: test eax, eax
        if (!R.zf) { pc = 0x75f563; continue; } // 75e659: jne 0x75f563
        pc = 0x75e65f; continue;
      case 0x75e65f:
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 75e65f: mov edi, dword ptr [esp + 0x24]
        R.push(0x1); // 75e663: push 1
        R.push(0x7d0); // 75e665: push 0x7d0
        R.push(0xde1f64); // 75e66a: push 0xde1f64
        R.push((R.edi >>> 0)); // 75e66f: push edi
        R.call(0x53dba0, { n: 0, thisEcx: false, calleeClean: false }); // 75e670: call 0x53dba0
        R.push(0x1); // 75e675: push 1
        R.push(0x1); // 75e677: push 1
        R.push(0xde1f64); // 75e679: push 0xde1f64
        R.call(0x90cb20, { n: 7, thisEcx: true, calleeClean: false }); // 75e67e: call 0x90cb20
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebde8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e683: mov ax, word ptr [0xaebde8]
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 75e689: add esp, 0x1c
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75e68c: mov edx, dword ptr [esp + 0x10]
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 75e690: mov word ptr [esp + 0x14], ax
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 75e695: mov ecx, dword ptr [esp + 0x14]
        R.push((R.ebx >>> 0)); // 75e699: push ebx
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75e69a: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 75e6a1: push 0
        R.push(0x0); // 75e6a3: push 0
        R.push(0x0); // 75e6a5: push 0
        R.push(0xde1f64); // 75e6a7: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75e6ac: push ecx
        R.push(0x1); // 75e6ad: push 1
        R.push(0xc); // 75e6af: push 0xc
        R.push(0x0); // 75e6b1: push 0
        R.push(0x0); // 75e6b3: push 0
        R.push(0x1021); // 75e6b5: push 0x1021
        R.push((R.edx >>> 0)); // 75e6ba: push edx
        R.push(0x0); // 75e6bb: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75e6bd: lea eax, [eax + eax*2]
        R.push(0x0); // 75e6c0: push 0
        R.push(0x0); // 75e6c2: push 0
        R.push(0x0); // 75e6c4: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75e6c6: shl eax, 8
        R.push(0x0); // 75e6c9: push 0
        R.push(0x82); // 75e6cb: push 0x82
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75e6d0: mov ecx, dword ptr [eax + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75e6d6: call 0x55f990
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e6db: mov cx, word ptr [0xae31aa]
        R.push((R.eax >>> 0)); // 75e6e2: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75e6e3: movsx eax, word ptr [0xb77c7a]
        R.push((R.ecx >>> 0)); // 75e6ea: push ecx
        R.push(0x30); // 75e6eb: push 0x30
        R.push(0x0); // 75e6ed: push 0
        R.push(0x0); // 75e6ef: push 0
        R.push(0x0); // 75e6f1: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 75e6f3: lea edx, [eax + eax*2]
        R.push(0x0); // 75e6f6: push 0
        R.push(0x0); // 75e6f8: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 75e6fa: shl edx, 8
        R.push(0x0); // 75e6fd: push 0
        R.push(0x0); // 75e6ff: push 0
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 75e701: mov ecx, dword ptr [edx + 0xb74c4c]
        R.push(0x0); // 75e707: push 0
        R.call(0x55fba0, { n: 11, thisEcx: true, calleeClean: true }); // 75e709: call 0x55fba0
        R.edi = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 75e70e: mov edi, dword ptr [edi + 0x24]
        R.esi = ((R.eax >>> 0)) | 0; // 75e711: mov esi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 75e713: test edi, edi
        if (R.zf) { pc = 0x75eac5; continue; } // 75e715: je 0x75eac5
        pc = 0x75e71b; continue;
      case 0x75e71b:
        R.push((R.edi >>> 0)); // 75e71b: push edi
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 75e71c: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75e721: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75e724: test eax, eax
        if (!R.zf) { pc = 0x75e814; continue; } // 75e726: jne 0x75e814
        pc = 0x75e72c; continue;
      case 0x75e72c:
        R.eax = (((R.m.u8(((R.edi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 75e72c: movsx eax, byte ptr [edi + 0x52]
        R.ebp = (((R.edi + 0x38) | 0)) | 0; // 75e730: lea ebp, [edi + 0x38]
        R.push((R.ebp >>> 0)); // 75e733: push ebp
        R.push((R.eax >>> 0)); // 75e734: push eax
        R.push((R.eax >>> 0)); // 75e735: push eax
        R.push(0xa5a708); // 75e736: push 0xa5a708
        R.push(0xde1f64); // 75e73b: push 0xde1f64
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 75e740: call 0x66f4e0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e745: mov ax, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 75e74b: add esp, 0x14
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e74e: mov cx, word ptr [0xaebdec]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e755: mov dx, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75e75c: push esi
        R.push((R.edi >>> 0)); // 75e75d: push edi
        R.push(0x7d5); // 75e75e: push 0x7d5
        R.push(0x0); // 75e763: push 0
        R.push(0xde1f64); // 75e765: push 0xde1f64
        R.push((R.eax >>> 0)); // 75e76a: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75e76b: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 75e772: push 1
        R.push(0x1); // 75e774: push 1
        R.push((R.ecx >>> 0)); // 75e776: push ecx
        R.push((R.edx >>> 0)); // 75e777: push edx
        R.push(0x10); // 75e778: push 0x10
        R.push(0x0); // 75e77a: push 0
        R.push(0x0); // 75e77c: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75e77e: lea eax, [eax + eax*2]
        R.push(0x0); // 75e781: push 0
        R.push(0x0); // 75e783: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75e785: shl eax, 8
        R.push(0x0); // 75e788: push 0
        R.push(0x0); // 75e78a: push 0
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75e78c: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x2); // 75e792: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75e794: call 0x55f990
        R.push((R.edi >>> 0)); // 75e799: push edi
        R.call(0x542740, { n: 1, thisEcx: false, calleeClean: false }); // 75e79a: call 0x542740
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75e79f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75e7a2: test eax, eax
        if (R.zf) { pc = 0x75e810; continue; } // 75e7a4: je 0x75e810
        pc = 0x75e7a6; continue;
      case 0x75e7a6:
        R.eax = (((R.m.u8(((R.edi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 75e7a6: movsx eax, byte ptr [edi + 0x52]
        R.push((R.ebp >>> 0)); // 75e7aa: push ebp
        R.push((R.eax >>> 0)); // 75e7ab: push eax
        R.push((R.eax >>> 0)); // 75e7ac: push eax
        R.push(0x9b76e8); // 75e7ad: push 0x9b76e8
        R.push(0xde1f64); // 75e7b2: push 0xde1f64
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 75e7b7: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e7bc: mov cx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 75e7c3: add esp, 0x14
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e7c6: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e7cd: mov ax, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75e7d3: push esi
        R.push((R.edi >>> 0)); // 75e7d4: push edi
        R.push(0x7d6); // 75e7d5: push 0x7d6
        R.push(0x0); // 75e7da: push 0
        R.push(0xde1f64); // 75e7dc: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75e7e1: push ecx
        R.push(0x1); // 75e7e2: push 1
        R.push(0x1); // 75e7e4: push 1
        R.push((R.edx >>> 0)); // 75e7e6: push edx
        R.push((R.eax >>> 0)); // 75e7e7: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75e7e8: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 75e7ef: push 0x10
        R.push(0x0); // 75e7f1: push 0
        R.push(0x0); // 75e7f3: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75e7f5: lea ecx, [eax + eax*2]
        R.push(0x0); // 75e7f8: push 0
        R.push(0x0); // 75e7fa: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75e7fc: shl ecx, 8
        R.push(0x0); // 75e7ff: push 0
        R.push(0x0); // 75e801: push 0
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75e803: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.push(0x2); // 75e809: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75e80b: call 0x55f990
        pc = 0x75e810; continue;
      case 0x75e810:
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 75e810: mov ebp, dword ptr [esp + 0x28]
        pc = 0x75e814; continue;
      case 0x75e814:
        R.edx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 75e814: mov edx, dword ptr [edi + 0x53]
        R.eax = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 75e817: mov eax, dword ptr [0xb74318]
        R.ecx = (R.m.u32(((R.eax + 0x36) | 0) >>> 0)) | 0; // 75e81c: mov ecx, dword ptr [eax + 0x36]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 75e81f: mov edx, dword ptr [edx]
        R.sub(R.m.u8(((R.ecx + R.edx) | 0) >>> 0), 0x0, 8); // 75e821: cmp byte ptr [ecx + edx], 0
        R.eax = (((R.m.u8(((R.edi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 75e825: movsx eax, byte ptr [edi + 0x52]
        if (R.zf) { pc = 0x75e838; continue; } // 75e829: je 0x75e838
        pc = 0x75e82b; continue;
      case 0x75e82b:
        R.ecx = (((R.edi + 0x38) | 0)) | 0; // 75e82b: lea ecx, [edi + 0x38]
        R.push((R.ecx >>> 0)); // 75e82e: push ecx
        R.push((R.eax >>> 0)); // 75e82f: push eax
        R.push((R.eax >>> 0)); // 75e830: push eax
        R.push(0xa5a6e4); // 75e831: push 0xa5a6e4
        pc = 0x75e843; continue; // 75e836: jmp 0x75e843
      case 0x75e838:
        R.edx = (((R.edi + 0x38) | 0)) | 0; // 75e838: lea edx, [edi + 0x38]
        R.push((R.edx >>> 0)); // 75e83b: push edx
        R.push((R.eax >>> 0)); // 75e83c: push eax
        R.push((R.eax >>> 0)); // 75e83d: push eax
        R.push(0xa5a6c0); // 75e83e: push 0xa5a6c0
        pc = 0x75e843; continue;
      case 0x75e843:
        R.push(0xde1f64); // 75e843: push 0xde1f64
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 75e848: call 0x66f4e0
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 75e84d: mov eax, dword ptr [edi + 0x53]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 75e850: add esp, 0x14
        R.push((R.eax >>> 0)); // 75e853: push eax
        R.call(0x53b4f0, { n: 1, thisEcx: false, calleeClean: false }); // 75e854: call 0x53b4f0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e859: mov cx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75e860: add esp, 4
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e863: mov dx, word ptr [0xaebdec]
        R.push((R.esi >>> 0)); // 75e86a: push esi
        R.push((R.eax >>> 0)); // 75e86b: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e86c: mov ax, word ptr [0xae31aa]
        R.push(0x7d5); // 75e872: push 0x7d5
        R.push(0x0); // 75e877: push 0
        R.push(0xde1f64); // 75e879: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75e87e: push ecx
        R.push(0x1); // 75e87f: push 1
        R.push(0x1); // 75e881: push 1
        R.push((R.edx >>> 0)); // 75e883: push edx
        R.push((R.eax >>> 0)); // 75e884: push eax
        R.push(0x10); // 75e885: push 0x10
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75e887: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 75e88e: push 0
        R.push(0x0); // 75e890: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75e892: lea ecx, [eax + eax*2]
        R.push(0x0); // 75e895: push 0
        R.push(0x0); // 75e897: push 0
        R.push(0x0); // 75e899: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75e89b: shl ecx, 8
        R.push(0x0); // 75e89e: push 0
        R.push(0x2); // 75e8a0: push 2
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75e8a2: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75e8a8: call 0x55f990
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 75e8ad: mov ecx, dword ptr [0xb63c98]
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 75e8b3: lea edx, [esp + 0x34]
        R.push((R.edx >>> 0)); // 75e8b7: push edx
        R.push(0x0); // 75e8b8: push 0
        R.call(0x5fd6b0, { n: 2, thisEcx: false, calleeClean: true }); // 75e8ba: call 0x5fd6b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75e8bf: test eax, eax
        if (!R.zf) { pc = 0x75e8cb; continue; } // 75e8c1: jne 0x75e8cb
        pc = 0x75e8c3; continue;
      case 0x75e8c3:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 75e8c3: mov eax, dword ptr [esp + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75e8c7: test eax, eax
        if (!R.zf) { pc = 0x75e949; continue; } // 75e8c9: jne 0x75e949
        pc = 0x75e8cb; continue;
      case 0x75e8cb:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 75e8cb: mov ecx, dword ptr [0xb63c98]
        R.push(0x0); // 75e8d1: push 0
        R.push(0x0); // 75e8d3: push 0
        R.call(0x5fd6b0, { n: 2, thisEcx: false, calleeClean: true }); // 75e8d5: call 0x5fd6b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75e8da: test eax, eax
        if (R.zf) { pc = 0x75e8e5; continue; } // 75e8dc: je 0x75e8e5
        pc = 0x75e8de; continue;
      case 0x75e8de:
        R.push(0xa5a6a4); // 75e8de: push 0xa5a6a4
        pc = 0x75e8ea; continue; // 75e8e3: jmp 0x75e8ea
      case 0x75e8e5:
        R.push(0xa5a690); // 75e8e5: push 0xa5a690
        pc = 0x75e8ea; continue;
      case 0x75e8ea:
        R.push(0xde1f64); // 75e8ea: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75e8ef: call 0x66f4e0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e8f4: mov ax, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75e8fa: add esp, 8
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e8fd: mov cx, word ptr [0xaebdec]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e904: mov dx, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75e90b: push esi
        R.push(0x0); // 75e90c: push 0
        R.push(0x433); // 75e90e: push 0x433
        R.push(0x0); // 75e913: push 0
        R.push(0xde1f64); // 75e915: push 0xde1f64
        R.push((R.eax >>> 0)); // 75e91a: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75e91b: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 75e922: push 1
        R.push(0x1); // 75e924: push 1
        R.push((R.ecx >>> 0)); // 75e926: push ecx
        R.push((R.edx >>> 0)); // 75e927: push edx
        R.push(0x10); // 75e928: push 0x10
        R.push(0x0); // 75e92a: push 0
        R.push(0x0); // 75e92c: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75e92e: lea eax, [eax + eax*2]
        R.push(0x0); // 75e931: push 0
        R.push(0x0); // 75e933: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75e935: shl eax, 8
        R.push(0x0); // 75e938: push 0
        R.push(0x0); // 75e93a: push 0
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75e93c: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x2); // 75e942: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75e944: call 0x55f990
        pc = 0x75e949; continue;
      case 0x75e949:
        R.push(0xa5a680); // 75e949: push 0xa5a680
        R.push(0xde1f64); // 75e94e: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75e953: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e958: mov cx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75e95f: add esp, 8
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e962: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e969: mov ax, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75e96f: push esi
        R.push(0x0); // 75e970: push 0
        R.push(0x420); // 75e972: push 0x420
        R.push(0x0); // 75e977: push 0
        R.push(0xde1f64); // 75e979: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75e97e: push ecx
        R.push(0x1); // 75e97f: push 1
        R.push(0x1); // 75e981: push 1
        R.push((R.edx >>> 0)); // 75e983: push edx
        R.push((R.eax >>> 0)); // 75e984: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75e985: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 75e98c: push 0x10
        R.push(0x0); // 75e98e: push 0
        R.push(0x0); // 75e990: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75e992: lea ecx, [eax + eax*2]
        R.push(0x0); // 75e995: push 0
        R.push(0x0); // 75e997: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75e999: shl ecx, 8
        R.push(0x0); // 75e99c: push 0
        R.push(0x0); // 75e99e: push 0
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75e9a0: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.push(0x2); // 75e9a6: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75e9a8: call 0x55f990
        R.push(0xa5a66c); // 75e9ad: push 0xa5a66c
        R.push(0xde1f64); // 75e9b2: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75e9b7: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xb77c7a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e9bc: mov cx, word ptr [0xb77c7a]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75e9c3: add esp, 8
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 75e9c6: movsx eax, cx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 75e9c9: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 75e9cc: shl edx, 8
        R.sub(R.m.u16(((R.edx + 0xb74c36) | 0) >>> 0), 0x0, 16); // 75e9cf: cmp word ptr [edx + 0xb74c36], 0
        if (!R.zf) { pc = 0x75ea2b; continue; } // 75e9d7: jne 0x75ea2b
        pc = 0x75e9d9; continue;
      case 0x75e9d9:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 75e9d9: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75e9dd: test eax, eax
        if (!R.zf) { pc = 0x75ea2b; continue; } // 75e9df: jne 0x75ea2b
        pc = 0x75e9e1; continue;
      case 0x75e9e1:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e9e1: mov ax, word ptr [0xaebdea]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e9e7: mov dx, word ptr [0xaebdec]
        R.push((R.esi >>> 0)); // 75e9ee: push esi
        R.push(0x0); // 75e9ef: push 0
        R.push(0x41d); // 75e9f1: push 0x41d
        R.push(0x0); // 75e9f6: push 0
        R.push(0xde1f64); // 75e9f8: push 0xde1f64
        R.push((R.eax >>> 0)); // 75e9fd: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75e9fe: mov ax, word ptr [0xae31aa]
        R.push(0x1); // 75ea04: push 1
        R.push(0x1); // 75ea06: push 1
        R.push((R.edx >>> 0)); // 75ea08: push edx
        R.push((R.eax >>> 0)); // 75ea09: push eax
        R.push(0x10); // 75ea0a: push 0x10
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 75ea0c: movsx eax, cx
        R.push(0x0); // 75ea0f: push 0
        R.push(0x0); // 75ea11: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75ea13: lea ecx, [eax + eax*2]
        R.push(0x0); // 75ea16: push 0
        R.push(0x0); // 75ea18: push 0
        R.push(0x0); // 75ea1a: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75ea1c: shl ecx, 8
        R.push(0x0); // 75ea1f: push 0
        R.push(0x2); // 75ea21: push 2
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75ea23: mov ecx, dword ptr [ecx + 0xb74c4c]
        pc = 0x75ea71; continue; // 75ea29: jmp 0x75ea71
      case 0x75ea2b:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ea2b: mov dx, word ptr [0xaebdea]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ea32: mov ax, word ptr [0xaebdec]
        R.push((R.esi >>> 0)); // 75ea38: push esi
        R.push(0x0); // 75ea39: push 0
        R.push(0x0); // 75ea3b: push 0
        R.push(0x0); // 75ea3d: push 0
        R.push(0xde1f64); // 75ea3f: push 0xde1f64
        R.push((R.edx >>> 0)); // 75ea44: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ea45: mov dx, word ptr [0xae31aa]
        R.push(0x1); // 75ea4c: push 1
        R.push(0x21); // 75ea4e: push 0x21
        R.push((R.eax >>> 0)); // 75ea50: push eax
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 75ea51: movsx eax, cx
        R.push((R.edx >>> 0)); // 75ea54: push edx
        R.push(0x10); // 75ea55: push 0x10
        R.push(0x0); // 75ea57: push 0
        R.push(0x0); // 75ea59: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75ea5b: lea eax, [eax + eax*2]
        R.push(0x0); // 75ea5e: push 0
        R.push(0x0); // 75ea60: push 0
        R.push(0x0); // 75ea62: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75ea64: shl eax, 8
        R.push(0x0); // 75ea67: push 0
        R.push(0x2); // 75ea69: push 2
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75ea6b: mov ecx, dword ptr [eax + 0xb74c4c]
        pc = 0x75ea71; continue;
      case 0x75ea71:
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75ea71: call 0x55f990
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ea76: mov cx, word ptr [0xaebdea]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ea7d: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ea84: mov ax, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75ea8a: push esi
        R.push(0x0); // 75ea8b: push 0
        R.push(0x0); // 75ea8d: push 0
        R.push(0x0); // 75ea8f: push 0
        R.push(0x0); // 75ea91: push 0
        R.push((R.ecx >>> 0)); // 75ea93: push ecx
        R.push(0x1); // 75ea94: push 1
        R.push(0x1); // 75ea96: push 1
        R.push((R.edx >>> 0)); // 75ea98: push edx
        R.push((R.eax >>> 0)); // 75ea99: push eax
        R.push(0x1000010); // 75ea9a: push 0x1000010
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75ea9f: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 75eaa6: push 0
        R.push(0x0); // 75eaa8: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75eaaa: lea ecx, [eax + eax*2]
        R.push(0x0); // 75eaad: push 0
        R.push(0x0); // 75eaaf: push 0
        R.push(0x0); // 75eab1: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75eab3: shl ecx, 8
        R.push(0x0); // 75eab6: push 0
        R.push(0x1); // 75eab8: push 1
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75eaba: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75eac0: call 0x55f990
        pc = 0x75eac5; continue;
      case 0x75eac5:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 75eac5: mov edx, dword ptr [esp + 0x24]
        R.edi = (R.m.u32(((R.edx + 0x39) | 0) >>> 0)) | 0; // 75eac9: mov edi, dword ptr [edx + 0x39]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 75eacc: test edi, edi
        if (R.zf) { pc = 0x75ee38; continue; } // 75eace: je 0x75ee38
        pc = 0x75ead4; continue;
      case 0x75ead4:
        R.eax = (((R.m.u8(((R.edi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 75ead4: movsx eax, byte ptr [edi + 0x52]
        R.ebp = (((R.edi + 0x38) | 0)) | 0; // 75ead8: lea ebp, [edi + 0x38]
        R.push((R.ebp >>> 0)); // 75eadb: push ebp
        R.push((R.eax >>> 0)); // 75eadc: push eax
        R.push((R.eax >>> 0)); // 75eadd: push eax
        R.push(0xa5a650); // 75eade: push 0xa5a650
        R.push(0xde1f64); // 75eae3: push 0xde1f64
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 75eae8: call 0x66f4e0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75eaed: mov ax, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 75eaf3: add esp, 0x14
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75eaf6: mov cx, word ptr [0xaebdec]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75eafd: mov dx, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75eb04: push esi
        R.push((R.edi >>> 0)); // 75eb05: push edi
        R.push(0x7d5); // 75eb06: push 0x7d5
        R.push(0x0); // 75eb0b: push 0
        R.push(0xde1f64); // 75eb0d: push 0xde1f64
        R.push((R.eax >>> 0)); // 75eb12: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75eb13: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 75eb1a: push 1
        R.push(0x1); // 75eb1c: push 1
        R.push((R.ecx >>> 0)); // 75eb1e: push ecx
        R.push((R.edx >>> 0)); // 75eb1f: push edx
        R.push(0x10); // 75eb20: push 0x10
        R.push(0x0); // 75eb22: push 0
        R.push(0x0); // 75eb24: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75eb26: lea eax, [eax + eax*2]
        R.push(0x0); // 75eb29: push 0
        R.push(0x0); // 75eb2b: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75eb2d: shl eax, 8
        R.push(0x0); // 75eb30: push 0
        R.push(0x0); // 75eb32: push 0
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75eb34: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x2); // 75eb3a: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75eb3c: call 0x55f990
        R.push((R.edi >>> 0)); // 75eb41: push edi
        R.call(0x542740, { n: 1, thisEcx: false, calleeClean: false }); // 75eb42: call 0x542740
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75eb47: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75eb4a: test eax, eax
        if (R.zf) { pc = 0x75ec38; continue; } // 75eb4c: je 0x75ec38
        pc = 0x75eb52; continue;
      case 0x75eb52:
        R.eax = (((R.m.u8(((R.edi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 75eb52: movsx eax, byte ptr [edi + 0x52]
        R.push((R.ebp >>> 0)); // 75eb56: push ebp
        R.push((R.eax >>> 0)); // 75eb57: push eax
        R.push((R.eax >>> 0)); // 75eb58: push eax
        R.push(0x990728); // 75eb59: push 0x990728
        R.push(0xde1f64); // 75eb5e: push 0xde1f64
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 75eb63: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75eb68: mov cx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 75eb6f: add esp, 0x14
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75eb72: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75eb79: mov ax, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75eb7f: push esi
        R.push((R.edi >>> 0)); // 75eb80: push edi
        R.push(0x7d6); // 75eb81: push 0x7d6
        R.push(0x0); // 75eb86: push 0
        R.push(0xde1f64); // 75eb88: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75eb8d: push ecx
        R.push(0x1); // 75eb8e: push 1
        R.push(0x1); // 75eb90: push 1
        R.push((R.edx >>> 0)); // 75eb92: push edx
        R.push((R.eax >>> 0)); // 75eb93: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75eb94: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 75eb9b: push 0x10
        R.push(0x0); // 75eb9d: push 0
        R.push(0x0); // 75eb9f: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75eba1: lea ecx, [eax + eax*2]
        R.push(0x0); // 75eba4: push 0
        R.push(0x0); // 75eba6: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75eba8: shl ecx, 8
        R.push(0x0); // 75ebab: push 0
        R.push(0x0); // 75ebad: push 0
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75ebaf: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.push(0x2); // 75ebb5: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75ebb7: call 0x55f990
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 75ebbc: mov ecx, dword ptr [0xb63c98]
        R.push(0x0); // 75ebc2: push 0
        R.call(0x5fd480, { n: 1, thisEcx: false, calleeClean: true }); // 75ebc4: call 0x5fd480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75ebc9: test eax, eax
        if (R.zf) { pc = 0x75ebd4; continue; } // 75ebcb: je 0x75ebd4
        pc = 0x75ebcd; continue;
      case 0x75ebcd:
        R.push(0xa5a6a4); // 75ebcd: push 0xa5a6a4
        pc = 0x75ebd9; continue; // 75ebd2: jmp 0x75ebd9
      case 0x75ebd4:
        R.push(0xa5a638); // 75ebd4: push 0xa5a638
        pc = 0x75ebd9; continue;
      case 0x75ebd9:
        R.push(0xde1f64); // 75ebd9: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75ebde: call 0x66f4e0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ebe3: mov dx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75ebea: add esp, 8
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ebed: mov ax, word ptr [0xaebdec]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ebf3: mov cx, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75ebfa: push esi
        R.push(0x0); // 75ebfb: push 0
        R.push(0x425); // 75ebfd: push 0x425
        R.push(0x0); // 75ec02: push 0
        R.push(0xde1f64); // 75ec04: push 0xde1f64
        R.push((R.edx >>> 0)); // 75ec09: push edx
        R.push(0x1); // 75ec0a: push 1
        R.push(0x1); // 75ec0c: push 1
        R.push((R.eax >>> 0)); // 75ec0e: push eax
        R.push((R.ecx >>> 0)); // 75ec0f: push ecx
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75ec10: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 75ec17: push 0x10
        R.push(0x0); // 75ec19: push 0
        R.push(0x0); // 75ec1b: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 75ec1d: lea edx, [eax + eax*2]
        R.push(0x0); // 75ec20: push 0
        R.push(0x0); // 75ec22: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 75ec24: shl edx, 8
        R.push(0x0); // 75ec27: push 0
        R.push(0x0); // 75ec29: push 0
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 75ec2b: mov ecx, dword ptr [edx + 0xb74c4c]
        R.push(0x2); // 75ec31: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75ec33: call 0x55f990
        pc = 0x75ec38; continue;
      case 0x75ec38:
        R.push(0x1); // 75ec38: push 1
        R.push(0x0); // 75ec3a: push 0
        R.push((R.edi >>> 0)); // 75ec3c: push edi
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 75ec3d: call 0x540a50
        R.edi = ((R.eax >>> 0)) | 0; // 75ec42: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 75ec44: add esp, 0xc
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 75ec47: test edi, edi
        if (R.zf) { pc = 0x75ecb8; continue; } // 75ec49: je 0x75ecb8
        pc = 0x75ec4b; continue;
      case 0x75ec4b:
        R.eax = (((R.m.u8(((R.edi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 75ec4b: movsx eax, byte ptr [edi + 0x52]
        R.ecx = (((R.edi + 0x38) | 0)) | 0; // 75ec4f: lea ecx, [edi + 0x38]
        R.push((R.ecx >>> 0)); // 75ec52: push ecx
        R.push((R.eax >>> 0)); // 75ec53: push eax
        R.push((R.eax >>> 0)); // 75ec54: push eax
        R.push(0xa5a650); // 75ec55: push 0xa5a650
        R.push(0xde1f64); // 75ec5a: push 0xde1f64
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 75ec5f: call 0x66f4e0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ec64: mov dx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 75ec6b: add esp, 0x14
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ec6e: mov ax, word ptr [0xaebdec]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ec74: mov cx, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75ec7b: push esi
        R.push((R.edi >>> 0)); // 75ec7c: push edi
        R.push(0x7d5); // 75ec7d: push 0x7d5
        R.push(0x0); // 75ec82: push 0
        R.push(0xde1f64); // 75ec84: push 0xde1f64
        R.push((R.edx >>> 0)); // 75ec89: push edx
        R.push(0x1); // 75ec8a: push 1
        R.push(0x1); // 75ec8c: push 1
        R.push((R.eax >>> 0)); // 75ec8e: push eax
        R.push((R.ecx >>> 0)); // 75ec8f: push ecx
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75ec90: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 75ec97: push 0x10
        R.push(0x0); // 75ec99: push 0
        R.push(0x0); // 75ec9b: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 75ec9d: lea edx, [eax + eax*2]
        R.push(0x0); // 75eca0: push 0
        R.push(0x0); // 75eca2: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 75eca4: shl edx, 8
        R.push(0x0); // 75eca7: push 0
        R.push(0x0); // 75eca9: push 0
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 75ecab: mov ecx, dword ptr [edx + 0xb74c4c]
        R.push(0x2); // 75ecb1: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75ecb3: call 0x55f990
        pc = 0x75ecb8; continue;
      case 0x75ecb8:
        R.push(0xa1549c); // 75ecb8: push 0xa1549c
        R.push(0xde1f64); // 75ecbd: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75ecc2: call 0x66f4e0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ecc7: mov ax, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75eccd: add esp, 8
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ecd0: mov cx, word ptr [0xaebdec]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ecd7: mov dx, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75ecde: push esi
        R.push(0x0); // 75ecdf: push 0
        R.push(0x41f); // 75ece1: push 0x41f
        R.push(0x0); // 75ece6: push 0
        R.push(0xde1f64); // 75ece8: push 0xde1f64
        R.push((R.eax >>> 0)); // 75eced: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75ecee: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 75ecf5: push 1
        R.push(0x1); // 75ecf7: push 1
        R.push((R.ecx >>> 0)); // 75ecf9: push ecx
        R.push((R.edx >>> 0)); // 75ecfa: push edx
        R.push(0x10); // 75ecfb: push 0x10
        R.push(0x0); // 75ecfd: push 0
        R.push(0x0); // 75ecff: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75ed01: lea eax, [eax + eax*2]
        R.push(0x0); // 75ed04: push 0
        R.push(0x0); // 75ed06: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75ed08: shl eax, 8
        R.push(0x0); // 75ed0b: push 0
        R.push(0x0); // 75ed0d: push 0
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75ed0f: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x2); // 75ed15: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75ed17: call 0x55f990
        R.push(0xa5a624); // 75ed1c: push 0xa5a624
        R.push(0xde1f64); // 75ed21: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75ed26: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xb77c7a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ed2b: mov cx, word ptr [0xb77c7a]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75ed32: add esp, 8
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 75ed35: movsx eax, cx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 75ed38: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 75ed3b: shl edx, 8
        R.sub(R.m.u16(((R.edx + 0xb74c36) | 0) >>> 0), 0x0, 16); // 75ed3e: cmp word ptr [edx + 0xb74c36], 0
        if (!R.zf) { pc = 0x75ed9a; continue; } // 75ed46: jne 0x75ed9a
        pc = 0x75ed48; continue;
      case 0x75ed48:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 75ed48: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75ed4c: test eax, eax
        if (!R.zf) { pc = 0x75ed9a; continue; } // 75ed4e: jne 0x75ed9a
        pc = 0x75ed50; continue;
      case 0x75ed50:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ed50: mov ax, word ptr [0xaebdea]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ed56: mov dx, word ptr [0xaebdec]
        R.push((R.esi >>> 0)); // 75ed5d: push esi
        R.push(0x0); // 75ed5e: push 0
        R.push(0x41c); // 75ed60: push 0x41c
        R.push(0x0); // 75ed65: push 0
        R.push(0xde1f64); // 75ed67: push 0xde1f64
        R.push((R.eax >>> 0)); // 75ed6c: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ed6d: mov ax, word ptr [0xae31aa]
        R.push(0x1); // 75ed73: push 1
        R.push(0x1); // 75ed75: push 1
        R.push((R.edx >>> 0)); // 75ed77: push edx
        R.push((R.eax >>> 0)); // 75ed78: push eax
        R.push(0x10); // 75ed79: push 0x10
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 75ed7b: movsx eax, cx
        R.push(0x0); // 75ed7e: push 0
        R.push(0x0); // 75ed80: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75ed82: lea ecx, [eax + eax*2]
        R.push(0x0); // 75ed85: push 0
        R.push(0x0); // 75ed87: push 0
        R.push(0x0); // 75ed89: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75ed8b: shl ecx, 8
        R.push(0x0); // 75ed8e: push 0
        R.push(0x2); // 75ed90: push 2
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75ed92: mov ecx, dword ptr [ecx + 0xb74c4c]
        pc = 0x75ede0; continue; // 75ed98: jmp 0x75ede0
      case 0x75ed9a:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ed9a: mov dx, word ptr [0xaebdea]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75eda1: mov ax, word ptr [0xaebdec]
        R.push((R.esi >>> 0)); // 75eda7: push esi
        R.push(0x0); // 75eda8: push 0
        R.push(0x0); // 75edaa: push 0
        R.push(0x0); // 75edac: push 0
        R.push(0xde1f64); // 75edae: push 0xde1f64
        R.push((R.edx >>> 0)); // 75edb3: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75edb4: mov dx, word ptr [0xae31aa]
        R.push(0x1); // 75edbb: push 1
        R.push(0x21); // 75edbd: push 0x21
        R.push((R.eax >>> 0)); // 75edbf: push eax
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 75edc0: movsx eax, cx
        R.push((R.edx >>> 0)); // 75edc3: push edx
        R.push(0x10); // 75edc4: push 0x10
        R.push(0x0); // 75edc6: push 0
        R.push(0x0); // 75edc8: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75edca: lea eax, [eax + eax*2]
        R.push(0x0); // 75edcd: push 0
        R.push(0x0); // 75edcf: push 0
        R.push(0x0); // 75edd1: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75edd3: shl eax, 8
        R.push(0x0); // 75edd6: push 0
        R.push(0x2); // 75edd8: push 2
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75edda: mov ecx, dword ptr [eax + 0xb74c4c]
        pc = 0x75ede0; continue;
      case 0x75ede0:
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75ede0: call 0x55f990
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ede5: mov cx, word ptr [0xaebdea]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75edec: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75edf3: mov ax, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75edf9: push esi
        R.push(0x0); // 75edfa: push 0
        R.push(0x0); // 75edfc: push 0
        R.push(0x0); // 75edfe: push 0
        R.push(0x0); // 75ee00: push 0
        R.push((R.ecx >>> 0)); // 75ee02: push ecx
        R.push(0x1); // 75ee03: push 1
        R.push(0x1); // 75ee05: push 1
        R.push((R.edx >>> 0)); // 75ee07: push edx
        R.push((R.eax >>> 0)); // 75ee08: push eax
        R.push(0x1000010); // 75ee09: push 0x1000010
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75ee0e: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 75ee15: push 0
        R.push(0x0); // 75ee17: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75ee19: lea ecx, [eax + eax*2]
        R.push(0x0); // 75ee1c: push 0
        R.push(0x0); // 75ee1e: push 0
        R.push(0x0); // 75ee20: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75ee22: shl ecx, 8
        R.push(0x0); // 75ee25: push 0
        R.push(0x1); // 75ee27: push 1
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75ee29: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75ee2f: call 0x55f990
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 75ee34: mov ebp, dword ptr [esp + 0x28]
        pc = 0x75ee38; continue;
      case 0x75ee38:
        R.push(0xa5a61c); // 75ee38: push 0xa5a61c
        R.push(0xde1f64); // 75ee3d: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75ee42: call 0x66f4e0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ee47: mov dx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75ee4e: add esp, 8
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ee51: mov ax, word ptr [0xaebdec]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ee57: mov cx, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75ee5e: push esi
        R.push(0x0); // 75ee5f: push 0
        R.push(0x3e9); // 75ee61: push 0x3e9
        R.push(0x0); // 75ee66: push 0
        R.push(0xde1f64); // 75ee68: push 0xde1f64
        R.push((R.edx >>> 0)); // 75ee6d: push edx
        R.push(0x1); // 75ee6e: push 1
        R.push(0x1); // 75ee70: push 1
        R.push((R.eax >>> 0)); // 75ee72: push eax
        R.push((R.ecx >>> 0)); // 75ee73: push ecx
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75ee74: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 75ee7b: push 0x10
        R.push(0x0); // 75ee7d: push 0
        R.push(0x0); // 75ee7f: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 75ee81: lea edx, [eax + eax*2]
        R.push(0x0); // 75ee84: push 0
        R.push(0x0); // 75ee86: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 75ee88: shl edx, 8
        R.push(0x0); // 75ee8b: push 0
        R.push(0x0); // 75ee8d: push 0
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 75ee8f: mov ecx, dword ptr [edx + 0xb74c4c]
        R.push(0x2); // 75ee95: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75ee97: call 0x55f990
        R.push(0xa5a604); // 75ee9c: push 0xa5a604
        R.push(0xde1f64); // 75eea1: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75eea6: call 0x66f4e0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75eeab: mov ax, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75eeb1: add esp, 8
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75eeb4: mov cx, word ptr [0xaebdec]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75eebb: mov dx, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75eec2: push esi
        R.push(0x0); // 75eec3: push 0
        R.push(0x3eb); // 75eec5: push 0x3eb
        R.push(0x0); // 75eeca: push 0
        R.push(0xde1f64); // 75eecc: push 0xde1f64
        R.push((R.eax >>> 0)); // 75eed1: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75eed2: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 75eed9: push 1
        R.push(0x1); // 75eedb: push 1
        R.push((R.ecx >>> 0)); // 75eedd: push ecx
        R.push((R.edx >>> 0)); // 75eede: push edx
        R.push(0x10); // 75eedf: push 0x10
        R.push(0x0); // 75eee1: push 0
        R.push(0x0); // 75eee3: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75eee5: lea eax, [eax + eax*2]
        R.push(0x0); // 75eee8: push 0
        R.push(0x0); // 75eeea: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75eeec: shl eax, 8
        R.push(0x0); // 75eeef: push 0
        R.push(0x0); // 75eef1: push 0
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75eef3: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x2); // 75eef9: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75eefb: call 0x55f990
        R.push(0xa5a5e8); // 75ef00: push 0xa5a5e8
        R.push(0xde1f64); // 75ef05: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75ef0a: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ef0f: mov cx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75ef16: add esp, 8
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ef19: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ef20: mov ax, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75ef26: push esi
        R.push(0x0); // 75ef27: push 0
        R.push(0x434); // 75ef29: push 0x434
        R.push(0x0); // 75ef2e: push 0
        R.push(0xde1f64); // 75ef30: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75ef35: push ecx
        R.push(0x1); // 75ef36: push 1
        R.push(0x1); // 75ef38: push 1
        R.push((R.edx >>> 0)); // 75ef3a: push edx
        R.push((R.eax >>> 0)); // 75ef3b: push eax
        R.push(0x10); // 75ef3c: push 0x10
        R.push(0x0); // 75ef3e: push 0
        R.push(0x0); // 75ef40: push 0
        R.push(0x0); // 75ef42: push 0
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75ef44: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 75ef4b: push 0
        R.push(0x0); // 75ef4d: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75ef4f: lea ecx, [eax + eax*2]
        R.push(0x0); // 75ef52: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75ef54: shl ecx, 8
        R.push(0x2); // 75ef57: push 2
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75ef59: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75ef5f: call 0x55f990
        R.push(0xa15324); // 75ef64: push 0xa15324
        R.push(0xde1f64); // 75ef69: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75ef6e: call 0x66f4e0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ef73: mov dx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75ef7a: add esp, 8
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ef7d: mov ax, word ptr [0xaebdec]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ef83: mov cx, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75ef8a: push esi
        R.push(0x0); // 75ef8b: push 0
        R.push(0x42e); // 75ef8d: push 0x42e
        R.push(0x0); // 75ef92: push 0
        R.push(0xde1f64); // 75ef94: push 0xde1f64
        R.push((R.edx >>> 0)); // 75ef99: push edx
        R.push(0x1); // 75ef9a: push 1
        R.push(0x1); // 75ef9c: push 1
        R.push((R.eax >>> 0)); // 75ef9e: push eax
        R.push((R.ecx >>> 0)); // 75ef9f: push ecx
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75efa0: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 75efa7: push 0x10
        R.push(0x0); // 75efa9: push 0
        R.push(0x0); // 75efab: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 75efad: lea edx, [eax + eax*2]
        R.push(0x0); // 75efb0: push 0
        R.push(0x0); // 75efb2: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 75efb4: shl edx, 8
        R.push(0x0); // 75efb7: push 0
        R.push(0x0); // 75efb9: push 0
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 75efbb: mov ecx, dword ptr [edx + 0xb74c4c]
        R.push(0x2); // 75efc1: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75efc3: call 0x55f990
        R.push(0xa15424); // 75efc8: push 0xa15424
        R.push(0xde1f64); // 75efcd: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75efd2: call 0x66f4e0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75efd7: mov ax, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75efdd: add esp, 8
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75efe0: mov cx, word ptr [0xaebdec]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75efe7: mov dx, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75efee: push esi
        R.push(0x0); // 75efef: push 0
        R.push(0x41e); // 75eff1: push 0x41e
        R.push(0x0); // 75eff6: push 0
        R.push(0xde1f64); // 75eff8: push 0xde1f64
        R.push((R.eax >>> 0)); // 75effd: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75effe: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 75f005: push 1
        R.push(0x1); // 75f007: push 1
        R.push((R.ecx >>> 0)); // 75f009: push ecx
        R.push((R.edx >>> 0)); // 75f00a: push edx
        R.push(0x10); // 75f00b: push 0x10
        R.push(0x0); // 75f00d: push 0
        R.push(0x0); // 75f00f: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75f011: lea eax, [eax + eax*2]
        R.push(0x0); // 75f014: push 0
        R.push(0x0); // 75f016: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75f018: shl eax, 8
        R.push(0x0); // 75f01b: push 0
        R.push(0x0); // 75f01d: push 0
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75f01f: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x2); // 75f025: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75f027: call 0x55f990
        R.push(0x98e880); // 75f02c: push 0x98e880
        R.push(0xde1f64); // 75f031: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75f036: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f03b: mov cx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75f042: add esp, 8
        R.push((R.esi >>> 0)); // 75f045: push esi
        R.push(0x0); // 75f046: push 0
        R.push(0x415); // 75f048: push 0x415
        R.push(0x0); // 75f04d: push 0
        R.push(0xde1f64); // 75f04f: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75f054: push ecx
        R.push(0x1); // 75f055: push 1
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f057: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f05e: mov ax, word ptr [0xae31aa]
        R.push(0x1); // 75f064: push 1
        R.push((R.edx >>> 0)); // 75f066: push edx
        R.push((R.eax >>> 0)); // 75f067: push eax
        R.push(0x10); // 75f068: push 0x10
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75f06a: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 75f071: push 0
        R.push(0x0); // 75f073: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75f075: lea ecx, [eax + eax*2]
        R.push(0x0); // 75f078: push 0
        R.push(0x0); // 75f07a: push 0
        R.push(0x0); // 75f07c: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75f07e: shl ecx, 8
        R.push(0x0); // 75f081: push 0
        R.push(0x2); // 75f083: push 2
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75f085: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75f08b: call 0x55f990
        R.push(0xad9c64); // 75f090: push 0xad9c64
        R.push(0xa5a5b8); // 75f095: push 0xa5a5b8
        R.push(0xde1f64); // 75f09a: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 75f09f: call 0x66f4e0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f0a4: mov dx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 75f0ab: add esp, 0xc
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f0ae: mov ax, word ptr [0xaebdec]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f0b4: mov cx, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75f0bb: push esi
        R.push(0x0); // 75f0bc: push 0
        R.push(0x3ec); // 75f0be: push 0x3ec
        R.push(0x0); // 75f0c3: push 0
        R.push(0xde1f64); // 75f0c5: push 0xde1f64
        R.push((R.edx >>> 0)); // 75f0ca: push edx
        R.push(0x1); // 75f0cb: push 1
        R.push(0x1); // 75f0cd: push 1
        R.push((R.eax >>> 0)); // 75f0cf: push eax
        R.push((R.ecx >>> 0)); // 75f0d0: push ecx
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75f0d1: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 75f0d8: push 0x10
        R.push(0x0); // 75f0da: push 0
        R.push(0x0); // 75f0dc: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 75f0de: lea edx, [eax + eax*2]
        R.push(0x0); // 75f0e1: push 0
        R.push(0x0); // 75f0e3: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 75f0e5: shl edx, 8
        R.push(0x0); // 75f0e8: push 0
        R.push(0x0); // 75f0ea: push 0
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 75f0ec: mov ecx, dword ptr [edx + 0xb74c4c]
        R.push(0x2); // 75f0f2: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75f0f4: call 0x55f990
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 75f0f9: mov ecx, dword ptr [0xb63c98]
        R.push(0x0); // 75f0ff: push 0
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 75f101: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75f106: test eax, eax
        if (!R.zf) { pc = 0x75f208; continue; } // 75f108: jne 0x75f208
        pc = 0x75f10e; continue;
      case 0x75f10e:
        R.push(0xa5a5a8); // 75f10e: push 0xa5a5a8
        R.push(0xde1f64); // 75f113: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75f118: call 0x66f4e0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xb77c7a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f11d: mov ax, word ptr [0xb77c7a]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75f123: add esp, 8
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 75f126: movsx ecx, ax
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 75f129: lea ecx, [ecx + ecx*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75f12c: shl ecx, 8
        R.sub(R.m.u16(((R.ecx + 0xb74c36) | 0) >>> 0), 0x0, 16); // 75f12f: cmp word ptr [ecx + 0xb74c36], 0
        if (!R.zf) { pc = 0x75f18d; continue; } // 75f137: jne 0x75f18d
        pc = 0x75f139; continue;
      case 0x75f139:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 75f139: mov ecx, dword ptr [esp + 0x20]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 75f13d: test ecx, ecx
        if (!R.zf) { pc = 0x75f18d; continue; } // 75f13f: jne 0x75f18d
        pc = 0x75f141; continue;
      case 0x75f141:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f141: mov dx, word ptr [0xaebdea]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f148: mov cx, word ptr [0xaebdec]
        R.push((R.esi >>> 0)); // 75f14f: push esi
        R.push(0x0); // 75f150: push 0
        R.push(0x3ef); // 75f152: push 0x3ef
        R.push(0x0); // 75f157: push 0
        R.push(0xde1f64); // 75f159: push 0xde1f64
        R.push((R.edx >>> 0)); // 75f15e: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f15f: mov dx, word ptr [0xae31aa]
        R.push(0x1); // 75f166: push 1
        R.push(0x1); // 75f168: push 1
        R.push((R.ecx >>> 0)); // 75f16a: push ecx
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 75f16b: movsx eax, ax
        R.push((R.edx >>> 0)); // 75f16e: push edx
        R.push(0x10); // 75f16f: push 0x10
        R.push(0x0); // 75f171: push 0
        R.push(0x0); // 75f173: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75f175: lea eax, [eax + eax*2]
        R.push(0x0); // 75f178: push 0
        R.push(0x0); // 75f17a: push 0
        R.push(0x0); // 75f17c: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75f17e: shl eax, 8
        R.push(0x0); // 75f181: push 0
        R.push(0x2); // 75f183: push 2
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75f185: mov ecx, dword ptr [eax + 0xb74c4c]
        pc = 0x75f1d4; continue; // 75f18b: jmp 0x75f1d4
      case 0x75f18d:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f18d: mov cx, word ptr [0xaebdea]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f194: mov dx, word ptr [0xaebdec]
        R.push((R.esi >>> 0)); // 75f19b: push esi
        R.push(0x0); // 75f19c: push 0
        R.push(0x0); // 75f19e: push 0
        R.push(0x0); // 75f1a0: push 0
        R.push(0xde1f64); // 75f1a2: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75f1a7: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f1a8: mov cx, word ptr [0xae31aa]
        R.push(0x1); // 75f1af: push 1
        R.push(0x21); // 75f1b1: push 0x21
        R.push((R.edx >>> 0)); // 75f1b3: push edx
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 75f1b4: movsx eax, ax
        R.push((R.ecx >>> 0)); // 75f1b7: push ecx
        R.push(0x10); // 75f1b8: push 0x10
        R.push(0x0); // 75f1ba: push 0
        R.push(0x0); // 75f1bc: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 75f1be: lea edx, [eax + eax*2]
        R.push(0x0); // 75f1c1: push 0
        R.push(0x0); // 75f1c3: push 0
        R.push(0x0); // 75f1c5: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 75f1c7: shl edx, 8
        R.push(0x0); // 75f1ca: push 0
        R.push(0x2); // 75f1cc: push 2
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 75f1ce: mov ecx, dword ptr [edx + 0xb74c4c]
        pc = 0x75f1d4; continue;
      case 0x75f1d4:
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75f1d4: call 0x55f990
        R.eax = (R.m.u32(((R.ebp + 0xee) | 0) >>> 0)) | 0; // 75f1d9: mov eax, dword ptr [ebp + 0xee]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75f1df: test eax, eax
        if (R.zf) { pc = 0x75f26b; continue; } // 75f1e1: je 0x75f26b
        pc = 0x75f1e7; continue;
      case 0x75f1e7:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f1e7: mov ax, word ptr [0xae3184]
        R.push(0xffffffff); // 75f1ed: push -1
        R.push(0x0); // 75f1ef: push 0
        R.push(0x42d); // 75f1f1: push 0x42d
        R.m.w16(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 75f1f6: mov word ptr [esp + 0x20], ax
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 75f1fb: mov ecx, dword ptr [esp + 0x20]
        R.push(0x0); // 75f1ff: push 0
        R.push(0xad9c64); // 75f201: push 0xad9c64
        pc = 0x75f237; continue; // 75f206: jmp 0x75f237
      case 0x75f208:
        R.ecx = (0xb74450) | 0; // 75f208: mov ecx, 0xb74450
        R.call(0x7feb70, { n: 0, thisEcx: true, calleeClean: false }); // 75f20d: call 0x7feb70
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 75f212: cmp ax, 1
        if (!R.cLE) { pc = 0x75f26b; continue; } // 75f216: jg 0x75f26b
        pc = 0x75f218; continue;
      case 0x75f218:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f218: mov ax, word ptr [0xae3184]
        R.push(0xffffffff); // 75f21e: push -1
        R.push(0x0); // 75f220: push 0
        R.push(0x3f0); // 75f222: push 0x3f0
        R.m.w16(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 75f227: mov word ptr [esp + 0x20], ax
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 75f22c: mov ecx, dword ptr [esp + 0x20]
        R.push(0x0); // 75f230: push 0
        R.push(0xad9c64); // 75f232: push 0xad9c64
        pc = 0x75f237; continue;
      case 0x75f237:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75f237: movsx eax, word ptr [0xb77c7a]
        R.push((R.ecx >>> 0)); // 75f23e: push ecx
        R.push(0x1); // 75f23f: push 1
        R.push(0x2c); // 75f241: push 0x2c
        R.push(0x0); // 75f243: push 0
        R.push(0x0); // 75f245: push 0
        R.push(0x1); // 75f247: push 1
        R.push(0x0); // 75f249: push 0
        R.push(0x0); // 75f24b: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 75f24d: lea edx, [eax + eax*2]
        R.push(0x0); // 75f250: push 0
        R.push(0x0); // 75f252: push 0
        R.push(0x0); // 75f254: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 75f256: shl edx, 8
        R.push(0x0); // 75f259: push 0
        R.push(0x1); // 75f25b: push 1
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 75f25d: mov ecx, dword ptr [edx + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75f263: call 0x55f990
        R.push((R.eax >>> 0)); // 75f268: push eax
        pc = 0x75f26d; continue; // 75f269: jmp 0x75f26d
      case 0x75f26b:
        R.push(0xffffffff); // 75f26b: push -1
        pc = 0x75f26d; continue;
      case 0x75f26d:
        R.ecx = (0xb74450) | 0; // 75f26d: mov ecx, 0xb74450
        R.call(0x800160, { n: 1, thisEcx: true, calleeClean: true }); // 75f272: call 0x800160
        R.push(0x0); // 75f277: push 0
        R.call(0x838d10, { n: 1, thisEcx: false, calleeClean: false }); // 75f279: call 0x838d10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75f27e: add esp, 4
        R.sub((R.eax >>> 0), 0x1, 32); // 75f281: cmp eax, 1
        if (R.cLE) { pc = 0x75f43f; continue; } // 75f284: jle 0x75f43f
        pc = 0x75f28a; continue;
      case 0x75f28a:
        R.push(0xa5a598); // 75f28a: push 0xa5a598
        R.push(0xde1f64); // 75f28f: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75f294: call 0x66f4e0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f299: mov ax, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75f29f: add esp, 8
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f2a2: mov cx, word ptr [0xaebdec]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f2a9: mov dx, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75f2b0: push esi
        R.push(0x0); // 75f2b1: push 0
        R.push(0x0); // 75f2b3: push 0
        R.push(0x0); // 75f2b5: push 0
        R.push(0xde1f64); // 75f2b7: push 0xde1f64
        R.push((R.eax >>> 0)); // 75f2bc: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75f2bd: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 75f2c4: push 1
        R.push(0x1); // 75f2c6: push 1
        R.push((R.ecx >>> 0)); // 75f2c8: push ecx
        R.push((R.edx >>> 0)); // 75f2c9: push edx
        R.push(0x10); // 75f2ca: push 0x10
        R.push(0x0); // 75f2cc: push 0
        R.push(0x0); // 75f2ce: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75f2d0: lea eax, [eax + eax*2]
        R.push(0x0); // 75f2d3: push 0
        R.push(0x0); // 75f2d5: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75f2d7: shl eax, 8
        R.push(0x0); // 75f2da: push 0
        R.push(0x0); // 75f2dc: push 0
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75f2de: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x2); // 75f2e4: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75f2e6: call 0x55f990
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f2eb: mov cx, word ptr [0xae31aa]
        R.push((R.eax >>> 0)); // 75f2f2: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75f2f3: movsx eax, word ptr [0xb77c7a]
        R.push((R.ecx >>> 0)); // 75f2fa: push ecx
        R.push(0x30); // 75f2fb: push 0x30
        R.push(0x0); // 75f2fd: push 0
        R.push(0x0); // 75f2ff: push 0
        R.push(0x0); // 75f301: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 75f303: lea edx, [eax + eax*2]
        R.push(0x0); // 75f306: push 0
        R.push(0x0); // 75f308: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 75f30a: shl edx, 8
        R.push(0x0); // 75f30d: push 0
        R.push(0x0); // 75f30f: push 0
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 75f311: mov ecx, dword ptr [edx + 0xb74c4c]
        R.push(0x0); // 75f317: push 0
        R.call(0x55fba0, { n: 11, thisEcx: true, calleeClean: true }); // 75f319: call 0x55fba0
        R.ebp = ((R.eax >>> 0)) | 0; // 75f31e: mov ebp, eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 75f320: xor ebx, ebx
        pc = 0x75f322; continue;
      case 0x75f322:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 75f322: mov eax, dword ptr [0xae2364]
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 75f327: sub eax, ebx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 75f329: dec eax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 75f32a: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 75f32d: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 75f330: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 75f333: mov eax, dword ptr [0xae23bc]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 75f338: lea edi, [eax + edx*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75f33b: mov al, byte ptr [eax + edx*2 + 0x5f]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 75f33f: cmp al, 1
        if (!R.zf) { pc = 0x75f3c8; continue; } // 75f341: jne 0x75f3c8
        pc = 0x75f347; continue;
      case 0x75f347:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75f347: movsx eax, word ptr [0xb77c7a]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75f34e: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75f351: shl ecx, 8
        R.sub((R.edi >>> 0), R.m.u32(((R.ecx + 0xb74c26) | 0) >>> 0), 32); // 75f354: cmp edi, dword ptr [ecx + 0xb74c26]
        if (R.zf) { pc = 0x75f3c8; continue; } // 75f35a: je 0x75f3c8
        pc = 0x75f35c; continue;
      case 0x75f35c:
        R.push(0x1); // 75f35c: push 1
        R.edx = (((R.esp + 0xb0) | 0)) | 0; // 75f35e: lea edx, [esp + 0xb0]
        R.push(0xc8); // 75f365: push 0xc8
        R.push((R.edx >>> 0)); // 75f36a: push edx
        R.push((R.edi >>> 0)); // 75f36b: push edi
        R.call(0x53dba0, { n: 4, thisEcx: false, calleeClean: false }); // 75f36c: call 0x53dba0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f371: mov cx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 75f378: add esp, 0x10
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f37b: mov dx, word ptr [0xaebdec]
        R.eax = (((R.esp + 0xac) | 0)) | 0; // 75f382: lea eax, [esp + 0xac]
        R.push((R.ebp >>> 0)); // 75f389: push ebp
        R.push((R.edi >>> 0)); // 75f38a: push edi
        R.push(0x414); // 75f38b: push 0x414
        R.push(0x0); // 75f390: push 0
        R.push((R.eax >>> 0)); // 75f392: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f393: mov ax, word ptr [0xae31aa]
        R.push((R.ecx >>> 0)); // 75f399: push ecx
        R.push(0x1); // 75f39a: push 1
        R.push(0x1); // 75f39c: push 1
        R.push((R.edx >>> 0)); // 75f39e: push edx
        R.push((R.eax >>> 0)); // 75f39f: push eax
        R.push(0x10); // 75f3a0: push 0x10
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75f3a2: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 75f3a9: push 0
        R.push(0x0); // 75f3ab: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75f3ad: lea ecx, [eax + eax*2]
        R.push(0x0); // 75f3b0: push 0
        R.push(0x0); // 75f3b2: push 0
        R.push(0x0); // 75f3b4: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75f3b6: shl ecx, 8
        R.push(0x0); // 75f3b9: push 0
        R.push(0x2); // 75f3bb: push 2
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75f3bd: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75f3c3: call 0x55f990
        pc = 0x75f3c8; continue;
      case 0x75f3c8:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 75f3c8: inc ebx
        R.sub((R.ebx >>> 0), 0x10, 32); // 75f3c9: cmp ebx, 0x10
        if (R.cL) { pc = 0x75f322; continue; } // 75f3cc: jl 0x75f322
        pc = 0x75f3d2; continue;
      case 0x75f3d2:
        R.push(0xad9c64); // 75f3d2: push 0xad9c64
        R.push(0xa5a570); // 75f3d7: push 0xa5a570
        R.push(0xde1f64); // 75f3dc: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 75f3e1: call 0x66f4e0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f3e6: mov dx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 75f3ed: add esp, 0xc
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f3f0: mov ax, word ptr [0xaebdec]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f3f6: mov cx, word ptr [0xae31aa]
        R.push((R.ebp >>> 0)); // 75f3fd: push ebp
        R.push(0x0); // 75f3fe: push 0
        R.push(0x414); // 75f400: push 0x414
        R.push(0x0); // 75f405: push 0
        R.push(0xde1f64); // 75f407: push 0xde1f64
        R.push((R.edx >>> 0)); // 75f40c: push edx
        R.push(0x1); // 75f40d: push 1
        R.push(0x1); // 75f40f: push 1
        R.push((R.eax >>> 0)); // 75f411: push eax
        R.push((R.ecx >>> 0)); // 75f412: push ecx
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75f413: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 75f41a: push 0x10
        R.push(0x0); // 75f41c: push 0
        R.push(0x0); // 75f41e: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 75f420: lea edx, [eax + eax*2]
        R.push(0x0); // 75f423: push 0
        R.push(0x0); // 75f425: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 75f427: shl edx, 8
        R.push(0x0); // 75f42a: push 0
        R.push(0x0); // 75f42c: push 0
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 75f42e: mov ecx, dword ptr [edx + 0xb74c4c]
        R.push(0x2); // 75f434: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75f436: call 0x55f990
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 75f43b: mov ebx, dword ptr [esp + 0x1c]
        pc = 0x75f43f; continue;
      case 0x75f43f:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f43f: mov ax, word ptr [0xaebdea]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f445: mov cx, word ptr [0xaebdec]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f44c: mov dx, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75f453: push esi
        R.push(0x0); // 75f454: push 0
        R.push(0x0); // 75f456: push 0
        R.push(0x0); // 75f458: push 0
        R.push(0x0); // 75f45a: push 0
        R.push((R.eax >>> 0)); // 75f45c: push eax
        R.push(0x1); // 75f45d: push 1
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75f45f: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 75f466: push 1
        R.push((R.ecx >>> 0)); // 75f468: push ecx
        R.push((R.edx >>> 0)); // 75f469: push edx
        R.push(0x1000010); // 75f46a: push 0x1000010
        R.push(0x0); // 75f46f: push 0
        R.push(0x0); // 75f471: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75f473: lea eax, [eax + eax*2]
        R.push(0x0); // 75f476: push 0
        R.push(0x0); // 75f478: push 0
        R.push(0x0); // 75f47a: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75f47c: shl eax, 8
        R.push(0x0); // 75f47f: push 0
        R.push(0x1); // 75f481: push 1
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75f483: mov ecx, dword ptr [eax + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75f489: call 0x55f990
        R.push(0xa5a568); // 75f48e: push 0xa5a568
        R.push(0xde1f64); // 75f493: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75f498: call 0x66f4e0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xb77c7a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f49d: mov ax, word ptr [0xb77c7a]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75f4a3: add esp, 8
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 75f4a6: movsx ecx, ax
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 75f4a9: lea ecx, [ecx + ecx*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75f4ac: shl ecx, 8
        R.sub(R.m.u16(((R.ecx + 0xb74c36) | 0) >>> 0), 0x0, 16); // 75f4af: cmp word ptr [ecx + 0xb74c36], 0
        if (!R.zf) { pc = 0x75f515; continue; } // 75f4b7: jne 0x75f515
        pc = 0x75f4b9; continue;
      case 0x75f4b9:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 75f4b9: mov ecx, dword ptr [esp + 0x20]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 75f4bd: test ecx, ecx
        if (!R.zf) { pc = 0x75f515; continue; } // 75f4bf: jne 0x75f515
        pc = 0x75f4c1; continue;
      case 0x75f4c1:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f4c1: mov dx, word ptr [0xaebdea]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f4c8: mov cx, word ptr [0xaebdec]
        R.push((R.esi >>> 0)); // 75f4cf: push esi
        R.push(0x0); // 75f4d0: push 0
        R.push(0x3f2); // 75f4d2: push 0x3f2
        R.push(0x0); // 75f4d7: push 0
        R.push(0xde1f64); // 75f4d9: push 0xde1f64
        R.push((R.edx >>> 0)); // 75f4de: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f4df: mov dx, word ptr [0xae31aa]
        R.push(0x1); // 75f4e6: push 1
        R.push(0x1); // 75f4e8: push 1
        R.push((R.ecx >>> 0)); // 75f4ea: push ecx
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 75f4eb: movsx eax, ax
        R.push((R.edx >>> 0)); // 75f4ee: push edx
        R.push(0x10); // 75f4ef: push 0x10
        R.push(0x0); // 75f4f1: push 0
        R.push(0x0); // 75f4f3: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75f4f5: lea eax, [eax + eax*2]
        R.push(0x0); // 75f4f8: push 0
        R.push(0x0); // 75f4fa: push 0
        R.push(0x0); // 75f4fc: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75f4fe: shl eax, 8
        R.push(0x0); // 75f501: push 0
        R.push(0x2); // 75f503: push 2
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75f505: mov ecx, dword ptr [eax + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75f50b: call 0x55f990
        pc = 0x75f59e; continue; // 75f510: jmp 0x75f59e
      case 0x75f515:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f515: mov cx, word ptr [0xaebdea]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f51c: mov dx, word ptr [0xaebdec]
        R.push((R.esi >>> 0)); // 75f523: push esi
        R.push(0x0); // 75f524: push 0
        R.push(0x0); // 75f526: push 0
        R.push(0x0); // 75f528: push 0
        R.push(0xde1f64); // 75f52a: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75f52f: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f530: mov cx, word ptr [0xae31aa]
        R.push(0x1); // 75f537: push 1
        R.push(0x21); // 75f539: push 0x21
        R.push((R.edx >>> 0)); // 75f53b: push edx
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 75f53c: movsx eax, ax
        R.push((R.ecx >>> 0)); // 75f53f: push ecx
        R.push(0x10); // 75f540: push 0x10
        R.push(0x0); // 75f542: push 0
        R.push(0x0); // 75f544: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 75f546: lea edx, [eax + eax*2]
        R.push(0x0); // 75f549: push 0
        R.push(0x0); // 75f54b: push 0
        R.push(0x0); // 75f54d: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 75f54f: shl edx, 8
        R.push(0x0); // 75f552: push 0
        R.push(0x2); // 75f554: push 2
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 75f556: mov ecx, dword ptr [edx + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75f55c: call 0x55f990
        pc = 0x75f59e; continue; // 75f561: jmp 0x75f59e
      case 0x75f563:
        R.push(0xa5a558); // 75f563: push 0xa5a558
        R.push(0xde1f64); // 75f568: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75f56d: call 0x66f4e0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebde8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f572: mov ax, word ptr [0xaebde8]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 75f578: mov ecx, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75f57c: add esp, 8
        R.push(0xde1f64); // 75f57f: push 0xde1f64
        R.push((R.eax >>> 0)); // 75f584: push eax
        R.push(0x1); // 75f585: push 1
        R.push(0x2c); // 75f587: push 0x2c
        R.push(0x0); // 75f589: push 0
        R.push(0x1021); // 75f58b: push 0x1021
        R.push((R.ecx >>> 0)); // 75f590: push ecx
        R.push(0x0); // 75f591: push 0
        R.push((R.ebx >>> 0)); // 75f593: push ebx
        R.ecx = (0xb74450) | 0; // 75f594: mov ecx, 0xb74450
        R.call(0x804100, { n: 9, thisEcx: true, calleeClean: true }); // 75f599: call 0x804100
        pc = 0x75f59e; continue;
      case 0x75f59e:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75f59e: mov edi, dword ptr [esp + 0x10]
        R.push(0x98ed18); // 75f5a2: push 0x98ed18
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 75f5a7: inc edi
        R.push(0xde1f64); // 75f5a8: push 0xde1f64
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 75f5ad: mov dword ptr [esp + 0x18], edi
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75f5b1: call 0x66f4e0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f5b6: mov dx, word ptr [0xae3184]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75f5bd: add esp, 8
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75f5c0: mov ecx, dword ptr [esp + 0x10]
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 75f5c4: mov word ptr [esp + 0x14], dx
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 75f5c9: mov eax, dword ptr [esp + 0x14]
        R.push((R.ebx >>> 0)); // 75f5cd: push ebx
        R.push(0x0); // 75f5ce: push 0
        R.push(0x0); // 75f5d0: push 0
        R.push(0x0); // 75f5d2: push 0
        R.push(0xde1f64); // 75f5d4: push 0xde1f64
        R.push((R.eax >>> 0)); // 75f5d9: push eax
        R.push(0x1); // 75f5da: push 1
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75f5dc: movsx eax, word ptr [0xb77c7a]
        R.push(0xc); // 75f5e3: push 0xc
        R.push(0x0); // 75f5e5: push 0
        R.push(0x0); // 75f5e7: push 0
        R.push(0x1021); // 75f5e9: push 0x1021
        R.push((R.ecx >>> 0)); // 75f5ee: push ecx
        R.push(0x0); // 75f5ef: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 75f5f1: lea edx, [eax + eax*2]
        R.push(0x0); // 75f5f4: push 0
        R.push(0x0); // 75f5f6: push 0
        R.push(0x0); // 75f5f8: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 75f5fa: shl edx, 8
        R.push(0x0); // 75f5fd: push 0
        R.push(0x82); // 75f5ff: push 0x82
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 75f604: mov ecx, dword ptr [edx + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75f60a: call 0x55f990
        R.push((R.eax >>> 0)); // 75f60f: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f610: mov ax, word ptr [0xae31aa]
        R.push((R.eax >>> 0)); // 75f616: push eax
        R.push(0x30); // 75f617: push 0x30
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75f619: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 75f620: push 0
        R.push(0x0); // 75f622: push 0
        R.push(0x0); // 75f624: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75f626: lea ecx, [eax + eax*2]
        R.push(0x0); // 75f629: push 0
        R.push(0x0); // 75f62b: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75f62d: shl ecx, 8
        R.push(0x0); // 75f630: push 0
        R.push(0x0); // 75f632: push 0
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75f634: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.push(0x0); // 75f63a: push 0
        R.call(0x55fba0, { n: 11, thisEcx: true, calleeClean: true }); // 75f63c: call 0x55fba0
        R.push(0x0); // 75f641: push 0
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 75f643: mov dword ptr [esp + 0x34], eax
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0xff); // 75f647: mov byte ptr [esp + 0x20], 0xff
        R.call(0x66a0c0, { n: 1, thisEcx: false, calleeClean: false }); // 75f64c: call 0x66a0c0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75f651: add esp, 4
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 75f654: lea ecx, [esp + 0x38]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 75f658: mov dword ptr [esp + 0x18], eax
        R.push(0x0); // 75f65c: push 0
        R.push((R.eax >>> 0)); // 75f65e: push eax
        R.push(0x0); // 75f65f: push 0
        R.call(0x66a280, { n: 3, thisEcx: true, calleeClean: true }); // 75f661: call 0x66a280
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 75f666: mov dword ptr [esp + 0x24], 0
        pc = 0x75f66e; continue;
      case 0x75f66e:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 75f66e: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 75f672: mov eax, dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75f676: mov al, byte ptr [edx + eax]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 75f679: movsx ecx, al
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 75f67c: lea ecx, [ecx + ecx*8]
        R.edi = (((R.ecx * 8 + 0xb63d60) | 0)) | 0; // 75f67f: lea edi, [ecx*8 + 0xb63d60]
        R.ecx = (R.m.u32(((R.ecx * 8 + 0xb63d70) | 0) >>> 0)) | 0; // 75f686: mov ecx, dword ptr [ecx*8 + 0xb63d70]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 75f68d: test ecx, ecx
        if (R.zf) { pc = 0x75fa60; continue; } // 75f68f: je 0x75fa60
        pc = 0x75f695; continue;
      case 0x75f695:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 75f695: test al, al
        if (!R.zf) { pc = 0x75f703; continue; } // 75f697: jne 0x75f703
        pc = 0x75f699; continue;
      case 0x75f699:
        R.push(0xa16284); // 75f699: push 0xa16284
        R.push(0xde1f64); // 75f69e: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75f6a3: call 0x66f4e0
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 75f6a8: mov edx, dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f6ac: mov ax, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75f6b2: add esp, 8
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f6b5: mov cx, word ptr [0xaebdec]
        R.push((R.edx >>> 0)); // 75f6bc: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75f6bd: mov dx, word ptr [0xae31aa]
        R.push(0x0); // 75f6c4: push 0
        R.push(0x0); // 75f6c6: push 0
        R.push(0x0); // 75f6c8: push 0
        R.push(0xde1f64); // 75f6ca: push 0xde1f64
        R.push((R.eax >>> 0)); // 75f6cf: push eax
        R.push(0x1); // 75f6d0: push 1
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75f6d2: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 75f6d9: push 1
        R.push((R.ecx >>> 0)); // 75f6db: push ecx
        R.push((R.edx >>> 0)); // 75f6dc: push edx
        R.push(0x10); // 75f6dd: push 0x10
        R.push(0x0); // 75f6df: push 0
        R.push(0x0); // 75f6e1: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75f6e3: lea eax, [eax + eax*2]
        R.push(0x0); // 75f6e6: push 0
        R.push(0x0); // 75f6e8: push 0
        R.push(0x0); // 75f6ea: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75f6ec: shl eax, 8
        R.push(0x0); // 75f6ef: push 0
        R.push(0x2); // 75f6f1: push 2
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75f6f3: mov ecx, dword ptr [eax + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75f6f9: call 0x55f990
        pc = 0x75f840; continue; // 75f6fe: jmp 0x75f840
      case 0x75f703:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 75f703: cmp al, 1
        if (!R.zf) { pc = 0x75f730; continue; } // 75f705: jne 0x75f730
        pc = 0x75f707; continue;
      case 0x75f707:
        R.push(0xad9c64); // 75f707: push 0xad9c64
        R.push(0xa16248); // 75f70c: push 0xa16248
        R.push(0xde1f64); // 75f711: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 75f716: call 0x66f4e0
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 75f71b: mov ecx, dword ptr [esp + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 75f71f: add esp, 0xc
        R.push(0x0); // 75f722: push 0
        R.push(0x0); // 75f724: push 0
        R.push(0xde1f64); // 75f726: push 0xde1f64
        pc = 0x75f835; continue; // 75f72b: jmp 0x75f835
      case 0x75f730:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 75f730: cmp al, 2
        if (!R.zf) { pc = 0x75f75e; continue; } // 75f732: jne 0x75f75e
        pc = 0x75f734; continue;
      case 0x75f734:
        R.push(0xad9c64); // 75f734: push 0xad9c64
        R.push(0xa16210); // 75f739: push 0xa16210
        R.push(0xde1f64); // 75f73e: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 75f743: call 0x66f4e0
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 75f748: mov edx, dword ptr [esp + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 75f74c: add esp, 0xc
        R.push(0x0); // 75f74f: push 0
        R.push(0x0); // 75f751: push 0
        R.push(0xde1f64); // 75f753: push 0xde1f64
        R.push((R.edx >>> 0)); // 75f758: push edx
        pc = 0x75f836; continue; // 75f759: jmp 0x75f836
      case 0x75f75e:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 75f75e: mov eax, dword ptr [edi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75f761: test eax, eax
        if (R.zf) { pc = 0x75f78a; continue; } // 75f763: je 0x75f78a
        pc = 0x75f765; continue;
      case 0x75f765:
        R.push(0x14); // 75f765: push 0x14
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 75f767: lea ecx, [esp + 0x4c]
        R.push(0x64); // 75f76b: push 0x64
        R.push((R.ecx >>> 0)); // 75f76d: push ecx
        R.push((R.eax >>> 0)); // 75f76e: push eax
        R.call(0x6177f0, { n: 4, thisEcx: false, calleeClean: false }); // 75f76f: call 0x6177f0
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 75f774: mov eax, dword ptr [esp + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 75f778: add esp, 0x10
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 75f77b: lea edx, [esp + 0x48]
        R.push(0x0); // 75f77f: push 0
        R.push(0x0); // 75f781: push 0
        R.push((R.edx >>> 0)); // 75f783: push edx
        R.push((R.eax >>> 0)); // 75f784: push eax
        pc = 0x75f836; continue; // 75f785: jmp 0x75f836
      case 0x75f78a:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 75f78a: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75f78c: test eax, eax
        if (R.zf) { pc = 0x75f9f7; continue; } // 75f78e: je 0x75f9f7
        pc = 0x75f794; continue;
      case 0x75f794:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75f794: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 75f79a: test cl, cl
        if (R.zf) { pc = 0x75fa60; continue; } // 75f79c: je 0x75fa60
        pc = 0x75f7a2; continue;
      case 0x75f7a2:
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 75f7a2: lea ecx, [esp + 0x38]
        R.call(0x66a350, { n: 0, thisEcx: true, calleeClean: false }); // 75f7a6: call 0x66a350
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 75f7ab: cmp al, 1
        if (R.cLE) { pc = 0x75f812; continue; } // 75f7ad: jle 0x75f812
        pc = 0x75f7af; continue;
      case 0x75f7af:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 75f7af: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 75f7b1: push ecx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 75f7b2: lea ecx, [esp + 0x3c]
        R.call(0x66a430, { n: 1, thisEcx: true, calleeClean: true }); // 75f7b6: call 0x66a430
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esp + 0x1c) | 0) >>> 0), 8); // 75f7bb: cmp al, byte ptr [esp + 0x1c]
        if (R.zf) { pc = 0x75f812; continue; } // 75f7bf: je 0x75f812
        pc = 0x75f7c1; continue;
      case 0x75f7c1:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 75f7c1: mov edx, dword ptr [edi]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 75f7c3: lea ecx, [esp + 0x38]
        R.push((R.edx >>> 0)); // 75f7c7: push edx
        R.call(0x66a430, { n: 1, thisEcx: true, calleeClean: true }); // 75f7c8: call 0x66a430
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 75f7cd: mov byte ptr [esp + 0x1c], al
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 75f7d1: lea ecx, [esp + 0x38]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 75f7d5: mov eax, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 75f7d9: push eax
        R.push(0x7d0); // 75f7da: push 0x7d0
        R.push(0xde1f64); // 75f7df: push 0xde1f64
        R.call(0x66a360, { n: 3, thisEcx: false, calleeClean: true }); // 75f7e4: call 0x66a360
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 75f7e9: mov ecx, dword ptr [esp + 0x30]
        R.push(0x0); // 75f7ed: push 0
        R.push(0x0); // 75f7ef: push 0
        R.push(0xde1f64); // 75f7f1: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75f7f6: push ecx
        R.ecx = (0xb74450) | 0; // 75f7f7: mov ecx, 0xb74450
        R.call(0x415640, { n: 4, thisEcx: true, calleeClean: true }); // 75f7fc: call 0x415640
        R.push((R.eax >>> 0)); // 75f801: push eax
        R.ecx = (0xb74450) | 0; // 75f802: mov ecx, 0xb74450
        R.call(0x415600, { n: 1, thisEcx: true, calleeClean: true }); // 75f807: call 0x415600
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 75f80c: mov dword ptr [esp + 0x14], eax
        pc = 0x75f827; continue; // 75f810: jmp 0x75f827
      case 0x75f812:
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 75f812: lea ecx, [esp + 0x38]
        R.call(0x66a350, { n: 0, thisEcx: true, calleeClean: false }); // 75f816: call 0x66a350
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 75f81b: cmp al, 1
        if (!R.zf) { pc = 0x75f827; continue; } // 75f81d: jne 0x75f827
        pc = 0x75f81f; continue;
      case 0x75f81f:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 75f81f: mov edx, dword ptr [esp + 0x30]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 75f823: mov dword ptr [esp + 0x14], edx
        pc = 0x75f827; continue;
      case 0x75f827:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 75f827: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 75f829: mov ecx, dword ptr [esp + 0x14]
        R.push(0x0); // 75f82d: push 0
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 75f82f: add eax, 4
        R.push(0x0); // 75f832: push 0
        R.push((R.eax >>> 0)); // 75f834: push eax
        pc = 0x75f835; continue;
      case 0x75f835:
        R.push((R.ecx >>> 0)); // 75f835: push ecx
        pc = 0x75f836; continue;
      case 0x75f836:
        R.ecx = (0xb74450) | 0; // 75f836: mov ecx, 0xb74450
        R.call(0x415640, { n: 4, thisEcx: true, calleeClean: true }); // 75f83b: call 0x415640
        pc = 0x75f840; continue;
      case 0x75f840:
        R.push((R.eax >>> 0)); // 75f840: push eax
        R.ecx = (0xb74450) | 0; // 75f841: mov ecx, 0xb74450
        R.call(0x415600, { n: 1, thisEcx: true, calleeClean: true }); // 75f846: call 0x415600
        R.esi = ((R.eax >>> 0)) | 0; // 75f84b: mov esi, eax
        R.eax = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 75f84d: mov eax, dword ptr [edi + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75f850: test eax, eax
        if (R.zf) { pc = 0x75f8de; continue; } // 75f852: je 0x75f8de
        pc = 0x75f858; continue;
      case 0x75f858:
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 75f858: mov eax, dword ptr [edi + 0xc]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 75f85b: xor ebp, ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75f85d: test eax, eax
        if (R.cLE) { pc = 0x75f88b; continue; } // 75f85f: jle 0x75f88b
        pc = 0x75f861; continue;
      case 0x75f861:
        R.edx = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 75f861: mov edx, dword ptr [edi + 0x10]
        R.eax = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 75f864: mov eax, dword ptr [edx + ebp*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75f867: test eax, eax
        if (R.zf) { pc = 0x75f883; continue; } // 75f869: je 0x75f883
        pc = 0x75f86b; continue;
      case 0x75f86b:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 75f86b: mov eax, dword ptr [eax + 4]
        R.ecx = (0xb74450) | 0; // 75f86e: mov ecx, 0xb74450
        R.push((R.eax >>> 0)); // 75f873: push eax
        R.eax = (R.add((R.eax >>> 0), 0x38, 32)) | 0; // 75f874: add eax, 0x38
        R.push(0x7d0); // 75f877: push 0x7d0
        R.push((R.eax >>> 0)); // 75f87c: push eax
        R.push((R.esi >>> 0)); // 75f87d: push esi
        R.call(0x415640, { n: 4, thisEcx: true, calleeClean: true }); // 75f87e: call 0x415640
        pc = 0x75f883; continue;
      case 0x75f883:
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 75f883: mov eax, dword ptr [edi + 0xc]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 75f886: inc ebp
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 75f887: cmp ebp, eax
        if (R.cL) { pc = 0x75f861; continue; } // 75f889: jl 0x75f861
        pc = 0x75f88b; continue;
      case 0x75f88b:
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 75f88b: mov edi, dword ptr [edi]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 75f88d: test edi, edi
        if (R.zf) { pc = 0x75f8de; continue; } // 75f88f: je 0x75f8de
        pc = 0x75f891; continue;
      case 0x75f891:
        R.ecx = (R.m.u32(((0xad9c60) | 0) >>> 0)) | 0; // 75f891: mov ecx, dword ptr [0xad9c60]
        R.push((R.edi >>> 0)); // 75f897: push edi
        R.call(0x414340, { n: 1, thisEcx: false, calleeClean: true }); // 75f898: call 0x414340
        R.edi = ((R.eax >>> 0)) | 0; // 75f89d: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 75f89f: test edi, edi
        if (R.zf) { pc = 0x75f8de; continue; } // 75f8a1: je 0x75f8de
        pc = 0x75f8a3; continue;
      case 0x75f8a3:
        R.push((R.esi >>> 0)); // 75f8a3: push esi
        R.ecx = (0xb74450) | 0; // 75f8a4: mov ecx, 0xb74450
        R.call(0x761260, { n: 1, thisEcx: true, calleeClean: true }); // 75f8a9: call 0x761260
        R.push(0x99c0a8); // 75f8ae: push 0x99c0a8
        R.push(0xde1f64); // 75f8b3: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75f8b8: call 0x66f4e0
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 75f8bd: mov eax, dword ptr [edi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75f8c0: add esp, 8
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 75f8c3: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.ecx + 0x5) | 0) >>> 0)) | 0; // 75f8c5: mov edx, dword ptr [ecx + 5]
        R.ecx = (0xb74450) | 0; // 75f8c8: mov ecx, 0xb74450
        R.push((R.edx >>> 0)); // 75f8cd: push edx
        R.push(0x7d4); // 75f8ce: push 0x7d4
        R.push(0xde1f64); // 75f8d3: push 0xde1f64
        R.push((R.esi >>> 0)); // 75f8d8: push esi
        R.call(0x415640, { n: 4, thisEcx: true, calleeClean: true }); // 75f8d9: call 0x415640
        pc = 0x75f8de; continue;
      case 0x75f8de:
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 75f8de: mov ebp, dword ptr [esp + 0x24]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 75f8e2: mov edi, dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75f8e6: mov al, byte ptr [edi + ebp]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 75f8e9: test al, al
        if (R.zf) { pc = 0x75f8f5; continue; } // 75f8eb: je 0x75f8f5
        pc = 0x75f8ed; continue;
      case 0x75f8ed:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 75f8ed: cmp al, 1
        if (!R.zf) { pc = 0x75f97b; continue; } // 75f8ef: jne 0x75f97b
        pc = 0x75f8f5; continue;
      case 0x75f8f5:
        R.push((R.esi >>> 0)); // 75f8f5: push esi
        R.ecx = (0xb74450) | 0; // 75f8f6: mov ecx, 0xb74450
        R.call(0x761260, { n: 1, thisEcx: true, calleeClean: true }); // 75f8fb: call 0x761260
        R.sub(R.m.u8(((R.edi + R.ebp) | 0) >>> 0), 0x0, 8); // 75f900: cmp byte ptr [edi + ebp], 0
        if (!R.zf) { pc = 0x75f912; continue; } // 75f904: jne 0x75f912
        pc = 0x75f906; continue;
      case 0x75f906:
        R.eax = (R.m.u32(((0xad9c60) | 0) >>> 0)) | 0; // 75f906: mov eax, dword ptr [0xad9c60]
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 75f90b: mov ecx, dword ptr [eax + 8]
        R.edi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 75f90e: mov edi, dword ptr [ecx]
        pc = 0x75f91e; continue; // 75f910: jmp 0x75f91e
      case 0x75f912:
        R.edx = (R.m.u32(((0xad9c60) | 0) >>> 0)) | 0; // 75f912: mov edx, dword ptr [0xad9c60]
        R.eax = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 75f918: mov eax, dword ptr [edx + 8]
        R.edi = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 75f91b: mov edi, dword ptr [eax + 4]
        pc = 0x75f91e; continue;
      case 0x75f91e:
        R.push(0x99c0a8); // 75f91e: push 0x99c0a8
        R.push(0xde1f64); // 75f923: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75f928: call 0x66f4e0
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 75f92d: mov ecx, dword ptr [edi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75f930: add esp, 8
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 75f933: mov edx, dword ptr [ecx]
        R.ecx = (0xb74450) | 0; // 75f935: mov ecx, 0xb74450
        R.eax = (R.m.u32(((R.edx + 0x5) | 0) >>> 0)) | 0; // 75f93a: mov eax, dword ptr [edx + 5]
        R.push((R.eax >>> 0)); // 75f93d: push eax
        R.push(0x7d4); // 75f93e: push 0x7d4
        R.push(0xde1f64); // 75f943: push 0xde1f64
        R.push((R.esi >>> 0)); // 75f948: push esi
        R.call(0x415640, { n: 4, thisEcx: true, calleeClean: true }); // 75f949: call 0x415640
        R.push(0xa5a548); // 75f94e: push 0xa5a548
        R.push(0xde1f64); // 75f953: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75f958: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75f95d: add esp, 8
        R.ecx = (0xb74450) | 0; // 75f960: mov ecx, 0xb74450
        R.push(0x0); // 75f965: push 0
        R.push(0x3f3); // 75f967: push 0x3f3
        R.push(0xde1f64); // 75f96c: push 0xde1f64
        R.push((R.esi >>> 0)); // 75f971: push esi
        R.call(0x415640, { n: 4, thisEcx: true, calleeClean: true }); // 75f972: call 0x415640
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 75f977: mov edi, dword ptr [esp + 0x18]
        pc = 0x75f97b; continue;
      case 0x75f97b:
        R.sub(R.m.u8(((R.edi + R.ebp) | 0) >>> 0), 0x3, 8); // 75f97b: cmp byte ptr [edi + ebp], 3
        if (!R.zf) { pc = 0x75fa60; continue; } // 75f97f: jne 0x75fa60
        pc = 0x75f985; continue;
      case 0x75f985:
        R.push((R.esi >>> 0)); // 75f985: push esi
        R.ecx = (0xb74450) | 0; // 75f986: mov ecx, 0xb74450
        R.call(0x761260, { n: 1, thisEcx: true, calleeClean: true }); // 75f98b: call 0x761260
        R.ecx = (R.m.u32(((0xad9c60) | 0) >>> 0)) | 0; // 75f990: mov ecx, dword ptr [0xad9c60]
        R.push(0x99c0a8); // 75f996: push 0x99c0a8
        R.push(0xde1f64); // 75f99b: push 0xde1f64
        R.edx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 75f9a0: mov edx, dword ptr [ecx + 8]
        R.edi = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 75f9a3: mov edi, dword ptr [edx + 8]
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75f9a6: call 0x66f4e0
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 75f9ab: mov eax, dword ptr [edi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75f9ae: add esp, 8
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 75f9b1: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.ecx + 0x5) | 0) >>> 0)) | 0; // 75f9b3: mov edx, dword ptr [ecx + 5]
        R.ecx = (0xb74450) | 0; // 75f9b6: mov ecx, 0xb74450
        R.push((R.edx >>> 0)); // 75f9bb: push edx
        R.push(0x7d4); // 75f9bc: push 0x7d4
        R.push(0xde1f64); // 75f9c1: push 0xde1f64
        R.push((R.esi >>> 0)); // 75f9c6: push esi
        R.call(0x415640, { n: 4, thisEcx: true, calleeClean: true }); // 75f9c7: call 0x415640
        R.push(0x99c924); // 75f9cc: push 0x99c924
        R.push(0xde1f64); // 75f9d1: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75f9d6: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75f9db: add esp, 8
        R.ecx = (0xb74450) | 0; // 75f9de: mov ecx, 0xb74450
        R.push(0x0); // 75f9e3: push 0
        R.push(0x40c); // 75f9e5: push 0x40c
        R.push(0xde1f64); // 75f9ea: push 0xde1f64
        R.push((R.esi >>> 0)); // 75f9ef: push esi
        R.call(0x415640, { n: 4, thisEcx: true, calleeClean: true }); // 75f9f0: call 0x415640
        pc = 0x75fa60; continue; // 75f9f5: jmp 0x75fa60
      case 0x75f9f7:
        R.eax = (((R.esp + 0x174) | 0)) | 0; // 75f9f7: lea eax, [esp + 0x174]
        R.ecx = (((R.esp + 0x274) | 0)) | 0; // 75f9fe: lea ecx, [esp + 0x274]
        R.push((R.eax >>> 0)); // 75fa05: push eax
        R.push((R.ecx >>> 0)); // 75fa06: push ecx
        R.push(0x0); // 75fa07: push 0
        R.push(0x0); // 75fa09: push 0
        R.push(0xa5a51c); // 75fa0b: push 0xa5a51c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 75fa10: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 75fa15: add esp, 0x14
        R.edx = (((R.esp + 0x174) | 0)) | 0; // 75fa18: lea edx, [esp + 0x174]
        R.eax = (((R.esp + 0x274) | 0)) | 0; // 75fa1f: lea eax, [esp + 0x274]
        R.push(0xd3f); // 75fa26: push 0xd3f
        R.push((R.edx >>> 0)); // 75fa2b: push edx
        R.push((R.eax >>> 0)); // 75fa2c: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 75fa2d: call 0x90d130
        R.push((R.eax >>> 0)); // 75fa32: push eax
        R.push(0x9870e8); // 75fa33: push 0x9870e8
        R.push(0xae24d0); // 75fa38: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 75fa3d: call 0x944c9f
        R.push(0x0); // 75fa42: push 0
        R.push(0xae24d0); // 75fa44: push 0xae24d0
        R.push(0x9870e0); // 75fa49: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 75fa4e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 75fa53: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 75fa56: mov dword ptr [0xb67a34], 0
        pc = 0x75fa60; continue;
      case 0x75fa60:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 75fa60: mov eax, dword ptr [esp + 0x24]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 75fa64: inc eax
        R.sub((R.eax >>> 0), 0x23, 32); // 75fa65: cmp eax, 0x23
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 75fa68: mov dword ptr [esp + 0x24], eax
        if (R.cL) { pc = 0x75f66e; continue; } // 75fa6c: jl 0x75f66e
        pc = 0x75fa72; continue;
      case 0x75fa72:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75fa72: mov eax, dword ptr [esp + 0x10]
        R.push(0xa5a50c); // 75fa76: push 0xa5a50c
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 75fa7b: inc eax
        R.push(0xde1f64); // 75fa7c: push 0xde1f64
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 75fa81: mov dword ptr [esp + 0x18], eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75fa85: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fa8a: mov cx, word ptr [0xae3184]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75fa91: add esp, 8
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75fa94: mov eax, dword ptr [esp + 0x10]
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 75fa98: mov word ptr [esp + 0x14], cx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 75fa9d: mov edx, dword ptr [esp + 0x14]
        R.push((R.ebx >>> 0)); // 75faa1: push ebx
        R.push(0x0); // 75faa2: push 0
        R.push(0x0); // 75faa4: push 0
        R.push(0x0); // 75faa6: push 0
        R.push(0xde1f64); // 75faa8: push 0xde1f64
        R.push((R.edx >>> 0)); // 75faad: push edx
        R.push(0x1); // 75faae: push 1
        R.push(0xc); // 75fab0: push 0xc
        R.push(0x0); // 75fab2: push 0
        R.push(0x0); // 75fab4: push 0
        R.push(0x1021); // 75fab6: push 0x1021
        R.push((R.eax >>> 0)); // 75fabb: push eax
        R.push(0x0); // 75fabc: push 0
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75fabe: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 75fac5: push 0
        R.push(0x0); // 75fac7: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75fac9: lea ecx, [eax + eax*2]
        R.push(0x0); // 75facc: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75face: shl ecx, 8
        R.push(0x0); // 75fad1: push 0
        R.push(0x82); // 75fad3: push 0x82
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75fad8: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75fade: call 0x55f990
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fae3: mov dx, word ptr [0xae31aa]
        R.push((R.eax >>> 0)); // 75faea: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75faeb: movsx eax, word ptr [0xb77c7a]
        R.push((R.edx >>> 0)); // 75faf2: push edx
        R.push(0x30); // 75faf3: push 0x30
        R.push(0x0); // 75faf5: push 0
        R.push(0x0); // 75faf7: push 0
        R.push(0x0); // 75faf9: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75fafb: lea eax, [eax + eax*2]
        R.push(0x0); // 75fafe: push 0
        R.push(0x0); // 75fb00: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75fb02: shl eax, 8
        R.push(0x0); // 75fb05: push 0
        R.push(0x0); // 75fb07: push 0
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75fb09: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x0); // 75fb0f: push 0
        R.call(0x55fba0, { n: 11, thisEcx: true, calleeClean: true }); // 75fb11: call 0x55fba0
        R.push(0x9c9f64); // 75fb16: push 0x9c9f64
        R.push(0xde1f64); // 75fb1b: push 0xde1f64
        R.esi = ((R.eax >>> 0)) | 0; // 75fb20: mov esi, eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75fb22: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fb27: mov cx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75fb2e: add esp, 8
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fb31: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fb38: mov ax, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75fb3e: push esi
        R.push(0x0); // 75fb3f: push 0
        R.push(0x0); // 75fb41: push 0
        R.push(0x0); // 75fb43: push 0
        R.push(0xde1f64); // 75fb45: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75fb4a: push ecx
        R.push(0x1); // 75fb4b: push 1
        R.push(0x1); // 75fb4d: push 1
        R.push((R.edx >>> 0)); // 75fb4f: push edx
        R.push((R.eax >>> 0)); // 75fb50: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75fb51: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 75fb58: push 0x10
        R.push(0x0); // 75fb5a: push 0
        R.push(0x0); // 75fb5c: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75fb5e: lea ecx, [eax + eax*2]
        R.push(0x0); // 75fb61: push 0
        R.push(0x0); // 75fb63: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75fb65: shl ecx, 8
        R.push(0x0); // 75fb68: push 0
        R.push(0x0); // 75fb6a: push 0
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75fb6c: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.push(0x2); // 75fb72: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75fb74: call 0x55f990
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fb79: mov dx, word ptr [0xae31aa]
        R.push((R.eax >>> 0)); // 75fb80: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75fb81: movsx eax, word ptr [0xb77c7a]
        R.push((R.edx >>> 0)); // 75fb88: push edx
        R.push(0x30); // 75fb89: push 0x30
        R.push(0x0); // 75fb8b: push 0
        R.push(0x0); // 75fb8d: push 0
        R.push(0x0); // 75fb8f: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75fb91: lea eax, [eax + eax*2]
        R.push(0x0); // 75fb94: push 0
        R.push(0x0); // 75fb96: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75fb98: shl eax, 8
        R.push(0x0); // 75fb9b: push 0
        R.push(0x0); // 75fb9d: push 0
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75fb9f: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x0); // 75fba5: push 0
        R.call(0x55fba0, { n: 11, thisEcx: true, calleeClean: true }); // 75fba7: call 0x55fba0
        R.push(0x0); // 75fbac: push 0
        R.push(0x3f4); // 75fbae: push 0x3f4
        R.push((R.eax >>> 0)); // 75fbb3: push eax
        R.call(0x765010, { n: 3, thisEcx: false, calleeClean: false }); // 75fbb4: call 0x765010
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 75fbb9: add esp, 0xc
        R.push(0x9c9f58); // 75fbbc: push 0x9c9f58
        R.push(0xde1f64); // 75fbc1: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75fbc6: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fbcb: mov cx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75fbd2: add esp, 8
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fbd5: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fbdc: mov ax, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75fbe2: push esi
        R.push(0x0); // 75fbe3: push 0
        R.push(0x0); // 75fbe5: push 0
        R.push(0x0); // 75fbe7: push 0
        R.push(0xde1f64); // 75fbe9: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75fbee: push ecx
        R.push(0x1); // 75fbef: push 1
        R.push(0x1); // 75fbf1: push 1
        R.push((R.edx >>> 0)); // 75fbf3: push edx
        R.push((R.eax >>> 0)); // 75fbf4: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75fbf5: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 75fbfc: push 0x10
        R.push(0x0); // 75fbfe: push 0
        R.push(0x0); // 75fc00: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75fc02: lea ecx, [eax + eax*2]
        R.push(0x0); // 75fc05: push 0
        R.push(0x0); // 75fc07: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75fc09: shl ecx, 8
        R.push(0x0); // 75fc0c: push 0
        R.push(0x0); // 75fc0e: push 0
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75fc10: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.push(0x2); // 75fc16: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75fc18: call 0x55f990
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fc1d: mov dx, word ptr [0xae31aa]
        R.push((R.eax >>> 0)); // 75fc24: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75fc25: movsx eax, word ptr [0xb77c7a]
        R.push((R.edx >>> 0)); // 75fc2c: push edx
        R.push(0x30); // 75fc2d: push 0x30
        R.push(0x0); // 75fc2f: push 0
        R.push(0x0); // 75fc31: push 0
        R.push(0x0); // 75fc33: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75fc35: lea eax, [eax + eax*2]
        R.push(0x0); // 75fc38: push 0
        R.push(0x0); // 75fc3a: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75fc3c: shl eax, 8
        R.push(0x0); // 75fc3f: push 0
        R.push(0x0); // 75fc41: push 0
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75fc43: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x0); // 75fc49: push 0
        R.call(0x55fba0, { n: 11, thisEcx: true, calleeClean: true }); // 75fc4b: call 0x55fba0
        R.push(0x0); // 75fc50: push 0
        R.push(0x3f5); // 75fc52: push 0x3f5
        R.push((R.eax >>> 0)); // 75fc57: push eax
        R.call(0x765010, { n: 3, thisEcx: false, calleeClean: false }); // 75fc58: call 0x765010
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 75fc5d: add esp, 0xc
        R.push(0x9c9f4c); // 75fc60: push 0x9c9f4c
        R.push(0xde1f64); // 75fc65: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75fc6a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75fc6f: add esp, 8
        R.push((R.esi >>> 0)); // 75fc72: push esi
        R.push(0x0); // 75fc73: push 0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fc75: mov cx, word ptr [0xaebdea]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fc7c: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fc83: mov ax, word ptr [0xae31aa]
        R.push(0x0); // 75fc89: push 0
        R.push(0x0); // 75fc8b: push 0
        R.push(0xde1f64); // 75fc8d: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75fc92: push ecx
        R.push(0x1); // 75fc93: push 1
        R.push(0x1); // 75fc95: push 1
        R.push((R.edx >>> 0)); // 75fc97: push edx
        R.push((R.eax >>> 0)); // 75fc98: push eax
        R.push(0x10); // 75fc99: push 0x10
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75fc9b: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 75fca2: push 0
        R.push(0x0); // 75fca4: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75fca6: lea ecx, [eax + eax*2]
        R.push(0x0); // 75fca9: push 0
        R.push(0x0); // 75fcab: push 0
        R.push(0x0); // 75fcad: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75fcaf: shl ecx, 8
        R.push(0x0); // 75fcb2: push 0
        R.push(0x2); // 75fcb4: push 2
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75fcb6: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75fcbc: call 0x55f990
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fcc1: mov dx, word ptr [0xae31aa]
        R.push((R.eax >>> 0)); // 75fcc8: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75fcc9: movsx eax, word ptr [0xb77c7a]
        R.push((R.edx >>> 0)); // 75fcd0: push edx
        R.push(0x30); // 75fcd1: push 0x30
        R.push(0x0); // 75fcd3: push 0
        R.push(0x0); // 75fcd5: push 0
        R.push(0x0); // 75fcd7: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75fcd9: lea eax, [eax + eax*2]
        R.push(0x0); // 75fcdc: push 0
        R.push(0x0); // 75fcde: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75fce0: shl eax, 8
        R.push(0x0); // 75fce3: push 0
        R.push(0x0); // 75fce5: push 0
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75fce7: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x0); // 75fced: push 0
        R.call(0x55fba0, { n: 11, thisEcx: true, calleeClean: true }); // 75fcef: call 0x55fba0
        R.push(0x0); // 75fcf4: push 0
        R.push(0x3f6); // 75fcf6: push 0x3f6
        R.push((R.eax >>> 0)); // 75fcfb: push eax
        R.call(0x765010, { n: 3, thisEcx: false, calleeClean: false }); // 75fcfc: call 0x765010
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 75fd01: add esp, 0xc
        R.push(0x990f4c); // 75fd04: push 0x990f4c
        R.push(0xde1f64); // 75fd09: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75fd0e: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fd13: mov cx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75fd1a: add esp, 8
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fd1d: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fd24: mov ax, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75fd2a: push esi
        R.push(0x0); // 75fd2b: push 0
        R.push(0x0); // 75fd2d: push 0
        R.push(0x0); // 75fd2f: push 0
        R.push(0xde1f64); // 75fd31: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75fd36: push ecx
        R.push(0x1); // 75fd37: push 1
        R.push(0x1); // 75fd39: push 1
        R.push((R.edx >>> 0)); // 75fd3b: push edx
        R.push((R.eax >>> 0)); // 75fd3c: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75fd3d: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 75fd44: push 0x10
        R.push(0x0); // 75fd46: push 0
        R.push(0x0); // 75fd48: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75fd4a: lea ecx, [eax + eax*2]
        R.push(0x0); // 75fd4d: push 0
        R.push(0x0); // 75fd4f: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75fd51: shl ecx, 8
        R.push(0x0); // 75fd54: push 0
        R.push(0x0); // 75fd56: push 0
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75fd58: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.push(0x2); // 75fd5e: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75fd60: call 0x55f990
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fd65: mov dx, word ptr [0xae31aa]
        R.push((R.eax >>> 0)); // 75fd6c: push eax
        R.push((R.edx >>> 0)); // 75fd6d: push edx
        R.push(0x30); // 75fd6e: push 0x30
        R.push(0x0); // 75fd70: push 0
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75fd72: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 75fd79: push 0
        R.push(0x0); // 75fd7b: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75fd7d: lea eax, [eax + eax*2]
        R.push(0x0); // 75fd80: push 0
        R.push(0x0); // 75fd82: push 0
        R.push(0x0); // 75fd84: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75fd86: shl eax, 8
        R.push(0x0); // 75fd89: push 0
        R.push(0x0); // 75fd8b: push 0
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75fd8d: mov ecx, dword ptr [eax + 0xb74c4c]
        R.call(0x55fba0, { n: 11, thisEcx: true, calleeClean: true }); // 75fd93: call 0x55fba0
        R.push(0x0); // 75fd98: push 0
        R.push(0x3f7); // 75fd9a: push 0x3f7
        R.push((R.eax >>> 0)); // 75fd9f: push eax
        R.call(0x7651e0, { n: 3, thisEcx: false, calleeClean: false }); // 75fda0: call 0x7651e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 75fda5: add esp, 0xc
        R.push(0x9c9f40); // 75fda8: push 0x9c9f40
        R.push(0xde1f64); // 75fdad: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75fdb2: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fdb7: mov cx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75fdbe: add esp, 8
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fdc1: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fdc8: mov ax, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75fdce: push esi
        R.push(0x0); // 75fdcf: push 0
        R.push(0x0); // 75fdd1: push 0
        R.push(0x0); // 75fdd3: push 0
        R.push(0xde1f64); // 75fdd5: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75fdda: push ecx
        R.push(0x1); // 75fddb: push 1
        R.push(0x1); // 75fddd: push 1
        R.push((R.edx >>> 0)); // 75fddf: push edx
        R.push((R.eax >>> 0)); // 75fde0: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75fde1: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 75fde8: push 0x10
        R.push(0x0); // 75fdea: push 0
        R.push(0x0); // 75fdec: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75fdee: lea ecx, [eax + eax*2]
        R.push(0x0); // 75fdf1: push 0
        R.push(0x0); // 75fdf3: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75fdf5: shl ecx, 8
        R.push(0x0); // 75fdf8: push 0
        R.push(0x0); // 75fdfa: push 0
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75fdfc: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.push(0x2); // 75fe02: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75fe04: call 0x55f990
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fe09: mov dx, word ptr [0xae31aa]
        R.push((R.eax >>> 0)); // 75fe10: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75fe11: movsx eax, word ptr [0xb77c7a]
        R.push((R.edx >>> 0)); // 75fe18: push edx
        R.push(0x30); // 75fe19: push 0x30
        R.push(0x0); // 75fe1b: push 0
        R.push(0x0); // 75fe1d: push 0
        R.push(0x0); // 75fe1f: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75fe21: lea eax, [eax + eax*2]
        R.push(0x0); // 75fe24: push 0
        R.push(0x0); // 75fe26: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75fe28: shl eax, 8
        R.push(0x0); // 75fe2b: push 0
        R.push(0x0); // 75fe2d: push 0
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75fe2f: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x0); // 75fe35: push 0
        R.call(0x55fba0, { n: 11, thisEcx: true, calleeClean: true }); // 75fe37: call 0x55fba0
        R.push(0x0); // 75fe3c: push 0
        R.push(0x3f8); // 75fe3e: push 0x3f8
        R.push((R.eax >>> 0)); // 75fe43: push eax
        R.call(0x7651e0, { n: 3, thisEcx: false, calleeClean: false }); // 75fe44: call 0x7651e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 75fe49: add esp, 0xc
        R.push(0xad9c64); // 75fe4c: push 0xad9c64
        R.push(0x9c9f1c); // 75fe51: push 0x9c9f1c
        R.push(0xde1f64); // 75fe56: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 75fe5b: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fe60: mov cx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 75fe67: add esp, 0xc
        R.push((R.esi >>> 0)); // 75fe6a: push esi
        R.push(0x0); // 75fe6b: push 0
        R.push(0x0); // 75fe6d: push 0
        R.push(0x0); // 75fe6f: push 0
        R.push(0xde1f64); // 75fe71: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75fe76: push ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fe77: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75fe7e: mov ax, word ptr [0xae31aa]
        R.push(0x1); // 75fe84: push 1
        R.push(0x1); // 75fe86: push 1
        R.push((R.edx >>> 0)); // 75fe88: push edx
        R.push((R.eax >>> 0)); // 75fe89: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75fe8a: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 75fe91: push 0x10
        R.push(0x0); // 75fe93: push 0
        R.push(0x0); // 75fe95: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75fe97: lea ecx, [eax + eax*2]
        R.push(0x0); // 75fe9a: push 0
        R.push(0x0); // 75fe9c: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75fe9e: shl ecx, 8
        R.push(0x0); // 75fea1: push 0
        R.push(0x0); // 75fea3: push 0
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75fea5: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.push(0x2); // 75feab: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75fead: call 0x55f990
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75feb2: mov dx, word ptr [0xae31aa]
        R.push((R.eax >>> 0)); // 75feb9: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75feba: movsx eax, word ptr [0xb77c7a]
        R.push((R.edx >>> 0)); // 75fec1: push edx
        R.push(0x30); // 75fec2: push 0x30
        R.push(0x0); // 75fec4: push 0
        R.push(0x0); // 75fec6: push 0
        R.push(0x0); // 75fec8: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75feca: lea eax, [eax + eax*2]
        R.push(0x0); // 75fecd: push 0
        R.push(0x0); // 75fecf: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75fed1: shl eax, 8
        R.push(0x0); // 75fed4: push 0
        R.push(0x0); // 75fed6: push 0
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75fed8: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x0); // 75fede: push 0
        R.call(0x55fba0, { n: 11, thisEcx: true, calleeClean: true }); // 75fee0: call 0x55fba0
        R.push(0x0); // 75fee5: push 0
        R.push(0x3f9); // 75fee7: push 0x3f9
        R.push((R.eax >>> 0)); // 75feec: push eax
        R.call(0x765010, { n: 3, thisEcx: false, calleeClean: false }); // 75feed: call 0x765010
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 75fef2: mov eax, dword ptr [esp + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 75fef6: add esp, 0xc
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 75fef9: inc eax
        R.push(0xa5a504); // 75fefa: push 0xa5a504
        R.push(0xde1f64); // 75feff: push 0xde1f64
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 75ff04: mov dword ptr [esp + 0x18], eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75ff08: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ff0d: mov cx, word ptr [0xae3184]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75ff14: add esp, 8
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 75ff17: mov eax, dword ptr [esp + 0x10]
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 75ff1b: mov word ptr [esp + 0x14], cx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 75ff20: mov edx, dword ptr [esp + 0x14]
        R.push((R.ebx >>> 0)); // 75ff24: push ebx
        R.push(0x0); // 75ff25: push 0
        R.push(0x0); // 75ff27: push 0
        R.push(0x0); // 75ff29: push 0
        R.push(0xde1f64); // 75ff2b: push 0xde1f64
        R.push((R.edx >>> 0)); // 75ff30: push edx
        R.push(0x1); // 75ff31: push 1
        R.push(0xc); // 75ff33: push 0xc
        R.push(0x0); // 75ff35: push 0
        R.push(0x0); // 75ff37: push 0
        R.push(0x1021); // 75ff39: push 0x1021
        R.push((R.eax >>> 0)); // 75ff3e: push eax
        R.push(0x0); // 75ff3f: push 0
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75ff41: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 75ff48: push 0
        R.push(0x0); // 75ff4a: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75ff4c: lea ecx, [eax + eax*2]
        R.push(0x0); // 75ff4f: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75ff51: shl ecx, 8
        R.push(0x0); // 75ff54: push 0
        R.push(0x82); // 75ff56: push 0x82
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75ff5b: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75ff61: call 0x55f990
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ff66: mov dx, word ptr [0xae31aa]
        R.push((R.eax >>> 0)); // 75ff6d: push eax
        R.push((R.edx >>> 0)); // 75ff6e: push edx
        R.push(0x30); // 75ff6f: push 0x30
        R.push(0x0); // 75ff71: push 0
        R.push(0x0); // 75ff73: push 0
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75ff75: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 75ff7c: push 0
        R.push(0x0); // 75ff7e: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 75ff80: lea eax, [eax + eax*2]
        R.push(0x0); // 75ff83: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 75ff85: shl eax, 8
        R.push(0x0); // 75ff88: push 0
        R.push(0x0); // 75ff8a: push 0
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 75ff8c: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x0); // 75ff92: push 0
        R.call(0x55fba0, { n: 11, thisEcx: true, calleeClean: true }); // 75ff94: call 0x55fba0
        R.push(0x9ca010); // 75ff99: push 0x9ca010
        R.push(0xde1f64); // 75ff9e: push 0xde1f64
        R.esi = ((R.eax >>> 0)) | 0; // 75ffa3: mov esi, eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 75ffa5: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ffaa: mov cx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75ffb1: add esp, 8
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ffb4: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75ffbb: mov ax, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 75ffc1: push esi
        R.push(0x1); // 75ffc2: push 1
        R.push(0x3fa); // 75ffc4: push 0x3fa
        R.push(0x0); // 75ffc9: push 0
        R.push(0xde1f64); // 75ffcb: push 0xde1f64
        R.push((R.ecx >>> 0)); // 75ffd0: push ecx
        R.push(0x1); // 75ffd1: push 1
        R.push(0x1); // 75ffd3: push 1
        R.push((R.edx >>> 0)); // 75ffd5: push edx
        R.push((R.eax >>> 0)); // 75ffd6: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 75ffd7: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 75ffde: push 0x10
        R.push(0x0); // 75ffe0: push 0
        R.push(0x0); // 75ffe2: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 75ffe4: lea ecx, [eax + eax*2]
        R.push(0x0); // 75ffe7: push 0
        R.push(0x0); // 75ffe9: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 75ffeb: shl ecx, 8
        R.push(0x0); // 75ffee: push 0
        R.push(0x0); // 75fff0: push 0
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 75fff2: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.push(0x2); // 75fff8: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 75fffa: call 0x55f990
        R.push(0x9ca08c); // 75ffff: push 0x9ca08c
        R.push(0xde1f64); // 760004: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 760009: call 0x66f4e0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76000e: mov dx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 760015: add esp, 8
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760018: mov ax, word ptr [0xaebdec]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76001e: mov cx, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 760025: push esi
        R.push(0x2); // 760026: push 2
        R.push(0x3fa); // 760028: push 0x3fa
        R.push(0x0); // 76002d: push 0
        R.push(0xde1f64); // 76002f: push 0xde1f64
        R.push((R.edx >>> 0)); // 760034: push edx
        R.push(0x1); // 760035: push 1
        R.push(0x1); // 760037: push 1
        R.push((R.eax >>> 0)); // 760039: push eax
        R.push((R.ecx >>> 0)); // 76003a: push ecx
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 76003b: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 760042: push 0x10
        R.push(0x0); // 760044: push 0
        R.push(0x0); // 760046: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 760048: lea edx, [eax + eax*2]
        R.push(0x0); // 76004b: push 0
        R.push(0x0); // 76004d: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 76004f: shl edx, 8
        R.push(0x0); // 760052: push 0
        R.push(0x0); // 760054: push 0
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 760056: mov ecx, dword ptr [edx + 0xb74c4c]
        R.push(0x2); // 76005c: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 76005e: call 0x55f990
        R.push(0x9ca080); // 760063: push 0x9ca080
        R.push(0xde1f64); // 760068: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 76006d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 760072: add esp, 8
        R.push((R.esi >>> 0)); // 760075: push esi
        R.push(0x3); // 760076: push 3
        R.push(0x3fa); // 760078: push 0x3fa
        R.push(0x0); // 76007d: push 0
        R.push(0xde1f64); // 76007f: push 0xde1f64
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760084: mov ax, word ptr [0xaebdea]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76008a: mov cx, word ptr [0xaebdec]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760091: mov dx, word ptr [0xae31aa]
        R.push((R.eax >>> 0)); // 760098: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 760099: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 7600a0: push 1
        R.push(0x1); // 7600a2: push 1
        R.push((R.ecx >>> 0)); // 7600a4: push ecx
        R.push((R.edx >>> 0)); // 7600a5: push edx
        R.push(0x10); // 7600a6: push 0x10
        R.push(0x0); // 7600a8: push 0
        R.push(0x0); // 7600aa: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7600ac: lea eax, [eax + eax*2]
        R.push(0x0); // 7600af: push 0
        R.push(0x0); // 7600b1: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7600b3: shl eax, 8
        R.push(0x0); // 7600b6: push 0
        R.push(0x0); // 7600b8: push 0
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 7600ba: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x2); // 7600c0: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 7600c2: call 0x55f990
        R.push(0xad9c64); // 7600c7: push 0xad9c64
        R.push(0xa5a4e0); // 7600cc: push 0xa5a4e0
        R.push(0xde1f64); // 7600d1: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 7600d6: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7600db: mov cx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7600e2: add esp, 0xc
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7600e5: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7600ec: mov ax, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 7600f2: push esi
        R.push(0x4); // 7600f3: push 4
        R.push(0x3fa); // 7600f5: push 0x3fa
        R.push(0x0); // 7600fa: push 0
        R.push(0xde1f64); // 7600fc: push 0xde1f64
        R.push((R.ecx >>> 0)); // 760101: push ecx
        R.push(0x1); // 760102: push 1
        R.push(0x1); // 760104: push 1
        R.push((R.edx >>> 0)); // 760106: push edx
        R.push((R.eax >>> 0)); // 760107: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 760108: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 76010f: push 0x10
        R.push(0x0); // 760111: push 0
        R.push(0x0); // 760113: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 760115: lea ecx, [eax + eax*2]
        R.push(0x0); // 760118: push 0
        R.push(0x0); // 76011a: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 76011c: shl ecx, 8
        R.push(0x0); // 76011f: push 0
        R.push(0x0); // 760121: push 0
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 760123: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.push(0x2); // 760129: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 76012b: call 0x55f990
        R.push(0xad9c64); // 760130: push 0xad9c64
        R.push(0x9cec18); // 760135: push 0x9cec18
        R.call(0x90bde0, { n: 0, thisEcx: false, calleeClean: false }); // 76013a: call 0x90bde0
        R.push((R.eax >>> 0)); // 76013f: push eax
        R.call(0x90bf90, { n: 3, thisEcx: false, calleeClean: false }); // 760140: call 0x90bf90
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 760145: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 760148: test eax, eax
        if (R.zf) { pc = 0x76022e; continue; } // 76014a: je 0x76022e
        pc = 0x760150; continue;
      case 0x760150:
        R.edx = (R.m.u32(((0xae3138) | 0) >>> 0)) | 0; // 760150: mov edx, dword ptr [0xae3138]
        R.eax = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 760156: mov eax, dword ptr [edx + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 760159: test eax, eax
        if (R.zf) { pc = 0x760166; continue; } // 76015b: je 0x760166
        pc = 0x76015d; continue;
      case 0x76015d:
        R.sub((R.eax >>> 0), 0x1, 32); // 76015d: cmp eax, 1
        if (!R.zf) { pc = 0x76022e; continue; } // 760160: jne 0x76022e
        pc = 0x760166; continue;
      case 0x760166:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 760166: movsx eax, word ptr [0xb77c7a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 76016d: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 760170: shl eax, 8
        R.sub(R.m.u16(((R.eax + 0xb74c24) | 0) >>> 0), 0x0, 16); // 760173: cmp word ptr [eax + 0xb74c24], 0
        R.eax = (((R.eax + 0xb74450) | 0)) | 0; // 76017b: lea eax, [eax + 0xb74450]
        if (!R.zf) { pc = 0x76022e; continue; } // 760181: jne 0x76022e
        pc = 0x760187; continue;
      case 0x760187:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760187: mov cx, word ptr [0xaebdea]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76018e: mov dx, word ptr [0xaebdec]
        R.push((R.esi >>> 0)); // 760195: push esi
        R.push(0x0); // 760196: push 0
        R.push(0x0); // 760198: push 0
        R.push(0x0); // 76019a: push 0
        R.push(0x0); // 76019c: push 0
        R.push((R.ecx >>> 0)); // 76019e: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76019f: mov cx, word ptr [0xae31aa]
        R.push(0x1); // 7601a6: push 1
        R.push(0x1); // 7601a8: push 1
        R.push((R.edx >>> 0)); // 7601aa: push edx
        R.push((R.ecx >>> 0)); // 7601ab: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x7fc) | 0) >>> 0)) | 0; // 7601ac: mov ecx, dword ptr [eax + 0x7fc]
        R.push(0x1000010); // 7601b2: push 0x1000010
        R.push(0x0); // 7601b7: push 0
        R.push(0x0); // 7601b9: push 0
        R.push(0x0); // 7601bb: push 0
        R.push(0x0); // 7601bd: push 0
        R.push(0x0); // 7601bf: push 0
        R.push(0x0); // 7601c1: push 0
        R.push(0x1); // 7601c3: push 1
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 7601c5: call 0x55f990
        R.push(0xa5a4d0); // 7601ca: push 0xa5a4d0
        R.push(0xde1f64); // 7601cf: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7601d4: call 0x66f4e0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7601d9: mov dx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7601e0: add esp, 8
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7601e3: mov ax, word ptr [0xaebdec]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7601e9: mov cx, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 7601f0: push esi
        R.push(0x0); // 7601f1: push 0
        R.push(0x429); // 7601f3: push 0x429
        R.push(0x0); // 7601f8: push 0
        R.push(0xde1f64); // 7601fa: push 0xde1f64
        R.push((R.edx >>> 0)); // 7601ff: push edx
        R.push(0x1); // 760200: push 1
        R.push(0x1); // 760202: push 1
        R.push((R.eax >>> 0)); // 760204: push eax
        R.push((R.ecx >>> 0)); // 760205: push ecx
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 760206: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 76020d: push 0x10
        R.push(0x0); // 76020f: push 0
        R.push(0x0); // 760211: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 760213: lea edx, [eax + eax*2]
        R.push(0x0); // 760216: push 0
        R.push(0x0); // 760218: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 76021a: shl edx, 8
        R.push(0x0); // 76021d: push 0
        R.push(0x0); // 76021f: push 0
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 760221: mov ecx, dword ptr [edx + 0xb74c4c]
        R.push(0x2); // 760227: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 760229: call 0x55f990
        pc = 0x76022e; continue;
      case 0x76022e:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 76022e: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 760232: test eax, eax
        if (!R.zf) { pc = 0x76023f; continue; } // 760234: jne 0x76023f
        pc = 0x760236; continue;
      case 0x760236:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 760236: lea eax, [esp + 0x10]
        R.push(0x1); // 76023a: push 1
        R.push((R.eax >>> 0)); // 76023c: push eax
        pc = 0x760246; continue; // 76023d: jmp 0x760246
      case 0x76023f:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 76023f: lea ecx, [esp + 0x10]
        R.push(0x0); // 760243: push 0
        R.push((R.ecx >>> 0)); // 760245: push ecx
        pc = 0x760246; continue;
      case 0x760246:
        R.push((R.ebx >>> 0)); // 760246: push ebx
        R.call(0x7612c0, { n: 3, thisEcx: false, calleeClean: false }); // 760247: call 0x7612c0
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 76024c: mov ebp, dword ptr [esp + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 760250: add esp, 0xc
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 760253: inc ebp
        R.push(0xa5a4c0); // 760254: push 0xa5a4c0
        R.push(0xde1f64); // 760259: push 0xde1f64
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 76025e: mov dword ptr [esp + 0x18], ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 760262: call 0x66f4e0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760267: mov dx, word ptr [0xaebdec]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 76026e: add esp, 8
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 760271: mov ecx, dword ptr [esp + 0x10]
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 760275: mov word ptr [esp + 0x14], dx
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76027a: mov eax, dword ptr [esp + 0x14]
        R.push((R.ebx >>> 0)); // 76027e: push ebx
        R.push(0x0); // 76027f: push 0
        R.push(0x0); // 760281: push 0
        R.push(0x0); // 760283: push 0
        R.push(0xde1f64); // 760285: push 0xde1f64
        R.push((R.eax >>> 0)); // 76028a: push eax
        R.push(0x1); // 76028b: push 1
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 76028d: movsx eax, word ptr [0xb77c7a]
        R.push(0xc); // 760294: push 0xc
        R.push(0x0); // 760296: push 0
        R.push(0x0); // 760298: push 0
        R.push(0x1021); // 76029a: push 0x1021
        R.push((R.ecx >>> 0)); // 76029f: push ecx
        R.push(0x0); // 7602a0: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7602a2: lea edx, [eax + eax*2]
        R.push(0x0); // 7602a5: push 0
        R.push(0x0); // 7602a7: push 0
        R.push(0x0); // 7602a9: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 7602ab: shl edx, 8
        R.push(0x0); // 7602ae: push 0
        R.push(0x82); // 7602b0: push 0x82
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 7602b5: mov ecx, dword ptr [edx + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 7602bb: call 0x55f990
        R.push((R.eax >>> 0)); // 7602c0: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7602c1: mov ax, word ptr [0xae31aa]
        R.push((R.eax >>> 0)); // 7602c7: push eax
        R.push(0x30); // 7602c8: push 0x30
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7602ca: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 7602d1: push 0
        R.push(0x0); // 7602d3: push 0
        R.push(0x0); // 7602d5: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7602d7: lea ecx, [eax + eax*2]
        R.push(0x0); // 7602da: push 0
        R.push(0x0); // 7602dc: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 7602de: shl ecx, 8
        R.push(0x0); // 7602e1: push 0
        R.push(0x0); // 7602e3: push 0
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 7602e5: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.push(0x0); // 7602eb: push 0
        R.call(0x55fba0, { n: 11, thisEcx: true, calleeClean: true }); // 7602ed: call 0x55fba0
        R.push(0xa5a4b4); // 7602f2: push 0xa5a4b4
        R.push(0xde1f64); // 7602f7: push 0xde1f64
        R.esi = ((R.eax >>> 0)) | 0; // 7602fc: mov esi, eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7602fe: call 0x66f4e0
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 760303: movsx eax, word ptr [0xb77c7a]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 76030a: add esp, 8
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 76030d: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 760310: shl edx, 8
        R.sub(R.m.u16(((R.edx + 0xb74c24) | 0) >>> 0), 0x0, 16); // 760313: cmp word ptr [edx + 0xb74c24], 0
        if (!R.zf) { pc = 0x760384; continue; } // 76031b: jne 0x760384
        pc = 0x76031d; continue;
      case 0x76031d:
        R.call(0x838de0, { n: 0, thisEcx: false, calleeClean: false }); // 76031d: call 0x838de0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 760322: test eax, eax
        if (!R.zf) { pc = 0x760384; continue; } // 760324: jne 0x760384
        pc = 0x760326; continue;
      case 0x760326:
        R.ecx = (0xb74450) | 0; // 760326: mov ecx, 0xb74450
        R.call(0x803d50, { n: 0, thisEcx: true, calleeClean: false }); // 76032b: call 0x803d50
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 760330: test ax, ax
        if (!R.zf) { pc = 0x760384; continue; } // 760333: jne 0x760384
        pc = 0x760335; continue;
      case 0x760335:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760335: mov ax, word ptr [0xaebdea]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76033b: mov cx, word ptr [0xaebdec]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760342: mov dx, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 760349: push esi
        R.push(0x0); // 76034a: push 0
        R.push(0x3fe); // 76034c: push 0x3fe
        R.push(0x0); // 760351: push 0
        R.push(0xde1f64); // 760353: push 0xde1f64
        R.push((R.eax >>> 0)); // 760358: push eax
        R.push(0x1); // 760359: push 1
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 76035b: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 760362: push 1
        R.push((R.ecx >>> 0)); // 760364: push ecx
        R.push((R.edx >>> 0)); // 760365: push edx
        R.push(0x10); // 760366: push 0x10
        R.push(0x0); // 760368: push 0
        R.push(0x0); // 76036a: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 76036c: lea eax, [eax + eax*2]
        R.push(0x0); // 76036f: push 0
        R.push(0x0); // 760371: push 0
        R.push(0x0); // 760373: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 760375: shl eax, 8
        R.push(0x0); // 760378: push 0
        R.push(0x2); // 76037a: push 2
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 76037c: mov ecx, dword ptr [eax + 0xb74c4c]
        pc = 0x7603ce; continue; // 760382: jmp 0x7603ce
      case 0x760384:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760384: mov cx, word ptr [0xaebdea]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76038b: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760392: mov ax, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 760398: push esi
        R.push(0x0); // 760399: push 0
        R.push(0x0); // 76039b: push 0
        R.push(0x0); // 76039d: push 0
        R.push(0xde1f64); // 76039f: push 0xde1f64
        R.push((R.ecx >>> 0)); // 7603a4: push ecx
        R.push(0x1); // 7603a5: push 1
        R.push(0x21); // 7603a7: push 0x21
        R.push((R.edx >>> 0)); // 7603a9: push edx
        R.push((R.eax >>> 0)); // 7603aa: push eax
        R.push(0x10); // 7603ab: push 0x10
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7603ad: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 7603b4: push 0
        R.push(0x0); // 7603b6: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7603b8: lea ecx, [eax + eax*2]
        R.push(0x0); // 7603bb: push 0
        R.push(0x0); // 7603bd: push 0
        R.push(0x0); // 7603bf: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 7603c1: shl ecx, 8
        R.push(0x0); // 7603c4: push 0
        R.push(0x2); // 7603c6: push 2
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 7603c8: mov ecx, dword ptr [ecx + 0xb74c4c]
        pc = 0x7603ce; continue;
      case 0x7603ce:
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 7603ce: call 0x55f990
        R.push(0xad9c64); // 7603d3: push 0xad9c64
        R.push(0xa5a48c); // 7603d8: push 0xa5a48c
        R.push(0xde1f64); // 7603dd: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 7603e2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7603e7: add esp, 0xc
        R.call(0x838c60, { n: 0, thisEcx: false, calleeClean: false }); // 7603ea: call 0x838c60
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7603ef: test eax, eax
        if (R.zf) { pc = 0x760458; continue; } // 7603f1: je 0x760458
        pc = 0x7603f3; continue;
      case 0x7603f3:
        R.call(0x838de0, { n: 0, thisEcx: false, calleeClean: false }); // 7603f3: call 0x838de0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7603f8: test eax, eax
        if (!R.zf) { pc = 0x760458; continue; } // 7603fa: jne 0x760458
        pc = 0x7603fc; continue;
      case 0x7603fc:
        R.edx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 7603fc: mov edx, dword ptr [0xb63c98]
        R.eax = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 760402: mov eax, dword ptr [edx + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 760405: test eax, eax
        if (!R.zf) { pc = 0x760458; continue; } // 760407: jne 0x760458
        pc = 0x760409; continue;
      case 0x760409:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760409: mov ax, word ptr [0xaebdea]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76040f: mov cx, word ptr [0xaebdec]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760416: mov dx, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 76041d: push esi
        R.push(0x0); // 76041e: push 0
        R.push(0x3fb); // 760420: push 0x3fb
        R.push(0x0); // 760425: push 0
        R.push(0xde1f64); // 760427: push 0xde1f64
        R.push((R.eax >>> 0)); // 76042c: push eax
        R.push(0x1); // 76042d: push 1
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 76042f: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 760436: push 1
        R.push((R.ecx >>> 0)); // 760438: push ecx
        R.push((R.edx >>> 0)); // 760439: push edx
        R.push(0x10); // 76043a: push 0x10
        R.push(0x0); // 76043c: push 0
        R.push(0x0); // 76043e: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 760440: lea eax, [eax + eax*2]
        R.push(0x0); // 760443: push 0
        R.push(0x0); // 760445: push 0
        R.push(0x0); // 760447: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 760449: shl eax, 8
        R.push(0x0); // 76044c: push 0
        R.push(0x2); // 76044e: push 2
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 760450: mov ecx, dword ptr [eax + 0xb74c4c]
        pc = 0x7604a2; continue; // 760456: jmp 0x7604a2
      case 0x760458:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760458: mov cx, word ptr [0xaebdea]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76045f: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760466: mov ax, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 76046c: push esi
        R.push(0x0); // 76046d: push 0
        R.push(0x0); // 76046f: push 0
        R.push(0x0); // 760471: push 0
        R.push(0xde1f64); // 760473: push 0xde1f64
        R.push((R.ecx >>> 0)); // 760478: push ecx
        R.push(0x1); // 760479: push 1
        R.push(0x21); // 76047b: push 0x21
        R.push((R.edx >>> 0)); // 76047d: push edx
        R.push((R.eax >>> 0)); // 76047e: push eax
        R.push(0x10); // 76047f: push 0x10
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 760481: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 760488: push 0
        R.push(0x0); // 76048a: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 76048c: lea ecx, [eax + eax*2]
        R.push(0x0); // 76048f: push 0
        R.push(0x0); // 760491: push 0
        R.push(0x0); // 760493: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 760495: shl ecx, 8
        R.push(0x0); // 760498: push 0
        R.push(0x2); // 76049a: push 2
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 76049c: mov ecx, dword ptr [ecx + 0xb74c4c]
        pc = 0x7604a2; continue;
      case 0x7604a2:
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 7604a2: call 0x55f990
        R.push(0xa5a47c); // 7604a7: push 0xa5a47c
        R.push(0xde1f64); // 7604ac: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7604b1: call 0x66f4e0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7604b6: mov dx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7604bd: add esp, 8
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7604c0: mov ax, word ptr [0xaebdec]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7604c6: mov cx, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 7604cd: push esi
        R.push(0x0); // 7604ce: push 0
        R.push(0x3fc); // 7604d0: push 0x3fc
        R.push(0x0); // 7604d5: push 0
        R.push(0xde1f64); // 7604d7: push 0xde1f64
        R.push((R.edx >>> 0)); // 7604dc: push edx
        R.push(0x1); // 7604dd: push 1
        R.push(0x1); // 7604df: push 1
        R.push((R.eax >>> 0)); // 7604e1: push eax
        R.push((R.ecx >>> 0)); // 7604e2: push ecx
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7604e3: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 7604ea: push 0x10
        R.push(0x0); // 7604ec: push 0
        R.push(0x0); // 7604ee: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7604f0: lea edx, [eax + eax*2]
        R.push(0x0); // 7604f3: push 0
        R.push(0x0); // 7604f5: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 7604f7: shl edx, 8
        R.push(0x0); // 7604fa: push 0
        R.push(0x0); // 7604fc: push 0
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 7604fe: mov ecx, dword ptr [edx + 0xb74c4c]
        R.push(0x2); // 760504: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 760506: call 0x55f990
        R.eax = (R.m.u32(((0xb77c90) | 0) >>> 0)) | 0; // 76050b: mov eax, dword ptr [0xb77c90]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 760510: test eax, eax
        if (R.zf) { pc = 0x7605a3; continue; } // 760512: je 0x7605a3
        pc = 0x760518; continue;
      case 0x760518:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 760518: movsx eax, word ptr [0xb77c7a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 76051f: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 760522: shl eax, 8
        R.eax = (R.m.u32(((R.eax + 0xb74c26) | 0) >>> 0)) | 0; // 760525: mov eax, dword ptr [eax + 0xb74c26]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76052b: test eax, eax
        if (R.zf) { pc = 0x7605a3; continue; } // 76052d: je 0x7605a3
        pc = 0x76052f; continue;
      case 0x76052f:
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 76052f: mov ecx, dword ptr [eax + 4]
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), 0x0, 8); // 760532: cmp byte ptr [ecx], 0
        if (!R.zf) { pc = 0x76053f; continue; } // 760535: jne 0x76053f
        pc = 0x760537; continue;
      case 0x760537:
        R.edx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 760537: mov edx, dword ptr [eax + 8]
        R.sub(R.m.u8(((R.edx) | 0) >>> 0), 0x0, 8); // 76053a: cmp byte ptr [edx], 0
        if (R.zf) { pc = 0x7605a3; continue; } // 76053d: je 0x7605a3
        pc = 0x76053f; continue;
      case 0x76053f:
        R.push(0xa5a7a0); // 76053f: push 0xa5a7a0
        R.push(0xde1f64); // 760544: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 760549: call 0x66f4e0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76054e: mov ax, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 760554: add esp, 8
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760557: mov cx, word ptr [0xaebdec]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76055e: mov dx, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 760565: push esi
        R.push(0x0); // 760566: push 0
        R.push(0x421); // 760568: push 0x421
        R.push(0x0); // 76056d: push 0
        R.push(0xde1f64); // 76056f: push 0xde1f64
        R.push((R.eax >>> 0)); // 760574: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 760575: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 76057c: push 1
        R.push(0x1); // 76057e: push 1
        R.push((R.ecx >>> 0)); // 760580: push ecx
        R.push((R.edx >>> 0)); // 760581: push edx
        R.push(0x10); // 760582: push 0x10
        R.push(0x0); // 760584: push 0
        R.push(0x0); // 760586: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 760588: lea eax, [eax + eax*2]
        R.push(0x0); // 76058b: push 0
        R.push(0x0); // 76058d: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 76058f: shl eax, 8
        R.push(0x0); // 760592: push 0
        R.push(0x0); // 760594: push 0
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 760596: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x2); // 76059c: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 76059e: call 0x55f990
        pc = 0x7605a3; continue;
      case 0x7605a3:
        R.push(0xa5a46c); // 7605a3: push 0xa5a46c
        R.push(0xde1f64); // 7605a8: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7605ad: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7605b2: mov cx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7605b9: add esp, 8
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7605bc: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7605c3: mov ax, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 7605c9: push esi
        R.push(0x0); // 7605ca: push 0
        R.push(0x423); // 7605cc: push 0x423
        R.push(0x0); // 7605d1: push 0
        R.push(0xde1f64); // 7605d3: push 0xde1f64
        R.push((R.ecx >>> 0)); // 7605d8: push ecx
        R.push(0x1); // 7605d9: push 1
        R.push(0x1); // 7605db: push 1
        R.push((R.edx >>> 0)); // 7605dd: push edx
        R.push((R.eax >>> 0)); // 7605de: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7605df: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 7605e6: push 0x10
        R.push(0x0); // 7605e8: push 0
        R.push(0x0); // 7605ea: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7605ec: lea ecx, [eax + eax*2]
        R.push(0x0); // 7605ef: push 0
        R.push(0x0); // 7605f1: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 7605f3: shl ecx, 8
        R.push(0x0); // 7605f6: push 0
        R.push(0x0); // 7605f8: push 0
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 7605fa: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.push(0x2); // 760600: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 760602: call 0x55f990
        R.push(0xa5a458); // 760607: push 0xa5a458
        R.push(0xde1f64); // 76060c: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 760611: call 0x66f4e0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760616: mov dx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 76061d: add esp, 8
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760620: mov ax, word ptr [0xaebdec]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760626: mov cx, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 76062d: push esi
        R.push(0x0); // 76062e: push 0
        R.push(0x431); // 760630: push 0x431
        R.push(0x0); // 760635: push 0
        R.push(0xde1f64); // 760637: push 0xde1f64
        R.push((R.edx >>> 0)); // 76063c: push edx
        R.push(0x1); // 76063d: push 1
        R.push(0x1); // 76063f: push 1
        R.push((R.eax >>> 0)); // 760641: push eax
        R.push((R.ecx >>> 0)); // 760642: push ecx
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 760643: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 76064a: push 0x10
        R.push(0x0); // 76064c: push 0
        R.push(0x0); // 76064e: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 760650: lea edx, [eax + eax*2]
        R.push(0x0); // 760653: push 0
        R.push(0x0); // 760655: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 760657: shl edx, 8
        R.push(0x0); // 76065a: push 0
        R.push(0x0); // 76065c: push 0
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 76065e: mov ecx, dword ptr [edx + 0xb74c4c]
        R.push(0x2); // 760664: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 760666: call 0x55f990
        R.push(0x9ce514); // 76066b: push 0x9ce514
        R.push(0xde1f64); // 760670: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 760675: call 0x66f4e0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76067a: mov ax, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 760680: add esp, 8
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760683: mov cx, word ptr [0xaebdec]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76068a: mov dx, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 760691: push esi
        R.push(0x0); // 760692: push 0
        R.push(0x42a); // 760694: push 0x42a
        R.push(0x0); // 760699: push 0
        R.push(0xde1f64); // 76069b: push 0xde1f64
        R.push((R.eax >>> 0)); // 7606a0: push eax
        R.push(0x1); // 7606a1: push 1
        R.push(0x1); // 7606a3: push 1
        R.push((R.ecx >>> 0)); // 7606a5: push ecx
        R.push((R.edx >>> 0)); // 7606a6: push edx
        R.push(0x10); // 7606a7: push 0x10
        R.push(0x0); // 7606a9: push 0
        R.push(0x0); // 7606ab: push 0
        R.push(0x0); // 7606ad: push 0
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7606af: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 7606b6: push 0
        R.push(0x0); // 7606b8: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7606ba: lea eax, [eax + eax*2]
        R.push(0x0); // 7606bd: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7606bf: shl eax, 8
        R.push(0x2); // 7606c2: push 2
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 7606c4: mov ecx, dword ptr [eax + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 7606ca: call 0x55f990
        R.push(0x9b52fc); // 7606cf: push 0x9b52fc
        R.push(0xde1f64); // 7606d4: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7606d9: call 0x66f4e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7606de: mov cx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7606e5: add esp, 8
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7606e8: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7606ef: mov ax, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 7606f5: push esi
        R.push(0x0); // 7606f6: push 0
        R.push(0x42b); // 7606f8: push 0x42b
        R.push(0x0); // 7606fd: push 0
        R.push(0xde1f64); // 7606ff: push 0xde1f64
        R.push((R.ecx >>> 0)); // 760704: push ecx
        R.push(0x1); // 760705: push 1
        R.push(0x1); // 760707: push 1
        R.push((R.edx >>> 0)); // 760709: push edx
        R.push((R.eax >>> 0)); // 76070a: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 76070b: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 760712: push 0x10
        R.push(0x0); // 760714: push 0
        R.push(0x0); // 760716: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 760718: lea ecx, [eax + eax*2]
        R.push(0x0); // 76071b: push 0
        R.push(0x0); // 76071d: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 76071f: shl ecx, 8
        R.push(0x0); // 760722: push 0
        R.push(0x0); // 760724: push 0
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 760726: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.push(0x2); // 76072c: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 76072e: call 0x55f990
        R.push(0x9b53b4); // 760733: push 0x9b53b4
        R.push(0xde1f64); // 760738: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 76073d: call 0x66f4e0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760742: mov dx, word ptr [0xaebdea]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 760749: add esp, 8
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76074c: mov ax, word ptr [0xaebdec]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760752: mov cx, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 760759: push esi
        R.push(0x0); // 76075a: push 0
        R.push(0x42c); // 76075c: push 0x42c
        R.push(0x0); // 760761: push 0
        R.push(0xde1f64); // 760763: push 0xde1f64
        R.push((R.edx >>> 0)); // 760768: push edx
        R.push(0x1); // 760769: push 1
        R.push(0x1); // 76076b: push 1
        R.push((R.eax >>> 0)); // 76076d: push eax
        R.push((R.ecx >>> 0)); // 76076e: push ecx
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 76076f: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 760776: push 0x10
        R.push(0x0); // 760778: push 0
        R.push(0x0); // 76077a: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 76077c: lea edx, [eax + eax*2]
        R.push(0x0); // 76077f: push 0
        R.push(0x0); // 760781: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 760783: shl edx, 8
        R.push(0x0); // 760786: push 0
        R.push(0x0); // 760788: push 0
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 76078a: mov ecx, dword ptr [edx + 0xb74c4c]
        R.push(0x2); // 760790: push 2
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 760792: call 0x55f990
        R.push(0xad9c64); // 760797: push 0xad9c64
        R.push(0xa5a42c); // 76079c: push 0xa5a42c
        R.push(0xde1f64); // 7607a1: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 7607a6: call 0x66f4e0
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7607ab: movsx eax, word ptr [0xb77c7a]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7607b2: add esp, 0xc
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7607b5: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7607b8: shl eax, 8
        R.sub(R.m.u16(((R.eax + 0xb74c24) | 0) >>> 0), 0x0, 16); // 7607bb: cmp word ptr [eax + 0xb74c24], 0
        if (!R.zf) { pc = 0x760823; continue; } // 7607c3: jne 0x760823
        pc = 0x7607c5; continue;
      case 0x7607c5:
        R.ecx = (0xb74450) | 0; // 7607c5: mov ecx, 0xb74450
        R.call(0x803d50, { n: 0, thisEcx: true, calleeClean: false }); // 7607ca: call 0x803d50
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 7607cf: test ax, ax
        if (!R.zf) { pc = 0x760823; continue; } // 7607d2: jne 0x760823
        pc = 0x7607d4; continue;
      case 0x7607d4:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7607d4: mov cx, word ptr [0xaebdea]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7607db: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7607e2: mov ax, word ptr [0xae31aa]
        R.push((R.esi >>> 0)); // 7607e8: push esi
        R.push(0x0); // 7607e9: push 0
        R.push(0x42f); // 7607eb: push 0x42f
        R.push(0x0); // 7607f0: push 0
        R.push(0xde1f64); // 7607f2: push 0xde1f64
        R.push((R.ecx >>> 0)); // 7607f7: push ecx
        R.push(0x1); // 7607f8: push 1
        R.push(0x1); // 7607fa: push 1
        R.push((R.edx >>> 0)); // 7607fc: push edx
        R.push((R.eax >>> 0)); // 7607fd: push eax
        R.push(0x10); // 7607fe: push 0x10
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 760800: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 760807: push 0
        R.push(0x0); // 760809: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 76080b: lea ecx, [eax + eax*2]
        R.push(0x0); // 76080e: push 0
        R.push(0x0); // 760810: push 0
        R.push(0x0); // 760812: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 760814: shl ecx, 8
        R.push(0x0); // 760817: push 0
        R.push(0x2); // 760819: push 2
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 76081b: mov ecx, dword ptr [ecx + 0xb74c4c]
        pc = 0x76086d; continue; // 760821: jmp 0x76086d
      case 0x760823:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760823: mov dx, word ptr [0xaebdea]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76082a: mov ax, word ptr [0xaebdec]
        R.push((R.esi >>> 0)); // 760830: push esi
        R.push(0x0); // 760831: push 0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760833: mov cx, word ptr [0xae31aa]
        R.push(0x0); // 76083a: push 0
        R.push(0x0); // 76083c: push 0
        R.push(0xde1f64); // 76083e: push 0xde1f64
        R.push((R.edx >>> 0)); // 760843: push edx
        R.push(0x1); // 760844: push 1
        R.push(0x21); // 760846: push 0x21
        R.push((R.eax >>> 0)); // 760848: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 760849: movsx eax, word ptr [0xb77c7a]
        R.push((R.ecx >>> 0)); // 760850: push ecx
        R.push(0x10); // 760851: push 0x10
        R.push(0x0); // 760853: push 0
        R.push(0x0); // 760855: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 760857: lea edx, [eax + eax*2]
        R.push(0x0); // 76085a: push 0
        R.push(0x0); // 76085c: push 0
        R.push(0x0); // 76085e: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 760860: shl edx, 8
        R.push(0x0); // 760863: push 0
        R.push(0x2); // 760865: push 2
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 760867: mov ecx, dword ptr [edx + 0xb74c4c]
        pc = 0x76086d; continue;
      case 0x76086d:
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 76086d: call 0x55f990
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 760872: movsx eax, word ptr [0xb77c7a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 760879: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 76087c: shl eax, 8
        R.sub(R.m.u16(((R.eax + 0xb74c24) | 0) >>> 0), 0x0, 16); // 76087f: cmp word ptr [eax + 0xb74c24], 0
        if (R.zf) { pc = 0x760950; continue; } // 760887: je 0x760950
        pc = 0x76088d; continue;
      case 0x76088d:
        R.push(0xa5a418); // 76088d: push 0xa5a418
        R.push(0xde1f64); // 760892: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 760897: call 0x66f4e0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xb77c7a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76089c: mov ax, word ptr [0xb77c7a]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7608a2: add esp, 8
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7608a5: movsx ecx, ax
        R.push((R.esi >>> 0)); // 7608a8: push esi
        R.push(0x0); // 7608a9: push 0
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 7608ab: lea ecx, [ecx + ecx*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 7608ae: shl ecx, 8
        R.sub(R.m.u16(((R.ecx + 0xb74c36) | 0) >>> 0), 0x0, 16); // 7608b1: cmp word ptr [ecx + 0xb74c36], 0
        if (!R.zf) { pc = 0x760907; continue; } // 7608b9: jne 0x760907
        pc = 0x7608bb; continue;
      case 0x7608bb:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7608bb: mov dx, word ptr [0xaebdea]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7608c2: mov cx, word ptr [0xaebdec]
        R.push(0x402); // 7608c9: push 0x402
        R.push(0x0); // 7608ce: push 0
        R.push(0xde1f64); // 7608d0: push 0xde1f64
        R.push((R.edx >>> 0)); // 7608d5: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7608d6: mov dx, word ptr [0xae31aa]
        R.push(0x1); // 7608dd: push 1
        R.push(0x1); // 7608df: push 1
        R.push((R.ecx >>> 0)); // 7608e1: push ecx
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7608e2: movsx eax, ax
        R.push((R.edx >>> 0)); // 7608e5: push edx
        R.push(0x10); // 7608e6: push 0x10
        R.push(0x0); // 7608e8: push 0
        R.push(0x0); // 7608ea: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7608ec: lea eax, [eax + eax*2]
        R.push(0x0); // 7608ef: push 0
        R.push(0x0); // 7608f1: push 0
        R.push(0x0); // 7608f3: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7608f5: shl eax, 8
        R.push(0x0); // 7608f8: push 0
        R.push(0x2); // 7608fa: push 2
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 7608fc: mov ecx, dword ptr [eax + 0xb74c4c]
        pc = 0x760a0c; continue; // 760902: jmp 0x760a0c
      case 0x760907:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760907: mov cx, word ptr [0xaebdea]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76090e: mov dx, word ptr [0xaebdec]
        R.push(0x0); // 760915: push 0
        R.push(0x0); // 760917: push 0
        R.push(0xde1f64); // 760919: push 0xde1f64
        R.push((R.ecx >>> 0)); // 76091e: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76091f: mov cx, word ptr [0xae31aa]
        R.push(0x1); // 760926: push 1
        R.push(0x21); // 760928: push 0x21
        R.push((R.edx >>> 0)); // 76092a: push edx
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 76092b: movsx eax, ax
        R.push((R.ecx >>> 0)); // 76092e: push ecx
        R.push(0x10); // 76092f: push 0x10
        R.push(0x0); // 760931: push 0
        R.push(0x0); // 760933: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 760935: lea edx, [eax + eax*2]
        R.push(0x0); // 760938: push 0
        R.push(0x0); // 76093a: push 0
        R.push(0x0); // 76093c: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 76093e: shl edx, 8
        R.push(0x0); // 760941: push 0
        R.push(0x2); // 760943: push 2
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 760945: mov ecx, dword ptr [edx + 0xb74c4c]
        pc = 0x760a0c; continue; // 76094b: jmp 0x760a0c
      case 0x760950:
        R.push(0xad9c64); // 760950: push 0xad9c64
        R.push(0xa5a3f0); // 760955: push 0xa5a3f0
        R.push(0xde1f64); // 76095a: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 76095f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 760964: add esp, 0xc
        R.ecx = (0xb74450) | 0; // 760967: mov ecx, 0xb74450
        R.call(0x803d50, { n: 0, thisEcx: true, calleeClean: false }); // 76096c: call 0x803d50
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 760971: test ax, ax
        R.push((R.esi >>> 0)); // 760974: push esi
        R.push(0x0); // 760975: push 0
        if (!R.zf) { pc = 0x7609c5; continue; } // 760977: jne 0x7609c5
        pc = 0x760979; continue;
      case 0x760979:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760979: mov ax, word ptr [0xaebdea]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76097f: mov cx, word ptr [0xaebdec]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760986: mov dx, word ptr [0xae31aa]
        R.push(0x402); // 76098d: push 0x402
        R.push(0x0); // 760992: push 0
        R.push(0xde1f64); // 760994: push 0xde1f64
        R.push((R.eax >>> 0)); // 760999: push eax
        R.push(0x1); // 76099a: push 1
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 76099c: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 7609a3: push 1
        R.push((R.ecx >>> 0)); // 7609a5: push ecx
        R.push((R.edx >>> 0)); // 7609a6: push edx
        R.push(0x10); // 7609a7: push 0x10
        R.push(0x0); // 7609a9: push 0
        R.push(0x0); // 7609ab: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7609ad: lea eax, [eax + eax*2]
        R.push(0x0); // 7609b0: push 0
        R.push(0x0); // 7609b2: push 0
        R.push(0x0); // 7609b4: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7609b6: shl eax, 8
        R.push(0x0); // 7609b9: push 0
        R.push(0x2); // 7609bb: push 2
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 7609bd: mov ecx, dword ptr [eax + 0xb74c4c]
        pc = 0x760a0c; continue; // 7609c3: jmp 0x760a0c
      case 0x7609c5:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7609c5: mov cx, word ptr [0xaebdea]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7609cc: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7609d3: mov ax, word ptr [0xae31aa]
        R.push(0x0); // 7609d9: push 0
        R.push(0x0); // 7609db: push 0
        R.push(0xde1f64); // 7609dd: push 0xde1f64
        R.push((R.ecx >>> 0)); // 7609e2: push ecx
        R.push(0x1); // 7609e3: push 1
        R.push(0x21); // 7609e5: push 0x21
        R.push((R.edx >>> 0)); // 7609e7: push edx
        R.push((R.eax >>> 0)); // 7609e8: push eax
        R.push(0x10); // 7609e9: push 0x10
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7609eb: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 7609f2: push 0
        R.push(0x0); // 7609f4: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7609f6: lea ecx, [eax + eax*2]
        R.push(0x0); // 7609f9: push 0
        R.push(0x0); // 7609fb: push 0
        R.push(0x0); // 7609fd: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 7609ff: shl ecx, 8
        R.push(0x0); // 760a02: push 0
        R.push(0x2); // 760a04: push 2
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 760a06: mov ecx, dword ptr [ecx + 0xb74c4c]
        pc = 0x760a0c; continue;
      case 0x760a0c:
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 760a0c: call 0x55f990
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 760a11: mov eax, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.esp + 0x37c) | 0) >>> 0)) | 0; // 760a15: mov edx, dword ptr [esp + 0x37c]
        R.ebp = ((R.eax >>> 0)) | 0; // 760a1c: mov ebp, eax
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 760a1e: mov byte ptr [eax], 2
        R.m.w32(((R.eax + 0x1) | 0) >>> 0, (R.edx >>> 0)); // 760a21: mov dword ptr [eax + 1], edx
        pc = 0x760d01; continue; // 760a24: jmp 0x760d01
      case 0x760a29:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 760a29: cmp al, 3
        if (!R.zf) { pc = 0x760d03; continue; } // 760a2b: jne 0x760d03
        pc = 0x760a31; continue;
      case 0x760a31:
        R.esi = (R.m.u32(((R.ebp + 0xe2) | 0) >>> 0)) | 0; // 760a31: mov esi, dword ptr [ebp + 0xe2]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 760a37: cmp esi, edi
        if (R.zf) { pc = 0x760d03; continue; } // 760a39: je 0x760d03
        pc = 0x760a3f; continue;
      case 0x760a3f:
        R.eax = (R.m.u32(((R.esi + 0x5f) | 0) >>> 0)) | 0; // 760a3f: mov eax, dword ptr [esi + 0x5f]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 760a42: mov dword ptr [esp + 0x10], 0
        R.eax = (((R.m.u16(((R.eax + 0x4d) | 0) >>> 0)) << 16 >> 16)) | 0; // 760a4a: movsx eax, word ptr [eax + 0x4d]
        R.push((R.eax >>> 0)); // 760a4e: push eax
        R.push(0x98806c); // 760a4f: push 0x98806c
        R.push(0xde1f64); // 760a54: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 760a59: call 0x944c9f
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760a5e: mov cx, word ptr [0xaebdec]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 760a65: mov edx, dword ptr [esp + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 760a69: add esp, 0xc
        R.push(0xde1f64); // 760a6c: push 0xde1f64
        R.push((R.ecx >>> 0)); // 760a71: push ecx
        R.push(0x5); // 760a72: push 5
        R.push(0xc); // 760a74: push 0xc
        R.push(0x0); // 760a76: push 0
        R.push(0x1061); // 760a78: push 0x1061
        R.push((R.edx >>> 0)); // 760a7d: push edx
        R.push(0x0); // 760a7e: push 0
        R.push((R.ebx >>> 0)); // 760a80: push ebx
        R.ecx = (0xb74450) | 0; // 760a81: mov ecx, 0xb74450
        R.call(0x804100, { n: 9, thisEcx: true, calleeClean: true }); // 760a86: call 0x804100
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 760a8b: movsx eax, word ptr [0xb77c7a]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 760a92: mov ecx, dword ptr [esp + 0x10]
        R.push(0xffffffff); // 760a96: push -1
        R.push(0x0); // 760a98: push 0
        R.push(0x1); // 760a9a: push 1
        R.push(0x0); // 760a9c: push 0
        R.push(0xd); // 760a9e: push 0xd
        R.push(0x0); // 760aa0: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 760aa2: lea eax, [eax + eax*2]
        R.push(0x2); // 760aa5: push 2
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 760aa7: inc ecx
        R.push(0x24e); // 760aa8: push 0x24e
        R.push(0x55); // 760aad: push 0x55
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 760aaf: shl eax, 8
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 760ab2: mov dword ptr [esp + 0x34], ecx
        R.push(0xa); // 760ab6: push 0xa
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 760ab8: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x5); // 760abe: push 5
        R.call(0x55fba0, { n: 11, thisEcx: true, calleeClean: true }); // 760ac0: call 0x55fba0
        R.edi = ((R.eax >>> 0)) | 0; // 760ac5: mov edi, eax
        R.eax = (R.m.u32(((0x9cc2c4) | 0) >>> 0)) | 0; // 760ac7: mov eax, dword ptr [0x9cc2c4]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 760acc: cmp eax, -1
        if (R.zf) { pc = 0x760b08; continue; } // 760acf: je 0x760b08
        pc = 0x760ad1; continue;
      case 0x760ad1:
        R.push(0x28); // 760ad1: push 0x28
        R.push(0x99ec1c); // 760ad3: push 0x99ec1c
        R.push(0xde1f64); // 760ad8: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 760add: call 0x944c9f
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760ae2: mov cx, word ptr [0xaebdec]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 760ae9: add esp, 0xc
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 760aec: mov edx, dword ptr [esp + 0x10]
        R.push(0x0); // 760af0: push 0
        R.push(0xfffffffe); // 760af2: push -2
        R.push(0xde1f64); // 760af4: push 0xde1f64
        R.push((R.ecx >>> 0)); // 760af9: push ecx
        R.push(0x0); // 760afa: push 0
        R.push(0xc); // 760afc: push 0xc
        R.push(0x0); // 760afe: push 0
        R.push(0x1021); // 760b00: push 0x1021
        R.push((R.edx >>> 0)); // 760b05: push edx
        pc = 0x760b28; continue; // 760b06: jmp 0x760b28
      case 0x760b08:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760b08: mov ax, word ptr [0xae3184]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 760b0e: mov ecx, dword ptr [esp + 0x10]
        R.push(0x0); // 760b12: push 0
        R.push(0xfffffffe); // 760b14: push -2
        R.push(0xa16444); // 760b16: push 0xa16444
        R.push((R.eax >>> 0)); // 760b1b: push eax
        R.push(0x1); // 760b1c: push 1
        R.push(0xc); // 760b1e: push 0xc
        R.push(0x0); // 760b20: push 0
        R.push(0x1021); // 760b22: push 0x1021
        R.push((R.ecx >>> 0)); // 760b27: push ecx
        pc = 0x760b28; continue;
      case 0x760b28:
        R.push(0x0); // 760b28: push 0
        R.push((R.edi >>> 0)); // 760b2a: push edi
        R.ecx = (0xb74450) | 0; // 760b2b: mov ecx, 0xb74450
        R.call(0x8040a0, { n: 11, thisEcx: true, calleeClean: true }); // 760b30: call 0x8040a0
        R.sub(R.m.u32(((0x9cc2c4) | 0) >>> 0), 0xffffffff, 32); // 760b35: cmp dword ptr [0x9cc2c4], -1
        if (R.zf) { pc = 0x760b75; continue; } // 760b3c: je 0x760b75
        pc = 0x760b3e; continue;
      case 0x760b3e:
        R.push(0x29); // 760b3e: push 0x29
        R.push(0x99ec1c); // 760b40: push 0x99ec1c
        R.push(0xde1f64); // 760b45: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 760b4a: call 0x944c9f
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760b4f: mov dx, word ptr [0xaebdec]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 760b56: add esp, 0xc
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 760b59: mov eax, dword ptr [esp + 0x10]
        R.push(0x0); // 760b5d: push 0
        R.push(0xfffffffd); // 760b5f: push -3
        R.push(0xde1f64); // 760b61: push 0xde1f64
        R.push((R.edx >>> 0)); // 760b66: push edx
        R.push(0x0); // 760b67: push 0
        R.push(0xc); // 760b69: push 0xc
        R.push(0x0); // 760b6b: push 0
        R.push(0x1021); // 760b6d: push 0x1021
        R.push((R.eax >>> 0)); // 760b72: push eax
        pc = 0x760b96; continue; // 760b73: jmp 0x760b96
      case 0x760b75:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760b75: mov cx, word ptr [0xae3184]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 760b7c: mov edx, dword ptr [esp + 0x10]
        R.push(0x0); // 760b80: push 0
        R.push(0xfffffffd); // 760b82: push -3
        R.push(0xa16440); // 760b84: push 0xa16440
        R.push((R.ecx >>> 0)); // 760b89: push ecx
        R.push(0x1); // 760b8a: push 1
        R.push(0xc); // 760b8c: push 0xc
        R.push(0x0); // 760b8e: push 0
        R.push(0x1021); // 760b90: push 0x1021
        R.push((R.edx >>> 0)); // 760b95: push edx
        pc = 0x760b96; continue;
      case 0x760b96:
        R.push(0x1); // 760b96: push 1
        R.push((R.edi >>> 0)); // 760b98: push edi
        R.ecx = (0xb74450) | 0; // 760b99: mov ecx, 0xb74450
        R.call(0x8040a0, { n: 11, thisEcx: true, calleeClean: true }); // 760b9e: call 0x8040a0
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 760ba3: mov edx, dword ptr [esp + 0x10]
        R.push(0xa16d54); // 760ba7: push 0xa16d54
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 760bac: inc edx
        R.push(0xde1f64); // 760bad: push 0xde1f64
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 760bb2: mov dword ptr [esp + 0x18], edx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 760bb6: call 0x66f4e0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760bbb: mov ax, word ptr [0xae3184]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 760bc1: add esp, 8
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 760bc4: mov ecx, dword ptr [esp + 0x10]
        R.push((R.ebx >>> 0)); // 760bc8: push ebx
        R.push(0x0); // 760bc9: push 0
        R.push(0x0); // 760bcb: push 0
        R.push(0x0); // 760bcd: push 0
        R.push(0xde1f64); // 760bcf: push 0xde1f64
        R.push((R.eax >>> 0)); // 760bd4: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 760bd5: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 760bdc: push 1
        R.push(0xc); // 760bde: push 0xc
        R.push(0x0); // 760be0: push 0
        R.push(0x0); // 760be2: push 0
        R.push(0x1061); // 760be4: push 0x1061
        R.push((R.ecx >>> 0)); // 760be9: push ecx
        R.push(0x0); // 760bea: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 760bec: lea edx, [eax + eax*2]
        R.push(0x0); // 760bef: push 0
        R.push(0x0); // 760bf1: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 760bf3: shl edx, 8
        R.push(0x0); // 760bf6: push 0
        R.push(0x0); // 760bf8: push 0
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 760bfa: mov ecx, dword ptr [edx + 0xb74c4c]
        R.push(0x1); // 760c00: push 1
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 760c02: call 0x55f990
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 760c07: mov edi, dword ptr [esp + 0x10]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 760c0b: inc edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 760c0c: mov dword ptr [esp + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 760c10: mov eax, dword ptr [esi + 0x20]
        R.ecx = (((R.m.u8(((R.eax + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 760c13: movsx ecx, byte ptr [eax + 0x52]
        R.eax = (R.add((R.eax >>> 0), 0x38, 32)) | 0; // 760c17: add eax, 0x38
        R.push((R.eax >>> 0)); // 760c1a: push eax
        R.push((R.ecx >>> 0)); // 760c1b: push ecx
        R.push((R.ecx >>> 0)); // 760c1c: push ecx
        R.push(0xa16428); // 760c1d: push 0xa16428
        R.push(0xde1f64); // 760c22: push 0xde1f64
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 760c27: call 0x66f4e0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760c2c: mov ax, word ptr [0xae3184]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 760c32: mov ecx, dword ptr [esp + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 760c36: add esp, 0x14
        R.push(0xde1f64); // 760c39: push 0xde1f64
        R.push((R.eax >>> 0)); // 760c3e: push eax
        R.push(0x1); // 760c3f: push 1
        R.push(0x2c); // 760c41: push 0x2c
        R.push(0x0); // 760c43: push 0
        R.push(0x1021); // 760c45: push 0x1021
        R.push((R.ecx >>> 0)); // 760c4a: push ecx
        R.push(0x0); // 760c4b: push 0
        R.push((R.ebx >>> 0)); // 760c4d: push ebx
        R.ecx = (0xb74450) | 0; // 760c4e: mov ecx, 0xb74450
        R.call(0x804100, { n: 9, thisEcx: true, calleeClean: true }); // 760c53: call 0x804100
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 760c58: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 760c5c: inc eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 760c5d: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 760c61: mov eax, dword ptr [esi + 0x24]
        R.ecx = (((R.m.u8(((R.eax + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 760c64: movsx ecx, byte ptr [eax + 0x52]
        R.eax = (R.add((R.eax >>> 0), 0x38, 32)) | 0; // 760c68: add eax, 0x38
        R.push((R.eax >>> 0)); // 760c6b: push eax
        R.push((R.ecx >>> 0)); // 760c6c: push ecx
        R.push((R.ecx >>> 0)); // 760c6d: push ecx
        R.push(0xa16428); // 760c6e: push 0xa16428
        R.push(0xde1f64); // 760c73: push 0xde1f64
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 760c78: call 0x66f4e0
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 760c7d: mov eax, dword ptr [esp + 0x24]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760c81: mov dx, word ptr [0xae3184]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 760c88: add esp, 0x14
        R.ecx = ((R.eax >>> 0)) | 0; // 760c8b: mov ecx, eax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 760c8d: inc eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 760c8e: mov dword ptr [esp + 0x10], eax
        R.push(0xde1f64); // 760c92: push 0xde1f64
        R.push((R.edx >>> 0)); // 760c97: push edx
        R.push(0x1); // 760c98: push 1
        R.push(0x2c); // 760c9a: push 0x2c
        R.push(0x0); // 760c9c: push 0
        R.push(0x1021); // 760c9e: push 0x1021
        R.push((R.ecx >>> 0)); // 760ca3: push ecx
        R.push(0x0); // 760ca4: push 0
        R.push((R.ebx >>> 0)); // 760ca6: push ebx
        R.ecx = (0xb74450) | 0; // 760ca7: mov ecx, 0xb74450
        R.call(0x804100, { n: 9, thisEcx: true, calleeClean: true }); // 760cac: call 0x804100
        R.push(0xa16414); // 760cb1: push 0xa16414
        R.push(0xde1f64); // 760cb6: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 760cbb: call 0x66f4e0
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 760cc0: mov eax, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 760cc4: add esp, 8
        R.ecx = ((R.eax >>> 0)) | 0; // 760cc7: mov ecx, eax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 760cc9: inc eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 760cca: mov dword ptr [esp + 0x10], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760cce: mov ax, word ptr [0xae3184]
        R.push(0xde1f64); // 760cd4: push 0xde1f64
        R.push((R.eax >>> 0)); // 760cd9: push eax
        R.push(0x1); // 760cda: push 1
        R.push(0x2c); // 760cdc: push 0x2c
        R.push(0x0); // 760cde: push 0
        R.push(0x1021); // 760ce0: push 0x1021
        R.push((R.ecx >>> 0)); // 760ce5: push ecx
        R.push(0x0); // 760ce6: push 0
        R.push((R.ebx >>> 0)); // 760ce8: push ebx
        R.ecx = (0xb74450) | 0; // 760ce9: mov ecx, 0xb74450
        R.call(0x804100, { n: 9, thisEcx: true, calleeClean: true }); // 760cee: call 0x804100
        R.ecx = (R.m.u32(((R.esp + 0x37c) | 0) >>> 0)) | 0; // 760cf3: mov ecx, dword ptr [esp + 0x37c]
        R.m.w8(((R.ebp) | 0) >>> 0, 0x3); // 760cfa: mov byte ptr [ebp], 3
        R.m.w32(((R.ebp + 0x1) | 0) >>> 0, (R.ecx >>> 0)); // 760cfe: mov dword ptr [ebp + 1], ecx
        pc = 0x760d01; continue;
      case 0x760d01:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 760d01: xor edi, edi
        pc = 0x760d03; continue;
      case 0x760d03:
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 760d03: cmp ebp, edi
        if (R.zf) { pc = 0x7611ff; continue; } // 760d05: je 0x7611ff
        pc = 0x760d0b; continue;
      case 0x760d0b:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xb77c7a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760d0b: mov dx, word ptr [0xb77c7a]
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 760d12: movsx eax, dx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 760d15: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 760d18: shl eax, 8
        R.sub(R.m.u16(((R.eax + 0xb74c36) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 760d1b: cmp word ptr [eax + 0xb74c36], di
        if (!R.zf) { pc = 0x760e6d; continue; } // 760d22: jne 0x760e6d
        pc = 0x760d28; continue;
      case 0x760d28:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 760d28: mov ecx, dword ptr [0xb7431c]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 760d2e: cmp ecx, edi
        if (R.zf) { pc = 0x760e6d; continue; } // 760d30: je 0x760e6d
        pc = 0x760d36; continue;
      case 0x760d36:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 760d36: movsx eax, dx
        R.push((R.edi >>> 0)); // 760d39: push edi
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 760d3a: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 760d3d: shl edx, 8
        R.eax = (R.m.u32(((R.edx + 0xb74c26) | 0) >>> 0)) | 0; // 760d40: mov eax, dword ptr [edx + 0xb74c26]
        R.push((R.eax >>> 0)); // 760d46: push eax
        R.call(0x786fe0, { n: 2, thisEcx: true, calleeClean: true }); // 760d47: call 0x786fe0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 760d4c: test eax, eax
        if (R.cLE) { pc = 0x760e66; continue; } // 760d4e: jle 0x760e66
        pc = 0x760d54; continue;
      case 0x760d54:
        R.sub(R.m.u8(((R.esp + 0x378) | 0) >>> 0), 0x3, 8); // 760d54: cmp byte ptr [esp + 0x378], 3
        if (R.zf) { pc = 0x760e66; continue; } // 760d5c: je 0x760e66
        pc = 0x760d62; continue;
      case 0x760d62:
        R.push(0xa5a3e0); // 760d62: push 0xa5a3e0
        R.push(0xde1f64); // 760d67: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 760d6c: call 0x66f4e0
        R.eax = (R.m.u32(((0xae3138) | 0) >>> 0)) | 0; // 760d71: mov eax, dword ptr [0xae3138]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 760d76: add esp, 8
        R.logic(R.m.u32(((R.eax + 0x4) | 0) >>> 0) & 0x20000, 32); // 760d79: test dword ptr [eax + 4], 0x20000
        if (R.zf) { pc = 0x760deb; continue; } // 760d80: je 0x760deb
        pc = 0x760d82; continue;
      case 0x760d82:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31a8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760d82: mov cx, word ptr [0xae31a8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760d89: mov ax, word ptr [0xaebdea]
        R.push(0xffffffff); // 760d8f: push -1
        R.push((R.edi >>> 0)); // 760d91: push edi
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 760d92: mov word ptr [esp + 0x1c], cx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 760d97: mov edx, dword ptr [esp + 0x1c]
        R.push(0x3e9); // 760d9b: push 0x3e9
        R.push((R.edi >>> 0)); // 760da0: push edi
        R.m.w16(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 760da1: mov word ptr [esp + 0x28], ax
        R.push(0xde1f64); // 760da6: push 0xde1f64
        R.m.w16(((R.esp + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 760dab: mov word ptr [esp + 0x30], ax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 760db0: mov eax, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 760db4: mov ecx, dword ptr [esp + 0x30]
        R.push((R.edx >>> 0)); // 760db8: push edx
        R.push(0x1); // 760db9: push 1
        R.push(0xc); // 760dbb: push 0xc
        R.push((R.eax >>> 0)); // 760dbd: push eax
        R.push((R.ecx >>> 0)); // 760dbe: push ecx
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 760dbf: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 760dc6: push 1
        R.push((R.edi >>> 0)); // 760dc8: push edi
        R.push((R.edi >>> 0)); // 760dc9: push edi
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 760dca: lea edx, [eax + eax*2]
        R.push(0x24e); // 760dcd: push 0x24e
        R.push(0x50); // 760dd2: push 0x50
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 760dd4: shl edx, 8
        R.push(0x226); // 760dd7: push 0x226
        R.push(0xa); // 760ddc: push 0xa
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 760dde: mov ecx, dword ptr [edx + 0xb74c4c]
        R.push(0x802); // 760de4: push 0x802
        pc = 0x760e4e; continue; // 760de9: jmp 0x760e4e
      case 0x760deb:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31a8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760deb: mov ax, word ptr [0xae31a8]
        R.push(0xffffffff); // 760df1: push -1
        R.m.w16(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 760df3: mov word ptr [esp + 0x18], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760df8: mov ax, word ptr [0xaebdea]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 760dfe: mov ecx, dword ptr [esp + 0x18]
        R.push((R.edi >>> 0)); // 760e02: push edi
        R.push(0x3e9); // 760e03: push 0x3e9
        R.push((R.edi >>> 0)); // 760e08: push edi
        R.m.w16(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 760e09: mov word ptr [esp + 0x28], ax
        R.push(0xde1f64); // 760e0e: push 0xde1f64
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 760e13: mov edx, dword ptr [esp + 0x2c]
        R.m.w16(((R.esp + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 760e17: mov word ptr [esp + 0x30], ax
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 760e1c: mov eax, dword ptr [esp + 0x30]
        R.push((R.ecx >>> 0)); // 760e20: push ecx
        R.push(0x1); // 760e21: push 1
        R.push(0xc); // 760e23: push 0xc
        R.push((R.edx >>> 0)); // 760e25: push edx
        R.push((R.eax >>> 0)); // 760e26: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 760e27: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 760e2e: push 1
        R.push((R.edi >>> 0)); // 760e30: push edi
        R.push((R.edi >>> 0)); // 760e31: push edi
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 760e32: lea ecx, [eax + eax*2]
        R.push(0x24e); // 760e35: push 0x24e
        R.push(0x50); // 760e3a: push 0x50
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 760e3c: shl ecx, 8
        R.push(0x226); // 760e3f: push 0x226
        R.push(0xa); // 760e44: push 0xa
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 760e46: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.push(0x2); // 760e4c: push 2
        pc = 0x760e4e; continue;
      case 0x760e4e:
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 760e4e: call 0x55f990
        R.m.w16(((R.ebp + 0xd7) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 760e53: mov word ptr [ebp + 0xd7], ax
        R.m.w8(((R.ebp + 0xd9) | 0) >>> 0, 0x1); // 760e5a: mov byte ptr [ebp + 0xd9], 1
        pc = 0x7611f3; continue; // 760e61: jmp 0x7611f3
      case 0x760e66:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xb77c7a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760e66: mov dx, word ptr [0xb77c7a]
        pc = 0x760e6d; continue;
      case 0x760e6d:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 760e6d: movsx eax, dx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 760e70: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 760e73: shl eax, 8
        R.ecx = (((R.eax + 0xb74450) | 0)) | 0; // 760e76: lea ecx, [eax + 0xb74450]
        R.eax = (R.m.u32(((R.eax + 0xb74c26) | 0) >>> 0)) | 0; // 760e7c: mov eax, dword ptr [eax + 0xb74c26]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 760e82: cmp eax, edi
        if (R.zf) { pc = 0x760fbb; continue; } // 760e84: je 0x760fbb
        pc = 0x760e8a; continue;
      case 0x760e8a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760e8a: mov ax, word ptr [eax]
        R.eax = ((R.eax & 0xffff0000) | (((R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((0xae2364) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 760e8d: sub ax, word ptr [0xae2364]
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 760e94: add eax, 0x10
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 760e97: movsx eax, ax
        R.sub(R.m.u32(((R.eax * 4 + 0xb6b7d0) | 0) >>> 0), (R.edi >>> 0), 32); // 760e9a: cmp dword ptr [eax*4 + 0xb6b7d0], edi
        if (R.zf) { pc = 0x760fbb; continue; } // 760ea1: je 0x760fbb
        pc = 0x760ea7; continue;
      case 0x760ea7:
        R.sub(R.m.u8(((R.esp + 0x378) | 0) >>> 0), 0x3, 8); // 760ea7: cmp byte ptr [esp + 0x378], 3
        if (R.zf) { pc = 0x760fbb; continue; } // 760eaf: je 0x760fbb
        pc = 0x760eb5; continue;
      case 0x760eb5:
        R.push(0xa5a3d0); // 760eb5: push 0xa5a3d0
        R.push(0xde1f64); // 760eba: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 760ebf: call 0x66f4e0
        R.ecx = (R.m.u32(((0xae3138) | 0) >>> 0)) | 0; // 760ec4: mov ecx, dword ptr [0xae3138]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 760eca: add esp, 8
        R.logic(R.m.u32(((R.ecx + 0x4) | 0) >>> 0) & 0x20000, 32); // 760ecd: test dword ptr [ecx + 4], 0x20000
        if (R.zf) { pc = 0x760f3f; continue; } // 760ed4: je 0x760f3f
        pc = 0x760ed6; continue;
      case 0x760ed6:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31a8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760ed6: mov dx, word ptr [0xae31a8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760edd: mov ax, word ptr [0xaebdea]
        R.push(0xffffffff); // 760ee3: push -1
        R.push((R.edi >>> 0)); // 760ee5: push edi
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 760ee6: mov word ptr [esp + 0x1c], dx
        R.m.w16(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 760eeb: mov word ptr [esp + 0x20], ax
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 760ef0: mov ecx, dword ptr [esp + 0x20]
        R.m.w16(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 760ef4: mov word ptr [esp + 0x24], ax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 760ef9: mov eax, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 760efd: mov edx, dword ptr [esp + 0x24]
        R.push(0x421); // 760f01: push 0x421
        R.push((R.edi >>> 0)); // 760f06: push edi
        R.push(0xde1f64); // 760f07: push 0xde1f64
        R.push((R.eax >>> 0)); // 760f0c: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 760f0d: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 760f14: push 1
        R.push(0xc); // 760f16: push 0xc
        R.push((R.ecx >>> 0)); // 760f18: push ecx
        R.push((R.edx >>> 0)); // 760f19: push edx
        R.push(0x1); // 760f1a: push 1
        R.push((R.edi >>> 0)); // 760f1c: push edi
        R.push((R.edi >>> 0)); // 760f1d: push edi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 760f1e: lea eax, [eax + eax*2]
        R.push(0x24e); // 760f21: push 0x24e
        R.push(0x50); // 760f26: push 0x50
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 760f28: shl eax, 8
        R.push(0x226); // 760f2b: push 0x226
        R.push(0xa); // 760f30: push 0xa
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 760f32: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x802); // 760f38: push 0x802
        pc = 0x760fa3; continue; // 760f3d: jmp 0x760fa3
      case 0x760f3f:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31a8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760f3f: mov cx, word ptr [0xae31a8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 760f46: mov ax, word ptr [0xaebdea]
        R.push(0xffffffff); // 760f4c: push -1
        R.push((R.edi >>> 0)); // 760f4e: push edi
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 760f4f: mov word ptr [esp + 0x1c], cx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 760f54: mov edx, dword ptr [esp + 0x1c]
        R.push(0x421); // 760f58: push 0x421
        R.push((R.edi >>> 0)); // 760f5d: push edi
        R.m.w16(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 760f5e: mov word ptr [esp + 0x28], ax
        R.push(0xde1f64); // 760f63: push 0xde1f64
        R.m.w16(((R.esp + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 760f68: mov word ptr [esp + 0x30], ax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 760f6d: mov eax, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 760f71: mov ecx, dword ptr [esp + 0x30]
        R.push((R.edx >>> 0)); // 760f75: push edx
        R.push(0x1); // 760f76: push 1
        R.push(0xc); // 760f78: push 0xc
        R.push((R.eax >>> 0)); // 760f7a: push eax
        R.push((R.ecx >>> 0)); // 760f7b: push ecx
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 760f7c: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 760f83: push 1
        R.push((R.edi >>> 0)); // 760f85: push edi
        R.push((R.edi >>> 0)); // 760f86: push edi
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 760f87: lea edx, [eax + eax*2]
        R.push(0x24e); // 760f8a: push 0x24e
        R.push(0x50); // 760f8f: push 0x50
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 760f91: shl edx, 8
        R.push(0x226); // 760f94: push 0x226
        R.push(0xa); // 760f99: push 0xa
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 760f9b: mov ecx, dword ptr [edx + 0xb74c4c]
        R.push(0x2); // 760fa1: push 2
        pc = 0x760fa3; continue;
      case 0x760fa3:
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 760fa3: call 0x55f990
        R.m.w16(((R.ebp + 0xd7) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 760fa8: mov word ptr [ebp + 0xd7], ax
        R.m.w8(((R.ebp + 0xd9) | 0) >>> 0, 0x2); // 760faf: mov byte ptr [ebp + 0xd9], 2
        pc = 0x7611f3; continue; // 760fb6: jmp 0x7611f3
      case 0x760fbb:
        R.sub(R.m.u16(((R.ecx + 0x7e6) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 760fbb: cmp word ptr [ecx + 0x7e6], di
        if (!R.zf) { pc = 0x761127; continue; } // 760fc2: jne 0x761127
        pc = 0x760fc8; continue;
      case 0x760fc8:
        R.push(0x1); // 760fc8: push 1
        R.call(0x838d10, { n: 1, thisEcx: false, calleeClean: false }); // 760fca: call 0x838d10
        R.ebx = ((R.eax >>> 0)) | 0; // 760fcf: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 760fd1: add esp, 4
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 760fd4: cmp ebx, edi
        if (R.cLE) { pc = 0x761120; continue; } // 760fd6: jle 0x761120
        pc = 0x760fdc; continue;
      case 0x760fdc:
        R.sub(R.m.u8(((R.esp + 0x378) | 0) >>> 0), 0x3, 8); // 760fdc: cmp byte ptr [esp + 0x378], 3
        if (R.zf) { pc = 0x761120; continue; } // 760fe4: je 0x761120
        pc = 0x760fea; continue;
      case 0x760fea:
        R.push((R.edi >>> 0)); // 760fea: push edi
        R.call(0x838d10, { n: 1, thisEcx: false, calleeClean: false }); // 760feb: call 0x838d10
        R.esi = ((R.eax >>> 0)) | 0; // 760ff0: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 760ff2: add esp, 4
        R.sub((R.esi >>> 0), 0x2, 32); // 760ff5: cmp esi, 2
        if (!R.zf) { pc = 0x76100e; continue; } // 760ff8: jne 0x76100e
        pc = 0x760ffa; continue;
      case 0x760ffa:
        R.push(0xa5a3c0); // 760ffa: push 0xa5a3c0
        R.push(0xde1f64); // 760fff: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 761004: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 761009: add esp, 8
        pc = 0x761022; continue; // 76100c: jmp 0x761022
      case 0x76100e:
        R.push((R.esi >>> 0)); // 76100e: push esi
        R.push((R.ebx >>> 0)); // 76100f: push ebx
        R.push(0xa5a394); // 761010: push 0xa5a394
        R.push(0xde1f64); // 761015: push 0xde1f64
        R.call(0x66f4e0, { n: 4, thisEcx: false, calleeClean: false }); // 76101a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 76101f: add esp, 0x10
        pc = 0x761022; continue;
      case 0x761022:
        R.eax = (R.m.u32(((0xae3138) | 0) >>> 0)) | 0; // 761022: mov eax, dword ptr [0xae3138]
        R.logic(R.m.u32(((R.eax + 0x4) | 0) >>> 0) & 0x20000, 32); // 761027: test dword ptr [eax + 4], 0x20000
        if (R.zf) { pc = 0x761099; continue; } // 76102e: je 0x761099
        pc = 0x761030; continue;
      case 0x761030:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 761030: mov cx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 761037: mov ax, word ptr [0xaebdea]
        R.push(0xffffffff); // 76103d: push -1
        R.push((R.edi >>> 0)); // 76103f: push edi
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 761040: mov word ptr [esp + 0x1c], cx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 761045: mov edx, dword ptr [esp + 0x1c]
        R.push(0x3fc); // 761049: push 0x3fc
        R.push((R.edi >>> 0)); // 76104e: push edi
        R.m.w16(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76104f: mov word ptr [esp + 0x28], ax
        R.push(0xde1f64); // 761054: push 0xde1f64
        R.m.w16(((R.esp + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 761059: mov word ptr [esp + 0x30], ax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 76105e: mov eax, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 761062: mov ecx, dword ptr [esp + 0x30]
        R.push((R.edx >>> 0)); // 761066: push edx
        R.push(0x1); // 761067: push 1
        R.push(0xc); // 761069: push 0xc
        R.push((R.eax >>> 0)); // 76106b: push eax
        R.push((R.ecx >>> 0)); // 76106c: push ecx
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 76106d: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 761074: push 1
        R.push((R.edi >>> 0)); // 761076: push edi
        R.push((R.edi >>> 0)); // 761077: push edi
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 761078: lea edx, [eax + eax*2]
        R.push(0x24e); // 76107b: push 0x24e
        R.push(0x50); // 761080: push 0x50
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 761082: shl edx, 8
        R.push(0x226); // 761085: push 0x226
        R.push(0xa); // 76108a: push 0xa
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 76108c: mov ecx, dword ptr [edx + 0xb74c4c]
        R.push(0x802); // 761092: push 0x802
        pc = 0x7610fc; continue; // 761097: jmp 0x7610fc
      case 0x761099:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 761099: mov ax, word ptr [0xaebdec]
        R.push(0xffffffff); // 76109f: push -1
        R.m.w16(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7610a1: mov word ptr [esp + 0x18], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7610a6: mov ax, word ptr [0xaebdea]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7610ac: mov ecx, dword ptr [esp + 0x18]
        R.push((R.edi >>> 0)); // 7610b0: push edi
        R.push(0x3fc); // 7610b1: push 0x3fc
        R.push((R.edi >>> 0)); // 7610b6: push edi
        R.m.w16(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7610b7: mov word ptr [esp + 0x28], ax
        R.push(0xde1f64); // 7610bc: push 0xde1f64
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7610c1: mov edx, dword ptr [esp + 0x2c]
        R.m.w16(((R.esp + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7610c5: mov word ptr [esp + 0x30], ax
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 7610ca: mov eax, dword ptr [esp + 0x30]
        R.push((R.ecx >>> 0)); // 7610ce: push ecx
        R.push(0x1); // 7610cf: push 1
        R.push(0xc); // 7610d1: push 0xc
        R.push((R.edx >>> 0)); // 7610d3: push edx
        R.push((R.eax >>> 0)); // 7610d4: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7610d5: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 7610dc: push 1
        R.push((R.edi >>> 0)); // 7610de: push edi
        R.push((R.edi >>> 0)); // 7610df: push edi
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7610e0: lea ecx, [eax + eax*2]
        R.push(0x24e); // 7610e3: push 0x24e
        R.push(0x50); // 7610e8: push 0x50
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 7610ea: shl ecx, 8
        R.push(0x226); // 7610ed: push 0x226
        R.push(0xa); // 7610f2: push 0xa
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 7610f4: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.push(0x2); // 7610fa: push 2
        pc = 0x7610fc; continue;
      case 0x7610fc:
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 7610fc: call 0x55f990
        R.m.w16(((R.ebp + 0xd7) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 761101: mov word ptr [ebp + 0xd7], ax
        R.m.w8(((R.ebp + 0xd9) | 0) >>> 0, 0x3); // 761108: mov byte ptr [ebp + 0xd9], 3
        R.m.w32(((R.ebp + 0xda) | 0) >>> 0, (R.ebx >>> 0)); // 76110f: mov dword ptr [ebp + 0xda], ebx
        R.m.w32(((R.ebp + 0xde) | 0) >>> 0, (R.esi >>> 0)); // 761115: mov dword ptr [ebp + 0xde], esi
        pc = 0x7611ff; continue; // 76111b: jmp 0x7611ff
      case 0x761120:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xb77c7a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 761120: mov dx, word ptr [0xb77c7a]
        pc = 0x761127; continue;
      case 0x761127:
        R.eax = (R.m.u32(((0xae3138) | 0) >>> 0)) | 0; // 761127: mov eax, dword ptr [0xae3138]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 76112c: mov ecx, dword ptr [eax + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76112f: mov ax, word ptr [0xaebdea]
        R.logic((R.ecx >>> 0) & 0x20000, 32); // 761135: test ecx, 0x20000
        if (R.zf) { pc = 0x761191; continue; } // 76113b: je 0x761191
        pc = 0x76113d; continue;
      case 0x76113d:
        R.push(0xffffffff); // 76113d: push -1
        R.push((R.edi >>> 0)); // 76113f: push edi
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 761140: mov word ptr [esp + 0x1c], ax
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 761145: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edi >>> 0)); // 761149: push edi
        R.push((R.edi >>> 0)); // 76114a: push edi
        R.m.w16(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76114b: mov word ptr [esp + 0x28], ax
        R.push(0xad9c64); // 761150: push 0xad9c64
        R.m.w16(((R.esp + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 761155: mov word ptr [esp + 0x30], ax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 76115a: mov eax, dword ptr [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 76115e: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 76115f: mov ecx, dword ptr [esp + 0x34]
        R.push(0x1); // 761163: push 1
        R.push(0xc); // 761165: push 0xc
        R.push((R.eax >>> 0)); // 761167: push eax
        R.push((R.ecx >>> 0)); // 761168: push ecx
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 761169: movsx eax, dx
        R.push(0x1); // 76116c: push 1
        R.push((R.edi >>> 0)); // 76116e: push edi
        R.push((R.edi >>> 0)); // 76116f: push edi
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 761170: lea edx, [eax + eax*2]
        R.push(0x24e); // 761173: push 0x24e
        R.push(0x50); // 761178: push 0x50
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 76117a: shl edx, 8
        R.push(0x226); // 76117d: push 0x226
        R.push(0xa); // 761182: push 0xa
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 761184: mov ecx, dword ptr [edx + 0xb74c4c]
        R.push(0x802); // 76118a: push 0x802
        pc = 0x7611e0; continue; // 76118f: jmp 0x7611e0
      case 0x761191:
        R.push(0xffffffff); // 761191: push -1
        R.push((R.edi >>> 0)); // 761193: push edi
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 761194: mov word ptr [esp + 0x1c], ax
        R.m.w16(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 761199: mov word ptr [esp + 0x20], ax
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 76119e: mov ecx, dword ptr [esp + 0x20]
        R.m.w16(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7611a2: mov word ptr [esp + 0x24], ax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7611a7: mov eax, dword ptr [esp + 0x1c]
        R.push((R.edi >>> 0)); // 7611ab: push edi
        R.push((R.edi >>> 0)); // 7611ac: push edi
        R.push(0xad9c64); // 7611ad: push 0xad9c64
        R.push((R.eax >>> 0)); // 7611b2: push eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7611b3: mov eax, dword ptr [esp + 0x34]
        R.push(0x1); // 7611b7: push 1
        R.push(0xc); // 7611b9: push 0xc
        R.push((R.ecx >>> 0)); // 7611bb: push ecx
        R.push((R.eax >>> 0)); // 7611bc: push eax
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7611bd: movsx eax, dx
        R.push(0x1); // 7611c0: push 1
        R.push((R.edi >>> 0)); // 7611c2: push edi
        R.push((R.edi >>> 0)); // 7611c3: push edi
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7611c4: lea ecx, [eax + eax*2]
        R.push(0x24e); // 7611c7: push 0x24e
        R.push(0x50); // 7611cc: push 0x50
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 7611ce: shl ecx, 8
        R.push(0x226); // 7611d1: push 0x226
        R.push(0xa); // 7611d6: push 0xa
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 7611d8: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.push(0x2); // 7611de: push 2
        pc = 0x7611e0; continue;
      case 0x7611e0:
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 7611e0: call 0x55f990
        R.m.w16(((R.ebp + 0xd7) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7611e5: mov word ptr [ebp + 0xd7], ax
        R.m.w8(((R.ebp + 0xd9) | 0) >>> 0, 0x0); // 7611ec: mov byte ptr [ebp + 0xd9], 0
        pc = 0x7611f3; continue;
      case 0x7611f3:
        R.m.w32(((R.ebp + 0xda) | 0) >>> 0, (R.edi >>> 0)); // 7611f3: mov dword ptr [ebp + 0xda], edi
        R.m.w32(((R.ebp + 0xde) | 0) >>> 0, (R.edi >>> 0)); // 7611f9: mov dword ptr [ebp + 0xde], edi
        pc = 0x7611ff; continue;
      case 0x7611ff:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7611ff: movsx eax, word ptr [0xb77c7a]
        R.esi = (R.pop()) | 0; // 761206: pop esi
        R.ebx = (R.pop()) | 0; // 761207: pop ebx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 761208: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 76120b: shl edx, 8
        R.sub(R.m.u32(((R.edx + 0xb74c26) | 0) >>> 0), (R.edi >>> 0), 32); // 76120e: cmp dword ptr [edx + 0xb74c26], edi
        if (R.zf) { pc = 0x761238; continue; } // 761214: je 0x761238
        pc = 0x761216; continue;
      case 0x761216:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 761216: mov ecx, dword ptr [0xb63c98]
        R.push((R.edi >>> 0)); // 76121c: push edi
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 76121d: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 761222: test eax, eax
        if (R.zf) { pc = 0x761238; continue; } // 761224: je 0x761238
        pc = 0x761226; continue;
      case 0x761226:
        R.push((R.edi >>> 0)); // 761226: push edi
        R.call(0x90c510, { n: 0, thisEcx: true, calleeClean: false }); // 761227: call 0x90c510
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 76122c: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 761232: push eax
        R.call(0x5fdd30, { n: 2, thisEcx: false, calleeClean: true }); // 761233: call 0x5fdd30
        pc = 0x761238; continue;
      case 0x761238:
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 761238: cmp ebp, edi
        if (R.zf) { pc = 0x76124e; continue; } // 76123a: je 0x76124e
        pc = 0x76123c; continue;
      case 0x76123c:
        R.sub(R.m.u32(((R.ebp + 0x6) | 0) >>> 0), (R.edi >>> 0), 32); // 76123c: cmp dword ptr [ebp + 6], edi
        if (!R.zf) { pc = 0x76124e; continue; } // 76123f: jne 0x76124e
        pc = 0x761241; continue;
      case 0x761241:
        R.call(0x90c510, { n: 217, thisEcx: true, calleeClean: false }); // 761241: call 0x90c510
        R.eax = (R.add((R.eax >>> 0), 0x3e8, 32)) | 0; // 761246: add eax, 0x3e8
        R.m.w32(((R.ebp + 0x6) | 0) >>> 0, (R.eax >>> 0)); // 76124b: mov dword ptr [ebp + 6], eax
        pc = 0x76124e; continue;
      case 0x76124e:
        R.edi = (R.pop()) | 0; // 76124e: pop edi
        R.ebp = (R.pop()) | 0; // 76124f: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x364, 32)) | 0; // 761250: add esp, 0x364
        return R.ret(0); // 761256: ret 
      default: throw new Error(`f_75db00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
