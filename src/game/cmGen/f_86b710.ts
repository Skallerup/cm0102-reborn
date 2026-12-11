// 0x86b710 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 53d980=3, 54a110=0t, 58e340=3tc, 5e8290=9, 76d940=1c, 774f90=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_86b710(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x86b710;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x86b710:
        R.push(0xffffffff); // 86b710: push -1
        R.push(0x962c66); // 86b712: push 0x962c66
        R.eax = (0) | 0; // 86b717: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 86b71d: push eax
        /* fs */ // 86b71e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x480, 32)) | 0; // 86b725: sub esp, 0x480
        R.push((R.ebx >>> 0)); // 86b72b: push ebx
        R.push((R.ebp >>> 0)); // 86b72c: push ebp
        R.push((R.esi >>> 0)); // 86b72d: push esi
        R.esi = (R.m.u32(((R.esp + 0x49c) | 0) >>> 0)) | 0; // 86b72e: mov esi, dword ptr [esp + 0x49c]
        R.push((R.edi >>> 0)); // 86b735: push edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 86b736: xor ebx, ebx
        R.edi = ((R.ecx >>> 0)) | 0; // 86b738: mov edi, ecx
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 86b73a: cmp esi, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 86b73c: mov dword ptr [esp + 0x14], edi
        if (R.zf) { pc = 0x86bd51; continue; } // 86b740: je 0x86bd51
        pc = 0x86b746; continue;
      case 0x86b746:
        R.ebp = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 86b746: mov ebp, dword ptr [esp + 0x4a4]
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 86b74d: cmp ebp, ebx
        if (R.zf) { pc = 0x86bd51; continue; } // 86b74f: je 0x86bd51
        pc = 0x86b755; continue;
      case 0x86b755:
        R.sub(R.m.u32(((R.esp + 0x4a8) | 0) >>> 0), (R.ebx >>> 0), 32); // 86b755: cmp dword ptr [esp + 0x4a8], ebx
        if (R.zf) { pc = 0x86bd51; continue; } // 86b75c: je 0x86bd51
        pc = 0x86b762; continue;
      case 0x86b762:
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 86b762: mov eax, dword ptr [ebp + 0x14]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 86b765: mov dword ptr [esp + 0x10], eax
        R.eax = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 86b769: movsx eax, word ptr [eax + 0x69]
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 86b76d: movsx ecx, word ptr [esi + 0x80]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86b774: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86b777: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86b77a: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 86b77d: shl eax, 2
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 86b780: cmp ecx, eax
        if (!R.cL) { pc = 0x86b7c4; continue; } // 86b782: jge 0x86b7c4
        pc = 0x86b784; continue;
      case 0x86b784:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 86b784: sub eax, ecx
        R.sub((R.eax >>> 0), 0xc8, 32); // 86b786: cmp eax, 0xc8
        if (R.cLE) { pc = 0x86b792; continue; } // 86b78b: jle 0x86b792
        pc = 0x86b78d; continue;
      case 0x86b78d:
        R.eax = (0xc8) | 0; // 86b78d: mov eax, 0xc8
        pc = 0x86b792; continue;
      case 0x86b792:
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x80) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 86b792: add word ptr [esi + 0x80], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86b799: mov ax, word ptr [esi + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 86b7a0: cmp ax, 1
        if (!R.cL) { pc = 0x86b7ad; continue; } // 86b7a4: jge 0x86b7ad
        pc = 0x86b7a6; continue;
      case 0x86b7a6:
        R.eax = (0x1) | 0; // 86b7a6: mov eax, 1
        pc = 0x86b7bd; continue; // 86b7ab: jmp 0x86b7bd
      case 0x86b7ad:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 86b7ad: cmp ax, 0x2710
        if (R.cLE) { pc = 0x86b7ba; continue; } // 86b7b1: jle 0x86b7ba
        pc = 0x86b7b3; continue;
      case 0x86b7b3:
        R.eax = (0x2710) | 0; // 86b7b3: mov eax, 0x2710
        pc = 0x86b7bd; continue; // 86b7b8: jmp 0x86b7bd
      case 0x86b7ba:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86b7ba: movsx eax, ax
        pc = 0x86b7bd; continue;
      case 0x86b7bd:
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 86b7bd: mov word ptr [esi + 0x80], ax
        pc = 0x86b7c4; continue;
      case 0x86b7c4:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 86b7c4: lea ecx, [esp + 0x24]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 86b7c8: call 0x54a110
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 86b7cd: lea eax, [esp + 0x18]
        R.push(0xae2c90); // 86b7d1: push 0xae2c90
        R.push((R.eax >>> 0)); // 86b7d6: push eax
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 86b7d7: lea ecx, [esp + 0x2c]
        R.m.w32(((R.esp + 0x4a0) | 0) >>> 0, (R.ebx >>> 0)); // 86b7db: mov dword ptr [esp + 0x4a0], ebx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86b7e2: call 0x417c10
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86b7e7: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 86b7e9: mov edx, dword ptr [ebp + 0x14]
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, 0x2); // 86b7ec: mov byte ptr [esp + 0x30], 2
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 86b7f1: mov dword ptr [esp + 0x2c], ecx
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 86b7f5: mov eax, dword ptr [edx]
        R.m.w32(((R.esp + 0x31) | 0) >>> 0, (R.eax >>> 0)); // 86b7f7: mov dword ptr [esp + 0x31], eax
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 86b7fb: mov eax, dword ptr [esi + 0xcf]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 86b801: cmp eax, ebx
        if (R.zf) { pc = 0x86bab4; continue; } // 86b803: je 0x86bab4
        pc = 0x86b809; continue;
      case 0x86b809:
        R.sub(R.m.u32(((R.eax + 0x69) | 0) >>> 0), (R.ebx >>> 0), 32); // 86b809: cmp dword ptr [eax + 0x69], ebx
        if (R.zf) { pc = 0x86ba25; continue; } // 86b80c: je 0x86ba25
        pc = 0x86b812; continue;
      case 0x86b812:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 86b812: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 86b815: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 86b81b: mov ecx, dword ptr [edx + ecx*4]
        R.ecx = (((R.m.u8(((R.ecx + 0x42) | 0) >>> 0)) << 24 >> 24)) | 0; // 86b81e: movsx ecx, byte ptr [ecx + 0x42]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 86b822: dec ecx
        if (R.zf) { pc = 0x86b830; continue; } // 86b823: je 0x86b830
        pc = 0x86b825; continue;
      case 0x86b825:
        R.edi = (0xc8) | 0; // 86b825: mov edi, 0xc8
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 86b82a: mov dword ptr [esp + 0x20], edi
        pc = 0x86b856; continue; // 86b82e: jmp 0x86b856
      case 0x86b830:
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 86b830: mov edx, dword ptr [esi + 0x53]
        R.push(0x1); // 86b833: push 1
        R.push((R.edx >>> 0)); // 86b835: push edx
        R.push((R.eax >>> 0)); // 86b836: push eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x64); // 86b837: mov dword ptr [esp + 0x2c], 0x64
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 86b83f: call 0x53d980
        R.edi = ((R.eax >>> 0)) | 0; // 86b844: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 86b846: add esp, 0xc
        R.edi = (R.neg((R.edi >>> 0), 32)) | 0; // 86b849: neg edi
        R.edi = (R.sub((R.edi >>> 0), (R.edi >>> 0), 32, R.cf ? 1 : 0)) | 0; // 86b84b: sbb edi, edi
        R.edi = (R.logic((R.edi >>> 0) & 0xffffff9c, 32)) | 0; // 86b84d: and edi, 0xffffff9c
        R.edi = (R.add((R.edi >>> 0), 0xc8, 32)) | 0; // 86b850: add edi, 0xc8
        pc = 0x86b856; continue;
      case 0x86b856:
        R.ecx = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 86b856: mov ecx, dword ptr [ebp + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86b859: xor eax, eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 86b85b: cmp ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86b85d: sete al
        R.ecx = ((R.eax >>> 0)) | 0; // 86b860: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 86b862: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86b865: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 86b867: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 86b86a: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esp + 0x4a8) | 0) >>> 0)) | 0; // 86b86d: mov ecx, dword ptr [esp + 0x4a8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86b874: add ecx, eax
        R.ebx = (((R.ecx + R.edx * 4 + 0x188) | 0)) | 0; // 86b876: lea ebx, [ecx + edx*4 + 0x188]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86b87d: mov edx, dword ptr [esp + 0x10]
        R.eax = (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 86b881: movsx eax, word ptr [edx + 0x69]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86b885: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86b888: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 86b88b: shl eax, 3
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 86b88e: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 86b892: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.1639344262295082; // 86b896: fmul qword ptr [0x96ff88]
        R.ftol(); // 86b89c: call 0x945640
        R.m.w16(((R.ebx) | 0) >>> 0, R.add(R.m.u16(((R.ebx) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 86b8a1: add word ptr [ebx], ax
        R.ecx = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 86b8a4: mov ecx, dword ptr [ebp + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86b8a7: xor eax, eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 86b8a9: cmp ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86b8ab: sete al
        R.ecx = ((R.eax >>> 0)) | 0; // 86b8ae: mov ecx, eax
        R.ebx = (R.m.u32(((R.esp + 0x4a8) | 0) >>> 0)) | 0; // 86b8b0: mov ebx, dword ptr [esp + 0x4a8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 86b8b7: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86b8ba: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 86b8bc: lea ecx, [eax + ecx*2]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 86b8bf: add eax, ebx
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 86b8c1: lea edx, [ecx + ecx*2]
        R.ecx = (((R.eax + R.edx * 4 + 0x188) | 0)) | 0; // 86b8c4: lea ecx, [eax + edx*4 + 0x188]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86b8cb: mov edx, dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86b8cf: mov ax, word ptr [edx + 0x69]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86b8d3: mov dx, word ptr [ecx]
        { const p = BigInt(((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(200); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 86b8d6: imul ax, ax, 0xc8
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 86b8db: cmp ax, dx
        if (R.cLE) { pc = 0x86b8e5; continue; } // 86b8de: jle 0x86b8e5
        pc = 0x86b8e0; continue;
      case 0x86b8e0:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86b8e0: movsx eax, ax
        pc = 0x86b8f4; continue; // 86b8e3: jmp 0x86b8f4
      case 0x86b8e5:
        R.sub(((R.edx >>> 0) & 0xffff), 0x2710, 16); // 86b8e5: cmp dx, 0x2710
        R.eax = (0x2710) | 0; // 86b8ea: mov eax, 0x2710
        if (!R.cLE) { pc = 0x86b8f4; continue; } // 86b8ef: jg 0x86b8f4
        pc = 0x86b8f1; continue;
      case 0x86b8f1:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86b8f1: movsx eax, dx
        pc = 0x86b8f4; continue;
      case 0x86b8f4:
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 86b8f4: mov word ptr [ecx], ax
        R.ecx = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 86b8f7: mov ecx, dword ptr [ebp + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86b8fa: xor eax, eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 86b8fc: cmp ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86b8fe: sete al
        R.ecx = ((R.eax >>> 0)) | 0; // 86b901: mov ecx, eax
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 86b903: add ebx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 86b905: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86b908: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 86b90a: lea ecx, [eax + ecx*2]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86b90d: mov eax, dword ptr [esp + 0x10]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 86b911: lea edx, [ecx + ecx*2]
        R.ecx = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 86b914: movsx ecx, word ptr [eax + 0x69]
        R.ebx = (((R.ebx + R.edx * 4 + 0x18a) | 0)) | 0; // 86b918: lea ebx, [ebx + edx*4 + 0x18a]
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86b91f: movsx edx, di
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 86b922: imul ecx, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 86b925: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 86b929: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.1639344262295082; // 86b92d: fmul qword ptr [0x96ff88]
        R.ftol(); // 86b933: call 0x945640
        R.m.w16(((R.ebx) | 0) >>> 0, R.add(R.m.u16(((R.ebx) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 86b938: add word ptr [ebx], ax
        R.ecx = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 86b93b: mov ecx, dword ptr [ebp + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86b93e: xor eax, eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 86b940: cmp ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86b942: sete al
        R.ecx = ((R.eax >>> 0)) | 0; // 86b945: mov ecx, eax
        R.edx = (R.m.u32(((R.esp + 0x4a8) | 0) >>> 0)) | 0; // 86b947: mov edx, dword ptr [esp + 0x4a8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 86b94e: shl ecx, 6
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86b951: mov ebx, dword ptr [esp + 0x10]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86b955: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 86b957: lea ecx, [eax + ecx*2]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 86b95a: add eax, edx
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 86b95c: lea ecx, [ecx + ecx*2]
        R.ecx = (((R.eax + R.ecx * 4 + 0x18a) | 0)) | 0; // 86b95f: lea ecx, [eax + ecx*4 + 0x18a]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86b966: mov ax, word ptr [ebx + 0x69]
        { const p = BigInt(((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(((((R.eax >>> 0) & 0xffff)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 86b96a: imul ax, di
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86b96e: mov di, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 86b971: cmp ax, di
        if (R.cLE) { pc = 0x86b97b; continue; } // 86b974: jle 0x86b97b
        pc = 0x86b976; continue;
      case 0x86b976:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86b976: movsx eax, ax
        pc = 0x86b98a; continue; // 86b979: jmp 0x86b98a
      case 0x86b97b:
        R.sub(((R.edi >>> 0) & 0xffff), 0x2710, 16); // 86b97b: cmp di, 0x2710
        R.eax = (0x2710) | 0; // 86b980: mov eax, 0x2710
        if (!R.cLE) { pc = 0x86b98a; continue; } // 86b985: jg 0x86b98a
        pc = 0x86b987; continue;
      case 0x86b987:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86b987: movsx eax, di
        pc = 0x86b98a; continue;
      case 0x86b98a:
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 86b98a: mov word ptr [ecx], ax
        R.ecx = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 86b98d: mov ecx, dword ptr [ebp + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86b990: xor eax, eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 86b992: cmp ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86b994: sete al
        R.ecx = ((R.eax >>> 0)) | 0; // 86b997: mov ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 86b999: add edx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 86b99b: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86b99e: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 86b9a0: lea ecx, [eax + ecx*2]
        R.eax = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 86b9a3: movsx eax, word ptr [esp + 0x20]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 86b9a8: lea ecx, [ecx + ecx*2]
        R.edi = (((R.edx + R.ecx * 4 + 0x18c) | 0)) | 0; // 86b9ab: lea edi, [edx + ecx*4 + 0x18c]
        R.edx = (((R.m.u16(((R.ebx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 86b9b2: movsx edx, word ptr [ebx + 0x69]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 86b9b6: imul edx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 86b9b9: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 86b9bd: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.1639344262295082; // 86b9c1: fmul qword ptr [0x96ff88]
        R.ftol(); // 86b9c7: call 0x945640
        R.m.w16(((R.edi) | 0) >>> 0, R.add(R.m.u16(((R.edi) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 86b9cc: add word ptr [edi], ax
        R.ecx = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 86b9cf: mov ecx, dword ptr [ebp + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86b9d2: xor eax, eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 86b9d4: cmp ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86b9d6: sete al
        R.ecx = ((R.eax >>> 0)) | 0; // 86b9d9: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 86b9db: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86b9de: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 86b9e0: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 86b9e3: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esp + 0x4a8) | 0) >>> 0)) | 0; // 86b9e6: mov ecx, dword ptr [esp + 0x4a8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86b9ed: add ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86b9ef: mov ax, word ptr [ebx + 0x69]
        { const p = BigInt(((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) * BigInt(((((R.eax >>> 0) & 0xffff)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 86b9f3: imul ax, word ptr [esp + 0x20]
        R.edx = (((R.ecx + R.edx * 4 + 0x18c) | 0)) | 0; // 86b9f9: lea edx, [ecx + edx*4 + 0x18c]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86ba00: mov cx, word ptr [edx]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 86ba03: cmp ax, cx
        if (R.cLE) { pc = 0x86ba0d; continue; } // 86ba06: jle 0x86ba0d
        pc = 0x86ba08; continue;
      case 0x86ba08:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86ba08: movsx eax, ax
        pc = 0x86ba1c; continue; // 86ba0b: jmp 0x86ba1c
      case 0x86ba0d:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 86ba0d: cmp cx, 0x2710
        R.eax = (0x2710) | 0; // 86ba12: mov eax, 0x2710
        if (!R.cLE) { pc = 0x86ba1c; continue; } // 86ba17: jg 0x86ba1c
        pc = 0x86ba19; continue;
      case 0x86ba19:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86ba19: movsx eax, cx
        pc = 0x86ba1c; continue;
      case 0x86ba1c:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 86ba1c: mov edi, dword ptr [esp + 0x14]
        R.m.w16(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 86ba20: mov word ptr [edx], ax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 86ba23: xor ebx, ebx
        pc = 0x86ba25; continue;
      case 0x86ba25:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 86ba25: mov eax, dword ptr [esi + 0xcf]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 86ba2b: cmp eax, ebx
        if (R.zf) { pc = 0x86ba52; continue; } // 86ba2d: je 0x86ba52
        pc = 0x86ba2f; continue;
      case 0x86ba2f:
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 86ba2f: lea edx, [esp + 0x24]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 86ba33: test edx, edx
        if (R.zf) { pc = 0x86ba52; continue; } // 86ba35: je 0x86ba52
        pc = 0x86ba37; continue;
      case 0x86ba37:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86ba37: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 86ba39: mov ecx, dword ptr [edi + 0xc]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 86ba3c: lea edx, [esp + 0x24]
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 86ba40: lea eax, [ecx + eax*8]
        R.push((R.edx >>> 0)); // 86ba43: push edx
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 86ba44: lea ecx, [eax + 4]
        R.push((R.ecx >>> 0)); // 86ba47: push ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86ba48: mov ecx, dword ptr [edi]
        R.push((R.eax >>> 0)); // 86ba4a: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86ba4b: call 0x58e340
        pc = 0x86bab4; continue; // 86ba50: jmp 0x86bab4
      case 0x86ba52:
        R.edx = (((R.esp + 0x190) | 0)) | 0; // 86ba52: lea edx, [esp + 0x190]
        R.eax = (((R.esp + 0x90) | 0)) | 0; // 86ba59: lea eax, [esp + 0x90]
        R.push((R.edx >>> 0)); // 86ba60: push edx
        R.push((R.eax >>> 0)); // 86ba61: push eax
        R.push((R.ebx >>> 0)); // 86ba62: push ebx
        R.push((R.ebx >>> 0)); // 86ba63: push ebx
        R.push(0xa83b78); // 86ba64: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86ba69: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86ba6e: add esp, 0x14
        R.ecx = (((R.esp + 0x190) | 0)) | 0; // 86ba71: lea ecx, [esp + 0x190]
        R.edx = (((R.esp + 0x90) | 0)) | 0; // 86ba78: lea edx, [esp + 0x90]
        R.push(0x1010); // 86ba7f: push 0x1010
        R.push((R.ecx >>> 0)); // 86ba84: push ecx
        R.push((R.edx >>> 0)); // 86ba85: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86ba86: call 0x90d130
        R.push((R.eax >>> 0)); // 86ba8b: push eax
        R.push(0x9870e8); // 86ba8c: push 0x9870e8
        R.push(0xae24d0); // 86ba91: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86ba96: call 0x944c9f
        R.push((R.ebx >>> 0)); // 86ba9b: push ebx
        R.push(0xae24d0); // 86ba9c: push 0xae24d0
        R.push(0x9870e0); // 86baa1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86baa6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86baab: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 86baae: mov dword ptr [0xb67a34], ebx
        pc = 0x86bab4; continue;
      case 0x86bab4:
        R.eax = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 86bab4: mov eax, dword ptr [esi + 0xbf]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 86baba: cmp eax, ebx
        if (R.zf) { pc = 0x86bb47; continue; } // 86babc: je 0x86bb47
        pc = 0x86bac2; continue;
      case 0x86bac2:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 86bac2: lea ecx, [esp + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86bac6: test ecx, ecx
        if (R.zf) { pc = 0x86bae5; continue; } // 86bac8: je 0x86bae5
        pc = 0x86baca; continue;
      case 0x86baca:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86baca: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 86bacc: mov eax, dword ptr [edi + 0xc]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 86bacf: lea ecx, [esp + 0x24]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 86bad3: lea eax, [eax + edx*8]
        R.push((R.ecx >>> 0)); // 86bad6: push ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86bad7: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86bad9: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86badc: push edx
        R.push((R.eax >>> 0)); // 86badd: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86bade: call 0x58e340
        pc = 0x86bb47; continue; // 86bae3: jmp 0x86bb47
      case 0x86bae5:
        R.eax = (((R.esp + 0x90) | 0)) | 0; // 86bae5: lea eax, [esp + 0x90]
        R.ecx = (((R.esp + 0x190) | 0)) | 0; // 86baec: lea ecx, [esp + 0x190]
        R.push((R.eax >>> 0)); // 86baf3: push eax
        R.push((R.ecx >>> 0)); // 86baf4: push ecx
        R.push((R.ebx >>> 0)); // 86baf5: push ebx
        R.push((R.ebx >>> 0)); // 86baf6: push ebx
        R.push(0xa83b78); // 86baf7: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86bafc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86bb01: add esp, 0x14
        R.edx = (((R.esp + 0x90) | 0)) | 0; // 86bb04: lea edx, [esp + 0x90]
        R.eax = (((R.esp + 0x190) | 0)) | 0; // 86bb0b: lea eax, [esp + 0x190]
        R.push(0x1010); // 86bb12: push 0x1010
        R.push((R.edx >>> 0)); // 86bb17: push edx
        R.push((R.eax >>> 0)); // 86bb18: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86bb19: call 0x90d130
        R.push((R.eax >>> 0)); // 86bb1e: push eax
        R.push(0x9870e8); // 86bb1f: push 0x9870e8
        R.push(0xae24d0); // 86bb24: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86bb29: call 0x944c9f
        R.push((R.ebx >>> 0)); // 86bb2e: push ebx
        R.push(0xae24d0); // 86bb2f: push 0xae24d0
        R.push(0x9870e0); // 86bb34: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86bb39: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86bb3e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 86bb41: mov dword ptr [0xb67a34], ebx
        pc = 0x86bb47; continue;
      case 0x86bb47:
        R.ebx = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 86bb47: mov ebx, dword ptr [ebp + 0x1c]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 86bb4a: cmp esi, ebx
        R.ebx = (0x14) | 0; // 86bb4c: mov ebx, 0x14
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86bb51: setne al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 86bb54: movsx eax, al
        R.ecx = ((R.eax >>> 0)) | 0; // 86bb57: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 86bb59: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86bb5c: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 86bb5e: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 86bb61: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esp + 0x4a8) | 0) >>> 0)) | 0; // 86bb64: mov ecx, dword ptr [esp + 0x4a8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86bb6b: add ecx, eax
        R.edi = (((R.ecx + R.edx * 4 + 0x190) | 0)) | 0; // 86bb6d: lea edi, [ecx + edx*4 + 0x190]
        pc = 0x86bb74; continue;
      case 0x86bb74:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86bb74: mov eax, dword ptr [edi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 86bb76: cmp eax, -1
        if (R.zf) { pc = 0x86bc45; continue; } // 86bb79: je 0x86bc45
        pc = 0x86bb7f; continue;
      case 0x86bb7f:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 86bb7f: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 86bb85: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 86bb88: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86bb8b: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 86bb8e: lea eax, [ecx + eax*2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86bb91: test eax, eax
        if (R.zf) { pc = 0x86bba5; continue; } // 86bb93: je 0x86bba5
        pc = 0x86bb95; continue;
      case 0x86bb95:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86bb95: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 86bb97: mov ecx, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 86bb9d: cmp edx, ecx
        if (!R.cL) { pc = 0x86bc45; continue; } // 86bb9f: jge 0x86bc45
        pc = 0x86bba5; continue;
      case 0x86bba5:
        R.sub((R.eax >>> 0), R.m.u32(((R.esi + 0xcf) | 0) >>> 0), 32); // 86bba5: cmp eax, dword ptr [esi + 0xcf]
        if (R.zf) { pc = 0x86bc45; continue; } // 86bbab: je 0x86bc45
        pc = 0x86bbb1; continue;
      case 0x86bbb1:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86bbb1: test eax, eax
        if (R.zf) { pc = 0x86bbdc; continue; } // 86bbb3: je 0x86bbdc
        pc = 0x86bbb5; continue;
      case 0x86bbb5:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 86bbb5: lea ecx, [esp + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86bbb9: test ecx, ecx
        if (R.zf) { pc = 0x86bbdc; continue; } // 86bbbb: je 0x86bbdc
        pc = 0x86bbbd; continue;
      case 0x86bbbd:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 86bbbd: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86bbc1: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 86bbc3: mov eax, dword ptr [ecx + 0xc]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 86bbc6: mov ecx, dword ptr [ecx]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 86bbc8: lea eax, [eax + edx*8]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 86bbcb: lea edx, [esp + 0x24]
        R.push((R.edx >>> 0)); // 86bbcf: push edx
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86bbd0: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86bbd3: push edx
        R.push((R.eax >>> 0)); // 86bbd4: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86bbd5: call 0x58e340
        pc = 0x86bc45; continue; // 86bbda: jmp 0x86bc45
      case 0x86bbdc:
        R.eax = (((R.esp + 0x90) | 0)) | 0; // 86bbdc: lea eax, [esp + 0x90]
        R.ecx = (((R.esp + 0x190) | 0)) | 0; // 86bbe3: lea ecx, [esp + 0x190]
        R.push((R.eax >>> 0)); // 86bbea: push eax
        R.push((R.ecx >>> 0)); // 86bbeb: push ecx
        R.push(0x0); // 86bbec: push 0
        R.push(0x0); // 86bbee: push 0
        R.push(0xa83b78); // 86bbf0: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86bbf5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86bbfa: add esp, 0x14
        R.edx = (((R.esp + 0x90) | 0)) | 0; // 86bbfd: lea edx, [esp + 0x90]
        R.eax = (((R.esp + 0x190) | 0)) | 0; // 86bc04: lea eax, [esp + 0x190]
        R.push(0x1010); // 86bc0b: push 0x1010
        R.push((R.edx >>> 0)); // 86bc10: push edx
        R.push((R.eax >>> 0)); // 86bc11: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86bc12: call 0x90d130
        R.push((R.eax >>> 0)); // 86bc17: push eax
        R.push(0x9870e8); // 86bc18: push 0x9870e8
        R.push(0xae24d0); // 86bc1d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86bc22: call 0x944c9f
        R.push(0x0); // 86bc27: push 0
        R.push(0xae24d0); // 86bc29: push 0xae24d0
        R.push(0x9870e0); // 86bc2e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86bc33: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86bc38: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86bc3b: mov dword ptr [0xb67a34], 0
        pc = 0x86bc45; continue;
      case 0x86bc45:
        R.edi = (R.add((R.edi >>> 0), 0x49, 32)) | 0; // 86bc45: add edi, 0x49
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 86bc48: dec ebx
        if (!R.zf) { pc = 0x86bb74; continue; } // 86bc49: jne 0x86bb74
        pc = 0x86bc4f; continue;
      case 0x86bc4f:
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 86bc4f: mov ecx, dword ptr [ebp + 0x14]
        R.push((R.ecx >>> 0)); // 86bc52: push ecx
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 86bc53: mov ecx, dword ptr [0xb74318]
        R.call(0x76d940, { n: 1, thisEcx: false, calleeClean: true }); // 86bc59: call 0x76d940
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86bc5e: test eax, eax
        if (R.zf) { pc = 0x86bc88; continue; } // 86bc60: je 0x86bc88
        pc = 0x86bc62; continue;
      case 0x86bc62:
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 86bc62: mov edx, dword ptr [ebp + 0x14]
        R.eax = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 86bc65: mov eax, dword ptr [ebp + 0x1c]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 86bc68: mov ecx, dword ptr [0xb74318]
        R.push((R.edx >>> 0)); // 86bc6e: push edx
        R.push((R.eax >>> 0)); // 86bc6f: push eax
        R.call(0x774f90, { n: 2, thisEcx: true, calleeClean: true }); // 86bc70: call 0x774f90
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 86bc75: mov ecx, dword ptr [ebp + 0x14]
        R.edx = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 86bc78: mov edx, dword ptr [ebp + 0x20]
        R.push((R.ecx >>> 0)); // 86bc7b: push ecx
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 86bc7c: mov ecx, dword ptr [0xb74318]
        R.push((R.edx >>> 0)); // 86bc82: push edx
        R.call(0x774f90, { n: 2, thisEcx: true, calleeClean: true }); // 86bc83: call 0x774f90
        pc = 0x86bc88; continue;
      case 0x86bc88:
        R.ecx = (((R.esp + 0x5c) | 0)) | 0; // 86bc88: lea ecx, [esp + 0x5c]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 86bc8c: call 0x54a110
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 86bc91: lea eax, [esp + 0x18]
        R.push(0xae2c90); // 86bc95: push 0xae2c90
        R.push((R.eax >>> 0)); // 86bc9a: push eax
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 86bc9b: lea ecx, [esp + 0x64]
        R.m.w8(((R.esp + 0x4a0) | 0) >>> 0, 0x1); // 86bc9f: mov byte ptr [esp + 0x4a0], 1
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86bca7: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86bcac: mov ecx, dword ptr [esp + 0x10]
        R.m.w8(((R.esp + 0x64) | 0) >>> 0, 0x2); // 86bcb0: mov byte ptr [esp + 0x64], 2
        R.eax = (((R.esp + 0x5c) | 0)) | 0; // 86bcb5: lea eax, [esp + 0x5c]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 86bcb9: mov edx, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86bcbb: test eax, eax
        R.m.w32(((R.esp + 0x65) | 0) >>> 0, (R.edx >>> 0)); // 86bcbd: mov dword ptr [esp + 0x65], edx
        if (R.zf) { pc = 0x86bce6; continue; } // 86bcc1: je 0x86bce6
        pc = 0x86bcc3; continue;
      case 0x86bcc3:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 86bcc3: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86bcc7: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 86bcc9: mov eax, dword ptr [ecx + 0x10]
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 86bccc: mov ecx, dword ptr [ecx + 4]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 86bccf: lea eax, [eax + edx*8]
        R.edx = (((R.esp + 0x5c) | 0)) | 0; // 86bcd2: lea edx, [esp + 0x5c]
        R.push((R.edx >>> 0)); // 86bcd6: push edx
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86bcd7: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86bcda: push edx
        R.push((R.eax >>> 0)); // 86bcdb: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86bcdc: call 0x58e340
        pc = 0x86bdb3; continue; // 86bce1: jmp 0x86bdb3
      case 0x86bce6:
        R.eax = (((R.esp + 0x90) | 0)) | 0; // 86bce6: lea eax, [esp + 0x90]
        R.ecx = (((R.esp + 0x190) | 0)) | 0; // 86bced: lea ecx, [esp + 0x190]
        R.push((R.eax >>> 0)); // 86bcf4: push eax
        R.push((R.ecx >>> 0)); // 86bcf5: push ecx
        R.push(0x0); // 86bcf6: push 0
        R.push(0x0); // 86bcf8: push 0
        R.push(0xa83b78); // 86bcfa: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86bcff: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86bd04: add esp, 0x14
        R.edx = (((R.esp + 0x90) | 0)) | 0; // 86bd07: lea edx, [esp + 0x90]
        R.eax = (((R.esp + 0x190) | 0)) | 0; // 86bd0e: lea eax, [esp + 0x190]
        R.push(0x102c); // 86bd15: push 0x102c
        R.push((R.edx >>> 0)); // 86bd1a: push edx
        R.push((R.eax >>> 0)); // 86bd1b: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86bd1c: call 0x90d130
        R.push((R.eax >>> 0)); // 86bd21: push eax
        R.push(0x9870e8); // 86bd22: push 0x9870e8
        R.push(0xae24d0); // 86bd27: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86bd2c: call 0x944c9f
        R.push(0x0); // 86bd31: push 0
        R.push(0xae24d0); // 86bd33: push 0xae24d0
        R.push(0x9870e0); // 86bd38: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86bd3d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86bd42: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86bd45: mov dword ptr [0xb67a34], 0
        pc = 0x86bdb3; continue; // 86bd4f: jmp 0x86bdb3
      case 0x86bd51:
        R.ecx = (((R.esp + 0x290) | 0)) | 0; // 86bd51: lea ecx, [esp + 0x290]
        R.edx = (((R.esp + 0x390) | 0)) | 0; // 86bd58: lea edx, [esp + 0x390]
        R.push((R.ecx >>> 0)); // 86bd5f: push ecx
        R.push((R.edx >>> 0)); // 86bd60: push edx
        R.push((R.ebx >>> 0)); // 86bd61: push ebx
        R.push((R.ebx >>> 0)); // 86bd62: push ebx
        R.push(0xa83b78); // 86bd63: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86bd68: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86bd6d: add esp, 0x14
        R.eax = (((R.esp + 0x290) | 0)) | 0; // 86bd70: lea eax, [esp + 0x290]
        R.ecx = (((R.esp + 0x390) | 0)) | 0; // 86bd77: lea ecx, [esp + 0x390]
        R.push(0x67b); // 86bd7e: push 0x67b
        R.push((R.eax >>> 0)); // 86bd83: push eax
        R.push((R.ecx >>> 0)); // 86bd84: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86bd85: call 0x90d130
        R.push((R.eax >>> 0)); // 86bd8a: push eax
        R.push(0x9870e8); // 86bd8b: push 0x9870e8
        R.push(0xae24d0); // 86bd90: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86bd95: call 0x944c9f
        R.push((R.ebx >>> 0)); // 86bd9a: push ebx
        R.push(0xae24d0); // 86bd9b: push 0xae24d0
        R.push(0x9870e0); // 86bda0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86bda5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86bdaa: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 86bdad: mov dword ptr [0xb67a34], ebx
        pc = 0x86bdb3; continue;
      case 0x86bdb3:
        R.ecx = (R.m.u32(((R.esp + 0x490) | 0) >>> 0)) | 0; // 86bdb3: mov ecx, dword ptr [esp + 0x490]
        R.edi = (R.pop()) | 0; // 86bdba: pop edi
        R.esi = (R.pop()) | 0; // 86bdbb: pop esi
        R.ebp = (R.pop()) | 0; // 86bdbc: pop ebp
        R.ebx = (R.pop()) | 0; // 86bdbd: pop ebx
        /* fs */ // 86bdbe: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x48c, 32)) | 0; // 86bdc5: add esp, 0x48c
        return R.ret(3); // 86bdcb: ret 0xc
      default: throw new Error(`f_86b710: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
