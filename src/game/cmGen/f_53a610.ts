// 0x53a610 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_53a610(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x53a610;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x53a610:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 53a610: mov eax, dword ptr [esp + 0xc]
        R.edx = (0x3f) | 0; // 53a614: mov edx, 0x3f
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 53a619: lea ecx, [eax + 2]
        pc = 0x53a61c; continue;
      case 0x53a61c:
        R.m.w8(((R.ecx) | 0) >>> 0, 0x0); // 53a61c: mov byte ptr [ecx], 0
        R.ecx = (R.add((R.ecx >>> 0), 0x3, 32)) | 0; // 53a61f: add ecx, 3
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 53a622: dec edx
        if (!R.zf) { pc = 0x53a61c; continue; } // 53a623: jne 0x53a61c
        pc = 0x53a625; continue;
      case 0x53a625:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 53a625: mov ecx, dword ptr [esp + 4]
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0xf) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a629: movsx dx, byte ptr [ecx + 0xf]
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a62e: mov word ptr [eax], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a631: movsx dx, byte ptr [ecx + 0x10]
        R.m.w16(((R.eax + 0x3) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a636: mov word ptr [eax + 3], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x11) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a63a: movsx dx, byte ptr [ecx + 0x11]
        R.m.w16(((R.eax + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a63f: mov word ptr [eax + 6], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x12) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a643: movsx dx, byte ptr [ecx + 0x12]
        R.m.w16(((R.eax + 0x9) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a648: mov word ptr [eax + 9], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x13) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a64c: movsx dx, byte ptr [ecx + 0x13]
        R.m.w16(((R.eax + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a651: mov word ptr [eax + 0xc], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x14) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a655: movsx dx, byte ptr [ecx + 0x14]
        R.m.w16(((R.eax + 0xf) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a65a: mov word ptr [eax + 0xf], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x15) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a65e: movsx dx, byte ptr [ecx + 0x15]
        R.m.w16(((R.eax + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a663: mov word ptr [eax + 0x12], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x16) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a667: movsx dx, byte ptr [ecx + 0x16]
        R.m.w16(((R.eax + 0x15) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a66c: mov word ptr [eax + 0x15], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x1a) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a670: movsx dx, byte ptr [ecx + 0x1a]
        R.m.w16(((R.eax + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a675: mov word ptr [eax + 0x18], dx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 53a679: mov edx, dword ptr [esp + 0x14]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 53a67d: test edx, edx
        if (R.zf) { pc = 0x53a684; continue; } // 53a67f: je 0x53a684
        pc = 0x53a681; continue;
      case 0x53a681:
        R.m.w8(((R.edx) | 0) >>> 0, 0x9); // 53a681: mov byte ptr [edx], 9
        pc = 0x53a684; continue;
      case 0x53a684:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x17) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a684: movsx dx, byte ptr [ecx + 0x17]
        R.m.w16(((R.eax + 0x1b) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a689: mov word ptr [eax + 0x1b], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x18) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a68d: movsx dx, byte ptr [ecx + 0x18]
        R.m.w16(((R.eax + 0x1e) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a692: mov word ptr [eax + 0x1e], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x19) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a696: movsx dx, byte ptr [ecx + 0x19]
        R.m.w16(((R.eax + 0x21) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a69b: mov word ptr [eax + 0x21], dx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 53a69f: mov edx, dword ptr [esp + 0x10]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 53a6a3: test edx, edx
        if (R.zf) { pc = 0x53a6aa; continue; } // 53a6a5: je 0x53a6aa
        pc = 0x53a6a7; continue;
      case 0x53a6a7:
        R.m.w8(((R.edx) | 0) >>> 0, 0xc); // 53a6a7: mov byte ptr [edx], 0xc
        pc = 0x53a6aa; continue;
      case 0x53a6aa:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x30) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a6aa: movsx dx, byte ptr [ecx + 0x30]
        R.m.w16(((R.eax + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a6af: mov word ptr [eax + 0x24], dx
        R.push((R.esi >>> 0)); // 53a6b3: push esi
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x3b) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a6b4: movsx dx, byte ptr [ecx + 0x3b]
        R.m.w16(((R.eax + 0x27) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a6b9: mov word ptr [eax + 0x27], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x1e) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a6bd: movsx dx, byte ptr [ecx + 0x1e]
        R.m.w16(((R.eax + 0x2a) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a6c2: mov word ptr [eax + 0x2a], dx
        R.edx = ((R.edx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 53a6c6: mov dl, 2
        R.m.w8(((R.eax + 0x2f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a6c8: mov byte ptr [eax + 0x2f], dl
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x23) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a6cb: movsx si, byte ptr [ecx + 0x23]
        R.m.w16(((R.eax + 0x2d) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a6d0: mov word ptr [eax + 0x2d], si
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x24) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a6d4: movsx si, byte ptr [ecx + 0x24]
        R.m.w16(((R.eax + 0x30) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a6d9: mov word ptr [eax + 0x30], si
        R.m.w8(((R.eax + 0x35) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a6dd: mov byte ptr [eax + 0x35], dl
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x26) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a6e0: movsx si, byte ptr [ecx + 0x26]
        R.m.w16(((R.eax + 0x33) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a6e5: mov word ptr [eax + 0x33], si
        R.m.w8(((R.eax + 0x38) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a6e9: mov byte ptr [eax + 0x38], dl
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a6ec: movsx si, byte ptr [ecx + 0x27]
        R.m.w16(((R.eax + 0x36) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a6f1: mov word ptr [eax + 0x36], si
        R.m.w8(((R.eax + 0x3b) | 0) >>> 0, 0x1); // 53a6f5: mov byte ptr [eax + 0x3b], 1
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x2a) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a6f9: movsx si, byte ptr [ecx + 0x2a]
        R.m.w16(((R.eax + 0x39) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a6fe: mov word ptr [eax + 0x39], si
        R.m.w8(((R.eax + 0x3e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a702: mov byte ptr [eax + 0x3e], dl
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x2b) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a705: movsx si, byte ptr [ecx + 0x2b]
        R.m.w16(((R.eax + 0x3c) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a70a: mov word ptr [eax + 0x3c], si
        R.m.w8(((R.eax + 0x41) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a70e: mov byte ptr [eax + 0x41], dl
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x31) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a711: movsx si, byte ptr [ecx + 0x31]
        R.m.w16(((R.eax + 0x3f) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a716: mov word ptr [eax + 0x3f], si
        R.m.w8(((R.eax + 0x44) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a71a: mov byte ptr [eax + 0x44], dl
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x32) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a71d: movsx si, byte ptr [ecx + 0x32]
        R.m.w16(((R.eax + 0x42) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a722: mov word ptr [eax + 0x42], si
        R.m.w8(((R.eax + 0x47) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a726: mov byte ptr [eax + 0x47], dl
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x33) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a729: movsx si, byte ptr [ecx + 0x33]
        R.m.w16(((R.eax + 0x45) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a72e: mov word ptr [eax + 0x45], si
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x35) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a732: movsx si, byte ptr [ecx + 0x35]
        R.m.w16(((R.eax + 0x48) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a737: mov word ptr [eax + 0x48], si
        R.m.w8(((R.eax + 0x4d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a73b: mov byte ptr [eax + 0x4d], dl
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a73e: movsx si, byte ptr [ecx + 0x37]
        R.m.w16(((R.eax + 0x4b) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a743: mov word ptr [eax + 0x4b], si
        R.m.w8(((R.eax + 0x50) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a747: mov byte ptr [eax + 0x50], dl
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x38) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a74a: movsx si, byte ptr [ecx + 0x38]
        R.m.w16(((R.eax + 0x4e) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a74f: mov word ptr [eax + 0x4e], si
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x39) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a753: movsx si, byte ptr [ecx + 0x39]
        R.m.w16(((R.eax + 0x51) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a758: mov word ptr [eax + 0x51], si
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x3a) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a75c: movsx si, byte ptr [ecx + 0x3a]
        R.m.w16(((R.eax + 0x54) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a761: mov word ptr [eax + 0x54], si
        R.m.w8(((R.eax + 0x59) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a765: mov byte ptr [eax + 0x59], dl
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x3e) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a768: movsx si, byte ptr [ecx + 0x3e]
        R.m.w16(((R.eax + 0x57) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a76d: mov word ptr [eax + 0x57], si
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x41) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a771: movsx si, byte ptr [ecx + 0x41]
        R.m.w16(((R.eax + 0x5a) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a776: mov word ptr [eax + 0x5a], si
        R.m.w8(((R.eax + 0x5f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a77a: mov byte ptr [eax + 0x5f], dl
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x43) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a77d: movsx si, byte ptr [ecx + 0x43]
        R.m.w16(((R.eax + 0x5d) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a782: mov word ptr [eax + 0x5d], si
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 53a786: mov esi, dword ptr [esp + 0x1c]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 53a78a: test esi, esi
        if (R.zf) { pc = 0x53a791; continue; } // 53a78c: je 0x53a791
        pc = 0x53a78e; continue;
      case 0x53a78e:
        R.m.w8(((R.esi) | 0) >>> 0, 0x20); // 53a78e: mov byte ptr [esi], 0x20
        pc = 0x53a791; continue;
      case 0x53a791:
        R.m.w8(((R.eax + 0x62) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a791: mov byte ptr [eax + 0x62], dl
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x28) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a794: movsx si, byte ptr [ecx + 0x28]
        R.m.w16(((R.eax + 0x60) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a799: mov word ptr [eax + 0x60], si
        R.m.w8(((R.eax + 0x65) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a79d: mov byte ptr [eax + 0x65], dl
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x22) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a7a0: movsx si, byte ptr [ecx + 0x22]
        R.m.w16(((R.eax + 0x63) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a7a5: mov word ptr [eax + 0x63], si
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x29) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a7a9: movsx si, byte ptr [ecx + 0x29]
        R.m.w16(((R.eax + 0x66) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a7ae: mov word ptr [eax + 0x66], si
        R.m.w8(((R.eax + 0x6b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a7b2: mov byte ptr [eax + 0x6b], dl
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a7b5: movsx si, byte ptr [ecx + 0x40]
        R.m.w16(((R.eax + 0x69) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a7ba: mov word ptr [eax + 0x69], si
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x3d) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a7be: movsx si, byte ptr [ecx + 0x3d]
        R.m.w16(((R.eax + 0x6c) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a7c3: mov word ptr [eax + 0x6c], si
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x3c) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a7c7: movsx si, byte ptr [ecx + 0x3c]
        R.m.w16(((R.eax + 0x6f) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a7cc: mov word ptr [eax + 0x6f], si
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x36) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a7d0: movsx si, byte ptr [ecx + 0x36]
        R.m.w16(((R.eax + 0x72) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a7d5: mov word ptr [eax + 0x72], si
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a7d9: movsx si, byte ptr [ecx + 0x2e]
        R.m.w16(((R.eax + 0x75) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a7de: mov word ptr [eax + 0x75], si
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x2f) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a7e2: movsx si, byte ptr [ecx + 0x2f]
        R.m.w16(((R.eax + 0x78) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a7e7: mov word ptr [eax + 0x78], si
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x25) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a7eb: movsx si, byte ptr [ecx + 0x25]
        R.m.w16(((R.eax + 0x7b) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a7f0: mov word ptr [eax + 0x7b], si
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x1f) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a7f4: movsx si, byte ptr [ecx + 0x1f]
        R.m.w16(((R.eax + 0x7e) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a7f9: mov word ptr [eax + 0x7e], si
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x20) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a7fd: movsx si, byte ptr [ecx + 0x20]
        R.m.w16(((R.eax + 0x81) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a802: mov word ptr [eax + 0x81], si
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x21) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a809: movsx si, byte ptr [ecx + 0x21]
        R.m.w16(((R.eax + 0x84) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a80e: mov word ptr [eax + 0x84], si
        R.m.w8(((R.eax + 0x89) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a815: mov byte ptr [eax + 0x89], dl
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x1b) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a81b: movsx si, byte ptr [ecx + 0x1b]
        R.m.w16(((R.eax + 0x87) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a820: mov word ptr [eax + 0x87], si
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x1c) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a827: movsx si, byte ptr [ecx + 0x1c]
        R.m.w16(((R.eax + 0x8a) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a82c: mov word ptr [eax + 0x8a], si
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x1d) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a833: movsx si, byte ptr [ecx + 0x1d]
        R.m.w16(((R.eax + 0x8d) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a838: mov word ptr [eax + 0x8d], si
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x2c) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a83f: movsx si, byte ptr [ecx + 0x2c]
        R.m.w16(((R.eax + 0x90) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a844: mov word ptr [eax + 0x90], si
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x2d) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a84b: movsx si, byte ptr [ecx + 0x2d]
        R.m.w16(((R.eax + 0x93) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a850: mov word ptr [eax + 0x93], si
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x42) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a857: movsx si, byte ptr [ecx + 0x42]
        R.m.w16(((R.eax + 0x96) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a85c: mov word ptr [eax + 0x96], si
        R.m.w8(((R.eax + 0x9b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a863: mov byte ptr [eax + 0x9b], dl
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x3f) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a869: movsx si, byte ptr [ecx + 0x3f]
        R.m.w16(((R.eax + 0x99) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 53a86e: mov word ptr [eax + 0x99], si
        R.m.w8(((R.eax + 0x9e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53a875: mov byte ptr [eax + 0x9e], dl
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a87b: movsx dx, byte ptr [ecx + 0x44]
        R.m.w16(((R.eax + 0x9c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53a880: mov word ptr [eax + 0x9c], dx
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 53a887: mov edx, dword ptr [esp + 0xc]
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x34) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a88b: movsx cx, byte ptr [ecx + 0x34]
        R.m.w16(((R.eax + 0x9f) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 53a890: mov word ptr [eax + 0x9f], cx
        R.esi = (R.pop()) | 0; // 53a897: pop esi
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.edx + 0x58) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53a898: movsx cx, byte ptr [edx + 0x58]
        R.m.w16(((R.eax + 0xa2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 53a89d: mov word ptr [eax + 0xa2], cx
        return R.ret(0); // 53a8a4: ret 
      default: throw new Error(`f_53a610: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
