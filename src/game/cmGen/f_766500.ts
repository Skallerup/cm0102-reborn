// 0x766500 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 49ee70=1tc, 54a110=0t, 5e8290=9, 682200=0t, 6827d0=1tc, 6835c0=0t, 68a850=0t, 766bf0=1tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_766500(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x766500;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x766500:
        R.push(0xffffffff); // 766500: push -1
        R.push(0x95dafa); // 766502: push 0x95dafa
        R.eax = (0) | 0; // 766507: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 76650d: push eax
        /* fs */ // 76650e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 766515: sub esp, 0x20c
        R.push((R.ebx >>> 0)); // 76651b: push ebx
        R.push((R.ebp >>> 0)); // 76651c: push ebp
        R.push((R.esi >>> 0)); // 76651d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 76651e: mov esi, ecx
        R.push((R.edi >>> 0)); // 766520: push edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 766521: mov dword ptr [esp + 0x18], esi
        R.call(0x682200, { n: 0, thisEcx: true, calleeClean: false }); // 766525: call 0x682200
        R.ebp = (((R.esi + 0xee) | 0)) | 0; // 76652a: lea ebp, [esi + 0xee]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 766530: xor ebx, ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 766532: mov ecx, ebp
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, (R.ebx >>> 0)); // 766534: mov dword ptr [esp + 0x224], ebx
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 76653b: call 0x54a110
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x22c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 766540: mov ax, word ptr [esp + 0x22c]
        R.ecx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 766548: mov ecx, dword ptr [esp + 0x234]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x23c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76654f: mov dl, byte ptr [esp + 0x23c]
        R.edi = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 766556: mov edi, dword ptr [esp + 0x244]
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 76655d: mov word ptr [esi + 0x3e], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x240) | 0) >>> 0)) & 0xff) << 0)) | 0; // 766561: mov al, byte ptr [esp + 0x240]
        R.m.w8(((R.esi + 0xc3) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 766568: mov byte ptr [esi + 0xc3], al
        R.m.w8(((R.esp + 0x224) | 0) >>> 0, 0x1); // 76656e: mov byte ptr [esp + 0x224], 1
        R.m.w32(((R.esi) | 0) >>> 0, 0x96d94c); // 766576: mov dword ptr [esi], 0x96d94c
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 76657c: mov dword ptr [esi + 4], ecx
        R.m.w8(((R.esi + 0xc2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 76657f: mov byte ptr [esi + 0xc2], dl
        R.m.w8(((R.esi + 0xc4) | 0) >>> 0, 0x1); // 766585: mov byte ptr [esi + 0xc4], 1
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76658c: xor eax, eax
        pc = 0x76658e; continue;
      case 0x76658e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76658e: mov cl, byte ptr [eax + edi]
        R.m.w8(((R.esi + R.eax + 0xc5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 766591: mov byte ptr [esi + eax + 0xc5], cl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 766598: inc eax
        R.sub((R.eax >>> 0), 0x4, 32); // 766599: cmp eax, 4
        if (R.cL) { pc = 0x76658e; continue; } // 76659c: jl 0x76658e
        pc = 0x76659e; continue;
      case 0x76659e:
        R.edi = (R.m.u32(((R.esp + 0x248) | 0) >>> 0)) | 0; // 76659e: mov edi, dword ptr [esp + 0x248]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7665a5: xor eax, eax
        pc = 0x7665a7; continue;
      case 0x7665a7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7665a7: mov dl, byte ptr [eax + edi]
        R.m.w8(((R.esi + R.eax + 0xbe) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7665aa: mov byte ptr [esi + eax + 0xbe], dl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7665b1: inc eax
        R.sub((R.eax >>> 0), 0x4, 32); // 7665b2: cmp eax, 4
        if (R.cL) { pc = 0x7665a7; continue; } // 7665b5: jl 0x7665a7
        pc = 0x7665b7; continue;
      case 0x7665b7:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x24c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7665b7: mov ax, word ptr [esp + 0x24c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x250) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7665bf: mov cl, byte ptr [esp + 0x250]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x254) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7665c6: mov dx, word ptr [esp + 0x254]
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7665ce: mov word ptr [esi + 0x40], ax
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 7665d2: or eax, 0xffffffff
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7665d5: mov byte ptr [esi + 0x42], cl
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 7665d8: mov dword ptr [esi + 0x30], eax
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 7665db: mov dword ptr [esi + 0x20], eax
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 7665de: mov dword ptr [esi + 0x1c], eax
        R.eax = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 7665e1: mov eax, dword ptr [esp + 0x238]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7665e8: lea ecx, [esp + 0x10]
        R.edi = (((R.esi + 0x3a) | 0)) | 0; // 7665ec: lea edi, [esi + 0x3a]
        R.push((R.eax >>> 0)); // 7665ef: push eax
        R.push((R.ecx >>> 0)); // 7665f0: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 7665f1: mov ecx, ebp
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 7665f3: mov byte ptr [esi + 0x44], 0xff
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 7665f7: mov dword ptr [esi + 0x2c], ebx
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, 0x2); // 7665fa: mov byte ptr [esi + 0x43], 2
        R.m.w16(((R.edi) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7665fe: mov word ptr [edi], bx
        R.m.w16(((R.esi + 0xab) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 766601: mov word ptr [esi + 0xab], dx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 766608: call 0x417c10
        R.ebp = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 76660d: mov ebp, dword ptr [esp + 0x230]
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 766614: mov word ptr [esi + 0xd9], bx
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 76661b: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 76661e: mov eax, dword ptr [edx + 0x69]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 766621: cmp eax, ebx
        if (R.zf) { pc = 0x76662c; continue; } // 766623: je 0x76662c
        pc = 0x766625; continue;
      case 0x766625:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 766625: mov eax, dword ptr [eax]
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 766627: mov dword ptr [esi + 0x24], eax
        pc = 0x766633; continue; // 76662a: jmp 0x766633
      case 0x76662c:
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, 0xffffffff); // 76662c: mov dword ptr [esi + 0x24], 0xffffffff
        pc = 0x766633; continue;
      case 0x766633:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 766633: mov edx, dword ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((0x9) & 0xff) << 0)) | 0; // 766635: mov al, 9
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 766637: mov byte ptr [esi + 0x49], al
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 76663a: mov byte ptr [esi + 0x4a], al
        R.push((R.ebx >>> 0)); // 76663d: push ebx
        R.eax = (((R.esi + 0xa9) | 0)) | 0; // 76663e: lea eax, [esi + 0xa9]
        R.push((R.edi >>> 0)); // 766644: push edi
        R.push((R.eax >>> 0)); // 766645: push eax
        R.push(0xffffffff); // 766646: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 766648: mov ecx, esi
        R.m.w16(((R.esi + 0x3c) | 0) >>> 0, 0x1); // 76664a: mov word ptr [esi + 0x3c], 1
        R.m.w16(((R.esi + 0xdb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 766650: mov word ptr [esi + 0xdb], bx
        R.m.w8(((R.esi + 0xbe) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 766657: mov byte ptr [esi + 0xbe], bl
        R.m.w8(((R.esi + 0xbf) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 76665d: mov byte ptr [esi + 0xbf], bl
        R.m.w8(((R.esi + 0xc0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 766663: mov byte ptr [esi + 0xc0], bl
        R.m.w8(((R.esi + 0xc1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 766669: mov byte ptr [esi + 0xc1], bl
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 76666f: call dword ptr [edx + 0x3c]
        R.push((R.ebp >>> 0)); // 766672: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 766673: mov ecx, esi
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 766675: mov dword ptr [esi + 0xba], eax
        R.call(0x766bf0, { n: 1, thisEcx: true, calleeClean: true }); // 76667b: call 0x766bf0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 766680: test eax, eax
        if (!R.zf) { pc = 0x7666b3; continue; } // 766682: jne 0x7666b3
        pc = 0x766684; continue;
      case 0x766684:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 766684: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 766688: lea edx, [esp + 0x11c]
        R.push((R.ecx >>> 0)); // 76668f: push ecx
        R.push((R.edx >>> 0)); // 766690: push edx
        R.push((R.ebx >>> 0)); // 766691: push ebx
        R.push((R.ebx >>> 0)); // 766692: push ebx
        R.push(0xa5ab3c); // 766693: push 0xa5ab3c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 766698: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 76669d: add esp, 0x14
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 7666a0: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 7666a4: lea ecx, [esp + 0x11c]
        R.push(0x56); // 7666ab: push 0x56
        R.push((R.eax >>> 0)); // 7666ad: push eax
        pc = 0x766789; continue; // 7666ae: jmp 0x766789
      case 0x7666b3:
        R.ecx = ((R.esi >>> 0)) | 0; // 7666b3: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 7666b5: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7666ba: test eax, eax
        if (!R.zf) { pc = 0x7666ee; continue; } // 7666bc: jne 0x7666ee
        pc = 0x7666be; continue;
      case 0x7666be:
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 7666be: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 7666c5: lea eax, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 7666c9: push edx
        R.push((R.eax >>> 0)); // 7666ca: push eax
        R.push((R.ebx >>> 0)); // 7666cb: push ebx
        R.push((R.ebx >>> 0)); // 7666cc: push ebx
        R.push(0xa5ab3c); // 7666cd: push 0xa5ab3c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7666d2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7666d7: add esp, 0x14
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 7666da: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 7666e1: lea edx, [esp + 0x1c]
        R.push(0x5c); // 7666e5: push 0x5c
        R.push((R.ecx >>> 0)); // 7666e7: push ecx
        R.push((R.edx >>> 0)); // 7666e8: push edx
        pc = 0x76678a; continue; // 7666e9: jmp 0x76678a
      case 0x7666ee:
        R.push((R.ebx >>> 0)); // 7666ee: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 7666ef: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 7666f1: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7666f6: test eax, eax
        if (!R.zf) { pc = 0x766727; continue; } // 7666f8: jne 0x766727
        pc = 0x7666fa; continue;
      case 0x7666fa:
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 7666fa: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 766701: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 766705: push eax
        R.push((R.ecx >>> 0)); // 766706: push ecx
        R.push((R.ebx >>> 0)); // 766707: push ebx
        R.push((R.ebx >>> 0)); // 766708: push ebx
        R.push(0xa5ab3c); // 766709: push 0xa5ab3c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 76670e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 766713: add esp, 0x14
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 766716: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 76671d: lea eax, [esp + 0x1c]
        R.push(0x63); // 766721: push 0x63
        R.push((R.edx >>> 0)); // 766723: push edx
        R.push((R.eax >>> 0)); // 766724: push eax
        pc = 0x76678a; continue; // 766725: jmp 0x76678a
      case 0x766727:
        R.push(0x5ce); // 766727: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 76672c: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 766731: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 766734: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 766738: cmp eax, ebx
        R.m.w8(((R.esp + 0x224) | 0) >>> 0, 0x2); // 76673a: mov byte ptr [esp + 0x224], 2
        if (R.zf) { pc = 0x76674e; continue; } // 766742: je 0x76674e
        pc = 0x766744; continue;
      case 0x766744:
        R.push((R.esi >>> 0)); // 766744: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 766745: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 766747: call 0x49ee70
        pc = 0x766750; continue; // 76674c: jmp 0x766750
      case 0x76674e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76674e: xor eax, eax
        pc = 0x766750; continue;
      case 0x766750:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 766750: cmp eax, ebx
        R.m.w8(((R.esp + 0x224) | 0) >>> 0, 0x1); // 766752: mov byte ptr [esp + 0x224], 1
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 76675a: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x7667ba; continue; } // 76675d: jne 0x7667ba
        pc = 0x76675f; continue;
      case 0x76675f:
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 76675f: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 766766: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 76676a: push ecx
        R.push((R.edx >>> 0)); // 76676b: push edx
        R.push((R.ebx >>> 0)); // 76676c: push ebx
        R.push((R.ebx >>> 0)); // 76676d: push ebx
        R.push(0xa5ab3c); // 76676e: push 0xa5ab3c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 766773: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 766778: add esp, 0x14
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 76677b: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 766782: lea ecx, [esp + 0x1c]
        R.push(0x6a); // 766786: push 0x6a
        R.push((R.eax >>> 0)); // 766788: push eax
        pc = 0x766789; continue;
      case 0x766789:
        R.push((R.ecx >>> 0)); // 766789: push ecx
        pc = 0x76678a; continue;
      case 0x76678a:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 76678a: call 0x90d130
        R.push((R.eax >>> 0)); // 76678f: push eax
        R.push(0x9870e8); // 766790: push 0x9870e8
        R.push(0xae24d0); // 766795: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 76679a: call 0x944c9f
        R.push((R.ebx >>> 0)); // 76679f: push ebx
        R.push(0xae24d0); // 7667a0: push 0xae24d0
        R.push(0x9870e0); // 7667a5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7667aa: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7667af: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 7667b2: mov dword ptr [0xb67a34], ebx
        pc = 0x7667c1; continue; // 7667b8: jmp 0x7667c1
      case 0x7667ba:
        R.ecx = ((R.esi >>> 0)) | 0; // 7667ba: mov ecx, esi
        R.call(0x68a850, { n: 0, thisEcx: true, calleeClean: false }); // 7667bc: call 0x68a850
        pc = 0x7667c1; continue;
      case 0x7667c1:
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 7667c1: mov ecx, dword ptr [esp + 0x21c]
        R.eax = ((R.esi >>> 0)) | 0; // 7667c8: mov eax, esi
        R.edi = (R.pop()) | 0; // 7667ca: pop edi
        R.esi = (R.pop()) | 0; // 7667cb: pop esi
        R.ebp = (R.pop()) | 0; // 7667cc: pop ebp
        R.ebx = (R.pop()) | 0; // 7667cd: pop ebx
        /* fs */ // 7667ce: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 7667d5: add esp, 0x218
        return R.ret(11); // 7667db: ret 0x2c
      default: throw new Error(`f_766500: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
