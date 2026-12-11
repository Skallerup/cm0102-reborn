// 0x828110 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 413180=1tc, 417c10=2tc, 418440=1tc, 41bc20=0, 442ab0=1tc, 444520=1tc, 4c0aa0=16, 4c0c10=1, 4c5fe0=0t, 4c7040=1tc, 4c7560=0t, 524d50=4, 524d70=0, 5267c0=2, 532e00=0, 535a80=1, 539750=0, 539ae0=0, 53b900=1, 53d980=3, 53db40=1, 541e60=0, 544970=0, 54cab0=2tc, 54cdb0=2tc, 5554a0=1tc, 5697e0=1tc, 59a370=1tc, 59cf50=0t, 5a4fc0=1tc, 5a8f60=0, 5a9cf0=3tc, 5af630=1tc, 5c1f80=0t, 5cc7d0=0, 5cc850=0, 5d8480=0t, 5e8290=5, 5f2840=0, 5f97c0=0t, 5fb430=1tc, 62a680=1tc, 669140=0, 669180=0, 66f4e0=0, 68dbf0=1tc, 729000=2c, 72b1d0=1tc, 76a4e0=1tc, 785b20=1tc, 794ad0=1tc, 79b580=1tc, 7a1710=0, 7a1820=1, 7a30c0=2, 7a5380=1tc, 7bfd50=1tc, 7da190=1tc, 7e5fc0=1tc, 7e61c0=0t, 7f6760=1tc, 802f80=4tc, 830520=0, 8386f0=0, 839920=4, 84b940=1tc, 859aa0=1tc, 859dc0=0t, 85b670=0t, 868390=1tc, 893dc0=1tc, 8b0ec0=1tc, 8bba30=1tc, 903360=0t, 905d40=0, 90bde0=0, 90c120=1, 90cd50=0, 90d130=0, 90d140=0t, 9226c0=0t, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 945a60=2, 946ebb=1, 946fa0=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_828110(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x828110;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x828110:
        R.eax = (0) | 0; // 828110: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 828116: push -1
        R.push(0x9615b4); // 828118: push 0x9615b4
        R.push((R.eax >>> 0)); // 82811d: push eax
        /* fs */ // 82811e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xb4c, 32)) | 0; // 828125: sub esp, 0xb4c
        R.push((R.ebx >>> 0)); // 82812b: push ebx
        R.push((R.ebp >>> 0)); // 82812c: push ebp
        R.push((R.esi >>> 0)); // 82812d: push esi
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 82812e: xor ebp, ebp
        R.push((R.edi >>> 0)); // 828130: push edi
        R.push((R.ebp >>> 0)); // 828131: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 828132: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828137: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 82813a: cmp eax, 0x19
        if (!R.cL) { pc = 0x828150; continue; } // 82813d: jge 0x828150
        pc = 0x82813f; continue;
      case 0x82813f:
        R.m.w32(((0xdd7134) | 0) >>> 0, 0x1); // 82813f: mov dword ptr [0xdd7134], 1
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 828149: xor eax, eax
        pc = 0x82a99a; continue; // 82814b: jmp 0x82a99a
      case 0x828150:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 828150: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x828173; continue; } // 828156: je 0x828173
        pc = 0x828158; continue;
      case 0x828158:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 828158: call 0x7a1710
        R.sub((R.eax >>> 0), 0x32, 32); // 82815d: cmp eax, 0x32
        if (!R.cL) { pc = 0x828173; continue; } // 828160: jge 0x828173
        pc = 0x828162; continue;
      case 0x828162:
        R.m.w32(((0xdd7138) | 0) >>> 0, 0x1); // 828162: mov dword ptr [0xdd7138], 1
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 82816c: xor eax, eax
        pc = 0x82a99a; continue; // 82816e: jmp 0x82a99a
      case 0x828173:
        R.edi = (0x5858e8) | 0; // 828173: mov edi, dword ptr [0x967100]
        pc = 0x828179; continue;
      case 0x828179:
        R.eax = (((R.esp + 0x308) | 0)) | 0; // 828179: lea eax, [esp + 0x308]
        R.push((R.eax >>> 0)); // 828180: push eax
        R.push(0xc8); // 828181: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 828186: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 82818c: test eax, eax
        if (R.zf) { pc = 0x82821c; continue; } // 82818e: je 0x82821c
        pc = 0x828194; continue;
      case 0x828194:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x308) | 0) >>> 0)) & 0xff) << 0)) | 0; // 828194: mov al, byte ptr [esp + 0x308]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 82819b: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 82819d: test al, al
        if (R.zf) { pc = 0x82821c; continue; } // 82819f: je 0x82821c
        pc = 0x8281a1; continue;
      case 0x8281a1:
        R.esi = (((R.esp + 0x308) | 0)) | 0; // 8281a1: lea esi, [esp + 0x308]
        pc = 0x8281a8; continue;
      case 0x8281a8:
        R.push((R.esi >>> 0)); // 8281a8: push esi
        R.callInd((R.edi >>> 0)); // 8281a9: call edi
        R.sub((R.eax >>> 0), 0x5, 32); // 8281ab: cmp eax, 5
        if (!R.zf) { pc = 0x828204; continue; } // 8281ae: jne 0x828204
        pc = 0x8281b0; continue;
      case 0x8281b0:
        R.push(0x65); // 8281b0: push 0x65
        R.push(0x78); // 8281b2: push 0x78
        R.push(0x65); // 8281b4: push 0x65
        R.push(0x2e); // 8281b6: push 0x2e
        R.push(0x32); // 8281b8: push 0x32
        R.push(0x30); // 8281ba: push 0x30
        R.push(0x31); // 8281bc: push 0x31
        R.push(0x30); // 8281be: push 0x30
        R.push(0x6d); // 8281c0: push 0x6d
        R.push(0x63); // 8281c2: push 0x63
        R.push((R.esi >>> 0)); // 8281c4: push esi
        R.ecx = (((R.esp + 0x654) | 0)) | 0; // 8281c5: lea ecx, [esp + 0x654]
        R.push(0x987e00); // 8281cc: push 0x987e00
        R.push((R.ecx >>> 0)); // 8281d1: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8281d2: call 0x944c9f
        R.edx = (((R.esp + 0x864) | 0)) | 0; // 8281d7: lea edx, [esp + 0x864]
        R.push((R.ebp >>> 0)); // 8281de: push ebp
        R.eax = (((R.esp + 0x660) | 0)) | 0; // 8281df: lea eax, [esp + 0x660]
        R.push((R.edx >>> 0)); // 8281e6: push edx
        R.push((R.eax >>> 0)); // 8281e7: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 8281e8: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 8281ed: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8281f0: test eax, eax
        if (R.zf) { pc = 0x82825c; continue; } // 8281f2: je 0x82825c
        pc = 0x8281f4; continue;
      case 0x8281f4:
        R.ecx = (((R.esp + 0x830) | 0)) | 0; // 8281f4: lea ecx, [esp + 0x830]
        R.push((R.ecx >>> 0)); // 8281fb: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 8281fc: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828201: add esp, 4
        pc = 0x828204; continue;
      case 0x828204:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 828204: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 828207: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x308) | 0) >>> 0)) & 0xff) << 0)) | 0; // 82820a: mov al, byte ptr [esp + edx + 0x308]
        R.esi = (((R.esp + R.edx + 0x308) | 0)) | 0; // 828211: lea esi, [esp + edx + 0x308]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 828218: test al, al
        if (!R.zf) { pc = 0x8281a8; continue; } // 82821a: jne 0x8281a8
        pc = 0x82821c; continue;
      case 0x82821c:
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82821c: lea eax, [esp + 0x12c]
        R.push(0x987df4); // 828223: push 0x987df4
        R.push((R.eax >>> 0)); // 828228: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 828229: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 82822e: add esp, 8
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 828231: lea ecx, [esp + 0x2c]
        R.push(0x987dc4); // 828235: push 0x987dc4
        R.push((R.ecx >>> 0)); // 82823a: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 82823b: call 0x66f4e0
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 828240: lea edx, [esp + 0x34]
        R.push(0x1); // 828244: push 1
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 828246: lea eax, [esp + 0x138]
        R.push((R.edx >>> 0)); // 82824d: push edx
        R.push((R.eax >>> 0)); // 82824e: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 82824f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 828254: add esp, 0x14
        pc = 0x828179; continue; // 828257: jmp 0x828179
      case 0x82825c:
        R.sub(R.m.u32(((0xae23a8) | 0) >>> 0), (R.ebp >>> 0), 32); // 82825c: cmp dword ptr [0xae23a8], ebp
        if (!R.zf) { pc = 0x8282f1; continue; } // 828262: jne 0x8282f1
        pc = 0x828268; continue;
      case 0x828268:
        R.push(0xad9c64); // 828268: push 0xad9c64
        R.push(0x9b5348); // 82826d: push 0x9b5348
        R.call(0x90bde0, { n: 0, thisEcx: false, calleeClean: false }); // 828272: call 0x90bde0
        R.edi = ((R.eax >>> 0)) | 0; // 828277: mov edi, eax
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 828279: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 82827c: xor eax, eax
        R.edx = (((R.esp + 0x94c) | 0)) | 0; // 82827e: lea edx, [esp + 0x94c]
        R.str('repne scasb'); // 828285: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 828287: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 828289: sub edi, ecx
        R.push(0x1); // 82828b: push 1
        R.eax = ((R.ecx >>> 0)) | 0; // 82828d: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 82828f: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 828291: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 828293: shr ecx, 2
        R.str('rep movsd'); // 828296: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 828298: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 82829a: and ecx, 3
        R.str('rep movsb'); // 82829d: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (((R.esp + 0x950) | 0)) | 0; // 82829f: lea ecx, [esp + 0x950]
        R.push((R.ecx >>> 0)); // 8282a6: push ecx
        R.call(0x524d50, { n: 4, thisEcx: false, calleeClean: false }); // 8282a7: call 0x524d50
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8282ac: add esp, 0x10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8282af: test eax, eax
        if (!R.zf) { pc = 0x8282e6; continue; } // 8282b1: jne 0x8282e6
        pc = 0x8282b3; continue;
      case 0x8282b3:
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 8282b3: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 8282ba: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 8282be: push edx
        R.push((R.eax >>> 0)); // 8282bf: push eax
        R.push((R.ebp >>> 0)); // 8282c0: push ebp
        R.push((R.ebp >>> 0)); // 8282c1: push ebp
        R.push(0xa801dc); // 8282c2: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8282c7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8282cc: add esp, 0x14
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 8282cf: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 8282d6: lea edx, [esp + 0x2c]
        R.push(0x1e3d); // 8282da: push 0x1e3d
        R.push((R.ecx >>> 0)); // 8282df: push ecx
        R.push((R.edx >>> 0)); // 8282e0: push edx
        pc = 0x82a921; continue; // 8282e1: jmp 0x82a921
      case 0x8282e6:
        R.ecx = (R.m.u32(((0xae3138) | 0) >>> 0)) | 0; // 8282e6: mov ecx, dword ptr [0xae3138]
        R.call(0x5d8480, { n: 0, thisEcx: true, calleeClean: false }); // 8282ec: call 0x5d8480
        pc = 0x8282f1; continue;
      case 0x8282f1:
        R.call(0x541e60, { n: 0, thisEcx: false, calleeClean: false }); // 8282f1: call 0x541e60
        R.push(0x9899d4); // 8282f6: push 0x9899d4
        R.push(0xae2c98); // 8282fb: push 0xae2c98
        R.call(0x945a60, { n: 2, thisEcx: false, calleeClean: false }); // 828300: call 0x945a60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 828305: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 828308: test eax, eax
        if (R.zf) { pc = 0x828311; continue; } // 82830a: je 0x828311
        pc = 0x82830c; continue;
      case 0x82830c:
        R.call(0x41bc20, { n: 0, thisEcx: false, calleeClean: false }); // 82830c: call 0x41bc20
        pc = 0x828311; continue;
      case 0x828311:
        R.push(0xa813d4); // 828311: push 0xa813d4
        R.push(0xae2c98); // 828316: push 0xae2c98
        R.call(0x945a60, { n: 2, thisEcx: false, calleeClean: false }); // 82831b: call 0x945a60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 828320: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 828323: test eax, eax
        if (R.zf) { pc = 0x82832c; continue; } // 828325: je 0x82832c
        pc = 0x828327; continue;
      case 0x828327:
        R.call(0x5f2840, { n: 0, thisEcx: false, calleeClean: false }); // 828327: call 0x5f2840
        pc = 0x82832c; continue;
      case 0x82832c:
        R.push(0xa813c4); // 82832c: push 0xa813c4
        R.push(0xae2c98); // 828331: push 0xae2c98
        R.call(0x945a60, { n: 2, thisEcx: false, calleeClean: false }); // 828336: call 0x945a60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 82833b: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 82833e: test eax, eax
        if (R.zf) { pc = 0x828351; continue; } // 828340: je 0x828351
        pc = 0x828342; continue;
      case 0x828342:
        R.push(0x1); // 828342: push 1
        R.push(0x203b); // 828344: push 0x203b
        R.call(0x7a30c0, { n: 2, thisEcx: false, calleeClean: false }); // 828349: call 0x7a30c0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 82834e: add esp, 8
        pc = 0x828351; continue;
      case 0x828351:
        R.push(0xa813b4); // 828351: push 0xa813b4
        R.push(0xae2c98); // 828356: push 0xae2c98
        R.call(0x945a60, { n: 2, thisEcx: false, calleeClean: false }); // 82835b: call 0x945a60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 828360: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 828363: test eax, eax
        if (R.zf) { pc = 0x82836c; continue; } // 828365: je 0x82836c
        pc = 0x828367; continue;
      case 0x828367:
        R.call(0x905d40, { n: 0, thisEcx: false, calleeClean: false }); // 828367: call 0x905d40
        pc = 0x82836c; continue;
      case 0x82836c:
        R.call(0x539750, { n: 0, thisEcx: false, calleeClean: false }); // 82836c: call 0x539750
        R.call(0x539ae0, { n: 0, thisEcx: false, calleeClean: false }); // 828371: call 0x539ae0
        R.eax = (R.m.u32(((0xae3138) | 0) >>> 0)) | 0; // 828376: mov eax, dword ptr [0xae3138]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 82837b: mov eax, dword ptr [eax + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 82837e: and al, 7
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 828380: movsx ecx, al
        R.push((R.ecx >>> 0)); // 828383: push ecx
        R.m.w8(((0xdd7114) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 828384: mov byte ptr [0xdd7114], al
        R.call(0x524d70, { n: 0, thisEcx: false, calleeClean: false }); // 828389: call 0x524d70
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((0xdd7114) | 0) >>> 0)) & 0xff) << 0)) | 0; // 82838e: mov dl, byte ptr [0xdd7114]
        R.push((R.edx >>> 0)); // 828394: push edx
        R.call(0x5267c0, { n: 2, thisEcx: false, calleeClean: false }); // 828395: call 0x5267c0
        R.eax = (R.m.u32(((0x9cf31c) | 0) >>> 0)) | 0; // 82839a: mov eax, dword ptr [0x9cf31c]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 82839f: mov edx, dword ptr [0xae23a8]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8283a5: add esp, 8
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8283a8: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8283ab: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8283ae: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8283b0: mov al, byte ptr [edx + ecx*2 + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8283b7: test al, al
        if (R.zf) { pc = 0x8283d9; continue; } // 8283b9: je 0x8283d9
        pc = 0x8283bb; continue;
      case 0x8283bb:
        R.eax = (R.m.u32(((0x9cf86c) | 0) >>> 0)) | 0; // 8283bb: mov eax, dword ptr [0x9cf86c]
        R.push(0xe); // 8283c0: push 0xe
        R.push((R.eax >>> 0)); // 8283c2: push eax
        R.call(0x839920, { n: 0, thisEcx: false, calleeClean: false }); // 8283c3: call 0x839920
        R.ecx = (R.m.u32(((0x9cf870) | 0) >>> 0)) | 0; // 8283c8: mov ecx, dword ptr [0x9cf870]
        R.push(0xe); // 8283ce: push 0xe
        R.push((R.ecx >>> 0)); // 8283d0: push ecx
        R.call(0x839920, { n: 4, thisEcx: false, calleeClean: false }); // 8283d1: call 0x839920
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8283d6: add esp, 0x10
        pc = 0x8283d9; continue;
      case 0x8283d9:
        R.call(0x544970, { n: 0, thisEcx: false, calleeClean: false }); // 8283d9: call 0x544970
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 8283de: mov edx, dword ptr [0xae235c]
        R.eax = (((R.edx * 4) | 0)) | 0; // 8283e4: lea eax, [edx*4]
        R.push((R.eax >>> 0)); // 8283eb: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 8283ec: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8283f1: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8283f4: cmp eax, ebp
        R.m.w32(((0xae2d1c) | 0) >>> 0, (R.eax >>> 0)); // 8283f6: mov dword ptr [0xae2d1c], eax
        if (!R.zf) { pc = 0x82846a; continue; } // 8283fb: jne 0x82846a
        pc = 0x8283fd; continue;
      case 0x8283fd:
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 8283fd: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 828404: lea edx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 828408: push ecx
        R.push((R.edx >>> 0)); // 828409: push edx
        R.push((R.ebp >>> 0)); // 82840a: push ebp
        R.push((R.ebp >>> 0)); // 82840b: push ebp
        R.push(0xa801dc); // 82840c: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 828411: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 828416: add esp, 0x14
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 828419: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 828420: lea ecx, [esp + 0x2c]
        R.push(0x1ea0); // 828424: push 0x1ea0
        R.push((R.eax >>> 0)); // 828429: push eax
        R.push((R.ecx >>> 0)); // 82842a: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 82842b: call 0x90d130
        R.push((R.eax >>> 0)); // 828430: push eax
        R.push(0x9870e8); // 828431: push 0x9870e8
        R.push(0xae24d0); // 828436: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 82843b: call 0x944c9f
        R.push((R.ebp >>> 0)); // 828440: push ebp
        R.push(0xae24d0); // 828441: push 0xae24d0
        R.push(0x9870e0); // 828446: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 82844b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 828450: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 828453: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 828459: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 82845e: call 0x5a8f60
        R.push(0xffffffff); // 828463: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 828465: call 0x945934
        pc = 0x82846a; continue;
      case 0x82846a:
        R.push(0x1); // 82846a: push 1
        R.call(0x53db40, { n: 1, thisEcx: false, calleeClean: false }); // 82846c: call 0x53db40
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828471: add esp, 4
        R.call(0x830520, { n: 0, thisEcx: false, calleeClean: false }); // 828474: call 0x830520
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 828479: lea edx, [esp + 0x1c]
        R.push(0x4); // 82847d: push 4
        R.push((R.edx >>> 0)); // 82847f: push edx
        R.ecx = (0xdd6ec8) | 0; // 828480: mov ecx, 0xdd6ec8
        R.call(0x54cab0, { n: 2, thisEcx: true, calleeClean: true }); // 828485: call 0x54cab0
        R.push((R.eax >>> 0)); // 82848a: push eax
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 82848b: lea eax, [esp + 0x28]
        R.push((R.eax >>> 0)); // 82848f: push eax
        R.ecx = (0xdd6ec8) | 0; // 828490: mov ecx, 0xdd6ec8
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 828495: call 0x417c10
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 82849a: mov eax, dword ptr [0xae2364]
        R.m.w32(((0xae2d10) | 0) >>> 0, (R.eax >>> 0)); // 82849f: mov dword ptr [0xae2d10], eax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8284a4: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8284a7: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8284aa: sub ecx, eax
        R.push((R.ecx >>> 0)); // 8284ac: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 8284ad: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8284b2: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8284b5: cmp eax, ebp
        R.m.w32(((0xae2d0c) | 0) >>> 0, (R.eax >>> 0)); // 8284b7: mov dword ptr [0xae2d0c], eax
        if (!R.zf) { pc = 0x82852b; continue; } // 8284bc: jne 0x82852b
        pc = 0x8284be; continue;
      case 0x8284be:
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 8284be: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 8284c5: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 8284c9: push edx
        R.push((R.eax >>> 0)); // 8284ca: push eax
        R.push((R.ebp >>> 0)); // 8284cb: push ebp
        R.push((R.ebp >>> 0)); // 8284cc: push ebp
        R.push(0xa801dc); // 8284cd: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8284d2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8284d7: add esp, 0x14
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 8284da: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 8284e1: lea edx, [esp + 0x2c]
        R.push(0x1eaf); // 8284e5: push 0x1eaf
        R.push((R.ecx >>> 0)); // 8284ea: push ecx
        R.push((R.edx >>> 0)); // 8284eb: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8284ec: call 0x90d130
        R.push((R.eax >>> 0)); // 8284f1: push eax
        R.push(0x9870e8); // 8284f2: push 0x9870e8
        R.push(0xae24d0); // 8284f7: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8284fc: call 0x944c9f
        R.push((R.ebp >>> 0)); // 828501: push ebp
        R.push(0xae24d0); // 828502: push 0xae24d0
        R.push(0x9870e0); // 828507: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 82850c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 828511: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 828514: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 82851a: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 82851f: call 0x5a8f60
        R.push(0xffffffff); // 828524: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 828526: call 0x945934
        pc = 0x82852b; continue;
      case 0x82852b:
        R.edi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 82852b: mov edi, dword ptr [0xae23bc]
        R.esi = ((R.eax >>> 0)) | 0; // 828531: mov esi, eax
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 828533: mov eax, dword ptr [0xae2364]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 828538: mov dword ptr [esp + 0x14], ebp
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 82853c: cmp eax, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 82853e: mov dword ptr [esp + 0x10], edi
        if (R.cLE) { pc = 0x828759; continue; } // 828542: jle 0x828759
        pc = 0x828548; continue;
      case 0x828548:
        R.edi = (R.add((R.edi >>> 0), 0x2b, 32)) | 0; // 828548: add edi, 0x2b
        pc = 0x82854b; continue;
      case 0x82854b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 82854b: mov al, byte ptr [esi + 0xb]
        R.m.w32(((R.esi) | 0) >>> 0, 0xffffffff); // 82854e: mov dword ptr [esi], 0xffffffff
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8)) & 0xff) << 0)) | 0; // 828554: and al, 0x80
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0xffffffff); // 828556: mov dword ptr [esi + 4], 0xffffffff
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x0); // 82855d: mov byte ptr [esi + 8], 0
        R.m.w8(((R.esi + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 828561: mov byte ptr [esi + 0xb], al
        R.ecx = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 828564: mov ecx, dword ptr [0xdd6ec8]
        R.eax = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 82856a: mov eax, dword ptr [0xdd6ecc]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 82856f: mov dword ptr [esp + 0x24], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 828573: mov dx, word ptr [esp + 0x26]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 828578: mov dword ptr [esp + 0x28], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x15) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 82857c: mov ax, word ptr [edi + 0x15]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 828580: cmp dx, ax
        if (R.cf) { pc = 0x828594; continue; } // 828583: jb 0x828594
        pc = 0x828585; continue;
      case 0x828585:
        if (!R.cBE) { pc = 0x8285a9; continue; } // 828585: ja 0x8285a9
        pc = 0x828587; continue;
      case 0x828587:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 828587: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x13) | 0) >>> 0), 16); // 828589: cmp cx, word ptr [edi + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 82858d: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 828590: test eax, eax
        if (R.zf) { pc = 0x8285a9; continue; } // 828592: je 0x8285a9
        pc = 0x828594; continue;
      case 0x828594:
        R.ecx = (((R.esp + 0x300) | 0)) | 0; // 828594: lea ecx, [esp + 0x300]
        R.push(0xdd6ec8); // 82859b: push 0xdd6ec8
        R.push((R.ecx >>> 0)); // 8285a0: push ecx
        R.ecx = (((R.edi + 0x13) | 0)) | 0; // 8285a1: lea ecx, [edi + 0x13]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8285a4: call 0x417c10
        pc = 0x8285a9; continue;
      case 0x8285a9:
        R.edx = (R.m.u32(((R.edi + 0x17) | 0) >>> 0)) | 0; // 8285a9: mov edx, dword ptr [edi + 0x17]
        R.eax = (R.m.u32(((R.edi + 0x13) | 0) >>> 0)) | 0; // 8285ac: mov eax, dword ptr [edi + 0x13]
        R.push((R.edx >>> 0)); // 8285af: push edx
        R.push((R.eax >>> 0)); // 8285b0: push eax
        R.ecx = (0xae2c90) | 0; // 8285b1: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 8285b6: call 0x54cdb0
        R.ebp = ((R.eax >>> 0)) | 0; // 8285bb: mov ebp, eax
        R.eax = (R.m.u32(((R.edi + 0x36) | 0) >>> 0)) | 0; // 8285bd: mov eax, dword ptr [edi + 0x36]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8285c0: test eax, eax
        if (R.zf) { pc = 0x8286aa; continue; } // 8285c2: je 0x8286aa
        pc = 0x8285c8; continue;
      case 0x8285c8:
        R.eax = (R.m.u32(((R.edi + 0xe) | 0) >>> 0)) | 0; // 8285c8: mov eax, dword ptr [edi + 0xe]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8285cb: test eax, eax
        if (R.zf) { pc = 0x8286aa; continue; } // 8285cd: je 0x8286aa
        pc = 0x8285d3; continue;
      case 0x8285d3:
        R.eax = (((R.m.u8(((R.edi + 0x2b) | 0) >>> 0)) << 24 >> 24)) | 0; // 8285d3: movsx eax, byte ptr [edi + 0x2b]
        R.edx = (0x19f) | 0; // 8285d7: mov edx, 0x19f
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8285dc: mov dword ptr [esp + 0x18], eax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8285e0: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 8285e3: shl ecx, 1
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8285e5: sub edx, ecx
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 8285e7: cmp ebp, edx
        if (!R.cL) { pc = 0x8286aa; continue; } // 8285e9: jge 0x8286aa
        pc = 0x8285ef; continue;
      case 0x8285ef:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8285ef: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.5; // 8285f3: fmul qword ptr [0x968968]
        R.ftol(); // 8285f9: call 0x945640
        R.sub((R.ebp >>> 0), 0xd7, 32); // 8285fe: cmp ebp, 0xd7
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 828604: mov bl, al
        if (!R.cL) { pc = 0x828618; continue; } // 828606: jge 0x828618
        pc = 0x828608; continue;
      case 0x828608:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 828608: movsx eax, bl
        R.push((R.eax >>> 0)); // 82860b: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 82860c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828611: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1a) & 0xff) << 0)) | 0; // 828614: mov cl, 0x1a
        pc = 0x828626; continue; // 828616: jmp 0x828626
      case 0x828618:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 828618: movsx edx, bl
        R.push((R.edx >>> 0)); // 82861b: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 82861c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828621: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((0x15) & 0xff) << 0)) | 0; // 828624: mov cl, 0x15
        pc = 0x828626; continue;
      case 0x828626:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 828626: sub cl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 828628: sub cl, al
        R.m.w8(((R.esi + 0xa) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 82862a: mov byte ptr [esi + 0xa], cl
        R.eax = (R.m.u32(((R.edi + -0x11) | 0) >>> 0)) | 0; // 82862d: mov eax, dword ptr [edi - 0x11]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 828630: test eax, eax
        if (!R.zf) { pc = 0x82864c; continue; } // 828632: jne 0x82864c
        pc = 0x828634; continue;
      case 0x828634:
        R.eax = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 828634: mov eax, dword ptr [0x9cf2e4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 828639: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 82863c: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 82863f: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 828641: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 828646: lea ecx, [eax + edx*2]
        R.m.w32(((R.edi + -0x11) | 0) >>> 0, (R.ecx >>> 0)); // 828649: mov dword ptr [edi - 0x11], ecx
        pc = 0x82864c; continue;
      case 0x82864c:
        R.sub((R.ebp >>> 0), 0x113, 32); // 82864c: cmp ebp, 0x113
        if (!R.cL) { pc = 0x82867f; continue; } // 828652: jge 0x82867f
        pc = 0x828654; continue;
      case 0x828654:
        R.edx = (R.m.u32(((R.edi + -0x11) | 0) >>> 0)) | 0; // 828654: mov edx, dword ptr [edi - 0x11]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 828657: mov eax, dword ptr [esp + 0x10]
        R.push(0x1); // 82865b: push 1
        R.push((R.edx >>> 0)); // 82865d: push edx
        R.push((R.eax >>> 0)); // 82865e: push eax
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 82865f: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 828664: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 828667: test eax, eax
        if (R.zf) { pc = 0x82867f; continue; } // 828669: je 0x82867f
        pc = 0x82866b; continue;
      case 0x82866b:
        R.push(0x5); // 82866b: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 82866d: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 828672: mov cl, byte ptr [esi + 0xa]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 828675: add al, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828677: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 82867a: add cl, al
        R.m.w8(((R.esi + 0xa) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 82867c: mov byte ptr [esi + 0xa], cl
        pc = 0x82867f; continue;
      case 0x82867f:
        R.ecx = (R.m.u32(((R.edi + 0x36) | 0) >>> 0)) | 0; // 82867f: mov ecx, dword ptr [edi + 0x36]
        R.edx = (((R.m.u16(((R.ecx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 828682: movsx edx, word ptr [ecx + 5]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 828686: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 82868a: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.15; // 82868e: fmul qword ptr [0x968f20]
        R.ftol(); // 828694: call 0x945640
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 828699: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 82869b: mov cl, byte ptr [esi + 0xa]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 82869e: movsx edx, al
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8286a1: cmp ecx, edx
        if (R.cLE) { pc = 0x8286ae; continue; } // 8286a3: jle 0x8286ae
        pc = 0x8286a5; continue;
      case 0x8286a5:
        R.m.w8(((R.esi + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8286a5: mov byte ptr [esi + 0xa], al
        pc = 0x8286ae; continue; // 8286a8: jmp 0x8286ae
      case 0x8286aa:
        R.m.w8(((R.esi + 0xa) | 0) >>> 0, 0x0); // 8286aa: mov byte ptr [esi + 0xa], 0
        pc = 0x8286ae; continue;
      case 0x8286ae:
        R.ecx = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 8286ae: mov ecx, dword ptr [0xdd6ec8]
        R.eax = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 8286b4: mov eax, dword ptr [0xdd6ecc]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 8286b9: mov dword ptr [esp + 0x1c], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8286bd: mov dx, word ptr [esp + 0x1e]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 8286c2: mov dword ptr [esp + 0x20], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8286c6: mov ax, word ptr [edi]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 8286c9: cmp dx, ax
        if (R.cf) { pc = 0x8286dd; continue; } // 8286cc: jb 0x8286dd
        pc = 0x8286ce; continue;
      case 0x8286ce:
        if (!R.cBE) { pc = 0x8286f2; continue; } // 8286ce: ja 0x8286f2
        pc = 0x8286d0; continue;
      case 0x8286d0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8286d0: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edi + -0x2) | 0) >>> 0), 16); // 8286d2: cmp cx, word ptr [edi - 2]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 8286d6: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8286d9: test eax, eax
        if (R.zf) { pc = 0x8286f2; continue; } // 8286db: je 0x8286f2
        pc = 0x8286dd; continue;
      case 0x8286dd:
        R.ecx = (((R.esp + 0x2f8) | 0)) | 0; // 8286dd: lea ecx, [esp + 0x2f8]
        R.push(0xdd6ec8); // 8286e4: push 0xdd6ec8
        R.push((R.ecx >>> 0)); // 8286e9: push ecx
        R.ecx = (((R.edi + -0x2) | 0)) | 0; // 8286ea: lea ecx, [edi - 2]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8286ed: call 0x417c10
        pc = 0x8286f2; continue;
      case 0x8286f2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8286f2: mov al, byte ptr [esi + 0xc]
        R.m.w8(((R.esi + 0xd) | 0) >>> 0, 0x0); // 8286f5: mov byte ptr [esi + 0xd], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfd, 8)) & 0xff) << 0)) | 0; // 8286f9: and al, 0xfd
        R.ecx = (0x5) | 0; // 8286fb: mov ecx, 5
        R.m.w8(((R.esi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 828700: mov byte ptr [esi + 0xc], al
        R.eax = (((R.esi + 0x12) | 0)) | 0; // 828703: lea eax, [esi + 0x12]
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 828706: or edx, 0xffffffff
        pc = 0x828709; continue;
      case 0x828709:
        R.m.w32(((R.eax + -0x4) | 0) >>> 0, (R.edx >>> 0)); // 828709: mov dword ptr [eax - 4], edx
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 82870c: mov byte ptr [eax], 0
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 82870f: add eax, 5
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 828712: dec ecx
        if (!R.zf) { pc = 0x828709; continue; } // 828713: jne 0x828709
        pc = 0x828715; continue;
      case 0x828715:
        R.eax = (((R.esi + 0x2b) | 0)) | 0; // 828715: lea eax, [esi + 0x2b]
        R.ecx = (0x2) | 0; // 828718: mov ecx, 2
        pc = 0x82871d; continue;
      case 0x82871d:
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 82871d: mov dword ptr [eax + 8], edx
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 828720: mov dword ptr [eax], edx
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 828722: mov dword ptr [eax + 4], edx
        R.m.w32(((R.eax + -0x4) | 0) >>> 0, (R.edx >>> 0)); // 828725: mov dword ptr [eax - 4], edx
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 828728: mov dword ptr [eax + 0xc], edx
        R.eax = (R.add((R.eax >>> 0), 0x14, 32)) | 0; // 82872b: add eax, 0x14
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 82872e: dec ecx
        if (!R.zf) { pc = 0x82871d; continue; } // 82872f: jne 0x82871d
        pc = 0x828731; continue;
      case 0x828731:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 828731: mov eax, dword ptr [esp + 0x14]
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 828735: mov ebp, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 828739: mov ecx, dword ptr [0xae2364]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 82873f: inc eax
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 828740: add ebp, 0x6e
        R.edi = (R.add((R.edi >>> 0), 0x6e, 32)) | 0; // 828743: add edi, 0x6e
        R.esi = (R.add((R.esi >>> 0), 0x4f, 32)) | 0; // 828746: add esi, 0x4f
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 828749: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 82874b: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 82874f: mov dword ptr [esp + 0x10], ebp
        if (R.cL) { pc = 0x82854b; continue; } // 828753: jl 0x82854b
        pc = 0x828759; continue;
      case 0x828759:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 828759: mov eax, dword ptr [0xae235c]
        R.m.w32(((0xae2d18) | 0) >>> 0, (R.eax >>> 0)); // 82875e: mov dword ptr [0xae2d18], eax
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 828763: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 828766: shl edx, 1
        R.push((R.edx >>> 0)); // 828768: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 828769: call 0x944e46
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 82876e: xor ebp, ebp
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828770: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828773: cmp eax, ebp
        R.m.w32(((0xae2d14) | 0) >>> 0, (R.eax >>> 0)); // 828775: mov dword ptr [0xae2d14], eax
        if (!R.zf) { pc = 0x8287e9; continue; } // 82877a: jne 0x8287e9
        pc = 0x82877c; continue;
      case 0x82877c:
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82877c: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 828783: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 828787: push eax
        R.push((R.ecx >>> 0)); // 828788: push ecx
        R.push((R.ebp >>> 0)); // 828789: push ebp
        R.push((R.ebp >>> 0)); // 82878a: push ebp
        R.push(0xa801dc); // 82878b: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 828790: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 828795: add esp, 0x14
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 828798: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82879f: lea eax, [esp + 0x2c]
        R.push(0x1f0c); // 8287a3: push 0x1f0c
        R.push((R.edx >>> 0)); // 8287a8: push edx
        R.push((R.eax >>> 0)); // 8287a9: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8287aa: call 0x90d130
        R.push((R.eax >>> 0)); // 8287af: push eax
        R.push(0x9870e8); // 8287b0: push 0x9870e8
        R.push(0xae24d0); // 8287b5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8287ba: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8287bf: push ebp
        R.push(0xae24d0); // 8287c0: push 0xae24d0
        R.push(0x9870e0); // 8287c5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8287ca: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8287cf: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 8287d2: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 8287d8: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 8287dd: call 0x5a8f60
        R.push(0xffffffff); // 8287e2: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 8287e4: call 0x945934
        pc = 0x8287e9; continue;
      case 0x8287e9:
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 8287e9: mov edx, dword ptr [0xae235c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8287ef: xor ecx, ecx
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 8287f1: cmp edx, ebp
        if (R.cLE) { pc = 0x828812; continue; } // 8287f3: jle 0x828812
        pc = 0x8287f5; continue;
      case 0x8287f5:
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 8287f5: or esi, 0xffffffff
        pc = 0x8287f8; continue;
      case 0x8287f8:
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 8287f8: mov dword ptr [eax], esi
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x0); // 8287fa: mov byte ptr [eax + 4], 0
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0x0); // 8287fe: mov byte ptr [eax + 5], 0
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 828802: mov edx, dword ptr [0xae235c]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 828808: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 828809: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 82880c: cmp ecx, edx
        if (R.cL) { pc = 0x8287f8; continue; } // 82880e: jl 0x8287f8
        pc = 0x828810; continue;
      case 0x828810:
        pc = 0x828815; continue; // 828810: jmp 0x828815
      case 0x828812:
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 828812: or esi, 0xffffffff
        pc = 0x828815; continue;
      case 0x828815:
        R.ecx = (((R.esp + 0x22c) | 0)) | 0; // 828815: lea ecx, [esp + 0x22c]
        R.push((R.ecx >>> 0)); // 82881c: push ecx
        R.call(0x946ebb, { n: 1, thisEcx: false, calleeClean: false }); // 82881d: call 0x946ebb
        R.m.w32(((0xdd7144) | 0) >>> 0, (R.eax >>> 0)); // 828822: mov dword ptr [0xdd7144], eax
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 828827: mov eax, dword ptr [0xae235c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 82882c: add esp, 4
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 82882f: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828831: cmp eax, ebp
        R.m.w32(((0xdd7140) | 0) >>> 0, (R.ebp >>> 0)); // 828833: mov dword ptr [0xdd7140], ebp
        if (R.cLE) { pc = 0x82888f; continue; } // 828839: jle 0x82888f
        pc = 0x82883b; continue;
      case 0x82883b:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 82883b: mov edx, dword ptr [0xae23b4]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 828841: xor esi, esi
        pc = 0x828843; continue;
      case 0x828843:
        R.m.w32(((R.esi + R.edx + 0x1db) | 0) >>> 0, 0xffffffff); // 828843: mov dword ptr [esi + edx + 0x1db], 0xffffffff
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 82884e: mov edx, dword ptr [0xae23b4]
        R.ecx = ((R.esi >>> 0)) | 0; // 828854: mov ecx, esi
        R.edi = (0x32) | 0; // 828856: mov edi, 0x32
        pc = 0x82885b; continue;
      case 0x82885b:
        R.eax = (R.m.u32(((R.ecx + R.edx + 0xd7) | 0) >>> 0)) | 0; // 82885b: mov eax, dword ptr [ecx + edx + 0xd7]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828862: cmp eax, ebp
        if (R.zf) { pc = 0x828876; continue; } // 828864: je 0x828876
        pc = 0x828866; continue;
      case 0x828866:
        R.sub(R.m.u32(((R.eax + 0x39) | 0) >>> 0), (R.ebp >>> 0), 32); // 828866: cmp dword ptr [eax + 0x39], ebp
        if (!R.zf) { pc = 0x828876; continue; } // 828869: jne 0x828876
        pc = 0x82886b; continue;
      case 0x82886b:
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 82886b: add edx, esi
        R.m.w32(((R.eax + 0x39) | 0) >>> 0, (R.edx >>> 0)); // 82886d: mov dword ptr [eax + 0x39], edx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 828870: mov edx, dword ptr [0xae23b4]
        pc = 0x828876; continue;
      case 0x828876:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 828876: add ecx, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 828879: dec edi
        if (!R.zf) { pc = 0x82885b; continue; } // 82887a: jne 0x82885b
        pc = 0x82887c; continue;
      case 0x82887c:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 82887c: mov eax, dword ptr [0xae235c]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 828881: inc ebx
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 828882: add esi, 0x245
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 828888: cmp ebx, eax
        if (R.cL) { pc = 0x828843; continue; } // 82888a: jl 0x828843
        pc = 0x82888c; continue;
      case 0x82888c:
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 82888c: or esi, 0xffffffff
        pc = 0x82888f; continue;
      case 0x82888f:
        R.push(0xae2c90); // 82888f: push 0xae2c90
        R.call(0x535a80, { n: 1, thisEcx: false, calleeClean: false }); // 828894: call 0x535a80
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xb74348) | 0) >>> 0)) & 0xff) << 0)) | 0; // 828899: mov al, byte ptr [0xb74348]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 82889e: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8288a1: test al, al
        if (!R.zf) { pc = 0x8288ae; continue; } // 8288a3: jne 0x8288ae
        pc = 0x8288a5; continue;
      case 0x8288a5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9b5981) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8288a5: mov al, byte ptr [0x9b5981]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8288aa: test al, al
        if (!R.zf) { pc = 0x8288b3; continue; } // 8288ac: jne 0x8288b3
        pc = 0x8288ae; continue;
      case 0x8288ae:
        R.call(0x532e00, { n: 0, thisEcx: false, calleeClean: false }); // 8288ae: call 0x532e00
        pc = 0x8288b3; continue;
      case 0x8288b3:
        R.edi = (0x1) | 0; // 8288b3: mov edi, 1
        R.eax = ((R.edi >>> 0)) | 0; // 8288b8: mov eax, edi
        R.ebx = ((R.edi >>> 0)) | 0; // 8288ba: mov ebx, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 8288bc: mov dword ptr [esp + 0x14], eax
        R.sub((R.eax >>> 0), 0x2, 32); // 8288c0: cmp eax, 2
        pc = 0x8288c3; continue;
      case 0x8288c3:
        if (!R.zf) { pc = 0x829fc2; continue; } // 8288c3: jne 0x829fc2
        pc = 0x8288c9; continue;
      case 0x8288c9:
        R.eax = (((R.esp + 0x230) | 0)) | 0; // 8288c9: lea eax, [esp + 0x230]
        R.push(0x9cc2ac); // 8288d0: push 0x9cc2ac
        R.push((R.eax >>> 0)); // 8288d5: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8288d6: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8288db: add esp, 8
        R.ecx = (((R.esp + 0x230) | 0)) | 0; // 8288de: lea ecx, [esp + 0x230]
        R.push((R.esi >>> 0)); // 8288e5: push esi
        R.push((R.ebx >>> 0)); // 8288e6: push ebx
        R.push((R.edi >>> 0)); // 8288e7: push edi
        R.push((R.ecx >>> 0)); // 8288e8: push ecx
        R.ecx = (0xb74450) | 0; // 8288e9: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 8288ee: call 0x802f80
        R.push(0xa813ac); // 8288f3: push 0xa813ac
        R.call(0x90cd50, { n: 0, thisEcx: false, calleeClean: false }); // 8288f8: call 0x90cd50
        R.push((R.ebp >>> 0)); // 8288fd: push ebp
        R.call(0x7a1820, { n: 2, thisEcx: false, calleeClean: false }); // 8288fe: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 828903: add esp, 8
        R.sub((R.eax >>> 0), 0x19, 32); // 828906: cmp eax, 0x19
        if (R.cL) { pc = 0x82a0b5; continue; } // 828909: jl 0x82a0b5
        pc = 0x82890f; continue;
      case 0x82890f:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 82890f: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x828925; continue; } // 828915: je 0x828925
        pc = 0x828917; continue;
      case 0x828917:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 828917: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 82891c: cmp eax, 0x19
        if (R.cL) { pc = 0x82a0c2; continue; } // 82891f: jl 0x82a0c2
        pc = 0x828925; continue;
      case 0x828925:
        R.push((R.esi >>> 0)); // 828925: push esi
        R.push((R.ebx >>> 0)); // 828926: push ebx
        R.edx = (((R.esp + 0x238) | 0)) | 0; // 828927: lea edx, [esp + 0x238]
        R.push(0x2); // 82892e: push 2
        R.push((R.edx >>> 0)); // 828930: push edx
        R.ecx = (0xb74450) | 0; // 828931: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 828936: call 0x802f80
        R.call(0x669140, { n: 0, thisEcx: false, calleeClean: false }); // 82893b: call 0x669140
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 828940: test eax, eax
        if (R.zf) { pc = 0x82a0cf; continue; } // 828942: je 0x82a0cf
        pc = 0x828948; continue;
      case 0x828948:
        R.push((R.ebp >>> 0)); // 828948: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 828949: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 82894e: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 828951: cmp eax, 0x19
        if (R.cL) { pc = 0x82a0b5; continue; } // 828954: jl 0x82a0b5
        pc = 0x82895a; continue;
      case 0x82895a:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 82895a: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x828970; continue; } // 828960: je 0x828970
        pc = 0x828962; continue;
      case 0x828962:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 828962: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 828967: cmp eax, 0x19
        if (R.cL) { pc = 0x82a0c2; continue; } // 82896a: jl 0x82a0c2
        pc = 0x828970; continue;
      case 0x828970:
        R.push((R.esi >>> 0)); // 828970: push esi
        R.push((R.ebx >>> 0)); // 828971: push ebx
        R.eax = (((R.esp + 0x238) | 0)) | 0; // 828972: lea eax, [esp + 0x238]
        R.push(0x3); // 828979: push 3
        R.push((R.eax >>> 0)); // 82897b: push eax
        R.ecx = (0xb74450) | 0; // 82897c: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 828981: call 0x802f80
        R.push(0x609); // 828986: push 0x609
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 82898b: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828990: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 828993: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828997: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.ebp >>> 0)); // 828999: mov dword ptr [esp + 0xb64], ebp
        if (R.zf) { pc = 0x8289ac; continue; } // 8289a0: je 0x8289ac
        pc = 0x8289a2; continue;
      case 0x8289a2:
        R.push((R.ebp >>> 0)); // 8289a2: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 8289a3: mov ecx, eax
        R.call(0x893dc0, { n: 1, thisEcx: true, calleeClean: true }); // 8289a5: call 0x893dc0
        pc = 0x8289ae; continue; // 8289aa: jmp 0x8289ae
      case 0x8289ac:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8289ac: xor eax, eax
        pc = 0x8289ae; continue;
      case 0x8289ae:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8289ae: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.esi >>> 0)); // 8289b0: mov dword ptr [esp + 0xb64], esi
        R.m.w32(((0xde1d08) | 0) >>> 0, (R.eax >>> 0)); // 8289b7: mov dword ptr [0xde1d08], eax
        if (R.zf) { pc = 0x82a102; continue; } // 8289bc: je 0x82a102
        pc = 0x8289c2; continue;
      case 0x8289c2:
        R.push((R.ebp >>> 0)); // 8289c2: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 8289c3: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8289c8: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 8289cb: cmp eax, 0x19
        if (R.cL) { pc = 0x82a0b5; continue; } // 8289ce: jl 0x82a0b5
        pc = 0x8289d4; continue;
      case 0x8289d4:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 8289d4: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x8289ea; continue; } // 8289da: je 0x8289ea
        pc = 0x8289dc; continue;
      case 0x8289dc:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 8289dc: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 8289e1: cmp eax, 0x19
        if (R.cL) { pc = 0x82a0c2; continue; } // 8289e4: jl 0x82a0c2
        pc = 0x8289ea; continue;
      case 0x8289ea:
        R.push((R.esi >>> 0)); // 8289ea: push esi
        R.push((R.ebx >>> 0)); // 8289eb: push ebx
        R.ecx = (((R.esp + 0x238) | 0)) | 0; // 8289ec: lea ecx, [esp + 0x238]
        R.push(0x4); // 8289f3: push 4
        R.push((R.ecx >>> 0)); // 8289f5: push ecx
        R.ecx = (0xb74450) | 0; // 8289f6: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 8289fb: call 0x802f80
        R.push(0x10); // 828a00: push 0x10
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 828a02: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828a07: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 828a0a: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828a0e: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 828a10: mov dword ptr [esp + 0xb64], edi
        if (R.zf) { pc = 0x828a23; continue; } // 828a17: je 0x828a23
        pc = 0x828a19; continue;
      case 0x828a19:
        R.push((R.ebp >>> 0)); // 828a19: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 828a1a: mov ecx, eax
        R.call(0x5fb430, { n: 1, thisEcx: true, calleeClean: true }); // 828a1c: call 0x5fb430
        pc = 0x828a25; continue; // 828a21: jmp 0x828a25
      case 0x828a23:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 828a23: xor eax, eax
        pc = 0x828a25; continue;
      case 0x828a25:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828a25: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.esi >>> 0)); // 828a27: mov dword ptr [esp + 0xb64], esi
        R.m.w32(((0xb63c98) | 0) >>> 0, (R.eax >>> 0)); // 828a2e: mov dword ptr [0xb63c98], eax
        if (R.zf) { pc = 0x82a134; continue; } // 828a33: je 0x82a134
        pc = 0x828a39; continue;
      case 0x828a39:
        R.push((R.ebp >>> 0)); // 828a39: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 828a3a: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828a3f: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 828a42: cmp eax, 0x19
        if (R.cL) { pc = 0x82a0b5; continue; } // 828a45: jl 0x82a0b5
        pc = 0x828a4b; continue;
      case 0x828a4b:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 828a4b: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x828a61; continue; } // 828a51: je 0x828a61
        pc = 0x828a53; continue;
      case 0x828a53:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 828a53: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 828a58: cmp eax, 0x19
        if (R.cL) { pc = 0x82a0c2; continue; } // 828a5b: jl 0x82a0c2
        pc = 0x828a61; continue;
      case 0x828a61:
        R.push((R.esi >>> 0)); // 828a61: push esi
        R.push((R.ebx >>> 0)); // 828a62: push ebx
        R.edx = (((R.esp + 0x238) | 0)) | 0; // 828a63: lea edx, [esp + 0x238]
        R.push(0x5); // 828a6a: push 5
        R.push((R.edx >>> 0)); // 828a6c: push edx
        R.ecx = (0xb74450) | 0; // 828a6d: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 828a72: call 0x802f80
        R.push(0xe8); // 828a77: push 0xe8
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 828a7c: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828a81: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 828a84: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828a88: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x2); // 828a8a: mov dword ptr [esp + 0xb64], 2
        if (R.zf) { pc = 0x828aa1; continue; } // 828a95: je 0x828aa1
        pc = 0x828a97; continue;
      case 0x828a97:
        R.push((R.ebp >>> 0)); // 828a97: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 828a98: mov ecx, eax
        R.call(0x7f6760, { n: 1, thisEcx: true, calleeClean: true }); // 828a9a: call 0x7f6760
        pc = 0x828aa3; continue; // 828a9f: jmp 0x828aa3
      case 0x828aa1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 828aa1: xor eax, eax
        pc = 0x828aa3; continue;
      case 0x828aa3:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828aa3: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.esi >>> 0)); // 828aa5: mov dword ptr [esp + 0xb64], esi
        R.m.w32(((0xb74448) | 0) >>> 0, (R.eax >>> 0)); // 828aac: mov dword ptr [0xb74448], eax
        if (R.zf) { pc = 0x82a167; continue; } // 828ab1: je 0x82a167
        pc = 0x828ab7; continue;
      case 0x828ab7:
        R.push((R.ebp >>> 0)); // 828ab7: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 828ab8: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828abd: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 828ac0: cmp eax, 0x19
        if (R.cL) { pc = 0x82a0b5; continue; } // 828ac3: jl 0x82a0b5
        pc = 0x828ac9; continue;
      case 0x828ac9:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 828ac9: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x828adf; continue; } // 828acf: je 0x828adf
        pc = 0x828ad1; continue;
      case 0x828ad1:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 828ad1: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 828ad6: cmp eax, 0x19
        if (R.cL) { pc = 0x82a0c2; continue; } // 828ad9: jl 0x82a0c2
        pc = 0x828adf; continue;
      case 0x828adf:
        R.push((R.esi >>> 0)); // 828adf: push esi
        R.push((R.ebx >>> 0)); // 828ae0: push ebx
        R.eax = (((R.esp + 0x238) | 0)) | 0; // 828ae1: lea eax, [esp + 0x238]
        R.push(0x6); // 828ae8: push 6
        R.push((R.eax >>> 0)); // 828aea: push eax
        R.ecx = (0xb74450) | 0; // 828aeb: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 828af0: call 0x802f80
        R.push(0x14); // 828af5: push 0x14
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 828af7: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828afc: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 828aff: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828b03: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x3); // 828b05: mov dword ptr [esp + 0xb64], 3
        if (R.zf) { pc = 0x828b1c; continue; } // 828b10: je 0x828b1c
        pc = 0x828b12; continue;
      case 0x828b12:
        R.push((R.ebp >>> 0)); // 828b12: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 828b13: mov ecx, eax
        R.call(0x785b20, { n: 1, thisEcx: true, calleeClean: true }); // 828b15: call 0x785b20
        pc = 0x828b1e; continue; // 828b1a: jmp 0x828b1e
      case 0x828b1c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 828b1c: xor eax, eax
        pc = 0x828b1e; continue;
      case 0x828b1e:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828b1e: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.esi >>> 0)); // 828b20: mov dword ptr [esp + 0xb64], esi
        R.m.w32(((0xb7431c) | 0) >>> 0, (R.eax >>> 0)); // 828b27: mov dword ptr [0xb7431c], eax
        if (R.zf) { pc = 0x82a19a; continue; } // 828b2c: je 0x82a19a
        pc = 0x828b32; continue;
      case 0x828b32:
        R.push((R.ebp >>> 0)); // 828b32: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 828b33: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828b38: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 828b3b: cmp eax, 0x19
        if (R.cL) { pc = 0x82a0b5; continue; } // 828b3e: jl 0x82a0b5
        pc = 0x828b44; continue;
      case 0x828b44:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 828b44: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x828b5a; continue; } // 828b4a: je 0x828b5a
        pc = 0x828b4c; continue;
      case 0x828b4c:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 828b4c: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 828b51: cmp eax, 0x19
        if (R.cL) { pc = 0x82a0c2; continue; } // 828b54: jl 0x82a0c2
        pc = 0x828b5a; continue;
      case 0x828b5a:
        R.push((R.esi >>> 0)); // 828b5a: push esi
        R.push((R.ebx >>> 0)); // 828b5b: push ebx
        R.ecx = (((R.esp + 0x238) | 0)) | 0; // 828b5c: lea ecx, [esp + 0x238]
        R.push(0x7); // 828b63: push 7
        R.push((R.ecx >>> 0)); // 828b65: push ecx
        R.ecx = (0xb74450) | 0; // 828b66: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 828b6b: call 0x802f80
        R.push(0x3507); // 828b70: push 0x3507
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 828b75: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828b7a: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 828b7d: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828b81: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x4); // 828b83: mov dword ptr [esp + 0xb64], 4
        if (R.zf) { pc = 0x828b99; continue; } // 828b8e: je 0x828b99
        pc = 0x828b90; continue;
      case 0x828b90:
        R.ecx = ((R.eax >>> 0)) | 0; // 828b90: mov ecx, eax
        R.call(0x5c1f80, { n: 0, thisEcx: true, calleeClean: false }); // 828b92: call 0x5c1f80
        pc = 0x828b9b; continue; // 828b97: jmp 0x828b9b
      case 0x828b99:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 828b99: xor eax, eax
        pc = 0x828b9b; continue;
      case 0x828b9b:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828b9b: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.esi >>> 0)); // 828b9d: mov dword ptr [esp + 0xb64], esi
        R.m.w32(((0xae2c74) | 0) >>> 0, (R.eax >>> 0)); // 828ba4: mov dword ptr [0xae2c74], eax
        if (R.zf) { pc = 0x82a1cc; continue; } // 828ba9: je 0x82a1cc
        pc = 0x828baf; continue;
      case 0x828baf:
        R.push((R.ebp >>> 0)); // 828baf: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 828bb0: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828bb5: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 828bb8: cmp eax, 0x19
        if (R.cL) { pc = 0x82a0b5; continue; } // 828bbb: jl 0x82a0b5
        pc = 0x828bc1; continue;
      case 0x828bc1:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 828bc1: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x828bd7; continue; } // 828bc7: je 0x828bd7
        pc = 0x828bc9; continue;
      case 0x828bc9:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 828bc9: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 828bce: cmp eax, 0x19
        if (R.cL) { pc = 0x82a0c2; continue; } // 828bd1: jl 0x82a0c2
        pc = 0x828bd7; continue;
      case 0x828bd7:
        R.push((R.esi >>> 0)); // 828bd7: push esi
        R.push((R.ebx >>> 0)); // 828bd8: push ebx
        R.edx = (((R.esp + 0x238) | 0)) | 0; // 828bd9: lea edx, [esp + 0x238]
        R.push(0x8); // 828be0: push 8
        R.push((R.edx >>> 0)); // 828be2: push edx
        R.ecx = (0xb74450) | 0; // 828be3: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 828be8: call 0x802f80
        R.push(0x698); // 828bed: push 0x698
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 828bf2: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828bf7: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 828bfa: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828bfe: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x5); // 828c00: mov dword ptr [esp + 0xb64], 5
        if (R.zf) { pc = 0x828c16; continue; } // 828c0b: je 0x828c16
        pc = 0x828c0d; continue;
      case 0x828c0d:
        R.ecx = ((R.eax >>> 0)) | 0; // 828c0d: mov ecx, eax
        R.call(0x903360, { n: 0, thisEcx: true, calleeClean: false }); // 828c0f: call 0x903360
        pc = 0x828c18; continue; // 828c14: jmp 0x828c18
      case 0x828c16:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 828c16: xor eax, eax
        pc = 0x828c18; continue;
      case 0x828c18:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828c18: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.esi >>> 0)); // 828c1a: mov dword ptr [esp + 0xb64], esi
        R.m.w32(((0xde1f58) | 0) >>> 0, (R.eax >>> 0)); // 828c21: mov dword ptr [0xde1f58], eax
        if (R.zf) { pc = 0x82a1ff; continue; } // 828c26: je 0x82a1ff
        pc = 0x828c2c; continue;
      case 0x828c2c:
        R.push((R.ebp >>> 0)); // 828c2c: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 828c2d: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828c32: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 828c35: cmp eax, 0x19
        if (R.cL) { pc = 0x82a0b5; continue; } // 828c38: jl 0x82a0b5
        pc = 0x828c3e; continue;
      case 0x828c3e:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 828c3e: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x828c54; continue; } // 828c44: je 0x828c54
        pc = 0x828c46; continue;
      case 0x828c46:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 828c46: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 828c4b: cmp eax, 0x19
        if (R.cL) { pc = 0x82a0c2; continue; } // 828c4e: jl 0x82a0c2
        pc = 0x828c54; continue;
      case 0x828c54:
        R.push((R.esi >>> 0)); // 828c54: push esi
        R.push((R.ebx >>> 0)); // 828c55: push ebx
        R.eax = (((R.esp + 0x238) | 0)) | 0; // 828c56: lea eax, [esp + 0x238]
        R.push(0x9); // 828c5d: push 9
        R.push((R.eax >>> 0)); // 828c5f: push eax
        R.ecx = (0xb74450) | 0; // 828c60: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 828c65: call 0x802f80
        R.push(0x75); // 828c6a: push 0x75
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 828c6c: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828c71: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 828c74: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828c78: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x6); // 828c7a: mov dword ptr [esp + 0xb64], 6
        if (R.zf) { pc = 0x828c90; continue; } // 828c85: je 0x828c90
        pc = 0x828c87; continue;
      case 0x828c87:
        R.ecx = ((R.eax >>> 0)) | 0; // 828c87: mov ecx, eax
        R.call(0x4c5fe0, { n: 0, thisEcx: true, calleeClean: false }); // 828c89: call 0x4c5fe0
        pc = 0x828c92; continue; // 828c8e: jmp 0x828c92
      case 0x828c90:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 828c90: xor eax, eax
        pc = 0x828c92; continue;
      case 0x828c92:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828c92: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.esi >>> 0)); // 828c94: mov dword ptr [esp + 0xb64], esi
        R.m.w32(((0xae1000) | 0) >>> 0, (R.eax >>> 0)); // 828c9b: mov dword ptr [0xae1000], eax
        if (R.zf) { pc = 0x82a232; continue; } // 828ca0: je 0x82a232
        pc = 0x828ca6; continue;
      case 0x828ca6:
        R.push((R.ebp >>> 0)); // 828ca6: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 828ca7: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828cac: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 828caf: cmp eax, 0x19
        if (R.cL) { pc = 0x82a0b5; continue; } // 828cb2: jl 0x82a0b5
        pc = 0x828cb8; continue;
      case 0x828cb8:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 828cb8: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x828cce; continue; } // 828cbe: je 0x828cce
        pc = 0x828cc0; continue;
      case 0x828cc0:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 828cc0: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 828cc5: cmp eax, 0x19
        if (R.cL) { pc = 0x82a0c2; continue; } // 828cc8: jl 0x82a0c2
        pc = 0x828cce; continue;
      case 0x828cce:
        R.push((R.esi >>> 0)); // 828cce: push esi
        R.push((R.ebx >>> 0)); // 828ccf: push ebx
        R.ecx = (((R.esp + 0x238) | 0)) | 0; // 828cd0: lea ecx, [esp + 0x238]
        R.push(0xa); // 828cd7: push 0xa
        R.push((R.ecx >>> 0)); // 828cd9: push ecx
        R.ecx = (0xb74450) | 0; // 828cda: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 828cdf: call 0x802f80
        R.push(0x18); // 828ce4: push 0x18
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 828ce6: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828ceb: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 828cee: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828cf2: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x7); // 828cf4: mov dword ptr [esp + 0xb64], 7
        if (R.zf) { pc = 0x828d0b; continue; } // 828cff: je 0x828d0b
        pc = 0x828d01; continue;
      case 0x828d01:
        R.push((R.ebp >>> 0)); // 828d01: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 828d02: mov ecx, eax
        R.call(0x868390, { n: 1, thisEcx: true, calleeClean: true }); // 828d04: call 0x868390
        pc = 0x828d0d; continue; // 828d09: jmp 0x828d0d
      case 0x828d0b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 828d0b: xor eax, eax
        pc = 0x828d0d; continue;
      case 0x828d0d:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828d0d: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.esi >>> 0)); // 828d0f: mov dword ptr [esp + 0xb64], esi
        R.m.w32(((0xdd7f00) | 0) >>> 0, (R.eax >>> 0)); // 828d16: mov dword ptr [0xdd7f00], eax
        if (R.zf) { pc = 0x82a264; continue; } // 828d1b: je 0x82a264
        pc = 0x828d21; continue;
      case 0x828d21:
        R.edx = (R.m.u32(((0xae3138) | 0) >>> 0)) | 0; // 828d21: mov edx, dword ptr [0xae3138]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 828d27: mov eax, dword ptr [edx + 4]
        R.logic(((R.eax >>> 8) & 0xff) & 0x4, 8); // 828d2a: test ah, 4
        if (R.zf) { pc = 0x828d36; continue; } // 828d2d: je 0x828d36
        pc = 0x828d2f; continue;
      case 0x828d2f:
        R.esi = (0x1388) | 0; // 828d2f: mov esi, 0x1388
        pc = 0x828d4b; continue; // 828d34: jmp 0x828d4b
      case 0x828d36:
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 828d36: and eax, 0x800
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 828d3b: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 828d3d: sbb eax, eax
        R.eax = (R.logic((R.eax >>> 0) & 0x2710, 32)) | 0; // 828d3f: and eax, 0x2710
        R.eax = (R.add((R.eax >>> 0), 0x2710, 32)) | 0; // 828d44: add eax, 0x2710
        R.esi = ((R.eax >>> 0)) | 0; // 828d49: mov esi, eax
        pc = 0x828d4b; continue;
      case 0x828d4b:
        R.eax = (((R.esi + R.esi * 8) | 0)) | 0; // 828d4b: lea eax, [esi + esi*8]
        R.eax = (R.shl((R.eax >>> 0), 0x6, 32)) | 0; // 828d4e: shl eax, 6
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 828d51: sub eax, esi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 828d53: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 828d56: shl eax, 1
        R.eax = (R.shr((R.eax >>> 0), 0x14, 32)) | 0; // 828d58: shr eax, 0x14
        R.edi = ((R.eax >>> 0)) | 0; // 828d5b: mov edi, eax
        if (!R.zf) { pc = 0x828d64; continue; } // 828d5d: jne 0x828d64
        pc = 0x828d5f; continue;
      case 0x828d5f:
        R.edi = (0x19) | 0; // 828d5f: mov edi, 0x19
        pc = 0x828d64; continue;
      case 0x828d64:
        R.push((R.ebp >>> 0)); // 828d64: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 828d65: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828d6a: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 828d6d: cmp eax, edi
        if (R.cL) { pc = 0x82813f; continue; } // 828d6f: jl 0x82813f
        pc = 0x828d75; continue;
      case 0x828d75:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 828d75: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x828d8b; continue; } // 828d7b: je 0x828d8b
        pc = 0x828d7d; continue;
      case 0x828d7d:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 828d7d: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 828d82: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 828d85: jl 0x828162
        pc = 0x828d8b; continue;
      case 0x828d8b:
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 828d8b: or edi, 0xffffffff
        R.eax = (((R.esp + 0x230) | 0)) | 0; // 828d8e: lea eax, [esp + 0x230]
        R.push((R.edi >>> 0)); // 828d95: push edi
        R.push((R.ebx >>> 0)); // 828d96: push ebx
        R.push(0xb); // 828d97: push 0xb
        R.push((R.eax >>> 0)); // 828d99: push eax
        R.ecx = (0xb74450) | 0; // 828d9a: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 828d9f: call 0x802f80
        R.push(0x20); // 828da4: push 0x20
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 828da6: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828dab: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 828dae: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828db2: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x8); // 828db4: mov dword ptr [esp + 0xb64], 8
        if (R.zf) { pc = 0x828dcc; continue; } // 828dbf: je 0x828dcc
        pc = 0x828dc1; continue;
      case 0x828dc1:
        R.push((R.esi >>> 0)); // 828dc1: push esi
        R.push((R.ebp >>> 0)); // 828dc2: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 828dc3: mov ecx, eax
        R.call(0x729000, { n: 2, thisEcx: false, calleeClean: true }); // 828dc5: call 0x729000
        pc = 0x828dce; continue; // 828dca: jmp 0x828dce
      case 0x828dcc:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 828dcc: xor eax, eax
        pc = 0x828dce; continue;
      case 0x828dce:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828dce: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 828dd0: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xb6b7c0) | 0) >>> 0, (R.eax >>> 0)); // 828dd7: mov dword ptr [0xb6b7c0], eax
        if (R.zf) { pc = 0x82a297; continue; } // 828ddc: je 0x82a297
        pc = 0x828de2; continue;
      case 0x828de2:
        R.push((R.ebp >>> 0)); // 828de2: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 828de3: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828de8: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 828deb: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 828dee: jl 0x82813f
        pc = 0x828df4; continue;
      case 0x828df4:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 828df4: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x828e0a; continue; } // 828dfa: je 0x828e0a
        pc = 0x828dfc; continue;
      case 0x828dfc:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 828dfc: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 828e01: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 828e04: jl 0x828162
        pc = 0x828e0a; continue;
      case 0x828e0a:
        R.push((R.edi >>> 0)); // 828e0a: push edi
        R.push((R.ebx >>> 0)); // 828e0b: push ebx
        R.ecx = (((R.esp + 0x238) | 0)) | 0; // 828e0c: lea ecx, [esp + 0x238]
        R.push(0xc); // 828e13: push 0xc
        R.push((R.ecx >>> 0)); // 828e15: push ecx
        R.ecx = (0xb74450) | 0; // 828e16: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 828e1b: call 0x802f80
        R.push(0x30); // 828e20: push 0x30
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 828e22: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828e27: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 828e2a: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828e2e: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x9); // 828e30: mov dword ptr [esp + 0xb64], 9
        if (R.zf) { pc = 0x828e47; continue; } // 828e3b: je 0x828e47
        pc = 0x828e3d; continue;
      case 0x828e3d:
        R.push((R.ebp >>> 0)); // 828e3d: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 828e3e: mov ecx, eax
        R.call(0x444520, { n: 1, thisEcx: true, calleeClean: true }); // 828e40: call 0x444520
        pc = 0x828e49; continue; // 828e45: jmp 0x828e49
      case 0x828e47:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 828e47: xor eax, eax
        pc = 0x828e49; continue;
      case 0x828e49:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828e49: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 828e4b: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xad9dac) | 0) >>> 0, (R.eax >>> 0)); // 828e52: mov dword ptr [0xad9dac], eax
        if (R.zf) { pc = 0x82a2ca; continue; } // 828e57: je 0x82a2ca
        pc = 0x828e5d; continue;
      case 0x828e5d:
        R.push((R.ebp >>> 0)); // 828e5d: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 828e5e: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828e63: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 828e66: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 828e69: jl 0x82813f
        pc = 0x828e6f; continue;
      case 0x828e6f:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 828e6f: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x828e85; continue; } // 828e75: je 0x828e85
        pc = 0x828e77; continue;
      case 0x828e77:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 828e77: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 828e7c: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 828e7f: jl 0x828162
        pc = 0x828e85; continue;
      case 0x828e85:
        R.push((R.edi >>> 0)); // 828e85: push edi
        R.push((R.ebx >>> 0)); // 828e86: push ebx
        R.edx = (((R.esp + 0x238) | 0)) | 0; // 828e87: lea edx, [esp + 0x238]
        R.push(0xd); // 828e8e: push 0xd
        R.push((R.edx >>> 0)); // 828e90: push edx
        R.ecx = (0xb74450) | 0; // 828e91: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 828e96: call 0x802f80
        R.push(0x48); // 828e9b: push 0x48
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 828e9d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828ea2: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 828ea5: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828ea9: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0xa); // 828eab: mov dword ptr [esp + 0xb64], 0xa
        if (R.zf) { pc = 0x828ec2; continue; } // 828eb6: je 0x828ec2
        pc = 0x828eb8; continue;
      case 0x828eb8:
        R.push((R.ebp >>> 0)); // 828eb8: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 828eb9: mov ecx, eax
        R.call(0x7bfd50, { n: 1, thisEcx: true, calleeClean: true }); // 828ebb: call 0x7bfd50
        pc = 0x828ec4; continue; // 828ec0: jmp 0x828ec4
      case 0x828ec2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 828ec2: xor eax, eax
        pc = 0x828ec4; continue;
      case 0x828ec4:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828ec4: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 828ec6: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xb74350) | 0) >>> 0, (R.eax >>> 0)); // 828ecd: mov dword ptr [0xb74350], eax
        if (R.zf) { pc = 0x82a2fc; continue; } // 828ed2: je 0x82a2fc
        pc = 0x828ed8; continue;
      case 0x828ed8:
        R.push((R.ebp >>> 0)); // 828ed8: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 828ed9: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828ede: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 828ee1: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 828ee4: jl 0x82813f
        pc = 0x828eea; continue;
      case 0x828eea:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 828eea: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x828f00; continue; } // 828ef0: je 0x828f00
        pc = 0x828ef2; continue;
      case 0x828ef2:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 828ef2: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 828ef7: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 828efa: jl 0x828162
        pc = 0x828f00; continue;
      case 0x828f00:
        R.push((R.edi >>> 0)); // 828f00: push edi
        R.push((R.ebx >>> 0)); // 828f01: push ebx
        R.eax = (((R.esp + 0x238) | 0)) | 0; // 828f02: lea eax, [esp + 0x238]
        R.push(0xe); // 828f09: push 0xe
        R.push((R.eax >>> 0)); // 828f0b: push eax
        R.ecx = (0xb74450) | 0; // 828f0c: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 828f11: call 0x802f80
        R.push(0x10); // 828f16: push 0x10
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 828f18: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828f1d: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 828f20: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828f24: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0xb); // 828f26: mov dword ptr [esp + 0xb64], 0xb
        if (R.zf) { pc = 0x828f3d; continue; } // 828f31: je 0x828f3d
        pc = 0x828f33; continue;
      case 0x828f33:
        R.push((R.ebp >>> 0)); // 828f33: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 828f34: mov ecx, eax
        R.call(0x442ab0, { n: 1, thisEcx: true, calleeClean: true }); // 828f36: call 0x442ab0
        pc = 0x828f3f; continue; // 828f3b: jmp 0x828f3f
      case 0x828f3d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 828f3d: xor eax, eax
        pc = 0x828f3f; continue;
      case 0x828f3f:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828f3f: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 828f41: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xad9da8) | 0) >>> 0, (R.eax >>> 0)); // 828f48: mov dword ptr [0xad9da8], eax
        if (R.zf) { pc = 0x82a32f; continue; } // 828f4d: je 0x82a32f
        pc = 0x828f53; continue;
      case 0x828f53:
        R.push((R.ebp >>> 0)); // 828f53: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 828f54: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828f59: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 828f5c: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 828f5f: jl 0x82813f
        pc = 0x828f65; continue;
      case 0x828f65:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 828f65: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x828f7b; continue; } // 828f6b: je 0x828f7b
        pc = 0x828f6d; continue;
      case 0x828f6d:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 828f6d: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 828f72: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 828f75: jl 0x828162
        pc = 0x828f7b; continue;
      case 0x828f7b:
        R.push((R.edi >>> 0)); // 828f7b: push edi
        R.push((R.ebx >>> 0)); // 828f7c: push ebx
        R.ecx = (((R.esp + 0x238) | 0)) | 0; // 828f7d: lea ecx, [esp + 0x238]
        R.push(0xf); // 828f84: push 0xf
        R.push((R.ecx >>> 0)); // 828f86: push ecx
        R.ecx = (0xb74450) | 0; // 828f87: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 828f8c: call 0x802f80
        R.push(0x6); // 828f91: push 6
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 828f93: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828f98: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 828f9b: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828f9f: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0xc); // 828fa1: mov dword ptr [esp + 0xb64], 0xc
        if (R.zf) { pc = 0x828fb7; continue; } // 828fac: je 0x828fb7
        pc = 0x828fae; continue;
      case 0x828fae:
        R.ecx = ((R.eax >>> 0)) | 0; // 828fae: mov ecx, eax
        R.call(0x5f97c0, { n: 0, thisEcx: true, calleeClean: false }); // 828fb0: call 0x5f97c0
        pc = 0x828fb9; continue; // 828fb5: jmp 0x828fb9
      case 0x828fb7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 828fb7: xor eax, eax
        pc = 0x828fb9; continue;
      case 0x828fb9:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 828fb9: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 828fbb: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xb5e134) | 0) >>> 0, (R.eax >>> 0)); // 828fc2: mov dword ptr [0xb5e134], eax
        if (R.zf) { pc = 0x82a362; continue; } // 828fc7: je 0x82a362
        pc = 0x828fcd; continue;
      case 0x828fcd:
        R.push((R.ebp >>> 0)); // 828fcd: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 828fce: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 828fd3: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 828fd6: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 828fd9: jl 0x82813f
        pc = 0x828fdf; continue;
      case 0x828fdf:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 828fdf: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x828ff5; continue; } // 828fe5: je 0x828ff5
        pc = 0x828fe7; continue;
      case 0x828fe7:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 828fe7: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 828fec: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 828fef: jl 0x828162
        pc = 0x828ff5; continue;
      case 0x828ff5:
        R.push((R.edi >>> 0)); // 828ff5: push edi
        R.push((R.ebx >>> 0)); // 828ff6: push ebx
        R.edx = (((R.esp + 0x238) | 0)) | 0; // 828ff7: lea edx, [esp + 0x238]
        R.push(0x10); // 828ffe: push 0x10
        R.push((R.edx >>> 0)); // 829000: push edx
        R.ecx = (0xb74450) | 0; // 829001: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 829006: call 0x802f80
        R.push(0x2a); // 82900b: push 0x2a
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 82900d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829012: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 829015: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829019: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0xd); // 82901b: mov dword ptr [esp + 0xb64], 0xd
        if (R.zf) { pc = 0x829032; continue; } // 829026: je 0x829032
        pc = 0x829028; continue;
      case 0x829028:
        R.push((R.ebp >>> 0)); // 829028: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 829029: mov ecx, eax
        R.call(0x5554a0, { n: 1, thisEcx: true, calleeClean: true }); // 82902b: call 0x5554a0
        pc = 0x829034; continue; // 829030: jmp 0x829034
      case 0x829032:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 829032: xor eax, eax
        pc = 0x829034; continue;
      case 0x829034:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829034: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 829036: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xae28f0) | 0) >>> 0, (R.eax >>> 0)); // 82903d: mov dword ptr [0xae28f0], eax
        if (R.zf) { pc = 0x82a394; continue; } // 829042: je 0x82a394
        pc = 0x829048; continue;
      case 0x829048:
        R.push((R.ebp >>> 0)); // 829048: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 829049: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 82904e: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 829051: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 829054: jl 0x82813f
        pc = 0x82905a; continue;
      case 0x82905a:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 82905a: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x829070; continue; } // 829060: je 0x829070
        pc = 0x829062; continue;
      case 0x829062:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 829062: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 829067: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 82906a: jl 0x828162
        pc = 0x829070; continue;
      case 0x829070:
        R.push((R.edi >>> 0)); // 829070: push edi
        R.push((R.ebx >>> 0)); // 829071: push ebx
        R.eax = (((R.esp + 0x238) | 0)) | 0; // 829072: lea eax, [esp + 0x238]
        R.push(0x11); // 829079: push 0x11
        R.push((R.eax >>> 0)); // 82907b: push eax
        R.ecx = (0xb74450) | 0; // 82907c: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 829081: call 0x802f80
        R.push(0xe0); // 829086: push 0xe0
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 82908b: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829090: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 829093: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829097: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0xe); // 829099: mov dword ptr [esp + 0xb64], 0xe
        if (R.zf) { pc = 0x8290b0; continue; } // 8290a4: je 0x8290b0
        pc = 0x8290a6; continue;
      case 0x8290a6:
        R.push((R.ebp >>> 0)); // 8290a6: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 8290a7: mov ecx, eax
        R.call(0x413180, { n: 1, thisEcx: true, calleeClean: true }); // 8290a9: call 0x413180
        pc = 0x8290b2; continue; // 8290ae: jmp 0x8290b2
      case 0x8290b0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8290b0: xor eax, eax
        pc = 0x8290b2; continue;
      case 0x8290b2:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8290b2: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 8290b4: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xad9c60) | 0) >>> 0, (R.eax >>> 0)); // 8290bb: mov dword ptr [0xad9c60], eax
        if (R.zf) { pc = 0x82a3c7; continue; } // 8290c0: je 0x82a3c7
        pc = 0x8290c6; continue;
      case 0x8290c6:
        R.push((R.ebp >>> 0)); // 8290c6: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 8290c7: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8290cc: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 8290cf: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 8290d2: jl 0x82813f
        pc = 0x8290d8; continue;
      case 0x8290d8:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 8290d8: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x8290ee; continue; } // 8290de: je 0x8290ee
        pc = 0x8290e0; continue;
      case 0x8290e0:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 8290e0: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 8290e5: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 8290e8: jl 0x828162
        pc = 0x8290ee; continue;
      case 0x8290ee:
        R.push((R.edi >>> 0)); // 8290ee: push edi
        R.push((R.ebx >>> 0)); // 8290ef: push ebx
        R.ecx = (((R.esp + 0x238) | 0)) | 0; // 8290f0: lea ecx, [esp + 0x238]
        R.push(0x12); // 8290f7: push 0x12
        R.push((R.ecx >>> 0)); // 8290f9: push ecx
        R.ecx = (0xb74450) | 0; // 8290fa: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 8290ff: call 0x802f80
        R.push(0xc); // 829104: push 0xc
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 829106: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 82910b: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 82910e: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829112: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0xf); // 829114: mov dword ptr [esp + 0xb64], 0xf
        if (R.zf) { pc = 0x82912b; continue; } // 82911f: je 0x82912b
        pc = 0x829121; continue;
      case 0x829121:
        R.push((R.ebp >>> 0)); // 829121: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 829122: mov ecx, eax
        R.call(0x5a4fc0, { n: 1, thisEcx: true, calleeClean: true }); // 829124: call 0x5a4fc0
        pc = 0x82912d; continue; // 829129: jmp 0x82912d
      case 0x82912b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 82912b: xor eax, eax
        pc = 0x82912d; continue;
      case 0x82912d:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 82912d: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 82912f: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xae2a3c) | 0) >>> 0, (R.eax >>> 0)); // 829136: mov dword ptr [0xae2a3c], eax
        if (R.zf) { pc = 0x82a3fa; continue; } // 82913b: je 0x82a3fa
        pc = 0x829141; continue;
      case 0x829141:
        R.push((R.ebp >>> 0)); // 829141: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 829142: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829147: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 82914a: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 82914d: jl 0x82813f
        pc = 0x829153; continue;
      case 0x829153:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 829153: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x829169; continue; } // 829159: je 0x829169
        pc = 0x82915b; continue;
      case 0x82915b:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 82915b: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 829160: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 829163: jl 0x828162
        pc = 0x829169; continue;
      case 0x829169:
        R.push((R.edi >>> 0)); // 829169: push edi
        R.push((R.ebx >>> 0)); // 82916a: push ebx
        R.edx = (((R.esp + 0x238) | 0)) | 0; // 82916b: lea edx, [esp + 0x238]
        R.push(0x13); // 829172: push 0x13
        R.push((R.edx >>> 0)); // 829174: push edx
        R.ecx = (0xb74450) | 0; // 829175: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 82917a: call 0x802f80
        R.push(0x10); // 82917f: push 0x10
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 829181: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829186: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 829189: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 82918d: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x10); // 82918f: mov dword ptr [esp + 0xb64], 0x10
        if (R.zf) { pc = 0x8291a6; continue; } // 82919a: je 0x8291a6
        pc = 0x82919c; continue;
      case 0x82919c:
        R.push((R.ebp >>> 0)); // 82919c: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 82919d: mov ecx, eax
        R.call(0x418440, { n: 1, thisEcx: true, calleeClean: true }); // 82919f: call 0x418440
        pc = 0x8291a8; continue; // 8291a4: jmp 0x8291a8
      case 0x8291a6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8291a6: xor eax, eax
        pc = 0x8291a8; continue;
      case 0x8291a8:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8291a8: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 8291aa: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xad9c6c) | 0) >>> 0, (R.eax >>> 0)); // 8291b1: mov dword ptr [0xad9c6c], eax
        if (R.zf) { pc = 0x82a42c; continue; } // 8291b6: je 0x82a42c
        pc = 0x8291bc; continue;
      case 0x8291bc:
        R.push((R.ebp >>> 0)); // 8291bc: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 8291bd: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8291c2: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 8291c5: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 8291c8: jl 0x82813f
        pc = 0x8291ce; continue;
      case 0x8291ce:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 8291ce: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x8291e4; continue; } // 8291d4: je 0x8291e4
        pc = 0x8291d6; continue;
      case 0x8291d6:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 8291d6: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 8291db: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 8291de: jl 0x828162
        pc = 0x8291e4; continue;
      case 0x8291e4:
        R.push((R.edi >>> 0)); // 8291e4: push edi
        R.push((R.ebx >>> 0)); // 8291e5: push ebx
        R.eax = (((R.esp + 0x238) | 0)) | 0; // 8291e6: lea eax, [esp + 0x238]
        R.push(0x14); // 8291ed: push 0x14
        R.push((R.eax >>> 0)); // 8291ef: push eax
        R.ecx = (0xb74450) | 0; // 8291f0: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 8291f5: call 0x802f80
        R.push(0x8); // 8291fa: push 8
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8291fc: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829201: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 829204: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829208: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x11); // 82920a: mov dword ptr [esp + 0xb64], 0x11
        if (R.zf) { pc = 0x829221; continue; } // 829215: je 0x829221
        pc = 0x829217; continue;
      case 0x829217:
        R.push((R.ebp >>> 0)); // 829217: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 829218: mov ecx, eax
        R.call(0x5697e0, { n: 1, thisEcx: true, calleeClean: true }); // 82921a: call 0x5697e0
        pc = 0x829223; continue; // 82921f: jmp 0x829223
      case 0x829221:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 829221: xor eax, eax
        pc = 0x829223; continue;
      case 0x829223:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829223: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 829225: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xae2a30) | 0) >>> 0, (R.eax >>> 0)); // 82922c: mov dword ptr [0xae2a30], eax
        if (R.zf) { pc = 0x82a45f; continue; } // 829231: je 0x82a45f
        pc = 0x829237; continue;
      case 0x829237:
        R.push((R.ebp >>> 0)); // 829237: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 829238: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 82923d: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 829240: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 829243: jl 0x82813f
        pc = 0x829249; continue;
      case 0x829249:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 829249: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x82925f; continue; } // 82924f: je 0x82925f
        pc = 0x829251; continue;
      case 0x829251:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 829251: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 829256: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 829259: jl 0x828162
        pc = 0x82925f; continue;
      case 0x82925f:
        R.push((R.edi >>> 0)); // 82925f: push edi
        R.push((R.ebx >>> 0)); // 829260: push ebx
        R.ecx = (((R.esp + 0x238) | 0)) | 0; // 829261: lea ecx, [esp + 0x238]
        R.push(0x15); // 829268: push 0x15
        R.push((R.ecx >>> 0)); // 82926a: push ecx
        R.ecx = (0xb74450) | 0; // 82926b: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 829270: call 0x802f80
        R.push(0x1070); // 829275: push 0x1070
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 82927a: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 82927f: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 829282: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829286: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x12); // 829288: mov dword ptr [esp + 0xb64], 0x12
        if (R.zf) { pc = 0x82929f; continue; } // 829293: je 0x82929f
        pc = 0x829295; continue;
      case 0x829295:
        R.push((R.ebp >>> 0)); // 829295: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 829296: mov ecx, eax
        R.call(0x794ad0, { n: 1, thisEcx: true, calleeClean: true }); // 829298: call 0x794ad0
        pc = 0x8292a1; continue; // 82929d: jmp 0x8292a1
      case 0x82929f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 82929f: xor eax, eax
        pc = 0x8292a1; continue;
      case 0x8292a1:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8292a1: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 8292a3: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xb7433c) | 0) >>> 0, (R.eax >>> 0)); // 8292aa: mov dword ptr [0xb7433c], eax
        if (R.zf) { pc = 0x82a492; continue; } // 8292af: je 0x82a492
        pc = 0x8292b5; continue;
      case 0x8292b5:
        R.push((R.ebp >>> 0)); // 8292b5: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 8292b6: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8292bb: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 8292be: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 8292c1: jl 0x82813f
        pc = 0x8292c7; continue;
      case 0x8292c7:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 8292c7: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x8292dd; continue; } // 8292cd: je 0x8292dd
        pc = 0x8292cf; continue;
      case 0x8292cf:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 8292cf: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 8292d4: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 8292d7: jl 0x828162
        pc = 0x8292dd; continue;
      case 0x8292dd:
        R.push((R.edi >>> 0)); // 8292dd: push edi
        R.push((R.ebx >>> 0)); // 8292de: push ebx
        R.edx = (((R.esp + 0x238) | 0)) | 0; // 8292df: lea edx, [esp + 0x238]
        R.push(0x16); // 8292e6: push 0x16
        R.push((R.edx >>> 0)); // 8292e8: push edx
        R.ecx = (0xb74450) | 0; // 8292e9: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 8292ee: call 0x802f80
        R.push(0x2c); // 8292f3: push 0x2c
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8292f5: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8292fa: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8292fd: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829301: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x13); // 829303: mov dword ptr [esp + 0xb64], 0x13
        if (R.zf) { pc = 0x82931a; continue; } // 82930e: je 0x82931a
        pc = 0x829310; continue;
      case 0x829310:
        R.push((R.ebp >>> 0)); // 829310: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 829311: mov ecx, eax
        R.call(0x62a680, { n: 1, thisEcx: true, calleeClean: true }); // 829313: call 0x62a680
        pc = 0x82931c; continue; // 829318: jmp 0x82931c
      case 0x82931a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 82931a: xor eax, eax
        pc = 0x82931c; continue;
      case 0x82931c:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 82931c: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 82931e: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xb63d28) | 0) >>> 0, (R.eax >>> 0)); // 829325: mov dword ptr [0xb63d28], eax
        if (R.zf) { pc = 0x82a4c4; continue; } // 82932a: je 0x82a4c4
        pc = 0x829330; continue;
      case 0x829330:
        R.push((R.ebp >>> 0)); // 829330: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 829331: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829336: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 829339: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 82933c: jl 0x82813f
        pc = 0x829342; continue;
      case 0x829342:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 829342: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x829358; continue; } // 829348: je 0x829358
        pc = 0x82934a; continue;
      case 0x82934a:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 82934a: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 82934f: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 829352: jl 0x828162
        pc = 0x829358; continue;
      case 0x829358:
        R.push((R.edi >>> 0)); // 829358: push edi
        R.push((R.ebx >>> 0)); // 829359: push ebx
        R.eax = (((R.esp + 0x238) | 0)) | 0; // 82935a: lea eax, [esp + 0x238]
        R.push(0x17); // 829361: push 0x17
        R.push((R.eax >>> 0)); // 829363: push eax
        R.ecx = (0xb74450) | 0; // 829364: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 829369: call 0x802f80
        R.push(0x3a); // 82936e: push 0x3a
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 829370: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829375: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 829378: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 82937c: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x14); // 82937e: mov dword ptr [esp + 0xb64], 0x14
        if (R.zf) { pc = 0x829395; continue; } // 829389: je 0x829395
        pc = 0x82938b; continue;
      case 0x82938b:
        R.push((R.ebp >>> 0)); // 82938b: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 82938c: mov ecx, eax
        R.call(0x76a4e0, { n: 1, thisEcx: true, calleeClean: true }); // 82938e: call 0x76a4e0
        pc = 0x829397; continue; // 829393: jmp 0x829397
      case 0x829395:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 829395: xor eax, eax
        pc = 0x829397; continue;
      case 0x829397:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829397: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 829399: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xb74318) | 0) >>> 0, (R.eax >>> 0)); // 8293a0: mov dword ptr [0xb74318], eax
        if (R.zf) { pc = 0x82a4f7; continue; } // 8293a5: je 0x82a4f7
        pc = 0x8293ab; continue;
      case 0x8293ab:
        R.push((R.ebp >>> 0)); // 8293ab: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 8293ac: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8293b1: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 8293b4: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 8293b7: jl 0x82813f
        pc = 0x8293bd; continue;
      case 0x8293bd:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 8293bd: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x8293d3; continue; } // 8293c3: je 0x8293d3
        pc = 0x8293c5; continue;
      case 0x8293c5:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 8293c5: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 8293ca: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 8293cd: jl 0x828162
        pc = 0x8293d3; continue;
      case 0x8293d3:
        R.push((R.edi >>> 0)); // 8293d3: push edi
        R.push((R.ebx >>> 0)); // 8293d4: push ebx
        R.ecx = (((R.esp + 0x238) | 0)) | 0; // 8293d5: lea ecx, [esp + 0x238]
        R.push(0x18); // 8293dc: push 0x18
        R.push((R.ecx >>> 0)); // 8293de: push ecx
        R.ecx = (0xb74450) | 0; // 8293df: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 8293e4: call 0x802f80
        R.push(0x6a); // 8293e9: push 0x6a
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8293eb: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8293f0: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8293f3: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8293f7: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x15); // 8293f9: mov dword ptr [esp + 0xb64], 0x15
        if (R.zf) { pc = 0x82940f; continue; } // 829404: je 0x82940f
        pc = 0x829406; continue;
      case 0x829406:
        R.ecx = ((R.eax >>> 0)) | 0; // 829406: mov ecx, eax
        R.call(0x90d140, { n: 0, thisEcx: true, calleeClean: false }); // 829408: call 0x90d140
        pc = 0x829411; continue; // 82940d: jmp 0x829411
      case 0x82940f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 82940f: xor eax, eax
        pc = 0x829411; continue;
      case 0x829411:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829411: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 829413: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xde2f70) | 0) >>> 0, (R.eax >>> 0)); // 82941a: mov dword ptr [0xde2f70], eax
        if (R.zf) { pc = 0x82a52a; continue; } // 82941f: je 0x82a52a
        pc = 0x829425; continue;
      case 0x829425:
        R.push((R.ebp >>> 0)); // 829425: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 829426: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 82942b: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 82942e: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 829431: jl 0x82813f
        pc = 0x829437; continue;
      case 0x829437:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 829437: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x82944d; continue; } // 82943d: je 0x82944d
        pc = 0x82943f; continue;
      case 0x82943f:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 82943f: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 829444: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 829447: jl 0x828162
        pc = 0x82944d; continue;
      case 0x82944d:
        R.push((R.edi >>> 0)); // 82944d: push edi
        R.push((R.ebx >>> 0)); // 82944e: push ebx
        R.edx = (((R.esp + 0x238) | 0)) | 0; // 82944f: lea edx, [esp + 0x238]
        R.push(0x19); // 829456: push 0x19
        R.push((R.edx >>> 0)); // 829458: push edx
        R.ecx = (0xb74450) | 0; // 829459: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 82945e: call 0x802f80
        R.push(0x19); // 829463: push 0x19
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 829465: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 82946a: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 82946d: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829471: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x16); // 829473: mov dword ptr [esp + 0xb64], 0x16
        if (R.zf) { pc = 0x829489; continue; } // 82947e: je 0x829489
        pc = 0x829480; continue;
      case 0x829480:
        R.ecx = ((R.eax >>> 0)) | 0; // 829480: mov ecx, eax
        R.call(0x85b670, { n: 0, thisEcx: true, calleeClean: false }); // 829482: call 0x85b670
        pc = 0x82948b; continue; // 829487: jmp 0x82948b
      case 0x829489:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 829489: xor eax, eax
        pc = 0x82948b; continue;
      case 0x82948b:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 82948b: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 82948d: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xdd7ef4) | 0) >>> 0, (R.eax >>> 0)); // 829494: mov dword ptr [0xdd7ef4], eax
        if (R.zf) { pc = 0x82a55c; continue; } // 829499: je 0x82a55c
        pc = 0x82949f; continue;
      case 0x82949f:
        R.push((R.ebp >>> 0)); // 82949f: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 8294a0: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8294a5: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 8294a8: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 8294ab: jl 0x82813f
        pc = 0x8294b1; continue;
      case 0x8294b1:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 8294b1: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x8294c7; continue; } // 8294b7: je 0x8294c7
        pc = 0x8294b9; continue;
      case 0x8294b9:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 8294b9: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 8294be: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 8294c1: jl 0x828162
        pc = 0x8294c7; continue;
      case 0x8294c7:
        R.push((R.edi >>> 0)); // 8294c7: push edi
        R.push((R.ebx >>> 0)); // 8294c8: push ebx
        R.eax = (((R.esp + 0x238) | 0)) | 0; // 8294c9: lea eax, [esp + 0x238]
        R.push(0x1a); // 8294d0: push 0x1a
        R.push((R.eax >>> 0)); // 8294d2: push eax
        R.ecx = (0xb74450) | 0; // 8294d3: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 8294d8: call 0x802f80
        R.push(0x1184); // 8294dd: push 0x1184
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8294e2: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8294e7: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8294ea: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8294ee: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x17); // 8294f0: mov dword ptr [esp + 0xb64], 0x17
        if (R.zf) { pc = 0x82951e; continue; } // 8294fb: je 0x82951e
        pc = 0x8294fd; continue;
      case 0x8294fd:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8294fd: mov cx, word ptr [0xae2c92]
        R.esi = (0x1) | 0; // 829504: mov esi, 1
        R.m.w16(((R.esp + 0x18) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 829509: mov word ptr [esp + 0x18], cx
        R.push((R.esi >>> 0)); // 82950e: push esi
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 82950f: mov edx, dword ptr [esp + 0x1c]
        R.push((R.ebp >>> 0)); // 829513: push ebp
        R.push((R.edx >>> 0)); // 829514: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 829515: mov ecx, eax
        R.call(0x5a9cf0, { n: 3, thisEcx: true, calleeClean: true }); // 829517: call 0x5a9cf0
        pc = 0x829525; continue; // 82951c: jmp 0x829525
      case 0x82951e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 82951e: xor eax, eax
        R.esi = (0x1) | 0; // 829520: mov esi, 1
        pc = 0x829525; continue;
      case 0x829525:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829525: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 829527: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xae2a58) | 0) >>> 0, (R.eax >>> 0)); // 82952e: mov dword ptr [0xae2a58], eax
        if (R.zf) { pc = 0x82a58f; continue; } // 829533: je 0x82a58f
        pc = 0x829539; continue;
      case 0x829539:
        R.push((R.ebp >>> 0)); // 829539: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 82953a: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 82953f: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 829542: cmp eax, 0x19
        if (R.cL) { pc = 0x82a5c2; continue; } // 829545: jl 0x82a5c2
        pc = 0x82954b; continue;
      case 0x82954b:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 82954b: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x829561; continue; } // 829551: je 0x829561
        pc = 0x829553; continue;
      case 0x829553:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 829553: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 829558: cmp eax, 0x19
        if (R.cL) { pc = 0x82a5cf; continue; } // 82955b: jl 0x82a5cf
        pc = 0x829561; continue;
      case 0x829561:
        R.push((R.edi >>> 0)); // 829561: push edi
        R.push((R.ebx >>> 0)); // 829562: push ebx
        R.eax = (((R.esp + 0x238) | 0)) | 0; // 829563: lea eax, [esp + 0x238]
        R.push(0x1b); // 82956a: push 0x1b
        R.push((R.eax >>> 0)); // 82956c: push eax
        R.ecx = (0xb74450) | 0; // 82956d: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 829572: call 0x802f80
        R.push(0xab); // 829577: push 0xab
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 82957c: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829581: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 829584: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829588: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x18); // 82958a: mov dword ptr [esp + 0xb64], 0x18
        if (R.zf) { pc = 0x8295a1; continue; } // 829595: je 0x8295a1
        pc = 0x829597; continue;
      case 0x829597:
        R.push((R.ebp >>> 0)); // 829597: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 829598: mov ecx, eax
        R.call(0x7e5fc0, { n: 1, thisEcx: true, calleeClean: true }); // 82959a: call 0x7e5fc0
        pc = 0x8295a3; continue; // 82959f: jmp 0x8295a3
      case 0x8295a1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8295a1: xor eax, eax
        pc = 0x8295a3; continue;
      case 0x8295a3:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8295a3: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 8295a5: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xb74434) | 0) >>> 0, (R.eax >>> 0)); // 8295ac: mov dword ptr [0xb74434], eax
        if (R.zf) { pc = 0x82a5dc; continue; } // 8295b1: je 0x82a5dc
        pc = 0x8295b7; continue;
      case 0x8295b7:
        R.push((R.ebp >>> 0)); // 8295b7: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 8295b8: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8295bd: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 8295c0: cmp eax, 0x19
        if (R.cL) { pc = 0x82a5c2; continue; } // 8295c3: jl 0x82a5c2
        pc = 0x8295c9; continue;
      case 0x8295c9:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 8295c9: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x8295df; continue; } // 8295cf: je 0x8295df
        pc = 0x8295d1; continue;
      case 0x8295d1:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 8295d1: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 8295d6: cmp eax, 0x19
        if (R.cL) { pc = 0x82a5cf; continue; } // 8295d9: jl 0x82a5cf
        pc = 0x8295df; continue;
      case 0x8295df:
        R.push((R.edi >>> 0)); // 8295df: push edi
        R.push((R.ebx >>> 0)); // 8295e0: push ebx
        R.ecx = (((R.esp + 0x238) | 0)) | 0; // 8295e1: lea ecx, [esp + 0x238]
        R.push(0x1b); // 8295e8: push 0x1b
        R.push((R.ecx >>> 0)); // 8295ea: push ecx
        R.ecx = (0xb74450) | 0; // 8295eb: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 8295f0: call 0x802f80
        R.call(0x669180, { n: 0, thisEcx: false, calleeClean: false }); // 8295f5: call 0x669180
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8295fa: test eax, eax
        if (R.zf) { pc = 0x82a60e; continue; } // 8295fc: je 0x82a60e
        pc = 0x829602; continue;
      case 0x829602:
        R.push((R.ebp >>> 0)); // 829602: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 829603: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829608: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 82960b: cmp eax, 0x19
        if (R.cL) { pc = 0x82a5c2; continue; } // 82960e: jl 0x82a5c2
        pc = 0x829614; continue;
      case 0x829614:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 829614: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x82962a; continue; } // 82961a: je 0x82962a
        pc = 0x82961c; continue;
      case 0x82961c:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 82961c: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 829621: cmp eax, 0x19
        if (R.cL) { pc = 0x82a5cf; continue; } // 829624: jl 0x82a5cf
        pc = 0x82962a; continue;
      case 0x82962a:
        R.push((R.edi >>> 0)); // 82962a: push edi
        R.push((R.ebx >>> 0)); // 82962b: push ebx
        R.edx = (((R.esp + 0x238) | 0)) | 0; // 82962c: lea edx, [esp + 0x238]
        R.push(0x1c); // 829633: push 0x1c
        R.push((R.edx >>> 0)); // 829635: push edx
        R.ecx = (0xb74450) | 0; // 829636: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 82963b: call 0x802f80
        R.call(0x8386f0, { n: 0, thisEcx: false, calleeClean: false }); // 829640: call 0x8386f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 829645: test eax, eax
        if (R.zf) { pc = 0x82a641; continue; } // 829647: je 0x82a641
        pc = 0x82964d; continue;
      case 0x82964d:
        R.push((R.ebp >>> 0)); // 82964d: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 82964e: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829653: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 829656: cmp eax, 0x19
        if (R.cL) { pc = 0x82a5c2; continue; } // 829659: jl 0x82a5c2
        pc = 0x82965f; continue;
      case 0x82965f:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 82965f: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x829675; continue; } // 829665: je 0x829675
        pc = 0x829667; continue;
      case 0x829667:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 829667: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 82966c: cmp eax, 0x19
        if (R.cL) { pc = 0x82a5cf; continue; } // 82966f: jl 0x82a5cf
        pc = 0x829675; continue;
      case 0x829675:
        R.push((R.edi >>> 0)); // 829675: push edi
        R.push((R.ebx >>> 0)); // 829676: push ebx
        R.eax = (((R.esp + 0x238) | 0)) | 0; // 829677: lea eax, [esp + 0x238]
        R.push(0x1d); // 82967e: push 0x1d
        R.push((R.eax >>> 0)); // 829680: push eax
        R.ecx = (0xb74450) | 0; // 829681: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 829686: call 0x802f80
        R.push(0x2); // 82968b: push 2
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 82968d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829692: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 829695: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829699: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x19); // 82969b: mov dword ptr [esp + 0xb64], 0x19
        if (R.zf) { pc = 0x8296b2; continue; } // 8296a6: je 0x8296b2
        pc = 0x8296a8; continue;
      case 0x8296a8:
        R.push((R.ebp >>> 0)); // 8296a8: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 8296a9: mov ecx, eax
        R.call(0x859aa0, { n: 1, thisEcx: true, calleeClean: true }); // 8296ab: call 0x859aa0
        pc = 0x8296b4; continue; // 8296b0: jmp 0x8296b4
      case 0x8296b2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8296b2: xor eax, eax
        pc = 0x8296b4; continue;
      case 0x8296b4:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8296b4: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 8296b6: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xdd7ef0) | 0) >>> 0, (R.eax >>> 0)); // 8296bd: mov dword ptr [0xdd7ef0], eax
        if (R.zf) { pc = 0x82a674; continue; } // 8296c2: je 0x82a674
        pc = 0x8296c8; continue;
      case 0x8296c8:
        R.push((R.ebp >>> 0)); // 8296c8: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 8296c9: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8296ce: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 8296d1: cmp eax, 0x19
        if (R.cL) { pc = 0x82a5c2; continue; } // 8296d4: jl 0x82a5c2
        pc = 0x8296da; continue;
      case 0x8296da:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 8296da: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x8296f0; continue; } // 8296e0: je 0x8296f0
        pc = 0x8296e2; continue;
      case 0x8296e2:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 8296e2: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 8296e7: cmp eax, 0x19
        if (R.cL) { pc = 0x82a5cf; continue; } // 8296ea: jl 0x82a5cf
        pc = 0x8296f0; continue;
      case 0x8296f0:
        R.push((R.edi >>> 0)); // 8296f0: push edi
        R.push((R.ebx >>> 0)); // 8296f1: push ebx
        R.ecx = (((R.esp + 0x238) | 0)) | 0; // 8296f2: lea ecx, [esp + 0x238]
        R.push(0x1e); // 8296f9: push 0x1e
        R.push((R.ecx >>> 0)); // 8296fb: push ecx
        R.ecx = (0xb74450) | 0; // 8296fc: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 829701: call 0x802f80
        R.ecx = (R.m.u32(((0xb74434) | 0) >>> 0)) | 0; // 829706: mov ecx, dword ptr [0xb74434]
        R.call(0x7e61c0, { n: 0, thisEcx: true, calleeClean: false }); // 82970c: call 0x7e61c0
        R.push((R.ebp >>> 0)); // 829711: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 829712: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829717: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 82971a: cmp eax, 0x19
        if (R.cL) { pc = 0x82a5c2; continue; } // 82971d: jl 0x82a5c2
        pc = 0x829723; continue;
      case 0x829723:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 829723: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x829739; continue; } // 829729: je 0x829739
        pc = 0x82972b; continue;
      case 0x82972b:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 82972b: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 829730: cmp eax, 0x19
        if (R.cL) { pc = 0x82a5cf; continue; } // 829733: jl 0x82a5cf
        pc = 0x829739; continue;
      case 0x829739:
        R.push((R.edi >>> 0)); // 829739: push edi
        R.push((R.ebx >>> 0)); // 82973a: push ebx
        R.edx = (((R.esp + 0x238) | 0)) | 0; // 82973b: lea edx, [esp + 0x238]
        R.push(0x1f); // 829742: push 0x1f
        R.push((R.edx >>> 0)); // 829744: push edx
        R.ecx = (0xb74450) | 0; // 829745: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 82974a: call 0x802f80
        R.push(0x4); // 82974f: push 4
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 829751: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829756: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 829759: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 82975d: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x1a); // 82975f: mov dword ptr [esp + 0xb64], 0x1a
        if (R.zf) { pc = 0x829776; continue; } // 82976a: je 0x829776
        pc = 0x82976c; continue;
      case 0x82976c:
        R.push((R.ebp >>> 0)); // 82976c: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 82976d: mov ecx, eax
        R.call(0x59a370, { n: 1, thisEcx: true, calleeClean: true }); // 82976f: call 0x59a370
        pc = 0x829778; continue; // 829774: jmp 0x829778
      case 0x829776:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 829776: xor eax, eax
        pc = 0x829778; continue;
      case 0x829778:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829778: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 82977a: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xae2a38) | 0) >>> 0, (R.eax >>> 0)); // 829781: mov dword ptr [0xae2a38], eax
        if (R.zf) { pc = 0x82a6a6; continue; } // 829786: je 0x82a6a6
        pc = 0x82978c; continue;
      case 0x82978c:
        R.push((R.ebp >>> 0)); // 82978c: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 82978d: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829792: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 829795: cmp eax, 0x19
        if (R.cL) { pc = 0x82a5c2; continue; } // 829798: jl 0x82a5c2
        pc = 0x82979e; continue;
      case 0x82979e:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 82979e: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x8297b4; continue; } // 8297a4: je 0x8297b4
        pc = 0x8297a6; continue;
      case 0x8297a6:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 8297a6: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 8297ab: cmp eax, 0x19
        if (R.cL) { pc = 0x82a5cf; continue; } // 8297ae: jl 0x82a5cf
        pc = 0x8297b4; continue;
      case 0x8297b4:
        R.push((R.edi >>> 0)); // 8297b4: push edi
        R.push((R.ebx >>> 0)); // 8297b5: push ebx
        R.eax = (((R.esp + 0x238) | 0)) | 0; // 8297b6: lea eax, [esp + 0x238]
        R.push(0x20); // 8297bd: push 0x20
        R.push((R.eax >>> 0)); // 8297bf: push eax
        R.ecx = (0xb74450) | 0; // 8297c0: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 8297c5: call 0x802f80
        R.push(0x3c); // 8297ca: push 0x3c
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8297cc: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8297d1: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8297d4: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8297d8: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x1b); // 8297da: mov dword ptr [esp + 0xb64], 0x1b
        if (R.zf) { pc = 0x8297f1; continue; } // 8297e5: je 0x8297f1
        pc = 0x8297e7; continue;
      case 0x8297e7:
        R.push((R.ebp >>> 0)); // 8297e7: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 8297e8: mov ecx, eax
        R.call(0x4c7040, { n: 1, thisEcx: true, calleeClean: true }); // 8297ea: call 0x4c7040
        pc = 0x8297f3; continue; // 8297ef: jmp 0x8297f3
      case 0x8297f1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8297f1: xor eax, eax
        pc = 0x8297f3; continue;
      case 0x8297f3:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8297f3: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 8297f5: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xae1050) | 0) >>> 0, (R.eax >>> 0)); // 8297fc: mov dword ptr [0xae1050], eax
        if (R.zf) { pc = 0x82a6d9; continue; } // 829801: je 0x82a6d9
        pc = 0x829807; continue;
      case 0x829807:
        R.ecx = ((R.eax >>> 0)) | 0; // 829807: mov ecx, eax
        R.call(0x4c7560, { n: 0, thisEcx: true, calleeClean: false }); // 829809: call 0x4c7560
        R.push((R.ebp >>> 0)); // 82980e: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 82980f: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829814: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 829817: cmp eax, 0x19
        if (R.cL) { pc = 0x82a5c2; continue; } // 82981a: jl 0x82a5c2
        pc = 0x829820; continue;
      case 0x829820:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 829820: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x829836; continue; } // 829826: je 0x829836
        pc = 0x829828; continue;
      case 0x829828:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 829828: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 82982d: cmp eax, 0x19
        if (R.cL) { pc = 0x82a5cf; continue; } // 829830: jl 0x82a5cf
        pc = 0x829836; continue;
      case 0x829836:
        R.push((R.edi >>> 0)); // 829836: push edi
        R.push((R.ebx >>> 0)); // 829837: push ebx
        R.ecx = (((R.esp + 0x238) | 0)) | 0; // 829838: lea ecx, [esp + 0x238]
        R.push(0x21); // 82983f: push 0x21
        R.push((R.ecx >>> 0)); // 829841: push ecx
        R.ecx = (0xb74450) | 0; // 829842: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 829847: call 0x802f80
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 82984c: mov ecx, dword ptr [0xae2a38]
        R.call(0x59cf50, { n: 0, thisEcx: true, calleeClean: false }); // 829852: call 0x59cf50
        R.push((R.ebp >>> 0)); // 829857: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 829858: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 82985d: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 829860: cmp eax, 0x19
        if (R.cL) { pc = 0x82a5c2; continue; } // 829863: jl 0x82a5c2
        pc = 0x829869; continue;
      case 0x829869:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 829869: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x82987f; continue; } // 82986f: je 0x82987f
        pc = 0x829871; continue;
      case 0x829871:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 829871: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 829876: cmp eax, 0x19
        if (R.cL) { pc = 0x82a5cf; continue; } // 829879: jl 0x82a5cf
        pc = 0x82987f; continue;
      case 0x82987f:
        R.push((R.edi >>> 0)); // 82987f: push edi
        R.push((R.ebx >>> 0)); // 829880: push ebx
        R.edx = (((R.esp + 0x238) | 0)) | 0; // 829881: lea edx, [esp + 0x238]
        R.push(0x22); // 829888: push 0x22
        R.push((R.edx >>> 0)); // 82988a: push edx
        R.ecx = (0xb74450) | 0; // 82988b: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 829890: call 0x802f80
        R.push(0x94a); // 829895: push 0x94a
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 82989a: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 82989f: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8298a2: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8298a6: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x1c); // 8298a8: mov dword ptr [esp + 0xb64], 0x1c
        if (R.zf) { pc = 0x8298bf; continue; } // 8298b3: je 0x8298bf
        pc = 0x8298b5; continue;
      case 0x8298b5:
        R.push((R.ebp >>> 0)); // 8298b5: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 8298b6: mov ecx, eax
        R.call(0x8bba30, { n: 1, thisEcx: true, calleeClean: true }); // 8298b8: call 0x8bba30
        pc = 0x8298c1; continue; // 8298bd: jmp 0x8298c1
      case 0x8298bf:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8298bf: xor eax, eax
        pc = 0x8298c1; continue;
      case 0x8298c1:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8298c1: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 8298c3: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xde1f54) | 0) >>> 0, (R.eax >>> 0)); // 8298ca: mov dword ptr [0xde1f54], eax
        if (R.zf) { pc = 0x82a70c; continue; } // 8298cf: je 0x82a70c
        pc = 0x8298d5; continue;
      case 0x8298d5:
        R.push((R.ebp >>> 0)); // 8298d5: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 8298d6: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8298db: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 8298de: cmp eax, 0x19
        if (R.cL) { pc = 0x82a5c2; continue; } // 8298e1: jl 0x82a5c2
        pc = 0x8298e7; continue;
      case 0x8298e7:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 8298e7: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x8298fd; continue; } // 8298ed: je 0x8298fd
        pc = 0x8298ef; continue;
      case 0x8298ef:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 8298ef: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 8298f4: cmp eax, 0x19
        if (R.cL) { pc = 0x82a5cf; continue; } // 8298f7: jl 0x82a5cf
        pc = 0x8298fd; continue;
      case 0x8298fd:
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 8298fd: or edi, 0xffffffff
        R.eax = (((R.esp + 0x230) | 0)) | 0; // 829900: lea eax, [esp + 0x230]
        R.push((R.edi >>> 0)); // 829907: push edi
        R.push((R.ebx >>> 0)); // 829908: push ebx
        R.push(0x23); // 829909: push 0x23
        R.push((R.eax >>> 0)); // 82990b: push eax
        R.ecx = (0xb74450) | 0; // 82990c: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 829911: call 0x802f80
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 829916: mov eax, dword ptr [0xae235c]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 82991b: mov esi, dword ptr [0xae23b4]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 829921: xor ebp, ebp
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829923: cmp eax, ebp
        if (R.cLE) { pc = 0x829b09; continue; } // 829925: jle 0x829b09
        pc = 0x82992b; continue;
      case 0x82992b:
        R.edi = (((R.esi + 0x4) | 0)) | 0; // 82992b: lea edi, [esi + 4]
        R.push(0x6); // 82992e: push 6
        R.push(0xa813a0); // 829930: push 0xa813a0
        R.push((R.edi >>> 0)); // 829935: push edi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 829936: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 82993b: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 82993e: test eax, eax
        if (R.zf) { pc = 0x82995c; continue; } // 829940: je 0x82995c
        pc = 0x829942; continue;
      case 0x829942:
        R.push(0x6); // 829942: push 6
        R.push(0xa81394); // 829944: push 0xa81394
        R.push((R.edi >>> 0)); // 829949: push edi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 82994a: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 82994f: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 829952: test eax, eax
        if (R.zf) { pc = 0x82995c; continue; } // 829954: je 0x82995c
        pc = 0x829956; continue;
      case 0x829956:
        R.m.w8(((R.esi + 0x6d) | 0) >>> 0, 0x1); // 829956: mov byte ptr [esi + 0x6d], 1
        pc = 0x829960; continue; // 82995a: jmp 0x829960
      case 0x82995c:
        R.m.w8(((R.esi + 0x6d) | 0) >>> 0, 0x0); // 82995c: mov byte ptr [esi + 0x6d], 0
        pc = 0x829960; continue;
      case 0x829960:
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0x0, 16); // 829960: cmp word ptr [esi + 0x80], 0
        if (!R.cLE) { pc = 0x829984; continue; } // 829968: jg 0x829984
        pc = 0x82996a; continue;
      case 0x82996a:
        R.push(0xfa0); // 82996a: push 0xfa0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 82996f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829974: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 829977: inc al
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 829979: movsx cx, al
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 82997d: mov word ptr [esi + 0x80], cx
        pc = 0x829984; continue;
      case 0x829984:
        R.eax = (R.m.u32(((R.esi + 0x73) | 0) >>> 0)) | 0; // 829984: mov eax, dword ptr [esi + 0x73]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 829987: test eax, eax
        if (!R.cLE) { pc = 0x8299e1; continue; } // 829989: jg 0x8299e1
        pc = 0x82998b; continue;
      case 0x82998b:
        R.push((R.esi >>> 0)); // 82998b: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 82998c: call 0x53b900
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 829991: movsx ecx, word ptr [esi + 0x80]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829998: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 82999b: test eax, eax
        if (R.zf) { pc = 0x8299bd; continue; } // 82999d: je 0x8299bd
        pc = 0x82999f; continue;
      case 0x82999f:
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 82999f: imul ecx, ecx
        R.eax = (0x10624dd3) | 0; // 8299a2: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8299a7: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 8299a9: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 8299ac: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 8299ae: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8299b1: add edx, eax
        R.sub((R.edx >>> 0), 0xfa, 32); // 8299b3: cmp edx, 0xfa
        if (!R.cL) { pc = 0x8299de; continue; } // 8299b9: jge 0x8299de
        pc = 0x8299bb; continue;
      case 0x8299bb:
        pc = 0x8299d9; continue; // 8299bb: jmp 0x8299d9
      case 0x8299bd:
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 8299bd: imul ecx, ecx
        R.eax = (0x10624dd3) | 0; // 8299c0: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8299c5: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x7, 32)) | 0; // 8299c7: sar edx, 7
        R.ecx = ((R.edx >>> 0)) | 0; // 8299ca: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 8299cc: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8299cf: add edx, ecx
        R.sub((R.edx >>> 0), 0xfa, 32); // 8299d1: cmp edx, 0xfa
        if (!R.cL) { pc = 0x8299de; continue; } // 8299d7: jge 0x8299de
        pc = 0x8299d9; continue;
      case 0x8299d9:
        R.edx = (0xfa) | 0; // 8299d9: mov edx, 0xfa
        pc = 0x8299de; continue;
      case 0x8299de:
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.edx >>> 0)); // 8299de: mov dword ptr [esi + 0x73], edx
        pc = 0x8299e1; continue;
      case 0x8299e1:
        R.eax = (R.m.u32(((R.esi + 0x77) | 0) >>> 0)) | 0; // 8299e1: mov eax, dword ptr [esi + 0x77]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8299e4: test eax, eax
        if (!R.cLE) { pc = 0x829a40; continue; } // 8299e6: jg 0x829a40
        pc = 0x8299e8; continue;
      case 0x8299e8:
        R.push((R.esi >>> 0)); // 8299e8: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 8299e9: call 0x53b900
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8299ee: movsx ecx, word ptr [esi + 0x80]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8299f5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8299f8: test eax, eax
        if (R.zf) { pc = 0x829a1f; continue; } // 8299fa: je 0x829a1f
        pc = 0x8299fc; continue;
      case 0x8299fc:
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 8299fc: imul ecx, ecx
        R.eax = (0x4e407f29) | 0; // 8299ff: mov eax, 0x4e407f29
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 829a04: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0xa, 32)) | 0; // 829a06: sar edx, 0xa
        R.eax = ((R.edx >>> 0)) | 0; // 829a09: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 829a0b: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 829a0e: add edx, eax
        R.sub((R.edx >>> 0), 0x2ee, 32); // 829a10: cmp edx, 0x2ee
        if (!R.cL) { pc = 0x829a3d; continue; } // 829a16: jge 0x829a3d
        pc = 0x829a18; continue;
      case 0x829a18:
        R.edx = (0x2ee) | 0; // 829a18: mov edx, 0x2ee
        pc = 0x829a3d; continue; // 829a1d: jmp 0x829a3d
      case 0x829a1f:
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 829a1f: imul ecx, ecx
        R.eax = (0x68db8bad) | 0; // 829a22: mov eax, 0x68db8bad
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 829a27: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0xc, 32)) | 0; // 829a29: sar edx, 0xc
        R.ecx = ((R.edx >>> 0)) | 0; // 829a2c: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 829a2e: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 829a31: add edx, ecx
        R.sub((R.edx >>> 0), 0x4b, 32); // 829a33: cmp edx, 0x4b
        if (!R.cLE) { pc = 0x829a3d; continue; } // 829a36: jg 0x829a3d
        pc = 0x829a38; continue;
      case 0x829a38:
        R.edx = (0x4b) | 0; // 829a38: mov edx, 0x4b
        pc = 0x829a3d; continue;
      case 0x829a3d:
        R.m.w32(((R.esi + 0x77) | 0) >>> 0, (R.edx >>> 0)); // 829a3d: mov dword ptr [esi + 0x77], edx
        pc = 0x829a40; continue;
      case 0x829a40:
        R.eax = (R.m.u32(((R.esi + 0x7b) | 0) >>> 0)) | 0; // 829a40: mov eax, dword ptr [esi + 0x7b]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 829a43: test eax, eax
        if (!R.cLE) { pc = 0x829ab5; continue; } // 829a45: jg 0x829ab5
        pc = 0x829a47; continue;
      case 0x829a47:
        R.push((R.esi >>> 0)); // 829a47: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 829a48: call 0x53b900
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 829a4d: movsx ecx, word ptr [esi + 0x80]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829a54: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 829a57: test eax, eax
        if (R.zf) { pc = 0x829a80; continue; } // 829a59: je 0x829a80
        pc = 0x829a5b; continue;
      case 0x829a5b:
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 829a5b: imul ecx, ecx
        R.eax = (0x10624dd3) | 0; // 829a5e: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 829a63: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 829a65: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 829a68: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 829a6a: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 829a6d: add edx, eax
        R.edi = ((R.edx >>> 0)) | 0; // 829a6f: mov edi, edx
        R.sub((R.edi >>> 0), 0xcb2, 32); // 829a71: cmp edi, 0xcb2
        if (!R.cL) { pc = 0x829aa3; continue; } // 829a77: jge 0x829aa3
        pc = 0x829a79; continue;
      case 0x829a79:
        R.edi = (0xcb2) | 0; // 829a79: mov edi, 0xcb2
        pc = 0x829aa3; continue; // 829a7e: jmp 0x829aa3
      case 0x829a80:
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 829a80: imul ecx, ecx
        R.eax = (0x10624dd3) | 0; // 829a83: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 829a88: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 829a8a: sar edx, 6
        R.ecx = ((R.edx >>> 0)) | 0; // 829a8d: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 829a8f: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 829a92: add edx, ecx
        R.edi = ((R.edx >>> 0)) | 0; // 829a94: mov edi, edx
        R.sub((R.edi >>> 0), 0x30d4, 32); // 829a96: cmp edi, 0x30d4
        if (!R.cL) { pc = 0x829aa3; continue; } // 829a9c: jge 0x829aa3
        pc = 0x829a9e; continue;
      case 0x829a9e:
        R.edi = (0x30d4) | 0; // 829a9e: mov edi, 0x30d4
        pc = 0x829aa3; continue;
      case 0x829aa3:
        R.push(0x1d4c); // 829aa3: push 0x1d4c
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 829aa8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829aad: add esp, 4
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 829ab0: add eax, edi
        R.m.w32(((R.esi + 0x7b) | 0) >>> 0, (R.eax >>> 0)); // 829ab2: mov dword ptr [esi + 0x7b], eax
        pc = 0x829ab5; continue;
      case 0x829ab5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x7f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 829ab5: mov al, byte ptr [esi + 0x7f]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 829ab8: cmp al, 1
        if (R.cL) { pc = 0x829ac0; continue; } // 829aba: jl 0x829ac0
        pc = 0x829abc; continue;
      case 0x829abc:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 829abc: cmp al, 0x14
        if (R.cLE) { pc = 0x829af0; continue; } // 829abe: jle 0x829af0
        pc = 0x829ac0; continue;
      case 0x829ac0:
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 829ac0: movsx ecx, word ptr [esi + 0x80]
        R.eax = (0x10624dd3) | 0; // 829ac7: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 829acc: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 829ace: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 829ad1: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 829ad3: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 829ad6: add edx, eax
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 829ad8: cmp dl, 1
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 829adb: mov byte ptr [esi + 0x7f], dl
        if (!R.cL) { pc = 0x829ae6; continue; } // 829ade: jge 0x829ae6
        pc = 0x829ae0; continue;
      case 0x829ae0:
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, 0x1); // 829ae0: mov byte ptr [esi + 0x7f], 1
        pc = 0x829af0; continue; // 829ae4: jmp 0x829af0
      case 0x829ae6:
        R.sub(R.m.u8(((R.esi + 0x7f) | 0) >>> 0), 0x14, 8); // 829ae6: cmp byte ptr [esi + 0x7f], 0x14
        if (R.cLE) { pc = 0x829af0; continue; } // 829aea: jle 0x829af0
        pc = 0x829aec; continue;
      case 0x829aec:
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, 0x14); // 829aec: mov byte ptr [esi + 0x7f], 0x14
        pc = 0x829af0; continue;
      case 0x829af0:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 829af0: mov eax, dword ptr [0xae235c]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 829af5: inc ebp
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 829af6: add esi, 0x245
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 829afc: cmp ebp, eax
        if (R.cL) { pc = 0x82992b; continue; } // 829afe: jl 0x82992b
        pc = 0x829b04; continue;
      case 0x829b04:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 829b04: xor ebp, ebp
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 829b06: or edi, 0xffffffff
        pc = 0x829b09; continue;
      case 0x829b09:
        R.push((R.ebp >>> 0)); // 829b09: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 829b0a: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829b0f: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 829b12: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 829b15: jl 0x82813f
        pc = 0x829b1b; continue;
      case 0x829b1b:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 829b1b: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x829b31; continue; } // 829b21: je 0x829b31
        pc = 0x829b23; continue;
      case 0x829b23:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 829b23: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 829b28: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 829b2b: jl 0x828162
        pc = 0x829b31; continue;
      case 0x829b31:
        R.push((R.edi >>> 0)); // 829b31: push edi
        R.push((R.ebx >>> 0)); // 829b32: push ebx
        R.ecx = (((R.esp + 0x238) | 0)) | 0; // 829b33: lea ecx, [esp + 0x238]
        R.push(0x24); // 829b3a: push 0x24
        R.push((R.ecx >>> 0)); // 829b3c: push ecx
        R.ecx = (0xb74450) | 0; // 829b3d: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 829b42: call 0x802f80
        R.push(0x60); // 829b47: push 0x60
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 829b49: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829b4e: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 829b51: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829b55: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x1d); // 829b57: mov dword ptr [esp + 0xb64], 0x1d
        if (R.zf) { pc = 0x829b6e; continue; } // 829b62: je 0x829b6e
        pc = 0x829b64; continue;
      case 0x829b64:
        R.push((R.ebp >>> 0)); // 829b64: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 829b65: mov ecx, eax
        R.call(0x7a5380, { n: 1, thisEcx: true, calleeClean: true }); // 829b67: call 0x7a5380
        pc = 0x829b70; continue; // 829b6c: jmp 0x829b70
      case 0x829b6e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 829b6e: xor eax, eax
        pc = 0x829b70; continue;
      case 0x829b70:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829b70: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 829b72: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xb7434c) | 0) >>> 0, (R.eax >>> 0)); // 829b79: mov dword ptr [0xb7434c], eax
        if (R.zf) { pc = 0x82a73e; continue; } // 829b7e: je 0x82a73e
        pc = 0x829b84; continue;
      case 0x829b84:
        R.push((R.ebp >>> 0)); // 829b84: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 829b85: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829b8a: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 829b8d: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 829b90: jl 0x82813f
        pc = 0x829b96; continue;
      case 0x829b96:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 829b96: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x829bac; continue; } // 829b9c: je 0x829bac
        pc = 0x829b9e; continue;
      case 0x829b9e:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 829b9e: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 829ba3: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 829ba6: jl 0x828162
        pc = 0x829bac; continue;
      case 0x829bac:
        R.push((R.edi >>> 0)); // 829bac: push edi
        R.push((R.ebx >>> 0)); // 829bad: push ebx
        R.edx = (((R.esp + 0x238) | 0)) | 0; // 829bae: lea edx, [esp + 0x238]
        R.push(0x25); // 829bb5: push 0x25
        R.push((R.edx >>> 0)); // 829bb7: push edx
        R.ecx = (0xb74450) | 0; // 829bb8: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 829bbd: call 0x802f80
        R.push(0x1c); // 829bc2: push 0x1c
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 829bc4: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829bc9: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 829bcc: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829bd0: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x1e); // 829bd2: mov dword ptr [esp + 0xb64], 0x1e
        if (R.zf) { pc = 0x829be9; continue; } // 829bdd: je 0x829be9
        pc = 0x829bdf; continue;
      case 0x829bdf:
        R.push((R.ebp >>> 0)); // 829bdf: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 829be0: mov ecx, eax
        R.call(0x68dbf0, { n: 1, thisEcx: true, calleeClean: true }); // 829be2: call 0x68dbf0
        pc = 0x829beb; continue; // 829be7: jmp 0x829beb
      case 0x829be9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 829be9: xor eax, eax
        pc = 0x829beb; continue;
      case 0x829beb:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829beb: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 829bed: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xb67a44) | 0) >>> 0, (R.eax >>> 0)); // 829bf4: mov dword ptr [0xb67a44], eax
        if (R.zf) { pc = 0x82a771; continue; } // 829bf9: je 0x82a771
        pc = 0x829bff; continue;
      case 0x829bff:
        R.push((R.ebp >>> 0)); // 829bff: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 829c00: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829c05: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 829c08: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 829c0b: jl 0x82813f
        pc = 0x829c11; continue;
      case 0x829c11:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 829c11: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x829c27; continue; } // 829c17: je 0x829c27
        pc = 0x829c19; continue;
      case 0x829c19:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 829c19: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 829c1e: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 829c21: jl 0x828162
        pc = 0x829c27; continue;
      case 0x829c27:
        R.push((R.edi >>> 0)); // 829c27: push edi
        R.push((R.ebx >>> 0)); // 829c28: push ebx
        R.eax = (((R.esp + 0x238) | 0)) | 0; // 829c29: lea eax, [esp + 0x238]
        R.push(0x26); // 829c30: push 0x26
        R.push((R.eax >>> 0)); // 829c32: push eax
        R.ecx = (0xb74450) | 0; // 829c33: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 829c38: call 0x802f80
        R.push(0x18); // 829c3d: push 0x18
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 829c3f: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829c44: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 829c47: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829c4b: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x1f); // 829c4d: mov dword ptr [esp + 0xb64], 0x1f
        if (R.zf) { pc = 0x829c64; continue; } // 829c58: je 0x829c64
        pc = 0x829c5a; continue;
      case 0x829c5a:
        R.push((R.ebp >>> 0)); // 829c5a: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 829c5b: mov ecx, eax
        R.call(0x72b1d0, { n: 1, thisEcx: true, calleeClean: true }); // 829c5d: call 0x72b1d0
        pc = 0x829c66; continue; // 829c62: jmp 0x829c66
      case 0x829c64:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 829c64: xor eax, eax
        pc = 0x829c66; continue;
      case 0x829c66:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829c66: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 829c68: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xb6b7c8) | 0) >>> 0, (R.eax >>> 0)); // 829c6f: mov dword ptr [0xb6b7c8], eax
        if (R.zf) { pc = 0x82a7a4; continue; } // 829c74: je 0x82a7a4
        pc = 0x829c7a; continue;
      case 0x829c7a:
        R.push((R.ebp >>> 0)); // 829c7a: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 829c7b: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829c80: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 829c83: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 829c86: jl 0x82813f
        pc = 0x829c8c; continue;
      case 0x829c8c:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 829c8c: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x829ca2; continue; } // 829c92: je 0x829ca2
        pc = 0x829c94; continue;
      case 0x829c94:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 829c94: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 829c99: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 829c9c: jl 0x828162
        pc = 0x829ca2; continue;
      case 0x829ca2:
        R.push((R.edi >>> 0)); // 829ca2: push edi
        R.push((R.ebx >>> 0)); // 829ca3: push ebx
        R.ecx = (((R.esp + 0x238) | 0)) | 0; // 829ca4: lea ecx, [esp + 0x238]
        R.push(0x27); // 829cab: push 0x27
        R.push((R.ecx >>> 0)); // 829cad: push ecx
        R.ecx = (0xb74450) | 0; // 829cae: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 829cb3: call 0x802f80
        R.push(0x40); // 829cb8: push 0x40
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 829cba: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829cbf: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 829cc2: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829cc6: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x20); // 829cc8: mov dword ptr [esp + 0xb64], 0x20
        if (R.zf) { pc = 0x829cdf; continue; } // 829cd3: je 0x829cdf
        pc = 0x829cd5; continue;
      case 0x829cd5:
        R.push((R.ebp >>> 0)); // 829cd5: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 829cd6: mov ecx, eax
        R.call(0x5af630, { n: 1, thisEcx: true, calleeClean: true }); // 829cd8: call 0x5af630
        pc = 0x829ce1; continue; // 829cdd: jmp 0x829ce1
      case 0x829cdf:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 829cdf: xor eax, eax
        pc = 0x829ce1; continue;
      case 0x829ce1:
        R.m.w32(((0xae2a60) | 0) >>> 0, (R.eax >>> 0)); // 829ce1: mov dword ptr [0xae2a60], eax
        R.eax = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 829ce6: mov eax, dword ptr [0xb6b7c8]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829ceb: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 829ced: mov dword ptr [esp + 0xb64], edi
        if (R.zf) { pc = 0x82a7d6; continue; } // 829cf4: je 0x82a7d6
        pc = 0x829cfa; continue;
      case 0x829cfa:
        R.push((R.ebp >>> 0)); // 829cfa: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 829cfb: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829d00: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 829d03: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 829d06: jl 0x82813f
        pc = 0x829d0c; continue;
      case 0x829d0c:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 829d0c: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x829d22; continue; } // 829d12: je 0x829d22
        pc = 0x829d14; continue;
      case 0x829d14:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 829d14: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 829d19: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 829d1c: jl 0x828162
        pc = 0x829d22; continue;
      case 0x829d22:
        R.push((R.edi >>> 0)); // 829d22: push edi
        R.push((R.ebx >>> 0)); // 829d23: push ebx
        R.edx = (((R.esp + 0x238) | 0)) | 0; // 829d24: lea edx, [esp + 0x238]
        R.push(0x28); // 829d2b: push 0x28
        R.push((R.edx >>> 0)); // 829d2d: push edx
        R.ecx = (0xb74450) | 0; // 829d2e: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 829d33: call 0x802f80
        R.push(0x10); // 829d38: push 0x10
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 829d3a: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829d3f: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 829d42: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829d46: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x21); // 829d48: mov dword ptr [esp + 0xb64], 0x21
        if (R.zf) { pc = 0x829d5f; continue; } // 829d53: je 0x829d5f
        pc = 0x829d55; continue;
      case 0x829d55:
        R.push((R.ebp >>> 0)); // 829d55: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 829d56: mov ecx, eax
        R.call(0x79b580, { n: 1, thisEcx: true, calleeClean: true }); // 829d58: call 0x79b580
        pc = 0x829d61; continue; // 829d5d: jmp 0x829d61
      case 0x829d5f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 829d5f: xor eax, eax
        pc = 0x829d61; continue;
      case 0x829d61:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829d61: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 829d63: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xb74340) | 0) >>> 0, (R.eax >>> 0)); // 829d6a: mov dword ptr [0xb74340], eax
        if (R.zf) { pc = 0x82a809; continue; } // 829d6f: je 0x82a809
        pc = 0x829d75; continue;
      case 0x829d75:
        R.push((R.ebp >>> 0)); // 829d75: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 829d76: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829d7b: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 829d7e: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 829d81: jl 0x82813f
        pc = 0x829d87; continue;
      case 0x829d87:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 829d87: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x829d9d; continue; } // 829d8d: je 0x829d9d
        pc = 0x829d8f; continue;
      case 0x829d8f:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 829d8f: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 829d94: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 829d97: jl 0x828162
        pc = 0x829d9d; continue;
      case 0x829d9d:
        R.push((R.edi >>> 0)); // 829d9d: push edi
        R.push((R.ebx >>> 0)); // 829d9e: push ebx
        R.eax = (((R.esp + 0x238) | 0)) | 0; // 829d9f: lea eax, [esp + 0x238]
        R.push(0x29); // 829da6: push 0x29
        R.push((R.eax >>> 0)); // 829da8: push eax
        R.ecx = (0xb74450) | 0; // 829da9: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 829dae: call 0x802f80
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 829db3: mov ecx, dword ptr [0xdd7ef0]
        R.call(0x859dc0, { n: 0, thisEcx: true, calleeClean: false }); // 829db9: call 0x859dc0
        R.push((R.ebp >>> 0)); // 829dbe: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 829dbf: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829dc4: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 829dc7: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 829dca: jl 0x82813f
        pc = 0x829dd0; continue;
      case 0x829dd0:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 829dd0: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x829de6; continue; } // 829dd6: je 0x829de6
        pc = 0x829dd8; continue;
      case 0x829dd8:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 829dd8: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 829ddd: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 829de0: jl 0x828162
        pc = 0x829de6; continue;
      case 0x829de6:
        R.push((R.edi >>> 0)); // 829de6: push edi
        R.push((R.ebx >>> 0)); // 829de7: push ebx
        R.ecx = (((R.esp + 0x238) | 0)) | 0; // 829de8: lea ecx, [esp + 0x238]
        R.push(0x2a); // 829def: push 0x2a
        R.push((R.ecx >>> 0)); // 829df1: push ecx
        R.ecx = (0xb74450) | 0; // 829df2: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 829df7: call 0x802f80
        R.push(0x8); // 829dfc: push 8
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 829dfe: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829e03: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 829e06: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829e0a: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x22); // 829e0c: mov dword ptr [esp + 0xb64], 0x22
        if (R.zf) { pc = 0x829e23; continue; } // 829e17: je 0x829e23
        pc = 0x829e19; continue;
      case 0x829e19:
        R.push((R.ebp >>> 0)); // 829e19: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 829e1a: mov ecx, eax
        R.call(0x84b940, { n: 1, thisEcx: true, calleeClean: true }); // 829e1c: call 0x84b940
        pc = 0x829e25; continue; // 829e21: jmp 0x829e25
      case 0x829e23:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 829e23: xor eax, eax
        pc = 0x829e25; continue;
      case 0x829e25:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829e25: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 829e27: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xdd7ee4) | 0) >>> 0, (R.eax >>> 0)); // 829e2e: mov dword ptr [0xdd7ee4], eax
        if (R.zf) { pc = 0x82a83c; continue; } // 829e33: je 0x82a83c
        pc = 0x829e39; continue;
      case 0x829e39:
        R.push((R.ebp >>> 0)); // 829e39: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 829e3a: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829e3f: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 829e42: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 829e45: jl 0x82813f
        pc = 0x829e4b; continue;
      case 0x829e4b:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 829e4b: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x829e61; continue; } // 829e51: je 0x829e61
        pc = 0x829e53; continue;
      case 0x829e53:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 829e53: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 829e58: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 829e5b: jl 0x828162
        pc = 0x829e61; continue;
      case 0x829e61:
        R.push((R.edi >>> 0)); // 829e61: push edi
        R.push((R.ebx >>> 0)); // 829e62: push ebx
        R.edx = (((R.esp + 0x238) | 0)) | 0; // 829e63: lea edx, [esp + 0x238]
        R.push(0x2b); // 829e6a: push 0x2b
        R.push((R.edx >>> 0)); // 829e6c: push edx
        R.ecx = (0xb74450) | 0; // 829e6d: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 829e72: call 0x802f80
        R.push(0xc); // 829e77: push 0xc
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 829e79: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829e7e: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 829e81: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829e85: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x23); // 829e87: mov dword ptr [esp + 0xb64], 0x23
        if (R.zf) { pc = 0x829e9d; continue; } // 829e92: je 0x829e9d
        pc = 0x829e94; continue;
      case 0x829e94:
        R.ecx = ((R.eax >>> 0)) | 0; // 829e94: mov ecx, eax
        R.call(0x9226c0, { n: 0, thisEcx: true, calleeClean: false }); // 829e96: call 0x9226c0
        pc = 0x829e9f; continue; // 829e9b: jmp 0x829e9f
      case 0x829e9d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 829e9d: xor eax, eax
        pc = 0x829e9f; continue;
      case 0x829e9f:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829e9f: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 829ea1: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xde2f74) | 0) >>> 0, (R.eax >>> 0)); // 829ea8: mov dword ptr [0xde2f74], eax
        if (R.zf) { pc = 0x82a86e; continue; } // 829ead: je 0x82a86e
        pc = 0x829eb3; continue;
      case 0x829eb3:
        R.push((R.ebp >>> 0)); // 829eb3: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 829eb4: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829eb9: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 829ebc: cmp eax, 0x19
        if (R.cL) { pc = 0x82813f; continue; } // 829ebf: jl 0x82813f
        pc = 0x829ec5; continue;
      case 0x829ec5:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 829ec5: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x829edb; continue; } // 829ecb: je 0x829edb
        pc = 0x829ecd; continue;
      case 0x829ecd:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 829ecd: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 829ed2: cmp eax, 0x19
        if (R.cL) { pc = 0x828162; continue; } // 829ed5: jl 0x828162
        pc = 0x829edb; continue;
      case 0x829edb:
        R.push((R.edi >>> 0)); // 829edb: push edi
        R.push((R.ebx >>> 0)); // 829edc: push ebx
        R.eax = (((R.esp + 0x238) | 0)) | 0; // 829edd: lea eax, [esp + 0x238]
        R.push(0x2c); // 829ee4: push 0x2c
        R.push((R.eax >>> 0)); // 829ee6: push eax
        R.ecx = (0xb74450) | 0; // 829ee7: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 829eec: call 0x802f80
        R.push(0x688f); // 829ef1: push 0x688f
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 829ef6: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829efb: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 829efe: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829f02: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x24); // 829f04: mov dword ptr [esp + 0xb64], 0x24
        if (R.zf) { pc = 0x829f1b; continue; } // 829f0f: je 0x829f1b
        pc = 0x829f11; continue;
      case 0x829f11:
        R.push((R.ebp >>> 0)); // 829f11: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 829f12: mov ecx, eax
        R.call(0x8b0ec0, { n: 1, thisEcx: true, calleeClean: true }); // 829f14: call 0x8b0ec0
        pc = 0x829f1d; continue; // 829f19: jmp 0x829f1d
      case 0x829f1b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 829f1b: xor eax, eax
        pc = 0x829f1d; continue;
      case 0x829f1d:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829f1d: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 829f1f: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xde1f44) | 0) >>> 0, (R.eax >>> 0)); // 829f26: mov dword ptr [0xde1f44], eax
        if (R.zf) { pc = 0x82a8a1; continue; } // 829f2b: je 0x82a8a1
        pc = 0x829f31; continue;
      case 0x829f31:
        R.push((R.ebp >>> 0)); // 829f31: push ebp
        R.call(0x7a1820, { n: 1, thisEcx: false, calleeClean: false }); // 829f32: call 0x7a1820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829f37: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 829f3a: cmp eax, 0x19
        if (R.cL) { pc = 0x82a8d1; continue; } // 829f3d: jl 0x82a8d1
        pc = 0x829f43; continue;
      case 0x829f43:
        R.sub(R.m.u32(((0x9cd1fc) | 0) >>> 0), (R.ebp >>> 0), 32); // 829f43: cmp dword ptr [0x9cd1fc], ebp
        if (R.zf) { pc = 0x829f59; continue; } // 829f49: je 0x829f59
        pc = 0x829f4b; continue;
      case 0x829f4b:
        R.call(0x7a1710, { n: 0, thisEcx: false, calleeClean: false }); // 829f4b: call 0x7a1710
        R.sub((R.eax >>> 0), 0x19, 32); // 829f50: cmp eax, 0x19
        if (R.cL) { pc = 0x82a8e2; continue; } // 829f53: jl 0x82a8e2
        pc = 0x829f59; continue;
      case 0x829f59:
        R.push((R.edi >>> 0)); // 829f59: push edi
        R.push((R.ebx >>> 0)); // 829f5a: push ebx
        R.ecx = (((R.esp + 0x238) | 0)) | 0; // 829f5b: lea ecx, [esp + 0x238]
        R.push(0x2c); // 829f62: push 0x2c
        R.push((R.ecx >>> 0)); // 829f64: push ecx
        R.ecx = (0xb74450) | 0; // 829f65: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 829f6a: call 0x802f80
        R.push(0xa); // 829f6f: push 0xa
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 829f71: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829f76: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 829f79: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829f7d: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, 0x25); // 829f7f: mov dword ptr [esp + 0xb64], 0x25
        if (R.zf) { pc = 0x829f9c; continue; } // 829f8a: je 0x829f9c
        pc = 0x829f8c; continue;
      case 0x829f8c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((0x9b5984) | 0) >>> 0)) & 0xff) << 0)) | 0; // 829f8c: mov dl, byte ptr [0x9b5984]
        R.ecx = ((R.eax >>> 0)) | 0; // 829f92: mov ecx, eax
        R.push((R.edx >>> 0)); // 829f94: push edx
        R.call(0x7da190, { n: 1, thisEcx: true, calleeClean: true }); // 829f95: call 0x7da190
        pc = 0x829f9e; continue; // 829f9a: jmp 0x829f9e
      case 0x829f9c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 829f9c: xor eax, eax
        pc = 0x829f9e; continue;
      case 0x829f9e:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 829f9e: cmp eax, ebp
        R.m.w32(((R.esp + 0xb64) | 0) >>> 0, (R.edi >>> 0)); // 829fa0: mov dword ptr [esp + 0xb64], edi
        R.m.w32(((0xb74430) | 0) >>> 0, (R.eax >>> 0)); // 829fa7: mov dword ptr [0xb74430], eax
        if (R.zf) { pc = 0x82a8f3; continue; } // 829fac: je 0x82a8f3
        pc = 0x829fb2; continue;
      case 0x829fb2:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 829fb2: mov eax, dword ptr [esp + 0x14]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 829fb6: xor ebp, ebp
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 829fb8: or esi, 0xffffffff
        R.edi = (0x1) | 0; // 829fbb: mov edi, 1
        pc = 0x829fcb; continue; // 829fc0: jmp 0x829fcb
      case 0x829fc2:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 829fc2: cmp eax, edi
        if (!R.zf) { pc = 0x829fcb; continue; } // 829fc4: jne 0x829fcb
        pc = 0x829fc6; continue;
      case 0x829fc6:
        R.ebx = (0x2c) | 0; // 829fc6: mov ebx, 0x2c
        pc = 0x829fcb; continue;
      case 0x829fcb:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 829fcb: inc eax
        R.sub((R.eax >>> 0), 0x2, 32); // 829fcc: cmp eax, 2
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 829fcf: mov dword ptr [esp + 0x14], eax
        if (R.cLE) { pc = 0x8288c3; continue; } // 829fd3: jle 0x8288c3
        pc = 0x829fd9; continue;
      case 0x829fd9:
        R.call(0x5cc850, { n: 0, thisEcx: false, calleeClean: false }); // 829fd9: call 0x5cc850
        R.push(0xa80340); // 829fde: push 0xa80340
        R.m.w32(((0xdd711c) | 0) >>> 0, (R.edi >>> 0)); // 829fe3: mov dword ptr [0xdd711c], edi
        R.m.w32(((0xdd7130) | 0) >>> 0, (R.ebp >>> 0)); // 829fe9: mov dword ptr [0xdd7130], ebp
        R.call(0x90c120, { n: 1, thisEcx: false, calleeClean: false }); // 829fef: call 0x90c120
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 829ff4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 829ff7: test eax, eax
        if (!R.zf) { pc = 0x82a998; continue; } // 829ff9: jne 0x82a998
        pc = 0x829fff; continue;
      case 0x829fff:
        R.edx = (((R.esp + 0x3d0) | 0)) | 0; // 829fff: lea edx, [esp + 0x3d0]
        R.push((R.edx >>> 0)); // 82a006: push edx
        R.push(0xc8); // 82a007: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 82a00c: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 82a012: test eax, eax
        if (R.zf) { pc = 0x82a998; continue; } // 82a014: je 0x82a998
        pc = 0x82a01a; continue;
      case 0x82a01a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3d0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 82a01a: mov al, byte ptr [esp + 0x3d0]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 82a021: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 82a023: test al, al
        if (R.zf) { pc = 0x82a998; continue; } // 82a025: je 0x82a998
        pc = 0x82a02b; continue;
      case 0x82a02b:
        R.edi = (0x5858e8) | 0; // 82a02b: mov edi, dword ptr [0x967100]
        R.esi = (((R.esp + 0x3d0) | 0)) | 0; // 82a031: lea esi, [esp + 0x3d0]
        pc = 0x82a038; continue;
      case 0x82a038:
        R.push((R.esi >>> 0)); // 82a038: push esi
        R.callInd((R.edi >>> 0)); // 82a039: call edi
        R.sub((R.eax >>> 0), 0x5, 32); // 82a03b: cmp eax, 5
        if (!R.zf) { pc = 0x82a098; continue; } // 82a03e: jne 0x82a098
        pc = 0x82a040; continue;
      case 0x82a040:
        R.push(0x65); // 82a040: push 0x65
        R.push(0x78); // 82a042: push 0x78
        R.push(0x65); // 82a044: push 0x65
        R.push(0x2e); // 82a046: push 0x2e
        R.push(0x32); // 82a048: push 0x32
        R.push(0x30); // 82a04a: push 0x30
        R.push(0x31); // 82a04c: push 0x31
        R.push(0x30); // 82a04e: push 0x30
        R.push(0x6d); // 82a050: push 0x6d
        R.push(0x63); // 82a052: push 0x63
        R.push((R.esi >>> 0)); // 82a054: push esi
        R.eax = (((R.esp + 0x758) | 0)) | 0; // 82a055: lea eax, [esp + 0x758]
        R.push(0x987e00); // 82a05c: push 0x987e00
        R.push((R.eax >>> 0)); // 82a061: push eax
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 82a062: call 0x944c9f
        R.ecx = (((R.esp + 0xa7c) | 0)) | 0; // 82a067: lea ecx, [esp + 0xa7c]
        R.push((R.ebp >>> 0)); // 82a06e: push ebp
        R.edx = (((R.esp + 0x764) | 0)) | 0; // 82a06f: lea edx, [esp + 0x764]
        R.push((R.ecx >>> 0)); // 82a076: push ecx
        R.push((R.edx >>> 0)); // 82a077: push edx
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 82a078: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 82a07d: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 82a080: test eax, eax
        if (R.zf) { pc = 0x82a953; continue; } // 82a082: je 0x82a953
        pc = 0x82a088; continue;
      case 0x82a088:
        R.eax = (((R.esp + 0xa48) | 0)) | 0; // 82a088: lea eax, [esp + 0xa48]
        R.push((R.eax >>> 0)); // 82a08f: push eax
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 82a090: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 82a095: add esp, 4
        pc = 0x82a098; continue;
      case 0x82a098:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 82a098: add bl, 4
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 82a09b: movsx ecx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.ecx + 0x3d0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 82a09e: mov al, byte ptr [esp + ecx + 0x3d0]
        R.esi = (((R.esp + R.ecx + 0x3d0) | 0)) | 0; // 82a0a5: lea esi, [esp + ecx + 0x3d0]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 82a0ac: test al, al
        if (!R.zf) { pc = 0x82a038; continue; } // 82a0ae: jne 0x82a038
        pc = 0x82a0b0; continue;
      case 0x82a0b0:
        pc = 0x82a993; continue; // 82a0b0: jmp 0x82a993
      case 0x82a0b5:
        R.m.w32(((0xdd7134) | 0) >>> 0, (R.edi >>> 0)); // 82a0b5: mov dword ptr [0xdd7134], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 82a0bb: xor eax, eax
        pc = 0x82a99a; continue; // 82a0bd: jmp 0x82a99a
      case 0x82a0c2:
        R.m.w32(((0xdd7138) | 0) >>> 0, (R.edi >>> 0)); // 82a0c2: mov dword ptr [0xdd7138], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 82a0c8: xor eax, eax
        pc = 0x82a99a; continue; // 82a0ca: jmp 0x82a99a
      case 0x82a0cf:
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a0cf: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a0d6: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 82a0da: push eax
        R.push((R.ecx >>> 0)); // 82a0db: push ecx
        R.push((R.ebp >>> 0)); // 82a0dc: push ebp
        R.push((R.ebp >>> 0)); // 82a0dd: push ebp
        R.push(0xa801dc); // 82a0de: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a0e3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a0e8: add esp, 0x14
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a0eb: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a0f2: lea eax, [esp + 0x2c]
        R.push(0x1f6d); // 82a0f6: push 0x1f6d
        R.push((R.edx >>> 0)); // 82a0fb: push edx
        R.push((R.eax >>> 0)); // 82a0fc: push eax
        pc = 0x82a921; continue; // 82a0fd: jmp 0x82a921
      case 0x82a102:
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a102: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a109: lea edx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 82a10d: push ecx
        R.push((R.edx >>> 0)); // 82a10e: push edx
        R.push((R.ebp >>> 0)); // 82a10f: push ebp
        R.push((R.ebp >>> 0)); // 82a110: push ebp
        R.push(0xa801dc); // 82a111: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a116: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a11b: add esp, 0x14
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a11e: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a125: lea ecx, [esp + 0x2c]
        R.push(0x1f82); // 82a129: push 0x1f82
        R.push((R.eax >>> 0)); // 82a12e: push eax
        pc = 0x82a920; continue; // 82a12f: jmp 0x82a920
      case 0x82a134:
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a134: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a13b: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 82a13f: push edx
        R.push((R.eax >>> 0)); // 82a140: push eax
        R.push((R.ebp >>> 0)); // 82a141: push ebp
        R.push((R.ebp >>> 0)); // 82a142: push ebp
        R.push(0xa801dc); // 82a143: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a148: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a14d: add esp, 0x14
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a150: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a157: lea edx, [esp + 0x2c]
        R.push(0x1f97); // 82a15b: push 0x1f97
        R.push((R.ecx >>> 0)); // 82a160: push ecx
        R.push((R.edx >>> 0)); // 82a161: push edx
        pc = 0x82a921; continue; // 82a162: jmp 0x82a921
      case 0x82a167:
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a167: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a16e: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 82a172: push eax
        R.push((R.ecx >>> 0)); // 82a173: push ecx
        R.push((R.ebp >>> 0)); // 82a174: push ebp
        R.push((R.ebp >>> 0)); // 82a175: push ebp
        R.push(0xa801dc); // 82a176: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a17b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a180: add esp, 0x14
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a183: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a18a: lea eax, [esp + 0x2c]
        R.push(0x1fac); // 82a18e: push 0x1fac
        R.push((R.edx >>> 0)); // 82a193: push edx
        R.push((R.eax >>> 0)); // 82a194: push eax
        pc = 0x82a921; continue; // 82a195: jmp 0x82a921
      case 0x82a19a:
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a19a: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a1a1: lea edx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 82a1a5: push ecx
        R.push((R.edx >>> 0)); // 82a1a6: push edx
        R.push((R.ebp >>> 0)); // 82a1a7: push ebp
        R.push((R.ebp >>> 0)); // 82a1a8: push ebp
        R.push(0xa801dc); // 82a1a9: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a1ae: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a1b3: add esp, 0x14
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a1b6: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a1bd: lea ecx, [esp + 0x2c]
        R.push(0x1fc1); // 82a1c1: push 0x1fc1
        R.push((R.eax >>> 0)); // 82a1c6: push eax
        pc = 0x82a920; continue; // 82a1c7: jmp 0x82a920
      case 0x82a1cc:
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a1cc: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a1d3: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 82a1d7: push edx
        R.push((R.eax >>> 0)); // 82a1d8: push eax
        R.push((R.ebp >>> 0)); // 82a1d9: push ebp
        R.push((R.ebp >>> 0)); // 82a1da: push ebp
        R.push(0xa801dc); // 82a1db: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a1e0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a1e5: add esp, 0x14
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a1e8: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a1ef: lea edx, [esp + 0x2c]
        R.push(0x1fd6); // 82a1f3: push 0x1fd6
        R.push((R.ecx >>> 0)); // 82a1f8: push ecx
        R.push((R.edx >>> 0)); // 82a1f9: push edx
        pc = 0x82a921; continue; // 82a1fa: jmp 0x82a921
      case 0x82a1ff:
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a1ff: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a206: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 82a20a: push eax
        R.push((R.ecx >>> 0)); // 82a20b: push ecx
        R.push((R.ebp >>> 0)); // 82a20c: push ebp
        R.push((R.ebp >>> 0)); // 82a20d: push ebp
        R.push(0xa801dc); // 82a20e: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a213: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a218: add esp, 0x14
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a21b: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a222: lea eax, [esp + 0x2c]
        R.push(0x1feb); // 82a226: push 0x1feb
        R.push((R.edx >>> 0)); // 82a22b: push edx
        R.push((R.eax >>> 0)); // 82a22c: push eax
        pc = 0x82a921; continue; // 82a22d: jmp 0x82a921
      case 0x82a232:
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a232: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a239: lea edx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 82a23d: push ecx
        R.push((R.edx >>> 0)); // 82a23e: push edx
        R.push((R.ebp >>> 0)); // 82a23f: push ebp
        R.push((R.ebp >>> 0)); // 82a240: push ebp
        R.push(0xa801dc); // 82a241: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a246: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a24b: add esp, 0x14
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a24e: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a255: lea ecx, [esp + 0x2c]
        R.push(0x2000); // 82a259: push 0x2000
        R.push((R.eax >>> 0)); // 82a25e: push eax
        pc = 0x82a920; continue; // 82a25f: jmp 0x82a920
      case 0x82a264:
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a264: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a26b: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 82a26f: push edx
        R.push((R.eax >>> 0)); // 82a270: push eax
        R.push((R.ebp >>> 0)); // 82a271: push ebp
        R.push((R.ebp >>> 0)); // 82a272: push ebp
        R.push(0xa801dc); // 82a273: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a278: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a27d: add esp, 0x14
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a280: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a287: lea edx, [esp + 0x2c]
        R.push(0x2015); // 82a28b: push 0x2015
        R.push((R.ecx >>> 0)); // 82a290: push ecx
        R.push((R.edx >>> 0)); // 82a291: push edx
        pc = 0x82a921; continue; // 82a292: jmp 0x82a921
      case 0x82a297:
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a297: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a29e: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 82a2a2: push eax
        R.push((R.ecx >>> 0)); // 82a2a3: push ecx
        R.push((R.ebp >>> 0)); // 82a2a4: push ebp
        R.push((R.ebp >>> 0)); // 82a2a5: push ebp
        R.push(0xa801dc); // 82a2a6: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a2ab: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a2b0: add esp, 0x14
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a2b3: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a2ba: lea eax, [esp + 0x2c]
        R.push(0x2037); // 82a2be: push 0x2037
        R.push((R.edx >>> 0)); // 82a2c3: push edx
        R.push((R.eax >>> 0)); // 82a2c4: push eax
        pc = 0x82a921; continue; // 82a2c5: jmp 0x82a921
      case 0x82a2ca:
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a2ca: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a2d1: lea edx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 82a2d5: push ecx
        R.push((R.edx >>> 0)); // 82a2d6: push edx
        R.push((R.ebp >>> 0)); // 82a2d7: push ebp
        R.push((R.ebp >>> 0)); // 82a2d8: push ebp
        R.push(0xa801dc); // 82a2d9: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a2de: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a2e3: add esp, 0x14
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a2e6: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a2ed: lea ecx, [esp + 0x2c]
        R.push(0x204c); // 82a2f1: push 0x204c
        R.push((R.eax >>> 0)); // 82a2f6: push eax
        pc = 0x82a920; continue; // 82a2f7: jmp 0x82a920
      case 0x82a2fc:
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a2fc: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a303: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 82a307: push edx
        R.push((R.eax >>> 0)); // 82a308: push eax
        R.push((R.ebp >>> 0)); // 82a309: push ebp
        R.push((R.ebp >>> 0)); // 82a30a: push ebp
        R.push(0xa801dc); // 82a30b: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a310: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a315: add esp, 0x14
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a318: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a31f: lea edx, [esp + 0x2c]
        R.push(0x2061); // 82a323: push 0x2061
        R.push((R.ecx >>> 0)); // 82a328: push ecx
        R.push((R.edx >>> 0)); // 82a329: push edx
        pc = 0x82a921; continue; // 82a32a: jmp 0x82a921
      case 0x82a32f:
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a32f: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a336: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 82a33a: push eax
        R.push((R.ecx >>> 0)); // 82a33b: push ecx
        R.push((R.ebp >>> 0)); // 82a33c: push ebp
        R.push((R.ebp >>> 0)); // 82a33d: push ebp
        R.push(0xa801dc); // 82a33e: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a343: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a348: add esp, 0x14
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a34b: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a352: lea eax, [esp + 0x2c]
        R.push(0x2076); // 82a356: push 0x2076
        R.push((R.edx >>> 0)); // 82a35b: push edx
        R.push((R.eax >>> 0)); // 82a35c: push eax
        pc = 0x82a921; continue; // 82a35d: jmp 0x82a921
      case 0x82a362:
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a362: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a369: lea edx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 82a36d: push ecx
        R.push((R.edx >>> 0)); // 82a36e: push edx
        R.push((R.ebp >>> 0)); // 82a36f: push ebp
        R.push((R.ebp >>> 0)); // 82a370: push ebp
        R.push(0xa801dc); // 82a371: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a376: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a37b: add esp, 0x14
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a37e: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a385: lea ecx, [esp + 0x2c]
        R.push(0x208b); // 82a389: push 0x208b
        R.push((R.eax >>> 0)); // 82a38e: push eax
        pc = 0x82a920; continue; // 82a38f: jmp 0x82a920
      case 0x82a394:
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a394: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a39b: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 82a39f: push edx
        R.push((R.eax >>> 0)); // 82a3a0: push eax
        R.push((R.ebp >>> 0)); // 82a3a1: push ebp
        R.push((R.ebp >>> 0)); // 82a3a2: push ebp
        R.push(0xa801dc); // 82a3a3: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a3a8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a3ad: add esp, 0x14
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a3b0: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a3b7: lea edx, [esp + 0x2c]
        R.push(0x20a0); // 82a3bb: push 0x20a0
        R.push((R.ecx >>> 0)); // 82a3c0: push ecx
        R.push((R.edx >>> 0)); // 82a3c1: push edx
        pc = 0x82a921; continue; // 82a3c2: jmp 0x82a921
      case 0x82a3c7:
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a3c7: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a3ce: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 82a3d2: push eax
        R.push((R.ecx >>> 0)); // 82a3d3: push ecx
        R.push((R.ebp >>> 0)); // 82a3d4: push ebp
        R.push((R.ebp >>> 0)); // 82a3d5: push ebp
        R.push(0xa801dc); // 82a3d6: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a3db: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a3e0: add esp, 0x14
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a3e3: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a3ea: lea eax, [esp + 0x2c]
        R.push(0x20b5); // 82a3ee: push 0x20b5
        R.push((R.edx >>> 0)); // 82a3f3: push edx
        R.push((R.eax >>> 0)); // 82a3f4: push eax
        pc = 0x82a921; continue; // 82a3f5: jmp 0x82a921
      case 0x82a3fa:
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a3fa: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a401: lea edx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 82a405: push ecx
        R.push((R.edx >>> 0)); // 82a406: push edx
        R.push((R.ebp >>> 0)); // 82a407: push ebp
        R.push((R.ebp >>> 0)); // 82a408: push ebp
        R.push(0xa801dc); // 82a409: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a40e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a413: add esp, 0x14
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a416: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a41d: lea ecx, [esp + 0x2c]
        R.push(0x20c9); // 82a421: push 0x20c9
        R.push((R.eax >>> 0)); // 82a426: push eax
        pc = 0x82a920; continue; // 82a427: jmp 0x82a920
      case 0x82a42c:
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a42c: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a433: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 82a437: push edx
        R.push((R.eax >>> 0)); // 82a438: push eax
        R.push((R.ebp >>> 0)); // 82a439: push ebp
        R.push((R.ebp >>> 0)); // 82a43a: push ebp
        R.push(0xa801dc); // 82a43b: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a440: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a445: add esp, 0x14
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a448: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a44f: lea edx, [esp + 0x2c]
        R.push(0x20dd); // 82a453: push 0x20dd
        R.push((R.ecx >>> 0)); // 82a458: push ecx
        R.push((R.edx >>> 0)); // 82a459: push edx
        pc = 0x82a921; continue; // 82a45a: jmp 0x82a921
      case 0x82a45f:
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a45f: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a466: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 82a46a: push eax
        R.push((R.ecx >>> 0)); // 82a46b: push ecx
        R.push((R.ebp >>> 0)); // 82a46c: push ebp
        R.push((R.ebp >>> 0)); // 82a46d: push ebp
        R.push(0xa801dc); // 82a46e: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a473: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a478: add esp, 0x14
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a47b: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a482: lea eax, [esp + 0x2c]
        R.push(0x20f1); // 82a486: push 0x20f1
        R.push((R.edx >>> 0)); // 82a48b: push edx
        R.push((R.eax >>> 0)); // 82a48c: push eax
        pc = 0x82a921; continue; // 82a48d: jmp 0x82a921
      case 0x82a492:
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a492: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a499: lea edx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 82a49d: push ecx
        R.push((R.edx >>> 0)); // 82a49e: push edx
        R.push((R.ebp >>> 0)); // 82a49f: push ebp
        R.push((R.ebp >>> 0)); // 82a4a0: push ebp
        R.push(0xa801dc); // 82a4a1: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a4a6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a4ab: add esp, 0x14
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a4ae: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a4b5: lea ecx, [esp + 0x2c]
        R.push(0x2104); // 82a4b9: push 0x2104
        R.push((R.eax >>> 0)); // 82a4be: push eax
        pc = 0x82a920; continue; // 82a4bf: jmp 0x82a920
      case 0x82a4c4:
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a4c4: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a4cb: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 82a4cf: push edx
        R.push((R.eax >>> 0)); // 82a4d0: push eax
        R.push((R.ebp >>> 0)); // 82a4d1: push ebp
        R.push((R.ebp >>> 0)); // 82a4d2: push ebp
        R.push(0xa801dc); // 82a4d3: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a4d8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a4dd: add esp, 0x14
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a4e0: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a4e7: lea edx, [esp + 0x2c]
        R.push(0x2119); // 82a4eb: push 0x2119
        R.push((R.ecx >>> 0)); // 82a4f0: push ecx
        R.push((R.edx >>> 0)); // 82a4f1: push edx
        pc = 0x82a921; continue; // 82a4f2: jmp 0x82a921
      case 0x82a4f7:
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a4f7: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a4fe: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 82a502: push eax
        R.push((R.ecx >>> 0)); // 82a503: push ecx
        R.push((R.ebp >>> 0)); // 82a504: push ebp
        R.push((R.ebp >>> 0)); // 82a505: push ebp
        R.push(0xa801dc); // 82a506: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a50b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a510: add esp, 0x14
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a513: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a51a: lea eax, [esp + 0x2c]
        R.push(0x212e); // 82a51e: push 0x212e
        R.push((R.edx >>> 0)); // 82a523: push edx
        R.push((R.eax >>> 0)); // 82a524: push eax
        pc = 0x82a921; continue; // 82a525: jmp 0x82a921
      case 0x82a52a:
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a52a: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a531: lea edx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 82a535: push ecx
        R.push((R.edx >>> 0)); // 82a536: push edx
        R.push((R.ebp >>> 0)); // 82a537: push ebp
        R.push((R.ebp >>> 0)); // 82a538: push ebp
        R.push(0xa801dc); // 82a539: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a53e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a543: add esp, 0x14
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a546: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a54d: lea ecx, [esp + 0x2c]
        R.push(0x2143); // 82a551: push 0x2143
        R.push((R.eax >>> 0)); // 82a556: push eax
        pc = 0x82a920; continue; // 82a557: jmp 0x82a920
      case 0x82a55c:
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a55c: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a563: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 82a567: push edx
        R.push((R.eax >>> 0)); // 82a568: push eax
        R.push((R.ebp >>> 0)); // 82a569: push ebp
        R.push((R.ebp >>> 0)); // 82a56a: push ebp
        R.push(0xa801dc); // 82a56b: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a570: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a575: add esp, 0x14
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a578: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a57f: lea edx, [esp + 0x2c]
        R.push(0x2158); // 82a583: push 0x2158
        R.push((R.ecx >>> 0)); // 82a588: push ecx
        R.push((R.edx >>> 0)); // 82a589: push edx
        pc = 0x82a921; continue; // 82a58a: jmp 0x82a921
      case 0x82a58f:
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a58f: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a596: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 82a59a: push eax
        R.push((R.ecx >>> 0)); // 82a59b: push ecx
        R.push((R.ebp >>> 0)); // 82a59c: push ebp
        R.push((R.ebp >>> 0)); // 82a59d: push ebp
        R.push(0xa801dc); // 82a59e: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a5a3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a5a8: add esp, 0x14
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a5ab: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a5b2: lea eax, [esp + 0x2c]
        R.push(0x216d); // 82a5b6: push 0x216d
        R.push((R.edx >>> 0)); // 82a5bb: push edx
        R.push((R.eax >>> 0)); // 82a5bc: push eax
        pc = 0x82a921; continue; // 82a5bd: jmp 0x82a921
      case 0x82a5c2:
        R.m.w32(((0xdd7134) | 0) >>> 0, (R.esi >>> 0)); // 82a5c2: mov dword ptr [0xdd7134], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 82a5c8: xor eax, eax
        pc = 0x82a99a; continue; // 82a5ca: jmp 0x82a99a
      case 0x82a5cf:
        R.m.w32(((0xdd7138) | 0) >>> 0, (R.esi >>> 0)); // 82a5cf: mov dword ptr [0xdd7138], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 82a5d5: xor eax, eax
        pc = 0x82a99a; continue; // 82a5d7: jmp 0x82a99a
      case 0x82a5dc:
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a5dc: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a5e3: lea edx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 82a5e7: push ecx
        R.push((R.edx >>> 0)); // 82a5e8: push edx
        R.push((R.ebp >>> 0)); // 82a5e9: push ebp
        R.push((R.ebp >>> 0)); // 82a5ea: push ebp
        R.push(0xa801dc); // 82a5eb: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a5f0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a5f5: add esp, 0x14
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a5f8: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a5ff: lea ecx, [esp + 0x2c]
        R.push(0x2182); // 82a603: push 0x2182
        R.push((R.eax >>> 0)); // 82a608: push eax
        pc = 0x82a920; continue; // 82a609: jmp 0x82a920
      case 0x82a60e:
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a60e: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a615: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 82a619: push edx
        R.push((R.eax >>> 0)); // 82a61a: push eax
        R.push((R.ebp >>> 0)); // 82a61b: push ebp
        R.push((R.ebp >>> 0)); // 82a61c: push ebp
        R.push(0xa801dc); // 82a61d: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a622: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a627: add esp, 0x14
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a62a: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a631: lea edx, [esp + 0x2c]
        R.push(0x2193); // 82a635: push 0x2193
        R.push((R.ecx >>> 0)); // 82a63a: push ecx
        R.push((R.edx >>> 0)); // 82a63b: push edx
        pc = 0x82a921; continue; // 82a63c: jmp 0x82a921
      case 0x82a641:
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a641: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a648: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 82a64c: push eax
        R.push((R.ecx >>> 0)); // 82a64d: push ecx
        R.push((R.ebp >>> 0)); // 82a64e: push ebp
        R.push((R.ebp >>> 0)); // 82a64f: push ebp
        R.push(0xa801dc); // 82a650: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a655: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a65a: add esp, 0x14
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a65d: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a664: lea eax, [esp + 0x2c]
        R.push(0x21a7); // 82a668: push 0x21a7
        R.push((R.edx >>> 0)); // 82a66d: push edx
        R.push((R.eax >>> 0)); // 82a66e: push eax
        pc = 0x82a921; continue; // 82a66f: jmp 0x82a921
      case 0x82a674:
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a674: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a67b: lea edx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 82a67f: push ecx
        R.push((R.edx >>> 0)); // 82a680: push edx
        R.push((R.ebp >>> 0)); // 82a681: push ebp
        R.push((R.ebp >>> 0)); // 82a682: push ebp
        R.push(0xa801dc); // 82a683: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a688: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a68d: add esp, 0x14
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a690: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a697: lea ecx, [esp + 0x2c]
        R.push(0x21bc); // 82a69b: push 0x21bc
        R.push((R.eax >>> 0)); // 82a6a0: push eax
        pc = 0x82a920; continue; // 82a6a1: jmp 0x82a920
      case 0x82a6a6:
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a6a6: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a6ad: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 82a6b1: push edx
        R.push((R.eax >>> 0)); // 82a6b2: push eax
        R.push((R.ebp >>> 0)); // 82a6b3: push ebp
        R.push((R.ebp >>> 0)); // 82a6b4: push ebp
        R.push(0xa801dc); // 82a6b5: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a6ba: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a6bf: add esp, 0x14
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a6c2: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a6c9: lea edx, [esp + 0x2c]
        R.push(0x21e1); // 82a6cd: push 0x21e1
        R.push((R.ecx >>> 0)); // 82a6d2: push ecx
        R.push((R.edx >>> 0)); // 82a6d3: push edx
        pc = 0x82a921; continue; // 82a6d4: jmp 0x82a921
      case 0x82a6d9:
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a6d9: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a6e0: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 82a6e4: push eax
        R.push((R.ecx >>> 0)); // 82a6e5: push ecx
        R.push((R.ebp >>> 0)); // 82a6e6: push ebp
        R.push((R.ebp >>> 0)); // 82a6e7: push ebp
        R.push(0xa801dc); // 82a6e8: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a6ed: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a6f2: add esp, 0x14
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a6f5: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a6fc: lea eax, [esp + 0x2c]
        R.push(0x21f6); // 82a700: push 0x21f6
        R.push((R.edx >>> 0)); // 82a705: push edx
        R.push((R.eax >>> 0)); // 82a706: push eax
        pc = 0x82a921; continue; // 82a707: jmp 0x82a921
      case 0x82a70c:
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a70c: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a713: lea edx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 82a717: push ecx
        R.push((R.edx >>> 0)); // 82a718: push edx
        R.push((R.ebp >>> 0)); // 82a719: push ebp
        R.push((R.ebp >>> 0)); // 82a71a: push ebp
        R.push(0xa801dc); // 82a71b: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a720: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a725: add esp, 0x14
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a728: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a72f: lea ecx, [esp + 0x2c]
        R.push(0x221e); // 82a733: push 0x221e
        R.push((R.eax >>> 0)); // 82a738: push eax
        pc = 0x82a920; continue; // 82a739: jmp 0x82a920
      case 0x82a73e:
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a73e: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a745: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 82a749: push edx
        R.push((R.eax >>> 0)); // 82a74a: push eax
        R.push((R.ebp >>> 0)); // 82a74b: push ebp
        R.push((R.ebp >>> 0)); // 82a74c: push ebp
        R.push(0xa801dc); // 82a74d: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a752: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a757: add esp, 0x14
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a75a: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a761: lea edx, [esp + 0x2c]
        R.push(0x2243); // 82a765: push 0x2243
        R.push((R.ecx >>> 0)); // 82a76a: push ecx
        R.push((R.edx >>> 0)); // 82a76b: push edx
        pc = 0x82a921; continue; // 82a76c: jmp 0x82a921
      case 0x82a771:
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a771: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a778: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 82a77c: push eax
        R.push((R.ecx >>> 0)); // 82a77d: push ecx
        R.push((R.ebp >>> 0)); // 82a77e: push ebp
        R.push((R.ebp >>> 0)); // 82a77f: push ebp
        R.push(0xa801dc); // 82a780: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a785: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a78a: add esp, 0x14
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a78d: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a794: lea eax, [esp + 0x2c]
        R.push(0x2258); // 82a798: push 0x2258
        R.push((R.edx >>> 0)); // 82a79d: push edx
        R.push((R.eax >>> 0)); // 82a79e: push eax
        pc = 0x82a921; continue; // 82a79f: jmp 0x82a921
      case 0x82a7a4:
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a7a4: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a7ab: lea edx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 82a7af: push ecx
        R.push((R.edx >>> 0)); // 82a7b0: push edx
        R.push((R.ebp >>> 0)); // 82a7b1: push ebp
        R.push((R.ebp >>> 0)); // 82a7b2: push ebp
        R.push(0xa801dc); // 82a7b3: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a7b8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a7bd: add esp, 0x14
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a7c0: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a7c7: lea ecx, [esp + 0x2c]
        R.push(0x226d); // 82a7cb: push 0x226d
        R.push((R.eax >>> 0)); // 82a7d0: push eax
        pc = 0x82a920; continue; // 82a7d1: jmp 0x82a920
      case 0x82a7d6:
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a7d6: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a7dd: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 82a7e1: push edx
        R.push((R.eax >>> 0)); // 82a7e2: push eax
        R.push((R.ebp >>> 0)); // 82a7e3: push ebp
        R.push((R.ebp >>> 0)); // 82a7e4: push ebp
        R.push(0xa801dc); // 82a7e5: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a7ea: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a7ef: add esp, 0x14
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a7f2: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a7f9: lea edx, [esp + 0x2c]
        R.push(0x2282); // 82a7fd: push 0x2282
        R.push((R.ecx >>> 0)); // 82a802: push ecx
        R.push((R.edx >>> 0)); // 82a803: push edx
        pc = 0x82a921; continue; // 82a804: jmp 0x82a921
      case 0x82a809:
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a809: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a810: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 82a814: push eax
        R.push((R.ecx >>> 0)); // 82a815: push ecx
        R.push((R.ebp >>> 0)); // 82a816: push ebp
        R.push((R.ebp >>> 0)); // 82a817: push ebp
        R.push(0xa801dc); // 82a818: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a81d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a822: add esp, 0x14
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a825: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a82c: lea eax, [esp + 0x2c]
        R.push(0x2297); // 82a830: push 0x2297
        R.push((R.edx >>> 0)); // 82a835: push edx
        R.push((R.eax >>> 0)); // 82a836: push eax
        pc = 0x82a921; continue; // 82a837: jmp 0x82a921
      case 0x82a83c:
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a83c: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a843: lea edx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 82a847: push ecx
        R.push((R.edx >>> 0)); // 82a848: push edx
        R.push((R.ebp >>> 0)); // 82a849: push ebp
        R.push((R.ebp >>> 0)); // 82a84a: push ebp
        R.push(0xa801dc); // 82a84b: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a850: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a855: add esp, 0x14
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a858: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a85f: lea ecx, [esp + 0x2c]
        R.push(0x22bc); // 82a863: push 0x22bc
        R.push((R.eax >>> 0)); // 82a868: push eax
        pc = 0x82a920; continue; // 82a869: jmp 0x82a920
      case 0x82a86e:
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a86e: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a875: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 82a879: push edx
        R.push((R.eax >>> 0)); // 82a87a: push eax
        R.push((R.ebp >>> 0)); // 82a87b: push ebp
        R.push((R.ebp >>> 0)); // 82a87c: push ebp
        R.push(0xa801dc); // 82a87d: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a882: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a887: add esp, 0x14
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a88a: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a891: lea edx, [esp + 0x2c]
        R.push(0x22d1); // 82a895: push 0x22d1
        R.push((R.ecx >>> 0)); // 82a89a: push ecx
        R.push((R.edx >>> 0)); // 82a89b: push edx
        pc = 0x82a921; continue; // 82a89c: jmp 0x82a921
      case 0x82a8a1:
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a8a1: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a8a8: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 82a8ac: push eax
        R.push((R.ecx >>> 0)); // 82a8ad: push ecx
        R.push((R.ebp >>> 0)); // 82a8ae: push ebp
        R.push((R.ebp >>> 0)); // 82a8af: push ebp
        R.push(0xa801dc); // 82a8b0: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a8b5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a8ba: add esp, 0x14
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 82a8bd: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 82a8c4: lea eax, [esp + 0x2c]
        R.push(0x22e6); // 82a8c8: push 0x22e6
        R.push((R.edx >>> 0)); // 82a8cd: push edx
        R.push((R.eax >>> 0)); // 82a8ce: push eax
        pc = 0x82a921; continue; // 82a8cf: jmp 0x82a921
      case 0x82a8d1:
        R.m.w32(((0xdd7134) | 0) >>> 0, 0x1); // 82a8d1: mov dword ptr [0xdd7134], 1
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 82a8db: xor eax, eax
        pc = 0x82a99a; continue; // 82a8dd: jmp 0x82a99a
      case 0x82a8e2:
        R.m.w32(((0xdd7138) | 0) >>> 0, 0x1); // 82a8e2: mov dword ptr [0xdd7138], 1
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 82a8ec: xor eax, eax
        pc = 0x82a99a; continue; // 82a8ee: jmp 0x82a99a
      case 0x82a8f3:
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 82a8f3: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 82a8fa: lea edx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 82a8fe: push ecx
        R.push((R.edx >>> 0)); // 82a8ff: push edx
        R.push((R.ebp >>> 0)); // 82a900: push ebp
        R.push((R.ebp >>> 0)); // 82a901: push ebp
        R.push(0xa801dc); // 82a902: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 82a907: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a90c: add esp, 0x14
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 82a90f: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 82a916: lea ecx, [esp + 0x2c]
        R.push(0x22f8); // 82a91a: push 0x22f8
        R.push((R.eax >>> 0)); // 82a91f: push eax
        pc = 0x82a920; continue;
      case 0x82a920:
        R.push((R.ecx >>> 0)); // 82a920: push ecx
        pc = 0x82a921; continue;
      case 0x82a921:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 82a921: call 0x90d130
        R.push((R.eax >>> 0)); // 82a926: push eax
        R.push(0x9870e8); // 82a927: push 0x9870e8
        R.push(0xae24d0); // 82a92c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 82a931: call 0x944c9f
        R.push((R.ebp >>> 0)); // 82a936: push ebp
        R.push(0xae24d0); // 82a937: push 0xae24d0
        R.push(0x9870e0); // 82a93c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 82a941: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 82a946: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 82a949: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 82a94f: xor eax, eax
        pc = 0x82a99a; continue; // 82a951: jmp 0x82a99a
      case 0x82a953:
        R.edx = (((R.esp + 0x560) | 0)) | 0; // 82a953: lea edx, [esp + 0x560]
        R.push(0xa81384); // 82a95a: push 0xa81384
        R.push((R.edx >>> 0)); // 82a95f: push edx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 82a960: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 82a965: add esp, 8
        R.eax = (((R.esp + 0x498) | 0)) | 0; // 82a968: lea eax, [esp + 0x498]
        R.push(0xa81354); // 82a96f: push 0xa81354
        R.push((R.eax >>> 0)); // 82a974: push eax
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 82a975: call 0x66f4e0
        R.ecx = (((R.esp + 0x4a0) | 0)) | 0; // 82a97a: lea ecx, [esp + 0x4a0]
        R.push((R.ebp >>> 0)); // 82a981: push ebp
        R.edx = (((R.esp + 0x56c) | 0)) | 0; // 82a982: lea edx, [esp + 0x56c]
        R.push((R.ecx >>> 0)); // 82a989: push ecx
        R.push((R.edx >>> 0)); // 82a98a: push edx
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 82a98b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 82a990: add esp, 0x14
        pc = 0x82a993; continue;
      case 0x82a993:
        R.edi = (0x1) | 0; // 82a993: mov edi, 1
        pc = 0x82a998; continue;
      case 0x82a998:
        R.eax = ((R.edi >>> 0)) | 0; // 82a998: mov eax, edi
        pc = 0x82a99a; continue;
      case 0x82a99a:
        R.ecx = (R.m.u32(((R.esp + 0xb5c) | 0) >>> 0)) | 0; // 82a99a: mov ecx, dword ptr [esp + 0xb5c]
        R.edi = (R.pop()) | 0; // 82a9a1: pop edi
        R.esi = (R.pop()) | 0; // 82a9a2: pop esi
        R.ebp = (R.pop()) | 0; // 82a9a3: pop ebp
        R.ebx = (R.pop()) | 0; // 82a9a4: pop ebx
        /* fs */ // 82a9a5: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xb58, 32)) | 0; // 82a9ac: add esp, 0xb58
        return R.ret(0); // 82a9b2: ret 
      default: throw new Error(`f_828110: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
