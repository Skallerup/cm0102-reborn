// 0x51d2d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=0, 66f4e0=0, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_51d2d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x51d2d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x51d2d0:
        R.esp = (R.sub((R.esp >>> 0), 0x22c, 32)) | 0; // 51d2d0: sub esp, 0x22c
        R.push((R.ebx >>> 0)); // 51d2d6: push ebx
        R.push((R.ebp >>> 0)); // 51d2d7: push ebp
        R.ebp = (((R.m.u16(((R.esp + 0x238) | 0) >>> 0)) << 16 >> 16)) | 0; // 51d2d8: movsx ebp, word ptr [esp + 0x238]
        R.push((R.esi >>> 0)); // 51d2e0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 51d2e1: mov esi, ecx
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 51d2e3: lea eax, [ebp + ebp*2]
        R.push((R.edi >>> 0)); // 51d2e7: push edi
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51d2e8: mov ecx, dword ptr [esi + 0xa3]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 51d2ee: xor ebx, ebx
        R.eax = (((R.ebp + R.eax * 4) | 0)) | 0; // 51d2f0: lea eax, [ebp + eax*4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 51d2f4: mov dword ptr [esp + 0x1c], ebx
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 51d2f8: shl eax, 3
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 51d2fb: mov dword ptr [esp + 0x24], eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 51d2ff: mov dword ptr [esp + 0x30], ebx
        R.eax = (((R.m.u16(((R.eax + R.ecx + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 51d303: movsx eax, word ptr [eax + ecx + 0x18]
        R.edx = (((R.eax * 8) | 0)) | 0; // 51d308: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 51d30f: sub edx, eax
        R.push((R.edx >>> 0)); // 51d311: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 51d312: call 0x944e46
        R.edi = ((R.eax >>> 0)) | 0; // 51d317: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51d319: add esp, 4
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 51d31c: test edi, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 51d31e: mov dword ptr [esp + 0x18], edi
        if (!R.zf) { pc = 0x51d3c3; continue; } // 51d322: jne 0x51d3c3
        pc = 0x51d328; continue;
      case 0x51d328:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 51d328: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 51d32c: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 51d333: push eax
        R.push((R.ecx >>> 0)); // 51d334: push ecx
        R.push((R.edi >>> 0)); // 51d335: push edi
        R.push((R.edi >>> 0)); // 51d336: push edi
        R.push(0x9b55ac); // 51d337: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51d33c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51d341: add esp, 0x14
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 51d344: lea edx, [esp + 0x3c]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 51d348: lea eax, [esp + 0x13c]
        R.push(0x9b56dc); // 51d34f: push 0x9b56dc
        R.push(0xbf8); // 51d354: push 0xbf8
        R.push((R.edx >>> 0)); // 51d359: push edx
        R.push((R.eax >>> 0)); // 51d35a: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 51d35b: call 0x90d130
        R.push((R.eax >>> 0)); // 51d360: push eax
        R.push(0x9a8120); // 51d361: push 0x9a8120
        R.push(0xae24d0); // 51d366: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 51d36b: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 51d370: add esp, 0x1c
        R.push(0x9a8108); // 51d373: push 0x9a8108
        R.push(0xae28bc); // 51d378: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 51d37d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 51d382: add esp, 8
        R.push(0xae24d0); // 51d385: push 0xae24d0
        R.push(0x9a7ff8); // 51d38a: push 0x9a7ff8
        R.push(0xae26c4); // 51d38f: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 51d394: call 0x66f4e0
        R.push((R.edi >>> 0)); // 51d399: push edi
        R.push(0xae26c4); // 51d39a: push 0xae26c4
        R.push(0xae28bc); // 51d39f: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 51d3a4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 51d3a9: add esp, 0x18
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 51d3ac: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 51d3b2: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 51d3b7: call 0x5a8f60
        R.push(0xffffffff); // 51d3bc: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 51d3be: call 0x945934
        pc = 0x51d3c3; continue;
      case 0x51d3c3:
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51d3c3: mov ecx, dword ptr [esi + 0xa3]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 51d3c9: mov edx, dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 51d3cd: mov dword ptr [esp + 0x10], 0
        R.eax = (((R.edx + R.ecx) | 0)) | 0; // 51d3d5: lea eax, [edx + ecx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51d3d8: mov cl, byte ptr [edx + ecx + 0xb]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x4, 32)) | 0; // 51d3dc: and ecx, 4
        R.sub(R.m.u16(((R.eax + 0x1a) | 0) >>> 0), 0x0, 16); // 51d3df: cmp word ptr [eax + 0x1a], 0
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 51d3e4: mov dword ptr [esp + 0x28], ecx
        if (R.cLE) { pc = 0x51d53a; continue; } // 51d3e8: jle 0x51d53a
        pc = 0x51d3ee; continue;
      case 0x51d3ee:
        R.ecx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 51d3ee: movsx ecx, word ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d3f3: mov edx, dword ptr [esi + 0xad]
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51d3f9: lea eax, [ecx + ecx*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 51d3fc: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 51d3ff: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 51d401: sub eax, ecx
        R.ecx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51d403: mov ecx, dword ptr [edx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d406: mov dx, word ptr [ecx + eax]
        R.sub(((R.edx >>> 0) & 0xffff), 0xffff, 16); // 51d40a: cmp dx, -1
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51d40e: movsx ecx, bx
        if (R.zf) { pc = 0x51d472; continue; } // 51d411: je 0x51d472
        pc = 0x51d413; continue;
      case 0x51d413:
        R.edi = (((R.ecx * 8) | 0)) | 0; // 51d413: lea edi, [ecx*8]
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 51d41a: sub edi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 51d41c: mov ecx, dword ptr [esp + 0x18]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 51d420: add ecx, edi
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 51d422: inc ebx
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51d423: mov word ptr [ecx], dx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d426: mov edx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51d42c: mov edx, dword ptr [edx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d42f: mov dx, word ptr [edx + eax + 0xe]
        R.m.w16(((R.ecx + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51d434: mov word ptr [ecx + 2], dx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d438: mov edx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51d43e: mov edx, dword ptr [edx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d441: mov dx, word ptr [edx + eax + 0xa]
        R.m.w16(((R.ecx + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51d446: mov word ptr [ecx + 4], dx
        R.edi = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51d44a: mov edi, dword ptr [esi + 0xa7]
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 51d450: movsx edx, word ptr [ecx]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 51d453: lea edx, [edx + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + R.edx * 2 + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51d456: mov dl, byte ptr [edi + edx*2 + 4]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 51d45a: mov edi, dword ptr [esp + 0x18]
        R.m.w8(((R.ecx + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 51d45e: mov byte ptr [ecx + 6], dl
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d461: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51d467: mov edx, dword ptr [ecx + ebp*4]
        R.m.w16(((R.edx + R.eax) | 0) >>> 0, 0xfffe); // 51d46a: mov word ptr [edx + eax], 0xfffe
        pc = 0x51d488; continue; // 51d470: jmp 0x51d488
      case 0x51d472:
        R.edx = (((R.ecx * 8) | 0)) | 0; // 51d472: lea edx, [ecx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 51d479: sub edx, ecx
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 51d47b: inc ebx
        R.ecx = (((R.edx + R.edi) | 0)) | 0; // 51d47c: lea ecx, [edx + edi]
        R.m.w16(((R.ecx) | 0) >>> 0, 0xffff); // 51d47f: mov word ptr [ecx], 0xffff
        R.m.w8(((R.ecx + 0x6) | 0) >>> 0, 0xff); // 51d484: mov byte ptr [ecx + 6], 0xff
        pc = 0x51d488; continue;
      case 0x51d488:
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d488: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51d48e: mov edx, dword ptr [ecx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d491: mov dx, word ptr [edx + eax + 2]
        R.sub(((R.edx >>> 0) & 0xffff), 0xffff, 16); // 51d496: cmp dx, -1
        if (R.zf) { pc = 0x51d4ff; continue; } // 51d49a: je 0x51d4ff
        pc = 0x51d49c; continue;
      case 0x51d49c:
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51d49c: movsx ecx, bx
        R.edi = (((R.ecx * 8) | 0)) | 0; // 51d49f: lea edi, [ecx*8]
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 51d4a6: sub edi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 51d4a8: mov ecx, dword ptr [esp + 0x18]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 51d4ac: add ecx, edi
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 51d4ae: inc ebx
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51d4af: mov word ptr [ecx], dx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d4b2: mov edx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51d4b8: mov edx, dword ptr [edx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d4bb: mov dx, word ptr [edx + eax + 0x10]
        R.m.w16(((R.ecx + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51d4c0: mov word ptr [ecx + 2], dx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d4c4: mov edx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51d4ca: mov edx, dword ptr [edx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d4cd: mov dx, word ptr [edx + eax + 0xc]
        R.m.w16(((R.ecx + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51d4d2: mov word ptr [ecx + 4], dx
        R.edi = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51d4d6: mov edi, dword ptr [esi + 0xa7]
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 51d4dc: movsx edx, word ptr [ecx]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 51d4df: lea edx, [edx + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + R.edx * 2 + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51d4e2: mov dl, byte ptr [edi + edx*2 + 4]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 51d4e6: mov edi, dword ptr [esp + 0x18]
        R.m.w8(((R.ecx + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 51d4ea: mov byte ptr [ecx + 6], dl
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d4ed: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51d4f3: mov edx, dword ptr [ecx + ebp*4]
        R.m.w16(((R.edx + R.eax + 0x2) | 0) >>> 0, 0xfffe); // 51d4f6: mov word ptr [edx + eax + 2], 0xfffe
        pc = 0x51d518; continue; // 51d4fd: jmp 0x51d518
      case 0x51d4ff:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51d4ff: movsx eax, bx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 51d502: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51d509: sub ecx, eax
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 51d50b: inc ebx
        R.eax = (((R.ecx + R.edi) | 0)) | 0; // 51d50c: lea eax, [ecx + edi]
        R.m.w16(((R.eax) | 0) >>> 0, 0xffff); // 51d50f: mov word ptr [eax], 0xffff
        R.m.w8(((R.eax + 0x6) | 0) >>> 0, 0xff); // 51d514: mov byte ptr [eax + 6], 0xff
        pc = 0x51d518; continue;
      case 0x51d518:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51d518: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51d51c: mov edx, dword ptr [esi + 0xa3]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 51d522: mov ecx, dword ptr [esp + 0x24]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 51d526: inc eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 51d527: mov dword ptr [esp + 0x10], eax
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ecx + R.edx + 0x1a) | 0) >>> 0), 16); // 51d52b: cmp ax, word ptr [ecx + edx + 0x1a]
        if (R.cL) { pc = 0x51d3ee; continue; } // 51d530: jl 0x51d3ee
        pc = 0x51d536; continue;
      case 0x51d536:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 51d536: mov dword ptr [esp + 0x1c], ebx
        pc = 0x51d53a; continue;
      case 0x51d53a:
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51d53a: movsx edx, bx
        R.push(0x51ebc0); // 51d53d: push 0x51ebc0
        R.push(0x7); // 51d542: push 7
        R.push((R.edx >>> 0)); // 51d544: push edx
        R.push((R.edi >>> 0)); // 51d545: push edi
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 51d546: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 51d54b: add esp, 0x10
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x0); // 51d54e: mov dword ptr [esp + 0x34], 0
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 51d556: test bx, bx
        if (R.cLE) { pc = 0x51d9cb; continue; } // 51d559: jle 0x51d9cb
        pc = 0x51d55f; continue;
      case 0x51d55f:
        R.eax = (((R.m.u16(((R.esp + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 51d55f: movsx eax, word ptr [esp + 0x34]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 51d564: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51d56b: sub ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + R.ecx + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51d56d: mov al, byte ptr [edi + ecx + 6]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 51d571: add edi, ecx
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 51d573: cmp al, 0xff
        if (R.zf) { pc = 0x51d9c7; continue; } // 51d575: je 0x51d9c7
        pc = 0x51d57b; continue;
      case 0x51d57b:
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51d57b: mov edx, dword ptr [esi + 0xa3]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 51d581: mov eax, dword ptr [esp + 0x24]
        R.ecx = (((R.m.u16(((R.eax + R.edx + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 51d585: movsx ecx, word ptr [eax + edx + 0x1a]
        R.push((R.ecx >>> 0)); // 51d58a: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 51d58b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51d590: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 51d593: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 51d597: mov dword ptr [esp + 0x38], eax
        pc = 0x51d59b; continue;
      case 0x51d59b:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 51d59b: mov ecx, dword ptr [esp + 0x30]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 51d59f: mov dword ptr [esp + 0x20], 0
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 51d5a7: test ecx, ecx
        if (R.zf) { pc = 0x51d709; continue; } // 51d5a9: je 0x51d709
        pc = 0x51d5af; continue;
      case 0x51d5af:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51d5af: movsx eax, ax
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d5b2: mov edx, dword ptr [esi + 0xad]
        R.ebx = (((R.eax + R.eax * 2) | 0)) | 0; // 51d5b8: lea ebx, [eax + eax*2]
        R.ebx = (((R.ebx + R.ebx * 8) | 0)) | 0; // 51d5bb: lea ebx, [ebx + ebx*8]
        R.ebx = (R.shl((R.ebx >>> 0), 0x1, 32)) | 0; // 51d5be: shl ebx, 1
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 51d5c0: sub ebx, eax
        R.eax = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51d5c2: mov eax, dword ptr [edx + ebp*4]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 51d5c5: add eax, ebx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 51d5c7: mov dword ptr [esp + 0x2c], eax
        R.sub(R.m.u16(((R.eax) | 0) >>> 0), 0xfffe, 16); // 51d5cb: cmp word ptr [eax], -2
        if (!R.zf) { pc = 0x51d62e; continue; } // 51d5cf: jne 0x51d62e
        pc = 0x51d5d1; continue;
      case 0x51d5d1:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 51d5d1: mov ecx, dword ptr [esp + 0x28]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 51d5d5: test ecx, ecx
        if (R.zf) { pc = 0x51d61b; continue; } // 51d5d7: je 0x51d61b
        pc = 0x51d5d9; continue;
      case 0x51d5d9:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d5d9: mov dx, word ptr [edi]
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 51d5dc: test dx, dx
        if (R.cL) { pc = 0x51d61b; continue; } // 51d5df: jl 0x51d61b
        pc = 0x51d5e1; continue;
      case 0x51d5e1:
        R.sub(R.m.u16(((R.eax + 0x2) | 0) >>> 0), 0x0, 16); // 51d5e1: cmp word ptr [eax + 2], 0
        if (R.cL) { pc = 0x51d61b; continue; } // 51d5e6: jl 0x51d61b
        pc = 0x51d5e8; continue;
      case 0x51d5e8:
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51d5e8: mov ecx, dword ptr [esi + 0xa7]
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51d5ee: movsx eax, dx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 51d5f1: lea edx, [eax + eax*2]
        R.edx = (R.m.u32(((R.ecx + R.edx * 2) | 0) >>> 0)) | 0; // 51d5f4: mov edx, dword ptr [ecx + edx*2]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 51d5f7: test edx, edx
        if (R.zf) { pc = 0x51d617; continue; } // 51d5f9: je 0x51d617
        pc = 0x51d5fb; continue;
      case 0x51d5fb:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 51d5fb: mov eax, dword ptr [esp + 0x2c]
        R.eax = (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 51d5ff: movsx eax, word ptr [eax + 2]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 51d603: lea eax, [eax + eax*2]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 2) | 0) >>> 0)) | 0; // 51d606: mov ecx, dword ptr [ecx + eax*2]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 51d609: test ecx, ecx
        if (R.zf) { pc = 0x51d617; continue; } // 51d60b: je 0x51d617
        pc = 0x51d60d; continue;
      case 0x51d60d:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 51d60d: mov ecx, dword ptr [ecx + 0x53]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 51d610: mov eax, dword ptr [edx + 0x53]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 51d613: cmp ecx, eax
        if (R.zf) { pc = 0x51d62a; continue; } // 51d615: je 0x51d62a
        pc = 0x51d617; continue;
      case 0x51d617:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 51d617: mov eax, dword ptr [esp + 0x2c]
        pc = 0x51d61b; continue;
      case 0x51d61b:
        R.ecx = (0x1) | 0; // 51d61b: mov ecx, 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 51d620: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 51d624: mov dword ptr [esp + 0x20], ecx
        pc = 0x51d62e; continue; // 51d628: jmp 0x51d62e
      case 0x51d62a:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 51d62a: mov eax, dword ptr [esp + 0x2c]
        pc = 0x51d62e; continue;
      case 0x51d62e:
        R.sub(R.m.u16(((R.eax + 0x2) | 0) >>> 0), 0xfffe, 16); // 51d62e: cmp word ptr [eax + 2], -2
        if (!R.zf) { pc = 0x51d6b3; continue; } // 51d633: jne 0x51d6b3
        pc = 0x51d635; continue;
      case 0x51d635:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 51d635: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51d639: test eax, eax
        if (R.zf) { pc = 0x51d64f; continue; } // 51d63b: je 0x51d64f
        pc = 0x51d63d; continue;
      case 0x51d63d:
        R.push(0x2); // 51d63d: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 51d63f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51d644: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51d647: test eax, eax
        if (!R.zf) { pc = 0x51d879; continue; } // 51d649: jne 0x51d879
        pc = 0x51d64f; continue;
      case 0x51d64f:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 51d64f: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51d653: test eax, eax
        if (R.zf) { pc = 0x51d76f; continue; } // 51d655: je 0x51d76f
        pc = 0x51d65b; continue;
      case 0x51d65b:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d65b: mov ax, word ptr [edi]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 51d65e: test ax, ax
        if (R.cL) { pc = 0x51d76f; continue; } // 51d661: jl 0x51d76f
        pc = 0x51d667; continue;
      case 0x51d667:
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d667: mov edx, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51d66d: mov ecx, dword ptr [edx + ebp*4]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.ecx + R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d670: mov bx, word ptr [ecx + ebx]
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 51d674: test bx, bx
        if (R.cL) { pc = 0x51d76f; continue; } // 51d677: jl 0x51d76f
        pc = 0x51d67d; continue;
      case 0x51d67d:
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51d67d: mov ecx, dword ptr [esi + 0xa7]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51d683: movsx eax, ax
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 51d686: lea edx, [eax + eax*2]
        R.edx = (R.m.u32(((R.ecx + R.edx * 2) | 0) >>> 0)) | 0; // 51d689: mov edx, dword ptr [ecx + edx*2]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 51d68c: test edx, edx
        if (R.zf) { pc = 0x51d76f; continue; } // 51d68e: je 0x51d76f
        pc = 0x51d694; continue;
      case 0x51d694:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51d694: movsx eax, bx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 51d697: lea eax, [eax + eax*2]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 2) | 0) >>> 0)) | 0; // 51d69a: mov ecx, dword ptr [ecx + eax*2]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 51d69d: test ecx, ecx
        if (R.zf) { pc = 0x51d76f; continue; } // 51d69f: je 0x51d76f
        pc = 0x51d6a5; continue;
      case 0x51d6a5:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 51d6a5: mov ecx, dword ptr [ecx + 0x53]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 51d6a8: mov eax, dword ptr [edx + 0x53]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 51d6ab: cmp ecx, eax
        if (!R.zf) { pc = 0x51d76f; continue; } // 51d6ad: jne 0x51d76f
        pc = 0x51d6b3; continue;
      case 0x51d6b3:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 51d6b3: mov ebx, dword ptr [esp + 0x1c]
        pc = 0x51d6b7; continue;
      case 0x51d6b7:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 51d6b7: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51d6bb: test eax, eax
        if (!R.zf) { pc = 0x51d87d; continue; } // 51d6bd: jne 0x51d87d
        pc = 0x51d6c3; continue;
      case 0x51d6c3:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 51d6c3: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51d6c7: mov ecx, dword ptr [esi + 0xa3]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 51d6cd: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 51d6d1: inc eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 51d6d2: mov dword ptr [esp + 0x14], eax
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edx + R.ecx + 0x1a) | 0) >>> 0), 16); // 51d6d6: cmp ax, word ptr [edx + ecx + 0x1a]
        if (R.cL) { pc = 0x51d6e5; continue; } // 51d6db: jl 0x51d6e5
        pc = 0x51d6dd; continue;
      case 0x51d6dd:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 51d6dd: mov dword ptr [esp + 0x14], 0
        pc = 0x51d6e5; continue;
      case 0x51d6e5:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 51d6e5: mov eax, dword ptr [esp + 0x14]
        R.sub(R.m.u16(((R.esp + 0x38) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 51d6e9: cmp word ptr [esp + 0x38], ax
        if (!R.zf) { pc = 0x51d59b; continue; } // 51d6ee: jne 0x51d59b
        pc = 0x51d6f4; continue;
      case 0x51d6f4:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 51d6f4: mov ecx, dword ptr [esp + 0x30]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 51d6f8: test ecx, ecx
        if (!R.zf) { pc = 0x51d756; continue; } // 51d6fa: jne 0x51d756
        pc = 0x51d6fc; continue;
      case 0x51d6fc:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x1); // 51d6fc: mov dword ptr [esp + 0x30], 1
        pc = 0x51d59b; continue; // 51d704: jmp 0x51d59b
      case 0x51d709:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51d709: movsx eax, ax
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d70c: mov edx, dword ptr [esi + 0xad]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51d712: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51d715: mov edx, dword ptr [edx + ebp*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51d718: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51d71b: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51d71d: sub ecx, eax
        R.eax = (((R.edx + R.ecx) | 0)) | 0; // 51d71f: lea eax, [edx + ecx]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d722: mov cx, word ptr [edx + ecx]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 51d726: test cx, cx
        if (!R.cL) { pc = 0x51d6c3; continue; } // 51d729: jge 0x51d6c3
        pc = 0x51d72b; continue;
      case 0x51d72b:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d72b: mov ax, word ptr [eax + 2]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 51d72f: test ax, ax
        if (!R.cL) { pc = 0x51d6c3; continue; } // 51d732: jge 0x51d6c3
        pc = 0x51d734; continue;
      case 0x51d734:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xfffe, 16); // 51d734: cmp cx, -2
        if (!R.zf) { pc = 0x51d747; continue; } // 51d738: jne 0x51d747
        pc = 0x51d73a; continue;
      case 0x51d73a:
        R.ecx = (0x1) | 0; // 51d73a: mov ecx, 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 51d73f: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 51d743: mov dword ptr [esp + 0x20], ecx
        pc = 0x51d747; continue;
      case 0x51d747:
        R.sub(((R.eax >>> 0) & 0xffff), 0xfffe, 16); // 51d747: cmp ax, 0xfffe
        if (R.zf) { pc = 0x51d856; continue; } // 51d74b: je 0x51d856
        pc = 0x51d751; continue;
      case 0x51d751:
        pc = 0x51d6b7; continue; // 51d751: jmp 0x51d6b7
      case 0x51d756:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 51d756: mov ecx, dword ptr [esp + 0x28]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 51d75a: test ecx, ecx
        if (R.zf) { pc = 0x51d94d; continue; } // 51d75c: je 0x51d94d
        pc = 0x51d762; continue;
      case 0x51d762:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 51d762: mov dword ptr [esp + 0x28], 0
        pc = 0x51d59b; continue; // 51d76a: jmp 0x51d59b
      case 0x51d76f:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 51d76f: mov ebx, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 51d773: mov dword ptr [esp + 0x10], 0
        pc = 0x51d77b; continue;
      case 0x51d77b:
        R.ecx = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 51d77b: movsx ecx, word ptr [esp + 0x14]
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51d780: lea eax, [ecx + ecx*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 51d783: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 51d786: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 51d788: sub eax, ecx
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d78a: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51d790: mov edx, dword ptr [ecx + ebp*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d793: mov cx, word ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51d796: mov word ptr [edx + eax + 2], cx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d79b: mov edx, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51d7a1: mov ecx, dword ptr [edx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d7a4: mov dx, word ptr [edi + 2]
        R.m.w16(((R.ecx + R.eax + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51d7a8: mov word ptr [ecx + eax + 0x10], dx
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d7ad: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51d7b3: mov edx, dword ptr [ecx + ebp*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d7b6: mov cx, word ptr [edi + 4]
        R.m.w16(((R.edx + R.eax + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51d7ba: mov word ptr [edx + eax + 0xc], cx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d7bf: mov ax, word ptr [edi + 2]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 51d7c3: cmp ax, 0xffff
        if (R.zf) { pc = 0x51d83b; continue; } // 51d7c7: je 0x51d83b
        pc = 0x51d7c9; continue;
      case 0x51d7c9:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51d7c9: movsx edx, ax
        R.eax = (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 51d7cc: movsx eax, word ptr [edi + 4]
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d7d0: mov ebx, dword ptr [esi + 0xad]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51d7d6: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 51d7d9: mov edx, dword ptr [ebx + edx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51d7dc: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51d7df: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51d7e1: sub ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x240) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d7e3: mov ax, word ptr [esp + 0x240]
        R.m.w16(((R.edx + R.ecx + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51d7eb: mov word ptr [edx + ecx + 0x12], ax
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d7f0: mov ebx, dword ptr [esi + 0xad]
        R.eax = (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 51d7f6: movsx eax, word ptr [edi + 4]
        R.edx = (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 51d7fa: movsx edx, word ptr [edi + 2]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51d7fe: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 51d801: mov edx, dword ptr [ebx + edx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51d804: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51d807: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51d809: sub ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d80b: mov ax, word ptr [esp + 0x14]
        R.m.w16(((R.edx + R.ecx + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51d810: mov word ptr [edx + ecx + 6], ax
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d815: mov ebx, dword ptr [esi + 0xad]
        R.eax = (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 51d81b: movsx eax, word ptr [edi + 4]
        R.edx = (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 51d81f: movsx edx, word ptr [edi + 2]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51d823: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 51d826: mov edx, dword ptr [ebx + edx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51d829: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51d82c: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51d82e: sub ecx, eax
        R.m.w16(((R.edx + R.ecx + 0x8) | 0) >>> 0, 0x0); // 51d830: mov word ptr [edx + ecx + 8], 0
        pc = 0x51d837; continue;
      case 0x51d837:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 51d837: mov ebx, dword ptr [esp + 0x1c]
        pc = 0x51d83b; continue;
      case 0x51d83b:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 51d83b: mov eax, dword ptr [esp + 0x34]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 51d83f: mov edi, dword ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 51d843: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 51d844: cmp ax, bx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 51d847: mov dword ptr [esp + 0x34], eax
        if (R.cL) { pc = 0x51d55f; continue; } // 51d84b: jl 0x51d55f
        pc = 0x51d851; continue;
      case 0x51d851:
        pc = 0x51d9cb; continue; // 51d851: jmp 0x51d9cb
      case 0x51d856:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 51d856: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51d85a: test eax, eax
        if (R.zf) { pc = 0x51d86c; continue; } // 51d85c: je 0x51d86c
        pc = 0x51d85e; continue;
      case 0x51d85e:
        R.push(0x2); // 51d85e: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 51d860: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51d865: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51d868: test eax, eax
        if (!R.zf) { pc = 0x51d87d; continue; } // 51d86a: jne 0x51d87d
        pc = 0x51d86c; continue;
      case 0x51d86c:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 51d86c: mov dword ptr [esp + 0x10], 0
        pc = 0x51d77b; continue; // 51d874: jmp 0x51d77b
      case 0x51d879:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 51d879: mov ebx, dword ptr [esp + 0x1c]
        pc = 0x51d87d; continue;
      case 0x51d87d:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51d87d: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51d881: test eax, eax
        if (R.zf) { pc = 0x51d77b; continue; } // 51d883: je 0x51d77b
        pc = 0x51d889; continue;
      case 0x51d889:
        R.ecx = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 51d889: movsx ecx, word ptr [esp + 0x14]
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51d88e: lea eax, [ecx + ecx*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 51d891: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 51d894: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 51d896: sub eax, ecx
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d898: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51d89e: mov edx, dword ptr [ecx + ebp*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d8a1: mov cx, word ptr [edi]
        R.m.w16(((R.edx + R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51d8a4: mov word ptr [edx + eax], cx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d8a8: mov edx, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51d8ae: mov ecx, dword ptr [edx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d8b1: mov dx, word ptr [edi + 2]
        R.m.w16(((R.ecx + R.eax + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51d8b5: mov word ptr [ecx + eax + 0xe], dx
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d8ba: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51d8c0: mov edx, dword ptr [ecx + ebp*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d8c3: mov cx, word ptr [edi + 4]
        R.m.w16(((R.edx + R.eax + 0xa) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51d8c7: mov word ptr [edx + eax + 0xa], cx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d8cc: mov ax, word ptr [edi + 2]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 51d8d0: cmp ax, 0xffff
        if (R.zf) { pc = 0x51d83b; continue; } // 51d8d4: je 0x51d83b
        pc = 0x51d8da; continue;
      case 0x51d8da:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51d8da: movsx edx, ax
        R.eax = (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 51d8dd: movsx eax, word ptr [edi + 4]
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d8e1: mov ebx, dword ptr [esi + 0xad]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51d8e7: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 51d8ea: mov edx, dword ptr [ebx + edx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51d8ed: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51d8f0: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51d8f2: sub ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x240) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d8f4: mov ax, word ptr [esp + 0x240]
        R.m.w16(((R.edx + R.ecx + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51d8fc: mov word ptr [edx + ecx + 0x12], ax
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d901: mov ebx, dword ptr [esi + 0xad]
        R.eax = (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 51d907: movsx eax, word ptr [edi + 4]
        R.edx = (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 51d90b: movsx edx, word ptr [edi + 2]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51d90f: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 51d912: mov edx, dword ptr [ebx + edx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51d915: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51d918: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51d91a: sub ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51d91c: mov ax, word ptr [esp + 0x14]
        R.m.w16(((R.edx + R.ecx + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51d921: mov word ptr [edx + ecx + 6], ax
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51d926: mov ebx, dword ptr [esi + 0xad]
        R.eax = (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 51d92c: movsx eax, word ptr [edi + 4]
        R.edx = (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 51d930: movsx edx, word ptr [edi + 2]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51d934: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 51d937: mov edx, dword ptr [ebx + edx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51d93a: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51d93d: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51d93f: sub ecx, eax
        R.m.w16(((R.edx + R.ecx + 0x8) | 0) >>> 0, 0x1); // 51d941: mov word ptr [edx + ecx + 8], 1
        pc = 0x51d837; continue; // 51d948: jmp 0x51d837
      case 0x51d94d:
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 51d94d: lea eax, [esp + 0x13c]
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 51d954: lea ecx, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 51d958: push eax
        R.push((R.ecx >>> 0)); // 51d959: push ecx
        R.push(0x0); // 51d95a: push 0
        R.push(0x0); // 51d95c: push 0
        R.push(0x9b55ac); // 51d95e: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51d963: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51d968: add esp, 0x14
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 51d96b: lea edx, [esp + 0x13c]
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 51d972: lea eax, [esp + 0x3c]
        R.push(0xcff); // 51d976: push 0xcff
        R.push((R.edx >>> 0)); // 51d97b: push edx
        R.push((R.eax >>> 0)); // 51d97c: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 51d97d: call 0x90d130
        R.push((R.eax >>> 0)); // 51d982: push eax
        R.push(0x9870e8); // 51d983: push 0x9870e8
        R.push(0xae24d0); // 51d988: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 51d98d: call 0x944c9f
        R.push(0x0); // 51d992: push 0
        R.push(0xae24d0); // 51d994: push 0xae24d0
        R.push(0x9870e0); // 51d999: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 51d99e: call 0x5e8290
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 51d9a3: mov ecx, dword ptr [esp + 0x3c]
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 51d9a7: mov dword ptr [0xb67a34], 0
        R.push((R.ecx >>> 0)); // 51d9b1: push ecx
        R.call(0x9452ca, { n: 10, thisEcx: true, calleeClean: false }); // 51d9b2: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 51d9b7: add esp, 0x28
        R.edi = (R.pop()) | 0; // 51d9ba: pop edi
        R.esi = (R.pop()) | 0; // 51d9bb: pop esi
        R.ebp = (R.pop()) | 0; // 51d9bc: pop ebp
        R.ebx = (R.pop()) | 0; // 51d9bd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x22c, 32)) | 0; // 51d9be: add esp, 0x22c
        return R.ret(1); // 51d9c4: ret 4
      case 0x51d9c7:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 51d9c7: mov edi, dword ptr [esp + 0x18]
        pc = 0x51d9cb; continue;
      case 0x51d9cb:
        R.push((R.edi >>> 0)); // 51d9cb: push edi
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 51d9cc: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51d9d1: add esp, 4
        R.edi = (R.pop()) | 0; // 51d9d4: pop edi
        R.esi = (R.pop()) | 0; // 51d9d5: pop esi
        R.ebp = (R.pop()) | 0; // 51d9d6: pop ebp
        R.ebx = (R.pop()) | 0; // 51d9d7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x22c, 32)) | 0; // 51d9d8: add esp, 0x22c
        return R.ret(1); // 51d9de: ret 4
      default: throw new Error(`f_51d2d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
