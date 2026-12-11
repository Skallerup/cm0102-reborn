// 0x6e9630 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6c38c0=1tc, 6f5b20=1tc, 714d30=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6e9630(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6e9630;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6e9630:
        R.push((R.ebx >>> 0)); // 6e9630: push ebx
        R.push((R.ebp >>> 0)); // 6e9631: push ebp
        R.push((R.esi >>> 0)); // 6e9632: push esi
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6e9633: mov esi, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 6e9637: push edi
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6e9638: mov edi, dword ptr [esp + 0x28]
        R.ebx = ((R.ecx >>> 0)) | 0; // 6e963c: mov ebx, ecx
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6e963e: mov ebp, dword ptr [esp + 0x18]
        R.m.w32(((R.edi) | 0) >>> 0, 0x3fc00000); // 6e9642: mov dword ptr [edi], 0x3fc00000
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e9648: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 6e964c: mov ecx, dword ptr [ebx]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6e964e: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6e9651: lea eax, [eax + eax*8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 2 + 0xf5c9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9654: mov dl, byte ptr [ecx + eax*2 + 0xf5c9]
        R.eax = (((R.ecx + R.eax * 2 + 0xf5c9) | 0)) | 0; // 6e965b: lea eax, [ecx + eax*2 + 0xf5c9]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e9662: inc dl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6e9664: mov byte ptr [eax], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9666: mov cl, byte ptr [esi + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e9669: inc cl
        R.m.w8(((R.esi + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6e966b: mov byte ptr [esi + 0x14], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e966e: mov al, byte ptr [ebp]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6e9671: cmp al, 1
        if (!R.zf) { pc = 0x6e9819; continue; } // 6e9673: jne 0x6e9819
        pc = 0x6e9679; continue;
      case 0x6e9679:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 6e9679: mov ecx, dword ptr [ebx]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eb3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e967b: mov al, byte ptr [ecx + 0x8eb3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e9681: test al, al
        if (!R.zf) { pc = 0x6e9819; continue; } // 6e9683: jne 0x6e9819
        pc = 0x6e9689; continue;
      case 0x6e9689:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9689: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e968d: test al, al
        if (!R.zf) { pc = 0x6e9781; continue; } // 6e968f: jne 0x6e9781
        pc = 0x6e9695; continue;
      case 0x6e9695:
        R.push((R.esi >>> 0)); // 6e9695: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6e9696: call 0x6c38c0
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6e969b: test al, 1
        if (!R.zf) { pc = 0x6e9781; continue; } // 6e969d: jne 0x6e9781
        pc = 0x6e96a3; continue;
      case 0x6e96a3:
        R.push(0xf); // 6e96a3: push 0xf
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e96a5: call 0x90cfc0
        R.edx = ((R.eax >>> 0)) | 0; // 6e96aa: mov edx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e96ac: add esp, 4
        R.eax = (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e96af: movsx eax, byte ptr [esp + 0x20]
        R.edx = (R.add((R.edx >>> 0), 0x9, 32)) | 0; // 6e96b4: add edx, 9
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6e96b7: cmp eax, edx
        if (R.cLE) { pc = 0x6e96d2; continue; } // 6e96b9: jle 0x6e96d2
        pc = 0x6e96bb; continue;
      case 0x6e96bb:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xfc18, 16)); // 6e96bb: add word ptr [esi + 0x35], 0xfc18
        R.m.w8(((R.ebp) | 0) >>> 0, 0x4); // 6e96c1: mov byte ptr [ebp], 4
        R.m.w32(((R.edi) | 0) >>> 0, 0x40a00000); // 6e96c5: mov dword ptr [edi], 0x40a00000
        R.edi = (R.pop()) | 0; // 6e96cb: pop edi
        R.esi = (R.pop()) | 0; // 6e96cc: pop esi
        R.ebp = (R.pop()) | 0; // 6e96cd: pop ebp
        R.ebx = (R.pop()) | 0; // 6e96ce: pop ebx
        return R.ret(6); // 6e96cf: ret 0x18
      case 0x6e96d2:
        R.push(0x5); // 6e96d2: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e96d4: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 6e96d9: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e96db: add esp, 4
        R.eax = (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e96de: movsx eax, byte ptr [esp + 0x20]
        R.ecx = (R.add((R.ecx >>> 0), 0x3, 32)) | 0; // 6e96e3: add ecx, 3
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6e96e6: cmp eax, ecx
        if (R.cLE) { pc = 0x6e9775; continue; } // 6e96e8: jle 0x6e9775
        pc = 0x6e96ee; continue;
      case 0x6e96ee:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 6e96ee: mov edx, dword ptr [ebx]
        R.eax = (0x2e8ba2e9) | 0; // 6e96f0: mov eax, 0x2e8ba2e9
        R.fpush(1.0); // 6e96f5: fld dword ptr [0x968e70]
        R.ecx = (((R.m.u16(((R.edx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e96fb: movsx ecx, word ptr [edx + 0x8ed0]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e9702: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6e9704: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6e9706: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e9708: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e970b: add edx, eax
        R.sub(((R.edx >>> 0) & 0xffff), 0x2d, 16); // 6e970d: cmp dx, 0x2d
        if (R.cLE) { pc = 0x6e9726; continue; } // 6e9711: jle 0x6e9726
        pc = 0x6e9713; continue;
      case 0x6e9713:
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6e9713: movsx ecx, dx
        R.fpop(); // 6e9716: fstp st(0)
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 6e9718: mov dword ptr [esp + 0x20], ecx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 6e971c: fild dword ptr [esp + 0x20]
        R.st[0] = 45.0 / R.st[0]; // 6e9720: fdivr dword ptr [0x96d64c]
        pc = 0x6e9726; continue;
      case 0x6e9726:
        R.st[0] = R.st[0] * -225.0; // 6e9726: fmul dword ptr [0x96d648]
        R.ftol(); // 6e972c: call 0x945640
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6e9731: add word ptr [esi + 0x35], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9735: mov al, byte ptr [esi + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e9738: test al, al
        if (R.zf) { pc = 0x6e9759; continue; } // 6e973a: je 0x6e9759
        pc = 0x6e973c; continue;
      case 0x6e973c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e973c: mov dl, byte ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e9740: inc al
        R.m.w8(((R.esi + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e9742: mov byte ptr [esi + 0x24], al
        R.m.w8(((R.ebp) | 0) >>> 0, 0x3); // 6e9745: mov byte ptr [ebp], 3
        R.m.w32(((R.edi) | 0) >>> 0, 0x40600000); // 6e9749: mov dword ptr [edi], 0x40600000
        R.m.w8(((R.esi + 0x26) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6e974f: mov byte ptr [esi + 0x26], dl
        R.edi = (R.pop()) | 0; // 6e9752: pop edi
        R.esi = (R.pop()) | 0; // 6e9753: pop esi
        R.ebp = (R.pop()) | 0; // 6e9754: pop ebp
        R.ebx = (R.pop()) | 0; // 6e9755: pop ebx
        return R.ret(6); // 6e9756: ret 0x18
      case 0x6e9759:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9759: mov al, byte ptr [esp + 0x1c]
        R.m.w8(((R.esi + 0x24) | 0) >>> 0, 0x1); // 6e975d: mov byte ptr [esi + 0x24], 1
        R.m.w8(((R.ebp) | 0) >>> 0, 0x2); // 6e9761: mov byte ptr [ebp], 2
        R.m.w32(((R.edi) | 0) >>> 0, 0x40000000); // 6e9765: mov dword ptr [edi], 0x40000000
        R.m.w8(((R.esi + 0x25) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e976b: mov byte ptr [esi + 0x25], al
        R.edi = (R.pop()) | 0; // 6e976e: pop edi
        R.esi = (R.pop()) | 0; // 6e976f: pop esi
        R.ebp = (R.pop()) | 0; // 6e9770: pop ebp
        R.ebx = (R.pop()) | 0; // 6e9771: pop ebx
        return R.ret(6); // 6e9772: ret 0x18
      case 0x6e9775:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xffe7, 16)); // 6e9775: add word ptr [esi + 0x35], -0x19
        R.edi = (R.pop()) | 0; // 6e977a: pop edi
        R.esi = (R.pop()) | 0; // 6e977b: pop esi
        R.ebp = (R.pop()) | 0; // 6e977c: pop ebp
        R.ebx = (R.pop()) | 0; // 6e977d: pop ebx
        return R.ret(6); // 6e977e: ret 0x18
      case 0x6e9781:
        R.push(0xbb8); // 6e9781: push 0xbb8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9786: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e978b: add esp, 4
        R.sub(((R.eax >>> 0) & 0xffff), 0x1db, 16); // 6e978e: cmp ax, 0x1db
        if (R.cLE) { pc = 0x6e97c1; continue; } // 6e9792: jle 0x6e97c1
        pc = 0x6e9794; continue;
      case 0x6e9794:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xfd12, 16)); // 6e9794: add word ptr [esi + 0x35], 0xfd12
        R.m.w8(((R.ebp) | 0) >>> 0, 0x6); // 6e979a: mov byte ptr [ebp], 6
        R.m.w32(((R.edi) | 0) >>> 0, 0x40a00000); // 6e979e: mov dword ptr [edi], 0x40a00000
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e97a4: mov al, byte ptr [esi + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e97a7: test al, al
        if (R.zf) { pc = 0x6e97b6; continue; } // 6e97a9: je 0x6e97b6
        pc = 0x6e97ab; continue;
      case 0x6e97ab:
        R.m.w8(((R.esi + 0x26) | 0) >>> 0, 0x9); // 6e97ab: mov byte ptr [esi + 0x26], 9
        R.edi = (R.pop()) | 0; // 6e97af: pop edi
        R.esi = (R.pop()) | 0; // 6e97b0: pop esi
        R.ebp = (R.pop()) | 0; // 6e97b1: pop ebp
        R.ebx = (R.pop()) | 0; // 6e97b2: pop ebx
        return R.ret(6); // 6e97b3: ret 0x18
      case 0x6e97b6:
        R.m.w8(((R.esi + 0x25) | 0) >>> 0, 0x9); // 6e97b6: mov byte ptr [esi + 0x25], 9
        R.edi = (R.pop()) | 0; // 6e97ba: pop edi
        R.esi = (R.pop()) | 0; // 6e97bb: pop esi
        R.ebp = (R.pop()) | 0; // 6e97bc: pop ebp
        R.ebx = (R.pop()) | 0; // 6e97bd: pop ebx
        return R.ret(6); // 6e97be: ret 0x18
      case 0x6e97c1:
        R.sub(((R.eax >>> 0) & 0xffff), 0x32, 16); // 6e97c1: cmp ax, 0x32
        if (!R.cLE) { pc = 0x6e97da; continue; } // 6e97c5: jg 0x6e97da
        pc = 0x6e97c7; continue;
      case 0x6e97c7:
        R.ecx = ((R.esi >>> 0)) | 0; // 6e97c7: mov ecx, esi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6e97c9: call 0x714d30
        R.push((R.eax >>> 0)); // 6e97ce: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6e97cf: mov ecx, esi
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6e97d1: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e97d6: test al, al
        if (R.zf) { pc = 0x6e9819; continue; } // 6e97d8: je 0x6e9819
        pc = 0x6e97da; continue;
      case 0x6e97da:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e97da: mov al, byte ptr [esi + 0x24]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xfe89, 16)); // 6e97dd: add word ptr [esi + 0x35], 0xfe89
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e97e3: test al, al
        if (R.zf) { pc = 0x6e9804; continue; } // 6e97e5: je 0x6e9804
        pc = 0x6e97e7; continue;
      case 0x6e97e7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e97e7: mov cl, byte ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e97eb: inc al
        R.m.w8(((R.esi + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e97ed: mov byte ptr [esi + 0x24], al
        R.m.w8(((R.ebp) | 0) >>> 0, 0x3); // 6e97f0: mov byte ptr [ebp], 3
        R.m.w32(((R.edi) | 0) >>> 0, 0x40600000); // 6e97f4: mov dword ptr [edi], 0x40600000
        R.m.w8(((R.esi + 0x26) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6e97fa: mov byte ptr [esi + 0x26], cl
        R.edi = (R.pop()) | 0; // 6e97fd: pop edi
        R.esi = (R.pop()) | 0; // 6e97fe: pop esi
        R.ebp = (R.pop()) | 0; // 6e97ff: pop ebp
        R.ebx = (R.pop()) | 0; // 6e9800: pop ebx
        return R.ret(6); // 6e9801: ret 0x18
      case 0x6e9804:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9804: mov dl, byte ptr [esp + 0x1c]
        R.m.w8(((R.esi + 0x24) | 0) >>> 0, 0x1); // 6e9808: mov byte ptr [esi + 0x24], 1
        R.m.w8(((R.ebp) | 0) >>> 0, 0x2); // 6e980c: mov byte ptr [ebp], 2
        R.m.w32(((R.edi) | 0) >>> 0, 0x40000000); // 6e9810: mov dword ptr [edi], 0x40000000
        R.m.w8(((R.esi + 0x25) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6e9816: mov byte ptr [esi + 0x25], dl
        pc = 0x6e9819; continue;
      case 0x6e9819:
        R.edi = (R.pop()) | 0; // 6e9819: pop edi
        R.esi = (R.pop()) | 0; // 6e981a: pop esi
        R.ebp = (R.pop()) | 0; // 6e981b: pop ebp
        R.ebx = (R.pop()) | 0; // 6e981c: pop ebx
        return R.ret(6); // 6e981d: ret 0x18
      default: throw new Error(`f_6e9630: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
