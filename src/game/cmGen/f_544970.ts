// 0x544970 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53bd10=11, 53c190=5, 540a50=3, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_544970(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x544970;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x544970:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 544970: sub esp, 0x10
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 544973: mov eax, dword ptr [0xae235c]
        R.push((R.ebp >>> 0)); // 544978: push ebp
        R.ebp = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 544979: mov ebp, dword ptr [0xae23b4]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, 0x0); // 54497f: mov dword ptr [esp + 0xc], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 544987: test eax, eax
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ebp >>> 0)); // 544989: mov dword ptr [esp + 8], ebp
        if (R.cLE) { pc = 0x544c5f; continue; } // 54498d: jle 0x544c5f
        pc = 0x544993; continue;
      case 0x544993:
        R.push((R.ebx >>> 0)); // 544993: push ebx
        R.push((R.esi >>> 0)); // 544994: push esi
        R.push((R.edi >>> 0)); // 544995: push edi
        pc = 0x544996; continue;
      case 0x544996:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 544996: lea eax, [esp + 0x1c]
        R.push(0x1); // 54499a: push 1
        R.push((R.eax >>> 0)); // 54499c: push eax
        R.push((R.ebp >>> 0)); // 54499d: push ebp
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 54499e: call 0x540a50
        R.edi = ((R.eax >>> 0)) | 0; // 5449a3: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5449a5: add esp, 0xc
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5449a8: test edi, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5449aa: mov dword ptr [esp + 0x10], edi
        if (R.zf) { pc = 0x544c3b; continue; } // 5449ae: je 0x544c3b
        pc = 0x5449b4; continue;
      case 0x5449b4:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5449b4: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5449b8: test eax, eax
        if (R.zf) { pc = 0x544c3b; continue; } // 5449ba: je 0x544c3b
        pc = 0x5449c0; continue;
      case 0x5449c0:
        R.esi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5449c0: mov esi, dword ptr [0xae2364]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5449c6: xor ebx, ebx
        R.ecx = (((R.ebp + 0xd7) | 0)) | 0; // 5449c8: lea ecx, [ebp + 0xd7]
        R.edx = (0x32) | 0; // 5449ce: mov edx, 0x32
        pc = 0x5449d3; continue;
      case 0x5449d3:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5449d3: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5449d5: test eax, eax
        if (R.zf) { pc = 0x5449de; continue; } // 5449d7: je 0x5449de
        pc = 0x5449d9; continue;
      case 0x5449d9:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 5449d9: cmp dword ptr [eax], esi
        if (!R.cL) { pc = 0x5449de; continue; } // 5449db: jge 0x5449de
        pc = 0x5449dd; continue;
      case 0x5449dd:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5449dd: inc ebx
        pc = 0x5449de; continue;
      case 0x5449de:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5449de: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5449e1: dec edx
        if (!R.zf) { pc = 0x5449d3; continue; } // 5449e2: jne 0x5449d3
        pc = 0x5449e4; continue;
      case 0x5449e4:
        R.push(0x540130); // 5449e4: push 0x540130
        R.esi = (((R.edi + 0xd7) | 0)) | 0; // 5449e9: lea esi, [edi + 0xd7]
        R.push(0x4); // 5449ef: push 4
        R.push(0x32); // 5449f1: push 0x32
        R.push((R.esi >>> 0)); // 5449f3: push esi
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 5449f4: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5449f9: add esp, 0x10
        R.edi = (0x32) | 0; // 5449fc: mov edi, 0x32
        pc = 0x544a01; continue;
      case 0x544a01:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 544a01: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 544a03: test eax, eax
        if (R.zf) { pc = 0x544a2d; continue; } // 544a05: je 0x544a2d
        pc = 0x544a07; continue;
      case 0x544a07:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 544a07: mov ecx, dword ptr [0xae2364]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 544a0d: mov edx, dword ptr [eax]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 544a0f: cmp edx, ecx
        if (!R.cL) { pc = 0x544a2d; continue; } // 544a11: jge 0x544a2d
        pc = 0x544a13; continue;
      case 0x544a13:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 544a13: inc ebx
        R.sub((R.ebx >>> 0), 0x32, 32); // 544a14: cmp ebx, 0x32
        if (R.cLE) { pc = 0x544a2d; continue; } // 544a17: jle 0x544a2d
        pc = 0x544a19; continue;
      case 0x544a19:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 544a19: mov edx, dword ptr [esp + 0x10]
        R.push(0x0); // 544a1d: push 0
        R.push(0x1); // 544a1f: push 1
        R.push(0x0); // 544a21: push 0
        R.push((R.eax >>> 0)); // 544a23: push eax
        R.push((R.edx >>> 0)); // 544a24: push edx
        R.call(0x53c190, { n: 5, thisEcx: false, calleeClean: false }); // 544a25: call 0x53c190
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 544a2a: add esp, 0x14
        pc = 0x544a2d; continue;
      case 0x544a2d:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 544a2d: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 544a30: dec edi
        if (!R.zf) { pc = 0x544a01; continue; } // 544a31: jne 0x544a01
        pc = 0x544a33; continue;
      case 0x544a33:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 544a33: xor edi, edi
        R.ecx = (((R.ebp + 0x19f) | 0)) | 0; // 544a35: lea ecx, [ebp + 0x19f]
        R.edx = (0x5) | 0; // 544a3b: mov edx, 5
        pc = 0x544a40; continue;
      case 0x544a40:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 544a40: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 544a42: test eax, eax
        if (R.zf) { pc = 0x544a53; continue; } // 544a44: je 0x544a53
        pc = 0x544a46; continue;
      case 0x544a46:
        R.esi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 544a46: mov esi, dword ptr [0xae2364]
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 544a4c: mov ebx, dword ptr [eax]
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 544a4e: cmp ebx, esi
        if (!R.cL) { pc = 0x544a53; continue; } // 544a50: jge 0x544a53
        pc = 0x544a52; continue;
      case 0x544a52:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 544a52: inc edi
        pc = 0x544a53; continue;
      case 0x544a53:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 544a53: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 544a56: dec edx
        if (!R.zf) { pc = 0x544a40; continue; } // 544a57: jne 0x544a40
        pc = 0x544a59; continue;
      case 0x544a59:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 544a59: mov eax, dword ptr [esp + 0x10]
        R.ebp = (0x5) | 0; // 544a5d: mov ebp, 5
        R.ebx = (((R.eax + 0x19f) | 0)) | 0; // 544a62: lea ebx, [eax + 0x19f]
        pc = 0x544a68; continue;
      case 0x544a68:
        R.esi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 544a68: mov esi, dword ptr [ebx]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 544a6a: test esi, esi
        if (R.zf) { pc = 0x544aad; continue; } // 544a6c: je 0x544aad
        pc = 0x544a6e; continue;
      case 0x544a6e:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 544a6e: mov ecx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 544a74: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 544a76: cmp eax, ecx
        if (!R.cL) { pc = 0x544aad; continue; } // 544a78: jge 0x544aad
        pc = 0x544a7a; continue;
      case 0x544a7a:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 544a7a: mov edx, dword ptr [esp + 0x10]
        R.push(0x0); // 544a7e: push 0
        R.push(0x1); // 544a80: push 1
        R.push(0x0); // 544a82: push 0
        R.push((R.esi >>> 0)); // 544a84: push esi
        R.push((R.edx >>> 0)); // 544a85: push edx
        R.call(0x53c190, { n: 5, thisEcx: false, calleeClean: false }); // 544a86: call 0x53c190
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 544a8b: add esp, 0x14
        R.sub((R.edi >>> 0), 0x5, 32); // 544a8e: cmp edi, 5
        if (!R.cL) { pc = 0x544aad; continue; } // 544a91: jge 0x544aad
        pc = 0x544a93; continue;
      case 0x544a93:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 544a93: mov eax, dword ptr [esp + 0x14]
        R.push(0x0); // 544a97: push 0
        R.push(0x1); // 544a99: push 1
        R.push(0xae2c90); // 544a9b: push 0xae2c90
        R.push(0x8); // 544aa0: push 8
        R.push((R.esi >>> 0)); // 544aa2: push esi
        R.push((R.eax >>> 0)); // 544aa3: push eax
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 544aa4: inc edi
        R.call(0x53bd10, { n: 6, thisEcx: false, calleeClean: false }); // 544aa5: call 0x53bd10
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 544aaa: add esp, 0x18
        pc = 0x544aad; continue;
      case 0x544aad:
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 544aad: add ebx, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 544ab0: dec ebp
        if (!R.zf) { pc = 0x544a68; continue; } // 544ab1: jne 0x544a68
        pc = 0x544ab3; continue;
      case 0x544ab3:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 544ab3: mov ecx, dword ptr [esp + 0x14]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 544ab7: xor edi, edi
        R.ecx = (R.add((R.ecx >>> 0), 0x1b3, 32)) | 0; // 544ab9: add ecx, 0x1b3
        R.edx = (0x7) | 0; // 544abf: mov edx, 7
        pc = 0x544ac4; continue;
      case 0x544ac4:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 544ac4: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 544ac6: test eax, eax
        if (R.zf) { pc = 0x544ad7; continue; } // 544ac8: je 0x544ad7
        pc = 0x544aca; continue;
      case 0x544aca:
        R.esi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 544aca: mov esi, dword ptr [0xae2364]
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 544ad0: mov ebx, dword ptr [eax]
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 544ad2: cmp ebx, esi
        if (!R.cL) { pc = 0x544ad7; continue; } // 544ad4: jge 0x544ad7
        pc = 0x544ad6; continue;
      case 0x544ad6:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 544ad6: inc edi
        pc = 0x544ad7; continue;
      case 0x544ad7:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 544ad7: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 544ada: dec edx
        if (!R.zf) { pc = 0x544ac4; continue; } // 544adb: jne 0x544ac4
        pc = 0x544add; continue;
      case 0x544add:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 544add: mov edx, dword ptr [esp + 0x10]
        R.ebp = (0x7) | 0; // 544ae1: mov ebp, 7
        R.ebx = (((R.edx + 0x1b3) | 0)) | 0; // 544ae6: lea ebx, [edx + 0x1b3]
        pc = 0x544aec; continue;
      case 0x544aec:
        R.esi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 544aec: mov esi, dword ptr [ebx]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 544aee: test esi, esi
        if (R.zf) { pc = 0x544b30; continue; } // 544af0: je 0x544b30
        pc = 0x544af2; continue;
      case 0x544af2:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 544af2: mov eax, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 544af7: mov ecx, dword ptr [esi]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 544af9: cmp ecx, eax
        if (!R.cL) { pc = 0x544b30; continue; } // 544afb: jge 0x544b30
        pc = 0x544afd; continue;
      case 0x544afd:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 544afd: mov ecx, dword ptr [esp + 0x10]
        R.push(0x0); // 544b01: push 0
        R.push(0x1); // 544b03: push 1
        R.push(0x0); // 544b05: push 0
        R.push((R.esi >>> 0)); // 544b07: push esi
        R.push((R.ecx >>> 0)); // 544b08: push ecx
        R.call(0x53c190, { n: 5, thisEcx: false, calleeClean: false }); // 544b09: call 0x53c190
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 544b0e: add esp, 0x14
        R.sub((R.edi >>> 0), 0x7, 32); // 544b11: cmp edi, 7
        if (!R.cL) { pc = 0x544b30; continue; } // 544b14: jge 0x544b30
        pc = 0x544b16; continue;
      case 0x544b16:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 544b16: mov edx, dword ptr [esp + 0x14]
        R.push(0x0); // 544b1a: push 0
        R.push(0x1); // 544b1c: push 1
        R.push(0xae2c90); // 544b1e: push 0xae2c90
        R.push(0x9); // 544b23: push 9
        R.push((R.esi >>> 0)); // 544b25: push esi
        R.push((R.edx >>> 0)); // 544b26: push edx
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 544b27: inc edi
        R.call(0x53bd10, { n: 6, thisEcx: false, calleeClean: false }); // 544b28: call 0x53bd10
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 544b2d: add esp, 0x18
        pc = 0x544b30; continue;
      case 0x544b30:
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 544b30: add ebx, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 544b33: dec ebp
        if (!R.zf) { pc = 0x544aec; continue; } // 544b34: jne 0x544aec
        pc = 0x544b36; continue;
      case 0x544b36:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 544b36: mov eax, dword ptr [esp + 0x14]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 544b3a: xor edi, edi
        R.edx = (0x3) | 0; // 544b3c: mov edx, 3
        R.ecx = (((R.eax + 0x1cf) | 0)) | 0; // 544b41: lea ecx, [eax + 0x1cf]
        pc = 0x544b47; continue;
      case 0x544b47:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 544b47: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 544b49: test eax, eax
        if (R.zf) { pc = 0x544b5a; continue; } // 544b4b: je 0x544b5a
        pc = 0x544b4d; continue;
      case 0x544b4d:
        R.esi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 544b4d: mov esi, dword ptr [0xae2364]
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 544b53: mov ebx, dword ptr [eax]
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 544b55: cmp ebx, esi
        if (!R.cL) { pc = 0x544b5a; continue; } // 544b57: jge 0x544b5a
        pc = 0x544b59; continue;
      case 0x544b59:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 544b59: inc edi
        pc = 0x544b5a; continue;
      case 0x544b5a:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 544b5a: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 544b5d: dec edx
        if (!R.zf) { pc = 0x544b47; continue; } // 544b5e: jne 0x544b47
        pc = 0x544b60; continue;
      case 0x544b60:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 544b60: mov ecx, dword ptr [esp + 0x10]
        R.ebp = (0x3) | 0; // 544b64: mov ebp, 3
        R.ebx = (((R.ecx + 0x1cf) | 0)) | 0; // 544b69: lea ebx, [ecx + 0x1cf]
        pc = 0x544b6f; continue;
      case 0x544b6f:
        R.esi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 544b6f: mov esi, dword ptr [ebx]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 544b71: test esi, esi
        if (R.zf) { pc = 0x544bb4; continue; } // 544b73: je 0x544bb4
        pc = 0x544b75; continue;
      case 0x544b75:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 544b75: mov edx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 544b7b: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 544b7d: cmp eax, edx
        if (!R.cL) { pc = 0x544bb4; continue; } // 544b7f: jge 0x544bb4
        pc = 0x544b81; continue;
      case 0x544b81:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 544b81: mov eax, dword ptr [esp + 0x10]
        R.push(0x0); // 544b85: push 0
        R.push(0x1); // 544b87: push 1
        R.push(0x0); // 544b89: push 0
        R.push((R.esi >>> 0)); // 544b8b: push esi
        R.push((R.eax >>> 0)); // 544b8c: push eax
        R.call(0x53c190, { n: 5, thisEcx: false, calleeClean: false }); // 544b8d: call 0x53c190
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 544b92: add esp, 0x14
        R.sub((R.edi >>> 0), 0x3, 32); // 544b95: cmp edi, 3
        if (!R.cL) { pc = 0x544bb4; continue; } // 544b98: jge 0x544bb4
        pc = 0x544b9a; continue;
      case 0x544b9a:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 544b9a: mov ecx, dword ptr [esp + 0x14]
        R.push(0x0); // 544b9e: push 0
        R.push(0x1); // 544ba0: push 1
        R.push(0xae2c90); // 544ba2: push 0xae2c90
        R.push(0xa); // 544ba7: push 0xa
        R.push((R.esi >>> 0)); // 544ba9: push esi
        R.push((R.ecx >>> 0)); // 544baa: push ecx
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 544bab: inc edi
        R.call(0x53bd10, { n: 6, thisEcx: false, calleeClean: false }); // 544bac: call 0x53bd10
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 544bb1: add esp, 0x18
        pc = 0x544bb4; continue;
      case 0x544bb4:
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 544bb4: add ebx, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 544bb7: dec ebp
        if (!R.zf) { pc = 0x544b6f; continue; } // 544bb8: jne 0x544b6f
        pc = 0x544bba; continue;
      case 0x544bba:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 544bba: mov ebx, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 544bbe: mov edi, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 544bc2: mov eax, dword ptr [ebx + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 544bc8: test eax, eax
        if (R.zf) { pc = 0x544be8; continue; } // 544bca: je 0x544be8
        pc = 0x544bcc; continue;
      case 0x544bcc:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 544bcc: mov eax, dword ptr [edi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 544bd2: test eax, eax
        if (R.zf) { pc = 0x544be8; continue; } // 544bd4: je 0x544be8
        pc = 0x544bd6; continue;
      case 0x544bd6:
        R.push(0x0); // 544bd6: push 0
        R.push(0x1); // 544bd8: push 1
        R.push(0x0); // 544bda: push 0
        R.push((R.eax >>> 0)); // 544bdc: push eax
        R.push((R.edi >>> 0)); // 544bdd: push edi
        R.call(0x53c190, { n: 5, thisEcx: false, calleeClean: false }); // 544bde: call 0x53c190
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 544be3: add esp, 0x14
        pc = 0x544c13; continue; // 544be6: jmp 0x544c13
      case 0x544be8:
        R.esi = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 544be8: mov esi, dword ptr [edi + 0xcf]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 544bee: test esi, esi
        if (R.zf) { pc = 0x544c13; continue; } // 544bf0: je 0x544c13
        pc = 0x544bf2; continue;
      case 0x544bf2:
        R.push(0x0); // 544bf2: push 0
        R.push(0x1); // 544bf4: push 1
        R.push(0x0); // 544bf6: push 0
        R.push((R.esi >>> 0)); // 544bf8: push esi
        R.push((R.edi >>> 0)); // 544bf9: push edi
        R.call(0x53c190, { n: 0, thisEcx: false, calleeClean: false }); // 544bfa: call 0x53c190
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 544bff: mov dl, byte ptr [esi + 0x3d]
        R.push(0x0); // 544c02: push 0
        R.push(0x1); // 544c04: push 1
        R.push(0x0); // 544c06: push 0
        R.push((R.edx >>> 0)); // 544c08: push edx
        R.push((R.esi >>> 0)); // 544c09: push esi
        R.push((R.ebx >>> 0)); // 544c0a: push ebx
        R.call(0x53bd10, { n: 11, thisEcx: false, calleeClean: false }); // 544c0b: call 0x53bd10
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 544c10: add esp, 0x2c
        pc = 0x544c13; continue;
      case 0x544c13:
        R.eax = (R.m.u32(((R.ebx + 0xd3) | 0) >>> 0)) | 0; // 544c13: mov eax, dword ptr [ebx + 0xd3]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 544c19: test eax, eax
        if (R.zf) { pc = 0x544c37; continue; } // 544c1b: je 0x544c37
        pc = 0x544c1d; continue;
      case 0x544c1d:
        R.eax = (R.m.u32(((R.edi + 0xd3) | 0) >>> 0)) | 0; // 544c1d: mov eax, dword ptr [edi + 0xd3]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 544c23: test eax, eax
        if (R.zf) { pc = 0x544c37; continue; } // 544c25: je 0x544c37
        pc = 0x544c27; continue;
      case 0x544c27:
        R.push(0x0); // 544c27: push 0
        R.push(0x1); // 544c29: push 1
        R.push(0x0); // 544c2b: push 0
        R.push((R.eax >>> 0)); // 544c2d: push eax
        R.push((R.edi >>> 0)); // 544c2e: push edi
        R.call(0x53c190, { n: 5, thisEcx: false, calleeClean: false }); // 544c2f: call 0x53c190
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 544c34: add esp, 0x14
        pc = 0x544c37; continue;
      case 0x544c37:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 544c37: mov ebp, dword ptr [esp + 0x14]
        pc = 0x544c3b; continue;
      case 0x544c3b:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 544c3b: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 544c3f: mov ecx, dword ptr [0xae235c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 544c45: inc eax
        R.ebp = (R.add((R.ebp >>> 0), 0x245, 32)) | 0; // 544c46: add ebp, 0x245
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 544c4c: cmp eax, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 544c4e: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 544c52: mov dword ptr [esp + 0x14], ebp
        if (R.cL) { pc = 0x544996; continue; } // 544c56: jl 0x544996
        pc = 0x544c5c; continue;
      case 0x544c5c:
        R.edi = (R.pop()) | 0; // 544c5c: pop edi
        R.esi = (R.pop()) | 0; // 544c5d: pop esi
        R.ebx = (R.pop()) | 0; // 544c5e: pop ebx
        pc = 0x544c5f; continue;
      case 0x544c5f:
        R.ebp = (R.pop()) | 0; // 544c5f: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 544c60: add esp, 0x10
        return R.ret(0); // 544c63: ret 
      default: throw new Error(`f_544970: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
