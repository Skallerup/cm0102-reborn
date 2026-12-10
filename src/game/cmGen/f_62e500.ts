// 0x62e500 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 600a50=5, 62d250=8tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_62e6cc_1u = [0x0, 0x1, 0x1, 0x2, 0x2, 0x2, 0x0, 0x1, 0x2, 0x1, 0x2, 0x2, 0x0, 0x2, 0x1, 0x1, 0x1, 0x1, 0x2, 0x0, 0x1, 0x2, 0x2, 0x2, 0x0, 0x1, 0x1, 0x2, 0x2, 0x2, 0x0, 0x2, 0x2, 0x1, 0x1, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x1, 0x90, 0x90, 0x90, 0x81, 0xec, 0x0, 0x2, 0x0, 0x0, 0x53, 0x8b, 0x9c, 0x24, 0x8, 0x2, 0x0, 0x0, 0x57, 0x8b, 0xf9, 0x85, 0xdb, 0x75, 0x67, 0x8d, 0x44, 0x24, 0x8, 0x8d, 0x8c, 0x24, 0x8, 0x1, 0x0, 0x0, 0x50, 0x51, 0x53, 0x53, 0x68, 0x28, 0x7f, 0x9e, 0x0, 0xe8, 0xd1, 0x65, 0x31, 0x0, 0x83, 0xc4, 0x14, 0x8d, 0x54, 0x24, 0x8, 0x8d, 0x84, 0x24, 0x8, 0x1, 0x0, 0x0, 0x68, 0x87, 0xc, 0x0, 0x0, 0x52, 0x50, 0xe8, 0xe8, 0xe9, 0x2d, 0x0, 0x50, 0x68, 0xe8, 0x70, 0x98, 0x0, 0x68, 0xd0, 0x24, 0xae, 0x0, 0xe8, 0x47, 0x65, 0x31, 0x0, 0x53, 0x68, 0xd0, 0x24, 0xae, 0x0, 0x68, 0xe0, 0x70, 0x98, 0x0, 0xe8, 0x28, 0x9b, 0xfb, 0xff, 0x83, 0xc4, 0x24, 0x89, 0x1d, 0x34, 0x7a, 0xb6, 0x0, 0x5f, 0x5b, 0x81, 0xc4, 0x0, 0x2, 0x0, 0x0, 0xc2, 0x8, 0x0, 0x8b, 0x3, 0x8b, 0xd, 0x64, 0x23, 0xae, 0x0, 0x3b, 0xc1, 0xf, 0x8d, 0x85, 0x0, 0x0, 0x0, 0x8b, 0x17, 0x8b, 0xc8, 0xc1, 0xe1, 0x5, 0x2b, 0xc8, 0x8b, 0x44, 0x11, 0xe, 0x3, 0xca, 0x83, 0xf8, 0xff, 0x74, 0x71, 0x8b, 0x57, 0x4, 0x56, 0x8d, 0x34, 0x40, 0xc1, 0xe6, 0x4, 0x3, 0xf2, 0x80, 0x3e, 0x51, 0x74, 0x11, 0x8d, 0x41, 0x18, 0x56, 0x83, 0xc1, 0x14, 0x50, 0x51, 0x8b, 0x4f, 0xc, 0xe8, 0x7e, 0xfb, 0xf5, 0xff, 0x8b, 0x84, 0x24, 0x14, 0x2, 0x0, 0x0, 0x85, 0xc0, 0x74];

export function f_62e500(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62e500;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x62e500:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 62e500: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 62e503: push ebx
        R.push((R.ebp >>> 0)); // 62e504: push ebp
        R.push((R.esi >>> 0)); // 62e505: push esi
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 62e506: mov esi, dword ptr [esp + 0x20]
        R.ebp = ((R.ecx >>> 0)) | 0; // 62e50a: mov ebp, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 62e50c: xor ebx, ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62e50e: mov al, byte ptr [esi + 0x12]
        R.push((R.edi >>> 0)); // 62e511: push edi
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 62e512: cmp al, 0xff
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 62e514: mov dword ptr [esp + 0x1c], ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 62e518: mov dword ptr [esp + 0x18], ebx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 62e51c: mov byte ptr [esp + 0x13], bl
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 62e520: mov dword ptr [esp + 0x14], ebx
        if (!R.zf) { pc = 0x62e6b3; continue; } // 62e524: jne 0x62e6b3
        pc = 0x62e52a; continue;
      case 0x62e52a:
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 62e52a: mov edi, dword ptr [esp + 0x28]
        R.eax = (((R.m.u8(((R.edi) | 0) >>> 0)) << 24 >> 24)) | 0; // 62e52e: movsx eax, byte ptr [edi]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 62e531: lea ecx, [eax + eax*2]
        R.sub(R.m.u32(((R.eax + R.ecx * 4 + 0x9e7ae0) | 0) >>> 0), (R.ebx >>> 0), 32); // 62e534: cmp dword ptr [eax + ecx*4 + 0x9e7ae0], ebx
        if (R.zf) { pc = 0x62e6b3; continue; } // 62e53b: je 0x62e6b3
        pc = 0x62e541; continue;
      case 0x62e541:
        R.push(0x14); // 62e541: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62e543: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62e548: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62e54b: test eax, eax
        if (!R.zf) { pc = 0x62e6b3; continue; } // 62e54d: jne 0x62e6b3
        pc = 0x62e553; continue;
      case 0x62e553:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62e553: mov dl, byte ptr [edi]
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 62e555: mov byte ptr [esi + 0x13], al
        R.m.w8(((R.esi + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 62e558: mov byte ptr [esi + 0x12], dl
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62e55b: mov eax, dword ptr [0xae2364]
        R.edi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 62e560: mov edi, dword ptr [ebp]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 62e563: cmp eax, ebx
        if (R.cLE) { pc = 0x62e6b3; continue; } // 62e565: jle 0x62e6b3
        pc = 0x62e56b; continue;
      case 0x62e56b:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 62e56b: xor ebp, ebp
        pc = 0x62e56d; continue;
      case 0x62e56d:
        R.sub(R.m.u8(((R.edi + 0x12) | 0) >>> 0), 0xff, 8); // 62e56d: cmp byte ptr [edi + 0x12], 0xff
        if (R.zf) { pc = 0x62e5bd; continue; } // 62e571: je 0x62e5bd
        pc = 0x62e573; continue;
      case 0x62e573:
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 62e573: mov eax, dword ptr [0xae23bc]
        R.push(0x65); // 62e578: push 0x65
        R.esi = (((R.eax + R.ebp) | 0)) | 0; // 62e57a: lea esi, [eax + ebp]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62e57d: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 62e582: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62e584: mov al, byte ptr [edi + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((0xfb) & 0xff) << 0)) | 0; // 62e587: mov dl, 0xfb
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62e589: add esp, 4
        { const p = ((R.eax << 24) >> 24) * ((((R.edx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 62e58c: imul dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 62e58e: add cl, al
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 62e590: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62e593: test eax, eax
        if (!R.zf) { pc = 0x62e59b; continue; } // 62e595: jne 0x62e59b
        pc = 0x62e597; continue;
      case 0x62e597:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x64) & 0xff) << 0)) | 0; // 62e597: mov cl, 0x64
        pc = 0x62e59e; continue; // 62e599: jmp 0x62e59e
      case 0x62e59b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x2d) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 62e59b: sub cl, byte ptr [eax + 0x2d]
        pc = 0x62e59e; continue;
      case 0x62e59e:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esp + 0x13) | 0) >>> 0), 8); // 62e59e: cmp cl, byte ptr [esp + 0x13]
        if (R.cLE) { pc = 0x62e5b2; continue; } // 62e5a2: jle 0x62e5b2
        pc = 0x62e5a4; continue;
      case 0x62e5a4:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 62e5a4: mov byte ptr [esp + 0x13], cl
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 62e5a8: mov dword ptr [esp + 0x18], edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 62e5ac: mov dword ptr [esp + 0x14], esi
        pc = 0x62e5b6; continue; // 62e5b0: jmp 0x62e5b6
      case 0x62e5b2:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 62e5b2: mov esi, dword ptr [esp + 0x14]
        pc = 0x62e5b6; continue;
      case 0x62e5b6:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0x5f, 8); // 62e5b6: cmp byte ptr [esp + 0x13], 0x5f
        if (!R.cL) { pc = 0x62e5d1; continue; } // 62e5bb: jge 0x62e5d1
        pc = 0x62e5bd; continue;
      case 0x62e5bd:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62e5bd: mov eax, dword ptr [0xae2364]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 62e5c2: inc ebx
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 62e5c3: add ebp, 0x6e
        R.edi = (R.add((R.edi >>> 0), 0x1f, 32)) | 0; // 62e5c6: add edi, 0x1f
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 62e5c9: cmp ebx, eax
        if (R.cL) { pc = 0x62e56d; continue; } // 62e5cb: jl 0x62e56d
        pc = 0x62e5cd; continue;
      case 0x62e5cd:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 62e5cd: mov esi, dword ptr [esp + 0x14]
        pc = 0x62e5d1; continue;
      case 0x62e5d1:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 62e5d1: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62e5d5: test eax, eax
        if (R.zf) { pc = 0x62e6b3; continue; } // 62e5d7: je 0x62e6b3
        pc = 0x62e5dd; continue;
      case 0x62e5dd:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 62e5dd: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62e5e0: test eax, eax
        if (R.zf) { pc = 0x62e6a7; continue; } // 62e5e2: je 0x62e6a7
        pc = 0x62e5e8; continue;
      case 0x62e5e8:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 62e5e8: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62e5eb: test eax, eax
        if (R.zf) { pc = 0x62e6a7; continue; } // 62e5ed: je 0x62e6a7
        pc = 0x62e5f3; continue;
      case 0x62e5f3:
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x109a, 16); // 62e5f3: cmp word ptr [eax + 0x80], 0x109a
        if (R.cLE) { pc = 0x62e6a7; continue; } // 62e5fc: jle 0x62e6a7
        pc = 0x62e602; continue;
      case 0x62e602:
        R.push(0x0); // 62e602: push 0
        R.push(0x0); // 62e604: push 0
        R.push(0x1); // 62e606: push 1
        R.push(0x0); // 62e608: push 0
        R.push((R.eax >>> 0)); // 62e60a: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 62e60b: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 62e610: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62e613: test eax, eax
        if (!R.zf) { pc = 0x62e6a7; continue; } // 62e615: jne 0x62e6a7
        pc = 0x62e61b; continue;
      case 0x62e61b:
        R.push(0x3); // 62e61b: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62e61d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62e622: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62e625: test eax, eax
        if (!R.zf) { pc = 0x62e6a7; continue; } // 62e627: jne 0x62e6a7
        pc = 0x62e629; continue;
      case 0x62e629:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 62e629: test esi, esi
        if (R.zf) { pc = 0x62e6a7; continue; } // 62e62b: je 0x62e6a7
        pc = 0x62e62d; continue;
      case 0x62e62d:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62e62d: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62e62f: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 62e635: cmp eax, ecx
        if (!R.cL) { pc = 0x62e653; continue; } // 62e637: jge 0x62e653
        pc = 0x62e639; continue;
      case 0x62e639:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 62e639: mov ecx, dword ptr [esi + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 62e63c: test ecx, ecx
        if (R.zf) { pc = 0x62e653; continue; } // 62e63e: je 0x62e653
        pc = 0x62e640; continue;
      case 0x62e640:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 62e640: mov edx, dword ptr [esp + 0x1c]
        R.ecx = ((R.eax >>> 0)) | 0; // 62e644: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62e646: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62e649: sub ecx, eax
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 62e64b: mov eax, dword ptr [edx]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62e64d: mov al, byte ptr [ecx + eax + 0x12]
        pc = 0x62e655; continue; // 62e651: jmp 0x62e655
      case 0x62e653:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 62e653: or al, 0xff
        pc = 0x62e655; continue;
      case 0x62e655:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62e655: movsx eax, al
        R.eax = (R.add((R.eax >>> 0), 0xfffffff5, 32)) | 0; // 62e658: add eax, -0xb
        R.sub((R.eax >>> 0), 0x30, 32); // 62e65b: cmp eax, 0x30
        if (!R.cBE) { pc = 0x62e67d; continue; } // 62e65e: ja 0x62e67d
        pc = 0x62e660; continue;
      case 0x62e660:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 62e660: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_62e6cc_1u, 0x62e6cc, 1, ((R.eax + 0x62e6cc) | 0))) & 0xff) << 0)) | 0; // 62e662: mov cl, byte ptr [eax + 0x62e6cc]
        pc = [0x62e66f, 0x62e676, 0x62e67d][R.ecx >>> 0]; continue; // 62e668: jmp dword ptr [ecx*4 + 0x62e6c0]
      case 0x62e66f:
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, 0x4e); // 62e66f: mov byte ptr [esp + 0x24], 0x4e
        pc = 0x62e682; continue; // 62e674: jmp 0x62e682
      case 0x62e676:
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, 0x4f); // 62e676: mov byte ptr [esp + 0x24], 0x4f
        pc = 0x62e682; continue; // 62e67b: jmp 0x62e682
      case 0x62e67d:
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, 0x4d); // 62e67d: mov byte ptr [esp + 0x24], 0x4d
        pc = 0x62e682; continue;
      case 0x62e682:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 62e682: mov edx, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 62e686: mov ecx, dword ptr [esp + 0x1c]
        R.push(0x0); // 62e68a: push 0
        R.push(0x0); // 62e68c: push 0
        R.push(0xffffffff); // 62e68e: push -1
        R.push(0x1); // 62e690: push 1
        R.push(0x0); // 62e692: push 0
        R.push((R.esi >>> 0)); // 62e694: push esi
        R.push(0x0); // 62e695: push 0
        R.push((R.edx >>> 0)); // 62e697: push edx
        R.call(0x62d250, { n: 8, thisEcx: true, calleeClean: true }); // 62e698: call 0x62d250
        R.edi = (R.pop()) | 0; // 62e69d: pop edi
        R.esi = (R.pop()) | 0; // 62e69e: pop esi
        R.ebp = (R.pop()) | 0; // 62e69f: pop ebp
        R.ebx = (R.pop()) | 0; // 62e6a0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 62e6a1: add esp, 0x10
        return R.ret(2); // 62e6a4: ret 8
      case 0x62e6a7:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 62e6a7: mov eax, dword ptr [esp + 0x18]
        R.m.w8(((R.eax + 0x12) | 0) >>> 0, 0xff); // 62e6ab: mov byte ptr [eax + 0x12], 0xff
        R.m.w8(((R.eax + 0x13) | 0) >>> 0, 0x0); // 62e6af: mov byte ptr [eax + 0x13], 0
        pc = 0x62e6b3; continue;
      case 0x62e6b3:
        R.edi = (R.pop()) | 0; // 62e6b3: pop edi
        R.esi = (R.pop()) | 0; // 62e6b4: pop esi
        R.ebp = (R.pop()) | 0; // 62e6b5: pop ebp
        R.ebx = (R.pop()) | 0; // 62e6b6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 62e6b7: add esp, 0x10
        return R.ret(2); // 62e6ba: ret 8
      default: throw new Error(`f_62e500: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
