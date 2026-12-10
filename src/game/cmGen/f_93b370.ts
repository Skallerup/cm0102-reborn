// 0x93b370 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 934b10=0, 93ba30=6, 93c5e0=1, 942330=1, 942350=5, 942a40=2, 943ec0=1, 9445d0=16, 9446a0=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_93b370(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x93b370;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x93b370:
        R.esp = (R.sub((R.esp >>> 0), 0xd8, 32)) | 0; // 93b370: sub esp, 0xd8
        R.push((R.ebx >>> 0)); // 93b376: push ebx
        R.ebx = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 93b377: mov ebx, dword ptr [esp + 0xe0]
        R.push((R.ebp >>> 0)); // 93b37e: push ebp
        R.push((R.esi >>> 0)); // 93b37f: push esi
        R.push((R.edi >>> 0)); // 93b380: push edi
        R.push(0x1); // 93b381: push 1
        R.push(0xad6b44); // 93b383: push 0xad6b44
        R.push((R.ebx >>> 0)); // 93b388: push ebx
        R.call(0x93ba30, { n: 0, thisEcx: false, calleeClean: false }); // 93b389: call 0x93ba30
        R.edi = (R.m.u32(((R.esp + 0x100) | 0) >>> 0)) | 0; // 93b38e: mov edi, dword ptr [esp + 0x100]
        R.push(0x1); // 93b395: push 1
        R.push(0xad6b40); // 93b397: push 0xad6b40
        R.push((R.ebx >>> 0)); // 93b39c: push ebx
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b39d: mov word ptr [edi], ax
        R.call(0x93ba30, { n: 0, thisEcx: false, calleeClean: false }); // 93b3a0: call 0x93ba30
        R.push(0x1); // 93b3a5: push 1
        R.push(0xad6b38); // 93b3a7: push 0xad6b38
        R.push((R.ebx >>> 0)); // 93b3ac: push ebx
        R.m.w16(((R.edi + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b3ad: mov word ptr [edi + 2], ax
        R.call(0x93ba30, { n: 0, thisEcx: false, calleeClean: false }); // 93b3b1: call 0x93ba30
        R.push(0x1); // 93b3b6: push 1
        R.push(0xad6b30); // 93b3b8: push 0xad6b30
        R.push((R.ebx >>> 0)); // 93b3bd: push ebx
        R.m.w16(((R.edi + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b3be: mov word ptr [edi + 6], ax
        R.call(0x93ba30, { n: 0, thisEcx: false, calleeClean: false }); // 93b3c2: call 0x93ba30
        R.push(0x1); // 93b3c7: push 1
        R.push(0xad6b2c); // 93b3c9: push 0xad6b2c
        R.push((R.ebx >>> 0)); // 93b3ce: push ebx
        R.m.w16(((R.edi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b3cf: mov word ptr [edi + 8], ax
        R.call(0x93ba30, { n: 0, thisEcx: false, calleeClean: false }); // 93b3d3: call 0x93ba30
        R.push(0x1); // 93b3d8: push 1
        R.push(0xad6b28); // 93b3da: push 0xad6b28
        R.push((R.ebx >>> 0)); // 93b3df: push ebx
        R.m.w16(((R.edi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b3e0: mov word ptr [edi + 0xc], ax
        R.call(0x93ba30, { n: 18, thisEcx: false, calleeClean: false }); // 93b3e4: call 0x93ba30
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 93b3e9: add esp, 0x48
        R.m.w16(((R.edi + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b3ec: mov word ptr [edi + 0xe], ax
        R.push(0x1); // 93b3f0: push 1
        R.push(0xad6b24); // 93b3f2: push 0xad6b24
        R.push((R.ebx >>> 0)); // 93b3f7: push ebx
        R.call(0x93ba30, { n: 0, thisEcx: false, calleeClean: false }); // 93b3f8: call 0x93ba30
        R.push(0x1); // 93b3fd: push 1
        R.push(0xad6b20); // 93b3ff: push 0xad6b20
        R.push((R.ebx >>> 0)); // 93b404: push ebx
        R.m.w16(((R.edi + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b405: mov word ptr [edi + 0x12], ax
        R.call(0x93ba30, { n: 0, thisEcx: false, calleeClean: false }); // 93b409: call 0x93ba30
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 93b40e: xor esi, esi
        R.m.w16(((R.edi + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b410: mov word ptr [edi + 0x14], ax
        R.push((R.esi >>> 0)); // 93b414: push esi
        R.push(0xad6b18); // 93b415: push 0xad6b18
        R.push((R.ebx >>> 0)); // 93b41a: push ebx
        R.call(0x93ba30, { n: 0, thisEcx: false, calleeClean: false }); // 93b41b: call 0x93ba30
        R.push((R.esi >>> 0)); // 93b420: push esi
        R.push(0xad6b10); // 93b421: push 0xad6b10
        R.push((R.ebx >>> 0)); // 93b426: push ebx
        R.m.w16(((R.edi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b427: mov word ptr [edi + 0x18], ax
        R.call(0x93ba30, { n: 0, thisEcx: false, calleeClean: false }); // 93b42b: call 0x93ba30
        R.push((R.esi >>> 0)); // 93b430: push esi
        R.push(0x9899fc); // 93b431: push 0x9899fc
        R.push((R.ebx >>> 0)); // 93b436: push ebx
        R.m.w16(((R.edi + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b437: mov word ptr [edi + 0x1a], ax
        R.call(0x93ba30, { n: 0, thisEcx: false, calleeClean: false }); // 93b43b: call 0x93ba30
        R.push((R.esi >>> 0)); // 93b440: push esi
        R.push(0xad6b08); // 93b441: push 0xad6b08
        R.push((R.ebx >>> 0)); // 93b446: push ebx
        R.m.w16(((R.edi + 0x1e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b447: mov word ptr [edi + 0x1e], ax
        R.call(0x93ba30, { n: 18, thisEcx: false, calleeClean: false }); // 93b44b: call 0x93ba30
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 93b450: add esp, 0x48
        R.m.w16(((R.edi + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b453: mov word ptr [edi + 0x20], ax
        R.push((R.esi >>> 0)); // 93b457: push esi
        R.push(0xad6b00); // 93b458: push 0xad6b00
        R.push((R.ebx >>> 0)); // 93b45d: push ebx
        R.call(0x93ba30, { n: 0, thisEcx: false, calleeClean: false }); // 93b45e: call 0x93ba30
        R.push((R.esi >>> 0)); // 93b463: push esi
        R.push(0xad6af8); // 93b464: push 0xad6af8
        R.push((R.ebx >>> 0)); // 93b469: push ebx
        R.m.w16(((R.edi + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b46a: mov word ptr [edi + 0x24], ax
        R.call(0x93ba30, { n: 0, thisEcx: false, calleeClean: false }); // 93b46e: call 0x93ba30
        R.m.w16(((R.edi + 0x26) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b473: mov word ptr [edi + 0x26], ax
        R.push((R.esi >>> 0)); // 93b477: push esi
        R.push(0xad6af4); // 93b478: push 0xad6af4
        R.push((R.ebx >>> 0)); // 93b47d: push ebx
        R.call(0x93ba30, { n: 0, thisEcx: false, calleeClean: false }); // 93b47e: call 0x93ba30
        R.push((R.esi >>> 0)); // 93b483: push esi
        R.push(0xad6af0); // 93b484: push 0xad6af0
        R.push((R.ebx >>> 0)); // 93b489: push ebx
        R.m.w16(((R.edi + 0x2a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b48a: mov word ptr [edi + 0x2a], ax
        R.call(0x93ba30, { n: 0, thisEcx: false, calleeClean: false }); // 93b48e: call 0x93ba30
        R.push(0x1); // 93b493: push 1
        R.push(0xad6aec); // 93b495: push 0xad6aec
        R.push((R.ebx >>> 0)); // 93b49a: push ebx
        R.m.w16(((R.edi + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b49b: mov word ptr [edi + 0x2c], ax
        R.call(0x93ba30, { n: 0, thisEcx: false, calleeClean: false }); // 93b49f: call 0x93ba30
        R.push(0x1); // 93b4a4: push 1
        R.push(0xad6ae4); // 93b4a6: push 0xad6ae4
        R.push((R.ebx >>> 0)); // 93b4ab: push ebx
        R.m.w16(((R.edi + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b4ac: mov word ptr [edi + 0x30], ax
        R.call(0x93ba30, { n: 18, thisEcx: false, calleeClean: false }); // 93b4b0: call 0x93ba30
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 93b4b5: add esp, 0x48
        R.m.w16(((R.edi + 0x32) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b4b8: mov word ptr [edi + 0x32], ax
        R.push((R.esi >>> 0)); // 93b4bc: push esi
        R.push(0xad6aec); // 93b4bd: push 0xad6aec
        R.push((R.ebx >>> 0)); // 93b4c2: push ebx
        R.call(0x93ba30, { n: 0, thisEcx: false, calleeClean: false }); // 93b4c3: call 0x93ba30
        R.push((R.esi >>> 0)); // 93b4c8: push esi
        R.push(0xad6ae4); // 93b4c9: push 0xad6ae4
        R.push((R.ebx >>> 0)); // 93b4ce: push ebx
        R.m.w16(((R.edi + 0x36) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b4cf: mov word ptr [edi + 0x36], ax
        R.call(0x93ba30, { n: 6, thisEcx: false, calleeClean: false }); // 93b4d3: call 0x93ba30
        R.m.w16(((R.edi + 0x38) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b4d8: mov word ptr [edi + 0x38], ax
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 93b4dc: add esp, 0x18
        R.eax = (((R.edi + 0x4) | 0)) | 0; // 93b4df: lea eax, [edi + 4]
        R.ecx = (0xa) | 0; // 93b4e2: mov ecx, 0xa
        pc = 0x93b4e7; continue;
      case 0x93b4e7:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + -0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93b4e7: mov dx, word ptr [eax - 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + -0x4) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 93b4eb: sub dx, word ptr [eax - 4]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 93b4ef: add eax, 6
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 93b4f2: dec ecx
        R.m.w16(((R.eax + -0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93b4f3: mov word ptr [eax - 6], dx
        if (!R.zf) { pc = 0x93b4e7; continue; } // 93b4f7: jne 0x93b4e7
        pc = 0x93b4f9; continue;
      case 0x93b4f9:
        R.sub(R.m.u16(((R.edi + 0x4) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 93b4f9: cmp word ptr [edi + 4], si
        if (!R.cL) { pc = 0x93b503; continue; } // 93b4fd: jge 0x93b503
        pc = 0x93b4ff; continue;
      case 0x93b4ff:
        R.m.w16(((R.edi + 0x4) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 93b4ff: mov word ptr [edi + 4], si
        pc = 0x93b503; continue;
      case 0x93b503:
        R.sub(R.m.u16(((R.edi + 0xa) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 93b503: cmp word ptr [edi + 0xa], si
        if (!R.cL) { pc = 0x93b50d; continue; } // 93b507: jge 0x93b50d
        pc = 0x93b509; continue;
      case 0x93b509:
        R.m.w16(((R.edi + 0xa) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 93b509: mov word ptr [edi + 0xa], si
        pc = 0x93b50d; continue;
      case 0x93b50d:
        R.sub(R.m.u16(((R.edi + 0x10) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 93b50d: cmp word ptr [edi + 0x10], si
        if (!R.cL) { pc = 0x93b517; continue; } // 93b511: jge 0x93b517
        pc = 0x93b513; continue;
      case 0x93b513:
        R.m.w16(((R.edi + 0x10) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 93b513: mov word ptr [edi + 0x10], si
        pc = 0x93b517; continue;
      case 0x93b517:
        R.sub(R.m.u16(((R.edi + 0x16) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 93b517: cmp word ptr [edi + 0x16], si
        if (!R.cL) { pc = 0x93b521; continue; } // 93b51b: jge 0x93b521
        pc = 0x93b51d; continue;
      case 0x93b51d:
        R.m.w16(((R.edi + 0x16) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 93b51d: mov word ptr [edi + 0x16], si
        pc = 0x93b521; continue;
      case 0x93b521:
        R.sub(R.m.u16(((R.edi + 0x34) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 93b521: cmp word ptr [edi + 0x34], si
        if (!R.cL) { pc = 0x93b52b; continue; } // 93b525: jge 0x93b52b
        pc = 0x93b527; continue;
      case 0x93b527:
        R.m.w16(((R.edi + 0x34) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 93b527: mov word ptr [edi + 0x34], si
        pc = 0x93b52b; continue;
      case 0x93b52b:
        R.sub(R.m.u16(((R.edi + 0x1c) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 93b52b: cmp word ptr [edi + 0x1c], si
        if (R.cLE) { pc = 0x93b535; continue; } // 93b52f: jle 0x93b535
        pc = 0x93b531; continue;
      case 0x93b531:
        R.m.w16(((R.edi + 0x1c) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 93b531: mov word ptr [edi + 0x1c], si
        pc = 0x93b535; continue;
      case 0x93b535:
        R.sub(R.m.u16(((R.edi + 0x22) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 93b535: cmp word ptr [edi + 0x22], si
        if (R.cLE) { pc = 0x93b53f; continue; } // 93b539: jle 0x93b53f
        pc = 0x93b53b; continue;
      case 0x93b53b:
        R.m.w16(((R.edi + 0x22) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 93b53b: mov word ptr [edi + 0x22], si
        pc = 0x93b53f; continue;
      case 0x93b53f:
        R.sub(R.m.u16(((R.edi + 0x28) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 93b53f: cmp word ptr [edi + 0x28], si
        if (R.cLE) { pc = 0x93b549; continue; } // 93b543: jle 0x93b549
        pc = 0x93b545; continue;
      case 0x93b545:
        R.m.w16(((R.edi + 0x28) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 93b545: mov word ptr [edi + 0x28], si
        pc = 0x93b549; continue;
      case 0x93b549:
        R.sub(R.m.u16(((R.edi + 0x2e) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 93b549: cmp word ptr [edi + 0x2e], si
        if (R.cLE) { pc = 0x93b553; continue; } // 93b54d: jle 0x93b553
        pc = 0x93b54f; continue;
      case 0x93b54f:
        R.m.w16(((R.edi + 0x2e) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 93b54f: mov word ptr [edi + 0x2e], si
        pc = 0x93b553; continue;
      case 0x93b553:
        R.sub(R.m.u16(((R.edi + 0x3a) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 93b553: cmp word ptr [edi + 0x3a], si
        if (R.cLE) { pc = 0x93b55d; continue; } // 93b557: jle 0x93b55d
        pc = 0x93b559; continue;
      case 0x93b559:
        R.m.w16(((R.edi + 0x3a) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 93b559: mov word ptr [edi + 0x3a], si
        pc = 0x93b55d; continue;
      case 0x93b55d:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93b55d: mov ax, word ptr [edi + 0xa]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93b561: mov cx, word ptr [edi + 0x16]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93b565: mov dx, word ptr [edi + 0x10]
        R.m.w16(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b569: mov word ptr [esp + 0x2c], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93b56e: mov ax, word ptr [edi + 0x1c]
        R.m.w16(((R.esp + 0x2e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 93b572: mov word ptr [esp + 0x2e], cx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93b577: mov cx, word ptr [edi + 0x22]
        R.m.w16(((R.esp + 0x30) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93b57b: mov word ptr [esp + 0x30], dx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93b580: mov dx, word ptr [edi + 0x28]
        R.push(0x7); // 93b584: push 7
        R.eax = ((R.eax & 0xffff0000) | (((R.neg(((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 93b586: neg ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.neg(((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 93b589: neg cx
        R.m.w16(((R.esp + 0x36) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b58c: mov word ptr [esp + 0x36], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93b591: mov ax, word ptr [edi + 0x2e]
        R.m.w16(((R.esp + 0x38) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 93b595: mov word ptr [esp + 0x38], cx
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 93b59a: lea ecx, [esp + 0x30]
        R.edx = ((R.edx & 0xffff0000) | (((R.neg(((R.edx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 93b59e: neg dx
        R.eax = ((R.eax & 0xffff0000) | (((R.neg(((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 93b5a1: neg ax
        R.push((R.ecx >>> 0)); // 93b5a4: push ecx
        R.m.w16(((R.esp + 0x3e) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93b5a5: mov word ptr [esp + 0x3e], dx
        R.m.w16(((R.esp + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b5aa: mov word ptr [esp + 0x40], ax
        R.call(0x9446a0, { n: 2, thisEcx: false, calleeClean: false }); // 93b5af: call 0x9446a0
        R.edx = (R.m.u32(((R.esp + 0x3a) | 0) >>> 0)) | 0; // 93b5b4: mov edx, dword ptr [esp + 0x3a]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93b5b8: add esp, 8
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93b5bb: xor eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 93b5bd: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 93b5c1: mov dword ptr [esp + 0x1c], eax
        pc = 0x93b5cd; continue; // 93b5c5: jmp 0x93b5cd
      case 0x93b5c7:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93b5c7: mov eax, dword ptr [esp + 0x1c]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 93b5cb: xor esi, esi
        pc = 0x93b5cd; continue;
      case 0x93b5cd:
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 93b5cd: cmp eax, esi
        if (!R.zf) { pc = 0x93b5dd; continue; } // 93b5cf: jne 0x93b5dd
        pc = 0x93b5d1; continue;
      case 0x93b5d1:
        R.ecx = (0x1) | 0; // 93b5d1: mov ecx, 1
        R.eax = (0x4) | 0; // 93b5d6: mov eax, 4
        pc = 0x93b606; continue; // 93b5db: jmp 0x93b606
      case 0x93b5dd:
        R.sub((R.eax >>> 0), 0x1, 32); // 93b5dd: cmp eax, 1
        if (!R.zf) { pc = 0x93b5ee; continue; } // 93b5e0: jne 0x93b5ee
        pc = 0x93b5e2; continue;
      case 0x93b5e2:
        R.ecx = (0x3) | 0; // 93b5e2: mov ecx, 3
        R.eax = (0x5) | 0; // 93b5e7: mov eax, 5
        pc = 0x93b606; continue; // 93b5ec: jmp 0x93b606
      case 0x93b5ee:
        R.sub((R.eax >>> 0), 0x2, 32); // 93b5ee: cmp eax, 2
        if (!R.zf) { pc = 0x93b5fc; continue; } // 93b5f1: jne 0x93b5fc
        pc = 0x93b5f3; continue;
      case 0x93b5f3:
        R.ecx = ((R.eax >>> 0)) | 0; // 93b5f3: mov ecx, eax
        R.eax = (0x6) | 0; // 93b5f5: mov eax, 6
        pc = 0x93b606; continue; // 93b5fa: jmp 0x93b606
      case 0x93b5fc:
        R.ecx = (0x8) | 0; // 93b5fc: mov ecx, 8
        R.eax = (0x9) | 0; // 93b601: mov eax, 9
        pc = 0x93b606; continue;
      case 0x93b606:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93b606: movsx eax, ax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 93b609: mov dword ptr [esp + 0x20], 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 93b611: lea eax, [eax + eax*2]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + R.eax * 2 + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93b614: mov si, word ptr [edi + eax*2 + 4]
        R.eax = (((R.edi + R.eax * 2 + 0x4) | 0)) | 0; // 93b619: lea eax, [edi + eax*2 + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 93b61d: mov dword ptr [esp + 0x10], eax
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93b621: movsx eax, cx
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93b624: movsx edx, si
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 93b627: lea ecx, [eax + eax*2]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edi + R.ecx * 2 + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93b62a: mov bp, word ptr [edi + ecx*2 + 4]
        R.eax = (((R.edi + R.ecx * 2 + 0x4) | 0)) | 0; // 93b62f: lea eax, [edi + ecx*2 + 4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 93b633: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 93b637: mov dword ptr [esp + 0x24], ebp
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93b63b: movsx eax, bp
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 93b63e: sub eax, edx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 93b640: inc eax
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 93b641: sar eax, 1
        pc = 0x93b649; continue; // 93b643: jmp 0x93b649
      case 0x93b645:
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93b645: mov ebp, dword ptr [esp + 0x24]
        pc = 0x93b649; continue;
      case 0x93b649:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93b649: mov ecx, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93b64d: mov edx, dword ptr [esp + 0x18]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 93b651: test ecx, ecx
        if (R.zf) { pc = 0x93b657; continue; } // 93b653: je 0x93b657
        pc = 0x93b655; continue;
      case 0x93b655:
        R.edx = ((R.eax >>> 0)) | 0; // 93b655: mov edx, eax
        pc = 0x93b657; continue;
      case 0x93b657:
        R.ecx = ((R.edx >>> 0)) | 0; // 93b657: mov ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 93b659: sub ecx, ebp
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 93b65b: test cx, cx
        if (!R.cL) { pc = 0x93b662; continue; } // 93b65e: jge 0x93b662
        pc = 0x93b660; continue;
      case 0x93b660:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 93b660: neg ecx
        pc = 0x93b662; continue;
      case 0x93b662:
        R.ebp = (((R.esi + R.edx) | 0)) | 0; // 93b662: lea ebp, [esi + edx]
        R.logic(((R.ebp >>> 0) & 0xffff) & ((R.ebp >>> 0) & 0xffff), 16); // 93b665: test bp, bp
        if (!R.cL) { pc = 0x93b66c; continue; } // 93b668: jge 0x93b66c
        pc = 0x93b66a; continue;
      case 0x93b66a:
        R.ebp = (R.neg((R.ebp >>> 0), 32)) | 0; // 93b66a: neg ebp
        pc = 0x93b66c; continue;
      case 0x93b66c:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x3, 16); // 93b66c: cmp cx, 3
        if (!R.cL) { pc = 0x93b678; continue; } // 93b670: jge 0x93b678
        pc = 0x93b672; continue;
      case 0x93b672:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x3, 16); // 93b672: cmp bp, 3
        if (R.cL) { pc = 0x93b688; continue; } // 93b676: jl 0x93b688
        pc = 0x93b678; continue;
      case 0x93b678:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93b678: mov ecx, dword ptr [esp + 0x20]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 93b67c: inc ecx
        R.sub((R.ecx >>> 0), 0x2, 32); // 93b67d: cmp ecx, 2
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 93b680: mov dword ptr [esp + 0x20], ecx
        if (R.cL) { pc = 0x93b645; continue; } // 93b684: jl 0x93b645
        pc = 0x93b686; continue;
      case 0x93b686:
        pc = 0x93b698; continue; // 93b686: jmp 0x93b698
      case 0x93b688:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93b688: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93b68c: mov ecx, dword ptr [esp + 0x10]
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93b690: mov word ptr [eax], dx
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 93b693: neg edx
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93b695: mov word ptr [ecx], dx
        pc = 0x93b698; continue;
      case 0x93b698:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93b698: mov eax, dword ptr [esp + 0x1c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 93b69c: inc eax
        R.sub((R.eax >>> 0), 0x4, 32); // 93b69d: cmp eax, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 93b6a0: mov dword ptr [esp + 0x1c], eax
        if (R.cL) { pc = 0x93b5c7; continue; } // 93b6a4: jl 0x93b5c7
        pc = 0x93b6aa; continue;
      case 0x93b6aa:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93b6aa: mov ecx, dword ptr [esp + 0x18]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 93b6ae: xor edx, edx
        R.eax = ((R.eax & 0xffff0000) | (((((R.ecx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 93b6b0: mov ax, cx
        R.eax = ((R.eax & 0xffff0000) | (((R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x4) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 93b6b3: sub ax, word ptr [edi + 4]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 93b6b7: cmp ax, dx
        if (!R.cL) { pc = 0x93b6be; continue; } // 93b6ba: jge 0x93b6be
        pc = 0x93b6bc; continue;
      case 0x93b6bc:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 93b6bc: neg eax
        pc = 0x93b6be; continue;
      case 0x93b6be:
        R.sub(((R.eax >>> 0) & 0xffff), 0x3, 16); // 93b6be: cmp ax, 3
        if (!R.cL) { pc = 0x93b6c8; continue; } // 93b6c2: jge 0x93b6c8
        pc = 0x93b6c4; continue;
      case 0x93b6c4:
        R.m.w16(((R.edi + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 93b6c4: mov word ptr [edi + 4], cx
        pc = 0x93b6c8; continue;
      case 0x93b6c8:
        R.eax = ((R.eax & 0xffff0000) | (((((R.ecx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 93b6c8: mov ax, cx
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x2e) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 93b6cb: add ax, word ptr [edi + 0x2e]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 93b6cf: cmp ax, dx
        if (!R.cL) { pc = 0x93b6d6; continue; } // 93b6d2: jge 0x93b6d6
        pc = 0x93b6d4; continue;
      case 0x93b6d4:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 93b6d4: neg eax
        pc = 0x93b6d6; continue;
      case 0x93b6d6:
        R.sub(((R.eax >>> 0) & 0xffff), 0x3, 16); // 93b6d6: cmp ax, 3
        if (!R.cL) { pc = 0x93b6e2; continue; } // 93b6da: jge 0x93b6e2
        pc = 0x93b6dc; continue;
      case 0x93b6dc:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 93b6dc: neg ecx
        R.m.w16(((R.edi + 0x2e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 93b6de: mov word ptr [edi + 0x2e], cx
        pc = 0x93b6e2; continue;
      case 0x93b6e2:
        R.eax = (((R.edi + 0x2) | 0)) | 0; // 93b6e2: lea eax, [edi + 2]
        R.ecx = (0xa) | 0; // 93b6e5: mov ecx, 0xa
        pc = 0x93b6ea; continue;
      case 0x93b6ea:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.eax + -0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93b6ea: mov si, word ptr [eax - 2]
        R.esi = ((R.esi & 0xffff0000) | (((R.add(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax + 0x2) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 93b6ee: add si, word ptr [eax + 2]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 93b6f2: add eax, 6
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 93b6f5: dec ecx
        R.m.w16(((R.eax + -0x6) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 93b6f6: mov word ptr [eax - 6], si
        if (!R.zf) { pc = 0x93b6ea; continue; } // 93b6fa: jne 0x93b6ea
        pc = 0x93b6fc; continue;
      case 0x93b6fc:
        R.eax = (((R.edi + 0x54) | 0)) | 0; // 93b6fc: lea eax, [edi + 0x54]
        R.ecx = (0xc) | 0; // 93b6ff: mov ecx, 0xc
        pc = 0x93b704; continue;
      case 0x93b704:
        R.m.w16(((R.eax + -0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93b704: mov word ptr [eax - 0x18], dx
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93b708: mov word ptr [eax], dx
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 93b70b: add eax, 2
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 93b70e: dec ecx
        if (!R.zf) { pc = 0x93b704; continue; } // 93b70f: jne 0x93b704
        pc = 0x93b711; continue;
      case 0x93b711:
        R.eax = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 93b711: mov eax, dword ptr [esp + 0xf8]
        R.esi = (0x1) | 0; // 93b718: mov esi, 1
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 93b71d: cmp eax, edx
        if (!R.zf) { pc = 0x93b835; continue; } // 93b71f: jne 0x93b835
        pc = 0x93b725; continue;
      case 0x93b725:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 93b725: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x2a) | 0)) | 0; // 93b729: lea ecx, [esp + 0x2a]
        R.push((R.eax >>> 0)); // 93b72d: push eax
        R.push((R.ecx >>> 0)); // 93b72e: push ecx
        R.push((R.edx >>> 0)); // 93b72f: push edx
        R.push(0x6f); // 93b730: push 0x6f
        R.push((R.ebx >>> 0)); // 93b732: push ebx
        R.call(0x942a40, { n: 2, thisEcx: false, calleeClean: false }); // 93b733: call 0x942a40
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93b738: add esp, 8
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 93b73b: and eax, 0xffff
        R.push((R.eax >>> 0)); // 93b740: push eax
        R.push((R.ebx >>> 0)); // 93b741: push ebx
        R.call(0x942350, { n: 5, thisEcx: false, calleeClean: false }); // 93b742: call 0x942350
        R.ebp = ((R.eax >>> 0)) | 0; // 93b747: mov ebp, eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 93b749: xor ecx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 93b74b: add esp, 0x14
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93b74e: mov ax, word ptr [ebp + 0x34]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 93b752: cmp ax, cx
        if (R.cLE) { pc = 0x93b824; continue; } // 93b755: jle 0x93b824
        pc = 0x93b75b; continue;
      case 0x93b75b:
        R.m.w16(((R.esp + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b75b: mov word ptr [esp + 0x40], ax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93b760: mov dx, word ptr [ebp + 0x36]
        R.m.w16(((R.esp + 0x42) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93b764: mov word ptr [esp + 0x42], dx
        R.eax = (R.m.u32(((R.ebp + 0x38) | 0) >>> 0)) | 0; // 93b769: mov eax, dword ptr [ebp + 0x38]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 93b76c: mov dword ptr [esp + 0x44], eax
        R.edx = (R.m.u32(((R.ebp + 0x3c) | 0) >>> 0)) | 0; // 93b770: mov edx, dword ptr [ebp + 0x3c]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 93b773: mov dword ptr [esp + 0x48], edx
        R.eax = (R.m.u32(((R.ebp + 0x40) | 0) >>> 0)) | 0; // 93b777: mov eax, dword ptr [ebp + 0x40]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 93b77a: mov dword ptr [esp + 0x4c], eax
        R.edx = (R.m.u32(((R.ebp + 0x44) | 0) >>> 0)) | 0; // 93b77e: mov edx, dword ptr [ebp + 0x44]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edx >>> 0)); // 93b781: mov dword ptr [esp + 0x50], edx
        R.eax = (R.m.u32(((R.ebp + 0x48) | 0) >>> 0)) | 0; // 93b785: mov eax, dword ptr [ebp + 0x48]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 93b788: mov dword ptr [esp + 0x54], eax
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 93b78c: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 93b790: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 93b794: push edx
        R.push((R.eax >>> 0)); // 93b795: push eax
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 93b796: lea edx, [esp + 0x2c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 93b79a: lea eax, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 93b79e: push edx
        R.edx = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 93b79f: mov edx, dword ptr [esp + 0xfc]
        R.push((R.eax >>> 0)); // 93b7a6: push eax
        R.push(0x2); // 93b7a7: push 2
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.ecx >>> 0)); // 93b7a9: mov dword ptr [esp + 0x6c], ecx
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.ecx >>> 0)); // 93b7ad: mov dword ptr [esp + 0x70], ecx
        R.push((R.ecx >>> 0)); // 93b7b1: push ecx
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 93b7b2: lea ecx, [esp + 0x58]
        R.push((R.ecx >>> 0)); // 93b7b6: push ecx
        R.push((R.edx >>> 0)); // 93b7b7: push edx
        R.call(0x934b10, { n: 0, thisEcx: false, calleeClean: false }); // 93b7b8: call 0x934b10
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93b7bd: mov eax, dword ptr [esp + 0x44]
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93b7c1: mov ecx, dword ptr [esp + 0x34]
        R.push((R.eax >>> 0)); // 93b7c5: push eax
        R.push((R.ecx >>> 0)); // 93b7c6: push ecx
        R.call(0x9446a0, { n: 0, thisEcx: false, calleeClean: false }); // 93b7c7: call 0x9446a0
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 93b7cc: mov edx, dword ptr [esp + 0x40]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93b7d0: mov eax, dword ptr [esp + 0x38]
        R.push((R.edx >>> 0)); // 93b7d4: push edx
        R.push((R.eax >>> 0)); // 93b7d5: push eax
        R.call(0x9446a0, { n: 0, thisEcx: false, calleeClean: false }); // 93b7d6: call 0x9446a0
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 93b7db: mov ecx, dword ptr [esp + 0x54]
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93b7df: mov eax, dword ptr [esp + 0x44]
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 93b7e3: sar ecx, 1
        R.push((R.eax >>> 0)); // 93b7e5: push eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.ecx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93b7e6: mov dx, word ptr [eax + ecx*2]
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 93b7ea: mov ecx, dword ptr [esp + 0x4c]
        R.m.w16(((R.edi + 0x3c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93b7ee: mov word ptr [edi + 0x3c], dx
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93b7f2: mov edx, dword ptr [esp + 0x44]
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 93b7f6: sar ecx, 1
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93b7f8: mov cx, word ptr [edx + ecx*2]
        R.m.w16(((R.edi + 0x54) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 93b7fc: mov word ptr [edi + 0x54], cx
        R.edx = (R.m.u32(((R.ebx + 0x5c) | 0) >>> 0)) | 0; // 93b800: mov edx, dword ptr [ebx + 0x5c]
        R.push((R.edx >>> 0)); // 93b803: push edx
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 93b804: call 0x9445d0
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 93b809: mov eax, dword ptr [esp + 0x48]
        R.ecx = (R.m.u32(((R.ebx + 0x5c) | 0) >>> 0)) | 0; // 93b80d: mov ecx, dword ptr [ebx + 0x5c]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 93b810: xor esi, esi
        R.push((R.eax >>> 0)); // 93b812: push eax
        R.push((R.ecx >>> 0)); // 93b813: push ecx
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.esi >>> 0)); // 93b814: mov dword ptr [esp + 0x54], esi
        R.call(0x9445d0, { n: 16, thisEcx: false, calleeClean: false }); // 93b818: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 93b81d: add esp, 0x40
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 93b820: mov dword ptr [esp + 0x10], esi
        pc = 0x93b824; continue;
      case 0x93b824:
        R.push((R.ebp >>> 0)); // 93b824: push ebp
        R.call(0x93c5e0, { n: 1, thisEcx: false, calleeClean: false }); // 93b825: call 0x93c5e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93b82a: add esp, 4
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 93b82d: test esi, esi
        if (R.zf) { pc = 0x93ba19; continue; } // 93b82f: je 0x93ba19
        pc = 0x93b835; continue;
      case 0x93b835:
        R.push((R.ebx >>> 0)); // 93b835: push ebx
        R.call(0x942330, { n: 1, thisEcx: false, calleeClean: false }); // 93b836: call 0x942330
        R.ecx = ((R.eax >>> 0)) | 0; // 93b83b: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93b83d: add esp, 4
        R.edx = R.eax < 0 ? -1 : 0; // 93b840: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3f, 32)) | 0; // 93b841: and edx, 0x3f
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 93b844: xor ebp, ebp
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 93b846: add eax, edx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 93b848: mov dword ptr [esp + 0x3c], ecx
        R.eax = (R.sar((R.eax >>> 0), 0x6, 32)) | 0; // 93b84c: sar eax, 6
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 93b84f: cmp eax, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 93b851: mov dword ptr [esp + 0x20], eax
        if (!R.cL) { pc = 0x93b9c3; continue; } // 93b855: jge 0x93b9c3
        pc = 0x93b85b; continue;
      case 0x93b85b:
        pc = 0x93b861; continue; // 93b85b: jmp 0x93b861
      case 0x93b85d:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93b85d: mov eax, dword ptr [esp + 0x20]
        pc = 0x93b861; continue;
      case 0x93b861:
        R.sub((R.ebp >>> 0), 0x20, 32); // 93b861: cmp ebp, 0x20
        if (!R.cL) { pc = 0x93b9c3; continue; } // 93b864: jge 0x93b9c3
        pc = 0x93b86a; continue;
      case 0x93b86a:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 93b86a: mov dword ptr [esp + 0x1c], 0
        pc = 0x93b878; continue; // 93b872: jmp 0x93b878
      case 0x93b874:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93b874: mov eax, dword ptr [esp + 0x20]
        pc = 0x93b878; continue;
      case 0x93b878:
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 93b878: lea edx, [esp + 0x28]
        R.ecx = (((R.esp + 0x2a) | 0)) | 0; // 93b87c: lea ecx, [esp + 0x2a]
        R.push((R.edx >>> 0)); // 93b880: push edx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93b881: mov edx, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 93b885: push ecx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 93b886: add edx, eax
        R.push(0x0); // 93b888: push 0
        R.push((R.edx >>> 0)); // 93b88a: push edx
        R.push((R.ebx >>> 0)); // 93b88b: push ebx
        R.call(0x942350, { n: 5, thisEcx: false, calleeClean: false }); // 93b88c: call 0x942350
        R.esi = ((R.eax >>> 0)) | 0; // 93b891: mov esi, eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 93b893: xor ecx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 93b895: add esp, 0x14
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93b898: mov ax, word ptr [esi + 0x34]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 93b89c: cmp ax, cx
        if (R.cLE) { pc = 0x93b985; continue; } // 93b89f: jle 0x93b985
        pc = 0x93b8a5; continue;
      case 0x93b8a5:
        R.m.w16(((R.esp + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b8a5: mov word ptr [esp + 0x40], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93b8aa: mov ax, word ptr [esi + 0x36]
        R.m.w16(((R.esp + 0x42) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b8ae: mov word ptr [esp + 0x42], ax
        R.edx = (R.m.u32(((R.esi + 0x38) | 0) >>> 0)) | 0; // 93b8b3: mov edx, dword ptr [esi + 0x38]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 93b8b6: mov dword ptr [esp + 0x44], edx
        R.eax = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 93b8ba: mov eax, dword ptr [esi + 0x3c]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 93b8bd: mov dword ptr [esp + 0x48], eax
        R.edx = (R.m.u32(((R.esi + 0x40) | 0) >>> 0)) | 0; // 93b8c1: mov edx, dword ptr [esi + 0x40]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 93b8c4: mov dword ptr [esp + 0x4c], edx
        R.eax = (R.m.u32(((R.esi + 0x44) | 0) >>> 0)) | 0; // 93b8c8: mov eax, dword ptr [esi + 0x44]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 93b8cb: mov dword ptr [esp + 0x50], eax
        R.edx = (R.m.u32(((R.esi + 0x48) | 0) >>> 0)) | 0; // 93b8cf: mov edx, dword ptr [esi + 0x48]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.edx >>> 0)); // 93b8d2: mov dword ptr [esp + 0x54], edx
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 93b8d6: lea eax, [esp + 0x18]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 93b8da: lea edx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 93b8de: push eax
        R.push((R.edx >>> 0)); // 93b8df: push edx
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 93b8e0: lea eax, [esp + 0x2c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 93b8e4: lea edx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 93b8e8: push eax
        R.push((R.edx >>> 0)); // 93b8e9: push edx
        R.push(0x2); // 93b8ea: push 2
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.ecx >>> 0)); // 93b8ec: mov dword ptr [esp + 0x6c], ecx
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.ecx >>> 0)); // 93b8f0: mov dword ptr [esp + 0x70], ecx
        R.push((R.ecx >>> 0)); // 93b8f4: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x108) | 0) >>> 0)) | 0; // 93b8f5: mov ecx, dword ptr [esp + 0x108]
        R.eax = (((R.esp + 0x58) | 0)) | 0; // 93b8fc: lea eax, [esp + 0x58]
        R.push((R.eax >>> 0)); // 93b900: push eax
        R.push((R.ecx >>> 0)); // 93b901: push ecx
        R.call(0x934b10, { n: 0, thisEcx: false, calleeClean: false }); // 93b902: call 0x934b10
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93b907: mov edx, dword ptr [esp + 0x44]
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93b90b: mov eax, dword ptr [esp + 0x34]
        R.push((R.edx >>> 0)); // 93b90f: push edx
        R.push((R.eax >>> 0)); // 93b910: push eax
        R.call(0x9446a0, { n: 0, thisEcx: false, calleeClean: false }); // 93b911: call 0x9446a0
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 93b916: mov ecx, dword ptr [esp + 0x40]
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93b91a: mov edx, dword ptr [esp + 0x38]
        R.push((R.ecx >>> 0)); // 93b91e: push ecx
        R.push((R.edx >>> 0)); // 93b91f: push edx
        R.call(0x9446a0, { n: 0, thisEcx: false, calleeClean: false }); // 93b920: call 0x9446a0
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 93b925: mov ecx, dword ptr [esp + 0x54]
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93b929: mov eax, dword ptr [esp + 0x44]
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 93b92d: sar ecx, 1
        R.push((R.eax >>> 0)); // 93b92f: push eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.ecx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93b930: mov dx, word ptr [eax + ecx*2]
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 93b934: mov ecx, dword ptr [esp + 0x4c]
        R.m.w16(((R.esp + R.ebp * 2 + 0x9c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93b938: mov word ptr [esp + ebp*2 + 0x9c], dx
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93b940: mov edx, dword ptr [esp + 0x44]
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 93b944: sar ecx, 1
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 93b946: inc ebp
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93b947: mov cx, word ptr [edx + ecx*2]
        R.edx = (R.m.u32(((R.ebx + 0x5c) | 0) >>> 0)) | 0; // 93b94b: mov edx, dword ptr [ebx + 0x5c]
        R.m.w16(((R.esp + R.ebp * 2 + 0xda) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 93b94e: mov word ptr [esp + ebp*2 + 0xda], cx
        R.push((R.edx >>> 0)); // 93b956: push edx
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 93b957: call 0x9445d0
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 93b95c: mov eax, dword ptr [esp + 0x48]
        R.ecx = (R.m.u32(((R.ebx + 0x5c) | 0) >>> 0)) | 0; // 93b960: mov ecx, dword ptr [ebx + 0x5c]
        R.push((R.eax >>> 0)); // 93b963: push eax
        R.push((R.ecx >>> 0)); // 93b964: push ecx
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, 0x0); // 93b965: mov dword ptr [esp + 0x54], 0
        R.call(0x9445d0, { n: 16, thisEcx: false, calleeClean: false }); // 93b96d: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 93b972: add esp, 0x40
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 93b975: mov dword ptr [esp + 0x10], 0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x3e7); // 93b97d: mov dword ptr [esp + 0x1c], 0x3e7
        pc = 0x93b985; continue;
      case 0x93b985:
        R.push((R.esi >>> 0)); // 93b985: push esi
        R.call(0x93c5e0, { n: 1, thisEcx: false, calleeClean: false }); // 93b986: call 0x93c5e0
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93b98b: mov eax, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93b98f: add esp, 4
        R.edx = ((R.eax >>> 0)) | 0; // 93b992: mov edx, eax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 93b994: inc eax
        R.sub((R.edx >>> 0), 0x4, 32); // 93b995: cmp edx, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 93b998: mov dword ptr [esp + 0x1c], eax
        if (R.cL) { pc = 0x93b874; continue; } // 93b99c: jl 0x93b874
        pc = 0x93b9a2; continue;
      case 0x93b9a2:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93b9a2: mov ecx, dword ptr [esp + 0x3c]
        R.eax = ((R.ecx >>> 0)) | 0; // 93b9a6: mov eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 93b9a8: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x1f, 32)) | 0; // 93b9a9: and edx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 93b9ac: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93b9ae: mov eax, dword ptr [esp + 0x20]
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 93b9b2: sar edx, 5
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 93b9b5: add eax, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 93b9b7: cmp eax, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 93b9b9: mov dword ptr [esp + 0x20], eax
        if (R.cL) { pc = 0x93b85d; continue; } // 93b9bd: jl 0x93b85d
        pc = 0x93b9c3; continue;
      case 0x93b9c3:
        R.eax = (((R.esp + 0x68) | 0)) | 0; // 93b9c3: lea eax, [esp + 0x68]
        R.push((R.ebp >>> 0)); // 93b9c7: push ebp
        R.push((R.eax >>> 0)); // 93b9c8: push eax
        R.call(0x9446a0, { n: 0, thisEcx: false, calleeClean: false }); // 93b9c9: call 0x9446a0
        R.ecx = (((R.esp + 0xb0) | 0)) | 0; // 93b9ce: lea ecx, [esp + 0xb0]
        R.push((R.ebp >>> 0)); // 93b9d5: push ebp
        R.push((R.ecx >>> 0)); // 93b9d6: push ecx
        R.call(0x9446a0, { n: 4, thisEcx: false, calleeClean: false }); // 93b9d7: call 0x9446a0
        R.ebp = (R.sar((R.ebp >>> 0), 0x1, 32)) | 0; // 93b9dc: sar ebp, 1
        R.edx = (((R.edi + 0x54) | 0)) | 0; // 93b9de: lea edx, [edi + 0x54]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93b9e1: add esp, 0x10
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + R.ebp * 2 + 0x68) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93b9e4: mov ax, word ptr [esp + ebp*2 + 0x68]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + R.ebp * 2 + 0xa8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93b9e9: mov bp, word ptr [esp + ebp*2 + 0xa8]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 93b9f1: cmp ax, bp
        R.m.w16(((R.edi + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b9f4: mov word ptr [edi + 0x3c], ax
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 93b9f8: mov word ptr [edx], bp
        if (!R.cL) { pc = 0x93ba03; continue; } // 93b9fb: jge 0x93ba03
        pc = 0x93b9fd; continue;
      case 0x93b9fd:
        R.ecx = ((R.eax >>> 0)) | 0; // 93b9fd: mov ecx, eax
        R.eax = ((R.ebp >>> 0)) | 0; // 93b9ff: mov eax, ebp
        pc = 0x93ba05; continue; // 93ba01: jmp 0x93ba05
      case 0x93ba03:
        R.ecx = ((R.ebp >>> 0)) | 0; // 93ba03: mov ecx, ebp
        pc = 0x93ba05; continue;
      case 0x93ba05:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93ba05: movsx eax, ax
        R.esi = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93ba08: movsx esi, cx
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 93ba0b: sub eax, esi
        R.sub((R.eax >>> 0), 0x1, 32); // 93ba0d: cmp eax, 1
        if (!R.cLE) { pc = 0x93ba19; continue; } // 93ba10: jg 0x93ba19
        pc = 0x93ba12; continue;
      case 0x93ba12:
        R.m.w16(((R.edi + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 93ba12: mov word ptr [edi + 0x3c], cx
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 93ba16: mov word ptr [edx], cx
        pc = 0x93ba19; continue;
      case 0x93ba19:
        R.push((R.ebx >>> 0)); // 93ba19: push ebx
        R.call(0x943ec0, { n: 1, thisEcx: false, calleeClean: false }); // 93ba1a: call 0x943ec0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93ba1f: add esp, 4
        R.edi = (R.pop()) | 0; // 93ba22: pop edi
        R.esi = (R.pop()) | 0; // 93ba23: pop esi
        R.ebp = (R.pop()) | 0; // 93ba24: pop ebp
        R.ebx = (R.pop()) | 0; // 93ba25: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xd8, 32)) | 0; // 93ba26: add esp, 0xd8
        return R.ret(0); // 93ba2c: ret 
      default: throw new Error(`f_93b370: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
