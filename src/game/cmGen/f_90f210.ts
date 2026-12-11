// 0x90f210 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 518640=0t, 518790=0t, 51fc00=1tc, 5e8290=9, 90d130=0, 910120=0t, 9106a0=0t, 9111d0=0t, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90f210(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90f210;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x90f210:
        R.push(0xffffffff); // 90f210: push -1
        R.push(0x965679); // 90f212: push 0x965679
        R.eax = (0) | 0; // 90f217: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 90f21d: push eax
        /* fs */ // 90f21e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 90f225: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 90f22b: push ebx
        R.push((R.ebp >>> 0)); // 90f22c: push ebp
        R.push((R.esi >>> 0)); // 90f22d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 90f22e: mov esi, ecx
        R.push((R.edi >>> 0)); // 90f230: push edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 90f231: mov dword ptr [esp + 0x14], esi
        R.call(0x518640, { n: 0, thisEcx: true, calleeClean: false }); // 90f235: call 0x518640
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 90f23a: mov eax, dword ptr [esp + 0x22c]
        R.ebp = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 90f241: mov ebp, dword ptr [esp + 0x228]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 90f248: xor ebx, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 90f24a: mov dword ptr [esi + 4], eax
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 90f24d: movsx eax, bp
        R.m.w32(((R.esi) | 0) >>> 0, 0x970ad0); // 90f250: mov dword ptr [esi], 0x970ad0
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 90f256: mov word ptr [esi + 0x40], bp
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90f25a: mov byte ptr [esi + 0xab], bl
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 90f260: mov byte ptr [esi + 0x44], 0xff
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 90f264: mov dword ptr [esi + 0x30], 0xffffffff
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x4); // 90f26b: mov byte ptr [esi + 0x42], 4
        R.ecx = (R.m.u32(((0x9cf778) | 0) >>> 0)) | 0; // 90f26f: mov ecx, dword ptr [0x9cf778]
        R.eax = (R.sub((R.eax >>> 0), 0x7d0, 32)) | 0; // 90f275: sub eax, 0x7d0
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 90f27a: mov dword ptr [esi + 0x1c], ecx
        R.edx = (R.m.u32(((0x9cf780) | 0) >>> 0)) | 0; // 90f27d: mov edx, dword ptr [0x9cf780]
        R.eax = (R.logic((R.eax >>> 0) & 0x80000003, 32)) | 0; // 90f283: and eax, 0x80000003
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.ebx >>> 0)); // 90f288: mov dword ptr [esp + 0x220], ebx
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 90f28f: mov dword ptr [esi + 0x20], edx
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x7); // 90f292: mov byte ptr [esi + 0x49], 7
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, 0x3); // 90f296: mov byte ptr [esi + 0x4a], 3
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90f29a: mov byte ptr [esi + 0x50], bl
        R.m.w8(((R.esi + 0x51) | 0) >>> 0, 0xa); // 90f29d: mov byte ptr [esi + 0x51], 0xa
        if (!R.sf) { pc = 0x90f2a8; continue; } // 90f2a1: jns 0x90f2a8
        pc = 0x90f2a3; continue;
      case 0x90f2a3:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 90f2a3: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffc, 32)) | 0; // 90f2a4: or eax, 0xfffffffc
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 90f2a7: inc eax
        pc = 0x90f2a8; continue;
      case 0x90f2a8:
        R.sub((R.eax >>> 0), 0x1, 32); // 90f2a8: cmp eax, 1
        if (!R.zf) { pc = 0x90f2b4; continue; } // 90f2ab: jne 0x90f2b4
        pc = 0x90f2ad; continue;
      case 0x90f2ad:
        R.ecx = (((R.ebp + -0x1) | 0)) | 0; // 90f2ad: lea ecx, [ebp - 1]
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 90f2b0: mov word ptr [esi + 0x40], cx
        pc = 0x90f2b4; continue;
      case 0x90f2b4:
        R.edx = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 90f2b4: movsx edx, word ptr [esi + 0x40]
        R.edx = (R.sub((R.edx >>> 0), 0x7d0, 32)) | 0; // 90f2b8: sub edx, 0x7d0
        R.edx = (R.logic((R.edx >>> 0) & 0x80000003, 32)) | 0; // 90f2be: and edx, 0x80000003
        if (!R.sf) { pc = 0x90f2cb; continue; } // 90f2c4: jns 0x90f2cb
        pc = 0x90f2c6; continue;
      case 0x90f2c6:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 90f2c6: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffc, 32)) | 0; // 90f2c7: or edx, 0xfffffffc
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 90f2ca: inc edx
        pc = 0x90f2cb; continue;
      case 0x90f2cb:
        if (R.zf) { pc = 0x90f2e8; continue; } // 90f2cb: je 0x90f2e8
        pc = 0x90f2cd; continue;
      case 0x90f2cd:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 90f2cd: inc word ptr [esi + 0x40]
        R.eax = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 90f2d1: movsx eax, word ptr [esi + 0x40]
        R.eax = (R.sub((R.eax >>> 0), 0x7d0, 32)) | 0; // 90f2d5: sub eax, 0x7d0
        R.eax = (R.logic((R.eax >>> 0) & 0x80000003, 32)) | 0; // 90f2da: and eax, 0x80000003
        if (!R.sf) { pc = 0x90f2e6; continue; } // 90f2df: jns 0x90f2e6
        pc = 0x90f2e1; continue;
      case 0x90f2e1:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 90f2e1: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffc, 32)) | 0; // 90f2e2: or eax, 0xfffffffc
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 90f2e5: inc eax
        pc = 0x90f2e6; continue;
      case 0x90f2e6:
        if (!R.zf) { pc = 0x90f2cd; continue; } // 90f2e6: jne 0x90f2cd
        pc = 0x90f2e8; continue;
      case 0x90f2e8:
        R.push(0x1); // 90f2e8: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 90f2ea: mov ecx, esi
        R.call(0x51fc00, { n: 1, thisEcx: true, calleeClean: true }); // 90f2ec: call 0x51fc00
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90f2f1: test eax, eax
        if (!R.zf) { pc = 0x90f4af; continue; } // 90f2f3: jne 0x90f4af
        pc = 0x90f2f9; continue;
      case 0x90f2f9:
        R.ecx = ((R.esi >>> 0)) | 0; // 90f2f9: mov ecx, esi
        R.call(0x9106a0, { n: 0, thisEcx: true, calleeClean: false }); // 90f2fb: call 0x9106a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90f300: test eax, eax
        if (!R.zf) { pc = 0x90f333; continue; } // 90f302: jne 0x90f333
        pc = 0x90f304; continue;
      case 0x90f304:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 90f304: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 90f308: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 90f30f: push ecx
        R.push((R.edx >>> 0)); // 90f310: push edx
        R.push((R.ebx >>> 0)); // 90f311: push ebx
        R.push((R.ebx >>> 0)); // 90f312: push ebx
        R.push(0xad443c); // 90f313: push 0xad443c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90f318: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90f31d: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 90f320: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 90f324: lea ecx, [esp + 0x118]
        R.push(0x55); // 90f32b: push 0x55
        R.push((R.eax >>> 0)); // 90f32d: push eax
        pc = 0x90f480; continue; // 90f32e: jmp 0x90f480
      case 0x90f333:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xba) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90f333: mov al, byte ptr [esi + 0xba]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 90f339: cmp al, bl
        if (R.zf) { pc = 0x90f357; continue; } // 90f33b: je 0x90f357
        pc = 0x90f33d; continue;
      case 0x90f33d:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 90f33d: cmp al, 3
        if (R.zf) { pc = 0x90f357; continue; } // 90f33f: je 0x90f357
        pc = 0x90f341; continue;
      case 0x90f341:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 90f341: cmp al, 1
        if (!R.zf) { pc = 0x90f34e; continue; } // 90f343: jne 0x90f34e
        pc = 0x90f345; continue;
      case 0x90f345:
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0x4); // 90f345: mov dword ptr [esi + 0x2c], 4
        pc = 0x90f35e; continue; // 90f34c: jmp 0x90f35e
      case 0x90f34e:
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0x7); // 90f34e: mov dword ptr [esi + 0x2c], 7
        pc = 0x90f35e; continue; // 90f355: jmp 0x90f35e
      case 0x90f357:
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0x5); // 90f357: mov dword ptr [esi + 0x2c], 5
        pc = 0x90f35e; continue;
      case 0x90f35e:
        R.push(0x5ce); // 90f35e: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 90f363: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90f368: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 90f36b: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 90f36f: cmp eax, ebx
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, 0x1); // 90f371: mov byte ptr [esp + 0x220], 1
        if (R.zf) { pc = 0x90f385; continue; } // 90f379: je 0x90f385
        pc = 0x90f37b; continue;
      case 0x90f37b:
        R.push((R.esi >>> 0)); // 90f37b: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 90f37c: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 90f37e: call 0x49ee70
        pc = 0x90f387; continue; // 90f383: jmp 0x90f387
      case 0x90f385:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90f385: xor eax, eax
        pc = 0x90f387; continue;
      case 0x90f387:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 90f387: cmp eax, ebx
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90f389: mov byte ptr [esp + 0x220], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 90f390: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x90f3c5; continue; } // 90f393: jne 0x90f3c5
        pc = 0x90f395; continue;
      case 0x90f395:
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 90f395: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 90f39c: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 90f3a0: push edx
        R.push((R.eax >>> 0)); // 90f3a1: push eax
        R.push((R.ebx >>> 0)); // 90f3a2: push ebx
        R.push((R.ebx >>> 0)); // 90f3a3: push ebx
        R.push(0xad443c); // 90f3a4: push 0xad443c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90f3a9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90f3ae: add esp, 0x14
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 90f3b1: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 90f3b8: lea edx, [esp + 0x18]
        R.push(0x65); // 90f3bc: push 0x65
        R.push((R.ecx >>> 0)); // 90f3be: push ecx
        R.push((R.edx >>> 0)); // 90f3bf: push edx
        pc = 0x90f481; continue; // 90f3c0: jmp 0x90f481
      case 0x90f3c5:
        R.eax = (R.m.u32(((R.esi + 0x2c) | 0) >>> 0)) | 0; // 90f3c5: mov eax, dword ptr [esi + 0x2c]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 90f3c8: cmp eax, ebx
        if (R.cLE) { pc = 0x90f3dd; continue; } // 90f3ca: jle 0x90f3dd
        pc = 0x90f3cc; continue;
      case 0x90f3cc:
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 90f3cc: shl eax, 2
        R.push((R.eax >>> 0)); // 90f3cf: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 90f3d0: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90f3d5: add esp, 4
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 90f3d8: mov dword ptr [esi + 0xc], eax
        pc = 0x90f3e0; continue; // 90f3db: jmp 0x90f3e0
      case 0x90f3dd:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 90f3dd: mov dword ptr [esi + 0xc], ebx
        pc = 0x90f3e0; continue;
      case 0x90f3e0:
        R.edi = (((R.esi + 0x3a) | 0)) | 0; // 90f3e0: lea edi, [esi + 0x3a]
        R.ecx = ((R.esi >>> 0)) | 0; // 90f3e3: mov ecx, esi
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90f3e5: mov byte ptr [esi + 0xb1], bl
        R.m.w16(((R.edi) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 90f3eb: mov word ptr [edi], bx
        R.call(0x9111d0, { n: 0, thisEcx: true, calleeClean: false }); // 90f3ee: call 0x9111d0
        R.ecx = ((R.esi >>> 0)) | 0; // 90f3f3: mov ecx, esi
        R.call(0x910120, { n: 0, thisEcx: true, calleeClean: false }); // 90f3f5: call 0x910120
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90f3fa: test eax, eax
        if (!R.zf) { pc = 0x90f42a; continue; } // 90f3fc: jne 0x90f42a
        pc = 0x90f3fe; continue;
      case 0x90f3fe:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 90f3fe: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 90f405: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 90f409: push ecx
        R.push((R.edx >>> 0)); // 90f40a: push edx
        R.push((R.ebx >>> 0)); // 90f40b: push ebx
        R.push((R.ebx >>> 0)); // 90f40c: push ebx
        R.push(0xad443c); // 90f40d: push 0xad443c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90f412: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90f417: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 90f41a: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 90f421: lea ecx, [esp + 0x18]
        R.push(0x7b); // 90f425: push 0x7b
        R.push((R.eax >>> 0)); // 90f427: push eax
        pc = 0x90f480; continue; // 90f428: jmp 0x90f480
      case 0x90f42a:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90f42a: mov edx, dword ptr [esi]
        R.push((R.ebx >>> 0)); // 90f42c: push ebx
        R.eax = (((R.esi + 0x3c) | 0)) | 0; // 90f42d: lea eax, [esi + 0x3c]
        R.push((R.edi >>> 0)); // 90f430: push edi
        R.push((R.eax >>> 0)); // 90f431: push eax
        R.push(0xffffffff); // 90f432: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 90f434: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 90f436: call dword ptr [edx + 0x3c]
        R.sub(R.m.u16(((R.esi + 0x40) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 90f439: cmp word ptr [esi + 0x40], bp
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.eax >>> 0)); // 90f43d: mov dword ptr [esi + 0xa3], eax
        if (!R.cL) { pc = 0x90f448; continue; } // 90f443: jge 0x90f448
        pc = 0x90f445; continue;
      case 0x90f445:
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 90f445: mov dword ptr [esi + 0x45], ebx
        pc = 0x90f448; continue;
      case 0x90f448:
        R.ecx = ((R.esi >>> 0)) | 0; // 90f448: mov ecx, esi
        R.call(0x518790, { n: 0, thisEcx: true, calleeClean: false }); // 90f44a: call 0x518790
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90f44f: test eax, eax
        if (!R.zf) { pc = 0x90f4af; continue; } // 90f451: jne 0x90f4af
        pc = 0x90f453; continue;
      case 0x90f453:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 90f453: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 90f45a: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 90f45e: push ecx
        R.push((R.edx >>> 0)); // 90f45f: push edx
        R.push((R.ebx >>> 0)); // 90f460: push ebx
        R.push((R.ebx >>> 0)); // 90f461: push ebx
        R.push(0xad443c); // 90f462: push 0xad443c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90f467: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90f46c: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 90f46f: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 90f476: lea ecx, [esp + 0x18]
        R.push(0x90); // 90f47a: push 0x90
        R.push((R.eax >>> 0)); // 90f47f: push eax
        pc = 0x90f480; continue;
      case 0x90f480:
        R.push((R.ecx >>> 0)); // 90f480: push ecx
        pc = 0x90f481; continue;
      case 0x90f481:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 90f481: call 0x90d130
        R.push((R.eax >>> 0)); // 90f486: push eax
        R.push(0x9870e8); // 90f487: push 0x9870e8
        R.push(0xae24d0); // 90f48c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 90f491: call 0x944c9f
        R.push((R.ebx >>> 0)); // 90f496: push ebx
        R.push(0xae24d0); // 90f497: push 0xae24d0
        R.push(0x9870e0); // 90f49c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 90f4a1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 90f4a6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 90f4a9: mov dword ptr [0xb67a34], ebx
        pc = 0x90f4af; continue;
      case 0x90f4af:
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 90f4af: mov ecx, dword ptr [esp + 0x218]
        R.eax = ((R.esi >>> 0)) | 0; // 90f4b6: mov eax, esi
        R.edi = (R.pop()) | 0; // 90f4b8: pop edi
        R.esi = (R.pop()) | 0; // 90f4b9: pop esi
        R.ebp = (R.pop()) | 0; // 90f4ba: pop ebp
        R.ebx = (R.pop()) | 0; // 90f4bb: pop ebx
        /* fs */ // 90f4bc: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 90f4c3: add esp, 0x214
        return R.ret(2); // 90f4c9: ret 8
      default: throw new Error(`f_90f210: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
