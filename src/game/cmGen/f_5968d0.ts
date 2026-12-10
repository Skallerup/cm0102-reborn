// 0x5968d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 4d0c20=1tc, 53b900=1, 53d7f0=1, 547790=2, 547810=2, 54cdb0=2tc, 5986b0=0t, 600a50=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5968d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5968d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5968d0:
        R.esp = (R.sub((R.esp >>> 0), 0x34, 32)) | 0; // 5968d0: sub esp, 0x34
        R.push((R.ebx >>> 0)); // 5968d3: push ebx
        R.push((R.esi >>> 0)); // 5968d4: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5968d5: mov esi, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 5968d7: mov dword ptr [esp + 0x1c], esi
        R.fpush(R.i64(((R.esi) | 0))); // 5968db: fild qword ptr [esi]
        R.st[0] = R.st[0] * 1.3; // 5968dd: fmul qword ptr [0x968de8]
        R.ftol(); // 5968e3: call 0x945640
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5968e8: mov edx, dword ptr [0xae23b4]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 5968ee: mov dword ptr [esp + 0x2c], eax
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 5968f2: mov eax, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x64); // 5968f5: mov dword ptr [esp + 0x24], 0x64
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5968fd: add edx, eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x0); // 5968ff: mov dword ptr [esp + 0x34], 0
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 596907: lea ecx, [eax + eax*8]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x3fd00000); // 59690a: mov dword ptr [esp + 0x38], 0x3fd00000
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 596912: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 596915: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 4 + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 596917: mov al, byte ptr [edx + ecx*4 + 0x64]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 59691b: cmp al, 3
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 59691d: mov dword ptr [esp + 0x28], 0
        R.ebx = (((R.edx + R.ecx * 4) | 0)) | 0; // 596925: lea ebx, [edx + ecx*4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 596928: mov dword ptr [esp + 0x14], ebx
        if (!R.zf) { pc = 0x596938; continue; } // 59692c: jne 0x596938
        pc = 0x59692e; continue;
      case 0x59692e:
        R.esi = (R.pop()) | 0; // 59692e: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 59692f: xor eax, eax
        R.ebx = (R.pop()) | 0; // 596931: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x34, 32)) | 0; // 596932: add esp, 0x34
        return R.ret(2); // 596935: ret 8
      case 0x596938:
        R.ecx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 596938: movsx ecx, word ptr [ebx + 0x80]
        R.eax = (0x51eb851f) | 0; // 59693f: mov eax, 0x51eb851f
        R.push((R.ebp >>> 0)); // 596944: push ebp
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 596945: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 596947: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 59694a: mov eax, edx
        R.push((R.edi >>> 0)); // 59694c: push edi
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59694d: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 596950: add edx, eax
        R.push((R.ebx >>> 0)); // 596952: push ebx
        R.edi = ((R.edx >>> 0)) | 0; // 596953: mov edi, edx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 596955: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59695a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59695d: test eax, eax
        if (!R.zf) { pc = 0x596970; continue; } // 59695f: jne 0x596970
        pc = 0x596961; continue;
      case 0x596961:
        R.ecx = ((R.esi >>> 0)) | 0; // 596961: mov ecx, esi
        R.call(0x5986b0, { n: 0, thisEcx: true, calleeClean: false }); // 596963: call 0x5986b0
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 596968: mov cl, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 59696a: mov byte ptr [esp + 0x13], cl
        pc = 0x596979; continue; // 59696e: jmp 0x596979
      case 0x596970:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 596970: mov byte ptr [esp + 0x13], 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 596975: mov cl, byte ptr [esp + 0x13]
        pc = 0x596979; continue;
      case 0x596979:
        R.eax = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 596979: mov eax, dword ptr [ebx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59697c: test eax, eax
        if (R.zf) { pc = 0x596a4c; continue; } // 59697e: je 0x596a4c
        pc = 0x596984; continue;
      case 0x596984:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 596984: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((0x9cf510) | 0) >>> 0)) | 0; // 596986: mov edx, dword ptr [0x9cf510]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 59698c: cmp eax, edx
        if (R.zf) { pc = 0x596a4c; continue; } // 59698e: je 0x596a4c
        pc = 0x596994; continue;
      case 0x596994:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2dc) | 0) >>> 0), 32); // 596994: cmp eax, dword ptr [0x9cf2dc]
        if (R.zf) { pc = 0x596a4c; continue; } // 59699a: je 0x596a4c
        pc = 0x5969a0; continue;
      case 0x5969a0:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf3e4) | 0) >>> 0), 32); // 5969a0: cmp eax, dword ptr [0x9cf3e4]
        if (R.zf) { pc = 0x596a4c; continue; } // 5969a6: je 0x596a4c
        pc = 0x5969ac; continue;
      case 0x5969ac:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf224) | 0) >>> 0), 32); // 5969ac: cmp eax, dword ptr [0x9cf224]
        if (R.zf) { pc = 0x596a4c; continue; } // 5969b2: je 0x596a4c
        pc = 0x5969b8; continue;
      case 0x5969b8:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf36c) | 0) >>> 0), 32); // 5969b8: cmp eax, dword ptr [0x9cf36c]
        if (R.zf) { pc = 0x596a45; continue; } // 5969be: je 0x596a45
        pc = 0x5969c4; continue;
      case 0x5969c4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4a8) | 0) >>> 0), 32); // 5969c4: cmp eax, dword ptr [0x9cf4a8]
        if (R.zf) { pc = 0x596a45; continue; } // 5969ca: je 0x596a45
        pc = 0x5969cc; continue;
      case 0x5969cc:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2ac) | 0) >>> 0), 32); // 5969cc: cmp eax, dword ptr [0x9cf2ac]
        if (R.zf) { pc = 0x596a45; continue; } // 5969d2: je 0x596a45
        pc = 0x5969d4; continue;
      case 0x5969d4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf430) | 0) >>> 0), 32); // 5969d4: cmp eax, dword ptr [0x9cf430]
        if (R.zf) { pc = 0x596a45; continue; } // 5969da: je 0x596a45
        pc = 0x5969dc; continue;
      case 0x5969dc:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf408) | 0) >>> 0), 32); // 5969dc: cmp eax, dword ptr [0x9cf408]
        if (R.zf) { pc = 0x596a45; continue; } // 5969e2: je 0x596a45
        pc = 0x5969e4; continue;
      case 0x5969e4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4f8) | 0) >>> 0), 32); // 5969e4: cmp eax, dword ptr [0x9cf4f8]
        if (R.zf) { pc = 0x596a45; continue; } // 5969ea: je 0x596a45
        pc = 0x5969ec; continue;
      case 0x5969ec:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf434) | 0) >>> 0), 32); // 5969ec: cmp eax, dword ptr [0x9cf434]
        if (R.zf) { pc = 0x596a45; continue; } // 5969f2: je 0x596a45
        pc = 0x5969f4; continue;
      case 0x5969f4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2c0) | 0) >>> 0), 32); // 5969f4: cmp eax, dword ptr [0x9cf2c0]
        if (R.zf) { pc = 0x596a45; continue; } // 5969fa: je 0x596a45
        pc = 0x5969fc; continue;
      case 0x5969fc:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2fc) | 0) >>> 0), 32); // 5969fc: cmp eax, dword ptr [0x9cf2fc]
        if (R.zf) { pc = 0x596a45; continue; } // 596a02: je 0x596a45
        pc = 0x596a04; continue;
      case 0x596a04:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf45c) | 0) >>> 0), 32); // 596a04: cmp eax, dword ptr [0x9cf45c]
        if (R.zf) { pc = 0x596a45; continue; } // 596a0a: je 0x596a45
        pc = 0x596a0c; continue;
      case 0x596a0c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf314) | 0) >>> 0), 32); // 596a0c: cmp eax, dword ptr [0x9cf314]
        if (R.zf) { pc = 0x596a45; continue; } // 596a12: je 0x596a45
        pc = 0x596a14; continue;
      case 0x596a14:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf300) | 0) >>> 0), 32); // 596a14: cmp eax, dword ptr [0x9cf300]
        if (!R.zf) { pc = 0x596a23; continue; } // 596a1a: jne 0x596a23
        pc = 0x596a1c; continue;
      case 0x596a1c:
        R.ebp = (0x9c85f8) | 0; // 596a1c: mov ebp, 0x9c85f8
        pc = 0x596a51; continue; // 596a21: jmp 0x596a51
      case 0x596a23:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x82) | 0) >>> 0)) & 0xff) << 0)) | 0; // 596a23: mov al, byte ptr [ebx + 0x82]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 596a29: test al, al
        if (R.zf) { pc = 0x596a3e; continue; } // 596a2b: je 0x596a3e
        pc = 0x596a2d; continue;
      case 0x596a2d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 596a2d: cmp cl, 2
        if (R.zf) { pc = 0x596a3e; continue; } // 596a30: je 0x596a3e
        pc = 0x596a32; continue;
      case 0x596a32:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 596a32: cmp cl, 1
        if (R.zf) { pc = 0x596a3e; continue; } // 596a35: je 0x596a3e
        pc = 0x596a37; continue;
      case 0x596a37:
        R.ebp = (0x9c85f8) | 0; // 596a37: mov ebp, 0x9c85f8
        pc = 0x596a51; continue; // 596a3c: jmp 0x596a51
      case 0x596a3e:
        R.ebp = (0x9c86a8) | 0; // 596a3e: mov ebp, 0x9c86a8
        pc = 0x596a51; continue; // 596a43: jmp 0x596a51
      case 0x596a45:
        R.ebp = (0x9c8548) | 0; // 596a45: mov ebp, 0x9c8548
        pc = 0x596a51; continue; // 596a4a: jmp 0x596a51
      case 0x596a4c:
        R.ebp = (0x9c8498) | 0; // 596a4c: mov ebp, 0x9c8498
        pc = 0x596a51; continue;
      case 0x596a51:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 596a51: movsx eax, cl
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 596a54: sub eax, 0
        if (R.zf) { pc = 0x596ad3; continue; } // 596a57: je 0x596ad3
        pc = 0x596a59; continue;
      case 0x596a59:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 596a59: dec eax
        if (R.zf) { pc = 0x596a9b; continue; } // 596a5a: je 0x596a9b
        pc = 0x596a5c; continue;
      case 0x596a5c:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 596a5c: dec eax
        if (!R.zf) { pc = 0x596b09; continue; } // 596a5d: jne 0x596b09
        pc = 0x596a63; continue;
      case 0x596a63:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 596a63: mov ax, word ptr [ebx + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x128e, 16); // 596a6a: cmp ax, 0x128e
        if (R.cLE) { pc = 0x596ace; continue; } // 596a6e: jle 0x596ace
        pc = 0x596a70; continue;
      case 0x596a70:
        R.sub((R.ebp >>> 0), 0x9c86a8, 32); // 596a70: cmp ebp, 0x9c86a8
        if (!R.zf) { pc = 0x596a96; continue; } // 596a76: jne 0x596a96
        pc = 0x596a78; continue;
      case 0x596a78:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 596a78: movsx ecx, ax
        R.ecx = (R.sub((R.ecx >>> 0), 0x128e, 32)) | 0; // 596a7b: sub ecx, 0x128e
        R.eax = (0x51eb851f) | 0; // 596a81: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 596a86: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 596a88: sar edx, 3
        R.ecx = ((R.edx >>> 0)) | 0; // 596a8b: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 596a8d: shr ecx, 0x1f
        R.edi = (((R.edx + R.ecx + 0x5f) | 0)) | 0; // 596a90: lea edi, [edx + ecx + 0x5f]
        pc = 0x596b09; continue; // 596a94: jmp 0x596b09
      case 0x596a96:
        R.edi = (R.add((R.edi >>> 0), 0xf, 32)) | 0; // 596a96: add edi, 0xf
        pc = 0x596b09; continue; // 596a99: jmp 0x596b09
      case 0x596a9b:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 596a9b: mov ax, word ptr [ebx + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1482, 16); // 596aa2: cmp ax, 0x1482
        if (R.cLE) { pc = 0x596b06; continue; } // 596aa6: jle 0x596b06
        pc = 0x596aa8; continue;
      case 0x596aa8:
        R.sub((R.ebp >>> 0), 0x9c86a8, 32); // 596aa8: cmp ebp, 0x9c86a8
        if (!R.zf) { pc = 0x596ace; continue; } // 596aae: jne 0x596ace
        pc = 0x596ab0; continue;
      case 0x596ab0:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 596ab0: movsx ecx, ax
        R.ecx = (R.sub((R.ecx >>> 0), 0x1482, 32)) | 0; // 596ab3: sub ecx, 0x1482
        R.eax = (0x51eb851f) | 0; // 596ab9: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 596abe: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 596ac0: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 596ac3: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 596ac5: shr eax, 0x1f
        R.edi = (((R.edx + R.eax + 0x69) | 0)) | 0; // 596ac8: lea edi, [edx + eax + 0x69]
        pc = 0x596b09; continue; // 596acc: jmp 0x596b09
      case 0x596ace:
        R.edi = (R.add((R.edi >>> 0), 0xa, 32)) | 0; // 596ace: add edi, 0xa
        pc = 0x596b09; continue; // 596ad1: jmp 0x596b09
      case 0x596ad3:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 596ad3: mov ax, word ptr [ebx + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1676, 16); // 596ada: cmp ax, 0x1676
        if (R.cLE) { pc = 0x596b09; continue; } // 596ade: jle 0x596b09
        pc = 0x596ae0; continue;
      case 0x596ae0:
        R.sub((R.ebp >>> 0), 0x9c86a8, 32); // 596ae0: cmp ebp, 0x9c86a8
        if (!R.zf) { pc = 0x596b06; continue; } // 596ae6: jne 0x596b06
        pc = 0x596ae8; continue;
      case 0x596ae8:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 596ae8: movsx ecx, ax
        R.ecx = (R.sub((R.ecx >>> 0), 0x186a, 32)) | 0; // 596aeb: sub ecx, 0x186a
        R.eax = (0x51eb851f) | 0; // 596af1: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 596af6: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 596af8: sar edx, 3
        R.ecx = ((R.edx >>> 0)) | 0; // 596afb: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 596afd: shr ecx, 0x1f
        R.edi = (((R.edx + R.ecx + 0x73) | 0)) | 0; // 596b00: lea edi, [edx + ecx + 0x73]
        pc = 0x596b09; continue; // 596b04: jmp 0x596b09
      case 0x596b06:
        R.edi = (R.add((R.edi >>> 0), 0x5, 32)) | 0; // 596b06: add edi, 5
        pc = 0x596b09; continue;
      case 0x596b09:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 596b09: movsx edx, di
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 596b0c: mov dword ptr [esp + 0x20], edx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 596b10: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 47.6; // 596b14: fmul qword ptr [0x96a5e0]
        R.ftol(); // 596b1a: call 0x945640
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 596b1f: cmp ax, 0x2710
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 596b23: mov dword ptr [esp + 0x14], eax
        if (R.cLE) { pc = 0x596b31; continue; } // 596b27: jle 0x596b31
        pc = 0x596b29; continue;
      case 0x596b29:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x2710); // 596b29: mov dword ptr [esp + 0x14], 0x2710
        pc = 0x596b31; continue;
      case 0x596b31:
        R.sub(((R.edi >>> 0) & 0xffff), 0xd2, 16); // 596b31: cmp di, 0xd2
        if (R.cLE) { pc = 0x596b3d; continue; } // 596b36: jle 0x596b3d
        pc = 0x596b38; continue;
      case 0x596b38:
        R.edi = (0xd2) | 0; // 596b38: mov edi, 0xd2
        pc = 0x596b3d; continue;
      case 0x596b3d:
        R.push(0x0); // 596b3d: push 0
        R.push(0x0); // 596b3f: push 0
        R.push(0x1); // 596b41: push 1
        R.push(0x0); // 596b43: push 0
        R.push((R.ebx >>> 0)); // 596b45: push ebx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 596b46: call 0x600a50
        R.esi = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 596b4b: mov esi, dword ptr [esp + 0x5c]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 596b4f: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 596b52: test eax, eax
        if (R.zf) { pc = 0x596b7c; continue; } // 596b54: je 0x596b7c
        pc = 0x596b56; continue;
      case 0x596b56:
        R.sub(R.m.u8(((R.esp + 0x4c) | 0) >>> 0), 0xff, 8); // 596b56: cmp byte ptr [esp + 0x4c], 0xff
        if (!R.zf) { pc = 0x596b7c; continue; } // 596b5b: jne 0x596b7c
        pc = 0x596b5d; continue;
      case 0x596b5d:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 596b5d: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 596b63: push ebx
        R.push((R.esi >>> 0)); // 596b64: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 596b65: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 596b6a: test eax, eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 596b6c: mov dword ptr [esp + 0x30], eax
        if (R.zf) { pc = 0x596b7c; continue; } // 596b70: je 0x596b7c
        pc = 0x596b72; continue;
      case 0x596b72:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 596b72: mov al, byte ptr [eax + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 596b75: shr al, 4
        R.m.w8(((R.esp + 0x4c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 596b78: mov byte ptr [esp + 0x4c], al
        pc = 0x596b7c; continue;
      case 0x596b7c:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 596b7c: test esi, esi
        if (R.zf) { pc = 0x596cc9; continue; } // 596b7e: je 0x596cc9
        pc = 0x596b84; continue;
      case 0x596b84:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 596b84: mov eax, dword ptr [esi + 0x39]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 596b87: xor ecx, ecx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 596b89: cmp eax, ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 596b8b: mov dword ptr [esp + 0x18], ecx
        if (!R.zf) { pc = 0x596bb6; continue; } // 596b8f: jne 0x596bb6
        pc = 0x596b91; continue;
      case 0x596b91:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 596b91: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 596b97: push esi
        R.call(0x4d0c20, { n: 1, thisEcx: true, calleeClean: true }); // 596b98: call 0x4d0c20
        R.ecx = ((R.eax >>> 0)) | 0; // 596b9d: mov ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 596b9f: mov eax, dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 596ba3: mov dword ptr [esp + 0x18], ecx
        R.eax = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 596ba7: mov eax, dword ptr [eax + 0x14]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 596baa: shl eax, 1
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 596bac: cmp ecx, eax
        if (R.cLE) { pc = 0x596bb6; continue; } // 596bae: jle 0x596bb6
        pc = 0x596bb0; continue;
      case 0x596bb0:
        R.ecx = ((R.eax >>> 0)) | 0; // 596bb0: mov ecx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 596bb2: mov dword ptr [esp + 0x18], ecx
        pc = 0x596bb6; continue;
      case 0x596bb6:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 596bb6: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.edx + 0x14) | 0) >>> 0)) | 0; // 596bba: mov eax, dword ptr [edx + 0x14]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 596bbd: cmp eax, ecx
        if (R.cLE) { pc = 0x596bc5; continue; } // 596bbf: jle 0x596bc5
        pc = 0x596bc1; continue;
      case 0x596bc1:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 596bc1: mov dword ptr [esp + 0x18], eax
        pc = 0x596bc5; continue;
      case 0x596bc5:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 596bc5: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 596bc8: test eax, eax
        if (R.zf) { pc = 0x596c0d; continue; } // 596bca: je 0x596c0d
        pc = 0x596bcc; continue;
      case 0x596bcc:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 596bcc: mov eax, dword ptr [esp + 0x48]
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 596bd0: mov ecx, dword ptr [eax + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 596bd3: test ecx, ecx
        if (!R.zf) { pc = 0x596c0d; continue; } // 596bd5: jne 0x596c0d
        pc = 0x596bd7; continue;
      case 0x596bd7:
        R.ecx = ((R.eax >>> 0)) | 0; // 596bd7: mov ecx, eax
        R.eax = (((R.m.u8(((R.ecx + 0x3d) | 0) >>> 0)) << 24 >> 24)) | 0; // 596bd9: movsx eax, byte ptr [ecx + 0x3d]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffb, 32)) | 0; // 596bdd: add eax, -5
        R.sub((R.eax >>> 0), 0x5, 32); // 596be0: cmp eax, 5
        if (!R.cBE) { pc = 0x596cae; continue; } // 596be3: ja 0x596cae
        pc = 0x596be9; continue;
      case 0x596be9:
        pc = [0x596bf0, 0x596bf0, 0x596bf0, 0x596bfe, 0x596bf7, 0x596c93][R.eax >>> 0]; continue; // 596be9: jmp dword ptr [eax*4 + 0x597d7c]
      case 0x596bf0:
        R.eax = (0x88b8) | 0; // 596bf0: mov eax, 0x88b8
        pc = 0x596c03; continue; // 596bf5: jmp 0x596c03
      case 0x596bf7:
        R.eax = (0x5dc) | 0; // 596bf7: mov eax, 0x5dc
        pc = 0x596c03; continue; // 596bfc: jmp 0x596c03
      case 0x596bfe:
        R.eax = (0x4e20) | 0; // 596bfe: mov eax, 0x4e20
        pc = 0x596c03; continue;
      case 0x596c03:
        R.sub(R.m.u32(((R.esp + 0x18) | 0) >>> 0), (R.eax >>> 0), 32); // 596c03: cmp dword ptr [esp + 0x18], eax
        if (R.cLE) { pc = 0x596c0d; continue; } // 596c07: jle 0x596c0d
        pc = 0x596c09; continue;
      case 0x596c09:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 596c09: mov dword ptr [esp + 0x18], eax
        pc = 0x596c0d; continue;
      case 0x596c0d:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 596c0d: mov ebx, dword ptr [esp + 0x1c]
        pc = 0x596c11; continue;
      case 0x596c11:
        R.eax = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 596c11: mov eax, dword ptr [ebx + 0x53]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 596c14: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 596c16: test eax, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 596c18: mov dword ptr [esp + 0x20], esi
        if (R.zf) { pc = 0x597238; continue; } // 596c1c: je 0x597238
        pc = 0x596c22; continue;
      case 0x596c22:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 596c22: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 596c24: mov ecx, dword ptr [0x9cf2e4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 596c2a: cmp eax, ecx
        if (R.zf) { pc = 0x596c42; continue; } // 596c2c: je 0x596c42
        pc = 0x596c2e; continue;
      case 0x596c2e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf360) | 0) >>> 0), 32); // 596c2e: cmp eax, dword ptr [0x9cf360]
        if (R.zf) { pc = 0x596c42; continue; } // 596c34: je 0x596c42
        pc = 0x596c36; continue;
      case 0x596c36:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf488) | 0) >>> 0), 32); // 596c36: cmp eax, dword ptr [0x9cf488]
        if (!R.zf) { pc = 0x597238; continue; } // 596c3c: jne 0x597238
        pc = 0x596c42; continue;
      case 0x596c42:
        R.sub(R.m.u16(((R.ebx + 0x80) | 0) >>> 0), 0x128e, 16); // 596c42: cmp word ptr [ebx + 0x80], 0x128e
        if (R.cLE) { pc = 0x597238; continue; } // 596c4b: jle 0x597238
        pc = 0x596c51; continue;
      case 0x596c51:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 596c51: mov cl, byte ptr [esp + 0x13]
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 596c55: cmp cl, 2
        if (R.zf) { pc = 0x596c67; continue; } // 596c58: je 0x596c67
        pc = 0x596c5a; continue;
      case 0x596c5a:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 596c5a: cmp cl, 1
        if (R.zf) { pc = 0x596c67; continue; } // 596c5d: je 0x596c67
        pc = 0x596c5f; continue;
      case 0x596c5f:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 596c5f: test cl, cl
        if (!R.zf) { pc = 0x597238; continue; } // 596c61: jne 0x597238
        pc = 0x596c67; continue;
      case 0x596c67:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x82) | 0) >>> 0)) & 0xff) << 0)) | 0; // 596c67: mov al, byte ptr [ebx + 0x82]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 596c6d: test al, al
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 596c6f: mov eax, dword ptr [esp + 0x14]
        if (R.zf) { pc = 0x5971f2; continue; } // 596c73: je 0x5971f2
        pc = 0x596c79; continue;
      case 0x596c79:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1676, 16); // 596c79: cmp ax, 0x1676
        if (!R.cL) { pc = 0x5971c6; continue; } // 596c7d: jge 0x5971c6
        pc = 0x596c83; continue;
      case 0x596c83:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 596c83: movsx eax, ax
        R.eax = (R.sub((R.eax >>> 0), 0x4e2, 32)) | 0; // 596c86: sub eax, 0x4e2
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 596c8b: lea esi, [eax + eax*2]
        pc = 0x597232; continue; // 596c8e: jmp 0x597232
      case 0x596c93:
        R.sub(R.m.u32(((R.esp + 0x18) | 0) >>> 0), 0x3e8, 32); // 596c93: cmp dword ptr [esp + 0x18], 0x3e8
        if (R.cLE) { pc = 0x596c0d; continue; } // 596c9b: jle 0x596c0d
        pc = 0x596ca1; continue;
      case 0x596ca1:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3e8); // 596ca1: mov dword ptr [esp + 0x18], 0x3e8
        pc = 0x596c0d; continue; // 596ca9: jmp 0x596c0d
      case 0x596cae:
        R.sub(R.m.u32(((R.esp + 0x18) | 0) >>> 0), 0x2ee, 32); // 596cae: cmp dword ptr [esp + 0x18], 0x2ee
        if (R.cLE) { pc = 0x596c0d; continue; } // 596cb6: jle 0x596c0d
        pc = 0x596cbc; continue;
      case 0x596cbc:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x2ee); // 596cbc: mov dword ptr [esp + 0x18], 0x2ee
        pc = 0x596c0d; continue; // 596cc4: jmp 0x596c0d
      case 0x596cc9:
        R.esi = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 596cc9: mov esi, dword ptr [ebx + 0x53]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 596ccc: test esi, esi
        if (R.zf) { pc = 0x596fc6; continue; } // 596cce: je 0x596fc6
        pc = 0x596cd4; continue;
      case 0x596cd4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x7e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 596cd4: mov dl, byte ptr [esi + 0x7e]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 596cd7: cmp dl, 1
        if (!R.cL) { pc = 0x596ce0; continue; } // 596cda: jge 0x596ce0
        pc = 0x596cdc; continue;
      case 0x596cdc:
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 596cdc: mov dl, 1
        pc = 0x596ce7; continue; // 596cde: jmp 0x596ce7
      case 0x596ce0:
        R.sub(((R.edx >>> 0) & 0xff), 0x3, 8); // 596ce0: cmp dl, 3
        if (R.cLE) { pc = 0x596ce7; continue; } // 596ce3: jle 0x596ce7
        pc = 0x596ce5; continue;
      case 0x596ce5:
        R.edx = ((R.edx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 596ce5: mov dl, 3
        pc = 0x596ce7; continue;
      case 0x596ce7:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x85) | 0) >>> 0)) & 0xff) << 0)) | 0; // 596ce7: mov bl, byte ptr [esi + 0x85]
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 596ced: movsx ecx, dl
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 596cf0: movsx eax, bl
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 596cf3: lea ecx, [ecx + ecx*4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 596cf6: mov dword ptr [esp + 0x20], eax
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 596cfa: fild dword ptr [esp + 0x20]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 596cfe: shl ecx, 2
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 596d01: mov dword ptr [esp + 0x20], ecx
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 596d05: cmp dl, 1
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 596d08: fild dword ptr [esp + 0x20]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 596d0c: fdivp st(1)
        R.m.wf64(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); // 596d0e: fst qword ptr [esp + 0x3c]
        if (!R.zf) { pc = 0x596f1f; continue; } // 596d12: jne 0x596f1f
        pc = 0x596d18; continue;
      case 0x596d18:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 596d18: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 596d1a: mov edx, dword ptr [0x9cf2e4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 596d20: cmp ecx, edx
        if (R.zf) { pc = 0x596f13; continue; } // 596d22: je 0x596f13
        pc = 0x596d28; continue;
      case 0x596d28:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf360) | 0) >>> 0), 32); // 596d28: cmp ecx, dword ptr [0x9cf360]
        if (R.zf) { pc = 0x596f13; continue; } // 596d2e: je 0x596f13
        pc = 0x596d34; continue;
      case 0x596d34:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf488) | 0) >>> 0), 32); // 596d34: cmp ecx, dword ptr [0x9cf488]
        if (R.zf) { pc = 0x596f13; continue; } // 596d3a: je 0x596f13
        pc = 0x596d40; continue;
      case 0x596d40:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf36c) | 0) >>> 0), 32); // 596d40: cmp ecx, dword ptr [0x9cf36c]
        if (R.zf) { pc = 0x596f13; continue; } // 596d46: je 0x596f13
        pc = 0x596d4c; continue;
      case 0x596d4c:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf4f8) | 0) >>> 0), 32); // 596d4c: cmp ecx, dword ptr [0x9cf4f8]
        if (!R.zf) { pc = 0x596d5f; continue; } // 596d52: jne 0x596d5f
        pc = 0x596d54; continue;
      case 0x596d54:
        R.fpush(0.75); // 596d54: fld qword ptr [0x969040]
        pc = 0x596f19; continue; // 596d5a: jmp 0x596f19
      case 0x596d5f:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf314) | 0) >>> 0), 32); // 596d5f: cmp ecx, dword ptr [0x9cf314]
        if (R.zf) { pc = 0x596ec7; continue; } // 596d65: je 0x596ec7
        pc = 0x596d6b; continue;
      case 0x596d6b:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf300) | 0) >>> 0), 32); // 596d6b: cmp ecx, dword ptr [0x9cf300]
        if (R.zf) { pc = 0x596ec7; continue; } // 596d71: je 0x596ec7
        pc = 0x596d77; continue;
      case 0x596d77:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf45c) | 0) >>> 0), 32); // 596d77: cmp ecx, dword ptr [0x9cf45c]
        if (R.zf) { pc = 0x596ec7; continue; } // 596d7d: je 0x596ec7
        pc = 0x596d83; continue;
      case 0x596d83:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf338) | 0) >>> 0), 32); // 596d83: cmp ecx, dword ptr [0x9cf338]
        if (R.zf) { pc = 0x596ec7; continue; } // 596d89: je 0x596ec7
        pc = 0x596d8f; continue;
      case 0x596d8f:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf260) | 0) >>> 0), 32); // 596d8f: cmp ecx, dword ptr [0x9cf260]
        if (R.zf) { pc = 0x596e88; continue; } // 596d95: je 0x596e88
        pc = 0x596d9b; continue;
      case 0x596d9b:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf218) | 0) >>> 0), 32); // 596d9b: cmp ecx, dword ptr [0x9cf218]
        if (R.zf) { pc = 0x596e88; continue; } // 596da1: je 0x596e88
        pc = 0x596da7; continue;
      case 0x596da7:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf4a8) | 0) >>> 0), 32); // 596da7: cmp ecx, dword ptr [0x9cf4a8]
        if (R.zf) { pc = 0x596e88; continue; } // 596dad: je 0x596e88
        pc = 0x596db3; continue;
      case 0x596db3:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf244) | 0) >>> 0), 32); // 596db3: cmp ecx, dword ptr [0x9cf244]
        if (R.zf) { pc = 0x596e88; continue; } // 596db9: je 0x596e88
        pc = 0x596dbf; continue;
      case 0x596dbf:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf434) | 0) >>> 0), 32); // 596dbf: cmp ecx, dword ptr [0x9cf434]
        if (R.zf) { pc = 0x596e88; continue; } // 596dc5: je 0x596e88
        pc = 0x596dcb; continue;
      case 0x596dcb:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf2c0) | 0) >>> 0), 32); // 596dcb: cmp ecx, dword ptr [0x9cf2c0]
        if (R.zf) { pc = 0x596e29; continue; } // 596dd1: je 0x596e29
        pc = 0x596dd3; continue;
      case 0x596dd3:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf408) | 0) >>> 0), 32); // 596dd3: cmp ecx, dword ptr [0x9cf408]
        if (R.zf) { pc = 0x596e29; continue; } // 596dd9: je 0x596e29
        pc = 0x596ddb; continue;
      case 0x596ddb:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf2fc) | 0) >>> 0), 32); // 596ddb: cmp ecx, dword ptr [0x9cf2fc]
        if (R.zf) { pc = 0x596e29; continue; } // 596de1: je 0x596e29
        pc = 0x596de3; continue;
      case 0x596de3:
        R.fpush(0.3); // 596de3: fld qword ptr [0x968e80]
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 596de9: movsx ecx, di
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 596dec: lea edx, [eax + eax*4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 596def: mov dword ptr [esp + 0x20], ecx
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 596df3: shl edx, 1
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 596df5: cmp ecx, edx
        if (R.cLE) { pc = 0x596f19; continue; } // 596df7: jle 0x596f19
        pc = 0x596dfd; continue;
      case 0x596dfd:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 596dfd: cmp bl, 1
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x1); // 596e00: mov dword ptr [esp + 0x18], 1
        R.fpop(); // 596e08: fstp st(0)
        if (R.cL) { pc = 0x596e10; continue; } // 596e0a: jl 0x596e10
        pc = 0x596e0c; continue;
      case 0x596e0c:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 596e0c: mov dword ptr [esp + 0x18], eax
        pc = 0x596e10; continue;
      case 0x596e10:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 596e10: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 596e14: fidiv dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.1; // 596e18: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.3; // 596e1e: fmul qword ptr [0x968e80]
        pc = 0x596f04; continue; // 596e24: jmp 0x596f04
      case 0x596e29:
        R.fpush(0.35); // 596e29: fld qword ptr [0x969510]
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 596e2f: movsx ecx, di
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 596e32: lea edx, [eax + eax*4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 596e35: mov dword ptr [esp + 0x20], ecx
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 596e39: shl edx, 1
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 596e3b: cmp ecx, edx
        if (R.cLE) { pc = 0x596f19; continue; } // 596e3d: jle 0x596f19
        pc = 0x596e43; continue;
      case 0x596e43:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 596e43: cmp bl, 1
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x1); // 596e46: mov dword ptr [esp + 0x18], 1
        R.fpop(); // 596e4e: fstp st(0)
        if (R.cL) { pc = 0x596e56; continue; } // 596e50: jl 0x596e56
        pc = 0x596e52; continue;
      case 0x596e52:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 596e52: mov dword ptr [esp + 0x18], eax
        pc = 0x596e56; continue;
      case 0x596e56:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 596e56: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 596e5a: fidiv dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.1; // 596e5e: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.35; // 596e64: fmul qword ptr [0x969510]
        R.fcom(R.st[0], 0.75); // 596e6a: fcom qword ptr [0x969040]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 596e70: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 596e72: test ah, 0x41
        if (!R.zf) { pc = 0x596f04; continue; } // 596e75: jne 0x596f04
        pc = 0x596e7b; continue;
      case 0x596e7b:
        R.fpop(); // 596e7b: fstp st(0)
        R.fpush(0.75); // 596e7d: fld qword ptr [0x969040]
        pc = 0x596f19; continue; // 596e83: jmp 0x596f19
      case 0x596e88:
        R.fpush(0.55); // 596e88: fld qword ptr [0x96a5d8]
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 596e8e: movsx ecx, di
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 596e91: lea edx, [eax + eax*4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 596e94: mov dword ptr [esp + 0x20], ecx
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 596e98: shl edx, 1
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 596e9a: cmp ecx, edx
        if (R.cLE) { pc = 0x596f19; continue; } // 596e9c: jle 0x596f19
        pc = 0x596e9e; continue;
      case 0x596e9e:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 596e9e: cmp bl, 1
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x1); // 596ea1: mov dword ptr [esp + 0x18], 1
        R.fpop(); // 596ea9: fstp st(0)
        if (R.cL) { pc = 0x596eb1; continue; } // 596eab: jl 0x596eb1
        pc = 0x596ead; continue;
      case 0x596ead:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 596ead: mov dword ptr [esp + 0x18], eax
        pc = 0x596eb1; continue;
      case 0x596eb1:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 596eb1: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 596eb5: fidiv dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.1; // 596eb9: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.55; // 596ebf: fmul qword ptr [0x96a5d8]
        pc = 0x596f04; continue; // 596ec5: jmp 0x596f04
      case 0x596ec7:
        R.fpush(0.65); // 596ec7: fld qword ptr [0x96a5d0]
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 596ecd: movsx ecx, di
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 596ed0: lea edx, [eax + eax*4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 596ed3: mov dword ptr [esp + 0x20], ecx
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 596ed7: shl edx, 1
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 596ed9: cmp ecx, edx
        if (R.cLE) { pc = 0x596f19; continue; } // 596edb: jle 0x596f19
        pc = 0x596edd; continue;
      case 0x596edd:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 596edd: cmp bl, 1
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x1); // 596ee0: mov dword ptr [esp + 0x18], 1
        R.fpop(); // 596ee8: fstp st(0)
        if (R.cL) { pc = 0x596ef0; continue; } // 596eea: jl 0x596ef0
        pc = 0x596eec; continue;
      case 0x596eec:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 596eec: mov dword ptr [esp + 0x18], eax
        pc = 0x596ef0; continue;
      case 0x596ef0:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 596ef0: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 596ef4: fidiv dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.1; // 596ef8: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] * 0.65; // 596efe: fmul qword ptr [0x96a5d0]
        pc = 0x596f04; continue;
      case 0x596f04:
        R.fcom(R.st[0], 1.0); // 596f04: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 596f0a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 596f0c: test ah, 0x41
        if (!R.zf) { pc = 0x596f19; continue; } // 596f0f: jne 0x596f19
        pc = 0x596f11; continue;
      case 0x596f11:
        R.fpop(); // 596f11: fstp st(0)
        pc = 0x596f13; continue;
      case 0x596f13:
        R.fpush(1.0); // 596f13: fld qword ptr [0x967890]
        pc = 0x596f19; continue;
      case 0x596f19:
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 596f19: fmulp st(1)
        R.m.wf64(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); // 596f1b: fst qword ptr [esp + 0x3c]
        pc = 0x596f1f; continue;
      case 0x596f1f:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 596f1f: mov ebx, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.ebx + 0x57) | 0) >>> 0)) | 0; // 596f23: mov edx, dword ptr [ebx + 0x57]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 596f26: test edx, edx
        if (R.zf) { pc = 0x596fce; continue; } // 596f28: je 0x596fce
        pc = 0x596f2e; continue;
      case 0x596f2e:
        R.eax = (R.m.u32(((R.ebx + 0x5b) | 0) >>> 0)) | 0; // 596f2e: mov eax, dword ptr [ebx + 0x5b]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 596f31: test eax, eax
        if (R.zf) { pc = 0x596f90; continue; } // 596f33: je 0x596f90
        pc = 0x596f35; continue;
      case 0x596f35:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 596f35: mov ax, word ptr [eax + 0x69]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 596f39: mov cx, word ptr [edx + 0x69]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 596f3d: cmp ax, cx
        if (R.cLE) { pc = 0x596f90; continue; } // 596f40: jle 0x596f90
        pc = 0x596f42; continue;
      case 0x596f42:
        R.esi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 596f42: movsx esi, ax
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 596f45: movsx eax, cx
        R.ecx = ((R.eax >>> 0)) | 0; // 596f48: mov ecx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 596f4a: imul ecx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 596f4d: imul ecx, eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 596f50: mov dword ptr [esp + 0x2c], ecx
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 596f54: fild dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * R.st[1]; // 596f58: fmul st(1)
        R.st[0] = R.st[0] * -1.25; // 596f5a: fmul qword ptr [0x96a5c8]
        R.ftol(); // 596f60: call 0x945640
        R.edx = ((R.eax >>> 0)) | 0; // 596f65: mov edx, eax
        R.eax = ((R.esi >>> 0)) | 0; // 596f67: mov eax, esi
        { const p = BigInt((((R.esi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 596f69: imul eax, esi
        { const p = BigInt((((R.esi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 596f6c: imul eax, esi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 596f6f: mov dword ptr [esp + 0x2c], eax
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 596f73: fild dword ptr [esp + 0x2c]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 596f77: mov dword ptr [esp + 0x2c], edx
        R.st[0] = R.st[0] * R.st[1]; // 596f7b: fmul st(1)
        R.st[0] = R.st[0] * 1.25; // 596f7d: fmul qword ptr [0x968928]
        R.ftol(); // 596f83: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 596f88: mov ecx, dword ptr [esp + 0x2c]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 596f8c: sub eax, ecx
        pc = 0x596fb1; continue; // 596f8e: jmp 0x596fb1
      case 0x596f90:
        R.eax = (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 596f90: movsx eax, word ptr [edx + 0x69]
        R.edx = ((R.eax >>> 0)) | 0; // 596f94: mov edx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 596f96: imul edx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 596f99: imul edx, eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 596f9c: mov dword ptr [esp + 0x2c], edx
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 596fa0: fild dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * R.st[1]; // 596fa4: fmul st(1)
        R.st[0] = R.st[0] * 2.5; // 596fa6: fmul qword ptr [0x968e18]
        R.ftol(); // 596fac: call 0x945640
        pc = 0x596fb1; continue;
      case 0x596fb1:
        R.sub((R.eax >>> 0), 0xc8, 32); // 596fb1: cmp eax, 0xc8
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 596fb6: mov dword ptr [esp + 0x2c], eax
        if (!R.cL) { pc = 0x596fce; continue; } // 596fba: jge 0x596fce
        pc = 0x596fbc; continue;
      case 0x596fbc:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0xc8); // 596fbc: mov dword ptr [esp + 0x2c], 0xc8
        pc = 0x596fce; continue; // 596fc4: jmp 0x596fce
      case 0x596fc6:
        R.fpush(R.f64(((R.esp + 0x3c) | 0))); // 596fc6: fld qword ptr [esp + 0x3c]
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 596fca: mov ebx, dword ptr [esp + 0x1c]
        pc = 0x596fce; continue;
      case 0x596fce:
        R.esi = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 596fce: movsx esi, di
        R.ecx = (0xc8) | 0; // 596fd1: mov ecx, 0xc8
        R.eax = (0x66666667) | 0; // 596fd6: mov eax, 0x66666667
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 596fdb: sub ecx, esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 596fdd: mov dword ptr [esp + 0x20], esi
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 596fe1: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 596fe3: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 596fe6: mov eax, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x1); // 596fe8: mov dword ptr [esp + 0x18], 1
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 596ff0: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 596ff3: add edx, eax
        R.sub((R.edx >>> 0), 0x1, 32); // 596ff5: cmp edx, 1
        if (R.cL) { pc = 0x596ffe; continue; } // 596ff8: jl 0x596ffe
        pc = 0x596ffa; continue;
      case 0x596ffa:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 596ffa: mov dword ptr [esp + 0x18], edx
        pc = 0x596ffe; continue;
      case 0x596ffe:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 596ffe: fild dword ptr [esp + 0x20]
        R.fpush(R.st[0]); // 597002: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 597004: fmul st(1)
        R.st[0] = R.st[0] * R.st[1]; // 597006: fmul st(1)
        R.st[0] = R.st[0] * R.st[2]; // 597008: fmul st(2)
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 59700a: fidiv dword ptr [esp + 0x18]
        R.ftol(); // 59700e: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 597013: mov edx, dword ptr [esp + 0x34]
        R.ecx = ((R.eax >>> 0)) | 0; // 597017: mov ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 597019: add ecx, edx
        R.eax = (0x4ec4ec4f) | 0; // 59701b: mov eax, 0x4ec4ec4f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 597020: imul ecx
        R.fpop(); // 597022: fstp st(0)
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 597024: mov edi, dword ptr [esp + 0x24]
        R.eax = (0x66666667) | 0; // 597028: mov eax, 0x66666667
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 59702d: sar edx, 4
        R.ecx = ((R.edx >>> 0)) | 0; // 597030: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 597032: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 597035: add edx, ecx
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 597037: mov ecx, dword ptr [edi + 0xc]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 59703a: sub ecx, edx
        R.sub((R.ebp >>> 0), 0x9c86a8, 32); // 59703c: cmp ebp, 0x9c86a8
        if (!R.zf) { pc = 0x59708c; continue; } // 597042: jne 0x59708c
        pc = 0x597044; continue;
      case 0x597044:
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 597044: imul esi
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 597046: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 597049: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59704b: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59704e: add edx, eax
        R.eax = ((R.ecx >>> 0)) | 0; // 597050: mov eax, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 597052: shl edx, 3
        R.esi = ((R.edx >>> 0)) | 0; // 597055: mov esi, edx
        R.edx = R.eax < 0 ? -1 : 0; // 597057: cdq 
        R.ecx = (R.m.u32(((R.esi + R.ebp) | 0) >>> 0)) | 0; // 597058: mov ecx, dword ptr [esi + ebp]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59705b: sub ecx, eax
        R.eax = (R.m.u32(((R.esi + R.ebp + 0x4) | 0) >>> 0)) | 0; // 59705d: mov eax, dword ptr [esi + ebp + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 597061: sbb eax, edx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 597063: mov dword ptr [esp + 0x34], ecx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 597067: mov dword ptr [esp + 0x38], eax
        R.fpush(R.i64(((R.esp + 0x34) | 0))); // 59706b: fild qword ptr [esp + 0x34]
        R.st[0] = R.st[0] * R.st[1]; // 59706f: fmul st(1)
        R.m.wf64(((R.esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 597071: fstp qword ptr [esp + 0x34]
        R.fpush(R.i64(((R.esi + 0x9c83e8) | 0))); // 597075: fild qword ptr [esi + 0x9c83e8]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 59707b: fmulp st(1)
        R.fpush(R.f64(((R.esp + 0x34) | 0))); // 59707d: fld qword ptr [esp + 0x34]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 597081: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 597083: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 597085: test ah, 0x41
        if (!R.zf) { pc = 0x5970d8; continue; } // 597088: jne 0x5970d8
        pc = 0x59708a; continue;
      case 0x59708a:
        pc = 0x5970d2; continue; // 59708a: jmp 0x5970d2
      case 0x59708c:
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59708c: imul esi
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 59708e: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 597091: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 597093: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 597096: add edx, eax
        R.eax = ((R.ecx >>> 0)) | 0; // 597098: mov eax, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 59709a: shl edx, 3
        R.esi = ((R.edx >>> 0)) | 0; // 59709d: mov esi, edx
        R.edx = R.eax < 0 ? -1 : 0; // 59709f: cdq 
        R.ecx = (R.m.u32(((R.esi + R.ebp) | 0) >>> 0)) | 0; // 5970a0: mov ecx, dword ptr [esi + ebp]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5970a3: sub ecx, eax
        R.eax = (R.m.u32(((R.esi + R.ebp + 0x4) | 0) >>> 0)) | 0; // 5970a5: mov eax, dword ptr [esi + ebp + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 5970a9: sbb eax, edx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 5970ab: mov dword ptr [esp + 0x34], ecx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 5970af: mov dword ptr [esp + 0x38], eax
        R.fpush(R.i64(((R.esp + 0x34) | 0))); // 5970b3: fild qword ptr [esp + 0x34]
        R.st[0] = R.st[0] * R.st[1]; // 5970b7: fmul st(1)
        R.m.wf64(((R.esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 5970b9: fstp qword ptr [esp + 0x34]
        R.fpush(R.i64(((R.esi + 0x9c8338) | 0))); // 5970bd: fild qword ptr [esi + 0x9c8338]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 5970c3: fmulp st(1)
        R.fpush(R.f64(((R.esp + 0x34) | 0))); // 5970c5: fld qword ptr [esp + 0x34]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 5970c9: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5970cb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5970cd: test ah, 0x41
        if (!R.zf) { pc = 0x5970d8; continue; } // 5970d0: jne 0x5970d8
        pc = 0x5970d2; continue;
      case 0x5970d2:
        R.fpop(); // 5970d2: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x34) | 0))); // 5970d4: fld qword ptr [esp + 0x34]
        pc = 0x5970d8; continue;
      case 0x5970d8:
        R.ftol(); // 5970d8: call 0x945640
        R.push((R.ebx >>> 0)); // 5970dd: push ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5970de: mov dword ptr [esp + 0x1c], eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 5970e2: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5970e7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5970ea: test eax, eax
        if (!R.zf) { pc = 0x596c0d; continue; } // 5970ec: jne 0x596c0d
        pc = 0x5970f2; continue;
      case 0x5970f2:
        R.ecx = ((R.edi >>> 0)) | 0; // 5970f2: mov ecx, edi
        R.call(0x5986b0, { n: 0, thisEcx: true, calleeClean: false }); // 5970f4: call 0x5986b0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5970f9: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5970fc: dec eax
        if (R.zf) { pc = 0x59710e; continue; } // 5970fd: je 0x59710e
        pc = 0x5970ff; continue;
      case 0x5970ff:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5970ff: dec eax
        if (!R.zf) { pc = 0x597121; continue; } // 597100: jne 0x597121
        pc = 0x597102; continue;
      case 0x597102:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 597102: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.1; // 597106: fmul qword ptr [0x9689c0]
        pc = 0x597118; continue; // 59710c: jmp 0x597118
      case 0x59710e:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 59710e: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.05; // 597112: fmul qword ptr [0x9689b8]
        pc = 0x597118; continue;
      case 0x597118:
        R.ftol(); // 597118: call 0x945640
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 59711d: mov dword ptr [esp + 0x18], eax
        pc = 0x597121; continue;
      case 0x597121:
        R.esi = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 597121: mov esi, dword ptr [ebx + 0x53]
        R.edi = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 597124: mov edi, dword ptr [0x9cf360]
        R.ebp = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 59712a: mov ebp, dword ptr [0x9cf488]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 597130: test esi, esi
        if (R.zf) { pc = 0x59717b; continue; } // 597132: je 0x59717b
        pc = 0x597134; continue;
      case 0x597134:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 597134: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 597136: cmp eax, edi
        if (R.zf) { pc = 0x59715d; continue; } // 597138: je 0x59715d
        pc = 0x59713a; continue;
      case 0x59713a:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 59713a: cmp eax, ebp
        if (R.zf) { pc = 0x59715d; continue; } // 59713c: je 0x59715d
        pc = 0x59713e; continue;
      case 0x59713e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2e4) | 0) >>> 0), 32); // 59713e: cmp eax, dword ptr [0x9cf2e4]
        if (!R.zf) { pc = 0x59717b; continue; } // 597144: jne 0x59717b
        pc = 0x597146; continue;
      case 0x597146:
        R.sub(R.m.u16(((R.ebx + 0x80) | 0) >>> 0), 0x1e46, 16); // 597146: cmp word ptr [ebx + 0x80], 0x1e46
        if (R.cLE) { pc = 0x59717b; continue; } // 59714f: jle 0x59717b
        pc = 0x597151; continue;
      case 0x597151:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 597151: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.025; // 597155: fmul qword ptr [0x968fa0]
        pc = 0x597172; continue; // 59715b: jmp 0x597172
      case 0x59715d:
        R.sub(R.m.u16(((R.ebx + 0x80) | 0) >>> 0), 0x1e46, 16); // 59715d: cmp word ptr [ebx + 0x80], 0x1e46
        if (R.cLE) { pc = 0x59717b; continue; } // 597166: jle 0x59717b
        pc = 0x597168; continue;
      case 0x597168:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 597168: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.05; // 59716c: fmul qword ptr [0x9689b8]
        pc = 0x597172; continue;
      case 0x597172:
        R.ftol(); // 597172: call 0x945640
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 597177: mov dword ptr [esp + 0x18], eax
        pc = 0x59717b; continue;
      case 0x59717b:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 59717b: test esi, esi
        if (R.zf) { pc = 0x596c11; continue; } // 59717d: je 0x596c11
        pc = 0x597183; continue;
      case 0x597183:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x82) | 0) >>> 0)) & 0xff) << 0)) | 0; // 597183: mov al, byte ptr [ebx + 0x82]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 597189: test al, al
        if (!R.zf) { pc = 0x596c11; continue; } // 59718b: jne 0x596c11
        pc = 0x597191; continue;
      case 0x597191:
        R.sub(R.m.u16(((R.ebx + 0x80) | 0) >>> 0), 0x1e46, 16); // 597191: cmp word ptr [ebx + 0x80], 0x1e46
        if (R.cLE) { pc = 0x596c11; continue; } // 59719a: jle 0x596c11
        pc = 0x5971a0; continue;
      case 0x5971a0:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5971a0: mov esi, dword ptr [esi]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5971a2: cmp esi, edi
        if (R.zf) { pc = 0x5971ae; continue; } // 5971a4: je 0x5971ae
        pc = 0x5971a6; continue;
      case 0x5971a6:
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 5971a6: cmp esi, ebp
        if (!R.zf) { pc = 0x596c11; continue; } // 5971a8: jne 0x596c11
        pc = 0x5971ae; continue;
      case 0x5971ae:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 5971ae: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.05; // 5971b2: fmul qword ptr [0x9689b8]
        R.ftol(); // 5971b8: call 0x945640
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5971bd: mov dword ptr [esp + 0x18], eax
        pc = 0x596c11; continue; // 5971c1: jmp 0x596c11
      case 0x5971c6:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5971c6: test cl, cl
        if (!R.zf) { pc = 0x5971d7; continue; } // 5971c8: jne 0x5971d7
        pc = 0x5971ca; continue;
      case 0x5971ca:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5971ca: movsx eax, ax
        R.eax = (R.sub((R.eax >>> 0), 0x4e2, 32)) | 0; // 5971cd: sub eax, 0x4e2
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 5971d2: lea esi, [eax + eax*2]
        pc = 0x597232; continue; // 5971d5: jmp 0x597232
      case 0x5971d7:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 5971d7: cmp cl, 1
        if (!R.zf) { pc = 0x5971e8; continue; } // 5971da: jne 0x5971e8
        pc = 0x5971dc; continue;
      case 0x5971dc:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5971dc: movsx ecx, ax
        R.esi = (((R.ecx * 8 + -0x2710) | 0)) | 0; // 5971df: lea esi, [ecx*8 - 0x2710]
        pc = 0x597234; continue; // 5971e6: jmp 0x597234
      case 0x5971e8:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5971e8: movsx eax, ax
        R.eax = (R.sub((R.eax >>> 0), 0x4e2, 32)) | 0; // 5971eb: sub eax, 0x4e2
        pc = 0x59722f; continue; // 5971f0: jmp 0x59722f
      case 0x5971f2:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1676, 16); // 5971f2: cmp ax, 0x1676
        if (!R.cL) { pc = 0x597205; continue; } // 5971f6: jge 0x597205
        pc = 0x5971f8; continue;
      case 0x5971f8:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5971f8: movsx eax, ax
        R.eax = (R.sub((R.eax >>> 0), 0x2ee, 32)) | 0; // 5971fb: sub eax, 0x2ee
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 597200: lea esi, [eax + eax*2]
        pc = 0x597232; continue; // 597203: jmp 0x597232
      case 0x597205:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 597205: test cl, cl
        if (!R.zf) { pc = 0x597216; continue; } // 597207: jne 0x597216
        pc = 0x597209; continue;
      case 0x597209:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 597209: movsx eax, ax
        R.eax = (R.sub((R.eax >>> 0), 0x2ee, 32)) | 0; // 59720c: sub eax, 0x2ee
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 597211: lea esi, [eax + eax*2]
        pc = 0x597232; continue; // 597214: jmp 0x597232
      case 0x597216:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 597216: cmp cl, 1
        if (!R.zf) { pc = 0x597227; continue; } // 597219: jne 0x597227
        pc = 0x59721b; continue;
      case 0x59721b:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59721b: movsx edx, ax
        R.esi = (((R.edx * 8 + -0x1770) | 0)) | 0; // 59721e: lea esi, [edx*8 - 0x1770]
        pc = 0x597234; continue; // 597225: jmp 0x597234
      case 0x597227:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 597227: movsx eax, ax
        R.eax = (R.sub((R.eax >>> 0), 0x2ee, 32)) | 0; // 59722a: sub eax, 0x2ee
        pc = 0x59722f; continue;
      case 0x59722f:
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 59722f: lea esi, [eax + eax*4]
        pc = 0x597232; continue;
      case 0x597232:
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 597232: shl esi, 1
        pc = 0x597234; continue;
      case 0x597234:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 597234: mov dword ptr [esp + 0x20], esi
        pc = 0x597238; continue;
      case 0x597238:
        R.edi = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 597238: mov edi, dword ptr [esp + 0x48]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 59723c: test edi, edi
        if (R.zf) { pc = 0x59761f; continue; } // 59723e: je 0x59761f
        pc = 0x597244; continue;
      case 0x597244:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 597244: movsx eax, word ptr [ebx + 0x80]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 59724b: mov dword ptr [esp + 0x34], eax
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 59724f: mov ebp, dword ptr [esp + 0x24]
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 597253: fild dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 597257: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 59725d: push edi
        R.fpush(R.st[0]); // 59725e: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 597260: fmul st(1)
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x40) | 0)); // 597262: fmul qword ptr [esp + 0x40]
        R.st[0] = R.st[0] * 0.0001; // 597266: fmul qword ptr [0x96a5c0]
        R.st[0] = R.st[0] + R.m.s32(((R.ebp + 0x10) | 0) >>> 0); // 59726c: fiadd dword ptr [ebp + 0x10]
        R.m.wf64(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 59726f: fstp qword ptr [esp + 0x28]
        R.fpop(); // 597273: fstp st(0)
        R.call(0x4d0c20, { n: 1, thisEcx: true, calleeClean: true }); // 597275: call 0x4d0c20
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 59727a: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 59727e: fild dword ptr [esp + 0x34]
        R.fcom(R.st[0], R.f64(((R.esp + 0x24) | 0))); R.fpop(); // 597282: fcomp qword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 597286: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 597288: test ah, 1
        if (R.zf) { pc = 0x5972af; continue; } // 59728b: je 0x5972af
        pc = 0x59728d; continue;
      case 0x59728d:
        R.ecx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 59728d: movsx ecx, word ptr [ebx + 0x80]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 597294: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 597298: fild dword ptr [esp + 0x34]
        R.fpush(R.st[0]); // 59729c: fld st(0)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 59729e: fmulp st(1)
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x3c) | 0)); // 5972a0: fmul qword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * 0.0001; // 5972a4: fmul qword ptr [0x96a5c0]
        R.st[0] = R.st[0] + R.m.s32(((R.ebp + 0x10) | 0) >>> 0); // 5972aa: fiadd dword ptr [ebp + 0x10]
        pc = 0x5972c3; continue; // 5972ad: jmp 0x5972c3
      case 0x5972af:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5972af: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 5972b5: push edi
        R.call(0x4d0c20, { n: 1, thisEcx: true, calleeClean: true }); // 5972b6: call 0x4d0c20
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5972bb: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5972bf: fild dword ptr [esp + 0x34]
        pc = 0x5972c3; continue;
      case 0x5972c3:
        R.ftol(); // 5972c3: call 0x945640
        R.edi = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5972c8: mov edi, dword ptr [esp + 0x48]
        R.ebx = ((R.eax >>> 0)) | 0; // 5972cc: mov ebx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 5972ce: mov dword ptr [esp + 0x14], ebx
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 5972d2: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5972d5: test eax, eax
        if (R.zf) { pc = 0x5973e8; continue; } // 5972d7: je 0x5973e8
        pc = 0x5972dd; continue;
      case 0x5972dd:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x1482, 16); // 5972dd: cmp word ptr [eax + 0xb], 0x1482
        if (R.cLE) { pc = 0x5973e8; continue; } // 5972e3: jle 0x5973e8
        pc = 0x5972e9; continue;
      case 0x5972e9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5972e9: mov al, byte ptr [esp + 0x4c]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 5972ed: cmp al, 3
        if (R.zf) { pc = 0x5972fd; continue; } // 5972ef: je 0x5972fd
        pc = 0x5972f1; continue;
      case 0x5972f1:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5972f1: cmp al, 2
        if (R.zf) { pc = 0x5972fd; continue; } // 5972f3: je 0x5972fd
        pc = 0x5972f5; continue;
      case 0x5972f5:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5972f5: cmp al, 1
        if (!R.zf) { pc = 0x5973e8; continue; } // 5972f7: jne 0x5973e8
        pc = 0x5972fd; continue;
      case 0x5972fd:
        R.sub(R.m.u8(((R.edi + 0x18) | 0) >>> 0), 0x20, 8); // 5972fd: cmp byte ptr [edi + 0x18], 0x20
        if (!R.cL) { pc = 0x5973e8; continue; } // 597301: jge 0x5973e8
        pc = 0x597307; continue;
      case 0x597307:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 597307: cmp al, 3
        if (!R.zf) { pc = 0x59737c; continue; } // 597309: jne 0x59737c
        pc = 0x59730b; continue;
      case 0x59730b:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 59730b: fild dword ptr [esp + 0x20]
        R.m.wf64(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); // 59730f: fst qword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * 0.8; // 597313: fmul qword ptr [0x9689b0]
        R.m.wf64(((R.esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 597319: fstp qword ptr [esp + 0x34]
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 59731d: fild dword ptr [esp + 0x18]
        R.fcom(R.st[0], R.f64(((R.esp + 0x34) | 0))); R.fpop(); // 597321: fcomp qword ptr [esp + 0x34]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 597325: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 597327: test ah, 1
        if (R.zf) { pc = 0x5973e8; continue; } // 59732a: je 0x5973e8
        pc = 0x597330; continue;
      case 0x597330:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 597330: mov ebp, dword ptr [esp + 0x1c]
        R.push(0x0); // 597334: push 0
        R.push(0x0); // 597336: push 0
        R.push(0x1); // 597338: push 1
        R.push(0x0); // 59733a: push 0
        R.push((R.ebp >>> 0)); // 59733c: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 59733d: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 597342: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 597345: test eax, eax
        if (!R.zf) { pc = 0x59736d; continue; } // 597347: jne 0x59736d
        pc = 0x597349; continue;
      case 0x597349:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 597349: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59734c: test eax, eax
        if (R.zf) { pc = 0x59736d; continue; } // 59734e: je 0x59736d
        pc = 0x597350; continue;
      case 0x597350:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x1c52, 16); // 597350: cmp word ptr [eax + 0xb], 0x1c52
        if (R.cLE) { pc = 0x59736d; continue; } // 597356: jle 0x59736d
        pc = 0x597358; continue;
      case 0x597358:
        R.fpush(R.f64(((R.esp + 0x3c) | 0))); // 597358: fld qword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * 0.9; // 59735c: fmul qword ptr [0x9689d8]
        R.ftol(); // 597362: call 0x945640
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 597367: mov dword ptr [esp + 0x18], eax
        pc = 0x5973ec; continue; // 59736b: jmp 0x5973ec
      case 0x59736d:
        R.fpush(R.f64(((R.esp + 0x34) | 0))); // 59736d: fld qword ptr [esp + 0x34]
        R.ftol(); // 597371: call 0x945640
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 597376: mov dword ptr [esp + 0x18], eax
        pc = 0x5973ec; continue; // 59737a: jmp 0x5973ec
      case 0x59737c:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 59737c: cmp al, 2
        if (!R.zf) { pc = 0x5973da; continue; } // 59737e: jne 0x5973da
        pc = 0x597380; continue;
      case 0x597380:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 597380: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.9; // 597384: fmul qword ptr [0x9689d8]
        R.m.wf64(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 59738a: fstp qword ptr [esp + 0x3c]
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 59738e: fild dword ptr [esp + 0x18]
        R.fcom(R.st[0], R.f64(((R.esp + 0x3c) | 0))); R.fpop(); // 597392: fcomp qword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 597396: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 597398: test ah, 1
        if (R.zf) { pc = 0x5973e8; continue; } // 59739b: je 0x5973e8
        pc = 0x59739d; continue;
      case 0x59739d:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 59739d: mov ebp, dword ptr [esp + 0x1c]
        R.push(0x0); // 5973a1: push 0
        R.push(0x0); // 5973a3: push 0
        R.push(0x1); // 5973a5: push 1
        R.push(0x0); // 5973a7: push 0
        R.push((R.ebp >>> 0)); // 5973a9: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5973aa: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5973af: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5973b2: test eax, eax
        if (!R.zf) { pc = 0x5973cb; continue; } // 5973b4: jne 0x5973cb
        pc = 0x5973b6; continue;
      case 0x5973b6:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 5973b6: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5973b9: test eax, eax
        if (R.zf) { pc = 0x5973cb; continue; } // 5973bb: je 0x5973cb
        pc = 0x5973bd; continue;
      case 0x5973bd:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x1e46, 16); // 5973bd: cmp word ptr [eax + 0xb], 0x1e46
        if (R.cLE) { pc = 0x5973cb; continue; } // 5973c3: jle 0x5973cb
        pc = 0x5973c5; continue;
      case 0x5973c5:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 5973c5: mov dword ptr [esp + 0x18], esi
        pc = 0x5973ec; continue; // 5973c9: jmp 0x5973ec
      case 0x5973cb:
        R.fpush(R.f64(((R.esp + 0x3c) | 0))); // 5973cb: fld qword ptr [esp + 0x3c]
        R.ftol(); // 5973cf: call 0x945640
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5973d4: mov dword ptr [esp + 0x18], eax
        pc = 0x5973ec; continue; // 5973d8: jmp 0x5973ec
      case 0x5973da:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5973da: cmp al, 1
        if (!R.zf) { pc = 0x5973e8; continue; } // 5973dc: jne 0x5973e8
        pc = 0x5973de; continue;
      case 0x5973de:
        R.sub(R.m.u32(((R.esp + 0x18) | 0) >>> 0), (R.esi >>> 0), 32); // 5973de: cmp dword ptr [esp + 0x18], esi
        if (!R.cL) { pc = 0x5973e8; continue; } // 5973e2: jge 0x5973e8
        pc = 0x5973e4; continue;
      case 0x5973e4:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 5973e4: mov dword ptr [esp + 0x18], esi
        pc = 0x5973e8; continue;
      case 0x5973e8:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5973e8: mov ebp, dword ptr [esp + 0x1c]
        pc = 0x5973ec; continue;
      case 0x5973ec:
        R.push(0x0); // 5973ec: push 0
        R.push(0x0); // 5973ee: push 0
        R.push(0x1); // 5973f0: push 1
        R.push(0x0); // 5973f2: push 0
        R.push((R.ebp >>> 0)); // 5973f4: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5973f5: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5973fa: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5973fd: test eax, eax
        if (R.zf) { pc = 0x59758b; continue; } // 5973ff: je 0x59758b
        pc = 0x597405; continue;
      case 0x597405:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 597405: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 597408: test eax, eax
        if (R.zf) { pc = 0x59758b; continue; } // 59740a: je 0x59758b
        pc = 0x597410; continue;
      case 0x597410:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 597410: mov cx, word ptr [eax + 0xb]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xea6, 16); // 597414: cmp cx, 0xea6
        if (!R.cL) { pc = 0x597479; continue; } // 597419: jge 0x597479
        pc = 0x59741b; continue;
      case 0x59741b:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59741b: mov ax, word ptr [eax + 5]
        R.sub(((R.eax >>> 0) & 0xffff), 0x3c, 16); // 59741f: cmp ax, 0x3c
        if (!R.cL) { pc = 0x597443; continue; } // 597423: jge 0x597443
        pc = 0x597425; continue;
      case 0x597425:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 597425: mov al, byte ptr [edi + 0x18]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 597428: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xff), 0x17, 8); // 59742a: cmp al, 0x17
        R.edx = ((R.edx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 59742c: setle dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 59742f: dec edx
        R.edx = (R.logic((R.edx >>> 0) & 0x9c4, 32)) | 0; // 597430: and edx, 0x9c4
        R.edx = (R.add((R.edx >>> 0), 0x1388, 32)) | 0; // 597436: add edx, 0x1388
        R.esi = ((R.edx >>> 0)) | 0; // 59743c: mov esi, edx
        pc = 0x597566; continue; // 59743e: jmp 0x597566
      case 0x597443:
        R.sub(((R.eax >>> 0) & 0xffff), 0x64, 16); // 597443: cmp ax, 0x64
        if (!R.cL) { pc = 0x59746f; continue; } // 597447: jge 0x59746f
        pc = 0x597449; continue;
      case 0x597449:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 597449: mov al, byte ptr [esp + 0x4c]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 59744d: cmp al, 4
        if (!R.cL) { pc = 0x597455; continue; } // 59744f: jge 0x597455
        pc = 0x597451; continue;
      case 0x597451:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 597451: test al, al
        if (!R.zf) { pc = 0x597465; continue; } // 597453: jne 0x597465
        pc = 0x597455; continue;
      case 0x597455:
        R.sub(R.m.u8(((R.edi + 0x18) | 0) >>> 0), 0x18, 8); // 597455: cmp byte ptr [edi + 0x18], 0x18
        if (!R.cL) { pc = 0x597465; continue; } // 597459: jge 0x597465
        pc = 0x59745b; continue;
      case 0x59745b:
        R.esi = (0x2710) | 0; // 59745b: mov esi, 0x2710
        pc = 0x597566; continue; // 597460: jmp 0x597566
      case 0x597465:
        R.esi = (0x3a98) | 0; // 597465: mov esi, 0x3a98
        pc = 0x597566; continue; // 59746a: jmp 0x597566
      case 0x59746f:
        R.esi = (0x61a8) | 0; // 59746f: mov esi, 0x61a8
        pc = 0x597566; continue; // 597474: jmp 0x597566
      case 0x597479:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1482, 16); // 597479: cmp cx, 0x1482
        if (!R.cL) { pc = 0x59749e; continue; } // 59747e: jge 0x59749e
        pc = 0x597480; continue;
      case 0x597480:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 597480: xor ecx, ecx
        R.sub(R.m.u16(((R.eax + 0x5) | 0) >>> 0), 0x64, 16); // 597482: cmp word ptr [eax + 5], 0x64
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 597487: setge cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 59748a: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffffec78, 32)) | 0; // 59748b: and ecx, 0xffffec78
        R.ecx = (R.add((R.ecx >>> 0), 0x7530, 32)) | 0; // 597491: add ecx, 0x7530
        R.esi = ((R.ecx >>> 0)) | 0; // 597497: mov esi, ecx
        pc = 0x597566; continue; // 597499: jmp 0x597566
      case 0x59749e:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1c52, 16); // 59749e: cmp cx, 0x1c52
        if (!R.cL) { pc = 0x597542; continue; } // 5974a3: jge 0x597542
        pc = 0x5974a9; continue;
      case 0x5974a9:
        R.sub(R.m.u8(((R.edi + 0x18) | 0) >>> 0), 0x22, 8); // 5974a9: cmp byte ptr [edi + 0x18], 0x22
        if (R.cLE) { pc = 0x5974da; continue; } // 5974ad: jle 0x5974da
        pc = 0x5974af; continue;
      case 0x5974af:
        R.sub(R.m.u16(((R.eax + 0x5) | 0) >>> 0), 0x78, 16); // 5974af: cmp word ptr [eax + 5], 0x78
        if (!R.cL) { pc = 0x5974da; continue; } // 5974b4: jge 0x5974da
        pc = 0x5974b6; continue;
      case 0x5974b6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5974b6: mov al, byte ptr [esp + 0x4c]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 5974ba: cmp al, 4
        if (!R.cL) { pc = 0x5974d0; continue; } // 5974bc: jge 0x5974d0
        pc = 0x5974be; continue;
      case 0x5974be:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5974be: test al, al
        if (R.zf) { pc = 0x5974d0; continue; } // 5974c0: je 0x5974d0
        pc = 0x5974c2; continue;
      case 0x5974c2:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 5974c2: cmp al, 7
        if (R.zf) { pc = 0x5974d0; continue; } // 5974c4: je 0x5974d0
        pc = 0x5974c6; continue;
      case 0x5974c6:
        R.esi = (0x927c) | 0; // 5974c6: mov esi, 0x927c
        pc = 0x597566; continue; // 5974cb: jmp 0x597566
      case 0x5974d0:
        R.esi = (0x7ef4) | 0; // 5974d0: mov esi, 0x7ef4
        pc = 0x597566; continue; // 5974d5: jmp 0x597566
      case 0x5974da:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5974da: mov cx, word ptr [eax + 5]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x8c, 16); // 5974de: cmp cx, 0x8c
        if (!R.cL) { pc = 0x597504; continue; } // 5974e3: jge 0x597504
        pc = 0x5974e5; continue;
      case 0x5974e5:
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0xea6, 16); // 5974e5: cmp word ptr [eax + 0xd], 0xea6
        if (!R.cL) { pc = 0x597504; continue; } // 5974eb: jge 0x597504
        pc = 0x5974ed; continue;
      case 0x5974ed:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5974ed: mov dl, byte ptr [edi + 0x22]
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5974f0: neg dl
        R.edx = (R.sub((R.edx >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 5974f2: sbb edx, edx
        R.edx = (R.logic((R.edx >>> 0) & 0x1388, 32)) | 0; // 5974f4: and edx, 0x1388
        R.edx = (R.add((R.edx >>> 0), 0x9c40, 32)) | 0; // 5974fa: add edx, 0x9c40
        R.esi = ((R.edx >>> 0)) | 0; // 597500: mov esi, edx
        pc = 0x597566; continue; // 597502: jmp 0x597566
      case 0x597504:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 597504: mov al, byte ptr [esp + 0x4c]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 597508: cmp al, 4
        if (!R.cL) { pc = 0x59753b; continue; } // 59750a: jge 0x59753b
        pc = 0x59750c; continue;
      case 0x59750c:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 59750c: test al, al
        if (R.zf) { pc = 0x59753b; continue; } // 59750e: je 0x59753b
        pc = 0x597510; continue;
      case 0x597510:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 597510: cmp al, 7
        if (R.zf) { pc = 0x59753b; continue; } // 597512: je 0x59753b
        pc = 0x597514; continue;
      case 0x597514:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 597514: mov al, byte ptr [edi + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 597517: test al, al
        if (R.zf) { pc = 0x597522; continue; } // 597519: je 0x597522
        pc = 0x59751b; continue;
      case 0x59751b:
        R.esi = (0xe09c) | 0; // 59751b: mov esi, 0xe09c
        pc = 0x597566; continue; // 597520: jmp 0x597566
      case 0x597522:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 597522: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), 0x8c, 16); // 597524: cmp cx, 0x8c
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 597529: setge al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 59752c: dec eax
        R.eax = (R.logic((R.eax >>> 0) & 0xffffc568, 32)) | 0; // 59752d: and eax, 0xffffc568
        R.eax = (R.add((R.eax >>> 0), 0x13880, 32)) | 0; // 597532: add eax, 0x13880
        R.esi = ((R.eax >>> 0)) | 0; // 597537: mov esi, eax
        pc = 0x597566; continue; // 597539: jmp 0x597566
      case 0x59753b:
        R.esi = (0xafc8) | 0; // 59753b: mov esi, 0xafc8
        pc = 0x597566; continue; // 597540: jmp 0x597566
      case 0x597542:
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0x1a5e, 16); // 597542: cmp word ptr [eax + 0xd], 0x1a5e
        if (!R.cL) { pc = 0x597561; continue; } // 597548: jge 0x597561
        pc = 0x59754a; continue;
      case 0x59754a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59754a: mov cl, byte ptr [edi + 0x22]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.neg(((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 59754d: neg cl
        R.ecx = (R.sub((R.ecx >>> 0), (R.ecx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59754f: sbb ecx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x61a8, 32)) | 0; // 597551: and ecx, 0x61a8
        R.ecx = (R.add((R.ecx >>> 0), 0x186a0, 32)) | 0; // 597557: add ecx, 0x186a0
        R.esi = ((R.ecx >>> 0)) | 0; // 59755d: mov esi, ecx
        pc = 0x597566; continue; // 59755f: jmp 0x597566
      case 0x597561:
        R.esi = (0x2ab98) | 0; // 597561: mov esi, 0x2ab98
        pc = 0x597566; continue;
      case 0x597566:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 597566: mov eax, dword ptr [esp + 0x18]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 59756a: cmp esi, eax
        if (!R.cL) { pc = 0x59758b; continue; } // 59756c: jge 0x59758b
        pc = 0x59756e; continue;
      case 0x59756e:
        R.edx = ((R.eax >>> 0)) | 0; // 59756e: mov edx, eax
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 597570: sub edx, esi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 597572: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 597576: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * -0.1; // 59757a: fmul qword ptr [0x969518]
        R.ftol(); // 597580: call 0x945640
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 597585: sub esi, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 597587: mov dword ptr [esp + 0x18], esi
        pc = 0x59758b; continue;
      case 0x59758b:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 59758b: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59758e: test eax, eax
        if (R.zf) { pc = 0x597708; continue; } // 597590: je 0x597708
        pc = 0x597596; continue;
      case 0x597596:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 597596: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 597599: test eax, eax
        if (R.zf) { pc = 0x597957; continue; } // 59759b: je 0x597957
        pc = 0x5975a1; continue;
      case 0x5975a1:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5975a1: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 5975a3: mov ecx, dword ptr [0x9cf360]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5975a9: cmp eax, ecx
        if (R.zf) { pc = 0x5975d1; continue; } // 5975ab: je 0x5975d1
        pc = 0x5975ad; continue;
      case 0x5975ad:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2e4) | 0) >>> 0), 32); // 5975ad: cmp eax, dword ptr [0x9cf2e4]
        if (R.zf) { pc = 0x5975d1; continue; } // 5975b3: je 0x5975d1
        pc = 0x5975b5; continue;
      case 0x5975b5:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf314) | 0) >>> 0), 32); // 5975b5: cmp eax, dword ptr [0x9cf314]
        if (R.zf) { pc = 0x5975d1; continue; } // 5975bb: je 0x5975d1
        pc = 0x5975bd; continue;
      case 0x5975bd:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf300) | 0) >>> 0), 32); // 5975bd: cmp eax, dword ptr [0x9cf300]
        if (R.zf) { pc = 0x5975d1; continue; } // 5975c3: je 0x5975d1
        pc = 0x5975c5; continue;
      case 0x5975c5:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf488) | 0) >>> 0), 32); // 5975c5: cmp eax, dword ptr [0x9cf488]
        if (!R.zf) { pc = 0x597957; continue; } // 5975cb: jne 0x597957
        pc = 0x5975d1; continue;
      case 0x5975d1:
        R.push((R.ebp >>> 0)); // 5975d1: push ebp
        R.call(0x53d7f0, { n: 1, thisEcx: false, calleeClean: false }); // 5975d2: call 0x53d7f0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5975d7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5975da: test eax, eax
        if (R.zf) { pc = 0x5975f3; continue; } // 5975dc: je 0x5975f3
        pc = 0x5975de; continue;
      case 0x5975de:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5975de: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.05; // 5975e2: fmul qword ptr [0x9689b8]
        R.ftol(); // 5975e8: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 5975ed: mov ebx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 5975ef: mov dword ptr [esp + 0x14], ebx
        pc = 0x5975f3; continue;
      case 0x5975f3:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5975f3: mov ecx, dword ptr [0xde1f54]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5975f9: test ecx, ecx
        if (R.zf) { pc = 0x597802; continue; } // 5975fb: je 0x597802
        pc = 0x597601; continue;
      case 0x597601:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 597601: mov ax, word ptr [ebp + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x3e8, 16); // 597608: cmp ax, 0x3e8
        if (!R.cL) { pc = 0x597795; continue; } // 59760c: jge 0x597795
        pc = 0x597612; continue;
      case 0x597612:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3e8); // 597612: mov dword ptr [esp + 0x24], 0x3e8
        pc = 0x59779c; continue; // 59761a: jmp 0x59779c
      case 0x59761f:
        R.eax = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 59761f: movsx eax, word ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 597624: mov dword ptr [esp + 0x4c], eax
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 597628: mov ecx, dword ptr [esp + 0x24]
        R.fpush(R.m.s32(((R.esp + 0x4c) | 0) >>> 0)); // 59762c: fild dword ptr [esp + 0x4c]
        R.fpush(R.st[0]); // 597630: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 597632: fmul st(1)
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x3c) | 0)); // 597634: fmul qword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * 0.0001; // 597638: fmul qword ptr [0x96a5c0]
        R.st[0] = R.st[0] + R.m.s32(((R.ecx + 0x10) | 0) >>> 0); // 59763e: fiadd dword ptr [ecx + 0x10]
        R.ftol(); // 597641: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 597646: mov ebx, eax
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 597648: cmp ebx, esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 59764a: mov dword ptr [esp + 0x14], ebx
        R.fpop(); // 59764e: fstp st(0)
        if (!R.cL) { pc = 0x597673; continue; } // 597650: jge 0x597673
        pc = 0x597652; continue;
      case 0x597652:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 597652: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 597656: fmul qword ptr [0x969040]
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 59765c: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.25; // 597660: fmul qword ptr [0x9689e0]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 597666: faddp st(1)
        R.ftol(); // 597668: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 59766d: mov ebx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 59766f: mov dword ptr [esp + 0x14], ebx
        pc = 0x597673; continue;
      case 0x597673:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 597673: mov edx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 597677: push edx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 597678: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59767d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 597680: test eax, eax
        if (!R.zf) { pc = 0x597708; continue; } // 597682: jne 0x597708
        pc = 0x597688; continue;
      case 0x597688:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 597688: mov eax, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 59768c: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59768f: test eax, eax
        if (R.zf) { pc = 0x597708; continue; } // 597691: je 0x597708
        pc = 0x597693; continue;
      case 0x597693:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 597693: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf314) | 0) >>> 0)) | 0; // 597695: mov ecx, dword ptr [0x9cf314]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 59769b: cmp eax, ecx
        if (R.zf) { pc = 0x597765; continue; } // 59769d: je 0x597765
        pc = 0x5976a3; continue;
      case 0x5976a3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf300) | 0) >>> 0), 32); // 5976a3: cmp eax, dword ptr [0x9cf300]
        if (R.zf) { pc = 0x597765; continue; } // 5976a9: je 0x597765
        pc = 0x5976af; continue;
      case 0x5976af:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf360) | 0) >>> 0), 32); // 5976af: cmp eax, dword ptr [0x9cf360]
        if (R.zf) { pc = 0x5976c7; continue; } // 5976b5: je 0x5976c7
        pc = 0x5976b7; continue;
      case 0x5976b7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2e4) | 0) >>> 0), 32); // 5976b7: cmp eax, dword ptr [0x9cf2e4]
        if (R.zf) { pc = 0x5976c7; continue; } // 5976bd: je 0x5976c7
        pc = 0x5976bf; continue;
      case 0x5976bf:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf488) | 0) >>> 0), 32); // 5976bf: cmp eax, dword ptr [0x9cf488]
        if (!R.zf) { pc = 0x597708; continue; } // 5976c5: jne 0x597708
        pc = 0x5976c7; continue;
      case 0x5976c7:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5976c7: mov ecx, dword ptr [esp + 0x24]
        R.call(0x5986b0, { n: 0, thisEcx: true, calleeClean: false }); // 5976cb: call 0x5986b0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5976d0: movsx eax, al
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 5976d3: sub eax, 0
        if (R.zf) { pc = 0x5976e4; continue; } // 5976d6: je 0x5976e4
        pc = 0x5976d8; continue;
      case 0x5976d8:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5976d8: dec eax
        if (R.zf) { pc = 0x597786; continue; } // 5976d9: je 0x597786
        pc = 0x5976df; continue;
      case 0x5976df:
        pc = 0x597774; continue; // 5976df: jmp 0x597774
      case 0x5976e4:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5976e4: mov ecx, dword ptr [esp + 0x1c]
        R.sub(R.m.u16(((R.ecx + 0x80) | 0) >>> 0), 0x109a, 16); // 5976e8: cmp word ptr [ecx + 0x80], 0x109a
        if (R.cLE) { pc = 0x597708; continue; } // 5976f1: jle 0x597708
        pc = 0x5976f3; continue;
      case 0x5976f3:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5976f3: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.025; // 5976f7: fmul qword ptr [0x968fa0]
        pc = 0x5976fd; continue;
      case 0x5976fd:
        R.ftol(); // 5976fd: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 597702: mov ebx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 597704: mov dword ptr [esp + 0x14], ebx
        pc = 0x597708; continue;
      case 0x597708:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 597708: mov ebp, dword ptr [esp + 0x1c]
        pc = 0x59770c; continue;
      case 0x59770c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59770c: mov al, byte ptr [ebp + 0x64]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 59770f: cmp al, 1
        if (!R.zf) { pc = 0x597cf4; continue; } // 597711: jne 0x597cf4
        pc = 0x597717; continue;
      case 0x597717:
        R.sub((R.ebx >>> 0), 0xfa, 32); // 597717: cmp ebx, 0xfa
        if (!R.cL) { pc = 0x597728; continue; } // 59771d: jge 0x597728
        pc = 0x59771f; continue;
      case 0x59771f:
        R.ebx = (0xfa) | 0; // 59771f: mov ebx, 0xfa
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 597724: mov dword ptr [esp + 0x14], ebx
        pc = 0x597728; continue;
      case 0x597728:
        R.sub(R.m.u16(((R.ebp + 0x80) | 0) >>> 0), 0x8ca, 16); // 597728: cmp word ptr [ebp + 0x80], 0x8ca
        if (!R.cL) { pc = 0x597d4a; continue; } // 597731: jge 0x597d4a
        pc = 0x597737; continue;
      case 0x597737:
        R.sub((R.ebx >>> 0), 0x834, 32); // 597737: cmp ebx, 0x834
        if (R.cLE) { pc = 0x597d4a; continue; } // 59773d: jle 0x597d4a
        pc = 0x597743; continue;
      case 0x597743:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 597743: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - 2100.0; // 597747: fsub dword ptr [0x96a5b8]
        R.st[0] = R.st[0] * 0.2; // 59774d: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 2100.0; // 597753: fadd qword ptr [0x96a5b0]
        R.ftol(); // 597759: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 59775e: mov ebx, eax
        pc = 0x597d4a; continue; // 597760: jmp 0x597d4a
      case 0x597765:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 597765: mov ecx, dword ptr [esp + 0x24]
        R.call(0x5986b0, { n: 0, thisEcx: true, calleeClean: false }); // 597769: call 0x5986b0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 59776e: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 597771: dec eax
        if (R.zf) { pc = 0x597786; continue; } // 597772: je 0x597786
        pc = 0x597774; continue;
      case 0x597774:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 597774: dec eax
        if (!R.zf) { pc = 0x597708; continue; } // 597775: jne 0x597708
        pc = 0x597777; continue;
      case 0x597777:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 597777: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.1; // 59777b: fmul qword ptr [0x9689c0]
        pc = 0x5976fd; continue; // 597781: jmp 0x5976fd
      case 0x597786:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 597786: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.05; // 59778a: fmul qword ptr [0x9689b8]
        pc = 0x5976fd; continue; // 597790: jmp 0x5976fd
      case 0x597795:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 597795: movsx edx, ax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 597798: mov dword ptr [esp + 0x24], edx
        pc = 0x59779c; continue;
      case 0x59779c:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 59779c: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 59779f: mov ecx, dword ptr [ecx + 0x856]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5977a5: lea edx, [eax + eax*8]
        R.eax = (R.m.u32(((R.ecx + 0xdc) | 0) >>> 0)) | 0; // 5977a8: mov eax, dword ptr [ecx + 0xdc]
        R.ecx = (((R.m.u16(((R.eax + R.edx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 5977ae: movsx ecx, word ptr [eax + edx + 5]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 5977b3: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5977b7: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x24) | 0) >>> 0); // 5977bb: fidiv dword ptr [esp + 0x24]
        R.fpush(1.0); // 5977bf: fld qword ptr [0x967890]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 5977c5: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5977c7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5977c9: test ah, 0x41
        if (!R.zf) { pc = 0x5977d8; continue; } // 5977cc: jne 0x5977d8
        pc = 0x5977ce; continue;
      case 0x5977ce:
        R.fpop(); // 5977ce: fstp st(0)
        R.fpush(1.0); // 5977d0: fld qword ptr [0x967890]
        pc = 0x5977ef; continue; // 5977d6: jmp 0x5977ef
      case 0x5977d8:
        R.fpush(1.2); // 5977d8: fld qword ptr [0x968978]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 5977de: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5977e0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5977e2: test ah, 1
        if (R.zf) { pc = 0x5977ef; continue; } // 5977e5: je 0x5977ef
        pc = 0x5977e7; continue;
      case 0x5977e7:
        R.fpop(); // 5977e7: fstp st(0)
        R.fpush(1.2); // 5977e9: fld qword ptr [0x968978]
        pc = 0x5977ef; continue;
      case 0x5977ef:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5977ef: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 5977f3: fmul st(1)
        R.ftol(); // 5977f5: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 5977fa: mov ebx, eax
        R.fpop(); // 5977fc: fstp st(0)
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 5977fe: mov dword ptr [esp + 0x14], ebx
        pc = 0x597802; continue;
      case 0x597802:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 597802: mov ax, word ptr [ebp + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x186a, 16); // 597809: cmp ax, 0x186a
        if (R.cLE) { pc = 0x5978d3; continue; } // 59780d: jle 0x5978d3
        pc = 0x597813; continue;
      case 0x597813:
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 597813: mov esi, dword ptr [esp + 0x30]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 597817: test esi, esi
        if (R.zf) { pc = 0x5978a1; continue; } // 597819: je 0x5978a1
        pc = 0x59781f; continue;
      case 0x59781f:
        R.sub(R.m.u32(((R.edi + 0x39) | 0) >>> 0), (R.ebp >>> 0), 32); // 59781f: cmp dword ptr [edi + 0x39], ebp
        if (!R.zf) { pc = 0x5978a1; continue; } // 597822: jne 0x5978a1
        pc = 0x597824; continue;
      case 0x597824:
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 597824: mov edx, dword ptr [0xae2c94]
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 59782a: mov eax, dword ptr [0xae2c90]
        R.push((R.edx >>> 0)); // 59782f: push edx
        R.push((R.eax >>> 0)); // 597830: push eax
        R.ecx = (((R.esi + 0x2d) | 0)) | 0; // 597831: lea ecx, [esi + 0x2d]
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 597834: call 0x54cdb0
        R.sub((R.eax >>> 0), 0xc8, 32); // 597839: cmp eax, 0xc8
        if (!R.cL) { pc = 0x5978a1; continue; } // 59783e: jge 0x5978a1
        pc = 0x597840; continue;
      case 0x597840:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 597840: mov eax, dword ptr [edi + 0x61]
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0x1482, 16); // 597843: cmp word ptr [eax + 0xd], 0x1482
        if (R.cLE) { pc = 0x59785a; continue; } // 597849: jle 0x59785a
        pc = 0x59784b; continue;
      case 0x59784b:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 59784b: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.2; // 59784f: fmul qword ptr [0x968978]
        pc = 0x59794c; continue; // 597855: jmp 0x59794c
      case 0x59785a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59785a: mov ax, word ptr [eax + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1c52, 16); // 59785e: cmp ax, 0x1c52
        if (R.cLE) { pc = 0x597873; continue; } // 597862: jle 0x597873
        pc = 0x597864; continue;
      case 0x597864:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 597864: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.1; // 597868: fmul qword ptr [0x9689c0]
        pc = 0x59794c; continue; // 59786e: jmp 0x59794c
      case 0x597873:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 597873: mov cl, byte ptr [esi + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 597876: and cl, 0xf0
        R.sub(((R.ecx >>> 0) & 0xff), 0x30, 8); // 597879: cmp cl, 0x30
        if (!R.zf) { pc = 0x597884; continue; } // 59787c: jne 0x597884
        pc = 0x59787e; continue;
      case 0x59787e:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1482, 16); // 59787e: cmp ax, 0x1482
        if (!R.cLE) { pc = 0x597892; continue; } // 597882: jg 0x597892
        pc = 0x597884; continue;
      case 0x597884:
        R.sub(((R.ecx >>> 0) & 0xff), 0x10, 8); // 597884: cmp cl, 0x10
        if (R.zf) { pc = 0x597892; continue; } // 597887: je 0x597892
        pc = 0x597889; continue;
      case 0x597889:
        R.sub(((R.ecx >>> 0) & 0xff), 0x20, 8); // 597889: cmp cl, 0x20
        if (!R.zf) { pc = 0x597957; continue; } // 59788c: jne 0x597957
        pc = 0x597892; continue;
      case 0x597892:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 597892: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.05; // 597896: fmul qword ptr [0x9689b8]
        pc = 0x59794c; continue; // 59789c: jmp 0x59794c
      case 0x5978a1:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 5978a1: mov eax, dword ptr [edi + 0x61]
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0x1482, 16); // 5978a4: cmp word ptr [eax + 0xd], 0x1482
        if (R.cLE) { pc = 0x5978bb; continue; } // 5978aa: jle 0x5978bb
        pc = 0x5978ac; continue;
      case 0x5978ac:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5978ac: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.1; // 5978b0: fmul qword ptr [0x9689c0]
        pc = 0x59794c; continue; // 5978b6: jmp 0x59794c
      case 0x5978bb:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x1a5e, 16); // 5978bb: cmp word ptr [eax + 0xb], 0x1a5e
        if (R.cLE) { pc = 0x597957; continue; } // 5978c1: jle 0x597957
        pc = 0x5978c7; continue;
      case 0x5978c7:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5978c7: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.05; // 5978cb: fmul qword ptr [0x9689b8]
        pc = 0x59794c; continue; // 5978d1: jmp 0x59794c
      case 0x5978d3:
        R.sub(((R.eax >>> 0) & 0xffff), 0x109a, 16); // 5978d3: cmp ax, 0x109a
        if (R.cLE) { pc = 0x597957; continue; } // 5978d7: jle 0x597957
        pc = 0x5978d9; continue;
      case 0x5978d9:
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5978d9: mov esi, dword ptr [esp + 0x30]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5978dd: test esi, esi
        if (R.zf) { pc = 0x597937; continue; } // 5978df: je 0x597937
        pc = 0x5978e1; continue;
      case 0x5978e1:
        R.sub(R.m.u32(((R.edi + 0x39) | 0) >>> 0), (R.ebp >>> 0), 32); // 5978e1: cmp dword ptr [edi + 0x39], ebp
        if (!R.zf) { pc = 0x597937; continue; } // 5978e4: jne 0x597937
        pc = 0x5978e6; continue;
      case 0x5978e6:
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 5978e6: mov ecx, dword ptr [0xae2c94]
        R.edx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 5978ec: mov edx, dword ptr [0xae2c90]
        R.push((R.ecx >>> 0)); // 5978f2: push ecx
        R.push((R.edx >>> 0)); // 5978f3: push edx
        R.ecx = (((R.esi + 0x2d) | 0)) | 0; // 5978f4: lea ecx, [esi + 0x2d]
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 5978f7: call 0x54cdb0
        R.sub((R.eax >>> 0), 0xc8, 32); // 5978fc: cmp eax, 0xc8
        if (!R.cL) { pc = 0x597937; continue; } // 597901: jge 0x597937
        pc = 0x597903; continue;
      case 0x597903:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 597903: mov eax, dword ptr [edi + 0x61]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 597906: mov cx, word ptr [eax + 0xb]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1a5e, 16); // 59790a: cmp cx, 0x1a5e
        if (R.cLE) { pc = 0x59791d; continue; } // 59790f: jle 0x59791d
        pc = 0x597911; continue;
      case 0x597911:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 597911: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.05; // 597915: fmul qword ptr [0x9689b8]
        pc = 0x59794c; continue; // 59791b: jmp 0x59794c
      case 0x59791d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59791d: mov al, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 597920: and al, 0xf0
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 597922: cmp al, 0x30
        if (!R.zf) { pc = 0x59792d; continue; } // 597924: jne 0x59792d
        pc = 0x597926; continue;
      case 0x597926:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1482, 16); // 597926: cmp cx, 0x1482
        if (!R.cLE) { pc = 0x597942; continue; } // 59792b: jg 0x597942
        pc = 0x59792d; continue;
      case 0x59792d:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 59792d: cmp al, 0x10
        if (R.zf) { pc = 0x597942; continue; } // 59792f: je 0x597942
        pc = 0x597931; continue;
      case 0x597931:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 597931: cmp al, 0x20
        if (!R.zf) { pc = 0x597957; continue; } // 597933: jne 0x597957
        pc = 0x597935; continue;
      case 0x597935:
        pc = 0x597942; continue; // 597935: jmp 0x597942
      case 0x597937:
        R.ecx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 597937: mov ecx, dword ptr [edi + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0x1e46, 16); // 59793a: cmp word ptr [ecx + 0xb], 0x1e46
        if (R.cLE) { pc = 0x597957; continue; } // 597940: jle 0x597957
        pc = 0x597942; continue;
      case 0x597942:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 597942: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.02; // 597946: fmul qword ptr [0x968f88]
        pc = 0x59794c; continue;
      case 0x59794c:
        R.ftol(); // 59794c: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 597951: mov ebx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 597953: mov dword ptr [esp + 0x14], ebx
        pc = 0x597957; continue;
      case 0x597957:
        R.esi = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 597957: mov esi, dword ptr [ebp + 0xbf]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 59795d: test esi, esi
        if (R.zf) { pc = 0x597ac5; continue; } // 59795f: je 0x597ac5
        pc = 0x597965; continue;
      case 0x597965:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 597965: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 597968: test eax, eax
        if (R.zf) { pc = 0x597ac5; continue; } // 59796a: je 0x597ac5
        pc = 0x597970; continue;
      case 0x597970:
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 597970: mov edx, dword ptr [esp + 0x48]
        R.eax = (R.m.u32(((R.edx + 0x61) | 0) >>> 0)) | 0; // 597974: mov eax, dword ptr [edx + 0x61]
        R.edx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 597977: movsx edx, word ptr [ebp + 0x80]
        R.ecx = (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 59797e: movsx ecx, word ptr [eax + 0xb]
        R.ecx = (R.add((R.ecx >>> 0), 0x4e2, 32)) | 0; // 597982: add ecx, 0x4e2
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 597988: cmp edx, ecx
        if (!R.cL) { pc = 0x597ac5; continue; } // 59798a: jge 0x597ac5
        pc = 0x597990; continue;
      case 0x597990:
        R.eax = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 597990: movsx eax, byte ptr [esi + 0x57]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 597994: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 597998: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.01; // 59799c: fmul qword ptr [0x967898]
        R.st[0] = R.st[0] + 0.9; // 5979a2: fadd qword ptr [0x9689d8]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x14) | 0) >>> 0); // 5979a8: fimul dword ptr [esp + 0x14]
        R.ftol(); // 5979ac: call 0x945640
        R.push((R.esi >>> 0)); // 5979b1: push esi
        R.esi = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5979b2: mov esi, dword ptr [esp + 0x4c]
        R.ebx = ((R.eax >>> 0)) | 0; // 5979b6: mov ebx, eax
        R.push((R.esi >>> 0)); // 5979b8: push esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 5979b9: mov dword ptr [esp + 0x1c], ebx
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 5979bd: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5979c2: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5979c5: test eax, eax
        if (!R.zf) { pc = 0x5979d7; continue; } // 5979c7: jne 0x5979d7
        pc = 0x5979c9; continue;
      case 0x5979c9:
        R.push((R.ebp >>> 0)); // 5979c9: push ebp
        R.push((R.esi >>> 0)); // 5979ca: push esi
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 5979cb: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5979d0: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5979d3: test eax, eax
        if (R.zf) { pc = 0x597a04; continue; } // 5979d5: je 0x597a04
        pc = 0x5979d7; continue;
      case 0x5979d7:
        R.ecx = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 5979d7: mov ecx, dword ptr [ebp + 0xbf]
        R.edx = (((R.m.u8(((R.ecx + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5979dd: movsx edx, byte ptr [ecx + 0x57]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 5979e1: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5979e5: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.01; // 5979e9: fmul qword ptr [0x967898]
        R.st[0] = R.st[0] + 1.0; // 5979ef: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x14) | 0) >>> 0); // 5979f5: fimul dword ptr [esp + 0x14]
        R.ftol(); // 5979f9: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 5979fe: mov ebx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 597a00: mov dword ptr [esp + 0x14], ebx
        pc = 0x597a04; continue;
      case 0x597a04:
        R.edi = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 597a04: mov edi, dword ptr [ebp + 0xbf]
        R.esi = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 597a0a: mov esi, dword ptr [edi + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 597a0d: mov al, byte ptr [esi + 0xf]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 597a10: cmp al, 6
        if (!R.cL) { pc = 0x597a4b; continue; } // 597a12: jge 0x597a4b
        pc = 0x597a14; continue;
      case 0x597a14:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 597a14: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 597a1a: test eax, eax
        if (R.zf) { pc = 0x597a3f; continue; } // 597a1c: je 0x597a3f
        pc = 0x597a1e; continue;
      case 0x597a1e:
        R.sub(R.m.u8(((R.eax + 0x57) | 0) >>> 0), 0xf, 8); // 597a1e: cmp byte ptr [eax + 0x57], 0xf
        if (R.cLE) { pc = 0x597a3f; continue; } // 597a22: jle 0x597a3f
        pc = 0x597a24; continue;
      case 0x597a24:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 597a24: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 597a27: test eax, eax
        if (R.zf) { pc = 0x597a3f; continue; } // 597a29: je 0x597a3f
        pc = 0x597a2b; continue;
      case 0x597a2b:
        R.sub(R.m.u16(((R.eax + 0xa) | 0) >>> 0), 0x1c52, 16); // 597a2b: cmp word ptr [eax + 0xa], 0x1c52
        if (R.cLE) { pc = 0x597a3f; continue; } // 597a31: jle 0x597a3f
        pc = 0x597a33; continue;
      case 0x597a33:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 597a33: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.1; // 597a37: fmul qword ptr [0x9689c0]
        pc = 0x597a59; continue; // 597a3d: jmp 0x597a59
      case 0x597a3f:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 597a3f: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.05; // 597a43: fmul qword ptr [0x9689b8]
        pc = 0x597a59; continue; // 597a49: jmp 0x597a59
      case 0x597a4b:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 597a4b: cmp al, 0xf
        if (R.cLE) { pc = 0x597a64; continue; } // 597a4d: jle 0x597a64
        pc = 0x597a4f; continue;
      case 0x597a4f:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 597a4f: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.95; // 597a53: fmul qword ptr [0x9689d0]
        pc = 0x597a59; continue;
      case 0x597a59:
        R.ftol(); // 597a59: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 597a5e: mov ebx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 597a60: mov dword ptr [esp + 0x14], ebx
        pc = 0x597a64; continue;
      case 0x597a64:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x82) | 0) >>> 0)) & 0xff) << 0)) | 0; // 597a64: mov al, byte ptr [ebp + 0x82]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 597a6a: test al, al
        if (!R.zf) { pc = 0x597ac5; continue; } // 597a6c: jne 0x597ac5
        pc = 0x597a6e; continue;
      case 0x597a6e:
        R.sub(R.m.u8(((R.esi + 0x20) | 0) >>> 0), 0xf, 8); // 597a6e: cmp byte ptr [esi + 0x20], 0xf
        if (R.cLE) { pc = 0x597ac5; continue; } // 597a72: jle 0x597ac5
        pc = 0x597a74; continue;
      case 0x597a74:
        R.sub(R.m.u8(((R.edi + 0x57) | 0) >>> 0), 0xf, 8); // 597a74: cmp byte ptr [edi + 0x57], 0xf
        if (R.cLE) { pc = 0x597ac5; continue; } // 597a78: jle 0x597ac5
        pc = 0x597a7a; continue;
      case 0x597a7a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 597a7a: mov ax, word ptr [ebp + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0xabe, 16); // 597a81: cmp ax, 0xabe
        if (R.cL) { pc = 0x597ab0; continue; } // 597a85: jl 0x597ab0
        pc = 0x597a87; continue;
      case 0x597a87:
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 597a87: mov ecx, dword ptr [esp + 0x48]
        R.edx = (R.m.u32(((R.ecx + 0x61) | 0) >>> 0)) | 0; // 597a8b: mov edx, dword ptr [ecx + 0x61]
        R.sub(R.m.u16(((R.edx + 0xb) | 0) >>> 0), 0x1c52, 16); // 597a8e: cmp word ptr [edx + 0xb], 0x1c52
        if (R.cL) { pc = 0x597ab0; continue; } // 597a94: jl 0x597ab0
        pc = 0x597a96; continue;
      case 0x597a96:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 597a96: fild dword ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1676, 16); // 597a9a: cmp ax, 0x1676
        if (!R.cL) { pc = 0x597aa8; continue; } // 597a9e: jge 0x597aa8
        pc = 0x597aa0; continue;
      case 0x597aa0:
        R.st[0] = R.st[0] * 1.1; // 597aa0: fmul qword ptr [0x9689c0]
        pc = 0x597aba; continue; // 597aa6: jmp 0x597aba
      case 0x597aa8:
        R.st[0] = R.st[0] * 1.125; // 597aa8: fmul qword ptr [0x96a5a8]
        pc = 0x597aba; continue; // 597aae: jmp 0x597aba
      case 0x597ab0:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 597ab0: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.05; // 597ab4: fmul qword ptr [0x9689b8]
        pc = 0x597aba; continue;
      case 0x597aba:
        R.ftol(); // 597aba: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 597abf: mov ebx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 597ac1: mov dword ptr [esp + 0x14], ebx
        pc = 0x597ac5; continue;
      case 0x597ac5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 597ac5: mov al, byte ptr [esp + 0x4c]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 597ac9: cmp al, 0xff
        if (R.cLE) { pc = 0x597708; continue; } // 597acb: jle 0x597708
        pc = 0x597ad1; continue;
      case 0x597ad1:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 597ad1: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 597ad4: dec eax
        R.sub((R.eax >>> 0), 0x5, 32); // 597ad5: cmp eax, 5
        if (!R.cBE) { pc = 0x597708; continue; } // 597ad8: ja 0x597708
        pc = 0x597ade; continue;
      case 0x597ade:
        pc = [0x597ba6, 0x597ae5, 0x597b82, 0x597bef, 0x597c4e, 0x597ca1][R.eax >>> 0]; continue; // 597ade: jmp dword ptr [eax*4 + 0x597d94]
      case 0x597ae5:
        R.push(0x0); // 597ae5: push 0
        R.push(0x0); // 597ae7: push 0
        R.push(0x1); // 597ae9: push 1
        R.push(0x1); // 597aeb: push 1
        R.push((R.ebp >>> 0)); // 597aed: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 597aee: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 597af3: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 597af6: test eax, eax
        if (!R.zf) { pc = 0x597b0d; continue; } // 597af8: jne 0x597b0d
        pc = 0x597afa; continue;
      case 0x597afa:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 597afa: mov eax, dword ptr [esp + 0x48]
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 597afe: mov ecx, dword ptr [eax + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0x1a5e, 16); // 597b01: cmp word ptr [ecx + 0xb], 0x1a5e
        if (!R.cLE) { pc = 0x597ba6; continue; } // 597b07: jg 0x597ba6
        pc = 0x597b0d; continue;
      case 0x597b0d:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 597b0d: fild dword ptr [esp + 0x14]
        R.ftol(); // 597b11: call 0x945640
        R.push(0x0); // 597b16: push 0
        R.push(0x0); // 597b18: push 0
        R.push(0x1); // 597b1a: push 1
        R.ebx = ((R.eax >>> 0)) | 0; // 597b1c: mov ebx, eax
        R.push(0x1); // 597b1e: push 1
        R.push((R.ebp >>> 0)); // 597b20: push ebp
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 597b21: mov dword ptr [esp + 0x28], ebx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 597b25: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 597b2a: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 597b2d: test eax, eax
        if (!R.zf) { pc = 0x597b4c; continue; } // 597b2f: jne 0x597b4c
        pc = 0x597b31; continue;
      case 0x597b31:
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 597b31: mov edx, dword ptr [esp + 0x48]
        R.eax = (R.m.u32(((R.edx + 0x61) | 0) >>> 0)) | 0; // 597b35: mov eax, dword ptr [edx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 597b38: test eax, eax
        if (R.zf) { pc = 0x597708; continue; } // 597b3a: je 0x597708
        pc = 0x597b40; continue;
      case 0x597b40:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x1e46, 16); // 597b40: cmp word ptr [eax + 0xb], 0x1e46
        if (!R.cL) { pc = 0x597708; continue; } // 597b46: jge 0x597708
        pc = 0x597b4c; continue;
      case 0x597b4c:
        R.sub((R.ebx >>> 0), 0x14c08, 32); // 597b4c: cmp ebx, 0x14c08
        if (R.cLE) { pc = 0x597708; continue; } // 597b52: jle 0x597708
        pc = 0x597b58; continue;
      case 0x597b58:
        R.ebx = (R.add((R.ebx >>> 0), 0xfffeb3f8, 32)) | 0; // 597b58: add ebx, 0xfffeb3f8
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 597b5e: mov dword ptr [esp + 0x4c], ebx
        R.fpush(R.m.s32(((R.esp + 0x4c) | 0) >>> 0)); // 597b62: fild dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * 0.2; // 597b66: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 85000.0; // 597b6c: fadd qword ptr [0x96a5a0]
        R.ftol(); // 597b72: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 597b77: mov ebx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 597b79: mov dword ptr [esp + 0x14], ebx
        pc = 0x59770c; continue; // 597b7d: jmp 0x59770c
      case 0x597b82:
        R.push(0x0); // 597b82: push 0
        R.push(0x0); // 597b84: push 0
        R.push(0x1); // 597b86: push 1
        R.push(0x1); // 597b88: push 1
        R.push((R.ebp >>> 0)); // 597b8a: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 597b8b: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 597b90: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 597b93: test eax, eax
        if (!R.zf) { pc = 0x597bc0; continue; } // 597b95: jne 0x597bc0
        pc = 0x597b97; continue;
      case 0x597b97:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 597b97: mov eax, dword ptr [esp + 0x48]
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 597b9b: mov ecx, dword ptr [eax + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0x1a5e, 16); // 597b9e: cmp word ptr [ecx + 0xb], 0x1a5e
        if (R.cLE) { pc = 0x597bc0; continue; } // 597ba4: jle 0x597bc0
        pc = 0x597ba6; continue;
      case 0x597ba6:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 597ba6: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.25; // 597baa: fmul qword ptr [0x968928]
        R.ftol(); // 597bb0: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 597bb5: mov ebx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 597bb7: mov dword ptr [esp + 0x14], ebx
        pc = 0x59770c; continue; // 597bbb: jmp 0x59770c
      case 0x597bc0:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 597bc0: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.95; // 597bc4: fmul qword ptr [0x9689d0]
        R.ftol(); // 597bca: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 597bcf: mov ebx, eax
        R.sub((R.ebx >>> 0), 0xd6d8, 32); // 597bd1: cmp ebx, 0xd6d8
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 597bd7: mov dword ptr [esp + 0x14], ebx
        if (R.cLE) { pc = 0x597708; continue; } // 597bdb: jle 0x597708
        pc = 0x597be1; continue;
      case 0x597be1:
        R.ebx = (0xd6d8) | 0; // 597be1: mov ebx, 0xd6d8
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 597be6: mov dword ptr [esp + 0x14], ebx
        pc = 0x59770c; continue; // 597bea: jmp 0x59770c
      case 0x597bef:
        R.push(0x0); // 597bef: push 0
        R.push(0x0); // 597bf1: push 0
        R.push(0x1); // 597bf3: push 1
        R.push(0x1); // 597bf5: push 1
        R.push((R.ebp >>> 0)); // 597bf7: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 597bf8: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 597bfd: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 597c00: test eax, eax
        if (!R.zf) { pc = 0x597c1f; continue; } // 597c02: jne 0x597c1f
        pc = 0x597c04; continue;
      case 0x597c04:
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 597c04: mov edx, dword ptr [esp + 0x48]
        R.eax = (R.m.u32(((R.edx + 0x61) | 0) >>> 0)) | 0; // 597c08: mov eax, dword ptr [edx + 0x61]
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x1a5e, 16); // 597c0b: cmp word ptr [eax + 0xb], 0x1a5e
        if (R.cLE) { pc = 0x597c1f; continue; } // 597c11: jle 0x597c1f
        pc = 0x597c13; continue;
      case 0x597c13:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 597c13: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.95; // 597c17: fmul qword ptr [0x9689d0]
        pc = 0x597c29; continue; // 597c1d: jmp 0x597c29
      case 0x597c1f:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 597c1f: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 597c23: fmul qword ptr [0x969040]
        pc = 0x597c29; continue;
      case 0x597c29:
        R.ftol(); // 597c29: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 597c2e: mov ebx, eax
        R.sub((R.ebx >>> 0), 0x927c, 32); // 597c30: cmp ebx, 0x927c
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 597c36: mov dword ptr [esp + 0x14], ebx
        if (R.cLE) { pc = 0x59770c; continue; } // 597c3a: jle 0x59770c
        pc = 0x597c40; continue;
      case 0x597c40:
        R.ebx = (0x927c) | 0; // 597c40: mov ebx, 0x927c
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 597c45: mov dword ptr [esp + 0x14], ebx
        pc = 0x59770c; continue; // 597c49: jmp 0x59770c
      case 0x597c4e:
        R.sub((R.ebx >>> 0), 0xc80, 32); // 597c4e: cmp ebx, 0xc80
        if (R.cLE) { pc = 0x597c72; continue; } // 597c54: jle 0x597c72
        pc = 0x597c56; continue;
      case 0x597c56:
        R.ebx = (R.add((R.ebx >>> 0), 0xfffff380, 32)) | 0; // 597c56: add ebx, 0xfffff380
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 597c5c: mov dword ptr [esp + 0x4c], ebx
        R.fpush(R.m.s32(((R.esp + 0x4c) | 0) >>> 0)); // 597c60: fild dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * 0.3; // 597c64: fmul qword ptr [0x968e80]
        R.st[0] = R.st[0] + 1920.0; // 597c6a: fadd qword ptr [0x96a598]
        pc = 0x597c7c; continue; // 597c70: jmp 0x597c7c
      case 0x597c72:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 597c72: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.6; // 597c76: fmul qword ptr [0x968e48]
        pc = 0x597c7c; continue;
      case 0x597c7c:
        R.ftol(); // 597c7c: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 597c81: mov ebx, eax
        R.sub((R.ebx >>> 0), 0x30d4, 32); // 597c83: cmp ebx, 0x30d4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 597c89: mov dword ptr [esp + 0x14], ebx
        if (R.cLE) { pc = 0x59770c; continue; } // 597c8d: jle 0x59770c
        pc = 0x597c93; continue;
      case 0x597c93:
        R.ebx = (0x30d4) | 0; // 597c93: mov ebx, 0x30d4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 597c98: mov dword ptr [esp + 0x14], ebx
        pc = 0x59770c; continue; // 597c9c: jmp 0x59770c
      case 0x597ca1:
        R.sub((R.ebx >>> 0), 0xc80, 32); // 597ca1: cmp ebx, 0xc80
        if (R.cLE) { pc = 0x597cc5; continue; } // 597ca7: jle 0x597cc5
        pc = 0x597ca9; continue;
      case 0x597ca9:
        R.ebx = (R.add((R.ebx >>> 0), 0xfffff380, 32)) | 0; // 597ca9: add ebx, 0xfffff380
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 597caf: mov dword ptr [esp + 0x4c], ebx
        R.fpush(R.m.s32(((R.esp + 0x4c) | 0) >>> 0)); // 597cb3: fild dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * 0.15; // 597cb7: fmul qword ptr [0x968f20]
        R.st[0] = R.st[0] + 1600.0; // 597cbd: fadd qword ptr [0x96a590]
        pc = 0x597ccf; continue; // 597cc3: jmp 0x597ccf
      case 0x597cc5:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 597cc5: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.5; // 597cc9: fmul qword ptr [0x968968]
        pc = 0x597ccf; continue;
      case 0x597ccf:
        R.ftol(); // 597ccf: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 597cd4: mov ebx, eax
        R.sub((R.ebx >>> 0), 0x203a, 32); // 597cd6: cmp ebx, 0x203a
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 597cdc: mov dword ptr [esp + 0x14], ebx
        if (R.cLE) { pc = 0x597708; continue; } // 597ce0: jle 0x597708
        pc = 0x597ce6; continue;
      case 0x597ce6:
        R.ebx = (0x203a) | 0; // 597ce6: mov ebx, 0x203a
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 597ceb: mov dword ptr [esp + 0x14], ebx
        pc = 0x59770c; continue; // 597cef: jmp 0x59770c
      case 0x597cf4:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 597cf4: cmp al, 2
        if (!R.zf) { pc = 0x597d4a; continue; } // 597cf6: jne 0x597d4a
        pc = 0x597cf8; continue;
      case 0x597cf8:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 597cf8: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 597cfc: fmul qword ptr [0x969040]
        R.ftol(); // 597d02: call 0x945640
        R.sub(R.m.u16(((R.ebp + 0x80) | 0) >>> 0), 0xabe, 16); // 597d07: cmp word ptr [ebp + 0x80], 0xabe
        R.ebx = ((R.eax >>> 0)) | 0; // 597d10: mov ebx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 597d12: mov dword ptr [esp + 0x14], ebx
        if (!R.cL) { pc = 0x597d3d; continue; } // 597d16: jge 0x597d3d
        pc = 0x597d18; continue;
      case 0x597d18:
        R.sub((R.ebx >>> 0), 0x4b0, 32); // 597d18: cmp ebx, 0x4b0
        if (R.cLE) { pc = 0x597d3d; continue; } // 597d1e: jle 0x597d3d
        pc = 0x597d20; continue;
      case 0x597d20:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 597d20: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] - 1200.0; // 597d24: fsub dword ptr [0x96a588]
        R.st[0] = R.st[0] * 0.2; // 597d2a: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 1200.0; // 597d30: fadd qword ptr [0x96a580]
        R.ftol(); // 597d36: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 597d3b: mov ebx, eax
        pc = 0x597d3d; continue;
      case 0x597d3d:
        R.sub((R.ebx >>> 0), 0x96, 32); // 597d3d: cmp ebx, 0x96
        if (!R.cL) { pc = 0x597d4a; continue; } // 597d43: jge 0x597d4a
        pc = 0x597d45; continue;
      case 0x597d45:
        R.ebx = (0x96) | 0; // 597d45: mov ebx, 0x96
        pc = 0x597d4a; continue;
      case 0x597d4a:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 597d4a: mov ecx, dword ptr [esp + 0x2c]
        R.edi = (R.pop()) | 0; // 597d4e: pop edi
        R.ebp = (R.pop()) | 0; // 597d4f: pop ebp
        R.eax = (((R.ecx + 0x64) | 0)) | 0; // 597d50: lea eax, [ecx + 0x64]
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 597d53: cmp ebx, eax
        if (!R.cL) { pc = 0x597d59; continue; } // 597d55: jge 0x597d59
        pc = 0x597d57; continue;
      case 0x597d57:
        R.ebx = ((R.eax >>> 0)) | 0; // 597d57: mov ebx, eax
        pc = 0x597d59; continue;
      case 0x597d59:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 597d59: mov eax, dword ptr [esp + 0x10]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 597d5d: cmp ecx, eax
        if (R.cLE) { pc = 0x597d6b; continue; } // 597d5f: jle 0x597d6b
        pc = 0x597d61; continue;
      case 0x597d61:
        R.esi = (R.pop()) | 0; // 597d61: pop esi
        R.eax = ((R.ecx >>> 0)) | 0; // 597d62: mov eax, ecx
        R.ebx = (R.pop()) | 0; // 597d64: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x34, 32)) | 0; // 597d65: add esp, 0x34
        return R.ret(2); // 597d68: ret 8
      case 0x597d6b:
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 597d6b: cmp ebx, eax
        if (!R.cL) { pc = 0x597d71; continue; } // 597d6d: jge 0x597d71
        pc = 0x597d6f; continue;
      case 0x597d6f:
        R.eax = ((R.ebx >>> 0)) | 0; // 597d6f: mov eax, ebx
        pc = 0x597d71; continue;
      case 0x597d71:
        R.esi = (R.pop()) | 0; // 597d71: pop esi
        R.ebx = (R.pop()) | 0; // 597d72: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x34, 32)) | 0; // 597d73: add esp, 0x34
        return R.ret(2); // 597d76: ret 8
      default: throw new Error(`f_5968d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
