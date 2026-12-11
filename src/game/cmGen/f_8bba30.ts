// 0x8bba30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4c0aa0=16, 4c0c10=1, 549ef0=2tc, 54a110=0t, 5e8290=6, 66f4e0=0, 68d020=0t, 839a80=1tc, 8bc020=1tc, 8c6e60=0t, 8d26b0=0t, 90d130=0, 944c9f=7, 944cf1=1, 944cff=5t, 945501=2, 9463af=5c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8bba30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8bba30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8bba30:
        R.push(0xffffffff); // 8bba30: push -1
        R.push(0x963988); // 8bba32: push 0x963988
        R.eax = (0) | 0; // 8bba37: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8bba3d: push eax
        /* fs */ // 8bba3e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x4f8, 32)) | 0; // 8bba45: sub esp, 0x4f8
        R.push((R.ebx >>> 0)); // 8bba4b: push ebx
        R.push((R.ebp >>> 0)); // 8bba4c: push ebp
        R.push((R.esi >>> 0)); // 8bba4d: push esi
        R.push((R.edi >>> 0)); // 8bba4e: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 8bba4f: mov esi, ecx
        R.push(0x68d040); // 8bba51: push 0x68d040
        R.push(0x68d020); // 8bba56: push 0x68d020
        R.push(0x96); // 8bba5b: push 0x96
        R.eax = (((R.esi + 0x18) | 0)) | 0; // 8bba60: lea eax, [esi + 0x18]
        R.push(0xe); // 8bba63: push 0xe
        R.push((R.eax >>> 0)); // 8bba65: push eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 8bba66: mov dword ptr [esp + 0x30], esi
        R.call(0x9463af, { n: 5, thisEcx: false, calleeClean: true }); // 8bba6a: call 0x9463af
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8bba6f: xor ebx, ebx
        R.ecx = (((R.esi + 0x84d) | 0)) | 0; // 8bba71: lea ecx, [esi + 0x84d]
        R.m.w32(((R.esp + 0x510) | 0) >>> 0, (R.ebx >>> 0)); // 8bba77: mov dword ptr [esp + 0x510], ebx
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8bba7e: call 0x54a110
        R.ecx = (((R.esi + 0x872) | 0)) | 0; // 8bba83: lea ecx, [esi + 0x872]
        R.m.w8(((R.esp + 0x510) | 0) >>> 0, 0x1); // 8bba89: mov byte ptr [esp + 0x510], 1
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 8bba91: call 0x68d020
        R.ecx = (((R.esi + 0x92c) | 0)) | 0; // 8bba96: lea ecx, [esi + 0x92c]
        R.m.w8(((R.esp + 0x510) | 0) >>> 0, 0x2); // 8bba9c: mov byte ptr [esp + 0x510], 2
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 8bbaa4: call 0x68d020
        R.ebp = (0x5858e8) | 0; // 8bbaa9: mov ebp, dword ptr [0x967100]
        R.m.w8(((R.esp + 0x510) | 0) >>> 0, 0x3); // 8bbaaf: mov byte ptr [esp + 0x510], 3
        pc = 0x8bbab7; continue;
      case 0x8bbab7:
        R.ecx = (((R.esp + 0x228) | 0)) | 0; // 8bbab7: lea ecx, [esp + 0x228]
        R.push((R.ecx >>> 0)); // 8bbabe: push ecx
        R.push(0xc8); // 8bbabf: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 8bbac4: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bbaca: test eax, eax
        if (R.zf) { pc = 0x8bbb67; continue; } // 8bbacc: je 0x8bbb67
        pc = 0x8bbad2; continue;
      case 0x8bbad2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x228) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bbad2: mov al, byte ptr [esp + 0x228]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8bbad9: mov byte ptr [esp + 0x13], bl
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 8bbadd: cmp al, bl
        if (R.zf) { pc = 0x8bbb67; continue; } // 8bbadf: je 0x8bbb67
        pc = 0x8bbae5; continue;
      case 0x8bbae5:
        R.edi = (((R.esp + 0x228) | 0)) | 0; // 8bbae5: lea edi, [esp + 0x228]
        pc = 0x8bbaec; continue;
      case 0x8bbaec:
        R.push((R.edi >>> 0)); // 8bbaec: push edi
        R.callInd((R.ebp >>> 0)); // 8bbaed: call ebp
        R.sub((R.eax >>> 0), 0x5, 32); // 8bbaef: cmp eax, 5
        if (!R.zf) { pc = 0x8bbb48; continue; } // 8bbaf2: jne 0x8bbb48
        pc = 0x8bbaf4; continue;
      case 0x8bbaf4:
        R.push(0x65); // 8bbaf4: push 0x65
        R.push(0x78); // 8bbaf6: push 0x78
        R.push(0x65); // 8bbaf8: push 0x65
        R.push(0x2e); // 8bbafa: push 0x2e
        R.push(0x32); // 8bbafc: push 0x32
        R.push(0x30); // 8bbafe: push 0x30
        R.push(0x31); // 8bbb00: push 0x31
        R.push(0x30); // 8bbb02: push 0x30
        R.push(0x6d); // 8bbb04: push 0x6d
        R.push(0x63); // 8bbb06: push 0x63
        R.push((R.edi >>> 0)); // 8bbb08: push edi
        R.edx = (((R.esp + 0x31c) | 0)) | 0; // 8bbb09: lea edx, [esp + 0x31c]
        R.push(0x987e00); // 8bbb10: push 0x987e00
        R.push((R.edx >>> 0)); // 8bbb15: push edx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8bbb16: call 0x944c9f
        R.eax = (((R.esp + 0x428) | 0)) | 0; // 8bbb1b: lea eax, [esp + 0x428]
        R.push((R.ebx >>> 0)); // 8bbb22: push ebx
        R.ecx = (((R.esp + 0x328) | 0)) | 0; // 8bbb23: lea ecx, [esp + 0x328]
        R.push((R.eax >>> 0)); // 8bbb2a: push eax
        R.push((R.ecx >>> 0)); // 8bbb2b: push ecx
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 8bbb2c: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 8bbb31: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bbb34: test eax, eax
        if (R.zf) { pc = 0x8bbba7; continue; } // 8bbb36: je 0x8bbba7
        pc = 0x8bbb38; continue;
      case 0x8bbb38:
        R.edx = (((R.esp + 0x3f4) | 0)) | 0; // 8bbb38: lea edx, [esp + 0x3f4]
        R.push((R.edx >>> 0)); // 8bbb3f: push edx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 8bbb40: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8bbb45: add esp, 4
        pc = 0x8bbb48; continue;
      case 0x8bbb48:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bbb48: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8bbb4c: add al, 4
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8bbb4e: mov byte ptr [esp + 0x13], al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8bbb52: movsx eax, al
        R.edi = (((R.esp + R.eax + 0x228) | 0)) | 0; // 8bbb55: lea edi, [esp + eax + 0x228]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x228) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bbb5c: mov al, byte ptr [esp + eax + 0x228]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 8bbb63: cmp al, bl
        if (!R.zf) { pc = 0x8bbaec; continue; } // 8bbb65: jne 0x8bbaec
        pc = 0x8bbb67; continue;
      case 0x8bbb67:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8bbb67: lea ecx, [esp + 0x28]
        R.push(0x987df4); // 8bbb6b: push 0x987df4
        R.push((R.ecx >>> 0)); // 8bbb70: push ecx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8bbb71: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8bbb76: add esp, 8
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 8bbb79: lea edx, [esp + 0x128]
        R.push(0x987dc4); // 8bbb80: push 0x987dc4
        R.push((R.edx >>> 0)); // 8bbb85: push edx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 8bbb86: call 0x66f4e0
        R.eax = (((R.esp + 0x130) | 0)) | 0; // 8bbb8b: lea eax, [esp + 0x130]
        R.push(0x1); // 8bbb92: push 1
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 8bbb94: lea ecx, [esp + 0x34]
        R.push((R.eax >>> 0)); // 8bbb98: push eax
        R.push((R.ecx >>> 0)); // 8bbb99: push ecx
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 8bbb9a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8bbb9f: add esp, 0x14
        pc = 0x8bbab7; continue; // 8bbba2: jmp 0x8bbab7
      case 0x8bbba7:
        R.push((R.ebx >>> 0)); // 8bbba7: push ebx
        R.push((R.ebx >>> 0)); // 8bbba8: push ebx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8bbba9: lea ecx, [esp + 0x1c]
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebx >>> 0)); // 8bbbad: mov dword ptr [esi], ebx
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 8bbbaf: mov dword ptr [esi + 8], ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 8bbbb2: mov dword ptr [esi + 4], ebx
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 8bbbb5: mov dword ptr [esi + 0xc], ebx
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 8bbbb8: mov dword ptr [esi + 0x14], ebx
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 8bbbbb: mov dword ptr [esi + 0x10], ebx
        R.m.w32(((R.esi + 0x862) | 0) >>> 0, (R.ebx >>> 0)); // 8bbbbe: mov dword ptr [esi + 0x862], ebx
        R.m.w32(((R.esi + 0x86a) | 0) >>> 0, (R.ebx >>> 0)); // 8bbbc4: mov dword ptr [esi + 0x86a], ebx
        R.m.w32(((R.esi + 0x866) | 0) >>> 0, (R.ebx >>> 0)); // 8bbbca: mov dword ptr [esi + 0x866], ebx
        R.m.w32(((R.esi + 0x880) | 0) >>> 0, (R.ebx >>> 0)); // 8bbbd0: mov dword ptr [esi + 0x880], ebx
        R.m.w32(((R.esi + 0x888) | 0) >>> 0, (R.ebx >>> 0)); // 8bbbd6: mov dword ptr [esi + 0x888], ebx
        R.m.w32(((R.esi + 0x884) | 0) >>> 0, (R.ebx >>> 0)); // 8bbbdc: mov dword ptr [esi + 0x884], ebx
        R.m.w32(((R.esi + 0x88c) | 0) >>> 0, (R.ebx >>> 0)); // 8bbbe2: mov dword ptr [esi + 0x88c], ebx
        R.m.w32(((R.esi + 0x894) | 0) >>> 0, (R.ebx >>> 0)); // 8bbbe8: mov dword ptr [esi + 0x894], ebx
        R.m.w32(((R.esi + 0x890) | 0) >>> 0, (R.ebx >>> 0)); // 8bbbee: mov dword ptr [esi + 0x890], ebx
        R.m.w32(((R.esi + 0x898) | 0) >>> 0, (R.ebx >>> 0)); // 8bbbf4: mov dword ptr [esi + 0x898], ebx
        R.m.w32(((R.esi + 0x8a0) | 0) >>> 0, (R.ebx >>> 0)); // 8bbbfa: mov dword ptr [esi + 0x8a0], ebx
        R.m.w32(((R.esi + 0x89c) | 0) >>> 0, (R.ebx >>> 0)); // 8bbc00: mov dword ptr [esi + 0x89c], ebx
        R.m.w32(((R.esi + 0x920) | 0) >>> 0, (R.ebx >>> 0)); // 8bbc06: mov dword ptr [esi + 0x920], ebx
        R.m.w32(((R.esi + 0x928) | 0) >>> 0, (R.ebx >>> 0)); // 8bbc0c: mov dword ptr [esi + 0x928], ebx
        R.m.w32(((R.esi + 0x924) | 0) >>> 0, (R.ebx >>> 0)); // 8bbc12: mov dword ptr [esi + 0x924], ebx
        R.m.w32(((R.esi + 0x93a) | 0) >>> 0, (R.ebx >>> 0)); // 8bbc18: mov dword ptr [esi + 0x93a], ebx
        R.m.w32(((R.esi + 0x93e) | 0) >>> 0, (R.ebx >>> 0)); // 8bbc1e: mov dword ptr [esi + 0x93e], ebx
        R.m.w32(((R.esi + 0x942) | 0) >>> 0, (R.ebx >>> 0)); // 8bbc24: mov dword ptr [esi + 0x942], ebx
        R.m.w32(((R.esi + 0x946) | 0) >>> 0, (R.ebx >>> 0)); // 8bbc2a: mov dword ptr [esi + 0x946], ebx
        R.m.w8(((R.esi + 0x84c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8bbc30: mov byte ptr [esi + 0x84c], bl
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 8bbc36: call 0x549ef0
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 8bbc3b: lea edx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 8bbc3f: push eax
        R.push((R.edx >>> 0)); // 8bbc40: push edx
        R.ecx = (((R.esi + 0x84d) | 0)) | 0; // 8bbc41: lea ecx, [esi + 0x84d]
        R.m.w8(((R.esp + 0x518) | 0) >>> 0, 0x4); // 8bbc47: mov byte ptr [esp + 0x518], 4
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8bbc4f: call 0x417c10
        R.ecx = ((R.esi >>> 0)) | 0; // 8bbc54: mov ecx, esi
        R.m.w8(((R.esp + 0x510) | 0) >>> 0, 0x3); // 8bbc56: mov byte ptr [esp + 0x510], 3
        R.m.w8(((R.esi + 0x855) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8bbc5e: mov byte ptr [esi + 0x855], bl
        R.call(0x8d26b0, { n: 0, thisEcx: true, calleeClean: false }); // 8bbc64: call 0x8d26b0
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8bbc69: mov eax, dword ptr [0xae2364]
        R.push(0x8); // 8bbc6e: push 8
        R.push((R.eax >>> 0)); // 8bbc70: push eax
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 8bbc71: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8bbc76: add esp, 8
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8bbc79: cmp eax, ebx
        R.m.w32(((R.esi + 0x86e) | 0) >>> 0, (R.eax >>> 0)); // 8bbc7b: mov dword ptr [esi + 0x86e], eax
        if (!R.zf) { pc = 0x8bbcba; continue; } // 8bbc81: jne 0x8bbcba
        pc = 0x8bbc83; continue;
      case 0x8bbc83:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8bbc83: lea ecx, [esp + 0x28]
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 8bbc87: lea edx, [esp + 0x128]
        R.push((R.ecx >>> 0)); // 8bbc8e: push ecx
        R.push((R.edx >>> 0)); // 8bbc8f: push edx
        R.push((R.ebx >>> 0)); // 8bbc90: push ebx
        R.push((R.ebx >>> 0)); // 8bbc91: push ebx
        R.push(0xa8d514); // 8bbc92: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8bbc97: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8bbc9c: add esp, 0x14
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 8bbc9f: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 8bbca3: lea ecx, [esp + 0x128]
        R.push(0xa8d4cc); // 8bbcaa: push 0xa8d4cc
        R.push(0xa3); // 8bbcaf: push 0xa3
        R.push((R.eax >>> 0)); // 8bbcb4: push eax
        pc = 0x8bbda3; continue; // 8bbcb5: jmp 0x8bbda3
      case 0x8bbcba:
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 8bbcba: mov edx, dword ptr [0xae235c]
        R.push(0x10); // 8bbcc0: push 0x10
        R.push((R.edx >>> 0)); // 8bbcc2: push edx
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 8bbcc3: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8bbcc8: add esp, 8
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8bbccb: cmp eax, ebx
        R.m.w32(((R.esi + 0x91c) | 0) >>> 0, (R.eax >>> 0)); // 8bbccd: mov dword ptr [esi + 0x91c], eax
        if (!R.zf) { pc = 0x8bbd0d; continue; } // 8bbcd3: jne 0x8bbd0d
        pc = 0x8bbcd5; continue;
      case 0x8bbcd5:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 8bbcd5: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 8bbcd9: lea ecx, [esp + 0x128]
        R.push((R.eax >>> 0)); // 8bbce0: push eax
        R.push((R.ecx >>> 0)); // 8bbce1: push ecx
        R.push((R.ebx >>> 0)); // 8bbce2: push ebx
        R.push((R.ebx >>> 0)); // 8bbce3: push ebx
        R.push(0xa8d514); // 8bbce4: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8bbce9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8bbcee: add esp, 0x14
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 8bbcf1: lea edx, [esp + 0x28]
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 8bbcf5: lea eax, [esp + 0x128]
        R.push(0xa8d484); // 8bbcfc: push 0xa8d484
        R.push(0xab); // 8bbd01: push 0xab
        R.push((R.edx >>> 0)); // 8bbd06: push edx
        R.push((R.eax >>> 0)); // 8bbd07: push eax
        pc = 0x8bbda4; continue; // 8bbd08: jmp 0x8bbda4
      case 0x8bbd0d:
        R.eax = (R.m.u32(((R.esp + 0x518) | 0) >>> 0)) | 0; // 8bbd0d: mov eax, dword ptr [esp + 0x518]
        R.m.w32(((R.esi + 0x85e) | 0) >>> 0, 0xffffffff); // 8bbd14: mov dword ptr [esi + 0x85e], 0xffffffff
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8bbd1e: cmp eax, ebx
        if (R.zf) { pc = 0x8bbd32; continue; } // 8bbd20: je 0x8bbd32
        pc = 0x8bbd22; continue;
      case 0x8bbd22:
        R.push((R.eax >>> 0)); // 8bbd22: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 8bbd23: mov ecx, esi
        R.call(0x8bc020, { n: 1, thisEcx: true, calleeClean: true }); // 8bbd25: call 0x8bc020
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bbd2a: test eax, eax
        if (!R.zf) { pc = 0x8bbdfe; continue; } // 8bbd2c: jne 0x8bbdfe
        pc = 0x8bbd32; continue;
      case 0x8bbd32:
        R.push(0xe0); // 8bbd32: push 0xe0
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8bbd37: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8bbd3c: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 8bbd3f: mov dword ptr [esp + 0x14], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8bbd43: cmp eax, ebx
        R.m.w8(((R.esp + 0x510) | 0) >>> 0, 0x5); // 8bbd45: mov byte ptr [esp + 0x510], 5
        if (R.zf) { pc = 0x8bbd59; continue; } // 8bbd4d: je 0x8bbd59
        pc = 0x8bbd4f; continue;
      case 0x8bbd4f:
        R.push((R.ebx >>> 0)); // 8bbd4f: push ebx
        R.ecx = ((R.eax >>> 0)) | 0; // 8bbd50: mov ecx, eax
        R.call(0x839a80, { n: 1, thisEcx: true, calleeClean: true }); // 8bbd52: call 0x839a80
        pc = 0x8bbd5b; continue; // 8bbd57: jmp 0x8bbd5b
      case 0x8bbd59:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8bbd59: xor eax, eax
        pc = 0x8bbd5b; continue;
      case 0x8bbd5b:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8bbd5b: cmp eax, ebx
        R.m.w8(((R.esp + 0x510) | 0) >>> 0, 0x3); // 8bbd5d: mov byte ptr [esp + 0x510], 3
        R.m.w32(((R.esi + 0x856) | 0) >>> 0, (R.eax >>> 0)); // 8bbd65: mov dword ptr [esi + 0x856], eax
        if (!R.zf) { pc = 0x8bbdf7; continue; } // 8bbd6b: jne 0x8bbdf7
        pc = 0x8bbd71; continue;
      case 0x8bbd71:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8bbd71: lea ecx, [esp + 0x28]
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 8bbd75: lea edx, [esp + 0x128]
        R.push((R.ecx >>> 0)); // 8bbd7c: push ecx
        R.push((R.edx >>> 0)); // 8bbd7d: push edx
        R.push((R.ebx >>> 0)); // 8bbd7e: push ebx
        R.push((R.ebx >>> 0)); // 8bbd7f: push ebx
        R.push(0xa8d514); // 8bbd80: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8bbd85: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8bbd8a: add esp, 0x14
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 8bbd8d: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 8bbd91: lea ecx, [esp + 0x128]
        R.push(0xa8d440); // 8bbd98: push 0xa8d440
        R.push(0xc0); // 8bbd9d: push 0xc0
        R.push((R.eax >>> 0)); // 8bbda2: push eax
        pc = 0x8bbda3; continue;
      case 0x8bbda3:
        R.push((R.ecx >>> 0)); // 8bbda3: push ecx
        pc = 0x8bbda4; continue;
      case 0x8bbda4:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8bbda4: call 0x90d130
        R.push((R.eax >>> 0)); // 8bbda9: push eax
        R.push(0x9a8120); // 8bbdaa: push 0x9a8120
        R.push(0xae24d0); // 8bbdaf: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 8bbdb4: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 8bbdb9: add esp, 0x1c
        R.push(0x9a8108); // 8bbdbc: push 0x9a8108
        R.push(0xae28bc); // 8bbdc1: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8bbdc6: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8bbdcb: add esp, 8
        R.push(0xae24d0); // 8bbdce: push 0xae24d0
        R.push(0x9a7ff8); // 8bbdd3: push 0x9a7ff8
        R.push(0xae26c4); // 8bbdd8: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 8bbddd: call 0x66f4e0
        R.push((R.ebx >>> 0)); // 8bbde2: push ebx
        R.push(0xae26c4); // 8bbde3: push 0xae26c4
        R.push(0xae28bc); // 8bbde8: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 8bbded: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8bbdf2: add esp, 0x18
        pc = 0x8bbdfe; continue; // 8bbdf5: jmp 0x8bbdfe
      case 0x8bbdf7:
        R.ecx = ((R.esi >>> 0)) | 0; // 8bbdf7: mov ecx, esi
        R.call(0x8c6e60, { n: 0, thisEcx: true, calleeClean: false }); // 8bbdf9: call 0x8c6e60
        pc = 0x8bbdfe; continue;
      case 0x8bbdfe:
        R.ecx = (R.m.u32(((R.esp + 0x508) | 0) >>> 0)) | 0; // 8bbdfe: mov ecx, dword ptr [esp + 0x508]
        R.eax = ((R.esi >>> 0)) | 0; // 8bbe05: mov eax, esi
        R.edi = (R.pop()) | 0; // 8bbe07: pop edi
        R.esi = (R.pop()) | 0; // 8bbe08: pop esi
        R.ebp = (R.pop()) | 0; // 8bbe09: pop ebp
        R.ebx = (R.pop()) | 0; // 8bbe0a: pop ebx
        /* fs */ // 8bbe0b: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x504, 32)) | 0; // 8bbe12: add esp, 0x504
        return R.ret(1); // 8bbe18: ret 4
      default: throw new Error(`f_8bba30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
