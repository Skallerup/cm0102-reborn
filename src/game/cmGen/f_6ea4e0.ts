// 0x6ea4e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6f5b20=1tc, 714d30=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6ea4e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6ea4e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6ea4e0:
        R.push((R.ebx >>> 0)); // 6ea4e0: push ebx
        R.push((R.ebp >>> 0)); // 6ea4e1: push ebp
        R.push((R.esi >>> 0)); // 6ea4e2: push esi
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6ea4e3: mov esi, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 6ea4e7: push edi
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6ea4e8: mov edi, dword ptr [esp + 0x2c]
        R.ebp = ((R.ecx >>> 0)) | 0; // 6ea4ec: mov ebp, ecx
        R.m.w32(((R.edi) | 0) >>> 0, 0x3fc00000); // 6ea4ee: mov dword ptr [edi], 0x3fc00000
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea4f4: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ea4f7: test al, al
        if (!R.cL) { pc = 0x6ea508; continue; } // 6ea4f9: jge 0x6ea508
        pc = 0x6ea4fb; continue;
      case 0x6ea4fb:
        R.m.w32(((R.edi) | 0) >>> 0, 0x41200000); // 6ea4fb: mov dword ptr [edi], 0x41200000
        R.edi = (R.pop()) | 0; // 6ea501: pop edi
        R.esi = (R.pop()) | 0; // 6ea502: pop esi
        R.ebp = (R.pop()) | 0; // 6ea503: pop ebp
        R.ebx = (R.pop()) | 0; // 6ea504: pop ebx
        return R.ret(8); // 6ea505: ret 0x20
      case 0x6ea508:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6ea508: mov ebx, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea50c: mov al, byte ptr [ebx]
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 6ea50e: cmp al, 7
        if (!R.zf) { pc = 0x6ea53c; continue; } // 6ea510: jne 0x6ea53c
        pc = 0x6ea512; continue;
      case 0x6ea512:
        R.m.w32(((R.edi) | 0) >>> 0, 0x3fa00000); // 6ea512: mov dword ptr [edi], 0x3fa00000
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6ea518: mov ecx, dword ptr [ebp]
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ea51b: movsx eax, byte ptr [esi + 0x27]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6ea51f: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6ea522: lea eax, [eax + eax*8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 2 + 0xf5c9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea525: mov bl, byte ptr [ecx + eax*2 + 0xf5c9]
        R.eax = (((R.ecx + R.eax * 2 + 0xf5c9) | 0)) | 0; // 6ea52c: lea eax, [ecx + eax*2 + 0xf5c9]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ea533: inc bl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ea535: mov byte ptr [eax], bl
        pc = 0x6ea73e; continue; // 6ea537: jmp 0x6ea73e
      case 0x6ea53c:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6ea53c: cmp al, 1
        if (!R.zf) { pc = 0x6ea752; continue; } // 6ea53e: jne 0x6ea752
        pc = 0x6ea544; continue;
      case 0x6ea544:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6ea544: mov ecx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eb3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea547: mov al, byte ptr [ecx + 0x8eb3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ea54d: test al, al
        if (!R.zf) { pc = 0x6ea752; continue; } // 6ea54f: jne 0x6ea752
        pc = 0x6ea555; continue;
      case 0x6ea555:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ea555: movsx eax, byte ptr [esi + 0x27]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6ea559: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6ea55c: lea edx, [eax + eax*8]
        R.eax = (((R.ecx + R.edx * 2 + 0xf5c9) | 0)) | 0; // 6ea55f: lea eax, [ecx + edx*2 + 0xf5c9]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx * 2 + 0xf5c9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea566: mov cl, byte ptr [ecx + edx*2 + 0xf5c9]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ea56d: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ea56f: mov byte ptr [eax], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea571: mov al, byte ptr [esp + 0x28]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ea575: test al, al
        if (R.zf) { pc = 0x6ea657; continue; } // 6ea577: je 0x6ea657
        pc = 0x6ea57d; continue;
      case 0x6ea57d:
        R.push(0xbb8); // 6ea57d: push 0xbb8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea582: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea587: add esp, 4
        R.sub(((R.eax >>> 0) & 0xffff), 0x177, 16); // 6ea58a: cmp ax, 0x177
        if (R.cLE) { pc = 0x6ea5b8; continue; } // 6ea58e: jle 0x6ea5b8
        pc = 0x6ea590; continue;
      case 0x6ea590:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xfd12, 16)); // 6ea590: add word ptr [esi + 0x35], 0xfd12
        R.m.w8(((R.ebx) | 0) >>> 0, 0x5); // 6ea596: mov byte ptr [ebx], 5
        R.m.w32(((R.edi) | 0) >>> 0, 0x40a00000); // 6ea599: mov dword ptr [edi], 0x40a00000
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea59f: mov al, byte ptr [esi + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ea5a2: test al, al
        if (R.zf) { pc = 0x6ea5af; continue; } // 6ea5a4: je 0x6ea5af
        pc = 0x6ea5a6; continue;
      case 0x6ea5a6:
        R.m.w8(((R.esi + 0x26) | 0) >>> 0, 0x9); // 6ea5a6: mov byte ptr [esi + 0x26], 9
        pc = 0x6ea73e; continue; // 6ea5aa: jmp 0x6ea73e
      case 0x6ea5af:
        R.m.w8(((R.esi + 0x25) | 0) >>> 0, 0x9); // 6ea5af: mov byte ptr [esi + 0x25], 9
        pc = 0x6ea73e; continue; // 6ea5b3: jmp 0x6ea73e
      case 0x6ea5b8:
        R.sub(((R.eax >>> 0) & 0xffff), 0x32, 16); // 6ea5b8: cmp ax, 0x32
        if (!R.cLE) { pc = 0x6ea5d5; continue; } // 6ea5bc: jg 0x6ea5d5
        pc = 0x6ea5be; continue;
      case 0x6ea5be:
        R.ecx = ((R.esi >>> 0)) | 0; // 6ea5be: mov ecx, esi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ea5c0: call 0x714d30
        R.push((R.eax >>> 0)); // 6ea5c5: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6ea5c6: mov ecx, esi
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6ea5c8: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ea5cd: test al, al
        if (R.zf) { pc = 0x6ea73e; continue; } // 6ea5cf: je 0x6ea73e
        pc = 0x6ea5d5; continue;
      case 0x6ea5d5:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6ea5d5: mov eax, dword ptr [ebp]
        R.fpush(1.0); // 6ea5d8: fld dword ptr [0x968e70]
        R.ecx = (((R.m.u16(((R.eax + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ea5de: movsx ecx, word ptr [eax + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 6ea5e5: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6ea5ea: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6ea5ec: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 6ea5ee: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6ea5f0: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ea5f3: add edx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), 0x2d, 16); // 6ea5f5: cmp dx, 0x2d
        if (R.cLE) { pc = 0x6ea60e; continue; } // 6ea5f9: jle 0x6ea60e
        pc = 0x6ea5fb; continue;
      case 0x6ea5fb:
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ea5fb: movsx edx, dx
        R.fpop(); // 6ea5fe: fstp st(0)
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 6ea600: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6ea604: fild dword ptr [esp + 0x24]
        R.st[0] = 45.0 / R.st[0]; // 6ea608: fdivr dword ptr [0x96d64c]
        pc = 0x6ea60e; continue;
      case 0x6ea60e:
        R.st[0] = R.st[0] * -225.0; // 6ea60e: fmul dword ptr [0x96d648]
        R.ftol(); // 6ea614: call 0x945640
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ea619: add word ptr [esi + 0x35], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea61d: mov al, byte ptr [esi + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ea620: test al, al
        if (R.zf) { pc = 0x6ea63e; continue; } // 6ea622: je 0x6ea63e
        pc = 0x6ea624; continue;
      case 0x6ea624:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ea624: inc al
        R.m.w8(((R.esi + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ea626: mov byte ptr [esi + 0x24], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea629: mov al, byte ptr [esp + 0x20]
        R.m.w8(((R.ebx) | 0) >>> 0, 0x3); // 6ea62d: mov byte ptr [ebx], 3
        R.m.w32(((R.edi) | 0) >>> 0, 0x40600000); // 6ea630: mov dword ptr [edi], 0x40600000
        R.m.w8(((R.esi + 0x26) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ea636: mov byte ptr [esi + 0x26], al
        pc = 0x6ea73e; continue; // 6ea639: jmp 0x6ea73e
      case 0x6ea63e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea63e: mov cl, byte ptr [esp + 0x20]
        R.m.w8(((R.esi + 0x24) | 0) >>> 0, 0x1); // 6ea642: mov byte ptr [esi + 0x24], 1
        R.m.w8(((R.ebx) | 0) >>> 0, 0x2); // 6ea646: mov byte ptr [ebx], 2
        R.m.w32(((R.edi) | 0) >>> 0, 0x40000000); // 6ea649: mov dword ptr [edi], 0x40000000
        R.m.w8(((R.esi + 0x25) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ea64f: mov byte ptr [esi + 0x25], cl
        pc = 0x6ea73e; continue; // 6ea652: jmp 0x6ea73e
      case 0x6ea657:
        R.push(0xf); // 6ea657: push 0xf
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea659: call 0x90cfc0
        R.edx = ((R.eax >>> 0)) | 0; // 6ea65e: mov edx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea660: add esp, 4
        R.eax = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ea663: movsx eax, byte ptr [esp + 0x24]
        R.edx = (R.add((R.edx >>> 0), 0x7, 32)) | 0; // 6ea668: add edx, 7
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6ea66b: cmp eax, edx
        if (R.cLE) { pc = 0x6ea6aa; continue; } // 6ea66d: jle 0x6ea6aa
        pc = 0x6ea66f; continue;
      case 0x6ea66f:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xfc18, 16)); // 6ea66f: add word ptr [esi + 0x35], 0xfc18
        R.m.w8(((R.ebx) | 0) >>> 0, 0x4); // 6ea675: mov byte ptr [ebx], 4
        R.m.w32(((R.edi) | 0) >>> 0, 0x40a00000); // 6ea678: mov dword ptr [edi], 0x40a00000
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea67e: mov al, byte ptr [esi + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ea681: test al, al
        if (R.zf) { pc = 0x6ea68e; continue; } // 6ea683: je 0x6ea68e
        pc = 0x6ea685; continue;
      case 0x6ea685:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea685: mov al, byte ptr [esp + 0x20]
        R.m.w8(((R.esi + 0x26) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ea689: mov byte ptr [esi + 0x26], al
        pc = 0x6ea695; continue; // 6ea68c: jmp 0x6ea695
      case 0x6ea68e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea68e: mov cl, byte ptr [esp + 0x20]
        R.m.w8(((R.esi + 0x25) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ea692: mov byte ptr [esi + 0x25], cl
        pc = 0x6ea695; continue;
      case 0x6ea695:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea695: mov al, byte ptr [esp + 0x30]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ea699: test al, al
        if (R.zf) { pc = 0x6ea73e; continue; } // 6ea69b: je 0x6ea73e
        pc = 0x6ea6a1; continue;
      case 0x6ea6a1:
        R.m.w8(((R.esi + 0x16) | 0) >>> 0, 0x1); // 6ea6a1: mov byte ptr [esi + 0x16], 1
        pc = 0x6ea73e; continue; // 6ea6a5: jmp 0x6ea73e
      case 0x6ea6aa:
        R.push(0x6); // 6ea6aa: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ea6ac: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ea6b1: movsx ecx, byte ptr [esp + 0x28]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ea6b6: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6ea6b9: cmp ecx, eax
        if (R.cLE) { pc = 0x6ea739; continue; } // 6ea6bb: jle 0x6ea739
        pc = 0x6ea6bd; continue;
      case 0x6ea6bd:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6ea6bd: mov edx, dword ptr [ebp]
        R.eax = (0x2e8ba2e9) | 0; // 6ea6c0: mov eax, 0x2e8ba2e9
        R.fpush(1.0); // 6ea6c5: fld dword ptr [0x968e70]
        R.ecx = (((R.m.u16(((R.edx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ea6cb: movsx ecx, word ptr [edx + 0x8ed0]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6ea6d2: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6ea6d4: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6ea6d6: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6ea6d8: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ea6db: add edx, eax
        R.sub(((R.edx >>> 0) & 0xffff), 0x2d, 16); // 6ea6dd: cmp dx, 0x2d
        if (R.cLE) { pc = 0x6ea6f6; continue; } // 6ea6e1: jle 0x6ea6f6
        pc = 0x6ea6e3; continue;
      case 0x6ea6e3:
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ea6e3: movsx ecx, dx
        R.fpop(); // 6ea6e6: fstp st(0)
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6ea6e8: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6ea6ec: fild dword ptr [esp + 0x24]
        R.st[0] = 45.0 / R.st[0]; // 6ea6f0: fdivr dword ptr [0x96d64c]
        pc = 0x6ea6f6; continue;
      case 0x6ea6f6:
        R.st[0] = R.st[0] * -225.0; // 6ea6f6: fmul dword ptr [0x96d648]
        R.ftol(); // 6ea6fc: call 0x945640
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ea701: add word ptr [esi + 0x35], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea705: mov al, byte ptr [esi + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ea708: test al, al
        if (R.zf) { pc = 0x6ea723; continue; } // 6ea70a: je 0x6ea723
        pc = 0x6ea70c; continue;
      case 0x6ea70c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea70c: mov dl, byte ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ea710: inc al
        R.m.w8(((R.esi + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ea712: mov byte ptr [esi + 0x24], al
        R.m.w8(((R.ebx) | 0) >>> 0, 0x3); // 6ea715: mov byte ptr [ebx], 3
        R.m.w32(((R.edi) | 0) >>> 0, 0x40600000); // 6ea718: mov dword ptr [edi], 0x40600000
        R.m.w8(((R.esi + 0x26) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ea71e: mov byte ptr [esi + 0x26], dl
        pc = 0x6ea73e; continue; // 6ea721: jmp 0x6ea73e
      case 0x6ea723:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea723: mov al, byte ptr [esp + 0x20]
        R.m.w8(((R.esi + 0x24) | 0) >>> 0, 0x1); // 6ea727: mov byte ptr [esi + 0x24], 1
        R.m.w8(((R.ebx) | 0) >>> 0, 0x2); // 6ea72b: mov byte ptr [ebx], 2
        R.m.w32(((R.edi) | 0) >>> 0, 0x40000000); // 6ea72e: mov dword ptr [edi], 0x40000000
        R.m.w8(((R.esi + 0x25) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ea734: mov byte ptr [esi + 0x25], al
        pc = 0x6ea73e; continue; // 6ea737: jmp 0x6ea73e
      case 0x6ea739:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xffe7, 16)); // 6ea739: add word ptr [esi + 0x35], -0x19
        pc = 0x6ea73e; continue;
      case 0x6ea73e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea73e: mov dl, byte ptr [esi + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6ea741: mov eax, dword ptr [esp + 0x18]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ea745: inc dl
        R.m.w8(((R.esi + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ea747: mov byte ptr [esi + 0x14], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ea74a: mov cl, byte ptr [eax + 0x15]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ea74d: inc cl
        R.m.w8(((R.eax + 0x15) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ea74f: mov byte ptr [eax + 0x15], cl
        pc = 0x6ea752; continue;
      case 0x6ea752:
        R.edi = (R.pop()) | 0; // 6ea752: pop edi
        R.esi = (R.pop()) | 0; // 6ea753: pop esi
        R.ebp = (R.pop()) | 0; // 6ea754: pop ebp
        R.ebx = (R.pop()) | 0; // 6ea755: pop ebx
        return R.ret(8); // 6ea756: ret 0x20
      default: throw new Error(`f_6ea4e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
