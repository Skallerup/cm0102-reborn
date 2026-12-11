// 0x91a240 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549ef0=2tc, 5e8290=9, 6826d0=1tc, 6827d0=1tc, 88c6d0=12tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_91a240(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x91a240;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x91a240:
        R.push(0xffffffff); // 91a240: push -1
        R.push(0x965a54); // 91a242: push 0x965a54
        R.eax = (0) | 0; // 91a247: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 91a24d: push eax
        /* fs */ // 91a24e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x224, 32)) | 0; // 91a255: sub esp, 0x224
        R.push((R.ebx >>> 0)); // 91a25b: push ebx
        R.push((R.ebp >>> 0)); // 91a25c: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 91a25d: mov ebp, ecx
        R.push((R.esi >>> 0)); // 91a25f: push esi
        R.push((R.edi >>> 0)); // 91a260: push edi
        R.eax = (R.m.u32(((R.ebp + 0xba) | 0) >>> 0)) | 0; // 91a261: mov eax, dword ptr [ebp + 0xba]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91a267: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91a26b: mov dx, word ptr [eax]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 91a26e: add cx, word ptr [ebp + 0x40]
        R.push((R.ecx >>> 0)); // 91a272: push ecx
        R.push((R.edx >>> 0)); // 91a273: push edx
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 91a274: lea ecx, [esp + 0x2c]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 91a278: call 0x549ef0
        R.eax = (((R.m.u16(((R.ebp + 0xa9) | 0) >>> 0)) << 16 >> 16)) | 0; // 91a27d: movsx eax, word ptr [ebp + 0xa9]
        R.edx = (R.m.u32(((R.ebp + 0xba) | 0) >>> 0)) | 0; // 91a284: mov edx, dword ptr [ebp + 0xba]
        R.ecx = ((R.eax >>> 0)) | 0; // 91a28a: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 91a28c: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 91a28f: add ecx, eax
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 91a291: xor esi, esi
        R.m.w32(((R.esp + 0x23c) | 0) >>> 0, (R.esi >>> 0)); // 91a293: mov dword ptr [esp + 0x23c], esi
        R.eax = (((R.ecx + R.edx) | 0)) | 0; // 91a29a: lea eax, [ecx + edx]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edx + -0x3f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91a29d: mov cx, word ptr [ecx + edx - 0x3f]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + -0x41) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91a2a2: mov dx, word ptr [eax - 0x41]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 91a2a6: add cx, word ptr [ebp + 0x40]
        R.push((R.ecx >>> 0)); // 91a2aa: push ecx
        R.push((R.edx >>> 0)); // 91a2ab: push edx
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 91a2ac: lea ecx, [esp + 0x34]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 91a2b0: call 0x549ef0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0xff) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91a2b5: mov cl, byte ptr [ebp + 0xff]
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 91a2bb: or eax, 0xffffffff
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 91a2be: cmp cl, 0xff
        R.m.w8(((R.esp + 0x23c) | 0) >>> 0, 0x1); // 91a2c1: mov byte ptr [esp + 0x23c], 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 91a2c9: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x91a467; continue; } // 91a2cd: jl 0x91a467
        pc = 0x91a2d3; continue;
      case 0x91a2d3:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 91a2d3: mov dword ptr [esp + 0x14], esi
        pc = 0x91a2dd; continue; // 91a2d7: jmp 0x91a2dd
      case 0x91a2d9:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 91a2d9: mov eax, dword ptr [esp + 0x10]
        pc = 0x91a2dd; continue;
      case 0x91a2dd:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 91a2dd: cmp eax, -1
        if (R.cLE) { pc = 0x91a2ea; continue; } // 91a2e0: jle 0x91a2ea
        pc = 0x91a2e2; continue;
      case 0x91a2e2:
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 91a2e2: mov ecx, dword ptr [ebp + 0xc]
        R.esi = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 91a2e5: mov esi, dword ptr [ecx + eax*4]
        pc = 0x91a2ec; continue; // 91a2e8: jmp 0x91a2ec
      case 0x91a2ea:
        R.esi = ((R.ebp >>> 0)) | 0; // 91a2ea: mov esi, ebp
        pc = 0x91a2ec; continue;
      case 0x91a2ec:
        R.push(0x0); // 91a2ec: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 91a2ee: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 91a2f0: call 0x6827d0
        R.push(0x1); // 91a2f5: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 91a2f7: mov ecx, esi
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 91a2f9: call 0x6826d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 91a2fe: mov edx, dword ptr [eax]
        R.push(0x10); // 91a300: push 0x10
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 91a302: mov dword ptr [esp + 0x20], edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 91a306: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91a30b: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 91a30e: mov dword ptr [esp + 0x18], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91a312: test eax, eax
        if (R.zf) { pc = 0x91a494; continue; } // 91a314: je 0x91a494
        pc = 0x91a31a; continue;
      case 0x91a31a:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 91a31a: xor edi, edi
        R.ebx = ((R.eax >>> 0)) | 0; // 91a31c: mov ebx, eax
        pc = 0x91a31e; continue;
      case 0x91a31e:
        R.push((R.edi >>> 0)); // 91a31e: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 91a31f: mov ecx, esi
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 91a321: call 0x6826d0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 91a326: mov eax, dword ptr [eax]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 91a328: inc edi
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 91a329: add ebx, 4
        R.sub((R.edi >>> 0), 0x4, 32); // 91a32c: cmp edi, 4
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 91a32f: mov ecx, dword ptr [eax]
        R.m.w32(((R.ebx + -0x4) | 0) >>> 0, (R.ecx >>> 0)); // 91a331: mov dword ptr [ebx - 4], ecx
        if (R.cL) { pc = 0x91a31e; continue; } // 91a334: jl 0x91a31e
        pc = 0x91a336; continue;
      case 0x91a336:
        R.push(0xee); // 91a336: push 0xee
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 91a33b: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91a340: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 91a343: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91a347: test eax, eax
        R.m.w8(((R.esp + 0x23c) | 0) >>> 0, 0x2); // 91a349: mov byte ptr [esp + 0x23c], 2
        if (R.zf) { pc = 0x91a39f; continue; } // 91a351: je 0x91a39f
        pc = 0x91a353; continue;
      case 0x91a353:
        R.edx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 91a353: movsx edx, word ptr [esi + 0x3e]
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 91a357: mov ecx, dword ptr [ebp + 0x10]
        R.push((R.ecx >>> 0)); // 91a35a: push ecx
        R.ecx = (((R.edx + -0x1) | 0)) | 0; // 91a35b: lea ecx, [edx - 1]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 91a35e: imul ecx, edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 91a361: shl ecx, 1
        R.push((R.ecx >>> 0)); // 91a363: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91a364: mov cl, byte ptr [ebp + 0xc3]
        R.edx = (((R.ebp + 0xc5) | 0)) | 0; // 91a36a: lea edx, [ebp + 0xc5]
        R.push((R.edx >>> 0)); // 91a370: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0xc2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91a371: mov dl, byte ptr [ebp + 0xc2]
        R.push((R.ecx >>> 0)); // 91a377: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 91a378: mov ecx, dword ptr [ebp + 4]
        R.push((R.edx >>> 0)); // 91a37b: push edx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 91a37c: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 91a37e: lea ecx, [esp + 0x40]
        R.push((R.edx >>> 0)); // 91a382: push edx
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 91a383: lea edx, [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 91a387: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 91a388: mov ecx, dword ptr [esp + 0x34]
        R.push((R.edx >>> 0)); // 91a38c: push edx
        R.push(0xffffffff); // 91a38d: push -1
        R.push(0xffffffff); // 91a38f: push -1
        R.push((R.ecx >>> 0)); // 91a391: push ecx
        R.push(0x4); // 91a392: push 4
        R.ecx = ((R.eax >>> 0)) | 0; // 91a394: mov ecx, eax
        R.call(0x88c6d0, { n: 12, thisEcx: true, calleeClean: true }); // 91a396: call 0x88c6d0
        R.ebx = ((R.eax >>> 0)) | 0; // 91a39b: mov ebx, eax
        pc = 0x91a3a1; continue; // 91a39d: jmp 0x91a3a1
      case 0x91a39f:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 91a39f: xor ebx, ebx
        pc = 0x91a3a1; continue;
      case 0x91a3a1:
        R.m.w8(((R.esp + 0x23c) | 0) >>> 0, 0x1); // 91a3a1: mov byte ptr [esp + 0x23c], 1
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 91a3a9: xor esi, esi
        pc = 0x91a3ab; continue;
      case 0x91a3ab:
        R.push((R.esi >>> 0)); // 91a3ab: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 91a3ac: mov ecx, ebx
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 91a3ae: call 0x6826d0
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 91a3b3: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 91a3b7: mov ecx, dword ptr [eax]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 91a3b9: cmp ecx, edx
        if (R.zf) { pc = 0x91a3c5; continue; } // 91a3bb: je 0x91a3c5
        pc = 0x91a3bd; continue;
      case 0x91a3bd:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 91a3bd: inc esi
        R.sub((R.esi >>> 0), 0x4, 32); // 91a3be: cmp esi, 4
        if (R.cL) { pc = 0x91a3ab; continue; } // 91a3c1: jl 0x91a3ab
        pc = 0x91a3c3; continue;
      case 0x91a3c3:
        pc = 0x91a436; continue; // 91a3c3: jmp 0x91a436
      case 0x91a3c5:
        R.eax = (((R.esi * 8) | 0)) | 0; // 91a3c5: lea eax, [esi*8]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 91a3cc: sub eax, esi
        R.ecx = (((R.esi + R.eax * 4) | 0)) | 0; // 91a3ce: lea ecx, [esi + eax*4]
        R.eax = (((R.m.u8(((R.ebp + 0x100) | 0) >>> 0)) << 24 >> 24)) | 0; // 91a3d1: movsx eax, byte ptr [ebp + 0x100]
        R.edx = (((R.esi + R.ecx * 2) | 0)) | 0; // 91a3d8: lea edx, [esi + ecx*2]
        R.esi = (R.m.u32(((R.ebx + 0xb1) | 0) >>> 0)) | 0; // 91a3db: mov esi, dword ptr [ebx + 0xb1]
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 91a3e1: mov ecx, dword ptr [ebp + 0xc]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 91a3e4: add esi, edx
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 91a3e6: mov edx, dword ptr [ecx + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 91a3e9: mov eax, dword ptr [esp + 0x14]
        R.ecx = (0xe) | 0; // 91a3ed: mov ecx, 0xe
        R.edi = (R.m.u32(((R.edx + 0xb1) | 0) >>> 0)) | 0; // 91a3f2: mov edi, dword ptr [edx + 0xb1]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 91a3f8: add edi, eax
        R.str('rep movsd'); // 91a3fa: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 91a3fc: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 91a3fe: movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (((R.m.u8(((R.ebp + 0x100) | 0) >>> 0)) << 24 >> 24)) | 0; // 91a3ff: movsx ecx, byte ptr [ebp + 0x100]
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 91a406: mov edx, dword ptr [ebp + 0xc]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 91a409: mov ecx, dword ptr [edx + ecx*4]
        R.edx = (R.m.u32(((R.ecx + 0xb1) | 0) >>> 0)) | 0; // 91a40c: mov edx, dword ptr [ecx + 0xb1]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 91a412: xor ecx, ecx
        R.m.w32(((R.edx + R.eax + 0x9) | 0) >>> 0, (R.ecx >>> 0)); // 91a414: mov dword ptr [edx + eax + 9], ecx
        R.esi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 91a418: mov esi, dword ptr [ebp + 0xc]
        R.edx = (((R.m.u8(((R.ebp + 0x100) | 0) >>> 0)) << 24 >> 24)) | 0; // 91a41b: movsx edx, byte ptr [ebp + 0x100]
        R.eax = (R.add((R.eax >>> 0), 0x3b, 32)) | 0; // 91a422: add eax, 0x3b
        R.edx = (R.m.u32(((R.esi + R.edx * 4) | 0) >>> 0)) | 0; // 91a425: mov edx, dword ptr [esi + edx*4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 91a428: mov dword ptr [esp + 0x14], eax
        R.edx = (R.m.u32(((R.edx + 0xb1) | 0) >>> 0)) | 0; // 91a42c: mov edx, dword ptr [edx + 0xb1]
        R.m.w32(((R.edx + R.eax + -0x36) | 0) >>> 0, (R.ecx >>> 0)); // 91a432: mov dword ptr [edx + eax - 0x36], ecx
        pc = 0x91a436; continue;
      case 0x91a436:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 91a436: test ebx, ebx
        if (R.zf) { pc = 0x91a442; continue; } // 91a438: je 0x91a442
        pc = 0x91a43a; continue;
      case 0x91a43a:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 91a43a: mov eax, dword ptr [ebx]
        R.push(0x1); // 91a43c: push 1
        R.ecx = ((R.ebx >>> 0)) | 0; // 91a43e: mov ecx, ebx
        R.callInd(R.m.u32(((R.eax) | 0) >>> 0)); // 91a440: call dword ptr [eax]
        pc = 0x91a442; continue;
      case 0x91a442:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 91a442: mov ecx, dword ptr [esp + 0x18]
        R.push((R.ecx >>> 0)); // 91a446: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 91a447: call 0x9452ca
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 91a44c: mov eax, dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91a450: add esp, 4
        R.edx = (((R.m.u8(((R.ebp + 0xff) | 0) >>> 0)) << 24 >> 24)) | 0; // 91a453: movsx edx, byte ptr [ebp + 0xff]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 91a45a: inc eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 91a45b: cmp eax, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 91a45d: mov dword ptr [esp + 0x10], eax
        if (R.cLE) { pc = 0x91a2d9; continue; } // 91a461: jle 0x91a2d9
        pc = 0x91a467; continue;
      case 0x91a467:
        R.ecx = (((R.m.u8(((R.ebp + 0x100) | 0) >>> 0)) << 24 >> 24)) | 0; // 91a467: movsx ecx, byte ptr [ebp + 0x100]
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 91a46e: mov edx, dword ptr [ebp + 0xc]
        R.push(0x0); // 91a471: push 0
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 91a473: mov ecx, dword ptr [edx + ecx*4]
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 91a476: call 0x6827d0
        pc = 0x91a47b; continue;
      case 0x91a47b:
        R.ecx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 91a47b: mov ecx, dword ptr [esp + 0x234]
        R.edi = (R.pop()) | 0; // 91a482: pop edi
        R.esi = (R.pop()) | 0; // 91a483: pop esi
        R.ebp = (R.pop()) | 0; // 91a484: pop ebp
        R.ebx = (R.pop()) | 0; // 91a485: pop ebx
        /* fs */ // 91a486: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x230, 32)) | 0; // 91a48d: add esp, 0x230
        return R.ret(0); // 91a493: ret 
      case 0x91a494:
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 91a494: lea eax, [esp + 0x34]
        R.ecx = (((R.esp + 0x134) | 0)) | 0; // 91a498: lea ecx, [esp + 0x134]
        R.push((R.eax >>> 0)); // 91a49f: push eax
        R.push((R.ecx >>> 0)); // 91a4a0: push ecx
        R.push(0x0); // 91a4a1: push 0
        R.push(0x0); // 91a4a3: push 0
        R.push(0xad4a6c); // 91a4a5: push 0xad4a6c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91a4aa: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91a4af: add esp, 0x14
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 91a4b2: lea edx, [esp + 0x34]
        R.eax = (((R.esp + 0x134) | 0)) | 0; // 91a4b6: lea eax, [esp + 0x134]
        R.push(0x57c); // 91a4bd: push 0x57c
        R.push((R.edx >>> 0)); // 91a4c2: push edx
        R.push((R.eax >>> 0)); // 91a4c3: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 91a4c4: call 0x90d130
        R.push((R.eax >>> 0)); // 91a4c9: push eax
        R.push(0x9870e8); // 91a4ca: push 0x9870e8
        R.push(0xae24d0); // 91a4cf: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 91a4d4: call 0x944c9f
        R.push(0x0); // 91a4d9: push 0
        R.push(0xae24d0); // 91a4db: push 0xae24d0
        R.push(0x9870e0); // 91a4e0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 91a4e5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 91a4ea: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 91a4ed: mov dword ptr [0xb67a34], 0
        pc = 0x91a47b; continue; // 91a4f7: jmp 0x91a47b
      default: throw new Error(`f_91a240: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
