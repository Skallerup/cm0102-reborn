// 0x868390 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 549f70=4tc, 58e280=2tc, 5e8290=9, 66f4e0=0, 86fce0=1tc, 90bde0=2, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_868390(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x868390;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x868390:
        R.push(0xffffffff); // 868390: push -1
        R.push(0x962b47); // 868392: push 0x962b47
        R.eax = (0) | 0; // 868397: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 86839d: push eax
        /* fs */ // 86839e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x4ec, 32)) | 0; // 8683a5: sub esp, 0x4ec
        R.push((R.ebx >>> 0)); // 8683ab: push ebx
        R.push((R.ebp >>> 0)); // 8683ac: push ebp
        R.push((R.esi >>> 0)); // 8683ad: push esi
        R.push((R.edi >>> 0)); // 8683ae: push edi
        R.push(0xffffffff); // 8683af: push -1
        R.ebp = ((R.ecx >>> 0)) | 0; // 8683b1: mov ebp, ecx
        R.push(0x7b7); // 8683b3: push 0x7b7
        R.push(0xb); // 8683b8: push 0xb
        R.push(0xd); // 8683ba: push 0xd
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8683bc: lea ecx, [esp + 0x24]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 8683c0: call 0x549f70
        R.edi = (0x5858e8) | 0; // 8683c5: mov edi, dword ptr [0x967100]
        R.m.w32(((R.esp + 0x504) | 0) >>> 0, 0x0); // 8683cb: mov dword ptr [esp + 0x504], 0
        pc = 0x8683d6; continue;
      case 0x8683d6:
        R.eax = (((R.esp + 0x21c) | 0)) | 0; // 8683d6: lea eax, [esp + 0x21c]
        R.push((R.eax >>> 0)); // 8683dd: push eax
        R.push(0xc8); // 8683de: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 8683e3: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8683e9: test eax, eax
        if (R.zf) { pc = 0x86847a; continue; } // 8683eb: je 0x86847a
        pc = 0x8683f1; continue;
      case 0x8683f1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x21c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8683f1: mov al, byte ptr [esp + 0x21c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8683f8: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8683fa: test al, al
        if (R.zf) { pc = 0x86847a; continue; } // 8683fc: je 0x86847a
        pc = 0x8683fe; continue;
      case 0x8683fe:
        R.esi = (((R.esp + 0x21c) | 0)) | 0; // 8683fe: lea esi, [esp + 0x21c]
        pc = 0x868405; continue;
      case 0x868405:
        R.push((R.esi >>> 0)); // 868405: push esi
        R.callInd((R.edi >>> 0)); // 868406: call edi
        R.sub((R.eax >>> 0), 0x5, 32); // 868408: cmp eax, 5
        if (!R.zf) { pc = 0x868462; continue; } // 86840b: jne 0x868462
        pc = 0x86840d; continue;
      case 0x86840d:
        R.push(0x65); // 86840d: push 0x65
        R.push(0x78); // 86840f: push 0x78
        R.push(0x65); // 868411: push 0x65
        R.push(0x2e); // 868413: push 0x2e
        R.push(0x32); // 868415: push 0x32
        R.push(0x30); // 868417: push 0x30
        R.push(0x31); // 868419: push 0x31
        R.push(0x30); // 86841b: push 0x30
        R.push(0x6d); // 86841d: push 0x6d
        R.push(0x63); // 86841f: push 0x63
        R.push((R.esi >>> 0)); // 868421: push esi
        R.ecx = (((R.esp + 0x310) | 0)) | 0; // 868422: lea ecx, [esp + 0x310]
        R.push(0x987e00); // 868429: push 0x987e00
        R.push((R.ecx >>> 0)); // 86842e: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86842f: call 0x944c9f
        R.edx = (((R.esp + 0x41c) | 0)) | 0; // 868434: lea edx, [esp + 0x41c]
        R.push(0x0); // 86843b: push 0
        R.eax = (((R.esp + 0x31c) | 0)) | 0; // 86843d: lea eax, [esp + 0x31c]
        R.push((R.edx >>> 0)); // 868444: push edx
        R.push((R.eax >>> 0)); // 868445: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 868446: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 86844b: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86844e: test eax, eax
        if (R.zf) { pc = 0x8684ba; continue; } // 868450: je 0x8684ba
        pc = 0x868452; continue;
      case 0x868452:
        R.ecx = (((R.esp + 0x3e8) | 0)) | 0; // 868452: lea ecx, [esp + 0x3e8]
        R.push((R.ecx >>> 0)); // 868459: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 86845a: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 86845f: add esp, 4
        pc = 0x868462; continue;
      case 0x868462:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 868462: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 868465: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x21c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 868468: mov al, byte ptr [esp + edx + 0x21c]
        R.esi = (((R.esp + R.edx + 0x21c) | 0)) | 0; // 86846f: lea esi, [esp + edx + 0x21c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 868476: test al, al
        if (!R.zf) { pc = 0x868405; continue; } // 868478: jne 0x868405
        pc = 0x86847a; continue;
      case 0x86847a:
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 86847a: lea eax, [esp + 0x11c]
        R.push(0x987df4); // 868481: push 0x987df4
        R.push((R.eax >>> 0)); // 868486: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 868487: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 86848c: add esp, 8
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 86848f: lea ecx, [esp + 0x1c]
        R.push(0x987dc4); // 868493: push 0x987dc4
        R.push((R.ecx >>> 0)); // 868498: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 868499: call 0x66f4e0
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 86849e: lea edx, [esp + 0x24]
        R.push(0x1); // 8684a2: push 1
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 8684a4: lea eax, [esp + 0x128]
        R.push((R.edx >>> 0)); // 8684ab: push edx
        R.push((R.eax >>> 0)); // 8684ac: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 8684ad: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8684b2: add esp, 0x14
        pc = 0x8683d6; continue; // 8684b5: jmp 0x8683d6
      case 0x8684ba:
        R.push(0x8); // 8684ba: push 8
        R.m.w16(((R.ebp + 0x16) | 0) >>> 0, 0x0); // 8684bc: mov word ptr [ebp + 0x16], 0
        R.m.w16(((R.ebp + 0x14) | 0) >>> 0, 0x0); // 8684c2: mov word ptr [ebp + 0x14], 0
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8684c8: call 0x944cf1
        R.esi = ((R.eax >>> 0)) | 0; // 8684cd: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8684cf: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 8684d2: mov dword ptr [esp + 0x10], esi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8684d6: xor edi, edi
        R.m.w8(((R.esp + 0x504) | 0) >>> 0, 0x1); // 8684d8: mov byte ptr [esp + 0x504], 1
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 8684e0: cmp esi, edi
        if (R.zf) { pc = 0x868502; continue; } // 8684e2: je 0x868502
        pc = 0x8684e4; continue;
      case 0x8684e4:
        R.push(0x35); // 8684e4: push 0x35
        R.push(0xa83bbc); // 8684e6: push 0xa83bbc
        R.push(0x987da0); // 8684eb: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 8684f0: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8684f5: add esp, 8
        R.ecx = ((R.esi >>> 0)) | 0; // 8684f8: mov ecx, esi
        R.push((R.eax >>> 0)); // 8684fa: push eax
        R.call(0x58e280, { n: 2, thisEcx: true, calleeClean: true }); // 8684fb: call 0x58e280
        pc = 0x868504; continue; // 868500: jmp 0x868504
      case 0x868502:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 868502: xor eax, eax
        pc = 0x868504; continue;
      case 0x868504:
        R.push(0x8); // 868504: push 8
        R.m.w8(((R.esp + 0x508) | 0) >>> 0, 0x0); // 868506: mov byte ptr [esp + 0x508], 0
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 86850e: mov dword ptr [ebp], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 868511: call 0x944cf1
        R.esi = ((R.eax >>> 0)) | 0; // 868516: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 868518: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 86851b: mov dword ptr [esp + 0x10], esi
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 86851f: cmp esi, edi
        R.m.w8(((R.esp + 0x504) | 0) >>> 0, 0x2); // 868521: mov byte ptr [esp + 0x504], 2
        if (R.zf) { pc = 0x868549; continue; } // 868529: je 0x868549
        pc = 0x86852b; continue;
      case 0x86852b:
        R.push(0x31); // 86852b: push 0x31
        R.push(0xa83ba8); // 86852d: push 0xa83ba8
        R.push(0x987da0); // 868532: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 868537: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 86853c: add esp, 8
        R.ecx = ((R.esi >>> 0)) | 0; // 86853f: mov ecx, esi
        R.push((R.eax >>> 0)); // 868541: push eax
        R.call(0x58e280, { n: 2, thisEcx: true, calleeClean: true }); // 868542: call 0x58e280
        pc = 0x86854b; continue; // 868547: jmp 0x86854b
      case 0x868549:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 868549: xor eax, eax
        pc = 0x86854b; continue;
      case 0x86854b:
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 86854b: mov dword ptr [ebp + 4], eax
        R.ecx = (R.m.u32(((0xae2368) | 0) >>> 0)) | 0; // 86854e: mov ecx, dword ptr [0xae2368]
        R.ecx = (R.add((R.ecx >>> 0), 0x10, 32)) | 0; // 868554: add ecx, 0x10
        R.push(0xd2); // 868557: push 0xd2
        R.push((R.ecx >>> 0)); // 86855c: push ecx
        R.m.w8(((R.esp + 0x50c) | 0) >>> 0, 0x0); // 86855d: mov byte ptr [esp + 0x50c], 0
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 868565: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 86856a: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 86856d: cmp eax, edi
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 86856f: mov dword ptr [ebp + 8], eax
        if (!R.zf) { pc = 0x8685a6; continue; } // 868572: jne 0x8685a6
        pc = 0x868574; continue;
      case 0x868574:
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 868574: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 86857b: lea eax, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 86857f: push edx
        R.push((R.eax >>> 0)); // 868580: push eax
        R.push((R.edi >>> 0)); // 868581: push edi
        R.push((R.edi >>> 0)); // 868582: push edi
        R.push(0xa83b78); // 868583: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 868588: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86858d: add esp, 0x14
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 868590: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 868597: lea edx, [esp + 0x1c]
        R.push(0x87); // 86859b: push 0x87
        R.push((R.ecx >>> 0)); // 8685a0: push ecx
        pc = 0x86863a; continue; // 8685a1: jmp 0x86863a
      case 0x8685a6:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8685a6: mov eax, dword ptr [0xae2364]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 8685ab: lea ecx, [eax*8]
        R.push((R.ecx >>> 0)); // 8685b2: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 8685b3: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8685b8: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8685bb: cmp eax, edi
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 8685bd: mov dword ptr [ebp + 0xc], eax
        if (!R.zf) { pc = 0x8685f1; continue; } // 8685c0: jne 0x8685f1
        pc = 0x8685c2; continue;
      case 0x8685c2:
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 8685c2: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 8685c9: lea eax, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 8685cd: push edx
        R.push((R.eax >>> 0)); // 8685ce: push eax
        R.push((R.edi >>> 0)); // 8685cf: push edi
        R.push((R.edi >>> 0)); // 8685d0: push edi
        R.push(0xa83b78); // 8685d1: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8685d6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8685db: add esp, 0x14
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 8685de: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 8685e5: lea edx, [esp + 0x1c]
        R.push(0x8f); // 8685e9: push 0x8f
        R.push((R.ecx >>> 0)); // 8685ee: push ecx
        pc = 0x86863a; continue; // 8685ef: jmp 0x86863a
      case 0x8685f1:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 8685f1: mov eax, dword ptr [0xae235c]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 8685f6: lea ecx, [eax*8]
        R.push((R.ecx >>> 0)); // 8685fd: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 8685fe: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 868603: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 868606: cmp eax, edi
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 868608: mov dword ptr [ebp + 0x10], eax
        if (!R.zf) { pc = 0x86866e; continue; } // 86860b: jne 0x86866e
        pc = 0x86860d; continue;
      case 0x86860d:
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 86860d: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 868614: lea eax, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 868618: push edx
        R.push((R.eax >>> 0)); // 868619: push eax
        R.push((R.edi >>> 0)); // 86861a: push edi
        R.push((R.edi >>> 0)); // 86861b: push edi
        R.push(0xa83b78); // 86861c: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 868621: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 868626: add esp, 0x14
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 868629: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 868630: lea edx, [esp + 0x1c]
        R.push(0x97); // 868634: push 0x97
        R.push((R.ecx >>> 0)); // 868639: push ecx
        pc = 0x86863a; continue;
      case 0x86863a:
        R.push((R.edx >>> 0)); // 86863a: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86863b: call 0x90d130
        R.push((R.eax >>> 0)); // 868640: push eax
        R.push(0x9870e8); // 868641: push 0x9870e8
        R.push(0xae24d0); // 868646: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86864b: call 0x944c9f
        R.push((R.edi >>> 0)); // 868650: push edi
        R.push(0xae24d0); // 868651: push 0xae24d0
        R.push(0x9870e0); // 868656: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86865b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 868660: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 868663: mov dword ptr [0xb67a34], edi
        pc = 0x8687a2; continue; // 868669: jmp 0x8687a2
      case 0x86866e:
        R.eax = (R.m.u32(((R.esp + 0x50c) | 0) >>> 0)) | 0; // 86866e: mov eax, dword ptr [esp + 0x50c]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 868675: cmp eax, edi
        if (R.zf) { pc = 0x868689; continue; } // 868677: je 0x868689
        pc = 0x868679; continue;
      case 0x868679:
        R.push((R.eax >>> 0)); // 868679: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 86867a: mov ecx, ebp
        R.call(0x86fce0, { n: 1, thisEcx: true, calleeClean: true }); // 86867c: call 0x86fce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 868681: test eax, eax
        if (!R.zf) { pc = 0x8687a2; continue; } // 868683: jne 0x8687a2
        pc = 0x868689; continue;
      case 0x868689:
        R.edx = (R.m.u32(((0xae2368) | 0) >>> 0)) | 0; // 868689: mov edx, dword ptr [0xae2368]
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 86868f: mov eax, dword ptr [ebp + 8]
        R.edx = (R.add((R.edx >>> 0), 0x10, 32)) | 0; // 868692: add edx, 0x10
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 868695: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 868697: test edx, edx
        if (R.cLE) { pc = 0x8686c7; continue; } // 868699: jle 0x8686c7
        pc = 0x86869b; continue;
      case 0x86869b:
        R.eax = (R.add((R.eax >>> 0), 0xc2, 32)) | 0; // 86869b: add eax, 0xc2
        pc = 0x8686a0; continue;
      case 0x8686a0:
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 8686a0: or edx, 0xffffffff
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 8686a3: inc ecx
        R.m.w32(((R.eax + -0x3c) | 0) >>> 0, (R.edx >>> 0)); // 8686a4: mov dword ptr [eax - 0x3c], edx
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 8686a7: mov dword ptr [eax], edx
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 8686a9: mov dword ptr [eax + 4], edx
        R.m.w32(((R.eax + -0x78) | 0) >>> 0, (R.edx >>> 0)); // 8686ac: mov dword ptr [eax - 0x78], edx
        R.m.w32(((R.eax + -0x64) | 0) >>> 0, (R.edx >>> 0)); // 8686af: mov dword ptr [eax - 0x64], edx
        R.m.w32(((R.eax + -0x50) | 0) >>> 0, (R.edx >>> 0)); // 8686b2: mov dword ptr [eax - 0x50], edx
        R.edx = (R.m.u32(((0xae2368) | 0) >>> 0)) | 0; // 8686b5: mov edx, dword ptr [0xae2368]
        R.eax = (R.add((R.eax >>> 0), 0xd2, 32)) | 0; // 8686bb: add eax, 0xd2
        R.edx = (R.add((R.edx >>> 0), 0x10, 32)) | 0; // 8686c0: add edx, 0x10
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8686c3: cmp ecx, edx
        if (R.cL) { pc = 0x8686a0; continue; } // 8686c5: jl 0x8686a0
        pc = 0x8686c7; continue;
      case 0x8686c7:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8686c7: mov eax, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8686cc: mov ecx, dword ptr [0xae23bc]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8686d2: xor esi, esi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8686d4: cmp eax, edi
        if (R.cLE) { pc = 0x868767; continue; } // 8686d6: jle 0x868767
        pc = 0x8686dc; continue;
      case 0x8686dc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8686dc: mov al, byte ptr [ecx + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 8686df: cmp al, 5
        if (R.zf) { pc = 0x8686e7; continue; } // 8686e1: je 0x8686e7
        pc = 0x8686e3; continue;
      case 0x8686e3:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 8686e3: cmp al, 0xc
        if (!R.zf) { pc = 0x868719; continue; } // 8686e5: jne 0x868719
        pc = 0x8686e7; continue;
      case 0x8686e7:
        R.sub(R.m.u32(((R.ecx + 0x39) | 0) >>> 0), (R.edi >>> 0), 32); // 8686e7: cmp dword ptr [ecx + 0x39], edi
        if (R.zf) { pc = 0x868719; continue; } // 8686ea: je 0x868719
        pc = 0x8686ec; continue;
      case 0x8686ec:
        R.eax = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 8686ec: mov eax, dword ptr [ecx + 0x69]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8686ef: cmp eax, edi
        if (R.zf) { pc = 0x868719; continue; } // 8686f1: je 0x868719
        pc = 0x8686f3; continue;
      case 0x8686f3:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8686f3: mov edx, dword ptr [eax]
        R.eax = (((R.edx * 8) | 0)) | 0; // 8686f5: lea eax, [edx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8686fc: sub eax, edx
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 8686fe: mov edx, dword ptr [ebp + 8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 868701: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 868704: lea eax, [eax + eax*4]
        R.eax = (((R.edx + R.eax * 2) | 0)) | 0; // 868707: lea eax, [edx + eax*2]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 86870a: mov edx, dword ptr [ecx]
        R.m.w32(((R.eax + 0x86) | 0) >>> 0, (R.edx >>> 0)); // 86870c: mov dword ptr [eax + 0x86], edx
        R.m.w8(((R.eax + 0xb4) | 0) >>> 0, 0x1); // 868712: mov byte ptr [eax + 0xb4], 1
        pc = 0x868719; continue;
      case 0x868719:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 868719: mov al, byte ptr [ecx + 0x28]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 86871c: cmp al, 5
        if (R.zf) { pc = 0x868724; continue; } // 86871e: je 0x868724
        pc = 0x868720; continue;
      case 0x868720:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 868720: cmp al, 0xc
        if (!R.zf) { pc = 0x868756; continue; } // 868722: jne 0x868756
        pc = 0x868724; continue;
      case 0x868724:
        R.sub(R.m.u32(((R.ecx + 0x24) | 0) >>> 0), (R.edi >>> 0), 32); // 868724: cmp dword ptr [ecx + 0x24], edi
        if (R.zf) { pc = 0x868756; continue; } // 868727: je 0x868756
        pc = 0x868729; continue;
      case 0x868729:
        R.eax = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 868729: mov eax, dword ptr [ecx + 0x69]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 86872c: cmp eax, edi
        if (R.zf) { pc = 0x868756; continue; } // 86872e: je 0x868756
        pc = 0x868730; continue;
      case 0x868730:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 868730: mov edx, dword ptr [eax]
        R.eax = (((R.edx * 8) | 0)) | 0; // 868732: lea eax, [edx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 868739: sub eax, edx
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 86873b: mov edx, dword ptr [ebp + 8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 86873e: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 868741: lea eax, [eax + eax*4]
        R.eax = (((R.edx + R.eax * 2) | 0)) | 0; // 868744: lea eax, [edx + eax*2]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 868747: mov edx, dword ptr [ecx]
        R.m.w32(((R.eax + 0x86) | 0) >>> 0, (R.edx >>> 0)); // 868749: mov dword ptr [eax + 0x86], edx
        R.m.w8(((R.eax + 0xb5) | 0) >>> 0, 0x1); // 86874f: mov byte ptr [eax + 0xb5], 1
        pc = 0x868756; continue;
      case 0x868756:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 868756: mov eax, dword ptr [0xae2364]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 86875b: inc esi
        R.ecx = (R.add((R.ecx >>> 0), 0x6e, 32)) | 0; // 86875c: add ecx, 0x6e
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 86875f: cmp esi, eax
        if (R.cL) { pc = 0x8686dc; continue; } // 868761: jl 0x8686dc
        pc = 0x868767; continue;
      case 0x868767:
        R.edi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 868767: mov edi, dword ptr [ebp + 0xc]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 86876a: lea ecx, [eax*8]
        R.edx = ((R.ecx >>> 0)) | 0; // 868771: mov edx, ecx
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 868773: or eax, 0xffffffff
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 868776: shr ecx, 2
        R.str('rep stosd'); // 868779: rep stosd dword ptr es:[edi], eax
        R.ecx = ((R.edx >>> 0)) | 0; // 86877b: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 86877d: and ecx, 3
        R.str('rep stosb'); // 868780: rep stosb byte ptr es:[edi], al
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 868782: mov eax, dword ptr [0xae235c]
        R.edi = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 868787: mov edi, dword ptr [ebp + 0x10]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 86878a: lea ecx, [eax*8]
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 868791: or eax, 0xffffffff
        R.edx = ((R.ecx >>> 0)) | 0; // 868794: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 868796: shr ecx, 2
        R.str('rep stosd'); // 868799: rep stosd dword ptr es:[edi], eax
        R.ecx = ((R.edx >>> 0)) | 0; // 86879b: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 86879d: and ecx, 3
        R.str('rep stosb'); // 8687a0: rep stosb byte ptr es:[edi], al
        pc = 0x8687a2; continue;
      case 0x8687a2:
        R.ecx = (R.m.u32(((R.esp + 0x4fc) | 0) >>> 0)) | 0; // 8687a2: mov ecx, dword ptr [esp + 0x4fc]
        R.edi = (R.pop()) | 0; // 8687a9: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 8687aa: mov eax, ebp
        R.esi = (R.pop()) | 0; // 8687ac: pop esi
        R.ebp = (R.pop()) | 0; // 8687ad: pop ebp
        R.ebx = (R.pop()) | 0; // 8687ae: pop ebx
        /* fs */ // 8687af: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x4f8, 32)) | 0; // 8687b6: add esp, 0x4f8
        return R.ret(1); // 8687bc: ret 4
      default: throw new Error(`f_868390: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
