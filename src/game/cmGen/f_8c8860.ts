// 0x8c8860 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4cf5f0=2tc, 4cf6d0=1tc, 4d1600=6tc, 5408c0=2, 541f90=0, 5b7d20=1, 68d020=0t, 68d040=0t, 68d080=0t, 68d0d0=2tc, 68d1b0=0t, 6e2f20=15, 840d80=6tc, 846920=6tcf, 8c5cf0=3tc, 8c5e40=2tc, 8c5fc0=2tc, 8ce990=4tc, 8e5680=0t, 8e78f0=3tc, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c8860(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c8860;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c8860:
        R.push(0xffffffff); // 8c8860: push -1
        R.push(0x963e07); // 8c8862: push 0x963e07
        R.eax = (0) | 0; // 8c8867: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8c886d: push eax
        /* fs */ // 8c886e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x118, 32)) | 0; // 8c8875: sub esp, 0x118
        R.push((R.ebx >>> 0)); // 8c887b: push ebx
        R.push((R.ebp >>> 0)); // 8c887c: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x134) | 0) >>> 0)) | 0; // 8c887d: mov ebp, dword ptr [esp + 0x134]
        R.push((R.esi >>> 0)); // 8c8884: push esi
        R.push((R.edi >>> 0)); // 8c8885: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8c8886: mov edi, ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c8888: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8c888e: push ebp
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.edi >>> 0)); // 8c888f: mov dword ptr [esp + 0x58], edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c8893: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8898: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c889a: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c88b9; continue; } // 8c889f: je 0x8c88b9
        pc = 0x8c88a1; continue;
      case 0x8c88a1:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c88a1: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c88a4: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c88aa: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c88ad: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c88b0: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c88b2: add edx, eax
        R.esi = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c88b4: lea esi, [edx + ecx*4]
        pc = 0x8c88bb; continue; // 8c88b7: jmp 0x8c88bb
      case 0x8c88b9:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8c88b9: xor esi, esi
        pc = 0x8c88bb; continue;
      case 0x8c88bb:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8c88bb: lea ecx, [esp + 0x3c]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 8c88bf: mov dword ptr [esp + 0x14], esi
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 8c88c3: call 0x68d020
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c88c8: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c88ce: push esi
        R.push((R.ebp >>> 0)); // 8c88cf: push ebp
        R.m.w32(((R.esp + 0x138) | 0) >>> 0, 0x0); // 8c88d0: mov dword ptr [esp + 0x138], 0
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 8c88db: call 0x4cf5f0
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c88e0: mov ecx, dword ptr [edi + 0x856]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.eax >>> 0)); // 8c88e6: mov dword ptr [esp + 0x58], eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c88ea: mov eax, dword ptr [esi]
        R.ebx = (R.m.u32(((R.ecx + 0xdc) | 0) >>> 0)) | 0; // 8c88ec: mov ebx, dword ptr [ecx + 0xdc]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c88f2: lea edx, [eax + eax*8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + R.edx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c88f5: mov al, byte ptr [ebx + edx + 4]
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 8c88f9: add ebx, edx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c88fb: test al, al
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 8c88fd: mov dword ptr [esp + 0x20], ebx
        if (!R.zf) { pc = 0x8c891e; continue; } // 8c8901: jne 0x8c891e
        pc = 0x8c8903; continue;
      case 0x8c8903:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8c8903: lea ecx, [esp + 0x3c]
        R.m.w32(((R.esp + 0x130) | 0) >>> 0, 0xffffffff); // 8c8907: mov dword ptr [esp + 0x130], 0xffffffff
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 8c8912: call 0x68d040
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c8917: xor eax, eax
        pc = 0x8c8f88; continue; // 8c8919: jmp 0x8c8f88
      case 0x8c891e:
        R.ecx = (R.m.u32(((R.esp + 0x138) | 0) >>> 0)) | 0; // 8c891e: mov ecx, dword ptr [esp + 0x138]
        R.eax = (((R.esp + 0x60) | 0)) | 0; // 8c8925: lea eax, [esp + 0x60]
        R.push(0x0); // 8c8929: push 0
        R.push((R.eax >>> 0)); // 8c892b: push eax
        R.push((R.ecx >>> 0)); // 8c892c: push ecx
        R.call(0x541f90, { n: 0, thisEcx: false, calleeClean: false }); // 8c892d: call 0x541f90
        R.push(0x41); // 8c8932: push 0x41
        R.call(0x944cf1, { n: 4, thisEcx: false, calleeClean: false }); // 8c8934: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8c8939: add esp, 0x10
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 8c893c: mov dword ptr [esp + 0x24], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8940: test eax, eax
        R.m.w8(((R.esp + 0x130) | 0) >>> 0, 0x1); // 8c8942: mov byte ptr [esp + 0x130], 1
        if (R.zf) { pc = 0x8c8957; continue; } // 8c894a: je 0x8c8957
        pc = 0x8c894c; continue;
      case 0x8c894c:
        R.ecx = ((R.eax >>> 0)) | 0; // 8c894c: mov ecx, eax
        R.call(0x8e5680, { n: 0, thisEcx: true, calleeClean: false }); // 8c894e: call 0x8e5680
        R.edi = ((R.eax >>> 0)) | 0; // 8c8953: mov edi, eax
        pc = 0x8c8959; continue; // 8c8955: jmp 0x8c8959
      case 0x8c8957:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8c8957: xor edi, edi
        pc = 0x8c8959; continue;
      case 0x8c8959:
        R.esi = (R.m.u32(((R.esp + 0x14c) | 0) >>> 0)) | 0; // 8c8959: mov esi, dword ptr [esp + 0x14c]
        R.eax = (R.m.u32(((R.esp + 0x138) | 0) >>> 0)) | 0; // 8c8960: mov eax, dword ptr [esp + 0x138]
        R.edx = (R.m.u32(((R.esp + 0x144) | 0) >>> 0)) | 0; // 8c8967: mov edx, dword ptr [esp + 0x144]
        R.push((R.esi >>> 0)); // 8c896e: push esi
        R.push((R.eax >>> 0)); // 8c896f: push eax
        R.push((R.ebp >>> 0)); // 8c8970: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 8c8971: mov ecx, edi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edi >>> 0)); // 8c8973: mov dword ptr [esp + 0x38], edi
        R.m.w8(((R.esp + 0x13c) | 0) >>> 0, 0x0); // 8c8977: mov byte ptr [esp + 0x13c], 0
        R.m.w32(((R.edx) | 0) >>> 0, (R.edi >>> 0)); // 8c897f: mov dword ptr [edx], edi
        R.call(0x8e78f0, { n: 3, thisEcx: true, calleeClean: true }); // 8c8981: call 0x8e78f0
        R.fpush(R.m.s32(((R.esp + 0x14c) | 0) >>> 0)); // 8c8986: fild dword ptr [esp + 0x14c]
        R.ecx = (R.m.u32(((R.esp + 0x148) | 0) >>> 0)) | 0; // 8c898d: mov ecx, dword ptr [esp + 0x148]
        R.st[0] = R.st[0] * 1.1; // 8c8994: fmul qword ptr [0x9689c0]
        R.m.w8(((R.ecx) | 0) >>> 0, 0x32); // 8c899a: mov byte ptr [ecx], 0x32
        R.m.w32(((R.edi + 0x1b) | 0) >>> 0, (R.esi >>> 0)); // 8c899d: mov dword ptr [edi + 0x1b], esi
        R.ftol(); // 8c89a0: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8c89a5: mov ebp, dword ptr [esp + 0x24]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 8c89a9: or cl, 0xff
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 8c89ac: mov dword ptr [esp + 0x28], eax
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c89b0: mov byte ptr [esp + 0x11], cl
        pc = 0x8c89c2; continue; // 8c89b4: jmp 0x8c89c2
      case 0x8c89b6:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c89b6: mov ebx, dword ptr [esp + 0x20]
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8c89ba: mov edi, dword ptr [esp + 0x2c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c89be: mov cl, byte ptr [esp + 0x11]
        pc = 0x8c89c2; continue;
      case 0x8c89c2:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8c89c2: mov eax, dword ptr [edi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c89c5: test eax, eax
        if (R.zf) { pc = 0x8c89d3; continue; } // 8c89c7: je 0x8c89d3
        pc = 0x8c89c9; continue;
      case 0x8c89c9:
        R.sub(R.m.u16(((R.eax) | 0) >>> 0), 0x3, 16); // 8c89c9: cmp word ptr [eax], 3
        if (R.zf) { pc = 0x8c8f6f; continue; } // 8c89cd: je 0x8c8f6f
        pc = 0x8c89d3; continue;
      case 0x8c89d3:
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 8c89d3: cmp cl, 0xff
        if (R.zf) { pc = 0x8c8a42; continue; } // 8c89d6: je 0x8c8a42
        pc = 0x8c89d8; continue;
      case 0x8c89d8:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c89d8: movsx eax, cl
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c89db: mov ecx, dword ptr [ebx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c89dd: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 8c89e0: lea eax, [eax + edx*4]
        R.eax = (R.m.u32(((R.eax + R.ecx + 0xf) | 0) >>> 0)) | 0; // 8c89e3: mov eax, dword ptr [eax + ecx + 0xf]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 8c89e7: cmp eax, -1
        if (R.cLE) { pc = 0x8c8f5d; continue; } // 8c89ea: jle 0x8c8f5d
        pc = 0x8c89f0; continue;
      case 0x8c89f0:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c89f0: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c89f6: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c89f9: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c89fc: mov edx, dword ptr [esp + 0x14]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c8a00: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c8a03: lea eax, [ecx + eax*2]
        R.sub(R.m.u32(((R.eax + 0x39) | 0) >>> 0), (R.edx >>> 0), 32); // 8c8a06: cmp dword ptr [eax + 0x39], edx
        if (R.zf) { pc = 0x8c8f5d; continue; } // 8c8a09: je 0x8c8f5d
        pc = 0x8c8a0f; continue;
      case 0x8c8a0f:
        R.esi = ((R.eax >>> 0)) | 0; // 8c8a0f: mov esi, eax
        pc = 0x8c8a11; continue;
      case 0x8c8a11:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c8a11: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c8a17: push esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 8c8a18: mov dword ptr [esp + 0x1c], esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c8a1c: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8a21: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c8a23: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c8a5e; continue; } // 8c8a28: je 0x8c8a5e
        pc = 0x8c8a2a; continue;
      case 0x8c8a2a:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c8a2a: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c8a2d: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c8a33: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c8a36: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c8a39: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c8a3b: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c8a3d: lea eax, [ecx + edx*4]
        pc = 0x8c8a60; continue; // 8c8a40: jmp 0x8c8a60
      case 0x8c8a42:
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 8c8a42: mov eax, dword ptr [esp + 0x58]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c8a46: mov cl, byte ptr [eax + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 8c8a49: and cl, 0xf0
        R.sub(((R.ecx >>> 0) & 0xff), 0x70, 8); // 8c8a4c: cmp cl, 0x70
        if (R.zf) { pc = 0x8c8f5d; continue; } // 8c8a4f: je 0x8c8f5d
        pc = 0x8c8a55; continue;
      case 0x8c8a55:
        R.esi = (R.m.u32(((R.esp + 0x13c) | 0) >>> 0)) | 0; // 8c8a55: mov esi, dword ptr [esp + 0x13c]
        pc = 0x8c8a11; continue; // 8c8a5c: jmp 0x8c8a11
      case 0x8c8a5e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c8a5e: xor eax, eax
        pc = 0x8c8a60; continue;
      case 0x8c8a60:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c8a60: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 8c8a66: push eax
        R.push((R.esi >>> 0)); // 8c8a67: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 8c8a68: call 0x4cf5f0
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 8c8a6d: mov dword ptr [esp + 0x38], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 8c8a71: or al, 0xff
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c8a73: mov byte ptr [esp + 0x12], al
        pc = 0x8c8a77; continue;
      case 0x8c8a77:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 8c8a77: cmp al, 0xff
        if (!R.zf) { pc = 0x8c8b78; continue; } // 8c8a79: jne 0x8c8b78
        pc = 0x8c8a7f; continue;
      case 0x8c8a7f:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8c8a7f: mov eax, dword ptr [esi + 0x61]
        R.ebx = (((R.esi + 0x61) | 0)) | 0; // 8c8a82: lea ebx, [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8a85: test eax, eax
        if (R.zf) { pc = 0x8c8edb; continue; } // 8c8a87: je 0x8c8edb
        pc = 0x8c8a8d; continue;
      case 0x8c8a8d:
        R.push((R.eax >>> 0)); // 8c8a8d: push eax
        R.call(0x5b7d20, { n: 1, thisEcx: false, calleeClean: false }); // 8c8a8e: call 0x5b7d20
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 8c8a93: mov dword ptr [esp + 0x34], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c8a97: mov al, byte ptr [esp + 0x15]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c8a9b: add esp, 4
        R.edi = (0x4800) | 0; // 8c8a9e: mov edi, 0x4800
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 8c8aa3: cmp al, 0xff
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 8c8aa5: mov dword ptr [esp + 0x1c], edi
        if (!R.zf) { pc = 0x8c8abb; continue; } // 8c8aa9: jne 0x8c8abb
        pc = 0x8c8aab; continue;
      case 0x8c8aab:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8c8aab: mov edx, dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c8aaf: mov al, byte ptr [edx + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8c8ab2: shr al, 4
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c8ab5: mov byte ptr [esp + 0x13], al
        pc = 0x8c8ad8; continue; // 8c8ab9: jmp 0x8c8ad8
      case 0x8c8abb:
        R.eax = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c8abb: movsx eax, byte ptr [esp + 0x11]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c8ac0: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 8c8ac3: lea edx, [eax + ecx*4]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c8ac6: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c8aca: mov ecx, dword ptr [eax]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c8acc: mov al, byte ptr [edx + ecx + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 8c8ad0: shr al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 8c8ad2: and al, 0xf
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c8ad4: mov byte ptr [esp + 0x13], al
        pc = 0x8c8ad8; continue;
      case 0x8c8ad8:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c8ad8: cmp al, 2
        if (R.zf) { pc = 0x8c8ae9; continue; } // 8c8ada: je 0x8c8ae9
        pc = 0x8c8adc; continue;
      case 0x8c8adc:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8c8adc: cmp al, 3
        if (R.zf) { pc = 0x8c8ae9; continue; } // 8c8ade: je 0x8c8ae9
        pc = 0x8c8ae0; continue;
      case 0x8c8ae0:
        R.edi = (0x4900) | 0; // 8c8ae0: mov edi, 0x4900
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 8c8ae5: mov dword ptr [esp + 0x1c], edi
        pc = 0x8c8ae9; continue;
      case 0x8c8ae9:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 8c8ae9: cmp al, 5
        if (R.zf) { pc = 0x8c8b41; continue; } // 8c8aeb: je 0x8c8b41
        pc = 0x8c8aed; continue;
      case 0x8c8aed:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c8aed: mov edx, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c8af1: mov ecx, dword ptr [esp + 0x18]
        R.edi = (R.logic((R.edi >>> 0) | 0x80, 32)) | 0; // 8c8af5: or edi, 0x80
        R.eax = (R.m.u32(((R.edx + 0xcf) | 0) >>> 0)) | 0; // 8c8afb: mov eax, dword ptr [edx + 0xcf]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 8c8b01: mov dword ptr [esp + 0x1c], edi
        R.push((R.eax >>> 0)); // 8c8b05: push eax
        R.push((R.ecx >>> 0)); // 8c8b06: push ecx
        R.call(0x5408c0, { n: 2, thisEcx: false, calleeClean: false }); // 8c8b07: call 0x5408c0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c8b0c: movsx eax, al
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c8b0f: add esp, 8
        R.sub((R.eax >>> 0), 0x4, 32); // 8c8b12: cmp eax, 4
        if (!R.cBE) { pc = 0x8c8b43; continue; } // 8c8b15: ja 0x8c8b43
        pc = 0x8c8b17; continue;
      case 0x8c8b17:
        pc = [0x8c8b1e, 0x8c8b25, 0x8c8b2c, 0x8c8b33, 0x8c8b3a][R.eax >>> 0]; continue; // 8c8b17: jmp dword ptr [eax*4 + 0x8c8fa4]
      case 0x8c8b1e:
        R.ebp = ((R.edi >>> 0)) | 0; // 8c8b1e: mov ebp, edi
        R.ebp = (R.logic((R.ebp >>> 0) | 0x40, 32)) | 0; // 8c8b20: or ebp, 0x40
        pc = 0x8c8b43; continue; // 8c8b23: jmp 0x8c8b43
      case 0x8c8b25:
        R.ebp = ((R.edi >>> 0)) | 0; // 8c8b25: mov ebp, edi
        R.ebp = (R.logic((R.ebp >>> 0) | 0x50, 32)) | 0; // 8c8b27: or ebp, 0x50
        pc = 0x8c8b43; continue; // 8c8b2a: jmp 0x8c8b43
      case 0x8c8b2c:
        R.ebp = ((R.edi >>> 0)) | 0; // 8c8b2c: mov ebp, edi
        R.ebp = (R.logic((R.ebp >>> 0) | 0x10, 32)) | 0; // 8c8b2e: or ebp, 0x10
        pc = 0x8c8b43; continue; // 8c8b31: jmp 0x8c8b43
      case 0x8c8b33:
        R.ebp = ((R.edi >>> 0)) | 0; // 8c8b33: mov ebp, edi
        R.ebp = (R.logic((R.ebp >>> 0) | 0x30, 32)) | 0; // 8c8b35: or ebp, 0x30
        pc = 0x8c8b43; continue; // 8c8b38: jmp 0x8c8b43
      case 0x8c8b3a:
        R.ebp = ((R.edi >>> 0)) | 0; // 8c8b3a: mov ebp, edi
        R.ebp = (R.logic((R.ebp >>> 0) | 0x20, 32)) | 0; // 8c8b3c: or ebp, 0x20
        pc = 0x8c8b43; continue; // 8c8b3f: jmp 0x8c8b43
      case 0x8c8b41:
        R.ebp = ((R.edi >>> 0)) | 0; // 8c8b41: mov ebp, edi
        pc = 0x8c8b43; continue;
      case 0x8c8b43:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c8b43: mov edx, dword ptr [esp + 0x14]
        R.push(0x0); // 8c8b47: push 0
        R.push(0x0); // 8c8b49: push 0
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8c8b4b: mov eax, dword ptr [esp + 0x38]
        R.push(0x0); // 8c8b4f: push 0
        R.push(0x0); // 8c8b51: push 0
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c8b53: mov ecx, dword ptr [ebx]
        R.push(0x0); // 8c8b55: push 0
        R.push(0x0); // 8c8b57: push 0
        R.push(0xffffffff); // 8c8b59: push -1
        R.push(0x0); // 8c8b5b: push 0
        R.push(0x0); // 8c8b5d: push 0
        R.push((R.edx >>> 0)); // 8c8b5f: push edx
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 8c8b60: mov edx, dword ptr [esp + 0x40]
        R.push((R.ebp >>> 0)); // 8c8b64: push ebp
        R.push((R.eax >>> 0)); // 8c8b65: push eax
        R.push(0x0); // 8c8b66: push 0
        R.push((R.ecx >>> 0)); // 8c8b68: push ecx
        R.push((R.edx >>> 0)); // 8c8b69: push edx
        R.call(0x6e2f20, { n: 15, thisEcx: false, calleeClean: false }); // 8c8b6a: call 0x6e2f20
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 8c8b6f: add esp, 0x3c
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 8c8b72: mov dword ptr [esp + 0x34], eax
        pc = 0x8c8bbf; continue; // 8c8b76: jmp 0x8c8bbf
      case 0x8c8b78:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c8b78: movsx eax, al
        R.esi = (R.m.u32(((R.esp + R.eax * 4 + 0x60) | 0) >>> 0)) | 0; // 8c8b7b: mov esi, dword ptr [esp + eax*4 + 0x60]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8c8b7f: test esi, esi
        if (R.zf) { pc = 0x8c8edb; continue; } // 8c8b81: je 0x8c8edb
        pc = 0x8c8b87; continue;
      case 0x8c8b87:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c8b87: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8c8b89: mov eax, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8c8b8e: cmp ecx, eax
        if (!R.cL) { pc = 0x8c8edb; continue; } // 8c8b90: jge 0x8c8edb
        pc = 0x8c8b96; continue;
      case 0x8c8b96:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8c8b96: mov eax, dword ptr [esi + 0x61]
        R.ebx = (((R.esi + 0x61) | 0)) | 0; // 8c8b99: lea ebx, [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8b9c: test eax, eax
        if (R.zf) { pc = 0x8c8edb; continue; } // 8c8b9e: je 0x8c8edb
        pc = 0x8c8ba4; continue;
      case 0x8c8ba4:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 0xff, 8); // 8c8ba4: cmp byte ptr [esp + 0x12], 0xff
        if (R.cLE) { pc = 0x8c8bbf; continue; } // 8c8ba9: jle 0x8c8bbf
        pc = 0x8c8bab; continue;
      case 0x8c8bab:
        R.push((R.eax >>> 0)); // 8c8bab: push eax
        R.call(0x5b7d20, { n: 1, thisEcx: false, calleeClean: false }); // 8c8bac: call 0x5b7d20
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c8bb1: add esp, 4
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x30) | 0) >>> 0), 16); // 8c8bb4: cmp ax, word ptr [esp + 0x30]
        if (!R.zf) { pc = 0x8c8edb; continue; } // 8c8bb9: jne 0x8c8edb
        pc = 0x8c8bbf; continue;
      case 0x8c8bbf:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c8bbf: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c8bc3: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 8c8bc9: push edx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c8bca: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8bcf: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c8bd1: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c8bf0; continue; } // 8c8bd6: je 0x8c8bf0
        pc = 0x8c8bd8; continue;
      case 0x8c8bd8:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c8bd8: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c8bdb: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c8be1: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c8be4: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c8be7: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c8be9: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c8beb: lea eax, [edx + ecx*4]
        pc = 0x8c8bf2; continue; // 8c8bee: jmp 0x8c8bf2
      case 0x8c8bf0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c8bf0: xor eax, eax
        pc = 0x8c8bf2; continue;
      case 0x8c8bf2:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c8bf2: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 8c8bf8: push eax
        R.push((R.esi >>> 0)); // 8c8bf9: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 8c8bfa: call 0x4cf5f0
        R.edi = ((R.eax >>> 0)) | 0; // 8c8bff: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c8c01: test edi, edi
        if (R.zf) { pc = 0x8c8edb; continue; } // 8c8c03: je 0x8c8edb
        pc = 0x8c8c09; continue;
      case 0x8c8c09:
        R.eax = (R.m.u32(((R.esp + 0x138) | 0) >>> 0)) | 0; // 8c8c09: mov eax, dword ptr [esp + 0x138]
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8c8c10: mov ecx, dword ptr [esi + 0x39]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8c8c13: cmp ecx, eax
        if (!R.zf) { pc = 0x8c8edb; continue; } // 8c8c15: jne 0x8c8edb
        pc = 0x8c8c1b; continue;
      case 0x8c8c1b:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c8c1b: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c8c21: push esi
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 8c8c22: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8c27: test eax, eax
        if (!R.zf) { pc = 0x8c8edb; continue; } // 8c8c29: jne 0x8c8edb
        pc = 0x8c8c2f; continue;
      case 0x8c8c2f:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c8c2f: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 8c8c31: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c8c37: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c8c3a: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c8c3d: sub ecx, eax
        R.logic(R.m.u8(((R.ecx + R.edx + 0xb) | 0) >>> 0) & 0x30, 8); // 8c8c3f: test byte ptr [ecx + edx + 0xb], 0x30
        if (!R.zf) { pc = 0x8c8edb; continue; } // 8c8c44: jne 0x8c8edb
        pc = 0x8c8c4a; continue;
      case 0x8c8c4a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c8c4a: mov al, byte ptr [edi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c8c4d: and al, 0x3f
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 8c8c4f: cmp al, 5
        if (R.zf) { pc = 0x8c8edb; continue; } // 8c8c51: je 0x8c8edb
        pc = 0x8c8c57; continue;
      case 0x8c8c57:
        R.ecx = (R.m.u32(((R.esp + 0x138) | 0) >>> 0)) | 0; // 8c8c57: mov ecx, dword ptr [esp + 0x138]
        R.push(0x1); // 8c8c5e: push 1
        R.push(0x1); // 8c8c60: push 1
        R.push(0x0); // 8c8c62: push 0
        R.push((R.esi >>> 0)); // 8c8c64: push esi
        R.push(0x0); // 8c8c65: push 0
        R.push((R.ecx >>> 0)); // 8c8c67: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c8c68: mov ecx, dword ptr [0xae1050]
        R.call(0x4d1600, { n: 6, thisEcx: true, calleeClean: true }); // 8c8c6e: call 0x4d1600
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x28) | 0) >>> 0), 32); // 8c8c73: cmp eax, dword ptr [esp + 0x28]
        if (!R.cLE) { pc = 0x8c8edb; continue; } // 8c8c77: jg 0x8c8edb
        pc = 0x8c8c7d; continue;
      case 0x8c8c7d:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8c8c7d: lea ecx, [esp + 0x3c]
        R.call(0x68d080, { n: 0, thisEcx: true, calleeClean: false }); // 8c8c81: call 0x68d080
        R.edi = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 8c8c86: mov edi, dword ptr [esp + 0x54]
        R.push(0x0); // 8c8c8a: push 0
        R.push(0x0); // 8c8c8c: push 0
        R.push((R.esi >>> 0)); // 8c8c8e: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c8c8f: mov ecx, edi
        R.call(0x8c5cf0, { n: 3, thisEcx: true, calleeClean: true }); // 8c8c91: call 0x8c5cf0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8c96: test eax, eax
        if (!R.zf) { pc = 0x8c8cbf; continue; } // 8c8c98: jne 0x8c8cbf
        pc = 0x8c8c9a; continue;
      case 0x8c8c9a:
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 8c8c9a: lea edx, [esp + 0x3c]
        R.ecx = ((R.edi >>> 0)) | 0; // 8c8c9e: mov ecx, edi
        R.push((R.edx >>> 0)); // 8c8ca0: push edx
        R.push((R.esi >>> 0)); // 8c8ca1: push esi
        R.call(0x8c5e40, { n: 2, thisEcx: true, calleeClean: true }); // 8c8ca2: call 0x8c5e40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8ca7: test eax, eax
        if (!R.zf) { pc = 0x8c8cbf; continue; } // 8c8ca9: jne 0x8c8cbf
        pc = 0x8c8cab; continue;
      case 0x8c8cab:
        R.push((R.eax >>> 0)); // 8c8cab: push eax
        R.eax = (R.m.u32(((R.esp + 0x140) | 0) >>> 0)) | 0; // 8c8cac: mov eax, dword ptr [esp + 0x140]
        R.push((R.eax >>> 0)); // 8c8cb3: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 8c8cb4: mov ecx, edi
        R.call(0x8c5fc0, { n: 2, thisEcx: true, calleeClean: true }); // 8c8cb6: call 0x8c5fc0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8cbb: test eax, eax
        if (R.zf) { pc = 0x8c8cf0; continue; } // 8c8cbd: je 0x8c8cf0
        pc = 0x8c8cbf; continue;
      case 0x8c8cbf:
        R.sub(R.m.u16(((R.esp + 0x3c) | 0) >>> 0), 0x1, 16); // 8c8cbf: cmp word ptr [esp + 0x3c], 1
        if (!R.zf) { pc = 0x8c8edb; continue; } // 8c8cc5: jne 0x8c8edb
        pc = 0x8c8ccb; continue;
      case 0x8c8ccb:
        R.ecx = (R.m.u32(((R.esp + 0x3e) | 0) >>> 0)) | 0; // 8c8ccb: mov ecx, dword ptr [esp + 0x3e]
        R.m.w32(((R.esp + 0x46) | 0) >>> 0, (R.ecx >>> 0)); // 8c8ccf: mov dword ptr [esp + 0x46], ecx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8c8cd3: lea ecx, [esp + 0x3c]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c8cd7: call 0x68d1b0
        R.edx = (R.m.u32(((R.esp + 0x140) | 0) >>> 0)) | 0; // 8c8cdc: mov edx, dword ptr [esp + 0x140]
        R.ecx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 8c8ce3: mov ecx, dword ptr [edx + 0x20]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c8ce6: mov edx, dword ptr [eax]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8c8ce8: cmp ecx, edx
        if (!R.zf) { pc = 0x8c8edb; continue; } // 8c8cea: jne 0x8c8edb
        pc = 0x8c8cf0; continue;
      case 0x8c8cf0:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c8cf0: mov edx, dword ptr [esp + 0x14]
        R.push(0x1); // 8c8cf4: push 1
        R.push(0x0); // 8c8cf6: push 0
        R.push((R.edx >>> 0)); // 8c8cf8: push edx
        R.push((R.esi >>> 0)); // 8c8cf9: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c8cfa: mov ecx, edi
        R.call(0x8ce990, { n: 4, thisEcx: true, calleeClean: true }); // 8c8cfc: call 0x8ce990
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8d01: test eax, eax
        if (R.zf) { pc = 0x8c8edb; continue; } // 8c8d03: je 0x8c8edb
        pc = 0x8c8d09; continue;
      case 0x8c8d09:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c8d09: mov al, byte ptr [esp + 0x11]
        R.push(0x0); // 8c8d0d: push 0
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 8c8d0f: cmp al, 0xff
        if (!R.zf) { pc = 0x8c8d46; continue; } // 8c8d11: jne 0x8c8d46
        pc = 0x8c8d13; continue;
      case 0x8c8d13:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 8c8d13: mov eax, dword ptr [esp + 0x3c]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c8d17: mov edx, dword ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c8d1b: mov cl, byte ptr [eax + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shr(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8c8d1e: shr cl, 4
        R.push((R.ecx >>> 0)); // 8c8d21: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c8d22: mov ecx, dword ptr [edi + 0x856]
        R.push(0x0); // 8c8d28: push 0
        R.push(0x1); // 8c8d2a: push 1
        R.push((R.edx >>> 0)); // 8c8d2c: push edx
        R.push((R.esi >>> 0)); // 8c8d2d: push esi
        R.call(0x846920, { n: 6, thisEcx: true, calleeClean: true, float: true }); // 8c8d2e: call 0x846920
        R.fcom(R.st[0], 3.15); R.fpop(); // 8c8d33: fcomp qword ptr [0x968e58]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8c8d39: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8c8d3b: test ah, 1
        if (!R.zf) { pc = 0x8c8edb; continue; } // 8c8d3e: jne 0x8c8edb
        pc = 0x8c8d44; continue;
      case 0x8c8d44:
        pc = 0x8c8d87; continue; // 8c8d44: jmp 0x8c8d87
      case 0x8c8d46:
        R.eax = (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c8d46: movsx eax, byte ptr [esp + 0x15]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c8d4b: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 8c8d4e: lea edx, [eax + ecx*4]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8c8d51: mov eax, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c8d55: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c8d57: mov eax, dword ptr [esp + 0x18]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c8d5b: mov dl, byte ptr [edx + ecx + 0x24]
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c8d5f: mov ecx, dword ptr [edi + 0x856]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 8c8d65: shr dl, 1
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 8c8d67: and dl, 0xf
        R.push((R.edx >>> 0)); // 8c8d6a: push edx
        R.push(0x0); // 8c8d6b: push 0
        R.push(0x1); // 8c8d6d: push 1
        R.push((R.eax >>> 0)); // 8c8d6f: push eax
        R.push((R.esi >>> 0)); // 8c8d70: push esi
        R.call(0x846920, { n: 6, thisEcx: true, calleeClean: true, float: true }); // 8c8d71: call 0x846920
        R.fcom(R.st[0], 3.15); R.fpop(); // 8c8d76: fcomp qword ptr [0x968e58]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8c8d7c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8c8d7e: test ah, 1
        if (!R.zf) { pc = 0x8c8edb; continue; } // 8c8d81: jne 0x8c8edb
        pc = 0x8c8d87; continue;
      case 0x8c8d87:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0x5, 8); // 8c8d87: cmp byte ptr [esp + 0x13], 5
        if (R.zf) { pc = 0x8c8de2; continue; } // 8c8d8c: je 0x8c8de2
        pc = 0x8c8d8e; continue;
      case 0x8c8d8e:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c8d8e: mov ecx, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8c8d92: mov edi, dword ptr [esp + 0x1c]
        R.edi = (R.logic((R.edi >>> 0) | 0x80, 32)) | 0; // 8c8d96: or edi, 0x80
        R.edx = (R.m.u32(((R.ecx + 0xcf) | 0) >>> 0)) | 0; // 8c8d9c: mov edx, dword ptr [ecx + 0xcf]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 8c8da2: mov dword ptr [esp + 0x1c], edi
        R.push((R.edx >>> 0)); // 8c8da6: push edx
        R.push((R.esi >>> 0)); // 8c8da7: push esi
        R.call(0x5408c0, { n: 2, thisEcx: false, calleeClean: false }); // 8c8da8: call 0x5408c0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c8dad: movsx eax, al
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c8db0: add esp, 8
        R.sub((R.eax >>> 0), 0x4, 32); // 8c8db3: cmp eax, 4
        if (!R.cBE) { pc = 0x8c8de6; continue; } // 8c8db6: ja 0x8c8de6
        pc = 0x8c8db8; continue;
      case 0x8c8db8:
        pc = [0x8c8dbf, 0x8c8dc6, 0x8c8dcd, 0x8c8dd4, 0x8c8ddb][R.eax >>> 0]; continue; // 8c8db8: jmp dword ptr [eax*4 + 0x8c8fb8]
      case 0x8c8dbf:
        R.ebp = ((R.edi >>> 0)) | 0; // 8c8dbf: mov ebp, edi
        R.ebp = (R.logic((R.ebp >>> 0) | 0x40, 32)) | 0; // 8c8dc1: or ebp, 0x40
        pc = 0x8c8de6; continue; // 8c8dc4: jmp 0x8c8de6
      case 0x8c8dc6:
        R.ebp = ((R.edi >>> 0)) | 0; // 8c8dc6: mov ebp, edi
        R.ebp = (R.logic((R.ebp >>> 0) | 0x50, 32)) | 0; // 8c8dc8: or ebp, 0x50
        pc = 0x8c8de6; continue; // 8c8dcb: jmp 0x8c8de6
      case 0x8c8dcd:
        R.ebp = ((R.edi >>> 0)) | 0; // 8c8dcd: mov ebp, edi
        R.ebp = (R.logic((R.ebp >>> 0) | 0x10, 32)) | 0; // 8c8dcf: or ebp, 0x10
        pc = 0x8c8de6; continue; // 8c8dd2: jmp 0x8c8de6
      case 0x8c8dd4:
        R.ebp = ((R.edi >>> 0)) | 0; // 8c8dd4: mov ebp, edi
        R.ebp = (R.logic((R.ebp >>> 0) | 0x30, 32)) | 0; // 8c8dd6: or ebp, 0x30
        pc = 0x8c8de6; continue; // 8c8dd9: jmp 0x8c8de6
      case 0x8c8ddb:
        R.ebp = ((R.edi >>> 0)) | 0; // 8c8ddb: mov ebp, edi
        R.ebp = (R.logic((R.ebp >>> 0) | 0x20, 32)) | 0; // 8c8ddd: or ebp, 0x20
        pc = 0x8c8de6; continue; // 8c8de0: jmp 0x8c8de6
      case 0x8c8de2:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8c8de2: mov ebp, dword ptr [esp + 0x1c]
        pc = 0x8c8de6; continue;
      case 0x8c8de6:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c8de6: mov edi, dword ptr [esp + 0x14]
        R.push(0x0); // 8c8dea: push 0
        R.push(0x0); // 8c8dec: push 0
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8c8dee: mov eax, dword ptr [esp + 0x38]
        R.push(0x0); // 8c8df2: push 0
        R.push(0x0); // 8c8df4: push 0
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c8df6: mov ecx, dword ptr [ebx]
        R.push(0x0); // 8c8df8: push 0
        R.push(0x0); // 8c8dfa: push 0
        R.push(0xffffffff); // 8c8dfc: push -1
        R.push(0x0); // 8c8dfe: push 0
        R.push(0x0); // 8c8e00: push 0
        R.push((R.edi >>> 0)); // 8c8e02: push edi
        R.push((R.ebp >>> 0)); // 8c8e03: push ebp
        R.push((R.eax >>> 0)); // 8c8e04: push eax
        R.push(0x0); // 8c8e05: push 0
        R.push((R.ecx >>> 0)); // 8c8e07: push ecx
        R.push((R.esi >>> 0)); // 8c8e08: push esi
        R.call(0x6e2f20, { n: 15, thisEcx: false, calleeClean: false }); // 8c8e09: call 0x6e2f20
        R.ecx = ((R.eax >>> 0)) | 0; // 8c8e0e: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 8c8e10: add esp, 0x3c
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8c8e13: test ecx, ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 8c8e15: mov dword ptr [esp + 0x24], ecx
        if (R.zf) { pc = 0x8c8edb; continue; } // 8c8e19: je 0x8c8edb
        pc = 0x8c8e1f; continue;
      case 0x8c8e1f:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8c8e1f: mov edx, dword ptr [esp + 0x34]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 8c8e23: test edx, edx
        if (R.zf) { pc = 0x8c8edb; continue; } // 8c8e25: je 0x8c8edb
        pc = 0x8c8e2b; continue;
      case 0x8c8e2b:
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 8c8e2b: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x34) | 0) >>> 0); // 8c8e2f: fidiv dword ptr [esp + 0x34]
        R.fcom(R.st[0], 0.9); R.fpop(); // 8c8e33: fcomp qword ptr [0x9689d8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8c8e39: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8c8e3b: test ah, 0x41
        if (!R.zf) { pc = 0x8c8edb; continue; } // 8c8e3e: jne 0x8c8edb
        pc = 0x8c8e44; continue;
      case 0x8c8e44:
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8c8e44: cmp ecx, edx
        R.ecx = (R.m.u32(((R.esp + 0x148) | 0) >>> 0)) | 0; // 8c8e46: mov ecx, dword ptr [esp + 0x148]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c8e4d: mov al, byte ptr [ecx]
        if (R.cLE) { pc = 0x8c8e5b; continue; } // 8c8e4f: jle 0x8c8e5b
        pc = 0x8c8e51; continue;
      case 0x8c8e51:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x14, 8)) & 0xff) << 0)) | 0; // 8c8e51: add al, 0x14
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c8e53: mov byte ptr [ecx], al
        if (!R.sf) { pc = 0x8c8e65; continue; } // 8c8e55: jns 0x8c8e65
        pc = 0x8c8e57; continue;
      case 0x8c8e57:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c8e57: xor eax, eax
        pc = 0x8c8e73; continue; // 8c8e59: jmp 0x8c8e73
      case 0x8c8e5b:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 8c8e5b: add al, 5
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c8e5d: mov byte ptr [ecx], al
        if (!R.sf) { pc = 0x8c8e65; continue; } // 8c8e5f: jns 0x8c8e65
        pc = 0x8c8e61; continue;
      case 0x8c8e61:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c8e61: xor eax, eax
        pc = 0x8c8e73; continue; // 8c8e63: jmp 0x8c8e73
      case 0x8c8e65:
        R.sub(((R.eax >>> 0) & 0xff), 0x64, 8); // 8c8e65: cmp al, 0x64
        if (R.cLE) { pc = 0x8c8e70; continue; } // 8c8e67: jle 0x8c8e70
        pc = 0x8c8e69; continue;
      case 0x8c8e69:
        R.eax = (0x64) | 0; // 8c8e69: mov eax, 0x64
        pc = 0x8c8e73; continue; // 8c8e6e: jmp 0x8c8e73
      case 0x8c8e70:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c8e70: movsx eax, al
        pc = 0x8c8e73; continue;
      case 0x8c8e73:
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8c8e73: mov ebx, dword ptr [esp + 0x2c]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c8e77: mov byte ptr [ecx], al
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 8c8e79: mov eax, dword ptr [ebx + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8e7c: test eax, eax
        if (!R.zf) { pc = 0x8c8eb0; continue; } // 8c8e7e: jne 0x8c8eb0
        pc = 0x8c8e80; continue;
      case 0x8c8e80:
        R.push(0xe); // 8c8e80: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8c8e82: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c8e87: add esp, 4
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 8c8e8a: mov dword ptr [esp + 0x24], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8e8e: test eax, eax
        R.m.w8(((R.esp + 0x130) | 0) >>> 0, 0x2); // 8c8e90: mov byte ptr [esp + 0x130], 2
        if (R.zf) { pc = 0x8c8ea3; continue; } // 8c8e98: je 0x8c8ea3
        pc = 0x8c8e9a; continue;
      case 0x8c8e9a:
        R.ecx = ((R.eax >>> 0)) | 0; // 8c8e9a: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 8c8e9c: call 0x68d020
        pc = 0x8c8ea5; continue; // 8c8ea1: jmp 0x8c8ea5
      case 0x8c8ea3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c8ea3: xor eax, eax
        pc = 0x8c8ea5; continue;
      case 0x8c8ea5:
        R.m.w8(((R.esp + 0x130) | 0) >>> 0, 0x0); // 8c8ea5: mov byte ptr [esp + 0x130], 0
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 8c8ead: mov dword ptr [ebx + 4], eax
        pc = 0x8c8eb0; continue;
      case 0x8c8eb0:
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 8c8eb0: mov eax, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c8eb3: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8c8eb6: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 8c8eb9: mov ecx, dword ptr [ebx + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c8ebc: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8ec1: test eax, eax
        if (R.zf) { pc = 0x8c8ef2; continue; } // 8c8ec3: je 0x8c8ef2
        pc = 0x8c8ec5; continue;
      case 0x8c8ec5:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c8ec5: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c8ec7: mov ecx, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8c8ec9: cmp eax, ecx
        if (R.zf) { pc = 0x8c8edb; continue; } // 8c8ecb: je 0x8c8edb
        pc = 0x8c8ecd; continue;
      case 0x8c8ecd:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 8c8ecd: mov ecx, dword ptr [ebx + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c8ed0: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8ed5: test eax, eax
        if (R.zf) { pc = 0x8c8ef2; continue; } // 8c8ed7: je 0x8c8ef2
        pc = 0x8c8ed9; continue;
      case 0x8c8ed9:
        pc = 0x8c8ec5; continue; // 8c8ed9: jmp 0x8c8ec5
      case 0x8c8edb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c8edb: mov al, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8c8edf: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 8c8ee1: cmp al, 0x32
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c8ee3: mov byte ptr [esp + 0x12], al
        if (!R.cL) { pc = 0x8c8f5d; continue; } // 8c8ee7: jge 0x8c8f5d
        pc = 0x8c8ee9; continue;
      case 0x8c8ee9:
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c8ee9: mov esi, dword ptr [esp + 0x18]
        pc = 0x8c8a77; continue; // 8c8eed: jmp 0x8c8a77
      case 0x8c8ef2:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c8ef2: mov ecx, dword ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c8ef4: mov dl, byte ptr [esp + 0x13]
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 8c8ef8: lea eax, [esp + 0x4c]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ecx >>> 0)); // 8c8efc: mov dword ptr [esp + 0x4c], ecx
        R.m.w8(((R.esp + 0x50) | 0) >>> 0, 0x0); // 8c8f00: mov byte ptr [esp + 0x50], 0
        R.m.w8(((R.esp + 0x51) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8c8f05: mov byte ptr [esp + 0x51], dl
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 8c8f09: mov ecx, dword ptr [ebx + 4]
        R.push(0x7); // 8c8f0c: push 7
        R.push((R.eax >>> 0)); // 8c8f0e: push eax
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 8c8f0f: call 0x68d0d0
        R.eax = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c8f14: movsx eax, byte ptr [esp + 0x11]
        R.push(0x1); // 8c8f19: push 1
        R.edx = (((R.esp + 0x60) | 0)) | 0; // 8c8f1b: lea edx, [esp + 0x60]
        R.push(0xffffffff); // 8c8f1f: push -1
        R.push((R.edx >>> 0)); // 8c8f21: push edx
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c8f22: lea edx, [eax + eax*8]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 8c8f25: mov ecx, dword ptr [0xde1f54]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 8c8f2b: lea eax, [eax + edx*4]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8c8f2e: mov edx, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 8c8f32: mov ecx, dword ptr [ecx + 0x856]
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32)) | 0; // 8c8f38: add eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 8c8f3a: push eax
        R.push((R.esi >>> 0)); // 8c8f3b: push esi
        R.push((R.edi >>> 0)); // 8c8f3c: push edi
        R.call(0x840d80, { n: 6, thisEcx: true, calleeClean: true }); // 8c8f3d: call 0x840d80
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8c8f42: mov edx, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.ebx + 0x1b) | 0) >>> 0)) | 0; // 8c8f46: mov ecx, dword ptr [ebx + 0x1b]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c8f49: sub edx, eax
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c8f4b: sub ecx, eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 8c8f4d: mov dword ptr [esp + 0x28], edx
        R.m.w32(((R.ebx + 0x1b) | 0) >>> 0, (R.ecx >>> 0)); // 8c8f51: mov dword ptr [ebx + 0x1b], ecx
        if (!R.sf) { pc = 0x8c8f5d; continue; } // 8c8f54: jns 0x8c8f5d
        pc = 0x8c8f56; continue;
      case 0x8c8f56:
        R.m.w32(((R.ebx + 0x1b) | 0) >>> 0, 0x0); // 8c8f56: mov dword ptr [ebx + 0x1b], 0
        pc = 0x8c8f5d; continue;
      case 0x8c8f5d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c8f5d: mov al, byte ptr [esp + 0x11]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8c8f61: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x19, 8); // 8c8f63: cmp al, 0x19
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c8f65: mov byte ptr [esp + 0x11], al
        if (R.cL) { pc = 0x8c89b6; continue; } // 8c8f69: jl 0x8c89b6
        pc = 0x8c8f6f; continue;
      case 0x8c8f6f:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8c8f6f: lea ecx, [esp + 0x3c]
        R.m.w32(((R.esp + 0x130) | 0) >>> 0, 0xffffffff); // 8c8f73: mov dword ptr [esp + 0x130], 0xffffffff
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 8c8f7e: call 0x68d040
        R.eax = (0x1) | 0; // 8c8f83: mov eax, 1
        pc = 0x8c8f88; continue;
      case 0x8c8f88:
        R.ecx = (R.m.u32(((R.esp + 0x128) | 0) >>> 0)) | 0; // 8c8f88: mov ecx, dword ptr [esp + 0x128]
        R.edi = (R.pop()) | 0; // 8c8f8f: pop edi
        R.esi = (R.pop()) | 0; // 8c8f90: pop esi
        R.ebp = (R.pop()) | 0; // 8c8f91: pop ebp
        R.ebx = (R.pop()) | 0; // 8c8f92: pop ebx
        /* fs */ // 8c8f93: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x124, 32)) | 0; // 8c8f9a: add esp, 0x124
        return R.ret(6); // 8c8fa0: ret 0x18
      default: throw new Error(`f_8c8860: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
