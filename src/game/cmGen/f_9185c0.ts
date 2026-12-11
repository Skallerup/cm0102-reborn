// 0x9185c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=0, 521eb0=0, 5e8290=9, 68a160=0, 68a1c0=16, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9185c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9185c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9185c0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 9185c0: sub esp, 0x200
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x204) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9185c6: mov al, byte ptr [esp + 0x204]
        R.push((R.ebx >>> 0)); // 9185cd: push ebx
        R.push((R.esi >>> 0)); // 9185ce: push esi
        R.push((R.edi >>> 0)); // 9185cf: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 9185d0: mov edi, ecx
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.edi + 0xff) | 0) >>> 0), 8); // 9185d2: cmp al, byte ptr [edi + 0xff]
        if (!R.cLE) { pc = 0x91880d; continue; } // 9185d8: jg 0x91880d
        pc = 0x9185de; continue;
      case 0x9185de:
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 9185de: mov ecx, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 9185e5: xor ebx, ebx
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 9185e7: cmp ecx, ebx
        if (R.zf) { pc = 0x9185f1; continue; } // 9185e9: je 0x9185f1
        pc = 0x9185eb; continue;
      case 0x9185eb:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x1); // 9185eb: mov dword ptr [ecx], 1
        pc = 0x9185f1; continue;
      case 0x9185f1:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 9185f1: mov ecx, dword ptr [esp + 0x214]
        R.push(0x28a); // 9185f8: push 0x28a
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 9185fd: movsx dx, al
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 918601: mov eax, dword ptr [esp + 0x21c]
        R.edx = (R.add((R.edx >>> 0), 0x3e9, 32)) | 0; // 918608: add edx, 0x3e9
        R.m.w16(((R.ecx) | 0) >>> 0, 0xa); // 91860e: mov word ptr [ecx], 0xa
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 918613: mov word ptr [eax], dx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 918616: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 91861b: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91861d: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 918620: cmp esi, ebx
        if (!R.zf) { pc = 0x918657; continue; } // 918622: jne 0x918657
        pc = 0x918624; continue;
      case 0x918624:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 918624: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 918628: lea edx, [esp + 0x10c]
        R.push((R.ecx >>> 0)); // 91862f: push ecx
        R.push((R.edx >>> 0)); // 918630: push edx
        R.push((R.ebx >>> 0)); // 918631: push ebx
        R.push((R.ebx >>> 0)); // 918632: push ebx
        R.push(0xad4a6c); // 918633: push 0xad4a6c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 918638: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91863d: add esp, 0x14
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 918640: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 918644: lea ecx, [esp + 0x10c]
        R.push(0xdb); // 91864b: push 0xdb
        R.push((R.eax >>> 0)); // 918650: push eax
        R.push((R.ecx >>> 0)); // 918651: push ecx
        pc = 0x918888; continue; // 918652: jmp 0x918888
      case 0x918657:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 918657: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 91865b: push ebx
        R.push((R.edx >>> 0)); // 91865c: push edx
        R.push(0x1); // 91865d: push 1
        R.push(0x5); // 91865f: push 5
        R.push((R.ebx >>> 0)); // 918661: push ebx
        R.push(0x8); // 918662: push 8
        R.push(0x2); // 918664: push 2
        R.push((R.ebx >>> 0)); // 918666: push ebx
        R.push((R.esi >>> 0)); // 918667: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 918668: call 0x68a160
        R.push((R.ebx >>> 0)); // 91866d: push ebx
        R.push(0xffffffff); // 91866e: push -1
        R.push(0xffffffff); // 918670: push -1
        R.push(0xffffffff); // 918672: push -1
        R.push((R.ebx >>> 0)); // 918674: push ebx
        R.push((R.ebx >>> 0)); // 918675: push ebx
        R.push((R.esi >>> 0)); // 918676: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 918677: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91867c: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 918680: add esp, 0x40
        R.push((R.ebx >>> 0)); // 918683: push ebx
        R.push((R.eax >>> 0)); // 918684: push eax
        R.push(0x2); // 918685: push 2
        R.push(0x2); // 918687: push 2
        R.push((R.ebx >>> 0)); // 918689: push ebx
        R.push(0x8); // 91868a: push 8
        R.push(0x6); // 91868c: push 6
        R.push(0x1); // 91868e: push 1
        R.push((R.esi >>> 0)); // 918690: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 918691: call 0x68a160
        R.push((R.ebx >>> 0)); // 918696: push ebx
        R.push(0xffffffff); // 918697: push -1
        R.push(0xffffffff); // 918699: push -1
        R.push(0xffffffff); // 91869b: push -1
        R.push((R.ebx >>> 0)); // 91869d: push ebx
        R.push(0x1); // 91869e: push 1
        R.push((R.esi >>> 0)); // 9186a0: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9186a1: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9186a6: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9186aa: add esp, 0x40
        R.push((R.ebx >>> 0)); // 9186ad: push ebx
        R.push((R.ecx >>> 0)); // 9186ae: push ecx
        R.push(0x1); // 9186af: push 1
        R.push(0x5); // 9186b1: push 5
        R.push((R.ebx >>> 0)); // 9186b3: push ebx
        R.push(0x9); // 9186b4: push 9
        R.push(0x7); // 9186b6: push 7
        R.push(0x2); // 9186b8: push 2
        R.push((R.esi >>> 0)); // 9186ba: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9186bb: call 0x68a160
        R.push((R.ebx >>> 0)); // 9186c0: push ebx
        R.push(0xffffffff); // 9186c1: push -1
        R.push(0xffffffff); // 9186c3: push -1
        R.push(0xffffffff); // 9186c5: push -1
        R.push((R.ebx >>> 0)); // 9186c7: push ebx
        R.push(0x2); // 9186c8: push 2
        R.push((R.esi >>> 0)); // 9186ca: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9186cb: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9186d0: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9186d4: add esp, 0x40
        R.push((R.ebx >>> 0)); // 9186d7: push ebx
        R.push((R.edx >>> 0)); // 9186d8: push edx
        R.push(0x2); // 9186d9: push 2
        R.push(0x2); // 9186db: push 2
        R.push((R.ebx >>> 0)); // 9186dd: push ebx
        R.push(0x9); // 9186de: push 9
        R.push(0xb); // 9186e0: push 0xb
        R.push(0x3); // 9186e2: push 3
        R.push((R.esi >>> 0)); // 9186e4: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9186e5: call 0x68a160
        R.push((R.ebx >>> 0)); // 9186ea: push ebx
        R.push(0xffffffff); // 9186eb: push -1
        R.push(0xffffffff); // 9186ed: push -1
        R.push(0xffffffff); // 9186ef: push -1
        R.push((R.ebx >>> 0)); // 9186f1: push ebx
        R.push(0x3); // 9186f2: push 3
        R.push((R.esi >>> 0)); // 9186f4: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9186f5: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9186fa: add esp, 0x40
        R.push((R.ebx >>> 0)); // 9186fd: push ebx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9186fe: mov ax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 918702: push eax
        R.push(0x1); // 918703: push 1
        R.push(0x5); // 918705: push 5
        R.push(0x1); // 918707: push 1
        R.push(0x2); // 918709: push 2
        R.push(0x18); // 91870b: push 0x18
        R.push(0x4); // 91870d: push 4
        R.push((R.esi >>> 0)); // 91870f: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 918710: call 0x68a160
        R.push((R.ebx >>> 0)); // 918715: push ebx
        R.push(0xffffffff); // 918716: push -1
        R.push(0xffffffff); // 918718: push -1
        R.push(0xffffffff); // 91871a: push -1
        R.push((R.ebx >>> 0)); // 91871c: push ebx
        R.push(0x4); // 91871d: push 4
        R.push((R.esi >>> 0)); // 91871f: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 918720: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 918725: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 918729: add esp, 0x40
        R.push((R.ebx >>> 0)); // 91872c: push ebx
        R.push((R.ecx >>> 0)); // 91872d: push ecx
        R.push(0x2); // 91872e: push 2
        R.push(0x2); // 918730: push 2
        R.push(0x1); // 918732: push 1
        R.push(0x2); // 918734: push 2
        R.push(0x1c); // 918736: push 0x1c
        R.push(0x5); // 918738: push 5
        R.push((R.esi >>> 0)); // 91873a: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 91873b: call 0x68a160
        R.push((R.ebx >>> 0)); // 918740: push ebx
        R.push(0xffffffff); // 918741: push -1
        R.push(0xffffffff); // 918743: push -1
        R.push(0xffffffff); // 918745: push -1
        R.push((R.ebx >>> 0)); // 918747: push ebx
        R.push(0x5); // 918748: push 5
        R.push((R.esi >>> 0)); // 91874a: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 91874b: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 918750: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 918754: add esp, 0x40
        R.push((R.ebx >>> 0)); // 918757: push ebx
        R.push((R.edx >>> 0)); // 918758: push edx
        R.push(0x2); // 918759: push 2
        R.push(0x2); // 91875b: push 2
        R.push(0x1); // 91875d: push 1
        R.push(0x5); // 91875f: push 5
        R.push(0x6); // 918761: push 6
        R.push(0x6); // 918763: push 6
        R.push((R.esi >>> 0)); // 918765: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 918766: call 0x68a160
        R.push((R.ebx >>> 0)); // 91876b: push ebx
        R.push(0xffffffff); // 91876c: push -1
        R.push(0xffffffff); // 91876e: push -1
        R.push(0xffffffff); // 918770: push -1
        R.push((R.ebx >>> 0)); // 918772: push ebx
        R.push(0x6); // 918773: push 6
        R.push((R.esi >>> 0)); // 918775: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 918776: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91877b: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 91877f: add esp, 0x40
        R.push((R.ebx >>> 0)); // 918782: push ebx
        R.push((R.eax >>> 0)); // 918783: push eax
        R.push(0x1); // 918784: push 1
        R.push(0x5); // 918786: push 5
        R.push(0x1); // 918788: push 1
        R.push(0x8); // 91878a: push 8
        R.push(0x2); // 91878c: push 2
        R.push(0x7); // 91878e: push 7
        R.push((R.esi >>> 0)); // 918790: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 918791: call 0x68a160
        R.push((R.ebx >>> 0)); // 918796: push ebx
        R.push(0xffffffff); // 918797: push -1
        R.push(0xffffffff); // 918799: push -1
        R.push(0xffffffff); // 91879b: push -1
        R.push((R.ebx >>> 0)); // 91879d: push ebx
        R.push(0x7); // 91879e: push 7
        R.push((R.esi >>> 0)); // 9187a0: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9187a1: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9187a6: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9187aa: add esp, 0x40
        R.push((R.ebx >>> 0)); // 9187ad: push ebx
        R.push((R.ecx >>> 0)); // 9187ae: push ecx
        R.push(0x2); // 9187af: push 2
        R.push(0x2); // 9187b1: push 2
        R.push(0x1); // 9187b3: push 1
        R.push(0x8); // 9187b5: push 8
        R.push(0x6); // 9187b7: push 6
        R.push(0x8); // 9187b9: push 8
        R.push((R.esi >>> 0)); // 9187bb: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9187bc: call 0x68a160
        R.push((R.ebx >>> 0)); // 9187c1: push ebx
        R.push(0xffffffff); // 9187c2: push -1
        R.push(0xffffffff); // 9187c4: push -1
        R.push(0xffffffff); // 9187c6: push -1
        R.push((R.ebx >>> 0)); // 9187c8: push ebx
        R.push(0x8); // 9187c9: push 8
        R.push((R.esi >>> 0)); // 9187cb: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9187cc: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9187d1: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9187d5: add esp, 0x40
        R.push((R.ebx >>> 0)); // 9187d8: push ebx
        R.push((R.edx >>> 0)); // 9187d9: push edx
        R.push(0x1); // 9187da: push 1
        R.push(0x5); // 9187dc: push 5
        R.push(0x1); // 9187de: push 1
        R.push(0x9); // 9187e0: push 9
        R.push(0x7); // 9187e2: push 7
        R.push(0x9); // 9187e4: push 9
        R.push((R.esi >>> 0)); // 9187e6: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 9187e7: call 0x68a160
        R.push((R.ebx >>> 0)); // 9187ec: push ebx
        R.push(0xffffffff); // 9187ed: push -1
        R.push(0xffffffff); // 9187ef: push -1
        R.push(0xffffffff); // 9187f1: push -1
        R.push((R.ebx >>> 0)); // 9187f3: push ebx
        R.push(0x9); // 9187f4: push 9
        R.push((R.esi >>> 0)); // 9187f6: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 9187f7: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9187fc: add esp, 0x40
        R.eax = ((R.esi >>> 0)) | 0; // 9187ff: mov eax, esi
        R.edi = (R.pop()) | 0; // 918801: pop edi
        R.esi = (R.pop()) | 0; // 918802: pop esi
        R.ebx = (R.pop()) | 0; // 918803: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 918804: add esp, 0x200
        return R.ret(4); // 91880a: ret 0x10
      case 0x91880d:
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.edi + 0x100) | 0) >>> 0), 8); // 91880d: cmp al, byte ptr [edi + 0x100]
        if (R.zf) { pc = 0x9188b6; continue; } // 918813: je 0x9188b6
        pc = 0x918819; continue;
      case 0x918819:
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.edi + 0x101) | 0) >>> 0), 8); // 918819: cmp al, byte ptr [edi + 0x101]
        if (!R.zf) { pc = 0x9188b6; continue; } // 91881f: jne 0x9188b6
        pc = 0x918825; continue;
      case 0x918825:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 918825: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 91882c: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 91882e: cmp eax, ebx
        if (R.zf) { pc = 0x918834; continue; } // 918830: je 0x918834
        pc = 0x918832; continue;
      case 0x918832:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 918832: mov dword ptr [eax], ebx
        pc = 0x918834; continue;
      case 0x918834:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 918834: mov eax, dword ptr [esp + 0x214]
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 91883b: mov ecx, dword ptr [esp + 0x218]
        R.push(0x68); // 918842: push 0x68
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 918844: mov word ptr [eax], 1
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 918849: mov word ptr [ecx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 91884c: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 918851: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 918853: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 918856: cmp esi, ebx
        if (!R.zf) { pc = 0x9188c4; continue; } // 918858: jne 0x9188c4
        pc = 0x91885a; continue;
      case 0x91885a:
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 91885a: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 918861: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 918865: push edx
        R.push((R.eax >>> 0)); // 918866: push eax
        R.push((R.ebx >>> 0)); // 918867: push ebx
        R.push((R.ebx >>> 0)); // 918868: push ebx
        R.push(0xad4a6c); // 918869: push 0xad4a6c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91886e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 918873: add esp, 0x14
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 918876: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 91887d: lea edx, [esp + 0xc]
        R.push(0x115); // 918881: push 0x115
        R.push((R.ecx >>> 0)); // 918886: push ecx
        R.push((R.edx >>> 0)); // 918887: push edx
        pc = 0x918888; continue;
      case 0x918888:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 918888: call 0x90d130
        R.push((R.eax >>> 0)); // 91888d: push eax
        R.push(0x9870e8); // 91888e: push 0x9870e8
        R.push(0xae24d0); // 918893: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 918898: call 0x944c9f
        R.push((R.ebx >>> 0)); // 91889d: push ebx
        R.push(0xae24d0); // 91889e: push 0xae24d0
        R.push(0x9870e0); // 9188a3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 9188a8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 9188ad: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 9188b0: mov dword ptr [0xb67a34], ebx
        pc = 0x9188b6; continue;
      case 0x9188b6:
        R.edi = (R.pop()) | 0; // 9188b6: pop edi
        R.esi = (R.pop()) | 0; // 9188b7: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9188b8: xor eax, eax
        R.ebx = (R.pop()) | 0; // 9188ba: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 9188bb: add esp, 0x200
        return R.ret(4); // 9188c1: ret 0x10
      case 0x9188c4:
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 9188c4: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 9188c8: push eax
        R.push(0x2); // 9188c9: push 2
        R.push(0x1); // 9188cb: push 1
        R.push(0x9); // 9188cd: push 9
        R.push(0xb); // 9188cf: push 0xb
        R.push((R.ebx >>> 0)); // 9188d1: push ebx
        R.push((R.esi >>> 0)); // 9188d2: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 9188d3: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 9188d8: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 9188dc: push ebx
        R.push((R.ecx >>> 0)); // 9188dd: push ecx
        R.push(0x1); // 9188de: push 1
        R.push(0x5); // 9188e0: push 5
        R.push(0x1); // 9188e2: push 1
        R.push(0xa); // 9188e4: push 0xa
        R.push(0xb); // 9188e6: push 0xb
        R.push((R.ebx >>> 0)); // 9188e8: push ebx
        R.push((R.esi >>> 0)); // 9188e9: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 9188ea: call 0x521eb0
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0xa0); // 9188ef: mov word ptr [esi + 7], 0xa0
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9188f5: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9188f9: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9188fd: mov word ptr [esi + 0xd], bx
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0xa); // 918901: mov byte ptr [esi + 0x17], 0xa
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, 0x3); // 918905: mov word ptr [esi + 0xf], 3
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 91890b: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 91890f: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x2); // 918912: mov byte ptr [esi + 0x21], 2
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0x4); // 918916: mov byte ptr [esi + 0x22], 4
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 91891a: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 91891d: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 918920: mov dword ptr [esi + 0x64], ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xf6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 918923: mov al, byte ptr [edi + 0xf6]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 918929: add esp, 0x40
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 91892c: cmp al, bl
        if (R.zf) { pc = 0x918954; continue; } // 91892e: je 0x918954
        pc = 0x918930; continue;
      case 0x918930:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 918930: cmp al, 1
        if (R.zf) { pc = 0x918954; continue; } // 918932: je 0x918954
        pc = 0x918934; continue;
      case 0x918934:
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, 0x6); // 918934: mov word ptr [esi + 0x18], 6
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x3); // 91893a: mov word ptr [esi + 0x1a], 3
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, 0x6); // 918940: mov word ptr [esi + 0x1c], 6
        R.eax = ((R.esi >>> 0)) | 0; // 918946: mov eax, esi
        R.edi = (R.pop()) | 0; // 918948: pop edi
        R.esi = (R.pop()) | 0; // 918949: pop esi
        R.ebx = (R.pop()) | 0; // 91894a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 91894b: add esp, 0x200
        return R.ret(4); // 918951: ret 0x10
      case 0x918954:
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, 0x8); // 918954: mov word ptr [esi + 0x18], 8
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x4); // 91895a: mov word ptr [esi + 0x1a], 4
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, 0x8); // 918960: mov word ptr [esi + 0x1c], 8
        R.eax = ((R.esi >>> 0)) | 0; // 918966: mov eax, esi
        R.edi = (R.pop()) | 0; // 918968: pop edi
        R.esi = (R.pop()) | 0; // 918969: pop esi
        R.ebx = (R.pop()) | 0; // 91896a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 91896b: add esp, 0x200
        return R.ret(4); // 918971: ret 0x10
      default: throw new Error(`f_9185c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
