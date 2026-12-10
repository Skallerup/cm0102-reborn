// 0x85fc50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4ca470=2c, 4cf5a0=1tc, 4cf5f0=2tc, 4d0c60=5c, 4d45f0=1c, 53b620=1, 540a50=3, 544520=2, 549e50=1, 549ef0=2tc, 549f70=4tc, 54a110=0t, 54cdb0=2tc, 5968d0=2tc, 5a0590=1tc, 5e8290=9, 600a50=5, 669360=1, 844780=5tcf, 846920=6tcf, 849f00=3tc, 864550=6cf, 8c61e0=1tc, 8cca10=2tc, 8cf0e0=2tc, 8cf470=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85fc50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85fc50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x85fc50:
        R.push(0xffffffff); // 85fc50: push -1
        R.push(0x962a76); // 85fc52: push 0x962a76
        R.eax = (0) | 0; // 85fc57: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 85fc5d: push eax
        /* fs */ // 85fc5e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x258, 32)) | 0; // 85fc65: sub esp, 0x258
        R.push((R.ebx >>> 0)); // 85fc6b: push ebx
        R.push((R.ebp >>> 0)); // 85fc6c: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 85fc6d: mov ebp, ecx
        R.push((R.esi >>> 0)); // 85fc6f: push esi
        R.push((R.edi >>> 0)); // 85fc70: push edi
        R.ecx = (((R.esp + 0x60) | 0)) | 0; // 85fc71: lea ecx, [esp + 0x60]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebp >>> 0)); // 85fc75: mov dword ptr [esp + 0x30], ebp
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 85fc79: call 0x54a110
        R.edi = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 85fc7e: mov edi, dword ptr [esp + 0x27c]
        R.esi = (R.m.u32(((R.esp + 0x278) | 0) >>> 0)) | 0; // 85fc85: mov esi, dword ptr [esp + 0x278]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 85fc8c: xor ebx, ebx
        R.push((R.esi >>> 0)); // 85fc8e: push esi
        R.m.w32(((R.ebp + 0x21) | 0) >>> 0, (R.ebx >>> 0)); // 85fc8f: mov dword ptr [ebp + 0x21], ebx
        R.m.w8(((R.ebp + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85fc92: mov byte ptr [ebp + 0x20], bl
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 85fc95: mov ecx, dword ptr [0xae1050]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 85fc9b: cmp edi, ebx
        R.m.w32(((R.esp + 0x274) | 0) >>> 0, (R.ebx >>> 0)); // 85fc9d: mov dword ptr [esp + 0x274], ebx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 85fca4: mov dword ptr [esp + 0x30], ebx
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ebx >>> 0)); // 85fca8: mov dword ptr [esp + 0x58], ebx
        R.m.w8(((R.esp + 0x3f) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85fcac: mov byte ptr [esp + 0x3f], bl
        if (!R.zf) { pc = 0x85fdc3; continue; } // 85fcb0: jne 0x85fdc3
        pc = 0x85fcb6; continue;
      case 0x85fcb6:
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 85fcb6: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 85fcbb: cmp eax, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 85fcbd: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x85fce7; continue; } // 85fcc2: je 0x85fce7
        pc = 0x85fcc4; continue;
      case 0x85fcc4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85fcc4: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 85fcc7: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 85fcca: cmp cl, 5
        if (R.zf) { pc = 0x85fce7; continue; } // 85fccd: je 0x85fce7
        pc = 0x85fccf; continue;
      case 0x85fccf:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 85fccf: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 85fcd2: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 85fcd8: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 85fcdb: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 85fcde: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 85fce0: add ecx, eax
        R.ebx = (((R.ecx + R.edx * 4) | 0)) | 0; // 85fce2: lea ebx, [ecx + edx*4]
        pc = 0x85fce9; continue; // 85fce5: jmp 0x85fce9
      case 0x85fce7:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 85fce7: xor ebx, ebx
        pc = 0x85fce9; continue;
      case 0x85fce9:
        R.edi = ((R.ebx >>> 0)) | 0; // 85fce9: mov edi, ebx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ebx >>> 0)); // 85fceb: mov dword ptr [esp + 0x3c], ebx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 85fcef: test ebx, ebx
        R.m.w32(((R.esp + 0x27c) | 0) >>> 0, (R.edi >>> 0)); // 85fcf1: mov dword ptr [esp + 0x27c], edi
        if (R.zf) { pc = 0x85fd34; continue; } // 85fcf8: je 0x85fd34
        pc = 0x85fcfa; continue;
      case 0x85fcfa:
        R.edx = (((R.esp + 0x5c) | 0)) | 0; // 85fcfa: lea edx, [esp + 0x5c]
        R.push(0x1); // 85fcfe: push 1
        R.push((R.edx >>> 0)); // 85fd00: push edx
        R.push((R.ebx >>> 0)); // 85fd01: push ebx
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 85fd02: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 85fd07: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85fd0a: test eax, eax
        if (R.zf) { pc = 0x85fd1f; continue; } // 85fd0c: je 0x85fd1f
        pc = 0x85fd0e; continue;
      case 0x85fd0e:
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 85fd0e: mov ecx, dword ptr [esp + 0x5c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 85fd12: test ecx, ecx
        if (!R.zf) { pc = 0x85fd1f; continue; } // 85fd14: jne 0x85fd1f
        pc = 0x85fd16; continue;
      case 0x85fd16:
        R.edi = ((R.eax >>> 0)) | 0; // 85fd16: mov edi, eax
        R.m.w32(((R.esp + 0x27c) | 0) >>> 0, (R.edi >>> 0)); // 85fd18: mov dword ptr [esp + 0x27c], edi
        pc = 0x85fd1f; continue;
      case 0x85fd1f:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 85fd1f: test ebx, ebx
        if (R.zf) { pc = 0x85fd34; continue; } // 85fd21: je 0x85fd34
        pc = 0x85fd23; continue;
      case 0x85fd23:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 85fd23: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 85fd29: push ebx
        R.push((R.esi >>> 0)); // 85fd2a: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 85fd2b: call 0x4cf5f0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 85fd30: mov dword ptr [esp + 0x2c], eax
        pc = 0x85fd34; continue;
      case 0x85fd34:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85fd34: mov dl, byte ptr [ebp + 0x35]
        R.m.w8(((R.ebp + 0x49) | 0) >>> 0, 0x0); // 85fd37: mov byte ptr [ebp + 0x49], 0
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x40, 8)) & 0xff) << 0)) | 0; // 85fd3b: and dl, 0x40
        R.m.w32(((R.ebp + 0x4a) | 0) >>> 0, 0xffffffff); // 85fd3e: mov dword ptr [ebp + 0x4a], 0xffffffff
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 85fd45: or dl, 2
        R.m.w16(((R.ebp + 0x3b) | 0) >>> 0, 0x0); // 85fd48: mov word ptr [ebp + 0x3b], 0
        R.m.w8(((R.ebp + 0x35) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 85fd4e: mov byte ptr [ebp + 0x35], dl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 85fd51: mov eax, dword ptr [esi]
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 85fd53: mov dword ptr [ebp], eax
        R.m.w8(((R.ebp + 0x3a) | 0) >>> 0, 0x0); // 85fd56: mov byte ptr [ebp + 0x3a], 0
        R.fpush(R.m.s32(((R.esi) | 0) >>> 0)); // 85fd5a: fild dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85fd5c: mov cl, byte ptr [esi + 0x18]
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 85fd5f: mov eax, dword ptr [esi + 0x61]
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 85fd62: mov byte ptr [esp + 0x16], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x284) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85fd66: mov cl, byte ptr [esp + 0x284]
        R.st[0] = R.st[0] / R.m.s32(((0xae2364) | 0) >>> 0); // 85fd6d: fidiv dword ptr [0xae2364]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 85fd73: cmp cl, 0xff
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 85fd76: mov dword ptr [esp + 0x28], eax
        R.m.wf32(((R.esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 85fd7a: fstp dword ptr [esp + 0x34]
        if (!R.zf) { pc = 0x85fe24; continue; } // 85fd7e: jne 0x85fe24
        pc = 0x85fd84; continue;
      case 0x85fd84:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85fd84: test eax, eax
        if (R.zf) { pc = 0x85fe24; continue; } // 85fd86: je 0x85fe24
        pc = 0x85fd8c; continue;
      case 0x85fd8c:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 85fd8c: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85fd90: test eax, eax
        if (R.zf) { pc = 0x85fe04; continue; } // 85fd92: je 0x85fe04
        pc = 0x85fd94; continue;
      case 0x85fd94:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 85fd94: mov ecx, dword ptr [0xae1050]
        R.ebx = ((R.eax >>> 0)) | 0; // 85fd9a: mov ebx, eax
        R.push((R.ebx >>> 0)); // 85fd9c: push ebx
        R.push((R.esi >>> 0)); // 85fd9d: push esi
        R.call(0x4ca470, { n: 2, thisEcx: false, calleeClean: true }); // 85fd9e: call 0x4ca470
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 85fda3: mov cl, al
        R.eax = (R.m.u32(((R.ebx + 0x45) | 0) >>> 0)) | 0; // 85fda5: mov eax, dword ptr [ebx + 0x45]
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 85fda8: test al, 0x10
        R.m.w8(((R.esp + 0x284) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 85fdaa: mov byte ptr [esp + 0x284], cl
        if (R.zf) { pc = 0x85fe2f; continue; } // 85fdb1: je 0x85fe2f
        pc = 0x85fdb3; continue;
      case 0x85fdb3:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 85fdb3: cmp cl, 1
        if (R.zf) { pc = 0x85fe2f; continue; } // 85fdb6: je 0x85fe2f
        pc = 0x85fdb8; continue;
      case 0x85fdb8:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 85fdb8: mov cl, 2
        R.m.w8(((R.esp + 0x284) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 85fdba: mov byte ptr [esp + 0x284], cl
        pc = 0x85fe2f; continue; // 85fdc1: jmp 0x85fe2f
      case 0x85fdc3:
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 85fdc3: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 85fdc8: cmp eax, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 85fdca: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x85fdfb; continue; } // 85fdcf: je 0x85fdfb
        pc = 0x85fdd1; continue;
      case 0x85fdd1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85fdd1: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 85fdd4: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 85fdd7: cmp cl, 5
        if (R.zf) { pc = 0x85fdfb; continue; } // 85fdda: je 0x85fdfb
        pc = 0x85fddc; continue;
      case 0x85fddc:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 85fddc: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 85fddf: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 85fde5: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 85fde8: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 85fdeb: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 85fded: add ecx, eax
        R.ebx = (((R.ecx + R.edx * 4) | 0)) | 0; // 85fdef: lea ebx, [ecx + edx*4]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ebx >>> 0)); // 85fdf2: mov dword ptr [esp + 0x3c], ebx
        pc = 0x85fd1f; continue; // 85fdf6: jmp 0x85fd1f
      case 0x85fdfb:
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ebx >>> 0)); // 85fdfb: mov dword ptr [esp + 0x3c], ebx
        pc = 0x85fd34; continue; // 85fdff: jmp 0x85fd34
      case 0x85fe04:
        R.edx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 85fe04: mov edx, dword ptr [0xde1f54]
        R.push(0x0); // 85fe0a: push 0
        R.push((R.edi >>> 0)); // 85fe0c: push edi
        R.push((R.esi >>> 0)); // 85fe0d: push esi
        R.ecx = (R.m.u32(((R.edx + 0x856) | 0) >>> 0)) | 0; // 85fe0e: mov ecx, dword ptr [edx + 0x856]
        R.call(0x849f00, { n: 3, thisEcx: true, calleeClean: true }); // 85fe14: call 0x849f00
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 85fe19: mov cl, al
        R.m.w8(((R.esp + 0x284) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 85fe1b: mov byte ptr [esp + 0x284], cl
        pc = 0x85fe33; continue; // 85fe22: jmp 0x85fe33
      case 0x85fe24:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 85fe24: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85fe28: test eax, eax
        if (R.zf) { pc = 0x85fe33; continue; } // 85fe2a: je 0x85fe33
        pc = 0x85fe2c; continue;
      case 0x85fe2c:
        R.eax = (R.m.u32(((R.eax + 0x45) | 0) >>> 0)) | 0; // 85fe2c: mov eax, dword ptr [eax + 0x45]
        pc = 0x85fe2f; continue;
      case 0x85fe2f:
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 85fe2f: mov dword ptr [esp + 0x54], eax
        pc = 0x85fe33; continue;
      case 0x85fe33:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85fe33: mov dl, byte ptr [ebp + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 85fe36: and dl, 0xf
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 85fe39: shl cl, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85fe3c: or dl, cl
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 85fe3e: test edi, edi
        R.m.w8(((R.ebp + 0x4f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 85fe40: mov byte ptr [ebp + 0x4f], dl
        if (R.zf) { pc = 0x85fe96; continue; } // 85fe43: je 0x85fe96
        pc = 0x85fe45; continue;
      case 0x85fe45:
        R.ecx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 85fe45: movsx ecx, word ptr [edi + 0x80]
        R.eax = (0x10624dd3) | 0; // 85fe4c: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 85fe51: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 85fe53: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 85fe56: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 85fe58: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 85fe5b: add edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85fe5d: mov al, byte ptr [edi + 0x64]
        R.ebx = ((R.edx >>> 0)) | 0; // 85fe60: mov ebx, edx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85fe62: inc bl
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 85fe64: cmp al, 2
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85fe66: mov byte ptr [esp + 0x17], bl
        if (!R.zf) { pc = 0x85fe7d; continue; } // 85fe6a: jne 0x85fe7d
        pc = 0x85fe6c; continue;
      case 0x85fe6c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 85fe6c: dec bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 85fe6e: cmp bl, 1
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85fe71: mov byte ptr [esp + 0x17], bl
        if (!R.cL) { pc = 0x85fe84; continue; } // 85fe75: jge 0x85fe84
        pc = 0x85fe77; continue;
      case 0x85fe77:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 85fe77: mov bl, 1
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85fe79: mov byte ptr [esp + 0x17], bl
        pc = 0x85fe7d; continue;
      case 0x85fe7d:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 85fe7d: mov eax, dword ptr [edi]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 85fe7f: mov dword ptr [ebp + 4], eax
        pc = 0x85fec9; continue; // 85fe82: jmp 0x85fec9
      case 0x85fe84:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 85fe84: cmp bl, 4
        if (R.cLE) { pc = 0x85fe7d; continue; } // 85fe87: jle 0x85fe7d
        pc = 0x85fe89; continue;
      case 0x85fe89:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 85fe89: mov eax, dword ptr [edi]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 85fe8b: mov bl, 4
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85fe8d: mov byte ptr [esp + 0x17], bl
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 85fe91: mov dword ptr [ebp + 4], eax
        pc = 0x85fec9; continue; // 85fe94: jmp 0x85fec9
      case 0x85fe96:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 85fe96: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85fe99: test eax, eax
        if (!R.zf) { pc = 0x85ff0e; continue; } // 85fe9b: jne 0x85ff0e
        pc = 0x85fe9d; continue;
      case 0x85fe9d:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 85fe9d: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85fea1: test eax, eax
        if (R.zf) { pc = 0x85ff0e; continue; } // 85fea3: je 0x85ff0e
        pc = 0x85fea5; continue;
      case 0x85fea5:
        R.ecx = ((R.eax >>> 0)) | 0; // 85fea5: mov ecx, eax
        R.eax = (0x10624dd3) | 0; // 85fea7: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.ecx + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 85feac: movsx ecx, word ptr [ecx + 0xd]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 85feb0: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 85feb2: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 85feb5: mov eax, edx
        R.ebx = ((R.edx >>> 0)) | 0; // 85feb7: mov ebx, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 85feb9: shr eax, 0x1f
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 85febc: add ebx, eax
        pc = 0x85febe; continue;
      case 0x85febe:
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85febe: mov byte ptr [esp + 0x17], bl
        pc = 0x85fec2; continue;
      case 0x85fec2:
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, 0xffffffff); // 85fec2: mov dword ptr [ebp + 4], 0xffffffff
        pc = 0x85fec9; continue;
      case 0x85fec9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85fec9: mov al, byte ptr [esi + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 85fecc: test al, al
        if (R.zf) { pc = 0x85ff46; continue; } // 85fece: je 0x85ff46
        pc = 0x85fed0; continue;
      case 0x85fed0:
        R.ecx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 85fed0: mov ecx, dword ptr [esi + 0x1a]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 85fed3: test ecx, ecx
        if (R.zf) { pc = 0x85ff3e; continue; } // 85fed5: je 0x85ff3e
        pc = 0x85fed7; continue;
      case 0x85fed7:
        R.ecx = (((R.m.u8(((R.ecx + 0x85) | 0) >>> 0)) << 24 >> 24)) | 0; // 85fed7: movsx ecx, byte ptr [ecx + 0x85]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 85fede: mov dword ptr [esp + 0x40], ecx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 85fee2: and eax, 0xff
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 85fee7: fild dword ptr [esp + 0x40]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 85feeb: mov dword ptr [esp + 0x40], eax
        R.st[0] = R.st[0] * 0.25; // 85feef: fmul dword ptr [0x96d22c]
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 85fef5: fild dword ptr [esp + 0x40]
        R.st[0] = R.st[0] * 0.125; // 85fef9: fmul dword ptr [0x96e2bc]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 85feff: fmulp st(1)
        R.ftol(); // 85ff01: call 0x945640
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 85ff06: cmp al, 4
        if (R.cLE) { pc = 0x85ff3a; continue; } // 85ff08: jle 0x85ff3a
        pc = 0x85ff0a; continue;
      case 0x85ff0a:
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 85ff0a: mov al, 4
        pc = 0x85ff40; continue; // 85ff0c: jmp 0x85ff40
      case 0x85ff0e:
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 85ff0e: mov ecx, dword ptr [esi + 0x24]
        R.eax = (0x10624dd3) | 0; // 85ff11: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 85ff16: movsx ecx, word ptr [ecx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 85ff1d: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 85ff1f: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 85ff22: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 85ff24: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 85ff27: add edx, eax
        R.ebx = ((R.edx >>> 0)) | 0; // 85ff29: mov ebx, edx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85ff2b: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 85ff2d: cmp bl, 3
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85ff30: mov byte ptr [esp + 0x17], bl
        if (!R.cL) { pc = 0x85fec2; continue; } // 85ff34: jge 0x85fec2
        pc = 0x85ff36; continue;
      case 0x85ff36:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 85ff36: mov bl, 3
        pc = 0x85febe; continue; // 85ff38: jmp 0x85febe
      case 0x85ff3a:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 85ff3a: test al, al
        if (!R.zf) { pc = 0x85ff40; continue; } // 85ff3c: jne 0x85ff40
        pc = 0x85ff3e; continue;
      case 0x85ff3e:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 85ff3e: mov al, 1
        pc = 0x85ff40; continue;
      case 0x85ff40:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85ff40: add bl, al
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85ff42: mov byte ptr [esp + 0x17], bl
        pc = 0x85ff46; continue;
      case 0x85ff46:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 85ff46: mov eax, dword ptr [esp + 0x28]
        R.ebx = (R.m.u32(((R.esp + 0x288) | 0) >>> 0)) | 0; // 85ff4a: mov ebx, dword ptr [esp + 0x288]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85ff51: test eax, eax
        if (R.zf) { pc = 0x85ff71; continue; } // 85ff53: je 0x85ff71
        pc = 0x85ff55; continue;
      case 0x85ff55:
        R.push((R.ebx >>> 0)); // 85ff55: push ebx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 85ff56: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85ff5b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85ff5e: test eax, eax
        if (R.zf) { pc = 0x85ff71; continue; } // 85ff60: je 0x85ff71
        pc = 0x85ff62; continue;
      case 0x85ff62:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 85ff62: mov edx, dword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85ff66: mov ax, word ptr [edx + 0xb]
        R.m.w16(((R.esp + 0x48) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 85ff6a: mov word ptr [esp + 0x48], ax
        pc = 0x85ff81; continue; // 85ff6f: jmp 0x85ff81
      case 0x85ff71:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 85ff71: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85ff74: test eax, eax
        if (R.zf) { pc = 0x85ff81; continue; } // 85ff76: je 0x85ff81
        pc = 0x85ff78; continue;
      case 0x85ff78:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85ff78: mov cx, word ptr [eax + 0xa]
        R.m.w16(((R.esp + 0x48) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 85ff7c: mov word ptr [esp + 0x48], cx
        pc = 0x85ff81; continue;
      case 0x85ff81:
        R.sub(R.m.u16(((R.esp + 0x48) | 0) >>> 0), 0x0, 16); // 85ff81: cmp word ptr [esp + 0x48], 0
        if (!R.zf) { pc = 0x85ff91; continue; } // 85ff87: jne 0x85ff91
        pc = 0x85ff89; continue;
      case 0x85ff89:
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x1); // 85ff89: mov dword ptr [esp + 0x48], 1
        pc = 0x85ff91; continue;
      case 0x85ff91:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 85ff91: mov eax, dword ptr [esp + 0x28]
        R.edi = (0xdac) | 0; // 85ff95: mov edi, 0xdac
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85ff9a: test eax, eax
        if (R.zf) { pc = 0x860170; continue; } // 85ff9c: je 0x860170
        pc = 0x85ffa2; continue;
      case 0x85ffa2:
        R.push((R.ebx >>> 0)); // 85ffa2: push ebx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 85ffa3: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85ffa8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85ffab: test eax, eax
        if (R.zf) { pc = 0x860170; continue; } // 85ffad: je 0x860170
        pc = 0x85ffb3; continue;
      case 0x85ffb3:
        R.ebx = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 85ffb3: mov ebx, dword ptr [esp + 0x27c]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 85ffba: mov ecx, dword ptr [0xae1050]
        R.push(0x0); // 85ffc0: push 0
        R.push(0xffffffff); // 85ffc2: push -1
        R.push(0x1); // 85ffc4: push 1
        R.push((R.ebx >>> 0)); // 85ffc6: push ebx
        R.push((R.esi >>> 0)); // 85ffc7: push esi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 85ffc8: call 0x4d0c60
        R.ecx = ((R.eax >>> 0)) | 0; // 85ffcd: mov ecx, eax
        R.eax = (0x66666667) | 0; // 85ffcf: mov eax, 0x66666667
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 85ffd4: shl ecx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 85ffd6: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 85ffd8: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 85ffdb: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 85ffdd: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 85ffe0: add edx, eax
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 85ffe2: mov dword ptr [ebp + 8], edx
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 85ffe5: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85ffe8: test eax, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 85ffea: mov dword ptr [esp + 0x20], edx
        if (!R.zf) { pc = 0x860013; continue; } // 85ffee: jne 0x860013
        pc = 0x85fff0; continue;
      case 0x85fff0:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 85fff0: mov ecx, dword ptr [esp + 0x28]
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0xabe, 16); // 85fff4: cmp word ptr [ecx + 0xb], 0xabe
        if (!R.cL) { pc = 0x860013; continue; } // 85fffa: jge 0x860013
        pc = 0x85fffc; continue;
      case 0x85fffc:
        R.sub(R.m.u16(((R.ebx + 0x80) | 0) >>> 0), 0x7d0, 16); // 85fffc: cmp word ptr [ebx + 0x80], 0x7d0
        if (!R.cL) { pc = 0x860013; continue; } // 860005: jge 0x860013
        pc = 0x860007; continue;
      case 0x860007:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 860007: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.25; // 86000b: fmul qword ptr [0x9689e0]
        pc = 0x86003d; continue; // 860011: jmp 0x86003d
      case 0x860013:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 860013: mov edx, dword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 860017: mov ax, word ptr [edx + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), 0x109a, 16); // 86001b: cmp ax, 0x109a
        if (!R.cL) { pc = 0x86002d; continue; } // 86001f: jge 0x86002d
        pc = 0x860021; continue;
      case 0x860021:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 860021: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.5; // 860025: fmul qword ptr [0x968968]
        pc = 0x86003d; continue; // 86002b: jmp 0x86003d
      case 0x86002d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x128e, 16); // 86002d: cmp ax, 0x128e
        if (!R.cL) { pc = 0x860045; continue; } // 860031: jge 0x860045
        pc = 0x860033; continue;
      case 0x860033:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 860033: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.75; // 860037: fmul qword ptr [0x969040]
        pc = 0x86003d; continue;
      case 0x86003d:
        R.ftol(); // 86003d: call 0x945640
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 860042: mov dword ptr [ebp + 8], eax
        pc = 0x860045; continue;
      case 0x860045:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 860045: mov eax, dword ptr [esp + 0x3c]
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 860049: cmp ebx, eax
        if (!R.zf) { pc = 0x860129; continue; } // 86004b: jne 0x860129
        pc = 0x860051; continue;
      case 0x860051:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 860051: mov al, byte ptr [esp + 0x16]
        R.sub(((R.eax >>> 0) & 0xff), 0x13, 8); // 860055: cmp al, 0x13
        if (!R.cL) { pc = 0x86006e; continue; } // 860057: jge 0x86006e
        pc = 0x860059; continue;
      case 0x860059:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 860059: mov ecx, dword ptr [esp + 0x28]
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0xea6, 16); // 86005d: cmp word ptr [ecx + 0xb], 0xea6
        if (!R.cL) { pc = 0x86006e; continue; } // 860063: jge 0x86006e
        pc = 0x860065; continue;
      case 0x860065:
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, 0x0); // 860065: mov dword ptr [ebp + 8], 0
        pc = 0x8600cf; continue; // 86006c: jmp 0x8600cf
      case 0x86006e:
        R.sub(((R.eax >>> 0) & 0xff), 0x15, 8); // 86006e: cmp al, 0x15
        if (!R.cL) { pc = 0x8600a7; continue; } // 860070: jge 0x8600a7
        pc = 0x860072; continue;
      case 0x860072:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 860072: mov edx, dword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 860076: mov ax, word ptr [edx + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), 0x109a, 16); // 86007a: cmp ax, 0x109a
        if (!R.cL) { pc = 0x8600a7; continue; } // 86007e: jge 0x8600a7
        pc = 0x860080; continue;
      case 0x860080:
        R.sub(((R.eax >>> 0) & 0xffff), 0xabe, 16); // 860080: cmp ax, 0xabe
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 860084: mov al, byte ptr [esi + 0x5a]
        if (!R.cL) { pc = 0x860098; continue; } // 860087: jge 0x860098
        pc = 0x860089; continue;
      case 0x860089:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 860089: cmp al, 0xf
        if (!R.cL) { pc = 0x8600be; continue; } // 86008b: jge 0x8600be
        pc = 0x86008d; continue;
      case 0x86008d:
        R.fpush(R.m.s32(((R.ebp + 0x8) | 0) >>> 0)); // 86008d: fild dword ptr [ebp + 8]
        R.st[0] = R.st[0] * 0.1; // 860090: fmul qword ptr [0x967880]
        pc = 0x8600c7; continue; // 860096: jmp 0x8600c7
      case 0x860098:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 860098: cmp al, 0xf
        if (!R.cL) { pc = 0x8600be; continue; } // 86009a: jge 0x8600be
        pc = 0x86009c; continue;
      case 0x86009c:
        R.fpush(R.m.s32(((R.ebp + 0x8) | 0) >>> 0)); // 86009c: fild dword ptr [ebp + 8]
        R.st[0] = R.st[0] * 0.25; // 86009f: fmul qword ptr [0x9689e0]
        pc = 0x8600c7; continue; // 8600a5: jmp 0x8600c7
      case 0x8600a7:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8600a7: test ebx, ebx
        if (R.zf) { pc = 0x8600cf; continue; } // 8600a9: je 0x8600cf
        pc = 0x8600ab; continue;
      case 0x8600ab:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8600ab: mov eax, dword ptr [esp + 0x28]
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 8600af: cmp word ptr [eax + 0xb], di
        if (!R.cL) { pc = 0x8600cf; continue; } // 8600b3: jge 0x8600cf
        pc = 0x8600b5; continue;
      case 0x8600b5:
        R.sub(R.m.u16(((R.ebx + 0x80) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 8600b5: cmp word ptr [ebx + 0x80], di
        if (!R.cL) { pc = 0x8600cf; continue; } // 8600bc: jge 0x8600cf
        pc = 0x8600be; continue;
      case 0x8600be:
        R.fpush(R.m.s32(((R.ebp + 0x8) | 0) >>> 0)); // 8600be: fild dword ptr [ebp + 8]
        R.st[0] = R.st[0] * 0.5; // 8600c1: fmul qword ptr [0x968968]
        pc = 0x8600c7; continue;
      case 0x8600c7:
        R.ftol(); // 8600c7: call 0x945640
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 8600cc: mov dword ptr [ebp + 8], eax
        pc = 0x8600cf; continue;
      case 0x8600cf:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8600cf: mov ecx, dword ptr [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 8600d3: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8600d4: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8600da: push esi
        R.call(0x4ca470, { n: 2, thisEcx: false, calleeClean: true }); // 8600db: call 0x4ca470
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8600e0: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8600e3: dec eax
        R.sub((R.eax >>> 0), 0x3, 32); // 8600e4: cmp eax, 3
        if (!R.cBE) { pc = 0x860116; continue; } // 8600e7: ja 0x860116
        pc = 0x8600e9; continue;
      case 0x8600e9:
        pc = [0x8600f0, 0x860103, 0x860103, 0x86015d][R.eax >>> 0]; continue; // 8600e9: jmp dword ptr [eax*4 + 0x86268c]
      case 0x8600f0:
        R.fpush(R.m.s32(((R.ebp + 0x8) | 0) >>> 0)); // 8600f0: fild dword ptr [ebp + 8]
        R.st[0] = R.st[0] * 0.9; // 8600f3: fmul qword ptr [0x9689d8]
        R.ftol(); // 8600f9: call 0x945640
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 8600fe: mov dword ptr [ebp + 8], eax
        pc = 0x86017e; continue; // 860101: jmp 0x86017e
      case 0x860103:
        R.fpush(R.m.s32(((R.ebp + 0x8) | 0) >>> 0)); // 860103: fild dword ptr [ebp + 8]
        R.st[0] = R.st[0] * 0.75; // 860106: fmul qword ptr [0x969040]
        R.ftol(); // 86010c: call 0x945640
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 860111: mov dword ptr [ebp + 8], eax
        pc = 0x86017e; continue; // 860114: jmp 0x86017e
      case 0x860116:
        R.fpush(R.m.s32(((R.ebp + 0x8) | 0) >>> 0)); // 860116: fild dword ptr [ebp + 8]
        R.st[0] = R.st[0] * 0.25; // 860119: fmul qword ptr [0x9689e0]
        R.ftol(); // 86011f: call 0x945640
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 860124: mov dword ptr [ebp + 8], eax
        pc = 0x86017e; continue; // 860127: jmp 0x86017e
      case 0x860129:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 860129: test eax, eax
        if (R.zf) { pc = 0x86017e; continue; } // 86012b: je 0x86017e
        pc = 0x86012d; continue;
      case 0x86012d:
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x109a, 16); // 86012d: cmp word ptr [eax + 0x80], 0x109a
        if (!R.cL) { pc = 0x86014d; continue; } // 860136: jge 0x86014d
        pc = 0x860138; continue;
      case 0x860138:
        R.fpush(R.m.s32(((R.ebp + 0x8) | 0) >>> 0)); // 860138: fild dword ptr [ebp + 8]
        R.st[0] = R.st[0] * 0.5; // 86013b: fmul qword ptr [0x968968]
        R.ftol(); // 860141: call 0x945640
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 860146: mov dword ptr [ebp + 8], eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 860149: mov eax, dword ptr [esp + 0x3c]
        pc = 0x86014d; continue;
      case 0x86014d:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 86014d: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 860150: test eax, eax
        if (R.zf) { pc = 0x86017e; continue; } // 860152: je 0x86017e
        pc = 0x860154; continue;
      case 0x860154:
        R.sub(R.m.u8(((R.eax + 0x85) | 0) >>> 0), 0xa, 8); // 860154: cmp byte ptr [eax + 0x85], 0xa
        if (!R.cL) { pc = 0x86017e; continue; } // 86015b: jge 0x86017e
        pc = 0x86015d; continue;
      case 0x86015d:
        R.fpush(R.m.s32(((R.ebp + 0x8) | 0) >>> 0)); // 86015d: fild dword ptr [ebp + 8]
        R.st[0] = R.st[0] * 0.5; // 860160: fmul qword ptr [0x968968]
        R.ftol(); // 860166: call 0x945640
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 86016b: mov dword ptr [ebp + 8], eax
        pc = 0x86017e; continue; // 86016e: jmp 0x86017e
      case 0x860170:
        R.ebx = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 860170: mov ebx, dword ptr [esp + 0x27c]
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, 0x0); // 860177: mov dword ptr [ebp + 8], 0
        pc = 0x86017e; continue;
      case 0x86017e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86017e: mov al, byte ptr [esi + 0x3d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 860181: test al, al
        if (!R.zf) { pc = 0x8601aa; continue; } // 860183: jne 0x8601aa
        pc = 0x860185; continue;
      case 0x860185:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 860185: mov edx, dword ptr [esi]
        R.push((R.edx >>> 0)); // 860187: push edx
        R.push(0xa8391c); // 860188: push 0xa8391c
        R.push(0xde1f64); // 86018d: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 860192: call 0x944c9f
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 860197: mov eax, dword ptr [esp + 0x34]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 86019b: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86019e: test eax, eax
        if (R.zf) { pc = 0x8602f4; continue; } // 8601a0: je 0x8602f4
        pc = 0x8601a6; continue;
      case 0x8601a6:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0xb); // 8601a6: mov byte ptr [esi + 0x3d], 0xb
        pc = 0x8601aa; continue;
      case 0x8601aa:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8601aa: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8601ae: test eax, eax
        if (R.zf) { pc = 0x8602f8; continue; } // 8601b0: je 0x8602f8
        pc = 0x8601b6; continue;
      case 0x8601b6:
        R.eax = (R.m.u32(((R.esp + 0x288) | 0) >>> 0)) | 0; // 8601b6: mov eax, dword ptr [esp + 0x288]
        R.push((R.eax >>> 0)); // 8601bd: push eax
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 8601be: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8601c3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8601c6: test eax, eax
        if (R.zf) { pc = 0x8602f8; continue; } // 8601c8: je 0x8602f8
        pc = 0x8601ce; continue;
      case 0x8601ce:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 8601ce: mov eax, dword ptr [esp + 0x3c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8601d2: test eax, eax
        if (R.zf) { pc = 0x86045f; continue; } // 8601d4: je 0x86045f
        pc = 0x8601da; continue;
      case 0x8601da:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8601da: cmp eax, ebx
        if (!R.zf) { pc = 0x86045f; continue; } // 8601dc: jne 0x86045f
        pc = 0x8601e2; continue;
      case 0x8601e2:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8601e2: mov ecx, dword ptr [esp + 0x2c]
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 8601e6: mov edx, dword ptr [0xae2c94]
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 8601ec: mov eax, dword ptr [0xae2c90]
        R.push((R.edx >>> 0)); // 8601f1: push edx
        R.edi = (((R.ecx + 0x2d) | 0)) | 0; // 8601f2: lea edi, [ecx + 0x2d]
        R.push((R.eax >>> 0)); // 8601f5: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 8601f6: mov ecx, edi
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 8601f8: call 0x54cdb0
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 8601fd: mov ecx, dword ptr [esp + 0x54]
        R.ebp = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 860201: mov ebp, dword ptr [0xae2d0c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 860207: test ecx, ecx
        R.ebx = ((R.eax >>> 0)) | 0; // 860209: mov ebx, eax
        if (!R.zf) { pc = 0x86024b; continue; } // 86020b: jne 0x86024b
        pc = 0x86020d; continue;
      case 0x86020d:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86020d: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 86020f: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 860212: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 860215: sub edx, eax
        R.logic(R.m.u8(((R.edx + R.ebp + 0xb) | 0) >>> 0) & 0xf, 8); // 860217: test byte ptr [edx + ebp + 0xb], 0xf
        if (!R.zf) { pc = 0x86024b; continue; } // 86021c: jne 0x86024b
        pc = 0x86021e; continue;
      case 0x86021e:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 86021e: mov eax, dword ptr [esp + 0x28]
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x1c52, 16); // 860222: cmp word ptr [eax + 0xb], 0x1c52
        if (!R.cL) { pc = 0x86024b; continue; } // 860228: jge 0x86024b
        pc = 0x86022a; continue;
      case 0x86022a:
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 86022a: movsx eax, byte ptr [esi + 0x59]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 86022e: lea edx, [eax + eax*2]
        R.eax = (((R.edx * 4 + 0xb6) | 0)) | 0; // 860231: lea eax, [edx*4 + 0xb6]
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 860238: cmp ebx, eax
        if (!R.cL) { pc = 0x86024b; continue; } // 86023a: jge 0x86024b
        pc = 0x86023c; continue;
      case 0x86023c:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 86023c: mov edx, dword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 860240: mov al, byte ptr [edx + 0x49]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 860243: test al, al
        if (R.zf) { pc = 0x86041f; continue; } // 860245: je 0x86041f
        pc = 0x86024b; continue;
      case 0x86024b:
        R.sub(R.m.u8(((R.esi + 0x5a) | 0) >>> 0), 0x6, 8); // 86024b: cmp byte ptr [esi + 0x5a], 6
        if (!R.cL) { pc = 0x86037d; continue; } // 86024f: jge 0x86037d
        pc = 0x860255; continue;
      case 0x860255:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x18, 8); // 860255: cmp byte ptr [esi + 0x18], 0x18
        if (!R.cL) { pc = 0x86037d; continue; } // 860259: jge 0x86037d
        pc = 0x86025f; continue;
      case 0x86025f:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 86025f: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 860265: push 0
        R.push((R.esi >>> 0)); // 860267: push esi
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 860268: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86026d: test eax, eax
        if (!R.zf) { pc = 0x860373; continue; } // 86026f: jne 0x860373
        pc = 0x860275; continue;
      case 0x860275:
        R.ebp = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 860275: mov ebp, dword ptr [esp + 0x27c]
        R.push((R.ebp >>> 0)); // 86027c: push ebp
        R.push((R.esi >>> 0)); // 86027d: push esi
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 86027e: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 860283: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 860286: test eax, eax
        if (!R.zf) { pc = 0x860373; continue; } // 860288: jne 0x860373
        pc = 0x86028e; continue;
      case 0x86028e:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 86028e: mov edx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 860291: mov ax, word ptr [edx + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), 0xcb2, 16); // 860295: cmp ax, 0xcb2
        if (!R.cL) { pc = 0x860373; continue; } // 860299: jge 0x860373
        pc = 0x86029f; continue;
      case 0x86029f:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86029f: mov cx, word ptr [ebp + 0x80]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), 0xfa, 16)) & 0xffff) << 0)) | 0; // 8602a6: add cx, 0xfa
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 8602ab: cmp ax, cx
        if (!R.cL) { pc = 0x860373; continue; } // 8602ae: jge 0x860373
        pc = 0x8602b4; continue;
      case 0x8602b4:
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 8602b4: mov edx, dword ptr [0xae2c94]
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 8602ba: mov eax, dword ptr [0xae2c90]
        R.push((R.edx >>> 0)); // 8602bf: push edx
        R.push((R.eax >>> 0)); // 8602c0: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 8602c1: mov ecx, edi
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 8602c3: call 0x54cdb0
        R.ecx = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 8602c8: movsx ecx, byte ptr [esi + 0x5a]
        R.edx = (0xc8) | 0; // 8602cc: mov edx, 0xc8
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8602d1: sub edx, ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 8602d3: cmp eax, edx
        if (!R.cL) { pc = 0x860373; continue; } // 8602d5: jge 0x860373
        pc = 0x8602db; continue;
      case 0x8602db:
        R.eax = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 8602db: mov eax, dword ptr [esp + 0x284]
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 8602e2: mov ecx, dword ptr [esp + 0x30]
        R.push(0x0); // 8602e6: push 0
        R.push(0xb); // 8602e8: push 0xb
        R.push((R.eax >>> 0)); // 8602ea: push eax
        R.push(0x1); // 8602eb: push 1
        R.push((R.ebp >>> 0)); // 8602ed: push ebp
        R.push((R.esi >>> 0)); // 8602ee: push esi
        pc = 0x860523; continue; // 8602ef: jmp 0x860523
      case 0x8602f4:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x9); // 8602f4: mov byte ptr [esi + 0x3d], 9
        pc = 0x8602f8; continue;
      case 0x8602f8:
        R.edx = (R.m.u32(((R.esp + 0x288) | 0) >>> 0)) | 0; // 8602f8: mov edx, dword ptr [esp + 0x288]
        R.eax = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 8602ff: mov eax, dword ptr [esp + 0x284]
        R.push(0x0); // 860306: push 0
        R.push((R.edx >>> 0)); // 860308: push edx
        R.push((R.eax >>> 0)); // 860309: push eax
        R.push(0x0); // 86030a: push 0
        R.push((R.ebx >>> 0)); // 86030c: push ebx
        R.push((R.esi >>> 0)); // 86030d: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 86030e: mov ecx, ebp
        R.call(0x864550, { n: 6, thisEcx: false, calleeClean: true, float: true }); // 860310: call 0x864550
        R.edx = (R.m.u32(((R.esp + 0x28c) | 0) >>> 0)) | 0; // 860315: mov edx, dword ptr [esp + 0x28c]
        R.eax = (R.m.u32(((R.esp + 0x288) | 0) >>> 0)) | 0; // 86031c: mov eax, dword ptr [esp + 0x288]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 860323: mov ecx, dword ptr [0xde1f54]
        R.push((R.edx >>> 0)); // 860329: push edx
        R.m.wf32(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 86032a: fstp dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 86032e: mov ecx, dword ptr [ecx + 0x856]
        R.push((R.eax >>> 0)); // 860334: push eax
        R.push(0x0); // 860335: push 0
        R.push((R.ebx >>> 0)); // 860337: push ebx
        R.push((R.esi >>> 0)); // 860338: push esi
        R.call(0x844780, { n: 5, thisEcx: true, calleeClean: true, float: true }); // 860339: call 0x844780
        R.eax = (R.m.u32(((R.esp + 0x290) | 0) >>> 0)) | 0; // 86033e: mov eax, dword ptr [esp + 0x290]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 860345: fstp dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 860349: test eax, eax
        if (R.zf) { pc = 0x860353; continue; } // 86034b: je 0x860353
        pc = 0x86034d; continue;
      case 0x86034d:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 86034d: mov ecx, dword ptr [esp + 0x20]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 860351: mov dword ptr [eax], ecx
        pc = 0x860353; continue;
      case 0x860353:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 860353: fld dword ptr [esp + 0x20]
        R.fcom(R.st[0], 0.1); R.fpop(); // 860357: fcomp qword ptr [0x967880]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86035d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 86035f: test ah, 1
        if (R.zf) { pc = 0x861333; continue; } // 860362: je 0x861333
        pc = 0x860368; continue;
      case 0x860368:
        R.fpush(0.1); // 860368: fld qword ptr [0x967880]
        pc = 0x861337; continue; // 86036e: jmp 0x861337
      case 0x860373:
        R.ebp = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 860373: mov ebp, dword ptr [0xae2d0c]
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 860379: mov ecx, dword ptr [esp + 0x54]
        pc = 0x86037d; continue;
      case 0x86037d:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86037d: test ecx, ecx
        if (R.zf) { pc = 0x8603f0; continue; } // 86037f: je 0x8603f0
        pc = 0x860381; continue;
      case 0x860381:
        R.logic((R.ecx >>> 0) & 0x161a8, 32); // 860381: test ecx, 0x161a8
        if (!R.zf) { pc = 0x8603f0; continue; } // 860387: jne 0x8603f0
        pc = 0x860389; continue;
      case 0x860389:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 860389: mov ecx, dword ptr [esi]
        R.edi = (0x23) | 0; // 86038b: mov edi, 0x23
        R.eax = ((R.ecx >>> 0)) | 0; // 860390: mov eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 860392: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 860393: idiv edi
        R.edx = (R.add((R.edx >>> 0), 0x14, 32)) | 0; // 860395: add edx, 0x14
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 860398: cmp ebx, edx
        if (!R.cL) { pc = 0x8603f0; continue; } // 86039a: jge 0x8603f0
        pc = 0x86039c; continue;
      case 0x86039c:
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 86039c: lea edx, [ecx + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 86039f: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8603a2: sub edx, ecx
        R.logic(R.m.u8(((R.edx + R.ebp + 0xb) | 0) >>> 0) & 0xf, 8); // 8603a4: test byte ptr [edx + ebp + 0xb], 0xf
        if (!R.zf) { pc = 0x8603f0; continue; } // 8603a9: jne 0x8603f0
        pc = 0x8603ab; continue;
      case 0x8603ab:
        R.eax = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 8603ab: movsx eax, byte ptr [esi + 0x57]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8603af: mov ecx, dword ptr [esp + 0x28]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8603b3: lea eax, [eax + eax*4]
        R.edx = (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 8603b6: movsx edx, word ptr [ecx + 0xb]
        R.ecx = (((R.edx + R.eax * 4) | 0)) | 0; // 8603ba: lea ecx, [edx + eax*4]
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 8603bd: movsx eax, byte ptr [esi + 0x59]
        R.eax = (R.add((R.eax >>> 0), 0xaa, 32)) | 0; // 8603c1: add eax, 0xaa
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 8603c6: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 8603c9: lea eax, [eax + edx*8]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8603cc: cmp ecx, eax
        if (!R.cL) { pc = 0x8603f0; continue; } // 8603ce: jge 0x8603f0
        pc = 0x8603d0; continue;
      case 0x8603d0:
        R.ecx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 8603d0: mov ecx, dword ptr [esp + 0x284]
        R.edx = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 8603d7: mov edx, dword ptr [esp + 0x27c]
        R.push(0x0); // 8603de: push 0
        R.push(0xb); // 8603e0: push 0xb
        R.push((R.ecx >>> 0)); // 8603e2: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 8603e3: mov ecx, dword ptr [esp + 0x3c]
        R.push(0x1); // 8603e7: push 1
        R.push((R.edx >>> 0)); // 8603e9: push edx
        R.push((R.esi >>> 0)); // 8603ea: push esi
        pc = 0x860523; continue; // 8603eb: jmp 0x860523
      case 0x8603f0:
        R.sub(R.m.u8(((R.esi + 0x59) | 0) >>> 0), 0x12, 8); // 8603f0: cmp byte ptr [esi + 0x59], 0x12
        if (!R.cLE) { pc = 0x860413; continue; } // 8603f4: jg 0x860413
        pc = 0x8603f6; continue;
      case 0x8603f6:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8603f6: mov eax, dword ptr [esp + 0x28]
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x1482, 16); // 8603fa: cmp word ptr [eax + 0xb], 0x1482
        if (!R.cL) { pc = 0x86043f; continue; } // 860400: jge 0x86043f
        pc = 0x860402; continue;
      case 0x860402:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 860402: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 860404: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 860407: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86040a: sub ecx, eax
        R.logic(R.m.u8(((R.ecx + R.ebp + 0xb) | 0) >>> 0) & 0xf, 8); // 86040c: test byte ptr [ecx + ebp + 0xb], 0xf
        if (!R.zf) { pc = 0x86043f; continue; } // 860411: jne 0x86043f
        pc = 0x860413; continue;
      case 0x860413:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 860413: mov edx, dword ptr [esp + 0x28]
        R.sub(R.m.u16(((R.edx + 0xd) | 0) >>> 0), 0xdac, 16); // 860417: cmp word ptr [edx + 0xd], 0xdac
        if (!R.cL) { pc = 0x86043f; continue; } // 86041d: jge 0x86043f
        pc = 0x86041f; continue;
      case 0x86041f:
        R.eax = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 86041f: mov eax, dword ptr [esp + 0x284]
        R.ecx = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 860426: mov ecx, dword ptr [esp + 0x27c]
        R.push(0x0); // 86042d: push 0
        R.push(0xb); // 86042f: push 0xb
        R.push((R.eax >>> 0)); // 860431: push eax
        R.push(0x1); // 860432: push 1
        R.push((R.ecx >>> 0)); // 860434: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 860435: mov ecx, dword ptr [esp + 0x44]
        R.push((R.esi >>> 0)); // 860439: push esi
        pc = 0x860523; continue; // 86043a: jmp 0x860523
      case 0x86043f:
        R.edx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 86043f: mov edx, dword ptr [esp + 0x284]
        R.eax = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 860446: mov eax, dword ptr [esp + 0x27c]
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 86044d: mov ecx, dword ptr [esp + 0x30]
        R.push(0x0); // 860451: push 0
        R.push(0xb); // 860453: push 0xb
        R.push((R.edx >>> 0)); // 860455: push edx
        R.push(0x0); // 860456: push 0
        R.push((R.eax >>> 0)); // 860458: push eax
        R.push((R.esi >>> 0)); // 860459: push esi
        pc = 0x860523; continue; // 86045a: jmp 0x860523
      case 0x86045f:
        R.edx = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 86045f: movsx edx, byte ptr [esi + 0x57]
        R.ecx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 860463: movsx ecx, byte ptr [esi + 0x59]
        R.eax = (0x64) | 0; // 860467: mov eax, 0x64
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 86046c: sub eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 86046e: sub eax, ecx
        R.edi = (((R.eax + R.eax * 2) | 0)) | 0; // 860470: lea edi, [eax + eax*2]
        R.eax = (((R.eax + R.edi * 8) | 0)) | 0; // 860473: lea eax, [eax + edi*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 860476: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 860479: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86047c: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86047f: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 860482: shl eax, 3
        if (!R.sf) { pc = 0x8604c1; continue; } // 860485: jns 0x8604c1
        pc = 0x860487; continue;
      case 0x860487:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 860487: mov al, byte ptr [esi + 0x5a]
        R.m.w8(((R.esp + 0x284) | 0) >>> 0, 0x1); // 86048a: mov byte ptr [esp + 0x284], 1
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 860492: cmp al, 5
        if (!R.cLE) { pc = 0x8604bd; continue; } // 860494: jg 0x8604bd
        pc = 0x860496; continue;
      case 0x860496:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 860496: mov ecx, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xd) | 0) >>> 0), 0x186a, 16); // 860499: cmp word ptr [ecx + 0xd], 0x186a
        if (!R.cLE) { pc = 0x8604bd; continue; } // 86049f: jg 0x8604bd
        pc = 0x8604a1; continue;
      case 0x8604a1:
        R.push(0x2); // 8604a1: push 2
        pc = 0x8604a3; continue;
      case 0x8604a3:
        R.push(0xb); // 8604a3: push 0xb
        R.push(0x1); // 8604a5: push 1
        R.push(0x0); // 8604a7: push 0
        R.push((R.ebx >>> 0)); // 8604a9: push ebx
        R.push((R.esi >>> 0)); // 8604aa: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8604ab: mov ecx, ebp
        R.call(0x864550, { n: 6, thisEcx: false, calleeClean: true, float: true }); // 8604ad: call 0x864550
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 8604b2: fstp dword ptr [esp + 0x24]
        R.m.w8(((R.esp + 0x3b) | 0) >>> 0, 0x1); // 8604b6: mov byte ptr [esp + 0x3b], 1
        pc = 0x86052c; continue; // 8604bb: jmp 0x86052c
      case 0x8604bd:
        R.push(0x1); // 8604bd: push 1
        pc = 0x8604a3; continue; // 8604bf: jmp 0x8604a3
      case 0x8604c1:
        R.eax = (0x50) | 0; // 8604c1: mov eax, 0x50
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8604c6: sub eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8604c8: sub eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 8604ca: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 8604cd: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8604d0: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8604d3: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8604d6: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8604d9: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 8604dc: shl eax, 3
        if (!R.sf) { pc = 0x8604f7; continue; } // 8604df: jns 0x8604f7
        pc = 0x8604e1; continue;
      case 0x8604e1:
        R.sub(R.m.u8(((R.esp + 0x284) | 0) >>> 0), 0x1, 8); // 8604e1: cmp byte ptr [esp + 0x284], 1
        if (R.zf) { pc = 0x8604f3; continue; } // 8604e9: je 0x8604f3
        pc = 0x8604eb; continue;
      case 0x8604eb:
        R.m.w8(((R.esp + 0x284) | 0) >>> 0, 0x2); // 8604eb: mov byte ptr [esp + 0x284], 2
        pc = 0x8604f3; continue;
      case 0x8604f3:
        R.push(0x2); // 8604f3: push 2
        pc = 0x860513; continue; // 8604f5: jmp 0x860513
      case 0x8604f7:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8604f7: mov edx, dword ptr [esp + 0x28]
        R.sub(R.m.u16(((R.edx + 0xb) | 0) >>> 0), 0x1a5e, 16); // 8604fb: cmp word ptr [edx + 0xb], 0x1a5e
        if (R.cLE) { pc = 0x860511; continue; } // 860501: jle 0x860511
        pc = 0x860503; continue;
      case 0x860503:
        R.eax = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 860503: mov eax, dword ptr [esp + 0x284]
        R.push(0x3); // 86050a: push 3
        R.push(0xb); // 86050c: push 0xb
        R.push((R.eax >>> 0)); // 86050e: push eax
        pc = 0x86051d; continue; // 86050f: jmp 0x86051d
      case 0x860511:
        R.push(0x0); // 860511: push 0
        pc = 0x860513; continue;
      case 0x860513:
        R.ecx = (R.m.u32(((R.esp + 0x288) | 0) >>> 0)) | 0; // 860513: mov ecx, dword ptr [esp + 0x288]
        R.push(0xb); // 86051a: push 0xb
        R.push((R.ecx >>> 0)); // 86051c: push ecx
        pc = 0x86051d; continue;
      case 0x86051d:
        R.push(0x0); // 86051d: push 0
        R.push((R.ebx >>> 0)); // 86051f: push ebx
        R.push((R.esi >>> 0)); // 860520: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 860521: mov ecx, ebp
        pc = 0x860523; continue;
      case 0x860523:
        R.call(0x864550, { n: 6, thisEcx: false, calleeClean: true, float: true }); // 860523: call 0x864550
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 860528: fstp dword ptr [esp + 0x24]
        pc = 0x86052c; continue;
      case 0x86052c:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 86052c: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 860530: test eax, eax
        if (R.zf) { pc = 0x86069d; continue; } // 860532: je 0x86069d
        pc = 0x860538; continue;
      case 0x860538:
        R.edx = ((R.eax >>> 0)) | 0; // 860538: mov edx, eax
        R.ecx = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 86053a: mov ecx, dword ptr [edx + 0xc]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 86053d: mov dword ptr [esp + 0x20], ecx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 860541: fild dword ptr [esp + 0x20]
        R.fcom(R.st[0], R.f32(((R.esp + 0x24) | 0))); R.fpop(); // 860545: fcomp dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860549: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 86054b: test ah, 1
        if (R.zf) { pc = 0x86069d; continue; } // 86054e: je 0x86069d
        pc = 0x860554; continue;
      case 0x860554:
        R.eax = (((R.ecx + 0x1f40) | 0)) | 0; // 860554: lea eax, [ecx + 0x1f40]
        R.ecx = (R.add((R.ecx >>> 0), (R.ecx >>> 0), 32)) | 0; // 86055a: add ecx, ecx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 86055c: cmp ecx, eax
        R.ebx = ((R.ecx >>> 0)) | 0; // 86055e: mov ebx, ecx
        if (!R.cLE) { pc = 0x860564; continue; } // 860560: jg 0x860564
        pc = 0x860562; continue;
      case 0x860562:
        R.ebx = ((R.eax >>> 0)) | 0; // 860562: mov ebx, eax
        pc = 0x860564; continue;
      case 0x860564:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 860564: mov eax, dword ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 860568: mov dword ptr [esp + 0x10], ebx
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0x1a5e, 16); // 86056c: cmp word ptr [eax + 0xd], 0x1a5e
        if (R.cLE) { pc = 0x860684; continue; } // 860572: jle 0x860684
        pc = 0x860578; continue;
      case 0x860578:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 860578: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 10000.0); R.fpop(); // 86057c: fcomp dword ptr [0x96d1b0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860582: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860584: test ah, 0x41
        if (!R.zf) { pc = 0x860684; continue; } // 860587: jne 0x860684
        pc = 0x86058d; continue;
      case 0x86058d:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 86058d: fild dword ptr [esp + 0x10]
        R.fcom(R.st[0], R.f32(((R.esp + 0x24) | 0))); R.fpop(); // 860591: fcomp dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860595: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 860597: test ah, 1
        if (R.zf) { pc = 0x860684; continue; } // 86059a: je 0x860684
        pc = 0x8605a0; continue;
      case 0x8605a0:
        R.ecx = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 8605a0: mov ecx, dword ptr [esp + 0x27c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8605a7: test ecx, ecx
        if (R.zf) { pc = 0x8605d5; continue; } // 8605a9: je 0x8605d5
        pc = 0x8605ab; continue;
      case 0x8605ab:
        R.eax = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 8605ab: mov eax, dword ptr [ecx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8605ae: test eax, eax
        if (R.zf) { pc = 0x8605d5; continue; } // 8605b0: je 0x8605d5
        pc = 0x8605b2; continue;
      case 0x8605b2:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8605b2: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 8605b4: mov edx, dword ptr [0x9cf2e4]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 8605ba: cmp eax, edx
        if (R.zf) { pc = 0x8605ce; continue; } // 8605bc: je 0x8605ce
        pc = 0x8605be; continue;
      case 0x8605be:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf488) | 0) >>> 0), 32); // 8605be: cmp eax, dword ptr [0x9cf488]
        if (R.zf) { pc = 0x8605ce; continue; } // 8605c4: je 0x8605ce
        pc = 0x8605c6; continue;
      case 0x8605c6:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf360) | 0) >>> 0), 32); // 8605c6: cmp eax, dword ptr [0x9cf360]
        if (!R.zf) { pc = 0x8605d5; continue; } // 8605cc: jne 0x8605d5
        pc = 0x8605ce; continue;
      case 0x8605ce:
        R.edi = (0x124f8) | 0; // 8605ce: mov edi, 0x124f8
        pc = 0x8605da; continue; // 8605d3: jmp 0x8605da
      case 0x8605d5:
        R.edi = (0xc350) | 0; // 8605d5: mov edi, 0xc350
        pc = 0x8605da; continue;
      case 0x8605da:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 8605da: mov eax, dword ptr [esp + 0x3c]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 8605de: mov dword ptr [esp + 0x20], edi
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8605e2: cmp eax, ecx
        if (!R.zf) { pc = 0x8605f3; continue; } // 8605e4: jne 0x8605f3
        pc = 0x8605e6; continue;
      case 0x8605e6:
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 8605e6: cmp ebx, edi
        if (!R.cL) { pc = 0x860669; continue; } // 8605e8: jge 0x860669
        pc = 0x8605ea; continue;
      case 0x8605ea:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 8605ea: mov dword ptr [esp + 0x10], edi
        pc = 0x860684; continue; // 8605ee: jmp 0x860684
      case 0x8605f3:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8605f3: test ecx, ecx
        if (R.zf) { pc = 0x860684; continue; } // 8605f5: je 0x860684
        pc = 0x8605fb; continue;
      case 0x8605fb:
        R.eax = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 8605fb: mov eax, dword ptr [ecx + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8605fe: test eax, eax
        if (R.zf) { pc = 0x860625; continue; } // 860600: je 0x860625
        pc = 0x860602; continue;
      case 0x860602:
        R.edx = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 860602: movsx edx, word ptr [eax + 0x69]
        R.eax = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 860606: movsx eax, word ptr [ecx + 0x80]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 86060d: imul edx, eax
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 860610: mov dword ptr [esp + 0x40], edx
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 860614: fild dword ptr [esp + 0x40]
        R.st[0] = R.st[0] * 0.05; // 860618: fmul qword ptr [0x967888]
        R.ftol(); // 86061e: call 0x945640
        pc = 0x860659; continue; // 860623: jmp 0x860659
      case 0x860625:
        R.eax = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 860625: mov eax, dword ptr [ecx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 860628: test eax, eax
        if (R.zf) { pc = 0x860652; continue; } // 86062a: je 0x860652
        pc = 0x86062c; continue;
      case 0x86062c:
        R.edx = (((R.m.u8(((R.eax + 0x85) | 0) >>> 0)) << 24 >> 24)) | 0; // 86062c: movsx edx, byte ptr [eax + 0x85]
        R.eax = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 860633: movsx eax, word ptr [ecx + 0x80]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 86063a: imul edx, eax
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 86063d: mov dword ptr [esp + 0x40], edx
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 860641: fild dword ptr [esp + 0x40]
        R.st[0] = R.st[0] * 0.05; // 860645: fmul qword ptr [0x967888]
        R.ftol(); // 86064b: call 0x945640
        pc = 0x860659; continue; // 860650: jmp 0x860659
      case 0x860652:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 860652: mov ax, word ptr [ecx + 0x80]
        pc = 0x860659; continue;
      case 0x860659:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1676, 16); // 860659: cmp ax, 0x1676
        if (R.cLE) { pc = 0x860684; continue; } // 86065d: jle 0x860684
        pc = 0x86065f; continue;
      case 0x86065f:
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 86065f: cmp ebx, edi
        if (!R.cL) { pc = 0x860669; continue; } // 860661: jge 0x860669
        pc = 0x860663; continue;
      case 0x860663:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 860663: mov dword ptr [esp + 0x10], edi
        pc = 0x860684; continue; // 860667: jmp 0x860684
      case 0x860669:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 860669: fild dword ptr [esp + 0x20]
        R.st[0] = R.f32(((R.esp + 0x24) | 0)) - R.st[0]; // 86066d: fsubr dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.25; // 860671: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x20) | 0) >>> 0); // 860677: fiadd dword ptr [esp + 0x20]
        R.ftol(); // 86067b: call 0x945640
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 860680: mov dword ptr [esp + 0x10], eax
        pc = 0x860684; continue;
      case 0x860684:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 860684: fild dword ptr [esp + 0x10]
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 860688: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 86068c: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86068e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860690: test ah, 0x41
        if (!R.zf) { pc = 0x86069b; continue; } // 860693: jne 0x86069b
        pc = 0x860695; continue;
      case 0x860695:
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 860695: fstp dword ptr [esp + 0x24]
        pc = 0x86069d; continue; // 860699: jmp 0x86069d
      case 0x86069b:
        R.fpop(); // 86069b: fstp st(0)
        pc = 0x86069d; continue;
      case 0x86069d:
        R.ecx = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 86069d: mov ecx, dword ptr [esp + 0x27c]
        R.push((R.ecx >>> 0)); // 8606a4: push ecx
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8606a5: mov ecx, dword ptr [0xae2a38]
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8606ab: call 0x5a0590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8606b0: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8606b2: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 8606b6: mov dword ptr [esp + 0x20], 0
        if (R.zf) { pc = 0x8606c7; continue; } // 8606be: je 0x8606c7
        pc = 0x8606c0; continue;
      case 0x8606c0:
        R.edx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 8606c0: mov edx, dword ptr [eax + 0x10]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 8606c3: mov dword ptr [esp + 0x20], edx
        pc = 0x8606c7; continue;
      case 0x8606c7:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 8606c7: movsx cx, byte ptr [esi + 0x59]
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 8606cc: movsx ax, byte ptr [esi + 0x57]
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8606d1: mov edi, dword ptr [esp + 0x28]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8606d5: sub eax, ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8606d7: mov dx, word ptr [edi + 0xd]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 8606db: lea ecx, [eax + eax*2]
        R.ebx = (((R.edx + R.ecx * 8) | 0)) | 0; // 8606de: lea ebx, [edx + ecx*8]
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 8606e1: movsx cx, byte ptr [esi + 0x5a]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 8606e6: add ebx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x284) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8606e8: mov al, byte ptr [esp + 0x284]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 8606ef: lea ecx, [ecx + ecx*4]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8606f2: cmp al, 1
        R.ebp = (((R.ebx + R.ecx * 2) | 0)) | 0; // 8606f4: lea ebp, [ebx + ecx*2]
        if (!R.zf) { pc = 0x860712; continue; } // 8606f7: jne 0x860712
        pc = 0x8606f9; continue;
      case 0x8606f9:
        R.sub(R.m.u8(((R.esp + 0x16) | 0) >>> 0), 0x12, 8); // 8606f9: cmp byte ptr [esp + 0x16], 0x12
        if (R.cLE) { pc = 0x860712; continue; } // 8606fe: jle 0x860712
        pc = 0x860700; continue;
      case 0x860700:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 860700: mov ecx, dword ptr [esp + 0x2c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 860704: test ecx, ecx
        if (R.zf) { pc = 0x860712; continue; } // 860706: je 0x860712
        pc = 0x860708; continue;
      case 0x860708:
        R.sub(R.m.u8(((R.ecx + 0x3d) | 0) >>> 0), 0x32, 8); // 860708: cmp byte ptr [ecx + 0x3d], 0x32
        if (!R.cLE) { pc = 0x8607b3; continue; } // 86070c: jg 0x8607b3
        pc = 0x860712; continue;
      case 0x860712:
        R.ebx = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 860712: mov ebx, dword ptr [esp + 0x27c]
        R.sub(((R.edx >>> 0) & 0xffff), 0x109a, 16); // 860719: cmp dx, 0x109a
        if (R.cLE) { pc = 0x860743; continue; } // 86071e: jle 0x860743
        pc = 0x860720; continue;
      case 0x860720:
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x80) | 0) >>> 0), 16); // 860720: cmp bp, word ptr [ebx + 0x80]
        if (!R.cLE) { pc = 0x86073f; continue; } // 860727: jg 0x86073f
        pc = 0x860729; continue;
      case 0x860729:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1a5e, 16); // 860729: cmp bp, 0x1a5e
        if (R.cLE) { pc = 0x860743; continue; } // 86072e: jle 0x860743
        pc = 0x860730; continue;
      case 0x860730:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 860730: mov cl, byte ptr [esi + 0x22]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 860733: test cl, cl
        if (R.zf) { pc = 0x860743; continue; } // 860735: je 0x860743
        pc = 0x860737; continue;
      case 0x860737:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 860737: cmp al, 3
        if (!R.cL) { pc = 0x860743; continue; } // 860739: jge 0x860743
        pc = 0x86073b; continue;
      case 0x86073b:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 86073b: test al, al
        if (R.zf) { pc = 0x860743; continue; } // 86073d: je 0x860743
        pc = 0x86073f; continue;
      case 0x86073f:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 86073f: cmp al, 7
        if (!R.zf) { pc = 0x8607ba; continue; } // 860741: jne 0x8607ba
        pc = 0x860743; continue;
      case 0x860743:
        R.sub(R.m.u32(((R.esp + 0x3c) | 0) >>> 0), (R.ebx >>> 0), 32); // 860743: cmp dword ptr [esp + 0x3c], ebx
        if (!R.zf) { pc = 0x8609ce; continue; } // 860747: jne 0x8609ce
        pc = 0x86074d; continue;
      case 0x86074d:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 86074d: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 860751: test eax, eax
        if (R.zf) { pc = 0x8609ce; continue; } // 860753: je 0x8609ce
        pc = 0x860759; continue;
      case 0x860759:
        R.edx = ((R.eax >>> 0)) | 0; // 860759: mov edx, eax
        R.sub(R.m.u8(((R.edx + 0x3d) | 0) >>> 0), 0x32, 8); // 86075b: cmp byte ptr [edx + 0x3d], 0x32
        if (R.cLE) { pc = 0x8609ce; continue; } // 86075f: jle 0x8609ce
        pc = 0x860765; continue;
      case 0x860765:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 860765: mov ecx, dword ptr [0xae1050]
        R.eax = ((R.edx >>> 0)) | 0; // 86076b: mov eax, edx
        R.push((R.eax >>> 0)); // 86076d: push eax
        R.push((R.esi >>> 0)); // 86076e: push esi
        R.call(0x4ca470, { n: 2, thisEcx: false, calleeClean: true }); // 86076f: call 0x4ca470
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 860774: cmp al, 1
        if (!R.zf) { pc = 0x8609ce; continue; } // 860776: jne 0x8609ce
        pc = 0x86077c; continue;
      case 0x86077c:
        R.sub(R.m.u8(((R.esi + 0x59) | 0) >>> 0), 0xf, 8); // 86077c: cmp byte ptr [esi + 0x59], 0xf
        if (!R.cL) { pc = 0x8609ce; continue; } // 860780: jge 0x8609ce
        pc = 0x860786; continue;
      case 0x860786:
        R.sub(R.m.u8(((R.esi + 0x57) | 0) >>> 0), 0xa, 8); // 860786: cmp byte ptr [esi + 0x57], 0xa
        if (R.cLE) { pc = 0x8609ce; continue; } // 86078a: jle 0x8609ce
        pc = 0x860790; continue;
      case 0x860790:
        R.sub(R.m.u8(((R.esi + 0x5a) | 0) >>> 0), 0xa, 8); // 860790: cmp byte ptr [esi + 0x5a], 0xa
        if (R.cLE) { pc = 0x8609ce; continue; } // 860794: jle 0x8609ce
        pc = 0x86079a; continue;
      case 0x86079a:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1a5e, 16); // 86079a: cmp bp, 0x1a5e
        if (R.cLE) { pc = 0x8609ce; continue; } // 86079f: jle 0x8609ce
        pc = 0x8607a5; continue;
      case 0x8607a5:
        R.sub(R.m.u16(((R.edi + 0xd) | 0) >>> 0), 0x109a, 16); // 8607a5: cmp word ptr [edi + 0xd], 0x109a
        if (R.cLE) { pc = 0x8609ce; continue; } // 8607ab: jle 0x8609ce
        pc = 0x8607b1; continue;
      case 0x8607b1:
        pc = 0x8607ba; continue; // 8607b1: jmp 0x8607ba
      case 0x8607b3:
        R.ebx = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 8607b3: mov ebx, dword ptr [esp + 0x27c]
        pc = 0x8607ba; continue;
      case 0x8607ba:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8607ba: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8607be: test eax, eax
        if (R.zf) { pc = 0x860804; continue; } // 8607c0: je 0x860804
        pc = 0x8607c2; continue;
      case 0x8607c2:
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 8607c2: mov ecx, dword ptr [0xae2c94]
        R.edx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 8607c8: mov edx, dword ptr [0xae2c90]
        R.push((R.ecx >>> 0)); // 8607ce: push ecx
        R.push((R.edx >>> 0)); // 8607cf: push edx
        R.ecx = (((R.eax + 0x2d) | 0)) | 0; // 8607d0: lea ecx, [eax + 0x2d]
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 8607d3: call 0x54cdb0
        R.ecx = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 8607d8: movsx ecx, byte ptr [esi + 0x5a]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 8607dc: lea ecx, [ecx + ecx*4]
        R.edx = (((R.ecx + R.ecx + 0x20d) | 0)) | 0; // 8607df: lea edx, [ecx + ecx + 0x20d]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 8607e6: cmp eax, edx
        if (!R.cLE) { pc = 0x8609ce; continue; } // 8607e8: jg 0x8609ce
        pc = 0x8607ee; continue;
      case 0x8607ee:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8607ee: mov eax, dword ptr [esp + 0x2c]
        R.sub(R.m.u8(((R.eax + 0x3f) | 0) >>> 0), 0x2, 8); // 8607f2: cmp byte ptr [eax + 0x3f], 2
        if (!R.cL) { pc = 0x860804; continue; } // 8607f6: jge 0x860804
        pc = 0x8607f8; continue;
      case 0x8607f8:
        R.sub(R.m.u16(((R.edi + 0xd) | 0) >>> 0), 0x1676, 16); // 8607f8: cmp word ptr [edi + 0xd], 0x1676
        if (R.cL) { pc = 0x8609ce; continue; } // 8607fe: jl 0x8609ce
        pc = 0x860804; continue;
      case 0x860804:
        R.push((R.ebx >>> 0)); // 860804: push ebx
        R.call(0x549e50, { n: 1, thisEcx: false, calleeClean: false }); // 860805: call 0x549e50
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 86080a: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 86080d: test al, al
        if (R.zf) { pc = 0x8609ce; continue; } // 86080f: je 0x8609ce
        pc = 0x860815; continue;
      case 0x860815:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 860815: mov al, byte ptr [esp + 0x16]
        R.sub(((R.eax >>> 0) & 0xff), 0x12, 8); // 860819: cmp al, 0x12
        if (R.cLE) { pc = 0x8609ce; continue; } // 86081b: jle 0x8609ce
        pc = 0x860821; continue;
      case 0x860821:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 860821: cmp al, 0x20
        if (!R.cL) { pc = 0x8609ce; continue; } // 860823: jge 0x8609ce
        pc = 0x860829; continue;
      case 0x860829:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 860829: mov edi, dword ptr [esp + 0x20]
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1c52, 16); // 86082d: cmp bp, 0x1c52
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 860832: mov dword ptr [esp + 0x10], edi
        if (R.cLE) { pc = 0x86089e; continue; } // 860836: jle 0x86089e
        pc = 0x860838; continue;
      case 0x860838:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 860838: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86083b: test eax, eax
        if (R.zf) { pc = 0x86089e; continue; } // 86083d: je 0x86089e
        pc = 0x86083f; continue;
      case 0x86083f:
        R.sub(R.m.u8(((R.eax + 0xf) | 0) >>> 0), 0x14, 8); // 86083f: cmp byte ptr [eax + 0xf], 0x14
        if (R.zf) { pc = 0x86089e; continue; } // 860843: je 0x86089e
        pc = 0x860845; continue;
      case 0x860845:
        R.sub(R.m.u8(((R.esi + 0x59) | 0) >>> 0), 0x14, 8); // 860845: cmp byte ptr [esi + 0x59], 0x14
        if (R.zf) { pc = 0x86089e; continue; } // 860849: je 0x86089e
        pc = 0x86084b; continue;
      case 0x86084b:
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86084b: movsx ecx, bp
        R.edx = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 86084e: mov edx, dword ptr [ebx + 0x53]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 860851: mov dword ptr [esp + 0x40], ecx
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 860855: fild dword ptr [esp + 0x40]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 860859: mov eax, dword ptr [edx]
        R.ecx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 86085b: mov ecx, dword ptr [0x9cf2e4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 860861: cmp eax, ecx
        R.st[0] = R.st[0] * 0.0001; // 860863: fmul qword ptr [0x96a5c0]
        if (!R.zf) { pc = 0x860873; continue; } // 860869: jne 0x860873
        pc = 0x86086b; continue;
      case 0x86086b:
        R.st[0] = R.st[0] * 85000.0; // 86086b: fmul dword ptr [0x96feb0]
        pc = 0x860889; continue; // 860871: jmp 0x860889
      case 0x860873:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf488) | 0) >>> 0), 32); // 860873: cmp eax, dword ptr [0x9cf488]
        if (R.zf) { pc = 0x860883; continue; } // 860879: je 0x860883
        pc = 0x86087b; continue;
      case 0x86087b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf360) | 0) >>> 0), 32); // 86087b: cmp eax, dword ptr [0x9cf360]
        if (!R.zf) { pc = 0x86089c; continue; } // 860881: jne 0x86089c
        pc = 0x860883; continue;
      case 0x860883:
        R.st[0] = R.st[0] * 105000.0; // 860883: fmul dword ptr [0x96feac]
        pc = 0x860889; continue;
      case 0x860889:
        R.ftol(); // 860889: call 0x945640
        R.sub(R.m.u32(((R.esp + 0x20) | 0) >>> 0), (R.eax >>> 0), 32); // 86088e: cmp dword ptr [esp + 0x20], eax
        if (!R.cL) { pc = 0x86089e; continue; } // 860892: jge 0x86089e
        pc = 0x860894; continue;
      case 0x860894:
        R.edi = ((R.eax >>> 0)) | 0; // 860894: mov edi, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 860896: mov dword ptr [esp + 0x10], edi
        pc = 0x86089e; continue; // 86089a: jmp 0x86089e
      case 0x86089c:
        R.fpop(); // 86089c: fstp st(0)
        pc = 0x86089e; continue;
      case 0x86089e:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 86089e: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8608a1: test eax, eax
        if (R.zf) { pc = 0x8608bb; continue; } // 8608a3: je 0x8608bb
        pc = 0x8608a5; continue;
      case 0x8608a5:
        R.sub(R.m.u8(((R.eax + 0xf) | 0) >>> 0), 0x14, 8); // 8608a5: cmp byte ptr [eax + 0xf], 0x14
        if (!R.zf) { pc = 0x8608bb; continue; } // 8608a9: jne 0x8608bb
        pc = 0x8608ab; continue;
      case 0x8608ab:
        R.sub((R.edi >>> 0), 0xea60, 32); // 8608ab: cmp edi, 0xea60
        if (R.cLE) { pc = 0x8608bb; continue; } // 8608b1: jle 0x8608bb
        pc = 0x8608b3; continue;
      case 0x8608b3:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0xea60); // 8608b3: mov dword ptr [esp + 0x10], 0xea60
        pc = 0x8608bb; continue;
      case 0x8608bb:
        R.ecx = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 8608bb: movsx ecx, byte ptr [esi + 0x57]
        R.eax = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 8608bf: movsx eax, byte ptr [esi + 0x5b]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8608c3: mov dl, byte ptr [esi + 0x59]
        R.edi = ((R.ecx >>> 0)) | 0; // 8608c6: mov edi, ecx
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8608c8: sub edi, eax
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8608ca: movsx eax, dl
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8608cd: sub edi, eax
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 8608cf: add edi, 4
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edi >>> 0)); // 8608d2: mov dword ptr [esp + 0x40], edi
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 8608d6: fild dword ptr [esp + 0x40]
        R.st[0] = R.st[0] * 0.0075; // 8608da: fmul qword ptr [0x96a738]
        R.fcom(R.st[0], -0.25); // 8608e0: fcom qword ptr [0x96d218]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8608e6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8608e8: test ah, 1
        if (R.zf) { pc = 0x8608f7; continue; } // 8608eb: je 0x8608f7
        pc = 0x8608ed; continue;
      case 0x8608ed:
        R.fpop(); // 8608ed: fstp st(0)
        R.fpush(-0.25); // 8608ef: fld dword ptr [0x96fea8]
        pc = 0x86090c; continue; // 8608f5: jmp 0x86090c
      case 0x8608f7:
        R.fcom(R.st[0], 0.15); // 8608f7: fcom qword ptr [0x968f20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8608fd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8608ff: test ah, 0x41
        if (!R.zf) { pc = 0x86090c; continue; } // 860902: jne 0x86090c
        pc = 0x860904; continue;
      case 0x860904:
        R.fpop(); // 860904: fstp st(0)
        R.fpush(0.15000000596046448); // 860906: fld dword ptr [0x96fea4]
        pc = 0x86090c; continue;
      case 0x86090c:
        R.sub(R.m.u8(((R.esp + 0x16) | 0) >>> 0), 0x1d, 8); // 86090c: cmp byte ptr [esp + 0x16], 0x1d
        if (R.cLE) { pc = 0x86092a; continue; } // 860911: jle 0x86092a
        pc = 0x860913; continue;
      case 0x860913:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1482, 16); // 860913: cmp bp, 0x1482
        if (!R.cL) { pc = 0x860922; continue; } // 860918: jge 0x860922
        pc = 0x86091a; continue;
      case 0x86091a:
        R.st[0] = R.st[0] - 0.1; // 86091a: fsub qword ptr [0x967880]
        pc = 0x86093d; continue; // 860920: jmp 0x86093d
      case 0x860922:
        R.sub(R.m.u8(((R.esi + 0x5a) | 0) >>> 0), 0xf, 8); // 860922: cmp byte ptr [esi + 0x5a], 0xf
        if (!R.cL) { pc = 0x86093d; continue; } // 860926: jge 0x86093d
        pc = 0x860928; continue;
      case 0x860928:
        pc = 0x860937; continue; // 860928: jmp 0x860937
      case 0x86092a:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x109a, 16); // 86092a: cmp bp, 0x109a
        if (!R.cL) { pc = 0x86093d; continue; } // 86092f: jge 0x86093d
        pc = 0x860931; continue;
      case 0x860931:
        R.sub(R.m.u8(((R.esi + 0x5a) | 0) >>> 0), 0xf, 8); // 860931: cmp byte ptr [esi + 0x5a], 0xf
        if (!R.cL) { pc = 0x86093d; continue; } // 860935: jge 0x86093d
        pc = 0x860937; continue;
      case 0x860937:
        R.st[0] = R.st[0] - 0.05; // 860937: fsub qword ptr [0x967888]
        pc = 0x86093d; continue;
      case 0x86093d:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 86093d: mov eax, dword ptr [esp + 0x28]
        R.edi = (((R.ecx + R.ecx * 2) | 0)) | 0; // 860941: lea edi, [ecx + ecx*2]
        R.eax = (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 860944: movsx eax, word ptr [eax + 0xb]
        R.ecx = (((R.ecx + R.edi * 8) | 0)) | 0; // 860948: lea ecx, [ecx + edi*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 86094b: add eax, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86094d: mov cx, word ptr [ebx + 0x80]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.sub(((R.ecx >>> 0) & 0xffff), 0x4e2, 16)) & 0xffff) << 0)) | 0; // 860954: sub cx, 0x4e2
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 860959: movsx ecx, cx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 86095c: cmp eax, ecx
        if (!R.cL) { pc = 0x860966; continue; } // 86095e: jge 0x860966
        pc = 0x860960; continue;
      case 0x860960:
        R.st[0] = R.st[0] - 0.05; // 860960: fsub qword ptr [0x967888]
        pc = 0x860966; continue;
      case 0x860966:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 860966: mov eax, dword ptr [esp + 0x28]
        R.sub(R.m.u8(((R.eax + 0xf) | 0) >>> 0), 0x14, 8); // 86096a: cmp byte ptr [eax + 0xf], 0x14
        if (!R.zf) { pc = 0x860978; continue; } // 86096e: jne 0x860978
        pc = 0x860970; continue;
      case 0x860970:
        R.st[0] = R.st[0] + 0.45; // 860970: fadd qword ptr [0x96a6a8]
        pc = 0x8609b5; continue; // 860976: jmp 0x8609b5
      case 0x860978:
        R.sub(R.m.u8(((R.eax + 0x11) | 0) >>> 0), 0x14, 8); // 860978: cmp byte ptr [eax + 0x11], 0x14
        if (!R.zf) { pc = 0x860986; continue; } // 86097c: jne 0x860986
        pc = 0x86097e; continue;
      case 0x86097e:
        R.st[0] = R.st[0] + 0.7; // 86097e: fadd qword ptr [0x968e40]
        pc = 0x8609b5; continue; // 860984: jmp 0x8609b5
      case 0x860986:
        R.sub(R.m.u8(((R.eax + 0x15) | 0) >>> 0), 0x14, 8); // 860986: cmp byte ptr [eax + 0x15], 0x14
        if (!R.zf) { pc = 0x8609a0; continue; } // 86098a: jne 0x8609a0
        pc = 0x86098c; continue;
      case 0x86098c:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1c52, 16); // 86098c: cmp bp, 0x1c52
        if (R.cLE) { pc = 0x8609af; continue; } // 860991: jle 0x8609af
        pc = 0x860993; continue;
      case 0x860993:
        R.sub(((R.edx >>> 0) & 0xff), 0x6, 8); // 860993: cmp dl, 6
        if (!R.cL) { pc = 0x8609a0; continue; } // 860996: jge 0x8609a0
        pc = 0x860998; continue;
      case 0x860998:
        R.st[0] = R.st[0] + 1.0; // 860998: fadd qword ptr [0x967890]
        pc = 0x8609b5; continue; // 86099e: jmp 0x8609b5
      case 0x8609a0:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1c52, 16); // 8609a0: cmp bp, 0x1c52
        if (R.cLE) { pc = 0x8609af; continue; } // 8609a5: jle 0x8609af
        pc = 0x8609a7; continue;
      case 0x8609a7:
        R.st[0] = R.st[0] + 0.95; // 8609a7: fadd qword ptr [0x9689d0]
        pc = 0x8609b5; continue; // 8609ad: jmp 0x8609b5
      case 0x8609af:
        R.st[0] = R.st[0] + 0.9; // 8609af: fadd qword ptr [0x9689d8]
        pc = 0x8609b5; continue;
      case 0x8609b5:
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x10) | 0) >>> 0); // 8609b5: fimul dword ptr [esp + 0x10]
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 8609b9: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 8609bd: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8609bf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8609c1: test ah, 1
        if (R.zf) { pc = 0x8609cc; continue; } // 8609c4: je 0x8609cc
        pc = 0x8609c6; continue;
      case 0x8609c6:
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 8609c6: fstp dword ptr [esp + 0x24]
        pc = 0x8609ce; continue; // 8609ca: jmp 0x8609ce
      case 0x8609cc:
        R.fpop(); // 8609cc: fstp st(0)
        pc = 0x8609ce; continue;
      case 0x8609ce:
        R.edx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 8609ce: mov edx, dword ptr [0xde1f54]
        R.eax = (R.m.u32(((R.esp + 0x28c) | 0) >>> 0)) | 0; // 8609d4: mov eax, dword ptr [esp + 0x28c]
        R.push((R.eax >>> 0)); // 8609db: push eax
        R.ecx = (R.m.u32(((R.edx + 0x856) | 0) >>> 0)) | 0; // 8609dc: mov ecx, dword ptr [edx + 0x856]
        R.edx = (R.m.u32(((R.esp + 0x288) | 0) >>> 0)) | 0; // 8609e2: mov edx, dword ptr [esp + 0x288]
        R.push((R.edx >>> 0)); // 8609e9: push edx
        R.push(0x0); // 8609ea: push 0
        R.push(0x0); // 8609ec: push 0
        R.push((R.ebx >>> 0)); // 8609ee: push ebx
        R.push((R.esi >>> 0)); // 8609ef: push esi
        R.call(0x846920, { n: 6, thisEcx: true, calleeClean: true, float: true }); // 8609f0: call 0x846920
        R.eax = (R.m.u32(((R.esp + 0x290) | 0) >>> 0)) | 0; // 8609f5: mov eax, dword ptr [esp + 0x290]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8609fc: test eax, eax
        if (R.zf) { pc = 0x860a02; continue; } // 8609fe: je 0x860a02
        pc = 0x860a00; continue;
      case 0x860a00:
        R.m.wf32(((R.eax) | 0) >>> 0, R.st[0]); // 860a00: fst dword ptr [eax]
        pc = 0x860a02; continue;
      case 0x860a02:
        R.fpush(R.st[0]); // 860a02: fld st(0)
        R.fcom(R.st[0], 0.1); R.fpop(); // 860a04: fcomp qword ptr [0x967880]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860a0a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 860a0c: test ah, 1
        if (R.zf) { pc = 0x860a19; continue; } // 860a0f: je 0x860a19
        pc = 0x860a11; continue;
      case 0x860a11:
        R.fpush(0.1); // 860a11: fld qword ptr [0x967880]
        pc = 0x860a1b; continue; // 860a17: jmp 0x860a1b
      case 0x860a19:
        R.fpush(R.st[0]); // 860a19: fld st(0)
        pc = 0x860a1b; continue;
      case 0x860a1b:
        R.st[0] = 3.5 / R.st[0]; // 860a1b: fdivr qword ptr [0x968e38]
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 860a21: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 860a25: test eax, eax
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 860a27: fstp dword ptr [esp + 0x10]
        if (R.zf) { pc = 0x860b37; continue; } // 860a2b: je 0x860b37
        pc = 0x860a31; continue;
      case 0x860a31:
        R.ebx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 860a31: mov ebx, dword ptr [esp + 0x54]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 860a35: test bl, 2
        if (R.zf) { pc = 0x860a5e; continue; } // 860a38: je 0x860a5e
        pc = 0x860a3a; continue;
      case 0x860a3a:
        R.fpop(); // 860a3a: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860a3c: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 1.25); R.fpop(); // 860a40: fcomp qword ptr [0x968928]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860a46: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860a48: test ah, 0x41
        if (!R.zf) { pc = 0x860b56; continue; } // 860a4b: jne 0x860b56
        pc = 0x860a51; continue;
      case 0x860a51:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x3fa00000); // 860a51: mov dword ptr [esp + 0x10], 0x3fa00000
        pc = 0x860b56; continue; // 860a59: jmp 0x860b56
      case 0x860a5e:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 860a5e: test ebx, ebx
        if (R.zf) { pc = 0x860b7f; continue; } // 860a60: je 0x860b7f
        pc = 0x860a66; continue;
      case 0x860a66:
        R.fcom(R.st[0], 1.75); R.fpop(); // 860a66: fcomp qword ptr [0x968f98]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860a6c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 860a6e: test ah, 1
        if (R.zf) { pc = 0x860b56; continue; } // 860a71: je 0x860b56
        pc = 0x860a77; continue;
      case 0x860a77:
        R.sub(R.m.u8(((R.esi + 0x5a) | 0) >>> 0), 0x6, 8); // 860a77: cmp byte ptr [esi + 0x5a], 6
        if (!R.cLE) { pc = 0x860b1c; continue; } // 860a7b: jg 0x860b1c
        pc = 0x860a81; continue;
      case 0x860a81:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x17, 8); // 860a81: cmp byte ptr [esi + 0x18], 0x17
        if (!R.cLE) { pc = 0x860b1c; continue; } // 860a85: jg 0x860b1c
        pc = 0x860a8b; continue;
      case 0x860a8b:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 860a8b: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 860a91: push 0
        R.push((R.esi >>> 0)); // 860a93: push esi
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 860a94: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 860a99: test eax, eax
        if (!R.zf) { pc = 0x860b1c; continue; } // 860a9b: jne 0x860b1c
        pc = 0x860a9d; continue;
      case 0x860a9d:
        R.ebp = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 860a9d: mov ebp, dword ptr [esp + 0x27c]
        R.push((R.ebp >>> 0)); // 860aa4: push ebp
        R.push((R.esi >>> 0)); // 860aa5: push esi
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 860aa6: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 860aab: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 860aae: test eax, eax
        if (!R.zf) { pc = 0x860b08; continue; } // 860ab0: jne 0x860b08
        pc = 0x860ab2; continue;
      case 0x860ab2:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 860ab2: mov eax, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 860ab5: mov ax, word ptr [eax + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), 0xcb1, 16); // 860ab9: cmp ax, 0xcb1
        if (!R.cLE) { pc = 0x860b08; continue; } // 860abd: jg 0x860b08
        pc = 0x860abf; continue;
      case 0x860abf:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 860abf: mov cx, word ptr [ebp + 0x80]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), 0xfa, 16)) & 0xffff) << 0)) | 0; // 860ac6: add cx, 0xfa
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 860acb: cmp ax, cx
        if (!R.cLE) { pc = 0x860b08; continue; } // 860ace: jg 0x860b08
        pc = 0x860ad0; continue;
      case 0x860ad0:
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 860ad0: mov edx, dword ptr [0xae2c94]
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 860ad6: mov edi, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 860ada: mov eax, dword ptr [0xae2c90]
        R.push((R.edx >>> 0)); // 860adf: push edx
        R.push((R.eax >>> 0)); // 860ae0: push eax
        R.ecx = (((R.edi + 0x2d) | 0)) | 0; // 860ae1: lea ecx, [edi + 0x2d]
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 860ae4: call 0x54cdb0
        R.ecx = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 860ae9: movsx ecx, byte ptr [esi + 0x5a]
        R.edx = (0xc8) | 0; // 860aed: mov edx, 0xc8
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 860af2: sub edx, ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 860af4: cmp eax, edx
        if (R.cLE) { pc = 0x860b61; continue; } // 860af6: jle 0x860b61
        pc = 0x860af8; continue;
      case 0x860af8:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 860af8: fld dword ptr [esp + 0x24]
        R.st[0] = R.st[0] + 5000.0; // 860afc: fadd dword ptr [0x968db0]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 860b02: fstp dword ptr [esp + 0x24]
        pc = 0x860b61; continue; // 860b06: jmp 0x860b61
      case 0x860b08:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 860b08: fld dword ptr [esp + 0x24]
        R.st[0] = R.st[0] + 5000.0; // 860b0c: fadd dword ptr [0x968db0]
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 860b12: mov edi, dword ptr [esp + 0x2c]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 860b16: fstp dword ptr [esp + 0x24]
        pc = 0x860b61; continue; // 860b1a: jmp 0x860b61
      case 0x860b1c:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 860b1c: fld dword ptr [esp + 0x24]
        R.st[0] = R.st[0] + 5000.0; // 860b20: fadd dword ptr [0x968db0]
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 860b26: mov edi, dword ptr [esp + 0x2c]
        R.ebp = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 860b2a: mov ebp, dword ptr [esp + 0x27c]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 860b31: fstp dword ptr [esp + 0x24]
        pc = 0x860b61; continue; // 860b35: jmp 0x860b61
      case 0x860b37:
        R.fcom(R.st[0], 1.75); R.fpop(); // 860b37: fcomp qword ptr [0x968f98]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860b3d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 860b3f: test ah, 1
        if (R.zf) { pc = 0x860b52; continue; } // 860b42: je 0x860b52
        pc = 0x860b44; continue;
      case 0x860b44:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 860b44: fld dword ptr [esp + 0x24]
        R.st[0] = R.st[0] + 5000.0; // 860b48: fadd dword ptr [0x968db0]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 860b4e: fstp dword ptr [esp + 0x24]
        pc = 0x860b52; continue;
      case 0x860b52:
        R.ebx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 860b52: mov ebx, dword ptr [esp + 0x54]
        pc = 0x860b56; continue;
      case 0x860b56:
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 860b56: mov edi, dword ptr [esp + 0x2c]
        R.ebp = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 860b5a: mov ebp, dword ptr [esp + 0x27c]
        pc = 0x860b61; continue;
      case 0x860b61:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860b61: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 0.9); R.fpop(); // 860b65: fcomp qword ptr [0x9689d8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860b6b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 860b6d: test ah, 1
        if (R.zf) { pc = 0x860b83; continue; } // 860b70: je 0x860b83
        pc = 0x860b72; continue;
      case 0x860b72:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x3f666666); // 860b72: mov dword ptr [esp + 0x10], 0x3f666666
        pc = 0x860e2f; continue; // 860b7a: jmp 0x860e2f
      case 0x860b7f:
        R.fpop(); // 860b7f: fstp st(0)
        pc = 0x860b56; continue; // 860b81: jmp 0x860b56
      case 0x860b83:
        R.sub(R.m.u32(((R.esp + 0x3c) | 0) >>> 0), (R.ebp >>> 0), 32); // 860b83: cmp dword ptr [esp + 0x3c], ebp
        if (!R.zf) { pc = 0x860e2f; continue; } // 860b87: jne 0x860e2f
        pc = 0x860b8d; continue;
      case 0x860b8d:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 860b8d: test edi, edi
        if (R.zf) { pc = 0x860e16; continue; } // 860b8f: je 0x860e16
        pc = 0x860b95; continue;
      case 0x860b95:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 860b95: test ebx, ebx
        if (R.zf) { pc = 0x860c48; continue; } // 860b97: je 0x860c48
        pc = 0x860b9d; continue;
      case 0x860b9d:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 860b9d: test bl, 2
        if (!R.zf) { pc = 0x860bba; continue; } // 860ba0: jne 0x860bba
        pc = 0x860ba2; continue;
      case 0x860ba2:
        R.sub(R.m.u8(((R.esp + 0x16) | 0) >>> 0), 0x15, 8); // 860ba2: cmp byte ptr [esp + 0x16], 0x15
        if (!R.cL) { pc = 0x860bdc; continue; } // 860ba7: jge 0x860bdc
        pc = 0x860ba9; continue;
      case 0x860ba9:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 860ba9: mov eax, dword ptr [esp + 0x28]
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x109a, 16); // 860bad: cmp word ptr [eax + 0xb], 0x109a
        if (!R.cL) { pc = 0x860bdc; continue; } // 860bb3: jge 0x860bdc
        pc = 0x860bb5; continue;
      case 0x860bb5:
        R.sub((R.ebx >>> 0), 0x10, 32); // 860bb5: cmp ebx, 0x10
        if (!R.zf) { pc = 0x860bdc; continue; } // 860bb8: jne 0x860bdc
        pc = 0x860bba; continue;
      case 0x860bba:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860bba: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 1.2); R.fpop(); // 860bbe: fcomp qword ptr [0x968978]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860bc4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860bc6: test ah, 0x41
        if (!R.zf) { pc = 0x860e2f; continue; } // 860bc9: jne 0x860e2f
        pc = 0x860bcf; continue;
      case 0x860bcf:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x3f99999a); // 860bcf: mov dword ptr [esp + 0x10], 0x3f99999a
        pc = 0x860e2f; continue; // 860bd7: jmp 0x860e2f
      case 0x860bdc:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 860bdc: test bl, 1
        if (R.zf) { pc = 0x860c03; continue; } // 860bdf: je 0x860c03
        pc = 0x860be1; continue;
      case 0x860be1:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860be1: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 1.75); R.fpop(); // 860be5: fcomp qword ptr [0x968f98]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860beb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860bed: test ah, 0x41
        if (!R.zf) { pc = 0x860e2f; continue; } // 860bf0: jne 0x860e2f
        pc = 0x860bf6; continue;
      case 0x860bf6:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x3fe00000); // 860bf6: mov dword ptr [esp + 0x10], 0x3fe00000
        pc = 0x860e2f; continue; // 860bfe: jmp 0x860e2f
      case 0x860c03:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860c03: fld dword ptr [esp + 0x10]
        R.logic(((R.ebx >>> 8) & 0xff) & 0x84, 8); // 860c07: test bh, 0x84
        if (R.zf) { pc = 0x860c2a; continue; } // 860c0a: je 0x860c2a
        pc = 0x860c0c; continue;
      case 0x860c0c:
        R.fcom(R.st[0], 1.5); R.fpop(); // 860c0c: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860c12: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860c14: test ah, 0x41
        if (!R.zf) { pc = 0x860e2f; continue; } // 860c17: jne 0x860e2f
        pc = 0x860c1d; continue;
      case 0x860c1d:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x3fc00000); // 860c1d: mov dword ptr [esp + 0x10], 0x3fc00000
        pc = 0x860e2f; continue; // 860c25: jmp 0x860e2f
      case 0x860c2a:
        R.fcom(R.st[0], 4.0); R.fpop(); // 860c2a: fcomp qword ptr [0x968938]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860c30: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860c32: test ah, 0x41
        if (!R.zf) { pc = 0x860e2f; continue; } // 860c35: jne 0x860e2f
        pc = 0x860c3b; continue;
      case 0x860c3b:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x40800000); // 860c3b: mov dword ptr [esp + 0x10], 0x40800000
        pc = 0x860e2f; continue; // 860c43: jmp 0x860e2f
      case 0x860c48:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 860c48: mov eax, dword ptr [esi]
        R.ecx = (0x5) | 0; // 860c4a: mov ecx, 5
        R.edx = R.eax < 0 ? -1 : 0; // 860c4f: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 860c50: idiv ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 860c52: mov al, byte ptr [esi + 0x59]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 860c55: add dl, 0xa
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 860c58: cmp al, dl
        if (R.cLE) { pc = 0x860c76; continue; } // 860c5a: jle 0x860c76
        pc = 0x860c5c; continue;
      case 0x860c5c:
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 860c5c: mov edx, dword ptr [0xae2c94]
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 860c62: mov eax, dword ptr [0xae2c90]
        R.push((R.edx >>> 0)); // 860c67: push edx
        R.push((R.eax >>> 0)); // 860c68: push eax
        R.ecx = (((R.edi + 0x2d) | 0)) | 0; // 860c69: lea ecx, [edi + 0x2d]
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 860c6c: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x1e, 32); // 860c71: cmp eax, 0x1e
        if (R.cL) { pc = 0x860cc8; continue; } // 860c74: jl 0x860cc8
        pc = 0x860c76; continue;
      case 0x860c76:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 860c76: mov al, byte ptr [esp + 0x16]
        R.sub(((R.eax >>> 0) & 0xff), 0x13, 8); // 860c7a: cmp al, 0x13
        if (R.cL) { pc = 0x860d39; continue; } // 860c7c: jl 0x860d39
        pc = 0x860c82; continue;
      case 0x860c82:
        R.sub(((R.eax >>> 0) & 0xff), 0x22, 8); // 860c82: cmp al, 0x22
        if (!R.cLE) { pc = 0x860d39; continue; } // 860c84: jg 0x860d39
        pc = 0x860c8a; continue;
      case 0x860c8a:
        R.sub(((R.eax >>> 0) & 0xff), 0x15, 8); // 860c8a: cmp al, 0x15
        if (R.cL) { pc = 0x860cea; continue; } // 860c8c: jl 0x860cea
        pc = 0x860c8e; continue;
      case 0x860c8e:
        R.sub(((R.eax >>> 0) & 0xff), 0x1f, 8); // 860c8e: cmp al, 0x1f
        if (!R.cLE) { pc = 0x860cea; continue; } // 860c90: jg 0x860cea
        pc = 0x860c92; continue;
      case 0x860c92:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 860c92: mov eax, dword ptr [esi]
        R.ecx = (0x5) | 0; // 860c94: mov ecx, 5
        R.edx = R.eax < 0 ? -1 : 0; // 860c99: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 860c9a: idiv ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 860c9c: mov al, byte ptr [esi + 0x59]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 860c9f: add dl, 0xa
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 860ca2: cmp al, dl
        if (R.cLE) { pc = 0x860d56; continue; } // 860ca4: jle 0x860d56
        pc = 0x860caa; continue;
      case 0x860caa:
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 860caa: mov edx, dword ptr [0xae2c94]
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 860cb0: mov eax, dword ptr [0xae2c90]
        R.push((R.edx >>> 0)); // 860cb5: push edx
        R.push((R.eax >>> 0)); // 860cb6: push eax
        R.ecx = (((R.edi + 0x2d) | 0)) | 0; // 860cb7: lea ecx, [edi + 0x2d]
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 860cba: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x1e, 32); // 860cbf: cmp eax, 0x1e
        if (!R.cL) { pc = 0x860d56; continue; } // 860cc2: jge 0x860d56
        pc = 0x860cc8; continue;
      case 0x860cc8:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860cc8: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 1.25); R.fpop(); // 860ccc: fcomp qword ptr [0x968928]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860cd2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860cd4: test ah, 0x41
        if (!R.zf) { pc = 0x860da5; continue; } // 860cd7: jne 0x860da5
        pc = 0x860cdd; continue;
      case 0x860cdd:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x3fa00000); // 860cdd: mov dword ptr [esp + 0x10], 0x3fa00000
        pc = 0x860da5; continue; // 860ce5: jmp 0x860da5
      case 0x860cea:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 860cea: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 860cf0: push edi
        R.push((R.esi >>> 0)); // 860cf1: push esi
        R.call(0x4ca470, { n: 2, thisEcx: false, calleeClean: true }); // 860cf2: call 0x4ca470
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 860cf7: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 860cfa: dec eax
        R.sub((R.eax >>> 0), 0x4, 32); // 860cfb: cmp eax, 4
        if (!R.cBE) { pc = 0x860d26; continue; } // 860cfe: ja 0x860d26
        pc = 0x860d00; continue;
      case 0x860d00:
        pc = [0x860d56, 0x860d07, 0x860d71, 0x860d71, 0x860d71][R.eax >>> 0]; continue; // 860d00: jmp dword ptr [eax*4 + 0x86269c]
      case 0x860d07:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860d07: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 1.5); R.fpop(); // 860d0b: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860d11: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860d13: test ah, 0x41
        if (!R.zf) { pc = 0x860da5; continue; } // 860d16: jne 0x860da5
        pc = 0x860d1c; continue;
      case 0x860d1c:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x3fc00000); // 860d1c: mov dword ptr [esp + 0x10], 0x3fc00000
        pc = 0x860da5; continue; // 860d24: jmp 0x860da5
      case 0x860d26:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860d26: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 1.15); R.fpop(); // 860d2a: fcomp qword ptr [0x968980]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860d30: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860d32: test ah, 0x41
        if (!R.zf) { pc = 0x860da5; continue; } // 860d35: jne 0x860da5
        pc = 0x860d37; continue;
      case 0x860d37:
        pc = 0x860d9d; continue; // 860d37: jmp 0x860d9d
      case 0x860d39:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 860d39: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 860d3f: push edi
        R.push((R.esi >>> 0)); // 860d40: push esi
        R.call(0x4ca470, { n: 2, thisEcx: false, calleeClean: true }); // 860d41: call 0x4ca470
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 860d46: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 860d49: dec eax
        R.sub((R.eax >>> 0), 0x4, 32); // 860d4a: cmp eax, 4
        if (!R.cBE) { pc = 0x860d8c; continue; } // 860d4d: ja 0x860d8c
        pc = 0x860d4f; continue;
      case 0x860d4f:
        pc = [0x860d56, 0x860d71, 0x860cc8, 0x860cc8, 0x860cc8][R.eax >>> 0]; continue; // 860d4f: jmp dword ptr [eax*4 + 0x8626b0]
      case 0x860d56:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860d56: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 2.0); R.fpop(); // 860d5a: fcomp qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860d60: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860d62: test ah, 0x41
        if (!R.zf) { pc = 0x860da5; continue; } // 860d65: jne 0x860da5
        pc = 0x860d67; continue;
      case 0x860d67:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x40000000); // 860d67: mov dword ptr [esp + 0x10], 0x40000000
        pc = 0x860da5; continue; // 860d6f: jmp 0x860da5
      case 0x860d71:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860d71: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 1.35); R.fpop(); // 860d75: fcomp qword ptr [0x969588]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860d7b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860d7d: test ah, 0x41
        if (!R.zf) { pc = 0x860da5; continue; } // 860d80: jne 0x860da5
        pc = 0x860d82; continue;
      case 0x860d82:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x3faccccd); // 860d82: mov dword ptr [esp + 0x10], 0x3faccccd
        pc = 0x860da5; continue; // 860d8a: jmp 0x860da5
      case 0x860d8c:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860d8c: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 1.15); R.fpop(); // 860d90: fcomp qword ptr [0x968980]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860d96: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860d98: test ah, 0x41
        if (!R.zf) { pc = 0x860da5; continue; } // 860d9b: jne 0x860da5
        pc = 0x860d9d; continue;
      case 0x860d9d:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x3f933333); // 860d9d: mov dword ptr [esp + 0x10], 0x3f933333
        pc = 0x860da5; continue;
      case 0x860da5:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860da5: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 1.1); R.fpop(); // 860da9: fcomp qword ptr [0x9689c0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860daf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860db1: test ah, 0x41
        if (!R.zf) { pc = 0x860e2f; continue; } // 860db4: jne 0x860e2f
        pc = 0x860db6; continue;
      case 0x860db6:
        R.sub(R.m.u8(((R.esp + 0x16) | 0) >>> 0), 0x14, 8); // 860db6: cmp byte ptr [esp + 0x16], 0x14
        if (!R.cL) { pc = 0x860e2f; continue; } // 860dbb: jge 0x860e2f
        pc = 0x860dbd; continue;
      case 0x860dbd:
        R.ecx = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 860dbd: movsx ecx, byte ptr [esi + 0x5a]
        R.eax = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 860dc1: movsx eax, byte ptr [esi + 0x57]
        R.edx = (0x7d) | 0; // 860dc5: mov edx, 0x7d
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 860dca: sub edx, ecx
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 860dcc: sub edx, eax
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 860dce: mov eax, dword ptr [esp + 0x28]
        R.ecx = (((R.m.u16(((R.eax + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 860dd2: movsx ecx, word ptr [eax + 5]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 860dd6: cmp ecx, edx
        if (!R.cL) { pc = 0x860e2f; continue; } // 860dd8: jge 0x860e2f
        pc = 0x860dda; continue;
      case 0x860dda:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x109a, 16); // 860dda: cmp word ptr [eax + 0xb], 0x109a
        if (!R.cL) { pc = 0x860e2f; continue; } // 860de0: jge 0x860e2f
        pc = 0x860de2; continue;
      case 0x860de2:
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 860de2: mov edx, dword ptr [0xae2c94]
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 860de8: mov eax, dword ptr [0xae2c90]
        R.push((R.edx >>> 0)); // 860ded: push edx
        R.push((R.eax >>> 0)); // 860dee: push eax
        R.ecx = (((R.edi + 0x2d) | 0)) | 0; // 860def: lea ecx, [edi + 0x2d]
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 860df2: call 0x54cdb0
        R.ecx = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 860df7: movsx ecx, byte ptr [esi + 0x5a]
        R.edx = (0x78) | 0; // 860dfb: mov edx, 0x78
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 860e00: sub edx, ecx
        R.ecx = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 860e02: movsx ecx, byte ptr [esi + 0x57]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 860e06: sub edx, ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 860e08: cmp eax, edx
        if (!R.cL) { pc = 0x860e2f; continue; } // 860e0a: jge 0x860e2f
        pc = 0x860e0c; continue;
      case 0x860e0c:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x3f8ccccd); // 860e0c: mov dword ptr [esp + 0x10], 0x3f8ccccd
        pc = 0x860e2f; continue; // 860e14: jmp 0x860e2f
      case 0x860e16:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860e16: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 3.0); R.fpop(); // 860e1a: fcomp qword ptr [0x968930]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860e20: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860e22: test ah, 0x41
        if (!R.zf) { pc = 0x860e2f; continue; } // 860e25: jne 0x860e2f
        pc = 0x860e27; continue;
      case 0x860e27:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x40400000); // 860e27: mov dword ptr [esp + 0x10], 0x40400000
        pc = 0x860e2f; continue;
      case 0x860e2f:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860e2f: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x24) | 0)); // 860e33: fmul dword ptr [esp + 0x24]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 860e37: test edi, edi
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 860e39: fstp dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 860e3d: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 860e41: mov dword ptr [esp + 0x24], edx
        if (R.zf) { pc = 0x860ed8; continue; } // 860e45: je 0x860ed8
        pc = 0x860e4b; continue;
      case 0x860e4b:
        R.sub((R.edi >>> 0), R.m.u32(((R.esp + 0x30) | 0) >>> 0), 32); // 860e4b: cmp edi, dword ptr [esp + 0x30]
        if (R.zf) { pc = 0x860ed8; continue; } // 860e4f: je 0x860ed8
        pc = 0x860e55; continue;
      case 0x860e55:
        R.fpush(R.m.s32(((R.edi + 0xc) | 0) >>> 0)); // 860e55: fild dword ptr [edi + 0xc]
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 860e58: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860e5c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860e5e: test ah, 0x41
        if (!R.zf) { pc = 0x860ed6; continue; } // 860e61: jne 0x860ed6
        pc = 0x860e63; continue;
      case 0x860e63:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 860e63: mov eax, dword ptr [esp + 0x3c]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 860e67: mov cx, word ptr [ebp + 0x80]
        R.fpush(1.0); // 860e6e: fld dword ptr [0x968e70]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 860e74: mov ax, word ptr [eax + 0x80]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 860e7b: cmp cx, ax
        if (!R.cL) { pc = 0x860ebd; continue; } // 860e7e: jge 0x860ebd
        pc = 0x860e80; continue;
      case 0x860e80:
        R.sub(((R.eax >>> 0) & 0xffff), 0x64, 16); // 860e80: cmp ax, 0x64
        R.fpop(); // 860e84: fstp st(0)
        if (R.cLE) { pc = 0x860e91; continue; } // 860e86: jle 0x860e91
        pc = 0x860e88; continue;
      case 0x860e88:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 860e88: movsx edx, ax
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 860e8b: mov dword ptr [esp + 0x40], edx
        pc = 0x860e99; continue; // 860e8f: jmp 0x860e99
      case 0x860e91:
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x64); // 860e91: mov dword ptr [esp + 0x40], 0x64
        pc = 0x860e99; continue;
      case 0x860e99:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 860e99: movsx eax, cx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 860e9c: mov dword ptr [esp + 0x4c], eax
        R.fpush(R.m.s32(((R.esp + 0x4c) | 0) >>> 0)); // 860ea0: fild dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x40) | 0) >>> 0); // 860ea4: fidiv dword ptr [esp + 0x40]
        R.fcom(R.st[0], 0.5); // 860ea8: fcom qword ptr [0x968968]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860eae: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860eb0: test ah, 0x41
        if (R.zf) { pc = 0x860ebd; continue; } // 860eb3: je 0x860ebd
        pc = 0x860eb5; continue;
      case 0x860eb5:
        R.fpop(); // 860eb5: fstp st(0)
        R.fpush(0.5); // 860eb7: fld qword ptr [0x968968]
        pc = 0x860ebd; continue;
      case 0x860ebd:
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 860ebd: fxch st(1)
        R.st[0] = R.st[0] * R.st[1]; // 860ebf: fmul st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 860ec1: fxch st(1)
        R.fpop(); // 860ec3: fstp st(0)
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 860ec5: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860ec9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860ecb: test ah, 0x41
        if (!R.zf) { pc = 0x860ed6; continue; } // 860ece: jne 0x860ed6
        pc = 0x860ed0; continue;
      case 0x860ed0:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 860ed0: fstp dword ptr [esp + 0x10]
        pc = 0x860ed8; continue; // 860ed4: jmp 0x860ed8
      case 0x860ed6:
        R.fpop(); // 860ed6: fstp st(0)
        pc = 0x860ed8; continue;
      case 0x860ed8:
        R.logic((R.ebx >>> 0) & 0x1000000, 32); // 860ed8: test ebx, 0x1000000
        if (R.zf) { pc = 0x860f10; continue; } // 860ede: je 0x860f10
        pc = 0x860ee0; continue;
      case 0x860ee0:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860ee0: fld dword ptr [esp + 0x10]
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 860ee4: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.95; // 860ee8: fmul qword ptr [0x9689d0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 860eee: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860ef0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860ef2: test ah, 0x41
        if (!R.zf) { pc = 0x860f10; continue; } // 860ef5: jne 0x860f10
        pc = 0x860ef7; continue;
      case 0x860ef7:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 860ef7: mov ecx, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 860efb: mov edx, dword ptr [ecx + 0x10]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 860efe: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 860f02: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.949999988079071; // 860f06: fmul dword ptr [0x96b014]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 860f0c: fstp dword ptr [esp + 0x10]
        pc = 0x860f10; continue;
      case 0x860f10:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860f10: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 200000.0); R.fpop(); // 860f14: fcomp dword ptr [0x96fea0]
        R.fpush(250000.0); // 860f1a: fld dword ptr [0x96fe9c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860f20: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860f22: test ah, 0x41
        if (R.zf) { pc = 0x860f72; continue; } // 860f25: je 0x860f72
        pc = 0x860f27; continue;
      case 0x860f27:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 860f27: mov cl, byte ptr [esp + 0x16]
        R.sub(((R.ecx >>> 0) & 0xff), 0x22, 8); // 860f2b: cmp cl, 0x22
        if (R.cLE) { pc = 0x860f41; continue; } // 860f2e: jle 0x860f41
        pc = 0x860f30; continue;
      case 0x860f30:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860f30: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 35000.0); R.fpop(); // 860f34: fcomp dword ptr [0x96fe98]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860f3a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860f3c: test ah, 0x41
        if (R.zf) { pc = 0x860f72; continue; } // 860f3f: je 0x860f72
        pc = 0x860f41; continue;
      case 0x860f41:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1f, 8); // 860f41: cmp cl, 0x1f
        if (R.cLE) { pc = 0x860f57; continue; } // 860f44: jle 0x860f57
        pc = 0x860f46; continue;
      case 0x860f46:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860f46: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 75000.0); R.fpop(); // 860f4a: fcomp dword ptr [0x96fe94]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860f50: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860f52: test ah, 0x41
        if (R.zf) { pc = 0x860f72; continue; } // 860f55: je 0x860f72
        pc = 0x860f57; continue;
      case 0x860f57:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 860f57: mov eax, dword ptr [esp + 0x28]
        R.sub(R.m.u8(((R.eax + 0xf) | 0) >>> 0), 0x14, 8); // 860f5b: cmp byte ptr [eax + 0xf], 0x14
        if (!R.zf) { pc = 0x860f76; continue; } // 860f5f: jne 0x860f76
        pc = 0x860f61; continue;
      case 0x860f61:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860f61: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 105000.0); R.fpop(); // 860f65: fcomp dword ptr [0x96feac]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860f6b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860f6d: test ah, 0x41
        if (!R.zf) { pc = 0x860f76; continue; } // 860f70: jne 0x860f76
        pc = 0x860f72; continue;
      case 0x860f72:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 860f72: fst dword ptr [esp + 0x10]
        pc = 0x860f76; continue;
      case 0x860f76:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x284) | 0) >>> 0)) & 0xff) << 0)) | 0; // 860f76: mov al, byte ptr [esp + 0x284]
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 860f7d: cmp al, 7
        if (!R.zf) { pc = 0x860f9f; continue; } // 860f7f: jne 0x860f9f
        pc = 0x860f81; continue;
      case 0x860f81:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860f81: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 5000.0); R.fpop(); // 860f85: fcomp dword ptr [0x968db0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860f8b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860f8d: test ah, 0x41
        if (!R.zf) { pc = 0x8610f5; continue; } // 860f90: jne 0x8610f5
        pc = 0x860f96; continue;
      case 0x860f96:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 860f96: fstp dword ptr [esp + 0x10]
        pc = 0x86149a; continue; // 860f9a: jmp 0x86149a
      case 0x860f9f:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 860f9f: cmp al, 6
        if (!R.zf) { pc = 0x860fc1; continue; } // 860fa1: jne 0x860fc1
        pc = 0x860fa3; continue;
      case 0x860fa3:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860fa3: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 8250.0); R.fpop(); // 860fa7: fcomp dword ptr [0x96d4e4]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860fad: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860faf: test ah, 0x41
        if (!R.zf) { pc = 0x8610f5; continue; } // 860fb2: jne 0x8610f5
        pc = 0x860fb8; continue;
      case 0x860fb8:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 860fb8: fstp dword ptr [esp + 0x10]
        pc = 0x86149a; continue; // 860fbc: jmp 0x86149a
      case 0x860fc1:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 860fc1: cmp al, 5
        if (!R.zf) { pc = 0x860fe3; continue; } // 860fc3: jne 0x860fe3
        pc = 0x860fc5; continue;
      case 0x860fc5:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860fc5: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 17500.0); R.fpop(); // 860fc9: fcomp dword ptr [0x96fe90]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860fcf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860fd1: test ah, 0x41
        if (!R.zf) { pc = 0x8610f5; continue; } // 860fd4: jne 0x8610f5
        pc = 0x860fda; continue;
      case 0x860fda:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 860fda: fstp dword ptr [esp + 0x10]
        pc = 0x86149a; continue; // 860fde: jmp 0x86149a
      case 0x860fe3:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 860fe3: cmp al, 4
        if (!R.zf) { pc = 0x861005; continue; } // 860fe5: jne 0x861005
        pc = 0x860fe7; continue;
      case 0x860fe7:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 860fe7: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 35000.0); R.fpop(); // 860feb: fcomp dword ptr [0x96fe98]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 860ff1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 860ff3: test ah, 0x41
        if (!R.zf) { pc = 0x8610f5; continue; } // 860ff6: jne 0x8610f5
        pc = 0x860ffc; continue;
      case 0x860ffc:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 860ffc: fstp dword ptr [esp + 0x10]
        pc = 0x86149a; continue; // 861000: jmp 0x86149a
      case 0x861005:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 861005: cmp al, 3
        if (!R.zf) { pc = 0x8610cb; continue; } // 861007: jne 0x8610cb
        pc = 0x86100d; continue;
      case 0x86100d:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 86100d: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 57500.0); R.fpop(); // 861011: fcomp dword ptr [0x96fe8c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 861017: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 861019: test ah, 0x41
        if (!R.zf) { pc = 0x8610f5; continue; } // 86101c: jne 0x8610f5
        pc = 0x861022; continue;
      case 0x861022:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 861022: mov ecx, dword ptr [esp + 0x28]
        R.sub(R.m.u16(((R.ecx + 0xd) | 0) >>> 0), 0x1a5e, 16); // 861026: cmp word ptr [ecx + 0xd], 0x1a5e
        if (!R.cL) { pc = 0x8610f5; continue; } // 86102c: jge 0x8610f5
        pc = 0x861032; continue;
      case 0x861032:
        R.push(0x0); // 861032: push 0
        R.push(0x0); // 861034: push 0
        R.push(0x1); // 861036: push 1
        R.push(0x0); // 861038: push 0
        R.push((R.ebp >>> 0)); // 86103a: push ebp
        R.fpop(); // 86103b: fstp st(0)
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 86103d: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 861042: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 861045: test eax, eax
        if (!R.zf) { pc = 0x861492; continue; } // 861047: jne 0x861492
        pc = 0x86104d; continue;
      case 0x86104d:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 86104d: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 861050: test eax, eax
        if (R.zf) { pc = 0x861492; continue; } // 861052: je 0x861492
        pc = 0x861058; continue;
      case 0x861058:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 861058: mov cx, word ptr [eax + 0xb]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x186a, 16); // 86105c: cmp cx, 0x186a
        if (R.cLE) { pc = 0x861492; continue; } // 861061: jle 0x861492
        pc = 0x861067; continue;
      case 0x861067:
        R.sub(R.m.u8(((R.eax + 0x15) | 0) >>> 0), 0x14, 8); // 861067: cmp byte ptr [eax + 0x15], 0x14
        if (R.zf) { pc = 0x8610aa; continue; } // 86106b: je 0x8610aa
        pc = 0x86106d; continue;
      case 0x86106d:
        R.sub(R.m.u8(((R.eax + 0x14) | 0) >>> 0), 0x14, 8); // 86106d: cmp byte ptr [eax + 0x14], 0x14
        if (R.zf) { pc = 0x8610aa; continue; } // 861071: je 0x8610aa
        pc = 0x861073; continue;
      case 0x861073:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 861073: fld dword ptr [esp + 0x10]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1c52, 16); // 861077: cmp cx, 0x1c52
        if (R.cLE) { pc = 0x861094; continue; } // 86107c: jle 0x861094
        pc = 0x86107e; continue;
      case 0x86107e:
        R.fcom(R.st[0], 105000.0); R.fpop(); // 86107e: fcomp dword ptr [0x96feac]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 861084: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 861086: test ah, 0x41
        if (!R.zf) { pc = 0x86149a; continue; } // 861089: jne 0x86149a
        pc = 0x86108f; continue;
      case 0x86108f:
        pc = 0x861492; continue; // 86108f: jmp 0x861492
      case 0x861094:
        R.fcom(R.st[0], 85000.0); R.fpop(); // 861094: fcomp dword ptr [0x96feb0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86109a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 86109c: test ah, 0x41
        if (!R.zf) { pc = 0x86149a; continue; } // 86109f: jne 0x86149a
        pc = 0x8610a5; continue;
      case 0x8610a5:
        pc = 0x861492; continue; // 8610a5: jmp 0x861492
      case 0x8610aa:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 8610aa: fld dword ptr [esp + 0x10]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1c52, 16); // 8610ae: cmp cx, 0x1c52
        if (R.cLE) { pc = 0x86107e; continue; } // 8610b3: jle 0x86107e
        pc = 0x8610b5; continue;
      case 0x8610b5:
        R.fcom(R.st[0], 125000.0); R.fpop(); // 8610b5: fcomp dword ptr [0x96fe88]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8610bb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8610bd: test ah, 0x41
        if (!R.zf) { pc = 0x86149a; continue; } // 8610c0: jne 0x86149a
        pc = 0x8610c6; continue;
      case 0x8610c6:
        pc = 0x861492; continue; // 8610c6: jmp 0x861492
      case 0x8610cb:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8610cb: cmp al, 2
        if (!R.zf) { pc = 0x8610f5; continue; } // 8610cd: jne 0x8610f5
        pc = 0x8610cf; continue;
      case 0x8610cf:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 8610cf: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 125000.0); R.fpop(); // 8610d3: fcomp dword ptr [0x96fe88]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8610d9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8610db: test ah, 0x41
        if (!R.zf) { pc = 0x8610f5; continue; } // 8610de: jne 0x8610f5
        pc = 0x8610e0; continue;
      case 0x8610e0:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8610e0: mov edx, dword ptr [esp + 0x28]
        R.sub(R.m.u16(((R.edx + 0xd) | 0) >>> 0), 0x1c52, 16); // 8610e4: cmp word ptr [edx + 0xd], 0x1c52
        if (!R.cL) { pc = 0x8610f5; continue; } // 8610ea: jge 0x8610f5
        pc = 0x8610ec; continue;
      case 0x8610ec:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 8610ec: fstp dword ptr [esp + 0x10]
        pc = 0x86149a; continue; // 8610f0: jmp 0x86149a
      case 0x8610f5:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 8610f5: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 8610f9: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8610fb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8610fd: test ah, 0x41
        if (!R.zf) { pc = 0x86110b; continue; } // 861100: jne 0x86110b
        pc = 0x861102; continue;
      case 0x861102:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 861102: fstp dword ptr [esp + 0x10]
        pc = 0x86149a; continue; // 861106: jmp 0x86149a
      case 0x86110b:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 86110b: test edi, edi
        R.fpop(); // 86110d: fstp st(0)
        if (R.zf) { pc = 0x86149a; continue; } // 86110f: je 0x86149a
        pc = 0x861115; continue;
      case 0x861115:
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 861115: mov ecx, dword ptr [edi + 0xc]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 861118: mov dword ptr [esp + 0x20], ecx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 86111c: fild dword ptr [esp + 0x20]
        R.fcom(R.st[0], R.f32(((R.esp + 0x24) | 0))); R.fpop(); // 861120: fcomp dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 861124: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 861126: test ah, 0x41
        if (!R.zf) { pc = 0x86149a; continue; } // 861129: jne 0x86149a
        pc = 0x86112f; continue;
      case 0x86112f:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86112f: test ecx, ecx
        if (R.zf) { pc = 0x86149a; continue; } // 861131: je 0x86149a
        pc = 0x861137; continue;
      case 0x861137:
        R.sub(R.m.u32(((R.esp + 0x3c) | 0) >>> 0), (R.ebp >>> 0), 32); // 861137: cmp dword ptr [esp + 0x3c], ebp
        if (R.zf) { pc = 0x86149a; continue; } // 86113b: je 0x86149a
        pc = 0x861141; continue;
      case 0x861141:
        R.eax = (R.m.u32(((R.edi + 0x45) | 0) >>> 0)) | 0; // 861141: mov eax, dword ptr [edi + 0x45]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x0); // 861144: mov dword ptr [esp + 0x4c], 0
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 86114c: test ah, 1
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, 0x0); // 86114f: mov dword ptr [esp + 0x50], 0
        if (R.zf) { pc = 0x861169; continue; } // 861157: je 0x861169
        pc = 0x861159; continue;
      case 0x861159:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x0); // 861159: mov dword ptr [esp + 0x4c], 0
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, 0x40240000); // 861161: mov dword ptr [esp + 0x50], 0x40240000
        pc = 0x861169; continue;
      case 0x861169:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 861169: mov eax, dword ptr [esp + 0x3c]
        R.push((R.eax >>> 0)); // 86116d: push eax
        R.push((R.esi >>> 0)); // 86116e: push esi
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 86116f: call 0x544520
        R.fpush(R.f64(((R.esp + 0x54) | 0))); // 861174: fld qword ptr [esp + 0x54]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 861178: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86117b: test eax, eax
        if (R.zf) { pc = 0x861189; continue; } // 86117d: je 0x861189
        pc = 0x86117f; continue;
      case 0x86117f:
        R.st[0] = R.st[0] + 10.0; // 86117f: fadd qword ptr [0x9688b0]
        R.m.wf64(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); // 861185: fst qword ptr [esp + 0x4c]
        pc = 0x861189; continue;
      case 0x861189:
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 861189: mov eax, dword ptr [edi + 0xc]
        R.sub((R.eax >>> 0), 0x9c40, 32); // 86118c: cmp eax, 0x9c40
        if (R.cLE) { pc = 0x8611ac; continue; } // 861191: jle 0x8611ac
        pc = 0x861193; continue;
      case 0x861193:
        R.eax = (R.add((R.eax >>> 0), 0xffff63c0, 32)) | 0; // 861193: add eax, 0xffff63c0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 861198: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 86119c: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.00025; // 8611a0: fmul qword ptr [0x96a680]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 8611a6: faddp st(1)
        R.m.wf64(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); // 8611a8: fst qword ptr [esp + 0x4c]
        pc = 0x8611ac; continue;
      case 0x8611ac:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8611ac: mov al, byte ptr [esp + 0x16]
        R.sub(((R.eax >>> 0) & 0xff), 0x21, 8); // 8611b0: cmp al, 0x21
        if (R.cLE) { pc = 0x8611ce; continue; } // 8611b2: jle 0x8611ce
        pc = 0x8611b4; continue;
      case 0x8611b4:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8611b4: movsx ecx, al
        R.edx = (0x26) | 0; // 8611b7: mov edx, 0x26
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8611bc: sub edx, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 8611be: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8611c2: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] + R.st[0]; // 8611c6: fadd st(0), st(0)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 8611c8: faddp st(1)
        R.m.wf64(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); // 8611ca: fst qword ptr [esp + 0x4c]
        pc = 0x8611ce; continue;
      case 0x8611ce:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8611ce: mov al, byte ptr [edi + 0x3d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8611d1: test al, al
        if (!R.cL) { pc = 0x8611ec; continue; } // 8611d3: jge 0x8611ec
        pc = 0x8611d5; continue;
      case 0x8611d5:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8611d5: movsx eax, al
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8611d8: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8611dc: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.2; // 8611e0: fmul qword ptr [0x968918]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 8611e6: fsubp st(1)
        R.m.wf64(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); // 8611e8: fst qword ptr [esp + 0x4c]
        pc = 0x8611ec; continue;
      case 0x8611ec:
        R.eax = (R.m.u32(((R.edi + 0x45) | 0) >>> 0)) | 0; // 8611ec: mov eax, dword ptr [edi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8611ef: test eax, eax
        if (R.zf) { pc = 0x86120b; continue; } // 8611f1: je 0x86120b
        pc = 0x8611f3; continue;
      case 0x8611f3:
        R.ecx = (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 8611f3: movsx ecx, byte ptr [edi + 0x44]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 8611f7: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8611fb: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.2; // 8611ff: fmul qword ptr [0x968918]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 861205: fsubp st(1)
        R.m.wf64(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); // 861207: fst qword ptr [esp + 0x4c]
        pc = 0x86120b; continue;
      case 0x86120b:
        R.fpush(0.0); // 86120b: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 861211: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 861213: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 861215: test ah, 0x41
        if (!R.zf) { pc = 0x86122e; continue; } // 861218: jne 0x86122e
        pc = 0x86121a; continue;
      case 0x86121a:
        R.fpop(); // 86121a: fstp st(0)
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x0); // 86121c: mov dword ptr [esp + 0x4c], 0
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, 0x0); // 861224: mov dword ptr [esp + 0x50], 0
        pc = 0x86124f; continue; // 86122c: jmp 0x86124f
      case 0x86122e:
        R.fpush(20.0); // 86122e: fld qword ptr [0x968ea8]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 861234: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 861236: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 861238: test ah, 1
        R.fpop(); // 86123b: fstp st(0)
        if (R.zf) { pc = 0x86124f; continue; } // 86123d: je 0x86124f
        pc = 0x86123f; continue;
      case 0x86123f:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x0); // 86123f: mov dword ptr [esp + 0x4c], 0
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, 0x40340000); // 861247: mov dword ptr [esp + 0x50], 0x40340000
        pc = 0x86124f; continue;
      case 0x86124f:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 86124f: fld dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.5; // 861253: fmul qword ptr [0x968968]
        R.ebx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 861259: mov ebx, dword ptr [esp + 0x284]
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 861260: mov ecx, dword ptr [0xae2a38]
        R.push((R.ebx >>> 0)); // 861266: push ebx
        R.push((R.esi >>> 0)); // 861267: push esi
        R.push((R.ebp >>> 0)); // 861268: push ebp
        R.m.wf64(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 861269: fstp qword ptr [esp + 0x4c]
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 86126d: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 861272: mov ecx, eax
        R.call(0x5968d0, { n: 2, thisEcx: true, calleeClean: true }); // 861274: call 0x5968d0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 861279: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 86127d: fild dword ptr [esp + 0x18]
        R.fcom(R.st[0], R.f64(((R.esp + 0x40) | 0))); R.fpop(); // 861281: fcomp qword ptr [esp + 0x40]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 861285: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 861287: test ah, 1
        if (R.zf) { pc = 0x861292; continue; } // 86128a: je 0x861292
        pc = 0x86128c; continue;
      case 0x86128c:
        R.fpush(R.f64(((R.esp + 0x40) | 0))); // 86128c: fld qword ptr [esp + 0x40]
        pc = 0x8612af; continue; // 861290: jmp 0x8612af
      case 0x861292:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 861292: mov ecx, dword ptr [0xae2a38]
        R.push((R.ebx >>> 0)); // 861298: push ebx
        R.push((R.esi >>> 0)); // 861299: push esi
        R.push((R.ebp >>> 0)); // 86129a: push ebp
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 86129b: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 8612a0: mov ecx, eax
        R.call(0x5968d0, { n: 2, thisEcx: true, calleeClean: true }); // 8612a2: call 0x5968d0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8612a7: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8612ab: fild dword ptr [esp + 0x18]
        pc = 0x8612af; continue;
      case 0x8612af:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 8612af: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 8612b3: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8612b5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8612b7: test ah, 1
        R.fpop(); // 8612ba: fstp st(0)
        if (R.zf) { pc = 0x8612c4; continue; } // 8612bc: je 0x8612c4
        pc = 0x8612be; continue;
      case 0x8612be:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 8612be: fld dword ptr [esp + 0x24]
        pc = 0x86130f; continue; // 8612c2: jmp 0x86130f
      case 0x8612c4:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8612c4: mov ecx, dword ptr [0xae2a38]
        R.push((R.ebx >>> 0)); // 8612ca: push ebx
        R.push((R.esi >>> 0)); // 8612cb: push esi
        R.push((R.ebp >>> 0)); // 8612cc: push ebp
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8612cd: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 8612d2: mov ecx, eax
        R.call(0x5968d0, { n: 2, thisEcx: true, calleeClean: true }); // 8612d4: call 0x5968d0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8612d9: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8612dd: fild dword ptr [esp + 0x18]
        R.fcom(R.st[0], R.f64(((R.esp + 0x40) | 0))); R.fpop(); // 8612e1: fcomp qword ptr [esp + 0x40]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8612e5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8612e7: test ah, 1
        if (R.zf) { pc = 0x8612f2; continue; } // 8612ea: je 0x8612f2
        pc = 0x8612ec; continue;
      case 0x8612ec:
        R.fpush(R.f64(((R.esp + 0x40) | 0))); // 8612ec: fld qword ptr [esp + 0x40]
        pc = 0x86130f; continue; // 8612f0: jmp 0x86130f
      case 0x8612f2:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8612f2: mov ecx, dword ptr [0xae2a38]
        R.push((R.ebx >>> 0)); // 8612f8: push ebx
        R.push((R.esi >>> 0)); // 8612f9: push esi
        R.push((R.ebp >>> 0)); // 8612fa: push ebp
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8612fb: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 861300: mov ecx, eax
        R.call(0x5968d0, { n: 2, thisEcx: true, calleeClean: true }); // 861302: call 0x5968d0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 861307: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 86130b: fild dword ptr [esp + 0x18]
        pc = 0x86130f; continue;
      case 0x86130f:
        R.fpush(20.0); // 86130f: fld qword ptr [0x968ea8]
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x4c) | 0)); // 861315: fsub qword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * R.m.s32(((R.edi + 0xc) | 0) >>> 0); // 861319: fimul dword ptr [edi + 0xc]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 86131c: fxch st(1)
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x4c) | 0)); // 86131e: fmul qword ptr [esp + 0x4c]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 861322: faddp st(1)
        R.st[0] = R.st[0] * 0.05; // 861324: fmul qword ptr [0x967888]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 86132a: fstp dword ptr [esp + 0x10]
        pc = 0x86149a; continue; // 86132e: jmp 0x86149a
      case 0x861333:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 861333: fld dword ptr [esp + 0x20]
        pc = 0x861337; continue;
      case 0x861337:
        R.st[0] = 3.5 / R.st[0]; // 861337: fdivr qword ptr [0x968e38]
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 86133d: fld dword ptr [esp + 0x20]
        R.fcom(R.st[0], 1.75); R.fpop(); // 861341: fcomp qword ptr [0x968f98]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 861347: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 861349: test ah, 1
        if (R.zf) { pc = 0x86135c; continue; } // 86134c: je 0x86135c
        pc = 0x86134e; continue;
      case 0x86134e:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 86134e: fld dword ptr [esp + 0x24]
        R.st[0] = R.st[0] + 2500.0; // 861352: fadd dword ptr [0x968dac]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 861358: fstp dword ptr [esp + 0x24]
        pc = 0x86135c; continue;
      case 0x86135c:
        R.fcom(R.st[0], 0.9); // 86135c: fcom qword ptr [0x9689d8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 861362: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 861364: test ah, 1
        if (R.zf) { pc = 0x861371; continue; } // 861367: je 0x861371
        pc = 0x861369; continue;
      case 0x861369:
        R.fpop(); // 861369: fstp st(0)
        R.fpush(0.8999999761581421); // 86136b: fld dword ptr [0x96a32c]
        pc = 0x861371; continue;
      case 0x861371:
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x24) | 0)); // 861371: fmul dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x288) | 0) >>> 0)) & 0xff) << 0)) | 0; // 861375: mov al, byte ptr [esp + 0x288]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 86137c: cmp al, 6
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 86137e: fstp dword ptr [esp + 0x10]
        if (!R.zf) { pc = 0x8613c3; continue; } // 861382: jne 0x8613c3
        pc = 0x861384; continue;
      case 0x861384:
        R.edx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 861384: movsx edx, word ptr [ebx + 0x80]
        R.eax = (((R.edx + R.edx + 0x4b0) | 0)) | 0; // 86138b: lea eax, [edx + edx + 0x4b0]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 861392: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 861396: fild dword ptr [esp + 0x18]
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); R.fpop(); // 86139a: fcomp dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86139e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8613a0: test ah, 1
        if (R.zf) { pc = 0x861481; continue; } // 8613a3: je 0x861481
        pc = 0x8613a9; continue;
      case 0x8613a9:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 8613a9: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 4100.0); R.fpop(); // 8613ad: fcomp dword ptr [0x96fe84]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8613b3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8613b5: test ah, 0x41
        if (!R.zf) { pc = 0x861481; continue; } // 8613b8: jne 0x861481
        pc = 0x8613be; continue;
      case 0x8613be:
        pc = 0x861492; continue; // 8613be: jmp 0x861492
      case 0x8613c3:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 8613c3: cmp al, 8
        if (!R.zf) { pc = 0x861405; continue; } // 8613c5: jne 0x861405
        pc = 0x8613c7; continue;
      case 0x8613c7:
        R.ecx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8613c7: movsx ecx, word ptr [ebx + 0x80]
        R.ecx = (R.add((R.ecx >>> 0), 0x1f4, 32)) | 0; // 8613ce: add ecx, 0x1f4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 8613d4: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8613d8: fild dword ptr [esp + 0x18]
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); R.fpop(); // 8613dc: fcomp dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8613e0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8613e2: test ah, 1
        if (R.zf) { pc = 0x861481; continue; } // 8613e5: je 0x861481
        pc = 0x8613eb; continue;
      case 0x8613eb:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 8613eb: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 3200.0); R.fpop(); // 8613ef: fcomp dword ptr [0x96fe80]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8613f5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8613f7: test ah, 0x41
        if (!R.zf) { pc = 0x861481; continue; } // 8613fa: jne 0x861481
        pc = 0x861400; continue;
      case 0x861400:
        pc = 0x861492; continue; // 861400: jmp 0x861492
      case 0x861405:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 861405: cmp al, 9
        if (!R.zf) { pc = 0x861444; continue; } // 861407: jne 0x861444
        pc = 0x861409; continue;
      case 0x861409:
        R.edx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 861409: movsx edx, word ptr [ebx + 0x80]
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 861410: fld dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 861414: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 861418: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.75; // 86141c: fmul qword ptr [0x969040]
        R.st[0] = R.st[0] + 250.0; // 861422: fadd qword ptr [0x968898]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 861428: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86142a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 86142c: test ah, 1
        if (R.zf) { pc = 0x861481; continue; } // 86142f: je 0x861481
        pc = 0x861431; continue;
      case 0x861431:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 861431: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 2100.0); R.fpop(); // 861435: fcomp dword ptr [0x96a5b8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86143b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 86143d: test ah, 0x41
        if (!R.zf) { pc = 0x861481; continue; } // 861440: jne 0x861481
        pc = 0x861442; continue;
      case 0x861442:
        pc = 0x861492; continue; // 861442: jmp 0x861492
      case 0x861444:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 861444: cmp al, 0xa
        if (!R.zf) { pc = 0x861481; continue; } // 861446: jne 0x861481
        pc = 0x861448; continue;
      case 0x861448:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 861448: movsx eax, word ptr [ebx + 0x80]
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 86144f: fld dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 861453: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 861457: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.75; // 86145b: fmul qword ptr [0x969040]
        R.st[0] = R.st[0] + 250.0; // 861461: fadd qword ptr [0x968898]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 861467: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 861469: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 86146b: test ah, 1
        if (R.zf) { pc = 0x861481; continue; } // 86146e: je 0x861481
        pc = 0x861470; continue;
      case 0x861470:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 861470: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 1500.0); R.fpop(); // 861474: fcomp dword ptr [0x96d3e4]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86147a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 86147c: test ah, 0x41
        if (R.zf) { pc = 0x861492; continue; } // 86147f: je 0x861492
        pc = 0x861481; continue;
      case 0x861481:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 861481: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 250000.0); R.fpop(); // 861485: fcomp dword ptr [0x96fe9c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86148b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 86148d: test ah, 0x41
        if (!R.zf) { pc = 0x86149a; continue; } // 861490: jne 0x86149a
        pc = 0x861492; continue;
      case 0x861492:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x48742400); // 861492: mov dword ptr [esp + 0x10], 0x48742400
        pc = 0x86149a; continue;
      case 0x86149a:
        R.sub(R.m.u8(((R.esi + 0x3d) | 0) >>> 0), 0xb, 8); // 86149a: cmp byte ptr [esi + 0x3d], 0xb
        if (!R.zf) { pc = 0x861cff; continue; } // 86149e: jne 0x861cff
        pc = 0x8614a4; continue;
      case 0x8614a4:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8614a4: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8614a7: test eax, eax
        if (R.zf) { pc = 0x861cff; continue; } // 8614a9: je 0x861cff
        pc = 0x8614af; continue;
      case 0x8614af:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8614af: mov bl, byte ptr [esi + 0x18]
        R.edi = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 8614b2: mov edi, dword ptr [esp + 0x48]
        R.sub(((R.ebx >>> 0) & 0xff), 0x20, 8); // 8614b6: cmp bl, 0x20
        if (R.cLE) { pc = 0x861500; continue; } // 8614b9: jle 0x861500
        pc = 0x8614bb; continue;
      case 0x8614bb:
        R.sub(((R.edi >>> 0) & 0xffff), 0xcb2, 16); // 8614bb: cmp di, 0xcb2
        if (R.cLE) { pc = 0x861500; continue; } // 8614c0: jle 0x861500
        pc = 0x8614c2; continue;
      case 0x8614c2:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8614c2: mov ecx, dword ptr [esi]
        R.ebp = (0x3) | 0; // 8614c4: mov ebp, 3
        R.eax = ((R.ecx >>> 0)) | 0; // 8614c9: mov eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 8614cb: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 8614cc: idiv ebp
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 8614ce: test edx, edx
        if (!R.zf) { pc = 0x861500; continue; } // 8614d0: jne 0x861500
        pc = 0x8614d2; continue;
      case 0x8614d2:
        R.ebp = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 8614d2: movsx ebp, byte ptr [esi + 0x5b]
        R.edx = (((R.m.u8(((R.esi + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 8614d6: movsx edx, byte ptr [esi + 0x58]
        R.eax = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 8614da: movsx eax, byte ptr [esi + 0x57]
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 8614de: add ebp, edx
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 8614e0: add ebp, eax
        R.eax = ((R.ecx >>> 0)) | 0; // 8614e2: mov eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 8614e4: cdq 
        R.ecx = (0xa) | 0; // 8614e5: mov ecx, 0xa
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 8614ea: idiv ecx
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 8614ec: add ebp, edx
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8614ee: movsx edx, bl
        R.eax = (((R.edx + R.ebp + -0x1c) | 0)) | 0; // 8614f1: lea eax, [edx + ebp - 0x1c]
        R.sub((R.eax >>> 0), 0x2d, 32); // 8614f5: cmp eax, 0x2d
        if (R.cLE) { pc = 0x861500; continue; } // 8614f8: jle 0x861500
        pc = 0x8614fa; continue;
      case 0x8614fa:
        R.ebp = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 8614fa: mov ebp, dword ptr [esp + 0x30]
        pc = 0x86150b; continue; // 8614fe: jmp 0x86150b
      case 0x861500:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 861500: mov eax, dword ptr [esi + 0x69]
        R.ebp = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 861503: mov ebp, dword ptr [esp + 0x30]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 861507: test eax, eax
        if (R.zf) { pc = 0x861513; continue; } // 861509: je 0x861513
        pc = 0x86150b; continue;
      case 0x86150b:
        R.m.w8(((R.ebp + 0x1d) | 0) >>> 0, 0x0); // 86150b: mov byte ptr [ebp + 0x1d], 0
        R.m.w8(((R.ebp + 0x20) | 0) >>> 0, 0x1); // 86150f: mov byte ptr [ebp + 0x20], 1
        pc = 0x861513; continue;
      case 0x861513:
        R.sub(((R.edi >>> 0) & 0xffff), 0xabe, 16); // 861513: cmp di, 0xabe
        R.m.w32(((R.ebp + 0x21) | 0) >>> 0, 0x0); // 861518: mov dword ptr [ebp + 0x21], 0
        if (R.cLE) { pc = 0x861694; continue; } // 86151f: jle 0x861694
        pc = 0x861525; continue;
      case 0x861525:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 861525: movsx ecx, di
        R.eax = (0x51eb851f) | 0; // 861528: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 86152d: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 86152f: sar edx, 4
        R.ecx = ((R.edx >>> 0)) | 0; // 861532: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 861534: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 861537: add edx, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 861539: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 86153d: fild dword ptr [esp + 0x18]
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 861541: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 20.0; // 861545: fmul dword ptr [0x96afb0]
        R.edx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 86154b: movsx edx, byte ptr [esi + 0x59]
        R.eax = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 86154f: movsx eax, byte ptr [esi + 0x57]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 861553: faddp st(1)
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 861555: shl edx, 1
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 861557: mov dword ptr [esp + 0x18], edx
        R.st[0] = R.st[0] - R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 86155b: fisub dword ptr [esp + 0x18]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 86155f: shl eax, 1
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 861561: mov dword ptr [esp + 0x18], eax
        R.eax = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 861565: movsx eax, byte ptr [esp + 0x17]
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 86156a: fiadd dword ptr [esp + 0x18]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 86156e: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 861571: lea edx, [eax + ecx*4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 861574: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 861578: fild dword ptr [esp + 0x18]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 86157c: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86157e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 861580: test ah, 1
        if (R.zf) { pc = 0x861694; continue; } // 861583: je 0x861694
        pc = 0x861589; continue;
      case 0x861589:
        R.eax = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 861589: mov eax, dword ptr [esp + 0x27c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 861590: test eax, eax
        if (R.zf) { pc = 0x861694; continue; } // 861592: je 0x861694
        pc = 0x861598; continue;
      case 0x861598:
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 861598: mov eax, dword ptr [eax + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86159b: test eax, eax
        if (R.zf) { pc = 0x861694; continue; } // 86159d: je 0x861694
        pc = 0x8615a3; continue;
      case 0x8615a3:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8615a3: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 8615a5: mov ecx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 8615ab: mov ecx, dword ptr [ecx + eax*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8615ae: test ecx, ecx
        if (R.zf) { pc = 0x861694; continue; } // 8615b0: je 0x861694
        pc = 0x8615b6; continue;
      case 0x8615b6:
        R.sub(R.m.u8(((R.ecx + 0x43) | 0) >>> 0), 0x2, 8); // 8615b6: cmp byte ptr [ecx + 0x43], 2
        if (!R.zf) { pc = 0x861694; continue; } // 8615ba: jne 0x861694
        pc = 0x8615c0; continue;
      case 0x8615c0:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8615c0: mov edx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.edx + 0x98) | 0) >>> 0)); // 8615c2: call dword ptr [edx + 0x98]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8615c8: test eax, eax
        if (R.zf) { pc = 0x861694; continue; } // 8615ca: je 0x861694
        pc = 0x8615d0; continue;
      case 0x8615d0:
        R.ebx = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 8615d0: mov ebx, dword ptr [esp + 0x27c]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8615d7: mov ecx, dword ptr [0xae1050]
        R.push(0x0); // 8615dd: push 0
        R.push(0xffffffff); // 8615df: push -1
        R.push(0x1); // 8615e1: push 1
        R.push((R.ebx >>> 0)); // 8615e3: push ebx
        R.push((R.esi >>> 0)); // 8615e4: push esi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 8615e5: call 0x4d0c60
        R.edi = ((R.eax >>> 0)) | 0; // 8615ea: mov edi, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 8615ec: mov dword ptr [esp + 0x20], edi
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 8615f0: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x34) | 0)); // 8615f4: fmul dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.25; // 8615f8: fmul dword ptr [0x96d22c]
        R.ftol(); // 8615fe: call 0x945640
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 861603: add edi, eax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 861605: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 861609: test eax, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 86160b: mov dword ptr [esp + 0x20], edi
        if (R.zf) { pc = 0x861674; continue; } // 86160f: je 0x861674
        pc = 0x861611; continue;
      case 0x861611:
        R.logic(R.m.u8(((R.eax + 0x45) | 0) >>> 0) & 0x1, 8); // 861611: test byte ptr [eax + 0x45], 1
        if (!R.zf) { pc = 0x861674; continue; } // 861615: jne 0x861674
        pc = 0x861617; continue;
      case 0x861617:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 861617: fild dword ptr [esp + 0x20]
        R.ecx = (((R.edi + R.edi) | 0)) | 0; // 86161b: lea ecx, [edi + edi]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 86161e: mov dword ptr [esp + 0x18], ecx
        R.st[0] = R.st[0] * 0.95; // 861622: fmul qword ptr [0x9689d0]
        R.st[0] = R.st[0] + 150000.0; // 861628: fadd qword ptr [0x96fe58]
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 86162e: fild dword ptr [esp + 0x18]
        R.m.wf64(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 861632: fstp qword ptr [esp + 0x18]
        R.fcom(R.st[0], R.f64(((R.esp + 0x18) | 0))); // 861636: fcom qword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86163a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 86163c: test ah, 0x41
        if (R.zf) { pc = 0x861647; continue; } // 86163f: je 0x861647
        pc = 0x861641; continue;
      case 0x861641:
        R.fpop(); // 861641: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x18) | 0))); // 861643: fld qword ptr [esp + 0x18]
        pc = 0x861647; continue;
      case 0x861647:
        R.ftol(); // 861647: call 0x945640
        R.sub((R.eax >>> 0), 0x2625a0, 32); // 86164c: cmp eax, 0x2625a0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 861651: mov dword ptr [esp + 0x18], eax
        if (R.cLE) { pc = 0x861672; continue; } // 861655: jle 0x861672
        pc = 0x861657; continue;
      case 0x861657:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 861657: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.21; // 86165b: fmul qword ptr [0x96d398]
        R.st[0] = R.st[0] - 2500000.0; // 861661: fsub qword ptr [0x96a650]
        R.st[0] = R.st[0] + 2500000.0; // 861667: fadd qword ptr [0x96a650]
        R.ftol(); // 86166d: call 0x945640
        pc = 0x861672; continue;
      case 0x861672:
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 861672: add edi, eax
        pc = 0x861674; continue;
      case 0x861674:
        R.sub((R.edi >>> 0), 0x249f0, 32); // 861674: cmp edi, 0x249f0
        if (!R.cL) { pc = 0x861681; continue; } // 86167a: jge 0x861681
        pc = 0x86167c; continue;
      case 0x86167c:
        R.edi = (0x249f0) | 0; // 86167c: mov edi, 0x249f0
        pc = 0x861681; continue;
      case 0x861681:
        R.eax = (((R.ebp + 0x1c) | 0)) | 0; // 861681: lea eax, [ebp + 0x1c]
        R.m.w8(((R.ebp + 0x1d) | 0) >>> 0, 0x0); // 861684: mov byte ptr [ebp + 0x1d], 0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 861688: mov dword ptr [esp + 0x24], eax
        R.m.w8(((R.eax) | 0) >>> 0, 0x1); // 86168c: mov byte ptr [eax], 1
        R.m.w32(((R.ebp + 0x21) | 0) >>> 0, (R.edi >>> 0)); // 86168f: mov dword ptr [ebp + 0x21], edi
        pc = 0x861705; continue; // 861692: jmp 0x861705
      case 0x861694:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 861694: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 861698: test eax, eax
        if (R.zf) { pc = 0x8616f4; continue; } // 86169a: je 0x8616f4
        pc = 0x86169c; continue;
      case 0x86169c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86169c: mov cl, byte ptr [eax + 0x1c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 86169f: test cl, cl
        if (R.zf) { pc = 0x8616f4; continue; } // 8616a1: je 0x8616f4
        pc = 0x8616a3; continue;
      case 0x8616a3:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8616a3: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8616a9: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8616aa: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8616af: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8616b1: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8616db; continue; } // 8616b6: je 0x8616db
        pc = 0x8616b8; continue;
      case 0x8616b8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8616b8: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8616bb: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8616be: cmp dl, 5
        if (R.zf) { pc = 0x8616db; continue; } // 8616c1: je 0x8616db
        pc = 0x8616c3; continue;
      case 0x8616c3:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8616c3: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8616c6: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8616cc: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8616cf: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8616d2: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8616d4: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8616d6: lea eax, [edx + ecx*4]
        pc = 0x8616dd; continue; // 8616d9: jmp 0x8616dd
      case 0x8616db:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8616db: xor eax, eax
        pc = 0x8616dd; continue;
      case 0x8616dd:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x27c) | 0) >>> 0), 32); // 8616dd: cmp eax, dword ptr [esp + 0x27c]
        if (!R.zf) { pc = 0x8616f4; continue; } // 8616e4: jne 0x8616f4
        pc = 0x8616e6; continue;
      case 0x8616e6:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 8616e6: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.05; // 8616ea: fmul qword ptr [0x9689b8]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 8616f0: fstp dword ptr [esp + 0x10]
        pc = 0x8616f4; continue;
      case 0x8616f4:
        R.ebx = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 8616f4: mov ebx, dword ptr [esp + 0x27c]
        R.eax = (((R.ebp + 0x1c) | 0)) | 0; // 8616fb: lea eax, [ebp + 0x1c]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 8616fe: mov dword ptr [esp + 0x24], eax
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 861702: mov byte ptr [eax], 0
        pc = 0x861705; continue;
      case 0x861705:
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 861705: mov ecx, dword ptr [esp + 0x48]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x8ca, 16); // 861709: cmp cx, 0x8ca
        if (R.cLE) { pc = 0x861848; continue; } // 86170e: jle 0x861848
        pc = 0x861714; continue;
      case 0x861714:
        R.edx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 861714: movsx edx, byte ptr [esi + 0x59]
        R.eax = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 861718: movsx eax, byte ptr [esi + 0x57]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 86171c: sub eax, edx
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86171e: movsx ecx, cx
        R.edi = (((R.eax + R.eax * 2) | 0)) | 0; // 861721: lea edi, [eax + eax*2]
        R.eax = (0x51eb851f) | 0; // 861724: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 861729: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 86172b: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 86172e: mov eax, edx
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 861730: add edx, edi
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 861732: shr eax, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 861735: add eax, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 861737: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 86173b: fild dword ptr [esp + 0x18]
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 86173f: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 20.0; // 861743: fmul dword ptr [0x96afb0]
        R.ecx = (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 861749: movsx ecx, byte ptr [esp + 0x16]
        R.eax = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 86174e: movsx eax, byte ptr [esp + 0x17]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 861753: faddp st(1)
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 861755: mov dword ptr [esp + 0x18], ecx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 861759: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 86175c: shl edx, 1
        R.st[0] = R.st[0] - R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 86175e: fisub dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 861762: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 861766: fild dword ptr [esp + 0x18]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 86176a: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86176c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 86176e: test ah, 1
        if (R.zf) { pc = 0x861848; continue; } // 861771: je 0x861848
        pc = 0x861777; continue;
      case 0x861777:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 861777: test ebx, ebx
        if (R.zf) { pc = 0x861848; continue; } // 861779: je 0x861848
        pc = 0x86177f; continue;
      case 0x86177f:
        R.eax = (R.m.u32(((R.ebx + 0x57) | 0) >>> 0)) | 0; // 86177f: mov eax, dword ptr [ebx + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 861782: test eax, eax
        if (R.zf) { pc = 0x861848; continue; } // 861784: je 0x861848
        pc = 0x86178a; continue;
      case 0x86178a:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86178a: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 86178c: mov ecx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 861792: mov ecx, dword ptr [ecx + eax*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 861795: test ecx, ecx
        if (R.zf) { pc = 0x861848; continue; } // 861797: je 0x861848
        pc = 0x86179d; continue;
      case 0x86179d:
        R.sub(R.m.u8(((R.ecx + 0x43) | 0) >>> 0), 0x2, 8); // 86179d: cmp byte ptr [ecx + 0x43], 2
        if (!R.zf) { pc = 0x861848; continue; } // 8617a1: jne 0x861848
        pc = 0x8617a7; continue;
      case 0x8617a7:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8617a7: mov edx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.edx + 0x9c) | 0) >>> 0)); // 8617a9: call dword ptr [edx + 0x9c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8617af: test eax, eax
        if (R.zf) { pc = 0x861848; continue; } // 8617b1: je 0x861848
        pc = 0x8617b7; continue;
      case 0x8617b7:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8617b7: mov ecx, dword ptr [0xae1050]
        R.push(0x0); // 8617bd: push 0
        R.push(0xffffffff); // 8617bf: push -1
        R.push(0x1); // 8617c1: push 1
        R.push((R.ebx >>> 0)); // 8617c3: push ebx
        R.push((R.esi >>> 0)); // 8617c4: push esi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 8617c5: call 0x4d0c60
        R.edi = ((R.eax >>> 0)) | 0; // 8617ca: mov edi, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 8617cc: mov dword ptr [esp + 0x20], edi
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 8617d0: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x34) | 0)); // 8617d4: fmul dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * -0.5; // 8617d8: fmul dword ptr [0x96fe7c]
        R.ftol(); // 8617de: call 0x945640
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8617e3: add edi, eax
        R.sub((R.edi >>> 0), 0xc350, 32); // 8617e5: cmp edi, 0xc350
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 8617eb: mov dword ptr [esp + 0x20], edi
        if (!R.cL) { pc = 0x8617fa; continue; } // 8617ef: jge 0x8617fa
        pc = 0x8617f1; continue;
      case 0x8617f1:
        R.edi = (0xc350) | 0; // 8617f1: mov edi, 0xc350
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 8617f6: mov dword ptr [esp + 0x20], edi
        pc = 0x8617fa; continue;
      case 0x8617fa:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8617fa: mov al, byte ptr [esi + 0x59]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8617fd: mov cl, byte ptr [esi + 0x57]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 861800: cmp al, 5
        if (!R.cL) { pc = 0x861815; continue; } // 861802: jge 0x861815
        pc = 0x861804; continue;
      case 0x861804:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 861804: cmp cl, 0xa
        if (R.cLE) { pc = 0x861826; continue; } // 861807: jle 0x861826
        pc = 0x861809; continue;
      case 0x861809:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 861809: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.5; // 86180d: fmul qword ptr [0x968968]
        pc = 0x861834; continue; // 861813: jmp 0x861834
      case 0x861815:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 861815: cmp cl, 0xa
        if (R.cLE) { pc = 0x861826; continue; } // 861818: jle 0x861826
        pc = 0x86181a; continue;
      case 0x86181a:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 86181a: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.75; // 86181e: fmul qword ptr [0x969040]
        pc = 0x861834; continue; // 861824: jmp 0x861834
      case 0x861826:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 861826: cmp al, 0xf
        if (!R.cL) { pc = 0x86183b; continue; } // 861828: jge 0x86183b
        pc = 0x86182a; continue;
      case 0x86182a:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 86182a: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.85; // 86182e: fmul qword ptr [0x969520]
        pc = 0x861834; continue;
      case 0x861834:
        R.ftol(); // 861834: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 861839: mov edi, eax
        pc = 0x86183b; continue;
      case 0x86183b:
        R.m.w8(((R.ebp + 0x1d) | 0) >>> 0, 0x0); // 86183b: mov byte ptr [ebp + 0x1d], 0
        R.m.w8(((R.ebp + 0x1f) | 0) >>> 0, 0x1); // 86183f: mov byte ptr [ebp + 0x1f], 1
        R.m.w32(((R.ebp + 0x21) | 0) >>> 0, (R.edi >>> 0)); // 861843: mov dword ptr [ebp + 0x21], edi
        pc = 0x8618a7; continue; // 861846: jmp 0x8618a7
      case 0x861848:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 861848: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86184c: test eax, eax
        if (R.zf) { pc = 0x8618a3; continue; } // 86184e: je 0x8618a3
        pc = 0x861850; continue;
      case 0x861850:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 861850: mov cl, byte ptr [eax + 0x1f]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 861853: test cl, cl
        if (R.zf) { pc = 0x8618a3; continue; } // 861855: je 0x8618a3
        pc = 0x861857; continue;
      case 0x861857:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 861857: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 86185d: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 86185e: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 861863: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 861865: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x86188f; continue; } // 86186a: je 0x86188f
        pc = 0x86186c; continue;
      case 0x86186c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86186c: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 86186f: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 861872: cmp cl, 5
        if (R.zf) { pc = 0x86188f; continue; } // 861875: je 0x86188f
        pc = 0x861877; continue;
      case 0x861877:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 861877: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 86187a: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 861880: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 861883: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 861886: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 861888: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 86188a: lea eax, [ecx + edx*4]
        pc = 0x861891; continue; // 86188d: jmp 0x861891
      case 0x86188f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86188f: xor eax, eax
        pc = 0x861891; continue;
      case 0x861891:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 861891: cmp eax, ebx
        if (!R.zf) { pc = 0x8618a3; continue; } // 861893: jne 0x8618a3
        pc = 0x861895; continue;
      case 0x861895:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 861895: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.05; // 861899: fmul qword ptr [0x9689b8]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 86189f: fstp dword ptr [esp + 0x10]
        pc = 0x8618a3; continue;
      case 0x8618a3:
        R.m.w8(((R.ebp + 0x1f) | 0) >>> 0, 0x0); // 8618a3: mov byte ptr [ebp + 0x1f], 0
        pc = 0x8618a7; continue;
      case 0x8618a7:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 8618a7: mov eax, dword ptr [esp + 0x3c]
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 8618ab: cmp ebx, eax
        R.ebx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 8618ad: mov ebx, dword ptr [esp + 0x54]
        if (!R.zf) { pc = 0x861918; continue; } // 8618b1: jne 0x861918
        pc = 0x8618b3; continue;
      case 0x8618b3:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 8618b3: test bl, 1
        if (R.zf) { pc = 0x861918; continue; } // 8618b6: je 0x861918
        pc = 0x8618b8; continue;
      case 0x8618b8:
        R.edx = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 8618b8: mov edx, dword ptr [esp + 0x27c]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8618bf: mov ecx, dword ptr [0xae1050]
        R.push(0x0); // 8618c5: push 0
        R.push(0xffffffff); // 8618c7: push -1
        R.push(0x1); // 8618c9: push 1
        R.push((R.edx >>> 0)); // 8618cb: push edx
        R.push((R.esi >>> 0)); // 8618cc: push esi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 8618cd: call 0x4d0c60
        R.edi = ((R.eax >>> 0)) | 0; // 8618d2: mov edi, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 8618d4: mov dword ptr [esp + 0x18], edi
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8618d8: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x34) | 0)); // 8618dc: fmul dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.25; // 8618e0: fmul dword ptr [0x96d22c]
        R.ftol(); // 8618e6: call 0x945640
        pc = 0x8618eb; continue;
      case 0x8618eb:
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8618eb: add edi, eax
        pc = 0x8618ed; continue;
      case 0x8618ed:
        R.sub((R.edi >>> 0), 0x249f0, 32); // 8618ed: cmp edi, 0x249f0
        if (!R.cL) { pc = 0x8618fa; continue; } // 8618f3: jge 0x8618fa
        pc = 0x8618f5; continue;
      case 0x8618f5:
        R.edi = (0x249f0) | 0; // 8618f5: mov edi, 0x249f0
        pc = 0x8618fa; continue;
      case 0x8618fa:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8618fa: mov eax, dword ptr [esp + 0x24]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8618fe: xor ecx, ecx
        R.edx = ((R.eax >>> 0)) | 0; // 861900: mov edx, eax
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 861902: mov dword ptr [edx], ecx
        R.m.w8(((R.edx + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 861904: mov byte ptr [edx + 4], cl
        R.m.w8(((R.ebp + 0x1d) | 0) >>> 0, 0x1); // 861907: mov byte ptr [ebp + 0x1d], 1
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 86190b: mov byte ptr [eax], cl
        R.m.w8(((R.ebp + 0x1f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 86190d: mov byte ptr [ebp + 0x1f], cl
        R.m.w32(((R.ebp + 0x21) | 0) >>> 0, (R.edi >>> 0)); // 861910: mov dword ptr [ebp + 0x21], edi
        pc = 0x861bd7; continue; // 861913: jmp 0x861bd7
      case 0x861918:
        R.edi = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 861918: mov edi, dword ptr [esp + 0x48]
        R.sub(((R.edi >>> 0) & 0xffff), 0x4e2, 16); // 86191c: cmp di, 0x4e2
        if (R.cLE) { pc = 0x861a85; continue; } // 861921: jle 0x861a85
        pc = 0x861927; continue;
      case 0x861927:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 861927: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 86192d: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 86192e: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 861933: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 861935: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x86196c; continue; } // 86193a: je 0x86196c
        pc = 0x86193c; continue;
      case 0x86193c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86193c: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 86193f: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 861942: cmp cl, 5
        if (R.zf) { pc = 0x86196c; continue; } // 861945: je 0x86196c
        pc = 0x861947; continue;
      case 0x861947:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 861947: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 86194a: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 861950: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 861952: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 861955: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 861958: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 86195a: lea eax, [ecx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86195d: test eax, eax
        if (R.zf) { pc = 0x86196c; continue; } // 86195f: je 0x86196c
        pc = 0x861961; continue;
      case 0x861961:
        R.sub(R.m.u8(((R.esp + 0x17) | 0) >>> 0), 0x12, 8); // 861961: cmp byte ptr [esp + 0x17], 0x12
        if (!R.cL) { pc = 0x861a85; continue; } // 861966: jge 0x861a85
        pc = 0x86196c; continue;
      case 0x86196c:
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 86196c: movsx eax, byte ptr [esi + 0x59]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 861970: lea edx, [eax + eax*2]
        R.eax = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 861973: movsx eax, byte ptr [esi + 0x57]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 861977: shl eax, 2
        R.ecx = ((R.edx >>> 0)) | 0; // 86197a: mov ecx, edx
        R.edx = ((R.eax >>> 0)) | 0; // 86197c: mov edx, eax
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 86197e: sub edx, ecx
        R.eax = (0x51eb851f) | 0; // 861980: mov eax, 0x51eb851f
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 861985: movsx ecx, di
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 861988: mov dword ptr [esp + 0x18], edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 86198c: imul ecx
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 86198e: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 861992: sar edx, 4
        R.ecx = ((R.edx >>> 0)) | 0; // 861995: mov ecx, edx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 861997: add edx, eax
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 861999: shr ecx, 0x1f
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 86199c: add ecx, edx
        R.edx = (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 86199e: movsx edx, byte ptr [esp + 0x16]
        R.eax = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 8619a3: movsx eax, byte ptr [esp + 0x17]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8619a8: sub ecx, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 8619aa: mov dword ptr [esp + 0x18], ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8619ae: lea eax, [eax + eax*4]
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8619b1: fild dword ptr [esp + 0x18]
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 8619b5: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 10.0; // 8619b9: fmul dword ptr [0x968a78]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 8619bf: shl eax, 1
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8619c1: mov dword ptr [esp + 0x18], eax
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 8619c5: faddp st(1)
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8619c7: fild dword ptr [esp + 0x18]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 8619cb: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8619cd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8619cf: test ah, 1
        if (R.zf) { pc = 0x861a85; continue; } // 8619d2: je 0x861a85
        pc = 0x8619d8; continue;
      case 0x8619d8:
        R.ecx = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 8619d8: mov ecx, dword ptr [esp + 0x27c]
        R.push(0x0); // 8619df: push 0
        R.push(0xffffffff); // 8619e1: push -1
        R.push(0x1); // 8619e3: push 1
        R.push((R.ecx >>> 0)); // 8619e5: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8619e6: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8619ec: push esi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 8619ed: call 0x4d0c60
        R.edi = ((R.eax >>> 0)) | 0; // 8619f2: mov edi, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 8619f4: mov dword ptr [esp + 0x20], edi
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 8619f8: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x34) | 0)); // 8619fc: fmul dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.5; // 861a00: fmul dword ptr [0x968f18]
        R.ftol(); // 861a06: call 0x945640
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 861a0b: add edi, eax
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 861a0d: xor edx, edx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 861a0f: test ebx, ebx
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 861a11: sete dl
        R.logic(((R.edx >>> 0) & 0xff) & 0x1, 8); // 861a14: test dl, 1
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 861a17: mov dword ptr [esp + 0x20], edi
        if (R.zf) { pc = 0x8618ed; continue; } // 861a1b: je 0x8618ed
        pc = 0x861a21; continue;
      case 0x861a21:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 861a21: fild dword ptr [esp + 0x20]
        R.eax = (((R.edi + R.edi) | 0)) | 0; // 861a25: lea eax, [edi + edi]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 861a28: mov dword ptr [esp + 0x18], eax
        R.st[0] = R.st[0] * 0.95; // 861a2c: fmul qword ptr [0x9689d0]
        R.st[0] = R.st[0] + 150000.0; // 861a32: fadd qword ptr [0x96fe58]
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 861a38: fild dword ptr [esp + 0x18]
        R.m.wf64(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 861a3c: fstp qword ptr [esp + 0x18]
        R.fcom(R.st[0], R.f64(((R.esp + 0x18) | 0))); // 861a40: fcom qword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 861a44: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 861a46: test ah, 0x41
        if (R.zf) { pc = 0x861a51; continue; } // 861a49: je 0x861a51
        pc = 0x861a4b; continue;
      case 0x861a4b:
        R.fpop(); // 861a4b: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x18) | 0))); // 861a4d: fld qword ptr [esp + 0x18]
        pc = 0x861a51; continue;
      case 0x861a51:
        R.ftol(); // 861a51: call 0x945640
        R.sub((R.eax >>> 0), 0x2625a0, 32); // 861a56: cmp eax, 0x2625a0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 861a5b: mov dword ptr [esp + 0x18], eax
        if (R.cLE) { pc = 0x8618eb; continue; } // 861a5f: jle 0x8618eb
        pc = 0x861a65; continue;
      case 0x861a65:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 861a65: fild dword ptr [esp + 0x18]
        pc = 0x861a69; continue;
      case 0x861a69:
        R.st[0] = R.st[0] * 0.21; // 861a69: fmul qword ptr [0x96d398]
        R.st[0] = R.st[0] - 2500000.0; // 861a6f: fsub qword ptr [0x96a650]
        R.st[0] = R.st[0] + 2500000.0; // 861a75: fadd qword ptr [0x96a650]
        R.ftol(); // 861a7b: call 0x945640
        pc = 0x8618eb; continue; // 861a80: jmp 0x8618eb
      case 0x861a85:
        R.sub(R.m.u8(((R.esp + 0x16) | 0) >>> 0), 0x18, 8); // 861a85: cmp byte ptr [esp + 0x16], 0x18
        if (!R.cL) { pc = 0x861b73; continue; } // 861a8a: jge 0x861b73
        pc = 0x861a90; continue;
      case 0x861a90:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 861a90: mov eax, dword ptr [esp + 0x28]
        R.ecx = (((R.m.u16(((R.eax + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 861a94: movsx ecx, word ptr [eax + 7]
        R.edx = (((R.m.u16(((R.eax + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 861a98: movsx edx, word ptr [eax + 5]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 861a9c: add ecx, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 861a9e: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 861aa2: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.5; // 861aa6: fmul qword ptr [0x968968]
        R.ftol(); // 861aac: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 861ab1: movsx ecx, ax
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 861ab4: movsx ax, byte ptr [esi + 0x59]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 861ab9: lea edx, [eax + eax*2]
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 861abc: movsx eax, dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 861abf: movsx dx, byte ptr [esi + 0x57]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 861ac4: shl edx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 861ac6: sub ecx, eax
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 861ac8: movsx eax, dx
        R.edx = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 861acb: movsx edx, byte ptr [esp + 0x17]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt(15); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 861ad0: imul edx, edx, 0xf
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 861ad3: add ecx, eax
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 861ad5: cmp ecx, edx
        if (R.cLE) { pc = 0x861b73; continue; } // 861ad7: jle 0x861b73
        pc = 0x861add; continue;
      case 0x861add:
        R.eax = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 861add: mov eax, dword ptr [esp + 0x27c]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 861ae4: mov ecx, dword ptr [0xae1050]
        R.push(0x0); // 861aea: push 0
        R.push(0xffffffff); // 861aec: push -1
        R.push(0x1); // 861aee: push 1
        R.push((R.eax >>> 0)); // 861af0: push eax
        R.push((R.esi >>> 0)); // 861af1: push esi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 861af2: call 0x4d0c60
        R.edi = ((R.eax >>> 0)) | 0; // 861af7: mov edi, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 861af9: mov dword ptr [esp + 0x20], edi
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 861afd: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x34) | 0)); // 861b01: fmul dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.5; // 861b05: fmul dword ptr [0x968f18]
        R.ftol(); // 861b0b: call 0x945640
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 861b10: add edi, eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 861b12: xor ecx, ecx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 861b14: test ebx, ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 861b16: sete cl
        R.logic(((R.ecx >>> 0) & 0xff) & 0x1, 8); // 861b19: test cl, 1
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 861b1c: mov dword ptr [esp + 0x20], edi
        if (R.zf) { pc = 0x8618ed; continue; } // 861b20: je 0x8618ed
        pc = 0x861b26; continue;
      case 0x861b26:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 861b26: fild dword ptr [esp + 0x20]
        R.edx = (((R.edi + R.edi) | 0)) | 0; // 861b2a: lea edx, [edi + edi]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 861b2d: mov dword ptr [esp + 0x18], edx
        R.st[0] = R.st[0] * 0.95; // 861b31: fmul qword ptr [0x9689d0]
        R.st[0] = R.st[0] + 150000.0; // 861b37: fadd qword ptr [0x96fe58]
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 861b3d: fild dword ptr [esp + 0x18]
        R.m.wf64(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 861b41: fstp qword ptr [esp + 0x18]
        R.fcom(R.st[0], R.f64(((R.esp + 0x18) | 0))); // 861b45: fcom qword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 861b49: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 861b4b: test ah, 0x41
        if (R.zf) { pc = 0x861b56; continue; } // 861b4e: je 0x861b56
        pc = 0x861b50; continue;
      case 0x861b50:
        R.fpop(); // 861b50: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x18) | 0))); // 861b52: fld qword ptr [esp + 0x18]
        pc = 0x861b56; continue;
      case 0x861b56:
        R.ftol(); // 861b56: call 0x945640
        R.sub((R.eax >>> 0), 0x2625a0, 32); // 861b5b: cmp eax, 0x2625a0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 861b60: mov dword ptr [esp + 0x18], eax
        if (R.cLE) { pc = 0x8618eb; continue; } // 861b64: jle 0x8618eb
        pc = 0x861b6a; continue;
      case 0x861b6a:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 861b6a: fild dword ptr [esp + 0x18]
        pc = 0x861a69; continue; // 861b6e: jmp 0x861a69
      case 0x861b73:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 861b73: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 861b77: test eax, eax
        if (R.zf) { pc = 0x861bd3; continue; } // 861b79: je 0x861bd3
        pc = 0x861b7b; continue;
      case 0x861b7b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 861b7b: mov cl, byte ptr [eax + 0x1d]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 861b7e: test cl, cl
        if (R.zf) { pc = 0x861bd3; continue; } // 861b80: je 0x861bd3
        pc = 0x861b82; continue;
      case 0x861b82:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 861b82: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 861b88: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 861b89: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 861b8e: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 861b90: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x861bba; continue; } // 861b95: je 0x861bba
        pc = 0x861b97; continue;
      case 0x861b97:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 861b97: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 861b9a: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 861b9d: cmp cl, 5
        if (R.zf) { pc = 0x861bba; continue; } // 861ba0: je 0x861bba
        pc = 0x861ba2; continue;
      case 0x861ba2:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 861ba2: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 861ba5: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 861bab: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 861bae: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 861bb1: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 861bb3: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 861bb5: lea eax, [ecx + edx*4]
        pc = 0x861bbc; continue; // 861bb8: jmp 0x861bbc
      case 0x861bba:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 861bba: xor eax, eax
        pc = 0x861bbc; continue;
      case 0x861bbc:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x27c) | 0) >>> 0), 32); // 861bbc: cmp eax, dword ptr [esp + 0x27c]
        if (!R.zf) { pc = 0x861bd3; continue; } // 861bc3: jne 0x861bd3
        pc = 0x861bc5; continue;
      case 0x861bc5:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 861bc5: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.15; // 861bc9: fmul qword ptr [0x968980]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 861bcf: fstp dword ptr [esp + 0x10]
        pc = 0x861bd3; continue;
      case 0x861bd3:
        R.m.w8(((R.ebp + 0x1d) | 0) >>> 0, 0x0); // 861bd3: mov byte ptr [ebp + 0x1d], 0
        pc = 0x861bd7; continue;
      case 0x861bd7:
        R.sub(R.m.u16(((R.esp + 0x48) | 0) >>> 0), 0x1964, 16); // 861bd7: cmp word ptr [esp + 0x48], 0x1964
        if (R.cLE) { pc = 0x861cf9; continue; } // 861bde: jle 0x861cf9
        pc = 0x861be4; continue;
      case 0x861be4:
        R.edx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 861be4: movsx edx, byte ptr [esi + 0x59]
        R.ecx = (((R.m.u16(((R.esp + 0x48) | 0) >>> 0)) << 16 >> 16)) | 0; // 861be8: movsx ecx, word ptr [esp + 0x48]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 861bed: shl edx, 2
        R.eax = (0x51eb851f) | 0; // 861bf0: mov eax, 0x51eb851f
        R.edi = ((R.edx >>> 0)) | 0; // 861bf5: mov edi, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 861bf7: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 861bf9: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 861bfc: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 861bfe: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 861c01: add edx, eax
        R.eax = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 861c03: movsx eax, byte ptr [esp + 0x17]
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 861c08: sub edx, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 861c0a: mov dword ptr [esp + 0x18], edx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 861c0e: lea ecx, [eax*8]
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 861c15: fild dword ptr [esp + 0x18]
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 861c19: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 20.0; // 861c1d: fmul dword ptr [0x96afb0]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 861c23: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 861c25: shl ecx, 1
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 861c27: fsubp st(1)
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 861c29: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 861c2d: fild dword ptr [esp + 0x18]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 861c31: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 861c33: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 861c35: test ah, 1
        if (R.zf) { pc = 0x861cf9; continue; } // 861c38: je 0x861cf9
        pc = 0x861c3e; continue;
      case 0x861c3e:
        R.edx = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 861c3e: mov edx, dword ptr [esp + 0x27c]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 861c45: mov ecx, dword ptr [0xae1050]
        R.push(0x0); // 861c4b: push 0
        R.push(0xffffffff); // 861c4d: push -1
        R.push(0x1); // 861c4f: push 1
        R.push((R.edx >>> 0)); // 861c51: push edx
        R.push((R.esi >>> 0)); // 861c52: push esi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 861c53: call 0x4d0c60
        R.edi = ((R.eax >>> 0)) | 0; // 861c58: mov edi, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 861c5a: mov dword ptr [esp + 0x20], edi
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 861c5e: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x34) | 0)); // 861c62: fmul dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.5; // 861c66: fmul dword ptr [0x968f18]
        R.ftol(); // 861c6c: call 0x945640
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 861c71: add edi, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 861c73: xor eax, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 861c75: test ebx, ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 861c77: sete al
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 861c7a: test al, 1
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 861c7c: mov dword ptr [esp + 0x20], edi
        if (R.zf) { pc = 0x861cdf; continue; } // 861c80: je 0x861cdf
        pc = 0x861c82; continue;
      case 0x861c82:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 861c82: fild dword ptr [esp + 0x20]
        R.ecx = (((R.edi + R.edi) | 0)) | 0; // 861c86: lea ecx, [edi + edi]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 861c89: mov dword ptr [esp + 0x18], ecx
        R.st[0] = R.st[0] * 0.95; // 861c8d: fmul qword ptr [0x9689d0]
        R.st[0] = R.st[0] + 150000.0; // 861c93: fadd qword ptr [0x96fe58]
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 861c99: fild dword ptr [esp + 0x18]
        R.m.wf64(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 861c9d: fstp qword ptr [esp + 0x18]
        R.fcom(R.st[0], R.f64(((R.esp + 0x18) | 0))); // 861ca1: fcom qword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 861ca5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 861ca7: test ah, 0x41
        if (R.zf) { pc = 0x861cb2; continue; } // 861caa: je 0x861cb2
        pc = 0x861cac; continue;
      case 0x861cac:
        R.fpop(); // 861cac: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x18) | 0))); // 861cae: fld qword ptr [esp + 0x18]
        pc = 0x861cb2; continue;
      case 0x861cb2:
        R.ftol(); // 861cb2: call 0x945640
        R.sub((R.eax >>> 0), 0x2625a0, 32); // 861cb7: cmp eax, 0x2625a0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 861cbc: mov dword ptr [esp + 0x18], eax
        if (R.cLE) { pc = 0x861cdd; continue; } // 861cc0: jle 0x861cdd
        pc = 0x861cc2; continue;
      case 0x861cc2:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 861cc2: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.21; // 861cc6: fmul qword ptr [0x96d398]
        R.st[0] = R.st[0] - 2500000.0; // 861ccc: fsub qword ptr [0x96a650]
        R.st[0] = R.st[0] + 2500000.0; // 861cd2: fadd qword ptr [0x96a650]
        R.ftol(); // 861cd8: call 0x945640
        pc = 0x861cdd; continue;
      case 0x861cdd:
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 861cdd: add edi, eax
        pc = 0x861cdf; continue;
      case 0x861cdf:
        R.sub((R.edi >>> 0), 0x16e360, 32); // 861cdf: cmp edi, 0x16e360
        if (!R.cL) { pc = 0x861cec; continue; } // 861ce5: jge 0x861cec
        pc = 0x861ce7; continue;
      case 0x861ce7:
        R.edi = (0x16e360) | 0; // 861ce7: mov edi, 0x16e360
        pc = 0x861cec; continue;
      case 0x861cec:
        R.m.w8(((R.ebp + 0x1d) | 0) >>> 0, 0x0); // 861cec: mov byte ptr [ebp + 0x1d], 0
        R.m.w8(((R.ebp + 0x1e) | 0) >>> 0, 0x1); // 861cf0: mov byte ptr [ebp + 0x1e], 1
        R.m.w32(((R.ebp + 0x21) | 0) >>> 0, (R.edi >>> 0)); // 861cf4: mov dword ptr [ebp + 0x21], edi
        pc = 0x861d1f; continue; // 861cf7: jmp 0x861d1f
      case 0x861cf9:
        R.m.w8(((R.ebp + 0x1e) | 0) >>> 0, 0x0); // 861cf9: mov byte ptr [ebp + 0x1e], 0
        pc = 0x861d1f; continue; // 861cfd: jmp 0x861d1f
      case 0x861cff:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 861cff: mov eax, dword ptr [esp + 0x30]
        R.ebp = ((R.eax >>> 0)) | 0; // 861d03: mov ebp, eax
        R.ecx = (((R.eax + 0x1c) | 0)) | 0; // 861d05: lea ecx, [eax + 0x1c]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 861d08: mov dword ptr [esp + 0x24], ecx
        R.m.w8(((R.ecx) | 0) >>> 0, 0x0); // 861d0c: mov byte ptr [ecx], 0
        R.m.w8(((R.eax + 0x1d) | 0) >>> 0, 0x0); // 861d0f: mov byte ptr [eax + 0x1d], 0
        R.m.w8(((R.eax + 0x1e) | 0) >>> 0, 0x0); // 861d13: mov byte ptr [eax + 0x1e], 0
        R.m.w8(((R.eax + 0x1f) | 0) >>> 0, 0x0); // 861d17: mov byte ptr [eax + 0x1f], 0
        R.m.w8(((R.eax + 0x20) | 0) >>> 0, 0x0); // 861d1b: mov byte ptr [eax + 0x20], 0
        pc = 0x861d1f; continue;
      case 0x861d1f:
        R.eax = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 861d1f: mov eax, dword ptr [esp + 0x27c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 861d26: test eax, eax
        if (R.zf) { pc = 0x86237a; continue; } // 861d28: je 0x86237a
        pc = 0x861d2e; continue;
      case 0x861d2e:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 861d2e: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 861d32: test eax, eax
        if (R.zf) { pc = 0x861e14; continue; } // 861d34: je 0x861e14
        pc = 0x861d3a; continue;
      case 0x861d3a:
        R.edx = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 861d3a: mov edx, dword ptr [esp + 0x27c]
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 861d41: mov eax, dword ptr [esp + 0x3c]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 861d45: cmp eax, edx
        if (R.zf) { pc = 0x861e14; continue; } // 861d47: je 0x861e14
        pc = 0x861d4d; continue;
      case 0x861d4d:
        R.eax = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 861d4d: mov eax, dword ptr [esp + 0x280]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 861d54: cmp eax, -1
        if (R.zf) { pc = 0x861dfd; continue; } // 861d57: je 0x861dfd
        pc = 0x861d5d; continue;
      case 0x861d5d:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 861d5d: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 861d63: push eax
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 861d64: call 0x8c61e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 861d69: test eax, eax
        if (!R.zf) { pc = 0x861de9; continue; } // 861d6b: jne 0x861de9
        pc = 0x861d6d; continue;
      case 0x861d6d:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0x0, 32); // 861d6d: cmp dword ptr [eax], 0
        if (!R.zf) { pc = 0x861de9; continue; } // 861d70: jne 0x861de9
        pc = 0x861d72; continue;
      case 0x861d72:
        R.eax = (((R.esp + 0x68) | 0)) | 0; // 861d72: lea eax, [esp + 0x68]
        R.ecx = (((R.esp + 0x168) | 0)) | 0; // 861d76: lea ecx, [esp + 0x168]
        R.push((R.eax >>> 0)); // 861d7d: push eax
        R.push((R.ecx >>> 0)); // 861d7e: push ecx
        R.push(0x0); // 861d7f: push 0
        R.push(0x0); // 861d81: push 0
        R.push(0xa8360c); // 861d83: push 0xa8360c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 861d88: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 861d8d: add esp, 0x14
        R.edx = (((R.esp + 0x68) | 0)) | 0; // 861d90: lea edx, [esp + 0x68]
        R.eax = (((R.esp + 0x168) | 0)) | 0; // 861d94: lea eax, [esp + 0x168]
        R.push(0xc4e); // 861d9b: push 0xc4e
        R.push((R.edx >>> 0)); // 861da0: push edx
        R.push((R.eax >>> 0)); // 861da1: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 861da2: call 0x90d130
        R.push((R.eax >>> 0)); // 861da7: push eax
        R.push(0x9870e8); // 861da8: push 0x9870e8
        R.push(0xae24d0); // 861dad: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 861db2: call 0x944c9f
        R.push(0x0); // 861db7: push 0
        R.push(0xae24d0); // 861db9: push 0xae24d0
        R.push(0x9870e0); // 861dbe: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 861dc3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 861dc8: add esp, 0x24
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 861dcb: lea ecx, [esp + 0x18]
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 861dcf: mov dword ptr [0xb67a34], 0
        R.push(0xae2c90); // 861dd9: push 0xae2c90
        R.push((R.ecx >>> 0)); // 861dde: push ecx
        R.ecx = (((R.ebp + 0x25) | 0)) | 0; // 861ddf: lea ecx, [ebp + 0x25]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 861de2: call 0x417c10
        pc = 0x861e14; continue; // 861de7: jmp 0x861e14
      case 0x861de9:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 861de9: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 861deb: mov ecx, dword ptr [0xde1f54]
        R.edx = (((R.ebp + 0x25) | 0)) | 0; // 861df1: lea edx, [ebp + 0x25]
        R.push((R.edx >>> 0)); // 861df4: push edx
        R.push((R.eax >>> 0)); // 861df5: push eax
        R.call(0x8cf0e0, { n: 2, thisEcx: true, calleeClean: true }); // 861df6: call 0x8cf0e0
        pc = 0x861e14; continue; // 861dfb: jmp 0x861e14
      case 0x861dfd:
        R.edx = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 861dfd: mov edx, dword ptr [esp + 0x27c]
        R.ecx = (((R.ebp + 0x25) | 0)) | 0; // 861e04: lea ecx, [ebp + 0x25]
        R.push((R.ecx >>> 0)); // 861e07: push ecx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 861e08: mov ecx, dword ptr [0xde1f54]
        R.push((R.edx >>> 0)); // 861e0e: push edx
        R.call(0x8cf470, { n: 2, thisEcx: true, calleeClean: true }); // 861e0f: call 0x8cf470
        pc = 0x861e14; continue;
      case 0x861e14:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 861e14: lea eax, [esp + 0x18]
        R.push(0xae2c90); // 861e18: push 0xae2c90
        R.push((R.eax >>> 0)); // 861e1d: push eax
        R.ecx = (((R.ebp + 0x25) | 0)) | 0; // 861e1e: lea ecx, [ebp + 0x25]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 861e21: call 0x417c10
        R.edi = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 861e26: mov edi, dword ptr [esp + 0x27c]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 861e2d: mov ecx, dword ptr [0xae1050]
        R.push(0xffffffff); // 861e33: push -1
        R.push(0x7ce); // 861e35: push 0x7ce
        R.push((R.edi >>> 0)); // 861e3a: push edi
        R.call(0x4d45f0, { n: 1, thisEcx: false, calleeClean: true }); // 861e3b: call 0x4d45f0
        R.push((R.eax >>> 0)); // 861e40: push eax
        R.push(0x1c); // 861e41: push 0x1c
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 861e43: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 861e48: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 861e4b: inc eax
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 861e4c: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 861e50: push eax
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 861e51: call 0x549f70
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 861e56: mov cx, word ptr [eax]
        R.push((R.edi >>> 0)); // 861e59: push edi
        R.m.w16(((R.esp + 0x24) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 861e5a: mov word ptr [esp + 0x24], cx
        R.call(0x669360, { n: 1, thisEcx: false, calleeClean: false }); // 861e5f: call 0x669360
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 861e64: movsx eax, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 861e67: add esp, 4
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 861e6a: lea edx, [eax + eax*8]
        R.eax = (R.m.u32(((R.edx * 8 + 0xb63d77) | 0) >>> 0)) | 0; // 861e6d: mov eax, dword ptr [edx*8 + 0xb63d77]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 861e74: test eax, eax
        if (R.zf) { pc = 0x861e83; continue; } // 861e76: je 0x861e83
        pc = 0x861e78; continue;
      case 0x861e78:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 861e78: mov bp, word ptr [0xae2c92]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.incdec(((R.ebp >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 861e7f: inc bp
        pc = 0x861e92; continue; // 861e81: jmp 0x861e92
      case 0x861e83:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 861e83: mov ax, word ptr [0xae2c92]
        R.m.w16(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 861e89: mov word ptr [esp + 0x18], ax
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 861e8e: mov ebp, dword ptr [esp + 0x18]
        pc = 0x861e92; continue;
      case 0x861e92:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 861e92: mov dl, byte ptr [esp + 0x16]
        R.sub(((R.edx >>> 0) & 0xff), 0x13, 8); // 861e96: cmp dl, 0x13
        if (!R.cL) { pc = 0x861ea3; continue; } // 861e99: jge 0x861ea3
        pc = 0x861e9b; continue;
      case 0x861e9b:
        R.fpush(3.0); // 861e9b: fld dword ptr [0x969584]
        pc = 0x861f06; continue; // 861ea1: jmp 0x861f06
      case 0x861ea3:
        R.sub(((R.edx >>> 0) & 0xff), 0x1d, 8); // 861ea3: cmp dl, 0x1d
        if (!R.cL) { pc = 0x861eb0; continue; } // 861ea6: jge 0x861eb0
        pc = 0x861ea8; continue;
      case 0x861ea8:
        R.fpush(4.0); // 861ea8: fld dword ptr [0x96d228]
        pc = 0x861f06; continue; // 861eae: jmp 0x861f06
      case 0x861eb0:
        R.sub(((R.edx >>> 0) & 0xff), 0x22, 8); // 861eb0: cmp dl, 0x22
        if (!R.cL) { pc = 0x861ee4; continue; } // 861eb3: jge 0x861ee4
        pc = 0x861eb5; continue;
      case 0x861eb5:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 861eb5: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 861eb8: test eax, eax
        if (R.zf) { pc = 0x861edc; continue; } // 861eba: je 0x861edc
        pc = 0x861ebc; continue;
      case 0x861ebc:
        R.sub(R.m.u8(((R.eax + 0xf) | 0) >>> 0), 0xf, 8); // 861ebc: cmp byte ptr [eax + 0xf], 0xf
        if (R.cLE) { pc = 0x861eca; continue; } // 861ec0: jle 0x861eca
        pc = 0x861ec2; continue;
      case 0x861ec2:
        R.fpush(3.0); // 861ec2: fld dword ptr [0x969584]
        pc = 0x861f06; continue; // 861ec8: jmp 0x861f06
      case 0x861eca:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 861eca: test eax, eax
        if (R.zf) { pc = 0x861edc; continue; } // 861ecc: je 0x861edc
        pc = 0x861ece; continue;
      case 0x861ece:
        R.sub(R.m.u8(((R.eax + 0x11) | 0) >>> 0), 0xf, 8); // 861ece: cmp byte ptr [eax + 0x11], 0xf
        if (R.cLE) { pc = 0x861edc; continue; } // 861ed2: jle 0x861edc
        pc = 0x861ed4; continue;
      case 0x861ed4:
        R.fpush(2.0); // 861ed4: fld dword ptr [0x9689a8]
        pc = 0x861f06; continue; // 861eda: jmp 0x861f06
      case 0x861edc:
        R.fpush(1.5); // 861edc: fld dword ptr [0x96b004]
        pc = 0x861f06; continue; // 861ee2: jmp 0x861f06
      case 0x861ee4:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 861ee4: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 861ee7: test eax, eax
        if (R.zf) { pc = 0x861f00; continue; } // 861ee9: je 0x861f00
        pc = 0x861eeb; continue;
      case 0x861eeb:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 861eeb: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 861eee: test eax, eax
        if (!R.zf) { pc = 0x861f00; continue; } // 861ef0: jne 0x861f00
        pc = 0x861ef2; continue;
      case 0x861ef2:
        R.sub(R.m.u8(((R.esi + 0x3d) | 0) >>> 0), 0xb, 8); // 861ef2: cmp byte ptr [esi + 0x3d], 0xb
        if (R.zf) { pc = 0x861f00; continue; } // 861ef6: je 0x861f00
        pc = 0x861ef8; continue;
      case 0x861ef8:
        R.fpush(4.0); // 861ef8: fld dword ptr [0x96d228]
        pc = 0x861f06; continue; // 861efe: jmp 0x861f06
      case 0x861f00:
        R.fpush(1.0); // 861f00: fld dword ptr [0x968e70]
        pc = 0x861f06; continue;
      case 0x861f06:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 861f06: mov eax, dword ptr [esp + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 861f0a: mov cl, byte ptr [eax + 0x1f]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 861f0d: test cl, cl
        if (!R.cLE) { pc = 0x861f1a; continue; } // 861f0f: jg 0x861f1a
        pc = 0x861f11; continue;
      case 0x861f11:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 861f11: mov ecx, dword ptr [esp + 0x24]
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), 0x0, 8); // 861f15: cmp byte ptr [ecx], 0
        if (R.cLE) { pc = 0x861f20; continue; } // 861f18: jle 0x861f20
        pc = 0x861f1a; continue;
      case 0x861f1a:
        R.st[0] = R.st[0] * 0.75; // 861f1a: fmul qword ptr [0x969040]
        pc = 0x861f20; continue;
      case 0x861f20:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 861f20: mov cl, byte ptr [eax + 0x1d]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 861f23: test cl, cl
        if (R.cLE) { pc = 0x861f35; continue; } // 861f25: jle 0x861f35
        pc = 0x861f27; continue;
      case 0x861f27:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 861f27: mov bl, byte ptr [esp + 0x17]
        R.fpop(); // 861f2b: fstp st(0)
        R.fpush(1.0); // 861f2d: fld dword ptr [0x968e70]
        pc = 0x861f8a; continue; // 861f33: jmp 0x861f8a
      case 0x861f35:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 861f35: mov bl, byte ptr [esp + 0x17]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 861f39: movsx eax, bl
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 861f3c: lea ecx, [eax + eax*2]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 861f3f: lea eax, [eax + ecx*8]
        R.ecx = (((R.m.u16(((R.esp + 0x48) | 0) >>> 0)) << 16 >> 16)) | 0; // 861f42: movsx ecx, word ptr [esp + 0x48]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 861f47: lea eax, [eax + eax*4]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 861f4a: mov dword ptr [esp + 0x40], ecx
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 861f4e: shl eax, 2
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 861f51: cmp ecx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 861f53: mov dword ptr [esp + 0x18], eax
        if (!R.cLE) { pc = 0x861f5d; continue; } // 861f57: jg 0x861f5d
        pc = 0x861f59; continue;
      case 0x861f59:
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 861f59: mov dword ptr [esp + 0x40], eax
        pc = 0x861f5d; continue;
      case 0x861f5d:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 861f5d: fild dword ptr [esp + 0x18]
        R.sub(((R.edx >>> 0) & 0xff), 0x20, 8); // 861f61: cmp dl, 0x20
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x40) | 0) >>> 0); // 861f64: fidiv dword ptr [esp + 0x40]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 861f68: fmulp st(1)
        if (!R.cL) { pc = 0x861f8a; continue; } // 861f6a: jge 0x861f8a
        pc = 0x861f6c; continue;
      case 0x861f6c:
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 861f6c: movsx eax, byte ptr [esi + 0x59]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 861f70: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 861f74: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.05; // 861f78: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] + 0.5; // 861f7e: fadd qword ptr [0x968968]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x34) | 0)); // 861f84: fmul dword ptr [esp + 0x34]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 861f88: faddp st(1)
        pc = 0x861f8a; continue;
      case 0x861f8a:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 861f8a: mov ecx, dword ptr [esp + 0x28]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 861f8e: test ecx, ecx
        if (R.zf) { pc = 0x8620a0; continue; } // 861f90: je 0x8620a0
        pc = 0x861f96; continue;
      case 0x861f96:
        R.eax = (((R.m.u8(((R.esp + 0x284) | 0) >>> 0)) << 24 >> 24)) | 0; // 861f96: movsx eax, byte ptr [esp + 0x284]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 861f9e: dec eax
        R.sub((R.eax >>> 0), 0x6, 32); // 861f9f: cmp eax, 6
        if (!R.cBE) { pc = 0x862007; continue; } // 861fa2: ja 0x862007
        pc = 0x861fa4; continue;
      case 0x861fa4:
        pc = [0x861fab, 0x862007, 0x861fbb, 0x861fb3, 0x861fbb, 0x861fe2, 0x861fff][R.eax >>> 0]; continue; // 861fa4: jmp dword ptr [eax*4 + 0x8626c4]
      case 0x861fab:
        R.st[0] = R.st[0] * 1.25; // 861fab: fmul qword ptr [0x968928]
        pc = 0x862007; continue; // 861fb1: jmp 0x862007
      case 0x861fb3:
        R.st[0] = R.st[0] * 0.5; // 861fb3: fmul qword ptr [0x968968]
        pc = 0x862007; continue; // 861fb9: jmp 0x862007
      case 0x861fbb:
        R.st[0] = R.st[0] * 0.75; // 861fbb: fmul qword ptr [0x969040]
        R.sub(((R.edx >>> 0) & 0xff), 0x18, 8); // 861fc1: cmp dl, 0x18
        if (!R.cL) { pc = 0x862007; continue; } // 861fc4: jge 0x862007
        pc = 0x861fc6; continue;
      case 0x861fc6:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 861fc6: cmp bl, 0xa
        if (R.cLE) { pc = 0x862007; continue; } // 861fc9: jle 0x862007
        pc = 0x861fcb; continue;
      case 0x861fcb:
        R.fcom(R.st[0], 2.0); // 861fcb: fcom qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 861fd1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 861fd3: test ah, 1
        if (R.zf) { pc = 0x862007; continue; } // 861fd6: je 0x862007
        pc = 0x861fd8; continue;
      case 0x861fd8:
        R.fpop(); // 861fd8: fstp st(0)
        R.fpush(2.0); // 861fda: fld dword ptr [0x9689a8]
        pc = 0x862007; continue; // 861fe0: jmp 0x862007
      case 0x861fe2:
        R.st[0] = R.st[0] * 0.5; // 861fe2: fmul qword ptr [0x968968]
        R.fcom(R.st[0], 2.0); // 861fe8: fcom qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 861fee: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 861ff0: test ah, 0x41
        if (!R.zf) { pc = 0x862007; continue; } // 861ff3: jne 0x862007
        pc = 0x861ff5; continue;
      case 0x861ff5:
        R.fpop(); // 861ff5: fstp st(0)
        R.fpush(2.0); // 861ff7: fld dword ptr [0x9689a8]
        pc = 0x862007; continue; // 861ffd: jmp 0x862007
      case 0x861fff:
        R.fpop(); // 861fff: fstp st(0)
        R.fpush(1.0); // 862001: fld dword ptr [0x968e70]
        pc = 0x862007; continue;
      case 0x862007:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 862007: mov di, word ptr [ecx + 0xb]
        R.sub(((R.edi >>> 0) & 0xffff), 0x8ca, 16); // 86200b: cmp di, 0x8ca
        if (R.cLE) { pc = 0x8620a0; continue; } // 862010: jle 0x8620a0
        pc = 0x862016; continue;
      case 0x862016:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 862016: movsx eax, bl
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 862019: movsx edx, di
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 86201c: lea ecx, [eax + eax*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 86201f: lea ecx, [ecx + ecx*8]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 862022: lea ecx, [ecx + ecx*2]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 862025: lea ecx, [ecx + ecx*4]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 862028: cmp edx, ecx
        if (R.cLE) { pc = 0x8620a0; continue; } // 86202a: jle 0x8620a0
        pc = 0x86202c; continue;
      case 0x86202c:
        R.sub(((R.edi >>> 0) & 0xffff), 0xcb2, 16); // 86202c: cmp di, 0xcb2
        if (R.cLE) { pc = 0x86206d; continue; } // 862031: jle 0x86206d
        pc = 0x862033; continue;
      case 0x862033:
        R.ecx = (((R.eax * 8) | 0)) | 0; // 862033: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86203a: sub ecx, eax
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 86203c: lea eax, [ecx + ecx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86203f: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 862042: lea eax, [eax + eax*4]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 862045: cmp edx, eax
        if (R.cLE) { pc = 0x86206d; continue; } // 862047: jle 0x86206d
        pc = 0x862049; continue;
      case 0x862049:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 862049: mov al, byte ptr [esp + 0x16]
        R.sub(((R.eax >>> 0) & 0xff), 0x1f, 8); // 86204d: cmp al, 0x1f
        if (!R.cL) { pc = 0x8620a0; continue; } // 86204f: jge 0x8620a0
        pc = 0x862051; continue;
      case 0x862051:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 862051: cmp al, 0x14
        if (R.cLE) { pc = 0x8620a0; continue; } // 862053: jle 0x8620a0
        pc = 0x862055; continue;
      case 0x862055:
        R.sub(R.m.u8(((R.esi + 0x59) | 0) >>> 0), 0xf, 8); // 862055: cmp byte ptr [esi + 0x59], 0xf
        if (!R.cL) { pc = 0x862065; continue; } // 862059: jge 0x862065
        pc = 0x86205b; continue;
      case 0x86205b:
        R.fpop(); // 86205b: fstp st(0)
        R.fpush(1.0); // 86205d: fld dword ptr [0x968e70]
        pc = 0x8620a0; continue; // 862063: jmp 0x8620a0
      case 0x862065:
        R.st[0] = R.st[0] - 2.0; // 862065: fsub qword ptr [0x968950]
        pc = 0x8620a0; continue; // 86206b: jmp 0x8620a0
      case 0x86206d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86206d: mov al, byte ptr [esp + 0x16]
        R.sub(((R.eax >>> 0) & 0xff), 0x13, 8); // 862071: cmp al, 0x13
        if (R.cLE) { pc = 0x86209a; continue; } // 862073: jle 0x86209a
        pc = 0x862075; continue;
      case 0x862075:
        R.sub(((R.eax >>> 0) & 0xff), 0x15, 8); // 862075: cmp al, 0x15
        if (R.cL) { pc = 0x86209a; continue; } // 862077: jl 0x86209a
        pc = 0x862079; continue;
      case 0x862079:
        R.sub(((R.eax >>> 0) & 0xff), 0x1b, 8); // 862079: cmp al, 0x1b
        if (!R.cL) { pc = 0x8620c7; continue; } // 86207b: jge 0x8620c7
        pc = 0x86207d; continue;
      case 0x86207d:
        R.sub(R.m.u8(((R.esi + 0x59) | 0) >>> 0), 0x5, 8); // 86207d: cmp byte ptr [esi + 0x59], 5
        if (!R.cL) { pc = 0x86208d; continue; } // 862081: jge 0x86208d
        pc = 0x862083; continue;
      case 0x862083:
        R.fpop(); // 862083: fstp st(0)
        R.fpush(1.0); // 862085: fld dword ptr [0x968e70]
        pc = 0x8620a0; continue; // 86208b: jmp 0x8620a0
      case 0x86208d:
        R.fcom(R.st[0], 3.0); // 86208d: fcom dword ptr [0x969584]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 862093: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 862095: test ah, 0x41
        if (!R.zf) { pc = 0x8620a0; continue; } // 862098: jne 0x8620a0
        pc = 0x86209a; continue;
      case 0x86209a:
        R.st[0] = R.st[0] - 1.0; // 86209a: fsub qword ptr [0x967890]
        pc = 0x8620a0; continue;
      case 0x8620a0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8620a0: mov al, byte ptr [esp + 0x3b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8620a4: test al, al
        if (R.zf) { pc = 0x862101; continue; } // 8620a6: je 0x862101
        pc = 0x8620a8; continue;
      case 0x8620a8:
        R.fcom(R.st[0], 3.0); // 8620a8: fcom qword ptr [0x968930]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8620ae: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8620b0: test ah, 1
        if (R.zf) { pc = 0x8620fb; continue; } // 8620b3: je 0x8620fb
        pc = 0x8620b5; continue;
      case 0x8620b5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8620b5: mov al, byte ptr [esp + 0x16]
        R.sub(((R.eax >>> 0) & 0xff), 0x1b, 8); // 8620b9: cmp al, 0x1b
        R.fpop(); // 8620bb: fstp st(0)
        if (!R.cL) { pc = 0x8620e7; continue; } // 8620bd: jge 0x8620e7
        pc = 0x8620bf; continue;
      case 0x8620bf:
        R.fpush(5.0); // 8620bf: fld dword ptr [0x968990]
        pc = 0x862101; continue; // 8620c5: jmp 0x862101
      case 0x8620c7:
        R.sub(((R.eax >>> 0) & 0xff), 0x1d, 8); // 8620c7: cmp al, 0x1d
        if (R.cLE) { pc = 0x8620a0; continue; } // 8620c9: jle 0x8620a0
        pc = 0x8620cb; continue;
      case 0x8620cb:
        R.sub(R.m.u8(((R.esp + 0x16) | 0) >>> 0), 0x20, 8); // 8620cb: cmp byte ptr [esp + 0x16], 0x20
        if (!R.cL) { pc = 0x8620a0; continue; } // 8620d0: jge 0x8620a0
        pc = 0x8620d2; continue;
      case 0x8620d2:
        R.fcom(R.st[0], 2.0); // 8620d2: fcom qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8620d8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8620da: test ah, 1
        if (R.zf) { pc = 0x8620a0; continue; } // 8620dd: je 0x8620a0
        pc = 0x8620df; continue;
      case 0x8620df:
        R.st[0] = R.st[0] + 1.0; // 8620df: fadd qword ptr [0x967890]
        pc = 0x8620a0; continue; // 8620e5: jmp 0x8620a0
      case 0x8620e7:
        R.sub(((R.eax >>> 0) & 0xff), 0x1e, 8); // 8620e7: cmp al, 0x1e
        if (!R.cL) { pc = 0x8620f3; continue; } // 8620e9: jge 0x8620f3
        pc = 0x8620eb; continue;
      case 0x8620eb:
        R.fpush(4.0); // 8620eb: fld dword ptr [0x96d228]
        pc = 0x862101; continue; // 8620f1: jmp 0x862101
      case 0x8620f3:
        R.fpush(3.0); // 8620f3: fld dword ptr [0x969584]
        pc = 0x862101; continue; // 8620f9: jmp 0x862101
      case 0x8620fb:
        R.st[0] = R.st[0] + 1.0; // 8620fb: fadd qword ptr [0x967890]
        pc = 0x862101; continue;
      case 0x862101:
        R.ecx = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 862101: mov ecx, dword ptr [esp + 0x27c]
        R.eax = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 862108: mov eax, dword ptr [ecx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86210b: test eax, eax
        if (R.zf) { pc = 0x86213e; continue; } // 86210d: je 0x86213e
        pc = 0x86210f; continue;
      case 0x86210f:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86210f: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf2fc) | 0) >>> 0)) | 0; // 862111: mov ecx, dword ptr [0x9cf2fc]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 862117: cmp eax, ecx
        if (R.zf) { pc = 0x862123; continue; } // 862119: je 0x862123
        pc = 0x86211b; continue;
      case 0x86211b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4dc) | 0) >>> 0), 32); // 86211b: cmp eax, dword ptr [0x9cf4dc]
        if (!R.zf) { pc = 0x86213e; continue; } // 862121: jne 0x86213e
        pc = 0x862123; continue;
      case 0x862123:
        R.st[0] = R.st[0] * 0.5; // 862123: fmul qword ptr [0x968968]
        R.fcom(R.st[0], 3.0); // 862129: fcom qword ptr [0x968930]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86212f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 862131: test ah, 0x41
        if (!R.zf) { pc = 0x86213e; continue; } // 862134: jne 0x86213e
        pc = 0x862136; continue;
      case 0x862136:
        R.fpop(); // 862136: fstp st(0)
        R.fpush(3.0); // 862138: fld dword ptr [0x969584]
        pc = 0x86213e; continue;
      case 0x86213e:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 86213e: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 500.0); R.fpop(); // 862142: fcomp dword ptr [0x96d1a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 862148: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 86214a: test ah, 1
        if (R.zf) { pc = 0x862166; continue; } // 86214d: je 0x862166
        pc = 0x86214f; continue;
      case 0x86214f:
        R.fcom(R.st[0], 2.0); // 86214f: fcom qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 862155: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 862157: test ah, 1
        if (!R.zf) { pc = 0x8621b4; continue; } // 86215a: jne 0x8621b4
        pc = 0x86215c; continue;
      case 0x86215c:
        R.fpop(); // 86215c: fstp st(0)
        R.fpush(2.0); // 86215e: fld qword ptr [0x968950]
        pc = 0x8621b4; continue; // 862164: jmp 0x8621b4
      case 0x862166:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 862166: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 1000.0); R.fpop(); // 86216a: fcomp dword ptr [0x96d2dc]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 862170: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 862172: test ah, 1
        if (R.zf) { pc = 0x86218e; continue; } // 862175: je 0x86218e
        pc = 0x862177; continue;
      case 0x862177:
        R.fcom(R.st[0], 3.0); // 862177: fcom qword ptr [0x968930]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86217d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 86217f: test ah, 1
        if (!R.zf) { pc = 0x8621b4; continue; } // 862182: jne 0x8621b4
        pc = 0x862184; continue;
      case 0x862184:
        R.fpop(); // 862184: fstp st(0)
        R.fpush(3.0); // 862186: fld qword ptr [0x968930]
        pc = 0x8621b4; continue; // 86218c: jmp 0x8621b4
      case 0x86218e:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 86218e: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 2000.0); R.fpop(); // 862192: fcomp dword ptr [0x96d404]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 862198: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 86219a: test ah, 1
        if (R.zf) { pc = 0x8621b4; continue; } // 86219d: je 0x8621b4
        pc = 0x86219f; continue;
      case 0x86219f:
        R.fcom(R.st[0], 4.0); // 86219f: fcom qword ptr [0x968938]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8621a5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8621a7: test ah, 1
        if (!R.zf) { pc = 0x8621b4; continue; } // 8621aa: jne 0x8621b4
        pc = 0x8621ac; continue;
      case 0x8621ac:
        R.fpop(); // 8621ac: fstp st(0)
        R.fpush(4.0); // 8621ae: fld qword ptr [0x968938]
        pc = 0x8621b4; continue;
      case 0x8621b4:
        R.eax = (((R.m.u8(((0xa83608) | 0) >>> 0)) << 24 >> 24)) | 0; // 8621b4: movsx eax, byte ptr [0xa83608]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 8621bb: mov dword ptr [esp + 0x4c], eax
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8621bf: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8621c0: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8621c4: fild dword ptr [esp + 0x18]
        R.fpush(R.st[1]); // 8621c8: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 8621ca: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8621cc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8621ce: test ah, 0x41
        if (!R.zf) { pc = 0x8621e1; continue; } // 8621d1: jne 0x8621e1
        pc = 0x8621d3; continue;
      case 0x8621d3:
        R.fpop(); // 8621d3: fstp st(0)
        R.fpush(R.m.s32(((R.esp + 0x4c) | 0) >>> 0)); // 8621d5: fild dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 1.0; // 8621d9: fsub dword ptr [0x968e70]
        pc = 0x8621f6; continue; // 8621df: jmp 0x8621f6
      case 0x8621e1:
        R.fcom(R.st[0], 1.0); // 8621e1: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8621e7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8621e9: test ah, 1
        if (R.zf) { pc = 0x8621f6; continue; } // 8621ec: je 0x8621f6
        pc = 0x8621ee; continue;
      case 0x8621ee:
        R.fpop(); // 8621ee: fstp st(0)
        R.fpush(1.0); // 8621f0: fld dword ptr [0x968e70]
        pc = 0x8621f6; continue;
      case 0x8621f6:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 8621f6: movsx ax, bl
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 8621fa: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 8621fd: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 862200: lea eax, [eax + eax*4]
        R.ecx = (((R.eax * 4 + 0x4e2) | 0)) | 0; // 862203: lea ecx, [eax*4 + 0x4e2]
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 86220a: mov eax, dword ptr [esi + 0x39]
        R.sub(R.m.u16(((R.esp + 0x48) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 86220d: cmp word ptr [esp + 0x48], cx
        if (R.cLE) { pc = 0x862265; continue; } // 862212: jle 0x862265
        pc = 0x862214; continue;
      case 0x862214:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 862214: test eax, eax
        if (!R.zf) { pc = 0x862253; continue; } // 862216: jne 0x862253
        pc = 0x862218; continue;
      case 0x862218:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 862218: cmp bl, 2
        if (!R.cL) { pc = 0x862253; continue; } // 86221b: jge 0x862253
        pc = 0x86221d; continue;
      case 0x86221d:
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 86221d: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 4.0; // 862221: fmul qword ptr [0x968938]
        R.ftol(); // 862227: call 0x945640
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 86222c: test al, al
        if (!R.zf) { pc = 0x862253; continue; } // 86222e: jne 0x862253
        pc = 0x862230; continue;
      case 0x862230:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 862230: mov eax, dword ptr [esp + 0x30]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 862234: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xc2, 8)) & 0xff) << 0)) | 0; // 862237: and dl, 0xc2
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x82, 8)) & 0xff) << 0)) | 0; // 86223a: or dl, 0x82
        R.m.w8(((R.eax + 0x35) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 86223d: mov byte ptr [eax + 0x35], dl
        pc = 0x862240; continue;
      case 0x862240:
        R.st[0] = R.st[0] + 1.0; // 862240: fadd qword ptr [0x967890]
        R.ftol(); // 862246: call 0x945640
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 86224b: mov ebx, dword ptr [esp + 0x30]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 86224f: add ebp, eax
        pc = 0x8622c9; continue; // 862251: jmp 0x8622c9
      case 0x862253:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 862253: mov eax, dword ptr [esp + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 862257: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xc2, 8)) & 0xff) << 0)) | 0; // 86225a: and cl, 0xc2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 86225d: or cl, 2
        R.m.w8(((R.eax + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 862260: mov byte ptr [eax + 0x35], cl
        pc = 0x862240; continue; // 862263: jmp 0x862240
      case 0x862265:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 862265: test eax, eax
        if (!R.zf) { pc = 0x8622ac; continue; } // 862267: jne 0x8622ac
        pc = 0x862269; continue;
      case 0x862269:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 862269: cmp bl, 2
        if (!R.cL) { pc = 0x8622ac; continue; } // 86226c: jge 0x8622ac
        pc = 0x86226e; continue;
      case 0x86226e:
        R.fpush(R.f32(((R.esp + 0x34) | 0))); // 86226e: fld dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 5.0; // 862272: fmul qword ptr [0x9688a0]
        R.ftol(); // 862278: call 0x945640
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 86227d: test al, al
        if (!R.zf) { pc = 0x8622ac; continue; } // 86227f: jne 0x8622ac
        pc = 0x862281; continue;
      case 0x862281:
        R.sub(R.m.u8(((R.esp + 0x16) | 0) >>> 0), 0x14, 8); // 862281: cmp byte ptr [esp + 0x16], 0x14
        if (R.cLE) { pc = 0x86229a; continue; } // 862286: jle 0x86229a
        pc = 0x862288; continue;
      case 0x862288:
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 862288: mov ebx, dword ptr [esp + 0x30]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86228c: mov dl, byte ptr [ebx + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xc2, 8)) & 0xff) << 0)) | 0; // 86228f: and dl, 0xc2
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x82, 8)) & 0xff) << 0)) | 0; // 862292: or dl, 0x82
        R.m.w8(((R.ebx + 0x35) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 862295: mov byte ptr [ebx + 0x35], dl
        pc = 0x8622bc; continue; // 862298: jmp 0x8622bc
      case 0x86229a:
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 86229a: mov ebx, dword ptr [esp + 0x30]
        R.fpop(); // 86229e: fstp st(0)
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8622a0: mov al, byte ptr [ebx + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xc1, 8)) & 0xff) << 0)) | 0; // 8622a3: and al, 0xc1
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 8622a5: or al, 1
        R.m.w8(((R.ebx + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8622a7: mov byte ptr [ebx + 0x35], al
        pc = 0x8622c9; continue; // 8622aa: jmp 0x8622c9
      case 0x8622ac:
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 8622ac: mov ebx, dword ptr [esp + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8622b0: mov cl, byte ptr [ebx + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xc2, 8)) & 0xff) << 0)) | 0; // 8622b3: and cl, 0xc2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 8622b6: or cl, 2
        R.m.w8(((R.ebx + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8622b9: mov byte ptr [ebx + 0x35], cl
        pc = 0x8622bc; continue;
      case 0x8622bc:
        R.st[0] = R.st[0] + 1.0; // 8622bc: fadd qword ptr [0x967890]
        R.ftol(); // 8622c2: call 0x945640
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 8622c7: add ebp, eax
        pc = 0x8622c9; continue;
      case 0x8622c9:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8622c9: mov edx, dword ptr [esp + 0x20]
        R.push((R.ebp >>> 0)); // 8622cd: push ebp
        R.push((R.edx >>> 0)); // 8622ce: push edx
        R.ecx = (((R.esp + 0x5c) | 0)) | 0; // 8622cf: lea ecx, [esp + 0x5c]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 8622d3: call 0x549ef0
        R.eax = (R.m.u32(((R.esi + 0x46) | 0) >>> 0)) | 0; // 8622d8: mov eax, dword ptr [esi + 0x46]
        R.ecx = (R.m.u32(((R.esi + 0x4a) | 0) >>> 0)) | 0; // 8622db: mov ecx, dword ptr [esi + 0x4a]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x56) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8622de: mov dx, word ptr [esp + 0x56]
        R.edi = (((R.esi + 0x46) | 0)) | 0; // 8622e3: lea edi, [esi + 0x46]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8622e6: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 8622ea: mov dword ptr [esp + 0x1c], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8622ee: mov cx, word ptr [esp + 0x1a]
        R.m.w8(((R.esp + 0x270) | 0) >>> 0, 0x1); // 8622f3: mov byte ptr [esp + 0x270], 1
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 8622fb: cmp cx, dx
        if (!R.cBE) { pc = 0x862312; continue; } // 8622fe: ja 0x862312
        pc = 0x862300; continue;
      case 0x862300:
        if (R.cf) { pc = 0x862364; continue; } // 862300: jb 0x862364
        pc = 0x862302; continue;
      case 0x862302:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 862302: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x54) | 0) >>> 0), 16); // 862304: cmp ax, word ptr [esp + 0x54]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 862309: setg dl
        R.eax = ((R.edx >>> 0)) | 0; // 86230c: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86230e: test eax, eax
        if (R.zf) { pc = 0x862364; continue; } // 862310: je 0x862364
        pc = 0x862312; continue;
      case 0x862312:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 862312: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 862318: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 862319: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86231e: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 862320: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x86234a; continue; } // 862325: je 0x86234a
        pc = 0x862327; continue;
      case 0x862327:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 862327: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 86232a: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 86232d: cmp cl, 5
        if (R.zf) { pc = 0x86234a; continue; } // 862330: je 0x86234a
        pc = 0x862332; continue;
      case 0x862332:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 862332: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 862335: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 86233b: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 86233e: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 862341: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 862343: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 862345: lea eax, [ecx + edx*4]
        pc = 0x86234c; continue; // 862348: jmp 0x86234c
      case 0x86234a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86234a: xor eax, eax
        pc = 0x86234c; continue;
      case 0x86234c:
        R.sub(R.m.u32(((R.esp + 0x27c) | 0) >>> 0), (R.eax >>> 0), 32); // 86234c: cmp dword ptr [esp + 0x27c], eax
        if (!R.zf) { pc = 0x862364; continue; } // 862353: jne 0x862364
        pc = 0x862355; continue;
      case 0x862355:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 862355: lea edx, [esp + 0x18]
        R.push((R.edi >>> 0)); // 862359: push edi
        R.push((R.edx >>> 0)); // 86235a: push edx
        R.ecx = (((R.esp + 0x5c) | 0)) | 0; // 86235b: lea ecx, [esp + 0x5c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86235f: call 0x417c10
        pc = 0x862364; continue;
      case 0x862364:
        R.eax = (((R.esp + 0x54) | 0)) | 0; // 862364: lea eax, [esp + 0x54]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 862368: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 86236c: push eax
        R.push((R.ecx >>> 0)); // 86236d: push ecx
        R.ecx = (((R.ebx + 0x2d) | 0)) | 0; // 86236e: lea ecx, [ebx + 0x2d]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 862371: call 0x417c10
        R.ebp = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 862376: mov ebp, dword ptr [esp + 0x30]
        pc = 0x86237a; continue;
      case 0x86237a:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 86237a: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86237e: test eax, eax
        if (R.zf) { pc = 0x86243d; continue; } // 862380: je 0x86243d
        pc = 0x862386; continue;
      case 0x862386:
        R.edx = ((R.eax >>> 0)) | 0; // 862386: mov edx, eax
        R.sub(R.m.u8(((R.edx + 0x15) | 0) >>> 0), 0xf, 8); // 862388: cmp byte ptr [edx + 0x15], 0xf
        if (R.cL) { pc = 0x8623b8; continue; } // 86238c: jl 0x8623b8
        pc = 0x86238e; continue;
      case 0x86238e:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 86238e: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x34) | 0)); // 862392: fmul dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.02500000037252903; // 862396: fmul dword ptr [0x96fe78]
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 86239c: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.02500000037252903; // 8623a0: fmul dword ptr [0x96fe78]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 8623a6: faddp st(1)
        R.st[0] = R.st[0] + 25.0; // 8623a8: fadd dword ptr [0x96af88]
        R.ftol(); // 8623ae: call 0x945640
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8623b3: mov dword ptr [ebp + 0x10], eax
        pc = 0x8623bf; continue; // 8623b6: jmp 0x8623bf
      case 0x8623b8:
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, 0xffffffff); // 8623b8: mov dword ptr [ebp + 0x10], 0xffffffff
        pc = 0x8623bf; continue;
      case 0x8623bf:
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8623bf: mov esi, dword ptr [esp + 0x28]
        R.sub(R.m.u8(((R.esi + 0x13) | 0) >>> 0), 0xf, 8); // 8623c3: cmp byte ptr [esi + 0x13], 0xf
        if (!R.cL) { pc = 0x8623de; continue; } // 8623c7: jge 0x8623de
        pc = 0x8623c9; continue;
      case 0x8623c9:
        R.sub(R.m.u8(((R.esi + 0x14) | 0) >>> 0), 0xf, 8); // 8623c9: cmp byte ptr [esi + 0x14], 0xf
        if (!R.cL) { pc = 0x8623de; continue; } // 8623cd: jge 0x8623de
        pc = 0x8623cf; continue;
      case 0x8623cf:
        R.sub(R.m.u8(((R.esi + 0x15) | 0) >>> 0), 0xf, 8); // 8623cf: cmp byte ptr [esi + 0x15], 0xf
        if (!R.cL) { pc = 0x8623de; continue; } // 8623d3: jge 0x8623de
        pc = 0x8623d5; continue;
      case 0x8623d5:
        R.m.w32(((R.ebp + 0x14) | 0) >>> 0, 0xffffffff); // 8623d5: mov dword ptr [ebp + 0x14], 0xffffffff
        pc = 0x862406; continue; // 8623dc: jmp 0x862406
      case 0x8623de:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 8623de: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x34) | 0)); // 8623e2: fmul dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.02500000037252903; // 8623e6: fmul dword ptr [0x96fe78]
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 8623ec: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.02500000037252903; // 8623f0: fmul dword ptr [0x96fe78]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 8623f6: faddp st(1)
        R.st[0] = R.st[0] + 25.0; // 8623f8: fadd dword ptr [0x96af88]
        R.ftol(); // 8623fe: call 0x945640
        R.m.w32(((R.ebp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 862403: mov dword ptr [ebp + 0x14], eax
        pc = 0x862406; continue;
      case 0x862406:
        R.sub(R.m.u8(((R.esi + 0xf) | 0) >>> 0), 0x14, 8); // 862406: cmp byte ptr [esi + 0xf], 0x14
        if (!R.zf) { pc = 0x862436; continue; } // 86240a: jne 0x862436
        pc = 0x86240c; continue;
      case 0x86240c:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 86240c: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x34) | 0)); // 862410: fmul dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.02500000037252903; // 862414: fmul dword ptr [0x96fe78]
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 86241a: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.02500000037252903; // 86241e: fmul dword ptr [0x96fe78]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 862424: faddp st(1)
        R.st[0] = R.st[0] + 25.0; // 862426: fadd dword ptr [0x96af88]
        R.ftol(); // 86242c: call 0x945640
        R.m.w32(((R.ebp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 862431: mov dword ptr [ebp + 0x18], eax
        pc = 0x86243d; continue; // 862434: jmp 0x86243d
      case 0x862436:
        R.m.w32(((R.ebp + 0x18) | 0) >>> 0, 0xffffffff); // 862436: mov dword ptr [ebp + 0x18], 0xffffffff
        pc = 0x86243d; continue;
      case 0x86243d:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 86243d: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 125.0); R.fpop(); // 862441: fcomp dword ptr [0x96d7c0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 862447: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 862449: test ah, 1
        if (R.zf) { pc = 0x862466; continue; } // 86244c: je 0x862466
        pc = 0x86244e; continue;
      case 0x86244e:
        R.eax = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 86244e: mov eax, dword ptr [esp + 0x27c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 862455: test eax, eax
        if (R.zf) { pc = 0x862466; continue; } // 862457: je 0x862466
        pc = 0x862459; continue;
      case 0x862459:
        R.sub(R.m.u8(((R.eax + 0x64) | 0) >>> 0), 0x2, 8); // 862459: cmp byte ptr [eax + 0x64], 2
        if (!R.zf) { pc = 0x862466; continue; } // 86245d: jne 0x862466
        pc = 0x86245f; continue;
      case 0x86245f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86245f: mov al, byte ptr [ebp + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x80, 8)) & 0xff) << 0)) | 0; // 862462: or al, 0x80
        pc = 0x862480; continue; // 862464: jmp 0x862480
      case 0x862466:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 862466: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 1250.0); R.fpop(); // 86246a: fcomp dword ptr [0x96fe74]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 862470: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 862472: test ah, 0x41
        if (!R.zf) { pc = 0x862483; continue; } // 862475: jne 0x862483
        pc = 0x862477; continue;
      case 0x862477:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 862477: mov al, byte ptr [ebp + 0x35]
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 86247a: test al, 0x80
        if (R.zf) { pc = 0x862483; continue; } // 86247c: je 0x862483
        pc = 0x86247e; continue;
      case 0x86247e:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x7f, 8)) & 0xff) << 0)) | 0; // 86247e: and al, 0x7f
        pc = 0x862480; continue;
      case 0x862480:
        R.m.w8(((R.ebp + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 862480: mov byte ptr [ebp + 0x35], al
        pc = 0x862483; continue;
      case 0x862483:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 862483: fld dword ptr [esp + 0x10]
        R.ftol(); // 862487: call 0x945640
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86248c: mov cl, byte ptr [ebp + 0x35]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 86248f: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 862493: mov dword ptr [ebp + 0xc], eax
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 862496: mov al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 862498: shl al, 2
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 86249b: fild dword ptr [esp + 0x18]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 86249f: movsx eax, al
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 8624a2: sar eax, 2
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8624a5: dec eax
        if (!R.zf) { pc = 0x8624ae; continue; } // 8624a6: jne 0x8624ae
        pc = 0x8624a8; continue;
      case 0x8624a8:
        R.st[0] = R.st[0] * 0.5; // 8624a8: fmul qword ptr [0x968968]
        pc = 0x8624ae; continue;
      case 0x8624ae:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x80, 8); // 8624ae: test cl, 0x80
        if (R.zf) { pc = 0x8624b9; continue; } // 8624b1: je 0x8624b9
        pc = 0x8624b3; continue;
      case 0x8624b3:
        R.st[0] = R.st[0] * 1.05; // 8624b3: fmul qword ptr [0x9689b8]
        pc = 0x8624b9; continue;
      case 0x8624b9:
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8624b9: mov edi, dword ptr [esp + 0x28]
        R.fpush(0.0); // 8624bd: fld dword ptr [0x968970]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8624c3: test edi, edi
        if (R.zf) { pc = 0x86259d; continue; } // 8624c5: je 0x86259d
        pc = 0x8624cb; continue;
      case 0x8624cb:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8624cb: xor esi, esi
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 8624cd: or ebx, 0xffffffff
        pc = 0x8624d0; continue;
      case 0x8624d0:
        R.ecx = (R.m.u32(((R.ebp + R.esi * 4 + 0x10) | 0) >>> 0)) | 0; // 8624d0: mov ecx, dword ptr [ebp + esi*4 + 0x10]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 8624d4: cmp ecx, ebx
        if (R.cLE) { pc = 0x862591; continue; } // 8624d6: jle 0x862591
        pc = 0x8624dc; continue;
      case 0x8624dc:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8624dc: test esi, esi
        if (R.cL) { pc = 0x862578; continue; } // 8624de: jl 0x862578
        pc = 0x8624e4; continue;
      case 0x8624e4:
        R.sub((R.esi >>> 0), 0x1, 32); // 8624e4: cmp esi, 1
        if (R.cLE) { pc = 0x86252a; continue; } // 8624e7: jle 0x86252a
        pc = 0x8624e9; continue;
      case 0x8624e9:
        R.sub((R.esi >>> 0), 0x2, 32); // 8624e9: cmp esi, 2
        if (!R.zf) { pc = 0x862578; continue; } // 8624ec: jne 0x862578
        pc = 0x8624f2; continue;
      case 0x8624f2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8624f2: mov al, byte ptr [edi + 0xf]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8624f5: cmp al, 0x14
        R.eax = (0x66666667) | 0; // 8624f7: mov eax, 0x66666667
        if (!R.zf) { pc = 0x862514; continue; } // 8624fc: jne 0x862514
        pc = 0x8624fe; continue;
      case 0x8624fe:
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8624fe: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 862500: sar edx, 2
        R.ecx = ((R.edx >>> 0)) | 0; // 862503: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 862505: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 862508: add edx, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 86250a: mov dword ptr [esp + 0x18], edx
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 86250e: fiadd dword ptr [esp + 0x18]
        pc = 0x862591; continue; // 862512: jmp 0x862591
      case 0x862514:
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 862514: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 862516: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 862519: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 86251b: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 86251e: add edx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 862520: mov dword ptr [esp + 0x18], edx
        R.st[0] = R.st[0] - R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 862524: fisub dword ptr [esp + 0x18]
        pc = 0x862591; continue; // 862528: jmp 0x862591
      case 0x86252a:
        R.sub(R.m.u8(((R.edi + 0x13) | 0) >>> 0), 0xf, 8); // 86252a: cmp byte ptr [edi + 0x13], 0xf
        if (!R.cL) { pc = 0x86255d; continue; } // 86252e: jge 0x86255d
        pc = 0x862530; continue;
      case 0x862530:
        R.sub(R.m.u8(((R.edi + 0x14) | 0) >>> 0), 0xf, 8); // 862530: cmp byte ptr [edi + 0x14], 0xf
        if (!R.cL) { pc = 0x86255d; continue; } // 862534: jge 0x86255d
        pc = 0x862536; continue;
      case 0x862536:
        R.sub(R.m.u8(((R.edi + 0x15) | 0) >>> 0), 0xf, 8); // 862536: cmp byte ptr [edi + 0x15], 0xf
        if (!R.cL) { pc = 0x86255d; continue; } // 86253a: jge 0x86255d
        pc = 0x86253c; continue;
      case 0x86253c:
        R.sub(R.m.u8(((R.edi + 0xf) | 0) >>> 0), 0x14, 8); // 86253c: cmp byte ptr [edi + 0xf], 0x14
        if (!R.zf) { pc = 0x862591; continue; } // 862540: jne 0x862591
        pc = 0x862542; continue;
      case 0x862542:
        R.eax = (0x66666667) | 0; // 862542: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 862547: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 862549: sar edx, 2
        R.ecx = ((R.edx >>> 0)) | 0; // 86254c: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 86254e: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 862551: add edx, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 862553: mov dword ptr [esp + 0x18], edx
        R.st[0] = R.st[0] - R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 862557: fisub dword ptr [esp + 0x18]
        pc = 0x862591; continue; // 86255b: jmp 0x862591
      case 0x86255d:
        R.eax = (0x66666667) | 0; // 86255d: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 862562: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 862564: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 862567: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 862569: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 86256c: add edx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 86256e: mov dword ptr [esp + 0x18], edx
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 862572: fiadd dword ptr [esp + 0x18]
        pc = 0x862591; continue; // 862576: jmp 0x862591
      case 0x862578:
        R.eax = (0x66666667) | 0; // 862578: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 86257d: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 86257f: sar edx, 2
        R.ecx = ((R.edx >>> 0)) | 0; // 862582: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 862584: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 862587: add edx, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 862589: mov dword ptr [esp + 0x18], edx
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 86258d: fiadd dword ptr [esp + 0x18]
        pc = 0x862591; continue;
      case 0x862591:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 862591: inc esi
        R.sub((R.esi >>> 0), 0x3, 32); // 862592: cmp esi, 3
        if (R.cL) { pc = 0x8624d0; continue; } // 862595: jl 0x8624d0
        pc = 0x86259b; continue;
      case 0x86259b:
        pc = 0x8625a0; continue; // 86259b: jmp 0x8625a0
      case 0x86259d:
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 86259d: or ebx, 0xffffffff
        pc = 0x8625a0; continue;
      case 0x8625a0:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8625a0: mov esi, dword ptr [esp + 0x24]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8625a4: xor ecx, ecx
        R.edx = (0x2625a0) | 0; // 8625a6: mov edx, 0x2625a0
        pc = 0x8625ab; continue;
      case 0x8625ab:
        R.sub(R.m.u8(((R.esi + R.ecx) | 0) >>> 0), 0x0, 8); // 8625ab: cmp byte ptr [esi + ecx], 0
        if (R.zf) { pc = 0x862625; continue; } // 8625af: je 0x862625
        pc = 0x8625b1; continue;
      case 0x8625b1:
        R.eax = ((R.ecx >>> 0)) | 0; // 8625b1: mov eax, ecx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8625b3: dec eax
        if (R.zf) { pc = 0x8625f7; continue; } // 8625b4: je 0x8625f7
        pc = 0x8625b6; continue;
      case 0x8625b6:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8625b6: dec eax
        R.eax = (R.m.u32(((R.ebp + 0x21) | 0) >>> 0)) | 0; // 8625b7: mov eax, dword ptr [ebp + 0x21]
        if (R.zf) { pc = 0x8625e7; continue; } // 8625ba: je 0x8625e7
        pc = 0x8625bc; continue;
      case 0x8625bc:
        R.sub((R.eax >>> 0), 0x7a120, 32); // 8625bc: cmp eax, 0x7a120
        if (!R.cL) { pc = 0x8625cf; continue; } // 8625c1: jge 0x8625cf
        pc = 0x8625c3; continue;
      case 0x8625c3:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 8625c3: fld dword ptr [esp + 0x10]
        pc = 0x8625c7; continue;
      case 0x8625c7:
        R.st[0] = R.st[0] * 0.06666667014360428; // 8625c7: fmul dword ptr [0x96d888]
        pc = 0x862623; continue; // 8625cd: jmp 0x862623
      case 0x8625cf:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 8625cf: fld dword ptr [esp + 0x10]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 8625d3: cmp eax, edx
        if (!R.cL) { pc = 0x8625df; continue; } // 8625d5: jge 0x8625df
        pc = 0x8625d7; continue;
      case 0x8625d7:
        R.st[0] = R.st[0] * 0.03999999910593033; // 8625d7: fmul dword ptr [0x96fe70]
        pc = 0x862623; continue; // 8625dd: jmp 0x862623
      case 0x8625df:
        R.st[0] = R.st[0] * 0.019999999552965164; // 8625df: fmul dword ptr [0x96fe6c]
        pc = 0x862623; continue; // 8625e5: jmp 0x862623
      case 0x8625e7:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 8625e7: fld dword ptr [esp + 0x10]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 8625eb: cmp eax, edx
        if (!R.cL) { pc = 0x8625c7; continue; } // 8625ed: jge 0x8625c7
        pc = 0x8625ef; continue;
      case 0x8625ef:
        R.st[0] = R.st[0] * 0.10000000149011612; // 8625ef: fmul dword ptr [0x96afc4]
        pc = 0x862623; continue; // 8625f5: jmp 0x862623
      case 0x8625f7:
        R.eax = (R.m.u32(((R.ebp + 0x21) | 0) >>> 0)) | 0; // 8625f7: mov eax, dword ptr [ebp + 0x21]
        R.sub((R.eax >>> 0), 0x7a120, 32); // 8625fa: cmp eax, 0x7a120
        if (!R.cL) { pc = 0x86260d; continue; } // 8625ff: jge 0x86260d
        pc = 0x862601; continue;
      case 0x862601:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 862601: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.10000000149011612; // 862605: fmul dword ptr [0x96afc4]
        pc = 0x862623; continue; // 86260b: jmp 0x862623
      case 0x86260d:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 86260d: fld dword ptr [esp + 0x10]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 862611: cmp eax, edx
        if (!R.cL) { pc = 0x86261d; continue; } // 862613: jge 0x86261d
        pc = 0x862615; continue;
      case 0x862615:
        R.st[0] = R.st[0] * 0.05000000074505806; // 862615: fmul dword ptr [0x96d61c]
        pc = 0x862623; continue; // 86261b: jmp 0x862623
      case 0x86261d:
        R.st[0] = R.st[0] * 0.013333333656191826; // 86261d: fmul dword ptr [0x96fe68]
        pc = 0x862623; continue;
      case 0x862623:
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 862623: faddp st(1)
        pc = 0x862625; continue;
      case 0x862625:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 862625: inc ecx
        R.sub((R.ecx >>> 0), 0x5, 32); // 862626: cmp ecx, 5
        if (R.cL) { pc = 0x8625ab; continue; } // 862629: jl 0x8625ab
        pc = 0x86262b; continue;
      case 0x86262b:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 86262b: test edi, edi
        if (!R.zf) { pc = 0x862648; continue; } // 86262d: jne 0x862648
        pc = 0x86262f; continue;
      case 0x86262f:
        R.m.w8(((R.ebp + 0x1d) | 0) >>> 0, 0x0); // 86262f: mov byte ptr [ebp + 0x1d], 0
        R.m.w8(((R.ebp + 0x1e) | 0) >>> 0, 0x0); // 862633: mov byte ptr [ebp + 0x1e], 0
        R.m.w8(((R.ebp + 0x1f) | 0) >>> 0, 0x0); // 862637: mov byte ptr [ebp + 0x1f], 0
        R.m.w8(((R.ebp + 0x20) | 0) >>> 0, 0x0); // 86263b: mov byte ptr [ebp + 0x20], 0
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 86263f: mov dword ptr [ebp + 0x10], ebx
        R.m.w32(((R.ebp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 862642: mov dword ptr [ebp + 0x14], ebx
        R.m.w32(((R.ebp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 862645: mov dword ptr [ebp + 0x18], ebx
        pc = 0x862648; continue;
      case 0x862648:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 862648: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.10000000149011612; // 86264c: fmul dword ptr [0x96afc4]
        R.edi = (R.pop()) | 0; // 862652: pop edi
        R.esi = (R.pop()) | 0; // 862653: pop esi
        R.ebp = (R.pop()) | 0; // 862654: pop ebp
        R.ebx = (R.pop()) | 0; // 862655: pop ebx
        R.m.wf32(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 862656: fstp dword ptr [esp + 0x30]
        R.fcom(R.st[0], R.f32(((R.esp + 0x30) | 0))); // 86265a: fcom dword ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 86265e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 862660: test ah, 0x41
        if (!R.zf) { pc = 0x86266b; continue; } // 862663: jne 0x86266b
        pc = 0x862665; continue;
      case 0x862665:
        R.fpop(); // 862665: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x30) | 0))); // 862667: fld dword ptr [esp + 0x30]
        pc = 0x86266b; continue;
      case 0x86266b:
        R.st[0] = R.st[0] + R.st[1]; // 86266b: fadd st(1)
        R.ftol(); // 86266d: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 862672: mov ecx, dword ptr [esp + 0x258]
        R.fpop(); // 862679: fstp st(0)
        /* fs */ // 86267b: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x264, 32)) | 0; // 862682: add esp, 0x264
        return R.ret(7); // 862688: ret 0x1c
      default: throw new Error(`f_85fc50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
