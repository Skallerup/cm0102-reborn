// 0x419840 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 419ad0=4c, 547af0=3, 54a110=0t, 54c5b0=2tc, 600a50=8, 68d0d0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_419840(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x419840;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x419840:
        R.push(0xffffffff); // 419840: push -1
        R.push(0x953eb0); // 419842: push 0x953eb0
        R.eax = (0) | 0; // 419847: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 41984d: push eax
        /* fs */ // 41984e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x24, 32)) | 0; // 419855: sub esp, 0x24
        R.push((R.ebp >>> 0)); // 419858: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 419859: mov ebp, ecx
        R.push((R.esi >>> 0)); // 41985b: push esi
        R.push((R.edi >>> 0)); // 41985c: push edi
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 41985d: lea ecx, [esp + 0x28]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 419861: mov dword ptr [esp + 0xc], ebp
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 419865: call 0x54a110
        R.esi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 41986a: mov esi, dword ptr [esp + 0x40]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x0); // 41986e: mov dword ptr [esp + 0x38], 0
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 419876: test esi, esi
        if (R.zf) { pc = 0x419ab9; continue; } // 419878: je 0x419ab9
        pc = 0x41987e; continue;
      case 0x41987e:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 41987e: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419881: test eax, eax
        if (R.zf) { pc = 0x419ab9; continue; } // 419883: je 0x419ab9
        pc = 0x419889; continue;
      case 0x419889:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 419889: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 41988b: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 419891: cmp eax, ecx
        if (!R.cL) { pc = 0x419ab9; continue; } // 419893: jge 0x419ab9
        pc = 0x419899; continue;
      case 0x419899:
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 419899: mov ecx, dword ptr [ebp + 0xc]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 41989c: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 41989e: mov al, byte ptr [ecx]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 4198a0: test al, 1
        if (!R.zf) { pc = 0x419ab9; continue; } // 4198a2: jne 0x419ab9
        pc = 0x4198a8; continue;
      case 0x4198a8:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 4198a8: or al, 1
        R.push(0x29); // 4198aa: push 0x29
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4198ac: mov byte ptr [ecx], al
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 4198ae: mov edi, dword ptr [esi + 0x61]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4198b1: call 0x90cfc0
        R.edx = (((R.m.u16(((R.edi + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 4198b6: movsx edx, word ptr [edi + 0xb]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 4198ba: mov dword ptr [esp + 0x44], eax
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 4198be: fild dword ptr [esp + 0x44]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 4198c2: mov dword ptr [esp + 0x44], edx
        R.st[0] = R.st[0] * 0.01; // 4198c6: fmul qword ptr [0x967898]
        R.st[0] = 1.0 - R.st[0]; // 4198cc: fsubr qword ptr [0x967890]
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 4198d2: fild dword ptr [esp + 0x44]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 4198d6: fmulp st(1)
        R.ftol(); // 4198d8: call 0x945640
        R.m.w16(((R.edi + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4198dd: mov word ptr [edi + 0xb], ax
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 4198e1: mov edi, dword ptr [esi + 0x61]
        R.push(0x29); // 4198e4: push 0x29
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4198e6: call 0x90cfc0
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 4198eb: mov dword ptr [esp + 0x48], eax
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 4198ef: fild dword ptr [esp + 0x48]
        R.eax = (((R.m.u16(((R.edi + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 4198f3: movsx eax, word ptr [edi + 9]
        R.st[0] = R.st[0] * 0.01; // 4198f7: fmul qword ptr [0x967898]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 4198fd: mov dword ptr [esp + 0x48], eax
        R.st[0] = 1.0 - R.st[0]; // 419901: fsubr qword ptr [0x967890]
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 419907: fild dword ptr [esp + 0x48]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 41990b: fmulp st(1)
        R.ftol(); // 41990d: call 0x945640
        R.m.w16(((R.edi + 0x9) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 419912: mov word ptr [edi + 9], ax
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 419916: mov edi, dword ptr [esi + 0x61]
        R.push(0x29); // 419919: push 0x29
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41991b: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.edi + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 419920: movsx ecx, word ptr [edi + 0xd]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 419924: mov dword ptr [esp + 0x4c], eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 419928: add esp, 0xc
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 41992b: fild dword ptr [esp + 0x40]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 41992f: mov dword ptr [esp + 0x40], ecx
        R.st[0] = R.st[0] * 0.01; // 419933: fmul qword ptr [0x967898]
        R.st[0] = 1.0 - R.st[0]; // 419939: fsubr qword ptr [0x967890]
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 41993f: fild dword ptr [esp + 0x40]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 419943: fmulp st(1)
        R.ftol(); // 419945: call 0x945640
        R.m.w16(((R.edi + 0xd) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 41994a: mov word ptr [edi + 0xd], ax
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 41994e: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419951: test eax, eax
        if (R.zf) { pc = 0x4199fb; continue; } // 419953: je 0x4199fb
        pc = 0x419959; continue;
      case 0x419959:
        R.edx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 419959: mov edx, dword ptr [eax + 0xcf]
        R.push(0x1); // 41995f: push 1
        R.push((R.edx >>> 0)); // 419961: push edx
        R.push((R.esi >>> 0)); // 419962: push esi
        R.call(0x547af0, { n: 0, thisEcx: false, calleeClean: false }); // 419963: call 0x547af0
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 419968: mov eax, dword ptr [esi + 0x39]
        R.push(0x0); // 41996b: push 0
        R.push(0x0); // 41996d: push 0
        R.push(0x1); // 41996f: push 1
        R.push(0x1); // 419971: push 1
        R.push((R.eax >>> 0)); // 419973: push eax
        R.call(0x600a50, { n: 8, thisEcx: false, calleeClean: false }); // 419974: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 419979: add esp, 0x20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41997c: test eax, eax
        if (!R.zf) { pc = 0x419995; continue; } // 41997e: jne 0x419995
        pc = 0x419980; continue;
      case 0x419980:
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 419980: mov ecx, dword ptr [esi + 0x39]
        R.push(0x1); // 419983: push 1
        R.push((R.esi >>> 0)); // 419985: push esi
        R.edx = (R.m.u32(((R.ecx + 0xcf) | 0) >>> 0)) | 0; // 419986: mov edx, dword ptr [ecx + 0xcf]
        R.push((R.edx >>> 0)); // 41998c: push edx
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 41998d: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 419992: add esp, 0xc
        pc = 0x419995; continue;
      case 0x419995:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 419995: xor ebp, ebp
        pc = 0x419997; continue;
      case 0x419997:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 419997: mov eax, dword ptr [esi + 0x39]
        R.edi = (R.m.u32(((R.eax + R.ebp + 0xd7) | 0) >>> 0)) | 0; // 41999a: mov edi, dword ptr [eax + ebp + 0xd7]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4199a1: test edi, edi
        if (R.zf) { pc = 0x4199d7; continue; } // 4199a3: je 0x4199d7
        pc = 0x4199a5; continue;
      case 0x4199a5:
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 4199a5: cmp edi, esi
        if (R.zf) { pc = 0x4199d7; continue; } // 4199a7: je 0x4199d7
        pc = 0x4199a9; continue;
      case 0x4199a9:
        R.ecx = (((R.m.u8(((R.edi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 4199a9: movsx ecx, byte ptr [edi + 0x59]
        R.push((R.ecx >>> 0)); // 4199ad: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4199ae: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4199b3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4199b6: test eax, eax
        if (R.zf) { pc = 0x4199d7; continue; } // 4199b8: je 0x4199d7
        pc = 0x4199ba; continue;
      case 0x4199ba:
        R.edx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 4199ba: movsx edx, byte ptr [edi + 0x5b]
        R.push((R.edx >>> 0)); // 4199be: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4199bf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4199c4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4199c7: test eax, eax
        if (!R.zf) { pc = 0x4199d7; continue; } // 4199c9: jne 0x4199d7
        pc = 0x4199cb; continue;
      case 0x4199cb:
        R.push(0x1); // 4199cb: push 1
        R.push((R.esi >>> 0)); // 4199cd: push esi
        R.push((R.edi >>> 0)); // 4199ce: push edi
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 4199cf: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4199d4: add esp, 0xc
        pc = 0x4199d7; continue;
      case 0x4199d7:
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 4199d7: add ebp, 4
        R.sub((R.ebp >>> 0), 0xc8, 32); // 4199da: cmp ebp, 0xc8
        if (R.cL) { pc = 0x419997; continue; } // 4199e0: jl 0x419997
        pc = 0x4199e2; continue;
      case 0x4199e2:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 4199e2: mov eax, dword ptr [esi + 0x39]
        R.push(0x1); // 4199e5: push 1
        R.push((R.esi >>> 0)); // 4199e7: push esi
        R.ecx = (R.m.u32(((R.eax + 0xbf) | 0) >>> 0)) | 0; // 4199e8: mov ecx, dword ptr [eax + 0xbf]
        R.push((R.ecx >>> 0)); // 4199ee: push ecx
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 4199ef: call 0x547af0
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4199f4: mov ebp, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4199f8: add esp, 0xc
        pc = 0x4199fb; continue;
      case 0x4199fb:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4199fb: mov edx, dword ptr [esi]
        R.push((R.ebx >>> 0)); // 4199fd: push ebx
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 4199fe: lea eax, [esp + 0x10]
        R.push(0xae2c90); // 419a02: push 0xae2c90
        R.push((R.eax >>> 0)); // 419a07: push eax
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 419a08: lea ecx, [esp + 0x34]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 419a0c: mov dword ptr [esp + 0x30], edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 419a10: call 0x417c10
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 419a15: mov bl, byte ptr [esp + 0x4c]
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 419a19: cmp bl, 4
        if (!R.zf) { pc = 0x419a2f; continue; } // 419a1c: jne 0x419a2f
        pc = 0x419a1e; continue;
      case 0x419a1e:
        R.push(0x1f); // 419a1e: push 0x1f
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 419a20: call 0x90cfc0
        R.edi = ((R.eax >>> 0)) | 0; // 419a25: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 419a27: add esp, 4
        R.edi = (R.add((R.edi >>> 0), 0x2, 32)) | 0; // 419a2a: add edi, 2
        pc = 0x419a41; continue; // 419a2d: jmp 0x419a41
      case 0x419a2f:
        R.push(0x96); // 419a2f: push 0x96
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 419a34: call 0x90cfc0
        R.edi = ((R.eax >>> 0)) | 0; // 419a39: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 419a3b: add esp, 4
        R.edi = (R.add((R.edi >>> 0), 0x15, 32)) | 0; // 419a3e: add edi, 0x15
        pc = 0x419a41; continue;
      case 0x419a41:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 419a41: lea ecx, [esp + 0x18]
        R.push((R.edi >>> 0)); // 419a45: push edi
        R.push((R.ecx >>> 0)); // 419a46: push ecx
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 419a47: lea ecx, [esp + 0x34]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 419a4b: call 0x54c5b0
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 419a50: lea edx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 419a54: push eax
        R.push((R.edx >>> 0)); // 419a55: push edx
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 419a56: lea ecx, [esp + 0x34]
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, 0x1); // 419a5a: mov byte ptr [esp + 0x44], 1
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 419a5f: call 0x417c10
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 419a64: mov ecx, dword ptr [ebp]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 419a67: lea eax, [esp + 0x28]
        R.push(0xc); // 419a6b: push 0xc
        R.push((R.eax >>> 0)); // 419a6d: push eax
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, 0x0); // 419a6e: mov byte ptr [esp + 0x44], 0
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 419a73: call 0x68d0d0
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 419a78: movsx eax, bl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 419a7b: dec eax
        R.ebx = (R.pop()) | 0; // 419a7c: pop ebx
        if (R.zf) { pc = 0x419aa1; continue; } // 419a7d: je 0x419aa1
        pc = 0x419a7f; continue;
      case 0x419a7f:
        R.eax = (R.sub((R.eax >>> 0), 0x3, 32)) | 0; // 419a7f: sub eax, 3
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 419a82: mov eax, dword ptr [esp + 0x44]
        if (R.zf) { pc = 0x419a95; continue; } // 419a86: je 0x419a95
        pc = 0x419a88; continue;
      case 0x419a88:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419a88: test eax, eax
        if (!R.zf) { pc = 0x419a8f; continue; } // 419a8a: jne 0x419a8f
        pc = 0x419a8c; continue;
      case 0x419a8c:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 419a8c: mov eax, dword ptr [esi + 0x39]
        pc = 0x419a8f; continue;
      case 0x419a8f:
        R.push(0xffffffff); // 419a8f: push -1
        R.push(0x1); // 419a91: push 1
        pc = 0x419ab0; continue; // 419a93: jmp 0x419ab0
      case 0x419a95:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419a95: test eax, eax
        if (!R.zf) { pc = 0x419a9c; continue; } // 419a97: jne 0x419a9c
        pc = 0x419a99; continue;
      case 0x419a99:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 419a99: mov eax, dword ptr [esi + 0x39]
        pc = 0x419a9c; continue;
      case 0x419a9c:
        R.push((R.edi >>> 0)); // 419a9c: push edi
        R.push(0x4); // 419a9d: push 4
        pc = 0x419ab0; continue; // 419a9f: jmp 0x419ab0
      case 0x419aa1:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 419aa1: mov eax, dword ptr [esp + 0x44]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419aa5: test eax, eax
        if (!R.zf) { pc = 0x419aac; continue; } // 419aa7: jne 0x419aac
        pc = 0x419aa9; continue;
      case 0x419aa9:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 419aa9: mov eax, dword ptr [esi + 0x39]
        pc = 0x419aac; continue;
      case 0x419aac:
        R.push(0xffffffff); // 419aac: push -1
        R.push(0x2); // 419aae: push 2
        pc = 0x419ab0; continue;
      case 0x419ab0:
        R.push((R.eax >>> 0)); // 419ab0: push eax
        R.push((R.esi >>> 0)); // 419ab1: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 419ab2: mov ecx, ebp
        R.call(0x419ad0, { n: 4, thisEcx: false, calleeClean: true }); // 419ab4: call 0x419ad0
        pc = 0x419ab9; continue;
      case 0x419ab9:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 419ab9: mov ecx, dword ptr [esp + 0x30]
        R.edi = (R.pop()) | 0; // 419abd: pop edi
        R.esi = (R.pop()) | 0; // 419abe: pop esi
        R.ebp = (R.pop()) | 0; // 419abf: pop ebp
        /* fs */ // 419ac0: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 419ac7: add esp, 0x30
        return R.ret(3); // 419aca: ret 0xc
      default: throw new Error(`f_419840: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
