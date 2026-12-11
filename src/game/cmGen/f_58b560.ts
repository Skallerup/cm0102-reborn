// 0x58b560 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=0, 521eb0=16, 521f10=0, 5e8290=9, 68a160=0, 68a1c0=21, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58b560(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58b560;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x58b560:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58b560: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 58b564: sub esp, 0x200
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 58b56a: cmp al, 1
        R.push((R.ebx >>> 0)); // 58b56c: push ebx
        R.push((R.esi >>> 0)); // 58b56d: push esi
        R.push((R.edi >>> 0)); // 58b56e: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 58b56f: mov edi, ecx
        if (!R.cL) { pc = 0x58b77e; continue; } // 58b571: jge 0x58b77e
        pc = 0x58b577; continue;
      case 0x58b577:
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 58b577: mov ecx, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 58b57e: xor ebx, ebx
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 58b580: cmp ecx, ebx
        if (R.zf) { pc = 0x58b58a; continue; } // 58b582: je 0x58b58a
        pc = 0x58b584; continue;
      case 0x58b584:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x1); // 58b584: mov dword ptr [ecx], 1
        pc = 0x58b58a; continue;
      case 0x58b58a:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 58b58a: mov ecx, dword ptr [esp + 0x214]
        R.push(0xc3); // 58b591: push 0xc3
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 58b596: movsx dx, al
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 58b59a: mov eax, dword ptr [esp + 0x21c]
        R.edx = (R.add((R.edx >>> 0), 0x3e9, 32)) | 0; // 58b5a1: add edx, 0x3e9
        R.m.w16(((R.ecx) | 0) >>> 0, 0x3); // 58b5a7: mov word ptr [ecx], 3
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 58b5ac: mov word ptr [eax], dx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 58b5af: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 58b5b4: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58b5b6: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 58b5b9: cmp esi, ebx
        if (!R.zf) { pc = 0x58b5ef; continue; } // 58b5bb: jne 0x58b5ef
        pc = 0x58b5bd; continue;
      case 0x58b5bd:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 58b5bd: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 58b5c1: lea edx, [esp + 0x10c]
        R.push((R.ecx >>> 0)); // 58b5c8: push ecx
        R.push((R.edx >>> 0)); // 58b5c9: push edx
        R.push((R.ebx >>> 0)); // 58b5ca: push ebx
        R.push((R.ebx >>> 0)); // 58b5cb: push ebx
        R.push(0x9c7474); // 58b5cc: push 0x9c7474
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58b5d1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58b5d6: add esp, 0x14
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 58b5d9: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 58b5dd: lea ecx, [esp + 0x10c]
        R.push(0x95); // 58b5e4: push 0x95
        R.push((R.eax >>> 0)); // 58b5e9: push eax
        pc = 0x58b7e9; continue; // 58b5ea: jmp 0x58b7e9
      case 0x58b5ef:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58b5ef: mov dx, word ptr [edi + 0x40]
        R.push(0x1); // 58b5f3: push 1
        R.push((R.edx >>> 0)); // 58b5f5: push edx
        R.push(0x2); // 58b5f6: push 2
        R.push(0x5); // 58b5f8: push 5
        R.push((R.ebx >>> 0)); // 58b5fa: push ebx
        R.push(0x6); // 58b5fb: push 6
        R.push(0x1d); // 58b5fd: push 0x1d
        R.push((R.ebx >>> 0)); // 58b5ff: push ebx
        R.push((R.esi >>> 0)); // 58b600: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 58b601: call 0x68a160
        R.push((R.ebx >>> 0)); // 58b606: push ebx
        R.push(0xffffffff); // 58b607: push -1
        R.push(0xffffffff); // 58b609: push -1
        R.push(0xffffffff); // 58b60b: push -1
        R.push(0x2); // 58b60d: push 2
        R.push((R.ebx >>> 0)); // 58b60f: push ebx
        R.push((R.esi >>> 0)); // 58b610: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 58b611: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58b616: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 58b61a: add esp, 0x40
        R.push(0x1); // 58b61d: push 1
        R.push((R.eax >>> 0)); // 58b61f: push eax
        R.push(0x1); // 58b620: push 1
        R.push(0x1); // 58b622: push 1
        R.push((R.ebx >>> 0)); // 58b624: push ebx
        R.push(0x7); // 58b625: push 7
        R.push(0x1); // 58b627: push 1
        R.push(0x1); // 58b629: push 1
        R.push((R.esi >>> 0)); // 58b62b: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 58b62c: call 0x68a160
        R.push((R.ebx >>> 0)); // 58b631: push ebx
        R.push(0xffffffff); // 58b632: push -1
        R.push(0xffffffff); // 58b634: push -1
        R.push(0xffffffff); // 58b636: push -1
        R.push(0x2); // 58b638: push 2
        R.push(0x1); // 58b63a: push 1
        R.push((R.esi >>> 0)); // 58b63c: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 58b63d: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58b642: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 58b646: add esp, 0x40
        R.push(0x1); // 58b649: push 1
        R.push((R.ecx >>> 0)); // 58b64b: push ecx
        R.push(0x2); // 58b64c: push 2
        R.push(0x4); // 58b64e: push 4
        R.push((R.ebx >>> 0)); // 58b650: push ebx
        R.push(0x7); // 58b651: push 7
        R.push(0x4); // 58b653: push 4
        R.push(0x2); // 58b655: push 2
        R.push((R.esi >>> 0)); // 58b657: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 58b658: call 0x68a160
        R.push((R.ebx >>> 0)); // 58b65d: push ebx
        R.push(0xffffffff); // 58b65e: push -1
        R.push(0xffffffff); // 58b660: push -1
        R.push(0xffffffff); // 58b662: push -1
        R.push(0x2); // 58b664: push 2
        R.push(0x2); // 58b666: push 2
        R.push((R.esi >>> 0)); // 58b668: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 58b669: call 0x68a1c0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x250) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58b66e: mov al, byte ptr [esp + 0x250]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 58b675: add esp, 0x40
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 58b678: cmp al, 0xff
        if (R.zf) { pc = 0x58b703; continue; } // 58b67a: je 0x58b703
        pc = 0x58b680; continue;
      case 0x58b680:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 58b680: cmp al, bl
        if (!R.zf) { pc = 0x58b770; continue; } // 58b682: jne 0x58b770
        pc = 0x58b688; continue;
      case 0x58b688:
        R.push(0x40); // 58b688: push 0x40
        R.push(0x3); // 58b68a: push 3
        R.push(0x1); // 58b68c: push 1
        R.push(0x5); // 58b68e: push 5
        R.push((R.ebx >>> 0)); // 58b690: push ebx
        R.push((R.ebx >>> 0)); // 58b691: push ebx
        R.push((R.esi >>> 0)); // 58b692: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 58b693: call 0x68a1c0
        R.push(0x4); // 58b698: push 4
        R.push(0x3); // 58b69a: push 3
        R.push(0x2); // 58b69c: push 2
        R.push(0x5); // 58b69e: push 5
        R.push(0x1); // 58b6a0: push 1
        R.push((R.ebx >>> 0)); // 58b6a2: push ebx
        R.push((R.esi >>> 0)); // 58b6a3: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 58b6a4: call 0x68a1c0
        R.push(0x40); // 58b6a9: push 0x40
        R.push(0x3); // 58b6ab: push 3
        R.push(0x1); // 58b6ad: push 1
        R.push(0x2); // 58b6af: push 2
        R.push((R.ebx >>> 0)); // 58b6b1: push ebx
        R.push(0x1); // 58b6b2: push 1
        R.push((R.esi >>> 0)); // 58b6b4: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 58b6b5: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 58b6ba: add esp, 0x54
        R.push(0x4); // 58b6bd: push 4
        R.push(0x3); // 58b6bf: push 3
        R.push(0x2); // 58b6c1: push 2
        R.push(0x2); // 58b6c3: push 2
        R.push(0x1); // 58b6c5: push 1
        R.push(0x1); // 58b6c7: push 1
        R.push((R.esi >>> 0)); // 58b6c9: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 58b6ca: call 0x68a1c0
        R.push(0x4); // 58b6cf: push 4
        R.push(0x3); // 58b6d1: push 3
        R.push(0x1); // 58b6d3: push 1
        R.push(0x4); // 58b6d5: push 4
        R.push((R.ebx >>> 0)); // 58b6d7: push ebx
        R.push(0x2); // 58b6d8: push 2
        R.push((R.esi >>> 0)); // 58b6da: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 58b6db: call 0x68a1c0
        R.push(0x40); // 58b6e0: push 0x40
        R.push(0x3); // 58b6e2: push 3
        R.push(0x2); // 58b6e4: push 2
        R.push(0x4); // 58b6e6: push 4
        R.push(0x1); // 58b6e8: push 1
        R.push(0x2); // 58b6ea: push 2
        R.push((R.esi >>> 0)); // 58b6ec: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 58b6ed: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 58b6f2: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 58b6f5: mov eax, esi
        R.edi = (R.pop()) | 0; // 58b6f7: pop edi
        R.esi = (R.pop()) | 0; // 58b6f8: pop esi
        R.ebx = (R.pop()) | 0; // 58b6f9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 58b6fa: add esp, 0x200
        return R.ret(4); // 58b700: ret 0x10
      case 0x58b703:
        R.push(0x4); // 58b703: push 4
        R.push(0x3); // 58b705: push 3
        R.push(0x1); // 58b707: push 1
        R.push(0x6); // 58b709: push 6
        R.push((R.ebx >>> 0)); // 58b70b: push ebx
        R.push((R.ebx >>> 0)); // 58b70c: push ebx
        R.push((R.esi >>> 0)); // 58b70d: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 58b70e: call 0x68a1c0
        R.push(0x40); // 58b713: push 0x40
        R.push(0x3); // 58b715: push 3
        R.push(0x2); // 58b717: push 2
        R.push(0x6); // 58b719: push 6
        R.push(0x1); // 58b71b: push 1
        R.push((R.ebx >>> 0)); // 58b71d: push ebx
        R.push((R.esi >>> 0)); // 58b71e: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 58b71f: call 0x68a1c0
        R.push(0x4); // 58b724: push 4
        R.push(0x3); // 58b726: push 3
        R.push(0x1); // 58b728: push 1
        R.push(0x1); // 58b72a: push 1
        R.push((R.ebx >>> 0)); // 58b72c: push ebx
        R.push(0x1); // 58b72d: push 1
        R.push((R.esi >>> 0)); // 58b72f: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 58b730: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 58b735: add esp, 0x54
        R.push(0x40); // 58b738: push 0x40
        R.push(0x3); // 58b73a: push 3
        R.push(0x2); // 58b73c: push 2
        R.push(0x1); // 58b73e: push 1
        R.push(0x1); // 58b740: push 1
        R.push(0x1); // 58b742: push 1
        R.push((R.esi >>> 0)); // 58b744: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 58b745: call 0x68a1c0
        R.push(0x4); // 58b74a: push 4
        R.push(0x3); // 58b74c: push 3
        R.push(0x1); // 58b74e: push 1
        R.push(0x3); // 58b750: push 3
        R.push((R.ebx >>> 0)); // 58b752: push ebx
        R.push(0x2); // 58b753: push 2
        R.push((R.esi >>> 0)); // 58b755: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 58b756: call 0x68a1c0
        R.push(0x40); // 58b75b: push 0x40
        R.push(0x3); // 58b75d: push 3
        R.push(0x2); // 58b75f: push 2
        R.push(0x3); // 58b761: push 3
        R.push(0x1); // 58b763: push 1
        R.push(0x2); // 58b765: push 2
        R.push((R.esi >>> 0)); // 58b767: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 58b768: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 58b76d: add esp, 0x54
        pc = 0x58b770; continue;
      case 0x58b770:
        R.eax = ((R.esi >>> 0)) | 0; // 58b770: mov eax, esi
        R.edi = (R.pop()) | 0; // 58b772: pop edi
        R.esi = (R.pop()) | 0; // 58b773: pop esi
        R.ebx = (R.pop()) | 0; // 58b774: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 58b775: add esp, 0x200
        return R.ret(4); // 58b77b: ret 0x10
      case 0x58b77e:
        if (!R.zf) { pc = 0x58b818; continue; } // 58b77e: jne 0x58b818
        pc = 0x58b784; continue;
      case 0x58b784:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 58b784: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 58b78b: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 58b78d: cmp eax, ebx
        if (R.zf) { pc = 0x58b793; continue; } // 58b78f: je 0x58b793
        pc = 0x58b791; continue;
      case 0x58b791:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 58b791: mov dword ptr [eax], ebx
        pc = 0x58b793; continue;
      case 0x58b793:
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 58b793: mov edx, dword ptr [esp + 0x214]
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 58b79a: mov eax, dword ptr [esp + 0x218]
        R.push(0x138); // 58b7a1: push 0x138
        R.m.w16(((R.edx) | 0) >>> 0, 0x3); // 58b7a6: mov word ptr [edx], 3
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 58b7ab: mov word ptr [eax], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 58b7ae: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 58b7b3: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58b7b5: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 58b7b8: cmp esi, ebx
        if (!R.zf) { pc = 0x58b826; continue; } // 58b7ba: jne 0x58b826
        pc = 0x58b7bc; continue;
      case 0x58b7bc:
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 58b7bc: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 58b7c3: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 58b7c7: push ecx
        R.push((R.edx >>> 0)); // 58b7c8: push edx
        R.push((R.ebx >>> 0)); // 58b7c9: push ebx
        R.push((R.ebx >>> 0)); // 58b7ca: push ebx
        R.push(0x9c7474); // 58b7cb: push 0x9c7474
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58b7d0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58b7d5: add esp, 0x14
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 58b7d8: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 58b7df: lea ecx, [esp + 0xc]
        R.push(0xc7); // 58b7e3: push 0xc7
        R.push((R.eax >>> 0)); // 58b7e8: push eax
        pc = 0x58b7e9; continue;
      case 0x58b7e9:
        R.push((R.ecx >>> 0)); // 58b7e9: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58b7ea: call 0x90d130
        R.push((R.eax >>> 0)); // 58b7ef: push eax
        R.push(0x9870e8); // 58b7f0: push 0x9870e8
        R.push(0xae24d0); // 58b7f5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 58b7fa: call 0x944c9f
        R.push((R.ebx >>> 0)); // 58b7ff: push ebx
        R.push(0xae24d0); // 58b800: push 0xae24d0
        R.push(0x9870e0); // 58b805: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 58b80a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 58b80f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 58b812: mov dword ptr [0xb67a34], ebx
        pc = 0x58b818; continue;
      case 0x58b818:
        R.edi = (R.pop()) | 0; // 58b818: pop edi
        R.esi = (R.pop()) | 0; // 58b819: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 58b81a: xor eax, eax
        R.ebx = (R.pop()) | 0; // 58b81c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 58b81d: add esp, 0x200
        return R.ret(4); // 58b823: ret 0x10
      case 0x58b826:
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 58b826: movsx edx, word ptr [edi + 0x40]
        R.push((R.edx >>> 0)); // 58b82a: push edx
        R.push(0x5); // 58b82b: push 5
        R.push((R.ebx >>> 0)); // 58b82d: push ebx
        R.push(0x7); // 58b82e: push 7
        R.push(0x5); // 58b830: push 5
        R.push((R.ebx >>> 0)); // 58b832: push ebx
        R.push((R.esi >>> 0)); // 58b833: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 58b834: call 0x521e60
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 58b839: movsx eax, word ptr [edi + 0x40]
        R.push(0x1); // 58b83d: push 1
        R.push((R.eax >>> 0)); // 58b83f: push eax
        R.push(0x1); // 58b840: push 1
        R.push(0x6); // 58b842: push 6
        R.push((R.ebx >>> 0)); // 58b844: push ebx
        R.push(0x7); // 58b845: push 7
        R.push(0x6); // 58b847: push 6
        R.push((R.ebx >>> 0)); // 58b849: push ebx
        R.push((R.esi >>> 0)); // 58b84a: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 58b84b: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 58b850: add esp, 0x40
        R.push(0x40); // 58b853: push 0x40
        R.push(0x3); // 58b855: push 3
        R.push(0x1); // 58b857: push 1
        R.push(0x6); // 58b859: push 6
        R.push((R.ebx >>> 0)); // 58b85b: push ebx
        R.push((R.ebx >>> 0)); // 58b85c: push ebx
        R.push((R.esi >>> 0)); // 58b85d: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 58b85e: call 0x521f10
        R.push(0x4); // 58b863: push 4
        R.push(0x3); // 58b865: push 3
        R.push(0x1); // 58b867: push 1
        R.push(0x6); // 58b869: push 6
        R.push(0x1); // 58b86b: push 1
        R.push((R.ebx >>> 0)); // 58b86d: push ebx
        R.push((R.esi >>> 0)); // 58b86e: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 58b86f: call 0x521f10
        R.push((R.ebx >>> 0)); // 58b874: push ebx
        R.push(0xffffffff); // 58b875: push -1
        R.push(0xffffffff); // 58b877: push -1
        R.push(0xffffffff); // 58b879: push -1
        R.push(0x2); // 58b87b: push 2
        R.push((R.ebx >>> 0)); // 58b87d: push ebx
        R.push((R.esi >>> 0)); // 58b87e: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 58b87f: call 0x521f10
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0x82); // 58b884: mov word ptr [esi + 7], 0x82
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 58b88a: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 58b88e: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x383); // 58b892: mov word ptr [esi + 0xd], 0x383
        R.eax = (0x4) | 0; // 58b898: mov eax, 4
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0xa); // 58b89d: mov byte ptr [esi + 0x17], 0xa
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 58b8a1: mov word ptr [esi + 0x18], ax
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x2); // 58b8a5: mov word ptr [esi + 0x1a], 2
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 58b8ab: mov word ptr [esi + 0x1c], ax
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 58b8af: mov word ptr [esi + 0xf], bx
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 58b8b3: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 58b8b7: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x1); // 58b8ba: mov byte ptr [esi + 0x21], 1
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 58b8be: mov byte ptr [esi + 0x22], bl
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 58b8c1: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 58b8c4: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 58b8c7: mov dword ptr [esi + 0x64], ebx
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 58b8ca: add esp, 0x54
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 58b8cd: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 58b8d1: push ecx
        R.push((R.ebx >>> 0)); // 58b8d2: push ebx
        R.push((R.ebx >>> 0)); // 58b8d3: push ebx
        R.push(0x7); // 58b8d4: push 7
        R.push(0x7); // 58b8d6: push 7
        R.push(0x1); // 58b8d8: push 1
        R.push((R.esi >>> 0)); // 58b8da: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 58b8db: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 58b8e0: movsx edx, word ptr [edi + 0x40]
        R.push(0x4); // 58b8e4: push 4
        R.push((R.edx >>> 0)); // 58b8e6: push edx
        R.push(0x1); // 58b8e7: push 1
        R.push(0x2); // 58b8e9: push 2
        R.push((R.ebx >>> 0)); // 58b8eb: push ebx
        R.push(0x7); // 58b8ec: push 7
        R.push(0x9); // 58b8ee: push 9
        R.push(0x1); // 58b8f0: push 1
        R.push((R.esi >>> 0)); // 58b8f2: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 58b8f3: call 0x521eb0
        R.eax = (0x1) | 0; // 58b8f8: mov eax, 1
        R.m.w16(((R.esi + 0x6f) | 0) >>> 0, 0x96); // 58b8fd: mov word ptr [esi + 0x6f], 0x96
        R.m.w16(((R.esi + 0x71) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 58b903: mov word ptr [esi + 0x71], ax
        R.m.w16(((R.esi + 0x73) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 58b907: mov word ptr [esi + 0x73], bx
        R.m.w16(((R.esi + 0x75) | 0) >>> 0, 0x83); // 58b90b: mov word ptr [esi + 0x75], 0x83
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, 0xa); // 58b911: mov byte ptr [esi + 0x7f], 0xa
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, 0x2); // 58b915: mov word ptr [esi + 0x80], 2
        R.m.w16(((R.esi + 0x82) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 58b91e: mov word ptr [esi + 0x82], ax
        R.m.w16(((R.esi + 0x84) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 58b925: mov word ptr [esi + 0x84], bx
        R.m.w16(((R.esi + 0x77) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 58b92c: mov word ptr [esi + 0x77], bx
        R.m.w16(((R.esi + 0x86) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 58b930: mov word ptr [esi + 0x86], bx
        R.m.w8(((R.esi + 0x88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 58b937: mov byte ptr [esi + 0x88], bl
        R.m.w8(((R.esi + 0x89) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 58b93d: mov byte ptr [esi + 0x89], al
        R.m.w8(((R.esi + 0x8a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 58b943: mov byte ptr [esi + 0x8a], bl
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.ebx >>> 0)); // 58b949: mov dword ptr [esi + 0xc4], ebx
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 58b94f: mov dword ptr [esi + 0xc8], ebx
        R.m.w32(((R.esi + 0xcc) | 0) >>> 0, (R.ebx >>> 0)); // 58b955: mov dword ptr [esi + 0xcc], ebx
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 58b95b: add esp, 0x40
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 58b95e: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 58b962: push eax
        R.push((R.ebx >>> 0)); // 58b963: push ebx
        R.push((R.ebx >>> 0)); // 58b964: push ebx
        R.push(0x7); // 58b965: push 7
        R.push(0x7); // 58b967: push 7
        R.push(0x2); // 58b969: push 2
        R.push((R.esi >>> 0)); // 58b96b: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 58b96c: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 58b971: movsx ecx, word ptr [edi + 0x40]
        R.push(0x40); // 58b975: push 0x40
        R.push((R.ecx >>> 0)); // 58b977: push ecx
        R.push(0x1); // 58b978: push 1
        R.push(0x1); // 58b97a: push 1
        R.push((R.ebx >>> 0)); // 58b97c: push ebx
        R.push(0x7); // 58b97d: push 7
        R.push(0x8); // 58b97f: push 8
        R.push(0x2); // 58b981: push 2
        R.push((R.esi >>> 0)); // 58b983: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 58b984: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 58b989: add esp, 0x40
        R.m.w16(((R.esi + 0xd7) | 0) >>> 0, 0x8c); // 58b98c: mov word ptr [esi + 0xd7], 0x8c
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x2); // 58b995: mov word ptr [esi + 0xd9], 2
        R.m.w16(((R.esi + 0xdb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 58b99e: mov word ptr [esi + 0xdb], bx
        R.m.w16(((R.esi + 0xdd) | 0) >>> 0, 0x83); // 58b9a5: mov word ptr [esi + 0xdd], 0x83
        R.m.w8(((R.esi + 0xe7) | 0) >>> 0, 0xa); // 58b9ae: mov byte ptr [esi + 0xe7], 0xa
        R.m.w16(((R.esi + 0xe8) | 0) >>> 0, 0x2); // 58b9b5: mov word ptr [esi + 0xe8], 2
        R.m.w16(((R.esi + 0xea) | 0) >>> 0, 0x1); // 58b9be: mov word ptr [esi + 0xea], 1
        R.m.w16(((R.esi + 0xec) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 58b9c7: mov word ptr [esi + 0xec], bx
        R.m.w16(((R.esi + 0xdf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 58b9ce: mov word ptr [esi + 0xdf], bx
        R.m.w16(((R.esi + 0xee) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 58b9d5: mov word ptr [esi + 0xee], bx
        R.m.w8(((R.esi + 0xf0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 58b9dc: mov byte ptr [esi + 0xf0], bl
        R.m.w8(((R.esi + 0xf1) | 0) >>> 0, 0x1); // 58b9e2: mov byte ptr [esi + 0xf1], 1
        R.m.w8(((R.esi + 0xf2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 58b9e9: mov byte ptr [esi + 0xf2], bl
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.ebx >>> 0)); // 58b9ef: mov dword ptr [esi + 0x12c], ebx
        R.m.w32(((R.esi + 0x130) | 0) >>> 0, (R.ebx >>> 0)); // 58b9f5: mov dword ptr [esi + 0x130], ebx
        R.m.w32(((R.esi + 0x134) | 0) >>> 0, (R.ebx >>> 0)); // 58b9fb: mov dword ptr [esi + 0x134], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 58ba01: mov eax, esi
        R.edi = (R.pop()) | 0; // 58ba03: pop edi
        R.esi = (R.pop()) | 0; // 58ba04: pop esi
        R.ebx = (R.pop()) | 0; // 58ba05: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 58ba06: add esp, 0x200
        return R.ret(4); // 58ba0c: ret 0x10
      default: throw new Error(`f_58b560: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
