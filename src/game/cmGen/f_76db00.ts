// 0x76db00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=1, 53b4f0=1, 53c590=3, 53dba0=4, 542100=6, 547d30=3, 5acee0=18tc, 5e8290=9, 5fd6b0=2c, 600a50=5, 62c400=1tc, 66f4e0=5, 68d020=0t, 68d040=0t, 68d1b0=0t, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76db00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76db00;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x76db00:
        R.push(0xffffffff); // 76db00: push -1
        R.push(0x95dddb); // 76db02: push 0x95dddb
        R.eax = (0) | 0; // 76db07: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 76db0d: push eax
        /* fs */ // 76db0e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x39c, 32)) | 0; // 76db15: sub esp, 0x39c
        R.push((R.ebx >>> 0)); // 76db1b: push ebx
        R.push((R.ebp >>> 0)); // 76db1c: push ebp
        R.push((R.esi >>> 0)); // 76db1d: push esi
        R.esi = (R.m.u32(((R.esp + 0x3b8) | 0) >>> 0)) | 0; // 76db1e: mov esi, dword ptr [esp + 0x3b8]
        R.push((R.edi >>> 0)); // 76db25: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 76db26: xor edi, edi
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 76db28: cmp esi, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 76db2a: mov dword ptr [esp + 0x14], ecx
        if (!R.zf) { pc = 0x76db66; continue; } // 76db2e: jne 0x76db66
        pc = 0x76db30; continue;
      case 0x76db30:
        R.eax = (((R.esp + 0x80) | 0)) | 0; // 76db30: lea eax, [esp + 0x80]
        R.ecx = (((R.esp + 0x180) | 0)) | 0; // 76db37: lea ecx, [esp + 0x180]
        R.push((R.eax >>> 0)); // 76db3e: push eax
        R.push((R.ecx >>> 0)); // 76db3f: push ecx
        R.push((R.edi >>> 0)); // 76db40: push edi
        R.push((R.edi >>> 0)); // 76db41: push edi
        R.push(0xa5b2a4); // 76db42: push 0xa5b2a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 76db47: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 76db4c: add esp, 0x14
        R.edx = (((R.esp + 0x80) | 0)) | 0; // 76db4f: lea edx, [esp + 0x80]
        R.eax = (((R.esp + 0x180) | 0)) | 0; // 76db56: lea eax, [esp + 0x180]
        R.push(0x9ce); // 76db5d: push 0x9ce
        R.push((R.edx >>> 0)); // 76db62: push edx
        R.push((R.eax >>> 0)); // 76db63: push eax
        pc = 0x76dbaf; continue; // 76db64: jmp 0x76dbaf
      case 0x76db66:
        R.ebp = (R.m.u32(((R.esp + 0x3cc) | 0) >>> 0)) | 0; // 76db66: mov ebp, dword ptr [esp + 0x3cc]
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 76db6d: cmp ebp, edi
        if (R.zf) { pc = 0x76dbe7; continue; } // 76db6f: je 0x76dbe7
        pc = 0x76db71; continue;
      case 0x76db71:
        R.sub(R.m.u32(((R.esp + 0x3d0) | 0) >>> 0), 0x32, 32); // 76db71: cmp dword ptr [esp + 0x3d0], 0x32
        if (!R.cL) { pc = 0x76dbe7; continue; } // 76db79: jge 0x76dbe7
        pc = 0x76db7b; continue;
      case 0x76db7b:
        R.ecx = (((R.esp + 0x180) | 0)) | 0; // 76db7b: lea ecx, [esp + 0x180]
        R.edx = (((R.esp + 0x80) | 0)) | 0; // 76db82: lea edx, [esp + 0x80]
        R.push((R.ecx >>> 0)); // 76db89: push ecx
        R.push((R.edx >>> 0)); // 76db8a: push edx
        R.push((R.edi >>> 0)); // 76db8b: push edi
        R.push((R.edi >>> 0)); // 76db8c: push edi
        R.push(0xa5b2a4); // 76db8d: push 0xa5b2a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 76db92: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 76db97: add esp, 0x14
        R.eax = (((R.esp + 0x180) | 0)) | 0; // 76db9a: lea eax, [esp + 0x180]
        R.ecx = (((R.esp + 0x80) | 0)) | 0; // 76dba1: lea ecx, [esp + 0x80]
        R.push(0x9d8); // 76dba8: push 0x9d8
        R.push((R.eax >>> 0)); // 76dbad: push eax
        R.push((R.ecx >>> 0)); // 76dbae: push ecx
        pc = 0x76dbaf; continue;
      case 0x76dbaf:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 76dbaf: call 0x90d130
        R.push((R.eax >>> 0)); // 76dbb4: push eax
        R.push(0x9870e8); // 76dbb5: push 0x9870e8
        R.push(0xae24d0); // 76dbba: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 76dbbf: call 0x944c9f
        R.push((R.edi >>> 0)); // 76dbc4: push edi
        R.push(0xae24d0); // 76dbc5: push 0xae24d0
        R.push(0x9870e0); // 76dbca: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 76dbcf: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 76dbd4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 76dbd7: mov dword ptr [0xb67a34], edi
        R.eax = (0x1) | 0; // 76dbdd: mov eax, 1
        pc = 0x76dfe6; continue; // 76dbe2: jmp 0x76dfe6
      case 0x76dbe7:
        R.ebx = (R.m.u32(((R.esp + 0x3c4) | 0) >>> 0)) | 0; // 76dbe7: mov ebx, dword ptr [esp + 0x3c4]
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 76dbee: cmp ebx, edi
        if (R.zf) { pc = 0x76dc9f; continue; } // 76dbf0: je 0x76dc9f
        pc = 0x76dbf6; continue;
      case 0x76dbf6:
        R.edx = (R.m.u32(((R.ebx + 0x1a) | 0) >>> 0)) | 0; // 76dbf6: mov edx, dword ptr [ebx + 0x1a]
        R.push((R.edx >>> 0)); // 76dbf9: push edx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 76dbfa: call 0x53b3d0
        R.push((R.eax >>> 0)); // 76dbff: push eax
        R.push((R.ebx >>> 0)); // 76dc00: push ebx
        R.call(0x547d30, { n: 3, thisEcx: false, calleeClean: false }); // 76dc01: call 0x547d30
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 76dc06: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76dc09: test eax, eax
        if (R.zf) { pc = 0x76dc48; continue; } // 76dc0b: je 0x76dc48
        pc = 0x76dc0d; continue;
      case 0x76dc0d:
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 76dc0d: cmp ebp, edi
        if (R.zf) { pc = 0x76dfe4; continue; } // 76dc0f: je 0x76dfe4
        pc = 0x76dc15; continue;
      case 0x76dc15:
        R.push(0x1); // 76dc15: push 1
        R.eax = (((R.esp + 0x284) | 0)) | 0; // 76dc17: lea eax, [esp + 0x284]
        R.push(0x12c); // 76dc1e: push 0x12c
        R.push((R.eax >>> 0)); // 76dc23: push eax
        R.push((R.ebx >>> 0)); // 76dc24: push ebx
        R.call(0x53dba0, { n: 4, thisEcx: false, calleeClean: false }); // 76dc25: call 0x53dba0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 76dc2a: add esp, 0x10
        R.ecx = (((R.esp + 0x280) | 0)) | 0; // 76dc2d: lea ecx, [esp + 0x280]
        R.push((R.ecx >>> 0)); // 76dc34: push ecx
        R.push(0xa5b4c8); // 76dc35: push 0xa5b4c8
        R.push((R.ebp >>> 0)); // 76dc3a: push ebp
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 76dc3b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 76dc40: add esp, 0xc
        pc = 0x76dfe4; continue; // 76dc43: jmp 0x76dfe4
      case 0x76dc48:
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 76dc48: mov eax, dword ptr [ebx + 0x24]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 76dc4b: cmp eax, edi
        if (R.zf) { pc = 0x76dc9f; continue; } // 76dc4d: je 0x76dc9f
        pc = 0x76dc4f; continue;
      case 0x76dc4f:
        R.sub(R.m.u32(((R.eax + 0x53) | 0) >>> 0), (R.esi >>> 0), 32); // 76dc4f: cmp dword ptr [eax + 0x53], esi
        if (R.zf) { pc = 0x76dc9f; continue; } // 76dc52: je 0x76dc9f
        pc = 0x76dc54; continue;
      case 0x76dc54:
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 76dc54: cmp ebp, edi
        if (R.zf) { pc = 0x76dfe4; continue; } // 76dc56: je 0x76dfe4
        pc = 0x76dc5c; continue;
      case 0x76dc5c:
        R.push(0x1); // 76dc5c: push 1
        R.edx = (((R.esp + 0x284) | 0)) | 0; // 76dc5e: lea edx, [esp + 0x284]
        R.push(0x12c); // 76dc65: push 0x12c
        R.push((R.edx >>> 0)); // 76dc6a: push edx
        R.push((R.ebx >>> 0)); // 76dc6b: push ebx
        R.call(0x53dba0, { n: 4, thisEcx: false, calleeClean: false }); // 76dc6c: call 0x53dba0
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 76dc71: mov eax, dword ptr [ebx + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 76dc74: add esp, 0x10
        R.edx = (((R.esp + 0x280) | 0)) | 0; // 76dc77: lea edx, [esp + 0x280]
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 76dc7e: mov eax, dword ptr [eax + 0x53]
        R.ecx = (((R.m.u8(((R.eax + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 76dc81: movsx ecx, byte ptr [eax + 0x52]
        R.eax = (R.add((R.eax >>> 0), 0x38, 32)) | 0; // 76dc85: add eax, 0x38
        R.push((R.eax >>> 0)); // 76dc88: push eax
        R.push((R.edx >>> 0)); // 76dc89: push edx
        R.push((R.ecx >>> 0)); // 76dc8a: push ecx
        R.push((R.ecx >>> 0)); // 76dc8b: push ecx
        R.push(0xa5b460); // 76dc8c: push 0xa5b460
        R.push((R.ebp >>> 0)); // 76dc91: push ebp
        R.call(0x66f4e0, { n: 6, thisEcx: false, calleeClean: false }); // 76dc92: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 76dc97: add esp, 0x18
        pc = 0x76dfe4; continue; // 76dc9a: jmp 0x76dfe4
      case 0x76dc9f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76dc9f: mov bl, byte ptr [esp + 0x3c0]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 76dca6: test bl, bl
        if (!R.zf) { pc = 0x76dcb2; continue; } // 76dca8: jne 0x76dcb2
        pc = 0x76dcaa; continue;
      case 0x76dcaa:
        R.push((R.esi >>> 0)); // 76dcaa: push esi
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 76dcab: call 0x53b3d0
        pc = 0x76dcd6; continue; // 76dcb0: jmp 0x76dcd6
      case 0x76dcb2:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 76dcb2: cmp bl, 1
        R.push((R.esi >>> 0)); // 76dcb5: push esi
        if (!R.zf) { pc = 0x76dcd1; continue; } // 76dcb6: jne 0x76dcd1
        pc = 0x76dcb8; continue;
      case 0x76dcb8:
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 76dcb8: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76dcbd: add esp, 4
        R.ebp = ((R.eax >>> 0)) | 0; // 76dcc0: mov ebp, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x1); // 76dcc2: mov dword ptr [esp + 0x20], 1
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x8); // 76dcca: mov byte ptr [esp + 0x1c], 8
        pc = 0x76dce4; continue; // 76dccf: jmp 0x76dce4
      case 0x76dcd1:
        R.call(0x53b4f0, { n: 1, thisEcx: false, calleeClean: false }); // 76dcd1: call 0x53b4f0
        pc = 0x76dcd6; continue;
      case 0x76dcd6:
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76dcd6: add esp, 4
        R.ebp = ((R.eax >>> 0)) | 0; // 76dcd9: mov ebp, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 76dcdb: mov dword ptr [esp + 0x20], edi
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x4); // 76dcdf: mov byte ptr [esp + 0x1c], 4
        pc = 0x76dce4; continue;
      case 0x76dce4:
        R.push((R.esi >>> 0)); // 76dce4: push esi
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 76dce5: call 0x53b3d0
        R.eax = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 76dcea: mov eax, dword ptr [eax + 0xcf]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76dcf0: add esp, 4
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 76dcf3: mov dword ptr [esp + 0x24], eax
        R.push((R.edi >>> 0)); // 76dcf7: push edi
        R.push((R.edi >>> 0)); // 76dcf8: push edi
        R.push(0x1); // 76dcf9: push 1
        R.push((R.edi >>> 0)); // 76dcfb: push edi
        R.push((R.esi >>> 0)); // 76dcfc: push esi
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 76dcfd: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76dd02: add esp, 4
        R.push((R.eax >>> 0)); // 76dd05: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 76dd06: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 76dd0b: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76dd0e: test eax, eax
        if (!R.zf) { pc = 0x76dd16; continue; } // 76dd10: jne 0x76dd16
        pc = 0x76dd12; continue;
      case 0x76dd12:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edi >>> 0)); // 76dd12: mov dword ptr [esp + 0x24], edi
        pc = 0x76dd16; continue;
      case 0x76dd16:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76dd16: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 76dd18: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 76dd1b: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 76dd1e: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76dd21: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 76dd25: mov ecx, dword ptr [eax + 4]
        R.eax = (R.m.u32(((R.esp + 0x3c8) | 0) >>> 0)) | 0; // 76dd28: mov eax, dword ptr [esp + 0x3c8]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 76dd2f: cmp eax, edi
        R.esi = (((R.ecx + R.edx * 2) | 0)) | 0; // 76dd31: lea esi, [ecx + edx*2]
        if (R.zf) { pc = 0x76dddd; continue; } // 76dd34: je 0x76dddd
        pc = 0x76dd3a; continue;
      case 0x76dd3a:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 76dd3a: movsx eax, bl
        R.push(0x0); // 76dd3d: push 0
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 76dd3f: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 76dd42: mov eax, dword ptr [esp + 0x20]
        R.push((R.eax >>> 0)); // 76dd46: push eax
        R.push((R.ebp >>> 0)); // 76dd47: push ebp
        R.edi = (((R.esi + R.edx * 4 + 0x42) | 0)) | 0; // 76dd48: lea edi, [esi + edx*4 + 0x42]
        R.call(0x53c590, { n: 3, thisEcx: false, calleeClean: false }); // 76dd4c: call 0x53c590
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76dd51: mov cl, byte ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 76dd53: add esp, 0xc
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 76dd56: cmp al, cl
        if (R.cL) { pc = 0x76dda4; continue; } // 76dd58: jl 0x76dda4
        pc = 0x76dd5a; continue;
      case 0x76dd5a:
        R.esi = (R.m.u32(((R.esp + 0x3cc) | 0) >>> 0)) | 0; // 76dd5a: mov esi, dword ptr [esp + 0x3cc]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 76dd61: test esi, esi
        if (R.zf) { pc = 0x76dfe4; continue; } // 76dd63: je 0x76dfe4
        pc = 0x76dd69; continue;
      case 0x76dd69:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 76dd69: mov edx, dword ptr [esp + 0x20]
        R.push(0x1); // 76dd6d: push 1
        R.push(0x2); // 76dd6f: push 2
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 76dd71: lea ecx, [esp + 0x40]
        R.push(0x47); // 76dd75: push 0x47
        R.push((R.ecx >>> 0)); // 76dd77: push ecx
        R.push((R.edx >>> 0)); // 76dd78: push edx
        R.push((R.ebp >>> 0)); // 76dd79: push ebp
        R.call(0x542100, { n: 6, thisEcx: false, calleeClean: false }); // 76dd7a: call 0x542100
        R.edx = (((R.m.u8(((R.edi) | 0) >>> 0)) << 24 >> 24)) | 0; // 76dd7f: movsx edx, byte ptr [edi]
        R.eax = (((R.m.u8(((R.ebp + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 76dd82: movsx eax, byte ptr [ebp + 0x52]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 76dd86: add esp, 0x18
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 76dd89: lea ecx, [esp + 0x38]
        R.push((R.ecx >>> 0)); // 76dd8d: push ecx
        R.push((R.edx >>> 0)); // 76dd8e: push edx
        R.push((R.eax >>> 0)); // 76dd8f: push eax
        R.push((R.eax >>> 0)); // 76dd90: push eax
        R.push(0xa5b3e0); // 76dd91: push 0xa5b3e0
        R.push((R.esi >>> 0)); // 76dd96: push esi
        R.call(0x66f4e0, { n: 6, thisEcx: false, calleeClean: false }); // 76dd97: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 76dd9c: add esp, 0x18
        pc = 0x76dfe4; continue; // 76dd9f: jmp 0x76dfe4
      case 0x76dda4:
        R.eax = (R.m.u32(((R.esp + 0x3c4) | 0) >>> 0)) | 0; // 76dda4: mov eax, dword ptr [esp + 0x3c4]
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 76ddab: mov ecx, dword ptr [0xb63d28]
        R.push((R.eax >>> 0)); // 76ddb1: push eax
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 76ddb2: call 0x62c400
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 76ddb7: cmp al, 2
        if (!R.zf) { pc = 0x76dddd; continue; } // 76ddb9: jne 0x76dddd
        pc = 0x76ddbb; continue;
      case 0x76ddbb:
        R.eax = (R.m.u32(((R.esp + 0x3cc) | 0) >>> 0)) | 0; // 76ddbb: mov eax, dword ptr [esp + 0x3cc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76ddc2: test eax, eax
        if (R.zf) { pc = 0x76dfe4; continue; } // 76ddc4: je 0x76dfe4
        pc = 0x76ddca; continue;
      case 0x76ddca:
        R.push(0xa5b3bc); // 76ddca: push 0xa5b3bc
        R.push((R.eax >>> 0)); // 76ddcf: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 76ddd0: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 76ddd5: add esp, 8
        pc = 0x76dfe4; continue; // 76ddd8: jmp 0x76dfe4
      case 0x76dddd:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 76dddd: movsx eax, bl
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 76dde0: lea ecx, [eax + eax*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx * 4 + 0x45) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76dde3: mov al, byte ptr [esi + ecx*4 + 0x45]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76dde7: test al, al
        R.edi = (((R.esi + R.ecx * 4) | 0)) | 0; // 76dde9: lea edi, [esi + ecx*4]
        if (R.zf) { pc = 0x76de03; continue; } // 76ddec: je 0x76de03
        pc = 0x76ddee; continue;
      case 0x76ddee:
        R.eax = (R.m.u32(((R.esp + 0x3c8) | 0) >>> 0)) | 0; // 76ddee: mov eax, dword ptr [esp + 0x3c8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76ddf5: test eax, eax
        if (R.zf) { pc = 0x76de03; continue; } // 76ddf7: je 0x76de03
        pc = 0x76ddf9; continue;
      case 0x76ddf9:
        R.eax = (0x1) | 0; // 76ddf9: mov eax, 1
        pc = 0x76dfe6; continue; // 76ddfe: jmp 0x76dfe6
      case 0x76de03:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76de03: mov al, byte ptr [edi + 0x44]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76de06: test al, al
        if (!R.zf) { pc = 0x76de14; continue; } // 76de08: jne 0x76de14
        pc = 0x76de0a; continue;
      case 0x76de0a:
        R.eax = (0x1) | 0; // 76de0a: mov eax, 1
        pc = 0x76dfe6; continue; // 76de0f: jmp 0x76dfe6
      case 0x76de14:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 76de14: test bl, bl
        if (R.zf) { pc = 0x76dea9; continue; } // 76de16: je 0x76dea9
        pc = 0x76de1c; continue;
      case 0x76de1c:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 76de1c: mov eax, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76de20: test eax, eax
        if (R.zf) { pc = 0x76dea9; continue; } // 76de22: je 0x76dea9
        pc = 0x76de28; continue;
      case 0x76de28:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76de28: mov ebx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 76de2c: mov eax, dword ptr [ebx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76de2e: test eax, eax
        if (R.zf) { pc = 0x76de89; continue; } // 76de30: je 0x76de89
        pc = 0x76de32; continue;
      case 0x76de32:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 76de32: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 76de35: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 76de38: mov ecx, dword ptr [ebx]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 76de3a: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76de3f: test eax, eax
        if (R.zf) { pc = 0x76de89; continue; } // 76de41: je 0x76de89
        pc = 0x76de43; continue;
      case 0x76de43:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76de43: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 76de45: mov edx, dword ptr [ebp]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 76de48: cmp ecx, edx
        if (!R.zf) { pc = 0x76de7e; continue; } // 76de4a: jne 0x76de7e
        pc = 0x76de4c; continue;
      case 0x76de4c:
        R.esi = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 76de4c: mov esi, dword ptr [eax + 8]
        R.edx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 76de4f: mov edx, dword ptr [eax + 0xc]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76de52: mov ax, word ptr [0xae2c92]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 76de58: mov dword ptr [esp + 0x14], esi
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76de5c: mov cx, word ptr [esp + 0x16]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 76de61: mov dword ptr [esp + 0x18], edx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 76de65: cmp cx, ax
        if (R.cf) { pc = 0x76deaf; continue; } // 76de68: jb 0x76deaf
        pc = 0x76de6a; continue;
      case 0x76de6a:
        if (!R.cBE) { pc = 0x76de7e; continue; } // 76de6a: ja 0x76de7e
        pc = 0x76de6c; continue;
      case 0x76de6c:
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 76de6c: mov ecx, dword ptr [0xae2c90]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 76de72: xor edx, edx
        R.sub(((R.esi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 76de74: cmp si, cx
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 76de77: setl dl
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 76de7a: test edx, edx
        if (!R.zf) { pc = 0x76deb5; continue; } // 76de7c: jne 0x76deb5
        pc = 0x76de7e; continue;
      case 0x76de7e:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 76de7e: mov ecx, dword ptr [ebx]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 76de80: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76de85: test eax, eax
        if (!R.zf) { pc = 0x76de43; continue; } // 76de87: jne 0x76de43
        pc = 0x76de89; continue;
      case 0x76de89:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 76de89: mov eax, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 76de8d: mov ecx, dword ptr [0xb63c98]
        R.push(0x0); // 76de93: push 0
        R.push((R.eax >>> 0)); // 76de95: push eax
        R.call(0x5fd6b0, { n: 2, thisEcx: false, calleeClean: true }); // 76de96: call 0x5fd6b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76de9b: test eax, eax
        if (!R.zf) { pc = 0x76dea9; continue; } // 76de9d: jne 0x76dea9
        pc = 0x76de9f; continue;
      case 0x76de9f:
        R.eax = (0x1) | 0; // 76de9f: mov eax, 1
        pc = 0x76dfe6; continue; // 76dea4: jmp 0x76dfe6
      case 0x76dea9:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76dea9: mov ax, word ptr [0xae2c92]
        pc = 0x76deaf; continue;
      case 0x76deaf:
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 76deaf: mov ecx, dword ptr [0xae2c90]
        pc = 0x76deb5; continue;
      case 0x76deb5:
        R.esi = (R.m.u32(((R.edi + 0x3a) | 0) >>> 0)) | 0; // 76deb5: mov esi, dword ptr [edi + 0x3a]
        R.edx = (R.m.u32(((R.edi + 0x3e) | 0) >>> 0)) | 0; // 76deb8: mov edx, dword ptr [edi + 0x3e]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 76debb: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 76debf: mov dword ptr [esp + 0x18], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76dec3: mov dx, word ptr [esp + 0x16]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 76dec8: cmp dx, ax
        if (R.cf) { pc = 0x76dedb; continue; } // 76decb: jb 0x76dedb
        pc = 0x76decd; continue;
      case 0x76decd:
        if (!R.cBE) { pc = 0x76dee5; continue; } // 76decd: ja 0x76dee5
        pc = 0x76decf; continue;
      case 0x76decf:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 76decf: xor edx, edx
        R.sub(((R.esi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 76ded1: cmp si, cx
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 76ded4: setl dl
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 76ded7: test edx, edx
        if (R.zf) { pc = 0x76dee5; continue; } // 76ded9: je 0x76dee5
        pc = 0x76dedb; continue;
      case 0x76dedb:
        R.eax = (0x1) | 0; // 76dedb: mov eax, 1
        pc = 0x76dfe6; continue; // 76dee0: jmp 0x76dfe6
      case 0x76dee5:
        R.edx = (R.m.u32(((R.edi + 0x3a) | 0) >>> 0)) | 0; // 76dee5: mov edx, dword ptr [edi + 0x3a]
        R.esi = (R.m.u32(((R.edi + 0x3e) | 0) >>> 0)) | 0; // 76dee8: mov esi, dword ptr [edi + 0x3e]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 76deeb: mov dword ptr [esp + 0x14], edx
        R.sub(R.m.u16(((R.esp + 0x16) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 76deef: cmp word ptr [esp + 0x16], ax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 76def4: mov dword ptr [esp + 0x18], esi
        if (!R.zf) { pc = 0x76df8e; continue; } // 76def8: jne 0x76df8e
        pc = 0x76defe; continue;
      case 0x76defe:
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 76defe: cmp dx, cx
        if (!R.zf) { pc = 0x76df8e; continue; } // 76df01: jne 0x76df8e
        pc = 0x76df07; continue;
      case 0x76df07:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 76df07: mov dword ptr [esp + 0x14], ecx
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 76df0b: lea ecx, [esp + 0x28]
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76df0f: mov word ptr [esp + 0x1c], ax
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 76df14: mov byte ptr [esp + 0x13], 0
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 76df19: call 0x68d020
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 76df1e: mov eax, dword ptr [esp + 0x20]
        R.push(0x0); // 76df22: push 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76df24: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 76df26: sete al
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 76df29: mov edx, dword ptr [ebp]
        R.push((R.eax >>> 0)); // 76df2c: push eax
        R.push(0xfffffffe); // 76df2d: push -2
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 76df2f: lea ecx, [esp + 0x34]
        R.push(0x1); // 76df33: push 1
        R.push((R.ecx >>> 0)); // 76df35: push ecx
        R.push(0x1); // 76df36: push 1
        R.push(0x0); // 76df38: push 0
        R.push(0x0); // 76df3a: push 0
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 76df3c: or esi, 0xffffffff
        R.push(0x0); // 76df3f: push 0
        R.push((R.esi >>> 0)); // 76df41: push esi
        R.push((R.edx >>> 0)); // 76df42: push edx
        R.push((R.esi >>> 0)); // 76df43: push esi
        R.push((R.esi >>> 0)); // 76df44: push esi
        R.push((R.esi >>> 0)); // 76df45: push esi
        R.eax = (((R.esp + 0x4b) | 0)) | 0; // 76df46: lea eax, [esp + 0x4b]
        R.push(0x1); // 76df4a: push 1
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 76df4c: lea ecx, [esp + 0x50]
        R.push((R.eax >>> 0)); // 76df50: push eax
        R.edx = (((R.esp + 0x5c) | 0)) | 0; // 76df51: lea edx, [esp + 0x5c]
        R.push((R.ecx >>> 0)); // 76df55: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 76df56: mov ecx, dword ptr [0xae2a58]
        R.push((R.edx >>> 0)); // 76df5c: push edx
        R.m.w32(((R.esp + 0x3fc) | 0) >>> 0, 0x0); // 76df5d: mov dword ptr [esp + 0x3fc], 0
        R.call(0x5acee0, { n: 18, thisEcx: true, calleeClean: true }); // 76df68: call 0x5acee0
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 76df6d: test ax, ax
        R.m.w32(((R.esp + 0x3b4) | 0) >>> 0, (R.esi >>> 0)); // 76df70: mov dword ptr [esp + 0x3b4], esi
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 76df77: lea ecx, [esp + 0x28]
        if (R.zf) { pc = 0x76df89; continue; } // 76df7b: je 0x76df89
        pc = 0x76df7d; continue;
      case 0x76df7d:
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 76df7d: call 0x68d040
        R.eax = (0x1) | 0; // 76df82: mov eax, 1
        pc = 0x76dfe6; continue; // 76df87: jmp 0x76dfe6
      case 0x76df89:
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 76df89: call 0x68d040
        pc = 0x76df8e; continue;
      case 0x76df8e:
        R.esi = (R.m.u32(((R.esp + 0x3cc) | 0) >>> 0)) | 0; // 76df8e: mov esi, dword ptr [esp + 0x3cc]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 76df95: test esi, esi
        if (R.zf) { pc = 0x76dfe4; continue; } // 76df97: je 0x76dfe4
        pc = 0x76df99; continue;
      case 0x76df99:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 76df99: mov ecx, dword ptr [esp + 0x20]
        R.push(0x1); // 76df9d: push 1
        R.push(0x2); // 76df9f: push 2
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 76dfa1: lea eax, [esp + 0x40]
        R.push(0x47); // 76dfa5: push 0x47
        R.push((R.eax >>> 0)); // 76dfa7: push eax
        R.push((R.ecx >>> 0)); // 76dfa8: push ecx
        R.push((R.ebp >>> 0)); // 76dfa9: push ebp
        R.call(0x542100, { n: 6, thisEcx: false, calleeClean: false }); // 76dfaa: call 0x542100
        R.eax = (R.m.u32(((R.esp + 0x3e0) | 0) >>> 0)) | 0; // 76dfaf: mov eax, dword ptr [esp + 0x3e0]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 76dfb6: add esp, 0x18
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76dfb9: test eax, eax
        R.eax = (((R.m.u8(((R.ebp + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 76dfbb: movsx eax, byte ptr [ebp + 0x52]
        if (R.zf) { pc = 0x76dfcf; continue; } // 76dfbf: je 0x76dfcf
        pc = 0x76dfc1; continue;
      case 0x76dfc1:
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 76dfc1: lea edx, [esp + 0x38]
        R.push((R.edx >>> 0)); // 76dfc5: push edx
        R.push((R.eax >>> 0)); // 76dfc6: push eax
        R.push((R.eax >>> 0)); // 76dfc7: push eax
        R.push(0xa5b34c); // 76dfc8: push 0xa5b34c
        pc = 0x76dfdb; continue; // 76dfcd: jmp 0x76dfdb
      case 0x76dfcf:
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 76dfcf: lea ecx, [esp + 0x38]
        R.push((R.ecx >>> 0)); // 76dfd3: push ecx
        R.push((R.eax >>> 0)); // 76dfd4: push eax
        R.push((R.eax >>> 0)); // 76dfd5: push eax
        R.push(0xa5b2d8); // 76dfd6: push 0xa5b2d8
        pc = 0x76dfdb; continue;
      case 0x76dfdb:
        R.push((R.esi >>> 0)); // 76dfdb: push esi
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 76dfdc: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 76dfe1: add esp, 0x14
        pc = 0x76dfe4; continue;
      case 0x76dfe4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76dfe4: xor eax, eax
        pc = 0x76dfe6; continue;
      case 0x76dfe6:
        R.ecx = (R.m.u32(((R.esp + 0x3ac) | 0) >>> 0)) | 0; // 76dfe6: mov ecx, dword ptr [esp + 0x3ac]
        R.edi = (R.pop()) | 0; // 76dfed: pop edi
        R.esi = (R.pop()) | 0; // 76dfee: pop esi
        R.ebp = (R.pop()) | 0; // 76dfef: pop ebp
        R.ebx = (R.pop()) | 0; // 76dff0: pop ebx
        /* fs */ // 76dff1: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x3a8, 32)) | 0; // 76dff8: add esp, 0x3a8
        return R.ret(6); // 76dffe: ret 0x18
      default: throw new Error(`f_76db00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
