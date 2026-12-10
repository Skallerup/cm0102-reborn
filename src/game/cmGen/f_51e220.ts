// 0x51e220 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=0, 66f4e0=0, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_51e220(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x51e220;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x51e220:
        R.esp = (R.sub((R.esp >>> 0), 0x228, 32)) | 0; // 51e220: sub esp, 0x228
        R.push((R.ebx >>> 0)); // 51e226: push ebx
        R.push((R.ebp >>> 0)); // 51e227: push ebp
        R.ebp = (((R.m.u16(((R.esp + 0x234) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e228: movsx ebp, word ptr [esp + 0x234]
        R.push((R.esi >>> 0)); // 51e230: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 51e231: mov esi, ecx
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 51e233: lea eax, [ebp + ebp*2]
        R.push((R.edi >>> 0)); // 51e237: push edi
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51e238: mov ecx, dword ptr [esi + 0xa3]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 51e23e: xor ebx, ebx
        R.eax = (((R.ebp + R.eax * 4) | 0)) | 0; // 51e240: lea eax, [ebp + eax*4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 51e244: mov dword ptr [esp + 0x24], ebx
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 51e248: shl eax, 3
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 51e24b: mov dword ptr [esp + 0x28], eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 51e24f: mov dword ptr [esp + 0x34], ebx
        R.eax = (((R.m.u16(((R.eax + R.ecx + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e253: movsx eax, word ptr [eax + ecx + 0x18]
        R.edx = (((R.eax * 8) | 0)) | 0; // 51e258: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 51e25f: sub edx, eax
        R.push((R.edx >>> 0)); // 51e261: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 51e262: call 0x944e46
        R.edi = ((R.eax >>> 0)) | 0; // 51e267: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51e269: add esp, 4
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 51e26c: test edi, edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 51e26e: mov dword ptr [esp + 0x1c], edi
        if (!R.zf) { pc = 0x51e313; continue; } // 51e272: jne 0x51e313
        pc = 0x51e278; continue;
      case 0x51e278:
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 51e278: lea eax, [esp + 0x38]
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 51e27c: lea ecx, [esp + 0x138]
        R.push((R.eax >>> 0)); // 51e283: push eax
        R.push((R.ecx >>> 0)); // 51e284: push ecx
        R.push((R.edi >>> 0)); // 51e285: push edi
        R.push((R.edi >>> 0)); // 51e286: push edi
        R.push(0x9b55ac); // 51e287: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51e28c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51e291: add esp, 0x14
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 51e294: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 51e298: lea eax, [esp + 0x138]
        R.push(0x9b574c); // 51e29f: push 0x9b574c
        R.push(0xe7f); // 51e2a4: push 0xe7f
        R.push((R.edx >>> 0)); // 51e2a9: push edx
        R.push((R.eax >>> 0)); // 51e2aa: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 51e2ab: call 0x90d130
        R.push((R.eax >>> 0)); // 51e2b0: push eax
        R.push(0x9a8120); // 51e2b1: push 0x9a8120
        R.push(0xae24d0); // 51e2b6: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 51e2bb: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 51e2c0: add esp, 0x1c
        R.push(0x9a8108); // 51e2c3: push 0x9a8108
        R.push(0xae28bc); // 51e2c8: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 51e2cd: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 51e2d2: add esp, 8
        R.push(0xae24d0); // 51e2d5: push 0xae24d0
        R.push(0x9a7ff8); // 51e2da: push 0x9a7ff8
        R.push(0xae26c4); // 51e2df: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 51e2e4: call 0x66f4e0
        R.push((R.edi >>> 0)); // 51e2e9: push edi
        R.push(0xae26c4); // 51e2ea: push 0xae26c4
        R.push(0xae28bc); // 51e2ef: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 51e2f4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 51e2f9: add esp, 0x18
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 51e2fc: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 51e302: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 51e307: call 0x5a8f60
        R.push(0xffffffff); // 51e30c: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 51e30e: call 0x945934
        pc = 0x51e313; continue;
      case 0x51e313:
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51e313: mov ecx, dword ptr [esi + 0xa3]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 51e319: mov edx, dword ptr [esp + 0x28]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51e31d: xor eax, eax
        R.sub(R.m.u16(((R.edx + R.ecx + 0x1a) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 51e31f: cmp word ptr [edx + ecx + 0x1a], ax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 51e324: mov dword ptr [esp + 0x20], eax
        if (R.cLE) { pc = 0x51e47d; continue; } // 51e328: jle 0x51e47d
        pc = 0x51e32e; continue;
      case 0x51e32e:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e32e: movsx ecx, ax
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51e331: lea eax, [ecx + ecx*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 51e334: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 51e337: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 51e339: sub eax, ecx
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e33b: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51e341: mov edx, dword ptr [ecx + ebp*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e344: mov cx, word ptr [edx + eax]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 51e348: mov dword ptr [esp + 0x18], ecx
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffff, 16); // 51e34c: cmp cx, -1
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e350: movsx ecx, bx
        R.edx = (((R.ecx * 8) | 0)) | 0; // 51e353: lea edx, [ecx*8]
        if (R.zf) { pc = 0x51e3b6; continue; } // 51e35a: je 0x51e3b6
        pc = 0x51e35c; continue;
      case 0x51e35c:
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 51e35c: sub edx, ecx
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 51e35e: inc ebx
        R.ecx = (((R.edx + R.edi) | 0)) | 0; // 51e35f: lea ecx, [edx + edi]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e362: mov dx, word ptr [esp + 0x18]
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51e367: mov word ptr [ecx], dx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e36a: mov edx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51e370: mov edx, dword ptr [edx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e373: mov dx, word ptr [edx + eax + 0xe]
        R.m.w16(((R.ecx + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51e378: mov word ptr [ecx + 2], dx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e37c: mov edx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51e382: mov edx, dword ptr [edx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e385: mov dx, word ptr [edx + eax + 0xa]
        R.m.w16(((R.ecx + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51e38a: mov word ptr [ecx + 4], dx
        R.edi = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51e38e: mov edi, dword ptr [esi + 0xa7]
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e394: movsx edx, word ptr [ecx]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 51e397: lea edx, [edx + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + R.edx * 2 + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51e39a: mov dl, byte ptr [edi + edx*2 + 4]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 51e39e: mov edi, dword ptr [esp + 0x1c]
        R.m.w8(((R.ecx + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 51e3a2: mov byte ptr [ecx + 6], dl
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e3a5: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51e3ab: mov edx, dword ptr [ecx + ebp*4]
        R.m.w16(((R.edx + R.eax) | 0) >>> 0, 0xfffe); // 51e3ae: mov word ptr [edx + eax], 0xfffe
        pc = 0x51e3c5; continue; // 51e3b4: jmp 0x51e3c5
      case 0x51e3b6:
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 51e3b6: sub edx, ecx
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 51e3b8: inc ebx
        R.ecx = (((R.edx + R.edi) | 0)) | 0; // 51e3b9: lea ecx, [edx + edi]
        R.m.w16(((R.ecx) | 0) >>> 0, 0xffff); // 51e3bc: mov word ptr [ecx], 0xffff
        R.m.w8(((R.ecx + 0x6) | 0) >>> 0, 0xff); // 51e3c1: mov byte ptr [ecx + 6], 0xff
        pc = 0x51e3c5; continue;
      case 0x51e3c5:
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e3c5: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51e3cb: mov edx, dword ptr [ecx + ebp*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e3ce: mov cx, word ptr [edx + eax + 2]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffff, 16); // 51e3d3: cmp cx, -1
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 51e3d7: mov dword ptr [esp + 0x18], ecx
        if (R.zf) { pc = 0x51e442; continue; } // 51e3db: je 0x51e442
        pc = 0x51e3dd; continue;
      case 0x51e3dd:
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e3dd: movsx ecx, bx
        R.edx = (((R.ecx * 8) | 0)) | 0; // 51e3e0: lea edx, [ecx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 51e3e7: sub edx, ecx
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 51e3e9: inc ebx
        R.ecx = (((R.edx + R.edi) | 0)) | 0; // 51e3ea: lea ecx, [edx + edi]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e3ed: mov dx, word ptr [esp + 0x18]
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51e3f2: mov word ptr [ecx], dx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e3f5: mov edx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51e3fb: mov edx, dword ptr [edx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e3fe: mov dx, word ptr [edx + eax + 0x10]
        R.m.w16(((R.ecx + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51e403: mov word ptr [ecx + 2], dx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e407: mov edx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51e40d: mov edx, dword ptr [edx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e410: mov dx, word ptr [edx + eax + 0xc]
        R.m.w16(((R.ecx + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51e415: mov word ptr [ecx + 4], dx
        R.edi = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 51e419: mov edi, dword ptr [esi + 0xa7]
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e41f: movsx edx, word ptr [ecx]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 51e422: lea edx, [edx + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + R.edx * 2 + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51e425: mov dl, byte ptr [edi + edx*2 + 4]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 51e429: mov edi, dword ptr [esp + 0x1c]
        R.m.w8(((R.ecx + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 51e42d: mov byte ptr [ecx + 6], dl
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e430: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51e436: mov edx, dword ptr [ecx + ebp*4]
        R.m.w16(((R.edx + R.eax + 0x2) | 0) >>> 0, 0xfffe); // 51e439: mov word ptr [edx + eax + 2], 0xfffe
        pc = 0x51e45b; continue; // 51e440: jmp 0x51e45b
      case 0x51e442:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e442: movsx eax, bx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 51e445: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51e44c: sub ecx, eax
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 51e44e: inc ebx
        R.eax = (((R.ecx + R.edi) | 0)) | 0; // 51e44f: lea eax, [ecx + edi]
        R.m.w16(((R.eax) | 0) >>> 0, 0xffff); // 51e452: mov word ptr [eax], 0xffff
        R.m.w8(((R.eax + 0x6) | 0) >>> 0, 0xff); // 51e457: mov byte ptr [eax + 6], 0xff
        pc = 0x51e45b; continue;
      case 0x51e45b:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 51e45b: mov eax, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51e45f: mov edx, dword ptr [esi + 0xa3]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 51e465: mov ecx, dword ptr [esp + 0x28]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 51e469: inc eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 51e46a: mov dword ptr [esp + 0x20], eax
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ecx + R.edx + 0x1a) | 0) >>> 0), 16); // 51e46e: cmp ax, word ptr [ecx + edx + 0x1a]
        if (R.cL) { pc = 0x51e32e; continue; } // 51e473: jl 0x51e32e
        pc = 0x51e479; continue;
      case 0x51e479:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 51e479: mov dword ptr [esp + 0x24], ebx
        pc = 0x51e47d; continue;
      case 0x51e47d:
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 51e47d: test bx, bx
        if (R.cLE) { pc = 0x51e508; continue; } // 51e480: jle 0x51e508
        pc = 0x51e486; continue;
      case 0x51e486:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e486: movsx eax, bx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 51e489: mov dword ptr [esp + 0x10], edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 51e48d: mov dword ptr [esp + 0x14], eax
        pc = 0x51e491; continue;
      case 0x51e491:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e491: movsx eax, bx
        R.push((R.eax >>> 0)); // 51e494: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 51e495: call 0x90cfc0
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e49a: movsx eax, ax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51e49d: add esp, 4
        R.edx = (((R.eax * 8) | 0)) | 0; // 51e4a0: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 51e4a7: sub edx, eax
        R.eax = (((R.edx + R.edi) | 0)) | 0; // 51e4a9: lea eax, [edx + edi]
        R.ecx = ((R.eax >>> 0)) | 0; // 51e4ac: mov ecx, eax
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 51e4ae: mov edx, dword ptr [ecx]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 51e4b0: mov dword ptr [esp + 0x2c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e4b4: mov dx, word ptr [ecx + 4]
        R.m.w16(((R.esp + 0x30) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51e4b8: mov word ptr [esp + 0x30], dx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51e4bd: mov edx, dword ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51e4c1: mov cl, byte ptr [ecx + 6]
        R.m.w8(((R.esp + 0x32) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 51e4c4: mov byte ptr [esp + 0x32], cl
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 51e4c8: mov ecx, dword ptr [edx]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 51e4ca: mov dword ptr [eax], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e4cc: mov cx, word ptr [edx + 4]
        R.m.w16(((R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51e4d0: mov word ptr [eax + 4], cx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51e4d4: mov dl, byte ptr [edx + 6]
        R.m.w8(((R.eax + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 51e4d7: mov byte ptr [eax + 6], dl
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51e4da: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 51e4de: mov edx, dword ptr [esp + 0x2c]
        R.ecx = ((R.eax >>> 0)) | 0; // 51e4e2: mov ecx, eax
        R.eax = (R.add((R.eax >>> 0), 0x7, 32)) | 0; // 51e4e4: add eax, 7
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 51e4e7: mov dword ptr [ecx], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e4e9: mov dx, word ptr [esp + 0x30]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 51e4ee: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 51e4f2: mov eax, dword ptr [esp + 0x14]
        R.m.w16(((R.ecx + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51e4f6: mov word ptr [ecx + 4], dx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51e4fa: mov dl, byte ptr [esp + 0x32]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 51e4fe: dec eax
        R.m.w8(((R.ecx + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 51e4ff: mov byte ptr [ecx + 6], dl
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 51e502: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x51e491; continue; } // 51e506: jne 0x51e491
        pc = 0x51e508; continue;
      case 0x51e508:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51e508: xor eax, eax
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 51e50a: test bx, bx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 51e50d: mov dword ptr [esp + 0x20], eax
        if (R.cLE) { pc = 0x51e857; continue; } // 51e511: jle 0x51e857
        pc = 0x51e517; continue;
      case 0x51e517:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e517: movsx eax, ax
        R.ecx = (((R.eax * 8) | 0)) | 0; // 51e51a: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51e521: sub ecx, eax
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 51e523: add edi, ecx
        R.sub(R.m.u16(((R.edi) | 0) >>> 0), 0xffff, 16); // 51e525: cmp word ptr [edi], -1
        if (R.zf) { pc = 0x51e6f8; continue; } // 51e529: je 0x51e6f8
        pc = 0x51e52f; continue;
      case 0x51e52f:
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51e52f: mov edx, dword ptr [esi + 0xa3]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 51e535: mov eax, dword ptr [esp + 0x28]
        R.ecx = (((R.m.u16(((R.eax + R.edx + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e539: movsx ecx, word ptr [eax + edx + 0x1a]
        R.push((R.ecx >>> 0)); // 51e53e: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 51e53f: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 51e544: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51e546: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 51e549: mov dword ptr [esp + 0x10], ebx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 51e54d: mov dword ptr [esp + 0x2c], ebx
        pc = 0x51e551; continue;
      case 0x51e551:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 51e551: mov eax, dword ptr [esp + 0x34]
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e555: mov edx, dword ptr [esi + 0xad]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51e55b: test eax, eax
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e55d: movsx eax, bx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 51e560: mov dword ptr [esp + 0x18], 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51e568: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51e56b: lea ecx, [ecx + ecx*8]
        if (R.zf) { pc = 0x51e59d; continue; } // 51e56e: je 0x51e59d
        pc = 0x51e570; continue;
      case 0x51e570:
        R.edx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51e570: mov edx, dword ptr [edx + ebp*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51e573: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51e575: sub ecx, eax
        R.sub(R.m.u16(((R.edx + R.ecx) | 0) >>> 0), 0xfffe, 16); // 51e577: cmp word ptr [edx + ecx], -2
        R.eax = (((R.edx + R.ecx) | 0)) | 0; // 51e57c: lea eax, [edx + ecx]
        if (!R.zf) { pc = 0x51e58c; continue; } // 51e57f: jne 0x51e58c
        pc = 0x51e581; continue;
      case 0x51e581:
        R.ecx = (0x1) | 0; // 51e581: mov ecx, 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 51e586: mov dword ptr [esp + 0x14], ecx
        pc = 0x51e590; continue; // 51e58a: jmp 0x51e590
      case 0x51e58c:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 51e58c: mov ecx, dword ptr [esp + 0x18]
        pc = 0x51e590; continue;
      case 0x51e590:
        R.sub(R.m.u16(((R.eax + 0x2) | 0) >>> 0), 0xfffe, 16); // 51e590: cmp word ptr [eax + 2], -2
        if (R.zf) { pc = 0x51e61c; continue; } // 51e595: je 0x51e61c
        pc = 0x51e59b; continue;
      case 0x51e59b:
        pc = 0x51e5d4; continue; // 51e59b: jmp 0x51e5d4
      case 0x51e59d:
        R.edx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51e59d: mov edx, dword ptr [edx + ebp*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51e5a0: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51e5a2: sub ecx, eax
        R.eax = (((R.edx + R.ecx) | 0)) | 0; // 51e5a4: lea eax, [edx + ecx]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e5a7: mov cx, word ptr [edx + ecx]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 51e5ab: test cx, cx
        if (!R.cL) { pc = 0x51e5dc; continue; } // 51e5ae: jge 0x51e5dc
        pc = 0x51e5b0; continue;
      case 0x51e5b0:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e5b0: mov ax, word ptr [eax + 2]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 51e5b4: test ax, ax
        if (!R.cL) { pc = 0x51e5dc; continue; } // 51e5b7: jge 0x51e5dc
        pc = 0x51e5b9; continue;
      case 0x51e5b9:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xfffe, 16); // 51e5b9: cmp cx, -2
        if (!R.zf) { pc = 0x51e5ca; continue; } // 51e5bd: jne 0x51e5ca
        pc = 0x51e5bf; continue;
      case 0x51e5bf:
        R.ecx = (0x1) | 0; // 51e5bf: mov ecx, 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 51e5c4: mov dword ptr [esp + 0x14], ecx
        pc = 0x51e5ce; continue; // 51e5c8: jmp 0x51e5ce
      case 0x51e5ca:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 51e5ca: mov ecx, dword ptr [esp + 0x18]
        pc = 0x51e5ce; continue;
      case 0x51e5ce:
        R.sub(((R.eax >>> 0) & 0xffff), 0xfffe, 16); // 51e5ce: cmp ax, 0xfffe
        if (R.zf) { pc = 0x51e61c; continue; } // 51e5d2: je 0x51e61c
        pc = 0x51e5d4; continue;
      case 0x51e5d4:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 51e5d4: test ecx, ecx
        if (!R.zf) { pc = 0x51e713; continue; } // 51e5d6: jne 0x51e713
        pc = 0x51e5dc; continue;
      case 0x51e5dc:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51e5dc: mov eax, dword ptr [esi + 0xa3]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 51e5e2: mov ecx, dword ptr [esp + 0x28]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 51e5e6: inc ebx
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.ecx + R.eax + 0x1a) | 0) >>> 0), 16); // 51e5e7: cmp bx, word ptr [ecx + eax + 0x1a]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 51e5ec: mov dword ptr [esp + 0x10], ebx
        if (R.cL) { pc = 0x51e5f8; continue; } // 51e5f0: jl 0x51e5f8
        pc = 0x51e5f2; continue;
      case 0x51e5f2:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 51e5f2: xor ebx, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 51e5f4: mov dword ptr [esp + 0x10], ebx
        pc = 0x51e5f8; continue;
      case 0x51e5f8:
        R.sub(R.m.u16(((R.esp + 0x2c) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 51e5f8: cmp word ptr [esp + 0x2c], bx
        if (!R.zf) { pc = 0x51e551; continue; } // 51e5fd: jne 0x51e551
        pc = 0x51e603; continue;
      case 0x51e603:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 51e603: mov eax, dword ptr [esp + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51e607: test eax, eax
        if (!R.zf) { pc = 0x51e7dd; continue; } // 51e609: jne 0x51e7dd
        pc = 0x51e60f; continue;
      case 0x51e60f:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x1); // 51e60f: mov dword ptr [esp + 0x34], 1
        pc = 0x51e551; continue; // 51e617: jmp 0x51e551
      case 0x51e61c:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 51e61c: test ecx, ecx
        if (R.zf) { pc = 0x51e632; continue; } // 51e61e: je 0x51e632
        pc = 0x51e620; continue;
      case 0x51e620:
        R.push(0x2); // 51e620: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 51e622: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51e627: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51e62a: test eax, eax
        if (!R.zf) { pc = 0x51e713; continue; } // 51e62c: jne 0x51e713
        pc = 0x51e632; continue;
      case 0x51e632:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 51e632: mov dword ptr [esp + 0x14], 0
        pc = 0x51e63a; continue;
      case 0x51e63a:
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e63a: movsx ecx, bx
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51e63d: lea eax, [ecx + ecx*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 51e640: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 51e643: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 51e645: sub eax, ecx
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e647: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51e64d: mov edx, dword ptr [ecx + ebp*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e650: mov cx, word ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51e653: mov word ptr [edx + eax + 2], cx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e658: mov edx, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51e65e: mov ecx, dword ptr [edx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e661: mov dx, word ptr [edi + 2]
        R.m.w16(((R.ecx + R.eax + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51e665: mov word ptr [ecx + eax + 0x10], dx
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e66a: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51e670: mov edx, dword ptr [ecx + ebp*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e673: mov cx, word ptr [edi + 4]
        R.m.w16(((R.edx + R.eax + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51e677: mov word ptr [edx + eax + 0xc], cx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e67c: mov ax, word ptr [edi + 2]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 51e680: cmp ax, 0xffff
        if (R.zf) { pc = 0x51e6f4; continue; } // 51e684: je 0x51e6f4
        pc = 0x51e686; continue;
      case 0x51e686:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e686: movsx edx, ax
        R.eax = (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e689: movsx eax, word ptr [edi + 4]
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e68d: mov ebx, dword ptr [esi + 0xad]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51e693: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 51e696: mov edx, dword ptr [ebx + edx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51e699: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51e69c: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51e69e: sub ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x23c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e6a0: mov ax, word ptr [esp + 0x23c]
        R.m.w16(((R.edx + R.ecx + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51e6a8: mov word ptr [edx + ecx + 0x12], ax
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e6ad: mov ebx, dword ptr [esi + 0xad]
        R.eax = (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e6b3: movsx eax, word ptr [edi + 4]
        R.edx = (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e6b7: movsx edx, word ptr [edi + 2]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51e6bb: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 51e6be: mov edx, dword ptr [ebx + edx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51e6c1: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51e6c4: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51e6c6: sub ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e6c8: mov ax, word ptr [esp + 0x10]
        R.m.w16(((R.edx + R.ecx + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51e6cd: mov word ptr [edx + ecx + 6], ax
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e6d2: mov ebx, dword ptr [esi + 0xad]
        R.eax = (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e6d8: movsx eax, word ptr [edi + 4]
        R.edx = (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e6dc: movsx edx, word ptr [edi + 2]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51e6e0: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 51e6e3: mov edx, dword ptr [ebx + edx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51e6e6: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51e6e9: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51e6eb: sub ecx, eax
        R.m.w16(((R.edx + R.ecx + 0x8) | 0) >>> 0, 0x0); // 51e6ed: mov word ptr [edx + ecx + 8], 0
        pc = 0x51e6f4; continue;
      case 0x51e6f4:
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 51e6f4: mov ebx, dword ptr [esp + 0x24]
        pc = 0x51e6f8; continue;
      case 0x51e6f8:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 51e6f8: mov eax, dword ptr [esp + 0x20]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 51e6fc: mov edi, dword ptr [esp + 0x1c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 51e700: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 51e701: cmp ax, bx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 51e704: mov dword ptr [esp + 0x20], eax
        if (R.cL) { pc = 0x51e517; continue; } // 51e708: jl 0x51e517
        pc = 0x51e70e; continue;
      case 0x51e70e:
        pc = 0x51e857; continue; // 51e70e: jmp 0x51e857
      case 0x51e713:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 51e713: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51e717: test eax, eax
        if (R.zf) { pc = 0x51e63a; continue; } // 51e719: je 0x51e63a
        pc = 0x51e71f; continue;
      case 0x51e71f:
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e71f: movsx ecx, bx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e722: mov edx, dword ptr [esi + 0xad]
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 51e728: lea eax, [ecx + ecx*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 51e72b: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 51e72e: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 51e730: sub eax, ecx
        R.ecx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51e732: mov ecx, dword ptr [edx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e735: mov dx, word ptr [edi]
        R.m.w16(((R.ecx + R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51e738: mov word ptr [ecx + eax], dx
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e73c: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 51e742: mov edx, dword ptr [ecx + ebp*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e745: mov cx, word ptr [edi + 2]
        R.m.w16(((R.edx + R.eax + 0xe) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 51e749: mov word ptr [edx + eax + 0xe], cx
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e74e: mov edx, dword ptr [esi + 0xad]
        R.ecx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 51e754: mov ecx, dword ptr [edx + ebp*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e757: mov dx, word ptr [edi + 4]
        R.m.w16(((R.ecx + R.eax + 0xa) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 51e75b: mov word ptr [ecx + eax + 0xa], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e760: mov ax, word ptr [edi + 2]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 51e764: cmp ax, 0xffff
        if (R.zf) { pc = 0x51e6f4; continue; } // 51e768: je 0x51e6f4
        pc = 0x51e76a; continue;
      case 0x51e76a:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51e76a: movsx edx, ax
        R.eax = (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e76d: movsx eax, word ptr [edi + 4]
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e771: mov ebx, dword ptr [esi + 0xad]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51e777: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 51e77a: mov edx, dword ptr [ebx + edx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51e77d: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51e780: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51e782: sub ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x23c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e784: mov ax, word ptr [esp + 0x23c]
        R.m.w16(((R.edx + R.ecx + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51e78c: mov word ptr [edx + ecx + 0x12], ax
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e791: mov ebx, dword ptr [esi + 0xad]
        R.eax = (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e797: movsx eax, word ptr [edi + 4]
        R.edx = (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e79b: movsx edx, word ptr [edi + 2]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51e79f: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 51e7a2: mov edx, dword ptr [ebx + edx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51e7a5: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51e7a8: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51e7aa: sub ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51e7ac: mov ax, word ptr [esp + 0x10]
        R.m.w16(((R.edx + R.ecx + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 51e7b1: mov word ptr [edx + ecx + 6], ax
        R.ebx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51e7b6: mov ebx, dword ptr [esi + 0xad]
        R.eax = (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e7bc: movsx eax, word ptr [edi + 4]
        R.edx = (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 51e7c0: movsx edx, word ptr [edi + 2]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51e7c4: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 51e7c7: mov edx, dword ptr [ebx + edx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 51e7ca: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 51e7cd: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 51e7cf: sub ecx, eax
        R.m.w16(((R.edx + R.ecx + 0x8) | 0) >>> 0, 0x1); // 51e7d1: mov word ptr [edx + ecx + 8], 1
        pc = 0x51e6f4; continue; // 51e7d8: jmp 0x51e6f4
      case 0x51e7dd:
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 51e7dd: lea eax, [esp + 0x138]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 51e7e4: lea ecx, [esp + 0x38]
        R.push((R.eax >>> 0)); // 51e7e8: push eax
        R.push((R.ecx >>> 0)); // 51e7e9: push ecx
        R.push(0x0); // 51e7ea: push 0
        R.push(0x0); // 51e7ec: push 0
        R.push(0x9b55ac); // 51e7ee: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51e7f3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51e7f8: add esp, 0x14
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 51e7fb: lea edx, [esp + 0x138]
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 51e802: lea eax, [esp + 0x38]
        R.push(0xf4c); // 51e806: push 0xf4c
        R.push((R.edx >>> 0)); // 51e80b: push edx
        R.push((R.eax >>> 0)); // 51e80c: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 51e80d: call 0x90d130
        R.push((R.eax >>> 0)); // 51e812: push eax
        R.push(0x9870e8); // 51e813: push 0x9870e8
        R.push(0xae24d0); // 51e818: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 51e81d: call 0x944c9f
        R.push(0x0); // 51e822: push 0
        R.push(0xae24d0); // 51e824: push 0xae24d0
        R.push(0x9870e0); // 51e829: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 51e82e: call 0x5e8290
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 51e833: mov ecx, dword ptr [esp + 0x40]
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 51e837: mov dword ptr [0xb67a34], 0
        R.push((R.ecx >>> 0)); // 51e841: push ecx
        R.call(0x9452ca, { n: 10, thisEcx: true, calleeClean: false }); // 51e842: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 51e847: add esp, 0x28
        R.edi = (R.pop()) | 0; // 51e84a: pop edi
        R.esi = (R.pop()) | 0; // 51e84b: pop esi
        R.ebp = (R.pop()) | 0; // 51e84c: pop ebp
        R.ebx = (R.pop()) | 0; // 51e84d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x228, 32)) | 0; // 51e84e: add esp, 0x228
        return R.ret(1); // 51e854: ret 4
      case 0x51e857:
        R.push((R.edi >>> 0)); // 51e857: push edi
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 51e858: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51e85d: add esp, 4
        R.edi = (R.pop()) | 0; // 51e860: pop edi
        R.esi = (R.pop()) | 0; // 51e861: pop esi
        R.ebp = (R.pop()) | 0; // 51e862: pop ebp
        R.ebx = (R.pop()) | 0; // 51e863: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x228, 32)) | 0; // 51e864: add esp, 0x228
        return R.ret(1); // 51e86a: ret 4
      default: throw new Error(`f_51e220: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
