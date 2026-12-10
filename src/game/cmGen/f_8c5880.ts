// 0x8c5880 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 53d740=2, 549ef0=2tc, 54c5b0=2tc, 54cfb0=0t, 68d080=0t, 68d1b0=0t, 8c18c0=0t, 8c3eb0=0t, 8c6220=3tc, 8c63a0=1tc, 8c6bc0=1tc, 8c7330=0t, 8caee0=0t, 8cbbe0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c5880(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c5880;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c5880:
        R.eax = (0) | 0; // 8c5880: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8c5886: push -1
        R.push(0x963ce0); // 8c5888: push 0x963ce0
        R.push((R.eax >>> 0)); // 8c588d: push eax
        /* fs */ // 8c588e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x28, 32)) | 0; // 8c5895: sub esp, 0x28
        R.push((R.ebx >>> 0)); // 8c5898: push ebx
        R.push((R.ebp >>> 0)); // 8c5899: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 8c589a: mov ebp, dword ptr [esp + 0x40]
        R.push((R.esi >>> 0)); // 8c589e: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8c589f: mov esi, ecx
        R.push((R.edi >>> 0)); // 8c58a1: push edi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x84f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c58a2: mov ax, word ptr [esi + 0x84f]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 8c58a9: test ax, ax
        if (!R.zf) { pc = 0x8c58c9; continue; } // 8c58ac: jne 0x8c58c9
        pc = 0x8c58ae; continue;
      case 0x8c58ae:
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 8c58ae: lea eax, [esp + 0x20]
        R.push((R.ebp >>> 0)); // 8c58b2: push ebp
        R.push((R.eax >>> 0)); // 8c58b3: push eax
        R.ecx = (((R.esi + 0x84d) | 0)) | 0; // 8c58b4: lea ecx, [esi + 0x84d]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8c58ba: call 0x417c10
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c58bf: mov cl, byte ptr [esp + 0x4c]
        R.m.w8(((R.esi + 0x855) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c58c3: mov byte ptr [esi + 0x855], cl
        pc = 0x8c58c9; continue;
      case 0x8c58c9:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c58c9: mov eax, dword ptr [ebp]
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8c58cc: mov edx, dword ptr [ebp + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8c58cf: mov dword ptr [esp + 0x10], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c58d3: mov cx, word ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x84f) | 0) >>> 0), 16); // 8c58d8: cmp cx, word ptr [esi + 0x84f]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 8c58df: mov dword ptr [esp + 0x14], edx
        if (!R.zf) { pc = 0x8c5cd5; continue; } // 8c58e3: jne 0x8c5cd5
        pc = 0x8c58e9; continue;
      case 0x8c58e9:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x84d) | 0) >>> 0), 16); // 8c58e9: cmp ax, word ptr [esi + 0x84d]
        if (!R.zf) { pc = 0x8c5cd5; continue; } // 8c58f0: jne 0x8c5cd5
        pc = 0x8c58f6; continue;
      case 0x8c58f6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c58f6: mov al, byte ptr [esp + 0x4c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x855) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c58fa: mov cl, byte ptr [esi + 0x855]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 8c5900: cmp cl, al
        if (!R.zf) { pc = 0x8c5cd5; continue; } // 8c5902: jne 0x8c5cd5
        pc = 0x8c5908; continue;
      case 0x8c5908:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c5908: test al, al
        if (!R.zf) { pc = 0x8c5914; continue; } // 8c590a: jne 0x8c5914
        pc = 0x8c590c; continue;
      case 0x8c590c:
        R.push((R.ebp >>> 0)); // 8c590c: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 8c590d: mov ecx, esi
        R.call(0x8c6bc0, { n: 1, thisEcx: true, calleeClean: true }); // 8c590f: call 0x8c6bc0
        pc = 0x8c5914; continue;
      case 0x8c5914:
        R.eax = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 8c5914: movsx eax, word ptr [ebp]
        R.edx = R.eax < 0 ? -1 : 0; // 8c5918: cdq 
        R.ecx = (0x7) | 0; // 8c5919: mov ecx, 7
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 8c591e: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 8c5920: test edx, edx
        if (!R.zf) { pc = 0x8c598c; continue; } // 8c5922: jne 0x8c598c
        pc = 0x8c5924; continue;
      case 0x8c5924:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c5924: mov eax, dword ptr [esi + 4]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8c5927: xor ebx, ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c5929: test eax, eax
        if (R.cLE) { pc = 0x8c598c; continue; } // 8c592b: jle 0x8c598c
        pc = 0x8c592d; continue;
      case 0x8c592d:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c592d: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.edx + R.ebx * 4) | 0) >>> 0)) | 0; // 8c592f: mov eax, dword ptr [edx + ebx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c5932: test eax, eax
        if (R.zf) { pc = 0x8c5984; continue; } // 8c5934: je 0x8c5984
        pc = 0x8c5936; continue;
      case 0x8c5936:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c5936: mov edx, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8c5939: mov ecx, dword ptr [ebp + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 8c593c: mov dword ptr [esp + 0x10], edx
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c5940: mov di, word ptr [esp + 0x12]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 8c5945: mov dword ptr [esp + 0x14], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c5949: mov cx, word ptr [eax + 0x14]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 8c594d: cmp di, cx
        if (!R.cBE) { pc = 0x8c5961; continue; } // 8c5950: ja 0x8c5961
        pc = 0x8c5952; continue;
      case 0x8c5952:
        if (R.cf) { pc = 0x8c5984; continue; } // 8c5952: jb 0x8c5984
        pc = 0x8c5954; continue;
      case 0x8c5954:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8c5954: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x12) | 0) >>> 0), 16); // 8c5956: cmp dx, word ptr [eax + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 8c595a: setg cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8c595d: test ecx, ecx
        if (R.zf) { pc = 0x8c5984; continue; } // 8c595f: je 0x8c5984
        pc = 0x8c5961; continue;
      case 0x8c5961:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c5961: mov cl, byte ptr [eax + 0x2c]
        R.sub(((R.ecx >>> 0) & 0xff), 0x13, 8); // 8c5964: cmp cl, 0x13
        if (R.zf) { pc = 0x8c5984; continue; } // 8c5967: je 0x8c5984
        pc = 0x8c5969; continue;
      case 0x8c5969:
        R.sub(((R.ecx >>> 0) & 0xff), 0x7, 8); // 8c5969: cmp cl, 7
        if (R.zf) { pc = 0x8c5984; continue; } // 8c596c: je 0x8c5984
        pc = 0x8c596e; continue;
      case 0x8c596e:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 8c596e: cmp cl, 8
        if (R.zf) { pc = 0x8c5984; continue; } // 8c5971: je 0x8c5984
        pc = 0x8c5973; continue;
      case 0x8c5973:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 8c5973: cmp cl, 0xa
        if (R.zf) { pc = 0x8c5984; continue; } // 8c5976: je 0x8c5984
        pc = 0x8c5978; continue;
      case 0x8c5978:
        R.push(0x0); // 8c5978: push 0
        R.push(0x1); // 8c597a: push 1
        R.push((R.eax >>> 0)); // 8c597c: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 8c597d: mov ecx, esi
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c597f: call 0x8c6220
        pc = 0x8c5984; continue;
      case 0x8c5984:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c5984: mov eax, dword ptr [esi + 4]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 8c5987: inc ebx
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 8c5988: cmp ebx, eax
        if (R.cL) { pc = 0x8c592d; continue; } // 8c598a: jl 0x8c592d
        pc = 0x8c598c; continue;
      case 0x8c598c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x855) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c598c: mov dl, byte ptr [esi + 0x855]
        R.ecx = ((R.esi >>> 0)) | 0; // 8c5992: mov ecx, esi
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8c5994: inc dl
        R.m.w8(((R.esi + 0x855) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8c5996: mov byte ptr [esi + 0x855], dl
        R.call(0x8c18c0, { n: 0, thisEcx: true, calleeClean: false }); // 8c599c: call 0x8c18c0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c59a1: mov bl, byte ptr [esp + 0x4c]
        R.eax = (((R.m.u8(((R.esi + 0x84c) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c59a5: movsx eax, byte ptr [esi + 0x84c]
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c59ac: movsx edi, bl
        R.edx = (((R.edi + R.eax * 2) | 0)) | 0; // 8c59af: lea edx, [edi + eax*2]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8c59b2: add eax, edx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 8c59b4: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c59bb: sub ecx, eax
        R.edx = (R.m.u32(((R.esi + R.ecx * 2 + 0x1a) | 0) >>> 0)) | 0; // 8c59bd: mov edx, dword ptr [esi + ecx*2 + 0x1a]
        R.eax = (((R.esi + R.ecx * 2 + 0x18) | 0)) | 0; // 8c59c1: lea eax, [esi + ecx*2 + 0x18]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8c59c5: mov dword ptr [eax + 0xa], edx
        R.eax = (((R.m.u8(((R.esi + 0x84c) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c59c8: movsx eax, byte ptr [esi + 0x84c]
        R.ecx = (((R.edi + R.eax * 2) | 0)) | 0; // 8c59cf: lea ecx, [edi + eax*2]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c59d2: add eax, ecx
        R.edx = (((R.eax * 8) | 0)) | 0; // 8c59d4: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c59db: sub edx, eax
        R.ecx = (((R.esi + R.edx * 2 + 0x18) | 0)) | 0; // 8c59dd: lea ecx, [esi + edx*2 + 0x18]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c59e1: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c59e6: test eax, eax
        if (R.zf) { pc = 0x8c5a5a; continue; } // 8c59e8: je 0x8c5a5a
        pc = 0x8c59ea; continue;
      case 0x8c59ea:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c59ea: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c59ec: mov ecx, dword ptr [esi + 4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8c59ef: cmp eax, ecx
        if (!R.cL) { pc = 0x8c5a34; continue; } // 8c59f1: jge 0x8c5a34
        pc = 0x8c59f3; continue;
      case 0x8c59f3:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c59f3: test eax, eax
        if (R.cL) { pc = 0x8c5a34; continue; } // 8c59f5: jl 0x8c5a34
        pc = 0x8c59f7; continue;
      case 0x8c59f7:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c59f7: mov ecx, dword ptr [esi]
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 8c59f9: lea ecx, [ecx + eax*4]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8c59fc: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c59fe: test eax, eax
        if (R.zf) { pc = 0x8c5a34; continue; } // 8c5a00: je 0x8c5a34
        pc = 0x8c5a02; continue;
      case 0x8c5a02:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c5a02: mov edx, dword ptr [ebp]
        R.ebx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8c5a05: mov ebx, dword ptr [ebp + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 8c5a08: mov dword ptr [esp + 0x10], edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 8c5a0c: mov dword ptr [esp + 0x14], ebx
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c5a10: mov bx, word ptr [esp + 0x12]
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x14) | 0) >>> 0), 16); // 8c5a15: cmp bx, word ptr [eax + 0x14]
        if (!R.zf) { pc = 0x8c5a34; continue; } // 8c5a19: jne 0x8c5a34
        pc = 0x8c5a1b; continue;
      case 0x8c5a1b:
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x12) | 0) >>> 0), 16); // 8c5a1b: cmp dx, word ptr [eax + 0x12]
        if (!R.zf) { pc = 0x8c5a34; continue; } // 8c5a1f: jne 0x8c5a34
        pc = 0x8c5a21; continue;
      case 0x8c5a21:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c5a21: mov dl, byte ptr [esp + 0x4c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c5a25: mov bl, byte ptr [eax + 0x1a]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 8c5a28: cmp bl, dl
        if (!R.zf) { pc = 0x8c5a34; continue; } // 8c5a2a: jne 0x8c5a34
        pc = 0x8c5a2c; continue;
      case 0x8c5a2c:
        R.push((R.ecx >>> 0)); // 8c5a2c: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 8c5a2d: mov ecx, esi
        R.call(0x8c63a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c5a2f: call 0x8c63a0
        pc = 0x8c5a34; continue;
      case 0x8c5a34:
        R.eax = (((R.m.u8(((R.esi + 0x84c) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c5a34: movsx eax, byte ptr [esi + 0x84c]
        R.ecx = (((R.edi + R.eax * 2) | 0)) | 0; // 8c5a3b: lea ecx, [edi + eax*2]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c5a3e: add eax, ecx
        R.edx = (((R.eax * 8) | 0)) | 0; // 8c5a40: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c5a47: sub edx, eax
        R.ecx = (((R.esi + R.edx * 2 + 0x18) | 0)) | 0; // 8c5a49: lea ecx, [esi + edx*2 + 0x18]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c5a4d: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c5a52: test eax, eax
        if (!R.zf) { pc = 0x8c59ea; continue; } // 8c5a54: jne 0x8c59ea
        pc = 0x8c5a56; continue;
      case 0x8c5a56:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c5a56: mov bl, byte ptr [esp + 0x4c]
        pc = 0x8c5a5a; continue;
      case 0x8c5a5a:
        R.eax = (((R.m.u8(((R.esi + 0x84c) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c5a5a: movsx eax, byte ptr [esi + 0x84c]
        R.ecx = (((R.edi + R.eax * 2) | 0)) | 0; // 8c5a61: lea ecx, [edi + eax*2]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c5a64: add eax, ecx
        R.edx = (((R.eax * 8) | 0)) | 0; // 8c5a66: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c5a6d: sub edx, eax
        R.ecx = (((R.esi + R.edx * 2 + 0x18) | 0)) | 0; // 8c5a6f: lea ecx, [esi + edx*2 + 0x18]
        R.call(0x68d080, { n: 0, thisEcx: true, calleeClean: false }); // 8c5a73: call 0x68d080
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 8c5a78: cmp bl, 2
        if (!R.zf) { pc = 0x8c5b4e; continue; } // 8c5a7b: jne 0x8c5b4e
        pc = 0x8c5a81; continue;
      case 0x8c5a81:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 8c5a81: lea eax, [esp + 0x28]
        R.edi = (((R.esi + 0x84d) | 0)) | 0; // 8c5a85: lea edi, [esi + 0x84d]
        R.push(0x1); // 8c5a8b: push 1
        R.push((R.eax >>> 0)); // 8c5a8d: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 8c5a8e: mov ecx, edi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 8c5a90: call 0x54c5b0
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8c5a95: lea ecx, [esp + 0x30]
        R.push((R.eax >>> 0)); // 8c5a99: push eax
        R.push((R.ecx >>> 0)); // 8c5a9a: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 8c5a9b: mov ecx, edi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8c5a9d: call 0x417c10
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x84c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c5aa2: mov cl, byte ptr [esi + 0x84c]
        R.m.w8(((R.esi + 0x855) | 0) >>> 0, 0x0); // 8c5aa8: mov byte ptr [esi + 0x855], 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8c5aaf: inc cl
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8c5ab1: mov al, cl
        R.m.w8(((R.esi + 0x84c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c5ab3: mov byte ptr [esi + 0x84c], cl
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 8c5ab9: cmp al, 0x32
        if (R.cL) { pc = 0x8c5ac4; continue; } // 8c5abb: jl 0x8c5ac4
        pc = 0x8c5abd; continue;
      case 0x8c5abd:
        R.m.w8(((R.esi + 0x84c) | 0) >>> 0, 0x0); // 8c5abd: mov byte ptr [esi + 0x84c], 0
        pc = 0x8c5ac4; continue;
      case 0x8c5ac4:
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 8c5ac4: lea edx, [esp + 0x30]
        R.push(0x1); // 8c5ac8: push 1
        R.push((R.edx >>> 0)); // 8c5aca: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c5acb: mov ecx, ebp
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 8c5acd: call 0x54c5b0
        R.edi = ((R.eax >>> 0)) | 0; // 8c5ad2: mov edi, eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c5ad4: mov ecx, ebp
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x0); // 8c5ad6: mov dword ptr [esp + 0x40], 0
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 8c5ade: call 0x54cfb0
        R.ecx = ((R.edi >>> 0)) | 0; // 8c5ae3: mov ecx, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8c5ae5: mov bl, al
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 8c5ae7: call 0x54cfb0
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 8c5aec: cmp bl, al
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0xffffffff); // 8c5aee: mov dword ptr [esp + 0x40], 0xffffffff
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8c5af6: setne al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c5af9: test al, al
        if (R.zf) { pc = 0x8c5b04; continue; } // 8c5afb: je 0x8c5b04
        pc = 0x8c5afd; continue;
      case 0x8c5afd:
        R.ecx = ((R.esi >>> 0)) | 0; // 8c5afd: mov ecx, esi
        R.call(0x8caee0, { n: 0, thisEcx: true, calleeClean: false }); // 8c5aff: call 0x8caee0
        pc = 0x8c5b04; continue;
      case 0x8c5b04:
        R.sub(R.m.u16(((R.ebp) | 0) >>> 0), 0x0, 16); // 8c5b04: cmp word ptr [ebp], 0
        if (!R.zf) { pc = 0x8c5b19; continue; } // 8c5b09: jne 0x8c5b19
        pc = 0x8c5b0b; continue;
      case 0x8c5b0b:
        R.ecx = ((R.esi >>> 0)) | 0; // 8c5b0b: mov ecx, esi
        R.call(0x8c3eb0, { n: 0, thisEcx: true, calleeClean: false }); // 8c5b0d: call 0x8c3eb0
        R.ecx = ((R.esi >>> 0)) | 0; // 8c5b12: mov ecx, esi
        R.call(0x8c7330, { n: 0, thisEcx: true, calleeClean: false }); // 8c5b14: call 0x8c7330
        pc = 0x8c5b19; continue;
      case 0x8c5b19:
        R.edi = (((R.esi + 0x8ac) | 0)) | 0; // 8c5b19: lea edi, [esi + 0x8ac]
        R.ebx = (0x1c) | 0; // 8c5b1f: mov ebx, 0x1c
        pc = 0x8c5b24; continue;
      case 0x8c5b24:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c5b24: mov ecx, dword ptr [edi]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8c5b26: test ecx, ecx
        if (R.zf) { pc = 0x8c5b2f; continue; } // 8c5b28: je 0x8c5b2f
        pc = 0x8c5b2a; continue;
      case 0x8c5b2a:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8c5b2a: mov eax, dword ptr [ecx]
        R.push((R.ebp >>> 0)); // 8c5b2c: push ebp
        R.callInd(R.m.u32(((R.eax) | 0) >>> 0)); // 8c5b2d: call dword ptr [eax]
        pc = 0x8c5b2f; continue;
      case 0x8c5b2f:
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 8c5b2f: add edi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 8c5b32: dec ebx
        if (!R.zf) { pc = 0x8c5b24; continue; } // 8c5b33: jne 0x8c5b24
        pc = 0x8c5b35; continue;
      case 0x8c5b35:
        R.eax = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 8c5b35: movsx eax, word ptr [ebp]
        R.edx = R.eax < 0 ? -1 : 0; // 8c5b39: cdq 
        R.ecx = (0x7) | 0; // 8c5b3a: mov ecx, 7
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 8c5b3f: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 8c5b41: test edx, edx
        if (!R.zf) { pc = 0x8c5b59; continue; } // 8c5b43: jne 0x8c5b59
        pc = 0x8c5b45; continue;
      case 0x8c5b45:
        R.ecx = ((R.esi >>> 0)) | 0; // 8c5b45: mov ecx, esi
        R.call(0x8c7330, { n: 0, thisEcx: true, calleeClean: false }); // 8c5b47: call 0x8c7330
        pc = 0x8c5b59; continue; // 8c5b4c: jmp 0x8c5b59
      case 0x8c5b4e:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8c5b4e: test bl, bl
        if (!R.zf) { pc = 0x8c5b59; continue; } // 8c5b50: jne 0x8c5b59
        pc = 0x8c5b52; continue;
      case 0x8c5b52:
        R.ecx = ((R.esi >>> 0)) | 0; // 8c5b52: mov ecx, esi
        R.call(0x8cbbe0, { n: 0, thisEcx: true, calleeClean: false }); // 8c5b54: call 0x8cbbe0
        pc = 0x8c5b59; continue;
      case 0x8c5b59:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c5b59: mov ax, word ptr [ebp]
        R.sub(((R.eax >>> 0) & 0xffff), 0x64, 16); // 8c5b5d: cmp ax, 0x64
        if (!R.zf) { pc = 0x8c5cd5; continue; } // 8c5b61: jne 0x8c5cd5
        pc = 0x8c5b67; continue;
      case 0x8c5b67:
        R.sub(R.m.u8(((R.esp + 0x4c) | 0) >>> 0), 0x2, 8); // 8c5b67: cmp byte ptr [esp + 0x4c], 2
        if (!R.zf) { pc = 0x8c5cd5; continue; } // 8c5b6c: jne 0x8c5cd5
        pc = 0x8c5b72; continue;
      case 0x8c5b72:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c5b72: mov ax, word ptr [ebp + 2]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8c5b76: lea ecx, [esp + 0x18]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffb, 32)) | 0; // 8c5b7a: add eax, -5
        R.push((R.eax >>> 0)); // 8c5b7d: push eax
        R.push(0x64); // 8c5b7e: push 0x64
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 8c5b80: call 0x549ef0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c5b85: mov ax, word ptr [ebp + 2]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8c5b89: lea ecx, [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 8c5b8d: add eax, -2
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x1); // 8c5b90: mov dword ptr [esp + 0x40], 1
        R.push((R.eax >>> 0)); // 8c5b98: push eax
        R.push(0x64); // 8c5b99: push 0x64
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 8c5b9b: call 0x549ef0
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c5ba0: mov bp, word ptr [ebp + 2]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8c5ba4: lea ecx, [esp + 0x20]
        R.ebp = (R.add((R.ebp >>> 0), 0xfffffff6, 32)) | 0; // 8c5ba8: add ebp, -0xa
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, 0x2); // 8c5bab: mov byte ptr [esp + 0x40], 2
        R.push((R.ebp >>> 0)); // 8c5bb0: push ebp
        R.push(0x64); // 8c5bb1: push 0x64
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 8c5bb3: call 0x549ef0
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8c5bb8: mov eax, dword ptr [0xae2364]
        R.esi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c5bbd: mov esi, dword ptr [0xae23bc]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8c5bc3: xor edi, edi
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, 0x3); // 8c5bc5: mov byte ptr [esp + 0x40], 3
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c5bca: test eax, eax
        if (R.cLE) { pc = 0x8c5cd5; continue; } // 8c5bcc: jle 0x8c5cd5
        pc = 0x8c5bd2; continue;
      case 0x8c5bd2:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c5bd2: mov ax, word ptr [esi + 0x40]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c5bd6: mov cx, word ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 8c5bdb: cmp cx, ax
        if (!R.cBE) { pc = 0x8c5bfc; continue; } // 8c5bde: ja 0x8c5bfc
        pc = 0x8c5be0; continue;
      case 0x8c5be0:
        if (R.cf) { pc = 0x8c5cc4; continue; } // 8c5be0: jb 0x8c5cc4
        pc = 0x8c5be6; continue;
      case 0x8c5be6:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c5be6: mov dx, word ptr [esp + 0x10]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c5beb: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 8c5bed: cmp dx, word ptr [esi + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 8c5bf1: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c5bf4: test eax, eax
        if (R.zf) { pc = 0x8c5cc4; continue; } // 8c5bf6: je 0x8c5cc4
        pc = 0x8c5bfc; continue;
      case 0x8c5bfc:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8c5bfc: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c5bff: test eax, eax
        if (R.zf) { pc = 0x8c5cc4; continue; } // 8c5c01: je 0x8c5cc4
        pc = 0x8c5c07; continue;
      case 0x8c5c07:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 8c5c07: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c5c0a: test eax, eax
        if (R.zf) { pc = 0x8c5cc4; continue; } // 8c5c0c: je 0x8c5cc4
        pc = 0x8c5c12; continue;
      case 0x8c5c12:
        R.ecx = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 8c5c12: mov ecx, dword ptr [eax + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8c5c15: test ecx, ecx
        if (R.zf) { pc = 0x8c5cc4; continue; } // 8c5c17: je 0x8c5cc4
        pc = 0x8c5c1d; continue;
      case 0x8c5c1d:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8c5c1d: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 8c5c1f: mov edx, dword ptr [0x9cfa10]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8c5c25: cmp ecx, edx
        if (!R.zf) { pc = 0x8c5cc4; continue; } // 8c5c27: jne 0x8c5cc4
        pc = 0x8c5c2d; continue;
      case 0x8c5c2d:
        R.push((R.eax >>> 0)); // 8c5c2d: push eax
        R.push((R.esi >>> 0)); // 8c5c2e: push esi
        R.call(0x53d740, { n: 2, thisEcx: false, calleeClean: false }); // 8c5c2f: call 0x53d740
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c5c34: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c5c37: test eax, eax
        if (!R.zf) { pc = 0x8c5cc4; continue; } // 8c5c39: jne 0x8c5cc4
        pc = 0x8c5c3f; continue;
      case 0x8c5c3f:
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8c5c3f: mov edx, dword ptr [esi + 0x39]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 8c5c42: mov eax, dword ptr [edx + 0x53]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c5c45: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 8c5c47: mov eax, dword ptr [0x9cf488]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 8c5c4c: cmp edx, eax
        if (R.zf) { pc = 0x8c5cbb; continue; } // 8c5c4e: je 0x8c5cbb
        pc = 0x8c5c50; continue;
      case 0x8c5c50:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf434) | 0) >>> 0), 32); // 8c5c50: cmp edx, dword ptr [0x9cf434]
        if (R.zf) { pc = 0x8c5cbb; continue; } // 8c5c56: je 0x8c5cbb
        pc = 0x8c5c58; continue;
      case 0x8c5c58:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c5c58: mov ax, word ptr [esi + 0x40]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c5c5c: mov cx, word ptr [esp + 0x1a]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 8c5c61: cmp cx, ax
        if (!R.cBE) { pc = 0x8c5c7a; continue; } // 8c5c64: ja 0x8c5c7a
        pc = 0x8c5c66; continue;
      case 0x8c5c66:
        if (R.cf) { pc = 0x8c5c92; continue; } // 8c5c66: jb 0x8c5c92
        pc = 0x8c5c68; continue;
      case 0x8c5c68:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c5c68: mov bx, word ptr [esp + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8c5c6d: xor ecx, ecx
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 8c5c6f: cmp bx, word ptr [esi + 0x3e]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 8c5c73: setg cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8c5c76: test ecx, ecx
        if (R.zf) { pc = 0x8c5c92; continue; } // 8c5c78: je 0x8c5c92
        pc = 0x8c5c7a; continue;
      case 0x8c5c7a:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf360) | 0) >>> 0), 32); // 8c5c7a: cmp edx, dword ptr [0x9cf360]
        if (R.zf) { pc = 0x8c5c92; continue; } // 8c5c80: je 0x8c5c92
        pc = 0x8c5c82; continue;
      case 0x8c5c82:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf2fc) | 0) >>> 0), 32); // 8c5c82: cmp edx, dword ptr [0x9cf2fc]
        if (R.zf) { pc = 0x8c5c92; continue; } // 8c5c88: je 0x8c5c92
        pc = 0x8c5c8a; continue;
      case 0x8c5c8a:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf448) | 0) >>> 0), 32); // 8c5c8a: cmp edx, dword ptr [0x9cf448]
        if (!R.zf) { pc = 0x8c5cbb; continue; } // 8c5c90: jne 0x8c5cbb
        pc = 0x8c5c92; continue;
      case 0x8c5c92:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c5c92: mov cx, word ptr [esp + 0x22]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 8c5c97: cmp cx, ax
        if (!R.cBE) { pc = 0x8c5cb0; continue; } // 8c5c9a: ja 0x8c5cb0
        pc = 0x8c5c9c; continue;
      case 0x8c5c9c:
        if (R.cf) { pc = 0x8c5cc4; continue; } // 8c5c9c: jb 0x8c5cc4
        pc = 0x8c5c9e; continue;
      case 0x8c5c9e:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c5c9e: mov cx, word ptr [esp + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c5ca3: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 8c5ca5: cmp cx, word ptr [esi + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 8c5ca9: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c5cac: test eax, eax
        if (R.zf) { pc = 0x8c5cc4; continue; } // 8c5cae: je 0x8c5cc4
        pc = 0x8c5cb0; continue;
      case 0x8c5cb0:
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8c5cb0: mov edx, dword ptr [esi + 0x39]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 8c5cb3: mov eax, dword ptr [edx + 0x53]
        R.m.w32(((R.esi + 0x1e) | 0) >>> 0, (R.eax >>> 0)); // 8c5cb6: mov dword ptr [esi + 0x1e], eax
        pc = 0x8c5cc4; continue; // 8c5cb9: jmp 0x8c5cc4
      case 0x8c5cbb:
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8c5cbb: mov ecx, dword ptr [esi + 0x39]
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 8c5cbe: mov edx, dword ptr [ecx + 0x53]
        R.m.w32(((R.esi + 0x1e) | 0) >>> 0, (R.edx >>> 0)); // 8c5cc1: mov dword ptr [esi + 0x1e], edx
        pc = 0x8c5cc4; continue;
      case 0x8c5cc4:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8c5cc4: mov eax, dword ptr [0xae2364]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 8c5cc9: inc edi
        R.esi = (R.add((R.esi >>> 0), 0x6e, 32)) | 0; // 8c5cca: add esi, 0x6e
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 8c5ccd: cmp edi, eax
        if (R.cL) { pc = 0x8c5bd2; continue; } // 8c5ccf: jl 0x8c5bd2
        pc = 0x8c5cd5; continue;
      case 0x8c5cd5:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8c5cd5: mov ecx, dword ptr [esp + 0x38]
        R.edi = (R.pop()) | 0; // 8c5cd9: pop edi
        R.esi = (R.pop()) | 0; // 8c5cda: pop esi
        R.ebp = (R.pop()) | 0; // 8c5cdb: pop ebp
        R.ebx = (R.pop()) | 0; // 8c5cdc: pop ebx
        /* fs */ // 8c5cdd: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x34, 32)) | 0; // 8c5ce4: add esp, 0x34
        return R.ret(2); // 8c5ce7: ret 8
      default: throw new Error(`f_8c5880: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
