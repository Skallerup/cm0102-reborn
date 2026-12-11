// 0x444930 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 449590=3c, 452710=2tc, 4528d0=2tc, 452cb0=2tc, 4b02e0=2, 4b0700=1, 53b900=1, 5409b0=1, 547870=3, 547a10=3, 54a110=0t, 54cc30=3tc, 5c6710=1tc, 5e8290=9, 669950=0t, 7c1e30=4tcf, 7c2150=3cf, 7c3920=2c, 7c47b0=2c, 7e4750=4, 7e4920=2, 7e4a30=2, 7e4b00=2, 7e4be0=2, 7e6f20=1c, 8cca10=2tc, 90d130=0, 944c9f=0, 944cff=9t, 945ff0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_444930(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x444930;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x444930:
        R.push((R.ebp >>> 0)); // 444930: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 444931: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 444933: and esp, 0xfffffff8
        R.push(0xffffffff); // 444936: push -1
        R.push(0x955037); // 444938: push 0x955037
        R.eax = (0) | 0; // 44493d: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 444943: push eax
        /* fs */ // 444944: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x4a4, 32)) | 0; // 44494b: sub esp, 0x4a4
        R.push((R.ebx >>> 0)); // 444951: push ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 444952: mov dword ptr [esp + 0x10], ecx
        R.push((R.esi >>> 0)); // 444956: push esi
        R.push((R.edi >>> 0)); // 444957: push edi
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 444958: lea ecx, [esp + 0x20]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 44495c: call 0x54a110
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 444961: mov esi, dword ptr [ebp + 8]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 444964: xor edi, edi
        R.ebx = (0x1) | 0; // 444966: mov ebx, 1
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 44496b: cmp esi, edi
        R.m.w32(((R.esp + 0x4b8) | 0) >>> 0, (R.edi >>> 0)); // 44496d: mov dword ptr [esp + 0x4b8], edi
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.ebx >>> 0)); // 444974: mov dword ptr [esp + 0x6c], ebx
        if (!R.zf) { pc = 0x4449b0; continue; } // 444978: jne 0x4449b0
        pc = 0x44497a; continue;
      case 0x44497a:
        R.eax = (((R.esp + 0x2b0) | 0)) | 0; // 44497a: lea eax, [esp + 0x2b0]
        R.ecx = (((R.esp + 0x3b0) | 0)) | 0; // 444981: lea ecx, [esp + 0x3b0]
        R.push((R.eax >>> 0)); // 444988: push eax
        R.push((R.ecx >>> 0)); // 444989: push ecx
        R.push((R.edi >>> 0)); // 44498a: push edi
        R.push((R.edi >>> 0)); // 44498b: push edi
        R.push(0x98b6a0); // 44498c: push 0x98b6a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 444991: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 444996: add esp, 0x14
        R.edx = (((R.esp + 0x2b0) | 0)) | 0; // 444999: lea edx, [esp + 0x2b0]
        R.eax = (((R.esp + 0x3b0) | 0)) | 0; // 4449a0: lea eax, [esp + 0x3b0]
        R.push(0x10c); // 4449a7: push 0x10c
        R.push((R.edx >>> 0)); // 4449ac: push edx
        R.push((R.eax >>> 0)); // 4449ad: push eax
        pc = 0x444a15; continue; // 4449ae: jmp 0x444a15
      case 0x4449b0:
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4449b0: mov ecx, dword ptr [esi + 0x14]
        R.push((R.ecx >>> 0)); // 4449b3: push ecx
        R.ecx = (R.m.u32(((0xb74434) | 0) >>> 0)) | 0; // 4449b4: mov ecx, dword ptr [0xb74434]
        R.call(0x7e6f20, { n: 1, thisEcx: false, calleeClean: true }); // 4449ba: call 0x7e6f20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4449bf: test eax, eax
        if (R.zf) { pc = 0x4449dc; continue; } // 4449c1: je 0x4449dc
        pc = 0x4449c3; continue;
      case 0x4449c3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4449c3: xor eax, eax
        R.ecx = (R.m.u32(((R.esp + 0x4b0) | 0) >>> 0)) | 0; // 4449c5: mov ecx, dword ptr [esp + 0x4b0]
        /* fs */ // 4449cc: mov dword ptr fs:[0], ecx
        R.edi = (R.pop()) | 0; // 4449d3: pop edi
        R.esi = (R.pop()) | 0; // 4449d4: pop esi
        R.ebx = (R.pop()) | 0; // 4449d5: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 4449d6: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 4449d8: pop ebp
        return R.ret(2); // 4449d9: ret 8
      case 0x4449dc:
        R.sub(R.m.u32(((R.ebp + 0xc) | 0) >>> 0), (R.edi >>> 0), 32); // 4449dc: cmp dword ptr [ebp + 0xc], edi
        if (!R.zf) { pc = 0x444a5c; continue; } // 4449df: jne 0x444a5c
        pc = 0x4449e1; continue;
      case 0x4449e1:
        R.edx = (((R.esp + 0x3b0) | 0)) | 0; // 4449e1: lea edx, [esp + 0x3b0]
        R.eax = (((R.esp + 0x2b0) | 0)) | 0; // 4449e8: lea eax, [esp + 0x2b0]
        R.push((R.edx >>> 0)); // 4449ef: push edx
        R.push((R.eax >>> 0)); // 4449f0: push eax
        R.push((R.edi >>> 0)); // 4449f1: push edi
        R.push((R.edi >>> 0)); // 4449f2: push edi
        R.push(0x98b6a0); // 4449f3: push 0x98b6a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4449f8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4449fd: add esp, 0x14
        R.ecx = (((R.esp + 0x3b0) | 0)) | 0; // 444a00: lea ecx, [esp + 0x3b0]
        R.edx = (((R.esp + 0x2b0) | 0)) | 0; // 444a07: lea edx, [esp + 0x2b0]
        R.push(0x11b); // 444a0e: push 0x11b
        R.push((R.ecx >>> 0)); // 444a13: push ecx
        R.push((R.edx >>> 0)); // 444a14: push edx
        pc = 0x444a15; continue;
      case 0x444a15:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 444a15: call 0x90d130
        R.push((R.eax >>> 0)); // 444a1a: push eax
        R.push(0x9870e8); // 444a1b: push 0x9870e8
        R.push(0xae24d0); // 444a20: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 444a25: call 0x944c9f
        R.push((R.edi >>> 0)); // 444a2a: push edi
        R.push(0xae24d0); // 444a2b: push 0xae24d0
        R.push(0x9870e0); // 444a30: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 444a35: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 444a3a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 444a3d: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 444a43: xor eax, eax
        R.ecx = (R.m.u32(((R.esp + 0x4b0) | 0) >>> 0)) | 0; // 444a45: mov ecx, dword ptr [esp + 0x4b0]
        /* fs */ // 444a4c: mov dword ptr fs:[0], ecx
        R.edi = (R.pop()) | 0; // 444a53: pop edi
        R.esi = (R.pop()) | 0; // 444a54: pop esi
        R.ebx = (R.pop()) | 0; // 444a55: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 444a56: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 444a58: pop ebp
        return R.ret(2); // 444a59: ret 8
      case 0x444a5c:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 444a5c: mov eax, dword ptr [esi + 0x14]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 444a5f: cmp eax, edi
        if (R.zf) { pc = 0x444a9c; continue; } // 444a61: je 0x444a9c
        pc = 0x444a63; continue;
      case 0x444a63:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 444a63: mov ax, word ptr [eax + 0x69]
        R.sub(R.m.u16(((R.esi + 0x32) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 444a67: cmp word ptr [esi + 0x32], di
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.eax >>> 0)); // 444a6b: mov dword ptr [esp + 0x6c], eax
        if (!R.zf) { pc = 0x444a93; continue; } // 444a6f: jne 0x444a93
        pc = 0x444a71; continue;
      case 0x444a71:
        R.sub(R.m.u16(((R.esi + 0x30) | 0) >>> 0), 0x96, 16); // 444a71: cmp word ptr [esi + 0x30], 0x96
        if (!R.zf) { pc = 0x444a93; continue; } // 444a77: jne 0x444a93
        pc = 0x444a79; continue;
      case 0x444a79:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 444a79: movsx eax, ax
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.eax >>> 0)); // 444a7c: mov dword ptr [esp + 0x68], eax
        R.fpush(R.m.s32(((R.esp + 0x68) | 0) >>> 0)); // 444a80: fild dword ptr [esp + 0x68]
        R.st[0] = R.st[0] * 1.5; // 444a84: fmul qword ptr [0x968940]
        R.ftol(); // 444a8a: call 0x945640
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.eax >>> 0)); // 444a8f: mov dword ptr [esp + 0x6c], eax
        pc = 0x444a93; continue;
      case 0x444a93:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 444a93: cmp ax, bx
        if (!R.cL) { pc = 0x444a9c; continue; } // 444a96: jge 0x444a9c
        pc = 0x444a98; continue;
      case 0x444a98:
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.ebx >>> 0)); // 444a98: mov dword ptr [esp + 0x6c], ebx
        pc = 0x444a9c; continue;
      case 0x444a9c:
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.edi >>> 0)); // 444a9c: mov dword ptr [esp + 0x64], edi
        pc = 0x444aa0; continue;
      case 0x444aa0:
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 444aa0: mov ecx, dword ptr [esp + 0x64]
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 444aa4: mov eax, dword ptr [ebp + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 444aa7: test ecx, ecx
        if (!R.zf) { pc = 0x44590e; continue; } // 444aa9: jne 0x44590e
        pc = 0x444aaf; continue;
      case 0x444aaf:
        R.esi = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 444aaf: mov esi, dword ptr [eax + 0x1c]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 444ab2: mov dword ptr [esp + 0xc], esi
        pc = 0x444ab6; continue;
      case 0x444ab6:
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 444ab6: mov eax, dword ptr [eax + 0x20]
        pc = 0x444ab9; continue;
      case 0x444ab9:
        R.sub(R.m.u32(((R.esi + 0xb3) | 0) >>> 0), (R.eax >>> 0), 32); // 444ab9: cmp dword ptr [esi + 0xb3], eax
        if (R.zf) { pc = 0x444adb; continue; } // 444abf: je 0x444adb
        pc = 0x444ac1; continue;
      case 0x444ac1:
        R.sub(R.m.u32(((R.esi + 0xb7) | 0) >>> 0), (R.eax >>> 0), 32); // 444ac1: cmp dword ptr [esi + 0xb7], eax
        if (R.zf) { pc = 0x444adb; continue; } // 444ac7: je 0x444adb
        pc = 0x444ac9; continue;
      case 0x444ac9:
        R.ecx = (R.m.u32(((R.esi + 0xbb) | 0) >>> 0)) | 0; // 444ac9: mov ecx, dword ptr [esi + 0xbb]
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, 0x0); // 444acf: mov dword ptr [esp + 0x68], 0
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 444ad7: cmp ecx, eax
        if (!R.zf) { pc = 0x444ae3; continue; } // 444ad9: jne 0x444ae3
        pc = 0x444adb; continue;
      case 0x444adb:
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, 0x1); // 444adb: mov dword ptr [esp + 0x68], 1
        pc = 0x444ae3; continue;
      case 0x444ae3:
        R.push((R.eax >>> 0)); // 444ae3: push eax
        R.push((R.esi >>> 0)); // 444ae4: push esi
        R.call(0x4b02e0, { n: 2, thisEcx: false, calleeClean: false }); // 444ae5: call 0x4b02e0
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 444aea: mov ebx, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 444aee: add esp, 8
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 444af1: xor ecx, ecx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 444af3: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 444af5: setg cl
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.ecx >>> 0)); // 444af8: mov dword ptr [esp + 0x84], ecx
        R.push(0x1); // 444aff: push 1
        R.push((R.esi >>> 0)); // 444b01: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 444b02: mov ecx, ebx
        R.call(0x4528d0, { n: 2, thisEcx: true, calleeClean: true }); // 444b04: call 0x4528d0
        R.push(0x1); // 444b09: push 1
        R.push((R.esi >>> 0)); // 444b0b: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 444b0c: mov ecx, ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 444b0e: mov dword ptr [esp + 0x18], eax
        R.call(0x452710, { n: 2, thisEcx: true, calleeClean: true }); // 444b12: call 0x452710
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 444b17: mov dword ptr [esp + 0x14], eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 444b1b: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 444b1d: lea ecx, [eax + eax*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 444b20: lea edx, [ecx + ecx*8]
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 444b23: mov ecx, dword ptr [ebp + 8]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 444b26: shl edx, 1
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 444b28: sub edx, eax
        R.eax = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 444b2a: mov eax, dword ptr [ebx + 0x1c]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 444b2d: lea edi, [eax + edx*2]
        R.edx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 444b30: mov edx, dword ptr [ecx + 0x14]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 444b33: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 444b39: push edx
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.edi >>> 0)); // 444b3a: mov dword ptr [esp + 0x58], edi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 444b3e: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 444b43: test eax, eax
        if (R.zf) { pc = 0x444b5c; continue; } // 444b45: je 0x444b5c
        pc = 0x444b47; continue;
      case 0x444b47:
        R.push((R.esi >>> 0)); // 444b47: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 444b48: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 444b4d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 444b50: test eax, eax
        if (R.zf) { pc = 0x445de6; continue; } // 444b52: je 0x445de6
        pc = 0x444b58; continue;
      case 0x444b58:
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 444b58: mov esi, dword ptr [esp + 0xc]
        pc = 0x444b5c; continue;
      case 0x444b5c:
        R.push((R.esi >>> 0)); // 444b5c: push esi
        R.call(0x669950, { n: 0, thisEcx: true, calleeClean: false }); // 444b5d: call 0x669950
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444b62: mov dl, byte ptr [edi + 0x10]
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 444b65: mov ecx, dword ptr [ebp + 8]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 444b68: mov dword ptr [esp + 0x54], eax
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 444b6c: lea eax, [esp + 0x24]
        R.push((R.eax >>> 0)); // 444b70: push eax
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 444b71: inc dl
        R.push((R.esi >>> 0)); // 444b73: push esi
        R.push((R.ecx >>> 0)); // 444b74: push ecx
        R.m.w8(((R.edi + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 444b75: mov byte ptr [edi + 0x10], dl
        R.call(0x7e4750, { n: 4, thisEcx: false, calleeClean: false }); // 444b78: call 0x7e4750
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444b7d: mov al, byte ptr [esp + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 444b81: add esp, 0x10
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 444b84: cmp al, 1
        if (!R.zf) { pc = 0x444bb7; continue; } // 444b86: jne 0x444bb7
        pc = 0x444b88; continue;
      case 0x444b88:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444b88: mov cl, byte ptr [edi + 0x11]
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 444b8b: mov edx, dword ptr [ebp + 0xc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 444b8e: inc cl
        R.m.w16(((R.edi + 0x12) | 0) >>> 0, R.incdec(R.m.u16(((R.edi + 0x12) | 0) >>> 0), 1, 16)); // 444b90: inc word ptr [edi + 0x12]
        R.m.w8(((R.edi + 0x11) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 444b94: mov byte ptr [edi + 0x11], cl
        R.eax = (R.m.u32(((R.edx + 0x34) | 0) >>> 0)) | 0; // 444b97: mov eax, dword ptr [edx + 0x34]
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 444b9a: mov edx, dword ptr [edi + 0x14]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 444b9d: add edx, eax
        R.eax = ((R.edx >>> 0)) | 0; // 444b9f: mov eax, edx
        R.m.w32(((R.edi + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 444ba1: mov dword ptr [edi + 0x14], edx
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 444ba4: movsx ecx, cl
        R.edx = R.eax < 0 ? -1 : 0; // 444ba7: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 444ba8: idiv ecx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 444baa: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.ecx + 0x77) | 0) >>> 0, (R.eax >>> 0)); // 444bae: mov dword ptr [ecx + 0x77], eax
        R.m.w16(((R.ecx + 0x7b) | 0) >>> 0, 0x0); // 444bb1: mov word ptr [ecx + 0x7b], 0
        pc = 0x444bb7; continue;
      case 0x444bb7:
        R.push(0x1); // 444bb7: push 1
        R.push((R.esi >>> 0)); // 444bb9: push esi
        R.push(0x3); // 444bba: push 3
        R.ecx = ((R.ebx >>> 0)) | 0; // 444bbc: mov ecx, ebx
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 444bbe: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 444bc3: test eax, eax
        if (R.zf) { pc = 0x444d17; continue; } // 444bc5: je 0x444d17
        pc = 0x444bcb; continue;
      case 0x444bcb:
        R.sub(R.m.u8(((R.esp + 0x30) | 0) >>> 0), 0x1, 8); // 444bcb: cmp byte ptr [esp + 0x30], 1
        if (!R.zf) { pc = 0x444d17; continue; } // 444bd0: jne 0x444d17
        pc = 0x444bd6; continue;
      case 0x444bd6:
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 444bd6: mov edx, dword ptr [ebp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x34) | 0) >>> 0)) | 0; // 444bd9: mov eax, dword ptr [edx + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 444bdc: test eax, eax
        if (R.cLE) { pc = 0x444d17; continue; } // 444bde: jle 0x444d17
        pc = 0x444be4; continue;
      case 0x444be4:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 444be4: mov ecx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ecx + 0xe) | 0) >>> 0)) | 0; // 444be8: mov ecx, dword ptr [ecx + 0xe]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 444beb: cmp ecx, -1
        if (R.zf) { pc = 0x444bf8; continue; } // 444bee: je 0x444bf8
        pc = 0x444bf0; continue;
      case 0x444bf0:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 444bf0: cmp eax, ecx
        if (R.cLE) { pc = 0x444d13; continue; } // 444bf2: jle 0x444d13
        pc = 0x444bf8; continue;
      case 0x444bf8:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 444bf8: mov esi, dword ptr [esp + 0x10]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 444bfc: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 444c00: push edx
        R.m.w32(((R.esi + 0xe) | 0) >>> 0, (R.eax >>> 0)); // 444c01: mov dword ptr [esi + 0xe], eax
        R.esi = (R.add((R.esi >>> 0), 0x12, 32)) | 0; // 444c04: add esi, 0x12
        R.eax = (((R.esp + 0x204) | 0)) | 0; // 444c07: lea eax, [esp + 0x204]
        R.ecx = ((R.esi >>> 0)) | 0; // 444c0e: mov ecx, esi
        R.push((R.eax >>> 0)); // 444c10: push eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 444c11: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 444c16: mov ecx, dword ptr [esp + 0x28]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 444c1a: mov dword ptr [esi + 8], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 444c1d: mov dx, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 444c22: mov word ptr [esi + 0xc], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 444c26: mov ax, word ptr [esp + 0x2e]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 444c2b: mov word ptr [esi + 0xe], ax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444c2f: mov cl, byte ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 444c33: mov byte ptr [esi + 0x10], cl
        R.edx = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 444c36: mov edx, dword ptr [esp + 0x31]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.edx >>> 0)); // 444c3a: mov dword ptr [esi + 0x11], edx
        R.eax = (R.m.u32(((R.esp + 0x35) | 0) >>> 0)) | 0; // 444c3d: mov eax, dword ptr [esp + 0x35]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.eax >>> 0)); // 444c41: mov dword ptr [esi + 0x15], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444c44: mov cl, byte ptr [esp + 0x39]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 444c48: mov byte ptr [esi + 0x19], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444c4b: mov dl, byte ptr [esp + 0x3a]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 444c4f: mov ecx, dword ptr [esp + 0x14]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 444c53: mov byte ptr [esi + 0x1a], dl
        R.eax = (R.m.u32(((R.esp + 0x3b) | 0) >>> 0)) | 0; // 444c56: mov eax, dword ptr [esp + 0x3b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 444c5a: mov dword ptr [esi + 0x1b], eax
        R.eax = (R.m.u32(((R.ecx + 0xe) | 0) >>> 0)) | 0; // 444c5d: mov eax, dword ptr [ecx + 0xe]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 444c60: cmp eax, -1
        if (R.zf) { pc = 0x444c71; continue; } // 444c63: je 0x444c71
        pc = 0x444c65; continue;
      case 0x444c65:
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 444c65: mov edx, dword ptr [ebp + 0xc]
        R.sub(R.m.u32(((R.edx + 0x34) | 0) >>> 0), (R.eax >>> 0), 32); // 444c68: cmp dword ptr [edx + 0x34], eax
        if (R.cLE) { pc = 0x444d13; continue; } // 444c6b: jle 0x444d13
        pc = 0x444c71; continue;
      case 0x444c71:
        R.sub(R.m.u16(((R.edi + 0x12) | 0) >>> 0), 0x32, 16); // 444c71: cmp word ptr [edi + 0x12], 0x32
        if (R.cL) { pc = 0x444cac; continue; } // 444c76: jl 0x444cac
        pc = 0x444c78; continue;
      case 0x444c78:
        R.edx = (R.m.u32(((R.ebx + 0x2c) | 0) >>> 0)) | 0; // 444c78: mov edx, dword ptr [ebx + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 444c7b: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 444c7d: test edx, edx
        if (R.cLE) { pc = 0x444c9c; continue; } // 444c7f: jle 0x444c9c
        pc = 0x444c81; continue;
      case 0x444c81:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 444c81: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 444c85: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 444c87: mov eax, dword ptr [ebx + 0x24]
        pc = 0x444c8a; continue;
      case 0x444c8a:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 444c8a: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x444c94; continue; } // 444c8c: jne 0x444c94
        pc = 0x444c8e; continue;
      case 0x444c8e:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x3, 8); // 444c8e: cmp byte ptr [eax + 4], 3
        if (R.zf) { pc = 0x444cac; continue; } // 444c92: je 0x444cac
        pc = 0x444c94; continue;
      case 0x444c94:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 444c94: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 444c95: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 444c98: cmp ecx, edx
        if (R.cL) { pc = 0x444c8a; continue; } // 444c9a: jl 0x444c8a
        pc = 0x444c9c; continue;
      case 0x444c9c:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 444c9c: mov ecx, dword ptr [esp + 0xc]
        R.push(0x3); // 444ca0: push 3
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 444ca2: mov edx, dword ptr [ecx]
        R.ecx = ((R.ebx >>> 0)) | 0; // 444ca4: mov ecx, ebx
        R.push((R.edx >>> 0)); // 444ca6: push edx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 444ca7: call 0x452cb0
        pc = 0x444cac; continue;
      case 0x444cac:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 444cac: mov eax, dword ptr [ebp + 0xc]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 444caf: mov esi, dword ptr [esp + 0x14]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 444cb3: lea edx, [esp + 0x20]
        R.esi = (R.add((R.esi >>> 0), 0x12, 32)) | 0; // 444cb7: add esi, 0x12
        R.ecx = (R.m.u32(((R.eax + 0x34) | 0) >>> 0)) | 0; // 444cba: mov ecx, dword ptr [eax + 0x34]
        R.eax = (((R.esp + 0x298) | 0)) | 0; // 444cbd: lea eax, [esp + 0x298]
        R.m.w32(((R.esi + -0x4) | 0) >>> 0, (R.ecx >>> 0)); // 444cc4: mov dword ptr [esi - 4], ecx
        R.push((R.edx >>> 0)); // 444cc7: push edx
        R.push((R.eax >>> 0)); // 444cc8: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 444cc9: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 444ccb: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 444cd0: mov ecx, dword ptr [esp + 0x28]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 444cd4: mov dword ptr [esi + 8], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 444cd7: mov dx, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 444cdc: mov word ptr [esi + 0xc], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 444ce0: mov ax, word ptr [esp + 0x2e]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 444ce5: mov word ptr [esi + 0xe], ax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444ce9: mov cl, byte ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 444ced: mov byte ptr [esi + 0x10], cl
        R.edx = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 444cf0: mov edx, dword ptr [esp + 0x31]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.edx >>> 0)); // 444cf4: mov dword ptr [esi + 0x11], edx
        R.eax = (R.m.u32(((R.esp + 0x35) | 0) >>> 0)) | 0; // 444cf7: mov eax, dword ptr [esp + 0x35]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.eax >>> 0)); // 444cfb: mov dword ptr [esi + 0x15], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444cfe: mov cl, byte ptr [esp + 0x39]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 444d02: mov byte ptr [esi + 0x19], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444d05: mov dl, byte ptr [esp + 0x3a]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 444d09: mov byte ptr [esi + 0x1a], dl
        R.eax = (R.m.u32(((R.esp + 0x3b) | 0) >>> 0)) | 0; // 444d0c: mov eax, dword ptr [esp + 0x3b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 444d10: mov dword ptr [esi + 0x1b], eax
        pc = 0x444d13; continue;
      case 0x444d13:
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 444d13: mov esi, dword ptr [esp + 0xc]
        pc = 0x444d17; continue;
      case 0x444d17:
        R.push(0x1); // 444d17: push 1
        R.push((R.esi >>> 0)); // 444d19: push esi
        R.push(0x4); // 444d1a: push 4
        R.ecx = ((R.ebx >>> 0)) | 0; // 444d1c: mov ecx, ebx
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 444d1e: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 444d23: test eax, eax
        if (R.zf) { pc = 0x444e73; continue; } // 444d25: je 0x444e73
        pc = 0x444d2b; continue;
      case 0x444d2b:
        R.sub(R.m.u8(((R.esp + 0x30) | 0) >>> 0), 0x1, 8); // 444d2b: cmp byte ptr [esp + 0x30], 1
        if (!R.zf) { pc = 0x444e73; continue; } // 444d30: jne 0x444e73
        pc = 0x444d36; continue;
      case 0x444d36:
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 444d36: mov ecx, dword ptr [ebp + 0xc]
        R.eax = (R.m.u32(((R.ecx + 0x38) | 0) >>> 0)) | 0; // 444d39: mov eax, dword ptr [ecx + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 444d3c: test eax, eax
        if (R.cLE) { pc = 0x444e73; continue; } // 444d3e: jle 0x444e73
        pc = 0x444d44; continue;
      case 0x444d44:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 444d44: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.edx + 0x31) | 0) >>> 0)) | 0; // 444d48: mov ecx, dword ptr [edx + 0x31]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 444d4b: cmp ecx, -1
        if (R.zf) { pc = 0x444d58; continue; } // 444d4e: je 0x444d58
        pc = 0x444d50; continue;
      case 0x444d50:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 444d50: cmp eax, ecx
        if (R.cLE) { pc = 0x444e73; continue; } // 444d52: jle 0x444e73
        pc = 0x444d58; continue;
      case 0x444d58:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 444d58: mov esi, dword ptr [esp + 0x10]
        R.ecx = (((R.esp + 0xe0) | 0)) | 0; // 444d5c: lea ecx, [esp + 0xe0]
        R.m.w32(((R.esi + 0x31) | 0) >>> 0, (R.eax >>> 0)); // 444d63: mov dword ptr [esi + 0x31], eax
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 444d66: lea eax, [esp + 0x20]
        R.esi = (R.add((R.esi >>> 0), 0x35, 32)) | 0; // 444d6a: add esi, 0x35
        R.push((R.eax >>> 0)); // 444d6d: push eax
        R.push((R.ecx >>> 0)); // 444d6e: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 444d6f: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 444d71: call 0x417c10
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 444d76: mov edx, dword ptr [esp + 0x28]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 444d7a: mov dword ptr [esi + 8], edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 444d7d: mov ax, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 444d82: mov word ptr [esi + 0xc], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 444d86: mov cx, word ptr [esp + 0x2e]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 444d8b: mov word ptr [esi + 0xe], cx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444d8f: mov dl, byte ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 444d93: mov byte ptr [esi + 0x10], dl
        R.eax = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 444d96: mov eax, dword ptr [esp + 0x31]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.eax >>> 0)); // 444d9a: mov dword ptr [esi + 0x11], eax
        R.ecx = (R.m.u32(((R.esp + 0x35) | 0) >>> 0)) | 0; // 444d9d: mov ecx, dword ptr [esp + 0x35]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.ecx >>> 0)); // 444da1: mov dword ptr [esi + 0x15], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444da4: mov dl, byte ptr [esp + 0x39]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 444da8: mov byte ptr [esi + 0x19], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444dab: mov al, byte ptr [esp + 0x3a]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 444daf: mov edx, dword ptr [esp + 0x14]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 444db3: mov byte ptr [esi + 0x1a], al
        R.ecx = (R.m.u32(((R.esp + 0x3b) | 0) >>> 0)) | 0; // 444db6: mov ecx, dword ptr [esp + 0x3b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.ecx >>> 0)); // 444dba: mov dword ptr [esi + 0x1b], ecx
        R.eax = (R.m.u32(((R.edx + 0x31) | 0) >>> 0)) | 0; // 444dbd: mov eax, dword ptr [edx + 0x31]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 444dc0: cmp eax, -1
        if (R.zf) { pc = 0x444dd1; continue; } // 444dc3: je 0x444dd1
        pc = 0x444dc5; continue;
      case 0x444dc5:
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 444dc5: mov ecx, dword ptr [ebp + 0xc]
        R.sub(R.m.u32(((R.ecx + 0x38) | 0) >>> 0), (R.eax >>> 0), 32); // 444dc8: cmp dword ptr [ecx + 0x38], eax
        if (R.cLE) { pc = 0x444e73; continue; } // 444dcb: jle 0x444e73
        pc = 0x444dd1; continue;
      case 0x444dd1:
        R.sub(R.m.u16(((R.edi + 0x12) | 0) >>> 0), 0x32, 16); // 444dd1: cmp word ptr [edi + 0x12], 0x32
        if (R.cL) { pc = 0x444e0c; continue; } // 444dd6: jl 0x444e0c
        pc = 0x444dd8; continue;
      case 0x444dd8:
        R.edx = (R.m.u32(((R.ebx + 0x2c) | 0) >>> 0)) | 0; // 444dd8: mov edx, dword ptr [ebx + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 444ddb: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 444ddd: test edx, edx
        if (R.cLE) { pc = 0x444dfc; continue; } // 444ddf: jle 0x444dfc
        pc = 0x444de1; continue;
      case 0x444de1:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 444de1: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 444de5: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 444de7: mov eax, dword ptr [ebx + 0x24]
        pc = 0x444dea; continue;
      case 0x444dea:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 444dea: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x444df4; continue; } // 444dec: jne 0x444df4
        pc = 0x444dee; continue;
      case 0x444dee:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x4, 8); // 444dee: cmp byte ptr [eax + 4], 4
        if (R.zf) { pc = 0x444e0c; continue; } // 444df2: je 0x444e0c
        pc = 0x444df4; continue;
      case 0x444df4:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 444df4: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 444df5: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 444df8: cmp ecx, edx
        if (R.cL) { pc = 0x444dea; continue; } // 444dfa: jl 0x444dea
        pc = 0x444dfc; continue;
      case 0x444dfc:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 444dfc: mov ecx, dword ptr [esp + 0xc]
        R.push(0x4); // 444e00: push 4
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 444e02: mov edx, dword ptr [ecx]
        R.ecx = ((R.ebx >>> 0)) | 0; // 444e04: mov ecx, ebx
        R.push((R.edx >>> 0)); // 444e06: push edx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 444e07: call 0x452cb0
        pc = 0x444e0c; continue;
      case 0x444e0c:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 444e0c: mov eax, dword ptr [ebp + 0xc]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 444e0f: mov esi, dword ptr [esp + 0x14]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 444e13: lea edx, [esp + 0x20]
        R.esi = (R.add((R.esi >>> 0), 0x35, 32)) | 0; // 444e17: add esi, 0x35
        R.ecx = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 444e1a: mov ecx, dword ptr [eax + 0x38]
        R.eax = (((R.esp + 0x1d0) | 0)) | 0; // 444e1d: lea eax, [esp + 0x1d0]
        R.m.w32(((R.esi + -0x4) | 0) >>> 0, (R.ecx >>> 0)); // 444e24: mov dword ptr [esi - 4], ecx
        R.push((R.edx >>> 0)); // 444e27: push edx
        R.push((R.eax >>> 0)); // 444e28: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 444e29: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 444e2b: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 444e30: mov ecx, dword ptr [esp + 0x28]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 444e34: mov dword ptr [esi + 8], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 444e37: mov dx, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 444e3c: mov word ptr [esi + 0xc], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 444e40: mov ax, word ptr [esp + 0x2e]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 444e45: mov word ptr [esi + 0xe], ax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444e49: mov cl, byte ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 444e4d: mov byte ptr [esi + 0x10], cl
        R.edx = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 444e50: mov edx, dword ptr [esp + 0x31]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.edx >>> 0)); // 444e54: mov dword ptr [esi + 0x11], edx
        R.eax = (R.m.u32(((R.esp + 0x35) | 0) >>> 0)) | 0; // 444e57: mov eax, dword ptr [esp + 0x35]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.eax >>> 0)); // 444e5b: mov dword ptr [esi + 0x15], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444e5e: mov cl, byte ptr [esp + 0x39]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 444e62: mov byte ptr [esi + 0x19], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444e65: mov dl, byte ptr [esp + 0x3a]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 444e69: mov byte ptr [esi + 0x1a], dl
        R.eax = (R.m.u32(((R.esp + 0x3b) | 0) >>> 0)) | 0; // 444e6c: mov eax, dword ptr [esp + 0x3b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 444e70: mov dword ptr [esi + 0x1b], eax
        pc = 0x444e73; continue;
      case 0x444e73:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 444e73: mov ecx, dword ptr [esp + 0xc]
        R.push(0x1); // 444e77: push 1
        R.push((R.ecx >>> 0)); // 444e79: push ecx
        R.push(0x5); // 444e7a: push 5
        R.ecx = ((R.ebx >>> 0)) | 0; // 444e7c: mov ecx, ebx
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 444e7e: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 444e83: test eax, eax
        if (R.zf) { pc = 0x444fd3; continue; } // 444e85: je 0x444fd3
        pc = 0x444e8b; continue;
      case 0x444e8b:
        R.sub(R.m.u8(((R.esp + 0x30) | 0) >>> 0), 0x1, 8); // 444e8b: cmp byte ptr [esp + 0x30], 1
        if (!R.zf) { pc = 0x444fd3; continue; } // 444e90: jne 0x444fd3
        pc = 0x444e96; continue;
      case 0x444e96:
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 444e96: mov edx, dword ptr [ebp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x34) | 0) >>> 0)) | 0; // 444e99: mov eax, dword ptr [edx + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 444e9c: test eax, eax
        if (R.cLE) { pc = 0x444fd3; continue; } // 444e9e: jle 0x444fd3
        pc = 0x444ea4; continue;
      case 0x444ea4:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 444ea4: mov ecx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ecx + 0x54) | 0) >>> 0)) | 0; // 444ea8: mov ecx, dword ptr [ecx + 0x54]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 444eab: cmp ecx, -1
        if (R.zf) { pc = 0x444eb8; continue; } // 444eae: je 0x444eb8
        pc = 0x444eb0; continue;
      case 0x444eb0:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 444eb0: cmp eax, ecx
        if (!R.cL) { pc = 0x444fd3; continue; } // 444eb2: jge 0x444fd3
        pc = 0x444eb8; continue;
      case 0x444eb8:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 444eb8: mov esi, dword ptr [esp + 0x10]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 444ebc: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 444ec0: push edx
        R.m.w32(((R.esi + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 444ec1: mov dword ptr [esi + 0x54], eax
        R.esi = (R.add((R.esi >>> 0), 0x58, 32)) | 0; // 444ec4: add esi, 0x58
        R.eax = (((R.esp + 0xf4) | 0)) | 0; // 444ec7: lea eax, [esp + 0xf4]
        R.ecx = ((R.esi >>> 0)) | 0; // 444ece: mov ecx, esi
        R.push((R.eax >>> 0)); // 444ed0: push eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 444ed1: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 444ed6: mov ecx, dword ptr [esp + 0x28]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 444eda: mov dword ptr [esi + 8], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 444edd: mov dx, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 444ee2: mov word ptr [esi + 0xc], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 444ee6: mov ax, word ptr [esp + 0x2e]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 444eeb: mov word ptr [esi + 0xe], ax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444eef: mov cl, byte ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 444ef3: mov byte ptr [esi + 0x10], cl
        R.edx = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 444ef6: mov edx, dword ptr [esp + 0x31]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.edx >>> 0)); // 444efa: mov dword ptr [esi + 0x11], edx
        R.eax = (R.m.u32(((R.esp + 0x35) | 0) >>> 0)) | 0; // 444efd: mov eax, dword ptr [esp + 0x35]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.eax >>> 0)); // 444f01: mov dword ptr [esi + 0x15], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444f04: mov cl, byte ptr [esp + 0x39]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 444f08: mov byte ptr [esi + 0x19], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444f0b: mov dl, byte ptr [esp + 0x3a]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 444f0f: mov ecx, dword ptr [esp + 0x14]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 444f13: mov byte ptr [esi + 0x1a], dl
        R.eax = (R.m.u32(((R.esp + 0x3b) | 0) >>> 0)) | 0; // 444f16: mov eax, dword ptr [esp + 0x3b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 444f1a: mov dword ptr [esi + 0x1b], eax
        R.eax = (R.m.u32(((R.ecx + 0x54) | 0) >>> 0)) | 0; // 444f1d: mov eax, dword ptr [ecx + 0x54]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 444f20: cmp eax, -1
        if (R.zf) { pc = 0x444f31; continue; } // 444f23: je 0x444f31
        pc = 0x444f25; continue;
      case 0x444f25:
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 444f25: mov edx, dword ptr [ebp + 0xc]
        R.sub(R.m.u32(((R.edx + 0x34) | 0) >>> 0), (R.eax >>> 0), 32); // 444f28: cmp dword ptr [edx + 0x34], eax
        if (!R.cL) { pc = 0x444fd3; continue; } // 444f2b: jge 0x444fd3
        pc = 0x444f31; continue;
      case 0x444f31:
        R.sub(R.m.u16(((R.edi + 0x12) | 0) >>> 0), 0x32, 16); // 444f31: cmp word ptr [edi + 0x12], 0x32
        if (R.cL) { pc = 0x444f6c; continue; } // 444f36: jl 0x444f6c
        pc = 0x444f38; continue;
      case 0x444f38:
        R.edx = (R.m.u32(((R.ebx + 0x2c) | 0) >>> 0)) | 0; // 444f38: mov edx, dword ptr [ebx + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 444f3b: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 444f3d: test edx, edx
        if (R.cLE) { pc = 0x444f5c; continue; } // 444f3f: jle 0x444f5c
        pc = 0x444f41; continue;
      case 0x444f41:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 444f41: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 444f45: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 444f47: mov eax, dword ptr [ebx + 0x24]
        pc = 0x444f4a; continue;
      case 0x444f4a:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 444f4a: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x444f54; continue; } // 444f4c: jne 0x444f54
        pc = 0x444f4e; continue;
      case 0x444f4e:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x5, 8); // 444f4e: cmp byte ptr [eax + 4], 5
        if (R.zf) { pc = 0x444f6c; continue; } // 444f52: je 0x444f6c
        pc = 0x444f54; continue;
      case 0x444f54:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 444f54: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 444f55: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 444f58: cmp ecx, edx
        if (R.cL) { pc = 0x444f4a; continue; } // 444f5a: jl 0x444f4a
        pc = 0x444f5c; continue;
      case 0x444f5c:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 444f5c: mov ecx, dword ptr [esp + 0xc]
        R.push(0x5); // 444f60: push 5
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 444f62: mov edx, dword ptr [ecx]
        R.ecx = ((R.ebx >>> 0)) | 0; // 444f64: mov ecx, ebx
        R.push((R.edx >>> 0)); // 444f66: push edx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 444f67: call 0x452cb0
        pc = 0x444f6c; continue;
      case 0x444f6c:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 444f6c: mov eax, dword ptr [ebp + 0xc]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 444f6f: mov esi, dword ptr [esp + 0x14]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 444f73: lea edx, [esp + 0x20]
        R.esi = (R.add((R.esi >>> 0), 0x58, 32)) | 0; // 444f77: add esi, 0x58
        R.ecx = (R.m.u32(((R.eax + 0x34) | 0) >>> 0)) | 0; // 444f7a: mov ecx, dword ptr [eax + 0x34]
        R.eax = (((R.esp + 0x280) | 0)) | 0; // 444f7d: lea eax, [esp + 0x280]
        R.m.w32(((R.esi + -0x4) | 0) >>> 0, (R.ecx >>> 0)); // 444f84: mov dword ptr [esi - 4], ecx
        R.push((R.edx >>> 0)); // 444f87: push edx
        R.push((R.eax >>> 0)); // 444f88: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 444f89: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 444f8b: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 444f90: mov ecx, dword ptr [esp + 0x28]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 444f94: mov dword ptr [esi + 8], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 444f97: mov dx, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 444f9c: mov word ptr [esi + 0xc], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 444fa0: mov ax, word ptr [esp + 0x2e]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 444fa5: mov word ptr [esi + 0xe], ax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444fa9: mov cl, byte ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 444fad: mov byte ptr [esi + 0x10], cl
        R.edx = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 444fb0: mov edx, dword ptr [esp + 0x31]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.edx >>> 0)); // 444fb4: mov dword ptr [esi + 0x11], edx
        R.eax = (R.m.u32(((R.esp + 0x35) | 0) >>> 0)) | 0; // 444fb7: mov eax, dword ptr [esp + 0x35]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.eax >>> 0)); // 444fbb: mov dword ptr [esi + 0x15], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444fbe: mov cl, byte ptr [esp + 0x39]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 444fc2: mov byte ptr [esi + 0x19], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444fc5: mov dl, byte ptr [esp + 0x3a]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 444fc9: mov byte ptr [esi + 0x1a], dl
        R.eax = (R.m.u32(((R.esp + 0x3b) | 0) >>> 0)) | 0; // 444fcc: mov eax, dword ptr [esp + 0x3b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 444fd0: mov dword ptr [esi + 0x1b], eax
        pc = 0x444fd3; continue;
      case 0x444fd3:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 444fd3: mov ecx, dword ptr [esp + 0xc]
        R.push(0x1); // 444fd7: push 1
        R.push((R.ecx >>> 0)); // 444fd9: push ecx
        R.push(0x7); // 444fda: push 7
        R.ecx = ((R.ebx >>> 0)) | 0; // 444fdc: mov ecx, ebx
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 444fde: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 444fe3: test eax, eax
        if (R.zf) { pc = 0x44514c; continue; } // 444fe5: je 0x44514c
        pc = 0x444feb; continue;
      case 0x444feb:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444feb: mov dl, byte ptr [esp + 0x39]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 444fef: mov al, byte ptr [esp + 0x3a]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 444ff3: cmp dl, al
        if (R.cLE) { pc = 0x44514c; continue; } // 444ff5: jle 0x44514c
        pc = 0x444ffb; continue;
      case 0x444ffb:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 444ffb: mov eax, dword ptr [esp + 0x10]
        R.sub(R.m.u32(((R.eax + 0x85) | 0) >>> 0), 0xffffffff, 32); // 444fff: cmp dword ptr [eax + 0x85], -1
        if (R.zf) { pc = 0x445021; continue; } // 445006: je 0x445021
        pc = 0x445008; continue;
      case 0x445008:
        R.eax = (R.add((R.eax >>> 0), 0x7d, 32)) | 0; // 445008: add eax, 0x7d
        R.push((R.eax >>> 0)); // 44500b: push eax
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 44500c: lea eax, [esp + 0x24]
        R.push((R.eax >>> 0)); // 445010: push eax
        R.call(0x7e4a30, { n: 2, thisEcx: false, calleeClean: false }); // 445011: call 0x7e4a30
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 445016: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 445019: test eax, eax
        if (R.zf) { pc = 0x44514c; continue; } // 44501b: je 0x44514c
        pc = 0x445021; continue;
      case 0x445021:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 445021: mov ecx, dword ptr [esp + 0x10]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 445025: lea edx, [esp + 0x20]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 445029: lea eax, [esp + 0x100]
        R.push((R.edx >>> 0)); // 445030: push edx
        R.esi = (((R.ecx + 0x7d) | 0)) | 0; // 445031: lea esi, [ecx + 0x7d]
        R.push((R.eax >>> 0)); // 445034: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 445035: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445037: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 44503c: mov ecx, dword ptr [esp + 0x28]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 445040: mov dword ptr [esi + 8], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 445043: mov dx, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 445048: mov word ptr [esi + 0xc], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 44504c: mov ax, word ptr [esp + 0x2e]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 445051: mov word ptr [esi + 0xe], ax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 445055: mov cl, byte ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 445059: mov byte ptr [esi + 0x10], cl
        R.edx = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 44505c: mov edx, dword ptr [esp + 0x31]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.edx >>> 0)); // 445060: mov dword ptr [esi + 0x11], edx
        R.eax = (R.m.u32(((R.esp + 0x35) | 0) >>> 0)) | 0; // 445063: mov eax, dword ptr [esp + 0x35]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.eax >>> 0)); // 445067: mov dword ptr [esi + 0x15], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44506a: mov cl, byte ptr [esp + 0x39]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 44506e: mov byte ptr [esi + 0x19], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 445071: mov dl, byte ptr [esp + 0x3a]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 445075: mov ecx, dword ptr [esp + 0x14]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 445079: mov byte ptr [esi + 0x1a], dl
        R.eax = (R.m.u32(((R.esp + 0x3b) | 0) >>> 0)) | 0; // 44507c: mov eax, dword ptr [esp + 0x3b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 445080: mov dword ptr [esi + 0x1b], eax
        R.eax = (R.m.u32(((R.ecx + 0x85) | 0) >>> 0)) | 0; // 445083: mov eax, dword ptr [ecx + 0x85]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 445089: cmp eax, -1
        if (R.zf) { pc = 0x4450a9; continue; } // 44508c: je 0x4450a9
        pc = 0x44508e; continue;
      case 0x44508e:
        R.edx = ((R.ecx >>> 0)) | 0; // 44508e: mov edx, ecx
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 445090: lea eax, [esp + 0x20]
        R.edx = (R.add((R.edx >>> 0), 0x7d, 32)) | 0; // 445094: add edx, 0x7d
        R.push((R.edx >>> 0)); // 445097: push edx
        R.push((R.eax >>> 0)); // 445098: push eax
        R.call(0x7e4a30, { n: 2, thisEcx: false, calleeClean: false }); // 445099: call 0x7e4a30
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 44509e: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4450a1: test eax, eax
        if (R.zf) { pc = 0x44514c; continue; } // 4450a3: je 0x44514c
        pc = 0x4450a9; continue;
      case 0x4450a9:
        R.ecx = (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) << 24 >> 24)) | 0; // 4450a9: movsx ecx, byte ptr [esp + 0x3a]
        R.edx = (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) << 24 >> 24)) | 0; // 4450ae: movsx edx, byte ptr [esp + 0x39]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4450b3: sub edx, ecx
        R.sub((R.edx >>> 0), 0x6, 32); // 4450b5: cmp edx, 6
        if (R.cL) { pc = 0x4450ee; continue; } // 4450b8: jl 0x4450ee
        pc = 0x4450ba; continue;
      case 0x4450ba:
        R.edx = (R.m.u32(((R.ebx + 0x2c) | 0) >>> 0)) | 0; // 4450ba: mov edx, dword ptr [ebx + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4450bd: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4450bf: test edx, edx
        if (R.cLE) { pc = 0x4450de; continue; } // 4450c1: jle 0x4450de
        pc = 0x4450c3; continue;
      case 0x4450c3:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4450c3: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4450c7: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 4450c9: mov eax, dword ptr [ebx + 0x24]
        pc = 0x4450cc; continue;
      case 0x4450cc:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 4450cc: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x4450d6; continue; } // 4450ce: jne 0x4450d6
        pc = 0x4450d0; continue;
      case 0x4450d0:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x7, 8); // 4450d0: cmp byte ptr [eax + 4], 7
        if (R.zf) { pc = 0x4450ee; continue; } // 4450d4: je 0x4450ee
        pc = 0x4450d6; continue;
      case 0x4450d6:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 4450d6: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 4450d7: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4450da: cmp ecx, edx
        if (R.cL) { pc = 0x4450cc; continue; } // 4450dc: jl 0x4450cc
        pc = 0x4450de; continue;
      case 0x4450de:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4450de: mov ecx, dword ptr [esp + 0xc]
        R.push(0x7); // 4450e2: push 7
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4450e4: mov edx, dword ptr [ecx]
        R.ecx = ((R.ebx >>> 0)) | 0; // 4450e6: mov ecx, ebx
        R.push((R.edx >>> 0)); // 4450e8: push edx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 4450e9: call 0x452cb0
        pc = 0x4450ee; continue;
      case 0x4450ee:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4450ee: mov eax, dword ptr [esp + 0x14]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 4450f2: lea ecx, [esp + 0x20]
        R.edx = (((R.esp + 0x1e0) | 0)) | 0; // 4450f6: lea edx, [esp + 0x1e0]
        R.push((R.ecx >>> 0)); // 4450fd: push ecx
        R.esi = (((R.eax + 0x7d) | 0)) | 0; // 4450fe: lea esi, [eax + 0x7d]
        R.push((R.edx >>> 0)); // 445101: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 445102: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445104: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 445109: mov eax, dword ptr [esp + 0x28]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 44510d: mov dword ptr [esi + 8], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 445110: mov cx, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 445115: mov word ptr [esi + 0xc], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 445119: mov dx, word ptr [esp + 0x2e]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 44511e: mov word ptr [esi + 0xe], dx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 445122: mov al, byte ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 445126: mov byte ptr [esi + 0x10], al
        R.ecx = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 445129: mov ecx, dword ptr [esp + 0x31]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.ecx >>> 0)); // 44512d: mov dword ptr [esi + 0x11], ecx
        R.edx = (R.m.u32(((R.esp + 0x35) | 0) >>> 0)) | 0; // 445130: mov edx, dword ptr [esp + 0x35]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.edx >>> 0)); // 445134: mov dword ptr [esi + 0x15], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 445137: mov al, byte ptr [esp + 0x39]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 44513b: mov byte ptr [esi + 0x19], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44513e: mov cl, byte ptr [esp + 0x3a]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 445142: mov byte ptr [esi + 0x1a], cl
        R.edx = (R.m.u32(((R.esp + 0x3b) | 0) >>> 0)) | 0; // 445145: mov edx, dword ptr [esp + 0x3b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.edx >>> 0)); // 445149: mov dword ptr [esi + 0x1b], edx
        pc = 0x44514c; continue;
      case 0x44514c:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 44514c: mov eax, dword ptr [esp + 0xc]
        R.push(0x1); // 445150: push 1
        R.push((R.eax >>> 0)); // 445152: push eax
        R.push(0x8); // 445153: push 8
        R.ecx = ((R.ebx >>> 0)) | 0; // 445155: mov ecx, ebx
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 445157: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 44515c: test eax, eax
        if (R.zf) { pc = 0x445306; continue; } // 44515e: je 0x445306
        pc = 0x445164; continue;
      case 0x445164:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 445164: mov ecx, dword ptr [ebp + 8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 445167: mov edx, dword ptr [ecx]
        R.push((R.edx >>> 0)); // 445169: push edx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 44516a: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 44516f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 445172: test eax, eax
        if (R.zf) { pc = 0x445306; continue; } // 445174: je 0x445306
        pc = 0x44517a; continue;
      case 0x44517a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44517a: mov al, byte ptr [esp + 0x39]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44517e: mov cl, byte ptr [esp + 0x3a]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 445182: cmp al, cl
        if (R.cLE) { pc = 0x445306; continue; } // 445184: jle 0x445306
        pc = 0x44518a; continue;
      case 0x44518a:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 44518a: mov eax, dword ptr [esp + 0x10]
        R.sub(R.m.u32(((R.eax + 0xa4) | 0) >>> 0), 0xffffffff, 32); // 44518e: cmp dword ptr [eax + 0xa4], -1
        if (R.zf) { pc = 0x4451b2; continue; } // 445195: je 0x4451b2
        pc = 0x445197; continue;
      case 0x445197:
        R.eax = (R.add((R.eax >>> 0), 0x9c, 32)) | 0; // 445197: add eax, 0x9c
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 44519c: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 4451a0: push eax
        R.push((R.ecx >>> 0)); // 4451a1: push ecx
        R.call(0x7e4a30, { n: 2, thisEcx: false, calleeClean: false }); // 4451a2: call 0x7e4a30
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4451a7: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4451aa: test eax, eax
        if (R.zf) { pc = 0x445306; continue; } // 4451ac: je 0x445306
        pc = 0x4451b2; continue;
      case 0x4451b2:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4451b2: mov edx, dword ptr [esp + 0x10]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 4451b6: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 4451ba: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 4451c1: push eax
        R.esi = (((R.edx + 0x9c) | 0)) | 0; // 4451c2: lea esi, [edx + 0x9c]
        R.push((R.ecx >>> 0)); // 4451c8: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4451c9: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4451cb: call 0x417c10
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 4451d0: mov edx, dword ptr [esp + 0x28]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 4451d4: mov dword ptr [esi + 8], edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4451d7: mov ax, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4451dc: mov word ptr [esi + 0xc], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4451e0: mov cx, word ptr [esp + 0x2e]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4451e5: mov word ptr [esi + 0xe], cx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4451e9: mov dl, byte ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4451ed: mov byte ptr [esi + 0x10], dl
        R.eax = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 4451f0: mov eax, dword ptr [esp + 0x31]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.eax >>> 0)); // 4451f4: mov dword ptr [esi + 0x11], eax
        R.ecx = (R.m.u32(((R.esp + 0x35) | 0) >>> 0)) | 0; // 4451f7: mov ecx, dword ptr [esp + 0x35]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.ecx >>> 0)); // 4451fb: mov dword ptr [esi + 0x15], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4451fe: mov dl, byte ptr [esp + 0x39]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 445202: mov byte ptr [esi + 0x19], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 445205: mov al, byte ptr [esp + 0x3a]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 445209: mov edx, dword ptr [esp + 0x14]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 44520d: mov byte ptr [esi + 0x1a], al
        R.ecx = (R.m.u32(((R.esp + 0x3b) | 0) >>> 0)) | 0; // 445210: mov ecx, dword ptr [esp + 0x3b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.ecx >>> 0)); // 445214: mov dword ptr [esi + 0x1b], ecx
        R.eax = (R.m.u32(((R.edx + 0xa4) | 0) >>> 0)) | 0; // 445217: mov eax, dword ptr [edx + 0xa4]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 44521d: cmp eax, -1
        if (R.zf) { pc = 0x44523f; continue; } // 445220: je 0x44523f
        pc = 0x445222; continue;
      case 0x445222:
        R.eax = ((R.edx >>> 0)) | 0; // 445222: mov eax, edx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 445224: lea ecx, [esp + 0x20]
        R.eax = (R.add((R.eax >>> 0), 0x9c, 32)) | 0; // 445228: add eax, 0x9c
        R.push((R.eax >>> 0)); // 44522d: push eax
        R.push((R.ecx >>> 0)); // 44522e: push ecx
        R.call(0x7e4a30, { n: 2, thisEcx: false, calleeClean: false }); // 44522f: call 0x7e4a30
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 445234: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 445237: test eax, eax
        if (R.zf) { pc = 0x445306; continue; } // 445239: je 0x445306
        pc = 0x44523f; continue;
      case 0x44523f:
        R.edx = (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) << 24 >> 24)) | 0; // 44523f: movsx edx, byte ptr [esp + 0x3a]
        R.eax = (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) << 24 >> 24)) | 0; // 445244: movsx eax, byte ptr [esp + 0x39]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 445249: sub eax, edx
        R.sub((R.eax >>> 0), 0x6, 32); // 44524b: cmp eax, 6
        if (R.cL) { pc = 0x4452a5; continue; } // 44524e: jl 0x4452a5
        pc = 0x445250; continue;
      case 0x445250:
        R.ecx = (R.m.u32(((R.ebx + 0x2c) | 0) >>> 0)) | 0; // 445250: mov ecx, dword ptr [ebx + 0x2c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 445253: xor edx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 445255: test ecx, ecx
        if (R.cLE) { pc = 0x445274; continue; } // 445257: jle 0x445274
        pc = 0x445259; continue;
      case 0x445259:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 445259: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 44525d: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 44525f: mov eax, dword ptr [ebx + 0x24]
        pc = 0x445262; continue;
      case 0x445262:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 445262: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x44526c; continue; } // 445264: jne 0x44526c
        pc = 0x445266; continue;
      case 0x445266:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x7, 8); // 445266: cmp byte ptr [eax + 4], 7
        if (R.zf) { pc = 0x4452a5; continue; } // 44526a: je 0x4452a5
        pc = 0x44526c; continue;
      case 0x44526c:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 44526c: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 44526d: add eax, 6
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 445270: cmp edx, ecx
        if (R.cL) { pc = 0x445262; continue; } // 445272: jl 0x445262
        pc = 0x445274; continue;
      case 0x445274:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 445274: xor edx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 445276: test ecx, ecx
        if (R.cLE) { pc = 0x445295; continue; } // 445278: jle 0x445295
        pc = 0x44527a; continue;
      case 0x44527a:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 44527a: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 44527e: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 445280: mov eax, dword ptr [ebx + 0x24]
        pc = 0x445283; continue;
      case 0x445283:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 445283: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x44528d; continue; } // 445285: jne 0x44528d
        pc = 0x445287; continue;
      case 0x445287:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x8, 8); // 445287: cmp byte ptr [eax + 4], 8
        if (R.zf) { pc = 0x4452a5; continue; } // 44528b: je 0x4452a5
        pc = 0x44528d; continue;
      case 0x44528d:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 44528d: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 44528e: add eax, 6
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 445291: cmp edx, ecx
        if (R.cL) { pc = 0x445283; continue; } // 445293: jl 0x445283
        pc = 0x445295; continue;
      case 0x445295:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 445295: mov ecx, dword ptr [esp + 0xc]
        R.push(0x8); // 445299: push 8
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 44529b: mov edx, dword ptr [ecx]
        R.ecx = ((R.ebx >>> 0)) | 0; // 44529d: mov ecx, ebx
        R.push((R.edx >>> 0)); // 44529f: push edx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 4452a0: call 0x452cb0
        pc = 0x4452a5; continue;
      case 0x4452a5:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4452a5: mov eax, dword ptr [esp + 0x14]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 4452a9: lea ecx, [esp + 0x20]
        R.edx = (((R.esp + 0x250) | 0)) | 0; // 4452ad: lea edx, [esp + 0x250]
        R.push((R.ecx >>> 0)); // 4452b4: push ecx
        R.esi = (((R.eax + 0x9c) | 0)) | 0; // 4452b5: lea esi, [eax + 0x9c]
        R.push((R.edx >>> 0)); // 4452bb: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 4452bc: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4452be: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 4452c3: mov eax, dword ptr [esp + 0x28]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 4452c7: mov dword ptr [esi + 8], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4452ca: mov cx, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4452cf: mov word ptr [esi + 0xc], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4452d3: mov dx, word ptr [esp + 0x2e]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4452d8: mov word ptr [esi + 0xe], dx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4452dc: mov al, byte ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4452e0: mov byte ptr [esi + 0x10], al
        R.ecx = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 4452e3: mov ecx, dword ptr [esp + 0x31]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.ecx >>> 0)); // 4452e7: mov dword ptr [esi + 0x11], ecx
        R.edx = (R.m.u32(((R.esp + 0x35) | 0) >>> 0)) | 0; // 4452ea: mov edx, dword ptr [esp + 0x35]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.edx >>> 0)); // 4452ee: mov dword ptr [esi + 0x15], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4452f1: mov al, byte ptr [esp + 0x39]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4452f5: mov byte ptr [esi + 0x19], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4452f8: mov cl, byte ptr [esp + 0x3a]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4452fc: mov byte ptr [esi + 0x1a], cl
        R.edx = (R.m.u32(((R.esp + 0x3b) | 0) >>> 0)) | 0; // 4452ff: mov edx, dword ptr [esp + 0x3b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.edx >>> 0)); // 445303: mov dword ptr [esi + 0x1b], edx
        pc = 0x445306; continue;
      case 0x445306:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 445306: mov eax, dword ptr [esp + 0xc]
        R.push(0x1); // 44530a: push 1
        R.push((R.eax >>> 0)); // 44530c: push eax
        R.push(0x9); // 44530d: push 9
        R.ecx = ((R.ebx >>> 0)) | 0; // 44530f: mov ecx, ebx
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 445311: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 445316: test eax, eax
        if (R.zf) { pc = 0x44548a; continue; } // 445318: je 0x44548a
        pc = 0x44531e; continue;
      case 0x44531e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44531e: mov cl, byte ptr [esp + 0x39]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 445322: mov al, byte ptr [esp + 0x3a]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 445326: cmp cl, al
        if (!R.cL) { pc = 0x44548a; continue; } // 445328: jge 0x44548a
        pc = 0x44532e; continue;
      case 0x44532e:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 44532e: mov eax, dword ptr [esp + 0x10]
        R.sub(R.m.u32(((R.eax + 0xc3) | 0) >>> 0), 0xffffffff, 32); // 445332: cmp dword ptr [eax + 0xc3], -1
        if (R.zf) { pc = 0x445356; continue; } // 445339: je 0x445356
        pc = 0x44533b; continue;
      case 0x44533b:
        R.eax = (R.add((R.eax >>> 0), 0xbb, 32)) | 0; // 44533b: add eax, 0xbb
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 445340: lea edx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 445344: push eax
        R.push((R.edx >>> 0)); // 445345: push edx
        R.call(0x7e4b00, { n: 2, thisEcx: false, calleeClean: false }); // 445346: call 0x7e4b00
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 44534b: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 44534e: test eax, eax
        if (R.zf) { pc = 0x44548a; continue; } // 445350: je 0x44548a
        pc = 0x445356; continue;
      case 0x445356:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 445356: mov eax, dword ptr [esp + 0x10]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 44535a: lea ecx, [esp + 0x20]
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 44535e: lea edx, [esp + 0x120]
        R.push((R.ecx >>> 0)); // 445365: push ecx
        R.esi = (((R.eax + 0xbb) | 0)) | 0; // 445366: lea esi, [eax + 0xbb]
        R.push((R.edx >>> 0)); // 44536c: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 44536d: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 44536f: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 445374: mov eax, dword ptr [esp + 0x28]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 445378: mov dword ptr [esi + 8], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 44537b: mov cx, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 445380: mov word ptr [esi + 0xc], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 445384: mov dx, word ptr [esp + 0x2e]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 445389: mov word ptr [esi + 0xe], dx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44538d: mov al, byte ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 445391: mov byte ptr [esi + 0x10], al
        R.ecx = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 445394: mov ecx, dword ptr [esp + 0x31]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.ecx >>> 0)); // 445398: mov dword ptr [esi + 0x11], ecx
        R.edx = (R.m.u32(((R.esp + 0x35) | 0) >>> 0)) | 0; // 44539b: mov edx, dword ptr [esp + 0x35]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.edx >>> 0)); // 44539f: mov dword ptr [esi + 0x15], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4453a2: mov al, byte ptr [esp + 0x39]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4453a6: mov byte ptr [esi + 0x19], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4453a9: mov cl, byte ptr [esp + 0x3a]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4453ad: mov eax, dword ptr [esp + 0x14]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4453b1: mov byte ptr [esi + 0x1a], cl
        R.edx = (R.m.u32(((R.esp + 0x3b) | 0) >>> 0)) | 0; // 4453b4: mov edx, dword ptr [esp + 0x3b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.edx >>> 0)); // 4453b8: mov dword ptr [esi + 0x1b], edx
        R.ecx = (R.m.u32(((R.eax + 0xc3) | 0) >>> 0)) | 0; // 4453bb: mov ecx, dword ptr [eax + 0xc3]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 4453c1: cmp ecx, -1
        if (R.zf) { pc = 0x4453e4; continue; } // 4453c4: je 0x4453e4
        pc = 0x4453c6; continue;
      case 0x4453c6:
        R.ecx = ((R.eax >>> 0)) | 0; // 4453c6: mov ecx, eax
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 4453c8: lea edx, [esp + 0x20]
        R.ecx = (R.add((R.ecx >>> 0), 0xbb, 32)) | 0; // 4453cc: add ecx, 0xbb
        R.push((R.ecx >>> 0)); // 4453d2: push ecx
        R.push((R.edx >>> 0)); // 4453d3: push edx
        R.call(0x7e4b00, { n: 2, thisEcx: false, calleeClean: false }); // 4453d4: call 0x7e4b00
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4453d9: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4453dc: test eax, eax
        if (R.zf) { pc = 0x44548a; continue; } // 4453de: je 0x44548a
        pc = 0x4453e4; continue;
      case 0x4453e4:
        R.eax = (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) << 24 >> 24)) | 0; // 4453e4: movsx eax, byte ptr [esp + 0x3a]
        R.ecx = (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) << 24 >> 24)) | 0; // 4453e9: movsx ecx, byte ptr [esp + 0x39]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4453ee: sub eax, ecx
        R.sub((R.eax >>> 0), 0x6, 32); // 4453f0: cmp eax, 6
        if (R.cL) { pc = 0x445429; continue; } // 4453f3: jl 0x445429
        pc = 0x4453f5; continue;
      case 0x4453f5:
        R.edx = (R.m.u32(((R.ebx + 0x2c) | 0) >>> 0)) | 0; // 4453f5: mov edx, dword ptr [ebx + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4453f8: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4453fa: test edx, edx
        if (R.cLE) { pc = 0x445419; continue; } // 4453fc: jle 0x445419
        pc = 0x4453fe; continue;
      case 0x4453fe:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4453fe: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 445402: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 445404: mov eax, dword ptr [ebx + 0x24]
        pc = 0x445407; continue;
      case 0x445407:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 445407: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x445411; continue; } // 445409: jne 0x445411
        pc = 0x44540b; continue;
      case 0x44540b:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x9, 8); // 44540b: cmp byte ptr [eax + 4], 9
        if (R.zf) { pc = 0x445429; continue; } // 44540f: je 0x445429
        pc = 0x445411; continue;
      case 0x445411:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 445411: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 445412: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 445415: cmp ecx, edx
        if (R.cL) { pc = 0x445407; continue; } // 445417: jl 0x445407
        pc = 0x445419; continue;
      case 0x445419:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 445419: mov ecx, dword ptr [esp + 0xc]
        R.push(0x9); // 44541d: push 9
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 44541f: mov edx, dword ptr [ecx]
        R.ecx = ((R.ebx >>> 0)) | 0; // 445421: mov ecx, ebx
        R.push((R.edx >>> 0)); // 445423: push edx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 445424: call 0x452cb0
        pc = 0x445429; continue;
      case 0x445429:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 445429: mov eax, dword ptr [esp + 0x14]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 44542d: lea ecx, [esp + 0x20]
        R.edx = (((R.esp + 0x1f0) | 0)) | 0; // 445431: lea edx, [esp + 0x1f0]
        R.push((R.ecx >>> 0)); // 445438: push ecx
        R.esi = (((R.eax + 0xbb) | 0)) | 0; // 445439: lea esi, [eax + 0xbb]
        R.push((R.edx >>> 0)); // 44543f: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 445440: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445442: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 445447: mov eax, dword ptr [esp + 0x28]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 44544b: mov dword ptr [esi + 8], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 44544e: mov cx, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 445453: mov word ptr [esi + 0xc], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 445457: mov dx, word ptr [esp + 0x2e]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 44545c: mov word ptr [esi + 0xe], dx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 445460: mov al, byte ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 445464: mov byte ptr [esi + 0x10], al
        R.ecx = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 445467: mov ecx, dword ptr [esp + 0x31]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.ecx >>> 0)); // 44546b: mov dword ptr [esi + 0x11], ecx
        R.edx = (R.m.u32(((R.esp + 0x35) | 0) >>> 0)) | 0; // 44546e: mov edx, dword ptr [esp + 0x35]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.edx >>> 0)); // 445472: mov dword ptr [esi + 0x15], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 445475: mov al, byte ptr [esp + 0x39]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 445479: mov byte ptr [esi + 0x19], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44547c: mov cl, byte ptr [esp + 0x3a]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 445480: mov byte ptr [esi + 0x1a], cl
        R.edx = (R.m.u32(((R.esp + 0x3b) | 0) >>> 0)) | 0; // 445483: mov edx, dword ptr [esp + 0x3b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.edx >>> 0)); // 445487: mov dword ptr [esi + 0x1b], edx
        pc = 0x44548a; continue;
      case 0x44548a:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 44548a: mov eax, dword ptr [esp + 0xc]
        R.push(0x1); // 44548e: push 1
        R.push((R.eax >>> 0)); // 445490: push eax
        R.push(0xa); // 445491: push 0xa
        R.ecx = ((R.ebx >>> 0)) | 0; // 445493: mov ecx, ebx
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 445495: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 44549a: test eax, eax
        if (R.zf) { pc = 0x445612; continue; } // 44549c: je 0x445612
        pc = 0x4454a2; continue;
      case 0x4454a2:
        R.ecx = (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) << 24 >> 24)) | 0; // 4454a2: movsx ecx, byte ptr [esp + 0x3a]
        R.edx = (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) << 24 >> 24)) | 0; // 4454a7: movsx edx, byte ptr [esp + 0x39]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 4454ac: add ecx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4454ae: test ecx, ecx
        if (R.cLE) { pc = 0x445612; continue; } // 4454b0: jle 0x445612
        pc = 0x4454b6; continue;
      case 0x4454b6:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4454b6: mov eax, dword ptr [esp + 0x10]
        R.sub(R.m.u32(((R.eax + 0xe2) | 0) >>> 0), 0xffffffff, 32); // 4454ba: cmp dword ptr [eax + 0xe2], -1
        if (R.zf) { pc = 0x4454de; continue; } // 4454c1: je 0x4454de
        pc = 0x4454c3; continue;
      case 0x4454c3:
        R.eax = (R.add((R.eax >>> 0), 0xda, 32)) | 0; // 4454c3: add eax, 0xda
        R.push((R.eax >>> 0)); // 4454c8: push eax
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 4454c9: lea eax, [esp + 0x24]
        R.push((R.eax >>> 0)); // 4454cd: push eax
        R.call(0x7e4be0, { n: 2, thisEcx: false, calleeClean: false }); // 4454ce: call 0x7e4be0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4454d3: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4454d6: test eax, eax
        if (R.zf) { pc = 0x445612; continue; } // 4454d8: je 0x445612
        pc = 0x4454de; continue;
      case 0x4454de:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4454de: mov ecx, dword ptr [esp + 0x10]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 4454e2: lea edx, [esp + 0x20]
        R.eax = (((R.esp + 0x130) | 0)) | 0; // 4454e6: lea eax, [esp + 0x130]
        R.push((R.edx >>> 0)); // 4454ed: push edx
        R.esi = (((R.ecx + 0xda) | 0)) | 0; // 4454ee: lea esi, [ecx + 0xda]
        R.push((R.eax >>> 0)); // 4454f4: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 4454f5: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4454f7: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 4454fc: mov ecx, dword ptr [esp + 0x28]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 445500: mov dword ptr [esi + 8], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 445503: mov dx, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 445508: mov word ptr [esi + 0xc], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 44550c: mov ax, word ptr [esp + 0x2e]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 445511: mov word ptr [esi + 0xe], ax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 445515: mov cl, byte ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 445519: mov byte ptr [esi + 0x10], cl
        R.edx = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 44551c: mov edx, dword ptr [esp + 0x31]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.edx >>> 0)); // 445520: mov dword ptr [esi + 0x11], edx
        R.eax = (R.m.u32(((R.esp + 0x35) | 0) >>> 0)) | 0; // 445523: mov eax, dword ptr [esp + 0x35]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.eax >>> 0)); // 445527: mov dword ptr [esi + 0x15], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44552a: mov cl, byte ptr [esp + 0x39]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 44552e: mov byte ptr [esi + 0x19], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 445531: mov dl, byte ptr [esp + 0x3a]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 445535: mov ecx, dword ptr [esp + 0x14]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 445539: mov byte ptr [esi + 0x1a], dl
        R.eax = (R.m.u32(((R.esp + 0x3b) | 0) >>> 0)) | 0; // 44553c: mov eax, dword ptr [esp + 0x3b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 445540: mov dword ptr [esi + 0x1b], eax
        R.eax = (R.m.u32(((R.ecx + 0xe2) | 0) >>> 0)) | 0; // 445543: mov eax, dword ptr [ecx + 0xe2]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 445549: cmp eax, -1
        if (R.zf) { pc = 0x44556c; continue; } // 44554c: je 0x44556c
        pc = 0x44554e; continue;
      case 0x44554e:
        R.edx = ((R.ecx >>> 0)) | 0; // 44554e: mov edx, ecx
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 445550: lea eax, [esp + 0x20]
        R.edx = (R.add((R.edx >>> 0), 0xda, 32)) | 0; // 445554: add edx, 0xda
        R.push((R.edx >>> 0)); // 44555a: push edx
        R.push((R.eax >>> 0)); // 44555b: push eax
        R.call(0x7e4be0, { n: 2, thisEcx: false, calleeClean: false }); // 44555c: call 0x7e4be0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 445561: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 445564: test eax, eax
        if (R.zf) { pc = 0x445612; continue; } // 445566: je 0x445612
        pc = 0x44556c; continue;
      case 0x44556c:
        R.ecx = (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) << 24 >> 24)) | 0; // 44556c: movsx ecx, byte ptr [esp + 0x3a]
        R.edx = (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) << 24 >> 24)) | 0; // 445571: movsx edx, byte ptr [esp + 0x39]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 445576: add ecx, edx
        R.sub((R.ecx >>> 0), 0x8, 32); // 445578: cmp ecx, 8
        if (R.cL) { pc = 0x4455b1; continue; } // 44557b: jl 0x4455b1
        pc = 0x44557d; continue;
      case 0x44557d:
        R.edx = (R.m.u32(((R.ebx + 0x2c) | 0) >>> 0)) | 0; // 44557d: mov edx, dword ptr [ebx + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 445580: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 445582: test edx, edx
        if (R.cLE) { pc = 0x4455a1; continue; } // 445584: jle 0x4455a1
        pc = 0x445586; continue;
      case 0x445586:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 445586: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 44558a: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 44558c: mov eax, dword ptr [ebx + 0x24]
        pc = 0x44558f; continue;
      case 0x44558f:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 44558f: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x445599; continue; } // 445591: jne 0x445599
        pc = 0x445593; continue;
      case 0x445593:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0xa, 8); // 445593: cmp byte ptr [eax + 4], 0xa
        if (R.zf) { pc = 0x4455b1; continue; } // 445597: je 0x4455b1
        pc = 0x445599; continue;
      case 0x445599:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 445599: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 44559a: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 44559d: cmp ecx, edx
        if (R.cL) { pc = 0x44558f; continue; } // 44559f: jl 0x44558f
        pc = 0x4455a1; continue;
      case 0x4455a1:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4455a1: mov ecx, dword ptr [esp + 0xc]
        R.push(0xa); // 4455a5: push 0xa
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4455a7: mov edx, dword ptr [ecx]
        R.ecx = ((R.ebx >>> 0)) | 0; // 4455a9: mov ecx, ebx
        R.push((R.edx >>> 0)); // 4455ab: push edx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 4455ac: call 0x452cb0
        pc = 0x4455b1; continue;
      case 0x4455b1:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4455b1: mov eax, dword ptr [esp + 0x14]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 4455b5: lea ecx, [esp + 0x20]
        R.edx = (((R.esp + 0x2a0) | 0)) | 0; // 4455b9: lea edx, [esp + 0x2a0]
        R.push((R.ecx >>> 0)); // 4455c0: push ecx
        R.esi = (((R.eax + 0xda) | 0)) | 0; // 4455c1: lea esi, [eax + 0xda]
        R.push((R.edx >>> 0)); // 4455c7: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 4455c8: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4455ca: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 4455cf: mov eax, dword ptr [esp + 0x28]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 4455d3: mov dword ptr [esi + 8], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4455d6: mov cx, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4455db: mov word ptr [esi + 0xc], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4455df: mov dx, word ptr [esp + 0x2e]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4455e4: mov word ptr [esi + 0xe], dx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4455e8: mov al, byte ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4455ec: mov byte ptr [esi + 0x10], al
        R.ecx = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 4455ef: mov ecx, dword ptr [esp + 0x31]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.ecx >>> 0)); // 4455f3: mov dword ptr [esi + 0x11], ecx
        R.edx = (R.m.u32(((R.esp + 0x35) | 0) >>> 0)) | 0; // 4455f6: mov edx, dword ptr [esp + 0x35]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.edx >>> 0)); // 4455fa: mov dword ptr [esi + 0x15], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4455fd: mov al, byte ptr [esp + 0x39]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 445601: mov byte ptr [esi + 0x19], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 445604: mov cl, byte ptr [esp + 0x3a]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 445608: mov byte ptr [esi + 0x1a], cl
        R.edx = (R.m.u32(((R.esp + 0x3b) | 0) >>> 0)) | 0; // 44560b: mov edx, dword ptr [esp + 0x3b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.edx >>> 0)); // 44560f: mov dword ptr [esi + 0x1b], edx
        pc = 0x445612; continue;
      case 0x445612:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 445612: mov eax, dword ptr [esp + 0xc]
        R.push(0x1); // 445616: push 1
        R.push((R.eax >>> 0)); // 445618: push eax
        R.push(0xb); // 445619: push 0xb
        R.ecx = ((R.ebx >>> 0)) | 0; // 44561b: mov ecx, ebx
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 44561d: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 445622: test eax, eax
        if (R.zf) { pc = 0x4457d1; continue; } // 445624: je 0x4457d1
        pc = 0x44562a; continue;
      case 0x44562a:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 44562a: mov ecx, dword ptr [ebp + 8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 44562d: mov edx, dword ptr [ecx]
        R.push((R.edx >>> 0)); // 44562f: push edx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 445630: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 445635: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 445638: test eax, eax
        if (R.zf) { pc = 0x4457d1; continue; } // 44563a: je 0x4457d1
        pc = 0x445640; continue;
      case 0x445640:
        R.eax = (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) << 24 >> 24)) | 0; // 445640: movsx eax, byte ptr [esp + 0x3a]
        R.ecx = (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) << 24 >> 24)) | 0; // 445645: movsx ecx, byte ptr [esp + 0x39]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 44564a: add eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 44564c: test eax, eax
        if (R.cLE) { pc = 0x4457d1; continue; } // 44564e: jle 0x4457d1
        pc = 0x445654; continue;
      case 0x445654:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 445654: mov eax, dword ptr [esp + 0x10]
        R.sub(R.m.u32(((R.eax + 0x101) | 0) >>> 0), 0xffffffff, 32); // 445658: cmp dword ptr [eax + 0x101], -1
        if (R.zf) { pc = 0x44567c; continue; } // 44565f: je 0x44567c
        pc = 0x445661; continue;
      case 0x445661:
        R.eax = (R.add((R.eax >>> 0), 0xf9, 32)) | 0; // 445661: add eax, 0xf9
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 445666: lea edx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 44566a: push eax
        R.push((R.edx >>> 0)); // 44566b: push edx
        R.call(0x7e4be0, { n: 2, thisEcx: false, calleeClean: false }); // 44566c: call 0x7e4be0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 445671: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 445674: test eax, eax
        if (R.zf) { pc = 0x4457d1; continue; } // 445676: je 0x4457d1
        pc = 0x44567c; continue;
      case 0x44567c:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 44567c: mov eax, dword ptr [esp + 0x10]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 445680: lea ecx, [esp + 0x20]
        R.edx = (((R.esp + 0x140) | 0)) | 0; // 445684: lea edx, [esp + 0x140]
        R.push((R.ecx >>> 0)); // 44568b: push ecx
        R.esi = (((R.eax + 0xf9) | 0)) | 0; // 44568c: lea esi, [eax + 0xf9]
        R.push((R.edx >>> 0)); // 445692: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 445693: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445695: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 44569a: mov eax, dword ptr [esp + 0x28]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 44569e: mov dword ptr [esi + 8], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4456a1: mov cx, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4456a6: mov word ptr [esi + 0xc], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4456aa: mov dx, word ptr [esp + 0x2e]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4456af: mov word ptr [esi + 0xe], dx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4456b3: mov al, byte ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4456b7: mov byte ptr [esi + 0x10], al
        R.ecx = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 4456ba: mov ecx, dword ptr [esp + 0x31]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.ecx >>> 0)); // 4456be: mov dword ptr [esi + 0x11], ecx
        R.edx = (R.m.u32(((R.esp + 0x35) | 0) >>> 0)) | 0; // 4456c1: mov edx, dword ptr [esp + 0x35]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.edx >>> 0)); // 4456c5: mov dword ptr [esi + 0x15], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4456c8: mov al, byte ptr [esp + 0x39]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4456cc: mov byte ptr [esi + 0x19], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4456cf: mov cl, byte ptr [esp + 0x3a]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4456d3: mov eax, dword ptr [esp + 0x14]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4456d7: mov byte ptr [esi + 0x1a], cl
        R.edx = (R.m.u32(((R.esp + 0x3b) | 0) >>> 0)) | 0; // 4456da: mov edx, dword ptr [esp + 0x3b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.edx >>> 0)); // 4456de: mov dword ptr [esi + 0x1b], edx
        R.ecx = (R.m.u32(((R.eax + 0x101) | 0) >>> 0)) | 0; // 4456e1: mov ecx, dword ptr [eax + 0x101]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 4456e7: cmp ecx, -1
        if (R.zf) { pc = 0x44570a; continue; } // 4456ea: je 0x44570a
        pc = 0x4456ec; continue;
      case 0x4456ec:
        R.ecx = ((R.eax >>> 0)) | 0; // 4456ec: mov ecx, eax
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 4456ee: lea edx, [esp + 0x20]
        R.ecx = (R.add((R.ecx >>> 0), 0xf9, 32)) | 0; // 4456f2: add ecx, 0xf9
        R.push((R.ecx >>> 0)); // 4456f8: push ecx
        R.push((R.edx >>> 0)); // 4456f9: push edx
        R.call(0x7e4be0, { n: 2, thisEcx: false, calleeClean: false }); // 4456fa: call 0x7e4be0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4456ff: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 445702: test eax, eax
        if (R.zf) { pc = 0x4457d1; continue; } // 445704: je 0x4457d1
        pc = 0x44570a; continue;
      case 0x44570a:
        R.eax = (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) << 24 >> 24)) | 0; // 44570a: movsx eax, byte ptr [esp + 0x3a]
        R.ecx = (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) << 24 >> 24)) | 0; // 44570f: movsx ecx, byte ptr [esp + 0x39]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 445714: add eax, ecx
        R.sub((R.eax >>> 0), 0x8, 32); // 445716: cmp eax, 8
        if (R.cL) { pc = 0x445770; continue; } // 445719: jl 0x445770
        pc = 0x44571b; continue;
      case 0x44571b:
        R.ecx = (R.m.u32(((R.ebx + 0x2c) | 0) >>> 0)) | 0; // 44571b: mov ecx, dword ptr [ebx + 0x2c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 44571e: xor edx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 445720: test ecx, ecx
        if (R.cLE) { pc = 0x44573f; continue; } // 445722: jle 0x44573f
        pc = 0x445724; continue;
      case 0x445724:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 445724: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 445728: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 44572a: mov eax, dword ptr [ebx + 0x24]
        pc = 0x44572d; continue;
      case 0x44572d:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 44572d: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x445737; continue; } // 44572f: jne 0x445737
        pc = 0x445731; continue;
      case 0x445731:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0xa, 8); // 445731: cmp byte ptr [eax + 4], 0xa
        if (R.zf) { pc = 0x445770; continue; } // 445735: je 0x445770
        pc = 0x445737; continue;
      case 0x445737:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 445737: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 445738: add eax, 6
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 44573b: cmp edx, ecx
        if (R.cL) { pc = 0x44572d; continue; } // 44573d: jl 0x44572d
        pc = 0x44573f; continue;
      case 0x44573f:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 44573f: xor edx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 445741: test ecx, ecx
        if (R.cLE) { pc = 0x445760; continue; } // 445743: jle 0x445760
        pc = 0x445745; continue;
      case 0x445745:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 445745: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 445749: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 44574b: mov eax, dword ptr [ebx + 0x24]
        pc = 0x44574e; continue;
      case 0x44574e:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 44574e: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x445758; continue; } // 445750: jne 0x445758
        pc = 0x445752; continue;
      case 0x445752:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0xb, 8); // 445752: cmp byte ptr [eax + 4], 0xb
        if (R.zf) { pc = 0x445770; continue; } // 445756: je 0x445770
        pc = 0x445758; continue;
      case 0x445758:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 445758: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 445759: add eax, 6
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 44575c: cmp edx, ecx
        if (R.cL) { pc = 0x44574e; continue; } // 44575e: jl 0x44574e
        pc = 0x445760; continue;
      case 0x445760:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 445760: mov ecx, dword ptr [esp + 0xc]
        R.push(0xb); // 445764: push 0xb
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 445766: mov edx, dword ptr [ecx]
        R.ecx = ((R.ebx >>> 0)) | 0; // 445768: mov ecx, ebx
        R.push((R.edx >>> 0)); // 44576a: push edx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 44576b: call 0x452cb0
        pc = 0x445770; continue;
      case 0x445770:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 445770: mov eax, dword ptr [esp + 0x14]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 445774: lea ecx, [esp + 0x20]
        R.edx = (((R.esp + 0xd0) | 0)) | 0; // 445778: lea edx, [esp + 0xd0]
        R.push((R.ecx >>> 0)); // 44577f: push ecx
        R.esi = (((R.eax + 0xf9) | 0)) | 0; // 445780: lea esi, [eax + 0xf9]
        R.push((R.edx >>> 0)); // 445786: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 445787: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445789: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 44578e: mov eax, dword ptr [esp + 0x28]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 445792: mov dword ptr [esi + 8], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 445795: mov cx, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 44579a: mov word ptr [esi + 0xc], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 44579e: mov dx, word ptr [esp + 0x2e]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4457a3: mov word ptr [esi + 0xe], dx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4457a7: mov al, byte ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4457ab: mov byte ptr [esi + 0x10], al
        R.ecx = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 4457ae: mov ecx, dword ptr [esp + 0x31]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.ecx >>> 0)); // 4457b2: mov dword ptr [esi + 0x11], ecx
        R.edx = (R.m.u32(((R.esp + 0x35) | 0) >>> 0)) | 0; // 4457b5: mov edx, dword ptr [esp + 0x35]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.edx >>> 0)); // 4457b9: mov dword ptr [esi + 0x15], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4457bc: mov al, byte ptr [esp + 0x39]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4457c0: mov byte ptr [esi + 0x19], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4457c3: mov cl, byte ptr [esp + 0x3a]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4457c7: mov byte ptr [esi + 0x1a], cl
        R.edx = (R.m.u32(((R.esp + 0x3b) | 0) >>> 0)) | 0; // 4457ca: mov edx, dword ptr [esp + 0x3b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.edx >>> 0)); // 4457ce: mov dword ptr [esi + 0x1b], edx
        pc = 0x4457d1; continue;
      case 0x4457d1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4457d1: mov cl, byte ptr [esp + 0x39]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4457d5: mov al, byte ptr [esp + 0x3a]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 4457d9: cmp cl, al
        if (R.cLE) { pc = 0x445976; continue; } // 4457db: jle 0x445976
        pc = 0x4457e1; continue;
      case 0x4457e1:
        R.ecx = (R.m.u32(((R.edi + 0x18) | 0) >>> 0)) | 0; // 4457e1: mov ecx, dword ptr [edi + 0x18]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 4457e4: inc ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 4457e5: mov eax, ecx
        R.m.w32(((R.edi + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 4457e7: mov dword ptr [edi + 0x18], ecx
        R.sub((R.eax >>> 0), 0x1, 32); // 4457ea: cmp eax, 1
        if (!R.zf) { pc = 0x445804; continue; } // 4457ed: jne 0x445804
        pc = 0x4457ef; continue;
      case 0x4457ef:
        R.eax = (((R.esp + 0x150) | 0)) | 0; // 4457ef: lea eax, [esp + 0x150]
        R.push(0xae2c90); // 4457f6: push 0xae2c90
        R.push((R.eax >>> 0)); // 4457fb: push eax
        R.ecx = (((R.edi + 0x1c) | 0)) | 0; // 4457fc: lea ecx, [edi + 0x1c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4457ff: call 0x417c10
        pc = 0x445804; continue;
      case 0x445804:
        R.ecx = (((R.esp + 0x260) | 0)) | 0; // 445804: lea ecx, [esp + 0x260]
        R.push(0xae2c90); // 44580b: push 0xae2c90
        R.push((R.ecx >>> 0)); // 445810: push ecx
        R.ecx = (((R.edi + 0x24) | 0)) | 0; // 445811: lea ecx, [edi + 0x24]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445814: call 0x417c10
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 445819: mov edx, dword ptr [esp + 0xc]
        R.push(0x1); // 44581d: push 1
        R.push((R.edx >>> 0)); // 44581f: push edx
        R.push(0xc); // 445820: push 0xc
        R.ecx = ((R.ebx >>> 0)) | 0; // 445822: mov ecx, ebx
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 445824: call 0x449590
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 445829: mov esi, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 44582d: test eax, eax
        if (R.zf) { pc = 0x445969; continue; } // 44582f: je 0x445969
        pc = 0x445835; continue;
      case 0x445835:
        R.eax = (R.m.u32(((R.esi + 0x118) | 0) >>> 0)) | 0; // 445835: mov eax, dword ptr [esi + 0x118]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 44583b: cmp eax, -1
        if (R.zf) { pc = 0x445849; continue; } // 44583e: je 0x445849
        pc = 0x445840; continue;
      case 0x445840:
        R.sub(R.m.u32(((R.edi + 0x18) | 0) >>> 0), (R.eax >>> 0), 32); // 445840: cmp dword ptr [edi + 0x18], eax
        if (R.cLE) { pc = 0x445969; continue; } // 445843: jle 0x445969
        pc = 0x445849; continue;
      case 0x445849:
        R.eax = (R.m.u32(((R.edi + 0x18) | 0) >>> 0)) | 0; // 445849: mov eax, dword ptr [edi + 0x18]
        R.ecx = (((R.edi + 0x1c) | 0)) | 0; // 44584c: lea ecx, [edi + 0x1c]
        R.edx = (((R.esp + 0x160) | 0)) | 0; // 44584f: lea edx, [esp + 0x160]
        R.push((R.ecx >>> 0)); // 445856: push ecx
        R.push((R.edx >>> 0)); // 445857: push edx
        R.ecx = (((R.esi + 0x11c) | 0)) | 0; // 445858: lea ecx, [esi + 0x11c]
        R.m.w32(((R.esi + 0x118) | 0) >>> 0, (R.eax >>> 0)); // 44585e: mov dword ptr [esi + 0x118], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445864: call 0x417c10
        R.eax = (((R.edi + 0x24) | 0)) | 0; // 445869: lea eax, [edi + 0x24]
        R.ecx = (((R.esp + 0x210) | 0)) | 0; // 44586c: lea ecx, [esp + 0x210]
        R.push((R.eax >>> 0)); // 445873: push eax
        R.push((R.ecx >>> 0)); // 445874: push ecx
        R.ecx = (((R.esi + 0x124) | 0)) | 0; // 445875: lea ecx, [esi + 0x124]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 44587b: call 0x417c10
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 445880: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.edx + 0x118) | 0) >>> 0)) | 0; // 445884: mov eax, dword ptr [edx + 0x118]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 44588a: cmp eax, -1
        if (R.zf) { pc = 0x445898; continue; } // 44588d: je 0x445898
        pc = 0x44588f; continue;
      case 0x44588f:
        R.sub(R.m.u32(((R.edi + 0x18) | 0) >>> 0), (R.eax >>> 0), 32); // 44588f: cmp dword ptr [edi + 0x18], eax
        if (R.cLE) { pc = 0x445969; continue; } // 445892: jle 0x445969
        pc = 0x445898; continue;
      case 0x445898:
        R.sub(R.m.u32(((R.edi + 0x18) | 0) >>> 0), 0x6, 32); // 445898: cmp dword ptr [edi + 0x18], 6
        if (R.cL) { pc = 0x44592a; continue; } // 44589c: jl 0x44592a
        pc = 0x4458a2; continue;
      case 0x4458a2:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4458a2: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ecx + 0x11c) | 0) >>> 0)) | 0; // 4458a6: mov eax, dword ptr [ecx + 0x11c]
        R.ecx = (R.m.u32(((R.ecx + 0x120) | 0) >>> 0)) | 0; // 4458ac: mov ecx, dword ptr [ecx + 0x120]
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, (R.eax >>> 0)); // 4458b2: mov dword ptr [esp + 0xc8], eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xca) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4458b9: mov dx, word ptr [esp + 0xca]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x1e) | 0) >>> 0), 16); // 4458c1: cmp dx, word ptr [edi + 0x1e]
        R.m.w32(((R.esp + 0xcc) | 0) >>> 0, (R.ecx >>> 0)); // 4458c5: mov dword ptr [esp + 0xcc], ecx
        if (!R.zf) { pc = 0x4458d4; continue; } // 4458cc: jne 0x4458d4
        pc = 0x4458ce; continue;
      case 0x4458ce:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x1c) | 0) >>> 0), 16); // 4458ce: cmp ax, word ptr [edi + 0x1c]
        if (R.zf) { pc = 0x44592a; continue; } // 4458d2: je 0x44592a
        pc = 0x4458d4; continue;
      case 0x4458d4:
        R.edx = (R.m.u32(((R.ebx + 0x2c) | 0) >>> 0)) | 0; // 4458d4: mov edx, dword ptr [ebx + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4458d7: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4458d9: test edx, edx
        if (R.cLE) { pc = 0x4458fc; continue; } // 4458db: jle 0x4458fc
        pc = 0x4458dd; continue;
      case 0x4458dd:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4458dd: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4458e1: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 4458e3: mov eax, dword ptr [ebx + 0x24]
        pc = 0x4458e6; continue;
      case 0x4458e6:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 4458e6: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x4458f0; continue; } // 4458e8: jne 0x4458f0
        pc = 0x4458ea; continue;
      case 0x4458ea:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0xc, 8); // 4458ea: cmp byte ptr [eax + 4], 0xc
        if (R.zf) { pc = 0x445926; continue; } // 4458ee: je 0x445926
        pc = 0x4458f0; continue;
      case 0x4458f0:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 4458f0: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 4458f1: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4458f4: cmp ecx, edx
        if (R.cL) { pc = 0x4458e6; continue; } // 4458f6: jl 0x4458e6
        pc = 0x4458f8; continue;
      case 0x4458f8:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4458f8: mov esi, dword ptr [esp + 0x10]
        pc = 0x4458fc; continue;
      case 0x4458fc:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4458fc: mov ecx, dword ptr [esp + 0xc]
        R.push(0xc); // 445900: push 0xc
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 445902: mov edx, dword ptr [ecx]
        R.ecx = ((R.ebx >>> 0)) | 0; // 445904: mov ecx, ebx
        R.push((R.edx >>> 0)); // 445906: push edx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 445907: call 0x452cb0
        pc = 0x44592a; continue; // 44590c: jmp 0x44592a
      case 0x44590e:
        R.esi = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 44590e: mov esi, dword ptr [eax + 0x20]
        R.sub((R.ecx >>> 0), 0x1, 32); // 445911: cmp ecx, 1
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 445914: mov dword ptr [esp + 0xc], esi
        if (!R.zf) { pc = 0x444ab6; continue; } // 445918: jne 0x444ab6
        pc = 0x44591e; continue;
      case 0x44591e:
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 44591e: mov eax, dword ptr [eax + 0x1c]
        pc = 0x444ab9; continue; // 445921: jmp 0x444ab9
      case 0x445926:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 445926: mov esi, dword ptr [esp + 0x10]
        pc = 0x44592a; continue;
      case 0x44592a:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 44592a: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.edi + 0x18) | 0) >>> 0)) | 0; // 44592e: mov ecx, dword ptr [edi + 0x18]
        R.edx = (((R.edi + 0x1c) | 0)) | 0; // 445931: lea edx, [edi + 0x1c]
        R.m.w32(((R.eax + 0x118) | 0) >>> 0, (R.ecx >>> 0)); // 445934: mov dword ptr [eax + 0x118], ecx
        R.ecx = (((R.esp + 0x170) | 0)) | 0; // 44593a: lea ecx, [esp + 0x170]
        R.push((R.edx >>> 0)); // 445941: push edx
        R.push((R.ecx >>> 0)); // 445942: push ecx
        R.ecx = (((R.eax + 0x11c) | 0)) | 0; // 445943: lea ecx, [eax + 0x11c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445949: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 44594e: mov ecx, dword ptr [esp + 0x14]
        R.edx = (((R.edi + 0x24) | 0)) | 0; // 445952: lea edx, [edi + 0x24]
        R.eax = (((R.esp + 0x290) | 0)) | 0; // 445955: lea eax, [esp + 0x290]
        R.push((R.edx >>> 0)); // 44595c: push edx
        R.push((R.eax >>> 0)); // 44595d: push eax
        R.ecx = (R.add((R.ecx >>> 0), 0x124, 32)) | 0; // 44595e: add ecx, 0x124
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445964: call 0x417c10
        pc = 0x445969; continue;
      case 0x445969:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 445969: xor eax, eax
        R.m.w32(((R.edi + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 44596b: mov dword ptr [edi + 0x2c], eax
        R.m.w32(((R.edi + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 44596e: mov dword ptr [edi + 0x54], eax
        pc = 0x445af0; continue; // 445971: jmp 0x445af0
      case 0x445976:
        if (!R.cL) { pc = 0x445b02; continue; } // 445976: jge 0x445b02
        pc = 0x44597c; continue;
      case 0x44597c:
        R.ecx = (R.m.u32(((R.edi + 0x2c) | 0) >>> 0)) | 0; // 44597c: mov ecx, dword ptr [edi + 0x2c]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 44597f: inc ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 445980: mov eax, ecx
        R.m.w32(((R.edi + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 445982: mov dword ptr [edi + 0x2c], ecx
        R.sub((R.eax >>> 0), 0x1, 32); // 445985: cmp eax, 1
        if (!R.zf) { pc = 0x44599f; continue; } // 445988: jne 0x44599f
        pc = 0x44598a; continue;
      case 0x44598a:
        R.edx = (((R.esp + 0x180) | 0)) | 0; // 44598a: lea edx, [esp + 0x180]
        R.push(0xae2c90); // 445991: push 0xae2c90
        R.push((R.edx >>> 0)); // 445996: push edx
        R.ecx = (((R.edi + 0x30) | 0)) | 0; // 445997: lea ecx, [edi + 0x30]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 44599a: call 0x417c10
        pc = 0x44599f; continue;
      case 0x44599f:
        R.eax = (((R.esp + 0x220) | 0)) | 0; // 44599f: lea eax, [esp + 0x220]
        R.push(0xae2c90); // 4459a6: push 0xae2c90
        R.push((R.eax >>> 0)); // 4459ab: push eax
        R.ecx = (((R.edi + 0x38) | 0)) | 0; // 4459ac: lea ecx, [edi + 0x38]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4459af: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4459b4: mov ecx, dword ptr [esp + 0xc]
        R.push(0x1); // 4459b8: push 1
        R.push((R.ecx >>> 0)); // 4459ba: push ecx
        R.push(0xd); // 4459bb: push 0xd
        R.ecx = ((R.ebx >>> 0)) | 0; // 4459bd: mov ecx, ebx
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 4459bf: call 0x449590
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4459c4: mov esi, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4459c8: test eax, eax
        if (R.zf) { pc = 0x445ae8; continue; } // 4459ca: je 0x445ae8
        pc = 0x4459d0; continue;
      case 0x4459d0:
        R.eax = (R.m.u32(((R.esi + 0x12c) | 0) >>> 0)) | 0; // 4459d0: mov eax, dword ptr [esi + 0x12c]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4459d6: cmp eax, -1
        if (R.zf) { pc = 0x4459e4; continue; } // 4459d9: je 0x4459e4
        pc = 0x4459db; continue;
      case 0x4459db:
        R.sub(R.m.u32(((R.edi + 0x2c) | 0) >>> 0), (R.eax >>> 0), 32); // 4459db: cmp dword ptr [edi + 0x2c], eax
        if (R.cLE) { pc = 0x445ae8; continue; } // 4459de: jle 0x445ae8
        pc = 0x4459e4; continue;
      case 0x4459e4:
        R.edx = (R.m.u32(((R.edi + 0x2c) | 0) >>> 0)) | 0; // 4459e4: mov edx, dword ptr [edi + 0x2c]
        R.eax = (((R.edi + 0x30) | 0)) | 0; // 4459e7: lea eax, [edi + 0x30]
        R.ecx = (((R.esp + 0x190) | 0)) | 0; // 4459ea: lea ecx, [esp + 0x190]
        R.push((R.eax >>> 0)); // 4459f1: push eax
        R.push((R.ecx >>> 0)); // 4459f2: push ecx
        R.ecx = (((R.esi + 0x130) | 0)) | 0; // 4459f3: lea ecx, [esi + 0x130]
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.edx >>> 0)); // 4459f9: mov dword ptr [esi + 0x12c], edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4459ff: call 0x417c10
        R.edx = (((R.edi + 0x38) | 0)) | 0; // 445a04: lea edx, [edi + 0x38]
        R.eax = (((R.esp + 0x270) | 0)) | 0; // 445a07: lea eax, [esp + 0x270]
        R.push((R.edx >>> 0)); // 445a0e: push edx
        R.push((R.eax >>> 0)); // 445a0f: push eax
        R.ecx = (((R.esi + 0x138) | 0)) | 0; // 445a10: lea ecx, [esi + 0x138]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445a16: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 445a1b: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ecx + 0x12c) | 0) >>> 0)) | 0; // 445a1f: mov eax, dword ptr [ecx + 0x12c]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 445a25: cmp eax, -1
        if (R.zf) { pc = 0x445a33; continue; } // 445a28: je 0x445a33
        pc = 0x445a2a; continue;
      case 0x445a2a:
        R.sub(R.m.u32(((R.edi + 0x2c) | 0) >>> 0), (R.eax >>> 0), 32); // 445a2a: cmp dword ptr [edi + 0x2c], eax
        if (R.cLE) { pc = 0x445ae8; continue; } // 445a2d: jle 0x445ae8
        pc = 0x445a33; continue;
      case 0x445a33:
        R.sub(R.m.u32(((R.edi + 0x2c) | 0) >>> 0), 0x6, 32); // 445a33: cmp dword ptr [edi + 0x2c], 6
        if (R.cL) { pc = 0x445aa9; continue; } // 445a37: jl 0x445aa9
        pc = 0x445a39; continue;
      case 0x445a39:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 445a39: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ecx + 0x130) | 0) >>> 0)) | 0; // 445a3d: mov eax, dword ptr [ecx + 0x130]
        R.edx = (R.m.u32(((R.ecx + 0x134) | 0) >>> 0)) | 0; // 445a43: mov edx, dword ptr [ecx + 0x134]
        R.m.w32(((R.esp + 0x90) | 0) >>> 0, (R.eax >>> 0)); // 445a49: mov dword ptr [esp + 0x90], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 445a50: mov cx, word ptr [esp + 0x92]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x32) | 0) >>> 0), 16); // 445a58: cmp cx, word ptr [edi + 0x32]
        R.m.w32(((R.esp + 0x94) | 0) >>> 0, (R.edx >>> 0)); // 445a5c: mov dword ptr [esp + 0x94], edx
        if (!R.zf) { pc = 0x445a6b; continue; } // 445a63: jne 0x445a6b
        pc = 0x445a65; continue;
      case 0x445a65:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x30) | 0) >>> 0), 16); // 445a65: cmp ax, word ptr [edi + 0x30]
        if (R.zf) { pc = 0x445aa9; continue; } // 445a69: je 0x445aa9
        pc = 0x445a6b; continue;
      case 0x445a6b:
        R.edx = (R.m.u32(((R.ebx + 0x2c) | 0) >>> 0)) | 0; // 445a6b: mov edx, dword ptr [ebx + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 445a6e: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 445a70: test edx, edx
        if (R.cLE) { pc = 0x445a93; continue; } // 445a72: jle 0x445a93
        pc = 0x445a74; continue;
      case 0x445a74:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 445a74: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 445a78: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 445a7a: mov eax, dword ptr [ebx + 0x24]
        pc = 0x445a7d; continue;
      case 0x445a7d:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 445a7d: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x445a87; continue; } // 445a7f: jne 0x445a87
        pc = 0x445a81; continue;
      case 0x445a81:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0xd, 8); // 445a81: cmp byte ptr [eax + 4], 0xd
        if (R.zf) { pc = 0x445aa5; continue; } // 445a85: je 0x445aa5
        pc = 0x445a87; continue;
      case 0x445a87:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 445a87: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 445a88: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 445a8b: cmp ecx, edx
        if (R.cL) { pc = 0x445a7d; continue; } // 445a8d: jl 0x445a7d
        pc = 0x445a8f; continue;
      case 0x445a8f:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 445a8f: mov esi, dword ptr [esp + 0x10]
        pc = 0x445a93; continue;
      case 0x445a93:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 445a93: mov ecx, dword ptr [esp + 0xc]
        R.push(0xd); // 445a97: push 0xd
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 445a99: mov edx, dword ptr [ecx]
        R.ecx = ((R.ebx >>> 0)) | 0; // 445a9b: mov ecx, ebx
        R.push((R.edx >>> 0)); // 445a9d: push edx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 445a9e: call 0x452cb0
        pc = 0x445aa9; continue; // 445aa3: jmp 0x445aa9
      case 0x445aa5:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 445aa5: mov esi, dword ptr [esp + 0x10]
        pc = 0x445aa9; continue;
      case 0x445aa9:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 445aa9: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.edi + 0x2c) | 0) >>> 0)) | 0; // 445aad: mov ecx, dword ptr [edi + 0x2c]
        R.edx = (((R.edi + 0x30) | 0)) | 0; // 445ab0: lea edx, [edi + 0x30]
        R.m.w32(((R.eax + 0x12c) | 0) >>> 0, (R.ecx >>> 0)); // 445ab3: mov dword ptr [eax + 0x12c], ecx
        R.ecx = (((R.esp + 0x1a0) | 0)) | 0; // 445ab9: lea ecx, [esp + 0x1a0]
        R.push((R.edx >>> 0)); // 445ac0: push edx
        R.push((R.ecx >>> 0)); // 445ac1: push ecx
        R.ecx = (((R.eax + 0x130) | 0)) | 0; // 445ac2: lea ecx, [eax + 0x130]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445ac8: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 445acd: mov ecx, dword ptr [esp + 0x14]
        R.edx = (((R.edi + 0x38) | 0)) | 0; // 445ad1: lea edx, [edi + 0x38]
        R.eax = (((R.esp + 0x230) | 0)) | 0; // 445ad4: lea eax, [esp + 0x230]
        R.push((R.edx >>> 0)); // 445adb: push edx
        R.push((R.eax >>> 0)); // 445adc: push eax
        R.ecx = (R.add((R.ecx >>> 0), 0x138, 32)) | 0; // 445add: add ecx, 0x138
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445ae3: call 0x417c10
        pc = 0x445ae8; continue;
      case 0x445ae8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 445ae8: xor eax, eax
        R.m.w32(((R.edi + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 445aea: mov dword ptr [edi + 0x18], eax
        R.m.w32(((R.edi + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 445aed: mov dword ptr [edi + 0x40], eax
        pc = 0x445af0; continue;
      case 0x445af0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 445af0: mov dl, byte ptr [esp + 0x39]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 445af4: mov al, byte ptr [esp + 0x3a]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 445af8: cmp dl, al
        if (R.cL) { pc = 0x445c75; continue; } // 445afa: jl 0x445c75
        pc = 0x445b00; continue;
      case 0x445b00:
        pc = 0x445b06; continue; // 445b00: jmp 0x445b06
      case 0x445b02:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 445b02: mov esi, dword ptr [esp + 0x10]
        pc = 0x445b06; continue;
      case 0x445b06:
        R.ecx = (R.m.u32(((R.edi + 0x40) | 0) >>> 0)) | 0; // 445b06: mov ecx, dword ptr [edi + 0x40]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 445b09: inc ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 445b0a: mov eax, ecx
        R.m.w32(((R.edi + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 445b0c: mov dword ptr [edi + 0x40], ecx
        R.sub((R.eax >>> 0), 0x1, 32); // 445b0f: cmp eax, 1
        if (!R.zf) { pc = 0x445b29; continue; } // 445b12: jne 0x445b29
        pc = 0x445b14; continue;
      case 0x445b14:
        R.eax = (((R.esp + 0x1b0) | 0)) | 0; // 445b14: lea eax, [esp + 0x1b0]
        R.push(0xae2c90); // 445b1b: push 0xae2c90
        R.push((R.eax >>> 0)); // 445b20: push eax
        R.ecx = (((R.edi + 0x44) | 0)) | 0; // 445b21: lea ecx, [edi + 0x44]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445b24: call 0x417c10
        pc = 0x445b29; continue;
      case 0x445b29:
        R.ecx = (((R.esp + 0x2a8) | 0)) | 0; // 445b29: lea ecx, [esp + 0x2a8]
        R.push(0xae2c90); // 445b30: push 0xae2c90
        R.push((R.ecx >>> 0)); // 445b35: push ecx
        R.ecx = (((R.edi + 0x4c) | 0)) | 0; // 445b36: lea ecx, [edi + 0x4c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445b39: call 0x417c10
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 445b3e: mov edx, dword ptr [esp + 0xc]
        R.push(0x1); // 445b42: push 1
        R.push((R.edx >>> 0)); // 445b44: push edx
        R.push(0xe); // 445b45: push 0xe
        R.ecx = ((R.ebx >>> 0)) | 0; // 445b47: mov ecx, ebx
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 445b49: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 445b4e: test eax, eax
        if (R.zf) { pc = 0x445c6e; continue; } // 445b50: je 0x445c6e
        pc = 0x445b56; continue;
      case 0x445b56:
        R.eax = (R.m.u32(((R.esi + 0x140) | 0) >>> 0)) | 0; // 445b56: mov eax, dword ptr [esi + 0x140]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 445b5c: cmp eax, -1
        if (R.zf) { pc = 0x445b6a; continue; } // 445b5f: je 0x445b6a
        pc = 0x445b61; continue;
      case 0x445b61:
        R.sub(R.m.u32(((R.edi + 0x40) | 0) >>> 0), (R.eax >>> 0), 32); // 445b61: cmp dword ptr [edi + 0x40], eax
        if (R.cLE) { pc = 0x445c6e; continue; } // 445b64: jle 0x445c6e
        pc = 0x445b6a; continue;
      case 0x445b6a:
        R.eax = (R.m.u32(((R.edi + 0x40) | 0) >>> 0)) | 0; // 445b6a: mov eax, dword ptr [edi + 0x40]
        R.ecx = (((R.edi + 0x44) | 0)) | 0; // 445b6d: lea ecx, [edi + 0x44]
        R.edx = (((R.esp + 0x1c0) | 0)) | 0; // 445b70: lea edx, [esp + 0x1c0]
        R.push((R.ecx >>> 0)); // 445b77: push ecx
        R.push((R.edx >>> 0)); // 445b78: push edx
        R.ecx = (((R.esi + 0x144) | 0)) | 0; // 445b79: lea ecx, [esi + 0x144]
        R.m.w32(((R.esi + 0x140) | 0) >>> 0, (R.eax >>> 0)); // 445b7f: mov dword ptr [esi + 0x140], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445b85: call 0x417c10
        R.eax = (((R.edi + 0x4c) | 0)) | 0; // 445b8a: lea eax, [edi + 0x4c]
        R.ecx = (((R.esp + 0x240) | 0)) | 0; // 445b8d: lea ecx, [esp + 0x240]
        R.push((R.eax >>> 0)); // 445b94: push eax
        R.push((R.ecx >>> 0)); // 445b95: push ecx
        R.ecx = (((R.esi + 0x14c) | 0)) | 0; // 445b96: lea ecx, [esi + 0x14c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445b9c: call 0x417c10
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 445ba1: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.edx + 0x140) | 0) >>> 0)) | 0; // 445ba5: mov eax, dword ptr [edx + 0x140]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 445bab: cmp eax, -1
        if (R.zf) { pc = 0x445bb9; continue; } // 445bae: je 0x445bb9
        pc = 0x445bb0; continue;
      case 0x445bb0:
        R.sub(R.m.u32(((R.edi + 0x40) | 0) >>> 0), (R.eax >>> 0), 32); // 445bb0: cmp dword ptr [edi + 0x40], eax
        if (R.cLE) { pc = 0x445c6e; continue; } // 445bb3: jle 0x445c6e
        pc = 0x445bb9; continue;
      case 0x445bb9:
        R.sub(R.m.u32(((R.edi + 0x40) | 0) >>> 0), 0xc, 32); // 445bb9: cmp dword ptr [edi + 0x40], 0xc
        if (R.cL) { pc = 0x445c2f; continue; } // 445bbd: jl 0x445c2f
        pc = 0x445bbf; continue;
      case 0x445bbf:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 445bbf: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ecx + 0x144) | 0) >>> 0)) | 0; // 445bc3: mov eax, dword ptr [ecx + 0x144]
        R.ecx = (R.m.u32(((R.ecx + 0x148) | 0) >>> 0)) | 0; // 445bc9: mov ecx, dword ptr [ecx + 0x148]
        R.m.w32(((R.esp + 0xa0) | 0) >>> 0, (R.eax >>> 0)); // 445bcf: mov dword ptr [esp + 0xa0], eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xa2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 445bd6: mov dx, word ptr [esp + 0xa2]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x46) | 0) >>> 0), 16); // 445bde: cmp dx, word ptr [edi + 0x46]
        R.m.w32(((R.esp + 0xa4) | 0) >>> 0, (R.ecx >>> 0)); // 445be2: mov dword ptr [esp + 0xa4], ecx
        if (!R.zf) { pc = 0x445bf1; continue; } // 445be9: jne 0x445bf1
        pc = 0x445beb; continue;
      case 0x445beb:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x44) | 0) >>> 0), 16); // 445beb: cmp ax, word ptr [edi + 0x44]
        if (R.zf) { pc = 0x445c2f; continue; } // 445bef: je 0x445c2f
        pc = 0x445bf1; continue;
      case 0x445bf1:
        R.edx = (R.m.u32(((R.ebx + 0x2c) | 0) >>> 0)) | 0; // 445bf1: mov edx, dword ptr [ebx + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 445bf4: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 445bf6: test edx, edx
        if (R.cLE) { pc = 0x445c19; continue; } // 445bf8: jle 0x445c19
        pc = 0x445bfa; continue;
      case 0x445bfa:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 445bfa: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 445bfe: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 445c00: mov eax, dword ptr [ebx + 0x24]
        pc = 0x445c03; continue;
      case 0x445c03:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 445c03: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x445c0d; continue; } // 445c05: jne 0x445c0d
        pc = 0x445c07; continue;
      case 0x445c07:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0xe, 8); // 445c07: cmp byte ptr [eax + 4], 0xe
        if (R.zf) { pc = 0x445c2b; continue; } // 445c0b: je 0x445c2b
        pc = 0x445c0d; continue;
      case 0x445c0d:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 445c0d: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 445c0e: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 445c11: cmp ecx, edx
        if (R.cL) { pc = 0x445c03; continue; } // 445c13: jl 0x445c03
        pc = 0x445c15; continue;
      case 0x445c15:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 445c15: mov esi, dword ptr [esp + 0x10]
        pc = 0x445c19; continue;
      case 0x445c19:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 445c19: mov ecx, dword ptr [esp + 0xc]
        R.push(0xe); // 445c1d: push 0xe
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 445c1f: mov edx, dword ptr [ecx]
        R.ecx = ((R.ebx >>> 0)) | 0; // 445c21: mov ecx, ebx
        R.push((R.edx >>> 0)); // 445c23: push edx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 445c24: call 0x452cb0
        pc = 0x445c2f; continue; // 445c29: jmp 0x445c2f
      case 0x445c2b:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 445c2b: mov esi, dword ptr [esp + 0x10]
        pc = 0x445c2f; continue;
      case 0x445c2f:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 445c2f: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.edi + 0x40) | 0) >>> 0)) | 0; // 445c33: mov ecx, dword ptr [edi + 0x40]
        R.edx = (((R.edi + 0x44) | 0)) | 0; // 445c36: lea edx, [edi + 0x44]
        R.m.w32(((R.eax + 0x140) | 0) >>> 0, (R.ecx >>> 0)); // 445c39: mov dword ptr [eax + 0x140], ecx
        R.ecx = (((R.esp + 0xd8) | 0)) | 0; // 445c3f: lea ecx, [esp + 0xd8]
        R.push((R.edx >>> 0)); // 445c46: push edx
        R.push((R.ecx >>> 0)); // 445c47: push ecx
        R.ecx = (((R.eax + 0x144) | 0)) | 0; // 445c48: lea ecx, [eax + 0x144]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445c4e: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 445c53: mov ecx, dword ptr [esp + 0x14]
        R.edx = (((R.edi + 0x4c) | 0)) | 0; // 445c57: lea edx, [edi + 0x4c]
        R.eax = (((R.esp + 0xe8) | 0)) | 0; // 445c5a: lea eax, [esp + 0xe8]
        R.push((R.edx >>> 0)); // 445c61: push edx
        R.push((R.eax >>> 0)); // 445c62: push eax
        R.ecx = (R.add((R.ecx >>> 0), 0x14c, 32)) | 0; // 445c63: add ecx, 0x14c
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445c69: call 0x417c10
        pc = 0x445c6e; continue;
      case 0x445c6e:
        R.m.w32(((R.edi + 0x2c) | 0) >>> 0, 0x0); // 445c6e: mov dword ptr [edi + 0x2c], 0
        pc = 0x445c75; continue;
      case 0x445c75:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 445c75: mov dl, byte ptr [esp + 0x3a]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 445c79: mov al, byte ptr [esp + 0x39]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 445c7d: cmp al, dl
        if (!R.cLE) { pc = 0x445de6; continue; } // 445c7f: jg 0x445de6
        pc = 0x445c85; continue;
      case 0x445c85:
        R.ecx = (R.m.u32(((R.edi + 0x54) | 0) >>> 0)) | 0; // 445c85: mov ecx, dword ptr [edi + 0x54]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 445c88: inc ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 445c89: mov eax, ecx
        R.m.w32(((R.edi + 0x54) | 0) >>> 0, (R.ecx >>> 0)); // 445c8b: mov dword ptr [edi + 0x54], ecx
        R.sub((R.eax >>> 0), 0x1, 32); // 445c8e: cmp eax, 1
        if (!R.zf) { pc = 0x445ca8; continue; } // 445c91: jne 0x445ca8
        pc = 0x445c93; continue;
      case 0x445c93:
        R.eax = (((R.esp + 0xf8) | 0)) | 0; // 445c93: lea eax, [esp + 0xf8]
        R.push(0xae2c90); // 445c9a: push 0xae2c90
        R.push((R.eax >>> 0)); // 445c9f: push eax
        R.ecx = (((R.edi + 0x58) | 0)) | 0; // 445ca0: lea ecx, [edi + 0x58]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445ca3: call 0x417c10
        pc = 0x445ca8; continue;
      case 0x445ca8:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 445ca8: lea ecx, [esp + 0x108]
        R.push(0xae2c90); // 445caf: push 0xae2c90
        R.push((R.ecx >>> 0)); // 445cb4: push ecx
        R.ecx = (((R.edi + 0x60) | 0)) | 0; // 445cb5: lea ecx, [edi + 0x60]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445cb8: call 0x417c10
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 445cbd: mov edx, dword ptr [esp + 0xc]
        R.push(0x1); // 445cc1: push 1
        R.push((R.edx >>> 0)); // 445cc3: push edx
        R.push(0xf); // 445cc4: push 0xf
        R.ecx = ((R.ebx >>> 0)) | 0; // 445cc6: mov ecx, ebx
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 445cc8: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 445ccd: test eax, eax
        if (R.zf) { pc = 0x445ddf; continue; } // 445ccf: je 0x445ddf
        pc = 0x445cd5; continue;
      case 0x445cd5:
        R.eax = (R.m.u32(((R.esi + 0x154) | 0) >>> 0)) | 0; // 445cd5: mov eax, dword ptr [esi + 0x154]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 445cdb: cmp eax, -1
        if (R.zf) { pc = 0x445ce9; continue; } // 445cde: je 0x445ce9
        pc = 0x445ce0; continue;
      case 0x445ce0:
        R.sub(R.m.u32(((R.edi + 0x54) | 0) >>> 0), (R.eax >>> 0), 32); // 445ce0: cmp dword ptr [edi + 0x54], eax
        if (R.cLE) { pc = 0x445ddf; continue; } // 445ce3: jle 0x445ddf
        pc = 0x445ce9; continue;
      case 0x445ce9:
        R.eax = (R.m.u32(((R.edi + 0x54) | 0) >>> 0)) | 0; // 445ce9: mov eax, dword ptr [edi + 0x54]
        R.ecx = (((R.edi + 0x58) | 0)) | 0; // 445cec: lea ecx, [edi + 0x58]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 445cef: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 445cf6: push ecx
        R.push((R.edx >>> 0)); // 445cf7: push edx
        R.ecx = (((R.esi + 0x158) | 0)) | 0; // 445cf8: lea ecx, [esi + 0x158]
        R.m.w32(((R.esi + 0x154) | 0) >>> 0, (R.eax >>> 0)); // 445cfe: mov dword ptr [esi + 0x154], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445d04: call 0x417c10
        R.eax = (((R.edi + 0x60) | 0)) | 0; // 445d09: lea eax, [edi + 0x60]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 445d0c: lea ecx, [esp + 0x128]
        R.push((R.eax >>> 0)); // 445d13: push eax
        R.push((R.ecx >>> 0)); // 445d14: push ecx
        R.ecx = (((R.esi + 0x160) | 0)) | 0; // 445d15: lea ecx, [esi + 0x160]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445d1b: call 0x417c10
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 445d20: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.edx + 0x154) | 0) >>> 0)) | 0; // 445d24: mov eax, dword ptr [edx + 0x154]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 445d2a: cmp eax, -1
        if (R.zf) { pc = 0x445d38; continue; } // 445d2d: je 0x445d38
        pc = 0x445d2f; continue;
      case 0x445d2f:
        R.sub(R.m.u32(((R.edi + 0x54) | 0) >>> 0), (R.eax >>> 0), 32); // 445d2f: cmp dword ptr [edi + 0x54], eax
        if (R.cLE) { pc = 0x445ddf; continue; } // 445d32: jle 0x445ddf
        pc = 0x445d38; continue;
      case 0x445d38:
        R.sub(R.m.u32(((R.edi + 0x54) | 0) >>> 0), 0xc, 32); // 445d38: cmp dword ptr [edi + 0x54], 0xc
        if (R.cL) { pc = 0x445da4; continue; } // 445d3c: jl 0x445da4
        pc = 0x445d3e; continue;
      case 0x445d3e:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 445d3e: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ecx + 0x158) | 0) >>> 0)) | 0; // 445d42: mov eax, dword ptr [ecx + 0x158]
        R.ecx = (R.m.u32(((R.ecx + 0x15c) | 0) >>> 0)) | 0; // 445d48: mov ecx, dword ptr [ecx + 0x15c]
        R.m.w32(((R.esp + 0xc0) | 0) >>> 0, (R.eax >>> 0)); // 445d4e: mov dword ptr [esp + 0xc0], eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xc2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 445d55: mov dx, word ptr [esp + 0xc2]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x5a) | 0) >>> 0), 16); // 445d5d: cmp dx, word ptr [edi + 0x5a]
        R.m.w32(((R.esp + 0xc4) | 0) >>> 0, (R.ecx >>> 0)); // 445d61: mov dword ptr [esp + 0xc4], ecx
        if (!R.zf) { pc = 0x445d70; continue; } // 445d68: jne 0x445d70
        pc = 0x445d6a; continue;
      case 0x445d6a:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x58) | 0) >>> 0), 16); // 445d6a: cmp ax, word ptr [edi + 0x58]
        if (R.zf) { pc = 0x445da4; continue; } // 445d6e: je 0x445da4
        pc = 0x445d70; continue;
      case 0x445d70:
        R.edx = (R.m.u32(((R.ebx + 0x2c) | 0) >>> 0)) | 0; // 445d70: mov edx, dword ptr [ebx + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 445d73: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 445d75: test edx, edx
        if (R.cLE) { pc = 0x445d94; continue; } // 445d77: jle 0x445d94
        pc = 0x445d79; continue;
      case 0x445d79:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 445d79: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 445d7d: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 445d7f: mov eax, dword ptr [ebx + 0x24]
        pc = 0x445d82; continue;
      case 0x445d82:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 445d82: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x445d8c; continue; } // 445d84: jne 0x445d8c
        pc = 0x445d86; continue;
      case 0x445d86:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0xf, 8); // 445d86: cmp byte ptr [eax + 4], 0xf
        if (R.zf) { pc = 0x445da4; continue; } // 445d8a: je 0x445da4
        pc = 0x445d8c; continue;
      case 0x445d8c:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 445d8c: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 445d8d: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 445d90: cmp ecx, edx
        if (R.cL) { pc = 0x445d82; continue; } // 445d92: jl 0x445d82
        pc = 0x445d94; continue;
      case 0x445d94:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 445d94: mov ecx, dword ptr [esp + 0xc]
        R.push(0xf); // 445d98: push 0xf
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 445d9a: mov edx, dword ptr [ecx]
        R.ecx = ((R.ebx >>> 0)) | 0; // 445d9c: mov ecx, ebx
        R.push((R.edx >>> 0)); // 445d9e: push edx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 445d9f: call 0x452cb0
        pc = 0x445da4; continue;
      case 0x445da4:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 445da4: mov esi, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.edi + 0x54) | 0) >>> 0)) | 0; // 445da8: mov eax, dword ptr [edi + 0x54]
        R.ecx = (((R.edi + 0x58) | 0)) | 0; // 445dab: lea ecx, [edi + 0x58]
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 445dae: lea edx, [esp + 0x138]
        R.push((R.ecx >>> 0)); // 445db5: push ecx
        R.push((R.edx >>> 0)); // 445db6: push edx
        R.ecx = (((R.esi + 0x158) | 0)) | 0; // 445db7: lea ecx, [esi + 0x158]
        R.m.w32(((R.esi + 0x154) | 0) >>> 0, (R.eax >>> 0)); // 445dbd: mov dword ptr [esi + 0x154], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445dc3: call 0x417c10
        R.eax = (((R.edi + 0x60) | 0)) | 0; // 445dc8: lea eax, [edi + 0x60]
        R.ecx = (((R.esp + 0x148) | 0)) | 0; // 445dcb: lea ecx, [esp + 0x148]
        R.push((R.eax >>> 0)); // 445dd2: push eax
        R.push((R.ecx >>> 0)); // 445dd3: push ecx
        R.ecx = (((R.esi + 0x160) | 0)) | 0; // 445dd4: lea ecx, [esi + 0x160]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 445dda: call 0x417c10
        pc = 0x445ddf; continue;
      case 0x445ddf:
        R.m.w32(((R.edi + 0x18) | 0) >>> 0, 0x0); // 445ddf: mov dword ptr [edi + 0x18], 0
        pc = 0x445de6; continue;
      case 0x445de6:
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 445de6: mov ecx, dword ptr [esp + 0x64]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, 0x0); // 445dea: mov dword ptr [esp + 0x74], 0
        R.edx = ((R.ecx >>> 0)) | 0; // 445df2: mov edx, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 445df4: shl edx, 6
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 445df7: add edx, ecx
        R.eax = (((R.ecx + R.edx * 2) | 0)) | 0; // 445df9: lea eax, [ecx + edx*2]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 445dfc: lea eax, [eax + eax*2]
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 445dff: lea ecx, [ecx + eax*4]
        R.m.w32(((R.esp + 0x88) | 0) >>> 0, (R.ecx >>> 0)); // 445e02: mov dword ptr [esp + 0x88], ecx
        pc = 0x445e09; continue;
      case 0x445e09:
        R.eax = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 445e09: mov eax, dword ptr [esp + 0x74]
        R.ecx = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 445e0d: mov ecx, dword ptr [esp + 0x88]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 445e14: add ecx, eax
        R.sub((R.eax >>> 0), 0xa, 32); // 445e16: cmp eax, 0xa
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 445e19: lea edx, [eax + eax*8]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x0); // 445e1c: mov dword ptr [esp + 0x40], 0
        R.edx = (((R.ecx + R.edx * 8) | 0)) | 0; // 445e24: lea edx, [ecx + edx*8]
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 445e27: mov ecx, dword ptr [ebp + 0xc]
        R.ecx = (((R.edx + R.ecx + 0x190) | 0)) | 0; // 445e2a: lea ecx, [edx + ecx + 0x190]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ecx >>> 0)); // 445e31: mov dword ptr [esp + 0x58], ecx
        if (R.cLE) { pc = 0x445e41; continue; } // 445e35: jle 0x445e41
        pc = 0x445e37; continue;
      case 0x445e37:
        R.sub(R.m.u8(((R.ecx + 0x32) | 0) >>> 0), 0xff, 8); // 445e37: cmp byte ptr [ecx + 0x32], 0xff
        if (R.zf) { pc = 0x4473c2; continue; } // 445e3b: je 0x4473c2
        pc = 0x445e41; continue;
      case 0x445e41:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 445e41: mov eax, dword ptr [ecx]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 445e43: cmp eax, -1
        if (R.zf) { pc = 0x4473c2; continue; } // 445e46: je 0x4473c2
        pc = 0x445e4c; continue;
      case 0x445e4c:
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 445e4c: mov ecx, dword ptr [ecx + 4]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 445e4f: cmp ecx, -1
        if (R.zf) { pc = 0x4473c2; continue; } // 445e52: je 0x4473c2
        pc = 0x445e58; continue;
      case 0x445e58:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 445e58: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 445e5b: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 445e5e: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 445e64: lea eax, [eax + eax*4]
        R.esi = (((R.edx + R.eax * 2) | 0)) | 0; // 445e67: lea esi, [edx + eax*2]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 445e6a: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 445e71: sub eax, ecx
        R.ecx = (R.m.u32(((0xae23c4) | 0) >>> 0)) | 0; // 445e73: mov ecx, dword ptr [0xae23c4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 445e79: test esi, esi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 445e7b: lea eax, [eax + eax*4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 445e7e: mov dword ptr [esp + 0x1c], esi
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 445e82: lea edx, [ecx + eax*2]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.edx >>> 0)); // 445e85: mov dword ptr [esp + 0x5c], edx
        if (R.zf) { pc = 0x445e9a; continue; } // 445e89: je 0x445e9a
        pc = 0x445e8b; continue;
      case 0x445e8b:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 445e8b: mov eax, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 445e90: mov ecx, dword ptr [esi]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 445e92: cmp ecx, eax
        if (!R.cL) { pc = 0x4473c2; continue; } // 445e94: jge 0x4473c2
        pc = 0x445e9a; continue;
      case 0x445e9a:
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 445e9a: mov edi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 445e9e: push edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 445e9f: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 445ea4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 445ea7: test eax, eax
        if (R.zf) { pc = 0x445f5c; continue; } // 445ea9: je 0x445f5c
        pc = 0x445eaf; continue;
      case 0x445eaf:
        R.push((R.edi >>> 0)); // 445eaf: push edi
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 445eb0: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 445eb5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 445eb8: test eax, eax
        if (!R.zf) { pc = 0x445f5c; continue; } // 445eba: jne 0x445f5c
        pc = 0x445ec0; continue;
      case 0x445ec0:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 445ec0: mov ecx, dword ptr [ebp + 8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 445ec3: mov al, byte ptr [ecx + 0x40]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 445ec6: test al, al
        if (R.zf) { pc = 0x445f5c; continue; } // 445ec8: je 0x445f5c
        pc = 0x445ece; continue;
      case 0x445ece:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 445ece: mov ebx, dword ptr [esp + 0x18]
        R.push(0x1); // 445ed2: push 1
        R.push((R.edi >>> 0)); // 445ed4: push edi
        R.push(0x1b); // 445ed5: push 0x1b
        R.ecx = ((R.ebx >>> 0)) | 0; // 445ed7: mov ecx, ebx
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 445ed9: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 445ede: test eax, eax
        if (R.zf) { pc = 0x445f5c; continue; } // 445ee0: je 0x445f5c
        pc = 0x445ee2; continue;
      case 0x445ee2:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 445ee2: mov edx, dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x2f9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 445ee6: mov ax, word ptr [edx + 0x2f9]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 445eed: cmp ax, 0xffff
        if (R.zf) { pc = 0x445efd; continue; } // 445ef1: je 0x445efd
        pc = 0x445ef3; continue;
      case 0x445ef3:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 445ef3: movzx cx, byte ptr [esi + 0x22]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 445ef8: cmp cx, ax
        if (R.cLE) { pc = 0x445f5c; continue; } // 445efb: jle 0x445f5c
        pc = 0x445efd; continue;
      case 0x445efd:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 445efd: mov edx, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 445f01: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((R.edx + 0x307) | 0) >>> 0)) | 0; // 445f03: mov eax, dword ptr [edx + 0x307]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 445f09: cmp eax, ecx
        if (R.zf) { pc = 0x445f3d; continue; } // 445f0b: je 0x445f3d
        pc = 0x445f0d; continue;
      case 0x445f0d:
        R.edx = (R.m.u32(((R.ebx + 0x2c) | 0) >>> 0)) | 0; // 445f0d: mov edx, dword ptr [ebx + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 445f10: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 445f12: test edx, edx
        if (R.cLE) { pc = 0x445f31; continue; } // 445f14: jle 0x445f31
        pc = 0x445f16; continue;
      case 0x445f16:
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 445f16: mov edi, dword ptr [edi]
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 445f18: mov eax, dword ptr [ebx + 0x24]
        pc = 0x445f1b; continue;
      case 0x445f1b:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edi >>> 0), 32); // 445f1b: cmp dword ptr [eax], edi
        if (!R.zf) { pc = 0x445f25; continue; } // 445f1d: jne 0x445f25
        pc = 0x445f1f; continue;
      case 0x445f1f:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x1b, 8); // 445f1f: cmp byte ptr [eax + 4], 0x1b
        if (R.zf) { pc = 0x445f3d; continue; } // 445f23: je 0x445f3d
        pc = 0x445f25; continue;
      case 0x445f25:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 445f25: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 445f26: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 445f29: cmp ecx, edx
        if (R.cL) { pc = 0x445f1b; continue; } // 445f2b: jl 0x445f1b
        pc = 0x445f2d; continue;
      case 0x445f2d:
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 445f2d: mov edi, dword ptr [esp + 0xc]
        pc = 0x445f31; continue;
      case 0x445f31:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 445f31: mov ecx, dword ptr [edi]
        R.push(0x1b); // 445f33: push 0x1b
        R.push((R.ecx >>> 0)); // 445f35: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 445f36: mov ecx, ebx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 445f38: call 0x452cb0
        pc = 0x445f3d; continue;
      case 0x445f3d:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 445f3d: movzx dx, byte ptr [esi + 0x22]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 445f42: mov eax, dword ptr [esp + 0x14]
        R.m.w16(((R.eax + 0x2f9) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 445f46: mov word ptr [eax + 0x2f9], dx
        R.eax = (R.add((R.eax >>> 0), 0x2fb, 32)) | 0; // 445f4d: add eax, 0x2fb
        R.push((R.eax >>> 0)); // 445f52: push eax
        R.push((R.esi >>> 0)); // 445f53: push esi
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 445f54: call 0x7e4920
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 445f59: add esp, 8
        pc = 0x445f5c; continue;
      case 0x445f5c:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 445f5c: mov eax, dword ptr [ebp + 8]
        R.ecx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 445f5f: mov ecx, dword ptr [eax + 0x14]
        R.push((R.ecx >>> 0)); // 445f62: push ecx
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 445f63: mov ecx, dword ptr [0xae2c74]
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 445f69: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 445f6e: test eax, eax
        if (!R.zf) { pc = 0x4473c2; continue; } // 445f70: jne 0x4473c2
        pc = 0x445f76; continue;
      case 0x445f76:
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 445f76: mov esi, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 445f7a: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 445f7b: call 0x53b900
        R.edx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 445f80: mov edx, dword ptr [esp + 0x60]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 445f84: add esp, 4
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 445f87: mov ecx, dword ptr [0xb74350]
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 445f8d: neg eax
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 445f8f: sbb al, al
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 445f91: add eax, 6
        R.push((R.eax >>> 0)); // 445f94: push eax
        R.push((R.edx >>> 0)); // 445f95: push edx
        R.call(0x7c3920, { n: 2, thisEcx: false, calleeClean: true }); // 445f96: call 0x7c3920
        R.edi = ((R.eax >>> 0)) | 0; // 445f9b: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 445f9d: test edi, edi
        R.m.w32(((R.esp + 0x78) | 0) >>> 0, (R.edi >>> 0)); // 445f9f: mov dword ptr [esp + 0x78], edi
        if (!R.zf) { pc = 0x44603a; continue; } // 445fa3: jne 0x44603a
        pc = 0x445fa9; continue;
      case 0x445fa9:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 445fa9: mov eax, dword ptr [ebp + 8]
        R.eax = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 445fac: mov eax, dword ptr [eax + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 445faf: test eax, eax
        if (R.zf) { pc = 0x445fb8; continue; } // 445fb1: je 0x445fb8
        pc = 0x445fb3; continue;
      case 0x445fb3:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 445fb3: add eax, 4
        pc = 0x445fbd; continue; // 445fb6: jmp 0x445fbd
      case 0x445fb8:
        R.eax = (0x98b714) | 0; // 445fb8: mov eax, 0x98b714
        pc = 0x445fbd; continue;
      case 0x445fbd:
        R.ecx = (((R.esi + 0x4) | 0)) | 0; // 445fbd: lea ecx, [esi + 4]
        R.push((R.eax >>> 0)); // 445fc0: push eax
        R.push((R.ecx >>> 0)); // 445fc1: push ecx
        R.push(0x98b6ec); // 445fc2: push 0x98b6ec
        R.push(0xde1f64); // 445fc7: push 0xde1f64
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 445fcc: call 0x944c9f
        R.edx = (((R.esp + 0x3c0) | 0)) | 0; // 445fd1: lea edx, [esp + 0x3c0]
        R.eax = (((R.esp + 0x2c0) | 0)) | 0; // 445fd8: lea eax, [esp + 0x2c0]
        R.push((R.edx >>> 0)); // 445fdf: push edx
        R.push((R.eax >>> 0)); // 445fe0: push eax
        R.push(0x0); // 445fe1: push 0
        R.push(0x0); // 445fe3: push 0
        R.push(0x98b6a0); // 445fe5: push 0x98b6a0
        R.call(0x944cff, { n: 9, thisEcx: true, calleeClean: false }); // 445fea: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 445fef: add esp, 0x24
        R.ecx = (((R.esp + 0x3b0) | 0)) | 0; // 445ff2: lea ecx, [esp + 0x3b0]
        R.edx = (((R.esp + 0x2b0) | 0)) | 0; // 445ff9: lea edx, [esp + 0x2b0]
        R.push(0x31a); // 446000: push 0x31a
        R.push((R.ecx >>> 0)); // 446005: push ecx
        R.push((R.edx >>> 0)); // 446006: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 446007: call 0x90d130
        R.push((R.eax >>> 0)); // 44600c: push eax
        R.push(0x9870e8); // 44600d: push 0x9870e8
        R.push(0xae24d0); // 446012: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 446017: call 0x944c9f
        R.push(0x0); // 44601c: push 0
        R.push(0xae24d0); // 44601e: push 0xae24d0
        R.push(0x9870e0); // 446023: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 446028: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 44602d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 446030: mov dword ptr [0xb67a34], 0
        pc = 0x44603a; continue;
      case 0x44603a:
        R.ebx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 44603a: mov ebx, dword ptr [esp + 0x58]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44603e: mov al, byte ptr [ebx + 0x35]
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 446041: cmp al, 7
        if (R.cBE) { pc = 0x44606d; continue; } // 446043: jbe 0x44606d
        pc = 0x446045; continue;
      case 0x446045:
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 446045: and eax, 0xff
        R.eax = (R.sub((R.eax >>> 0), 0x6, 32)) | 0; // 44604a: sub eax, 6
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 44604d: mov dword ptr [esp + 0x40], eax
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 446051: fild dword ptr [esp + 0x40]
        R.m.wf64(((R.esp + 0x44) | 0) >>> 0, R.st[0]); // 446055: fst qword ptr [esp + 0x44]
        R.fpush(4.0); // 446059: fld qword ptr [0x968938]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 44605f: call 0x945ff0
        R.ftol(); // 446064: call 0x945640
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 446069: mov dword ptr [esp + 0x40], eax
        pc = 0x44606d; continue;
      case 0x44606d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44606d: mov al, byte ptr [ebx + 0x21]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 446070: test al, al
        if (R.zf) { pc = 0x4464ee; continue; } // 446072: je 0x4464ee
        pc = 0x446078; continue;
      case 0x446078:
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 446078: and eax, 0xff
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 44607d: inc eax
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 44607e: mov dword ptr [esp + 0x44], eax
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 446082: fild dword ptr [esp + 0x44]
        R.m.wf64(((R.esp + 0x44) | 0) >>> 0, R.st[0]); // 446086: fst qword ptr [esp + 0x44]
        R.fpush(4.0); // 44608a: fld qword ptr [0x968938]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 446090: call 0x945ff0
        R.ftol(); // 446095: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 44609a: mov ecx, dword ptr [esp + 0x40]
        R.push(0x40d00000); // 44609e: push 0x40d00000
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4460a3: add ecx, eax
        R.push(0x2); // 4460a5: push 2
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 4460a7: mov dword ptr [esp + 0x48], ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 4460ab: mov ecx, dword ptr [0xb74350]
        R.push((R.edi >>> 0)); // 4460b1: push edi
        R.call(0x7c2150, { n: 3, thisEcx: false, calleeClean: true, float: true }); // 4460b2: call 0x7c2150
        R.ftol(); // 4460b7: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4460bc: mov ecx, dword ptr [esp + 0x18]
        R.push(0x1); // 4460c0: push 1
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4460c2: mov bl, al
        R.push((R.esi >>> 0)); // 4460c4: push esi
        R.push(0x10); // 4460c5: push 0x10
        R.m.w8(((R.esp + 0x6c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4460c7: mov byte ptr [esp + 0x6c], bl
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 4460cb: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4460d0: test eax, eax
        if (R.zf) { pc = 0x4461da; continue; } // 4460d2: je 0x4461da
        pc = 0x4460d8; continue;
      case 0x4460d8:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4460d8: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 4460dc: mov esi, dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x168) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4460e0: mov al, byte ptr [eax + 0x168]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 4460e6: cmp al, 0xff
        if (R.zf) { pc = 0x4460fd; continue; } // 4460e8: je 0x4460fd
        pc = 0x4460ea; continue;
      case 0x4460ea:
        R.ecx = ((R.esi >>> 0)) | 0; // 4460ea: mov ecx, esi
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4460ec: movsx edx, al
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 4460ef: and ecx, 0xff
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4460f5: cmp ecx, edx
        if (R.cLE) { pc = 0x4461da; continue; } // 4460f7: jle 0x4461da
        pc = 0x4460fd; continue;
      case 0x4460fd:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4460fd: mov edi, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446101: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (((R.edi + 0x169) | 0)) | 0; // 446105: lea eax, [edi + 0x169]
        R.m.w8(((R.edi + 0x168) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 44610b: mov byte ptr [edi + 0x168], bl
        R.push((R.eax >>> 0)); // 446111: push eax
        R.push((R.ecx >>> 0)); // 446112: push ecx
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 446113: call 0x7e4920
        R.m.w16(((R.edi + 0x181) | 0) >>> 0, 0x0); // 446118: mov word ptr [edi + 0x181], 0
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446121: mov edi, dword ptr [esp + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 446125: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x168) | 0) >>> 0)) & 0xff) << 0)) | 0; // 446128: mov al, byte ptr [edi + 0x168]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 44612e: cmp al, 0xff
        if (R.zf) { pc = 0x446143; continue; } // 446130: je 0x446143
        pc = 0x446132; continue;
      case 0x446132:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 446132: movsx edx, al
        R.esi = (R.logic((R.esi >>> 0) & 0xff, 32)) | 0; // 446135: and esi, 0xff
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 44613b: cmp esi, edx
        if (R.cLE) { pc = 0x4461de; continue; } // 44613d: jle 0x4461de
        pc = 0x446143; continue;
      case 0x446143:
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 446143: mov eax, dword ptr [esp + 0x54]
        R.sub(R.m.u16(((R.eax + 0x68) | 0) >>> 0), 0x3, 16); // 446147: cmp word ptr [eax + 0x68], 3
        if (R.cL) { pc = 0x4461b2; continue; } // 44614c: jl 0x4461b2
        pc = 0x44614e; continue;
      case 0x44614e:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 44614e: cmp bl, 3
        if (R.cBE) { pc = 0x4461b2; continue; } // 446151: jbe 0x4461b2
        pc = 0x446153; continue;
      case 0x446153:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446153: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.edi + 0x175) | 0) >>> 0)) | 0; // 446157: mov ecx, dword ptr [edi + 0x175]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32); // 44615d: cmp ecx, dword ptr [edx]
        if (!R.zf) { pc = 0x44616f; continue; } // 44615f: jne 0x44616f
        pc = 0x446161; continue;
      case 0x446161:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x181) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 446161: mov ax, word ptr [edi + 0x181]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x50) | 0) >>> 0), 16); // 446168: cmp ax, word ptr [esp + 0x50]
        if (R.zf) { pc = 0x4461b2; continue; } // 44616d: je 0x4461b2
        pc = 0x44616f; continue;
      case 0x44616f:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 44616f: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 446173: xor ecx, ecx
        R.edx = (R.m.u32(((R.edx + 0x2c) | 0) >>> 0)) | 0; // 446175: mov edx, dword ptr [edx + 0x2c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 446178: test edx, edx
        if (R.cLE) { pc = 0x44619b; continue; } // 44617a: jle 0x44619b
        pc = 0x44617c; continue;
      case 0x44617c:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 44617c: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 446180: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 446182: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 446186: mov eax, dword ptr [eax + 0x24]
        pc = 0x446189; continue;
      case 0x446189:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 446189: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x446193; continue; } // 44618b: jne 0x446193
        pc = 0x44618d; continue;
      case 0x44618d:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x10, 8); // 44618d: cmp byte ptr [eax + 4], 0x10
        if (R.zf) { pc = 0x4461ad; continue; } // 446191: je 0x4461ad
        pc = 0x446193; continue;
      case 0x446193:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 446193: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 446194: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 446197: cmp ecx, edx
        if (R.cL) { pc = 0x446189; continue; } // 446199: jl 0x446189
        pc = 0x44619b; continue;
      case 0x44619b:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 44619b: mov ecx, dword ptr [esp + 0xc]
        R.push(0x10); // 44619f: push 0x10
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4461a1: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4461a3: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 4461a7: push edx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 4461a8: call 0x452cb0
        pc = 0x4461ad; continue;
      case 0x4461ad:
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x40) | 0) >>> 0), 0x64, 32)); // 4461ad: add dword ptr [esp + 0x40], 0x64
        pc = 0x4461b2; continue;
      case 0x4461b2:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4461b2: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (((R.edi + 0x169) | 0)) | 0; // 4461b6: lea eax, [edi + 0x169]
        R.push((R.eax >>> 0)); // 4461bc: push eax
        R.push((R.ecx >>> 0)); // 4461bd: push ecx
        R.m.w8(((R.edi + 0x168) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4461be: mov byte ptr [edi + 0x168], bl
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 4461c4: call 0x7e4920
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x58) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4461c9: mov dx, word ptr [esp + 0x58]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4461ce: add esp, 8
        R.m.w16(((R.edi + 0x181) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4461d1: mov word ptr [edi + 0x181], dx
        pc = 0x4461de; continue; // 4461d8: jmp 0x4461de
      case 0x4461da:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4461da: mov edi, dword ptr [esp + 0x14]
        pc = 0x4461de; continue;
      case 0x4461de:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4461de: mov eax, dword ptr [ebp + 8]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4461e1: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 4461e3: push ecx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 4461e4: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4461e9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4461ec: test eax, eax
        if (R.zf) { pc = 0x44634d; continue; } // 4461ee: je 0x44634d
        pc = 0x4461f4; continue;
      case 0x4461f4:
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 4461f4: mov edx, dword ptr [esp + 0x5c]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 4461f8: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 4461fe: push 0x40d00000
        R.push(0x2); // 446203: push 2
        R.push(0x2); // 446205: push 2
        R.push((R.edx >>> 0)); // 446207: push edx
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 446208: call 0x7c1e30
        R.ftol(); // 44620d: call 0x945640
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 446212: mov ebx, dword ptr [esp + 0x18]
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 446216: mov byte ptr [esp + 0x60], al
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 44621a: mov eax, dword ptr [esp + 0xc]
        R.push(0x1); // 44621e: push 1
        R.push((R.eax >>> 0)); // 446220: push eax
        R.push(0x11); // 446221: push 0x11
        R.ecx = ((R.ebx >>> 0)) | 0; // 446223: mov ecx, ebx
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 446225: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 44622a: test eax, eax
        if (R.zf) { pc = 0x446351; continue; } // 44622c: je 0x446351
        pc = 0x446232; continue;
      case 0x446232:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 446232: mov ecx, dword ptr [esp + 0x10]
        R.esi = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 446236: mov esi, dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x183) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44623a: mov al, byte ptr [ecx + 0x183]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 446240: cmp al, 0xff
        if (R.zf) { pc = 0x446257; continue; } // 446242: je 0x446257
        pc = 0x446244; continue;
      case 0x446244:
        R.edx = ((R.esi >>> 0)) | 0; // 446244: mov edx, esi
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 446246: movsx eax, al
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 446249: and edx, 0xff
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 44624f: cmp edx, eax
        if (R.cLE) { pc = 0x446351; continue; } // 446251: jle 0x446351
        pc = 0x446257; continue;
      case 0x446257:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 446257: mov eax, dword ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x60) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44625b: mov cl, byte ptr [esp + 0x60]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 44625f: mov edx, dword ptr [esp + 0x1c]
        R.m.w8(((R.eax + 0x183) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 446263: mov byte ptr [eax + 0x183], cl
        R.eax = (R.add((R.eax >>> 0), 0x184, 32)) | 0; // 446269: add eax, 0x184
        R.push((R.eax >>> 0)); // 44626e: push eax
        R.push((R.edx >>> 0)); // 44626f: push edx
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 446270: call 0x7e4920
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 446275: mov eax, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 446279: add esp, 8
        R.m.w16(((R.eax + 0x19c) | 0) >>> 0, 0x0); // 44627c: mov word ptr [eax + 0x19c], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x183) | 0) >>> 0)) & 0xff) << 0)) | 0; // 446285: mov al, byte ptr [edi + 0x183]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 44628b: cmp al, 0xff
        if (R.zf) { pc = 0x4462a0; continue; } // 44628d: je 0x4462a0
        pc = 0x44628f; continue;
      case 0x44628f:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 44628f: movsx ecx, al
        R.esi = (R.logic((R.esi >>> 0) & 0xff, 32)) | 0; // 446292: and esi, 0xff
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 446298: cmp esi, ecx
        if (R.cLE) { pc = 0x446351; continue; } // 44629a: jle 0x446351
        pc = 0x4462a0; continue;
      case 0x4462a0:
        R.edx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 4462a0: mov edx, dword ptr [esp + 0x54]
        R.sub(R.m.u16(((R.edx + 0x68) | 0) >>> 0), 0x3, 16); // 4462a4: cmp word ptr [edx + 0x68], 3
        if (R.cL) { pc = 0x446321; continue; } // 4462a9: jl 0x446321
        pc = 0x4462ab; continue;
      case 0x4462ab:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4462ab: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.edi + 0x190) | 0) >>> 0)) | 0; // 4462af: mov eax, dword ptr [edi + 0x190]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32); // 4462b5: cmp eax, dword ptr [ecx]
        if (!R.zf) { pc = 0x4462c7; continue; } // 4462b7: jne 0x4462c7
        pc = 0x4462b9; continue;
      case 0x4462b9:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x50) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4462b9: mov dx, word ptr [esp + 0x50]
        R.sub(R.m.u16(((R.edi + 0x19c) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 4462be: cmp word ptr [edi + 0x19c], dx
        if (R.zf) { pc = 0x446321; continue; } // 4462c5: je 0x446321
        pc = 0x4462c7; continue;
      case 0x4462c7:
        R.ecx = (R.m.u32(((R.ebx + 0x2c) | 0) >>> 0)) | 0; // 4462c7: mov ecx, dword ptr [ebx + 0x2c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4462ca: xor edx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4462cc: test ecx, ecx
        if (R.cLE) { pc = 0x4462eb; continue; } // 4462ce: jle 0x4462eb
        pc = 0x4462d0; continue;
      case 0x4462d0:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4462d0: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4462d4: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 4462d6: mov eax, dword ptr [ebx + 0x24]
        pc = 0x4462d9; continue;
      case 0x4462d9:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 4462d9: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x4462e3; continue; } // 4462db: jne 0x4462e3
        pc = 0x4462dd; continue;
      case 0x4462dd:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x10, 8); // 4462dd: cmp byte ptr [eax + 4], 0x10
        if (R.zf) { pc = 0x446321; continue; } // 4462e1: je 0x446321
        pc = 0x4462e3; continue;
      case 0x4462e3:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 4462e3: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 4462e4: add eax, 6
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 4462e7: cmp edx, ecx
        if (R.cL) { pc = 0x4462d9; continue; } // 4462e9: jl 0x4462d9
        pc = 0x4462eb; continue;
      case 0x4462eb:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4462eb: xor edx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4462ed: test ecx, ecx
        if (R.cLE) { pc = 0x44630c; continue; } // 4462ef: jle 0x44630c
        pc = 0x4462f1; continue;
      case 0x4462f1:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4462f1: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4462f5: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 4462f7: mov eax, dword ptr [ebx + 0x24]
        pc = 0x4462fa; continue;
      case 0x4462fa:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 4462fa: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x446304; continue; } // 4462fc: jne 0x446304
        pc = 0x4462fe; continue;
      case 0x4462fe:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x11, 8); // 4462fe: cmp byte ptr [eax + 4], 0x11
        if (R.zf) { pc = 0x44631c; continue; } // 446302: je 0x44631c
        pc = 0x446304; continue;
      case 0x446304:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 446304: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 446305: add eax, 6
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 446308: cmp edx, ecx
        if (R.cL) { pc = 0x4462fa; continue; } // 44630a: jl 0x4462fa
        pc = 0x44630c; continue;
      case 0x44630c:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 44630c: mov ecx, dword ptr [esp + 0xc]
        R.push(0x11); // 446310: push 0x11
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 446312: mov edx, dword ptr [ecx]
        R.ecx = ((R.ebx >>> 0)) | 0; // 446314: mov ecx, ebx
        R.push((R.edx >>> 0)); // 446316: push edx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 446317: call 0x452cb0
        pc = 0x44631c; continue;
      case 0x44631c:
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x40) | 0) >>> 0), 0x64, 32)); // 44631c: add dword ptr [esp + 0x40], 0x64
        pc = 0x446321; continue;
      case 0x446321:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446321: mov edx, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x60) | 0) >>> 0)) & 0xff) << 0)) | 0; // 446325: mov al, byte ptr [esp + 0x60]
        R.ecx = (((R.edi + 0x184) | 0)) | 0; // 446329: lea ecx, [edi + 0x184]
        R.m.w8(((R.edi + 0x183) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 44632f: mov byte ptr [edi + 0x183], al
        R.push((R.ecx >>> 0)); // 446335: push ecx
        R.push((R.edx >>> 0)); // 446336: push edx
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 446337: call 0x7e4920
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x58) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 44633c: mov ax, word ptr [esp + 0x58]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 446341: add esp, 8
        R.m.w16(((R.edi + 0x19c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 446344: mov word ptr [edi + 0x19c], ax
        pc = 0x446351; continue; // 44634b: jmp 0x446351
      case 0x44634d:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 44634d: mov ebx, dword ptr [esp + 0x18]
        pc = 0x446351; continue;
      case 0x446351:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 446351: mov ecx, dword ptr [esp + 0xc]
        R.push(0x1); // 446355: push 1
        R.push((R.ecx >>> 0)); // 446357: push ecx
        R.push(0x12); // 446358: push 0x12
        R.ecx = ((R.ebx >>> 0)) | 0; // 44635a: mov ecx, ebx
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 44635c: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 446361: test eax, eax
        if (R.zf) { pc = 0x4464f2; continue; } // 446363: je 0x4464f2
        pc = 0x446369; continue;
      case 0x446369:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 446369: mov edx, dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x19e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44636d: mov al, byte ptr [edx + 0x19e]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 446373: cmp al, 0xff
        if (R.zf) { pc = 0x44638d; continue; } // 446375: je 0x44638d
        pc = 0x446377; continue;
      case 0x446377:
        R.ebx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 446377: mov ebx, dword ptr [esp + 0x58]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 44637b: xor ecx, ecx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 44637d: movsx edx, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 446380: mov cl, byte ptr [ebx + 0x21]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 446383: cmp ecx, edx
        if (R.cLE) { pc = 0x4464f2; continue; } // 446385: jle 0x4464f2
        pc = 0x44638b; continue;
      case 0x44638b:
        pc = 0x446391; continue; // 44638b: jmp 0x446391
      case 0x44638d:
        R.ebx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 44638d: mov ebx, dword ptr [esp + 0x58]
        pc = 0x446391; continue;
      case 0x446391:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 446391: mov esi, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446395: mov edx, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 446399: mov al, byte ptr [ebx + 0x21]
        R.ecx = (((R.esi + 0x19f) | 0)) | 0; // 44639c: lea ecx, [esi + 0x19f]
        R.m.w8(((R.esi + 0x19e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4463a2: mov byte ptr [esi + 0x19e], al
        R.push((R.ecx >>> 0)); // 4463a8: push ecx
        R.push((R.edx >>> 0)); // 4463a9: push edx
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 4463aa: call 0x7e4920
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4463af: add esp, 8
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 4463b2: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x158) | 0)) | 0; // 4463b6: lea ecx, [esp + 0x158]
        R.esi = (R.add((R.esi >>> 0), 0x1b7, 32)) | 0; // 4463bd: add esi, 0x1b7
        R.push((R.eax >>> 0)); // 4463c3: push eax
        R.push((R.ecx >>> 0)); // 4463c4: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4463c5: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4463c7: call 0x417c10
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 4463cc: mov edx, dword ptr [esp + 0x28]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 4463d0: mov dword ptr [esi + 8], edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4463d3: mov ax, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4463d8: mov word ptr [esi + 0xc], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4463dc: mov cx, word ptr [esp + 0x2e]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4463e1: mov word ptr [esi + 0xe], cx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4463e5: mov dl, byte ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4463e9: mov byte ptr [esi + 0x10], dl
        R.eax = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 4463ec: mov eax, dword ptr [esp + 0x31]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.eax >>> 0)); // 4463f0: mov dword ptr [esi + 0x11], eax
        R.ecx = (R.m.u32(((R.esp + 0x35) | 0) >>> 0)) | 0; // 4463f3: mov ecx, dword ptr [esp + 0x35]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.ecx >>> 0)); // 4463f7: mov dword ptr [esi + 0x15], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4463fa: mov dl, byte ptr [esp + 0x39]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4463fe: mov byte ptr [esi + 0x19], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 446401: mov al, byte ptr [esp + 0x3a]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 446405: mov byte ptr [esi + 0x1a], al
        R.ecx = (R.m.u32(((R.esp + 0x3b) | 0) >>> 0)) | 0; // 446408: mov ecx, dword ptr [esp + 0x3b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.ecx >>> 0)); // 44640c: mov dword ptr [esi + 0x1b], ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44640f: mov al, byte ptr [edi + 0x19e]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 446415: cmp al, 0xff
        if (R.zf) { pc = 0x446429; continue; } // 446417: je 0x446429
        pc = 0x446419; continue;
      case 0x446419:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 446419: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44641b: mov dl, byte ptr [ebx + 0x21]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 44641e: movsx eax, al
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 446421: cmp edx, eax
        if (R.cLE) { pc = 0x4464f2; continue; } // 446423: jle 0x4464f2
        pc = 0x446429; continue;
      case 0x446429:
        R.sub(R.m.u8(((R.ebx + 0x21) | 0) >>> 0), 0x4, 8); // 446429: cmp byte ptr [ebx + 0x21], 4
        if (R.cf) { pc = 0x446472; continue; } // 44642d: jb 0x446472
        pc = 0x44642f; continue;
      case 0x44642f:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 44642f: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 446433: xor ecx, ecx
        R.edx = (R.m.u32(((R.edx + 0x2c) | 0) >>> 0)) | 0; // 446435: mov edx, dword ptr [edx + 0x2c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 446438: test edx, edx
        if (R.cLE) { pc = 0x44645b; continue; } // 44643a: jle 0x44645b
        pc = 0x44643c; continue;
      case 0x44643c:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 44643c: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 446440: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 446442: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 446446: mov eax, dword ptr [eax + 0x24]
        pc = 0x446449; continue;
      case 0x446449:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 446449: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x446453; continue; } // 44644b: jne 0x446453
        pc = 0x44644d; continue;
      case 0x44644d:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x12, 8); // 44644d: cmp byte ptr [eax + 4], 0x12
        if (R.zf) { pc = 0x44646d; continue; } // 446451: je 0x44646d
        pc = 0x446453; continue;
      case 0x446453:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 446453: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 446454: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 446457: cmp ecx, edx
        if (R.cL) { pc = 0x446449; continue; } // 446459: jl 0x446449
        pc = 0x44645b; continue;
      case 0x44645b:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 44645b: mov ecx, dword ptr [esp + 0xc]
        R.push(0x12); // 44645f: push 0x12
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 446461: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446463: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 446467: push edx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 446468: call 0x452cb0
        pc = 0x44646d; continue;
      case 0x44646d:
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x40) | 0) >>> 0), 0x32, 32)); // 44646d: add dword ptr [esp + 0x40], 0x32
        pc = 0x446472; continue;
      case 0x446472:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446472: mov edx, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 446476: mov al, byte ptr [ebx + 0x21]
        R.ecx = (((R.edi + 0x19f) | 0)) | 0; // 446479: lea ecx, [edi + 0x19f]
        R.m.w8(((R.edi + 0x19e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 44647f: mov byte ptr [edi + 0x19e], al
        R.push((R.ecx >>> 0)); // 446485: push ecx
        R.push((R.edx >>> 0)); // 446486: push edx
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 446487: call 0x7e4920
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 44648c: add esp, 8
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 44648f: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x168) | 0)) | 0; // 446493: lea ecx, [esp + 0x168]
        R.esi = (((R.edi + 0x1b7) | 0)) | 0; // 44649a: lea esi, [edi + 0x1b7]
        R.push((R.eax >>> 0)); // 4464a0: push eax
        R.push((R.ecx >>> 0)); // 4464a1: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4464a2: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4464a4: call 0x417c10
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 4464a9: mov edx, dword ptr [esp + 0x28]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 4464ad: mov dword ptr [esi + 8], edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4464b0: mov ax, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4464b5: mov word ptr [esi + 0xc], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4464b9: mov cx, word ptr [esp + 0x2e]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4464be: mov word ptr [esi + 0xe], cx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4464c2: mov dl, byte ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4464c6: mov byte ptr [esi + 0x10], dl
        R.eax = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 4464c9: mov eax, dword ptr [esp + 0x31]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.eax >>> 0)); // 4464cd: mov dword ptr [esi + 0x11], eax
        R.ecx = (R.m.u32(((R.esp + 0x35) | 0) >>> 0)) | 0; // 4464d0: mov ecx, dword ptr [esp + 0x35]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.ecx >>> 0)); // 4464d4: mov dword ptr [esi + 0x15], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4464d7: mov dl, byte ptr [esp + 0x39]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4464db: mov byte ptr [esi + 0x19], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4464de: mov al, byte ptr [esp + 0x3a]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4464e2: mov byte ptr [esi + 0x1a], al
        R.ecx = (R.m.u32(((R.esp + 0x3b) | 0) >>> 0)) | 0; // 4464e5: mov ecx, dword ptr [esp + 0x3b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.ecx >>> 0)); // 4464e9: mov dword ptr [esi + 0x1b], ecx
        pc = 0x4464f2; continue; // 4464ec: jmp 0x4464f2
      case 0x4464ee:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4464ee: mov edi, dword ptr [esp + 0x14]
        pc = 0x4464f2; continue;
      case 0x4464f2:
        R.edx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 4464f2: mov edx, dword ptr [esp + 0x58]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4464f6: mov al, byte ptr [edx + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4464f9: test al, al
        if (R.zf) { pc = 0x446669; continue; } // 4464fb: je 0x446669
        pc = 0x446501; continue;
      case 0x446501:
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 446501: and eax, 0xff
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 446506: inc eax
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 446507: mov dword ptr [esp + 0x44], eax
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 44650b: fild dword ptr [esp + 0x44]
        R.m.wf64(((R.esp + 0x44) | 0) >>> 0, R.st[0]); // 44650f: fst qword ptr [esp + 0x44]
        R.fpush(3.0); // 446513: fld qword ptr [0x968930]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 446519: call 0x945ff0
        R.ftol(); // 44651e: call 0x945640
        R.ebx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 446523: mov ebx, dword ptr [esp + 0x40]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 446527: mov ecx, dword ptr [0xb74350]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 44652d: add ebx, eax
        R.eax = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 44652f: mov eax, dword ptr [esp + 0x78]
        R.push(0x40d00000); // 446533: push 0x40d00000
        R.push(0x5); // 446538: push 5
        R.push((R.eax >>> 0)); // 44653a: push eax
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 44653b: mov dword ptr [esp + 0x4c], ebx
        R.call(0x7c2150, { n: 3, thisEcx: false, calleeClean: true, float: true }); // 44653f: call 0x7c2150
        R.ftol(); // 446544: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 446549: mov ecx, dword ptr [esp + 0xc]
        R.push(0x1); // 44654d: push 1
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 44654f: mov bl, al
        R.push((R.ecx >>> 0)); // 446551: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 446552: mov ecx, dword ptr [esp + 0x20]
        R.push(0x13); // 446556: push 0x13
        R.m.w8(((R.esp + 0x98) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 446558: mov byte ptr [esp + 0x98], bl
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 44655f: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 446564: test eax, eax
        if (R.zf) { pc = 0x446669; continue; } // 446566: je 0x446669
        pc = 0x44656c; continue;
      case 0x44656c:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 44656c: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 446570: mov esi, dword ptr [esp + 0x8c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x1d6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 446577: mov al, byte ptr [edx + 0x1d6]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 44657d: cmp al, 0xff
        if (R.zf) { pc = 0x446594; continue; } // 44657f: je 0x446594
        pc = 0x446581; continue;
      case 0x446581:
        R.ecx = ((R.esi >>> 0)) | 0; // 446581: mov ecx, esi
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 446583: movsx edx, al
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 446586: and ecx, 0xff
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 44658c: cmp ecx, edx
        if (R.cLE) { pc = 0x446669; continue; } // 44658e: jle 0x446669
        pc = 0x446594; continue;
      case 0x446594:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 446594: mov eax, dword ptr [esp + 0x10]
        R.m.w8(((R.eax + 0x1d6) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 446598: mov byte ptr [eax + 0x1d6], bl
        R.eax = (R.add((R.eax >>> 0), 0x1d7, 32)) | 0; // 44659e: add eax, 0x1d7
        R.push((R.eax >>> 0)); // 4465a3: push eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 4465a4: mov eax, dword ptr [esp + 0x20]
        R.push((R.eax >>> 0)); // 4465a8: push eax
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 4465a9: call 0x7e4920
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4465ae: mov ecx, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4465b2: add esp, 8
        R.m.w16(((R.ecx + 0x1ef) | 0) >>> 0, 0x0); // 4465b5: mov word ptr [ecx + 0x1ef], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x1d6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4465be: mov al, byte ptr [edi + 0x1d6]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 4465c4: cmp al, 0xff
        if (R.zf) { pc = 0x4465d9; continue; } // 4465c6: je 0x4465d9
        pc = 0x4465c8; continue;
      case 0x4465c8:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4465c8: movsx edx, al
        R.esi = (R.logic((R.esi >>> 0) & 0xff, 32)) | 0; // 4465cb: and esi, 0xff
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 4465d1: cmp esi, edx
        if (R.cLE) { pc = 0x446669; continue; } // 4465d3: jle 0x446669
        pc = 0x4465d9; continue;
      case 0x4465d9:
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 4465d9: mov eax, dword ptr [esp + 0x54]
        R.sub(R.m.u16(((R.eax + 0x68) | 0) >>> 0), 0x3, 16); // 4465dd: cmp word ptr [eax + 0x68], 3
        if (R.cL) { pc = 0x446643; continue; } // 4465e2: jl 0x446643
        pc = 0x4465e4; continue;
      case 0x4465e4:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4465e4: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.edi + 0x1e3) | 0) >>> 0)) | 0; // 4465e8: mov ecx, dword ptr [edi + 0x1e3]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32); // 4465ee: cmp ecx, dword ptr [edx]
        if (!R.zf) { pc = 0x446600; continue; } // 4465f0: jne 0x446600
        pc = 0x4465f2; continue;
      case 0x4465f2:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x50) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4465f2: mov ax, word ptr [esp + 0x50]
        R.sub(R.m.u16(((R.edi + 0x1ef) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 4465f7: cmp word ptr [edi + 0x1ef], ax
        if (R.zf) { pc = 0x446643; continue; } // 4465fe: je 0x446643
        pc = 0x446600; continue;
      case 0x446600:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 446600: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 446604: xor ecx, ecx
        R.edx = (R.m.u32(((R.edx + 0x2c) | 0) >>> 0)) | 0; // 446606: mov edx, dword ptr [edx + 0x2c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 446609: test edx, edx
        if (R.cLE) { pc = 0x44662c; continue; } // 44660b: jle 0x44662c
        pc = 0x44660d; continue;
      case 0x44660d:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 44660d: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 446611: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 446613: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 446617: mov eax, dword ptr [eax + 0x24]
        pc = 0x44661a; continue;
      case 0x44661a:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 44661a: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x446624; continue; } // 44661c: jne 0x446624
        pc = 0x44661e; continue;
      case 0x44661e:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x13, 8); // 44661e: cmp byte ptr [eax + 4], 0x13
        if (R.zf) { pc = 0x44663e; continue; } // 446622: je 0x44663e
        pc = 0x446624; continue;
      case 0x446624:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 446624: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 446625: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 446628: cmp ecx, edx
        if (R.cL) { pc = 0x44661a; continue; } // 44662a: jl 0x44661a
        pc = 0x44662c; continue;
      case 0x44662c:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 44662c: mov ecx, dword ptr [esp + 0xc]
        R.push(0x13); // 446630: push 0x13
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 446632: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446634: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 446638: push edx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 446639: call 0x452cb0
        pc = 0x44663e; continue;
      case 0x44663e:
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x40) | 0) >>> 0), 0x32, 32)); // 44663e: add dword ptr [esp + 0x40], 0x32
        pc = 0x446643; continue;
      case 0x446643:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446643: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (((R.edi + 0x1d7) | 0)) | 0; // 446647: lea eax, [edi + 0x1d7]
        R.push((R.eax >>> 0)); // 44664d: push eax
        R.push((R.ecx >>> 0)); // 44664e: push ecx
        R.m.w8(((R.edi + 0x1d6) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 44664f: mov byte ptr [edi + 0x1d6], bl
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 446655: call 0x7e4920
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x58) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 44665a: mov dx, word ptr [esp + 0x58]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 44665f: add esp, 8
        R.m.w16(((R.edi + 0x1ef) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 446662: mov word ptr [edi + 0x1ef], dx
        pc = 0x446669; continue;
      case 0x446669:
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 446669: mov eax, dword ptr [esp + 0x58]
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 44666d: mov edx, dword ptr [ebp + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 446670: mov ecx, dword ptr [eax + 4]
        R.eax = (R.m.u32(((R.edx + 0x3c) | 0) >>> 0)) | 0; // 446673: mov eax, dword ptr [edx + 0x3c]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 446676: cmp ecx, eax
        if (!R.zf) { pc = 0x4467cf; continue; } // 446678: jne 0x4467cf
        pc = 0x44667e; continue;
      case 0x44667e:
        R.eax = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 44667e: mov eax, dword ptr [esp + 0x78]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 446682: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 446688: push 0x40d00000
        R.push(0xc); // 44668d: push 0xc
        R.push((R.eax >>> 0)); // 44668f: push eax
        R.call(0x7c2150, { n: 3, thisEcx: false, calleeClean: true, float: true }); // 446690: call 0x7c2150
        R.ftol(); // 446695: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 44669a: mov ecx, dword ptr [esp + 0x40]
        R.push(0x1); // 44669e: push 1
        R.ecx = (R.add((R.ecx >>> 0), 0x1e, 32)) | 0; // 4466a0: add ecx, 0x1e
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4466a3: mov bl, al
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 4466a5: mov dword ptr [esp + 0x44], ecx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4466a9: mov ecx, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 4466ad: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 4466ae: mov ecx, dword ptr [esp + 0x20]
        R.push(0x15); // 4466b2: push 0x15
        R.m.w8(((R.esp + 0x88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4466b4: mov byte ptr [esp + 0x88], bl
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 4466bb: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4466c0: test eax, eax
        if (R.zf) { pc = 0x4467cf; continue; } // 4466c2: je 0x4467cf
        pc = 0x4466c8; continue;
      case 0x4466c8:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4466c8: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 4466cc: mov esi, dword ptr [esp + 0x7c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x210) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4466d0: mov al, byte ptr [edx + 0x210]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 4466d6: cmp al, 0xff
        if (R.zf) { pc = 0x4466ed; continue; } // 4466d8: je 0x4466ed
        pc = 0x4466da; continue;
      case 0x4466da:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4466da: movsx eax, al
        R.ecx = ((R.esi >>> 0)) | 0; // 4466dd: mov ecx, esi
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 4466df: and ecx, 0xff
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4466e5: cmp ecx, eax
        if (R.cLE) { pc = 0x4467cf; continue; } // 4466e7: jle 0x4467cf
        pc = 0x4466ed; continue;
      case 0x4466ed:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4466ed: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4466f1: mov edx, dword ptr [esp + 0x1c]
        R.m.w8(((R.eax + 0x210) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4466f5: mov byte ptr [eax + 0x210], bl
        R.eax = (R.add((R.eax >>> 0), 0x211, 32)) | 0; // 4466fb: add eax, 0x211
        R.push((R.eax >>> 0)); // 446700: push eax
        R.push((R.edx >>> 0)); // 446701: push edx
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 446702: call 0x7e4920
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 446707: mov eax, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 44670b: add esp, 8
        R.m.w16(((R.eax + 0x229) | 0) >>> 0, 0x0); // 44670e: mov word ptr [eax + 0x229], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x210) | 0) >>> 0)) & 0xff) << 0)) | 0; // 446717: mov al, byte ptr [edi + 0x210]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 44671d: cmp al, 0xff
        if (R.zf) { pc = 0x446732; continue; } // 44671f: je 0x446732
        pc = 0x446721; continue;
      case 0x446721:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 446721: movsx ecx, al
        R.esi = (R.logic((R.esi >>> 0) & 0xff, 32)) | 0; // 446724: and esi, 0xff
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 44672a: cmp esi, ecx
        if (R.cLE) { pc = 0x4467cf; continue; } // 44672c: jle 0x4467cf
        pc = 0x446732; continue;
      case 0x446732:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 446732: mov edx, dword ptr [esp + 0x10]
        R.sub(R.m.u8(((R.edx + 0x210) | 0) >>> 0), 0x3, 8); // 446736: cmp byte ptr [edx + 0x210], 3
        if (R.cLE) { pc = 0x4467a9; continue; } // 44673d: jle 0x4467a9
        pc = 0x44673f; continue;
      case 0x44673f:
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 44673f: mov eax, dword ptr [esp + 0x54]
        R.sub(R.m.u16(((R.eax + 0x68) | 0) >>> 0), 0x3, 16); // 446743: cmp word ptr [eax + 0x68], 3
        if (R.cL) { pc = 0x4467a9; continue; } // 446748: jl 0x4467a9
        pc = 0x44674a; continue;
      case 0x44674a:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 44674a: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.edi + 0x21d) | 0) >>> 0)) | 0; // 44674e: mov ecx, dword ptr [edi + 0x21d]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32); // 446754: cmp ecx, dword ptr [edx]
        if (!R.zf) { pc = 0x446766; continue; } // 446756: jne 0x446766
        pc = 0x446758; continue;
      case 0x446758:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x50) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 446758: mov ax, word ptr [esp + 0x50]
        R.sub(R.m.u16(((R.edi + 0x229) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 44675d: cmp word ptr [edi + 0x229], ax
        if (R.zf) { pc = 0x4467a9; continue; } // 446764: je 0x4467a9
        pc = 0x446766; continue;
      case 0x446766:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 446766: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 44676a: xor ecx, ecx
        R.edx = (R.m.u32(((R.edx + 0x2c) | 0) >>> 0)) | 0; // 44676c: mov edx, dword ptr [edx + 0x2c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 44676f: test edx, edx
        if (R.cLE) { pc = 0x446792; continue; } // 446771: jle 0x446792
        pc = 0x446773; continue;
      case 0x446773:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 446773: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 446777: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 446779: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 44677d: mov eax, dword ptr [eax + 0x24]
        pc = 0x446780; continue;
      case 0x446780:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 446780: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x44678a; continue; } // 446782: jne 0x44678a
        pc = 0x446784; continue;
      case 0x446784:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x15, 8); // 446784: cmp byte ptr [eax + 4], 0x15
        if (R.zf) { pc = 0x4467a4; continue; } // 446788: je 0x4467a4
        pc = 0x44678a; continue;
      case 0x44678a:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 44678a: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 44678b: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 44678e: cmp ecx, edx
        if (R.cL) { pc = 0x446780; continue; } // 446790: jl 0x446780
        pc = 0x446792; continue;
      case 0x446792:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 446792: mov ecx, dword ptr [esp + 0xc]
        R.push(0x15); // 446796: push 0x15
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 446798: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 44679a: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 44679e: push edx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 44679f: call 0x452cb0
        pc = 0x4467a4; continue;
      case 0x4467a4:
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x40) | 0) >>> 0), 0x32, 32)); // 4467a4: add dword ptr [esp + 0x40], 0x32
        pc = 0x4467a9; continue;
      case 0x4467a9:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4467a9: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (((R.edi + 0x211) | 0)) | 0; // 4467ad: lea eax, [edi + 0x211]
        R.push((R.eax >>> 0)); // 4467b3: push eax
        R.push((R.ecx >>> 0)); // 4467b4: push ecx
        R.m.w8(((R.edi + 0x210) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4467b5: mov byte ptr [edi + 0x210], bl
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 4467bb: call 0x7e4920
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x58) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4467c0: mov dx, word ptr [esp + 0x58]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4467c5: add esp, 8
        R.m.w16(((R.edi + 0x229) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4467c8: mov word ptr [edi + 0x229], dx
        pc = 0x4467cf; continue;
      case 0x4467cf:
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 4467cf: mov eax, dword ptr [esp + 0x58]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4467d3: mov cl, byte ptr [eax + 0x2c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 4467d6: test cl, cl
        if (!R.zf) { pc = 0x4467e5; continue; } // 4467d8: jne 0x4467e5
        pc = 0x4467da; continue;
      case 0x4467da:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4467da: mov cl, byte ptr [eax + 0x2d]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 4467dd: test cl, cl
        if (R.zf) { pc = 0x446976; continue; } // 4467df: je 0x446976
        pc = 0x4467e5; continue;
      case 0x4467e5:
        R.esi = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 4467e5: mov esi, dword ptr [esp + 0x78]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 4467e9: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 4467ef: push 0x40d00000
        R.push(0xa); // 4467f4: push 0xa
        R.push((R.esi >>> 0)); // 4467f6: push esi
        R.call(0x7c2150, { n: 3, thisEcx: false, calleeClean: true, float: true }); // 4467f7: call 0x7c2150
        R.ftol(); // 4467fc: call 0x945640
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 446801: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 446807: push 0x40d00000
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 44680c: mov bl, al
        R.push(0xb); // 44680e: push 0xb
        R.push((R.esi >>> 0)); // 446810: push esi
        R.m.w8(((R.esp + 0x8c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 446811: mov byte ptr [esp + 0x8c], bl
        R.call(0x7c2150, { n: 3, thisEcx: false, calleeClean: true, float: true }); // 446818: call 0x7c2150
        R.ftol(); // 44681d: call 0x945640
        R.m.w8(((R.esp + 0x70) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 446822: mov byte ptr [esp + 0x70], al
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 446826: mov ecx, dword ptr [esp + 0xc]
        R.eax = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 44682a: mov eax, dword ptr [esp + 0x70]
        R.push(0x1); // 44682e: push 1
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 446830: and eax, 0xff
        R.push((R.ecx >>> 0)); // 446835: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 446836: mov ecx, dword ptr [esp + 0x20]
        R.push(0x16); // 44683a: push 0x16
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 44683c: lea esi, [eax + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 44683f: mov eax, dword ptr [esp + 0x8c]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 446846: and eax, 0xff
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 44684b: add esi, eax
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 44684d: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 446852: test eax, eax
        if (R.zf) { pc = 0x446976; continue; } // 446854: je 0x446976
        pc = 0x44685a; continue;
      case 0x44685a:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 44685a: mov eax, dword ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x22b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44685e: mov cl, byte ptr [eax + 0x22b]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 446864: cmp cl, 0xff
        if (R.zf) { pc = 0x446880; continue; } // 446867: je 0x446880
        pc = 0x446869; continue;
      case 0x446869:
        R.eax = (((R.m.u8(((R.eax + 0x22c) | 0) >>> 0)) << 24 >> 24)) | 0; // 446869: movsx eax, byte ptr [eax + 0x22c]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 446870: lea edx, [eax + eax*2]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 446873: movsx eax, cl
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 446876: add edx, eax
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 446878: cmp esi, edx
        if (R.cLE) { pc = 0x446976; continue; } // 44687a: jle 0x446976
        pc = 0x446880; continue;
      case 0x446880:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 446880: mov eax, dword ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x70) | 0) >>> 0)) & 0xff) << 0)) | 0; // 446884: mov cl, byte ptr [esp + 0x70]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446888: mov edx, dword ptr [esp + 0x1c]
        R.m.w8(((R.eax + 0x22b) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 44688c: mov byte ptr [eax + 0x22b], bl
        R.m.w8(((R.eax + 0x22c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 446892: mov byte ptr [eax + 0x22c], cl
        R.eax = (R.add((R.eax >>> 0), 0x22d, 32)) | 0; // 446898: add eax, 0x22d
        R.push((R.eax >>> 0)); // 44689d: push eax
        R.push((R.edx >>> 0)); // 44689e: push edx
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 44689f: call 0x7e4920
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4468a4: mov eax, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4468a8: add esp, 8
        R.m.w16(((R.eax + 0x245) | 0) >>> 0, 0x0); // 4468ab: mov word ptr [eax + 0x245], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x22b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4468b4: mov al, byte ptr [edi + 0x22b]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 4468ba: cmp al, 0xff
        if (R.zf) { pc = 0x4468d5; continue; } // 4468bc: je 0x4468d5
        pc = 0x4468be; continue;
      case 0x4468be:
        R.ecx = (((R.m.u8(((R.edi + 0x22c) | 0) >>> 0)) << 24 >> 24)) | 0; // 4468be: movsx ecx, byte ptr [edi + 0x22c]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4468c5: movsx edx, al
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 4468c8: lea ecx, [ecx + ecx*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 4468cb: add ecx, edx
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 4468cd: cmp esi, ecx
        if (R.cLE) { pc = 0x446976; continue; } // 4468cf: jle 0x446976
        pc = 0x4468d5; continue;
      case 0x4468d5:
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 4468d5: mov eax, dword ptr [esp + 0x54]
        R.sub(R.m.u16(((R.eax + 0x68) | 0) >>> 0), 0x3, 16); // 4468d9: cmp word ptr [eax + 0x68], 3
        if (R.cL) { pc = 0x446946; continue; } // 4468de: jl 0x446946
        pc = 0x4468e0; continue;
      case 0x4468e0:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 4468e0: cmp bl, 2
        if (R.cf) { pc = 0x446946; continue; } // 4468e3: jb 0x446946
        pc = 0x4468e5; continue;
      case 0x4468e5:
        R.sub(R.m.u8(((R.esp + 0x70) | 0) >>> 0), 0x2, 8); // 4468e5: cmp byte ptr [esp + 0x70], 2
        if (R.cf) { pc = 0x446946; continue; } // 4468ea: jb 0x446946
        pc = 0x4468ec; continue;
      case 0x4468ec:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4468ec: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.edi + 0x239) | 0) >>> 0)) | 0; // 4468f0: mov ecx, dword ptr [edi + 0x239]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32); // 4468f6: cmp ecx, dword ptr [edx]
        if (!R.zf) { pc = 0x446908; continue; } // 4468f8: jne 0x446908
        pc = 0x4468fa; continue;
      case 0x4468fa:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x50) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4468fa: mov ax, word ptr [esp + 0x50]
        R.sub(R.m.u16(((R.edi + 0x245) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 4468ff: cmp word ptr [edi + 0x245], ax
        if (R.zf) { pc = 0x446946; continue; } // 446906: je 0x446946
        pc = 0x446908; continue;
      case 0x446908:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 446908: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 44690c: xor ecx, ecx
        R.edx = (R.m.u32(((R.edx + 0x2c) | 0) >>> 0)) | 0; // 44690e: mov edx, dword ptr [edx + 0x2c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 446911: test edx, edx
        if (R.cLE) { pc = 0x446934; continue; } // 446913: jle 0x446934
        pc = 0x446915; continue;
      case 0x446915:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 446915: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 446919: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 44691b: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 44691f: mov eax, dword ptr [eax + 0x24]
        pc = 0x446922; continue;
      case 0x446922:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 446922: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x44692c; continue; } // 446924: jne 0x44692c
        pc = 0x446926; continue;
      case 0x446926:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x16, 8); // 446926: cmp byte ptr [eax + 4], 0x16
        if (R.zf) { pc = 0x446946; continue; } // 44692a: je 0x446946
        pc = 0x44692c; continue;
      case 0x44692c:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 44692c: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 44692d: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 446930: cmp ecx, edx
        if (R.cL) { pc = 0x446922; continue; } // 446932: jl 0x446922
        pc = 0x446934; continue;
      case 0x446934:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 446934: mov ecx, dword ptr [esp + 0xc]
        R.push(0x16); // 446938: push 0x16
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 44693a: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 44693c: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 446940: push edx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 446941: call 0x452cb0
        pc = 0x446946; continue;
      case 0x446946:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446946: mov edx, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x70) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44694a: mov al, byte ptr [esp + 0x70]
        R.ecx = (((R.edi + 0x22d) | 0)) | 0; // 44694e: lea ecx, [edi + 0x22d]
        R.m.w8(((R.edi + 0x22b) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 446954: mov byte ptr [edi + 0x22b], bl
        R.push((R.ecx >>> 0)); // 44695a: push ecx
        R.push((R.edx >>> 0)); // 44695b: push edx
        R.m.w8(((R.edi + 0x22c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 44695c: mov byte ptr [edi + 0x22c], al
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 446962: call 0x7e4920
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x58) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 446967: mov ax, word ptr [esp + 0x58]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 44696c: add esp, 8
        R.m.w16(((R.edi + 0x245) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 44696f: mov word ptr [edi + 0x245], ax
        pc = 0x446976; continue;
      case 0x446976:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 446976: mov ecx, dword ptr [ebp + 8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 446979: mov edx, dword ptr [ecx]
        R.push((R.edx >>> 0)); // 44697b: push edx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 44697c: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 446981: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 446984: test eax, eax
        if (R.zf) { pc = 0x446ba2; continue; } // 446986: je 0x446ba2
        pc = 0x44698c; continue;
      case 0x44698c:
        R.edi = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 44698c: mov edi, dword ptr [esp + 0x5c]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 446990: mov ecx, dword ptr [0xb74350]
        R.push(0x1); // 446996: push 1
        R.push((R.edi >>> 0)); // 446998: push edi
        R.call(0x7c47b0, { n: 2, thisEcx: false, calleeClean: true }); // 446999: call 0x7c47b0
        R.ftol(); // 44699e: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4469a3: mov ecx, dword ptr [esp + 0x18]
        R.ebx = ((R.eax >>> 0)) | 0; // 4469a7: mov ebx, eax
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4469a9: mov eax, dword ptr [esp + 0xc]
        R.push(0x1); // 4469ad: push 1
        R.push((R.eax >>> 0)); // 4469af: push eax
        R.push(0x17); // 4469b0: push 0x17
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 4469b2: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4469b7: test eax, eax
        if (R.zf) { pc = 0x446a94; continue; } // 4469b9: je 0x446a94
        pc = 0x4469bf; continue;
      case 0x4469bf:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4469bf: mov ecx, dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x247) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4469c3: mov ax, word ptr [ecx + 0x247]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 4469ca: cmp ax, 0xffff
        if (R.zf) { pc = 0x4469d9; continue; } // 4469ce: je 0x4469d9
        pc = 0x4469d0; continue;
      case 0x4469d0:
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 4469d0: cmp bx, ax
        if (R.cLE) { pc = 0x446a94; continue; } // 4469d3: jle 0x446a94
        pc = 0x4469d9; continue;
      case 0x4469d9:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4469d9: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4469dd: mov edx, dword ptr [esp + 0x1c]
        R.m.w16(((R.eax + 0x247) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 4469e1: mov word ptr [eax + 0x247], bx
        R.eax = (R.add((R.eax >>> 0), 0x249, 32)) | 0; // 4469e8: add eax, 0x249
        R.push((R.eax >>> 0)); // 4469ed: push eax
        R.push((R.edx >>> 0)); // 4469ee: push edx
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 4469ef: call 0x7e4920
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4469f4: mov esi, dword ptr [esp + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4469f8: add esp, 8
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x247) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4469fb: mov ax, word ptr [esi + 0x247]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 446a02: cmp ax, 0xffff
        if (R.zf) { pc = 0x446a11; continue; } // 446a06: je 0x446a11
        pc = 0x446a08; continue;
      case 0x446a08:
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 446a08: cmp bx, ax
        if (R.cLE) { pc = 0x446a98; continue; } // 446a0b: jle 0x446a98
        pc = 0x446a11; continue;
      case 0x446a11:
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 446a11: mov eax, dword ptr [esp + 0x54]
        R.sub(R.m.u16(((R.eax + 0x68) | 0) >>> 0), 0x3, 16); // 446a15: cmp word ptr [eax + 0x68], 3
        if (R.cL) { pc = 0x446a77; continue; } // 446a1a: jl 0x446a77
        pc = 0x446a1c; continue;
      case 0x446a1c:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446a1c: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esi + 0x255) | 0) >>> 0)) | 0; // 446a20: mov ecx, dword ptr [esi + 0x255]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32); // 446a26: cmp ecx, dword ptr [edx]
        if (R.zf) { pc = 0x446a77; continue; } // 446a28: je 0x446a77
        pc = 0x446a2a; continue;
      case 0x446a2a:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 446a2a: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 446a2e: xor ecx, ecx
        R.edx = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 446a30: mov edx, dword ptr [eax + 0x2c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 446a33: test edx, edx
        if (R.cLE) { pc = 0x446a5a; continue; } // 446a35: jle 0x446a5a
        pc = 0x446a37; continue;
      case 0x446a37:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 446a37: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 446a3b: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 446a3d: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 446a41: mov eax, dword ptr [eax + 0x24]
        pc = 0x446a44; continue;
      case 0x446a44:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 446a44: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x446a4e; continue; } // 446a46: jne 0x446a4e
        pc = 0x446a48; continue;
      case 0x446a48:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x17, 8); // 446a48: cmp byte ptr [eax + 4], 0x17
        if (R.zf) { pc = 0x446a6e; continue; } // 446a4c: je 0x446a6e
        pc = 0x446a4e; continue;
      case 0x446a4e:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 446a4e: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 446a4f: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 446a52: cmp ecx, edx
        if (R.cL) { pc = 0x446a44; continue; } // 446a54: jl 0x446a44
        pc = 0x446a56; continue;
      case 0x446a56:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 446a56: mov esi, dword ptr [esp + 0x14]
        pc = 0x446a5a; continue;
      case 0x446a5a:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 446a5a: mov ecx, dword ptr [esp + 0xc]
        R.push(0x17); // 446a5e: push 0x17
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 446a60: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446a62: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 446a66: push edx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 446a67: call 0x452cb0
        pc = 0x446a72; continue; // 446a6c: jmp 0x446a72
      case 0x446a6e:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 446a6e: mov esi, dword ptr [esp + 0x14]
        pc = 0x446a72; continue;
      case 0x446a72:
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x40) | 0) >>> 0), 0x64, 32)); // 446a72: add dword ptr [esp + 0x40], 0x64
        pc = 0x446a77; continue;
      case 0x446a77:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446a77: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (((R.esi + 0x249) | 0)) | 0; // 446a7b: lea eax, [esi + 0x249]
        R.push((R.eax >>> 0)); // 446a81: push eax
        R.push((R.ecx >>> 0)); // 446a82: push ecx
        R.m.w16(((R.esi + 0x247) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 446a83: mov word ptr [esi + 0x247], bx
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 446a8a: call 0x7e4920
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 446a8f: add esp, 8
        pc = 0x446a98; continue; // 446a92: jmp 0x446a98
      case 0x446a94:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 446a94: mov esi, dword ptr [esp + 0x14]
        pc = 0x446a98; continue;
      case 0x446a98:
        R.edx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 446a98: mov edx, dword ptr [esp + 0x58]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 446a9c: mov al, byte ptr [edx + 0x21]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 446a9f: test al, al
        if (R.zf) { pc = 0x446ba2; continue; } // 446aa1: je 0x446ba2
        pc = 0x446aa7; continue;
      case 0x446aa7:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 446aa7: mov ecx, dword ptr [0xb74350]
        R.push(0x2); // 446aad: push 2
        R.push((R.edi >>> 0)); // 446aaf: push edi
        R.call(0x7c47b0, { n: 2, thisEcx: false, calleeClean: true }); // 446ab0: call 0x7c47b0
        R.ftol(); // 446ab5: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 446aba: mov ecx, dword ptr [esp + 0x18]
        R.ebx = ((R.eax >>> 0)) | 0; // 446abe: mov ebx, eax
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 446ac0: mov eax, dword ptr [esp + 0xc]
        R.push(0x1); // 446ac4: push 1
        R.push((R.eax >>> 0)); // 446ac6: push eax
        R.push(0x18); // 446ac7: push 0x18
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 446ac9: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 446ace: test eax, eax
        if (R.zf) { pc = 0x446ba2; continue; } // 446ad0: je 0x446ba2
        pc = 0x446ad6; continue;
      case 0x446ad6:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 446ad6: mov ecx, dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x261) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 446ada: mov ax, word ptr [ecx + 0x261]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 446ae1: cmp ax, 0xffff
        if (R.zf) { pc = 0x446af0; continue; } // 446ae5: je 0x446af0
        pc = 0x446ae7; continue;
      case 0x446ae7:
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 446ae7: cmp bx, ax
        if (R.cLE) { pc = 0x446ba2; continue; } // 446aea: jle 0x446ba2
        pc = 0x446af0; continue;
      case 0x446af0:
        R.m.w16(((R.ecx + 0x261) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 446af0: mov word ptr [ecx + 0x261], bx
        R.ecx = (R.add((R.ecx >>> 0), 0x263, 32)) | 0; // 446af7: add ecx, 0x263
        R.push((R.ecx >>> 0)); // 446afd: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 446afe: mov ecx, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 446b02: push ecx
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 446b03: call 0x7e4920
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x261) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 446b08: mov ax, word ptr [esi + 0x261]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 446b0f: add esp, 8
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 446b12: cmp ax, 0xffff
        if (R.zf) { pc = 0x446b21; continue; } // 446b16: je 0x446b21
        pc = 0x446b18; continue;
      case 0x446b18:
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 446b18: cmp bx, ax
        if (R.cLE) { pc = 0x446ba2; continue; } // 446b1b: jle 0x446ba2
        pc = 0x446b21; continue;
      case 0x446b21:
        R.edx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 446b21: mov edx, dword ptr [esp + 0x54]
        R.sub(R.m.u16(((R.edx + 0x68) | 0) >>> 0), 0x3, 16); // 446b25: cmp word ptr [edx + 0x68], 3
        if (R.cL) { pc = 0x446b87; continue; } // 446b2a: jl 0x446b87
        pc = 0x446b2c; continue;
      case 0x446b2c:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446b2c: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esi + 0x26f) | 0) >>> 0)) | 0; // 446b30: mov eax, dword ptr [esi + 0x26f]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32); // 446b36: cmp eax, dword ptr [ecx]
        if (R.zf) { pc = 0x446b87; continue; } // 446b38: je 0x446b87
        pc = 0x446b3a; continue;
      case 0x446b3a:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 446b3a: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 446b3e: xor ecx, ecx
        R.edx = (R.m.u32(((R.edx + 0x2c) | 0) >>> 0)) | 0; // 446b40: mov edx, dword ptr [edx + 0x2c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 446b43: test edx, edx
        if (R.cLE) { pc = 0x446b66; continue; } // 446b45: jle 0x446b66
        pc = 0x446b47; continue;
      case 0x446b47:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 446b47: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 446b4b: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 446b4d: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 446b51: mov eax, dword ptr [eax + 0x24]
        pc = 0x446b54; continue;
      case 0x446b54:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 446b54: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x446b5e; continue; } // 446b56: jne 0x446b5e
        pc = 0x446b58; continue;
      case 0x446b58:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x18, 8); // 446b58: cmp byte ptr [eax + 4], 0x18
        if (R.zf) { pc = 0x446b78; continue; } // 446b5c: je 0x446b78
        pc = 0x446b5e; continue;
      case 0x446b5e:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 446b5e: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 446b5f: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 446b62: cmp ecx, edx
        if (R.cL) { pc = 0x446b54; continue; } // 446b64: jl 0x446b54
        pc = 0x446b66; continue;
      case 0x446b66:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 446b66: mov ecx, dword ptr [esp + 0xc]
        R.push(0x18); // 446b6a: push 0x18
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 446b6c: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446b6e: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 446b72: push edx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 446b73: call 0x452cb0
        pc = 0x446b78; continue;
      case 0x446b78:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 446b78: mov eax, dword ptr [esp + 0x40]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 446b7c: mov esi, dword ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 446b80: add eax, 0x64
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 446b83: mov dword ptr [esp + 0x40], eax
        pc = 0x446b87; continue;
      case 0x446b87:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446b87: mov eax, dword ptr [esp + 0x1c]
        R.m.w16(((R.esi + 0x261) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 446b8b: mov word ptr [esi + 0x261], bx
        R.esi = (R.add((R.esi >>> 0), 0x263, 32)) | 0; // 446b92: add esi, 0x263
        R.push((R.esi >>> 0)); // 446b98: push esi
        R.push((R.eax >>> 0)); // 446b99: push eax
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 446b9a: call 0x7e4920
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 446b9f: add esp, 8
        pc = 0x446ba2; continue;
      case 0x446ba2:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 446ba2: mov ecx, dword ptr [esp + 0xc]
        R.push(0x1); // 446ba6: push 1
        R.push((R.ecx >>> 0)); // 446ba8: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 446ba9: mov ecx, dword ptr [esp + 0x20]
        R.push(0x19); // 446bad: push 0x19
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 446baf: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 446bb4: test eax, eax
        if (R.zf) { pc = 0x446e8a; continue; } // 446bb6: je 0x446e8a
        pc = 0x446bbc; continue;
      case 0x446bbc:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 446bbc: mov eax, dword ptr [esp + 0x10]
        R.sub(R.m.u32(((R.eax + 0x2a3) | 0) >>> 0), 0xffffffff, 32); // 446bc0: cmp dword ptr [eax + 0x2a3], -1
        if (R.zf) { pc = 0x446c5f; continue; } // 446bc7: je 0x446c5f
        pc = 0x446bcd; continue;
      case 0x446bcd:
        R.edx = (R.m.u32(((R.eax + 0x27f) | 0) >>> 0)) | 0; // 446bcd: mov edx, dword ptr [eax + 0x27f]
        R.ecx = (R.m.u32(((R.eax + 0x27b) | 0) >>> 0)) | 0; // 446bd3: mov ecx, dword ptr [eax + 0x27b]
        R.push((R.edx >>> 0)); // 446bd9: push edx
        R.edx = (((R.esp + 0x17c) | 0)) | 0; // 446bda: lea edx, [esp + 0x17c]
        R.push((R.ecx >>> 0)); // 446be1: push ecx
        R.push((R.edx >>> 0)); // 446be2: push edx
        R.ecx = (((R.eax + 0x29b) | 0)) | 0; // 446be3: lea ecx, [eax + 0x29b]
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 446be9: call 0x54cc30
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 446bee: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 446bf0: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0xb4) | 0) >>> 0, (R.eax >>> 0)); // 446bf3: mov dword ptr [esp + 0xb4], eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446bfa: mov eax, dword ptr [esp + 0x1c]
        R.m.w8(((R.esp + 0x4b8) | 0) >>> 0, 0x1); // 446bfe: mov byte ptr [esp + 0x4b8], 1
        R.m.w32(((R.esp + 0xb0) | 0) >>> 0, (R.esi >>> 0)); // 446c06: mov dword ptr [esp + 0xb0], esi
        R.ecx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 446c0d: mov ecx, dword ptr [eax + 0x14]
        R.edx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 446c10: mov edx, dword ptr [eax + 0x10]
        R.push((R.ecx >>> 0)); // 446c13: push ecx
        R.eax = (((R.esp + 0x18c) | 0)) | 0; // 446c14: lea eax, [esp + 0x18c]
        R.push((R.edx >>> 0)); // 446c1b: push edx
        R.push((R.eax >>> 0)); // 446c1c: push eax
        R.ecx = (0xae2c90) | 0; // 446c1d: mov ecx, 0xae2c90
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 446c22: call 0x54cc30
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 446c27: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xb2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 446c2b: mov dx, word ptr [esp + 0xb2]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 446c33: cmp dx, cx
        if (R.cBE) { pc = 0x446c3f; continue; } // 446c36: jbe 0x446c3f
        pc = 0x446c38; continue;
      case 0x446c38:
        R.eax = (0x1) | 0; // 446c38: mov eax, 1
        pc = 0x446c4f; continue; // 446c3d: jmp 0x446c4f
      case 0x446c3f:
        if (!R.cf) { pc = 0x446c45; continue; } // 446c3f: jae 0x446c45
        pc = 0x446c41; continue;
      case 0x446c41:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 446c41: xor eax, eax
        pc = 0x446c4f; continue; // 446c43: jmp 0x446c4f
      case 0x446c45:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 446c45: xor ecx, ecx
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 446c47: cmp si, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 446c4a: setg cl
        R.eax = ((R.ecx >>> 0)) | 0; // 446c4d: mov eax, ecx
        pc = 0x446c4f; continue;
      case 0x446c4f:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 446c4f: test eax, eax
        R.m.w8(((R.esp + 0x4b8) | 0) >>> 0, 0x0); // 446c51: mov byte ptr [esp + 0x4b8], 0
        if (R.zf) { pc = 0x446e8a; continue; } // 446c59: je 0x446e8a
        pc = 0x446c5f; continue;
      case 0x446c5f:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446c5f: mov ebx, dword ptr [esp + 0x1c]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 446c63: mov esi, dword ptr [esp + 0x10]
        R.edx = (((R.esp + 0x198) | 0)) | 0; // 446c67: lea edx, [esp + 0x198]
        R.edi = (((R.ebx + 0x10) | 0)) | 0; // 446c6e: lea edi, [ebx + 0x10]
        R.ecx = (((R.esi + 0x27b) | 0)) | 0; // 446c71: lea ecx, [esi + 0x27b]
        R.push((R.edi >>> 0)); // 446c77: push edi
        R.push((R.edx >>> 0)); // 446c78: push edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 446c79: call 0x417c10
        R.eax = (((R.esi + 0x283) | 0)) | 0; // 446c7e: lea eax, [esi + 0x283]
        R.push((R.eax >>> 0)); // 446c84: push eax
        R.push((R.ebx >>> 0)); // 446c85: push ebx
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 446c86: call 0x7e4920
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 446c8b: add esp, 8
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 446c8e: lea ecx, [esp + 0x20]
        R.esi = (R.add((R.esi >>> 0), 0x29b, 32)) | 0; // 446c92: add esi, 0x29b
        R.edx = (((R.esp + 0x1a8) | 0)) | 0; // 446c98: lea edx, [esp + 0x1a8]
        R.push((R.ecx >>> 0)); // 446c9f: push ecx
        R.push((R.edx >>> 0)); // 446ca0: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 446ca1: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 446ca3: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 446ca8: mov eax, dword ptr [esp + 0x28]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 446cac: mov ebx, dword ptr [esp + 0x14]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 446cb0: mov dword ptr [esi + 8], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 446cb3: mov cx, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 446cb8: mov word ptr [esi + 0xc], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 446cbc: mov dx, word ptr [esp + 0x2e]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 446cc1: mov word ptr [esi + 0xe], dx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 446cc5: mov al, byte ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 446cc9: mov byte ptr [esi + 0x10], al
        R.ecx = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 446ccc: mov ecx, dword ptr [esp + 0x31]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.ecx >>> 0)); // 446cd0: mov dword ptr [esi + 0x11], ecx
        R.edx = (R.m.u32(((R.esp + 0x35) | 0) >>> 0)) | 0; // 446cd3: mov edx, dword ptr [esp + 0x35]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.edx >>> 0)); // 446cd7: mov dword ptr [esi + 0x15], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 446cda: mov al, byte ptr [esp + 0x39]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 446cde: mov byte ptr [esi + 0x19], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 446ce1: mov cl, byte ptr [esp + 0x3a]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 446ce5: mov byte ptr [esi + 0x1a], cl
        R.edx = (R.m.u32(((R.esp + 0x3b) | 0) >>> 0)) | 0; // 446ce8: mov edx, dword ptr [esp + 0x3b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.edx >>> 0)); // 446cec: mov dword ptr [esi + 0x1b], edx
        R.eax = (R.m.u32(((R.ebx + 0x2a3) | 0) >>> 0)) | 0; // 446cef: mov eax, dword ptr [ebx + 0x2a3]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 446cf5: cmp eax, -1
        if (R.zf) { pc = 0x446d8b; continue; } // 446cf8: je 0x446d8b
        pc = 0x446cfe; continue;
      case 0x446cfe:
        R.eax = (R.m.u32(((R.ebx + 0x27f) | 0) >>> 0)) | 0; // 446cfe: mov eax, dword ptr [ebx + 0x27f]
        R.ecx = (R.m.u32(((R.ebx + 0x27b) | 0) >>> 0)) | 0; // 446d04: mov ecx, dword ptr [ebx + 0x27b]
        R.push((R.eax >>> 0)); // 446d0a: push eax
        R.edx = (((R.esp + 0x1bc) | 0)) | 0; // 446d0b: lea edx, [esp + 0x1bc]
        R.push((R.ecx >>> 0)); // 446d12: push ecx
        R.push((R.edx >>> 0)); // 446d13: push edx
        R.ecx = (((R.ebx + 0x29b) | 0)) | 0; // 446d14: lea ecx, [ebx + 0x29b]
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 446d1a: call 0x54cc30
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 446d1f: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 446d21: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 446d24: mov ecx, dword ptr [edi + 4]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 446d27: mov edx, dword ptr [edi]
        R.m.w32(((R.esp + 0x9c) | 0) >>> 0, (R.eax >>> 0)); // 446d29: mov dword ptr [esp + 0x9c], eax
        R.push((R.ecx >>> 0)); // 446d30: push ecx
        R.eax = (((R.esp + 0x1cc) | 0)) | 0; // 446d31: lea eax, [esp + 0x1cc]
        R.push((R.edx >>> 0)); // 446d38: push edx
        R.push((R.eax >>> 0)); // 446d39: push eax
        R.ecx = (0xae2c90) | 0; // 446d3a: mov ecx, 0xae2c90
        R.m.w8(((R.esp + 0x4c4) | 0) >>> 0, 0x2); // 446d3f: mov byte ptr [esp + 0x4c4], 2
        R.m.w32(((R.esp + 0xa4) | 0) >>> 0, (R.esi >>> 0)); // 446d47: mov dword ptr [esp + 0xa4], esi
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 446d4e: call 0x54cc30
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 446d53: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x9a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 446d57: mov dx, word ptr [esp + 0x9a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 446d5f: cmp dx, cx
        if (R.cBE) { pc = 0x446d6b; continue; } // 446d62: jbe 0x446d6b
        pc = 0x446d64; continue;
      case 0x446d64:
        R.eax = (0x1) | 0; // 446d64: mov eax, 1
        pc = 0x446d7b; continue; // 446d69: jmp 0x446d7b
      case 0x446d6b:
        if (!R.cf) { pc = 0x446d71; continue; } // 446d6b: jae 0x446d71
        pc = 0x446d6d; continue;
      case 0x446d6d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 446d6d: xor eax, eax
        pc = 0x446d7b; continue; // 446d6f: jmp 0x446d7b
      case 0x446d71:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 446d71: xor ecx, ecx
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 446d73: cmp si, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 446d76: setg cl
        R.eax = ((R.ecx >>> 0)) | 0; // 446d79: mov eax, ecx
        pc = 0x446d7b; continue;
      case 0x446d7b:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 446d7b: test eax, eax
        R.m.w8(((R.esp + 0x4b8) | 0) >>> 0, 0x0); // 446d7d: mov byte ptr [esp + 0x4b8], 0
        if (R.zf) { pc = 0x446e8a; continue; } // 446d85: je 0x446e8a
        pc = 0x446d8b; continue;
      case 0x446d8b:
        R.edx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 446d8b: mov edx, dword ptr [esp + 0x54]
        R.sub(R.m.u16(((R.edx + 0x68) | 0) >>> 0), 0x3, 16); // 446d8f: cmp word ptr [edx + 0x68], 3
        if (R.cL) { pc = 0x446e05; continue; } // 446d94: jl 0x446e05
        pc = 0x446d96; continue;
      case 0x446d96:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 446d96: mov eax, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 446d99: mov ecx, dword ptr [edi]
        R.push((R.eax >>> 0)); // 446d9b: push eax
        R.edx = (((R.esp + 0x1dc) | 0)) | 0; // 446d9c: lea edx, [esp + 0x1dc]
        R.push((R.ecx >>> 0)); // 446da3: push ecx
        R.push((R.edx >>> 0)); // 446da4: push edx
        R.ecx = (0xae2c90) | 0; // 446da5: mov ecx, 0xae2c90
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 446daa: call 0x54cc30
        R.sub(R.m.u16(((R.eax + 0x2) | 0) >>> 0), 0x14, 16); // 446daf: cmp word ptr [eax + 2], 0x14
        R.eax = ((R.eax & 0xffffff00) | (((R.cf ? 1 : 0) & 0xff) << 0)) | 0; // 446db4: setb al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 446db7: test al, al
        if (R.zf) { pc = 0x446e05; continue; } // 446db9: je 0x446e05
        pc = 0x446dbb; continue;
      case 0x446dbb:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446dbb: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.ebx + 0x28f) | 0) >>> 0)) | 0; // 446dbf: mov eax, dword ptr [ebx + 0x28f]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32); // 446dc5: cmp eax, dword ptr [ecx]
        if (R.zf) { pc = 0x446e05; continue; } // 446dc7: je 0x446e05
        pc = 0x446dc9; continue;
      case 0x446dc9:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 446dc9: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 446dcd: xor ecx, ecx
        R.edx = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 446dcf: mov edx, dword ptr [eax + 0x2c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 446dd2: test edx, edx
        if (R.cLE) { pc = 0x446df5; continue; } // 446dd4: jle 0x446df5
        pc = 0x446dd6; continue;
      case 0x446dd6:
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 446dd6: mov esi, dword ptr [esp + 0xc]
        R.eax = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 446dda: mov eax, dword ptr [eax + 0x24]
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 446ddd: mov esi, dword ptr [esi]
        pc = 0x446ddf; continue;
      case 0x446ddf:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 446ddf: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x446de9; continue; } // 446de1: jne 0x446de9
        pc = 0x446de3; continue;
      case 0x446de3:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x19, 8); // 446de3: cmp byte ptr [eax + 4], 0x19
        if (R.zf) { pc = 0x446e05; continue; } // 446de7: je 0x446e05
        pc = 0x446de9; continue;
      case 0x446de9:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 446de9: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 446dea: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 446ded: cmp ecx, edx
        if (R.cL) { pc = 0x446ddf; continue; } // 446def: jl 0x446ddf
        pc = 0x446df1; continue;
      case 0x446df1:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 446df1: mov eax, dword ptr [esp + 0x18]
        pc = 0x446df5; continue;
      case 0x446df5:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 446df5: mov edx, dword ptr [esp + 0xc]
        R.push(0x19); // 446df9: push 0x19
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 446dfb: mov ecx, dword ptr [edx]
        R.push((R.ecx >>> 0)); // 446dfd: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 446dfe: mov ecx, eax
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 446e00: call 0x452cb0
        pc = 0x446e05; continue;
      case 0x446e05:
        R.edx = (((R.esp + 0x1e8) | 0)) | 0; // 446e05: lea edx, [esp + 0x1e8]
        R.push((R.edi >>> 0)); // 446e0c: push edi
        R.push((R.edx >>> 0)); // 446e0d: push edx
        R.ecx = (((R.ebx + 0x27b) | 0)) | 0; // 446e0e: lea ecx, [ebx + 0x27b]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 446e14: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446e19: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (((R.ebx + 0x283) | 0)) | 0; // 446e1d: lea eax, [ebx + 0x283]
        R.push((R.eax >>> 0)); // 446e23: push eax
        R.push((R.ecx >>> 0)); // 446e24: push ecx
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 446e25: call 0x7e4920
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 446e2a: add esp, 8
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 446e2d: lea edx, [esp + 0x20]
        R.esi = (((R.ebx + 0x29b) | 0)) | 0; // 446e31: lea esi, [ebx + 0x29b]
        R.eax = (((R.esp + 0x1f8) | 0)) | 0; // 446e37: lea eax, [esp + 0x1f8]
        R.push((R.edx >>> 0)); // 446e3e: push edx
        R.push((R.eax >>> 0)); // 446e3f: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 446e40: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 446e42: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 446e47: mov ecx, dword ptr [esp + 0x28]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 446e4b: mov dword ptr [esi + 8], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 446e4e: mov dx, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 446e53: mov word ptr [esi + 0xc], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 446e57: mov ax, word ptr [esp + 0x2e]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 446e5c: mov word ptr [esi + 0xe], ax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 446e60: mov cl, byte ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 446e64: mov byte ptr [esi + 0x10], cl
        R.edx = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 446e67: mov edx, dword ptr [esp + 0x31]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.edx >>> 0)); // 446e6b: mov dword ptr [esi + 0x11], edx
        R.eax = (R.m.u32(((R.esp + 0x35) | 0) >>> 0)) | 0; // 446e6e: mov eax, dword ptr [esp + 0x35]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.eax >>> 0)); // 446e72: mov dword ptr [esi + 0x15], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 446e75: mov cl, byte ptr [esp + 0x39]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 446e79: mov byte ptr [esi + 0x19], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 446e7c: mov dl, byte ptr [esp + 0x3a]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 446e80: mov byte ptr [esi + 0x1a], dl
        R.eax = (R.m.u32(((R.esp + 0x3b) | 0) >>> 0)) | 0; // 446e83: mov eax, dword ptr [esp + 0x3b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 446e87: mov dword ptr [esi + 0x1b], eax
        pc = 0x446e8a; continue;
      case 0x446e8a:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 446e8a: mov ecx, dword ptr [esp + 0xc]
        R.push(0x1); // 446e8e: push 1
        R.push((R.ecx >>> 0)); // 446e90: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 446e91: mov ecx, dword ptr [esp + 0x20]
        R.push(0x1a); // 446e95: push 0x1a
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 446e97: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 446e9c: test eax, eax
        if (R.zf) { pc = 0x447189; continue; } // 446e9e: je 0x447189
        pc = 0x446ea4; continue;
      case 0x446ea4:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 446ea4: mov ebx, dword ptr [esp + 0x10]
        R.sub(R.m.u32(((R.ebx + 0x2e2) | 0) >>> 0), 0xffffffff, 32); // 446ea8: cmp dword ptr [ebx + 0x2e2], -1
        if (R.zf) { pc = 0x446f47; continue; } // 446eaf: je 0x446f47
        pc = 0x446eb5; continue;
      case 0x446eb5:
        R.edx = (R.m.u32(((R.ebx + 0x2be) | 0) >>> 0)) | 0; // 446eb5: mov edx, dword ptr [ebx + 0x2be]
        R.eax = (R.m.u32(((R.ebx + 0x2ba) | 0) >>> 0)) | 0; // 446ebb: mov eax, dword ptr [ebx + 0x2ba]
        R.push((R.edx >>> 0)); // 446ec1: push edx
        R.ecx = (((R.esp + 0x20c) | 0)) | 0; // 446ec2: lea ecx, [esp + 0x20c]
        R.push((R.eax >>> 0)); // 446ec9: push eax
        R.push((R.ecx >>> 0)); // 446eca: push ecx
        R.ecx = (((R.ebx + 0x2da) | 0)) | 0; // 446ecb: lea ecx, [ebx + 0x2da]
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 446ed1: call 0x54cc30
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 446ed6: mov esi, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 446ed8: mov edx, dword ptr [eax + 4]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446edb: mov eax, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0xac) | 0) >>> 0, (R.edx >>> 0)); // 446edf: mov dword ptr [esp + 0xac], edx
        R.m.w8(((R.esp + 0x4b8) | 0) >>> 0, 0x3); // 446ee6: mov byte ptr [esp + 0x4b8], 3
        R.m.w32(((R.esp + 0xa8) | 0) >>> 0, (R.esi >>> 0)); // 446eee: mov dword ptr [esp + 0xa8], esi
        R.ecx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 446ef5: mov ecx, dword ptr [eax + 0x14]
        R.edx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 446ef8: mov edx, dword ptr [eax + 0x10]
        R.push((R.ecx >>> 0)); // 446efb: push ecx
        R.eax = (((R.esp + 0x21c) | 0)) | 0; // 446efc: lea eax, [esp + 0x21c]
        R.push((R.edx >>> 0)); // 446f03: push edx
        R.push((R.eax >>> 0)); // 446f04: push eax
        R.ecx = (0xae2c90) | 0; // 446f05: mov ecx, 0xae2c90
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 446f0a: call 0x54cc30
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 446f0f: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xaa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 446f13: mov dx, word ptr [esp + 0xaa]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 446f1b: cmp dx, cx
        if (!R.cf) { pc = 0x446f27; continue; } // 446f1e: jae 0x446f27
        pc = 0x446f20; continue;
      case 0x446f20:
        R.eax = (0x1) | 0; // 446f20: mov eax, 1
        pc = 0x446f37; continue; // 446f25: jmp 0x446f37
      case 0x446f27:
        if (R.cBE) { pc = 0x446f2d; continue; } // 446f27: jbe 0x446f2d
        pc = 0x446f29; continue;
      case 0x446f29:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 446f29: xor eax, eax
        pc = 0x446f37; continue; // 446f2b: jmp 0x446f37
      case 0x446f2d:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 446f2d: xor ecx, ecx
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 446f2f: cmp si, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 446f32: setl cl
        R.eax = ((R.ecx >>> 0)) | 0; // 446f35: mov eax, ecx
        pc = 0x446f37; continue;
      case 0x446f37:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 446f37: test eax, eax
        R.m.w8(((R.esp + 0x4b8) | 0) >>> 0, 0x0); // 446f39: mov byte ptr [esp + 0x4b8], 0
        if (R.zf) { pc = 0x447189; continue; } // 446f41: je 0x447189
        pc = 0x446f47; continue;
      case 0x446f47:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 446f47: mov esi, dword ptr [esp + 0x1c]
        R.edx = (((R.esp + 0x228) | 0)) | 0; // 446f4b: lea edx, [esp + 0x228]
        R.ecx = (((R.ebx + 0x2ba) | 0)) | 0; // 446f52: lea ecx, [ebx + 0x2ba]
        R.edi = (((R.esi + 0x10) | 0)) | 0; // 446f58: lea edi, [esi + 0x10]
        R.push((R.edi >>> 0)); // 446f5b: push edi
        R.push((R.edx >>> 0)); // 446f5c: push edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 446f5d: call 0x417c10
        R.eax = (((R.ebx + 0x2c2) | 0)) | 0; // 446f62: lea eax, [ebx + 0x2c2]
        R.push((R.eax >>> 0)); // 446f68: push eax
        R.push((R.esi >>> 0)); // 446f69: push esi
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 446f6a: call 0x7e4920
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 446f6f: add esp, 8
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 446f72: lea ecx, [esp + 0x20]
        R.esi = (((R.ebx + 0x2da) | 0)) | 0; // 446f76: lea esi, [ebx + 0x2da]
        R.edx = (((R.esp + 0x238) | 0)) | 0; // 446f7c: lea edx, [esp + 0x238]
        R.push((R.ecx >>> 0)); // 446f83: push ecx
        R.push((R.edx >>> 0)); // 446f84: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 446f85: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 446f87: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 446f8c: mov eax, dword ptr [esp + 0x28]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 446f90: mov ebx, dword ptr [esp + 0x14]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 446f94: mov dword ptr [esi + 8], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 446f97: mov cx, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 446f9c: mov word ptr [esi + 0xc], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 446fa0: mov dx, word ptr [esp + 0x2e]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 446fa5: mov word ptr [esi + 0xe], dx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 446fa9: mov al, byte ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 446fad: mov byte ptr [esi + 0x10], al
        R.ecx = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 446fb0: mov ecx, dword ptr [esp + 0x31]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.ecx >>> 0)); // 446fb4: mov dword ptr [esi + 0x11], ecx
        R.edx = (R.m.u32(((R.esp + 0x35) | 0) >>> 0)) | 0; // 446fb7: mov edx, dword ptr [esp + 0x35]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.edx >>> 0)); // 446fbb: mov dword ptr [esi + 0x15], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 446fbe: mov al, byte ptr [esp + 0x39]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 446fc2: mov byte ptr [esi + 0x19], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 446fc5: mov cl, byte ptr [esp + 0x3a]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 446fc9: mov byte ptr [esi + 0x1a], cl
        R.edx = (R.m.u32(((R.esp + 0x3b) | 0) >>> 0)) | 0; // 446fcc: mov edx, dword ptr [esp + 0x3b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.edx >>> 0)); // 446fd0: mov dword ptr [esi + 0x1b], edx
        R.eax = (R.m.u32(((R.ebx + 0x2e2) | 0) >>> 0)) | 0; // 446fd3: mov eax, dword ptr [ebx + 0x2e2]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 446fd9: cmp eax, -1
        if (R.zf) { pc = 0x44706f; continue; } // 446fdc: je 0x44706f
        pc = 0x446fe2; continue;
      case 0x446fe2:
        R.eax = (R.m.u32(((R.ebx + 0x2be) | 0) >>> 0)) | 0; // 446fe2: mov eax, dword ptr [ebx + 0x2be]
        R.ecx = (R.m.u32(((R.ebx + 0x2ba) | 0) >>> 0)) | 0; // 446fe8: mov ecx, dword ptr [ebx + 0x2ba]
        R.push((R.eax >>> 0)); // 446fee: push eax
        R.edx = (((R.esp + 0x24c) | 0)) | 0; // 446fef: lea edx, [esp + 0x24c]
        R.push((R.ecx >>> 0)); // 446ff6: push ecx
        R.push((R.edx >>> 0)); // 446ff7: push edx
        R.ecx = (((R.ebx + 0x2da) | 0)) | 0; // 446ff8: lea ecx, [ebx + 0x2da]
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 446ffe: call 0x54cc30
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 447003: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 447005: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 447008: mov ecx, dword ptr [edi + 4]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 44700b: mov edx, dword ptr [edi]
        R.m.w32(((R.esp + 0xbc) | 0) >>> 0, (R.eax >>> 0)); // 44700d: mov dword ptr [esp + 0xbc], eax
        R.push((R.ecx >>> 0)); // 447014: push ecx
        R.eax = (((R.esp + 0x25c) | 0)) | 0; // 447015: lea eax, [esp + 0x25c]
        R.push((R.edx >>> 0)); // 44701c: push edx
        R.push((R.eax >>> 0)); // 44701d: push eax
        R.ecx = (0xae2c90) | 0; // 44701e: mov ecx, 0xae2c90
        R.m.w8(((R.esp + 0x4c4) | 0) >>> 0, 0x4); // 447023: mov byte ptr [esp + 0x4c4], 4
        R.m.w32(((R.esp + 0xc4) | 0) >>> 0, (R.esi >>> 0)); // 44702b: mov dword ptr [esp + 0xc4], esi
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 447032: call 0x54cc30
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 447037: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xba) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 44703b: mov dx, word ptr [esp + 0xba]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 447043: cmp dx, cx
        if (!R.cf) { pc = 0x44704f; continue; } // 447046: jae 0x44704f
        pc = 0x447048; continue;
      case 0x447048:
        R.eax = (0x1) | 0; // 447048: mov eax, 1
        pc = 0x44705f; continue; // 44704d: jmp 0x44705f
      case 0x44704f:
        if (R.cBE) { pc = 0x447055; continue; } // 44704f: jbe 0x447055
        pc = 0x447051; continue;
      case 0x447051:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 447051: xor eax, eax
        pc = 0x44705f; continue; // 447053: jmp 0x44705f
      case 0x447055:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 447055: xor ecx, ecx
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 447057: cmp si, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 44705a: setl cl
        R.eax = ((R.ecx >>> 0)) | 0; // 44705d: mov eax, ecx
        pc = 0x44705f; continue;
      case 0x44705f:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 44705f: test eax, eax
        R.m.w8(((R.esp + 0x4b8) | 0) >>> 0, 0x0); // 447061: mov byte ptr [esp + 0x4b8], 0
        if (R.zf) { pc = 0x447189; continue; } // 447069: je 0x447189
        pc = 0x44706f; continue;
      case 0x44706f:
        R.edx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 44706f: mov edx, dword ptr [esp + 0x54]
        R.sub(R.m.u16(((R.edx + 0x68) | 0) >>> 0), 0x3, 16); // 447073: cmp word ptr [edx + 0x68], 3
        if (R.cL) { pc = 0x447104; continue; } // 447078: jl 0x447104
        pc = 0x44707e; continue;
      case 0x44707e:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 44707e: mov eax, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 447081: mov ecx, dword ptr [edi]
        R.push((R.eax >>> 0)); // 447083: push eax
        R.edx = (((R.esp + 0x26c) | 0)) | 0; // 447084: lea edx, [esp + 0x26c]
        R.push((R.ecx >>> 0)); // 44708b: push ecx
        R.push((R.edx >>> 0)); // 44708c: push edx
        R.ecx = (0xae2c90) | 0; // 44708d: mov ecx, 0xae2c90
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 447092: call 0x54cc30
        R.sub(R.m.u16(((R.eax + 0x2) | 0) >>> 0), 0x23, 16); // 447097: cmp word ptr [eax + 2], 0x23
        if (R.cBE) { pc = 0x447104; continue; } // 44709c: jbe 0x447104
        pc = 0x44709e; continue;
      case 0x44709e:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 44709e: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.ebx + 0x2ce) | 0) >>> 0)) | 0; // 4470a2: mov eax, dword ptr [ebx + 0x2ce]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32); // 4470a8: cmp eax, dword ptr [ecx]
        if (R.zf) { pc = 0x447104; continue; } // 4470aa: je 0x447104
        pc = 0x4470ac; continue;
      case 0x4470ac:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4470ac: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4470b0: xor ecx, ecx
        R.edx = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 4470b2: mov edx, dword ptr [eax + 0x2c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4470b5: test edx, edx
        if (R.cLE) { pc = 0x4470d8; continue; } // 4470b7: jle 0x4470d8
        pc = 0x4470b9; continue;
      case 0x4470b9:
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4470b9: mov esi, dword ptr [esp + 0xc]
        R.eax = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 4470bd: mov eax, dword ptr [eax + 0x24]
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4470c0: mov esi, dword ptr [esi]
        pc = 0x4470c2; continue;
      case 0x4470c2:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 4470c2: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x4470cc; continue; } // 4470c4: jne 0x4470cc
        pc = 0x4470c6; continue;
      case 0x4470c6:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x1a, 8); // 4470c6: cmp byte ptr [eax + 4], 0x1a
        if (R.zf) { pc = 0x4470e8; continue; } // 4470ca: je 0x4470e8
        pc = 0x4470cc; continue;
      case 0x4470cc:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 4470cc: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 4470cd: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4470d0: cmp ecx, edx
        if (R.cL) { pc = 0x4470c2; continue; } // 4470d2: jl 0x4470c2
        pc = 0x4470d4; continue;
      case 0x4470d4:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4470d4: mov eax, dword ptr [esp + 0x18]
        pc = 0x4470d8; continue;
      case 0x4470d8:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4470d8: mov edx, dword ptr [esp + 0xc]
        R.push(0x1a); // 4470dc: push 0x1a
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4470de: mov ecx, dword ptr [edx]
        R.push((R.ecx >>> 0)); // 4470e0: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 4470e1: mov ecx, eax
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 4470e3: call 0x452cb0
        pc = 0x4470e8; continue;
      case 0x4470e8:
        R.edx = (((R.m.u16(((R.esp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 4470e8: movsx edx, word ptr [esp + 0x40]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 4470ed: mov dword ptr [esp + 0x44], edx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 4470f1: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * 1.25; // 4470f5: fmul qword ptr [0x968928]
        R.ftol(); // 4470fb: call 0x945640
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 447100: mov dword ptr [esp + 0x40], eax
        pc = 0x447104; continue;
      case 0x447104:
        R.eax = (((R.esp + 0x278) | 0)) | 0; // 447104: lea eax, [esp + 0x278]
        R.push((R.edi >>> 0)); // 44710b: push edi
        R.push((R.eax >>> 0)); // 44710c: push eax
        R.ecx = (((R.ebx + 0x2ba) | 0)) | 0; // 44710d: lea ecx, [ebx + 0x2ba]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 447113: call 0x417c10
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 447118: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (((R.ebx + 0x2c2) | 0)) | 0; // 44711c: lea ecx, [ebx + 0x2c2]
        R.push((R.ecx >>> 0)); // 447122: push ecx
        R.push((R.edx >>> 0)); // 447123: push edx
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 447124: call 0x7e4920
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 447129: add esp, 8
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 44712c: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x288) | 0)) | 0; // 447130: lea ecx, [esp + 0x288]
        R.esi = (((R.ebx + 0x2da) | 0)) | 0; // 447137: lea esi, [ebx + 0x2da]
        R.push((R.eax >>> 0)); // 44713d: push eax
        R.push((R.ecx >>> 0)); // 44713e: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 44713f: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 447141: call 0x417c10
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 447146: mov edx, dword ptr [esp + 0x28]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 44714a: mov dword ptr [esi + 8], edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 44714d: mov ax, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 447152: mov word ptr [esi + 0xc], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 447156: mov cx, word ptr [esp + 0x2e]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 44715b: mov word ptr [esi + 0xe], cx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44715f: mov dl, byte ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 447163: mov byte ptr [esi + 0x10], dl
        R.eax = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 447166: mov eax, dword ptr [esp + 0x31]
        R.m.w32(((R.esi + 0x11) | 0) >>> 0, (R.eax >>> 0)); // 44716a: mov dword ptr [esi + 0x11], eax
        R.ecx = (R.m.u32(((R.esp + 0x35) | 0) >>> 0)) | 0; // 44716d: mov ecx, dword ptr [esp + 0x35]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, (R.ecx >>> 0)); // 447171: mov dword ptr [esi + 0x15], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 447174: mov dl, byte ptr [esp + 0x39]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 447178: mov byte ptr [esi + 0x19], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44717b: mov al, byte ptr [esp + 0x3a]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 44717f: mov byte ptr [esi + 0x1a], al
        R.ecx = (R.m.u32(((R.esp + 0x3b) | 0) >>> 0)) | 0; // 447182: mov ecx, dword ptr [esp + 0x3b]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.ecx >>> 0)); // 447186: mov dword ptr [esi + 0x1b], ecx
        pc = 0x447189; continue;
      case 0x447189:
        R.ebx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 447189: mov ebx, dword ptr [esp + 0x40]
        R.sub(((R.ebx >>> 0) & 0xffff), 0x28, 16); // 44718d: cmp bx, 0x28
        if (R.cL) { pc = 0x4473c2; continue; } // 447191: jl 0x4473c2
        pc = 0x447197; continue;
      case 0x447197:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 447197: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 44719b: test eax, eax
        if (R.zf) { pc = 0x4471af; continue; } // 44719d: je 0x4471af
        pc = 0x44719f; continue;
      case 0x44719f:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 44719f: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4471a1: mov ecx, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 4471a7: cmp edx, ecx
        if (!R.cL) { pc = 0x4473c2; continue; } // 4471a9: jge 0x4473c2
        pc = 0x4471af; continue;
      case 0x4471af:
        R.edi = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 4471af: mov edi, dword ptr [esp + 0x6c]
        R.sub(((R.edi >>> 0) & 0xffff), 0x5, 16); // 4471b3: cmp di, 5
        if (R.cL) { pc = 0x4473c2; continue; } // 4471b7: jl 0x4473c2
        pc = 0x4471bd; continue;
      case 0x4471bd:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4471bd: mov ecx, dword ptr [0xde1f54]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4471c3: test ecx, ecx
        if (R.zf) { pc = 0x4471d7; continue; } // 4471c5: je 0x4471d7
        pc = 0x4471c7; continue;
      case 0x4471c7:
        R.push(0x0); // 4471c7: push 0
        R.push((R.eax >>> 0)); // 4471c9: push eax
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 4471ca: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4471cf: test eax, eax
        if (!R.zf) { pc = 0x4473c2; continue; } // 4471d1: jne 0x4473c2
        pc = 0x4471d7; continue;
      case 0x4471d7:
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 4471d7: test bx, bx
        if (R.zf) { pc = 0x4472dc; continue; } // 4471da: je 0x4472dc
        pc = 0x4471e0; continue;
      case 0x4471e0:
        R.esi = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 4471e0: mov esi, dword ptr [esp + 0x68]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4471e4: test esi, esi
        if (R.zf) { pc = 0x447217; continue; } // 4471e6: je 0x447217
        pc = 0x4471e8; continue;
      case 0x4471e8:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4471e8: movsx eax, di
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 4471eb: mov dword ptr [esp + 0x44], eax
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 4471ef: fild dword ptr [esp + 0x44]
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4471f3: movsx ecx, bx
        R.st[0] = R.st[0] * 0.08; // 4471f6: fmul qword ptr [0x968920]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 4471fc: mov dword ptr [esp + 0x44], ecx
        R.st[0] = R.st[0] + 1.0; // 447200: fadd qword ptr [0x967890]
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 447206: fild dword ptr [esp + 0x44]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 44720a: fmulp st(1)
        R.ftol(); // 44720c: call 0x945640
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 447211: mov dword ptr [esp + 0x40], eax
        R.ebx = ((R.eax >>> 0)) | 0; // 447215: mov ebx, eax
        pc = 0x447217; continue;
      case 0x447217:
        R.eax = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 447217: mov eax, dword ptr [esp + 0x84]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 44721e: test eax, eax
        if (R.zf) { pc = 0x447250; continue; } // 447220: je 0x447250
        pc = 0x447222; continue;
      case 0x447222:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 447222: movsx edx, di
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 447225: mov dword ptr [esp + 0x44], edx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 447229: fild dword ptr [esp + 0x44]
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 44722d: movsx eax, bx
        R.st[0] = R.st[0] * 0.08; // 447230: fmul qword ptr [0x968920]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 447236: mov dword ptr [esp + 0x44], eax
        R.st[0] = R.st[0] + 1.0; // 44723a: fadd qword ptr [0x967890]
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 447240: fild dword ptr [esp + 0x44]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 447244: fmulp st(1)
        R.ftol(); // 447246: call 0x945640
        pc = 0x4472d6; continue; // 44724b: jmp 0x4472d6
      case 0x447250:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 447250: test esi, esi
        if (!R.zf) { pc = 0x4472dc; continue; } // 447252: jne 0x4472dc
        pc = 0x447258; continue;
      case 0x447258:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 447258: mov ecx, dword ptr [esp + 0xc]
        R.eax = (0x10624dd3) | 0; // 44725c: mov eax, 0x10624dd3
        R.esi = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 447261: movsx esi, word ptr [ecx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 447268: imul esi
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 44726a: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 44726d: mov eax, edx
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 44726f: movsx ecx, di
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 447272: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 447275: add edx, eax
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 447277: cmp ecx, edx
        if (!R.cL) { pc = 0x4472dc; continue; } // 447279: jge 0x4472dc
        pc = 0x44727b; continue;
      case 0x44727b:
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 44727b: lea edx, [ecx + ecx*2]
        R.eax = (((R.ecx + R.edx * 8) | 0)) | 0; // 44727e: lea eax, [ecx + edx*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 447281: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 447284: shl eax, 2
        R.edx = R.eax < 0 ? -1 : 0; // 447287: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 447288: idiv esi
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 44728a: mov dword ptr [esp + 0x44], eax
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 44728e: fild dword ptr [esp + 0x44]
        R.fpush(0.2); // 447292: fld qword ptr [0x968918]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 447298: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 44729a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 44729c: test ah, 0x41
        if (!R.zf) { pc = 0x4472ab; continue; } // 44729f: jne 0x4472ab
        pc = 0x4472a1; continue;
      case 0x4472a1:
        R.fpop(); // 4472a1: fstp st(0)
        R.fpush(0.2); // 4472a3: fld qword ptr [0x968918]
        pc = 0x4472c2; continue; // 4472a9: jmp 0x4472c2
      case 0x4472ab:
        R.fpush(1.0); // 4472ab: fld qword ptr [0x967890]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 4472b1: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4472b3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 4472b5: test ah, 1
        if (R.zf) { pc = 0x4472c2; continue; } // 4472b8: je 0x4472c2
        pc = 0x4472ba; continue;
      case 0x4472ba:
        R.fpop(); // 4472ba: fstp st(0)
        R.fpush(1.0); // 4472bc: fld qword ptr [0x967890]
        pc = 0x4472c2; continue;
      case 0x4472c2:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4472c2: movsx eax, bx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 4472c5: mov dword ptr [esp + 0x44], eax
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 4472c9: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * R.st[1]; // 4472cd: fmul st(1)
        R.ftol(); // 4472cf: call 0x945640
        R.fpop(); // 4472d4: fstp st(0)
        pc = 0x4472d6; continue;
      case 0x4472d6:
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 4472d6: mov dword ptr [esp + 0x40], eax
        R.ebx = ((R.eax >>> 0)) | 0; // 4472da: mov ebx, eax
        pc = 0x4472dc; continue;
      case 0x4472dc:
        R.esi = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4472dc: movsx esi, bx
        R.push(0xfa0); // 4472df: push 0xfa0
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.esi >>> 0)); // 4472e4: mov dword ptr [esp + 0x48], esi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4472e8: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0xfa, 32)) | 0; // 4472ed: add eax, 0xfa
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4472f2: add esp, 4
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 4472f5: cmp esi, eax
        if (R.cLE) { pc = 0x447315; continue; } // 4472f7: jle 0x447315
        pc = 0x4472f9; continue;
      case 0x4472f9:
        R.ebx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4472f9: mov ebx, dword ptr [esp + 0xc]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4472fd: mov edi, dword ptr [esp + 0x1c]
        R.push(0x1); // 447301: push 1
        R.push((R.edi >>> 0)); // 447303: push edi
        R.ecx = (R.m.u32(((R.ebx + 0xbf) | 0) >>> 0)) | 0; // 447304: mov ecx, dword ptr [ebx + 0xbf]
        R.push((R.ecx >>> 0)); // 44730a: push ecx
        R.call(0x547a10, { n: 3, thisEcx: false, calleeClean: false }); // 44730b: call 0x547a10
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 447310: add esp, 0xc
        pc = 0x44731d; continue; // 447313: jmp 0x44731d
      case 0x447315:
        R.ebx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 447315: mov ebx, dword ptr [esp + 0xc]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 447319: mov edi, dword ptr [esp + 0x1c]
        pc = 0x44731d; continue;
      case 0x44731d:
        R.push(0xfa0); // 44731d: push 0xfa0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 447322: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0xfa, 32)) | 0; // 447327: add eax, 0xfa
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 44732c: add esp, 4
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 44732f: cmp esi, eax
        if (R.cLE) { pc = 0x447345; continue; } // 447331: jle 0x447345
        pc = 0x447333; continue;
      case 0x447333:
        R.edx = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 447333: mov edx, dword ptr [ebx + 0xcf]
        R.push(0x1); // 447339: push 1
        R.push((R.edi >>> 0)); // 44733b: push edi
        R.push((R.edx >>> 0)); // 44733c: push edx
        R.call(0x547a10, { n: 3, thisEcx: false, calleeClean: false }); // 44733d: call 0x547a10
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 447342: add esp, 0xc
        pc = 0x447345; continue;
      case 0x447345:
        R.push(0xfa0); // 447345: push 0xfa0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 44734a: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0xfa, 32)) | 0; // 44734f: add eax, 0xfa
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 447354: add esp, 4
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 447357: cmp esi, eax
        if (R.cLE) { pc = 0x447367; continue; } // 447359: jle 0x447367
        pc = 0x44735b; continue;
      case 0x44735b:
        R.push(0x1); // 44735b: push 1
        R.push((R.edi >>> 0)); // 44735d: push edi
        R.push((R.ebx >>> 0)); // 44735e: push ebx
        R.call(0x547870, { n: 3, thisEcx: false, calleeClean: false }); // 44735f: call 0x547870
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 447364: add esp, 0xc
        pc = 0x447367; continue;
      case 0x447367:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 447367: mov eax, dword ptr [esp + 0xc]
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 44736b: mov ebx, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, 0x32); // 44736f: mov dword ptr [esp + 0x5c], 0x32
        R.edi = (((R.eax + 0xd7) | 0)) | 0; // 447377: lea edi, [eax + 0xd7]
        pc = 0x44737d; continue;
      case 0x44737d:
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 44737d: mov esi, dword ptr [edi]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 44737f: test esi, esi
        if (R.zf) { pc = 0x4473b4; continue; } // 447381: je 0x4473b4
        pc = 0x447383; continue;
      case 0x447383:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 447383: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 447386: test eax, eax
        if (R.zf) { pc = 0x4473b4; continue; } // 447388: je 0x4473b4
        pc = 0x44738a; continue;
      case 0x44738a:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 44738a: cmp esi, ebx
        if (R.zf) { pc = 0x4473b4; continue; } // 44738c: je 0x4473b4
        pc = 0x44738e; continue;
      case 0x44738e:
        R.push(0x1b58); // 44738e: push 0x1b58
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 447393: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 447398: mov ecx, dword ptr [esp + 0x48]
        R.eax = (R.add((R.eax >>> 0), 0xfa, 32)) | 0; // 44739c: add eax, 0xfa
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4473a1: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4473a4: cmp ecx, eax
        if (R.cLE) { pc = 0x4473b4; continue; } // 4473a6: jle 0x4473b4
        pc = 0x4473a8; continue;
      case 0x4473a8:
        R.push(0x1); // 4473a8: push 1
        R.push((R.ebx >>> 0)); // 4473aa: push ebx
        R.push((R.esi >>> 0)); // 4473ab: push esi
        R.call(0x547a10, { n: 3, thisEcx: false, calleeClean: false }); // 4473ac: call 0x547a10
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4473b1: add esp, 0xc
        pc = 0x4473b4; continue;
      case 0x4473b4:
        R.eax = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 4473b4: mov eax, dword ptr [esp + 0x5c]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 4473b8: add edi, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4473bb: dec eax
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 4473bc: mov dword ptr [esp + 0x5c], eax
        if (!R.zf) { pc = 0x44737d; continue; } // 4473c0: jne 0x44737d
        pc = 0x4473c2; continue;
      case 0x4473c2:
        R.eax = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 4473c2: mov eax, dword ptr [esp + 0x74]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4473c6: inc eax
        R.sub((R.eax >>> 0), 0x14, 32); // 4473c7: cmp eax, 0x14
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 4473ca: mov dword ptr [esp + 0x74], eax
        if (R.cL) { pc = 0x445e09; continue; } // 4473ce: jl 0x445e09
        pc = 0x4473d4; continue;
      case 0x4473d4:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4473d4: mov ecx, dword ptr [ebp + 8]
        R.edx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 4473d7: mov edx, dword ptr [ecx + 0x14]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 4473da: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 4473e0: push edx
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 4473e1: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4473e6: test eax, eax
        if (!R.zf) { pc = 0x4473f8; continue; } // 4473e8: jne 0x4473f8
        pc = 0x4473ea; continue;
      case 0x4473ea:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4473ea: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + 0x1f1) | 0) >>> 0, 0xbf800000); // 4473ee: mov dword ptr [eax + 0x1f1], 0xbf800000
        pc = 0x4473f8; continue;
      case 0x4473f8:
        R.eax = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 4473f8: mov eax, dword ptr [esp + 0x64]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4473fc: inc eax
        R.sub((R.eax >>> 0), 0x2, 32); // 4473fd: cmp eax, 2
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 447400: mov dword ptr [esp + 0x64], eax
        if (R.cL) { pc = 0x444aa0; continue; } // 447404: jl 0x444aa0
        pc = 0x44740a; continue;
      case 0x44740a:
        R.ecx = (R.m.u32(((R.esp + 0x4b0) | 0) >>> 0)) | 0; // 44740a: mov ecx, dword ptr [esp + 0x4b0]
        R.edi = (R.pop()) | 0; // 447411: pop edi
        R.esi = (R.pop()) | 0; // 447412: pop esi
        R.eax = (0x1) | 0; // 447413: mov eax, 1
        /* fs */ // 447418: mov dword ptr fs:[0], ecx
        R.ebx = (R.pop()) | 0; // 44741f: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 447420: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 447422: pop ebp
        return R.ret(2); // 447423: ret 8
      default: throw new Error(`f_444930: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
