// 0x92f230 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afd80=2, 53b3d0=1, 5e8290=9, 5fa730=5tc, 90d130=0, 944c9f=0, 944cff=5t, 945333=8
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_92f230(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x92f230;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x92f230:
        R.esp = (R.sub((R.esp >>> 0), 0x21c, 32)) | 0; // 92f230: sub esp, 0x21c
        R.push((R.ebx >>> 0)); // 92f236: push ebx
        R.push((R.esi >>> 0)); // 92f237: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 92f238: mov esi, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 92f23a: xor bl, bl
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92f23c: mov byte ptr [esp + 0xb], bl
        R.sub(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 0x7d2, 16); // 92f240: cmp word ptr [esi + 0x40], 0x7d2
        if (R.zf) { pc = 0x92f655; continue; } // 92f246: je 0x92f655
        pc = 0x92f24c; continue;
      case 0x92f24c:
        R.sub(R.m.u16(((R.esi + 0x36) | 0) >>> 0), 0x20, 16); // 92f24c: cmp word ptr [esi + 0x36], 0x20
        R.push((R.ebp >>> 0)); // 92f251: push ebp
        R.push((R.edi >>> 0)); // 92f252: push edi
        R.m.w8(((R.esi + 0x4b) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92f253: mov byte ptr [esi + 0x4b], bl
        if (!R.cL) { pc = 0x92f33a; continue; } // 92f256: jge 0x92f33a
        pc = 0x92f25c; continue;
      case 0x92f25c:
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 92f25c: lea eax, [esp + 0x2c]
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 92f260: lea ecx, [esp + 0x12c]
        R.push((R.eax >>> 0)); // 92f267: push eax
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 92f268: xor ebp, ebp
        R.push((R.ecx >>> 0)); // 92f26a: push ecx
        R.push((R.ebp >>> 0)); // 92f26b: push ebp
        R.push((R.ebp >>> 0)); // 92f26c: push ebp
        R.push(0xad5888); // 92f26d: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92f272: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92f277: add esp, 0x14
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 92f27a: lea edx, [esp + 0x2c]
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 92f27e: lea eax, [esp + 0x12c]
        R.push(0x59e); // 92f285: push 0x59e
        R.push((R.edx >>> 0)); // 92f28a: push edx
        R.push((R.eax >>> 0)); // 92f28b: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92f28c: call 0x90d130
        R.push((R.eax >>> 0)); // 92f291: push eax
        R.push(0x9870e8); // 92f292: push 0x9870e8
        R.push(0xae24d0); // 92f297: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92f29c: call 0x944c9f
        R.push((R.ebp >>> 0)); // 92f2a1: push ebp
        R.push(0xae24d0); // 92f2a2: push 0xae24d0
        R.push(0x9870e0); // 92f2a7: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92f2ac: call 0x5e8290
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 92f2b1: mov eax, dword ptr [0xae2350]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92f2b6: add esp, 0x24
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 92f2b9: cmp eax, ebp
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 92f2bb: mov dword ptr [0xb67a34], ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 92f2c1: mov dword ptr [esp + 0x14], ebp
        if (R.cLE) { pc = 0x92f33a; continue; } // 92f2c5: jle 0x92f33a
        pc = 0x92f2c7; continue;
      case 0x92f2c7:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92f2c7: mov ax, word ptr [esi + 0x36]
        R.sub(((R.eax >>> 0) & 0xffff), 0x20, 16); // 92f2cb: cmp ax, 0x20
        if (!R.cL) { pc = 0x92f33a; continue; } // 92f2cf: jge 0x92f33a
        pc = 0x92f2d1; continue;
      case 0x92f2d1:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 92f2d1: xor edi, edi
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 92f2d3: test ax, ax
        if (R.cLE) { pc = 0x92f2ff; continue; } // 92f2d6: jle 0x92f2ff
        pc = 0x92f2d8; continue;
      case 0x92f2d8:
        R.ecx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92f2d8: mov ecx, dword ptr [0xae23a8]
        R.edx = (((R.ecx + R.ebp) | 0)) | 0; // 92f2de: lea edx, [ecx + ebp]
        R.push((R.edx >>> 0)); // 92f2e1: push edx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 92f2e2: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92f2e7: mov edx, dword ptr [esi + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92f2ea: add esp, 4
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92f2ed: movsx ecx, di
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92f2f0: lea ecx, [ecx + ecx*2]
        R.sub(R.m.u32(((R.edx + R.ecx * 2) | 0) >>> 0), (R.eax >>> 0), 32); // 92f2f3: cmp dword ptr [edx + ecx*2], eax
        if (R.zf) { pc = 0x92f321; continue; } // 92f2f6: je 0x92f321
        pc = 0x92f2f8; continue;
      case 0x92f2f8:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 92f2f8: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esi + 0x36) | 0) >>> 0), 16); // 92f2f9: cmp di, word ptr [esi + 0x36]
        if (R.cL) { pc = 0x92f2d8; continue; } // 92f2fd: jl 0x92f2d8
        pc = 0x92f2ff; continue;
      case 0x92f2ff:
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92f2ff: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.ebp) | 0)) | 0; // 92f304: lea ecx, [eax + ebp]
        R.push((R.ecx >>> 0)); // 92f307: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 92f308: call 0x53b3d0
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 92f30d: movsx ecx, word ptr [esi + 0x36]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92f311: add esp, 4
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92f314: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92f317: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + R.edx * 2) | 0) >>> 0, (R.eax >>> 0)); // 92f31a: mov dword ptr [ecx + edx*2], eax
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x36) | 0) >>> 0), 1, 16)); // 92f31d: inc word ptr [esi + 0x36]
        pc = 0x92f321; continue;
      case 0x92f321:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 92f321: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 92f325: mov ecx, dword ptr [0xae2350]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 92f32b: inc eax
        R.ebp = (R.add((R.ebp >>> 0), 0x122, 32)) | 0; // 92f32c: add ebp, 0x122
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 92f332: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 92f334: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x92f2c7; continue; } // 92f338: jl 0x92f2c7
        pc = 0x92f33a; continue;
      case 0x92f33a:
        R.edx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 92f33a: movsx edx, word ptr [esi + 0x36]
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92f33e: mov eax, dword ptr [esi + 0x14]
        R.push(0x4b07b0); // 92f341: push 0x4b07b0
        R.push(0x6); // 92f346: push 6
        R.push((R.edx >>> 0)); // 92f348: push edx
        R.push((R.eax >>> 0)); // 92f349: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 92f34a: call 0x945333
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92f34f: mov ax, word ptr [esi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 92f353: add esp, 0x10
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 92f356: lea ecx, [esp + 0x24]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 92f35a: lea edx, [esp + 0x28]
        R.push(0x1); // 92f35e: push 1
        R.push((R.ecx >>> 0)); // 92f360: push ecx
        R.ecx = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 92f361: mov ecx, dword ptr [0x9cf79c]
        R.push((R.edx >>> 0)); // 92f367: push edx
        R.push((R.eax >>> 0)); // 92f368: push eax
        R.push((R.ecx >>> 0)); // 92f369: push ecx
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 92f36a: mov ecx, dword ptr [0xb5e134]
        R.call(0x5fa730, { n: 5, thisEcx: true, calleeClean: true }); // 92f370: call 0x5fa730
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 92f375: mov eax, dword ptr [esp + 0x28]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 92f379: cmp eax, -1
        if (R.zf) { pc = 0x92f39d; continue; } // 92f37c: je 0x92f39d
        pc = 0x92f37e; continue;
      case 0x92f37e:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92f37e: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92f381: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92f384: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92f386: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92f38b: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92f38e: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 92f38f: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92f394: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 92f397: mov dword ptr [esp + 0x1c], eax
        pc = 0x92f3a5; continue; // 92f39b: jmp 0x92f3a5
      case 0x92f39d:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 92f39d: mov dword ptr [esp + 0x1c], 0
        pc = 0x92f3a5; continue;
      case 0x92f3a5:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 92f3a5: mov eax, dword ptr [esp + 0x24]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 92f3a9: cmp eax, -1
        if (R.zf) { pc = 0x92f3cd; continue; } // 92f3ac: je 0x92f3cd
        pc = 0x92f3ae; continue;
      case 0x92f3ae:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92f3ae: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92f3b1: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92f3b4: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92f3b6: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92f3bb: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92f3be: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 92f3bf: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92f3c4: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 92f3c7: mov dword ptr [esp + 0x18], eax
        pc = 0x92f3d5; continue; // 92f3cb: jmp 0x92f3d5
      case 0x92f3cd:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 92f3cd: mov dword ptr [esp + 0x18], 0
        pc = 0x92f3d5; continue;
      case 0x92f3d5:
        R.eax = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 92f3d5: mov eax, dword ptr [0x9cf79c]
        R.ebp = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 92f3da: mov ebp, dword ptr [0xae23d0]
        R.push(0x0); // 92f3e0: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 92f3e2: lea ecx, [eax + eax*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 92f3e5: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 92f3e8: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92f3eb: sub edx, eax
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 92f3ed: add edx, ebp
        R.push((R.edx >>> 0)); // 92f3ef: push edx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 92f3f0: call 0x4afd80
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 92f3f5: add esp, 8
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 92f3f8: mov dword ptr [esp + 0x14], eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92f3fc: xor eax, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x20); // 92f3fe: mov dword ptr [esp + 0x20], 0x20
        pc = 0x92f406; continue;
      case 0x92f406:
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92f406: mov edx, dword ptr [esi + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 92f409: mov edi, dword ptr [esp + 0x14]
        R.ebp = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 92f40d: mov ebp, dword ptr [eax + edx]
        R.ecx = (((R.eax + R.edx) | 0)) | 0; // 92f410: lea ecx, [eax + edx]
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 92f413: cmp ebp, edi
        if (!R.zf) { pc = 0x92f443; continue; } // 92f415: jne 0x92f443
        pc = 0x92f417; continue;
      case 0x92f417:
        R.ebx = ((R.ecx >>> 0)) | 0; // 92f417: mov ebx, ecx
        R.edi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 92f419: mov edi, dword ptr [ebx]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ebx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92f41b: mov bp, word ptr [ebx + 4]
        R.ebx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 92f41f: mov ebx, dword ptr [edx]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebx >>> 0)); // 92f421: mov dword ptr [ecx], ebx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92f423: mov dx, word ptr [edx + 4]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92f427: mov bl, byte ptr [esp + 0x13]
        R.m.w16(((R.ecx + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 92f42b: mov word ptr [ecx + 4], dx
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92f42f: mov ecx, dword ptr [esi + 0x14]
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 92f432: cmp bl, 1
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edi >>> 0)); // 92f435: mov dword ptr [ecx], edi
        R.m.w16(((R.ecx + 0x4) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 92f437: mov word ptr [ecx + 4], bp
        if (!R.cL) { pc = 0x92f443; continue; } // 92f43b: jge 0x92f443
        pc = 0x92f43d; continue;
      case 0x92f43d:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 92f43d: mov bl, 1
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92f43f: mov byte ptr [esp + 0x13], bl
        pc = 0x92f443; continue;
      case 0x92f443:
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92f443: mov edx, dword ptr [esi + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 92f446: mov edi, dword ptr [esp + 0x1c]
        R.ebp = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 92f44a: mov ebp, dword ptr [eax + edx]
        R.ecx = (((R.eax + R.edx) | 0)) | 0; // 92f44d: lea ecx, [eax + edx]
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 92f450: cmp ebp, edi
        if (!R.zf) { pc = 0x92f486; continue; } // 92f452: jne 0x92f486
        pc = 0x92f454; continue;
      case 0x92f454:
        R.ebx = ((R.ecx >>> 0)) | 0; // 92f454: mov ebx, ecx
        R.edx = (R.add((R.edx >>> 0), 0x6, 32)) | 0; // 92f456: add edx, 6
        R.edi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 92f459: mov edi, dword ptr [ebx]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ebx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92f45b: mov bp, word ptr [ebx + 4]
        R.ebx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 92f45f: mov ebx, dword ptr [edx]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebx >>> 0)); // 92f461: mov dword ptr [ecx], ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92f463: mov bl, byte ptr [esp + 0x13]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92f467: mov dx, word ptr [edx + 4]
        R.m.w16(((R.ecx + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 92f46b: mov word ptr [ecx + 4], dx
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92f46f: mov ecx, dword ptr [esi + 0x14]
        R.ecx = (R.add((R.ecx >>> 0), 0x6, 32)) | 0; // 92f472: add ecx, 6
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 92f475: cmp bl, 2
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edi >>> 0)); // 92f478: mov dword ptr [ecx], edi
        R.m.w16(((R.ecx + 0x4) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 92f47a: mov word ptr [ecx + 4], bp
        if (!R.cL) { pc = 0x92f486; continue; } // 92f47e: jge 0x92f486
        pc = 0x92f480; continue;
      case 0x92f480:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 92f480: mov bl, 2
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92f482: mov byte ptr [esp + 0x13], bl
        pc = 0x92f486; continue;
      case 0x92f486:
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92f486: mov edx, dword ptr [esi + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 92f489: mov edi, dword ptr [esp + 0x18]
        R.ebp = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 92f48d: mov ebp, dword ptr [eax + edx]
        R.ecx = (((R.eax + R.edx) | 0)) | 0; // 92f490: lea ecx, [eax + edx]
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 92f493: cmp ebp, edi
        if (!R.zf) { pc = 0x92f4c9; continue; } // 92f495: jne 0x92f4c9
        pc = 0x92f497; continue;
      case 0x92f497:
        R.ebx = ((R.ecx >>> 0)) | 0; // 92f497: mov ebx, ecx
        R.edx = (R.add((R.edx >>> 0), 0xc, 32)) | 0; // 92f499: add edx, 0xc
        R.edi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 92f49c: mov edi, dword ptr [ebx]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ebx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92f49e: mov bp, word ptr [ebx + 4]
        R.ebx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 92f4a2: mov ebx, dword ptr [edx]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebx >>> 0)); // 92f4a4: mov dword ptr [ecx], ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92f4a6: mov bl, byte ptr [esp + 0x13]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92f4aa: mov dx, word ptr [edx + 4]
        R.m.w16(((R.ecx + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 92f4ae: mov word ptr [ecx + 4], dx
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92f4b2: mov ecx, dword ptr [esi + 0x14]
        R.ecx = (R.add((R.ecx >>> 0), 0xc, 32)) | 0; // 92f4b5: add ecx, 0xc
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 92f4b8: cmp bl, 3
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edi >>> 0)); // 92f4bb: mov dword ptr [ecx], edi
        R.m.w16(((R.ecx + 0x4) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 92f4bd: mov word ptr [ecx + 4], bp
        if (!R.cL) { pc = 0x92f4c9; continue; } // 92f4c1: jge 0x92f4c9
        pc = 0x92f4c3; continue;
      case 0x92f4c3:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 92f4c3: mov bl, 3
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92f4c5: mov byte ptr [esp + 0x13], bl
        pc = 0x92f4c9; continue;
      case 0x92f4c9:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 92f4c9: mov ecx, dword ptr [esp + 0x20]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 92f4cd: add eax, 6
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 92f4d0: dec ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 92f4d1: mov dword ptr [esp + 0x20], ecx
        if (!R.zf) { pc = 0x92f406; continue; } // 92f4d5: jne 0x92f406
        pc = 0x92f4db; continue;
      case 0x92f4db:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 92f4db: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 92f4df: mov ecx, dword ptr [esp + 0x1c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 92f4e3: cmp eax, ecx
        if (R.zf) { pc = 0x92f4ed; continue; } // 92f4e5: je 0x92f4ed
        pc = 0x92f4e7; continue;
      case 0x92f4e7:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32); // 92f4e7: cmp eax, dword ptr [esp + 0x14]
        if (!R.zf) { pc = 0x92f4ef; continue; } // 92f4eb: jne 0x92f4ef
        pc = 0x92f4ed; continue;
      case 0x92f4ed:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 92f4ed: mov bl, 2
        pc = 0x92f4ef; continue;
      case 0x92f4ef:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32); // 92f4ef: cmp ecx, dword ptr [esp + 0x14]
        if (!R.zf) { pc = 0x92f4f7; continue; } // 92f4f3: jne 0x92f4f7
        pc = 0x92f4f5; continue;
      case 0x92f4f5:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 92f4f5: mov bl, 1
        pc = 0x92f4f7; continue;
      case 0x92f4f7:
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92f4f7: mov ecx, dword ptr [esi + 0x14]
        R.edx = (0x20) | 0; // 92f4fa: mov edx, 0x20
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 92f4ff: movsx eax, bl
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92f502: sub edx, eax
        R.push(0x4b07b0); // 92f504: push 0x4b07b0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 92f509: lea eax, [eax + eax*2]
        R.push(0x6); // 92f50c: push 6
        R.push((R.edx >>> 0)); // 92f50e: push edx
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 92f50f: lea edx, [ecx + eax*2]
        R.push((R.edx >>> 0)); // 92f512: push edx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 92f513: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 92f518: add esp, 0x10
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 92f51b: xor ebx, ebx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 92f51d: xor ebp, ebp
        R.edi = (((R.esi + 0xf2) | 0)) | 0; // 92f51f: lea edi, [esi + 0xf2]
        pc = 0x92f525; continue;
      case 0x92f525:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92f525: mov eax, dword ptr [esi + 0x14]
        R.sub(((R.ebx >>> 0) & 0xffff), 0x8, 16); // 92f528: cmp bx, 8
        R.eax = (R.m.u32(((R.eax + R.ebp) | 0) >>> 0)) | 0; // 92f52c: mov eax, dword ptr [eax + ebp]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92f52f: mov ecx, dword ptr [eax]
        R.m.w32(((R.edi + -0x4) | 0) >>> 0, (R.ecx >>> 0)); // 92f531: mov dword ptr [edi - 4], ecx
        if (!R.cL) { pc = 0x92f546; continue; } // 92f534: jge 0x92f546
        pc = 0x92f536; continue;
      case 0x92f536:
        R.m.w8(((R.edi) | 0) >>> 0, 0x0); // 92f536: mov byte ptr [edi], 0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92f539: mov edx, dword ptr [esi + 0x14]
        R.m.w8(((R.edx + R.ebp + 0x4) | 0) >>> 0, 0x3); // 92f53c: mov byte ptr [edx + ebp + 4], 3
        pc = 0x92f615; continue; // 92f541: jmp 0x92f615
      case 0x92f546:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 92f546: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92f549: test eax, eax
        if (R.zf) { pc = 0x92f5b2; continue; } // 92f54b: je 0x92f5b2
        pc = 0x92f54d; continue;
      case 0x92f54d:
        R.eax = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 92f54d: mov eax, dword ptr [eax + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92f550: test eax, eax
        if (R.zf) { pc = 0x92f5b2; continue; } // 92f552: je 0x92f5b2
        pc = 0x92f554; continue;
      case 0x92f554:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92f554: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 92f556: mov ecx, dword ptr [0x9cfa10]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 92f55c: cmp eax, ecx
        if (!R.zf) { pc = 0x92f570; continue; } // 92f55e: jne 0x92f570
        pc = 0x92f560; continue;
      case 0x92f560:
        R.m.w8(((R.edi) | 0) >>> 0, 0x1); // 92f560: mov byte ptr [edi], 1
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92f563: mov eax, dword ptr [esi + 0x14]
        R.m.w8(((R.eax + R.ebp + 0x4) | 0) >>> 0, 0xa); // 92f566: mov byte ptr [eax + ebp + 4], 0xa
        pc = 0x92f615; continue; // 92f56b: jmp 0x92f615
      case 0x92f570:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cfa18) | 0) >>> 0), 32); // 92f570: cmp eax, dword ptr [0x9cfa18]
        if (R.zf) { pc = 0x92f5a5; continue; } // 92f576: je 0x92f5a5
        pc = 0x92f578; continue;
      case 0x92f578:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cfa0c) | 0) >>> 0), 32); // 92f578: cmp eax, dword ptr [0x9cfa0c]
        if (R.zf) { pc = 0x92f5a5; continue; } // 92f57e: je 0x92f5a5
        pc = 0x92f580; continue;
      case 0x92f580:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cfa1c) | 0) >>> 0), 32); // 92f580: cmp eax, dword ptr [0x9cfa1c]
        if (R.zf) { pc = 0x92f5a5; continue; } // 92f586: je 0x92f5a5
        pc = 0x92f588; continue;
      case 0x92f588:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cfa08) | 0) >>> 0), 32); // 92f588: cmp eax, dword ptr [0x9cfa08]
        if (R.zf) { pc = 0x92f598; continue; } // 92f58e: je 0x92f598
        pc = 0x92f590; continue;
      case 0x92f590:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cfa14) | 0) >>> 0), 32); // 92f590: cmp eax, dword ptr [0x9cfa14]
        if (!R.zf) { pc = 0x92f615; continue; } // 92f596: jne 0x92f615
        pc = 0x92f598; continue;
      case 0x92f598:
        R.m.w8(((R.edi) | 0) >>> 0, 0x3); // 92f598: mov byte ptr [edi], 3
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92f59b: mov ecx, dword ptr [esi + 0x14]
        R.m.w8(((R.ecx + R.ebp + 0x4) | 0) >>> 0, 0xc); // 92f59e: mov byte ptr [ecx + ebp + 4], 0xc
        pc = 0x92f615; continue; // 92f5a3: jmp 0x92f615
      case 0x92f5a5:
        R.m.w8(((R.edi) | 0) >>> 0, 0x2); // 92f5a5: mov byte ptr [edi], 2
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92f5a8: mov edx, dword ptr [esi + 0x14]
        R.m.w8(((R.edx + R.ebp + 0x4) | 0) >>> 0, 0xb); // 92f5ab: mov byte ptr [edx + ebp + 4], 0xb
        pc = 0x92f615; continue; // 92f5b0: jmp 0x92f615
      case 0x92f5b2:
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 92f5b2: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 92f5b9: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 92f5bd: push eax
        R.push((R.ecx >>> 0)); // 92f5be: push ecx
        R.push(0x0); // 92f5bf: push 0
        R.push(0x0); // 92f5c1: push 0
        R.push(0xad5888); // 92f5c3: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92f5c8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92f5cd: add esp, 0x14
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 92f5d0: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 92f5d7: lea eax, [esp + 0x2c]
        R.push(0x61e); // 92f5db: push 0x61e
        R.push((R.edx >>> 0)); // 92f5e0: push edx
        R.push((R.eax >>> 0)); // 92f5e1: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92f5e2: call 0x90d130
        R.push((R.eax >>> 0)); // 92f5e7: push eax
        R.push(0x9870e8); // 92f5e8: push 0x9870e8
        R.push(0xae24d0); // 92f5ed: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92f5f2: call 0x944c9f
        R.push(0x0); // 92f5f7: push 0
        R.push(0xae24d0); // 92f5f9: push 0xae24d0
        R.push(0x9870e0); // 92f5fe: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92f603: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92f608: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 92f60b: mov dword ptr [0xb67a34], 0
        pc = 0x92f615; continue;
      case 0x92f615:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 92f615: inc ebx
        R.edi = (R.add((R.edi >>> 0), 0x5, 32)) | 0; // 92f616: add edi, 5
        R.ebp = (R.add((R.ebp >>> 0), 0x6, 32)) | 0; // 92f619: add ebp, 6
        R.sub(((R.ebx >>> 0) & 0xffff), 0x20, 16); // 92f61c: cmp bx, 0x20
        if (R.cL) { pc = 0x92f525; continue; } // 92f620: jl 0x92f525
        pc = 0x92f626; continue;
      case 0x92f626:
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92f626: mov ecx, dword ptr [esi + 0x14]
        R.push(0x92f660); // 92f629: push 0x92f660
        R.push(0x6); // 92f62e: push 6
        R.ecx = (R.add((R.ecx >>> 0), 0x30, 32)) | 0; // 92f630: add ecx, 0x30
        R.push(0x18); // 92f633: push 0x18
        R.push((R.ecx >>> 0)); // 92f635: push ecx
        R.call(0x945333, { n: 0, thisEcx: false, calleeClean: false }); // 92f636: call 0x945333
        R.push(0x92f660); // 92f63b: push 0x92f660
        R.push(0x5); // 92f640: push 5
        R.esi = (R.add((R.esi >>> 0), 0x116, 32)) | 0; // 92f642: add esi, 0x116
        R.push(0x18); // 92f648: push 0x18
        R.push((R.esi >>> 0)); // 92f64a: push esi
        R.call(0x945333, { n: 8, thisEcx: false, calleeClean: false }); // 92f64b: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 92f650: add esp, 0x20
        R.edi = (R.pop()) | 0; // 92f653: pop edi
        R.ebp = (R.pop()) | 0; // 92f654: pop ebp
        pc = 0x92f655; continue;
      case 0x92f655:
        R.esi = (R.pop()) | 0; // 92f655: pop esi
        R.ebx = (R.pop()) | 0; // 92f656: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 92f657: add esp, 0x21c
        return R.ret(0); // 92f65d: ret 
      default: throw new Error(`f_92f230: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
