// 0x5ef5e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 53dba0=0, 542100=6, 54a110=0t, 5e8290=9, 66f4e0=2, 90d130=0, 944c9f=0, 944cff=5t, 945333=4, 9466d0=0, 946ebb=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ef5e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ef5e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5ef5e0:
        R.push(0xffffffff); // 5ef5e0: push -1
        R.push(0x95ac1b); // 5ef5e2: push 0x95ac1b
        R.eax = (0) | 0; // 5ef5e7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5ef5ed: push eax
        /* fs */ // 5ef5ee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x4dc, 32)) | 0; // 5ef5f5: sub esp, 0x4dc
        R.push((R.ebx >>> 0)); // 5ef5fb: push ebx
        R.push((R.ebp >>> 0)); // 5ef5fc: push ebp
        R.push((R.esi >>> 0)); // 5ef5fd: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5ef5fe: mov esi, ecx
        R.push((R.edi >>> 0)); // 5ef600: push edi
        R.ecx = (((R.esp + 0x8c) | 0)) | 0; // 5ef601: lea ecx, [esp + 0x8c]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5ef608: call 0x54a110
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4fc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ef60d: mov al, byte ptr [esp + 0x4fc]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5ef614: xor ebx, ebx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5ef616: test al, al
        R.m.w32(((R.esp + 0x4f4) | 0) >>> 0, (R.ebx >>> 0)); // 5ef618: mov dword ptr [esp + 0x4f4], ebx
        if (R.cL) { pc = 0x5ef8e7; continue; } // 5ef61f: jl 0x5ef8e7
        pc = 0x5ef625; continue;
      case 0x5ef625:
        R.sub(((R.eax >>> 0) & 0xff), 0x1b, 8); // 5ef625: cmp al, 0x1b
        if (!R.cLE) { pc = 0x5ef8e7; continue; } // 5ef627: jg 0x5ef8e7
        pc = 0x5ef62d; continue;
      case 0x5ef62d:
        R.edi = (R.m.u32(((R.esp + 0x500) | 0) >>> 0)) | 0; // 5ef62d: mov edi, dword ptr [esp + 0x500]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 5ef634: cmp edi, ebx
        if (R.zf) { pc = 0x5ef8e7; continue; } // 5ef636: je 0x5ef8e7
        pc = 0x5ef63c; continue;
      case 0x5ef63c:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ef63c: movsx eax, al
        R.ebp = (R.m.u32(((R.esp + 0x504) | 0) >>> 0)) | 0; // 5ef63f: mov ebp, dword ptr [esp + 0x504]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5ef646: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5ef649: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5ef64c: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5ef64f: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5ef652: shl eax, 5
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5ef655: add esi, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5ef657: test ebp, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 5ef659: mov dword ptr [esp + 0x10], esi
        R.ebx = (((R.esi + 0x2e68) | 0)) | 0; // 5ef65d: lea ebx, [esi + 0x2e68]
        if (R.cBE) { pc = 0x5ef949; continue; } // 5ef663: jbe 0x5ef949
        pc = 0x5ef669; continue;
      case 0x5ef669:
        R.sub((R.ebp >>> 0), R.m.u32(((R.ebx + 0x68) | 0) >>> 0), 32); // 5ef669: cmp ebp, dword ptr [ebx + 0x68]
        if (R.cBE) { pc = 0x5ef949; continue; } // 5ef66c: jbe 0x5ef949
        pc = 0x5ef672; continue;
      case 0x5ef672:
        R.push(0x1); // 5ef672: push 1
        R.ecx = (((R.esp + 0x98) | 0)) | 0; // 5ef674: lea ecx, [esp + 0x98]
        R.push(0xc8); // 5ef67b: push 0xc8
        R.push((R.ecx >>> 0)); // 5ef680: push ecx
        R.push((R.edi >>> 0)); // 5ef681: push edi
        R.call(0x53dba0, { n: 0, thisEcx: false, calleeClean: false }); // 5ef682: call 0x53dba0
        R.edx = (((R.esp + 0xa4) | 0)) | 0; // 5ef687: lea edx, [esp + 0xa4]
        R.push(0x32); // 5ef68e: push 0x32
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 5ef690: lea eax, [esp + 0x30]
        R.push((R.edx >>> 0)); // 5ef694: push edx
        R.push((R.eax >>> 0)); // 5ef695: push eax
        R.call(0x9466d0, { n: 7, thisEcx: false, calleeClean: false }); // 5ef696: call 0x9466d0
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 5ef69b: mov eax, dword ptr [edi + 0x39]
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 5ef69e: add esp, 0x1c
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ef6a1: test eax, eax
        R.m.w8(((R.esp + 0x4d) | 0) >>> 0, 0x0); // 5ef6a3: mov byte ptr [esp + 0x4d], 0
        if (R.zf) { pc = 0x5ef6c8; continue; } // 5ef6a8: je 0x5ef6c8
        pc = 0x5ef6aa; continue;
      case 0x5ef6aa:
        R.push(0x1); // 5ef6aa: push 1
        R.push(0x1); // 5ef6ac: push 1
        R.ecx = (((R.esp + 0x22c) | 0)) | 0; // 5ef6ae: lea ecx, [esp + 0x22c]
        R.push(0xc8); // 5ef6b5: push 0xc8
        R.push((R.ecx >>> 0)); // 5ef6ba: push ecx
        R.push(0x0); // 5ef6bb: push 0
        R.push((R.eax >>> 0)); // 5ef6bd: push eax
        R.call(0x542100, { n: 6, thisEcx: false, calleeClean: false }); // 5ef6be: call 0x542100
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5ef6c3: add esp, 0x18
        pc = 0x5ef6d0; continue; // 5ef6c6: jmp 0x5ef6d0
      case 0x5ef6c8:
        R.m.w8(((R.esp + 0x224) | 0) >>> 0, 0x0); // 5ef6c8: mov byte ptr [esp + 0x224], 0
        pc = 0x5ef6d0; continue;
      case 0x5ef6d0:
        R.eax = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 5ef6d0: mov eax, dword ptr [edi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ef6d3: test eax, eax
        if (R.zf) { pc = 0x5ef6fc; continue; } // 5ef6d5: je 0x5ef6fc
        pc = 0x5ef6d7; continue;
      case 0x5ef6d7:
        R.push(0x1); // 5ef6d7: push 1
        R.push(0x1); // 5ef6d9: push 1
        R.edx = (((R.esp + 0x164) | 0)) | 0; // 5ef6db: lea edx, [esp + 0x164]
        R.push(0xc8); // 5ef6e2: push 0xc8
        R.push((R.edx >>> 0)); // 5ef6e7: push edx
        R.push(0x0); // 5ef6e8: push 0
        R.push((R.eax >>> 0)); // 5ef6ea: push eax
        R.call(0x542100, { n: 6, thisEcx: false, calleeClean: false }); // 5ef6eb: call 0x542100
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x174) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ef6f0: mov al, byte ptr [esp + 0x174]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5ef6f7: add esp, 0x18
        pc = 0x5ef705; continue; // 5ef6fa: jmp 0x5ef705
      case 0x5ef6fc:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5ef6fc: xor al, al
        R.m.w8(((R.esp + 0x15c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ef6fe: mov byte ptr [esp + 0x15c], al
        pc = 0x5ef705; continue;
      case 0x5ef705:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x224) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ef705: mov cl, byte ptr [esp + 0x224]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5ef70c: test cl, cl
        if (R.zf) { pc = 0x5ef768; continue; } // 5ef70e: je 0x5ef768
        pc = 0x5ef710; continue;
      case 0x5ef710:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5ef710: test al, al
        if (R.zf) { pc = 0x5ef73b; continue; } // 5ef712: je 0x5ef73b
        pc = 0x5ef714; continue;
      case 0x5ef714:
        R.eax = (((R.esp + 0x15c) | 0)) | 0; // 5ef714: lea eax, [esp + 0x15c]
        R.ecx = (((R.esp + 0x224) | 0)) | 0; // 5ef71b: lea ecx, [esp + 0x224]
        R.push((R.eax >>> 0)); // 5ef722: push eax
        R.push((R.ecx >>> 0)); // 5ef723: push ecx
        R.edx = (((R.esp + 0x9c) | 0)) | 0; // 5ef724: lea edx, [esp + 0x9c]
        R.push(0x9ce448); // 5ef72b: push 0x9ce448
        R.push((R.edx >>> 0)); // 5ef730: push edx
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 5ef731: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5ef736: add esp, 0x10
        pc = 0x5ef7ae; continue; // 5ef739: jmp 0x5ef7ae
      case 0x5ef73b:
        R.edi = (((R.esp + 0x224) | 0)) | 0; // 5ef73b: lea edi, [esp + 0x224]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5ef742: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ef745: xor eax, eax
        R.edx = (((R.esp + 0x94) | 0)) | 0; // 5ef747: lea edx, [esp + 0x94]
        R.str('repne scasb'); // 5ef74e: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5ef750: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5ef752: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 5ef754: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 5ef756: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 5ef758: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5ef75a: shr ecx, 2
        R.str('rep movsd'); // 5ef75d: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 5ef75f: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5ef761: and ecx, 3
        R.str('rep movsb'); // 5ef764: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x5ef7ae; continue; // 5ef766: jmp 0x5ef7ae
      case 0x5ef768:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5ef768: test al, al
        if (R.zf) { pc = 0x5ef799; continue; } // 5ef76a: je 0x5ef799
        pc = 0x5ef76c; continue;
      case 0x5ef76c:
        R.edi = (((R.esp + 0x15c) | 0)) | 0; // 5ef76c: lea edi, [esp + 0x15c]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5ef773: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ef776: xor eax, eax
        R.edx = (((R.esp + 0x94) | 0)) | 0; // 5ef778: lea edx, [esp + 0x94]
        R.str('repne scasb'); // 5ef77f: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5ef781: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5ef783: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 5ef785: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 5ef787: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 5ef789: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5ef78b: shr ecx, 2
        R.str('rep movsd'); // 5ef78e: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 5ef790: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5ef792: and ecx, 3
        R.str('rep movsb'); // 5ef795: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x5ef7ae; continue; // 5ef797: jmp 0x5ef7ae
      case 0x5ef799:
        R.ecx = (((R.esp + 0x94) | 0)) | 0; // 5ef799: lea ecx, [esp + 0x94]
        R.push(0x9ce438); // 5ef7a0: push 0x9ce438
        R.push((R.ecx >>> 0)); // 5ef7a5: push ecx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 5ef7a6: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ef7ab: add esp, 8
        pc = 0x5ef7ae; continue;
      case 0x5ef7ae:
        R.edx = (((R.esp + 0x94) | 0)) | 0; // 5ef7ae: lea edx, [esp + 0x94]
        R.push(0x32); // 5ef7b5: push 0x32
        R.eax = (((R.esp + 0x52) | 0)) | 0; // 5ef7b7: lea eax, [esp + 0x52]
        R.push((R.edx >>> 0)); // 5ef7bb: push edx
        R.push((R.eax >>> 0)); // 5ef7bc: push eax
        R.call(0x9466d0, { n: 0, thisEcx: false, calleeClean: false }); // 5ef7bd: call 0x9466d0
        R.push(0x0); // 5ef7c2: push 0
        R.m.w8(((R.esp + 0x8f) | 0) >>> 0, 0x0); // 5ef7c4: mov byte ptr [esp + 0x8f], 0
        R.call(0x946ebb, { n: 4, thisEcx: false, calleeClean: false }); // 5ef7cc: call 0x946ebb
        R.ecx = (R.m.u32(((0xdd7120) | 0) >>> 0)) | 0; // 5ef7d1: mov ecx, dword ptr [0xdd7120]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5ef7d7: add esp, 0x10
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 5ef7da: lea edx, [esp + 0x14]
        R.m.w32(((R.esp + 0x88) | 0) >>> 0, (R.ecx >>> 0)); // 5ef7de: mov dword ptr [esp + 0x88], ecx
        R.push(0xae2c90); // 5ef7e5: push 0xae2c90
        R.push((R.edx >>> 0)); // 5ef7ea: push edx
        R.ecx = (((R.esp + 0x94) | 0)) | 0; // 5ef7eb: lea ecx, [esp + 0x94]
        R.m.w32(((R.esp + 0x88) | 0) >>> 0, (R.eax >>> 0)); // 5ef7f2: mov dword ptr [esp + 0x88], eax
        R.m.w32(((R.esp + 0x8c) | 0) >>> 0, (R.ebp >>> 0)); // 5ef7f9: mov dword ptr [esp + 0x8c], ebp
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5ef800: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ef805: mov eax, dword ptr [esp + 0x10]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5ef809: xor ebp, ebp
        R.edi = (((R.eax + 0x6c) | 0)) | 0; // 5ef80b: lea edi, [eax + 0x6c]
        pc = 0x5ef80e; continue;
      case 0x5ef80e:
        R.esi = (((R.esp + 0x1c) | 0)) | 0; // 5ef80e: lea esi, [esp + 0x1c]
        R.eax = (((R.edi + -0x6c) | 0)) | 0; // 5ef812: lea eax, [edi - 0x6c]
        pc = 0x5ef815; continue;
      case 0x5ef815:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ef815: mov dl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5ef817: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.esi) | 0) >>> 0), 8); // 5ef819: cmp dl, byte ptr [esi]
        if (!R.zf) { pc = 0x5ef839; continue; } // 5ef81b: jne 0x5ef839
        pc = 0x5ef81d; continue;
      case 0x5ef81d:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5ef81d: test cl, cl
        if (R.zf) { pc = 0x5ef835; continue; } // 5ef81f: je 0x5ef835
        pc = 0x5ef821; continue;
      case 0x5ef821:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ef821: mov dl, byte ptr [eax + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5ef824: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.esi + 0x1) | 0) >>> 0), 8); // 5ef826: cmp dl, byte ptr [esi + 1]
        if (!R.zf) { pc = 0x5ef839; continue; } // 5ef829: jne 0x5ef839
        pc = 0x5ef82b; continue;
      case 0x5ef82b:
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 5ef82b: add eax, 2
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 5ef82e: add esi, 2
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5ef831: test cl, cl
        if (!R.zf) { pc = 0x5ef815; continue; } // 5ef833: jne 0x5ef815
        pc = 0x5ef835; continue;
      case 0x5ef835:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ef835: xor eax, eax
        pc = 0x5ef83e; continue; // 5ef837: jmp 0x5ef83e
      case 0x5ef839:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 5ef839: sbb eax, eax
        R.eax = (R.sub((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 5ef83b: sbb eax, -1
        pc = 0x5ef83e; continue;
      case 0x5ef83e:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ef83e: test eax, eax
        if (!R.zf) { pc = 0x5ef86f; continue; } // 5ef840: jne 0x5ef86f
        pc = 0x5ef842; continue;
      case 0x5ef842:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5ef842: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 5ef844: mov ecx, dword ptr [esp + 0x88]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5ef84b: cmp eax, ecx
        if (!R.zf) { pc = 0x5ef86f; continue; } // 5ef84d: jne 0x5ef86f
        pc = 0x5ef84f; continue;
      case 0x5ef84f:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x8e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ef84f: mov cx, word ptr [esp + 0x8e]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x6) | 0) >>> 0), 16); // 5ef857: cmp cx, word ptr [edi + 6]
        if (!R.zf) { pc = 0x5ef86f; continue; } // 5ef85b: jne 0x5ef86f
        pc = 0x5ef85d; continue;
      case 0x5ef85d:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x8c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ef85d: mov dx, word ptr [esp + 0x8c]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x4) | 0) >>> 0), 16); // 5ef865: cmp dx, word ptr [edi + 4]
        if (R.zf) { pc = 0x5ef949; continue; } // 5ef869: je 0x5ef949
        pc = 0x5ef86f; continue;
      case 0x5ef86f:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5ef86f: inc ebp
        R.edi = (R.add((R.edi >>> 0), 0x78, 32)) | 0; // 5ef870: add edi, 0x78
        R.sub((R.ebp >>> 0), 0x63, 32); // 5ef873: cmp ebp, 0x63
        if (R.cL) { pc = 0x5ef80e; continue; } // 5ef876: jl 0x5ef80e
        pc = 0x5ef878; continue;
      case 0x5ef878:
        R.ecx = (0xc) | 0; // 5ef878: mov ecx, 0xc
        R.esi = (((R.esp + 0x1c) | 0)) | 0; // 5ef87d: lea esi, [esp + 0x1c]
        R.edi = ((R.ebx >>> 0)) | 0; // 5ef881: mov edi, ebx
        R.eax = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 5ef883: mov eax, dword ptr [esp + 0x80]
        R.str('rep movsd'); // 5ef88a: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 5ef88c: movsw word ptr es:[edi], word ptr [esi]
        R.edi = (((R.ebx + 0x32) | 0)) | 0; // 5ef88e: lea edi, [ebx + 0x32]
        R.ecx = (0xc) | 0; // 5ef891: mov ecx, 0xc
        R.esi = (((R.esp + 0x4e) | 0)) | 0; // 5ef896: lea esi, [esp + 0x4e]
        R.edx = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 5ef89a: mov edx, dword ptr [esp + 0x88]
        R.str('rep movsd'); // 5ef8a1: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 5ef8a3: mov ecx, dword ptr [esp + 0x84]
        R.str('movsw'); // 5ef8aa: movsw word ptr es:[edi], word ptr [esi]
        R.m.w32(((R.ebx + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 5ef8ac: mov dword ptr [ebx + 0x64], eax
        R.m.w32(((R.ebx + 0x68) | 0) >>> 0, (R.ecx >>> 0)); // 5ef8af: mov dword ptr [ebx + 0x68], ecx
        R.eax = (((R.esp + 0x8c) | 0)) | 0; // 5ef8b2: lea eax, [esp + 0x8c]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5ef8b9: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 5ef8bd: push eax
        R.push((R.ecx >>> 0)); // 5ef8be: push ecx
        R.ecx = (((R.ebx + 0x70) | 0)) | 0; // 5ef8bf: lea ecx, [ebx + 0x70]
        R.m.w32(((R.ebx + 0x6c) | 0) >>> 0, (R.edx >>> 0)); // 5ef8c2: mov dword ptr [ebx + 0x6c], edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5ef8c5: call 0x417c10
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ef8ca: mov edx, dword ptr [esp + 0x10]
        R.push(0x5f0620); // 5ef8ce: push 0x5f0620
        R.push(0x78); // 5ef8d3: push 0x78
        R.push(0x64); // 5ef8d5: push 0x64
        R.push((R.edx >>> 0)); // 5ef8d7: push edx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 5ef8d8: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5ef8dd: add esp, 0x10
        R.eax = (0x1) | 0; // 5ef8e0: mov eax, 1
        pc = 0x5ef94b; continue; // 5ef8e5: jmp 0x5ef94b
      case 0x5ef8e7:
        R.eax = (((R.esp + 0x2ec) | 0)) | 0; // 5ef8e7: lea eax, [esp + 0x2ec]
        R.ecx = (((R.esp + 0x3ec) | 0)) | 0; // 5ef8ee: lea ecx, [esp + 0x3ec]
        R.push((R.eax >>> 0)); // 5ef8f5: push eax
        R.push((R.ecx >>> 0)); // 5ef8f6: push ecx
        R.push((R.ebx >>> 0)); // 5ef8f7: push ebx
        R.push((R.ebx >>> 0)); // 5ef8f8: push ebx
        R.push(0x9ce408); // 5ef8f9: push 0x9ce408
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ef8fe: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ef903: add esp, 0x14
        R.edx = (((R.esp + 0x2ec) | 0)) | 0; // 5ef906: lea edx, [esp + 0x2ec]
        R.eax = (((R.esp + 0x3ec) | 0)) | 0; // 5ef90d: lea eax, [esp + 0x3ec]
        R.push(0x13b); // 5ef914: push 0x13b
        R.push((R.edx >>> 0)); // 5ef919: push edx
        R.push((R.eax >>> 0)); // 5ef91a: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ef91b: call 0x90d130
        R.push((R.eax >>> 0)); // 5ef920: push eax
        R.push(0x9870e8); // 5ef921: push 0x9870e8
        R.push(0xae24d0); // 5ef926: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ef92b: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5ef930: push ebx
        R.push(0xae24d0); // 5ef931: push 0xae24d0
        R.push(0x9870e0); // 5ef936: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ef93b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ef940: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5ef943: mov dword ptr [0xb67a34], ebx
        pc = 0x5ef949; continue;
      case 0x5ef949:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ef949: xor eax, eax
        pc = 0x5ef94b; continue;
      case 0x5ef94b:
        R.ecx = (R.m.u32(((R.esp + 0x4ec) | 0) >>> 0)) | 0; // 5ef94b: mov ecx, dword ptr [esp + 0x4ec]
        R.edi = (R.pop()) | 0; // 5ef952: pop edi
        R.esi = (R.pop()) | 0; // 5ef953: pop esi
        R.ebp = (R.pop()) | 0; // 5ef954: pop ebp
        R.ebx = (R.pop()) | 0; // 5ef955: pop ebx
        /* fs */ // 5ef956: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x4e8, 32)) | 0; // 5ef95d: add esp, 0x4e8
        return R.ret(3); // 5ef963: ret 0xc
      default: throw new Error(`f_5ef5e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
