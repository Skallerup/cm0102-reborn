// 0x68f130 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 53b900=1, 53ca90=1, 5409b0=1, 540a50=3, 544820=1, 549f70=4tc, 600a50=5, 69ba50=2tc, 6a3770=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68f130(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68f130;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x68f130:
        R.push((R.ebp >>> 0)); // 68f130: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 68f131: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 68f133: and esp, 0xfffffff8
        R.esp = (R.sub((R.esp >>> 0), 0x48, 32)) | 0; // 68f136: sub esp, 0x48
        R.push((R.ebx >>> 0)); // 68f139: push ebx
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 68f13a: mov eax, dword ptr [0xae23bc]
        R.push((R.ebp >>> 0)); // 68f13f: push ebp
        R.push((R.esi >>> 0)); // 68f140: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 68f141: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 68f143: xor ebx, ebx
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 68f145: mov ecx, dword ptr [0xae2364]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 68f14b: xor ebp, ebp
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 68f14d: cmp ecx, ebx
        R.push((R.edi >>> 0)); // 68f14f: push edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 68f150: mov dword ptr [esp + 0x20], ebx
        if (R.cLE) { pc = 0x68f1bb; continue; } // 68f154: jle 0x68f1bb
        pc = 0x68f156; continue;
      case 0x68f156:
        R.edi = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 68f156: mov edi, dword ptr [eax + 0x24]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 68f159: cmp edi, ebx
        if (R.zf) { pc = 0x68f1ad; continue; } // 68f15b: je 0x68f1ad
        pc = 0x68f15d; continue;
      case 0x68f15d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f15d: mov dl, byte ptr [eax + 0x28]
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 68f160: movsx ecx, dl
        R.ecx = (R.sub((R.ecx >>> 0), 0x5, 32)) | 0; // 68f163: sub ecx, 5
        if (R.zf) { pc = 0x68f1a7; continue; } // 68f166: je 0x68f1a7
        pc = 0x68f168; continue;
      case 0x68f168:
        R.ecx = (R.sub((R.ecx >>> 0), 0x6, 32)) | 0; // 68f168: sub ecx, 6
        if (R.zf) { pc = 0x68f1ad; continue; } // 68f16b: je 0x68f1ad
        pc = 0x68f16d; continue;
      case 0x68f16d:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 68f16d: dec ecx
        if (R.zf) { pc = 0x68f1a7; continue; } // 68f16e: je 0x68f1a7
        pc = 0x68f170; continue;
      case 0x68f170:
        R.sub(((R.edx >>> 0) & 0xff), 0xf, 8); // 68f170: cmp dl, 0xf
        if (R.zf) { pc = 0x68f17a; continue; } // 68f173: je 0x68f17a
        pc = 0x68f175; continue;
      case 0x68f175:
        R.sub(((R.edx >>> 0) & 0xff), 0xd, 8); // 68f175: cmp dl, 0xd
        if (!R.zf) { pc = 0x68f189; continue; } // 68f178: jne 0x68f189
        pc = 0x68f17a; continue;
      case 0x68f17a:
        R.sub(R.m.u32(((R.eax + 0x61) | 0) >>> 0), (R.ebx >>> 0), 32); // 68f17a: cmp dword ptr [eax + 0x61], ebx
        if (R.zf) { pc = 0x68f185; continue; } // 68f17d: je 0x68f185
        pc = 0x68f17f; continue;
      case 0x68f17f:
        R.m.w8(((R.eax + 0x28) | 0) >>> 0, 0xb); // 68f17f: mov byte ptr [eax + 0x28], 0xb
        pc = 0x68f18c; continue; // 68f183: jmp 0x68f18c
      case 0x68f185:
        R.m.w8(((R.eax + 0x28) | 0) >>> 0, 0x8); // 68f185: mov byte ptr [eax + 0x28], 8
        pc = 0x68f189; continue;
      case 0x68f189:
        R.m.w32(((R.eax + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 68f189: mov dword ptr [eax + 0x24], ebx
        pc = 0x68f18c; continue;
      case 0x68f18c:
        R.sub(R.m.u32(((R.eax + 0x39) | 0) >>> 0), (R.ebx >>> 0), 32); // 68f18c: cmp dword ptr [eax + 0x39], ebx
        if (!R.zf) { pc = 0x68f19c; continue; } // 68f18f: jne 0x68f19c
        pc = 0x68f191; continue;
      case 0x68f191:
        R.sub(R.m.u8(((R.eax + 0x3d) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 68f191: cmp byte ptr [eax + 0x3d], bl
        if (!R.zf) { pc = 0x68f19c; continue; } // 68f194: jne 0x68f19c
        pc = 0x68f196; continue;
      case 0x68f196:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f196: mov cl, byte ptr [eax + 0x28]
        R.m.w8(((R.eax + 0x3d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 68f199: mov byte ptr [eax + 0x3d], cl
        pc = 0x68f19c; continue;
      case 0x68f19c:
        R.sub(R.m.u8(((R.eax + 0x28) | 0) >>> 0), 0xb, 8); // 68f19c: cmp byte ptr [eax + 0x28], 0xb
        if (R.zf) { pc = 0x68f1ad; continue; } // 68f1a0: je 0x68f1ad
        pc = 0x68f1a2; continue;
      case 0x68f1a2:
        R.m.w8(((R.eax + 0x28) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 68f1a2: mov byte ptr [eax + 0x28], bl
        pc = 0x68f1ad; continue; // 68f1a5: jmp 0x68f1ad
      case 0x68f1a7:
        R.m.w32(((R.edi + 0xcf) | 0) >>> 0, (R.eax >>> 0)); // 68f1a7: mov dword ptr [edi + 0xcf], eax
        pc = 0x68f1ad; continue;
      case 0x68f1ad:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 68f1ad: mov ecx, dword ptr [0xae2364]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 68f1b3: inc ebp
        R.eax = (R.add((R.eax >>> 0), 0x6e, 32)) | 0; // 68f1b4: add eax, 0x6e
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 68f1b7: cmp ebp, ecx
        if (R.cL) { pc = 0x68f156; continue; } // 68f1b9: jl 0x68f156
        pc = 0x68f1bb; continue;
      case 0x68f1bb:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 68f1bb: mov eax, dword ptr [0xae235c]
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 68f1c0: mov edi, dword ptr [0xae23b4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 68f1c6: cmp eax, ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 68f1c8: mov dword ptr [esp + 0x1c], edi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 68f1cc: mov dword ptr [esp + 0x24], ebx
        if (R.cLE) { pc = 0x68f9b8; continue; } // 68f1d0: jle 0x68f9b8
        pc = 0x68f1d6; continue;
      case 0x68f1d6:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 68f1d6: xor ebp, ebp
        pc = 0x68f1d8; continue;
      case 0x68f1d8:
        R.push((R.edi >>> 0)); // 68f1d8: push edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 68f1d9: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68f1de: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68f1e1: test eax, eax
        if (R.zf) { pc = 0x68f1f9; continue; } // 68f1e3: je 0x68f1f9
        pc = 0x68f1e5; continue;
      case 0x68f1e5:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 68f1e5: mov eax, dword ptr [edi + 0x53]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 68f1e8: cmp eax, ebx
        if (R.zf) { pc = 0x68f994; continue; } // 68f1ea: je 0x68f994
        pc = 0x68f1f0; continue;
      case 0x68f1f0:
        R.sub(R.m.u32(((R.eax + 0x71) | 0) >>> 0), (R.ebx >>> 0), 32); // 68f1f0: cmp dword ptr [eax + 0x71], ebx
        if (R.zf) { pc = 0x68f994; continue; } // 68f1f3: je 0x68f994
        pc = 0x68f1f9; continue;
      case 0x68f1f9:
        R.push((R.edi >>> 0)); // 68f1f9: push edi
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 68f1fa: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68f1ff: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68f202: test eax, eax
        if (R.zf) { pc = 0x68f2a1; continue; } // 68f204: je 0x68f2a1
        pc = 0x68f20a; continue;
      case 0x68f20a:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 68f20a: mov eax, dword ptr [edi + 0x53]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 68f20d: cmp eax, ebx
        if (R.zf) { pc = 0x68f242; continue; } // 68f20f: je 0x68f242
        pc = 0x68f211; continue;
      case 0x68f211:
        R.eax = (((R.m.u16(((R.eax + 0x8e) | 0) >>> 0)) << 16 >> 16)) | 0; // 68f211: movsx eax, word ptr [eax + 0x8e]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 68f218: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 68f21b: lea edx, [eax + eax*4]
        R.eax = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 68f21e: movsx eax, word ptr [edi + 0x80]
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 68f225: shl edx, 3
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 68f228: cmp eax, edx
        if (R.cLE) { pc = 0x68f242; continue; } // 68f22a: jle 0x68f242
        pc = 0x68f22c; continue;
      case 0x68f22c:
        R.ecx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 68f22c: mov ecx, dword ptr [edi + 0x53]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x8e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68f22f: mov dx, word ptr [ecx + 0x8e]
        { const p = BigInt(((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(200); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = ((R.edx & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 68f236: imul dx, dx, 0xc8
        R.m.w16(((R.edi + 0x80) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 68f23b: mov word ptr [edi + 0x80], dx
        pc = 0x68f242; continue;
      case 0x68f242:
        R.ecx = (((R.edi + 0xc3) | 0)) | 0; // 68f242: lea ecx, [edi + 0xc3]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68f248: xor eax, eax
        R.m.w32(((R.edi + 0xcf) | 0) >>> 0, (R.ebx >>> 0)); // 68f24a: mov dword ptr [edi + 0xcf], ebx
        R.m.w32(((R.edi + 0xbf) | 0) >>> 0, (R.ebx >>> 0)); // 68f250: mov dword ptr [edi + 0xbf], ebx
        R.m.w32(((R.edi + 0xd3) | 0) >>> 0, (R.ebx >>> 0)); // 68f256: mov dword ptr [edi + 0xd3], ebx
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 68f25c: mov dword ptr [ecx], eax
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 68f25e: xor edx, edx
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 68f260: mov dword ptr [ecx + 4], eax
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 68f263: mov dword ptr [ecx + 8], eax
        R.eax = (((R.edi + 0x19f) | 0)) | 0; // 68f266: lea eax, [edi + 0x19f]
        R.ecx = (0x7) | 0; // 68f26c: mov ecx, 7
        R.edi = (R.add((R.edi >>> 0), 0x1b3, 32)) | 0; // 68f271: add edi, 0x1b3
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 68f277: mov dword ptr [eax], edx
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 68f279: mov dword ptr [eax + 4], edx
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 68f27c: mov dword ptr [eax + 8], edx
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 68f27f: mov dword ptr [eax + 0xc], edx
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 68f282: mov dword ptr [eax + 0x10], edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 68f285: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68f289: xor eax, eax
        R.str('rep stosd'); // 68f28b: rep stosd dword ptr es:[edi], eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 68f28d: xor ecx, ecx
        R.edx = (R.add((R.edx >>> 0), 0x1cf, 32)) | 0; // 68f28f: add edx, 0x1cf
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 68f295: mov edi, dword ptr [esp + 0x1c]
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 68f299: mov dword ptr [edx], ecx
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 68f29b: mov dword ptr [edx + 4], ecx
        R.m.w32(((R.edx + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 68f29e: mov dword ptr [edx + 8], ecx
        pc = 0x68f2a1; continue;
      case 0x68f2a1:
        R.push(0xffffffff); // 68f2a1: push -1
        R.push(0x7b3); // 68f2a3: push 0x7b3
        R.push(0x6); // 68f2a8: push 6
        R.push(0x17); // 68f2aa: push 0x17
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 68f2ac: lea ecx, [esp + 0x40]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 68f2b0: call 0x549f70
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f2b5: mov ecx, dword ptr [esi]
        R.push((R.eax >>> 0)); // 68f2b7: push eax
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 68f2b8: lea eax, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 68f2bc: push eax
        R.ecx = (((R.ecx + R.ebp + 0x41) | 0)) | 0; // 68f2bd: lea ecx, [ecx + ebp + 0x41]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 68f2c1: call 0x417c10
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f2c6: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 68f2c8: lea ecx, [esp + 0x40]
        R.push(0xae2c90); // 68f2cc: push 0xae2c90
        R.push((R.ecx >>> 0)); // 68f2d1: push ecx
        R.m.w16(((R.edx + R.ebp + 0xe) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 68f2d2: mov word ptr [edx + ebp + 0xe], bx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f2d7: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + R.ebp + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 68f2d9: mov dword ptr [eax + ebp + 0x2c], ebx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f2dd: mov edx, dword ptr [esi]
        R.ecx = (((R.edx + R.ebp + 0x18) | 0)) | 0; // 68f2df: lea ecx, [edx + ebp + 0x18]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 68f2e3: call 0x417c10
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f2e8: mov eax, dword ptr [esi]
        R.push((R.edi >>> 0)); // 68f2ea: push edi
        R.m.w8(((R.eax + R.ebp) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 68f2eb: mov byte ptr [eax + ebp], bl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f2ee: mov edx, dword ptr [esi]
        R.eax = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 68f2f0: movsx eax, word ptr [edi + 0x80]
        R.ecx = ((R.eax >>> 0)) | 0; // 68f2f7: mov ecx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 68f2f9: imul ecx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 68f2fc: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 68f300: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.25; // 68f304: fmul qword ptr [0x9689e0]
        R.m.wf64(((R.edx + R.ebp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 68f30a: fstp qword ptr [edx + ebp + 0x30]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f30e: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + R.ebp + 0x38) | 0) >>> 0, (R.ebx >>> 0)); // 68f310: mov dword ptr [eax + ebp + 0x38], ebx
        R.m.w32(((R.eax + R.ebp + 0x3c) | 0) >>> 0, (R.ebx >>> 0)); // 68f314: mov dword ptr [eax + ebp + 0x3c], ebx
        R.call(0x53ca90, { n: 1, thisEcx: false, calleeClean: false }); // 68f318: call 0x53ca90
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68f31d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68f320: test eax, eax
        if (R.zf) { pc = 0x68f81b; continue; } // 68f322: je 0x68f81b
        pc = 0x68f328; continue;
      case 0x68f328:
        R.push(0xffffffff); // 68f328: push -1
        R.push(0x7b3); // 68f32a: push 0x7b3
        R.push(0x7); // 68f32f: push 7
        R.push(0x17); // 68f331: push 0x17
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 68f333: lea ecx, [esp + 0x58]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 68f337: call 0x549f70
        R.push((R.eax >>> 0)); // 68f33c: push eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 68f33d: mov eax, dword ptr [edi]
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 68f33f: lea ecx, [esp + 0x54]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 68f343: lea edx, [eax + eax*8]
        R.push((R.ecx >>> 0)); // 68f346: push ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f347: mov ecx, dword ptr [esi]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 68f349: lea eax, [eax + edx*8]
        R.ecx = (((R.eax + R.ecx + 0x20) | 0)) | 0; // 68f34c: lea ecx, [eax + ecx + 0x20]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 68f350: call 0x417c10
        R.push((R.edi >>> 0)); // 68f355: push edi
        R.call(0x53ca90, { n: 1, thisEcx: false, calleeClean: false }); // 68f356: call 0x53ca90
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 68f35b: mov ecx, dword ptr [eax + 0x69]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68f35e: add esp, 4
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 68f361: cmp ecx, ebx
        if (!R.zf) { pc = 0x68f38f; continue; } // 68f363: jne 0x68f38f
        pc = 0x68f365; continue;
      case 0x68f365:
        R.push((R.ebx >>> 0)); // 68f365: push ebx
        R.push((R.ebx >>> 0)); // 68f366: push ebx
        R.push(0x1); // 68f367: push 1
        R.push((R.ebx >>> 0)); // 68f369: push ebx
        R.push((R.edi >>> 0)); // 68f36a: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 68f36b: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68f370: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68f373: test eax, eax
        if (!R.zf) { pc = 0x68f38f; continue; } // 68f375: jne 0x68f38f
        pc = 0x68f377; continue;
      case 0x68f377:
        R.edx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 68f377: movsx edx, word ptr [edi + 0x80]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 68f37e: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 68f382: fild dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 68f386: fstp dword ptr [esp + 0x18]
        pc = 0x68f466; continue; // 68f38a: jmp 0x68f466
      case 0x68f38f:
        R.push((R.ebx >>> 0)); // 68f38f: push ebx
        R.push((R.ebx >>> 0)); // 68f390: push ebx
        R.push(0x1); // 68f391: push 1
        R.push((R.ebx >>> 0)); // 68f393: push ebx
        R.push((R.edi >>> 0)); // 68f394: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 68f395: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68f39a: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68f39d: test eax, eax
        if (R.zf) { pc = 0x68f3e7; continue; } // 68f39f: je 0x68f3e7
        pc = 0x68f3a1; continue;
      case 0x68f3a1:
        R.sub(R.m.u32(((R.edi + 0xcf) | 0) >>> 0), (R.ebx >>> 0), 32); // 68f3a1: cmp dword ptr [edi + 0xcf], ebx
        if (R.zf) { pc = 0x68f3da; continue; } // 68f3a7: je 0x68f3da
        pc = 0x68f3a9; continue;
      case 0x68f3a9:
        R.push((R.edi >>> 0)); // 68f3a9: push edi
        R.call(0x53ca90, { n: 1, thisEcx: false, calleeClean: false }); // 68f3aa: call 0x53ca90
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 68f3af: mov ecx, dword ptr [eax + 0x69]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68f3b2: add esp, 4
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 68f3b5: cmp ecx, ebx
        if (R.zf) { pc = 0x68f3da; continue; } // 68f3b7: je 0x68f3da
        pc = 0x68f3b9; continue;
      case 0x68f3b9:
        R.push((R.edi >>> 0)); // 68f3b9: push edi
        R.call(0x53ca90, { n: 1, thisEcx: false, calleeClean: false }); // 68f3ba: call 0x53ca90
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 68f3bf: mov eax, dword ptr [eax + 0x69]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68f3c2: add esp, 4
        R.ecx = (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 68f3c5: movsx ecx, word ptr [eax + 0xa]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 68f3c9: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 68f3cd: fild dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 68f3d1: fstp dword ptr [esp + 0x18]
        pc = 0x68f466; continue; // 68f3d5: jmp 0x68f466
      case 0x68f3da:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x458ca000); // 68f3da: mov dword ptr [esp + 0x18], 0x458ca000
        pc = 0x68f4cf; continue; // 68f3e2: jmp 0x68f4cf
      case 0x68f3e7:
        R.push((R.edi >>> 0)); // 68f3e7: push edi
        R.call(0x53ca90, { n: 0, thisEcx: false, calleeClean: false }); // 68f3e8: call 0x53ca90
        R.edx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 68f3ed: mov edx, dword ptr [eax + 0x69]
        R.push((R.edi >>> 0)); // 68f3f0: push edi
        R.ecx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 68f3f1: movsx ecx, word ptr [edi + 0x80]
        R.eax = (((R.m.u16(((R.edx + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 68f3f8: movsx eax, word ptr [edx + 0xa]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 68f3fc: mov dword ptr [esp + 0x20], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 68f400: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 68f404: fild dword ptr [esp + 0x20]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 68f408: fstp dword ptr [esp + 0x20]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 68f40c: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.75; // 68f410: fmul qword ptr [0x969040]
        R.m.wf64(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 68f416: fstp qword ptr [esp + 0x30]
        R.call(0x53ca90, { n: 2, thisEcx: false, calleeClean: false }); // 68f41a: call 0x53ca90
        R.edx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 68f41f: mov edx, dword ptr [eax + 0x69]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 68f422: add esp, 8
        R.eax = (((R.m.u16(((R.edx + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 68f425: movsx eax, word ptr [edx + 0xa]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 68f429: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 68f42d: fild dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f64(((R.esp + 0x28) | 0))); R.fpop(); // 68f431: fcomp qword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 68f435: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 68f437: test ah, 1
        if (R.zf) { pc = 0x68f466; continue; } // 68f43a: je 0x68f466
        pc = 0x68f43c; continue;
      case 0x68f43c:
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 68f43c: fld qword ptr [esp + 0x28]
        R.ftol(); // 68f440: call 0x945640
        R.edx = ((R.edx & 0xffff0000) | (((((R.eax >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 68f445: mov dx, ax
        R.push((R.edi >>> 0)); // 68f448: push edi
        R.m.w16(((R.esp + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 68f449: mov word ptr [esp + 0x18], dx
        R.call(0x53ca90, { n: 1, thisEcx: false, calleeClean: false }); // 68f44e: call 0x53ca90
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 68f453: mov ecx, dword ptr [eax + 0x69]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68f456: mov dx, word ptr [esp + 0x18]
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 68f45b: mov edi, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68f45f: add esp, 4
        R.m.w16(((R.ecx + 0xa) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 68f462: mov word ptr [ecx + 0xa], dx
        pc = 0x68f466; continue;
      case 0x68f466:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 68f466: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 68f46a: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 68f470: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 68f472: test ah, 0x40
        if (R.zf) { pc = 0x68f4a0; continue; } // 68f475: je 0x68f4a0
        pc = 0x68f477; continue;
      case 0x68f477:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68f477: mov ax, word ptr [edi + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 68f47e: cmp ax, bx
        if (R.zf) { pc = 0x68f496; continue; } // 68f481: je 0x68f496
        pc = 0x68f483; continue;
      case 0x68f483:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68f483: movsx eax, ax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 68f486: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 68f48a: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.75; // 68f48e: fmul qword ptr [0x969040]
        pc = 0x68f4cb; continue; // 68f494: jmp 0x68f4cb
      case 0x68f496:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x459c4000); // 68f496: mov dword ptr [esp + 0x18], 0x459c4000
        pc = 0x68f4cf; continue; // 68f49e: jmp 0x68f4cf
      case 0x68f4a0:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 68f4a0: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 500.0); R.fpop(); // 68f4a4: fcomp dword ptr [0x96d1a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 68f4aa: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 68f4ac: test ah, 1
        if (R.zf) { pc = 0x68f4cf; continue; } // 68f4af: je 0x68f4cf
        pc = 0x68f4b1; continue;
      case 0x68f4b1:
        R.push(0x3e8); // 68f4b1: push 0x3e8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 68f4b6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68f4bb: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x1f4, 32)) | 0; // 68f4be: add eax, 0x1f4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 68f4c3: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 68f4c7: fild dword ptr [esp + 0x1c]
        pc = 0x68f4cb; continue;
      case 0x68f4cb:
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 68f4cb: fstp dword ptr [esp + 0x18]
        pc = 0x68f4cf; continue;
      case 0x68f4cf:
        R.ecx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 68f4cf: movsx ecx, word ptr [edi + 0x80]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 68f4d6: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 68f4da: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.5; // 68f4de: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 2500.0; // 68f4e4: fadd qword ptr [0x9690b0]
        R.fcom(R.st[0], 0.0); // 68f4ea: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 68f4f0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 68f4f2: test ah, 0x40
        if (R.zf) { pc = 0x68f505; continue; } // 68f4f5: je 0x68f505
        pc = 0x68f4f7; continue;
      case 0x68f4f7:
        R.fpop(); // 68f4f7: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 68f4f9: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.5; // 68f4fd: fmul qword ptr [0x968940]
        pc = 0x68f52e; continue; // 68f503: jmp 0x68f52e
      case 0x68f505:
        R.fcom(R.st[0], 500.0); // 68f505: fcom qword ptr [0x968878]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 68f50b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 68f50d: test ah, 1
        if (R.zf) { pc = 0x68f52e; continue; } // 68f510: je 0x68f52e
        pc = 0x68f512; continue;
      case 0x68f512:
        R.push(0x2ee); // 68f512: push 0x2ee
        R.fpop(); // 68f517: fstp st(0)
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 68f519: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68f51e: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0xfa, 32)) | 0; // 68f521: add eax, 0xfa
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 68f526: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 68f52a: fild dword ptr [esp + 0x1c]
        pc = 0x68f52e; continue;
      case 0x68f52e:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 68f52e: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] / R.st[1]; // 68f532: fdiv st(1)
        R.push(0x1f4); // 68f534: push 0x1f4
        R.st[0] = R.st[0] * 7500.0; // 68f539: fmul dword ptr [0x96d1a4]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 68f53f: fstp dword ptr [esp + 0x18]
        R.fpop(); // 68f543: fstp st(0)
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 68f545: call 0x90cfc0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 68f54a: mov dword ptr [esp + 0x20], eax
        R.push(0x1f4); // 68f54e: push 0x1f4
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 68f553: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x1c) | 0)); // 68f557: fadd dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 68f55b: fstp dword ptr [esp + 0x30]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 68f55f: call 0x90cfc0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 68f564: mov dword ptr [esp + 0x24], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 68f568: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 68f56b: fild dword ptr [esp + 0x1c]
        R.st[0] = R.f32(((R.esp + 0x28) | 0)) - R.st[0]; // 68f56f: fsubr dword ptr [esp + 0x28]
        R.ftol(); // 68f573: call 0x945640
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f578: mov edx, dword ptr [esi]
        R.m.w16(((R.edx + R.ebp + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68f57a: mov word ptr [edx + ebp + 6], ax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f57f: mov eax, dword ptr [esi]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.ebp + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68f581: mov ax, word ptr [eax + ebp + 6]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1676, 16); // 68f586: cmp ax, 0x1676
        if (!R.cL) { pc = 0x68f5a7; continue; } // 68f58a: jge 0x68f5a7
        pc = 0x68f58c; continue;
      case 0x68f58c:
        R.push(0x2ee); // 68f58c: push 0x2ee
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 68f591: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f596: mov ecx, dword ptr [esi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68f598: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x1676, 32)) | 0; // 68f59b: add eax, 0x1676
        R.m.w16(((R.ecx + R.ebp + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68f5a0: mov word ptr [ecx + ebp + 6], ax
        pc = 0x68f5c8; continue; // 68f5a5: jmp 0x68f5c8
      case 0x68f5a7:
        R.sub(((R.eax >>> 0) & 0xffff), 0x251c, 16); // 68f5a7: cmp ax, 0x251c
        if (R.cLE) { pc = 0x68f5c8; continue; } // 68f5ab: jle 0x68f5c8
        pc = 0x68f5ad; continue;
      case 0x68f5ad:
        R.push(0x1f4); // 68f5ad: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 68f5b2: call 0x90cfc0
        R.edx = (0x2710) | 0; // 68f5b7: mov edx, 0x2710
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68f5bc: add esp, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 68f5bf: sub edx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f5c1: mov eax, dword ptr [esi]
        R.m.w16(((R.eax + R.ebp + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 68f5c3: mov word ptr [eax + ebp + 6], dx
        pc = 0x68f5c8; continue;
      case 0x68f5c8:
        R.push(0x1f4); // 68f5c8: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 68f5cd: call 0x90cfc0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 68f5d2: mov dword ptr [esp + 0x2c], eax
        R.push(0x1f4); // 68f5d6: push 0x1f4
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 68f5db: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x1c) | 0)); // 68f5df: fadd dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 68f5e3: fstp dword ptr [esp + 0x24]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 68f5e7: call 0x90cfc0
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 68f5ec: mov dword ptr [esp + 0x30], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 68f5f0: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 68f5f3: fild dword ptr [esp + 0x28]
        R.st[0] = R.f32(((R.esp + 0x1c) | 0)) - R.st[0]; // 68f5f7: fsubr dword ptr [esp + 0x1c]
        R.ftol(); // 68f5fb: call 0x945640
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f600: mov ecx, dword ptr [esi]
        R.m.w16(((R.ecx + R.ebp + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68f602: mov word ptr [ecx + ebp + 8], ax
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f607: mov edx, dword ptr [esi]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.ebp + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68f609: mov ax, word ptr [edx + ebp + 8]
        R.ecx = (((R.edx + R.ebp + 0x8) | 0)) | 0; // 68f60e: lea ecx, [edx + ebp + 8]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1676, 16); // 68f612: cmp ax, 0x1676
        if (!R.cL) { pc = 0x68f633; continue; } // 68f616: jge 0x68f633
        pc = 0x68f618; continue;
      case 0x68f618:
        R.push(0x1f4); // 68f618: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 68f61d: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f622: mov ecx, dword ptr [esi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68f624: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x1676, 32)) | 0; // 68f627: add eax, 0x1676
        R.m.w16(((R.ecx + R.ebp + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68f62c: mov word ptr [ecx + ebp + 8], ax
        pc = 0x68f63e; continue; // 68f631: jmp 0x68f63e
      case 0x68f633:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 68f633: cmp ax, 0x2710
        if (R.cLE) { pc = 0x68f63e; continue; } // 68f637: jle 0x68f63e
        pc = 0x68f639; continue;
      case 0x68f639:
        R.m.w16(((R.ecx) | 0) >>> 0, 0x2710); // 68f639: mov word ptr [ecx], 0x2710
        pc = 0x68f63e; continue;
      case 0x68f63e:
        R.push(0x6d6); // 68f63e: push 0x6d6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 68f643: call 0x90cfc0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 68f648: mov dword ptr [esp + 0x2c], eax
        R.push(0x1f4); // 68f64c: push 0x1f4
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 68f651: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x1c) | 0)); // 68f655: fadd dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 68f659: fstp dword ptr [esp + 0x24]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 68f65d: call 0x90cfc0
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 68f662: mov dword ptr [esp + 0x30], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 68f666: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 68f669: fild dword ptr [esp + 0x28]
        R.st[0] = R.f32(((R.esp + 0x1c) | 0)) - R.st[0]; // 68f66d: fsubr dword ptr [esp + 0x1c]
        R.ftol(); // 68f671: call 0x945640
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f676: mov edx, dword ptr [esi]
        R.m.w16(((R.edx + R.ebp + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68f678: mov word ptr [edx + ebp + 0xa], ax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f67d: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.ebp + 0xa) | 0)) | 0; // 68f67f: lea ecx, [eax + ebp + 0xa]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.ebp + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68f683: mov ax, word ptr [eax + ebp + 0xa]
        R.sub(((R.eax >>> 0) & 0xffff), 0x157c, 16); // 68f688: cmp ax, 0x157c
        if (!R.cL) { pc = 0x68f6a9; continue; } // 68f68c: jge 0x68f6a9
        pc = 0x68f68e; continue;
      case 0x68f68e:
        R.push(0xfa); // 68f68e: push 0xfa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 68f693: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f698: mov ecx, dword ptr [esi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68f69a: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x157c, 32)) | 0; // 68f69d: add eax, 0x157c
        R.m.w16(((R.ecx + R.ebp + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68f6a2: mov word ptr [ecx + ebp + 0xa], ax
        pc = 0x68f6b4; continue; // 68f6a7: jmp 0x68f6b4
      case 0x68f6a9:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 68f6a9: cmp ax, 0x2710
        if (R.cLE) { pc = 0x68f6b4; continue; } // 68f6ad: jle 0x68f6b4
        pc = 0x68f6af; continue;
      case 0x68f6af:
        R.m.w16(((R.ecx) | 0) >>> 0, 0x2710); // 68f6af: mov word ptr [ecx], 0x2710
        pc = 0x68f6b4; continue;
      case 0x68f6b4:
        R.push(0x9c4); // 68f6b4: push 0x9c4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 68f6b9: call 0x90cfc0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 68f6be: mov dword ptr [esp + 0x2c], eax
        R.push(0x1f4); // 68f6c2: push 0x1f4
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 68f6c7: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x1c) | 0)); // 68f6cb: fadd dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 68f6cf: fstp dword ptr [esp + 0x24]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 68f6d3: call 0x90cfc0
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 68f6d8: mov dword ptr [esp + 0x30], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 68f6dc: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 68f6df: fild dword ptr [esp + 0x28]
        R.st[0] = R.f32(((R.esp + 0x1c) | 0)) - R.st[0]; // 68f6e3: fsubr dword ptr [esp + 0x1c]
        R.ftol(); // 68f6e7: call 0x945640
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f6ec: mov edx, dword ptr [esi]
        R.m.w16(((R.edx + R.ebp + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68f6ee: mov word ptr [edx + ebp + 0xc], ax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f6f3: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.ebp + 0xc) | 0)) | 0; // 68f6f5: lea ecx, [eax + ebp + 0xc]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.ebp + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68f6f9: mov ax, word ptr [eax + ebp + 0xc]
        R.sub(((R.eax >>> 0) & 0xffff), 0x157c, 16); // 68f6fe: cmp ax, 0x157c
        if (!R.cL) { pc = 0x68f71f; continue; } // 68f702: jge 0x68f71f
        pc = 0x68f704; continue;
      case 0x68f704:
        R.push(0xfa); // 68f704: push 0xfa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 68f709: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f70e: mov ecx, dword ptr [esi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68f710: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x157c, 32)) | 0; // 68f713: add eax, 0x157c
        R.m.w16(((R.ecx + R.ebp + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68f718: mov word ptr [ecx + ebp + 0xc], ax
        pc = 0x68f72a; continue; // 68f71d: jmp 0x68f72a
      case 0x68f71f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 68f71f: cmp ax, 0x2710
        if (R.cLE) { pc = 0x68f72a; continue; } // 68f723: jle 0x68f72a
        pc = 0x68f725; continue;
      case 0x68f725:
        R.m.w16(((R.ecx) | 0) >>> 0, 0x2710); // 68f725: mov word ptr [ecx], 0x2710
        pc = 0x68f72a; continue;
      case 0x68f72a:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f72a: mov edx, dword ptr [esi]
        R.push(0x1); // 68f72c: push 1
        R.push((R.edi >>> 0)); // 68f72e: push edi
        R.m.w16(((R.edx + R.ebp + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 68f72f: mov word ptr [edx + ebp + 0x10], bx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f734: mov eax, dword ptr [esi]
        R.m.w16(((R.eax + R.ebp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 68f736: mov word ptr [eax + ebp + 0x12], bx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f73b: mov ecx, dword ptr [esi]
        R.m.w16(((R.ecx + R.ebp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 68f73d: mov word ptr [ecx + ebp + 0x14], bx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f742: mov edx, dword ptr [esi]
        R.m.w16(((R.edx + R.ebp + 0x16) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 68f744: mov word ptr [edx + ebp + 0x16], bx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f749: mov eax, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.ebp + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f74b: mov cl, byte ptr [eax + ebp + 2]
        R.eax = (((R.eax + R.ebp + 0x2) | 0)) | 0; // 68f74f: lea eax, [eax + ebp + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 68f753: and cl, 0xfe
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 68f756: mov byte ptr [eax], cl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f758: mov ecx, dword ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.ebp + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f75a: mov dl, byte ptr [ecx + ebp + 2]
        R.eax = (((R.ecx + R.ebp + 0x2) | 0)) | 0; // 68f75e: lea eax, [ecx + ebp + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xfd, 8)) & 0xff) << 0)) | 0; // 68f762: and dl, 0xfd
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68f765: mov byte ptr [eax], dl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f767: mov edx, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.ebp + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f769: mov cl, byte ptr [edx + ebp + 2]
        R.eax = (((R.edx + R.ebp + 0x2) | 0)) | 0; // 68f76d: lea eax, [edx + ebp + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xfb, 8)) & 0xff) << 0)) | 0; // 68f771: and cl, 0xfb
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 68f774: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f776: mov eax, dword ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ebp + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f778: mov dl, byte ptr [eax + ebp + 2]
        R.eax = (((R.eax + R.ebp + 0x2) | 0)) | 0; // 68f77c: lea eax, [eax + ebp + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf7, 8)) & 0xff) << 0)) | 0; // 68f780: and dl, 0xf7
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68f783: mov byte ptr [eax], dl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f785: mov ecx, dword ptr [esi]
        R.eax = (((R.ecx + R.ebp + 0x2) | 0)) | 0; // 68f787: lea eax, [ecx + ebp + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.ebp + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f78b: mov cl, byte ptr [ecx + ebp + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xef, 8)) & 0xff) << 0)) | 0; // 68f78f: and cl, 0xef
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 68f792: mov byte ptr [eax], cl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f794: mov edx, dword ptr [esi]
        R.m.w8(((R.edx + R.ebp + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 68f796: mov byte ptr [edx + ebp + 4], bl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f79a: mov eax, dword ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ebp + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f79c: mov dl, byte ptr [eax + ebp + 3]
        R.eax = (((R.eax + R.ebp + 0x3) | 0)) | 0; // 68f7a0: lea eax, [eax + ebp + 3]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xe1, 8)) & 0xff) << 0)) | 0; // 68f7a4: and dl, 0xe1
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68f7a7: mov byte ptr [eax], dl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f7a9: mov ecx, dword ptr [esi]
        R.eax = (((R.ecx + R.ebp + 0x2) | 0)) | 0; // 68f7ab: lea eax, [ecx + ebp + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.ebp + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f7af: mov cl, byte ptr [ecx + ebp + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xdf, 8)) & 0xff) << 0)) | 0; // 68f7b3: and cl, 0xdf
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 68f7b6: mov byte ptr [eax], cl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f7b8: mov edx, dword ptr [esi]
        R.eax = (((R.edx + R.ebp + 0x2) | 0)) | 0; // 68f7ba: lea eax, [edx + ebp + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + R.ebp + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f7be: mov dl, byte ptr [edx + ebp + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xbf, 8)) & 0xff) << 0)) | 0; // 68f7c2: and dl, 0xbf
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68f7c5: mov byte ptr [eax], dl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f7c7: mov eax, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.ebp + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f7c9: mov cl, byte ptr [eax + ebp + 2]
        R.eax = (((R.eax + R.ebp + 0x2) | 0)) | 0; // 68f7cd: lea eax, [eax + ebp + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x7f, 8)) & 0xff) << 0)) | 0; // 68f7d1: and cl, 0x7f
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 68f7d4: mov byte ptr [eax], cl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f7d6: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + R.ebp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 68f7d8: mov dword ptr [ecx + ebp + 0x28], ebx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f7dc: mov edx, dword ptr [esi]
        R.m.w8(((R.edx + R.ebp + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 68f7de: mov byte ptr [edx + ebp + 5], bl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f7e2: mov eax, dword ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ebp + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f7e4: mov dl, byte ptr [eax + ebp + 3]
        R.eax = (((R.eax + R.ebp + 0x3) | 0)) | 0; // 68f7e8: lea eax, [eax + ebp + 3]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 68f7ec: and dl, 0xfe
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68f7ef: mov byte ptr [eax], dl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f7f1: mov ecx, dword ptr [esi]
        R.eax = (((R.ecx + R.ebp + 0x40) | 0)) | 0; // 68f7f3: lea eax, [ecx + ebp + 0x40]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.ebp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f7f7: mov cl, byte ptr [ecx + ebp + 0x40]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 68f7fb: and cl, 7
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 68f7fe: mov byte ptr [eax], cl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f800: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 68f802: mov ecx, esi
        R.eax = (((R.edx + R.ebp + 0x40) | 0)) | 0; // 68f804: lea eax, [edx + ebp + 0x40]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + R.ebp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f808: mov dl, byte ptr [edx + ebp + 0x40]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 68f80c: and dl, 0xf8
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68f80f: mov byte ptr [eax], dl
        R.call(0x6a3770, { n: 2, thisEcx: true, calleeClean: true }); // 68f811: call 0x6a3770
        pc = 0x68f994; continue; // 68f816: jmp 0x68f994
      case 0x68f81b:
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 68f81b: lea eax, [esp + 0x20]
        R.push(0x1); // 68f81f: push 1
        R.push((R.eax >>> 0)); // 68f821: push eax
        R.push((R.edi >>> 0)); // 68f822: push edi
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 68f823: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 68f828: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68f82b: test eax, eax
        if (R.zf) { pc = 0x68f839; continue; } // 68f82d: je 0x68f839
        pc = 0x68f82f; continue;
      case 0x68f82f:
        R.sub(R.m.u32(((R.esp + 0x20) | 0) >>> 0), (R.ebx >>> 0), 32); // 68f82f: cmp dword ptr [esp + 0x20], ebx
        if (!R.zf) { pc = 0x68f994; continue; } // 68f833: jne 0x68f994
        pc = 0x68f839; continue;
      case 0x68f839:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f839: mov ecx, dword ptr [esi]
        R.eax = (0x1388) | 0; // 68f83b: mov eax, 0x1388
        R.m.w16(((R.ecx + R.ebp + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68f840: mov word ptr [ecx + ebp + 6], ax
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f845: mov edx, dword ptr [esi]
        R.m.w16(((R.edx + R.ebp + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68f847: mov word ptr [edx + ebp + 8], ax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f84c: mov ecx, dword ptr [esi]
        R.m.w16(((R.ecx + R.ebp + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68f84e: mov word ptr [ecx + ebp + 0xa], ax
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f853: mov edx, dword ptr [esi]
        R.m.w16(((R.edx + R.ebp + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68f855: mov word ptr [edx + ebp + 0xc], ax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f85a: mov eax, dword ptr [esi]
        R.m.w16(((R.eax + R.ebp + 0xe) | 0) >>> 0, 0x10); // 68f85c: mov word ptr [eax + ebp + 0xe], 0x10
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f863: mov ecx, dword ptr [esi]
        R.m.w16(((R.ecx + R.ebp + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 68f865: mov word ptr [ecx + ebp + 0x10], bx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f86a: mov edx, dword ptr [esi]
        R.m.w16(((R.edx + R.ebp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 68f86c: mov word ptr [edx + ebp + 0x12], bx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f871: mov eax, dword ptr [esi]
        R.m.w16(((R.eax + R.ebp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 68f873: mov word ptr [eax + ebp + 0x14], bx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f878: mov ecx, dword ptr [esi]
        R.m.w16(((R.ecx + R.ebp + 0x16) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 68f87a: mov word ptr [ecx + ebp + 0x16], bx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f87f: mov edx, dword ptr [esi]
        R.eax = (((R.edx + R.ebp + 0x2) | 0)) | 0; // 68f881: lea eax, [edx + ebp + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + R.ebp + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f885: mov dl, byte ptr [edx + ebp + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 68f889: and dl, 0xfe
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68f88c: mov byte ptr [eax], dl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f88e: mov eax, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.ebp + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f890: mov cl, byte ptr [eax + ebp + 2]
        R.eax = (((R.eax + R.ebp + 0x2) | 0)) | 0; // 68f894: lea eax, [eax + ebp + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xfd, 8)) & 0xff) << 0)) | 0; // 68f898: and cl, 0xfd
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 68f89b: mov byte ptr [eax], cl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f89d: mov ecx, dword ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.ebp + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f89f: mov dl, byte ptr [ecx + ebp + 2]
        R.eax = (((R.ecx + R.ebp + 0x2) | 0)) | 0; // 68f8a3: lea eax, [ecx + ebp + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xfb, 8)) & 0xff) << 0)) | 0; // 68f8a7: and dl, 0xfb
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68f8aa: mov byte ptr [eax], dl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f8ac: mov edx, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.ebp + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f8ae: mov cl, byte ptr [edx + ebp + 2]
        R.eax = (((R.edx + R.ebp + 0x2) | 0)) | 0; // 68f8b2: lea eax, [edx + ebp + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf7, 8)) & 0xff) << 0)) | 0; // 68f8b6: and cl, 0xf7
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 68f8b9: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f8bb: mov eax, dword ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ebp + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f8bd: mov dl, byte ptr [eax + ebp + 2]
        R.eax = (((R.eax + R.ebp + 0x2) | 0)) | 0; // 68f8c1: lea eax, [eax + ebp + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xef, 8)) & 0xff) << 0)) | 0; // 68f8c5: and dl, 0xef
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68f8c8: mov byte ptr [eax], dl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f8ca: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + R.ebp + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 68f8cc: mov byte ptr [ecx + ebp + 4], bl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f8d0: mov edx, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.ebp + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f8d2: mov cl, byte ptr [edx + ebp + 3]
        R.eax = (((R.edx + R.ebp + 0x3) | 0)) | 0; // 68f8d6: lea eax, [edx + ebp + 3]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xe1, 8)) & 0xff) << 0)) | 0; // 68f8da: and cl, 0xe1
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 68f8dd: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f8df: mov eax, dword ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ebp + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f8e1: mov dl, byte ptr [eax + ebp + 2]
        R.eax = (((R.eax + R.ebp + 0x2) | 0)) | 0; // 68f8e5: lea eax, [eax + ebp + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xdf, 8)) & 0xff) << 0)) | 0; // 68f8e9: and dl, 0xdf
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68f8ec: mov byte ptr [eax], dl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f8ee: mov ecx, dword ptr [esi]
        R.eax = (((R.ecx + R.ebp + 0x2) | 0)) | 0; // 68f8f0: lea eax, [ecx + ebp + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.ebp + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f8f4: mov cl, byte ptr [ecx + ebp + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xbf, 8)) & 0xff) << 0)) | 0; // 68f8f8: and cl, 0xbf
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 68f8fb: mov byte ptr [eax], cl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f8fd: mov edx, dword ptr [esi]
        R.eax = (((R.edx + R.ebp + 0x2) | 0)) | 0; // 68f8ff: lea eax, [edx + ebp + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + R.ebp + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f903: mov dl, byte ptr [edx + ebp + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x7f, 8)) & 0xff) << 0)) | 0; // 68f907: and dl, 0x7f
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68f90a: mov byte ptr [eax], dl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f90c: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + R.ebp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 68f90e: mov dword ptr [eax + ebp + 0x28], ebx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f912: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + R.ebp + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 68f914: mov byte ptr [ecx + ebp + 5], bl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f918: mov edx, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.ebp + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f91a: mov cl, byte ptr [edx + ebp + 3]
        R.eax = (((R.edx + R.ebp + 0x3) | 0)) | 0; // 68f91e: lea eax, [edx + ebp + 3]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 68f922: and cl, 0xfe
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 68f925: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f927: mov eax, dword ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ebp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68f929: mov dl, byte ptr [eax + ebp + 0x40]
        R.eax = (((R.eax + R.ebp + 0x40) | 0)) | 0; // 68f92d: lea eax, [eax + ebp + 0x40]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 68f931: and dl, 7
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68f934: mov byte ptr [eax], dl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68f936: mov ecx, dword ptr [esi]
        R.eax = (((R.ecx + R.ebp + 0x40) | 0)) | 0; // 68f938: lea eax, [ecx + ebp + 0x40]
        R.push((R.edi >>> 0)); // 68f93c: push edi
        R.m.w8(((R.eax) | 0) >>> 0, R.logic(R.m.u8(((R.eax) | 0) >>> 0) & 0xf8, 8)); // 68f93d: and byte ptr [eax], 0xf8
        R.call(0x544820, { n: 1, thisEcx: false, calleeClean: false }); // 68f940: call 0x544820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68f945: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 68f948: test al, al
        if (!R.zf) { pc = 0x68f981; continue; } // 68f94a: jne 0x68f981
        pc = 0x68f94c; continue;
      case 0x68f94c:
        R.push((R.edi >>> 0)); // 68f94c: push edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 68f94d: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68f952: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68f955: test eax, eax
        if (!R.zf) { pc = 0x68f994; continue; } // 68f957: jne 0x68f994
        pc = 0x68f959; continue;
      case 0x68f959:
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 68f959: mov edx, dword ptr [0xadadfc]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 68f95f: cmp edx, ebx
        if (R.zf) { pc = 0x68f994; continue; } // 68f961: je 0x68f994
        pc = 0x68f963; continue;
      case 0x68f963:
        R.ecx = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 68f963: mov ecx, dword ptr [edi + 0x57]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 68f966: cmp ecx, ebx
        if (R.zf) { pc = 0x68f994; continue; } // 68f968: je 0x68f994
        pc = 0x68f96a; continue;
      case 0x68f96a:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 68f96a: mov eax, dword ptr [edi + 0x53]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 68f96d: cmp eax, ebx
        if (R.zf) { pc = 0x68f994; continue; } // 68f96f: je 0x68f994
        pc = 0x68f971; continue;
      case 0x68f971:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 68f971: mov ecx, dword ptr [ecx]
        R.sub(R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0), (R.ebx >>> 0), 32); // 68f973: cmp dword ptr [edx + ecx*4], ebx
        if (R.zf) { pc = 0x68f994; continue; } // 68f976: je 0x68f994
        pc = 0x68f978; continue;
      case 0x68f978:
        R.logic(R.m.u8(((R.eax + 0x11c) | 0) >>> 0) & 0x3, 8); // 68f978: test byte ptr [eax + 0x11c], 3
        if (R.zf) { pc = 0x68f994; continue; } // 68f97f: je 0x68f994
        pc = 0x68f981; continue;
      case 0x68f981:
        R.push(0x1); // 68f981: push 1
        R.push((R.edi >>> 0)); // 68f983: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 68f984: mov ecx, esi
        R.call(0x6a3770, { n: 2, thisEcx: true, calleeClean: true }); // 68f986: call 0x6a3770
        R.push((R.ebx >>> 0)); // 68f98b: push ebx
        R.push((R.edi >>> 0)); // 68f98c: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 68f98d: mov ecx, esi
        R.call(0x69ba50, { n: 2, thisEcx: true, calleeClean: true }); // 68f98f: call 0x69ba50
        pc = 0x68f994; continue;
      case 0x68f994:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 68f994: mov eax, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 68f998: mov ecx, dword ptr [0xae235c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 68f99e: inc eax
        R.ebp = (R.add((R.ebp >>> 0), 0x49, 32)) | 0; // 68f99f: add ebp, 0x49
        R.edi = (R.add((R.edi >>> 0), 0x245, 32)) | 0; // 68f9a2: add edi, 0x245
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 68f9a8: cmp eax, ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 68f9aa: mov dword ptr [esp + 0x24], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 68f9ae: mov dword ptr [esp + 0x1c], edi
        if (R.cL) { pc = 0x68f1d8; continue; } // 68f9b2: jl 0x68f1d8
        pc = 0x68f9b8; continue;
      case 0x68f9b8:
        R.edi = (R.pop()) | 0; // 68f9b8: pop edi
        R.esi = (R.pop()) | 0; // 68f9b9: pop esi
        R.ebp = (R.pop()) | 0; // 68f9ba: pop ebp
        R.ebx = (R.pop()) | 0; // 68f9bb: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 68f9bc: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 68f9be: pop ebp
        return R.ret(0); // 68f9bf: ret 
      default: throw new Error(`f_68f130: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
