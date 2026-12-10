// 0x56a100 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 418f60=2tc, 547af0=3, 54a110=0t, 54c5b0=2tc, 56a3b0=5c, 600a50=8, 68d0d0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56a100(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56a100;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x56a100:
        R.push(0xffffffff); // 56a100: push -1
        R.push(0x9580d0); // 56a102: push 0x9580d0
        R.eax = (0) | 0; // 56a107: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 56a10d: push eax
        /* fs */ // 56a10e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2c, 32)) | 0; // 56a115: sub esp, 0x2c
        R.push((R.ebp >>> 0)); // 56a118: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 56a119: mov ebp, ecx
        R.push((R.esi >>> 0)); // 56a11b: push esi
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 56a11c: lea ecx, [esp + 0x28]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ebp >>> 0)); // 56a120: mov dword ptr [esp + 8], ebp
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 56a124: call 0x54a110
        R.esi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 56a129: mov esi, dword ptr [esp + 0x44]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x0); // 56a12d: mov dword ptr [esp + 0x3c], 0
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 56a135: test esi, esi
        if (R.zf) { pc = 0x56a392; continue; } // 56a137: je 0x56a392
        pc = 0x56a13d; continue;
      case 0x56a13d:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 56a13d: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56a140: test eax, eax
        if (R.zf) { pc = 0x56a392; continue; } // 56a142: je 0x56a392
        pc = 0x56a148; continue;
      case 0x56a148:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56a148: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 56a14a: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 56a150: cmp eax, ecx
        if (!R.cL) { pc = 0x56a392; continue; } // 56a152: jge 0x56a392
        pc = 0x56a158; continue;
      case 0x56a158:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 56a158: mov ecx, dword ptr [ebp + 4]
        R.sub(R.m.u8(((R.eax + R.ecx) | 0) >>> 0), 0x0, 8); // 56a15b: cmp byte ptr [eax + ecx], 0
        if (!R.zf) { pc = 0x56a392; continue; } // 56a15f: jne 0x56a392
        pc = 0x56a165; continue;
      case 0x56a165:
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 56a165: mov ecx, dword ptr [0xad9c6c]
        R.push(0x0); // 56a16b: push 0
        R.push((R.esi >>> 0)); // 56a16d: push esi
        R.call(0x418f60, { n: 2, thisEcx: true, calleeClean: true }); // 56a16e: call 0x418f60
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 56a173: test al, al
        if (!R.zf) { pc = 0x56a392; continue; } // 56a175: jne 0x56a392
        pc = 0x56a17b; continue;
      case 0x56a17b:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56a17b: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 56a17d: mov eax, dword ptr [ebp + 4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 56a180: add eax, edx
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 56a182: cmp byte ptr [eax], 0
        if (!R.zf) { pc = 0x56a392; continue; } // 56a185: jne 0x56a392
        pc = 0x56a18b; continue;
      case 0x56a18b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((0xae233c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 56a18b: mov cl, byte ptr [0xae233c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 56a191: test cl, cl
        if (R.zf) { pc = 0x56a392; continue; } // 56a193: je 0x56a392
        pc = 0x56a199; continue;
      case 0x56a199:
        R.push((R.ebx >>> 0)); // 56a199: push ebx
        R.push((R.edi >>> 0)); // 56a19a: push edi
        R.m.w8(((R.eax) | 0) >>> 0, 0x1); // 56a19b: mov byte ptr [eax], 1
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 56a19e: mov edi, dword ptr [esi + 0x61]
        R.push(0x15); // 56a1a1: push 0x15
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 56a1a3: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.edi + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 56a1a8: movsx ecx, word ptr [edi + 0xb]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 56a1ac: mov dword ptr [esp + 0x50], eax
        R.fpush(R.m.s32(((R.esp + 0x50) | 0) >>> 0)); // 56a1b0: fild dword ptr [esp + 0x50]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 56a1b4: mov dword ptr [esp + 0x50], ecx
        R.st[0] = R.st[0] * 0.01; // 56a1b8: fmul qword ptr [0x967898]
        R.st[0] = 1.0 - R.st[0]; // 56a1be: fsubr qword ptr [0x967890]
        R.fpush(R.m.s32(((R.esp + 0x50) | 0) >>> 0)); // 56a1c4: fild dword ptr [esp + 0x50]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 56a1c8: fmulp st(1)
        R.ftol(); // 56a1ca: call 0x945640
        R.m.w16(((R.edi + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56a1cf: mov word ptr [edi + 0xb], ax
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 56a1d3: mov edi, dword ptr [esi + 0x61]
        R.push(0x15); // 56a1d6: push 0x15
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 56a1d8: call 0x90cfc0
        R.edx = (((R.m.u16(((R.edi + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 56a1dd: movsx edx, word ptr [edi + 9]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 56a1e1: mov dword ptr [esp + 0x54], eax
        R.fpush(R.m.s32(((R.esp + 0x54) | 0) >>> 0)); // 56a1e5: fild dword ptr [esp + 0x54]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.edx >>> 0)); // 56a1e9: mov dword ptr [esp + 0x54], edx
        R.st[0] = R.st[0] * 0.01; // 56a1ed: fmul qword ptr [0x967898]
        R.st[0] = 1.0 - R.st[0]; // 56a1f3: fsubr qword ptr [0x967890]
        R.fpush(R.m.s32(((R.esp + 0x54) | 0) >>> 0)); // 56a1f9: fild dword ptr [esp + 0x54]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 56a1fd: fmulp st(1)
        R.ftol(); // 56a1ff: call 0x945640
        R.m.w16(((R.edi + 0x9) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56a204: mov word ptr [edi + 9], ax
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 56a208: mov edi, dword ptr [esi + 0x61]
        R.push(0x15); // 56a20b: push 0x15
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 56a20d: call 0x90cfc0
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.eax >>> 0)); // 56a212: mov dword ptr [esp + 0x58], eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 56a216: add esp, 0xc
        R.fpush(R.m.s32(((R.esp + 0x4c) | 0) >>> 0)); // 56a219: fild dword ptr [esp + 0x4c]
        R.eax = (((R.m.u16(((R.edi + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 56a21d: movsx eax, word ptr [edi + 0xd]
        R.st[0] = R.st[0] * 0.01; // 56a221: fmul qword ptr [0x967898]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 56a227: mov dword ptr [esp + 0x4c], eax
        R.st[0] = 1.0 - R.st[0]; // 56a22b: fsubr qword ptr [0x967890]
        R.fpush(R.m.s32(((R.esp + 0x4c) | 0) >>> 0)); // 56a231: fild dword ptr [esp + 0x4c]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 56a235: fmulp st(1)
        R.ftol(); // 56a237: call 0x945640
        R.ebx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 56a23c: mov ebx, dword ptr [esp + 0x58]
        R.m.w16(((R.edi + 0xd) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56a240: mov word ptr [edi + 0xd], ax
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 56a244: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56a247: test eax, eax
        if (R.zf) { pc = 0x56a2f6; continue; } // 56a249: je 0x56a2f6
        pc = 0x56a24f; continue;
      case 0x56a24f:
        R.ecx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 56a24f: mov ecx, dword ptr [eax + 0xcf]
        R.push(0x1); // 56a255: push 1
        R.push((R.ecx >>> 0)); // 56a257: push ecx
        R.push((R.esi >>> 0)); // 56a258: push esi
        R.call(0x547af0, { n: 0, thisEcx: false, calleeClean: false }); // 56a259: call 0x547af0
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 56a25e: mov edx, dword ptr [esi + 0x39]
        R.push(0x0); // 56a261: push 0
        R.push(0x0); // 56a263: push 0
        R.push(0x1); // 56a265: push 1
        R.push(0x1); // 56a267: push 1
        R.push((R.edx >>> 0)); // 56a269: push edx
        R.call(0x600a50, { n: 8, thisEcx: false, calleeClean: false }); // 56a26a: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 56a26f: add esp, 0x20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56a272: test eax, eax
        if (!R.zf) { pc = 0x56a28b; continue; } // 56a274: jne 0x56a28b
        pc = 0x56a276; continue;
      case 0x56a276:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 56a276: mov eax, dword ptr [esi + 0x39]
        R.push(0x1); // 56a279: push 1
        R.push((R.esi >>> 0)); // 56a27b: push esi
        R.ecx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 56a27c: mov ecx, dword ptr [eax + 0xcf]
        R.push((R.ecx >>> 0)); // 56a282: push ecx
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 56a283: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 56a288: add esp, 0xc
        pc = 0x56a28b; continue;
      case 0x56a28b:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 56a28b: test bl, bl
        if (!R.zf) { pc = 0x56a2e1; continue; } // 56a28d: jne 0x56a2e1
        pc = 0x56a28f; continue;
      case 0x56a28f:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 56a28f: xor ebp, ebp
        pc = 0x56a291; continue;
      case 0x56a291:
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 56a291: mov edx, dword ptr [esi + 0x39]
        R.edi = (R.m.u32(((R.edx + R.ebp + 0xd7) | 0) >>> 0)) | 0; // 56a294: mov edi, dword ptr [edx + ebp + 0xd7]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 56a29b: test edi, edi
        if (R.zf) { pc = 0x56a2d2; continue; } // 56a29d: je 0x56a2d2
        pc = 0x56a29f; continue;
      case 0x56a29f:
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 56a29f: cmp edi, esi
        if (R.zf) { pc = 0x56a2d2; continue; } // 56a2a1: je 0x56a2d2
        pc = 0x56a2a3; continue;
      case 0x56a2a3:
        R.eax = (((R.m.u8(((R.edi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 56a2a3: movsx eax, byte ptr [edi + 0x59]
        R.push((R.eax >>> 0)); // 56a2a7: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 56a2a8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56a2ad: add esp, 4
        R.sub((R.eax >>> 0), 0x5, 32); // 56a2b0: cmp eax, 5
        if (R.cLE) { pc = 0x56a2d2; continue; } // 56a2b3: jle 0x56a2d2
        pc = 0x56a2b5; continue;
      case 0x56a2b5:
        R.ecx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 56a2b5: movsx ecx, byte ptr [edi + 0x5b]
        R.push((R.ecx >>> 0)); // 56a2b9: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 56a2ba: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56a2bf: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56a2c2: test eax, eax
        if (!R.zf) { pc = 0x56a2d2; continue; } // 56a2c4: jne 0x56a2d2
        pc = 0x56a2c6; continue;
      case 0x56a2c6:
        R.push(0x1); // 56a2c6: push 1
        R.push((R.esi >>> 0)); // 56a2c8: push esi
        R.push((R.edi >>> 0)); // 56a2c9: push edi
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 56a2ca: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 56a2cf: add esp, 0xc
        pc = 0x56a2d2; continue;
      case 0x56a2d2:
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 56a2d2: add ebp, 4
        R.sub((R.ebp >>> 0), 0xc8, 32); // 56a2d5: cmp ebp, 0xc8
        if (R.cL) { pc = 0x56a291; continue; } // 56a2db: jl 0x56a291
        pc = 0x56a2dd; continue;
      case 0x56a2dd:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 56a2dd: mov ebp, dword ptr [esp + 0x10]
        pc = 0x56a2e1; continue;
      case 0x56a2e1:
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 56a2e1: mov edx, dword ptr [esi + 0x39]
        R.push(0x1); // 56a2e4: push 1
        R.push((R.esi >>> 0)); // 56a2e6: push esi
        R.eax = (R.m.u32(((R.edx + 0xbf) | 0) >>> 0)) | 0; // 56a2e7: mov eax, dword ptr [edx + 0xbf]
        R.push((R.eax >>> 0)); // 56a2ed: push eax
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 56a2ee: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 56a2f3: add esp, 0xc
        pc = 0x56a2f6; continue;
      case 0x56a2f6:
        R.edi = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 56a2f6: mov edi, dword ptr [esp + 0x50]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56a2fa: mov ecx, dword ptr [esi]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 56a2fc: lea eax, [esp + 0x10]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 56a300: mov dword ptr [esp + 0x28], ecx
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 56a304: mov edx, dword ptr [edi]
        R.push(0xae2c90); // 56a306: push 0xae2c90
        R.push((R.eax >>> 0)); // 56a30b: push eax
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 56a30c: lea ecx, [esp + 0x38]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 56a310: mov dword ptr [esp + 0x34], edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 56a314: call 0x417c10
        R.push(0x14); // 56a319: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 56a31b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56a320: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 56a323: add eax, 2
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 56a326: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 56a32a: push eax
        R.push((R.ecx >>> 0)); // 56a32b: push ecx
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 56a32c: lea ecx, [esp + 0x38]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 56a330: call 0x54c5b0
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 56a335: lea edx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 56a339: push eax
        R.push((R.edx >>> 0)); // 56a33a: push edx
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 56a33b: lea ecx, [esp + 0x38]
        R.m.w8(((R.esp + 0x4c) | 0) >>> 0, 0x1); // 56a33f: mov byte ptr [esp + 0x4c], 1
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 56a344: call 0x417c10
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 56a349: test bl, bl
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, 0x0); // 56a34b: mov byte ptr [esp + 0x44], 0
        if (R.zf) { pc = 0x56a365; continue; } // 56a350: je 0x56a365
        pc = 0x56a352; continue;
      case 0x56a352:
        R.push(0xa); // 56a352: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 56a354: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56a359: add esp, 4
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x0); // 56a35c: mov byte ptr [esp + 0x38], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56a361: test eax, eax
        if (R.zf) { pc = 0x56a369; continue; } // 56a363: je 0x56a369
        pc = 0x56a365; continue;
      case 0x56a365:
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56a365: mov byte ptr [esp + 0x38], bl
        pc = 0x56a369; continue;
      case 0x56a369:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 56a369: mov ecx, dword ptr [ebp]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 56a36c: lea eax, [esp + 0x28]
        R.push(0x11); // 56a370: push 0x11
        R.push((R.eax >>> 0)); // 56a372: push eax
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 56a373: call 0x68d0d0
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 56a378: test edi, edi
        if (!R.zf) { pc = 0x56a37f; continue; } // 56a37a: jne 0x56a37f
        pc = 0x56a37c; continue;
      case 0x56a37c:
        R.edi = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 56a37c: mov edi, dword ptr [esi + 0x39]
        pc = 0x56a37f; continue;
      case 0x56a37f:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 56a37f: mov ecx, dword ptr [esp + 0x54]
        R.push((R.ebx >>> 0)); // 56a383: push ebx
        R.push((R.ecx >>> 0)); // 56a384: push ecx
        R.push(0x0); // 56a385: push 0
        R.push((R.edi >>> 0)); // 56a387: push edi
        R.push((R.esi >>> 0)); // 56a388: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 56a389: mov ecx, ebp
        R.call(0x56a3b0, { n: 5, thisEcx: false, calleeClean: true }); // 56a38b: call 0x56a3b0
        R.edi = (R.pop()) | 0; // 56a390: pop edi
        R.ebx = (R.pop()) | 0; // 56a391: pop ebx
        pc = 0x56a392; continue;
      case 0x56a392:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 56a392: mov ecx, dword ptr [esp + 0x34]
        R.esi = (R.pop()) | 0; // 56a396: pop esi
        R.ebp = (R.pop()) | 0; // 56a397: pop ebp
        /* fs */ // 56a398: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x38, 32)) | 0; // 56a39f: add esp, 0x38
        return R.ret(4); // 56a3a2: ret 0x10
      default: throw new Error(`f_56a100: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
