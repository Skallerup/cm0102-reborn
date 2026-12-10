// 0x8c0f40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cc490=7tc, 4cf5a0=1tc, 54c770=2tc, 54cdb0=2tc, 5968d0=2tc, 5a0590=1tc, 5e8290=9, 68d1b0=0t, 85e410=0t, 85e590=6tc, 8be300=2tc, 8c6220=3tc, 8e5680=0t, 8e5710=174t, 8e7810=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c0f40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c0f40;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c0f40:
        R.push(0xffffffff); // 8c0f40: push -1
        R.push(0x963b96); // 8c0f42: push 0x963b96
        R.eax = (0) | 0; // 8c0f47: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8c0f4d: push eax
        /* fs */ // 8c0f4e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2ac, 32)) | 0; // 8c0f55: sub esp, 0x2ac
        R.push((R.ebx >>> 0)); // 8c0f5b: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x2c0) | 0) >>> 0)) | 0; // 8c0f5c: mov ebx, dword ptr [esp + 0x2c0]
        R.push((R.ebp >>> 0)); // 8c0f63: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 8c0f64: mov ebp, ecx
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c0f66: mov ecx, dword ptr [ebx]
        R.push((R.esi >>> 0)); // 8c0f68: push esi
        R.push((R.edi >>> 0)); // 8c0f69: push edi
        R.eax = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 8c0f6a: mov eax, dword ptr [ecx + 0xc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c0f6d: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c0f70: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c0f73: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c0f79: lea eax, [eax + eax*4]
        R.edi = (((R.edx + R.eax * 2) | 0)) | 0; // 8c0f7c: lea edi, [edx + eax*2]
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 8c0f7f: mov eax, dword ptr [ecx + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c0f82: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c0f88: lea ecx, [eax + eax*8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c0f8b: add edx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c0f8d: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c0f90: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c0f92: lea eax, [edx + ecx*4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8c0f95: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.ebp + 0x946) | 0) >>> 0)) | 0; // 8c0f99: mov eax, dword ptr [ebp + 0x946]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0f9f: test eax, eax
        if (R.zf) { pc = 0x8c0fe6; continue; } // 8c0fa1: je 0x8c0fe6
        pc = 0x8c0fa3; continue;
      case 0x8c0fa3:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c0fa3: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c0fa6: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebp + 0x946) | 0) >>> 0)) | 0; // 8c0fa9: mov ecx, dword ptr [ebp + 0x946]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c0faf: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 8c0fb4: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8c0fb6: test esi, esi
        if (R.zf) { pc = 0x8c0fe6; continue; } // 8c0fb8: je 0x8c0fe6
        pc = 0x8c0fba; continue;
      case 0x8c0fba:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c0fba: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c0fbc: mov eax, dword ptr [esi]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 8c0fbe: cmp edx, eax
        if (!R.zf) { pc = 0x8c0fcf; continue; } // 8c0fc0: jne 0x8c0fcf
        pc = 0x8c0fc2; continue;
      case 0x8c0fc2:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c0fc2: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c0fc6: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c0fc8: mov eax, dword ptr [esi + 4]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8c0fcb: cmp ecx, eax
        if (R.zf) { pc = 0x8c0fe2; continue; } // 8c0fcd: je 0x8c0fe2
        pc = 0x8c0fcf; continue;
      case 0x8c0fcf:
        R.ecx = (R.m.u32(((R.ebp + 0x946) | 0) >>> 0)) | 0; // 8c0fcf: mov ecx, dword ptr [ebp + 0x946]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c0fd5: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 8c0fda: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8c0fdc: test esi, esi
        if (!R.zf) { pc = 0x8c0fba; continue; } // 8c0fde: jne 0x8c0fba
        pc = 0x8c0fe0; continue;
      case 0x8c0fe0:
        pc = 0x8c0fe6; continue; // 8c0fe0: jmp 0x8c0fe6
      case 0x8c0fe2:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8c0fe2: test esi, esi
        if (!R.zf) { pc = 0x8c101d; continue; } // 8c0fe4: jne 0x8c101d
        pc = 0x8c0fe6; continue;
      case 0x8c0fe6:
        R.edx = (((R.esp + 0xbc) | 0)) | 0; // 8c0fe6: lea edx, [esp + 0xbc]
        R.eax = (((R.esp + 0x1bc) | 0)) | 0; // 8c0fed: lea eax, [esp + 0x1bc]
        R.push((R.edx >>> 0)); // 8c0ff4: push edx
        R.push((R.eax >>> 0)); // 8c0ff5: push eax
        R.push(0x0); // 8c0ff6: push 0
        R.push(0x0); // 8c0ff8: push 0
        R.push(0xa8d514); // 8c0ffa: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8c0fff: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c1004: add esp, 0x14
        R.ecx = (((R.esp + 0xbc) | 0)) | 0; // 8c1007: lea ecx, [esp + 0xbc]
        R.edx = (((R.esp + 0x1bc) | 0)) | 0; // 8c100e: lea edx, [esp + 0x1bc]
        R.push(0xb11); // 8c1015: push 0xb11
        R.push((R.ecx >>> 0)); // 8c101a: push ecx
        pc = 0x8c1066; continue; // 8c101b: jmp 0x8c1066
      case 0x8c101d:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c101d: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8c1023: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c1024: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c1029: test eax, eax
        if (!R.zf) { pc = 0x8c10b3; continue; } // 8c102b: jne 0x8c10b3
        pc = 0x8c1031; continue;
      case 0x8c1031:
        R.edx = (((R.esp + 0x1bc) | 0)) | 0; // 8c1031: lea edx, [esp + 0x1bc]
        R.eax = (((R.esp + 0xbc) | 0)) | 0; // 8c1038: lea eax, [esp + 0xbc]
        R.push((R.edx >>> 0)); // 8c103f: push edx
        R.push((R.eax >>> 0)); // 8c1040: push eax
        R.push(0x0); // 8c1041: push 0
        R.push(0x0); // 8c1043: push 0
        R.push(0xa8d514); // 8c1045: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8c104a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c104f: add esp, 0x14
        R.ecx = (((R.esp + 0x1bc) | 0)) | 0; // 8c1052: lea ecx, [esp + 0x1bc]
        R.edx = (((R.esp + 0xbc) | 0)) | 0; // 8c1059: lea edx, [esp + 0xbc]
        R.push(0xb1a); // 8c1060: push 0xb1a
        R.push((R.ecx >>> 0)); // 8c1065: push ecx
        pc = 0x8c1066; continue;
      case 0x8c1066:
        R.push((R.edx >>> 0)); // 8c1066: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8c1067: call 0x90d130
        R.push((R.eax >>> 0)); // 8c106c: push eax
        R.push(0x9870e8); // 8c106d: push 0x9870e8
        R.push(0xae24d0); // 8c1072: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8c1077: call 0x944c9f
        R.push(0x0); // 8c107c: push 0
        R.push(0xae24d0); // 8c107e: push 0xae24d0
        R.push(0x9870e0); // 8c1083: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8c1088: call 0x5e8290
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8c108d: mov dword ptr [0xb67a34], 0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c1097: mov eax, dword ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8c1099: add esp, 0x24
        R.m.w8(((R.eax + 0x2c) | 0) >>> 0, 0x10); // 8c109c: mov byte ptr [eax + 0x2c], 0x10
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c10a0: mov ecx, dword ptr [ebx]
        R.push(0x0); // 8c10a2: push 0
        R.push(0x1); // 8c10a4: push 1
        R.push((R.ecx >>> 0)); // 8c10a6: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c10a7: mov ecx, ebp
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c10a9: call 0x8c6220
        pc = 0x8c1267; continue; // 8c10ae: jmp 0x8c1267
      case 0x8c10b3:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c10b3: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8c10b9: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c10ba: call 0x4cf5a0
        R.ecx = ((R.eax >>> 0)) | 0; // 8c10bf: mov ecx, eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c10c1: mov eax, dword ptr [esi + 0xc]
        R.push(0xffffffff); // 8c10c4: push -1
        R.push((R.edi >>> 0)); // 8c10c6: push edi
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 8c10c7: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 8c10ca: lea eax, [eax + edx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 8c10cd: shl eax, 2
        R.edx = R.eax < 0 ? -1 : 0; // 8c10d0: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt(((R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 8c10d1: idiv dword ptr [ecx + 0xc]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c10d4: movsx ecx, al
        R.eax = (0x66666667) | 0; // 8c10d7: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8c10dc: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 8c10de: mov eax, edx
        R.edx = ((R.edx & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 8c10e0: mov dl, 0xa
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 8c10e2: sar eax, 2
        R.ecx = ((R.eax >>> 0)) | 0; // 8c10e5: mov ecx, eax
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 8c10e7: shr ecx, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c10ea: add eax, ecx
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8c10ec: mov ecx, dword ptr [0xae2a38]
        { const p = ((R.eax << 24) >> 24) * ((((R.edx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 8c10f2: imul dl
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8c10f4: mov bl, al
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c10f6: mov eax, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 8c10fa: push eax
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8c10fb: mov byte ptr [esp + 0x20], bl
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8c10ff: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 8c1104: mov ecx, eax
        R.call(0x5968d0, { n: 2, thisEcx: true, calleeClean: true }); // 8c1106: call 0x5968d0
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8c110b: test bl, bl
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8c110d: mov dword ptr [esp + 0x18], eax
        if (R.cLE) { pc = 0x8c114e; continue; } // 8c1111: jle 0x8c114e
        pc = 0x8c1113; continue;
      case 0x8c1113:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c1113: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8c1119: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c111a: call 0x4cf5a0
        R.ecx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 8c111f: mov ecx, dword ptr [eax + 0xc]
        R.eax = (0x51eb851f) | 0; // 8c1122: mov eax, 0x51eb851f
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c1127: movsx edx, bl
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 8c112a: imul ecx, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8c112d: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 8c112f: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 8c1132: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 8c1134: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c1137: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c1139: mov eax, dword ptr [esp + 0x18]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 8c113d: cmp edx, eax
        if (R.cLE) { pc = 0x8c1148; continue; } // 8c113f: jle 0x8c1148
        pc = 0x8c1141; continue;
      case 0x8c1141:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xf6, 8)) & 0xff) << 0)) | 0; // 8c1141: add bl, 0xf6
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8c1144: test bl, bl
        if (!R.cLE) { pc = 0x8c1113; continue; } // 8c1146: jg 0x8c1113
        pc = 0x8c1148; continue;
      case 0x8c1148:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8c1148: mov byte ptr [esp + 0x14], bl
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8c114c: test bl, bl
        pc = 0x8c114e; continue;
      case 0x8c114e:
        if (!R.cL) { pc = 0x8c1155; continue; } // 8c114e: jge 0x8c1155
        pc = 0x8c1150; continue;
      case 0x8c1150:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 8c1150: mov byte ptr [esp + 0x14], 0
        pc = 0x8c1155; continue;
      case 0x8c1155:
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 8c1155: mov ecx, dword ptr [0xae2c90]
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 8c115b: mov edx, dword ptr [0xae2c94]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c1161: mov ax, word ptr [esi + 0x2f]
        R.ebx = (((R.esi + 0x2d) | 0)) | 0; // 8c1165: lea ebx, [esi + 0x2d]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 8c1168: mov dword ptr [esp + 0x18], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 8c116c: mov dword ptr [esp + 0x1c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c1170: mov dx, word ptr [esp + 0x1a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 8c1175: cmp dx, ax
        if (!R.cBE) { pc = 0x8c11a1; continue; } // 8c1178: ja 0x8c11a1
        pc = 0x8c117a; continue;
      case 0x8c117a:
        if (R.cf) { pc = 0x8c1188; continue; } // 8c117a: jb 0x8c1188
        pc = 0x8c117c; continue;
      case 0x8c117c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c117c: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebx) | 0) >>> 0), 16); // 8c117e: cmp cx, word ptr [ebx]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 8c1181: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c1184: test eax, eax
        if (!R.zf) { pc = 0x8c11a1; continue; } // 8c1186: jne 0x8c11a1
        pc = 0x8c1188; continue;
      case 0x8c1188:
        R.eax = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 8c1188: mov eax, dword ptr [0xae2c94]
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 8c118d: mov ecx, dword ptr [0xae2c90]
        R.push((R.eax >>> 0)); // 8c1193: push eax
        R.push((R.ecx >>> 0)); // 8c1194: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c1195: mov ecx, ebx
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c1197: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x7, 32); // 8c119c: cmp eax, 7
        if (!R.cL) { pc = 0x8c11bf; continue; } // 8c119f: jge 0x8c11bf
        pc = 0x8c11a1; continue;
      case 0x8c11a1:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 8c11a1: lea edx, [esp + 0x18]
        R.push(0x2); // 8c11a5: push 2
        R.push((R.edx >>> 0)); // 8c11a7: push edx
        R.ecx = (0xae2c90) | 0; // 8c11a8: mov ecx, 0xae2c90
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 8c11ad: call 0x54c770
        R.push((R.eax >>> 0)); // 8c11b2: push eax
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 8c11b3: lea eax, [esp + 0x24]
        R.push((R.eax >>> 0)); // 8c11b7: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c11b8: mov ecx, ebx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8c11ba: call 0x417c10
        pc = 0x8c11bf; continue;
      case 0x8c11bf:
        R.ecx = (((R.m.u8(((R.esi + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c11bf: movsx ecx, byte ptr [esi + 0x1d]
        R.esi = (((R.m.u8(((R.esi + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c11c3: movsx esi, byte ptr [esi + 0x1c]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 8c11c7: mov dword ptr [esp + 0x18], ecx
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8c11cb: lea ecx, [esp + 0x28]
        R.call(0x8e5680, { n: 0, thisEcx: true, calleeClean: false }); // 8c11cf: call 0x8e5680
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c11d4: mov edx, dword ptr [esp + 0x10]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8c11d8: lea ecx, [esp + 0x28]
        R.push((R.edx >>> 0)); // 8c11dc: push edx
        R.push((R.edi >>> 0)); // 8c11dd: push edi
        R.m.w32(((R.esp + 0x2cc) | 0) >>> 0, 0x0); // 8c11de: mov dword ptr [esp + 0x2cc], 0
        R.call(0x8e7810, { n: 2, thisEcx: true, calleeClean: true }); // 8c11e9: call 0x8e7810
        R.ecx = (((R.esp + 0x6c) | 0)) | 0; // 8c11ee: lea ecx, [esp + 0x6c]
        R.call(0x85e410, { n: 0, thisEcx: true, calleeClean: false }); // 8c11f2: call 0x85e410
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c11f7: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c11fb: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c11ff: mov edx, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 8c1203: push eax
        R.push((R.esi >>> 0)); // 8c1204: push esi
        R.push((R.ecx >>> 0)); // 8c1205: push ecx
        R.push((R.ebx >>> 0)); // 8c1206: push ebx
        R.push((R.edx >>> 0)); // 8c1207: push edx
        R.push((R.edi >>> 0)); // 8c1208: push edi
        R.ecx = (((R.esp + 0x84) | 0)) | 0; // 8c1209: lea ecx, [esp + 0x84]
        R.m.w8(((R.esp + 0x2dc) | 0) >>> 0, 0x1); // 8c1210: mov byte ptr [esp + 0x2dc], 1
        R.call(0x85e590, { n: 6, thisEcx: true, calleeClean: true }); // 8c1218: call 0x85e590
        R.eax = (((R.esp + 0x6c) | 0)) | 0; // 8c121d: lea eax, [esp + 0x6c]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8c1221: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 8c1225: push eax
        R.push((R.ecx >>> 0)); // 8c1226: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c1227: mov ecx, ebp
        R.call(0x8be300, { n: 2, thisEcx: true, calleeClean: true }); // 8c1229: call 0x8be300
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 8c122e: mov edx, dword ptr [esp + 0x4c]
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 8c1232: mov eax, dword ptr [esp + 0x48]
        R.push(0x0); // 8c1236: push 0
        R.push(0x1); // 8c1238: push 1
        R.push(0x0); // 8c123a: push 0
        R.push(0xb); // 8c123c: push 0xb
        R.push((R.edx >>> 0)); // 8c123e: push edx
        R.ecx = (((R.esp + 0x80) | 0)) | 0; // 8c123f: lea ecx, [esp + 0x80]
        R.push((R.eax >>> 0)); // 8c1246: push eax
        R.push((R.ecx >>> 0)); // 8c1247: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c1248: mov ecx, dword ptr [0xae1050]
        R.call(0x4cc490, { n: 7, thisEcx: true, calleeClean: true }); // 8c124e: call 0x4cc490
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8c1253: lea ecx, [esp + 0x28]
        R.m.w32(((R.esp + 0x2c4) | 0) >>> 0, 0xffffffff); // 8c1257: mov dword ptr [esp + 0x2c4], 0xffffffff
        R.call(0x8e5710, { n: 174, thisEcx: true, calleeClean: false }); // 8c1262: call 0x8e5710
        pc = 0x8c1267; continue;
      case 0x8c1267:
        R.ecx = (R.m.u32(((R.esp + 0x2bc) | 0) >>> 0)) | 0; // 8c1267: mov ecx, dword ptr [esp + 0x2bc]
        R.edi = (R.pop()) | 0; // 8c126e: pop edi
        R.esi = (R.pop()) | 0; // 8c126f: pop esi
        R.ebp = (R.pop()) | 0; // 8c1270: pop ebp
        R.ebx = (R.pop()) | 0; // 8c1271: pop ebx
        /* fs */ // 8c1272: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2b8, 32)) | 0; // 8c1279: add esp, 0x2b8
        return R.ret(1); // 8c127f: ret 4
      default: throw new Error(`f_8c0f40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
