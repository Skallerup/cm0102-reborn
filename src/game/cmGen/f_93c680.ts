// 0x93c680 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 933b20=2, 933da0=11, 933e50=7, 933fa0=6, 9340a0=1, 9340d0=5, 9341e0=5, 934220=5, 934260=6, 9342c0=14, 934440=0, 9345e0=0, 9347a0=0, 934ab0=3, 934ae0=0, 93d780=4, 9443a0=4, 9445d0=8
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_93c680(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x93c680;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x93c680:
        R.esp = (R.sub((R.esp >>> 0), 0x70, 32)) | 0; // 93c680: sub esp, 0x70
        R.push((R.ebx >>> 0)); // 93c683: push ebx
        R.push((R.ebp >>> 0)); // 93c684: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 93c685: mov ebp, dword ptr [esp + 0x80]
        R.push((R.esi >>> 0)); // 93c68c: push esi
        R.push((R.edi >>> 0)); // 93c68d: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 93c68e: xor edi, edi
        R.eax = (R.m.u32(((R.ebp + 0x28) | 0) >>> 0)) | 0; // 93c690: mov eax, dword ptr [ebp + 0x28]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.edi >>> 0)); // 93c693: mov dword ptr [esp + 0x54], edi
        R.ecx = (((R.m.u16(((R.ebp + 0x29c) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c697: movsx ecx, word ptr [ebp + 0x29c]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 93c69e: mov dword ptr [esp + 0x2c], eax
        R.eax = (0x51eb851f) | 0; // 93c6a2: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 93c6a7: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 93c6a9: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 93c6ac: mov ecx, edx
        R.eax = (0x66666667) | 0; // 93c6ae: mov eax, 0x66666667
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 93c6b3: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 93c6b6: add edx, ecx
        R.ecx = ((R.edx >>> 0)) | 0; // 93c6b8: mov ecx, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 93c6ba: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 93c6bc: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 93c6bf: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 93c6c1: shr eax, 0x1f
        R.edx = (((R.edx + R.eax + 0x1) | 0)) | 0; // 93c6c4: lea edx, [edx + eax + 1]
        R.eax = (((R.ecx + R.ecx * 2 + 0x1) | 0)) | 0; // 93c6c8: lea eax, [ecx + ecx*2 + 1]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.edx >>> 0)); // 93c6cc: mov dword ptr [esp + 0x74], edx
        R.m.w32(((R.esp + 0x78) | 0) >>> 0, (R.eax >>> 0)); // 93c6d0: mov dword ptr [esp + 0x78], eax
        R.edx = (((R.m.u16(((R.ebp + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c6d4: movsx edx, word ptr [ebp + 4]
        R.eax = (R.m.u32(((R.ebp + 0xa) | 0) >>> 0)) | 0; // 93c6d8: mov eax, dword ptr [ebp + 0xa]
        R.ecx = (R.m.u32(((R.ebp + 0x3c) | 0) >>> 0)) | 0; // 93c6db: mov ecx, dword ptr [ebp + 0x3c]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ecx >>> 0)); // 93c6de: mov dword ptr [esp + 0x4c], ecx
        R.eax = (((R.m.u16(((R.eax + R.edx * 2 + -0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c6e2: movsx eax, word ptr [eax + edx*2 - 2]
        R.edx = (R.m.u32(((R.ebp + 0x444) | 0) >>> 0)) | 0; // 93c6e7: mov edx, dword ptr [ebp + 0x444]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 93c6ed: mov dword ptr [esp + 0x24], eax
        R.esi = (((R.eax + R.eax + 0x12) | 0)) | 0; // 93c6f1: lea esi, [eax + eax + 0x12]
        R.m.w16(((R.ebp + 0x3fc) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93c6f5: mov word ptr [ebp + 0x3fc], di
        R.m.w16(((R.ebp + 0x3fa) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93c6fc: mov word ptr [ebp + 0x3fa], di
        R.m.w16(((R.ebp + 0x3f8) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93c703: mov word ptr [ebp + 0x3f8], di
        R.ecx = (((R.esi * 8) | 0)) | 0; // 93c70a: lea ecx, [esi*8]
        R.m.w16(((R.ebp + 0x43e) | 0) >>> 0, 0x1); // 93c711: mov word ptr [ebp + 0x43e], 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 93c71a: sub ecx, esi
        R.m.w16(((R.ebp + 0x440) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93c71c: mov word ptr [ebp + 0x440], di
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 93c723: shl ecx, 1
        R.push((R.ecx >>> 0)); // 93c725: push ecx
        R.push((R.edx >>> 0)); // 93c726: push edx
        R.call(0x9443a0, { n: 0, thisEcx: false, calleeClean: false }); // 93c727: call 0x9443a0
        R.ecx = (R.m.u32(((R.ebp + 0x444) | 0) >>> 0)) | 0; // 93c72c: mov ecx, dword ptr [ebp + 0x444]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 93c732: mov dword ptr [esp + 0x48], eax
        R.eax = (((R.esi * 4) | 0)) | 0; // 93c736: lea eax, [esi*4]
        R.push((R.eax >>> 0)); // 93c73d: push eax
        R.push((R.ecx >>> 0)); // 93c73e: push ecx
        R.call(0x9443a0, { n: 4, thisEcx: false, calleeClean: false }); // 93c73f: call 0x9443a0
        R.ebx = ((R.eax >>> 0)) | 0; // 93c744: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93c746: add esp, 0x10
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ebx >>> 0)); // 93c749: mov dword ptr [esp + 0x58], ebx
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.edi >>> 0)); // 93c74d: mov dword ptr [esp + 0x68], edi
        pc = 0x93c751; continue;
      case 0x93c751:
        R.eax = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 93c751: mov eax, dword ptr [esp + 0x68]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 93c755: xor esi, esi
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 93c757: cmp eax, esi
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.esi >>> 0)); // 93c759: mov dword ptr [esp + 0x48], esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 93c75d: mov dword ptr [esp + 0x18], esi
        R.push((R.ebp >>> 0)); // 93c761: push ebp
        if (!R.zf) { pc = 0x93c805; continue; } // 93c762: jne 0x93c805
        pc = 0x93c768; continue;
      case 0x93c768:
        R.call(0x5a8f60, { n: 1, thisEcx: false, calleeClean: false }); // 93c768: call 0x5a8f60
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93c76d: add esp, 4
        R.sub(R.m.u16(((R.ebp + 0x1a) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 93c770: cmp word ptr [ebp + 0x1a], si
        if (!R.zf) { pc = 0x93c785; continue; } // 93c774: jne 0x93c785
        pc = 0x93c776; continue;
      case 0x93c776:
        R.eax = (R.m.u32(((R.ebp + 0x2a6) | 0) >>> 0)) | 0; // 93c776: mov eax, dword ptr [ebp + 0x2a6]
        R.esi = (0x1) | 0; // 93c77c: mov esi, 1
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 93c781: cmp eax, esi
        if (R.zf) { pc = 0x93c7c7; continue; } // 93c783: je 0x93c7c7
        pc = 0x93c785; continue;
      case 0x93c785:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93c785: mov edx, dword ptr [esp + 0x24]
        R.edi = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 93c789: mov edi, dword ptr [esp + 0x84]
        R.eax = (((R.edx + 0x1) | 0)) | 0; // 93c790: lea eax, [edx + 1]
        R.esi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93c793: movsx esi, ax
        R.push((R.esi >>> 0)); // 93c796: push esi
        R.push(0x1); // 93c797: push 1
        R.push((R.edi >>> 0)); // 93c799: push edi
        R.push((R.ebp >>> 0)); // 93c79a: push ebp
        R.call(0x934440, { n: 0, thisEcx: false, calleeClean: false }); // 93c79b: call 0x934440
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93c7a0: mov eax, dword ptr [esp + 0x34]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 93c7a4: add eax, 2
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93c7a7: movsx ecx, ax
        R.push((R.ecx >>> 0)); // 93c7aa: push ecx
        R.push((R.esi >>> 0)); // 93c7ab: push esi
        R.push(0x72); // 93c7ac: push 0x72
        R.push(0x47); // 93c7ae: push 0x47
        R.push(0x1); // 93c7b0: push 1
        R.push(0x0); // 93c7b2: push 0
        R.push(0x0); // 93c7b4: push 0
        R.push(0xffffffff); // 93c7b6: push -1
        R.push((R.edi >>> 0)); // 93c7b8: push edi
        R.push((R.ebp >>> 0)); // 93c7b9: push ebp
        R.call(0x9342c0, { n: 14, thisEcx: false, calleeClean: false }); // 93c7ba: call 0x9342c0
        R.esp = (R.add((R.esp >>> 0), 0x38, 32)) | 0; // 93c7bf: add esp, 0x38
        R.esi = (0x1) | 0; // 93c7c2: mov esi, 1
        pc = 0x93c7c7; continue;
      case 0x93c7c7:
        R.push((R.ebp >>> 0)); // 93c7c7: push ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 93c7c8: mov dword ptr [esp + 0x1c], esi
        R.call(0x934ab0, { n: 1, thisEcx: false, calleeClean: false }); // 93c7cc: call 0x934ab0
        R.edx = (R.m.u32(((R.ebp + 0x12) | 0) >>> 0)) | 0; // 93c7d1: mov edx, dword ptr [ebp + 0x12]
        R.eax = (R.m.u32(((R.ebp + 0x16) | 0) >>> 0)) | 0; // 93c7d4: mov eax, dword ptr [ebp + 0x16]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93c7d7: add esp, 4
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x10); // 93c7da: mov dword ptr [esp + 0x30], 0x10
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.esi >>> 0)); // 93c7e2: mov dword ptr [esp + 0x64], esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x4); // 93c7e6: mov dword ptr [esp + 0x28], 4
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, 0x5000); // 93c7ee: mov dword ptr [esp + 0x70], 0x5000
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 93c7f6: mov byte ptr [esp + 0x13], 1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 93c7fb: mov dword ptr [esp + 0x1c], edx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 93c7ff: mov dword ptr [esp + 0x44], eax
        pc = 0x93c854; continue; // 93c803: jmp 0x93c854
      case 0x93c805:
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 93c805: call 0x5a8f60
        R.push((R.ebp >>> 0)); // 93c80a: push ebp
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, 0x1); // 93c80b: mov dword ptr [esp + 0x50], 1
        R.call(0x934ae0, { n: 0, thisEcx: false, calleeClean: false }); // 93c813: call 0x934ae0
        R.push((R.ebp >>> 0)); // 93c818: push ebp
        R.call(0x934ab0, { n: 3, thisEcx: false, calleeClean: false }); // 93c819: call 0x934ab0
        R.ecx = (R.m.u32(((R.ebp + 0x16) | 0) >>> 0)) | 0; // 93c81e: mov ecx, dword ptr [ebp + 0x16]
        R.edx = (R.m.u32(((R.ebp + 0x12) | 0) >>> 0)) | 0; // 93c821: mov edx, dword ptr [ebp + 0x12]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 93c824: add esp, 0xc
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x20); // 93c827: mov dword ptr [esp + 0x30], 0x20
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, 0x2); // 93c82f: mov dword ptr [esp + 0x64], 2
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x8); // 93c837: mov dword ptr [esp + 0x28], 8
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, 0x2800); // 93c83f: mov dword ptr [esp + 0x70], 0x2800
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x2); // 93c847: mov byte ptr [esp + 0x13], 2
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 93c84c: mov dword ptr [esp + 0x1c], ecx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 93c850: mov dword ptr [esp + 0x44], edx
        pc = 0x93c854; continue;
      case 0x93c854:
        R.eax = (R.m.u32(((R.ebp + 0x50) | 0) >>> 0)) | 0; // 93c854: mov eax, dword ptr [ebp + 0x50]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 93c857: xor esi, esi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 93c859: xor edi, edi
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.esi >>> 0)); // 93c85b: mov dword ptr [esp + 0x50], esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93c85f: test eax, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 93c861: mov dword ptr [esp + 0x20], edi
        if (R.cLE) { pc = 0x93c933; continue; } // 93c865: jle 0x93c933
        pc = 0x93c86b; continue;
      case 0x93c86b:
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 93c86b: mov ecx, dword ptr [esp + 0x40]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ebx >>> 0)); // 93c86f: mov dword ptr [esp + 0x50], ebx
        pc = 0x93c873; continue;
      case 0x93c873:
        R.eax = (R.m.u32(((R.ebp + 0x58) | 0) >>> 0)) | 0; // 93c873: mov eax, dword ptr [ebp + 0x58]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.edi * 8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93c876: mov dl, byte ptr [eax + edi*8]
        R.eax = (((R.eax + R.edi * 8) | 0)) | 0; // 93c879: lea eax, [eax + edi*8]
        R.sub(((R.edx >>> 0) & 0xff), 0x3, 8); // 93c87c: cmp dl, 3
        if (!R.zf) { pc = 0x93c91f; continue; } // 93c87f: jne 0x93c91f
        pc = 0x93c885; continue;
      case 0x93c885:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93c885: mov dl, byte ptr [esp + 0x13]
        R.sub(R.m.u8(((R.eax + 0x1) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 93c889: cmp byte ptr [eax + 1], dl
        if (!R.zf) { pc = 0x93c91f; continue; } // 93c88c: jne 0x93c91f
        pc = 0x93c892; continue;
      case 0x93c892:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 93c892: mov eax, dword ptr [esp + 0x50]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 93c896: mov dword ptr [eax], ecx
        R.edx = (R.m.u32(((R.ebp + 0x58) | 0) >>> 0)) | 0; // 93c898: mov edx, dword ptr [ebp + 0x58]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.edi * 8 + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93c89b: mov ax, word ptr [edx + edi*8 + 4]
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93c8a0: mov word ptr [ecx], ax
        R.edx = (R.m.u32(((R.ebp + 0x58) | 0) >>> 0)) | 0; // 93c8a3: mov edx, dword ptr [ebp + 0x58]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93c8a6: movsx eax, ax
        R.edx = (((R.m.u16(((R.edx + R.edi * 8 + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c8a9: movsx edx, word ptr [edx + edi*8 + 6]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93c8ae: mov edi, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.edx >>> 0)); // 93c8b2: mov dword ptr [esp + 0x5c], edx
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 93c8b6: shl eax, 1
        R.edi = (((R.m.u16(((R.eax + R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c8b8: movsx edi, word ptr [eax + edi]
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.edi >>> 0)); // 93c8bc: mov dword ptr [esp + 0x6c], edi
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93c8c0: mov edi, dword ptr [esp + 0x1c]
        R.edi = (((R.m.u16(((R.edi + R.edx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c8c4: movsx edi, word ptr [edi + edx*2]
        R.edx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 93c8c8: mov edx, dword ptr [esp + 0x6c]
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 93c8cc: sub edx, edi
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.edx >>> 0)); // 93c8ce: mov dword ptr [esp + 0x60], edx
        if (!R.sf) { pc = 0x93c8da; continue; } // 93c8d2: jns 0x93c8da
        pc = 0x93c8d4; continue;
      case 0x93c8d4:
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 93c8d4: neg edx
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.edx >>> 0)); // 93c8d6: mov dword ptr [esp + 0x60], edx
        pc = 0x93c8da; continue;
      case 0x93c8da:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93c8da: mov edx, dword ptr [esp + 0x44]
        R.edi = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 93c8de: mov edi, dword ptr [esp + 0x5c]
        R.eax = (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c8e2: movsx eax, word ptr [eax + edx]
        R.edx = (((R.m.u16(((R.edx + R.edi * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c8e6: movsx edx, word ptr [edx + edi*2]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 93c8ea: sub eax, edx
        if (!R.sf) { pc = 0x93c8f0; continue; } // 93c8ec: jns 0x93c8f0
        pc = 0x93c8ee; continue;
      case 0x93c8ee:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 93c8ee: neg eax
        pc = 0x93c8f0; continue;
      case 0x93c8f0:
        R.edx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 93c8f0: mov edx, dword ptr [esp + 0x60]
        R.eax = (R.sar((R.eax >>> 0), 0x3, 32)) | 0; // 93c8f4: sar eax, 3
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 93c8f7: cmp edx, eax
        if (R.cLE) { pc = 0x93c8ff; continue; } // 93c8f9: jle 0x93c8ff
        pc = 0x93c8fb; continue;
      case 0x93c8fb:
        R.eax = ((R.edi >>> 0)) | 0; // 93c8fb: mov eax, edi
        pc = 0x93c902; continue; // 93c8fd: jmp 0x93c902
      case 0x93c8ff:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 93c8ff: or eax, 0xffffffff
        pc = 0x93c902; continue;
      case 0x93c902:
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 93c902: mov edx, dword ptr [esp + 0x50]
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93c906: mov edi, dword ptr [esp + 0x20]
        R.m.w16(((R.ecx + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93c90a: mov word ptr [ecx + 2], ax
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 93c90e: add edx, 4
        R.m.w16(((R.ecx + 0xc) | 0) >>> 0, 0x0); // 93c911: mov word ptr [ecx + 0xc], 0
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 93c917: inc esi
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edx >>> 0)); // 93c918: mov dword ptr [esp + 0x50], edx
        R.ecx = (R.add((R.ecx >>> 0), 0xe, 32)) | 0; // 93c91c: add ecx, 0xe
        pc = 0x93c91f; continue;
      case 0x93c91f:
        R.eax = (R.m.u32(((R.ebp + 0x50) | 0) >>> 0)) | 0; // 93c91f: mov eax, dword ptr [ebp + 0x50]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 93c922: inc edi
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 93c923: cmp edi, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 93c925: mov dword ptr [esp + 0x20], edi
        if (R.cL) { pc = 0x93c873; continue; } // 93c929: jl 0x93c873
        pc = 0x93c92f; continue;
      case 0x93c92f:
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.esi >>> 0)); // 93c92f: mov dword ptr [esp + 0x50], esi
        pc = 0x93c933; continue;
      case 0x93c933:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93c933: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 93c937: xor ecx, ecx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 93c939: xor edx, edx
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.ecx >>> 0)); // 93c93b: mov dword ptr [esp + 0x60], ecx
        R.eax = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c93f: movsx eax, word ptr [eax]
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.eax >>> 0)); // 93c942: mov dword ptr [esp + 0x6c], eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 93c946: mov dword ptr [esp + 0x20], eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93c94a: mov eax, dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.ecx >>> 0)); // 93c94e: mov dword ptr [esp + 0x5c], ecx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 93c952: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 93c954: mov dword ptr [esp + 0x14], edx
        if (R.cL) { pc = 0x93cde9; continue; } // 93c958: jl 0x93cde9
        pc = 0x93c95e; continue;
      case 0x93c95e:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 93c95e: mov eax, dword ptr [esp + 0x40]
        R.edx = (((R.esi * 8) | 0)) | 0; // 93c962: lea edx, [esi*8]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93c969: mov edi, dword ptr [esp + 0x1c]
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 93c96d: sub edx, esi
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 93c96f: lea eax, [eax + edx*2]
        R.edx = (((R.ebx + R.esi * 4) | 0)) | 0; // 93c972: lea edx, [ebx + esi*4]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 93c975: mov dword ptr [esp + 0x38], edx
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93c979: mov edx, dword ptr [esp + 0x2c]
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 93c97d: sub edi, edx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 93c97f: mov dword ptr [esp + 0x34], edx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 93c983: mov dword ptr [esp + 0x3c], edi
        pc = 0x93c987; continue;
      case 0x93c987:
        R.sub(R.m.u16(((R.esp + 0x48) | 0) >>> 0), 0x0, 16); // 93c987: cmp word ptr [esp + 0x48], 0
        if (R.zf) { pc = 0x93c9b4; continue; } // 93c98d: je 0x93c9b4
        pc = 0x93c98f; continue;
      case 0x93c98f:
        R.logic(R.m.u8(((R.edx) | 0) >>> 0) & 0x40, 8); // 93c98f: test byte ptr [edx], 0x40
        if (R.zf) { pc = 0x93c9b4; continue; } // 93c992: je 0x93c9b4
        pc = 0x93c994; continue;
      case 0x93c994:
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93c994: mov edi, dword ptr [esp + 0x38]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 93c998: inc esi
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 93c999: mov dword ptr [edi], eax
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 93c99b: mov word ptr [eax], cx
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, 0xffff); // 93c99e: mov word ptr [eax + 2], 0xffff
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 93c9a4: add edi, 4
        R.m.w16(((R.eax + 0xc) | 0) >>> 0, 0x4); // 93c9a7: mov word ptr [eax + 0xc], 4
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edi >>> 0)); // 93c9ad: mov dword ptr [esp + 0x38], edi
        R.eax = (R.add((R.eax >>> 0), 0xe, 32)) | 0; // 93c9b1: add eax, 0xe
        pc = 0x93c9b4; continue;
      case 0x93c9b4:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93c9b4: mov di, word ptr [edx]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edi >>> 0)); // 93c9b7: mov dword ptr [esp + 0x50], edi
        R.edi = (R.logic((R.edi >>> 0) & R.m.u32(((R.esp + 0x28) | 0) >>> 0), 32)) | 0; // 93c9bb: and edi, dword ptr [esp + 0x28]
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 93c9bf: test di, di
        if (R.zf) { pc = 0x93ca26; continue; } // 93c9c2: je 0x93ca26
        pc = 0x93c9c4; continue;
      case 0x93c9c4:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93c9c4: mov edi, dword ptr [esp + 0x14]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 93c9c8: inc edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 93c9c9: mov dword ptr [esp + 0x14], edi
        R.edi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93c9cd: mov edi, dword ptr [esp + 0x3c]
        R.edx = (((R.m.u16(((R.edi + R.edx) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c9d1: movsx edx, word ptr [edi + edx]
        R.sub((R.edx >>> 0), R.m.u32(((R.esp + 0x20) | 0) >>> 0), 32); // 93c9d5: cmp edx, dword ptr [esp + 0x20]
        if (R.cLE) { pc = 0x93c9e5; continue; } // 93c9d9: jle 0x93c9e5
        pc = 0x93c9db; continue;
      case 0x93c9db:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 93c9db: mov dword ptr [esp + 0x20], edx
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.ecx >>> 0)); // 93c9df: mov dword ptr [esp + 0x5c], ecx
        pc = 0x93c9f3; continue; // 93c9e3: jmp 0x93c9f3
      case 0x93c9e5:
        R.sub((R.edx >>> 0), R.m.u32(((R.esp + 0x6c) | 0) >>> 0), 32); // 93c9e5: cmp edx, dword ptr [esp + 0x6c]
        if (!R.cL) { pc = 0x93c9f3; continue; } // 93c9e9: jge 0x93c9f3
        pc = 0x93c9eb; continue;
      case 0x93c9eb:
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.edx >>> 0)); // 93c9eb: mov dword ptr [esp + 0x6c], edx
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.ecx >>> 0)); // 93c9ef: mov dword ptr [esp + 0x60], ecx
        pc = 0x93c9f3; continue;
      case 0x93c9f3:
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 93c9f3: mov edx, dword ptr [esp + 0x50]
        R.edi = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 93c9f7: mov edi, dword ptr [esp + 0x70]
        R.edx = (R.logic((R.edx >>> 0) & (R.edi >>> 0), 32)) | 0; // 93c9fb: and edx, edi
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 93c9fd: test dx, dx
        if (R.zf) { pc = 0x93ca22; continue; } // 93ca00: je 0x93ca22
        pc = 0x93ca02; continue;
      case 0x93ca02:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93ca02: mov edx, dword ptr [esp + 0x38]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 93ca06: inc esi
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 93ca07: mov dword ptr [edx], eax
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 93ca09: mov word ptr [eax], cx
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, 0xffff); // 93ca0c: mov word ptr [eax + 2], 0xffff
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 93ca12: add edx, 4
        R.m.w16(((R.eax + 0xc) | 0) >>> 0, 0x0); // 93ca15: mov word ptr [eax + 0xc], 0
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 93ca1b: mov dword ptr [esp + 0x38], edx
        R.eax = (R.add((R.eax >>> 0), 0xe, 32)) | 0; // 93ca1f: add eax, 0xe
        pc = 0x93ca22; continue;
      case 0x93ca22:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93ca22: mov edx, dword ptr [esp + 0x34]
        pc = 0x93ca26; continue;
      case 0x93ca26:
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93ca26: mov edi, dword ptr [esp + 0x24]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 93ca2a: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0x2, 32)) | 0; // 93ca2b: add edx, 2
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 93ca2e: cmp ecx, edi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 93ca30: mov dword ptr [esp + 0x34], edx
        if (R.cLE) { pc = 0x93c987; continue; } // 93ca34: jle 0x93c987
        pc = 0x93ca3a; continue;
      case 0x93ca3a:
        R.edi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 93ca3a: mov edi, dword ptr [esp + 0x40]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93ca3e: mov edx, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.esi >>> 0)); // 93ca42: mov dword ptr [esp + 0x50], esi
        pc = 0x93ca46; continue;
      case 0x93ca46:
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0x0, 16); // 93ca46: cmp word ptr [esp + 0x18], 0
        if (R.zf) { pc = 0x93cc3b; continue; } // 93ca4c: je 0x93cc3b
        pc = 0x93ca52; continue;
      case 0x93ca52:
        R.sub(R.m.u32(((R.ebp + 0x2a6) | 0) >>> 0), 0x2, 32); // 93ca52: cmp dword ptr [ebp + 0x2a6], 2
        if (!R.zf) { pc = 0x93cc3b; continue; } // 93ca59: jne 0x93cc3b
        pc = 0x93ca5f; continue;
      case 0x93ca5f:
        R.ecx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 93ca5f: mov ecx, dword ptr [esp + 0x84]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93ca66: mov eax, dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 93ca6a: mov dword ptr [esp + 0x3c], eax
        R.ecx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 93ca6e: movsx ecx, word ptr [ecx]
        R.sub((R.ecx >>> 0), 0x10, 32); // 93ca71: cmp ecx, 0x10
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.ecx >>> 0)); // 93ca74: mov dword ptr [esp + 0x54], ecx
        if (R.cLE) { pc = 0x93ca83; continue; } // 93ca78: jle 0x93ca83
        pc = 0x93ca7a; continue;
      case 0x93ca7a:
        R.ecx = (0x10) | 0; // 93ca7a: mov ecx, 0x10
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.ecx >>> 0)); // 93ca7f: mov dword ptr [esp + 0x54], ecx
        pc = 0x93ca83; continue;
      case 0x93ca83:
        R.esi = (((R.ecx + R.ecx * 4) | 0)) | 0; // 93ca83: lea esi, [ecx + ecx*4]
        R.esi = (((R.ecx + R.esi * 2) | 0)) | 0; // 93ca86: lea esi, [ecx + esi*2]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 93ca89: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 93ca8c: add esi, ecx
        R.ecx = (((R.esi + R.esi + -0x4e9) | 0)) | 0; // 93ca8e: lea ecx, [esi + esi - 0x4e9]
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93ca95: mov esi, dword ptr [esp + 0x24]
        R.sub((R.esi >>> 0), 0x12f, 32); // 93ca99: cmp esi, 0x12f
        if (R.cLE) { pc = 0x93caaa; continue; } // 93ca9f: jle 0x93caaa
        pc = 0x93caa1; continue;
      case 0x93caa1:
        R.eax = (0x12f) | 0; // 93caa1: mov eax, 0x12f
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 93caa6: mov dword ptr [esp + 0x3c], eax
        pc = 0x93caaa; continue;
      case 0x93caaa:
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 93caaa: lea eax, [eax + eax*8]
        R.edx = (R.logic((R.edx >>> 0) & 0x3f, 32)) | 0; // 93caad: and edx, 0x3f
        R.esi = (((R.eax + R.eax + -0x55c) | 0)) | 0; // 93cab0: lea esi, [eax + eax - 0x55c]
        R.eax = ((R.edx >>> 0)) | 0; // 93cab7: mov eax, edx
        R.ebx = ((R.esi >>> 0)) | 0; // 93cab9: mov ebx, esi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 93cabb: mov dword ptr [esp + 0x34], eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 93cabf: lea edx, [eax + eax*8]
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.ebx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebx = (Number(BigInt.asIntN(32, p))) | 0; } // 93cac2: imul ebx, ecx
        R.edx = (((R.edx + R.edx * 8 + -0x4f6) | 0)) | 0; // 93cac5: lea edx, [edx + edx*8 - 0x4f6]
        R.eax = ((R.ecx >>> 0)) | 0; // 93cacc: mov eax, ecx
        R.edi = ((R.edx >>> 0)) | 0; // 93cace: mov edi, edx
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 93cad0: imul eax, ecx
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.edi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 93cad3: imul edi, edx
        R.edi = (R.sar((R.edi >>> 0), 0xa, 32)) | 0; // 93cad6: sar edi, 0xa
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.edi >>> 0)); // 93cad9: mov dword ptr [esp + 0x70], edi
        R.edi = ((R.edx >>> 0)) | 0; // 93cadd: mov edi, edx
        { const p = BigInt((((R.esi >>> 0)) | 0)) * BigInt((((R.edi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 93cadf: imul edi, esi
        R.edi = (R.sar((R.edi >>> 0), 0xa, 32)) | 0; // 93cae2: sar edi, 0xa
        R.ebx = (R.sar((R.ebx >>> 0), 0xa, 32)) | 0; // 93cae5: sar ebx, 0xa
        R.ebp = (((R.edi + R.edi * 8) | 0)) | 0; // 93cae8: lea ebp, [edi + edi*8]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebx >>> 0)); // 93caeb: mov dword ptr [esp + 0x38], ebx
        R.eax = (R.sar((R.eax >>> 0), 0xa, 32)) | 0; // 93caef: sar eax, 0xa
        R.edi = (((R.edi + R.ebp * 4) | 0)) | 0; // 93caf2: lea edi, [edi + ebp*4]
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.eax >>> 0)); // 93caf5: mov dword ptr [esp + 0x6c], eax
        R.eax = ((R.esi >>> 0)) | 0; // 93caf9: mov eax, esi
        R.edi = (((R.edi + R.edi * 4) | 0)) | 0; // 93cafb: lea edi, [edi + edi*4]
        { const p = BigInt((((R.esi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 93cafe: imul eax, esi
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 93cb01: shl edi, 1
        R.ebp = ((R.edi >>> 0)) | 0; // 93cb03: mov ebp, edi
        R.edi = ((R.ebx >>> 0)) | 0; // 93cb05: mov edi, ebx
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.edi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 93cb07: imul edi, edx
        R.edi = (R.sar((R.edi >>> 0), 0xa, 32)) | 0; // 93cb0a: sar edi, 0xa
        R.ebp = (R.sar((R.ebp >>> 0), 0xa, 32)) | 0; // 93cb0d: sar ebp, 0xa
        R.ebx = (((R.edi + R.edi * 4) | 0)) | 0; // 93cb10: lea ebx, [edi + edi*4]
        R.ebx = (R.shl((R.ebx >>> 0), 0x3, 32)) | 0; // 93cb13: shl ebx, 3
        R.ebx = (R.sub((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 93cb16: sub ebx, edi
        R.edi = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 93cb18: mov edi, dword ptr [esp + 0x70]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.edi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 93cb1c: imul edi, edx
        R.ebx = (R.shl((R.ebx >>> 0), 0x1, 32)) | 0; // 93cb1f: shl ebx, 1
        R.ebx = (R.sar((R.ebx >>> 0), 0xa, 32)) | 0; // 93cb21: sar ebx, 0xa
        R.edi = (R.sar((R.edi >>> 0), 0xa, 32)) | 0; // 93cb24: sar edi, 0xa
        R.ebp = (R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32)) | 0; // 93cb27: sub ebp, ebx
        R.ebx = (((R.edi * 8) | 0)) | 0; // 93cb29: lea ebx, [edi*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 93cb30: sub ebx, edi
        R.eax = (R.sar((R.eax >>> 0), 0xa, 32)) | 0; // 93cb32: sar eax, 0xa
        R.edi = (((R.edi + R.ebx * 4) | 0)) | 0; // 93cb35: lea edi, [edi + ebx*4]
        R.edi = (((R.edi + R.edi * 2) | 0)) | 0; // 93cb38: lea edi, [edi + edi*2]
        R.edi = (R.sar((R.edi >>> 0), 0xa, 32)) | 0; // 93cb3b: sar edi, 0xa
        R.ebp = (R.add((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 93cb3e: add ebp, edi
        R.edi = ((R.edx >>> 0)) | 0; // 93cb40: mov edi, edx
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 93cb42: imul edi, ecx
        R.edi = (R.sar((R.edi >>> 0), 0xa, 32)) | 0; // 93cb45: sar edi, 0xa
        R.edi = (((R.edi + R.edi * 4) | 0)) | 0; // 93cb48: lea edi, [edi + edi*4]
        R.edi = (((R.edi + R.edi * 4) | 0)) | 0; // 93cb4b: lea edi, [edi + edi*4]
        R.edi = (R.shl((R.edi >>> 0), 0x2, 32)) | 0; // 93cb4e: shl edi, 2
        R.edi = (R.sar((R.edi >>> 0), 0xa, 32)) | 0; // 93cb51: sar edi, 0xa
        R.ebp = (R.add((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 93cb54: add ebp, edi
        R.edi = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 93cb56: mov edi, dword ptr [esp + 0x6c]
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 93cb5a: imul edi, ecx
        R.edi = (R.sar((R.edi >>> 0), 0xa, 32)) | 0; // 93cb5d: sar edi, 0xa
        R.ebx = (((R.edi + R.edi * 8) | 0)) | 0; // 93cb60: lea ebx, [edi + edi*8]
        R.edi = (((R.edi + R.ebx * 2) | 0)) | 0; // 93cb63: lea edi, [edi + ebx*2]
        R.edi = (((R.edi + R.edi * 2) | 0)) | 0; // 93cb66: lea edi, [edi + edi*2]
        R.edi = (R.sar((R.edi >>> 0), 0xa, 32)) | 0; // 93cb69: sar edi, 0xa
        R.ebp = (R.add((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 93cb6c: add ebp, edi
        R.edi = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 93cb6e: mov edi, dword ptr [esp + 0x70]
        R.ebx = ((R.edi >>> 0)) | 0; // 93cb72: mov ebx, edi
        R.ebx = (R.shl((R.ebx >>> 0), 0x4, 32)) | 0; // 93cb74: shl ebx, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 93cb77: add ebx, edi
        R.edi = (((R.edi + R.ebx * 8) | 0)) | 0; // 93cb79: lea edi, [edi + ebx*8]
        R.ebx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 93cb7c: mov ebx, dword ptr [esp + 0x6c]
        R.edi = (((R.edi + R.edi * 4) | 0)) | 0; // 93cb80: lea edi, [edi + edi*4]
        R.edi = (R.sar((R.edi >>> 0), 0xa, 32)) | 0; // 93cb83: sar edi, 0xa
        R.ebp = (R.sub((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 93cb86: sub ebp, edi
        R.edi = ((R.ebx >>> 0)) | 0; // 93cb88: mov edi, ebx
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 93cb8a: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 93cb8d: add edi, ebx
        R.edi = (((R.edi + R.edi * 8) | 0)) | 0; // 93cb8f: lea edi, [edi + edi*8]
        R.edi = (((R.ebx + R.edi * 2) | 0)) | 0; // 93cb92: lea edi, [ebx + edi*2]
        R.edi = (R.sar((R.edi >>> 0), 0xa, 32)) | 0; // 93cb95: sar edi, 0xa
        R.ebp = (R.sub((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 93cb98: sub ebp, edi
        R.edi = (((R.eax * 8) | 0)) | 0; // 93cb9a: lea edi, [eax*8]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 93cba1: sub edi, eax
        { const p = BigInt((((R.esi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 93cba3: imul eax, esi
        R.edi = (((R.edi + R.edi * 4) | 0)) | 0; // 93cba6: lea edi, [edi + edi*4]
        R.edi = (R.shl((R.edi >>> 0), 0x2, 32)) | 0; // 93cba9: shl edi, 2
        R.edi = (R.sar((R.edi >>> 0), 0xa, 32)) | 0; // 93cbac: sar edi, 0xa
        R.ebp = (R.sub((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 93cbaf: sub ebp, edi
        R.eax = (R.sar((R.eax >>> 0), 0x12, 32)) | 0; // 93cbb1: sar eax, 0x12
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 93cbb4: add ebp, eax
        R.eax = (((R.edx + R.edx * 2) | 0)) | 0; // 93cbb6: lea eax, [edx + edx*2]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 93cbb9: shl eax, 4
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 93cbbc: sub eax, edx
        R.esi = (R.sar((R.esi >>> 0), 0x3, 32)) | 0; // 93cbbe: sar esi, 3
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 93cbc1: lea edx, [eax + eax*4]
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 93cbc4: lea eax, [ecx + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 93cbc7: shl edx, 2
        R.edx = (R.sar((R.edx >>> 0), 0xa, 32)) | 0; // 93cbca: sar edx, 0xa
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 93cbcd: add ebp, edx
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 93cbcf: lea edx, [ecx + eax*2]
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 93cbd2: lea eax, [ecx + edx*4]
        R.ecx = (((R.ecx + R.eax * 2) | 0)) | 0; // 93cbd5: lea ecx, [ecx + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93cbd8: mov eax, dword ptr [esp + 0x38]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 93cbdc: shl ecx, 2
        R.ecx = (R.sar((R.ecx >>> 0), 0xa, 32)) | 0; // 93cbdf: sar ecx, 0xa
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 93cbe2: add ebp, ecx
        R.ebp = (R.sub((R.ebp >>> 0), (R.esi >>> 0), 32)) | 0; // 93cbe4: sub ebp, esi
        R.eax = (R.sar((R.eax >>> 0), 0x4, 32)) | 0; // 93cbe6: sar eax, 4
        R.eax = (((R.eax + R.ebp + 0x237) | 0)) | 0; // 93cbe9: lea eax, [eax + ebp + 0x237]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93cbf0: test eax, eax
        if (R.cLE) { pc = 0x93cc1d; continue; } // 93cbf2: jle 0x93cc1d
        pc = 0x93cbf4; continue;
      case 0x93cbf4:
        R.sub((R.eax >>> 0), 0x14d, 32); // 93cbf4: cmp eax, 0x14d
        if (!R.cL) { pc = 0x93cc1d; continue; } // 93cbf9: jge 0x93cc1d
        pc = 0x93cbfb; continue;
      case 0x93cbfb:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 93cbfb: mov ecx, dword ptr [esp + 0x54]
        R.sub((R.ecx >>> 0), 0x3, 32); // 93cbff: cmp ecx, 3
        if (!R.cLE) { pc = 0x93cc1d; continue; } // 93cc02: jg 0x93cc1d
        pc = 0x93cc04; continue;
      case 0x93cc04:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93cc04: mov edx, dword ptr [esp + 0x34]
        R.sub((R.edx >>> 0), 0xe, 32); // 93cc08: cmp edx, 0xe
        if (!R.cLE) { pc = 0x93cc1d; continue; } // 93cc0b: jg 0x93cc1d
        pc = 0x93cc0d; continue;
      case 0x93cc0d:
        R.sub(R.m.u32(((R.esp + 0x3c) | 0) >>> 0), 0x56, 32); // 93cc0d: cmp dword ptr [esp + 0x3c], 0x56
        if (!R.cLE) { pc = 0x93cc1d; continue; } // 93cc12: jg 0x93cc1d
        pc = 0x93cc14; continue;
      case 0x93cc14:
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 93cc14: lea ecx, [ecx + ecx*4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 93cc17: cmp ecx, edx
        if (R.cLE) { pc = 0x93cc1d; continue; } // 93cc19: jle 0x93cc1d
        pc = 0x93cc1b; continue;
      case 0x93cc1b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93cc1b: xor eax, eax
        pc = 0x93cc1d; continue;
      case 0x93cc1d:
        R.ebp = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 93cc1d: mov ebp, dword ptr [esp + 0x88]
        R.esi = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 93cc24: mov esi, dword ptr [esp + 0x50]
        R.ebx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 93cc28: mov ebx, dword ptr [esp + 0x58]
        R.edi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 93cc2c: mov edi, dword ptr [esp + 0x40]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 93cc30: xor edx, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93cc32: test eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 93cc34: setg dl
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.edx >>> 0)); // 93cc37: mov dword ptr [esp + 0x54], edx
        pc = 0x93cc3b; continue;
      case 0x93cc3b:
        R.eax = (((R.esi * 8) | 0)) | 0; // 93cc3b: lea eax, [esi*8]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x60) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93cc42: mov dx, word ptr [esp + 0x60]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 93cc47: sub eax, esi
        R.ecx = (((R.edi + R.eax * 2) | 0)) | 0; // 93cc49: lea ecx, [edi + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 93cc4c: mov eax, dword ptr [esp + 0x54]
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 93cc50: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 93cc52: sbb eax, eax
        R.m.w32(((R.ebx + R.esi * 4) | 0) >>> 0, (R.ecx >>> 0)); // 93cc54: mov dword ptr [ebx + esi*4], ecx
        R.eax = (R.logic((R.eax >>> 0) & 0x4, 32)) | 0; // 93cc57: and eax, 4
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93cc5a: mov word ptr [ecx], dx
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 93cc5d: inc esi
        R.m.w16(((R.ecx + 0x2) | 0) >>> 0, 0xffff); // 93cc5e: mov word ptr [ecx + 2], 0xffff
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x5c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93cc64: mov dx, word ptr [esp + 0x5c]
        R.m.w16(((R.ecx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93cc69: mov word ptr [ecx + 0xc], ax
        R.ecx = (((R.esi * 8) | 0)) | 0; // 93cc6d: lea ecx, [esi*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 93cc74: sub ecx, esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 93cc76: inc esi
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0x0, 16); // 93cc77: cmp word ptr [esp + 0x18], 0
        R.ecx = (((R.edi + R.ecx * 2) | 0)) | 0; // 93cc7d: lea ecx, [edi + ecx*2]
        R.m.w32(((R.ebx + R.esi * 4 + -0x4) | 0) >>> 0, (R.ecx >>> 0)); // 93cc80: mov dword ptr [ebx + esi*4 - 4], ecx
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93cc84: mov word ptr [ecx], dx
        R.m.w16(((R.ecx + 0x2) | 0) >>> 0, 0xffff); // 93cc87: mov word ptr [ecx + 2], 0xffff
        R.m.w16(((R.ecx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93cc8d: mov word ptr [ecx + 0xc], ax
        if (R.zf) { pc = 0x93cceb; continue; } // 93cc91: je 0x93cceb
        pc = 0x93cc93; continue;
      case 0x93cc93:
        R.sub(R.m.u16(((R.ebp + 0x1a) | 0) >>> 0), 0x0, 16); // 93cc93: cmp word ptr [ebp + 0x1a], 0
        if (!R.zf) { pc = 0x93cceb; continue; } // 93cc98: jne 0x93cceb
        pc = 0x93cc9a; continue;
      case 0x93cc9a:
        R.sub(R.m.u32(((R.ebp + 0x2a6) | 0) >>> 0), 0x1, 32); // 93cc9a: cmp dword ptr [ebp + 0x2a6], 1
        if (!R.zf) { pc = 0x93cceb; continue; } // 93cca1: jne 0x93cceb
        pc = 0x93cca3; continue;
      case 0x93cca3:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93cca3: mov ecx, dword ptr [esp + 0x24]
        R.eax = (((R.esi * 8) | 0)) | 0; // 93cca7: lea eax, [esi*8]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 93ccae: sub eax, esi
        R.edx = (((R.ecx + 0x1) | 0)) | 0; // 93ccb0: lea edx, [ecx + 1]
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 93ccb3: add ecx, 2
        R.eax = (((R.edi + R.eax * 2) | 0)) | 0; // 93ccb6: lea eax, [edi + eax*2]
        R.m.w32(((R.ebx + R.esi * 4) | 0) >>> 0, (R.eax >>> 0)); // 93ccb9: mov dword ptr [ebx + esi*4], eax
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93ccbc: mov word ptr [eax], dx
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 93ccbf: or edx, 0xffffffff
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 93ccc2: inc esi
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93ccc3: mov word ptr [eax + 2], dx
        R.m.w16(((R.eax + 0xc) | 0) >>> 0, 0x0); // 93ccc7: mov word ptr [eax + 0xc], 0
        R.eax = (((R.esi * 8) | 0)) | 0; // 93cccd: lea eax, [esi*8]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 93ccd4: sub eax, esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 93ccd6: inc esi
        R.eax = (((R.edi + R.eax * 2) | 0)) | 0; // 93ccd7: lea eax, [edi + eax*2]
        R.m.w32(((R.ebx + R.esi * 4 + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 93ccda: mov dword ptr [ebx + esi*4 - 4], eax
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 93ccde: mov word ptr [eax], cx
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93cce1: mov word ptr [eax + 2], dx
        R.m.w16(((R.eax + 0xc) | 0) >>> 0, 0x0); // 93cce5: mov word ptr [eax + 0xc], 0
        pc = 0x93cceb; continue;
      case 0x93cceb:
        R.eax = (((R.esi + -0x2) | 0)) | 0; // 93cceb: lea eax, [esi - 2]
        R.edx = R.eax < 0 ? -1 : 0; // 93ccee: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 93ccef: sub eax, edx
        R.edi = ((R.eax >>> 0)) | 0; // 93ccf1: mov edi, eax
        R.edi = (R.sar((R.edi >>> 0), 0x1, 32)) | 0; // 93ccf3: sar edi, 1
        if (R.sf) { pc = 0x93cd0d; continue; } // 93ccf5: js 0x93cd0d
        pc = 0x93ccf7; continue;
      case 0x93ccf7:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93ccf7: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (((R.esi + -0x1) | 0)) | 0; // 93ccfb: lea eax, [esi - 1]
        R.push((R.ecx >>> 0)); // 93ccfe: push ecx
        R.push((R.eax >>> 0)); // 93ccff: push eax
        R.push((R.edi >>> 0)); // 93cd00: push edi
        R.push((R.ebx >>> 0)); // 93cd01: push ebx
        R.call(0x93d780, { n: 4, thisEcx: false, calleeClean: false }); // 93cd02: call 0x93d780
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93cd07: add esp, 0x10
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 93cd0a: dec edi
        if (!R.sf) { pc = 0x93ccf7; continue; } // 93cd0b: jns 0x93ccf7
        pc = 0x93cd0d; continue;
      case 0x93cd0d:
        R.edi = (((R.esi + -0x1) | 0)) | 0; // 93cd0d: lea edi, [esi - 1]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 93cd10: test edi, edi
        if (R.cLE) { pc = 0x93cd34; continue; } // 93cd12: jle 0x93cd34
        pc = 0x93cd14; continue;
      case 0x93cd14:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 93cd14: mov edx, dword ptr [ebx]
        R.eax = (R.m.u32(((R.ebx + R.edi * 4) | 0) >>> 0)) | 0; // 93cd16: mov eax, dword ptr [ebx + edi*4]
        R.m.w32(((R.ebx + R.edi * 4) | 0) >>> 0, (R.edx >>> 0)); // 93cd19: mov dword ptr [ebx + edi*4], edx
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 93cd1c: mov dword ptr [ebx], eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93cd1e: mov eax, dword ptr [esp + 0x1c]
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 93cd22: dec edi
        R.push((R.eax >>> 0)); // 93cd23: push eax
        R.push((R.edi >>> 0)); // 93cd24: push edi
        R.push(0x0); // 93cd25: push 0
        R.push((R.ebx >>> 0)); // 93cd27: push ebx
        R.call(0x93d780, { n: 4, thisEcx: false, calleeClean: false }); // 93cd28: call 0x93d780
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93cd2d: add esp, 0x10
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 93cd30: test edi, edi
        if (!R.cLE) { pc = 0x93cd14; continue; } // 93cd32: jg 0x93cd14
        pc = 0x93cd34; continue;
      case 0x93cd34:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93cd34: mov ecx, dword ptr [esp + 0x24]
        R.eax = (((R.ecx + 0x2) | 0)) | 0; // 93cd38: lea eax, [ecx + 2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93cd3b: test eax, eax
        if (R.cL) { pc = 0x93cd52; continue; } // 93cd3d: jl 0x93cd52
        pc = 0x93cd3f; continue;
      case 0x93cd3f:
        R.edi = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 93cd3f: mov edi, dword ptr [esp + 0x4c]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 93cd43: lea ecx, [eax + 1]
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 93cd46: or eax, 0xffffffff
        R.ecx = (R.shr((R.ecx >>> 0), 0x1, 32)) | 0; // 93cd49: shr ecx, 1
        R.str('rep stosd'); // 93cd4b: rep stosd dword ptr es:[edi], eax
        R.ecx = (R.add((R.ecx >>> 0), (R.ecx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 93cd4d: adc ecx, ecx
        R.str('rep stosw'); // 93cd4f: rep stosw word ptr es:[edi], ax
        pc = 0x93cd52; continue;
      case 0x93cd52:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 93cd52: mov edx, dword ptr [ebx]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93cd54: xor eax, eax
        R.sub((R.esi >>> 0), 0x1, 32); // 93cd56: cmp esi, 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 93cd59: mov dword ptr [esp + 0x14], eax
        R.m.w16(((R.edx + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93cd5d: mov word ptr [edx + 6], ax
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 93cd61: mov ecx, dword ptr [ebx]
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 93cd63: movsx edx, word ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 93cd66: mov ecx, dword ptr [esp + 0x4c]
        R.m.w16(((R.ecx + R.edx * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93cd6a: mov word ptr [ecx + edx*2], ax
        if (R.cLE) { pc = 0x93cdc7; continue; } // 93cd6e: jle 0x93cdc7
        pc = 0x93cd70; continue;
      case 0x93cd70:
        R.edx = (((R.esi + -0x1) | 0)) | 0; // 93cd70: lea edx, [esi - 1]
        R.eax = (((R.ebx + 0x4) | 0)) | 0; // 93cd73: lea eax, [ebx + 4]
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.edx >>> 0)); // 93cd76: mov dword ptr [esp + 0x70], edx
        pc = 0x93cd7a; continue;
      case 0x93cd7a:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 93cd7a: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + -0x4) | 0) >>> 0)) | 0; // 93cd7c: mov edx, dword ptr [eax - 4]
        R.edi = (((R.m.u16(((R.edx) | 0) >>> 0)) << 16 >> 16)) | 0; // 93cd7f: movsx edi, word ptr [edx]
        R.ecx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 93cd82: movsx ecx, word ptr [ecx]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93cd85: mov edx, dword ptr [esp + 0x1c]
        R.edi = (((R.m.u16(((R.edx + R.edi * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93cd89: movsx edi, word ptr [edx + edi*2]
        R.ecx = (((R.m.u16(((R.edx + R.ecx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93cd8d: movsx ecx, word ptr [edx + ecx*2]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 93cd91: sub ecx, edi
        if (!R.sf) { pc = 0x93cd97; continue; } // 93cd93: jns 0x93cd97
        pc = 0x93cd95; continue;
      case 0x93cd95:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 93cd95: neg ecx
        pc = 0x93cd97; continue;
      case 0x93cd97:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x74) | 0) >>> 0), 32); // 93cd97: cmp ecx, dword ptr [esp + 0x74]
        if (R.cLE) { pc = 0x93cda1; continue; } // 93cd9b: jle 0x93cda1
        pc = 0x93cd9d; continue;
      case 0x93cd9d:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.incdec(R.m.u32(((R.esp + 0x14) | 0) >>> 0), 1, 32)); // 93cd9d: inc dword ptr [esp + 0x14]
        pc = 0x93cda1; continue;
      case 0x93cda1:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 93cda1: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93cda3: mov edx, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 93cda7: mov edi, dword ptr [esp + 0x4c]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 93cdab: add eax, 4
        R.m.w16(((R.ecx + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93cdae: mov word ptr [ecx + 6], dx
        R.ecx = (R.m.u32(((R.eax + -0x4) | 0) >>> 0)) | 0; // 93cdb2: mov ecx, dword ptr [eax - 4]
        R.ecx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 93cdb5: movsx ecx, word ptr [ecx]
        R.m.w16(((R.edi + R.ecx * 2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93cdb8: mov word ptr [edi + ecx*2], dx
        R.ecx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 93cdbc: mov ecx, dword ptr [esp + 0x70]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 93cdc0: dec ecx
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.ecx >>> 0)); // 93cdc1: mov dword ptr [esp + 0x70], ecx
        if (!R.zf) { pc = 0x93cd7a; continue; } // 93cdc5: jne 0x93cd7a
        pc = 0x93cdc7; continue;
      case 0x93cdc7:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 93cdc7: test esi, esi
        if (R.cLE) { pc = 0x93ce42; continue; } // 93cdc9: jle 0x93ce42
        pc = 0x93cdcb; continue;
      case 0x93cdcb:
        R.edi = ((R.ebx >>> 0)) | 0; // 93cdcb: mov edi, ebx
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.esi >>> 0)); // 93cdcd: mov dword ptr [esp + 0x70], esi
        pc = 0x93cdd1; continue;
      case 0x93cdd1:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 93cdd1: mov ecx, dword ptr [edi]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93cdd3: mov ax, word ptr [ecx + 2]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 93cdd7: test ax, ax
        if (R.cL) { pc = 0x93cdf2; continue; } // 93cdda: jl 0x93cdf2
        pc = 0x93cddc; continue;
      case 0x93cddc:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93cddc: movsx edx, ax
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 93cddf: mov eax, dword ptr [esp + 0x4c]
        R.eax = (((R.m.u16(((R.eax + R.edx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93cde3: movsx eax, word ptr [eax + edx*2]
        pc = 0x93cdf5; continue; // 93cde7: jmp 0x93cdf5
      case 0x93cde9:
        R.edi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 93cde9: mov edi, dword ptr [esp + 0x40]
        pc = 0x93ca46; continue; // 93cded: jmp 0x93ca46
      case 0x93cdf2:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 93cdf2: or eax, 0xffffffff
        pc = 0x93cdf5; continue;
      case 0x93cdf5:
        R.m.w16(((R.ecx + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93cdf5: mov word ptr [ecx + 8], ax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 93cdf9: mov eax, dword ptr [edi]
        R.logic(R.m.u8(((R.eax + 0xc) | 0) >>> 0) & 0x4, 8); // 93cdfb: test byte ptr [eax + 0xc], 4
        if (R.zf) { pc = 0x93ce2e; continue; } // 93cdff: je 0x93ce2e
        pc = 0x93ce01; continue;
      case 0x93ce01:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 93ce01: mov ecx, dword ptr [esp + 0x54]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 93ce05: test ecx, ecx
        if (R.zf) { pc = 0x93ce16; continue; } // 93ce07: je 0x93ce16
        pc = 0x93ce09; continue;
      case 0x93ce09:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 93ce09: mov edx, dword ptr [edi]
        R.eax = (0x270f) | 0; // 93ce0b: mov eax, 0x270f
        R.m.w16(((R.edx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93ce10: mov word ptr [edx + 4], ax
        pc = 0x93ce34; continue; // 93ce14: jmp 0x93ce34
      case 0x93ce16:
        R.ecx = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 93ce16: movsx ecx, word ptr [eax]
        R.push((R.ecx >>> 0)); // 93ce19: push ecx
        R.push((R.ebp >>> 0)); // 93ce1a: push ebp
        R.call(0x933b20, { n: 2, thisEcx: false, calleeClean: false }); // 93ce1b: call 0x933b20
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 93ce20: mov edx, dword ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93ce22: add esp, 8
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93ce25: movsx eax, ax
        R.m.w16(((R.edx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93ce28: mov word ptr [edx + 4], ax
        pc = 0x93ce34; continue; // 93ce2c: jmp 0x93ce34
      case 0x93ce2e:
        R.m.w16(((R.eax + 0x4) | 0) >>> 0, 0xffff); // 93ce2e: mov word ptr [eax + 4], 0xffff
        pc = 0x93ce34; continue;
      case 0x93ce34:
        R.eax = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 93ce34: mov eax, dword ptr [esp + 0x70]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 93ce38: add edi, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 93ce3b: dec eax
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 93ce3c: mov dword ptr [esp + 0x70], eax
        if (!R.zf) { pc = 0x93cdd1; continue; } // 93ce40: jne 0x93cdd1
        pc = 0x93ce42; continue;
      case 0x93ce42:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93ce42: xor eax, eax
        R.sub((R.esi >>> 0), 0x1, 32); // 93ce44: cmp esi, 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 93ce47: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x1); // 93ce4b: mov dword ptr [esp + 0x20], 1
        if (R.cLE) { pc = 0x93cf3b; continue; } // 93ce53: jle 0x93cf3b
        pc = 0x93ce59; continue;
      case 0x93ce59:
        R.ecx = (0x4) | 0; // 93ce59: mov ecx, 4
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 93ce5e: mov dword ptr [esp + 0x34], ecx
        pc = 0x93ce62; continue;
      case 0x93ce62:
        R.eax = (R.m.u32(((R.ebx + R.eax * 4) | 0) >>> 0)) | 0; // 93ce62: mov eax, dword ptr [ebx + eax*4]
        R.edx = (R.m.u32(((R.ecx + R.ebx) | 0) >>> 0)) | 0; // 93ce65: mov edx, dword ptr [ecx + ebx]
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 93ce68: mov dword ptr [esp + 0x70], eax
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.edx >>> 0)); // 93ce6c: mov dword ptr [esp + 0x6c], edx
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93ce70: mov di, word ptr [eax + 6]
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.edx + 0x6) | 0) >>> 0), 16); // 93ce74: cmp di, word ptr [edx + 6]
        if (!R.zf) { pc = 0x93cf1b; continue; } // 93ce78: jne 0x93cf1b
        pc = 0x93ce7e; continue;
      case 0x93ce7e:
        R.ecx = (((R.m.u16(((R.edx) | 0) >>> 0)) << 16 >> 16)) | 0; // 93ce7e: movsx ecx, word ptr [edx]
        R.eax = (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93ce81: movsx eax, word ptr [eax + 2]
        R.edi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93ce85: mov edi, dword ptr [esp + 0x44]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 93ce89: xor ebx, ebx
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 93ce8b: shl ecx, 1
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 93ce8d: shl eax, 1
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93ce8f: mov dx, word ptr [ecx + edi]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + R.edi) | 0) >>> 0), 16); // 93ce93: cmp dx, word ptr [eax + edi]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93ce97: mov edx, dword ptr [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93ce9b: mov cx, word ptr [ecx + edx]
        R.ebx = ((R.ebx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 93ce9f: setg bl
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + R.edx) | 0) >>> 0), 16); // 93cea2: cmp cx, word ptr [eax + edx]
        R.edi = ((R.ebx >>> 0)) | 0; // 93cea6: mov edi, ebx
        if (R.zf) { pc = 0x93cf89; continue; } // 93cea8: je 0x93cf89
        pc = 0x93ceae; continue;
      case 0x93ceae:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 93ceae: test edi, edi
        if (R.zf) { pc = 0x93cf70; continue; } // 93ceb0: je 0x93cf70
        pc = 0x93ceb6; continue;
      case 0x93ceb6:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93ceb6: mov ecx, dword ptr [esp + 0x34]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 93ceba: test ecx, ecx
        if (R.zf) { pc = 0x93cecd; continue; } // 93cebc: je 0x93cecd
        pc = 0x93cebe; continue;
      case 0x93cebe:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93cebe: mov edx, dword ptr [esp + 0x20]
        R.eax = (((R.esi + -0x1) | 0)) | 0; // 93cec2: lea eax, [esi - 1]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 93cec5: cmp edx, eax
        if (!R.zf) { pc = 0x93cf8d; continue; } // 93cec7: jne 0x93cf8d
        pc = 0x93cecd; continue;
      case 0x93cecd:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93cecd: mov eax, dword ptr [esp + 0x14]
        pc = 0x93ced1; continue;
      case 0x93ced1:
        R.edx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 93ced1: mov edx, dword ptr [esp + 0x70]
        R.ebx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 93ced5: mov ebx, dword ptr [esp + 0x58]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edx + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93ced9: mov di, word ptr [edx + 0xc]
        R.edx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 93cedd: mov edx, dword ptr [esp + 0x6c]
        R.m.w16(((R.edx + 0xc) | 0) >>> 0, R.logic(R.m.u16(((R.edx + 0xc) | 0) >>> 0) | ((R.edi >>> 0) & 0xffff), 16)); // 93cee1: or word ptr [edx + 0xc], di
        R.edx = (R.m.u32(((R.ecx + R.ebx) | 0) >>> 0)) | 0; // 93cee5: mov edx, dword ptr [ecx + ebx]
        R.sub(R.m.u16(((R.edx + 0x4) | 0) >>> 0), 0x0, 16); // 93cee8: cmp word ptr [edx + 4], 0
        if (!R.cL) { pc = 0x93cefa; continue; } // 93ceed: jge 0x93cefa
        pc = 0x93ceef; continue;
      case 0x93ceef:
        R.edi = (R.m.u32(((R.ebx + R.eax * 4) | 0) >>> 0)) | 0; // 93ceef: mov edi, dword ptr [ebx + eax*4]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93cef2: mov di, word ptr [edi + 4]
        R.m.w16(((R.edx + 0x4) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93cef6: mov word ptr [edx + 4], di
        pc = 0x93cefa; continue;
      case 0x93cefa:
        R.edx = (R.m.u32(((R.ebx + R.eax * 4) | 0) >>> 0)) | 0; // 93cefa: mov edx, dword ptr [ebx + eax*4]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edx + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93cefd: mov di, word ptr [edx + 8]
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 93cf01: test di, di
        if (R.cL) { pc = 0x93cf14; continue; } // 93cf04: jl 0x93cf14
        pc = 0x93cf06; continue;
      case 0x93cf06:
        R.edx = (R.m.u32(((R.ecx + R.ebx) | 0) >>> 0)) | 0; // 93cf06: mov edx, dword ptr [ecx + ebx]
        R.sub(R.m.u16(((R.edx + 0x8) | 0) >>> 0), 0x0, 16); // 93cf09: cmp word ptr [edx + 8], 0
        if (!R.cL) { pc = 0x93cf14; continue; } // 93cf0e: jge 0x93cf14
        pc = 0x93cf10; continue;
      case 0x93cf10:
        R.m.w16(((R.edx + 0x8) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93cf10: mov word ptr [edx + 8], di
        pc = 0x93cf14; continue;
      case 0x93cf14:
        R.eax = (R.m.u32(((R.ebx + R.eax * 4) | 0) >>> 0)) | 0; // 93cf14: mov eax, dword ptr [ebx + eax*4]
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, R.logic(R.m.u8(((R.eax + 0xc) | 0) >>> 0) | 0x1, 8)); // 93cf17: or byte ptr [eax + 0xc], 1
        pc = 0x93cf1b; continue;
      case 0x93cf1b:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93cf1b: mov eax, dword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 93cf1f: mov dword ptr [esp + 0x14], eax
        pc = 0x93cf23; continue;
      case 0x93cf23:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93cf23: mov edx, dword ptr [esp + 0x20]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 93cf27: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 93cf2a: inc edx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 93cf2b: mov dword ptr [esp + 0x34], ecx
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 93cf2f: cmp edx, esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 93cf31: mov dword ptr [esp + 0x20], edx
        if (R.cL) { pc = 0x93ce62; continue; } // 93cf35: jl 0x93ce62
        pc = 0x93cf3b; continue;
      case 0x93cf3b:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 93cf3b: xor edi, edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 93cf3d: test esi, esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 93cf3f: mov dword ptr [esp + 0x14], edi
        if (R.cLE) { pc = 0x93d016; continue; } // 93cf43: jle 0x93d016
        pc = 0x93cf49; continue;
      case 0x93cf49:
        R.ecx = ((R.ebx >>> 0)) | 0; // 93cf49: mov ecx, ebx
        R.edx = ((R.ebx >>> 0)) | 0; // 93cf4b: mov edx, ebx
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.esi >>> 0)); // 93cf4d: mov dword ptr [esp + 0x70], esi
        pc = 0x93cf51; continue;
      case 0x93cf51:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 93cf51: mov eax, dword ptr [ecx]
        R.logic(R.m.u8(((R.eax + 0xc) | 0) >>> 0) & 0x1, 8); // 93cf53: test byte ptr [eax + 0xc], 1
        if (!R.zf) { pc = 0x93cfee; continue; } // 93cf57: jne 0x93cfee
        pc = 0x93cf5d; continue;
      case 0x93cf5d:
        R.m.w16(((R.eax + 0xa) | 0) >>> 0, 0xffff); // 93cf5d: mov word ptr [eax + 0xa], 0xffff
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 93cf63: mov eax, dword ptr [ecx]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 93cf65: mov dword ptr [edx], eax
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 93cf67: inc edi
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 93cf68: add edx, 4
        pc = 0x93d000; continue; // 93cf6b: jmp 0x93d000
      case 0x93cf70:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93cf70: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93cf74: test eax, eax
        if (R.zf) { pc = 0x93cfe8; continue; } // 93cf76: je 0x93cfe8
        pc = 0x93cf78; continue;
      case 0x93cf78:
        R.ecx = (((R.esi + -0x1) | 0)) | 0; // 93cf78: lea ecx, [esi - 1]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 93cf7b: cmp eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93cf7d: mov ecx, dword ptr [esp + 0x34]
        if (!R.zf) { pc = 0x93ced1; continue; } // 93cf81: jne 0x93ced1
        pc = 0x93cf87; continue;
      case 0x93cf87:
        pc = 0x93cf99; continue; // 93cf87: jmp 0x93cf99
      case 0x93cf89:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93cf89: mov ecx, dword ptr [esp + 0x34]
        pc = 0x93cf8d; continue;
      case 0x93cf8d:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 93cf8d: test edi, edi
        if (R.zf) { pc = 0x93cecd; continue; } // 93cf8f: je 0x93cecd
        pc = 0x93cf95; continue;
      case 0x93cf95:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93cf95: mov eax, dword ptr [esp + 0x14]
        pc = 0x93cf99; continue;
      case 0x93cf99:
        R.edx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 93cf99: mov edx, dword ptr [esp + 0x6c]
        R.ebx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 93cf9d: mov ebx, dword ptr [esp + 0x58]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edx + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93cfa1: mov di, word ptr [edx + 0xc]
        R.edx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 93cfa5: mov edx, dword ptr [esp + 0x70]
        R.m.w16(((R.edx + 0xc) | 0) >>> 0, R.logic(R.m.u16(((R.edx + 0xc) | 0) >>> 0) | ((R.edi >>> 0) & 0xffff), 16)); // 93cfa9: or word ptr [edx + 0xc], di
        R.edx = (R.m.u32(((R.ebx + R.eax * 4) | 0) >>> 0)) | 0; // 93cfad: mov edx, dword ptr [ebx + eax*4]
        R.sub(R.m.u16(((R.edx + 0x4) | 0) >>> 0), 0x0, 16); // 93cfb0: cmp word ptr [edx + 4], 0
        if (!R.cL) { pc = 0x93cfc2; continue; } // 93cfb5: jge 0x93cfc2
        pc = 0x93cfb7; continue;
      case 0x93cfb7:
        R.edi = (R.m.u32(((R.ecx + R.ebx) | 0) >>> 0)) | 0; // 93cfb7: mov edi, dword ptr [ecx + ebx]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93cfba: mov di, word ptr [edi + 4]
        R.m.w16(((R.edx + 0x4) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93cfbe: mov word ptr [edx + 4], di
        pc = 0x93cfc2; continue;
      case 0x93cfc2:
        R.edx = (R.m.u32(((R.ecx + R.ebx) | 0) >>> 0)) | 0; // 93cfc2: mov edx, dword ptr [ecx + ebx]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edx + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93cfc5: mov di, word ptr [edx + 8]
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 93cfc9: test di, di
        if (R.cL) { pc = 0x93cfdc; continue; } // 93cfcc: jl 0x93cfdc
        pc = 0x93cfce; continue;
      case 0x93cfce:
        R.edx = (R.m.u32(((R.ebx + R.eax * 4) | 0) >>> 0)) | 0; // 93cfce: mov edx, dword ptr [ebx + eax*4]
        R.sub(R.m.u16(((R.edx + 0x8) | 0) >>> 0), 0x0, 16); // 93cfd1: cmp word ptr [edx + 8], 0
        if (!R.cL) { pc = 0x93cfdc; continue; } // 93cfd6: jge 0x93cfdc
        pc = 0x93cfd8; continue;
      case 0x93cfd8:
        R.m.w16(((R.edx + 0x8) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93cfd8: mov word ptr [edx + 8], di
        pc = 0x93cfdc; continue;
      case 0x93cfdc:
        R.edx = (R.m.u32(((R.ecx + R.ebx) | 0) >>> 0)) | 0; // 93cfdc: mov edx, dword ptr [ecx + ebx]
        R.m.w8(((R.edx + 0xc) | 0) >>> 0, R.logic(R.m.u8(((R.edx + 0xc) | 0) >>> 0) | 0x1, 8)); // 93cfdf: or byte ptr [edx + 0xc], 1
        pc = 0x93cf23; continue; // 93cfe3: jmp 0x93cf23
      case 0x93cfe8:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93cfe8: mov ecx, dword ptr [esp + 0x34]
        pc = 0x93cf99; continue; // 93cfec: jmp 0x93cf99
      case 0x93cfee:
        R.eax = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 93cfee: movsx eax, word ptr [eax]
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93cff1: mov esi, dword ptr [esp + 0x2c]
        R.eax = (((R.esi + R.eax * 2) | 0)) | 0; // 93cff5: lea eax, [esi + eax*2]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x64) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93cff8: mov si, word ptr [esp + 0x64]
        R.m.w16(((R.eax) | 0) >>> 0, R.logic(R.m.u16(((R.eax) | 0) >>> 0) | ((R.esi >>> 0) & 0xffff), 16)); // 93cffd: or word ptr [eax], si
        pc = 0x93d000; continue;
      case 0x93d000:
        R.eax = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 93d000: mov eax, dword ptr [esp + 0x70]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 93d004: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 93d007: dec eax
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 93d008: mov dword ptr [esp + 0x70], eax
        if (!R.zf) { pc = 0x93cf51; continue; } // 93d00c: jne 0x93cf51
        pc = 0x93d012; continue;
      case 0x93d012:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 93d012: mov dword ptr [esp + 0x14], edi
        pc = 0x93d016; continue;
      case 0x93d016:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93d016: xor eax, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 93d018: test edi, edi
        if (R.cLE) { pc = 0x93d728; continue; } // 93d01a: jle 0x93d728
        pc = 0x93d020; continue;
      case 0x93d020:
        R.edx = ((R.ebx >>> 0)) | 0; // 93d020: mov edx, ebx
        pc = 0x93d022; continue;
      case 0x93d022:
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 93d022: mov ecx, dword ptr [edx]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d024: mov cx, word ptr [ecx + 8]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 93d028: test cx, cx
        if (R.cL) { pc = 0x93d03f; continue; } // 93d02b: jl 0x93d03f
        pc = 0x93d02d; continue;
      case 0x93d02d:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93d02d: movsx ecx, cx
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 93d030: mov ecx, dword ptr [ebx + ecx*4]
        R.esi = (((R.m.u16(((R.ecx + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d033: movsx esi, word ptr [ecx + 8]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 93d037: cmp esi, eax
        if (R.zf) { pc = 0x93d03f; continue; } // 93d039: je 0x93d03f
        pc = 0x93d03b; continue;
      case 0x93d03b:
        R.m.w16(((R.ecx + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93d03b: mov word ptr [ecx + 0xa], ax
        pc = 0x93d03f; continue;
      case 0x93d03f:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 93d03f: inc eax
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 93d040: add edx, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 93d043: cmp eax, edi
        if (R.cL) { pc = 0x93d022; continue; } // 93d045: jl 0x93d022
        pc = 0x93d047; continue;
      case 0x93d047:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 93d047: test edi, edi
        if (R.cLE) { pc = 0x93d728; continue; } // 93d049: jle 0x93d728
        pc = 0x93d04f; continue;
      case 0x93d04f:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 93d04f: mov eax, dword ptr [ebx]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 93d051: xor edx, edx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 93d053: mov dword ptr [esp + 0x38], edx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 93d057: mov dword ptr [esp + 0x3c], edx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d05b: mov cx, word ptr [eax]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d05e: mov ax, word ptr [eax + 4]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 93d062: cmp ax, dx
        if (R.cL) { pc = 0x93d08f; continue; } // 93d065: jl 0x93d08f
        pc = 0x93d067; continue;
      case 0x93d067:
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 93d067: cmp word ptr [esp + 0x18], dx
        R.edx = (0x934480) | 0; // 93d06c: mov edx, 0x934480
        if (!R.zf) { pc = 0x93d078; continue; } // 93d071: jne 0x93d078
        pc = 0x93d073; continue;
      case 0x93d073:
        R.edx = (0x9344e0) | 0; // 93d073: mov edx, 0x9344e0
        pc = 0x93d078; continue;
      case 0x93d078:
        R.esi = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93d078: movsx esi, cx
        R.push((R.eax >>> 0)); // 93d07b: push eax
        R.eax = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 93d07c: mov eax, dword ptr [esp + 0x88]
        R.push((R.esi >>> 0)); // 93d083: push esi
        R.push(0x1); // 93d084: push 1
        R.push((R.eax >>> 0)); // 93d086: push eax
        R.push((R.ebp >>> 0)); // 93d087: push ebp
        R.callInd((R.edx >>> 0)); // 93d088: call edx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 93d08a: add esp, 0x14
        pc = 0x93d0b4; continue; // 93d08d: jmp 0x93d0b4
      case 0x93d08f:
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 93d08f: cmp word ptr [esp + 0x18], dx
        R.eax = (0x934440) | 0; // 93d094: mov eax, 0x934440
        if (!R.zf) { pc = 0x93d0a0; continue; } // 93d099: jne 0x93d0a0
        pc = 0x93d09b; continue;
      case 0x93d09b:
        R.eax = (0x934460) | 0; // 93d09b: mov eax, 0x934460
        pc = 0x93d0a0; continue;
      case 0x93d0a0:
        R.esi = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93d0a0: movsx esi, cx
        R.ecx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 93d0a3: mov ecx, dword ptr [esp + 0x84]
        R.push((R.esi >>> 0)); // 93d0aa: push esi
        R.push(0x1); // 93d0ab: push 1
        R.push((R.ecx >>> 0)); // 93d0ad: push ecx
        R.push((R.ebp >>> 0)); // 93d0ae: push ebp
        R.callInd((R.eax >>> 0)); // 93d0af: call eax
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93d0b1: add esp, 0x10
        pc = 0x93d0b4; continue;
      case 0x93d0b4:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93d0b4: mov eax, dword ptr [esp + 0x2c]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d0b8: mov dx, word ptr [esp + 0x30]
        R.push((R.ebp >>> 0)); // 93d0bd: push ebp
        R.m.w16(((R.eax + R.esi * 2) | 0) >>> 0, R.logic(R.m.u16(((R.eax + R.esi * 2) | 0) >>> 0) | ((R.edx >>> 0) & 0xffff), 16)); // 93d0be: or word ptr [eax + esi*2], dx
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 93d0c2: mov eax, dword ptr [ebx]
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, R.logic(R.m.u8(((R.eax + 0xc) | 0) >>> 0) | 0x2, 8)); // 93d0c4: or byte ptr [eax + 0xc], 2
        R.call(0x9340a0, { n: 1, thisEcx: false, calleeClean: false }); // 93d0c8: call 0x9340a0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93d0cd: add esp, 4
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 93d0d0: xor esi, esi
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 93d0d2: test edi, edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 93d0d4: mov dword ptr [esp + 0x20], esi
        if (R.cLE) { pc = 0x93d588; continue; } // 93d0d8: jle 0x93d588
        pc = 0x93d0de; continue;
      case 0x93d0de:
        pc = 0x93d0e4; continue; // 93d0de: jmp 0x93d0e4
      case 0x93d0e0:
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93d0e0: mov esi, dword ptr [esp + 0x20]
        pc = 0x93d0e4; continue;
      case 0x93d0e4:
        R.eax = (R.m.u32(((R.ebx + R.esi * 4) | 0) >>> 0)) | 0; // 93d0e4: mov eax, dword ptr [ebx + esi*4]
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 93d0e7: or edx, 0xffffffff
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0xffffffff); // 93d0ea: mov dword ptr [esp + 0x28], 0xffffffff
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d0f2: mov cx, word ptr [eax]
        R.m.w16(((R.esp + 0x34) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 93d0f5: mov word ptr [esp + 0x34], cx
        R.ecx = (((R.m.u16(((R.eax + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d0fa: movsx ecx, word ptr [eax + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 93d0fe: test ecx, ecx
        if (R.cL) { pc = 0x93d113; continue; } // 93d100: jl 0x93d113
        pc = 0x93d102; continue;
      case 0x93d102:
        R.edi = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 93d102: mov edi, dword ptr [ebx + ecx*4]
        R.logic(R.m.u8(((R.edi + 0xc) | 0) >>> 0) & 0x2, 8); // 93d105: test byte ptr [edi + 0xc], 2
        if (R.zf) { pc = 0x93d10f; continue; } // 93d109: je 0x93d10f
        pc = 0x93d10b; continue;
      case 0x93d10b:
        R.edx = ((R.ecx >>> 0)) | 0; // 93d10b: mov edx, ecx
        pc = 0x93d113; continue; // 93d10d: jmp 0x93d113
      case 0x93d10f:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 93d10f: mov dword ptr [esp + 0x28], ecx
        pc = 0x93d113; continue;
      case 0x93d113:
        R.ecx = (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d113: movsx ecx, word ptr [eax + 0xa]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 93d117: test ecx, ecx
        if (R.cL) { pc = 0x93d140; continue; } // 93d119: jl 0x93d140
        pc = 0x93d11b; continue;
      case 0x93d11b:
        R.edi = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 93d11b: mov edi, dword ptr [ebx + ecx*4]
        R.logic(R.m.u8(((R.edi + 0xc) | 0) >>> 0) & 0x2, 8); // 93d11e: test byte ptr [edi + 0xc], 2
        if (R.zf) { pc = 0x93d130; continue; } // 93d122: je 0x93d130
        pc = 0x93d124; continue;
      case 0x93d124:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 93d124: test edx, edx
        if (R.cL) { pc = 0x93d12c; continue; } // 93d126: jl 0x93d12c
        pc = 0x93d128; continue;
      case 0x93d128:
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 93d128: cmp edx, ecx
        if (!R.cLE) { pc = 0x93d140; continue; } // 93d12a: jg 0x93d140
        pc = 0x93d12c; continue;
      case 0x93d12c:
        R.edx = ((R.ecx >>> 0)) | 0; // 93d12c: mov edx, ecx
        pc = 0x93d140; continue; // 93d12e: jmp 0x93d140
      case 0x93d130:
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 93d130: mov edi, dword ptr [esp + 0x28]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 93d134: test edi, edi
        if (R.cL) { pc = 0x93d13c; continue; } // 93d136: jl 0x93d13c
        pc = 0x93d138; continue;
      case 0x93d138:
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 93d138: cmp edi, ecx
        if (R.cL) { pc = 0x93d140; continue; } // 93d13a: jl 0x93d140
        pc = 0x93d13c; continue;
      case 0x93d13c:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 93d13c: mov dword ptr [esp + 0x28], ecx
        pc = 0x93d140; continue;
      case 0x93d140:
        R.logic(R.m.u8(((R.eax + 0xc) | 0) >>> 0) & 0x2, 8); // 93d140: test byte ptr [eax + 0xc], 2
        if (!R.zf) { pc = 0x93d29e; continue; } // 93d144: jne 0x93d29e
        pc = 0x93d14a; continue;
      case 0x93d14a:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 93d14a: test edx, edx
        if (R.cL) { pc = 0x93d188; continue; } // 93d14c: jl 0x93d188
        pc = 0x93d14e; continue;
      case 0x93d14e:
        R.ecx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 93d14e: mov ecx, dword ptr [ebx + edx*4]
        R.edi = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 93d151: mov edi, dword ptr [esp + 0x84]
        R.eax = (((R.m.u16(((R.esp + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d158: movsx eax, word ptr [esp + 0x34]
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d15d: movsx edx, word ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93d160: mov ecx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 93d164: push eax
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 93d165: mov eax, dword ptr [esp + 0x4c]
        R.push((R.edx >>> 0)); // 93d169: push edx
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93d16a: mov edx, dword ptr [esp + 0x24]
        R.push(0x6c); // 93d16e: push 0x6c
        R.push(0x42); // 93d170: push 0x42
        R.push(0x1); // 93d172: push 1
        R.push(0x40); // 93d174: push 0x40
        R.push((R.eax >>> 0)); // 93d176: push eax
        R.push((R.ecx >>> 0)); // 93d177: push ecx
        R.push((R.edx >>> 0)); // 93d178: push edx
        R.push((R.edi >>> 0)); // 93d179: push edi
        R.push((R.ebp >>> 0)); // 93d17a: push ebp
        R.call(0x933da0, { n: 11, thisEcx: false, calleeClean: false }); // 93d17b: call 0x933da0
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 93d180: add esp, 0x2c
        pc = 0x93d242; continue; // 93d183: jmp 0x93d242
      case 0x93d188:
        R.eax = (R.m.u32(((R.ebx + R.esi * 4 + -0x4) | 0) >>> 0)) | 0; // 93d188: mov eax, dword ptr [ebx + esi*4 - 4]
        R.sub((R.esi >>> 0), 0x1, 32); // 93d18c: cmp esi, 1
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d18f: mov ax, word ptr [eax]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 93d192: mov dword ptr [esp + 0x50], eax
        if (R.cLE) { pc = 0x93d216; continue; } // 93d196: jle 0x93d216
        pc = 0x93d198; continue;
      case 0x93d198:
        R.ecx = (R.m.u32(((R.ebx + R.esi * 4 + -0x8) | 0) >>> 0)) | 0; // 93d198: mov ecx, dword ptr [ebx + esi*4 - 8]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93d19c: mov edi, dword ptr [esp + 0x1c]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93d1a0: movsx eax, ax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d1a3: mov dx, word ptr [ecx]
        R.ecx = (((R.m.u16(((R.esp + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d1a6: movsx ecx, word ptr [esp + 0x34]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 93d1ab: shl ecx, 1
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 93d1ad: shl eax, 1
        R.m.w16(((R.esp + 0x6c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93d1af: mov word ptr [esp + 0x6c], dx
        R.edx = (((R.m.u16(((R.ecx + R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d1b4: movsx edx, word ptr [ecx + edi]
        R.edi = (((R.m.u16(((R.eax + R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d1b8: movsx edi, word ptr [eax + edi]
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 93d1bc: sub edx, edi
        if (!R.sf) { pc = 0x93d1c2; continue; } // 93d1be: jns 0x93d1c2
        pc = 0x93d1c0; continue;
      case 0x93d1c0:
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 93d1c0: neg edx
        pc = 0x93d1c2; continue;
      case 0x93d1c2:
        R.edi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93d1c2: mov edi, dword ptr [esp + 0x44]
        R.ecx = (((R.m.u16(((R.ecx + R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d1c6: movsx ecx, word ptr [ecx + edi]
        R.edi = (((R.m.u16(((R.eax + R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d1ca: movsx edi, word ptr [eax + edi]
        R.eax = ((R.ecx >>> 0)) | 0; // 93d1ce: mov eax, ecx
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 93d1d0: sub eax, edi
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 93d1d2: mov dword ptr [esp + 0x70], eax
        if (!R.sf) { pc = 0x93d1de; continue; } // 93d1d6: jns 0x93d1de
        pc = 0x93d1d8; continue;
      case 0x93d1d8:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 93d1d8: neg eax
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 93d1da: mov dword ptr [esp + 0x70], eax
        pc = 0x93d1de; continue;
      case 0x93d1de:
        R.eax = (((R.m.u16(((R.esp + 0x6c) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d1de: movsx eax, word ptr [esp + 0x6c]
        R.edi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93d1e3: mov edi, dword ptr [esp + 0x44]
        R.eax = (((R.m.u16(((R.edi + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d1e7: movsx eax, word ptr [edi + eax*2]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 93d1eb: sub ecx, eax
        if (!R.sf) { pc = 0x93d1f1; continue; } // 93d1ed: jns 0x93d1f1
        pc = 0x93d1ef; continue;
      case 0x93d1ef:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 93d1ef: neg ecx
        pc = 0x93d1f1; continue;
      case 0x93d1f1:
        R.sub((R.edx >>> 0), R.m.u32(((R.esp + 0x78) | 0) >>> 0), 32); // 93d1f1: cmp edx, dword ptr [esp + 0x78]
        if (R.cLE) { pc = 0x93d212; continue; } // 93d1f5: jle 0x93d212
        pc = 0x93d1f7; continue;
      case 0x93d1f7:
        R.eax = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 93d1f7: mov eax, dword ptr [esp + 0x70]
        R.edx = (R.add((R.edx >>> 0), (R.edx >>> 0), 32)) | 0; // 93d1fb: add edx, edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 93d1fd: cmp eax, edx
        if (R.cLE) { pc = 0x93d212; continue; } // 93d1ff: jle 0x93d212
        pc = 0x93d201; continue;
      case 0x93d201:
        R.edx = R.eax < 0 ? -1 : 0; // 93d201: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x7, 32)) | 0; // 93d202: and edx, 7
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 93d205: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x3, 32)) | 0; // 93d207: sar eax, 3
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 93d20a: cmp ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 93d20c: mov eax, dword ptr [esp + 0x6c]
        if (R.cL) { pc = 0x93d216; continue; } // 93d210: jl 0x93d216
        pc = 0x93d212; continue;
      case 0x93d212:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 93d212: mov eax, dword ptr [esp + 0x50]
        pc = 0x93d216; continue;
      case 0x93d216:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93d216: mov ecx, dword ptr [esp + 0x34]
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93d21a: mov edx, dword ptr [esp + 0x38]
        R.edi = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 93d21e: mov edi, dword ptr [esp + 0x84]
        R.push((R.ecx >>> 0)); // 93d225: push ecx
        R.push((R.eax >>> 0)); // 93d226: push eax
        R.eax = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 93d227: mov eax, dword ptr [ebx + edx*4]
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 93d22a: mov edx, dword ptr [esp + 0x50]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d22e: mov cx, word ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93d231: mov eax, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 93d235: push ecx
        R.push((R.edx >>> 0)); // 93d236: push edx
        R.push((R.eax >>> 0)); // 93d237: push eax
        R.push((R.edi >>> 0)); // 93d238: push edi
        R.push((R.ebp >>> 0)); // 93d239: push ebp
        R.call(0x933e50, { n: 7, thisEcx: false, calleeClean: false }); // 93d23a: call 0x933e50
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 93d23f: add esp, 0x1c
        pc = 0x93d242; continue;
      case 0x93d242:
        R.edx = (R.m.u32(((R.ebx + R.esi * 4 + -0x4) | 0) >>> 0)) | 0; // 93d242: mov edx, dword ptr [ebx + esi*4 - 4]
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93d246: mov ecx, dword ptr [esp + 0x34]
        R.push((R.ecx >>> 0)); // 93d24a: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93d24b: mov ecx, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d24f: mov ax, word ptr [edx]
        R.push((R.eax >>> 0)); // 93d252: push eax
        R.push((R.ecx >>> 0)); // 93d253: push ecx
        R.push((R.edi >>> 0)); // 93d254: push edi
        R.push((R.ebp >>> 0)); // 93d255: push ebp
        R.call(0x9341e0, { n: 5, thisEcx: false, calleeClean: false }); // 93d256: call 0x9341e0
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 93d25b: mov eax, dword ptr [esp + 0x50]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 93d25f: add esp, 0x14
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 93d262: cmp eax, esi
        if (R.cLE) { pc = 0x93d281; continue; } // 93d264: jle 0x93d281
        pc = 0x93d266; continue;
      case 0x93d266:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93d266: mov edx, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((R.ebx + R.eax * 4) | 0) >>> 0)) | 0; // 93d26a: mov ecx, dword ptr [ebx + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93d26d: mov eax, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 93d271: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d272: mov dx, word ptr [ecx]
        R.push((R.edx >>> 0)); // 93d275: push edx
        R.push((R.eax >>> 0)); // 93d276: push eax
        R.push((R.edi >>> 0)); // 93d277: push edi
        R.push((R.ebp >>> 0)); // 93d278: push ebp
        R.call(0x934220, { n: 5, thisEcx: false, calleeClean: false }); // 93d279: call 0x934220
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 93d27e: add esp, 0x14
        pc = 0x93d281; continue;
      case 0x93d281:
        R.ecx = (((R.m.u16(((R.esp + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d281: movsx ecx, word ptr [esp + 0x34]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93d286: mov edx, dword ptr [esp + 0x2c]
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 93d28a: lea eax, [edx + ecx*2]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d28d: mov cx, word ptr [esp + 0x30]
        R.m.w16(((R.eax) | 0) >>> 0, R.logic(R.m.u16(((R.eax) | 0) >>> 0) | ((R.ecx >>> 0) & 0xffff), 16)); // 93d292: or word ptr [eax], cx
        R.eax = (R.m.u32(((R.ebx + R.esi * 4) | 0) >>> 0)) | 0; // 93d295: mov eax, dword ptr [ebx + esi*4]
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, R.logic(R.m.u8(((R.eax + 0xc) | 0) >>> 0) | 0x2, 8)); // 93d298: or byte ptr [eax + 0xc], 2
        pc = 0x93d2a5; continue; // 93d29c: jmp 0x93d2a5
      case 0x93d29e:
        R.edi = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 93d29e: mov edi, dword ptr [esp + 0x84]
        pc = 0x93d2a5; continue;
      case 0x93d2a5:
        R.edx = (R.m.u32(((R.ebx + R.esi * 4) | 0) >>> 0)) | 0; // 93d2a5: mov edx, dword ptr [ebx + esi*4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d2a8: mov ax, word ptr [edx + 4]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 93d2ac: test ax, ax
        if (R.cL) { pc = 0x93d3d3; continue; } // 93d2af: jl 0x93d3d3
        pc = 0x93d2b5; continue;
      case 0x93d2b5:
        R.sub((R.esi >>> 0), R.m.u32(((R.esp + 0x38) | 0) >>> 0), 32); // 93d2b5: cmp esi, dword ptr [esp + 0x38]
        if (R.zf) { pc = 0x93d3d3; continue; } // 93d2b9: je 0x93d3d3
        pc = 0x93d2bf; continue;
      case 0x93d2bf:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93d2bf: mov ecx, dword ptr [esp + 0x34]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93d2c3: mov edx, dword ptr [esp + 0x18]
        R.push((R.ecx >>> 0)); // 93d2c7: push ecx
        R.push((R.eax >>> 0)); // 93d2c8: push eax
        R.push((R.edx >>> 0)); // 93d2c9: push edx
        R.push((R.edi >>> 0)); // 93d2ca: push edi
        R.push((R.ebp >>> 0)); // 93d2cb: push ebp
        R.call(0x9340d0, { n: 5, thisEcx: false, calleeClean: false }); // 93d2cc: call 0x9340d0
        R.eax = (R.m.u32(((R.ebp + 0x432) | 0) >>> 0)) | 0; // 93d2d1: mov eax, dword ptr [ebp + 0x432]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 93d2d7: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93d2da: test eax, eax
        if (R.zf) { pc = 0x93d319; continue; } // 93d2dc: je 0x93d319
        pc = 0x93d2de; continue;
      case 0x93d2de:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93d2de: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93d2e2: mov eax, dword ptr [esp + 0x38]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 93d2e6: mov dword ptr [esp + 0x3c], eax
        R.esi = (((R.ecx + -0x1) | 0)) | 0; // 93d2ea: lea esi, [ecx - 1]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 93d2ed: cmp esi, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 93d2ef: mov dword ptr [esp + 0x20], esi
        if (R.cLE) { pc = 0x93d0e4; continue; } // 93d2f3: jle 0x93d0e4
        pc = 0x93d2f9; continue;
      case 0x93d2f9:
        R.ecx = ((R.esi >>> 0)) | 0; // 93d2f9: mov ecx, esi
        R.edx = (((R.ebx + R.esi * 4) | 0)) | 0; // 93d2fb: lea edx, [ebx + esi*4]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 93d2fe: sub ecx, eax
        R.esi = (R.sub((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 93d300: sub esi, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 93d302: mov dword ptr [esp + 0x20], esi
        pc = 0x93d306; continue;
      case 0x93d306:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 93d306: mov eax, dword ptr [edx]
        R.edx = (R.sub((R.edx >>> 0), 0x4, 32)) | 0; // 93d308: sub edx, 4
        R.m.w16(((R.eax + 0xc) | 0) >>> 0, R.logic(R.m.u16(((R.eax + 0xc) | 0) >>> 0) & 0xfffd, 16)); // 93d30b: and word ptr [eax + 0xc], 0xfffd
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 93d311: dec ecx
        if (!R.zf) { pc = 0x93d306; continue; } // 93d312: jne 0x93d306
        pc = 0x93d314; continue;
      case 0x93d314:
        pc = 0x93d0e4; continue; // 93d314: jmp 0x93d0e4
      case 0x93d319:
        R.eax = (R.m.u32(((R.ebp + 0x42e) | 0) >>> 0)) | 0; // 93d319: mov eax, dword ptr [ebp + 0x42e]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93d31f: test eax, eax
        if (R.zf) { pc = 0x93d3cf; continue; } // 93d321: je 0x93d3cf
        pc = 0x93d327; continue;
      case 0x93d327:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93d327: mov eax, dword ptr [esp + 0x38]
        R.edx = (R.m.u32(((R.ebx + R.eax * 4) | 0) >>> 0)) | 0; // 93d32b: mov edx, dword ptr [ebx + eax*4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 93d32e: inc eax
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 93d32f: cmp eax, esi
        R.ecx = (((R.m.u16(((R.edx) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d331: movsx ecx, word ptr [edx]
        R.edx = (R.m.u32(((R.ebx + R.esi * 4) | 0) >>> 0)) | 0; // 93d334: mov edx, dword ptr [ebx + esi*4]
        R.m.w32(((R.esp + 0x7c) | 0) >>> 0, (R.ecx >>> 0)); // 93d337: mov dword ptr [esp + 0x7c], ecx
        R.ecx = (((R.m.u16(((R.edx) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d33b: movsx ecx, word ptr [edx]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 93d33e: mov dword ptr [esp + 0x38], ecx
        if (!R.cL) { pc = 0x93d3cf; continue; } // 93d342: jge 0x93d3cf
        pc = 0x93d348; continue;
      case 0x93d348:
        R.ecx = ((R.esi >>> 0)) | 0; // 93d348: mov ecx, esi
        R.edx = (((R.ebx + R.eax * 4) | 0)) | 0; // 93d34a: lea edx, [ebx + eax*4]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 93d34d: sub ecx, eax
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edx >>> 0)); // 93d34f: mov dword ptr [esp + 0x50], edx
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.ecx >>> 0)); // 93d353: mov dword ptr [esp + 0x6c], ecx
        pc = 0x93d357; continue;
      case 0x93d357:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 93d357: mov eax, dword ptr [esp + 0x50]
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0x0, 16); // 93d35b: cmp word ptr [esp + 0x18], 0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 93d361: mov ecx, dword ptr [eax]
        R.eax = (0x934540) | 0; // 93d363: mov eax, 0x934540
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d368: movsx edx, word ptr [ecx]
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.edx >>> 0)); // 93d36b: mov dword ptr [esp + 0x70], edx
        if (!R.zf) { pc = 0x93d376; continue; } // 93d36f: jne 0x93d376
        pc = 0x93d371; continue;
      case 0x93d371:
        R.eax = (0x934590) | 0; // 93d371: mov eax, 0x934590
        pc = 0x93d376; continue;
      case 0x93d376:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93d376: mov ecx, dword ptr [esp + 0x38]
        R.edx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 93d37a: mov edx, dword ptr [esp + 0x70]
        R.push((R.ecx >>> 0)); // 93d37e: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 93d37f: mov ecx, dword ptr [esp + 0x80]
        R.push((R.edx >>> 0)); // 93d386: push edx
        R.push((R.ecx >>> 0)); // 93d387: push ecx
        R.push((R.edi >>> 0)); // 93d388: push edi
        R.push((R.ebp >>> 0)); // 93d389: push ebp
        R.callInd((R.eax >>> 0)); // 93d38a: call eax
        R.eax = (R.m.u32(((R.ebp + 0x448) | 0) >>> 0)) | 0; // 93d38c: mov eax, dword ptr [ebp + 0x448]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 93d392: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93d395: test eax, eax
        if (!R.zf) { pc = 0x93d3b9; continue; } // 93d397: jne 0x93d3b9
        pc = 0x93d399; continue;
      case 0x93d399:
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0x0, 16); // 93d399: cmp word ptr [esp + 0x18], 0
        R.eax = (0x934440) | 0; // 93d39f: mov eax, 0x934440
        if (!R.zf) { pc = 0x93d3ab; continue; } // 93d3a4: jne 0x93d3ab
        pc = 0x93d3a6; continue;
      case 0x93d3a6:
        R.eax = (0x934460) | 0; // 93d3a6: mov eax, 0x934460
        pc = 0x93d3ab; continue;
      case 0x93d3ab:
        R.edx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 93d3ab: mov edx, dword ptr [esp + 0x70]
        R.push((R.edx >>> 0)); // 93d3af: push edx
        R.push(0x1); // 93d3b0: push 1
        R.push((R.edi >>> 0)); // 93d3b2: push edi
        R.push((R.ebp >>> 0)); // 93d3b3: push ebp
        R.callInd((R.eax >>> 0)); // 93d3b4: call eax
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93d3b6: add esp, 0x10
        pc = 0x93d3b9; continue;
      case 0x93d3b9:
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 93d3b9: mov ecx, dword ptr [esp + 0x50]
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 93d3bd: mov eax, dword ptr [esp + 0x6c]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 93d3c1: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 93d3c4: dec eax
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 93d3c5: mov dword ptr [esp + 0x50], ecx
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.eax >>> 0)); // 93d3c9: mov dword ptr [esp + 0x6c], eax
        if (!R.zf) { pc = 0x93d357; continue; } // 93d3cd: jne 0x93d357
        pc = 0x93d3cf; continue;
      case 0x93d3cf:
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.esi >>> 0)); // 93d3cf: mov dword ptr [esp + 0x38], esi
        pc = 0x93d3d3; continue;
      case 0x93d3d3:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93d3d3: mov eax, dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 93d3d7: mov dword ptr [esp + 0x50], eax
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 93d3db: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93d3df: test eax, eax
        if (R.cL) { pc = 0x93d571; continue; } // 93d3e1: jl 0x93d571
        pc = 0x93d3e7; continue;
      case 0x93d3e7:
        R.ecx = ((R.eax >>> 0)) | 0; // 93d3e7: mov ecx, eax
        R.eax = (((R.ebx + R.ecx * 4) | 0)) | 0; // 93d3e9: lea eax, [ebx + ecx*4]
        R.eax = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 93d3ec: mov eax, dword ptr [ebx + ecx*4]
        R.logic(R.m.u8(((R.eax + 0xc) | 0) >>> 0) & 0x2, 8); // 93d3ef: test byte ptr [eax + 0xc], 2
        if (!R.zf) { pc = 0x93d571; continue; } // 93d3f3: jne 0x93d571
        pc = 0x93d3f9; continue;
      case 0x93d3f9:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d3f9: mov di, word ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 93d3fc: mov eax, dword ptr [esp + 0x48]
        R.edx = (((R.m.u16(((R.esp + 0x50) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d400: movsx edx, word ptr [esp + 0x50]
        R.esi = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93d405: movsx esi, di
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93d408: mov ecx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 93d40c: push esi
        R.push((R.edx >>> 0)); // 93d40d: push edx
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93d40e: mov edx, dword ptr [esp + 0x24]
        R.push(0x6c); // 93d412: push 0x6c
        R.push(0x42); // 93d414: push 0x42
        R.push(0x1); // 93d416: push 1
        R.push(0x40); // 93d418: push 0x40
        R.push((R.eax >>> 0)); // 93d41a: push eax
        R.eax = (R.m.u32(((R.esp + 0xa0) | 0) >>> 0)) | 0; // 93d41b: mov eax, dword ptr [esp + 0xa0]
        R.push((R.ecx >>> 0)); // 93d422: push ecx
        R.push((R.edx >>> 0)); // 93d423: push edx
        R.push((R.eax >>> 0)); // 93d424: push eax
        R.push((R.ebp >>> 0)); // 93d425: push ebp
        R.call(0x933da0, { n: 11, thisEcx: false, calleeClean: false }); // 93d426: call 0x933da0
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 93d42b: mov ecx, dword ptr [esp + 0x54]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x5c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d42f: mov dx, word ptr [esp + 0x5c]
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 93d434: add esp, 0x2c
        R.eax = (((R.ebx + R.ecx * 4) | 0)) | 0; // 93d437: lea eax, [ebx + ecx*4]
        R.eax = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 93d43a: mov eax, dword ptr [ebx + ecx*4]
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, R.logic(R.m.u8(((R.eax + 0xc) | 0) >>> 0) | 0x2, 8)); // 93d43d: or byte ptr [eax + 0xc], 2
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93d441: mov eax, dword ptr [esp + 0x2c]
        R.m.w16(((R.eax + R.esi * 2) | 0) >>> 0, R.logic(R.m.u16(((R.eax + R.esi * 2) | 0) >>> 0) | ((R.edx >>> 0) & 0xffff), 16)); // 93d445: or word ptr [eax + esi*2], dx
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93d449: mov eax, dword ptr [esp + 0x3c]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 93d44d: cmp ecx, eax
        if (R.cLE) { pc = 0x93d48e; continue; } // 93d44f: jle 0x93d48e
        pc = 0x93d451; continue;
      case 0x93d451:
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93d451: mov esi, dword ptr [esp + 0x38]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 93d455: mov dword ptr [esp + 0x3c], ecx
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 93d459: cmp ecx, esi
        R.eax = ((R.ecx >>> 0)) | 0; // 93d45b: mov eax, ecx
        if (R.cLE) { pc = 0x93d473; continue; } // 93d45d: jle 0x93d473
        pc = 0x93d45f; continue;
      case 0x93d45f:
        R.edx = (((R.ebx + R.ecx * 4) | 0)) | 0; // 93d45f: lea edx, [ebx + ecx*4]
        pc = 0x93d462; continue;
      case 0x93d462:
        R.edi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 93d462: mov edi, dword ptr [edx]
        R.sub(R.m.u16(((R.edi + 0x4) | 0) >>> 0), 0x0, 16); // 93d464: cmp word ptr [edi + 4], 0
        if (!R.cL) { pc = 0x93d473; continue; } // 93d469: jge 0x93d473
        pc = 0x93d46b; continue;
      case 0x93d46b:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 93d46b: dec eax
        R.edx = (R.sub((R.edx >>> 0), 0x4, 32)) | 0; // 93d46c: sub edx, 4
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 93d46f: cmp eax, esi
        if (!R.cLE) { pc = 0x93d462; continue; } // 93d471: jg 0x93d462
        pc = 0x93d473; continue;
      case 0x93d473:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 93d473: dec eax
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 93d474: cmp eax, esi
        if (R.cLE) { pc = 0x93d4b9; continue; } // 93d476: jle 0x93d4b9
        pc = 0x93d478; continue;
      case 0x93d478:
        R.edx = (((R.ebx + R.eax * 4) | 0)) | 0; // 93d478: lea edx, [ebx + eax*4]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 93d47b: sub eax, esi
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 93d47d: or esi, 0xffffffff
        pc = 0x93d480; continue;
      case 0x93d480:
        R.edi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 93d480: mov edi, dword ptr [edx]
        R.edx = (R.sub((R.edx >>> 0), 0x4, 32)) | 0; // 93d482: sub edx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 93d485: dec eax
        R.m.w16(((R.edi + 0x4) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 93d486: mov word ptr [edi + 4], si
        if (!R.zf) { pc = 0x93d480; continue; } // 93d48a: jne 0x93d480
        pc = 0x93d48c; continue;
      case 0x93d48c:
        pc = 0x93d4b9; continue; // 93d48c: jmp 0x93d4b9
      case 0x93d48e:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93d48e: mov edx, dword ptr [esp + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 93d492: mov ecx, dword ptr [esp + 0x50]
        R.push((R.ecx >>> 0)); // 93d496: push ecx
        R.push((R.edi >>> 0)); // 93d497: push edi
        R.eax = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 93d498: mov eax, dword ptr [ebx + edx*4]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93d49b: mov edx, dword ptr [esp + 0x20]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d49f: mov cx, word ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 93d4a2: mov eax, dword ptr [esp + 0x8c]
        R.push((R.ecx >>> 0)); // 93d4a9: push ecx
        R.push((R.edx >>> 0)); // 93d4aa: push edx
        R.push((R.eax >>> 0)); // 93d4ab: push eax
        R.push((R.ebp >>> 0)); // 93d4ac: push ebp
        R.call(0x934260, { n: 6, thisEcx: false, calleeClean: false }); // 93d4ad: call 0x934260
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 93d4b2: mov ecx, dword ptr [esp + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 93d4b6: add esp, 0x18
        pc = 0x93d4b9; continue;
      case 0x93d4b9:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93d4b9: mov eax, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.ebx + R.eax * 4) | 0) >>> 0)) | 0; // 93d4bd: mov edx, dword ptr [ebx + eax*4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 93d4c0: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 93d4c1: cmp eax, ecx
        R.edx = (((R.m.u16(((R.edx) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d4c3: movsx edx, word ptr [edx]
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.edx >>> 0)); // 93d4c6: mov dword ptr [esp + 0x6c], edx
        R.edx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 93d4ca: mov edx, dword ptr [ebx + ecx*4]
        R.edx = (((R.m.u16(((R.edx) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d4cd: movsx edx, word ptr [edx]
        R.m.w32(((R.esp + 0x7c) | 0) >>> 0, (R.edx >>> 0)); // 93d4d0: mov dword ptr [esp + 0x7c], edx
        if (!R.cL) { pc = 0x93d571; continue; } // 93d4d4: jge 0x93d571
        pc = 0x93d4da; continue;
      case 0x93d4da:
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 93d4da: sub ecx, eax
        R.edi = (((R.ebx + R.eax * 4) | 0)) | 0; // 93d4dc: lea edi, [ebx + eax*4]
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.ecx >>> 0)); // 93d4df: mov dword ptr [esp + 0x70], ecx
        pc = 0x93d4e3; continue;
      case 0x93d4e3:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 93d4e3: mov eax, dword ptr [edi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93d4e5: mov cl, byte ptr [eax + 0xc]
        R.esi = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d4e8: movsx esi, word ptr [eax]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x2, 8); // 93d4eb: test cl, 2
        if (!R.zf) { pc = 0x93d55f; continue; } // 93d4ee: jne 0x93d55f
        pc = 0x93d4f0; continue;
      case 0x93d4f0:
        R.sub(R.m.u16(((R.eax + 0x8) | 0) >>> 0), 0x0, 16); // 93d4f0: cmp word ptr [eax + 8], 0
        if (!R.cL) { pc = 0x93d55f; continue; } // 93d4f5: jge 0x93d55f
        pc = 0x93d4f7; continue;
      case 0x93d4f7:
        R.sub(R.m.u16(((R.eax + 0xa) | 0) >>> 0), 0x0, 16); // 93d4f7: cmp word ptr [eax + 0xa], 0
        if (!R.cL) { pc = 0x93d55f; continue; } // 93d4fc: jge 0x93d55f
        pc = 0x93d4fe; continue;
      case 0x93d4fe:
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0x0, 16); // 93d4fe: cmp word ptr [esp + 0x18], 0
        R.eax = (0x934540) | 0; // 93d504: mov eax, 0x934540
        if (!R.zf) { pc = 0x93d510; continue; } // 93d509: jne 0x93d510
        pc = 0x93d50b; continue;
      case 0x93d50b:
        R.eax = (0x934590) | 0; // 93d50b: mov eax, 0x934590
        pc = 0x93d510; continue;
      case 0x93d510:
        R.ecx = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 93d510: mov ecx, dword ptr [esp + 0x7c]
        R.edx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 93d514: mov edx, dword ptr [esp + 0x6c]
        R.push((R.ecx >>> 0)); // 93d518: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 93d519: mov ecx, dword ptr [esp + 0x88]
        R.push((R.esi >>> 0)); // 93d520: push esi
        R.push((R.edx >>> 0)); // 93d521: push edx
        R.push((R.ecx >>> 0)); // 93d522: push ecx
        R.push((R.ebp >>> 0)); // 93d523: push ebp
        R.callInd((R.eax >>> 0)); // 93d524: call eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 93d526: add esp, 0x14
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0x0, 16); // 93d529: cmp word ptr [esp + 0x18], 0
        R.eax = (0x934440) | 0; // 93d52f: mov eax, 0x934440
        if (!R.zf) { pc = 0x93d53b; continue; } // 93d534: jne 0x93d53b
        pc = 0x93d536; continue;
      case 0x93d536:
        R.eax = (0x934460) | 0; // 93d536: mov eax, 0x934460
        pc = 0x93d53b; continue;
      case 0x93d53b:
        R.edx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 93d53b: mov edx, dword ptr [esp + 0x84]
        R.push((R.esi >>> 0)); // 93d542: push esi
        R.push(0x1); // 93d543: push 1
        R.push((R.edx >>> 0)); // 93d545: push edx
        R.push((R.ebp >>> 0)); // 93d546: push ebp
        R.callInd((R.eax >>> 0)); // 93d547: call eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 93d549: mov eax, dword ptr [edi]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d54b: mov cx, word ptr [esp + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93d550: add esp, 0x10
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, R.logic(R.m.u8(((R.eax + 0xc) | 0) >>> 0) | 0x2, 8)); // 93d553: or byte ptr [eax + 0xc], 2
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93d557: mov eax, dword ptr [esp + 0x2c]
        R.m.w16(((R.eax + R.esi * 2) | 0) >>> 0, R.logic(R.m.u16(((R.eax + R.esi * 2) | 0) >>> 0) | ((R.ecx >>> 0) & 0xffff), 16)); // 93d55b: or word ptr [eax + esi*2], cx
        pc = 0x93d55f; continue;
      case 0x93d55f:
        R.eax = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 93d55f: mov eax, dword ptr [esp + 0x70]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 93d563: add edi, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 93d566: dec eax
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 93d567: mov dword ptr [esp + 0x70], eax
        if (!R.zf) { pc = 0x93d4e3; continue; } // 93d56b: jne 0x93d4e3
        pc = 0x93d571; continue;
      case 0x93d571:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93d571: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93d575: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 93d579: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 93d57a: cmp eax, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 93d57c: mov dword ptr [esp + 0x20], eax
        if (R.cL) { pc = 0x93d0e0; continue; } // 93d580: jl 0x93d0e0
        pc = 0x93d586; continue;
      case 0x93d586:
        R.edi = ((R.ecx >>> 0)) | 0; // 93d586: mov edi, ecx
        pc = 0x93d588; continue;
      case 0x93d588:
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0x0, 16); // 93d588: cmp word ptr [esp + 0x18], 0
        if (R.zf) { pc = 0x93d5c5; continue; } // 93d58e: je 0x93d5c5
        pc = 0x93d590; continue;
      case 0x93d590:
        R.sub(R.m.u16(((R.ebp + 0x1a) | 0) >>> 0), 0x0, 16); // 93d590: cmp word ptr [ebp + 0x1a], 0
        if (!R.zf) { pc = 0x93d5c5; continue; } // 93d595: jne 0x93d5c5
        pc = 0x93d597; continue;
      case 0x93d597:
        R.sub(R.m.u32(((R.ebp + 0x2a6) | 0) >>> 0), 0x1, 32); // 93d597: cmp dword ptr [ebp + 0x2a6], 1
        if (!R.zf) { pc = 0x93d5c5; continue; } // 93d59e: jne 0x93d5c5
        pc = 0x93d5a0; continue;
      case 0x93d5a0:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93d5a0: mov ecx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 93d5a4: mov edx, dword ptr [esp + 0x5c]
        R.eax = (((R.ecx + 0x2) | 0)) | 0; // 93d5a8: lea eax, [ecx + 2]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 93d5ab: inc ecx
        R.push((R.eax >>> 0)); // 93d5ac: push eax
        R.eax = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 93d5ad: mov eax, dword ptr [esp + 0x64]
        R.push((R.edx >>> 0)); // 93d5b1: push edx
        R.push((R.eax >>> 0)); // 93d5b2: push eax
        R.push((R.ecx >>> 0)); // 93d5b3: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x94) | 0) >>> 0)) | 0; // 93d5b4: mov ecx, dword ptr [esp + 0x94]
        R.push((R.ecx >>> 0)); // 93d5bb: push ecx
        R.push((R.ebp >>> 0)); // 93d5bc: push ebp
        R.call(0x933fa0, { n: 6, thisEcx: false, calleeClean: false }); // 93d5bd: call 0x933fa0
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 93d5c2: add esp, 0x18
        pc = 0x93d5c5; continue;
      case 0x93d5c5:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 93d5c5: mov edx, dword ptr [ebx]
        R.sub((R.edi >>> 0), 0x1, 32); // 93d5c7: cmp edi, 1
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d5ca: mov ax, word ptr [edx]
        if (R.cLE) { pc = 0x93d728; continue; } // 93d5cd: jle 0x93d728
        pc = 0x93d5d3; continue;
      case 0x93d5d3:
        R.ecx = (((R.ebx + 0x4) | 0)) | 0; // 93d5d3: lea ecx, [ebx + 4]
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 93d5d6: dec edi
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.ecx >>> 0)); // 93d5d7: mov dword ptr [esp + 0x5c], ecx
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.edi >>> 0)); // 93d5db: mov dword ptr [esp + 0x6c], edi
        pc = 0x93d5e5; continue; // 93d5df: jmp 0x93d5e5
      case 0x93d5e1:
        R.eax = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 93d5e1: mov eax, dword ptr [esp + 0x60]
        pc = 0x93d5e5; continue;
      case 0x93d5e5:
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 93d5e5: mov edx, dword ptr [esp + 0x5c]
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 93d5e9: mov dword ptr [esp + 0x70], eax
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 93d5ed: xor esi, esi
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 93d5ef: mov eax, dword ptr [edx]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d5f1: mov cx, word ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93d5f4: mov eax, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93d5f8: test eax, eax
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.ecx >>> 0)); // 93d5fa: mov dword ptr [esp + 0x60], ecx
        if (R.cL) { pc = 0x93d70e; continue; } // 93d5fe: jl 0x93d70e
        pc = 0x93d604; continue;
      case 0x93d604:
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93d604: mov edi, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93d608: mov eax, dword ptr [esp + 0x1c]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 93d60c: sub eax, edi
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 93d60e: mov dword ptr [esp + 0x3c], eax
        pc = 0x93d618; continue; // 93d612: jmp 0x93d618
      case 0x93d614:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93d614: mov eax, dword ptr [esp + 0x3c]
        pc = 0x93d618; continue;
      case 0x93d618:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d618: mov cx, word ptr [eax + edi]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d61c: mov ax, word ptr [edi]
        R.edx = ((R.eax >>> 0)) | 0; // 93d61f: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & R.m.u32(((R.esp + 0x64) | 0) >>> 0), 32)) | 0; // 93d621: and edx, dword ptr [esp + 0x64]
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 93d625: test dx, dx
        if (R.zf) { pc = 0x93d6fe; continue; } // 93d628: je 0x93d6fe
        pc = 0x93d62e; continue;
      case 0x93d62e:
        R.eax = (R.logic((R.eax >>> 0) & R.m.u32(((R.esp + 0x30) | 0) >>> 0), 32)) | 0; // 93d62e: and eax, dword ptr [esp + 0x30]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 93d632: test ax, ax
        if (!R.zf) { pc = 0x93d6fe; continue; } // 93d635: jne 0x93d6fe
        pc = 0x93d63b; continue;
      case 0x93d63b:
        R.eax = (((R.m.u16(((R.esp + 0x70) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d63b: movsx eax, word ptr [esp + 0x70]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93d640: mov edx, dword ptr [esp + 0x1c]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0), 16); // 93d644: cmp cx, word ptr [edx + eax*2]
        if (R.cL) { pc = 0x93d6fe; continue; } // 93d648: jl 0x93d6fe
        pc = 0x93d64e; continue;
      case 0x93d64e:
        R.eax = (((R.m.u16(((R.esp + 0x60) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d64e: movsx eax, word ptr [esp + 0x60]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0), 16); // 93d653: cmp cx, word ptr [edx + eax*2]
        if (!R.cLE) { pc = 0x93d6fe; continue; } // 93d657: jg 0x93d6fe
        pc = 0x93d65d; continue;
      case 0x93d65d:
        R.eax = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 93d65d: mov eax, dword ptr [ebp + 0x20]
        R.ecx = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 93d660: mov ecx, dword ptr [ebp + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.esi * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d663: mov ax, word ptr [eax + esi*2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.esi * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d667: mov dx, word ptr [ecx + esi*2]
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93d66b: mov ecx, dword ptr [esp + 0x2c]
        R.m.w16(((R.esp + 0x7c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93d66f: mov word ptr [esp + 0x7c], dx
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93d674: movsx eax, ax
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 93d677: shl eax, 1
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d679: mov dx, word ptr [eax + ecx]
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 93d67d: mov ecx, dword ptr [esp + 0x30]
        R.edx = (R.logic((R.edx >>> 0) & (R.ecx >>> 0), 32)) | 0; // 93d681: and edx, ecx
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 93d683: test dx, dx
        if (R.zf) { pc = 0x93d69a; continue; } // 93d686: je 0x93d69a
        pc = 0x93d688; continue;
      case 0x93d688:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93d688: mov ecx, dword ptr [esp + 0x3c]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93d68c: mov edx, dword ptr [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d690: mov cx, word ptr [ecx + edi]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + R.edx) | 0) >>> 0), 16); // 93d694: cmp cx, word ptr [eax + edx]
        if (R.zf) { pc = 0x93d6fe; continue; } // 93d698: je 0x93d6fe
        pc = 0x93d69a; continue;
      case 0x93d69a:
        R.eax = (((R.m.u16(((R.esp + 0x7c) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d69a: movsx eax, word ptr [esp + 0x7c]
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93d69f: mov ecx, dword ptr [esp + 0x2c]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 93d6a3: shl eax, 1
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d6a5: mov dx, word ptr [eax + ecx]
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 93d6a9: mov ecx, dword ptr [esp + 0x30]
        R.edx = (R.logic((R.edx >>> 0) & (R.ecx >>> 0), 32)) | 0; // 93d6ad: and edx, ecx
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 93d6af: test dx, dx
        if (R.zf) { pc = 0x93d6c6; continue; } // 93d6b2: je 0x93d6c6
        pc = 0x93d6b4; continue;
      case 0x93d6b4:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93d6b4: mov ecx, dword ptr [esp + 0x3c]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93d6b8: mov edx, dword ptr [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d6bc: mov cx, word ptr [ecx + edi]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + R.edx) | 0) >>> 0), 16); // 93d6c0: cmp cx, word ptr [eax + edx]
        if (R.zf) { pc = 0x93d6fe; continue; } // 93d6c4: je 0x93d6fe
        pc = 0x93d6c6; continue;
      case 0x93d6c6:
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0x0, 16); // 93d6c6: cmp word ptr [esp + 0x18], 0
        R.eax = (0x934540) | 0; // 93d6cc: mov eax, 0x934540
        if (!R.zf) { pc = 0x93d6d8; continue; } // 93d6d1: jne 0x93d6d8
        pc = 0x93d6d3; continue;
      case 0x93d6d3:
        R.eax = (0x934590) | 0; // 93d6d3: mov eax, 0x934590
        pc = 0x93d6d8; continue;
      case 0x93d6d8:
        R.ecx = (((R.m.u16(((R.esp + 0x60) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d6d8: movsx ecx, word ptr [esp + 0x60]
        R.push((R.ecx >>> 0)); // 93d6dd: push ecx
        R.edx = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 93d6de: mov edx, dword ptr [esp + 0x88]
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93d6e5: movsx ecx, si
        R.push((R.ecx >>> 0)); // 93d6e8: push ecx
        R.ecx = (((R.m.u16(((R.esp + 0x78) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d6e9: movsx ecx, word ptr [esp + 0x78]
        R.push((R.ecx >>> 0)); // 93d6ee: push ecx
        R.push((R.edx >>> 0)); // 93d6ef: push edx
        R.push((R.ebp >>> 0)); // 93d6f0: push ebp
        R.callInd((R.eax >>> 0)); // 93d6f1: call eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x44) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d6f3: mov ax, word ptr [esp + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 93d6f8: add esp, 0x14
        R.m.w16(((R.edi) | 0) >>> 0, R.logic(R.m.u16(((R.edi) | 0) >>> 0) | ((R.eax >>> 0) & 0xffff), 16)); // 93d6fb: or word ptr [edi], ax
        pc = 0x93d6fe; continue;
      case 0x93d6fe:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93d6fe: mov eax, dword ptr [esp + 0x24]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 93d702: inc esi
        R.edi = (R.add((R.edi >>> 0), 0x2, 32)) | 0; // 93d703: add edi, 2
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 93d706: cmp esi, eax
        if (R.cLE) { pc = 0x93d614; continue; } // 93d708: jle 0x93d614
        pc = 0x93d70e; continue;
      case 0x93d70e:
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 93d70e: mov ecx, dword ptr [esp + 0x5c]
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 93d712: mov eax, dword ptr [esp + 0x6c]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 93d716: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 93d719: dec eax
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.ecx >>> 0)); // 93d71a: mov dword ptr [esp + 0x5c], ecx
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.eax >>> 0)); // 93d71e: mov dword ptr [esp + 0x6c], eax
        if (!R.zf) { pc = 0x93d5e1; continue; } // 93d722: jne 0x93d5e1
        pc = 0x93d728; continue;
      case 0x93d728:
        R.eax = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 93d728: mov eax, dword ptr [esp + 0x68]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 93d72c: inc eax
        R.sub((R.eax >>> 0), 0x2, 32); // 93d72d: cmp eax, 2
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.eax >>> 0)); // 93d730: mov dword ptr [esp + 0x68], eax
        if (R.cL) { pc = 0x93c751; continue; } // 93d734: jl 0x93c751
        pc = 0x93d73a; continue;
      case 0x93d73a:
        R.esi = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 93d73a: mov esi, dword ptr [esp + 0x84]
        R.push((R.esi >>> 0)); // 93d741: push esi
        R.push((R.ebp >>> 0)); // 93d742: push ebp
        R.call(0x9345e0, { n: 0, thisEcx: false, calleeClean: false }); // 93d743: call 0x9345e0
        R.push((R.esi >>> 0)); // 93d748: push esi
        R.push((R.ebp >>> 0)); // 93d749: push ebp
        R.call(0x9347a0, { n: 0, thisEcx: false, calleeClean: false }); // 93d74a: call 0x9347a0
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 93d74f: mov ecx, dword ptr [esp + 0x50]
        R.edx = (R.m.u32(((R.ebp + 0x444) | 0) >>> 0)) | 0; // 93d753: mov edx, dword ptr [ebp + 0x444]
        R.push((R.ecx >>> 0)); // 93d759: push ecx
        R.push((R.edx >>> 0)); // 93d75a: push edx
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 93d75b: call 0x9445d0
        R.eax = (R.m.u32(((R.ebp + 0x444) | 0) >>> 0)) | 0; // 93d760: mov eax, dword ptr [ebp + 0x444]
        R.push((R.ebx >>> 0)); // 93d766: push ebx
        R.push((R.eax >>> 0)); // 93d767: push eax
        R.call(0x9445d0, { n: 8, thisEcx: false, calleeClean: false }); // 93d768: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 93d76d: add esp, 0x20
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93d770: xor eax, eax
        R.edi = (R.pop()) | 0; // 93d772: pop edi
        R.esi = (R.pop()) | 0; // 93d773: pop esi
        R.ebp = (R.pop()) | 0; // 93d774: pop ebp
        R.ebx = (R.pop()) | 0; // 93d775: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x70, 32)) | 0; // 93d776: add esp, 0x70
        return R.ret(0); // 93d779: ret 
      default: throw new Error(`f_93c680: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
