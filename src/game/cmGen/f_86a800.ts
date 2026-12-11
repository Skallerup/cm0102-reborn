// 0x86a800 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cda70=7tc, 4cf5f0=2tc, 53b900=1, 53d980=3, 544710=3, 54a110=0t, 54cdb0=2tc, 58e340=3tc, 5e8290=9, 75c390=3c, 76d940=1c, 774f30=1tc, 849ce0=4tc, 86f5b0=2tc, 90d130=0, 944c9f=0, 944cff=5t, 945ff0=0f
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_86a800(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x86a800;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x86a800:
        R.push(0xffffffff); // 86a800: push -1
        R.push(0x962c26); // 86a802: push 0x962c26
        R.eax = (0) | 0; // 86a807: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 86a80d: push eax
        /* fs */ // 86a80e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x480, 32)) | 0; // 86a815: sub esp, 0x480
        R.push((R.ebx >>> 0)); // 86a81b: push ebx
        R.push((R.ebp >>> 0)); // 86a81c: push ebp
        R.push((R.esi >>> 0)); // 86a81d: push esi
        R.esi = (R.m.u32(((R.esp + 0x49c) | 0) >>> 0)) | 0; // 86a81e: mov esi, dword ptr [esp + 0x49c]
        R.push((R.edi >>> 0)); // 86a825: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 86a826: mov edi, ecx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 86a828: test esi, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 86a82a: mov dword ptr [esp + 0x10], edi
        if (R.zf) { pc = 0x86b028; continue; } // 86a82e: je 0x86b028
        pc = 0x86a834; continue;
      case 0x86a834:
        R.ebp = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 86a834: mov ebp, dword ptr [esp + 0x4a4]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 86a83b: test ebp, ebp
        if (R.zf) { pc = 0x86b028; continue; } // 86a83d: je 0x86b028
        pc = 0x86a843; continue;
      case 0x86a843:
        R.ebx = (R.m.u32(((R.esp + 0x4a8) | 0) >>> 0)) | 0; // 86a843: mov ebx, dword ptr [esp + 0x4a8]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 86a84a: test ebx, ebx
        if (R.zf) { pc = 0x86b028; continue; } // 86a84c: je 0x86b028
        pc = 0x86a852; continue;
      case 0x86a852:
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 86a852: mov eax, dword ptr [ebp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 86a855: mov dword ptr [esp + 0x14], eax
        R.eax = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 86a859: movsx eax, word ptr [eax + 0x69]
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 86a85d: movsx ecx, word ptr [esi + 0x80]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86a864: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86a867: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86a86a: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 86a86d: shl eax, 2
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 86a870: cmp ecx, eax
        if (!R.cL) { pc = 0x86a8b4; continue; } // 86a872: jge 0x86a8b4
        pc = 0x86a874; continue;
      case 0x86a874:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 86a874: sub eax, ecx
        R.sub((R.eax >>> 0), 0x2ee, 32); // 86a876: cmp eax, 0x2ee
        if (R.cLE) { pc = 0x86a882; continue; } // 86a87b: jle 0x86a882
        pc = 0x86a87d; continue;
      case 0x86a87d:
        R.eax = (0x2ee) | 0; // 86a87d: mov eax, 0x2ee
        pc = 0x86a882; continue;
      case 0x86a882:
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x80) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 86a882: add word ptr [esi + 0x80], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86a889: mov ax, word ptr [esi + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 86a890: cmp ax, 1
        if (!R.cL) { pc = 0x86a89d; continue; } // 86a894: jge 0x86a89d
        pc = 0x86a896; continue;
      case 0x86a896:
        R.eax = (0x1) | 0; // 86a896: mov eax, 1
        pc = 0x86a8ad; continue; // 86a89b: jmp 0x86a8ad
      case 0x86a89d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 86a89d: cmp ax, 0x2710
        if (R.cLE) { pc = 0x86a8aa; continue; } // 86a8a1: jle 0x86a8aa
        pc = 0x86a8a3; continue;
      case 0x86a8a3:
        R.eax = (0x2710) | 0; // 86a8a3: mov eax, 0x2710
        pc = 0x86a8ad; continue; // 86a8a8: jmp 0x86a8ad
      case 0x86a8aa:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86a8aa: movsx eax, ax
        pc = 0x86a8ad; continue;
      case 0x86a8ad:
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 86a8ad: mov word ptr [esi + 0x80], ax
        pc = 0x86a8b4; continue;
      case 0x86a8b4:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 86a8b4: lea ecx, [esp + 0x24]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 86a8b8: call 0x54a110
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 86a8bd: lea eax, [esp + 0x18]
        R.push(0xae2c90); // 86a8c1: push 0xae2c90
        R.push((R.eax >>> 0)); // 86a8c6: push eax
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 86a8c7: lea ecx, [esp + 0x2c]
        R.m.w32(((R.esp + 0x4a0) | 0) >>> 0, 0x0); // 86a8cb: mov dword ptr [esp + 0x4a0], 0
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86a8d6: call 0x417c10
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86a8db: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 86a8dd: mov edx, dword ptr [ebp + 0x14]
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, 0x0); // 86a8e0: mov byte ptr [esp + 0x30], 0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 86a8e5: mov dword ptr [esp + 0x2c], ecx
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 86a8e9: mov eax, dword ptr [edx]
        R.m.w32(((R.esp + 0x31) | 0) >>> 0, (R.eax >>> 0)); // 86a8eb: mov dword ptr [esp + 0x31], eax
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 86a8ef: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86a8f5: test eax, eax
        if (R.zf) { pc = 0x86ac3b; continue; } // 86a8f7: je 0x86ac3b
        pc = 0x86a8fd; continue;
      case 0x86a8fd:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 86a8fd: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86a900: test ecx, ecx
        if (R.zf) { pc = 0x86ab1b; continue; } // 86a902: je 0x86ab1b
        pc = 0x86a908; continue;
      case 0x86a908:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 86a908: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 86a90b: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 86a911: mov ecx, dword ptr [edx + ecx*4]
        R.ecx = (((R.m.u8(((R.ecx + 0x42) | 0) >>> 0)) << 24 >> 24)) | 0; // 86a914: movsx ecx, byte ptr [ecx + 0x42]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 86a918: dec ecx
        if (R.zf) { pc = 0x86a926; continue; } // 86a919: je 0x86a926
        pc = 0x86a91b; continue;
      case 0x86a91b:
        R.edi = (0x190) | 0; // 86a91b: mov edi, 0x190
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 86a920: mov dword ptr [esp + 0x20], edi
        pc = 0x86a94f; continue; // 86a924: jmp 0x86a94f
      case 0x86a926:
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 86a926: mov edx, dword ptr [esi + 0x53]
        R.push(0x1); // 86a929: push 1
        R.push((R.edx >>> 0)); // 86a92b: push edx
        R.push((R.eax >>> 0)); // 86a92c: push eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0xc8); // 86a92d: mov dword ptr [esp + 0x2c], 0xc8
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 86a935: call 0x53d980
        R.edi = ((R.eax >>> 0)) | 0; // 86a93a: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 86a93c: add esp, 0xc
        R.edi = (R.neg((R.edi >>> 0), 32)) | 0; // 86a93f: neg edi
        R.edi = (R.sub((R.edi >>> 0), (R.edi >>> 0), 32, R.cf ? 1 : 0)) | 0; // 86a941: sbb edi, edi
        R.edi = (R.logic((R.edi >>> 0) & 0xffffff38, 32)) | 0; // 86a943: and edi, 0xffffff38
        R.edi = (R.add((R.edi >>> 0), 0x190, 32)) | 0; // 86a949: add edi, 0x190
        pc = 0x86a94f; continue;
      case 0x86a94f:
        R.ecx = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 86a94f: mov ecx, dword ptr [ebp + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86a952: xor eax, eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 86a954: cmp ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86a956: sete al
        R.ecx = ((R.eax >>> 0)) | 0; // 86a959: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 86a95b: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86a95e: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 86a960: lea ecx, [eax + ecx*2]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 86a963: add eax, ebx
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 86a965: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 86a968: mov ecx, dword ptr [esp + 0x14]
        R.ebp = (((R.eax + R.edx * 4 + 0x188) | 0)) | 0; // 86a96c: lea ebp, [eax + edx*4 + 0x188]
        R.eax = (((R.m.u16(((R.ecx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 86a973: movsx eax, word ptr [ecx + 0x69]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86a977: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 86a97a: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 86a97d: shl edx, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 86a980: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 86a984: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.1639344262295082; // 86a988: fmul qword ptr [0x96ff88]
        R.ftol(); // 86a98e: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 86a993: mov ecx, dword ptr [esp + 0x4a4]
        R.m.w16(((R.ebp) | 0) >>> 0, R.add(R.m.u16(((R.ebp) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 86a99a: add word ptr [ebp], ax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86a99e: xor eax, eax
        R.sub(R.m.u32(((R.ecx + 0x20) | 0) >>> 0), (R.esi >>> 0), 32); // 86a9a0: cmp dword ptr [ecx + 0x20], esi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86a9a3: sete al
        R.edx = ((R.eax >>> 0)) | 0; // 86a9a6: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 86a9a8: shl edx, 6
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 86a9ab: add edx, eax
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 86a9ad: lea ecx, [eax + edx*2]
        R.edx = (((R.ebx + R.eax) | 0)) | 0; // 86a9b0: lea edx, [ebx + eax]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 86a9b3: lea ecx, [ecx + ecx*2]
        R.ecx = (((R.edx + R.ecx * 4 + 0x188) | 0)) | 0; // 86a9b6: lea ecx, [edx + ecx*4 + 0x188]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 86a9bd: mov edx, dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86a9c1: mov ax, word ptr [edx + 0x69]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86a9c5: mov bp, word ptr [ecx]
        { const p = BigInt(((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(400); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 86a9c8: imul ax, ax, 0x190
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 86a9cd: cmp ax, bp
        if (R.cLE) { pc = 0x86a9d7; continue; } // 86a9d0: jle 0x86a9d7
        pc = 0x86a9d2; continue;
      case 0x86a9d2:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86a9d2: movsx eax, ax
        pc = 0x86a9e6; continue; // 86a9d5: jmp 0x86a9e6
      case 0x86a9d7:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2710, 16); // 86a9d7: cmp bp, 0x2710
        R.eax = (0x2710) | 0; // 86a9dc: mov eax, 0x2710
        if (!R.cLE) { pc = 0x86a9e6; continue; } // 86a9e1: jg 0x86a9e6
        pc = 0x86a9e3; continue;
      case 0x86a9e3:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86a9e3: movsx eax, bp
        pc = 0x86a9e6; continue;
      case 0x86a9e6:
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 86a9e6: mov word ptr [ecx], ax
        R.ecx = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 86a9e9: mov ecx, dword ptr [esp + 0x4a4]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86a9f0: xor eax, eax
        R.sub(R.m.u32(((R.ecx + 0x20) | 0) >>> 0), (R.esi >>> 0), 32); // 86a9f2: cmp dword ptr [ecx + 0x20], esi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86a9f5: sete al
        R.ecx = ((R.eax >>> 0)) | 0; // 86a9f8: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 86a9fa: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86a9fd: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 86a9ff: lea ecx, [eax + ecx*2]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 86aa02: add eax, ebx
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 86aa04: lea ecx, [ecx + ecx*2]
        R.ebp = (((R.eax + R.ecx * 4 + 0x18a) | 0)) | 0; // 86aa07: lea ebp, [eax + ecx*4 + 0x18a]
        R.ecx = (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 86aa0e: movsx ecx, word ptr [edx + 0x69]
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86aa12: movsx edx, di
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 86aa15: imul ecx, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 86aa18: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 86aa1c: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.1639344262295082; // 86aa20: fmul qword ptr [0x96ff88]
        R.ftol(); // 86aa26: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 86aa2b: mov edx, dword ptr [esp + 0x4a4]
        R.m.w16(((R.ebp) | 0) >>> 0, R.add(R.m.u16(((R.ebp) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 86aa32: add word ptr [ebp], ax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86aa36: xor eax, eax
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 86aa38: mov ebp, dword ptr [esp + 0x14]
        R.sub(R.m.u32(((R.edx + 0x20) | 0) >>> 0), (R.esi >>> 0), 32); // 86aa3c: cmp dword ptr [edx + 0x20], esi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86aa3f: sete al
        R.ecx = ((R.eax >>> 0)) | 0; // 86aa42: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 86aa44: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86aa47: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 86aa49: lea ecx, [eax + ecx*2]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 86aa4c: add eax, ebx
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 86aa4e: lea ecx, [ecx + ecx*2]
        R.ecx = (((R.eax + R.ecx * 4 + 0x18a) | 0)) | 0; // 86aa51: lea ecx, [eax + ecx*4 + 0x18a]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86aa58: mov ax, word ptr [ebp + 0x69]
        { const p = BigInt(((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(((((R.eax >>> 0) & 0xffff)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 86aa5c: imul ax, di
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86aa60: mov di, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 86aa63: cmp ax, di
        if (R.cLE) { pc = 0x86aa6d; continue; } // 86aa66: jle 0x86aa6d
        pc = 0x86aa68; continue;
      case 0x86aa68:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86aa68: movsx eax, ax
        pc = 0x86aa7c; continue; // 86aa6b: jmp 0x86aa7c
      case 0x86aa6d:
        R.sub(((R.edi >>> 0) & 0xffff), 0x2710, 16); // 86aa6d: cmp di, 0x2710
        R.eax = (0x2710) | 0; // 86aa72: mov eax, 0x2710
        if (!R.cLE) { pc = 0x86aa7c; continue; } // 86aa77: jg 0x86aa7c
        pc = 0x86aa79; continue;
      case 0x86aa79:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86aa79: movsx eax, di
        pc = 0x86aa7c; continue;
      case 0x86aa7c:
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 86aa7c: mov word ptr [ecx], ax
        R.ecx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 86aa7f: mov ecx, dword ptr [edx + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86aa82: xor eax, eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 86aa84: cmp ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86aa86: sete al
        R.ecx = ((R.eax >>> 0)) | 0; // 86aa89: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 86aa8b: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86aa8e: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 86aa90: lea ecx, [eax + ecx*2]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 86aa93: add eax, ebx
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 86aa95: lea edx, [ecx + ecx*2]
        R.ecx = (((R.m.u16(((R.ebp + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 86aa98: movsx ecx, word ptr [ebp + 0x69]
        R.edi = (((R.eax + R.edx * 4 + 0x18c) | 0)) | 0; // 86aa9c: lea edi, [eax + edx*4 + 0x18c]
        R.edx = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 86aaa3: movsx edx, word ptr [esp + 0x20]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 86aaa8: imul ecx, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 86aaab: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 86aaaf: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.1639344262295082; // 86aab3: fmul qword ptr [0x96ff88]
        R.ftol(); // 86aab9: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 86aabe: mov ecx, dword ptr [esp + 0x4a4]
        R.m.w16(((R.edi) | 0) >>> 0, R.add(R.m.u16(((R.edi) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 86aac5: add word ptr [edi], ax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86aac8: xor eax, eax
        R.sub(R.m.u32(((R.ecx + 0x20) | 0) >>> 0), (R.esi >>> 0), 32); // 86aaca: cmp dword ptr [ecx + 0x20], esi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86aacd: sete al
        R.edx = ((R.eax >>> 0)) | 0; // 86aad0: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 86aad2: shl edx, 6
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 86aad5: add edx, eax
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 86aad7: lea ecx, [eax + edx*2]
        R.edx = (((R.ebx + R.eax) | 0)) | 0; // 86aada: lea edx, [ebx + eax]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86aadd: mov ax, word ptr [ebp + 0x69]
        { const p = BigInt(((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) * BigInt(((((R.eax >>> 0) & 0xffff)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 86aae1: imul ax, word ptr [esp + 0x20]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 86aae7: lea ecx, [ecx + ecx*2]
        R.edx = (((R.edx + R.ecx * 4 + 0x18c) | 0)) | 0; // 86aaea: lea edx, [edx + ecx*4 + 0x18c]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86aaf1: mov cx, word ptr [edx]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 86aaf4: cmp ax, cx
        if (R.cLE) { pc = 0x86aafe; continue; } // 86aaf7: jle 0x86aafe
        pc = 0x86aaf9; continue;
      case 0x86aaf9:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86aaf9: movsx eax, ax
        pc = 0x86ab0d; continue; // 86aafc: jmp 0x86ab0d
      case 0x86aafe:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 86aafe: cmp cx, 0x2710
        R.eax = (0x2710) | 0; // 86ab03: mov eax, 0x2710
        if (!R.cLE) { pc = 0x86ab0d; continue; } // 86ab08: jg 0x86ab0d
        pc = 0x86ab0a; continue;
      case 0x86ab0a:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86ab0a: movsx eax, cx
        pc = 0x86ab0d; continue;
      case 0x86ab0d:
        R.ebp = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 86ab0d: mov ebp, dword ptr [esp + 0x4a4]
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86ab14: mov edi, dword ptr [esp + 0x10]
        R.m.w16(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 86ab18: mov word ptr [edx], ax
        pc = 0x86ab1b; continue;
      case 0x86ab1b:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 86ab1b: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86ab21: test eax, eax
        if (R.zf) { pc = 0x86ab48; continue; } // 86ab23: je 0x86ab48
        pc = 0x86ab25; continue;
      case 0x86ab25:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 86ab25: lea ecx, [esp + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86ab29: test ecx, ecx
        if (R.zf) { pc = 0x86ab48; continue; } // 86ab2b: je 0x86ab48
        pc = 0x86ab2d; continue;
      case 0x86ab2d:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86ab2d: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 86ab2f: mov eax, dword ptr [edi + 0xc]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 86ab32: lea ecx, [esp + 0x24]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 86ab36: lea eax, [eax + edx*8]
        R.push((R.ecx >>> 0)); // 86ab39: push ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86ab3a: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86ab3c: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86ab3f: push edx
        R.push((R.eax >>> 0)); // 86ab40: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86ab41: call 0x58e340
        pc = 0x86abb1; continue; // 86ab46: jmp 0x86abb1
      case 0x86ab48:
        R.eax = (((R.esp + 0x190) | 0)) | 0; // 86ab48: lea eax, [esp + 0x190]
        R.ecx = (((R.esp + 0x90) | 0)) | 0; // 86ab4f: lea ecx, [esp + 0x90]
        R.push((R.eax >>> 0)); // 86ab56: push eax
        R.push((R.ecx >>> 0)); // 86ab57: push ecx
        R.push(0x0); // 86ab58: push 0
        R.push(0x0); // 86ab5a: push 0
        R.push(0xa83b78); // 86ab5c: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86ab61: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86ab66: add esp, 0x14
        R.edx = (((R.esp + 0x190) | 0)) | 0; // 86ab69: lea edx, [esp + 0x190]
        R.eax = (((R.esp + 0x90) | 0)) | 0; // 86ab70: lea eax, [esp + 0x90]
        R.push(0x1010); // 86ab77: push 0x1010
        R.push((R.edx >>> 0)); // 86ab7c: push edx
        R.push((R.eax >>> 0)); // 86ab7d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86ab7e: call 0x90d130
        R.push((R.eax >>> 0)); // 86ab83: push eax
        R.push(0x9870e8); // 86ab84: push 0x9870e8
        R.push(0xae24d0); // 86ab89: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86ab8e: call 0x944c9f
        R.push(0x0); // 86ab93: push 0
        R.push(0xae24d0); // 86ab95: push 0xae24d0
        R.push(0x9870e0); // 86ab9a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86ab9f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86aba4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86aba7: mov dword ptr [0xb67a34], 0
        pc = 0x86abb1; continue;
      case 0x86abb1:
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 86abb1: mov ecx, dword ptr [esi + 0xcf]
        R.push(0x1); // 86abb7: push 1
        R.push((R.ecx >>> 0)); // 86abb9: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 86abba: mov ecx, edi
        R.call(0x86f5b0, { n: 2, thisEcx: true, calleeClean: true }); // 86abbc: call 0x86f5b0
        R.edi = ((R.eax >>> 0)) | 0; // 86abc1: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 86abc3: test edi, edi
        if (R.zf) { pc = 0x86ac37; continue; } // 86abc5: je 0x86ac37
        pc = 0x86abc7; continue;
      case 0x86abc7:
        R.m.w16(((R.edi + 0x8a) | 0) >>> 0, R.incdec(R.m.u16(((R.edi + 0x8a) | 0) >>> 0), 1, 16)); // 86abc7: inc word ptr [edi + 0x8a]
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 86abce: mov edx, dword ptr [ebp + 0x14]
        R.eax = (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 86abd1: movsx eax, word ptr [edx + 0x69]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 86abd5: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 86abd9: fild dword ptr [esp + 0x18]
        R.m.wf64(((R.esp + 0x18) | 0) >>> 0, R.st[0]); // 86abdd: fst qword ptr [esp + 0x18]
        R.fpush(4.0); // 86abe1: fld qword ptr [0x968938]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 86abe7: call 0x945ff0
        R.st[0] = R.st[0] * 0.5; // 86abec: fmul qword ptr [0x968968]
        R.ftol(); // 86abf2: call 0x945640
        R.edx = (R.m.u32(((R.edi + 0xb6) | 0) >>> 0)) | 0; // 86abf7: mov edx, dword ptr [edi + 0xb6]
        R.ecx = (R.m.u32(((R.edi + 0xca) | 0) >>> 0)) | 0; // 86abfd: mov ecx, dword ptr [edi + 0xca]
        R.ebp = ((R.eax >>> 0)) | 0; // 86ac03: mov ebp, eax
        R.push((R.esi >>> 0)); // 86ac05: push esi
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 86ac06: add edx, ebp
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 86ac08: add ecx, ebp
        R.m.w32(((R.edi + 0xb6) | 0) >>> 0, (R.edx >>> 0)); // 86ac0a: mov dword ptr [edi + 0xb6], edx
        R.m.w32(((R.edi + 0xca) | 0) >>> 0, (R.ecx >>> 0)); // 86ac10: mov dword ptr [edi + 0xca], ecx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 86ac16: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 86ac1b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86ac1e: test eax, eax
        if (R.zf) { pc = 0x86ac2a; continue; } // 86ac20: je 0x86ac2a
        pc = 0x86ac22; continue;
      case 0x86ac22:
        R.m.w32(((R.edi + 0xbe) | 0) >>> 0, R.add(R.m.u32(((R.edi + 0xbe) | 0) >>> 0), (R.ebp >>> 0), 32)); // 86ac22: add dword ptr [edi + 0xbe], ebp
        pc = 0x86ac30; continue; // 86ac28: jmp 0x86ac30
      case 0x86ac2a:
        R.m.w32(((R.edi + 0xba) | 0) >>> 0, R.add(R.m.u32(((R.edi + 0xba) | 0) >>> 0), (R.ebp >>> 0), 32)); // 86ac2a: add dword ptr [edi + 0xba], ebp
        pc = 0x86ac30; continue;
      case 0x86ac30:
        R.ebp = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 86ac30: mov ebp, dword ptr [esp + 0x4a4]
        pc = 0x86ac37; continue;
      case 0x86ac37:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86ac37: mov edi, dword ptr [esp + 0x10]
        pc = 0x86ac3b; continue;
      case 0x86ac3b:
        R.eax = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 86ac3b: mov eax, dword ptr [esi + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86ac41: test eax, eax
        if (R.zf) { pc = 0x86acd5; continue; } // 86ac43: je 0x86acd5
        pc = 0x86ac49; continue;
      case 0x86ac49:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 86ac49: lea ecx, [esp + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86ac4d: test ecx, ecx
        if (R.zf) { pc = 0x86ac6c; continue; } // 86ac4f: je 0x86ac6c
        pc = 0x86ac51; continue;
      case 0x86ac51:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86ac51: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 86ac53: mov eax, dword ptr [edi + 0xc]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 86ac56: lea ecx, [esp + 0x24]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 86ac5a: lea eax, [eax + edx*8]
        R.push((R.ecx >>> 0)); // 86ac5d: push ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86ac5e: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86ac60: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86ac63: push edx
        R.push((R.eax >>> 0)); // 86ac64: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86ac65: call 0x58e340
        pc = 0x86acd5; continue; // 86ac6a: jmp 0x86acd5
      case 0x86ac6c:
        R.eax = (((R.esp + 0x90) | 0)) | 0; // 86ac6c: lea eax, [esp + 0x90]
        R.ecx = (((R.esp + 0x190) | 0)) | 0; // 86ac73: lea ecx, [esp + 0x190]
        R.push((R.eax >>> 0)); // 86ac7a: push eax
        R.push((R.ecx >>> 0)); // 86ac7b: push ecx
        R.push(0x0); // 86ac7c: push 0
        R.push(0x0); // 86ac7e: push 0
        R.push(0xa83b78); // 86ac80: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86ac85: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86ac8a: add esp, 0x14
        R.edx = (((R.esp + 0x90) | 0)) | 0; // 86ac8d: lea edx, [esp + 0x90]
        R.eax = (((R.esp + 0x190) | 0)) | 0; // 86ac94: lea eax, [esp + 0x190]
        R.push(0x1010); // 86ac9b: push 0x1010
        R.push((R.edx >>> 0)); // 86aca0: push edx
        R.push((R.eax >>> 0)); // 86aca1: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86aca2: call 0x90d130
        R.push((R.eax >>> 0)); // 86aca7: push eax
        R.push(0x9870e8); // 86aca8: push 0x9870e8
        R.push(0xae24d0); // 86acad: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86acb2: call 0x944c9f
        R.push(0x0); // 86acb7: push 0
        R.push(0xae24d0); // 86acb9: push 0xae24d0
        R.push(0x9870e0); // 86acbe: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86acc3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86acc8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86accb: mov dword ptr [0xb67a34], 0
        pc = 0x86acd5; continue;
      case 0x86acd5:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), 32); // 86acd5: cmp esi, dword ptr [ebp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86acd8: setne al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 86acdb: movsx eax, al
        R.ecx = ((R.eax >>> 0)) | 0; // 86acde: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 86ace0: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86ace3: add ecx, eax
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 86ace5: add ebx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 86ace7: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 86acea: lea edx, [ecx + ecx*2]
        R.edi = (((R.ebx + R.edx * 4 + 0x190) | 0)) | 0; // 86aced: lea edi, [ebx + edx*4 + 0x190]
        R.ebx = (0x14) | 0; // 86acf4: mov ebx, 0x14
        pc = 0x86acf9; continue;
      case 0x86acf9:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86acf9: mov eax, dword ptr [edi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 86acfb: cmp eax, -1
        if (R.zf) { pc = 0x86adc9; continue; } // 86acfe: je 0x86adc9
        pc = 0x86ad04; continue;
      case 0x86ad04:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 86ad04: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 86ad07: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 86ad0a: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 86ad0d: mov eax, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 86ad12: lea eax, [eax + edx*2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86ad15: test eax, eax
        if (R.zf) { pc = 0x86ad29; continue; } // 86ad17: je 0x86ad29
        pc = 0x86ad19; continue;
      case 0x86ad19:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 86ad19: mov ecx, dword ptr [0xae2364]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86ad1f: mov edx, dword ptr [eax]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 86ad21: cmp edx, ecx
        if (!R.cL) { pc = 0x86adc9; continue; } // 86ad23: jge 0x86adc9
        pc = 0x86ad29; continue;
      case 0x86ad29:
        R.sub((R.eax >>> 0), R.m.u32(((R.esi + 0xcf) | 0) >>> 0), 32); // 86ad29: cmp eax, dword ptr [esi + 0xcf]
        if (R.zf) { pc = 0x86adc9; continue; } // 86ad2f: je 0x86adc9
        pc = 0x86ad35; continue;
      case 0x86ad35:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86ad35: test eax, eax
        if (R.zf) { pc = 0x86ad60; continue; } // 86ad37: je 0x86ad60
        pc = 0x86ad39; continue;
      case 0x86ad39:
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 86ad39: lea edx, [esp + 0x24]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 86ad3d: test edx, edx
        if (R.zf) { pc = 0x86ad60; continue; } // 86ad3f: je 0x86ad60
        pc = 0x86ad41; continue;
      case 0x86ad41:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86ad41: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86ad45: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 86ad47: mov edx, dword ptr [ecx + 0xc]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 86ad4a: mov ecx, dword ptr [ecx]
        R.eax = (((R.edx + R.eax * 8) | 0)) | 0; // 86ad4c: lea eax, [edx + eax*8]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 86ad4f: lea edx, [esp + 0x24]
        R.push((R.edx >>> 0)); // 86ad53: push edx
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86ad54: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86ad57: push edx
        R.push((R.eax >>> 0)); // 86ad58: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86ad59: call 0x58e340
        pc = 0x86adc9; continue; // 86ad5e: jmp 0x86adc9
      case 0x86ad60:
        R.eax = (((R.esp + 0x90) | 0)) | 0; // 86ad60: lea eax, [esp + 0x90]
        R.ecx = (((R.esp + 0x190) | 0)) | 0; // 86ad67: lea ecx, [esp + 0x190]
        R.push((R.eax >>> 0)); // 86ad6e: push eax
        R.push((R.ecx >>> 0)); // 86ad6f: push ecx
        R.push(0x0); // 86ad70: push 0
        R.push(0x0); // 86ad72: push 0
        R.push(0xa83b78); // 86ad74: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86ad79: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86ad7e: add esp, 0x14
        R.edx = (((R.esp + 0x90) | 0)) | 0; // 86ad81: lea edx, [esp + 0x90]
        R.eax = (((R.esp + 0x190) | 0)) | 0; // 86ad88: lea eax, [esp + 0x190]
        R.push(0x1010); // 86ad8f: push 0x1010
        R.push((R.edx >>> 0)); // 86ad94: push edx
        R.push((R.eax >>> 0)); // 86ad95: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86ad96: call 0x90d130
        R.push((R.eax >>> 0)); // 86ad9b: push eax
        R.push(0x9870e8); // 86ad9c: push 0x9870e8
        R.push(0xae24d0); // 86ada1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86ada6: call 0x944c9f
        R.push(0x0); // 86adab: push 0
        R.push(0xae24d0); // 86adad: push 0xae24d0
        R.push(0x9870e0); // 86adb2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86adb7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86adbc: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86adbf: mov dword ptr [0xb67a34], 0
        pc = 0x86adc9; continue;
      case 0x86adc9:
        R.edi = (R.add((R.edi >>> 0), 0x49, 32)) | 0; // 86adc9: add edi, 0x49
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 86adcc: dec ebx
        if (!R.zf) { pc = 0x86acf9; continue; } // 86adcd: jne 0x86acf9
        pc = 0x86add3; continue;
      case 0x86add3:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 86add3: xor ebp, ebp
        R.ebx = (((R.esi + 0xd7) | 0)) | 0; // 86add5: lea ebx, [esi + 0xd7]
        pc = 0x86addb; continue;
      case 0x86addb:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 86addb: mov ecx, dword ptr [esp + 0x14]
        R.eax = (((R.m.u16(((R.ecx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 86addf: movsx eax, word ptr [ecx + 0x69]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86ade3: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 86ade6: lea edx, [eax + eax*4]
        R.eax = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 86ade9: movsx eax, word ptr [esi + 0x80]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 86adf0: shl edx, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 86adf3: cmp edx, eax
        if (R.cL) { pc = 0x86aef6; continue; } // 86adf5: jl 0x86aef6
        pc = 0x86adfb; continue;
      case 0x86adfb:
        R.edi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 86adfb: mov edi, dword ptr [ebx]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 86adfd: test edi, edi
        if (R.zf) { pc = 0x86aee9; continue; } // 86adff: je 0x86aee9
        pc = 0x86ae05; continue;
      case 0x86ae05:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 86ae05: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86ae08: test eax, eax
        if (R.zf) { pc = 0x86aee9; continue; } // 86ae0a: je 0x86aee9
        pc = 0x86ae10; continue;
      case 0x86ae10:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 86ae10: mov ecx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86ae16: mov eax, dword ptr [edi]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 86ae18: cmp eax, ecx
        if (!R.cL) { pc = 0x86aee9; continue; } // 86ae1a: jge 0x86aee9
        pc = 0x86ae20; continue;
      case 0x86ae20:
        R.sub((R.edi >>> 0), R.m.u32(((R.esi + 0xcf) | 0) >>> 0), 32); // 86ae20: cmp edi, dword ptr [esi + 0xcf]
        if (R.zf) { pc = 0x86aee9; continue; } // 86ae26: je 0x86aee9
        pc = 0x86ae2c; continue;
      case 0x86ae2c:
        R.push(0x1); // 86ae2c: push 1
        R.push(0xf); // 86ae2e: push 0xf
        R.push((R.edi >>> 0)); // 86ae30: push edi
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 86ae31: call 0x544710
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 86ae36: mov ecx, dword ptr [0xae1050]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 86ae3c: add esp, 0xc
        R.push((R.esi >>> 0)); // 86ae3f: push esi
        R.push((R.edi >>> 0)); // 86ae40: push edi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 86ae41: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86ae46: test eax, eax
        if (R.zf) { pc = 0x86aee9; continue; } // 86ae48: je 0x86aee9
        pc = 0x86ae4e; continue;
      case 0x86ae4e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86ae4e: mov cl, byte ptr [eax + 0x44]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 86ae51: movsx edx, cl
        R.edx = (R.add((R.edx >>> 0), 0x64, 32)) | 0; // 86ae54: add edx, 0x64
        R.sub((R.edx >>> 0), 0x64, 32); // 86ae57: cmp edx, 0x64
        if (R.cLE) { pc = 0x86ae62; continue; } // 86ae5a: jle 0x86ae62
        pc = 0x86ae5c; continue;
      case 0x86ae5c:
        R.m.w8(((R.eax + 0x44) | 0) >>> 0, 0x64); // 86ae5c: mov byte ptr [eax + 0x44], 0x64
        pc = 0x86ae73; continue; // 86ae60: jmp 0x86ae73
      case 0x86ae62:
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 86ae62: cmp edx, -0x64
        if (!R.cL) { pc = 0x86ae6d; continue; } // 86ae65: jge 0x86ae6d
        pc = 0x86ae67; continue;
      case 0x86ae67:
        R.m.w8(((R.eax + 0x44) | 0) >>> 0, 0x9c); // 86ae67: mov byte ptr [eax + 0x44], 0x9c
        pc = 0x86ae73; continue; // 86ae6b: jmp 0x86ae73
      case 0x86ae6d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0x64, 8)) & 0xff) << 0)) | 0; // 86ae6d: add cl, 0x64
        R.m.w8(((R.eax + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 86ae70: mov byte ptr [eax + 0x44], cl
        pc = 0x86ae73; continue;
      case 0x86ae73:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86ae73: mov cl, byte ptr [eax + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shr(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 86ae76: shr cl, 4
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 86ae79: test cl, cl
        if (R.cLE) { pc = 0x86aee9; continue; } // 86ae7b: jle 0x86aee9
        pc = 0x86ae7d; continue;
      case 0x86ae7d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 86ae7d: cmp cl, 3
        if (R.cLE) { pc = 0x86ae87; continue; } // 86ae80: jle 0x86ae87
        pc = 0x86ae82; continue;
      case 0x86ae82:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 86ae82: cmp cl, 5
        if (!R.zf) { pc = 0x86aee9; continue; } // 86ae85: jne 0x86aee9
        pc = 0x86ae87; continue;
      case 0x86ae87:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 86ae87: mov ecx, dword ptr [0xde1f54]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86ae8d: test ecx, ecx
        if (R.zf) { pc = 0x86aee9; continue; } // 86ae8f: je 0x86aee9
        pc = 0x86ae91; continue;
      case 0x86ae91:
        R.edx = (R.m.u32(((R.eax + 0x29) | 0) >>> 0)) | 0; // 86ae91: mov edx, dword ptr [eax + 0x29]
        R.eax = (R.m.u32(((R.eax + 0x25) | 0) >>> 0)) | 0; // 86ae94: mov eax, dword ptr [eax + 0x25]
        R.push((R.edx >>> 0)); // 86ae97: push edx
        R.push((R.eax >>> 0)); // 86ae98: push eax
        R.ecx = (0xae2c90) | 0; // 86ae99: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 86ae9e: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x12c, 32); // 86aea3: cmp eax, 0x12c
        if (R.cLE) { pc = 0x86aee9; continue; } // 86aea8: jle 0x86aee9
        pc = 0x86aeaa; continue;
      case 0x86aeaa:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 86aeaa: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 86aeb0: push 0
        R.push(0x0); // 86aeb2: push 0
        R.push((R.edi >>> 0)); // 86aeb4: push edi
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 86aeb5: mov ecx, dword ptr [ecx + 0x856]
        R.push((R.esi >>> 0)); // 86aebb: push esi
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 86aebc: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86aec1: test eax, eax
        if (R.zf) { pc = 0x86aee9; continue; } // 86aec3: je 0x86aee9
        pc = 0x86aec5; continue;
      case 0x86aec5:
        R.edx = (R.m.u32(((R.eax + 0xf) | 0) >>> 0)) | 0; // 86aec5: mov edx, dword ptr [eax + 0xf]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86aec8: mov eax, dword ptr [edi]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 86aeca: cmp edx, eax
        if (!R.zf) { pc = 0x86aee9; continue; } // 86aecc: jne 0x86aee9
        pc = 0x86aece; continue;
      case 0x86aece:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 86aece: mov ecx, dword ptr [0xae1050]
        R.push(0x1); // 86aed4: push 1
        R.push(0x3ff00000); // 86aed6: push 0x3ff00000
        R.push(0x0); // 86aedb: push 0
        R.push(0xffffffff); // 86aedd: push -1
        R.push(0x0); // 86aedf: push 0
        R.push(0x0); // 86aee1: push 0
        R.push((R.edi >>> 0)); // 86aee3: push edi
        R.call(0x4cda70, { n: 7, thisEcx: true, calleeClean: true }); // 86aee4: call 0x4cda70
        pc = 0x86aee9; continue;
      case 0x86aee9:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 86aee9: inc ebp
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 86aeea: add ebx, 4
        R.sub((R.ebp >>> 0), 0x32, 32); // 86aeed: cmp ebp, 0x32
        if (R.cL) { pc = 0x86addb; continue; } // 86aef0: jl 0x86addb
        pc = 0x86aef6; continue;
      case 0x86aef6:
        R.edi = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 86aef6: mov edi, dword ptr [esp + 0x4a4]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 86aefd: mov ecx, dword ptr [0xb74318]
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 86af03: mov eax, dword ptr [edi + 0x14]
        R.push((R.eax >>> 0)); // 86af06: push eax
        R.call(0x76d940, { n: 1, thisEcx: false, calleeClean: true }); // 86af07: call 0x76d940
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86af0c: test eax, eax
        if (R.zf) { pc = 0x86af1f; continue; } // 86af0e: je 0x86af1f
        pc = 0x86af10; continue;
      case 0x86af10:
        R.ecx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 86af10: mov ecx, dword ptr [edi + 0x14]
        R.push((R.ecx >>> 0)); // 86af13: push ecx
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 86af14: mov ecx, dword ptr [0xb74318]
        R.call(0x774f30, { n: 1, thisEcx: true, calleeClean: true }); // 86af1a: call 0x774f30
        pc = 0x86af1f; continue;
      case 0x86af1f:
        R.ecx = (((R.esp + 0x5c) | 0)) | 0; // 86af1f: lea ecx, [esp + 0x5c]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 86af23: call 0x54a110
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 86af28: lea edx, [esp + 0x18]
        R.push(0xae2c90); // 86af2c: push 0xae2c90
        R.push((R.edx >>> 0)); // 86af31: push edx
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 86af32: lea ecx, [esp + 0x64]
        R.m.w8(((R.esp + 0x4a0) | 0) >>> 0, 0x1); // 86af36: mov byte ptr [esp + 0x4a0], 1
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86af3e: call 0x417c10
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 86af43: mov edi, dword ptr [esp + 0x14]
        R.m.w8(((R.esp + 0x64) | 0) >>> 0, 0x0); // 86af47: mov byte ptr [esp + 0x64], 0
        R.ecx = (((R.esp + 0x5c) | 0)) | 0; // 86af4c: lea ecx, [esp + 0x5c]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86af50: mov eax, dword ptr [edi]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86af52: test ecx, ecx
        R.m.w32(((R.esp + 0x65) | 0) >>> 0, (R.eax >>> 0)); // 86af54: mov dword ptr [esp + 0x65], eax
        if (R.zf) { pc = 0x86af7a; continue; } // 86af58: je 0x86af7a
        pc = 0x86af5a; continue;
      case 0x86af5a:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86af5a: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86af5e: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 86af60: mov eax, dword ptr [ecx + 0x10]
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 86af63: mov ecx, dword ptr [ecx + 4]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 86af66: lea eax, [eax + edx*8]
        R.edx = (((R.esp + 0x5c) | 0)) | 0; // 86af69: lea edx, [esp + 0x5c]
        R.push((R.edx >>> 0)); // 86af6d: push edx
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86af6e: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86af71: push edx
        R.push((R.eax >>> 0)); // 86af72: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86af73: call 0x58e340
        pc = 0x86afe3; continue; // 86af78: jmp 0x86afe3
      case 0x86af7a:
        R.eax = (((R.esp + 0x90) | 0)) | 0; // 86af7a: lea eax, [esp + 0x90]
        R.ecx = (((R.esp + 0x190) | 0)) | 0; // 86af81: lea ecx, [esp + 0x190]
        R.push((R.eax >>> 0)); // 86af88: push eax
        R.push((R.ecx >>> 0)); // 86af89: push ecx
        R.push(0x0); // 86af8a: push 0
        R.push(0x0); // 86af8c: push 0
        R.push(0xa83b78); // 86af8e: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86af93: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86af98: add esp, 0x14
        R.edx = (((R.esp + 0x90) | 0)) | 0; // 86af9b: lea edx, [esp + 0x90]
        R.eax = (((R.esp + 0x190) | 0)) | 0; // 86afa2: lea eax, [esp + 0x190]
        R.push(0x102c); // 86afa9: push 0x102c
        R.push((R.edx >>> 0)); // 86afae: push edx
        R.push((R.eax >>> 0)); // 86afaf: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86afb0: call 0x90d130
        R.push((R.eax >>> 0)); // 86afb5: push eax
        R.push(0x9870e8); // 86afb6: push 0x9870e8
        R.push(0xae24d0); // 86afbb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86afc0: call 0x944c9f
        R.push(0x0); // 86afc5: push 0
        R.push(0xae24d0); // 86afc7: push 0xae24d0
        R.push(0x9870e0); // 86afcc: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86afd1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86afd6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86afd9: mov dword ptr [0xb67a34], 0
        pc = 0x86afe3; continue;
      case 0x86afe3:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 86afe3: mov ecx, dword ptr [0xb6b7c8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86afe9: test ecx, ecx
        if (R.zf) { pc = 0x86b091; continue; } // 86afeb: je 0x86b091
        pc = 0x86aff1; continue;
      case 0x86aff1:
        R.sub(R.m.u16(((R.edi + 0x69) | 0) >>> 0), 0xa, 16); // 86aff1: cmp word ptr [edi + 0x69], 0xa
        if (R.cLE) { pc = 0x86b091; continue; } // 86aff6: jle 0x86b091
        pc = 0x86affc; continue;
      case 0x86affc:
        R.push(0x1); // 86affc: push 1
        R.push((R.edi >>> 0)); // 86affe: push edi
        R.push((R.esi >>> 0)); // 86afff: push esi
        R.call(0x75c390, { n: 3, thisEcx: false, calleeClean: true }); // 86b000: call 0x75c390
        R.sub(R.m.u16(((R.edi + 0x69) | 0) >>> 0), 0xc, 16); // 86b005: cmp word ptr [edi + 0x69], 0xc
        if (!R.cLE) { pc = 0x86b017; continue; } // 86b00a: jg 0x86b017
        pc = 0x86b00c; continue;
      case 0x86b00c:
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0x9c4, 16); // 86b00c: cmp word ptr [esi + 0x80], 0x9c4
        if (!R.cL) { pc = 0x86b091; continue; } // 86b015: jge 0x86b091
        pc = 0x86b017; continue;
      case 0x86b017:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 86b017: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x3); // 86b01d: push 3
        R.push((R.edi >>> 0)); // 86b01f: push edi
        R.push((R.esi >>> 0)); // 86b020: push esi
        R.call(0x75c390, { n: 3, thisEcx: false, calleeClean: true }); // 86b021: call 0x75c390
        pc = 0x86b091; continue; // 86b026: jmp 0x86b091
      case 0x86b028:
        R.ecx = (((R.esp + 0x290) | 0)) | 0; // 86b028: lea ecx, [esp + 0x290]
        R.edx = (((R.esp + 0x390) | 0)) | 0; // 86b02f: lea edx, [esp + 0x390]
        R.push((R.ecx >>> 0)); // 86b036: push ecx
        R.push((R.edx >>> 0)); // 86b037: push edx
        R.push(0x0); // 86b038: push 0
        R.push(0x0); // 86b03a: push 0
        R.push(0xa83b78); // 86b03c: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86b041: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86b046: add esp, 0x14
        R.eax = (((R.esp + 0x290) | 0)) | 0; // 86b049: lea eax, [esp + 0x290]
        R.ecx = (((R.esp + 0x390) | 0)) | 0; // 86b050: lea ecx, [esp + 0x390]
        R.push(0x51e); // 86b057: push 0x51e
        R.push((R.eax >>> 0)); // 86b05c: push eax
        R.push((R.ecx >>> 0)); // 86b05d: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86b05e: call 0x90d130
        R.push((R.eax >>> 0)); // 86b063: push eax
        R.push(0x9870e8); // 86b064: push 0x9870e8
        R.push(0xae24d0); // 86b069: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86b06e: call 0x944c9f
        R.push(0x0); // 86b073: push 0
        R.push(0xae24d0); // 86b075: push 0xae24d0
        R.push(0x9870e0); // 86b07a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86b07f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86b084: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86b087: mov dword ptr [0xb67a34], 0
        pc = 0x86b091; continue;
      case 0x86b091:
        R.ecx = (R.m.u32(((R.esp + 0x490) | 0) >>> 0)) | 0; // 86b091: mov ecx, dword ptr [esp + 0x490]
        R.edi = (R.pop()) | 0; // 86b098: pop edi
        R.esi = (R.pop()) | 0; // 86b099: pop esi
        R.ebp = (R.pop()) | 0; // 86b09a: pop ebp
        R.ebx = (R.pop()) | 0; // 86b09b: pop ebx
        /* fs */ // 86b09c: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x48c, 32)) | 0; // 86b0a3: add esp, 0x48c
        return R.ret(3); // 86b0a9: ret 0xc
      default: throw new Error(`f_86a800: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
