// 0x62c680 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54a110=0t, 54cc30=3tc, 54cdb0=2tc, 62e700=2tc, 669bd0=3, 76d780=2c, 76e040=2tc, 94627a=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62c680(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62c680;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x62c680:
        R.push(0xffffffff); // 62c680: push -1
        R.push(0x95b0f8); // 62c682: push 0x95b0f8
        R.eax = (0) | 0; // 62c687: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 62c68d: push eax
        /* fs */ // 62c68e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x30, 32)) | 0; // 62c695: sub esp, 0x30
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xb63d10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62c698: mov al, byte ptr [0xb63d10]
        R.push((R.ebx >>> 0)); // 62c69d: push ebx
        R.push((R.ebp >>> 0)); // 62c69e: push ebp
        R.push((R.esi >>> 0)); // 62c69f: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 62c6a0: xor esi, esi
        R.ebp = ((R.ecx >>> 0)) | 0; // 62c6a2: mov ebp, ecx
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 62c6a4: test al, 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 62c6a6: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 62c6aa: mov dword ptr [esp + 0x18], esi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 62c6ae: mov dword ptr [esp + 0xc], esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 62c6b2: mov dword ptr [esp + 0x10], esi
        if (!R.zf) { pc = 0x62c6da; continue; } // 62c6b6: jne 0x62c6da
        pc = 0x62c6b8; continue;
      case 0x62c6b8:
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 62c6b8: mov dl, al
        R.ecx = (0xb63d08) | 0; // 62c6ba: mov ecx, 0xb63d08
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 62c6bf: or dl, 1
        R.m.w8(((0xb63d10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 62c6c2: mov byte ptr [0xb63d10], dl
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 62c6c8: call 0x54a110
        R.push(0x62ce20); // 62c6cd: push 0x62ce20
        R.call(0x94627a, { n: 1, thisEcx: false, calleeClean: false }); // 62c6d2: call 0x94627a
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62c6d7: add esp, 4
        pc = 0x62c6da; continue;
      case 0x62c6da:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xb63d10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62c6da: mov al, byte ptr [0xb63d10]
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 62c6df: test al, 2
        if (!R.zf) { pc = 0x62c705; continue; } // 62c6e1: jne 0x62c705
        pc = 0x62c6e3; continue;
      case 0x62c6e3:
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 62c6e3: mov dl, al
        R.ecx = (0xb63d18) | 0; // 62c6e5: mov ecx, 0xb63d18
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 62c6ea: or dl, 2
        R.m.w8(((0xb63d10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 62c6ed: mov byte ptr [0xb63d10], dl
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 62c6f3: call 0x54a110
        R.push(0x62ce10); // 62c6f8: push 0x62ce10
        R.call(0x94627a, { n: 1, thisEcx: false, calleeClean: false }); // 62c6fd: call 0x94627a
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62c702: add esp, 4
        pc = 0x62c705; continue;
      case 0x62c705:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((0xb63d10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62c705: mov cl, byte ptr [0xb63d10]
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 62c70b: mov al, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 62c70d: test al, cl
        if (!R.zf) { pc = 0x62c732; continue; } // 62c70f: jne 0x62c732
        pc = 0x62c711; continue;
      case 0x62c711:
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 62c711: mov dl, cl
        R.ecx = (0xb63d20) | 0; // 62c713: mov ecx, 0xb63d20
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 62c718: or dl, al
        R.m.w8(((0xb63d10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 62c71a: mov byte ptr [0xb63d10], dl
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 62c720: call 0x54a110
        R.push(0x62ce00); // 62c725: push 0x62ce00
        R.call(0x94627a, { n: 1, thisEcx: false, calleeClean: false }); // 62c72a: call 0x94627a
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62c72f: add esp, 4
        pc = 0x62c732; continue;
      case 0x62c732:
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 62c732: mov ecx, dword ptr [esp + 0x4c]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 62c736: cmp ecx, esi
        if (R.zf) { pc = 0x62cde1; continue; } // 62c738: je 0x62cde1
        pc = 0x62c73e; continue;
      case 0x62c73e:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 62c73e: mov eax, dword ptr [ecx]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62c740: mov edx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 62c746: cmp eax, edx
        if (!R.cL) { pc = 0x62cde1; continue; } // 62c748: jge 0x62cde1
        pc = 0x62c74e; continue;
      case 0x62c74e:
        R.ecx = (R.m.u32(((R.ecx + 0x61) | 0) >>> 0)) | 0; // 62c74e: mov ecx, dword ptr [ecx + 0x61]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 62c751: cmp ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 62c753: mov dword ptr [esp + 0x1c], ecx
        if (R.zf) { pc = 0x62cde1; continue; } // 62c757: je 0x62cde1
        pc = 0x62c75d; continue;
      case 0x62c75d:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 62c75d: mov edx, dword ptr [ebp]
        R.ebx = ((R.eax >>> 0)) | 0; // 62c760: mov ebx, eax
        R.ebx = (R.shl((R.ebx >>> 0), 0x5, 32)) | 0; // 62c762: shl ebx, 5
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 62c765: sub ebx, eax
        R.eax = (R.m.u32(((R.ebx + R.edx) | 0) >>> 0)) | 0; // 62c767: mov eax, dword ptr [ebx + edx]
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 62c76a: add ebx, edx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 62c76c: mov dword ptr [esp + 0x2c], eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62c770: mov dx, word ptr [esp + 0x2e]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 62c775: mov dword ptr [esp + 0x20], ebx
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 62c779: mov ecx, dword ptr [ebx + 4]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((0xae2c92) | 0) >>> 0), 16); // 62c77c: cmp dx, word ptr [0xae2c92]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 62c783: mov dword ptr [esp + 0x30], ecx
        if (!R.zf) { pc = 0x62c796; continue; } // 62c787: jne 0x62c796
        pc = 0x62c789; continue;
      case 0x62c789:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 62c789: cmp ax, word ptr [0xae2c90]
        if (R.zf) { pc = 0x62cde1; continue; } // 62c790: je 0x62cde1
        pc = 0x62c796; continue;
      case 0x62c796:
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 62c796: mov eax, dword ptr [ebx + 4]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 62c799: mov ecx, dword ptr [ebx]
        R.push((R.eax >>> 0)); // 62c79b: push eax
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 62c79c: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 62c7a0: push ecx
        R.push((R.edx >>> 0)); // 62c7a1: push edx
        R.ecx = (0xae2c90) | 0; // 62c7a2: mov ecx, 0xae2c90
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 62c7a7: call 0x54cc30
        R.eax = (R.m.u32(((R.esp + 0x26) | 0) >>> 0)) | 0; // 62c7ac: mov eax, dword ptr [esp + 0x26]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.esi >>> 0)); // 62c7b0: mov dword ptr [esp + 0x44], esi
        R.edx = (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) << 16 >> 16)) | 0; // 62c7b4: movsx edx, word ptr [esp + 0x24]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 62c7b9: and eax, 0xffff
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 62c7be: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 62c7c1: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 62c7c4: mov ecx, dword ptr [ebp + 8]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 62c7c7: lea esi, [eax + eax*4]
        R.eax = (R.m.u32(((R.ebx + 0xe) | 0) >>> 0)) | 0; // 62c7ca: mov eax, dword ptr [ebx + 0xe]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 62c7cd: add esi, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 62c7cf: cmp eax, ecx
        if (!R.cLE) { pc = 0x62c7d8; continue; } // 62c7d1: jg 0x62c7d8
        pc = 0x62c7d3; continue;
      case 0x62c7d3:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 62c7d3: cmp eax, -1
        if (!R.cL) { pc = 0x62c7df; continue; } // 62c7d6: jge 0x62c7df
        pc = 0x62c7d8; continue;
      case 0x62c7d8:
        R.m.w32(((R.ebx + 0xe) | 0) >>> 0, 0xffffffff); // 62c7d8: mov dword ptr [ebx + 0xe], 0xffffffff
        pc = 0x62c7df; continue;
      case 0x62c7df:
        R.push((R.edi >>> 0)); // 62c7df: push edi
        R.edi = (R.m.u32(((R.ebx + 0xe) | 0) >>> 0)) | 0; // 62c7e0: mov edi, dword ptr [ebx + 0xe]
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 62c7e3: cmp edi, -1
        if (R.zf) { pc = 0x62c8b6; continue; } // 62c7e6: je 0x62c8b6
        pc = 0x62c7ec; continue;
      case 0x62c7ec:
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 62c7ec: mov edx, dword ptr [ebp + 4]
        R.edi = (((R.edi + R.edi * 2) | 0)) | 0; // 62c7ef: lea edi, [edi + edi*2]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 62c7f2: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 62c7f5: add edi, edx
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 62c7f7: lea edx, [esp + 0x30]
        R.eax = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 62c7fb: mov eax, dword ptr [edi + 0x24]
        R.ecx = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 62c7fe: mov ecx, dword ptr [edi + 0x20]
        R.push((R.eax >>> 0)); // 62c801: push eax
        R.push((R.ecx >>> 0)); // 62c802: push ecx
        R.push((R.edx >>> 0)); // 62c803: push edx
        R.ecx = (0xae2c90) | 0; // 62c804: mov ecx, 0xae2c90
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 62c809: call 0x54cc30
        R.push((R.eax >>> 0)); // 62c80e: push eax
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 62c80f: lea eax, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 62c813: push eax
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 62c814: lea ecx, [esp + 0x30]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 62c818: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x2a) | 0) >>> 0)) | 0; // 62c81d: mov eax, dword ptr [esp + 0x2a]
        R.edx = (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 62c821: movsx edx, word ptr [esp + 0x28]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 62c826: and eax, 0xffff
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 62c82b: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 62c82e: lea eax, [eax + ecx*8]
        R.ecx = (((R.m.u16(((R.edi + 0x2a) | 0) >>> 0)) << 16 >> 16)) | 0; // 62c831: movsx ecx, word ptr [edi + 0x2a]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 62c835: lea eax, [eax + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 62c838: add eax, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 62c83a: cmp eax, ecx
        if (!R.cL) { pc = 0x62c847; continue; } // 62c83c: jge 0x62c847
        pc = 0x62c83e; continue;
      case 0x62c83e:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 62c83e: mov dword ptr [esp + 0x18], esi
        pc = 0x62cb35; continue; // 62c842: jmp 0x62cb35
      case 0x62c847:
        R.edx = (((R.m.u16(((R.edi + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 62c847: movsx edx, word ptr [edi + 0x28]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 62c84b: cmp eax, edx
        if (!R.cL) { pc = 0x62c870; continue; } // 62c84d: jge 0x62c870
        pc = 0x62c84f; continue;
      case 0x62c84f:
        R.edx = (((R.ecx + R.eax) | 0)) | 0; // 62c84f: lea edx, [ecx + eax]
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 62c852: cmp esi, edx
        if (!R.cL) { pc = 0x62c867; continue; } // 62c854: jge 0x62c867
        pc = 0x62c856; continue;
      case 0x62c856:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 62c856: sub eax, ecx
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 62c858: sub esi, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 62c85a: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 62c85e: mov dword ptr [esp + 0x18], esi
        pc = 0x62cb35; continue; // 62c862: jmp 0x62cb35
      case 0x62c867:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 62c867: mov dword ptr [esp + 0x10], esi
        pc = 0x62cb35; continue; // 62c86b: jmp 0x62cb35
      case 0x62c870:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 62c870: sub eax, ecx
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 62c872: cmp esi, eax
        if (R.cLE) { pc = 0x62c89f; continue; } // 62c874: jle 0x62c89f
        pc = 0x62c876; continue;
      case 0x62c876:
        R.ecx = ((R.esi >>> 0)) | 0; // 62c876: mov ecx, esi
        R.push(0x1); // 62c878: push 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 62c87a: sub ecx, edx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 62c87c: sub eax, ecx
        R.esi = (R.sub((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 62c87e: sub esi, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 62c880: mov dword ptr [esp + 0x14], eax
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 62c884: sub esi, eax
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 62c886: mov eax, dword ptr [esp + 0x54]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 62c88a: mov dword ptr [esp + 0x18], ecx
        R.push((R.eax >>> 0)); // 62c88e: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 62c88f: mov ecx, ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 62c891: mov dword ptr [esp + 0x20], esi
        R.call(0x62e700, { n: 2, thisEcx: true, calleeClean: true }); // 62c895: call 0x62e700
        pc = 0x62cb35; continue; // 62c89a: jmp 0x62cb35
      case 0x62c89f:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 62c89f: mov eax, dword ptr [esp + 0x50]
        R.push(0x1); // 62c8a3: push 1
        R.push((R.eax >>> 0)); // 62c8a5: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 62c8a6: mov ecx, ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 62c8a8: mov dword ptr [esp + 0x1c], esi
        R.call(0x62e700, { n: 2, thisEcx: true, calleeClean: true }); // 62c8ac: call 0x62e700
        pc = 0x62cb35; continue; // 62c8b1: jmp 0x62cb35
      case 0x62c8b6:
        R.ebp = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 62c8b6: mov ebp, dword ptr [esp + 0x50]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 62c8ba: xor ecx, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 62c8bc: mov dword ptr [esp + 0x14], esi
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 62c8c0: mov eax, dword ptr [ebp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62c8c3: test eax, eax
        if (R.zf) { pc = 0x62c930; continue; } // 62c8c5: je 0x62c930
        pc = 0x62c8c7; continue;
      case 0x62c8c7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62c8c7: mov cl, byte ptr [ebp + 0x5e]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x8, 32)) | 0; // 62c8ca: and ecx, 8
        R.push((R.ecx >>> 0)); // 62c8cd: push ecx
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 62c8ce: mov ecx, dword ptr [0xb74318]
        R.push((R.eax >>> 0)); // 62c8d4: push eax
        R.call(0x76d780, { n: 2, thisEcx: false, calleeClean: true }); // 62c8d5: call 0x76d780
        R.m.w8(((R.esp + 0x50) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 62c8da: mov byte ptr [esp + 0x50], al
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 62c8de: mov eax, dword ptr [ebp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 62c8e1: mov edx, dword ptr [esp + 0x50]
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 62c8e5: mov ecx, dword ptr [eax + 0x53]
        R.push((R.edx >>> 0)); // 62c8e8: push edx
        R.push((R.ecx >>> 0)); // 62c8e9: push ecx
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 62c8ea: mov ecx, dword ptr [0xb74318]
        R.call(0x76e040, { n: 2, thisEcx: true, calleeClean: true }); // 62c8f0: call 0x76e040
        R.edx = ((R.eax >>> 0)) | 0; // 62c8f5: mov edx, eax
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62c8f7: mov di, word ptr [0xae2c92]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 62c8fe: mov eax, dword ptr [edx]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 62c900: mov dword ptr [esp + 0x30], eax
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 62c904: mov ecx, dword ptr [edx + 4]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 62c907: mov dword ptr [esp + 0x34], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62c90b: mov cx, word ptr [esp + 0x32]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 62c910: cmp cx, di
        if (R.cBE) { pc = 0x62c91c; continue; } // 62c913: jbe 0x62c91c
        pc = 0x62c915; continue;
      case 0x62c915:
        R.ecx = (0x1) | 0; // 62c915: mov ecx, 1
        pc = 0x62c937; continue; // 62c91a: jmp 0x62c937
      case 0x62c91c:
        if (!R.cf) { pc = 0x62c922; continue; } // 62c91c: jae 0x62c922
        pc = 0x62c91e; continue;
      case 0x62c91e:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 62c91e: xor ecx, ecx
        pc = 0x62c937; continue; // 62c920: jmp 0x62c937
      case 0x62c922:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 62c922: xor ecx, ecx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 62c924: cmp ax, word ptr [0xae2c90]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 62c92b: setg cl
        pc = 0x62c937; continue; // 62c92e: jmp 0x62c937
      case 0x62c930:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62c930: mov di, word ptr [0xae2c92]
        pc = 0x62c937; continue;
      case 0x62c937:
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 62c937: mov eax, dword ptr [ebp + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62c93a: test eax, eax
        if (R.zf) { pc = 0x62cb35; continue; } // 62c93c: je 0x62cb35
        pc = 0x62c942; continue;
      case 0x62c942:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 62c942: test ecx, ecx
        if (!R.zf) { pc = 0x62cb35; continue; } // 62c944: jne 0x62cb35
        pc = 0x62c94a; continue;
      case 0x62c94a:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63d2c) | 0) >>> 0), 32); // 62c94a: cmp eax, dword ptr [0xb63d2c]
        if (!R.zf) { pc = 0x62c96b; continue; } // 62c950: jne 0x62c96b
        pc = 0x62c952; continue;
      case 0x62c952:
        R.sub(R.m.u16(((0xb63d0a) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 62c952: cmp word ptr [0xb63d0a], di
        if (!R.zf) { pc = 0x62c96b; continue; } // 62c959: jne 0x62c96b
        pc = 0x62c95b; continue;
      case 0x62c95b:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c90) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62c95b: mov dx, word ptr [0xae2c90]
        R.sub(R.m.u16(((0xb63d08) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 62c962: cmp word ptr [0xb63d08], dx
        if (R.zf) { pc = 0x62c9a4; continue; } // 62c969: je 0x62c9a4
        pc = 0x62c96b; continue;
      case 0x62c96b:
        R.push(0xb63d20); // 62c96b: push 0xb63d20
        R.push(0xb63d18); // 62c970: push 0xb63d18
        R.push((R.eax >>> 0)); // 62c975: push eax
        R.call(0x669bd0, { n: 3, thisEcx: false, calleeClean: false }); // 62c976: call 0x669bd0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 62c97b: add esp, 0xc
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 62c97e: lea ecx, [esp + 0x38]
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 62c982: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 62c984: sbb eax, eax
        R.push(0xae2c90); // 62c986: push 0xae2c90
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 62c98b: inc eax
        R.push((R.ecx >>> 0)); // 62c98c: push ecx
        R.m.w32(((0xb63d30) | 0) >>> 0, (R.eax >>> 0)); // 62c98d: mov dword ptr [0xb63d30], eax
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 62c992: mov eax, dword ptr [ebp + 0x39]
        R.ecx = (0xb63d08) | 0; // 62c995: mov ecx, 0xb63d08
        R.m.w32(((0xb63d2c) | 0) >>> 0, (R.eax >>> 0)); // 62c99a: mov dword ptr [0xb63d2c], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 62c99f: call 0x417c10
        pc = 0x62c9a4; continue;
      case 0x62c9a4:
        R.eax = (R.m.u32(((0xb63d30) | 0) >>> 0)) | 0; // 62c9a4: mov eax, dword ptr [0xb63d30]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62c9a9: test eax, eax
        if (R.zf) { pc = 0x62cb35; continue; } // 62c9ab: je 0x62cb35
        pc = 0x62c9b1; continue;
      case 0x62c9b1:
        R.edx = (R.m.u32(((0xb63d24) | 0) >>> 0)) | 0; // 62c9b1: mov edx, dword ptr [0xb63d24]
        R.eax = (R.m.u32(((0xb63d20) | 0) >>> 0)) | 0; // 62c9b7: mov eax, dword ptr [0xb63d20]
        R.push((R.edx >>> 0)); // 62c9bc: push edx
        R.push((R.eax >>> 0)); // 62c9bd: push eax
        R.ecx = (0xae2c90) | 0; // 62c9be: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 62c9c3: mov dword ptr [esp + 0x1c], 0
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 62c9cb: call 0x54cdb0
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 62c9d0: mov ecx, dword ptr [0xae2c94]
        R.edx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 62c9d6: mov edx, dword ptr [0xae2c90]
        R.push((R.ecx >>> 0)); // 62c9dc: push ecx
        R.push((R.edx >>> 0)); // 62c9dd: push edx
        R.ecx = (0xb63d18) | 0; // 62c9de: mov ecx, 0xb63d18
        R.edi = ((R.eax >>> 0)) | 0; // 62c9e3: mov edi, eax
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 62c9e5: call 0x54cdb0
        R.edx = ((R.eax >>> 0)) | 0; // 62c9ea: mov edx, eax
        R.sub(((R.edi >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 62c9ec: cmp di, dx
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edx >>> 0)); // 62c9ef: mov dword ptr [esp + 0x50], edx
        if (!R.cf) { pc = 0x62ca87; continue; } // 62c9f3: jae 0x62ca87
        pc = 0x62c9f9; continue;
      case 0x62c9f9:
        R.edi = (R.logic((R.edi >>> 0) & 0xffff, 32)) | 0; // 62c9f9: and edi, 0xffff
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 62c9ff: cmp edi, esi
        if (!R.cL) { pc = 0x62ca09; continue; } // 62ca01: jge 0x62ca09
        pc = 0x62ca03; continue;
      case 0x62ca03:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 62ca03: mov dword ptr [esp + 0x1c], edi
        pc = 0x62ca0f; continue; // 62ca07: jmp 0x62ca0f
      case 0x62ca09:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 62ca09: mov dword ptr [esp + 0x1c], esi
        R.edi = ((R.esi >>> 0)) | 0; // 62ca0d: mov edi, esi
        pc = 0x62ca0f; continue;
      case 0x62ca0f:
        R.esi = (R.sub((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 62ca0f: sub esi, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 62ca11: mov dword ptr [esp + 0x10], esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 62ca15: xor esi, esi
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 62ca17: test edi, edi
        if (R.cLE) { pc = 0x62cac5; continue; } // 62ca19: jle 0x62cac5
        pc = 0x62ca1f; continue;
      case 0x62ca1f:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 62ca1f: mov eax, dword ptr [ebp]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 62ca22: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 62ca25: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62ca28: sub ecx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 62ca2a: mov eax, dword ptr [0xae2d0c]
        R.sub(R.m.u8(((R.ecx + R.eax + 0xa) | 0) >>> 0), 0x32, 8); // 62ca2f: cmp byte ptr [ecx + eax + 0xa], 0x32
        if (!R.cf) { pc = 0x62cac5; continue; } // 62ca34: jae 0x62cac5
        pc = 0x62ca3a; continue;
      case 0x62ca3a:
        R.ecx = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 62ca3a: movsx ecx, byte ptr [ebp + 0x5b]
        R.eax = (0x55555556) | 0; // 62ca3e: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 62ca43: imul ecx
        R.ecx = ((R.edx >>> 0)) | 0; // 62ca45: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 62ca47: shr ecx, 0x1f
        R.edx = (((R.edx + R.ecx + 0x2) | 0)) | 0; // 62ca4a: lea edx, [edx + ecx + 2]
        R.push((R.edx >>> 0)); // 62ca4e: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62ca4f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62ca54: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62ca57: test eax, eax
        if (!R.zf) { pc = 0x62ca78; continue; } // 62ca59: jne 0x62ca78
        pc = 0x62ca5b; continue;
      case 0x62ca5b:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 62ca5b: mov eax, dword ptr [ebp]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 62ca5e: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 62ca64: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 62ca67: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62ca6a: sub ecx, eax
        R.eax = (((R.ecx + R.edx + 0xa) | 0)) | 0; // 62ca6c: lea eax, [ecx + edx + 0xa]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62ca70: mov cl, byte ptr [ecx + edx + 0xa]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 62ca74: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 62ca76: mov byte ptr [eax], cl
        pc = 0x62ca78; continue;
      case 0x62ca78:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 62ca78: mov eax, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 62ca7c: mov edx, dword ptr [esp + 0x50]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 62ca80: inc esi
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 62ca81: cmp esi, eax
        if (R.cL) { pc = 0x62ca1f; continue; } // 62ca83: jl 0x62ca1f
        pc = 0x62ca85; continue;
      case 0x62ca85:
        pc = 0x62cac5; continue; // 62ca85: jmp 0x62cac5
      case 0x62ca87:
        R.ecx = ((R.edi >>> 0)) | 0; // 62ca87: mov ecx, edi
        R.eax = ((R.edx >>> 0)) | 0; // 62ca89: mov eax, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 62ca8b: and ecx, 0xffff
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 62ca91: and eax, 0xffff
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 62ca96: add eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 62ca98: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 62ca99: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 62ca9b: sar eax, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62ca9d: sub ecx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 62ca9f: mov dword ptr [esp + 0x10], ecx
        if (!R.sf) { pc = 0x62caad; continue; } // 62caa3: jns 0x62caad
        pc = 0x62caa5; continue;
      case 0x62caa5:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 62caa5: mov dword ptr [esp + 0x10], 0
        pc = 0x62caad; continue;
      case 0x62caad:
        R.sub((R.esi >>> 0), R.m.u32(((R.esp + 0x10) | 0) >>> 0), 32); // 62caad: cmp esi, dword ptr [esp + 0x10]
        if (!R.cL) { pc = 0x62cab7; continue; } // 62cab1: jge 0x62cab7
        pc = 0x62cab3; continue;
      case 0x62cab3:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 62cab3: mov dword ptr [esp + 0x10], esi
        pc = 0x62cab7; continue;
      case 0x62cab7:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 62cab7: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 62cabb: mov edx, dword ptr [esp + 0x50]
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 62cabf: sub esi, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 62cac1: mov dword ptr [esp + 0x18], esi
        pc = 0x62cac5; continue;
      case 0x62cac5:
        R.sub(((R.edx >>> 0) & 0xffff), 0xf, 16); // 62cac5: cmp dx, 0xf
        if (!R.cf) { pc = 0x62caf2; continue; } // 62cac9: jae 0x62caf2
        pc = 0x62cacb; continue;
      case 0x62cacb:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 62cacb: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 62cacf: and edx, 0xffff
        R.eax = (0xf) | 0; // 62cad5: mov eax, 0xf
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 62cada: sub eax, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62cadc: sub ecx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 62cade: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 62cae2: mov dword ptr [esp + 0x10], ecx
        if (!R.sf) { pc = 0x62cb35; continue; } // 62cae6: jns 0x62cb35
        pc = 0x62cae8; continue;
      case 0x62cae8:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 62cae8: mov dword ptr [esp + 0x10], 0
        pc = 0x62cb35; continue; // 62caf0: jmp 0x62cb35
      case 0x62caf2:
        R.ecx = (((R.m.u16(((R.ebx + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 62caf2: movsx ecx, word ptr [ebx + 0xa]
        R.eax = (((R.m.u16(((R.ebx + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 62caf6: movsx eax, word ptr [ebx + 8]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 62cafa: imul ecx, eax
        R.eax = (0x68db8bad) | 0; // 62cafd: mov eax, 0x68db8bad
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 62cb02: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0xc, 32)) | 0; // 62cb04: sar edx, 0xc
        R.ecx = ((R.edx >>> 0)) | 0; // 62cb07: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 62cb09: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 62cb0c: add edx, ecx
        R.sub((R.edx >>> 0), 0x1f40, 32); // 62cb0e: cmp edx, 0x1f40
        if (!R.cL) { pc = 0x62cb35; continue; } // 62cb14: jge 0x62cb35
        pc = 0x62cb16; continue;
      case 0x62cb16:
        R.push(0x2); // 62cb16: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62cb18: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 62cb1d: mov ecx, dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62cb21: add esp, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 62cb24: add eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 62cb26: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 62cb27: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 62cb29: sar eax, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62cb2b: sub ecx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 62cb2d: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 62cb31: mov dword ptr [esp + 0x10], ecx
        pc = 0x62cb35; continue;
      case 0x62cb35:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 62cb35: mov edx, dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62cb39: mov al, byte ptr [ebx + 0x1e]
        R.ebp = (((R.m.u16(((R.ebx + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 62cb3c: movsx ebp, word ptr [ebx + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62cb40: mov cl, byte ptr [edx + 0x34]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 62cb43: sub al, cl
        if (!R.sf) { pc = 0x62cb4b; continue; } // 62cb45: jns 0x62cb4b
        pc = 0x62cb47; continue;
      case 0x62cb47:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 62cb47: xor al, al
        pc = 0x62cb51; continue; // 62cb49: jmp 0x62cb51
      case 0x62cb4b:
        R.sub(((R.eax >>> 0) & 0xff), 0x64, 8); // 62cb4b: cmp al, 0x64
        if (R.cLE) { pc = 0x62cb51; continue; } // 62cb4d: jle 0x62cb51
        pc = 0x62cb4f; continue;
      case 0x62cb4f:
        R.eax = ((R.eax & 0xffffff00) | (((0x64) & 0xff) << 0)) | 0; // 62cb4f: mov al, 0x64
        pc = 0x62cb51; continue;
      case 0x62cb51:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 62cb51: movsx ax, al
        R.esi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62cb55: movsx esi, cl
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 62cb58: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 62cb5b: shl eax, 2
        R.edx = ((R.eax >>> 0)) | 0; // 62cb5e: mov edx, eax
        R.eax = (0x3e8) | 0; // 62cb60: mov eax, 0x3e8
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 62cb65: sub eax, edx
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62cb67: movsx ebx, ax
        R.eax = ((R.ebx >>> 0)) | 0; // 62cb6a: mov eax, ebx
        R.edx = R.eax < 0 ? -1 : 0; // 62cb6c: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 62cb6d: sub eax, edx
        R.edi = ((R.eax >>> 0)) | 0; // 62cb6f: mov edi, eax
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 62cb71: lea eax, [esi + esi*4]
        R.edi = (R.sar((R.edi >>> 0), 0x1, 32)) | 0; // 62cb74: sar edi, 1
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 62cb76: lea ecx, [eax + eax*4]
        R.eax = (0x66666667) | 0; // 62cb79: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 62cb7e: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 62cb80: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 62cb83: mov eax, edx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 62cb85: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 62cb89: shr eax, 0x1f
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 62cb8c: neg ecx
        R.eax = (((R.edx + R.eax + 0xf) | 0)) | 0; // 62cb8e: lea eax, [edx + eax + 0xf]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 62cb92: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62cb96: shl ecx, 5
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 62cb99: lea eax, [eax + eax*4]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 62cb9c: sub ecx, edx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 62cb9e: lea eax, [eax + eax*4]
        R.ecx = (((R.ebp + R.ecx * 2) | 0)) | 0; // 62cba1: lea ecx, [ebp + ecx*2]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 62cba5: shl eax, 2
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62cba8: movsx eax, ax
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 62cbab: cmp ecx, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 62cbad: mov dword ptr [esp + 0x20], eax
        if (!R.cL) { pc = 0x62cbb8; continue; } // 62cbb1: jge 0x62cbb8
        pc = 0x62cbb3; continue;
      case 0x62cbb3:
        R.ecx = (0xfa0) | 0; // 62cbb3: mov ecx, 0xfa0
        pc = 0x62cbb8; continue;
      case 0x62cbb8:
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 62cbb8: shl esi, 4
        R.eax = (0x66666667) | 0; // 62cbbb: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 62cbc0: imul esi
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 62cbc2: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 62cbc5: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 62cbc7: shr eax, 0x1f
        R.esi = (((R.edx + R.eax + 0x54) | 0)) | 0; // 62cbca: lea esi, [edx + eax + 0x54]
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 62cbce: lea eax, [esi + esi*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 62cbd1: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 62cbd4: shl eax, 2
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62cbd7: movsx edx, ax
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 62cbda: cmp edx, ecx
        if (!R.cL) { pc = 0x62cbe0; continue; } // 62cbdc: jge 0x62cbe0
        pc = 0x62cbde; continue;
      case 0x62cbde:
        R.eax = ((R.ecx >>> 0)) | 0; // 62cbde: mov eax, ecx
        pc = 0x62cbe0; continue;
      case 0x62cbe0:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62cbe0: movsx edx, di
        { const p = BigInt(((R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 62cbe3: imul edx, dword ptr [esp + 0x10]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62cbe8: movsx eax, ax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 62cbeb: add ecx, edx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 62cbed: cmp ecx, eax
        if (R.cLE) { pc = 0x62cbf3; continue; } // 62cbef: jle 0x62cbf3
        pc = 0x62cbf1; continue;
      case 0x62cbf1:
        R.ecx = ((R.eax >>> 0)) | 0; // 62cbf1: mov ecx, eax
        pc = 0x62cbf3; continue;
      case 0x62cbf3:
        { const p = BigInt(((R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0)) * BigInt((((R.ebx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebx = (Number(BigInt.asIntN(32, p))) | 0; } // 62cbf3: imul ebx, dword ptr [esp + 0x14]
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 62cbf8: add ecx, ebx
        R.sub((R.ebp >>> 0), 0x267a, 32); // 62cbfa: cmp ebp, 0x267a
        if (R.cLE) { pc = 0x62cc21; continue; } // 62cc00: jle 0x62cc21
        pc = 0x62cc02; continue;
      case 0x62cc02:
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 62cc02: sub ecx, ebp
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 62cc04: mov dword ptr [esp + 0x50], ecx
        R.fpush(R.m.s32(((R.esp + 0x50) | 0) >>> 0)); // 62cc08: fild dword ptr [esp + 0x50]
        R.st[0] = R.st[0] * 0.1; // 62cc0c: fmul qword ptr [0x967880]
        R.ftol(); // 62cc12: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62cc17: movsx ecx, ax
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 62cc1a: add ecx, ebp
        pc = 0x62ccdd; continue; // 62cc1c: jmp 0x62ccdd
      case 0x62cc21:
        R.sub((R.ebp >>> 0), 0x2328, 32); // 62cc21: cmp ebp, 0x2328
        if (R.cLE) { pc = 0x62cc5f; continue; } // 62cc27: jle 0x62cc5f
        pc = 0x62cc29; continue;
      case 0x62cc29:
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 62cc29: sub ecx, ebp
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 62cc2b: mov dword ptr [esp + 0x50], ecx
        R.fpush(R.m.s32(((R.esp + 0x50) | 0) >>> 0)); // 62cc2f: fild dword ptr [esp + 0x50]
        R.st[0] = R.st[0] * 0.2; // 62cc33: fmul qword ptr [0x968918]
        R.ftol(); // 62cc39: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62cc3e: movsx ecx, ax
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 62cc41: add ecx, ebp
        R.sub((R.ecx >>> 0), 0x267a, 32); // 62cc43: cmp ecx, 0x267a
        if (R.cLE) { pc = 0x62ccdd; continue; } // 62cc49: jle 0x62ccdd
        pc = 0x62cc4f; continue;
      case 0x62cc4f:
        R.ecx = (R.add((R.ecx >>> 0), 0xffffd986, 32)) | 0; // 62cc4f: add ecx, 0xffffd986
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 62cc55: mov dword ptr [esp + 0x50], ecx
        R.fpush(R.m.s32(((R.esp + 0x50) | 0) >>> 0)); // 62cc59: fild dword ptr [esp + 0x50]
        pc = 0x62ccc9; continue; // 62cc5d: jmp 0x62ccc9
      case 0x62cc5f:
        R.sub((R.ecx >>> 0), 0x1b58, 32); // 62cc5f: cmp ecx, 0x1b58
        if (R.cLE) { pc = 0x62ccdd; continue; } // 62cc65: jle 0x62ccdd
        pc = 0x62cc67; continue;
      case 0x62cc67:
        R.ecx = (R.add((R.ecx >>> 0), 0xffffe4a8, 32)) | 0; // 62cc67: add ecx, 0xffffe4a8
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 62cc6d: mov dword ptr [esp + 0x50], ecx
        R.fpush(R.m.s32(((R.esp + 0x50) | 0) >>> 0)); // 62cc71: fild dword ptr [esp + 0x50]
        R.st[0] = R.st[0] * 0.925; // 62cc75: fmul qword ptr [0x96af30]
        R.ftol(); // 62cc7b: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62cc80: movsx ecx, ax
        R.ecx = (R.add((R.ecx >>> 0), 0x1b58, 32)) | 0; // 62cc83: add ecx, 0x1b58
        R.sub((R.ecx >>> 0), 0x2328, 32); // 62cc89: cmp ecx, 0x2328
        if (R.cLE) { pc = 0x62ccb3; continue; } // 62cc8f: jle 0x62ccb3
        pc = 0x62cc91; continue;
      case 0x62cc91:
        R.ecx = (R.add((R.ecx >>> 0), 0xffffdcd8, 32)) | 0; // 62cc91: add ecx, 0xffffdcd8
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 62cc97: mov dword ptr [esp + 0x50], ecx
        R.fpush(R.m.s32(((R.esp + 0x50) | 0) >>> 0)); // 62cc9b: fild dword ptr [esp + 0x50]
        R.st[0] = R.st[0] * 0.22; // 62cc9f: fmul qword ptr [0x96bad0]
        R.ftol(); // 62cca5: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62ccaa: movsx ecx, ax
        R.ecx = (R.add((R.ecx >>> 0), 0x2328, 32)) | 0; // 62ccad: add ecx, 0x2328
        pc = 0x62ccb3; continue;
      case 0x62ccb3:
        R.sub((R.ecx >>> 0), 0x267a, 32); // 62ccb3: cmp ecx, 0x267a
        if (R.cLE) { pc = 0x62ccdd; continue; } // 62ccb9: jle 0x62ccdd
        pc = 0x62ccbb; continue;
      case 0x62ccbb:
        R.ecx = (R.add((R.ecx >>> 0), 0xffffd986, 32)) | 0; // 62ccbb: add ecx, 0xffffd986
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 62ccc1: mov dword ptr [esp + 0x50], ecx
        R.fpush(R.m.s32(((R.esp + 0x50) | 0) >>> 0)); // 62ccc5: fild dword ptr [esp + 0x50]
        pc = 0x62ccc9; continue;
      case 0x62ccc9:
        R.st[0] = R.st[0] * 0.5; // 62ccc9: fmul qword ptr [0x968968]
        R.ftol(); // 62cccf: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62ccd4: movsx ecx, ax
        R.ecx = (R.add((R.ecx >>> 0), 0x267a, 32)) | 0; // 62ccd7: add ecx, 0x267a
        pc = 0x62ccdd; continue;
      case 0x62ccdd:
        R.sub((R.ecx >>> 0), 0x2710, 32); // 62ccdd: cmp ecx, 0x2710
        if (R.cLE) { pc = 0x62ccea; continue; } // 62cce3: jle 0x62ccea
        pc = 0x62cce5; continue;
      case 0x62cce5:
        R.ecx = (0x2710) | 0; // 62cce5: mov ecx, 0x2710
        pc = 0x62ccea; continue;
      case 0x62ccea:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 62ccea: mov edx, dword ptr [esp + 0x1c]
        R.eax = (((R.edx + R.edx * 2) | 0)) | 0; // 62ccee: lea eax, [edx + edx*2]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 62ccf1: shl eax, 2
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 62ccf4: sub eax, edx
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 62ccf6: neg eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62ccf8: add ecx, eax
        R.edi = (((R.ecx + R.eax * 4) | 0)) | 0; // 62ccfa: lea edi, [ecx + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 62ccfd: mov eax, dword ptr [esp + 0x20]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 62cd01: cmp edi, eax
        if (!R.cL) { pc = 0x62cd0a; continue; } // 62cd03: jge 0x62cd0a
        pc = 0x62cd05; continue;
      case 0x62cd05:
        R.edi = (0x1388) | 0; // 62cd05: mov edi, 0x1388
        pc = 0x62cd0a; continue;
      case 0x62cd0a:
        R.eax = ((R.esi >>> 0)) | 0; // 62cd0a: mov eax, esi
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62cd0c: movsx edx, ax
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 62cd0f: cmp edx, edi
        if (!R.cL) { pc = 0x62cd15; continue; } // 62cd11: jge 0x62cd15
        pc = 0x62cd13; continue;
      case 0x62cd13:
        R.eax = ((R.edi >>> 0)) | 0; // 62cd13: mov eax, edi
        pc = 0x62cd15; continue;
      case 0x62cd15:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62cd15: movsx eax, ax
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 62cd18: cmp edi, eax
        if (R.cLE) { pc = 0x62cd1e; continue; } // 62cd1a: jle 0x62cd1e
        pc = 0x62cd1c; continue;
      case 0x62cd1c:
        R.edi = ((R.eax >>> 0)) | 0; // 62cd1c: mov edi, eax
        pc = 0x62cd1e; continue;
      case 0x62cd1e:
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 62cd1e: mov ebp, dword ptr [esp + 0x24]
        R.fpush(1.0); // 62cd22: fld qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62cd28: mov ax, word ptr [ebp + 0xc]
        R.ebx = (((R.m.u16(((R.ebp + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 62cd2c: movsx ebx, word ptr [ebp + 0xa]
        R.sub(((R.eax >>> 0) & 0xffff), 0x3e8, 16); // 62cd30: cmp ax, 0x3e8
        if (R.cLE) { pc = 0x62cd5c; continue; } // 62cd34: jle 0x62cd5c
        pc = 0x62cd36; continue;
      case 0x62cd36:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62cd36: movsx eax, ax
        R.fpop(); // 62cd39: fstp st(0)
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 62cd3b: mov dword ptr [esp + 0x50], eax
        R.fpush(R.m.s32(((R.esp + 0x50) | 0) >>> 0)); // 62cd3f: fild dword ptr [esp + 0x50]
        R.st[0] = R.st[0] * 0.0004; // 62cd43: fmul qword ptr [0x96a608]
        R.st[0] = 1.4 - R.st[0]; // 62cd49: fsubr qword ptr [0x968dc0]
        R.fcom(R.st[0], 0.95); // 62cd4f: fcom qword ptr [0x9689d0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 62cd55: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 62cd57: test ah, 0x41
        if (!R.zf) { pc = 0x62cd6e; continue; } // 62cd5a: jne 0x62cd6e
        pc = 0x62cd5c; continue;
      case 0x62cd5c:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 62cd5c: mov esi, dword ptr [esp + 0x10]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 62cd60: test esi, esi
        if (R.cLE) { pc = 0x62cd72; continue; } // 62cd62: jle 0x62cd72
        pc = 0x62cd64; continue;
      case 0x62cd64:
        R.fpop(); // 62cd64: fstp st(0)
        R.fpush(0.95); // 62cd66: fld qword ptr [0x9689d0]
        pc = 0x62cd72; continue; // 62cd6c: jmp 0x62cd72
      case 0x62cd6e:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 62cd6e: mov esi, dword ptr [esp + 0x10]
        pc = 0x62cd72; continue;
      case 0x62cd72:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 62cd72: mov eax, dword ptr [esp + 0x14]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 62cd76: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 62cd79: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 62cd7c: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 62cd7f: shl ecx, 2
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 62cd82: mov dword ptr [esp + 0x50], ecx
        R.fpush(R.m.s32(((R.esp + 0x50) | 0) >>> 0)); // 62cd86: fild dword ptr [esp + 0x50]
        R.st[0] = R.st[0] * R.st[1]; // 62cd8a: fmul st(1)
        R.ftol(); // 62cd8c: call 0x945640
        R.edx = ((R.eax >>> 0)) | 0; // 62cd91: mov edx, eax
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 62cd93: lea eax, [esi + esi*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 62cd96: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 62cd99: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 62cd9c: shl eax, 1
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 62cd9e: mov dword ptr [esp + 0x50], eax
        R.fpush(R.m.s32(((R.esp + 0x50) | 0) >>> 0)); // 62cda2: fild dword ptr [esp + 0x50]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edx >>> 0)); // 62cda6: mov dword ptr [esp + 0x50], edx
        R.st[0] = R.st[0] * R.st[1]; // 62cdaa: fmul st(1)
        R.ftol(); // 62cdac: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 62cdb1: mov ecx, dword ptr [esp + 0x50]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 62cdb5: add eax, ebx
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 62cdb7: add eax, ecx
        R.sub((R.eax >>> 0), 0x2710, 32); // 62cdb9: cmp eax, 0x2710
        R.fpop(); // 62cdbe: fstp st(0)
        if (R.cLE) { pc = 0x62cdc7; continue; } // 62cdc0: jle 0x62cdc7
        pc = 0x62cdc2; continue;
      case 0x62cdc2:
        R.eax = (0x2710) | 0; // 62cdc2: mov eax, 0x2710
        pc = 0x62cdc7; continue;
      case 0x62cdc7:
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 62cdc7: lea edx, [esp + 0x38]
        R.push(0xae2c90); // 62cdcb: push 0xae2c90
        R.push((R.edx >>> 0)); // 62cdd0: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 62cdd1: mov ecx, ebp
        R.m.w16(((R.ebp + 0x8) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 62cdd3: mov word ptr [ebp + 8], di
        R.m.w16(((R.ebp + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 62cdd7: mov word ptr [ebp + 0xa], ax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 62cddb: call 0x417c10
        R.edi = (R.pop()) | 0; // 62cde0: pop edi
        pc = 0x62cde1; continue;
      case 0x62cde1:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 62cde1: mov ecx, dword ptr [esp + 0x3c]
        R.esi = (R.pop()) | 0; // 62cde5: pop esi
        R.ebp = (R.pop()) | 0; // 62cde6: pop ebp
        R.ebx = (R.pop()) | 0; // 62cde7: pop ebx
        /* fs */ // 62cde8: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 62cdef: add esp, 0x3c
        return R.ret(1); // 62cdf2: ret 4
      default: throw new Error(`f_62c680: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
