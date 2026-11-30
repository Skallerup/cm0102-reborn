// 0x6e6340 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1c, 4cf5f0=2tc, 5407e0=3, 5444a0=2, 547810=2, 547840=2, 547d30=2, 547d60=2, 54c8e0=2tc, 54cdb0=2tc, 5b7d20=1, 62c3d0=1c, 62c590=2tc, 62ed70=1tc, 6e86d0=5t, 7c1950=1c, 7c1e30=4tcf, 7c6830=4tc, 8c7260=1c, 8c7560=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6e6340(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6e6340;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x6e6340:
        R.esp = (R.sub((R.esp >>> 0), 0x50, 32)) | 0; // 6e6340: sub esp, 0x50
        R.push((R.ebx >>> 0)); // 6e6343: push ebx
        R.push((R.ebp >>> 0)); // 6e6344: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6e6345: mov ebp, dword ptr [esp + 0x5c]
        R.push((R.esi >>> 0)); // 6e6349: push esi
        R.push((R.edi >>> 0)); // 6e634a: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6e634b: xor edi, edi
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 6e634d: cmp ebp, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 6e634f: mov dword ptr [esp + 0x14], edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 6e6353: mov dword ptr [esp + 0x20], edi
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x0); // 6e6357: mov byte ptr [esp + 0x11], 0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 6e635c: mov dword ptr [esp + 0x18], edi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0xffffffff); // 6e6360: mov dword ptr [esp + 0x2c], 0xffffffff
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 6e6368: mov byte ptr [esp + 0x13], 0
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x2710); // 6e636d: mov dword ptr [esp + 0x3c], 0x2710
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x64); // 6e6375: mov dword ptr [esp + 0x38], 0x64
        if (R.zf) { pc = 0x6e6870; continue; } // 6e637d: je 0x6e6870
        pc = 0x6e6383; continue;
      case 0x6e6383:
        R.esi = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 6e6383: mov esi, dword ptr [ebp + 0x61]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 6e6386: cmp esi, edi
        if (R.zf) { pc = 0x6e6870; continue; } // 6e6388: je 0x6e6870
        pc = 0x6e638e; continue;
      case 0x6e638e:
        R.ecx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 6e638e: mov ecx, dword ptr [esp + 0x6c]
        R.eax = ((R.ecx >>> 0)) | 0; // 6e6392: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6e6394: and eax, 0x800
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 6e6399: mov dword ptr [esp + 0x44], eax
        if (R.zf) { pc = 0x6e63a7; continue; } // 6e639d: je 0x6e63a7
        pc = 0x6e639f; continue;
      case 0x6e639f:
        R.logic((R.ecx >>> 0) & 0x210000, 32); // 6e639f: test ecx, 0x210000
        if (R.zf) { pc = 0x6e63d0; continue; } // 6e63a5: je 0x6e63d0
        pc = 0x6e63a7; continue;
      case 0x6e63a7:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6e63a7: mov ecx, dword ptr [0xb63d28]
        R.push((R.edi >>> 0)); // 6e63ad: push edi
        R.push((R.ebp >>> 0)); // 6e63ae: push ebp
        R.call(0x62c590, { n: 2, thisEcx: true, calleeClean: true }); // 6e63af: call 0x62c590
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6e63b4: movsx ecx, ax
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 6e63b7: mov dword ptr [esp + 0x3c], eax
        R.eax = (0x51eb851f) | 0; // 6e63bb: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e63c0: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 6e63c2: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 6e63c5: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e63c7: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e63ca: add edx, eax
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 6e63cc: mov dword ptr [esp + 0x38], edx
        pc = 0x6e63d0; continue;
      case 0x6e63d0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e63d0: mov cl, byte ptr [ebp + 0x18]
        R.ebx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 6e63d3: mov ebx, dword ptr [esp + 0x70]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6e63d7: mov byte ptr [esp + 0x12], cl
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6e63db: mov ecx, dword ptr [0xae1050]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 6e63e1: cmp ecx, edi
        if (R.zf) { pc = 0x6e63f2; continue; } // 6e63e3: je 0x6e63f2
        pc = 0x6e63e5; continue;
      case 0x6e63e5:
        R.push((R.ebx >>> 0)); // 6e63e5: push ebx
        R.push((R.ebp >>> 0)); // 6e63e6: push ebp
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 6e63e7: call 0x4cf5f0
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6e63ec: mov dword ptr [esp + 0x34], eax
        pc = 0x6e63fa; continue; // 6e63f0: jmp 0x6e63fa
      case 0x6e63f2:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x0); // 6e63f2: mov dword ptr [esp + 0x34], 0
        pc = 0x6e63fa; continue;
      case 0x6e63fa:
        R.sub(R.m.u32(((R.esp + 0x74) | 0) >>> 0), 0xffffffff, 32); // 6e63fa: cmp dword ptr [esp + 0x74], -1
        if (R.cLE) { pc = 0x6e6406; continue; } // 6e63ff: jle 0x6e6406
        pc = 0x6e6401; continue;
      case 0x6e6401:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 6e6401: mov byte ptr [esp + 0x13], 1
        pc = 0x6e6406; continue;
      case 0x6e6406:
        R.eax = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 6e6406: mov eax, dword ptr [esp + 0x78]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e640a: test eax, eax
        if (R.zf) { pc = 0x6e6417; continue; } // 6e640c: je 0x6e6417
        pc = 0x6e640e; continue;
      case 0x6e640e:
        R.edx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 6e640e: mov edx, dword ptr [eax + 0x69]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6e6411: mov dword ptr [esp + 0x1c], edx
        pc = 0x6e6438; continue; // 6e6415: jmp 0x6e6438
      case 0x6e6417:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6e6417: test ebx, ebx
        if (R.zf) { pc = 0x6e642e; continue; } // 6e6419: je 0x6e642e
        pc = 0x6e641b; continue;
      case 0x6e641b:
        R.eax = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 6e641b: mov eax, dword ptr [ebx + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e6421: test eax, eax
        if (R.zf) { pc = 0x6e642e; continue; } // 6e6423: je 0x6e642e
        pc = 0x6e6425; continue;
      case 0x6e6425:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 6e6425: mov ecx, dword ptr [eax + 0x69]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6e6428: mov dword ptr [esp + 0x1c], ecx
        pc = 0x6e6438; continue; // 6e642c: jmp 0x6e6438
      case 0x6e642e:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 6e642e: mov dword ptr [esp + 0x1c], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e6436: xor eax, eax
        pc = 0x6e6438; continue;
      case 0x6e6438:
        R.push(0x0); // 6e6438: push 0
        R.push((R.eax >>> 0)); // 6e643a: push eax
        R.push((R.ebp >>> 0)); // 6e643b: push ebp
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6e643c: mov dword ptr [esp + 0x34], eax
        R.call(0x5407e0, { n: 3, thisEcx: false, calleeClean: false }); // 6e6440: call 0x5407e0
        R.push((R.esi >>> 0)); // 6e6445: push esi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6e6446: mov dword ptr [esp + 0x34], eax
        R.call(0x5b7d20, { n: 1, thisEcx: false, calleeClean: false }); // 6e644a: call 0x5b7d20
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6e644f: add esp, 0x10
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 6e6452: mov dword ptr [esp + 0x40], eax
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6e6456: test ax, ax
        if (!R.zf) { pc = 0x6e6464; continue; } // 6e6459: jne 0x6e6464
        pc = 0x6e645b; continue;
      case 0x6e645b:
        R.edi = (0xffffff9c) | 0; // 6e645b: mov edi, 0xffffff9c
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 6e6460: mov dword ptr [esp + 0x20], edi
        pc = 0x6e6464; continue;
      case 0x6e6464:
        R.ecx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 6e6464: mov ecx, dword ptr [esp + 0x6c]
        R.ebx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 6e6468: mov ebx, dword ptr [esp + 0x68]
        R.logic(((R.ecx >>> 8) & 0xff) & 0x4, 8); // 6e646c: test ch, 4
        if (!R.zf) { pc = 0x6e665b; continue; } // 6e646f: jne 0x6e665b
        pc = 0x6e6475; continue;
      case 0x6e6475:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6e6475: test bl, 1
        if (R.zf) { pc = 0x6e648f; continue; } // 6e6478: je 0x6e648f
        pc = 0x6e647a; continue;
      case 0x6e647a:
        R.eax = (((R.m.u8(((R.esi + 0xf) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e647a: movsx eax, byte ptr [esi + 0xf]
        R.edx = ((R.eax >>> 0)) | 0; // 6e647e: mov edx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e6480: imul edx, eax
        R.edi = (((R.edi + R.edx + -0x12c) | 0)) | 0; // 6e6483: lea edi, [edi + edx - 0x12c]
        pc = 0x6e665e; continue; // 6e648a: jmp 0x6e665e
      case 0x6e648f:
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6e648f: test al, 1
        if (R.zf) { pc = 0x6e649e; continue; } // 6e6491: je 0x6e649e
        pc = 0x6e6493; continue;
      case 0x6e6493:
        R.edi = (R.sub((R.edi >>> 0), 0xc8, 32)) | 0; // 6e6493: sub edi, 0xc8
        pc = 0x6e665e; continue; // 6e6499: jmp 0x6e665e
      case 0x6e649e:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6e649e: test bl, 2
        if (R.zf) { pc = 0x6e64b3; continue; } // 6e64a1: je 0x6e64b3
        pc = 0x6e64a3; continue;
      case 0x6e64a3:
        R.eax = (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e64a3: movsx eax, byte ptr [esi + 0x10]
        R.edi = (R.add((R.edi >>> 0), R.m.u32(((R.eax * 4 + 0xa15d50) | 0) >>> 0), 32)) | 0; // 6e64a7: add edi, dword ptr [eax*4 + 0xa15d50]
        pc = 0x6e665e; continue; // 6e64ae: jmp 0x6e665e
      case 0x6e64b3:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6e64b3: test bl, 4
        if (R.zf) { pc = 0x6e64c8; continue; } // 6e64b6: je 0x6e64c8
        pc = 0x6e64b8; continue;
      case 0x6e64b8:
        R.ecx = (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e64b8: movsx ecx, byte ptr [esi + 0x11]
        R.edi = (R.add((R.edi >>> 0), R.m.u32(((R.ecx * 4 + 0xa15d50) | 0) >>> 0), 32)) | 0; // 6e64bc: add edi, dword ptr [ecx*4 + 0xa15d50]
        pc = 0x6e665e; continue; // 6e64c3: jmp 0x6e665e
      case 0x6e64c8:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x8, 16); // 6e64c8: cmp bx, 8
        if (!R.zf) { pc = 0x6e64fb; continue; } // 6e64cc: jne 0x6e64fb
        pc = 0x6e64ce; continue;
      case 0x6e64ce:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e64ce: mov al, byte ptr [esi + 0x16]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e64d1: mov cl, byte ptr [esi + 0x11]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6e64d4: cmp cl, al
        if (R.cLE) { pc = 0x6e64da; continue; } // 6e64d6: jle 0x6e64da
        pc = 0x6e64d8; continue;
      case 0x6e64d8:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6e64d8: mov al, cl
        pc = 0x6e64da; continue;
      case 0x6e64da:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e64da: mov cl, byte ptr [esi + 0x12]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6e64dd: cmp cl, al
        if (R.cLE) { pc = 0x6e64e3; continue; } // 6e64df: jle 0x6e64e3
        pc = 0x6e64e1; continue;
      case 0x6e64e1:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6e64e1: mov al, cl
        pc = 0x6e64e3; continue;
      case 0x6e64e3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e64e3: mov cl, byte ptr [esi + 0x13]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6e64e6: cmp cl, al
        if (R.cLE) { pc = 0x6e64ec; continue; } // 6e64e8: jle 0x6e64ec
        pc = 0x6e64ea; continue;
      case 0x6e64ea:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6e64ea: mov al, cl
        pc = 0x6e64ec; continue;
      case 0x6e64ec:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e64ec: movsx edx, al
        R.edi = (R.add((R.edi >>> 0), R.m.u32(((R.edx * 4 + 0xa15d50) | 0) >>> 0), 32)) | 0; // 6e64ef: add edi, dword ptr [edx*4 + 0xa15d50]
        pc = 0x6e665e; continue; // 6e64f6: jmp 0x6e665e
      case 0x6e64fb:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6e64fb: test bl, 8
        if (R.zf) { pc = 0x6e6531; continue; } // 6e64fe: je 0x6e6531
        pc = 0x6e6500; continue;
      case 0x6e6500:
        R.eax = ((R.ebx >>> 0)) | 0; // 6e6500: mov eax, ebx
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6e6502: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6e6507: test ax, ax
        if (!R.zf) { pc = 0x6e6521; continue; } // 6e650a: jne 0x6e6521
        pc = 0x6e650c; continue;
      case 0x6e650c:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x80, 8); // 6e650c: test bl, 0x80
        if (!R.zf) { pc = 0x6e6521; continue; } // 6e650f: jne 0x6e6521
        pc = 0x6e6511; continue;
      case 0x6e6511:
        R.ecx = (((R.m.u8(((R.esi + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e6511: movsx ecx, byte ptr [esi + 0x12]
        R.edi = (R.add((R.edi >>> 0), R.m.u32(((R.ecx * 4 + 0xa15d50) | 0) >>> 0), 32)) | 0; // 6e6515: add edi, dword ptr [ecx*4 + 0xa15d50]
        pc = 0x6e665e; continue; // 6e651c: jmp 0x6e665e
      case 0x6e6521:
        R.edx = (((R.m.u8(((R.esi + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e6521: movsx edx, byte ptr [esi + 0x16]
        R.edi = (R.add((R.edi >>> 0), R.m.u32(((R.edx * 4 + 0xa15d50) | 0) >>> 0), 32)) | 0; // 6e6525: add edi, dword ptr [edx*4 + 0xa15d50]
        pc = 0x6e665e; continue; // 6e652c: jmp 0x6e665e
      case 0x6e6531:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6e6531: test bl, 0x10
        if (R.zf) { pc = 0x6e65e2; continue; } // 6e6534: je 0x6e65e2
        pc = 0x6e653a; continue;
      case 0x6e653a:
        R.eax = ((R.ebx >>> 0)) | 0; // 6e653a: mov eax, ebx
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6e653c: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6e6541: test ax, ax
        if (!R.zf) { pc = 0x6e65ca; continue; } // 6e6544: jne 0x6e65ca
        pc = 0x6e654a; continue;
      case 0x6e654a:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x80, 8); // 6e654a: test bl, 0x80
        if (!R.zf) { pc = 0x6e65ca; continue; } // 6e654d: jne 0x6e65ca
        pc = 0x6e654f; continue;
      case 0x6e654f:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x10, 16); // 6e654f: cmp bx, 0x10
        if (!R.zf) { pc = 0x6e6587; continue; } // 6e6553: jne 0x6e6587
        pc = 0x6e6555; continue;
      case 0x6e6555:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e6555: mov al, byte ptr [esi + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e6558: mov cl, byte ptr [esi + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6e655b: cmp al, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6e655d: mov bl, al
        if (!R.cLE) { pc = 0x6e6563; continue; } // 6e655f: jg 0x6e6563
        pc = 0x6e6561; continue;
      case 0x6e6561:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6e6561: mov bl, cl
        pc = 0x6e6563; continue;
      case 0x6e6563:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e6563: mov dl, byte ptr [esi + 0x13]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6e6566: cmp bl, dl
        if (R.cLE) { pc = 0x6e6572; continue; } // 6e6568: jle 0x6e6572
        pc = 0x6e656a; continue;
      case 0x6e656a:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6e656a: cmp al, cl
        if (!R.cLE) { pc = 0x6e6574; continue; } // 6e656c: jg 0x6e6574
        pc = 0x6e656e; continue;
      case 0x6e656e:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6e656e: mov al, cl
        pc = 0x6e6574; continue; // 6e6570: jmp 0x6e6574
      case 0x6e6572:
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6e6572: mov al, dl
        pc = 0x6e6574; continue;
      case 0x6e6574:
        R.ebx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 6e6574: mov ebx, dword ptr [esp + 0x68]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e6578: movsx ecx, al
        R.edi = (R.add((R.edi >>> 0), R.m.u32(((R.ecx * 4 + 0xa15d50) | 0) >>> 0), 32)) | 0; // 6e657b: add edi, dword ptr [ecx*4 + 0xa15d50]
        pc = 0x6e665e; continue; // 6e6582: jmp 0x6e665e
      case 0x6e6587:
        R.eax = (((R.m.u8(((R.esi + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e6587: movsx eax, byte ptr [esi + 0x14]
        R.ecx = (((R.m.u8(((R.esi + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e658b: movsx ecx, byte ptr [esi + 0x13]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffb, 32)) | 0; // 6e658f: add eax, -5
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6e6592: cmp eax, ecx
        R.edi = ((R.eax >>> 0)) | 0; // 6e6594: mov edi, eax
        if (!R.cLE) { pc = 0x6e659a; continue; } // 6e6596: jg 0x6e659a
        pc = 0x6e6598; continue;
      case 0x6e6598:
        R.edi = ((R.ecx >>> 0)) | 0; // 6e6598: mov edi, ecx
        pc = 0x6e659a; continue;
      case 0x6e659a:
        R.edx = (((R.m.u8(((R.esi + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e659a: movsx edx, byte ptr [esi + 0x12]
        R.edx = (R.add((R.edx >>> 0), 0xfffffffb, 32)) | 0; // 6e659e: add edx, -5
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 6e65a1: cmp edi, edx
        if (R.cLE) { pc = 0x6e65ad; continue; } // 6e65a3: jle 0x6e65ad
        pc = 0x6e65a5; continue;
      case 0x6e65a5:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6e65a5: cmp eax, ecx
        if (!R.cLE) { pc = 0x6e65af; continue; } // 6e65a7: jg 0x6e65af
        pc = 0x6e65a9; continue;
      case 0x6e65a9:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6e65a9: mov al, cl
        pc = 0x6e65af; continue; // 6e65ab: jmp 0x6e65af
      case 0x6e65ad:
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6e65ad: mov al, dl
        pc = 0x6e65af; continue;
      case 0x6e65af:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6e65af: mov ecx, dword ptr [esp + 0x20]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e65b3: movsx edx, al
        R.eax = (R.m.u32(((R.edx * 4 + 0xa15d50) | 0) >>> 0)) | 0; // 6e65b6: mov eax, dword ptr [edx*4 + 0xa15d50]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e65bd: add ecx, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 6e65bf: mov dword ptr [esp + 0x20], ecx
        R.edi = ((R.ecx >>> 0)) | 0; // 6e65c3: mov edi, ecx
        pc = 0x6e665e; continue; // 6e65c5: jmp 0x6e665e
      case 0x6e65ca:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e65ca: mov al, byte ptr [esi + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e65cd: mov cl, byte ptr [esi + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6e65d0: cmp al, cl
        if (!R.cLE) { pc = 0x6e65d6; continue; } // 6e65d2: jg 0x6e65d6
        pc = 0x6e65d4; continue;
      case 0x6e65d4:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6e65d4: mov al, cl
        pc = 0x6e65d6; continue;
      case 0x6e65d6:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e65d6: movsx ecx, al
        R.edi = (R.add((R.edi >>> 0), R.m.u32(((R.ecx * 4 + 0xa15d50) | 0) >>> 0), 32)) | 0; // 6e65d9: add edi, dword ptr [ecx*4 + 0xa15d50]
        pc = 0x6e665e; continue; // 6e65e0: jmp 0x6e665e
      case 0x6e65e2:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6e65e2: test bl, 0x20
        if (R.zf) { pc = 0x6e6649; continue; } // 6e65e5: je 0x6e6649
        pc = 0x6e65e7; continue;
      case 0x6e65e7:
        R.edx = ((R.ebx >>> 0)) | 0; // 6e65e7: mov edx, ebx
        R.edx = (R.logic((R.edx >>> 0) & 0x800, 32)) | 0; // 6e65e9: and edx, 0x800
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 6e65ef: test dx, dx
        if (!R.zf) { pc = 0x6e663c; continue; } // 6e65f2: jne 0x6e663c
        pc = 0x6e65f4; continue;
      case 0x6e65f4:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x80, 8); // 6e65f4: test bl, 0x80
        if (!R.zf) { pc = 0x6e663c; continue; } // 6e65f7: jne 0x6e663c
        pc = 0x6e65f9; continue;
      case 0x6e65f9:
        R.eax = (((R.m.u8(((R.esi + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e65f9: movsx eax, byte ptr [esi + 0x14]
        R.ecx = (((R.m.u8(((R.esi + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e65fd: movsx ecx, byte ptr [esi + 0x1a]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6e6601: mov dword ptr [esp + 0x20], eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e6605: add ecx, eax
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 6e6607: fild dword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 6e660b: mov dword ptr [esp + 0x20], ecx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 6e660f: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.5; // 6e6613: fmul qword ptr [0x968968]
        R.m.wf64(((R.esp + 0x58) | 0) >>> 0, R.st[0]); R.fpop(); // 6e6619: fstp qword ptr [esp + 0x58]
        R.fcom(R.st[0], R.f64(((R.esp + 0x58) | 0))); // 6e661d: fcom qword ptr [esp + 0x58]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e6621: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e6623: test ah, 0x41
        if (R.zf) { pc = 0x6e662e; continue; } // 6e6626: je 0x6e662e
        pc = 0x6e6628; continue;
      case 0x6e6628:
        R.fpop(); // 6e6628: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x58) | 0))); // 6e662a: fld qword ptr [esp + 0x58]
        pc = 0x6e662e; continue;
      case 0x6e662e:
        R.ftol(); // 6e662e: call 0x945640
        R.edi = (R.add((R.edi >>> 0), R.m.u32(((R.eax * 4 + 0xa15d50) | 0) >>> 0), 32)) | 0; // 6e6633: add edi, dword ptr [eax*4 + 0xa15d50]
        pc = 0x6e665e; continue; // 6e663a: jmp 0x6e665e
      case 0x6e663c:
        R.edx = (((R.m.u8(((R.esi + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e663c: movsx edx, byte ptr [esi + 0x14]
        R.edi = (R.add((R.edi >>> 0), R.m.u32(((R.edx * 4 + 0xa15d50) | 0) >>> 0), 32)) | 0; // 6e6640: add edi, dword ptr [edx*4 + 0xa15d50]
        pc = 0x6e665e; continue; // 6e6647: jmp 0x6e665e
      case 0x6e6649:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6e6649: test bl, 0x40
        if (R.zf) { pc = 0x6e665b; continue; } // 6e664c: je 0x6e665b
        pc = 0x6e664e; continue;
      case 0x6e664e:
        R.eax = (((R.m.u8(((R.esi + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e664e: movsx eax, byte ptr [esi + 0x15]
        R.edi = (R.add((R.edi >>> 0), R.m.u32(((R.eax * 4 + 0xa15d50) | 0) >>> 0), 32)) | 0; // 6e6652: add edi, dword ptr [eax*4 + 0xa15d50]
        pc = 0x6e665e; continue; // 6e6659: jmp 0x6e665e
      case 0x6e665b:
        R.edi = (R.add((R.edi >>> 0), 0x64, 32)) | 0; // 6e665b: add edi, 0x64
        pc = 0x6e665e; continue;
      case 0x6e665e:
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 6e665e: mov eax, dword ptr [esp + 0x6c]
        R.logic(((R.eax >>> 8) & 0xff) & 0x2, 8); // 6e6662: test ah, 2
        if (!R.zf) { pc = 0x6e674c; continue; } // 6e6665: jne 0x6e674c
        pc = 0x6e666b; continue;
      case 0x6e666b:
        R.ecx = ((R.ebx >>> 0)) | 0; // 6e666b: mov ecx, ebx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x1000, 32)) | 0; // 6e666d: and ecx, 0x1000
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6e6673: test cx, cx
        if (R.zf) { pc = 0x6e668e; continue; } // 6e6676: je 0x6e668e
        pc = 0x6e6678; continue;
      case 0x6e6678:
        R.eax = (((R.m.u8(((R.esi + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e6678: movsx eax, byte ptr [esi + 0x1a]
        R.eax = (R.sub((R.eax >>> 0), 0xa, 32)) | 0; // 6e667c: sub eax, 0xa
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6e667f: lea edx, [eax + eax*4]
        R.eax = (((R.edi + R.edx * 2) | 0)) | 0; // 6e6682: lea eax, [edi + edx*2]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6e6685: mov dword ptr [esp + 0x20], eax
        pc = 0x6e6753; continue; // 6e6689: jmp 0x6e6753
      case 0x6e668e:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x80, 8); // 6e668e: test bl, 0x80
        if (R.zf) { pc = 0x6e66a9; continue; } // 6e6691: je 0x6e66a9
        pc = 0x6e6693; continue;
      case 0x6e6693:
        R.eax = (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e6693: movsx eax, byte ptr [esi + 0x18]
        R.eax = (R.sub((R.eax >>> 0), 0xa, 32)) | 0; // 6e6697: sub eax, 0xa
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6e669a: lea ecx, [eax + eax*4]
        R.edx = (((R.edi + R.ecx * 2) | 0)) | 0; // 6e669d: lea edx, [edi + ecx*2]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 6e66a0: mov dword ptr [esp + 0x20], edx
        pc = 0x6e6753; continue; // 6e66a4: jmp 0x6e6753
      case 0x6e66a9:
        R.eax = ((R.ebx >>> 0)) | 0; // 6e66a9: mov eax, ebx
        R.eax = (R.logic((R.eax >>> 0) & 0x100, 32)) | 0; // 6e66ab: and eax, 0x100
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6e66b0: test ax, ax
        if (R.zf) { pc = 0x6e66db; continue; } // 6e66b3: je 0x6e66db
        pc = 0x6e66b5; continue;
      case 0x6e66b5:
        R.eax = (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e66b5: movsx eax, byte ptr [esi + 0x18]
        R.ecx = (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e66b9: movsx ecx, byte ptr [esi + 0x19]
        R.edx = R.eax < 0 ? -1 : 0; // 6e66bd: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e66be: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6e66c0: sar eax, 1
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6e66c2: cmp eax, ecx
        if (!R.cLE) { pc = 0x6e66c8; continue; } // 6e66c4: jg 0x6e66c8
        pc = 0x6e66c6; continue;
      case 0x6e66c6:
        R.eax = ((R.ecx >>> 0)) | 0; // 6e66c6: mov eax, ecx
        pc = 0x6e66c8; continue;
      case 0x6e66c8:
        R.edx = (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e66c8: movsx edx, byte ptr [esi + 0x30]
        R.ecx = (((R.eax + R.eax * 4 + -0x3c) | 0)) | 0; // 6e66cc: lea ecx, [eax + eax*4 - 0x3c]
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6e66d0: add edx, edi
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 6e66d2: lea eax, [edx + ecx*2]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6e66d5: mov dword ptr [esp + 0x20], eax
        pc = 0x6e6753; continue; // 6e66d9: jmp 0x6e6753
      case 0x6e66db:
        R.ecx = ((R.ebx >>> 0)) | 0; // 6e66db: mov ecx, ebx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x200, 32)) | 0; // 6e66dd: and ecx, 0x200
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6e66e3: test cx, cx
        if (R.zf) { pc = 0x6e66fb; continue; } // 6e66e6: je 0x6e66fb
        pc = 0x6e66e8; continue;
      case 0x6e66e8:
        R.eax = (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e66e8: movsx eax, byte ptr [esi + 0x19]
        R.eax = (R.sub((R.eax >>> 0), 0xa, 32)) | 0; // 6e66ec: sub eax, 0xa
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6e66ef: lea edx, [eax + eax*4]
        R.eax = (((R.edi + R.edx * 2) | 0)) | 0; // 6e66f2: lea eax, [edi + edx*2]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6e66f5: mov dword ptr [esp + 0x20], eax
        pc = 0x6e6753; continue; // 6e66f9: jmp 0x6e6753
      case 0x6e66fb:
        R.ecx = ((R.ebx >>> 0)) | 0; // 6e66fb: mov ecx, ebx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x400, 32)) | 0; // 6e66fd: and ecx, 0x400
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6e6703: test cx, cx
        if (R.zf) { pc = 0x6e672e; continue; } // 6e6706: je 0x6e672e
        pc = 0x6e6708; continue;
      case 0x6e6708:
        R.eax = (((R.m.u8(((R.esi + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e6708: movsx eax, byte ptr [esi + 0x17]
        R.ecx = (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e670c: movsx ecx, byte ptr [esi + 0x19]
        R.edx = R.eax < 0 ? -1 : 0; // 6e6710: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e6711: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6e6713: sar eax, 1
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6e6715: cmp eax, ecx
        if (!R.cLE) { pc = 0x6e671b; continue; } // 6e6717: jg 0x6e671b
        pc = 0x6e6719; continue;
      case 0x6e6719:
        R.eax = ((R.ecx >>> 0)) | 0; // 6e6719: mov eax, ecx
        pc = 0x6e671b; continue;
      case 0x6e671b:
        R.edx = (((R.eax + R.eax * 4 + -0x3c) | 0)) | 0; // 6e671b: lea edx, [eax + eax*4 - 0x3c]
        R.eax = (((R.m.u8(((R.esi + 0x3b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e671f: movsx eax, byte ptr [esi + 0x3b]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6e6723: add eax, edi
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 6e6725: lea ecx, [eax + edx*2]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 6e6728: mov dword ptr [esp + 0x20], ecx
        pc = 0x6e6753; continue; // 6e672c: jmp 0x6e6753
      case 0x6e672e:
        R.ebx = (R.logic((R.ebx >>> 0) & 0x800, 32)) | 0; // 6e672e: and ebx, 0x800
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 6e6734: test bx, bx
        if (R.zf) { pc = 0x6e674c; continue; } // 6e6737: je 0x6e674c
        pc = 0x6e6739; continue;
      case 0x6e6739:
        R.eax = (((R.m.u8(((R.esi + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e6739: movsx eax, byte ptr [esi + 0x17]
        R.eax = (R.sub((R.eax >>> 0), 0xa, 32)) | 0; // 6e673d: sub eax, 0xa
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6e6740: lea edx, [eax + eax*4]
        R.eax = (((R.edi + R.edx * 2) | 0)) | 0; // 6e6743: lea eax, [edi + edx*2]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6e6746: mov dword ptr [esp + 0x20], eax
        pc = 0x6e6753; continue; // 6e674a: jmp 0x6e6753
      case 0x6e674c:
        R.edi = (R.add((R.edi >>> 0), 0x64, 32)) | 0; // 6e674c: add edi, 0x64
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 6e674f: mov dword ptr [esp + 0x20], edi
        pc = 0x6e6753; continue;
      case 0x6e6753:
        R.logic(R.m.u8(((R.esp + 0x6c) | 0) >>> 0) & 0x40, 8); // 6e6753: test byte ptr [esp + 0x6c], 0x40
        if (R.zf) { pc = 0x6e687d; continue; } // 6e6758: je 0x6e687d
        pc = 0x6e675e; continue;
      case 0x6e675e:
        R.ecx = (((R.m.u16(((R.esi + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e675e: movsx ecx, word ptr [esi + 0xb]
        R.eax = (0x51eb851f) | 0; // 6e6762: mov eax, 0x51eb851f
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x1); // 6e6767: mov byte ptr [esp + 0x11], 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e676c: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 6e676e: sar edx, 4
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 6e6771: mov eax, dword ptr [ebp + 0x39]
        R.ecx = ((R.edx >>> 0)) | 0; // 6e6774: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6e6776: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e6779: add edx, ecx
        R.edi = ((R.edx >>> 0)) | 0; // 6e677b: mov edi, edx
        R.edx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 6e677d: mov edx, dword ptr [esp + 0x70]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6e6781: cmp edx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 6e6783: mov dword ptr [esp + 0x18], edi
        if (!R.zf) { pc = 0x6e6857; continue; } // 6e6787: jne 0x6e6857
        pc = 0x6e678d; continue;
      case 0x6e678d:
        R.eax = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 6e678d: mov eax, dword ptr [esp + 0x78]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e6791: test eax, eax
        if (R.zf) { pc = 0x6e6857; continue; } // 6e6793: je 0x6e6857
        pc = 0x6e6799; continue;
      case 0x6e6799:
        R.ecx = (R.m.u32(((R.eax + 0x3e) | 0) >>> 0)) | 0; // 6e6799: mov ecx, dword ptr [eax + 0x3e]
        R.eax = (R.m.u32(((R.eax + 0x42) | 0) >>> 0)) | 0; // 6e679c: mov eax, dword ptr [eax + 0x42]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ecx >>> 0)); // 6e679f: mov dword ptr [esp + 0x58], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x5a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e67a3: mov dx, word ptr [esp + 0x5a]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 6e67a8: mov dword ptr [esp + 0x5c], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e67ac: mov ax, word ptr [ebp + 0x40]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6e67b0: cmp dx, ax
        if (R.cf) { pc = 0x6e67cc; continue; } // 6e67b3: jb 0x6e67cc
        pc = 0x6e67b5; continue;
      case 0x6e67b5:
        if (!R.cBE) { pc = 0x6e6857; continue; } // 6e67b5: ja 0x6e6857
        pc = 0x6e67bb; continue;
      case 0x6e67bb:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e67bb: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x3e) | 0) >>> 0), 16); // 6e67bd: cmp cx, word ptr [ebp + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6e67c1: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e67c4: test eax, eax
        if (R.zf) { pc = 0x6e6857; continue; } // 6e67c6: je 0x6e6857
        pc = 0x6e67cc; continue;
      case 0x6e67cc:
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 6e67cc: lea ecx, [esp + 0x50]
        R.push(0x16d); // 6e67d0: push 0x16d
        R.push((R.ecx >>> 0)); // 6e67d5: push ecx
        R.ecx = (0xae2c90) | 0; // 6e67d6: mov ecx, 0xae2c90
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 6e67db: call 0x54c8e0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6e67e0: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6e67e2: mov edx, dword ptr [eax + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e67e5: mov ax, word ptr [ebp + 0x40]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ecx >>> 0)); // 6e67e9: mov dword ptr [esp + 0x58], ecx
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.edx >>> 0)); // 6e67ed: mov dword ptr [esp + 0x5c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x5a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e67f1: mov dx, word ptr [esp + 0x5a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6e67f6: cmp dx, ax
        if (R.cf) { pc = 0x6e680a; continue; } // 6e67f9: jb 0x6e680a
        pc = 0x6e67fb; continue;
      case 0x6e67fb:
        if (!R.cBE) { pc = 0x6e6857; continue; } // 6e67fb: ja 0x6e6857
        pc = 0x6e67fd; continue;
      case 0x6e67fd:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e67fd: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x3e) | 0) >>> 0), 16); // 6e67ff: cmp cx, word ptr [ebp + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6e6803: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e6806: test eax, eax
        if (R.zf) { pc = 0x6e6857; continue; } // 6e6808: je 0x6e6857
        pc = 0x6e680a; continue;
      case 0x6e680a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e680a: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e680c: mov ax, word ptr [ebp + 0x40]
        R.ecx = ((R.eax >>> 0)) | 0; // 6e6810: mov ecx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e6812: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e6814: mov ax, word ptr [0xae2c92]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e681a: sub eax, ecx
        R.ecx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e681c: movsx ecx, word ptr [ebp + 0x3e]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6e6820: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6e6823: lea eax, [eax + edx*8]
        R.edx = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e6826: movsx edx, word ptr [0xae2c90]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6e682d: lea eax, [eax + eax*4]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e6830: sub eax, ecx
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e6832: add eax, edx
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 6e6834: mov dword ptr [esp + 0x48], eax
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 6e6838: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * 0.001; // 6e683c: fmul qword ptr [0x96a350]
        R.st[0] = 1.375 - R.st[0]; // 6e6842: fsubr qword ptr [0x968fa8]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 6e6848: fimul dword ptr [esp + 0x18]
        R.ftol(); // 6e684c: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 6e6851: mov edi, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 6e6853: mov dword ptr [esp + 0x18], edi
        pc = 0x6e6857; continue;
      case 0x6e6857:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e6857: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e685b: test al, al
        if (R.zf) { pc = 0x6e6881; continue; } // 6e685d: je 0x6e6881
        pc = 0x6e685f; continue;
      case 0x6e685f:
        R.ecx = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 6e685f: mov ecx, dword ptr [esp + 0x74]
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 6e6863: lea eax, [edi + edi*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6e6866: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 6e6869: shl eax, 3
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6e686c: cmp eax, ecx
        if (!R.cL) { pc = 0x6e6881; continue; } // 6e686e: jge 0x6e6881
        pc = 0x6e6870; continue;
      case 0x6e6870:
        R.eax = (0xffffd8f0) | 0; // 6e6870: mov eax, 0xffffd8f0
        pc = 0x6e6875; continue;
      case 0x6e6875:
        R.edi = (R.pop()) | 0; // 6e6875: pop edi
        R.esi = (R.pop()) | 0; // 6e6876: pop esi
        R.ebp = (R.pop()) | 0; // 6e6877: pop ebp
        R.ebx = (R.pop()) | 0; // 6e6878: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x50, 32)) | 0; // 6e6879: add esp, 0x50
        return R.ret(0); // 6e687c: ret 
      case 0x6e687d:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6e687d: mov edi, dword ptr [esp + 0x18]
        pc = 0x6e6881; continue;
      case 0x6e6881:
        R.ebx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 6e6881: mov ebx, dword ptr [esp + 0x6c]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6e6885: test bl, 0x10
        if (R.zf) { pc = 0x6e68f0; continue; } // 6e6888: je 0x6e68f0
        pc = 0x6e688a; continue;
      case 0x6e688a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e688a: mov dl, byte ptr [esp + 0x11]
        R.ecx = (((R.m.u16(((R.esi + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e688e: movsx ecx, word ptr [esi + 9]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e6892: inc dl
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 6e6894: mov dword ptr [esp + 0x48], ecx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 6e6898: fild dword ptr [esp + 0x48]
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6e689c: mov byte ptr [esp + 0x11], dl
        R.edx = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 6e68a0: mov edx, dword ptr [ebp + 0x1a]
        R.eax = (((R.m.u16(((R.edx + 0x8e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e68a3: movsx eax, word ptr [edx + 0x8e]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 6e68aa: mov dword ptr [esp + 0x48], eax
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 6e68ae: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * 0.0001; // 6e68b2: fmul qword ptr [0x96a5c0]
        R.st[0] = 1.8 - R.st[0]; // 6e68b8: fsubr qword ptr [0x96d640]
        R.st[0] = R.st[0] * 50.0; // 6e68be: fmul qword ptr [0x968ff8]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 6e68c4: fdivp st(1)
        R.ftol(); // 6e68c6: call 0x945640
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6e68cb: add edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e68cd: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e68d1: test al, al
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 6e68d3: mov dword ptr [esp + 0x18], edi
        if (R.zf) { pc = 0x6e68f0; continue; } // 6e68d7: je 0x6e68f0
        pc = 0x6e68d9; continue;
      case 0x6e68d9:
        R.ecx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e68d9: movsx ecx, byte ptr [esp + 0x11]
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 6e68de: lea eax, [edi + edi*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6e68e1: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 6e68e4: shl eax, 3
        R.edx = R.eax < 0 ? -1 : 0; // 6e68e7: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6e68e8: idiv ecx
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x74) | 0) >>> 0), 32); // 6e68ea: cmp eax, dword ptr [esp + 0x74]
        if (R.cL) { pc = 0x6e6870; continue; } // 6e68ee: jl 0x6e6870
        pc = 0x6e68f0; continue;
      case 0x6e68f0:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6e68f0: test bl, 0x20
        if (R.zf) { pc = 0x6e693d; continue; } // 6e68f3: je 0x6e693d
        pc = 0x6e68f5; continue;
      case 0x6e68f5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e68f5: mov cl, byte ptr [esp + 0x11]
        R.eax = (0x51eb851f) | 0; // 6e68f9: mov eax, 0x51eb851f
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e68fe: inc cl
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6e6900: mov byte ptr [esp + 0x11], cl
        R.ecx = (((R.m.u16(((R.esi + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e6904: movsx ecx, word ptr [esi + 0xd]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e6908: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 6e690a: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 6e690d: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e690f: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e6912: add edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e6914: mov al, byte ptr [esp + 0x13]
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6e6918: add edi, edx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e691a: test al, al
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 6e691c: mov dword ptr [esp + 0x18], edi
        if (R.zf) { pc = 0x6e693d; continue; } // 6e6920: je 0x6e693d
        pc = 0x6e6922; continue;
      case 0x6e6922:
        R.ecx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e6922: movsx ecx, byte ptr [esp + 0x11]
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 6e6927: lea eax, [edi + edi*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6e692a: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 6e692d: shl eax, 3
        R.edx = R.eax < 0 ? -1 : 0; // 6e6930: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6e6931: idiv ecx
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x74) | 0) >>> 0), 32); // 6e6933: cmp eax, dword ptr [esp + 0x74]
        if (R.cL) { pc = 0x6e6870; continue; } // 6e6937: jl 0x6e6870
        pc = 0x6e693d; continue;
      case 0x6e693d:
        R.eax = ((R.ebx >>> 0)) | 0; // 6e693d: mov eax, ebx
        R.eax = (R.logic((R.eax >>> 0) & 0x4, 32)) | 0; // 6e693f: and eax, 4
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.eax >>> 0)); // 6e6942: mov dword ptr [esp + 0x58], eax
        if (R.zf) { pc = 0x6e6988; continue; } // 6e6946: je 0x6e6988
        pc = 0x6e6948; continue;
      case 0x6e6948:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6e6948: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6e694b: mov eax, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6e6950: cmp edx, eax
        if (!R.cL) { pc = 0x6e6988; continue; } // 6e6952: jge 0x6e6988
        pc = 0x6e6954; continue;
      case 0x6e6954:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6e6954: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 6e695a: push 0x40d00000
        R.push(0x12); // 6e695f: push 0x12
        R.push(0x5); // 6e6961: push 5
        R.push((R.esi >>> 0)); // 6e6963: push esi
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 6e6964: call 0x7c1e30
        R.st[0] = R.st[0] * 20.0; // 6e6969: fmul qword ptr [0x968ea8]
        R.ftol(); // 6e696f: call 0x945640
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e6974: test eax, eax
        if (R.zf) { pc = 0x6e6988; continue; } // 6e6976: je 0x6e6988
        pc = 0x6e6978; continue;
      case 0x6e6978:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e6978: mov dl, byte ptr [esp + 0x11]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e697c: inc dl
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6e697e: add edi, eax
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6e6980: mov byte ptr [esp + 0x11], dl
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 6e6984: mov dword ptr [esp + 0x18], edi
        pc = 0x6e6988; continue;
      case 0x6e6988:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x80, 8); // 6e6988: test bl, 0x80
        if (R.zf) { pc = 0x6e6a0a; continue; } // 6e698b: je 0x6e6a0a
        pc = 0x6e698d; continue;
      case 0x6e698d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e698d: mov al, byte ptr [esp + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e6991: test al, al
        if (R.zf) { pc = 0x6e69ad; continue; } // 6e6993: je 0x6e69ad
        pc = 0x6e6995; continue;
      case 0x6e6995:
        R.ecx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e6995: movsx ecx, byte ptr [esp + 0x11]
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 6e699a: lea eax, [edi + edi*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6e699d: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6e69a0: shl eax, 1
        R.edx = R.eax < 0 ? -1 : 0; // 6e69a2: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6e69a3: idiv ecx
        R.ebx = ((R.eax >>> 0)) | 0; // 6e69a5: mov ebx, eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 6e69a7: mov dword ptr [esp + 0x24], ebx
        pc = 0x6e69b1; continue; // 6e69ab: jmp 0x6e69b1
      case 0x6e69ad:
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6e69ad: mov ebx, dword ptr [esp + 0x24]
        pc = 0x6e69b1; continue;
      case 0x6e69b1:
        R.edx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 6e69b1: mov edx, dword ptr [esp + 0x70]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6e69b5: mov eax, dword ptr [esp + 0x28]
        R.push((R.ebx >>> 0)); // 6e69b9: push ebx
        R.push(0x2); // 6e69ba: push 2
        R.push((R.edx >>> 0)); // 6e69bc: push edx
        R.push((R.ebp >>> 0)); // 6e69bd: push ebp
        R.push((R.eax >>> 0)); // 6e69be: push eax
        R.call(0x6e86d0, { n: 5, thisEcx: true, calleeClean: false }); // 6e69bf: call 0x6e86d0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e69c4: mov cl, byte ptr [esp + 0x25]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6e69c8: add esp, 0x14
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e69cb: inc cl
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6e69cd: mov dword ptr [esp + 0x2c], eax
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6e69d1: mov byte ptr [esp + 0x11], cl
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6e69d5: movsx ecx, ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e69d8: mov al, byte ptr [esp + 0x13]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e69dc: add edi, ecx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e69de: test al, al
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 6e69e0: mov dword ptr [esp + 0x18], edi
        if (R.zf) { pc = 0x6e6a0e; continue; } // 6e69e4: je 0x6e6a0e
        pc = 0x6e69e6; continue;
      case 0x6e69e6:
        R.ecx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e69e6: movsx ecx, byte ptr [esp + 0x11]
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 6e69eb: lea eax, [edi + edi*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6e69ee: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 6e69f1: shl eax, 3
        R.edx = R.eax < 0 ? -1 : 0; // 6e69f4: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6e69f5: idiv ecx
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x74) | 0) >>> 0), 32); // 6e69f7: cmp eax, dword ptr [esp + 0x74]
        if (!R.cL) { pc = 0x6e6a0e; continue; } // 6e69fb: jge 0x6e6a0e
        pc = 0x6e69fd; continue;
      case 0x6e69fd:
        R.edi = (R.pop()) | 0; // 6e69fd: pop edi
        R.esi = (R.pop()) | 0; // 6e69fe: pop esi
        R.ebp = (R.pop()) | 0; // 6e69ff: pop ebp
        R.eax = (0xffffd8f0) | 0; // 6e6a00: mov eax, 0xffffd8f0
        R.ebx = (R.pop()) | 0; // 6e6a05: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x50, 32)) | 0; // 6e6a06: add esp, 0x50
        return R.ret(0); // 6e6a09: ret 
      case 0x6e6a0a:
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6e6a0a: mov ebx, dword ptr [esp + 0x24]
        pc = 0x6e6a0e; continue;
      case 0x6e6a0e:
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 6e6a0e: mov eax, dword ptr [esp + 0x6c]
        R.eax = (R.logic((R.eax >>> 0) & 0x100, 32)) | 0; // 6e6a12: and eax, 0x100
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 6e6a17: mov dword ptr [esp + 0x50], eax
        if (R.zf) { pc = 0x6e6aec; continue; } // 6e6a1b: je 0x6e6aec
        pc = 0x6e6a21; continue;
      case 0x6e6a21:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e6a21: mov al, byte ptr [esp + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e6a25: test al, al
        if (R.zf) { pc = 0x6e6a8f; continue; } // 6e6a27: je 0x6e6a8f
        pc = 0x6e6a29; continue;
      case 0x6e6a29:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6e6a29: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 6e6a2f: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: false, calleeClean: true }); // 6e6a30: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e6a35: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 6e6a37: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x6e6a56; continue; } // 6e6a3c: je 0x6e6a56
        pc = 0x6e6a3e; continue;
      case 0x6e6a3e:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6e6a3e: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 6e6a41: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6e6a47: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6e6a4a: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e6a4d: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e6a4f: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 6e6a51: lea eax, [ecx + edx*4]
        pc = 0x6e6a58; continue; // 6e6a54: jmp 0x6e6a58
      case 0x6e6a56:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e6a56: xor eax, eax
        pc = 0x6e6a58; continue;
      case 0x6e6a58:
        R.ecx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 6e6a58: mov ecx, dword ptr [esp + 0x70]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6e6a5c: cmp eax, ecx
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 6e6a5e: lea eax, [edi + edi*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6e6a61: lea eax, [eax + eax*4]
        if (!R.zf) { pc = 0x6e6a7f; continue; } // 6e6a64: jne 0x6e6a7f
        pc = 0x6e6a66; continue;
      case 0x6e6a66:
        R.ecx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e6a66: movsx ecx, byte ptr [esp + 0x11]
        R.edx = R.eax < 0 ? -1 : 0; // 6e6a6b: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6e6a6c: idiv ecx
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 6e6a6e: mov edx, dword ptr [ebp + 0x61]
        R.ebx = ((R.eax >>> 0)) | 0; // 6e6a71: mov ebx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e6a73: mov ax, word ptr [edx + 7]
        { const p = BigInt(((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(25); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 6e6a77: imul ax, ax, 0x19
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e6a7b: add ebx, eax
        pc = 0x6e6a8b; continue; // 6e6a7d: jmp 0x6e6a8b
      case 0x6e6a7f:
        R.ecx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e6a7f: movsx ecx, byte ptr [esp + 0x11]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6e6a84: shl eax, 1
        R.edx = R.eax < 0 ? -1 : 0; // 6e6a86: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6e6a87: idiv ecx
        R.ebx = ((R.eax >>> 0)) | 0; // 6e6a89: mov ebx, eax
        pc = 0x6e6a8b; continue;
      case 0x6e6a8b:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 6e6a8b: mov dword ptr [esp + 0x24], ebx
        pc = 0x6e6a8f; continue;
      case 0x6e6a8f:
        R.edx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 6e6a8f: mov edx, dword ptr [esp + 0x70]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6e6a93: mov eax, dword ptr [esp + 0x28]
        R.push((R.ebx >>> 0)); // 6e6a97: push ebx
        R.push(0x1); // 6e6a98: push 1
        R.push((R.edx >>> 0)); // 6e6a9a: push edx
        R.push((R.ebp >>> 0)); // 6e6a9b: push ebp
        R.push((R.eax >>> 0)); // 6e6a9c: push eax
        R.call(0x6e86d0, { n: 5, thisEcx: true, calleeClean: false }); // 6e6a9d: call 0x6e86d0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6e6aa2: add esp, 0x14
        R.sub(R.m.u16(((R.esp + 0x2c) | 0) >>> 0), 0xffff, 16); // 6e6aa5: cmp word ptr [esp + 0x2c], -1
        if (R.cLE) { pc = 0x6e6ab8; continue; } // 6e6aab: jle 0x6e6ab8
        pc = 0x6e6aad; continue;
      case 0x6e6aad:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e6aad: mov ecx, dword ptr [esp + 0x2c]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 6e6ab1: cmp ax, cx
        if (!R.cL) { pc = 0x6e6ab8; continue; } // 6e6ab4: jge 0x6e6ab8
        pc = 0x6e6ab6; continue;
      case 0x6e6ab6:
        R.eax = ((R.ecx >>> 0)) | 0; // 6e6ab6: mov eax, ecx
        pc = 0x6e6ab8; continue;
      case 0x6e6ab8:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e6ab8: mov bl, byte ptr [esp + 0x11]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6e6abc: movsx ecx, ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e6abf: mov al, byte ptr [esp + 0x13]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e6ac3: inc bl
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e6ac5: add edi, ecx
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6e6ac7: mov byte ptr [esp + 0x11], bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e6acb: test al, al
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 6e6acd: mov dword ptr [esp + 0x18], edi
        if (R.zf) { pc = 0x6e6aec; continue; } // 6e6ad1: je 0x6e6aec
        pc = 0x6e6ad3; continue;
      case 0x6e6ad3:
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 6e6ad3: lea eax, [edi + edi*4]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e6ad6: movsx ecx, bl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6e6ad9: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 6e6adc: shl eax, 3
        R.edx = R.eax < 0 ? -1 : 0; // 6e6adf: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6e6ae0: idiv ecx
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x74) | 0) >>> 0), 32); // 6e6ae2: cmp eax, dword ptr [esp + 0x74]
        if (R.cL) { pc = 0x6e6870; continue; } // 6e6ae6: jl 0x6e6870
        pc = 0x6e6aec; continue;
      case 0x6e6aec:
        R.logic(R.m.u32(((R.esp + 0x6c) | 0) >>> 0) & 0x40000, 32); // 6e6aec: test dword ptr [esp + 0x6c], 0x40000
        if (R.zf) { pc = 0x6e6c88; continue; } // 6e6af4: je 0x6e6c88
        pc = 0x6e6afa; continue;
      case 0x6e6afa:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6e6afa: mov edx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6e6b00: mov eax, dword ptr [ebp]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6e6b03: cmp eax, edx
        if (!R.cL) { pc = 0x6e6c88; continue; } // 6e6b05: jge 0x6e6c88
        pc = 0x6e6b0b; continue;
      case 0x6e6b0b:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6e6b0b: mov ecx, dword ptr [0xb74350]
        R.push((R.esi >>> 0)); // 6e6b11: push esi
        R.call(0x7c1950, { n: 1, thisEcx: false, calleeClean: true }); // 6e6b12: call 0x7c1950
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e6b17: movsx eax, al
        R.ecx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 6e6b1a: mov ecx, dword ptr [esp + 0x70]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 6e6b1e: mov dword ptr [esp + 0x74], eax
        R.fpush(R.m.s32(((R.esp + 0x74) | 0) >>> 0)); // 6e6b22: fild dword ptr [esp + 0x74]
        R.sub((R.ecx >>> 0), R.m.u32(((R.ebp + 0x39) | 0) >>> 0), 32); // 6e6b26: cmp ecx, dword ptr [ebp + 0x39]
        R.st[0] = R.st[0] * 0.2; // 6e6b29: fmul qword ptr [0x968918]
        R.m.wf32(((R.esp + 0x74) | 0) >>> 0, R.st[0]); R.fpop(); // 6e6b2f: fstp dword ptr [esp + 0x74]
        if (!R.zf) { pc = 0x6e6c08; continue; } // 6e6b33: jne 0x6e6c08
        pc = 0x6e6b39; continue;
      case 0x6e6b39:
        R.eax = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 6e6b39: mov eax, dword ptr [esp + 0x78]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e6b3d: test eax, eax
        if (R.zf) { pc = 0x6e6c08; continue; } // 6e6b3f: je 0x6e6c08
        pc = 0x6e6b45; continue;
      case 0x6e6b45:
        R.ecx = (R.m.u32(((R.eax + 0x3e) | 0) >>> 0)) | 0; // 6e6b45: mov ecx, dword ptr [eax + 0x3e]
        R.edx = (R.m.u32(((R.eax + 0x42) | 0) >>> 0)) | 0; // 6e6b48: mov edx, dword ptr [eax + 0x42]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e6b4b: mov ax, word ptr [ebp + 0x40]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 6e6b4f: mov dword ptr [esp + 0x48], ecx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 6e6b53: mov dword ptr [esp + 0x4c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x4a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e6b57: mov dx, word ptr [esp + 0x4a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6e6b5c: cmp dx, ax
        if (R.cf) { pc = 0x6e6b78; continue; } // 6e6b5f: jb 0x6e6b78
        pc = 0x6e6b61; continue;
      case 0x6e6b61:
        if (!R.cBE) { pc = 0x6e6c08; continue; } // 6e6b61: ja 0x6e6c08
        pc = 0x6e6b67; continue;
      case 0x6e6b67:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e6b67: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x3e) | 0) >>> 0), 16); // 6e6b69: cmp cx, word ptr [ebp + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6e6b6d: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e6b70: test eax, eax
        if (R.zf) { pc = 0x6e6c08; continue; } // 6e6b72: je 0x6e6c08
        pc = 0x6e6b78; continue;
      case 0x6e6b78:
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 6e6b78: lea eax, [esp + 0x2c]
        R.push(0x16d); // 6e6b7c: push 0x16d
        R.push((R.eax >>> 0)); // 6e6b81: push eax
        R.ecx = (0xae2c90) | 0; // 6e6b82: mov ecx, 0xae2c90
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 6e6b87: call 0x54c8e0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6e6b8c: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6e6b8e: mov edx, dword ptr [eax + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e6b91: mov ax, word ptr [ebp + 0x40]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 6e6b95: mov dword ptr [esp + 0x48], ecx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 6e6b99: mov dword ptr [esp + 0x4c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x4a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e6b9d: mov dx, word ptr [esp + 0x4a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6e6ba2: cmp dx, ax
        if (R.cf) { pc = 0x6e6bb6; continue; } // 6e6ba5: jb 0x6e6bb6
        pc = 0x6e6ba7; continue;
      case 0x6e6ba7:
        if (!R.cBE) { pc = 0x6e6c08; continue; } // 6e6ba7: ja 0x6e6c08
        pc = 0x6e6ba9; continue;
      case 0x6e6ba9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e6ba9: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x3e) | 0) >>> 0), 16); // 6e6bab: cmp cx, word ptr [ebp + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6e6baf: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e6bb2: test eax, eax
        if (R.zf) { pc = 0x6e6c08; continue; } // 6e6bb4: je 0x6e6c08
        pc = 0x6e6bb6; continue;
      case 0x6e6bb6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e6bb6: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e6bb8: mov ax, word ptr [ebp + 0x40]
        R.ecx = ((R.eax >>> 0)) | 0; // 6e6bbc: mov ecx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e6bbe: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e6bc0: mov ax, word ptr [0xae2c92]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e6bc6: sub eax, ecx
        R.ecx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e6bc8: movsx ecx, word ptr [ebp + 0x3e]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6e6bcc: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6e6bcf: lea eax, [eax + edx*8]
        R.edx = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e6bd2: movsx edx, word ptr [0xae2c90]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6e6bd9: lea eax, [eax + eax*4]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e6bdc: sub eax, ecx
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e6bde: add eax, edx
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 6e6be0: mov dword ptr [esp + 0x48], eax
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 6e6be4: fild dword ptr [esp + 0x48]
        R.fpush(R.st[0]); // 6e6be8: fld st(0)
        R.st[0] = 365.0 - R.st[0]; // 6e6bea: fsubr qword ptr [0x969070]
        R.st[0] = R.st[0] * 7.5; // 6e6bf0: fmul qword ptr [0x968eb0]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6e6bf6: fxch st(1)
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x74) | 0)); // 6e6bf8: fmul dword ptr [esp + 0x74]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6e6bfc: faddp st(1)
        R.st[0] = R.st[0] * 0.0027397260273972603; // 6e6bfe: fmul qword ptr [0x968e10]
        R.m.wf32(((R.esp + 0x74) | 0) >>> 0, R.st[0]); R.fpop(); // 6e6c04: fstp dword ptr [esp + 0x74]
        pc = 0x6e6c08; continue;
      case 0x6e6c08:
        R.fpush(R.f32(((R.esp + 0x74) | 0))); // 6e6c08: fld dword ptr [esp + 0x74]
        R.fcom(R.st[0], 6.8); R.fpop(); // 6e6c0c: fcomp qword ptr [0x968998]
        R.fpush(R.f32(((R.esp + 0x74) | 0))); // 6e6c12: fld dword ptr [esp + 0x74]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e6c16: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e6c18: test ah, 0x41
        if (!R.zf) { pc = 0x6e6c4a; continue; } // 6e6c1b: jne 0x6e6c4a
        pc = 0x6e6c1d; continue;
      case 0x6e6c1d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e6c1d: mov bl, byte ptr [esp + 0x11]
        R.st[0] = R.st[0] * 3.125; // 6e6c21: fmul qword ptr [0x96d638]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e6c27: movsx eax, bl
        R.st[0] = R.st[0] - 21.0; // 6e6c2a: fsub qword ptr [0x96d630]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 6e6c30: mov dword ptr [esp + 0x74], eax
        R.fpush(R.m.s32(((R.esp + 0x74) | 0) >>> 0)); // 6e6c34: fild dword ptr [esp + 0x74]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6e6c38: fmulp st(1)
        R.ftol(); // 6e6c3a: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e6c3f: movsx ecx, al
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e6c42: add edi, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 6e6c44: mov dword ptr [esp + 0x18], edi
        pc = 0x6e6c8c; continue; // 6e6c48: jmp 0x6e6c8c
      case 0x6e6c4a:
        R.fcom(R.st[0], 0.0); R.fpop(); // 6e6c4a: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e6c50: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e6c52: test ah, 0x41
        if (!R.zf) { pc = 0x6e6c88; continue; } // 6e6c55: jne 0x6e6c88
        pc = 0x6e6c57; continue;
      case 0x6e6c57:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e6c57: mov bl, byte ptr [esp + 0x11]
        R.fpush(R.f32(((R.esp + 0x74) | 0))); // 6e6c5b: fld dword ptr [esp + 0x74]
        R.st[0] = R.st[0] * 6.25; // 6e6c5f: fmul qword ptr [0x96d628]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e6c65: movsx edx, bl
        R.st[0] = R.st[0] - 42.0; // 6e6c68: fsub qword ptr [0x96d620]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.edx >>> 0)); // 6e6c6e: mov dword ptr [esp + 0x74], edx
        R.fpush(R.m.s32(((R.esp + 0x74) | 0) >>> 0)); // 6e6c72: fild dword ptr [esp + 0x74]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6e6c76: fmulp st(1)
        R.ftol(); // 6e6c78: call 0x945640
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e6c7d: movsx eax, al
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6e6c80: add edi, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 6e6c82: mov dword ptr [esp + 0x18], edi
        pc = 0x6e6c8c; continue; // 6e6c86: jmp 0x6e6c8c
      case 0x6e6c88:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e6c88: mov bl, byte ptr [esp + 0x11]
        pc = 0x6e6c8c; continue;
      case 0x6e6c8c:
        R.logic(R.m.u8(((R.esp + 0x6c) | 0) >>> 0) & 0x2, 8); // 6e6c8c: test byte ptr [esp + 0x6c], 2
        if (R.zf) { pc = 0x6e7065; continue; } // 6e6c91: je 0x6e7065
        pc = 0x6e6c97; continue;
      case 0x6e6c97:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6e6c97: mov ecx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6e6c9d: mov eax, dword ptr [ebp]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6e6ca0: cmp eax, ecx
        if (!R.cL) { pc = 0x6e7065; continue; } // 6e6ca2: jge 0x6e7065
        pc = 0x6e6ca8; continue;
      case 0x6e6ca8:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6e6ca8: test bl, bl
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, 0x40d9999a); // 6e6caa: mov dword ptr [esp + 0x74], 0x40d9999a
        if (R.zf) { pc = 0x6e6cef; continue; } // 6e6cb2: je 0x6e6cef
        pc = 0x6e6cb4; continue;
      case 0x6e6cb4:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6e6cb4: mov eax, dword ptr [esp + 0x18]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e6cb8: movsx ecx, bl
        R.edx = R.eax < 0 ? -1 : 0; // 6e6cbb: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6e6cbc: idiv ecx
        R.sub((R.eax >>> 0), 0x96, 32); // 6e6cbe: cmp eax, 0x96
        if (R.cLE) { pc = 0x6e6cef; continue; } // 6e6cc3: jle 0x6e6cef
        pc = 0x6e6cc5; continue;
      case 0x6e6cc5:
        R.eax = (R.add((R.eax >>> 0), 0xffffff6a, 32)) | 0; // 6e6cc5: add eax, 0xffffff6a
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 6e6cca: mov dword ptr [esp + 0x74], eax
        R.fpush(R.m.s32(((R.esp + 0x74) | 0) >>> 0)); // 6e6cce: fild dword ptr [esp + 0x74]
        R.st[0] = R.st[0] * 0.05000000074505806; // 6e6cd2: fmul dword ptr [0x96d61c]
        R.st[0] = R.st[0] + 6.800000190734863; // 6e6cd8: fadd dword ptr [0x96d618]
        R.fpush(R.st[0]); // 6e6cde: fld st(0)
        R.fcom(R.st[0], 7.3); R.fpop(); // 6e6ce0: fcomp qword ptr [0x96d610]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e6ce6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e6ce8: test ah, 0x41
        if (!R.zf) { pc = 0x6e6d2d; continue; } // 6e6ceb: jne 0x6e6d2d
        pc = 0x6e6ced; continue;
      case 0x6e6ced:
        pc = 0x6e6d25; continue; // 6e6ced: jmp 0x6e6d25
      case 0x6e6cef:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6e6cef: mov eax, dword ptr [esp + 0x24]
        R.sub(((R.eax >>> 0) & 0xffff), 0x96, 16); // 6e6cf3: cmp ax, 0x96
        if (R.cLE) { pc = 0x6e6d31; continue; } // 6e6cf7: jle 0x6e6d31
        pc = 0x6e6cf9; continue;
      case 0x6e6cf9:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6e6cf9: movsx edx, ax
        R.edx = (R.sub((R.edx >>> 0), 0x96, 32)) | 0; // 6e6cfc: sub edx, 0x96
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.edx >>> 0)); // 6e6d02: mov dword ptr [esp + 0x74], edx
        R.fpush(R.m.s32(((R.esp + 0x74) | 0) >>> 0)); // 6e6d06: fild dword ptr [esp + 0x74]
        R.st[0] = R.st[0] * 0.05000000074505806; // 6e6d0a: fmul dword ptr [0x96d61c]
        R.st[0] = R.st[0] + 6.800000190734863; // 6e6d10: fadd dword ptr [0x96d618]
        R.fpush(R.st[0]); // 6e6d16: fld st(0)
        R.fcom(R.st[0], 7.3); R.fpop(); // 6e6d18: fcomp qword ptr [0x96d610]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e6d1e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e6d20: test ah, 0x41
        if (!R.zf) { pc = 0x6e6d2d; continue; } // 6e6d23: jne 0x6e6d2d
        pc = 0x6e6d25; continue;
      case 0x6e6d25:
        R.fpop(); // 6e6d25: fstp st(0)
        R.fpush(7.3); // 6e6d27: fld qword ptr [0x96d610]
        pc = 0x6e6d2d; continue;
      case 0x6e6d2d:
        R.m.wf32(((R.esp + 0x74) | 0) >>> 0, R.st[0]); R.fpop(); // 6e6d2d: fstp dword ptr [esp + 0x74]
        pc = 0x6e6d31; continue;
      case 0x6e6d31:
        R.eax = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 6e6d31: mov eax, dword ptr [esp + 0x74]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6e6d35: mov ecx, dword ptr [0xb74350]
        R.push((R.eax >>> 0)); // 6e6d3b: push eax
        R.push(0x12); // 6e6d3c: push 0x12
        R.push(0x6); // 6e6d3e: push 6
        R.push((R.esi >>> 0)); // 6e6d40: push esi
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 6e6d41: call 0x7c1e30
        R.ecx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 6e6d46: mov ecx, dword ptr [esp + 0x70]
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 6e6d4a: mov eax, dword ptr [ebp + 0x39]
        R.m.wf32(((R.esp + 0x74) | 0) >>> 0, R.st[0]); R.fpop(); // 6e6d4d: fstp dword ptr [esp + 0x74]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6e6d51: cmp ecx, eax
        if (!R.zf) { pc = 0x6e6ec2; continue; } // 6e6d53: jne 0x6e6ec2
        pc = 0x6e6d59; continue;
      case 0x6e6d59:
        R.eax = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 6e6d59: mov eax, dword ptr [esp + 0x78]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e6d5d: test eax, eax
        if (R.zf) { pc = 0x6e6ec2; continue; } // 6e6d5f: je 0x6e6ec2
        pc = 0x6e6d65; continue;
      case 0x6e6d65:
        R.ecx = (R.m.u32(((R.eax + 0x3e) | 0) >>> 0)) | 0; // 6e6d65: mov ecx, dword ptr [eax + 0x3e]
        R.edx = (R.m.u32(((R.eax + 0x42) | 0) >>> 0)) | 0; // 6e6d68: mov edx, dword ptr [eax + 0x42]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e6d6b: mov ax, word ptr [ebp + 0x40]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 6e6d6f: mov dword ptr [esp + 0x48], ecx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 6e6d73: mov dword ptr [esp + 0x4c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x4a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e6d77: mov dx, word ptr [esp + 0x4a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6e6d7c: cmp dx, ax
        if (R.cf) { pc = 0x6e6d98; continue; } // 6e6d7f: jb 0x6e6d98
        pc = 0x6e6d81; continue;
      case 0x6e6d81:
        if (!R.cBE) { pc = 0x6e6ec2; continue; } // 6e6d81: ja 0x6e6ec2
        pc = 0x6e6d87; continue;
      case 0x6e6d87:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e6d87: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x3e) | 0) >>> 0), 16); // 6e6d89: cmp cx, word ptr [ebp + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6e6d8d: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e6d90: test eax, eax
        if (R.zf) { pc = 0x6e6ec2; continue; } // 6e6d92: je 0x6e6ec2
        pc = 0x6e6d98; continue;
      case 0x6e6d98:
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 6e6d98: lea eax, [esp + 0x2c]
        R.push(0x16d); // 6e6d9c: push 0x16d
        R.push((R.eax >>> 0)); // 6e6da1: push eax
        R.ecx = (0xae2c90) | 0; // 6e6da2: mov ecx, 0xae2c90
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 6e6da7: call 0x54c8e0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6e6dac: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6e6dae: mov edx, dword ptr [eax + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e6db1: mov ax, word ptr [ebp + 0x40]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 6e6db5: mov dword ptr [esp + 0x48], ecx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 6e6db9: mov dword ptr [esp + 0x4c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x4a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e6dbd: mov dx, word ptr [esp + 0x4a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6e6dc2: cmp dx, ax
        if (R.cf) { pc = 0x6e6dde; continue; } // 6e6dc5: jb 0x6e6dde
        pc = 0x6e6dc7; continue;
      case 0x6e6dc7:
        if (!R.cBE) { pc = 0x6e6ec2; continue; } // 6e6dc7: ja 0x6e6ec2
        pc = 0x6e6dcd; continue;
      case 0x6e6dcd:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e6dcd: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x3e) | 0) >>> 0), 16); // 6e6dcf: cmp cx, word ptr [ebp + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6e6dd3: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e6dd6: test eax, eax
        if (R.zf) { pc = 0x6e6ec2; continue; } // 6e6dd8: je 0x6e6ec2
        pc = 0x6e6dde; continue;
      case 0x6e6dde:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e6dde: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e6de0: mov ax, word ptr [ebp + 0x40]
        R.ecx = ((R.eax >>> 0)) | 0; // 6e6de4: mov ecx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e6de6: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e6de8: mov ax, word ptr [0xae2c92]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e6dee: sub eax, ecx
        R.ecx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e6df0: movsx ecx, word ptr [ebp + 0x3e]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6e6df4: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6e6df7: lea eax, [eax + edx*8]
        R.edx = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e6dfa: movsx edx, word ptr [0xae2c90]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6e6e01: lea eax, [eax + eax*4]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e6e04: sub eax, ecx
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e6e06: add eax, edx
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 6e6e08: mov dword ptr [esp + 0x48], eax
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 6e6e0c: mov eax, dword ptr [ebp + 0x61]
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 6e6e0f: fild dword ptr [esp + 0x48]
        R.ecx = (((R.m.u8(((R.eax + 0xf) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e6e13: movsx ecx, byte ptr [eax + 0xf]
        R.fpush(R.st[0]); // 6e6e17: fld st(0)
        R.st[0] = 365.0 - R.st[0]; // 6e6e19: fsubr qword ptr [0x969070]
        R.eax = (0x66666667) | 0; // 6e6e1f: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e6e24: imul ecx
        R.st[0] = R.st[0] * 7.5; // 6e6e26: fmul qword ptr [0x968eb0]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6e6e2c: fxch st(1)
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x74) | 0)); // 6e6e2e: fmul dword ptr [esp + 0x74]
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e6e32: movsx eax, byte ptr [esp + 0x12]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6e6e37: faddp st(1)
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 6e6e39: sar edx, 2
        R.ecx = ((R.edx >>> 0)) | 0; // 6e6e3c: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6e6e3e: shr ecx, 0x1f
        R.st[0] = R.st[0] * 0.0027397260273972603; // 6e6e41: fmul qword ptr [0x968e10]
        R.m.wf32(((R.esp + 0x74) | 0) >>> 0, R.st[0]); R.fpop(); // 6e6e47: fstp dword ptr [esp + 0x74]
        R.edx = (((R.edx + R.ecx + 0x22) | 0)) | 0; // 6e6e4b: lea edx, [edx + ecx + 0x22]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6e6e4f: cmp eax, edx
        if (R.cLE) { pc = 0x6e6ec2; continue; } // 6e6e51: jle 0x6e6ec2
        pc = 0x6e6e53; continue;
      case 0x6e6e53:
        R.edi = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6e6e53: mov edi, dword ptr [0xb74350]
        R.fpush(R.f64(((R.edi + 0x18) | 0))); // 6e6e59: fld qword ptr [edi + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6e6e5c: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e6e62: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6e6e64: test ah, 0x40
        if (!R.zf) { pc = 0x6e6e71; continue; } // 6e6e67: jne 0x6e6e71
        pc = 0x6e6e69; continue;
      case 0x6e6e69:
        R.fpush(R.f64(((R.edi + 0x10) | 0))); // 6e6e69: fld qword ptr [edi + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.edi + 0x18) | 0)); // 6e6e6c: fdiv qword ptr [edi + 0x18]
        pc = 0x6e6e77; continue; // 6e6e6f: jmp 0x6e6e77
      case 0x6e6e71:
        R.fpush(6.8); // 6e6e71: fld qword ptr [0x968998]
        pc = 0x6e6e77; continue;
      case 0x6e6e77:
        R.fpush(R.f32(((R.esp + 0x74) | 0))); // 6e6e77: fld dword ptr [esp + 0x74]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 6e6e7b: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e6e7d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e6e7f: test ah, 0x41
        R.fpop(); // 6e6e82: fstp st(0)
        if (!R.zf) { pc = 0x6e6ec8; continue; } // 6e6e84: jne 0x6e6ec8
        pc = 0x6e6e86; continue;
      case 0x6e6e86:
        R.fpush(R.f64(((R.edi + 0x18) | 0))); // 6e6e86: fld qword ptr [edi + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6e6e89: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e6e8f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6e6e91: test ah, 0x40
        if (!R.zf) { pc = 0x6e6eac; continue; } // 6e6e94: jne 0x6e6eac
        pc = 0x6e6e96; continue;
      case 0x6e6e96:
        R.fpush(R.f64(((R.edi + 0x10) | 0))); // 6e6e96: fld qword ptr [edi + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.edi + 0x18) | 0)); // 6e6e99: fdiv qword ptr [edi + 0x18]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x74) | 0)); // 6e6e9c: fadd dword ptr [esp + 0x74]
        R.st[0] = R.st[0] * 0.5; // 6e6ea0: fmul dword ptr [0x968f18]
        R.m.wf32(((R.esp + 0x74) | 0) >>> 0, R.st[0]); R.fpop(); // 6e6ea6: fstp dword ptr [esp + 0x74]
        pc = 0x6e6ec8; continue; // 6e6eaa: jmp 0x6e6ec8
      case 0x6e6eac:
        R.fpush(6.8); // 6e6eac: fld qword ptr [0x968998]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x74) | 0)); // 6e6eb2: fadd dword ptr [esp + 0x74]
        R.st[0] = R.st[0] * 0.5; // 6e6eb6: fmul dword ptr [0x968f18]
        R.m.wf32(((R.esp + 0x74) | 0) >>> 0, R.st[0]); R.fpop(); // 6e6ebc: fstp dword ptr [esp + 0x74]
        pc = 0x6e6ec8; continue; // 6e6ec0: jmp 0x6e6ec8
      case 0x6e6ec2:
        R.edi = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6e6ec2: mov edi, dword ptr [0xb74350]
        pc = 0x6e6ec8; continue;
      case 0x6e6ec8:
        R.fpush(R.f32(((R.esp + 0x74) | 0))); // 6e6ec8: fld dword ptr [esp + 0x74]
        R.fcom(R.st[0], 8.0); R.fpop(); // 6e6ecc: fcomp qword ptr [0x968f10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e6ed2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e6ed4: test ah, 0x41
        if (!R.zf) { pc = 0x6e6f02; continue; } // 6e6ed7: jne 0x6e6f02
        pc = 0x6e6ed9; continue;
      case 0x6e6ed9:
        R.fpush(R.f32(((R.esp + 0x74) | 0))); // 6e6ed9: fld dword ptr [esp + 0x74]
        R.st[0] = R.st[0] * 25.0; // 6e6edd: fmul dword ptr [0x96af88]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e6ee3: movsx ecx, bl
        R.st[0] = R.st[0] - 170.0; // 6e6ee6: fsub dword ptr [0x96d608]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 6e6eec: mov dword ptr [esp + 0x48], ecx
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x48) | 0) >>> 0); // 6e6ef0: fimul dword ptr [esp + 0x48]
        R.ftol(); // 6e6ef4: call 0x945640
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e6ef9: movsx edx, al
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x18) | 0) >>> 0), (R.edx >>> 0), 32)); // 6e6efc: add dword ptr [esp + 0x18], edx
        pc = 0x6e6f78; continue; // 6e6f00: jmp 0x6e6f78
      case 0x6e6f02:
        R.fpush(R.f32(((R.esp + 0x74) | 0))); // 6e6f02: fld dword ptr [esp + 0x74]
        R.fcom(R.st[0], 6.8); R.fpop(); // 6e6f06: fcomp qword ptr [0x968998]
        R.fpush(R.f32(((R.esp + 0x74) | 0))); // 6e6f0c: fld dword ptr [esp + 0x74]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e6f10: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e6f12: test ah, 0x41
        if (!R.zf) { pc = 0x6e6f3e; continue; } // 6e6f15: jne 0x6e6f3e
        pc = 0x6e6f17; continue;
      case 0x6e6f17:
        R.st[0] = R.st[0] * 12.5; // 6e6f17: fmul qword ptr [0x96afc8]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e6f1d: movsx eax, bl
        R.st[0] = R.st[0] - 85.0; // 6e6f20: fsub qword ptr [0x96d510]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 6e6f26: mov dword ptr [esp + 0x48], eax
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 6e6f2a: fild dword ptr [esp + 0x48]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6e6f2e: fmulp st(1)
        R.ftol(); // 6e6f30: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e6f35: movsx ecx, al
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x18) | 0) >>> 0), (R.ecx >>> 0), 32)); // 6e6f38: add dword ptr [esp + 0x18], ecx
        pc = 0x6e6f78; continue; // 6e6f3c: jmp 0x6e6f78
      case 0x6e6f3e:
        R.fcom(R.st[0], 0.0); R.fpop(); // 6e6f3e: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e6f44: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e6f46: test ah, 0x41
        if (!R.zf) { pc = 0x6e6f78; continue; } // 6e6f49: jne 0x6e6f78
        pc = 0x6e6f4b; continue;
      case 0x6e6f4b:
        R.fpush(R.f32(((R.esp + 0x74) | 0))); // 6e6f4b: fld dword ptr [esp + 0x74]
        R.st[0] = R.st[0] * 25.0; // 6e6f4f: fmul dword ptr [0x96af88]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e6f55: movsx edx, bl
        R.st[0] = R.st[0] - 170.0; // 6e6f58: fsub dword ptr [0x96d608]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 6e6f5e: mov dword ptr [esp + 0x48], edx
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x48) | 0) >>> 0); // 6e6f62: fimul dword ptr [esp + 0x48]
        R.ftol(); // 6e6f66: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6e6f6b: mov ecx, dword ptr [esp + 0x18]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e6f6f: movsx eax, al
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e6f72: add ecx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 6e6f74: mov dword ptr [esp + 0x18], ecx
        pc = 0x6e6f78; continue;
      case 0x6e6f78:
        R.ecx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 6e6f78: mov ecx, dword ptr [esp + 0x70]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6e6f7c: test ecx, ecx
        if (R.zf) { pc = 0x6e7065; continue; } // 6e6f7e: je 0x6e7065
        pc = 0x6e6f84; continue;
      case 0x6e6f84:
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 6e6f84: mov eax, dword ptr [ebp + 0x39]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6e6f87: cmp ecx, eax
        if (R.zf) { pc = 0x6e6fa1; continue; } // 6e6f89: je 0x6e6fa1
        pc = 0x6e6f8b; continue;
      case 0x6e6f8b:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e6f8b: test eax, eax
        if (R.zf) { pc = 0x6e7065; continue; } // 6e6f8d: je 0x6e7065
        pc = 0x6e6f93; continue;
      case 0x6e6f93:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 6e6f93: mov ecx, dword ptr [ecx + 0x53]
        R.edx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 6e6f96: mov edx, dword ptr [eax + 0x53]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6e6f99: cmp ecx, edx
        if (!R.zf) { pc = 0x6e7065; continue; } // 6e6f9b: jne 0x6e7065
        pc = 0x6e6fa1; continue;
      case 0x6e6fa1:
        R.fpush(R.f32(((R.esp + 0x74) | 0))); // 6e6fa1: fld dword ptr [esp + 0x74]
        R.st[0] = R.st[0] * 0.9; // 6e6fa5: fmul qword ptr [0x9689d8]
        R.m.wf32(((R.esp + 0x74) | 0) >>> 0, R.st[0]); R.fpop(); // 6e6fab: fstp dword ptr [esp + 0x74]
        R.edx = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 6e6faf: mov edx, dword ptr [esp + 0x74]
        R.ecx = ((R.edi >>> 0)) | 0; // 6e6fb3: mov ecx, edi
        R.push((R.edx >>> 0)); // 6e6fb5: push edx
        R.push(0x12); // 6e6fb6: push 0x12
        R.push(0x1); // 6e6fb8: push 1
        R.push((R.esi >>> 0)); // 6e6fba: push esi
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 6e6fbb: call 0x7c1e30
        R.fcom(R.st[0], 6.8); // 6e6fc0: fcom qword ptr [0x968998]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e6fc6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e6fc8: test ah, 0x41
        if (!R.zf) { pc = 0x6e6ff4; continue; } // 6e6fcb: jne 0x6e6ff4
        pc = 0x6e6fcd; continue;
      case 0x6e6fcd:
        R.st[0] = R.st[0] * 6.25; // 6e6fcd: fmul qword ptr [0x96d628]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e6fd3: movsx eax, bl
        R.st[0] = R.st[0] - 43.0; // 6e6fd6: fsub qword ptr [0x96d600]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 6e6fdc: mov dword ptr [esp + 0x74], eax
        R.fpush(R.m.s32(((R.esp + 0x74) | 0) >>> 0)); // 6e6fe0: fild dword ptr [esp + 0x74]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6e6fe4: fmulp st(1)
        R.ftol(); // 6e6fe6: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e6feb: movsx ecx, al
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x18) | 0) >>> 0), (R.ecx >>> 0), 32)); // 6e6fee: add dword ptr [esp + 0x18], ecx
        pc = 0x6e7030; continue; // 6e6ff2: jmp 0x6e7030
      case 0x6e6ff4:
        R.fcom(R.st[0], R.f32(((R.esp + 0x74) | 0))); // 6e6ff4: fcom dword ptr [esp + 0x74]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e6ff8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6e6ffa: test ah, 1
        if (R.zf) { pc = 0x6e702e; continue; } // 6e6ffd: je 0x6e702e
        pc = 0x6e6fff; continue;
      case 0x6e6fff:
        R.st[0] = R.st[0] * 85.0; // 6e6fff: fmul dword ptr [0x96d5f8]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e7005: movsx edx, bl
        R.st[0] = R.st[0] / R.f32(((R.esp + 0x74) | 0)); // 6e7008: fdiv dword ptr [esp + 0x74]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.edx >>> 0)); // 6e700c: mov dword ptr [esp + 0x74], edx
        R.st[0] = R.st[0] - 85.0; // 6e7010: fsub dword ptr [0x96d5f8]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x74) | 0) >>> 0); // 6e7016: fimul dword ptr [esp + 0x74]
        R.ftol(); // 6e701a: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6e701f: mov ecx, dword ptr [esp + 0x18]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e7023: movsx eax, al
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7026: add ecx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 6e7028: mov dword ptr [esp + 0x18], ecx
        pc = 0x6e7030; continue; // 6e702c: jmp 0x6e7030
      case 0x6e702e:
        R.fpop(); // 6e702e: fstp st(0)
        pc = 0x6e7030; continue;
      case 0x6e7030:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6e7030: mov ecx, dword ptr [0xb74350]
        R.push(0x3fb66666); // 6e7036: push 0x3fb66666
        R.push(0x14); // 6e703b: push 0x14
        R.push(0x6); // 6e703d: push 6
        R.push((R.esi >>> 0)); // 6e703f: push esi
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 6e7040: call 0x7c1e30
        R.st[0] = R.st[0] * 40.0; // 6e7045: fmul qword ptr [0x968e30]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e704b: movsx ecx, bl
        R.st[0] = R.st[0] - 60.0; // 6e704e: fsub qword ptr [0x96d5f0]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.ecx >>> 0)); // 6e7054: mov dword ptr [esp + 0x74], ecx
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x74) | 0) >>> 0); // 6e7058: fimul dword ptr [esp + 0x74]
        R.ftol(); // 6e705c: call 0x945640
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x18) | 0) >>> 0), (R.eax >>> 0), 32)); // 6e7061: add dword ptr [esp + 0x18], eax
        pc = 0x6e7065; continue;
      case 0x6e7065:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6e7065: test bl, bl
        if (R.zf) { pc = 0x6e70aa; continue; } // 6e7067: je 0x6e70aa
        pc = 0x6e7069; continue;
      case 0x6e7069:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6e7069: mov eax, dword ptr [esp + 0x18]
        R.ecx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e706d: movsx ecx, byte ptr [esp + 0x11]
        R.edx = R.eax < 0 ? -1 : 0; // 6e7072: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6e7073: idiv ecx
        R.ebx = ((R.eax >>> 0)) | 0; // 6e7075: mov ebx, eax
        R.sub((R.ebx >>> 0), 0x96, 32); // 6e7077: cmp ebx, 0x96
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 6e707d: mov dword ptr [esp + 0x14], ebx
        if (R.cLE) { pc = 0x6e70ae; continue; } // 6e7081: jle 0x6e70ae
        pc = 0x6e7083; continue;
      case 0x6e7083:
        R.ebx = (R.add((R.ebx >>> 0), 0xffffff6a, 32)) | 0; // 6e7083: add ebx, 0xffffff6a
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.ebx >>> 0)); // 6e7089: mov dword ptr [esp + 0x74], ebx
        R.fpush(R.m.s32(((R.esp + 0x74) | 0) >>> 0)); // 6e708d: fild dword ptr [esp + 0x74]
        R.st[0] = R.st[0] * 1.5; // 6e7091: fmul qword ptr [0x968940]
        R.st[0] = R.st[0] + 150.0; // 6e7097: fadd qword ptr [0x968f50]
        R.ftol(); // 6e709d: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 6e70a2: mov ebx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 6e70a4: mov dword ptr [esp + 0x14], ebx
        pc = 0x6e70ae; continue; // 6e70a8: jmp 0x6e70ae
      case 0x6e70aa:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e70aa: mov ebx, dword ptr [esp + 0x14]
        pc = 0x6e70ae; continue;
      case 0x6e70ae:
        R.logic(R.m.u8(((R.esp + 0x6c) | 0) >>> 0) & 0x8, 8); // 6e70ae: test byte ptr [esp + 0x6c], 8
        if (R.zf) { pc = 0x6e70e5; continue; } // 6e70b3: je 0x6e70e5
        pc = 0x6e70b5; continue;
      case 0x6e70b5:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6e70b5: mov edx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6e70bb: mov eax, dword ptr [ebp]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6e70be: cmp eax, edx
        if (!R.cL) { pc = 0x6e70e5; continue; } // 6e70c0: jge 0x6e70e5
        pc = 0x6e70c2; continue;
      case 0x6e70c2:
        R.eax = (((R.m.u8(((R.esi + 0x45) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e70c2: movsx eax, byte ptr [esi + 0x45]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 6e70c6: mov dword ptr [esp + 0x74], eax
        R.fpush(R.m.s32(((R.esp + 0x74) | 0) >>> 0)); // 6e70ca: fild dword ptr [esp + 0x74]
        R.st[0] = R.st[0] * 1.5; // 6e70ce: fmul qword ptr [0x968940]
        R.st[0] = R.st[0] - 15.0; // 6e70d4: fsub qword ptr [0x968e08]
        R.ftol(); // 6e70da: call 0x945640
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e70df: add ebx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 6e70e1: mov dword ptr [esp + 0x14], ebx
        pc = 0x6e70e5; continue;
      case 0x6e70e5:
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 6e70e5: mov eax, dword ptr [esp + 0x6c]
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6e70e9: test ah, 0x40
        if (R.zf) { pc = 0x6e74b0; continue; } // 6e70ec: je 0x6e74b0
        pc = 0x6e70f2; continue;
      case 0x6e70f2:
        R.ecx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 6e70f2: mov ecx, dword ptr [esp + 0x70]
        R.eax = (0x51eb851f) | 0; // 6e70f6: mov eax, 0x51eb851f
        R.edx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e70fb: movsx edx, word ptr [ecx + 0x80]
        R.ecx = (0x1b58) | 0; // 6e7102: mov ecx, 0x1b58
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7107: sub ecx, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7109: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 6e710b: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 6e710e: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e7110: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7113: add edx, eax
        R.sub((R.edx >>> 0), 0xa, 32); // 6e7115: cmp edx, 0xa
        if (!R.cL) { pc = 0x6e711c; continue; } // 6e7118: jge 0x6e711c
        pc = 0x6e711a; continue;
      case 0x6e711a:
        R.edx = ((R.edx & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 6e711a: mov dl, 0xa
        pc = 0x6e711c; continue;
      case 0x6e711c:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 6e711c: mov eax, dword ptr [ebp + 0x61]
        R.sub(R.m.u8(((R.eax + 0xf) | 0) >>> 0), 0x14, 8); // 6e711f: cmp byte ptr [eax + 0xf], 0x14
        if (!R.zf) { pc = 0x6e7129; continue; } // 6e7123: jne 0x6e7129
        pc = 0x6e7125; continue;
      case 0x6e7125:
        R.eax = ((R.eax & 0xffffff00) | (((0x24) & 0xff) << 0)) | 0; // 6e7125: mov al, 0x24
        pc = 0x6e713b; continue; // 6e7127: jmp 0x6e713b
      case 0x6e7129:
        R.sub(R.m.u8(((R.eax + 0x15) | 0) >>> 0), 0x14, 8); // 6e7129: cmp byte ptr [eax + 0x15], 0x14
        if (R.zf) { pc = 0x6e7139; continue; } // 6e712d: je 0x6e7139
        pc = 0x6e712f; continue;
      case 0x6e712f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e712f: mov cl, byte ptr [eax + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((0x23) & 0xff) << 0)) | 0; // 6e7132: mov al, 0x23
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 6e7134: cmp cl, 0x14
        if (!R.zf) { pc = 0x6e713b; continue; } // 6e7137: jne 0x6e713b
        pc = 0x6e7139; continue;
      case 0x6e7139:
        R.eax = ((R.eax & 0xffffff00) | (((0x22) & 0xff) << 0)) | 0; // 6e7139: mov al, 0x22
        pc = 0x6e713b; continue;
      case 0x6e713b:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 6e713b: cmp byte ptr [esp + 0x12], al
        if (R.cLE) { pc = 0x6e7191; continue; } // 6e713f: jle 0x6e7191
        pc = 0x6e7141; continue;
      case 0x6e7141:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e7141: movsx ecx, al
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7144: movsx eax, byte ptr [esp + 0x12]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e7149: sub eax, ecx
        R.ebx = (R.add((R.ebx >>> 0), 0xfffffffb, 32)) | 0; // 6e714b: add ebx, -5
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e714e: movsx ecx, dl
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 6e7151: mov dword ptr [esp + 0x74], eax
        R.fpush(R.m.s32(((R.esp + 0x74) | 0) >>> 0)); // 6e7155: fild dword ptr [esp + 0x74]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.ecx >>> 0)); // 6e7159: mov dword ptr [esp + 0x74], ecx
        R.fpush(R.m.s32(((R.esp + 0x74) | 0) >>> 0)); // 6e715d: fild dword ptr [esp + 0x74]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.ebx >>> 0)); // 6e7161: mov dword ptr [esp + 0x74], ebx
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 6e7165: fdivp st(1)
        R.st[0] = 1.0 - R.st[0]; // 6e7167: fsubr qword ptr [0x967890]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x14) | 0) >>> 0); // 6e716d: fimul dword ptr [esp + 0x14]
        R.fpush(R.m.s32(((R.esp + 0x74) | 0) >>> 0)); // 6e7171: fild dword ptr [esp + 0x74]
        R.m.wf64(((R.esp + 0x48) | 0) >>> 0, R.st[0]); R.fpop(); // 6e7175: fstp qword ptr [esp + 0x48]
        R.fcom(R.st[0], R.f64(((R.esp + 0x48) | 0))); // 6e7179: fcom qword ptr [esp + 0x48]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e717d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6e717f: test ah, 1
        if (!R.zf) { pc = 0x6e718a; continue; } // 6e7182: jne 0x6e718a
        pc = 0x6e7184; continue;
      case 0x6e7184:
        R.fpop(); // 6e7184: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x48) | 0))); // 6e7186: fld qword ptr [esp + 0x48]
        pc = 0x6e718a; continue;
      case 0x6e718a:
        R.ftol(); // 6e718a: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 6e718f: mov ebx, eax
        pc = 0x6e7191; continue;
      case 0x6e7191:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6e7191: mov ecx, dword ptr [0xb63d28]
        R.push((R.ebp >>> 0)); // 6e7197: push ebp
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 6e7198: call 0x62ed70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e719d: test eax, eax
        if (R.zf) { pc = 0x6e71a7; continue; } // 6e719f: je 0x6e71a7
        pc = 0x6e71a1; continue;
      case 0x6e71a1:
        R.edx = (((R.m.u16(((R.eax + 0x2c) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e71a1: movsx edx, word ptr [eax + 0x2c]
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 6e71a5: sub ebx, edx
        pc = 0x6e71a7; continue;
      case 0x6e71a7:
        R.edi = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 6e71a7: mov edi, dword ptr [esp + 0x50]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6e71ab: test edi, edi
        if (R.zf) { pc = 0x6e720a; continue; } // 6e71ad: je 0x6e720a
        pc = 0x6e71af; continue;
      case 0x6e71af:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e71af: mov al, byte ptr [esp + 0x40]
        R.ecx = ((R.ecx & 0xffffff00) | (((0x19) & 0xff) << 0)) | 0; // 6e71b3: mov cl, 0x19
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6e71b5: test al, 1
        if (R.zf) { pc = 0x6e71bb; continue; } // 6e71b7: je 0x6e71bb
        pc = 0x6e71b9; continue;
      case 0x6e71b9:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1d) & 0xff) << 0)) | 0; // 6e71b9: mov cl, 0x1d
        pc = 0x6e71bb; continue;
      case 0x6e71bb:
        R.eax = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e71bb: movsx eax, byte ptr [esp + 0x11]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 6e71c0: mov dword ptr [esp + 0x74], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e71c4: mov al, byte ptr [esp + 0x12]
        R.fpush(R.m.s32(((R.esp + 0x74) | 0) >>> 0)); // 6e71c8: fild dword ptr [esp + 0x74]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6e71cc: cmp al, cl
        R.st[0] = R.st[0] * 0.67; // 6e71ce: fmul qword ptr [0x968f80]
        R.st[0] = 3.5 - R.st[0]; // 6e71d4: fsubr qword ptr [0x968e38]
        if (R.cLE) { pc = 0x6e7208; continue; } // 6e71da: jle 0x6e7208
        pc = 0x6e71dc; continue;
      case 0x6e71dc:
        R.fcom(R.st[0], 0.0); // 6e71dc: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e71e2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e71e4: test ah, 0x41
        if (!R.zf) { pc = 0x6e7208; continue; } // 6e71e7: jne 0x6e7208
        pc = 0x6e71e9; continue;
      case 0x6e71e9:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e71e9: movsx edx, byte ptr [esp + 0x12]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e71ee: movsx ecx, cl
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e71f1: sub edx, ecx
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.edx >>> 0)); // 6e71f3: mov dword ptr [esp + 0x74], edx
        R.fpush(R.m.s32(((R.esp + 0x74) | 0) >>> 0)); // 6e71f7: fild dword ptr [esp + 0x74]
        R.st[0] = R.st[0] * R.st[1]; // 6e71fb: fmul st(1)
        R.ftol(); // 6e71fd: call 0x945640
        R.fpop(); // 6e7202: fstp st(0)
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7204: sub ebx, eax
        pc = 0x6e720a; continue; // 6e7206: jmp 0x6e720a
      case 0x6e7208:
        R.fpop(); // 6e7208: fstp st(0)
        pc = 0x6e720a; continue;
      case 0x6e720a:
        R.logic(R.m.u8(((R.esp + 0x68) | 0) >>> 0) & 0x1, 8); // 6e720a: test byte ptr [esp + 0x68], 1
        if (!R.zf) { pc = 0x6e72a1; continue; } // 6e720f: jne 0x6e72a1
        pc = 0x6e7215; continue;
      case 0x6e7215:
        R.eax = (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7215: movsx eax, byte ptr [esi + 0x19]
        R.edx = R.eax < 0 ? -1 : 0; // 6e7219: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e721a: sub eax, edx
        R.ecx = ((R.eax >>> 0)) | 0; // 6e721c: mov ecx, eax
        R.eax = (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e721e: movsx eax, byte ptr [esi + 0x18]
        R.edx = R.eax < 0 ? -1 : 0; // 6e7222: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7223: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6e7225: sar eax, 1
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 6e7227: sar ecx, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7229: add ecx, eax
        R.eax = (((R.m.u8(((R.esi + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e722b: movsx eax, byte ptr [esi + 0x17]
        R.edx = R.eax < 0 ? -1 : 0; // 6e722f: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7230: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6e7232: sar eax, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7234: add ecx, eax
        R.eax = (((R.m.u8(((R.esi + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7236: movsx eax, byte ptr [esi + 0x16]
        R.edx = R.eax < 0 ? -1 : 0; // 6e723a: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e723b: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6e723d: sar eax, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e723f: add ecx, eax
        R.eax = (((R.m.u8(((R.esi + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7241: movsx eax, byte ptr [esi + 0x15]
        R.edx = R.eax < 0 ? -1 : 0; // 6e7245: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7246: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6e7248: sar eax, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e724a: add ecx, eax
        R.eax = (((R.m.u8(((R.esi + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e724c: movsx eax, byte ptr [esi + 0x14]
        R.edx = R.eax < 0 ? -1 : 0; // 6e7250: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7251: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6e7253: sar eax, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7255: add ecx, eax
        R.eax = (((R.m.u8(((R.esi + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7257: movsx eax, byte ptr [esi + 0x13]
        R.edx = R.eax < 0 ? -1 : 0; // 6e725b: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e725c: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6e725e: sar eax, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7260: add ecx, eax
        R.eax = (((R.m.u8(((R.esi + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7262: movsx eax, byte ptr [esi + 0x12]
        R.edx = R.eax < 0 ? -1 : 0; // 6e7266: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7267: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6e7269: sar eax, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e726b: add ecx, eax
        R.eax = (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e726d: movsx eax, byte ptr [esi + 0x11]
        R.edx = R.eax < 0 ? -1 : 0; // 6e7271: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7272: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6e7274: sar eax, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7276: add ecx, eax
        R.eax = (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7278: movsx eax, byte ptr [esi + 0x10]
        R.edx = R.eax < 0 ? -1 : 0; // 6e727c: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e727d: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6e727f: sar eax, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7281: add ecx, eax
        R.sub((R.ecx >>> 0), 0x23, 32); // 6e7283: cmp ecx, 0x23
        if (R.cLE) { pc = 0x6e72a1; continue; } // 6e7286: jle 0x6e72a1
        pc = 0x6e7288; continue;
      case 0x6e7288:
        R.ecx = (R.add((R.ecx >>> 0), 0xffffffec, 32)) | 0; // 6e7288: add ecx, -0x14
        R.eax = (0x10624dd3) | 0; // 6e728b: mov eax, 0x10624dd3
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7290: imul ecx, ecx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7293: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 6e7295: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 6e7298: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e729a: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e729d: add edx, eax
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 6e729f: add ebx, edx
        pc = 0x6e72a1; continue;
      case 0x6e72a1:
        R.ecx = (((R.m.u8(((R.esi + 0x2f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e72a1: movsx ecx, byte ptr [esi + 0x2f]
        R.ecx = (R.sub((R.ecx >>> 0), 0xa, 32)) | 0; // 6e72a5: sub ecx, 0xa
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.ecx >>> 0)); // 6e72a8: mov dword ptr [esp + 0x74], ecx
        R.fpush(R.m.s32(((R.esp + 0x74) | 0) >>> 0)); // 6e72ac: fild dword ptr [esp + 0x74]
        R.st[0] = R.st[0] * 0.6666666666666666; // 6e72b0: fmul qword ptr [0x96a670]
        R.ftol(); // 6e72b6: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 6e72bb: mov ecx, dword ptr [esp + 0x70]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e72bf: add ebx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 6e72c1: mov dword ptr [esp + 0x14], ebx
        R.eax = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 6e72c5: mov eax, dword ptr [ecx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e72c8: test eax, eax
        if (R.zf) { pc = 0x6e74b0; continue; } // 6e72ca: je 0x6e74b0
        pc = 0x6e72d0; continue;
      case 0x6e72d0:
        R.edx = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 6e72d0: mov edx, dword ptr [ebp + 0x1a]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x77) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e72d3: mov al, byte ptr [eax + 0x77]
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.edx + 0x77) | 0) >>> 0), 8); // 6e72d6: cmp al, byte ptr [edx + 0x77]
        if (R.zf) { pc = 0x6e74b0; continue; } // 6e72d9: je 0x6e74b0
        pc = 0x6e72df; continue;
      case 0x6e72df:
        R.push(0x1); // 6e72df: push 1
        R.push((R.eax >>> 0)); // 6e72e1: push eax
        R.push((R.ecx >>> 0)); // 6e72e2: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6e72e3: mov ecx, dword ptr [0xb74350]
        R.push((R.ebp >>> 0)); // 6e72e9: push ebp
        R.call(0x7c6830, { n: 4, thisEcx: true, calleeClean: true }); // 6e72ea: call 0x7c6830
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6e72ef: test edi, edi
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6e72f1: mov cl, al
        if (R.zf) { pc = 0x6e7348; continue; } // 6e72f3: je 0x6e7348
        pc = 0x6e72f5; continue;
      case 0x6e72f5:
        R.eax = (((R.m.u8(((R.ebp + 0x56) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e72f5: movsx eax, byte ptr [ebp + 0x56]
        R.edx = R.eax < 0 ? -1 : 0; // 6e72f9: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e72fa: sub eax, edx
        R.edx = ((R.eax >>> 0)) | 0; // 6e72fc: mov edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e72fe: mov al, byte ptr [esp + 0x12]
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6e7302: sar edx, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e7304: sub al, dl
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e7306: movsx ecx, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 6e7309: add al, 5
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.ecx >>> 0)); // 6e730b: mov dword ptr [esp + 0x74], ecx
        R.fpush(R.m.s32(((R.esp + 0x74) | 0) >>> 0)); // 6e730f: fild dword ptr [esp + 0x74]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e7313: movsx edx, al
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.edx >>> 0)); // 6e7316: mov dword ptr [esp + 0x74], edx
        R.fpush(R.m.s32(((R.esp + 0x74) | 0) >>> 0)); // 6e731a: fild dword ptr [esp + 0x74]
        R.st[0] = R.st[0] * 0.83; // 6e731e: fmul qword ptr [0x96d0e8]
        R.st[0] = 26.0 - R.st[0]; // 6e7324: fsubr qword ptr [0x96d5d0]
        R.m.wf64(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 6e732a: fstp qword ptr [esp + 0x50]
        R.fcom(R.st[0], R.f64(((R.esp + 0x50) | 0))); // 6e732e: fcom qword ptr [esp + 0x50]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e7332: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e7334: test ah, 0x41
        if (R.zf) { pc = 0x6e733f; continue; } // 6e7337: je 0x6e733f
        pc = 0x6e7339; continue;
      case 0x6e7339:
        R.fpop(); // 6e7339: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x50) | 0))); // 6e733b: fld qword ptr [esp + 0x50]
        pc = 0x6e733f; continue;
      case 0x6e733f:
        R.ftol(); // 6e733f: call 0x945640
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6e7344: mov cl, al
        pc = 0x6e7377; continue; // 6e7346: jmp 0x6e7377
      case 0x6e7348:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e7348: fild dword ptr [esp + 0x14]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e734c: movsx eax, cl
        R.st[0] = R.st[0] * 0.06; // 6e734f: fmul qword ptr [0x96d1e0]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 6e7355: mov dword ptr [esp + 0x74], eax
        R.st[0] = R.st[0] - 5.0; // 6e7359: fsub qword ptr [0x9688a0]
        R.fpush(R.m.s32(((R.esp + 0x74) | 0) >>> 0)); // 6e735f: fild dword ptr [esp + 0x74]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 6e7363: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e7365: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6e7367: test ah, 1
        if (R.zf) { pc = 0x6e7375; continue; } // 6e736a: je 0x6e7375
        pc = 0x6e736c; continue;
      case 0x6e736c:
        R.ftol(); // 6e736c: call 0x945640
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6e7371: mov cl, al
        pc = 0x6e7377; continue; // 6e7373: jmp 0x6e7377
      case 0x6e7375:
        R.fpop(); // 6e7375: fstp st(0)
        pc = 0x6e7377; continue;
      case 0x6e7377:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e7377: mov al, byte ptr [ebp + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e737a: test al, al
        if (R.zf) { pc = 0x6e73a3; continue; } // 6e737c: je 0x6e73a3
        pc = 0x6e737e; continue;
      case 0x6e737e:
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 6e737e: and eax, 0xff
        R.edx = ((R.eax >>> 0)) | 0; // 6e7383: mov edx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7385: imul edx, eax
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 6e7388: mov eax, dword ptr [ebp + 0x1a]
        R.eax = (((R.m.u16(((R.eax + 0x8e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e738b: movsx eax, word ptr [eax + 0x8e]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7392: add edx, eax
        R.sub((R.edx >>> 0), 0x1388, 32); // 6e7394: cmp edx, 0x1388
        if (R.cLE) { pc = 0x6e73a3; continue; } // 6e739a: jle 0x6e73a3
        pc = 0x6e739c; continue;
      case 0x6e739c:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 6e739c: cmp cl, 5
        if (!R.cLE) { pc = 0x6e73a3; continue; } // 6e739f: jg 0x6e73a3
        pc = 0x6e73a1; continue;
      case 0x6e73a1:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 6e73a1: mov cl, 5
        pc = 0x6e73a3; continue;
      case 0x6e73a3:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e73a3: movsx eax, cl
        R.sub((R.eax >>> 0), 0x9, 32); // 6e73a6: cmp eax, 9
        if (!R.cBE) { pc = 0x6e74b0; continue; } // 6e73a9: ja 0x6e74b0
        pc = 0x6e73af; continue;
      case 0x6e73af:
        pc = [0x6e748a, 0x6e7475, 0x6e7460, 0x6e744b, 0x6e7436, 0x6e7421, 0x6e7409, 0x6e73f1, 0x6e73d9, 0x6e73b6][R.eax >>> 0]; continue; // 6e73af: jmp dword ptr [eax*4 + 0x6e866c]
      case 0x6e73b6:
        R.ecx = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 6e73b6: mov ecx, dword ptr [ebp + 0x1a]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e73b9: fild dword ptr [esp + 0x14]
        R.sub(R.m.u8(((R.ecx + 0x76) | 0) >>> 0), 0xe, 8); // 6e73bd: cmp byte ptr [ecx + 0x76], 0xe
        if (!R.zf) { pc = 0x6e73ce; continue; } // 6e73c1: jne 0x6e73ce
        pc = 0x6e73c3; continue;
      case 0x6e73c3:
        R.st[0] = R.st[0] * 0.98; // 6e73c3: fmul qword ptr [0x96d5c8]
        pc = 0x6e74a5; continue; // 6e73c9: jmp 0x6e74a5
      case 0x6e73ce:
        R.st[0] = R.st[0] * 0.99; // 6e73ce: fmul qword ptr [0x968e50]
        pc = 0x6e74a5; continue; // 6e73d4: jmp 0x6e74a5
      case 0x6e73d9:
        R.edx = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 6e73d9: mov edx, dword ptr [ebp + 0x1a]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e73dc: fild dword ptr [esp + 0x14]
        R.sub(R.m.u8(((R.edx + 0x76) | 0) >>> 0), 0xe, 8); // 6e73e0: cmp byte ptr [edx + 0x76], 0xe
        if (!R.zf) { pc = 0x6e73c3; continue; } // 6e73e4: jne 0x6e73c3
        pc = 0x6e73e6; continue;
      case 0x6e73e6:
        R.st[0] = R.st[0] * 0.96; // 6e73e6: fmul qword ptr [0x96d5c0]
        pc = 0x6e74a5; continue; // 6e73ec: jmp 0x6e74a5
      case 0x6e73f1:
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 6e73f1: mov eax, dword ptr [ebp + 0x1a]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e73f4: fild dword ptr [esp + 0x14]
        R.sub(R.m.u8(((R.eax + 0x76) | 0) >>> 0), 0xe, 8); // 6e73f8: cmp byte ptr [eax + 0x76], 0xe
        if (!R.zf) { pc = 0x6e73e6; continue; } // 6e73fc: jne 0x6e73e6
        pc = 0x6e73fe; continue;
      case 0x6e73fe:
        R.st[0] = R.st[0] * 0.93; // 6e73fe: fmul qword ptr [0x96d5b8]
        pc = 0x6e74a5; continue; // 6e7404: jmp 0x6e74a5
      case 0x6e7409:
        R.ecx = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 6e7409: mov ecx, dword ptr [ebp + 0x1a]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e740c: fild dword ptr [esp + 0x14]
        R.sub(R.m.u8(((R.ecx + 0x76) | 0) >>> 0), 0xe, 8); // 6e7410: cmp byte ptr [ecx + 0x76], 0xe
        if (!R.zf) { pc = 0x6e73fe; continue; } // 6e7414: jne 0x6e73fe
        pc = 0x6e7416; continue;
      case 0x6e7416:
        R.st[0] = R.st[0] * 0.89; // 6e7416: fmul qword ptr [0x96d5b0]
        pc = 0x6e74a5; continue; // 6e741c: jmp 0x6e74a5
      case 0x6e7421:
        R.edx = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 6e7421: mov edx, dword ptr [ebp + 0x1a]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e7424: fild dword ptr [esp + 0x14]
        R.sub(R.m.u8(((R.edx + 0x76) | 0) >>> 0), 0xe, 8); // 6e7428: cmp byte ptr [edx + 0x76], 0xe
        if (!R.zf) { pc = 0x6e7416; continue; } // 6e742c: jne 0x6e7416
        pc = 0x6e742e; continue;
      case 0x6e742e:
        R.st[0] = R.st[0] * 0.84; // 6e742e: fmul qword ptr [0x96d5a8]
        pc = 0x6e74a5; continue; // 6e7434: jmp 0x6e74a5
      case 0x6e7436:
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 6e7436: mov eax, dword ptr [ebp + 0x1a]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e7439: fild dword ptr [esp + 0x14]
        R.sub(R.m.u8(((R.eax + 0x76) | 0) >>> 0), 0xe, 8); // 6e743d: cmp byte ptr [eax + 0x76], 0xe
        if (!R.zf) { pc = 0x6e742e; continue; } // 6e7441: jne 0x6e742e
        pc = 0x6e7443; continue;
      case 0x6e7443:
        R.st[0] = R.st[0] * 0.78; // 6e7443: fmul qword ptr [0x96d5a0]
        pc = 0x6e74a5; continue; // 6e7449: jmp 0x6e74a5
      case 0x6e744b:
        R.ecx = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 6e744b: mov ecx, dword ptr [ebp + 0x1a]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e744e: fild dword ptr [esp + 0x14]
        R.sub(R.m.u8(((R.ecx + 0x76) | 0) >>> 0), 0xe, 8); // 6e7452: cmp byte ptr [ecx + 0x76], 0xe
        if (!R.zf) { pc = 0x6e7443; continue; } // 6e7456: jne 0x6e7443
        pc = 0x6e7458; continue;
      case 0x6e7458:
        R.st[0] = R.st[0] * 0.71; // 6e7458: fmul qword ptr [0x96d598]
        pc = 0x6e74a5; continue; // 6e745e: jmp 0x6e74a5
      case 0x6e7460:
        R.edx = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 6e7460: mov edx, dword ptr [ebp + 0x1a]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e7463: fild dword ptr [esp + 0x14]
        R.sub(R.m.u8(((R.edx + 0x76) | 0) >>> 0), 0xe, 8); // 6e7467: cmp byte ptr [edx + 0x76], 0xe
        if (!R.zf) { pc = 0x6e7458; continue; } // 6e746b: jne 0x6e7458
        pc = 0x6e746d; continue;
      case 0x6e746d:
        R.st[0] = R.st[0] * 0.63; // 6e746d: fmul qword ptr [0x96d590]
        pc = 0x6e74a5; continue; // 6e7473: jmp 0x6e74a5
      case 0x6e7475:
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 6e7475: mov eax, dword ptr [ebp + 0x1a]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e7478: fild dword ptr [esp + 0x14]
        R.sub(R.m.u8(((R.eax + 0x76) | 0) >>> 0), 0xe, 8); // 6e747c: cmp byte ptr [eax + 0x76], 0xe
        if (R.zf) { pc = 0x6e749f; continue; } // 6e7480: je 0x6e749f
        pc = 0x6e7482; continue;
      case 0x6e7482:
        R.st[0] = R.st[0] * 0.63; // 6e7482: fmul qword ptr [0x96d590]
        pc = 0x6e74a5; continue; // 6e7488: jmp 0x6e74a5
      case 0x6e748a:
        R.ecx = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 6e748a: mov ecx, dword ptr [ebp + 0x1a]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e748d: fild dword ptr [esp + 0x14]
        R.sub(R.m.u8(((R.ecx + 0x76) | 0) >>> 0), 0xe, 8); // 6e7491: cmp byte ptr [ecx + 0x76], 0xe
        if (!R.zf) { pc = 0x6e749f; continue; } // 6e7495: jne 0x6e749f
        pc = 0x6e7497; continue;
      case 0x6e7497:
        R.st[0] = R.st[0] * 0.45; // 6e7497: fmul qword ptr [0x96a6a8]
        pc = 0x6e74a5; continue; // 6e749d: jmp 0x6e74a5
      case 0x6e749f:
        R.st[0] = R.st[0] * 0.54; // 6e749f: fmul qword ptr [0x96d588]
        pc = 0x6e74a5; continue;
      case 0x6e74a5:
        R.ftol(); // 6e74a5: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 6e74aa: mov ebx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 6e74ac: mov dword ptr [esp + 0x14], ebx
        pc = 0x6e74b0; continue;
      case 0x6e74b0:
        R.edi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6e74b0: mov edi, dword ptr [esp + 0x34]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6e74b4: test edi, edi
        if (R.zf) { pc = 0x6e783d; continue; } // 6e74b6: je 0x6e783d
        pc = 0x6e74bc; continue;
      case 0x6e74bc:
        R.ecx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 6e74bc: mov ecx, dword ptr [esp + 0x70]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6e74c0: test ecx, ecx
        if (R.zf) { pc = 0x6e783d; continue; } // 6e74c2: je 0x6e783d
        pc = 0x6e74c8; continue;
      case 0x6e74c8:
        R.logic(R.m.u32(((R.esp + 0x6c) | 0) >>> 0) & 0x2000000, 32); // 6e74c8: test dword ptr [esp + 0x6c], 0x2000000
        if (R.zf) { pc = 0x6e783d; continue; } // 6e74d0: je 0x6e783d
        pc = 0x6e74d6; continue;
      case 0x6e74d6:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6e74d6: mov edx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6e74dc: mov eax, dword ptr [ebp]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6e74df: cmp eax, edx
        if (!R.cL) { pc = 0x6e783d; continue; } // 6e74e1: jge 0x6e783d
        pc = 0x6e74e7; continue;
      case 0x6e74e7:
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 6e74e7: mov eax, dword ptr [ebp + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e74ea: test eax, eax
        if (!R.zf) { pc = 0x6e7518; continue; } // 6e74ec: jne 0x6e7518
        pc = 0x6e74ee; continue;
      case 0x6e74ee:
        R.eax = (R.m.u32(((R.ebp + 0x42) | 0) >>> 0)) | 0; // 6e74ee: mov eax, dword ptr [ebp + 0x42]
        R.ecx = (R.m.u32(((R.ebp + 0x3e) | 0) >>> 0)) | 0; // 6e74f1: mov ecx, dword ptr [ebp + 0x3e]
        R.push((R.eax >>> 0)); // 6e74f4: push eax
        R.push((R.ecx >>> 0)); // 6e74f5: push ecx
        R.ecx = (0xae2c90) | 0; // 6e74f6: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 6e74fb: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x3c, 32); // 6e7500: cmp eax, 0x3c
        if (R.cLE) { pc = 0x6e76c1; continue; } // 6e7503: jle 0x6e76c1
        pc = 0x6e7509; continue;
      case 0x6e7509:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e7509: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 6e750d: fmul qword ptr [0x969040]
        pc = 0x6e76b6; continue; // 6e7513: jmp 0x6e76b6
      case 0x6e7518:
        R.eax = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e7518: movsx eax, word ptr [eax + 0x80]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e751f: mov dx, word ptr [ecx + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0xfffffb1e, 32)) | 0; // 6e7526: add eax, 0xfffffb1e
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6e752b: movsx ecx, dx
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 6e752e: mov dword ptr [esp + 0x74], eax
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6e7532: cmp ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6e7534: movsx ax, byte ptr [edi + 0x3d]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 6e7539: mov dword ptr [esp + 0x50], ecx
        if (R.cLE) { pc = 0x6e75f4; continue; } // 6e753d: jle 0x6e75f4
        pc = 0x6e7543; continue;
      case 0x6e7543:
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 6e7543: add eax, 0x64
        R.sub(((R.eax >>> 0) & 0xffff), 0x7d, 16); // 6e7546: cmp ax, 0x7d
        if (!R.cL) { pc = 0x6e769d; continue; } // 6e754a: jge 0x6e769d
        pc = 0x6e7550; continue;
      case 0x6e7550:
        R.fpush(0.75); // 6e7550: fld dword ptr [0x96d248]
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 6e7556: test dx, dx
        if (R.zf) { pc = 0x6e75a2; continue; } // 6e7559: je 0x6e75a2
        pc = 0x6e755b; continue;
      case 0x6e755b:
        R.fpop(); // 6e755b: fstp st(0)
        R.fpush(R.m.s32(((R.esp + 0x74) | 0) >>> 0)); // 6e755d: fild dword ptr [esp + 0x74]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6e7561: movsx edx, ax
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x50) | 0) >>> 0); // 6e7564: fidiv dword ptr [esp + 0x50]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.edx >>> 0)); // 6e7568: mov dword ptr [esp + 0x74], edx
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x74) | 0) >>> 0); // 6e756c: fimul dword ptr [esp + 0x74]
        R.st[0] = R.st[0] * 0.00800000037997961; // 6e7570: fmul dword ptr [0x96d5d8]
        R.fcom(R.st[0], 1.0); // 6e7576: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e757c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e757e: test ah, 0x41
        if (!R.zf) { pc = 0x6e758d; continue; } // 6e7581: jne 0x6e758d
        pc = 0x6e7583; continue;
      case 0x6e7583:
        R.fpop(); // 6e7583: fstp st(0)
        R.fpush(1.0); // 6e7585: fld dword ptr [0x968e70]
        pc = 0x6e75a2; continue; // 6e758b: jmp 0x6e75a2
      case 0x6e758d:
        R.fcom(R.st[0], 0.75); // 6e758d: fcom qword ptr [0x969040]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e7593: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6e7595: test ah, 1
        if (R.zf) { pc = 0x6e75a2; continue; } // 6e7598: je 0x6e75a2
        pc = 0x6e759a; continue;
      case 0x6e759a:
        R.fpop(); // 6e759a: fstp st(0)
        R.fpush(0.75); // 6e759c: fld dword ptr [0x96d248]
        pc = 0x6e75a2; continue;
      case 0x6e75a2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e75a2: mov al, byte ptr [esp + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), 0x22, 8); // 6e75a6: cmp al, 0x22
        if (R.cLE) { pc = 0x6e75b2; continue; } // 6e75a8: jle 0x6e75b2
        pc = 0x6e75aa; continue;
      case 0x6e75aa:
        R.st[0] = R.st[0] * 0.75; // 6e75aa: fmul qword ptr [0x969040]
        pc = 0x6e75c8; continue; // 6e75b0: jmp 0x6e75c8
      case 0x6e75b2:
        R.sub(((R.eax >>> 0) & 0xff), 0x1e, 8); // 6e75b2: cmp al, 0x1e
        if (R.cLE) { pc = 0x6e75be; continue; } // 6e75b4: jle 0x6e75be
        pc = 0x6e75b6; continue;
      case 0x6e75b6:
        R.st[0] = R.st[0] * 0.85; // 6e75b6: fmul qword ptr [0x969520]
        pc = 0x6e75c8; continue; // 6e75bc: jmp 0x6e75c8
      case 0x6e75be:
        R.sub(((R.eax >>> 0) & 0xff), 0x1b, 8); // 6e75be: cmp al, 0x1b
        if (R.cLE) { pc = 0x6e75c8; continue; } // 6e75c0: jle 0x6e75c8
        pc = 0x6e75c2; continue;
      case 0x6e75c2:
        R.st[0] = R.st[0] * 0.95; // 6e75c2: fmul qword ptr [0x9689d0]
        pc = 0x6e75c8; continue;
      case 0x6e75c8:
        R.sub(R.m.u8(((R.esi + 0xf) | 0) >>> 0), 0x14, 8); // 6e75c8: cmp byte ptr [esi + 0xf], 0x14
        if (!R.zf) { pc = 0x6e768a; continue; } // 6e75cc: jne 0x6e768a
        pc = 0x6e75d2; continue;
      case 0x6e75d2:
        R.sub(((R.eax >>> 0) & 0xff), 0x12, 8); // 6e75d2: cmp al, 0x12
        if (!R.cL) { pc = 0x6e75e1; continue; } // 6e75d4: jge 0x6e75e1
        pc = 0x6e75d6; continue;
      case 0x6e75d6:
        R.st[0] = R.st[0] * 0.75; // 6e75d6: fmul qword ptr [0x969040]
        pc = 0x6e768a; continue; // 6e75dc: jmp 0x6e768a
      case 0x6e75e1:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 6e75e1: cmp al, 0x14
        if (!R.cL) { pc = 0x6e7684; continue; } // 6e75e3: jge 0x6e7684
        pc = 0x6e75e9; continue;
      case 0x6e75e9:
        R.st[0] = R.st[0] * 0.85; // 6e75e9: fmul qword ptr [0x969520]
        pc = 0x6e768a; continue; // 6e75ef: jmp 0x6e768a
      case 0x6e75f4:
        R.sub(((R.eax >>> 0) & 0xffff), 0x19, 16); // 6e75f4: cmp ax, 0x19
        if (!R.cL) { pc = 0x6e769d; continue; } // 6e75f8: jge 0x6e769d
        pc = 0x6e75fe; continue;
      case 0x6e75fe:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e75fe: mov cl, byte ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1e, 8); // 6e7602: cmp cl, 0x1e
        if (R.cLE) { pc = 0x6e769d; continue; } // 6e7605: jle 0x6e769d
        pc = 0x6e760b; continue;
      case 0x6e760b:
        R.sub(((R.ecx >>> 0) & 0xff), 0x25, 8); // 6e760b: cmp cl, 0x25
        if (R.cLE) { pc = 0x6e7618; continue; } // 6e760e: jle 0x6e7618
        pc = 0x6e7610; continue;
      case 0x6e7610:
        R.fpush(0.5); // 6e7610: fld dword ptr [0x968f18]
        pc = 0x6e762b; continue; // 6e7616: jmp 0x6e762b
      case 0x6e7618:
        R.sub(((R.ecx >>> 0) & 0xff), 0x22, 8); // 6e7618: cmp cl, 0x22
        if (R.cLE) { pc = 0x6e7625; continue; } // 6e761b: jle 0x6e7625
        pc = 0x6e761d; continue;
      case 0x6e761d:
        R.fpush(0.75); // 6e761d: fld dword ptr [0x96d248]
        pc = 0x6e762b; continue; // 6e7623: jmp 0x6e762b
      case 0x6e7625:
        R.fpush(0.8500000238418579); // 6e7625: fld dword ptr [0x96d364]
        pc = 0x6e762b; continue;
      case 0x6e762b:
        R.sub(((R.edx >>> 0) & 0xffff), 0x1482, 16); // 6e762b: cmp dx, 0x1482
        if (R.cLE) { pc = 0x6e7664; continue; } // 6e7630: jle 0x6e7664
        pc = 0x6e7632; continue;
      case 0x6e7632:
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 6e7632: cmp cl, 0x14
        if (!R.cL) { pc = 0x6e7664; continue; } // 6e7635: jge 0x6e7664
        pc = 0x6e7637; continue;
      case 0x6e7637:
        R.sub(((R.eax >>> 0) & 0xffff), 0xffb5, 16); // 6e7637: cmp ax, 0xffb5
        if (!R.cL) { pc = 0x6e7647; continue; } // 6e763b: jge 0x6e7647
        pc = 0x6e763d; continue;
      case 0x6e763d:
        R.fpop(); // 6e763d: fstp st(0)
        R.fpush(0.5); // 6e763f: fld dword ptr [0x968f18]
        pc = 0x6e7664; continue; // 6e7645: jmp 0x6e7664
      case 0x6e7647:
        R.sub(((R.eax >>> 0) & 0xffff), 0xffe7, 16); // 6e7647: cmp ax, 0xffe7
        if (!R.cL) { pc = 0x6e7657; continue; } // 6e764b: jge 0x6e7657
        pc = 0x6e764d; continue;
      case 0x6e764d:
        R.fpop(); // 6e764d: fstp st(0)
        R.fpush(0.6499999761581421); // 6e764f: fld dword ptr [0x96d320]
        pc = 0x6e7664; continue; // 6e7655: jmp 0x6e7664
      case 0x6e7657:
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6e7657: test ax, ax
        if (!R.cL) { pc = 0x6e7664; continue; } // 6e765a: jge 0x6e7664
        pc = 0x6e765c; continue;
      case 0x6e765c:
        R.fpop(); // 6e765c: fstp st(0)
        R.fpush(0.8500000238418579); // 6e765e: fld dword ptr [0x96d364]
        pc = 0x6e7664; continue;
      case 0x6e7664:
        R.sub(R.m.u8(((R.esi + 0xf) | 0) >>> 0), 0x14, 8); // 6e7664: cmp byte ptr [esi + 0xf], 0x14
        if (!R.zf) { pc = 0x6e768a; continue; } // 6e7668: jne 0x6e768a
        pc = 0x6e766a; continue;
      case 0x6e766a:
        R.sub(((R.ecx >>> 0) & 0xff), 0x12, 8); // 6e766a: cmp cl, 0x12
        if (!R.cL) { pc = 0x6e7677; continue; } // 6e766d: jge 0x6e7677
        pc = 0x6e766f; continue;
      case 0x6e766f:
        R.st[0] = R.st[0] * 0.75; // 6e766f: fmul qword ptr [0x969040]
        pc = 0x6e768a; continue; // 6e7675: jmp 0x6e768a
      case 0x6e7677:
        R.sub(((R.ecx >>> 0) & 0xff), 0x15, 8); // 6e7677: cmp cl, 0x15
        if (!R.cL) { pc = 0x6e7684; continue; } // 6e767a: jge 0x6e7684
        pc = 0x6e767c; continue;
      case 0x6e767c:
        R.st[0] = R.st[0] * 0.85; // 6e767c: fmul qword ptr [0x969520]
        pc = 0x6e768a; continue; // 6e7682: jmp 0x6e768a
      case 0x6e7684:
        R.st[0] = R.st[0] * 0.95; // 6e7684: fmul qword ptr [0x9689d0]
        pc = 0x6e768a; continue;
      case 0x6e768a:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e768a: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 6e768e: fmul st(1)
        R.ftol(); // 6e7690: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 6e7695: mov ebx, eax
        R.fpop(); // 6e7697: fstp st(0)
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 6e7699: mov dword ptr [esp + 0x14], ebx
        pc = 0x6e769d; continue;
      case 0x6e769d:
        R.push(0x0); // 6e769d: push 0
        R.push((R.ebp >>> 0)); // 6e769f: push ebp
        R.call(0x5444a0, { n: 2, thisEcx: false, calleeClean: false }); // 6e76a0: call 0x5444a0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6e76a5: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e76a8: test eax, eax
        if (R.zf) { pc = 0x6e76c1; continue; } // 6e76aa: je 0x6e76c1
        pc = 0x6e76ac; continue;
      case 0x6e76ac:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e76ac: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.95; // 6e76b0: fmul qword ptr [0x9689d0]
        pc = 0x6e76b6; continue;
      case 0x6e76b6:
        R.ftol(); // 6e76b6: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 6e76bb: mov ebx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 6e76bd: mov dword ptr [esp + 0x14], ebx
        pc = 0x6e76c1; continue;
      case 0x6e76c1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e76c1: mov cl, byte ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xff), 0x22, 8); // 6e76c5: cmp cl, 0x22
        if (R.cLE) { pc = 0x6e7747; continue; } // 6e76c8: jle 0x6e7747
        pc = 0x6e76ca; continue;
      case 0x6e76ca:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e76ca: mov al, byte ptr [ebp + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e76cd: test al, al
        if (!R.zf) { pc = 0x6e76e7; continue; } // 6e76cf: jne 0x6e76e7
        pc = 0x6e76d1; continue;
      case 0x6e76d1:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e76d1: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.25; // 6e76d5: fmul qword ptr [0x9689e0]
        R.ftol(); // 6e76db: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 6e76e0: mov ebx, eax
        pc = 0x6e7839; continue; // 6e76e2: jmp 0x6e7839
      case 0x6e76e7:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6e76e7: cmp al, 8
        if (!R.cf) { pc = 0x6e7701; continue; } // 6e76e9: jae 0x6e7701
        pc = 0x6e76eb; continue;
      case 0x6e76eb:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e76eb: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.5; // 6e76ef: fmul qword ptr [0x968968]
        R.ftol(); // 6e76f5: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 6e76fa: mov ebx, eax
        pc = 0x6e7839; continue; // 6e76fc: jmp 0x6e7839
      case 0x6e7701:
        R.sub(((R.ecx >>> 0) & 0xff), 0x23, 8); // 6e7701: cmp cl, 0x23
        if (R.cLE) { pc = 0x6e7720; continue; } // 6e7704: jle 0x6e7720
        pc = 0x6e7706; continue;
      case 0x6e7706:
        R.sub(((R.eax >>> 0) & 0xff), 0x19, 8); // 6e7706: cmp al, 0x19
        if (!R.cf) { pc = 0x6e7720; continue; } // 6e7708: jae 0x6e7720
        pc = 0x6e770a; continue;
      case 0x6e770a:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e770a: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.65; // 6e770e: fmul qword ptr [0x96a5d0]
        R.ftol(); // 6e7714: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 6e7719: mov ebx, eax
        pc = 0x6e7839; continue; // 6e771b: jmp 0x6e7839
      case 0x6e7720:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6e7720: cmp al, 0xf
        if (!R.cf) { pc = 0x6e773a; continue; } // 6e7722: jae 0x6e773a
        pc = 0x6e7724; continue;
      case 0x6e7724:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e7724: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 6e7728: fmul qword ptr [0x969040]
        R.ftol(); // 6e772e: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 6e7733: mov ebx, eax
        pc = 0x6e7839; continue; // 6e7735: jmp 0x6e7839
      case 0x6e773a:
        R.sub(((R.eax >>> 0) & 0xff), 0x23, 8); // 6e773a: cmp al, 0x23
        if (!R.cf) { pc = 0x6e783d; continue; } // 6e773c: jae 0x6e783d
        pc = 0x6e7742; continue;
      case 0x6e7742:
        pc = 0x6e77e9; continue; // 6e7742: jmp 0x6e77e9
      case 0x6e7747:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1b, 8); // 6e7747: cmp cl, 0x1b
        if (R.cLE) { pc = 0x6e77a1; continue; } // 6e774a: jle 0x6e77a1
        pc = 0x6e774c; continue;
      case 0x6e774c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e774c: mov al, byte ptr [ebp + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e774f: test al, al
        if (!R.zf) { pc = 0x6e7769; continue; } // 6e7751: jne 0x6e7769
        pc = 0x6e7753; continue;
      case 0x6e7753:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e7753: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.5; // 6e7757: fmul qword ptr [0x968968]
        R.ftol(); // 6e775d: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 6e7762: mov ebx, eax
        pc = 0x6e7839; continue; // 6e7764: jmp 0x6e7839
      case 0x6e7769:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6e7769: cmp al, 8
        if (!R.cf) { pc = 0x6e7783; continue; } // 6e776b: jae 0x6e7783
        pc = 0x6e776d; continue;
      case 0x6e776d:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e776d: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.65; // 6e7771: fmul qword ptr [0x96a5d0]
        R.ftol(); // 6e7777: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 6e777c: mov ebx, eax
        pc = 0x6e7839; continue; // 6e777e: jmp 0x6e7839
      case 0x6e7783:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6e7783: cmp al, 0xf
        if (!R.cf) { pc = 0x6e783d; continue; } // 6e7785: jae 0x6e783d
        pc = 0x6e778b; continue;
      case 0x6e778b:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e778b: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.8; // 6e778f: fmul qword ptr [0x9689b0]
        R.ftol(); // 6e7795: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 6e779a: mov ebx, eax
        pc = 0x6e7839; continue; // 6e779c: jmp 0x6e7839
      case 0x6e77a1:
        R.sub(((R.ecx >>> 0) & 0xff), 0x18, 8); // 6e77a1: cmp cl, 0x18
        if (R.cLE) { pc = 0x6e77dd; continue; } // 6e77a4: jle 0x6e77dd
        pc = 0x6e77a6; continue;
      case 0x6e77a6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e77a6: mov al, byte ptr [ebp + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e77a9: test al, al
        if (!R.zf) { pc = 0x6e77c0; continue; } // 6e77ab: jne 0x6e77c0
        pc = 0x6e77ad; continue;
      case 0x6e77ad:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e77ad: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.65; // 6e77b1: fmul qword ptr [0x96a5d0]
        R.ftol(); // 6e77b7: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 6e77bc: mov ebx, eax
        pc = 0x6e7839; continue; // 6e77be: jmp 0x6e7839
      case 0x6e77c0:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6e77c0: cmp al, 8
        if (!R.cf) { pc = 0x6e77d7; continue; } // 6e77c2: jae 0x6e77d7
        pc = 0x6e77c4; continue;
      case 0x6e77c4:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e77c4: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 6e77c8: fmul qword ptr [0x969040]
        R.ftol(); // 6e77ce: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 6e77d3: mov ebx, eax
        pc = 0x6e7839; continue; // 6e77d5: jmp 0x6e7839
      case 0x6e77d7:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6e77d7: cmp al, 0xf
        if (!R.cf) { pc = 0x6e782a; continue; } // 6e77d9: jae 0x6e782a
        pc = 0x6e77db; continue;
      case 0x6e77db:
        pc = 0x6e77e9; continue; // 6e77db: jmp 0x6e77e9
      case 0x6e77dd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e77dd: mov al, byte ptr [ebp + 0x22]
        R.sub(((R.ecx >>> 0) & 0xff), 0x15, 8); // 6e77e0: cmp cl, 0x15
        if (R.cLE) { pc = 0x6e7830; continue; } // 6e77e3: jle 0x6e7830
        pc = 0x6e77e5; continue;
      case 0x6e77e5:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e77e5: test al, al
        if (!R.zf) { pc = 0x6e77fc; continue; } // 6e77e7: jne 0x6e77fc
        pc = 0x6e77e9; continue;
      case 0x6e77e9:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e77e9: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.85; // 6e77ed: fmul qword ptr [0x969520]
        R.ftol(); // 6e77f3: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 6e77f8: mov ebx, eax
        pc = 0x6e7839; continue; // 6e77fa: jmp 0x6e7839
      case 0x6e77fc:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6e77fc: cmp al, 6
        if (!R.cf) { pc = 0x6e7813; continue; } // 6e77fe: jae 0x6e7813
        pc = 0x6e7800; continue;
      case 0x6e7800:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e7800: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.9; // 6e7804: fmul qword ptr [0x9689d8]
        R.ftol(); // 6e780a: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 6e780f: mov ebx, eax
        pc = 0x6e7839; continue; // 6e7811: jmp 0x6e7839
      case 0x6e7813:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6e7813: cmp al, 0xa
        if (!R.cf) { pc = 0x6e782a; continue; } // 6e7815: jae 0x6e782a
        pc = 0x6e7817; continue;
      case 0x6e7817:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e7817: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.95; // 6e781b: fmul qword ptr [0x9689d0]
        R.ftol(); // 6e7821: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 6e7826: mov ebx, eax
        pc = 0x6e7839; continue; // 6e7828: jmp 0x6e7839
      case 0x6e782a:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 6e782a: cmp al, 0x14
        if (R.cBE) { pc = 0x6e783d; continue; } // 6e782c: jbe 0x6e783d
        pc = 0x6e782e; continue;
      case 0x6e782e:
        pc = 0x6e7834; continue; // 6e782e: jmp 0x6e7834
      case 0x6e7830:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6e7830: cmp al, 0xa
        if (R.cBE) { pc = 0x6e783d; continue; } // 6e7832: jbe 0x6e783d
        pc = 0x6e7834; continue;
      case 0x6e7834:
        R.ebx = (0x5) | 0; // 6e7834: mov ebx, 5
        pc = 0x6e7839; continue;
      case 0x6e7839:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 6e7839: mov dword ptr [esp + 0x14], ebx
        pc = 0x6e783d; continue;
      case 0x6e783d:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6e783d: mov eax, dword ptr [esp + 0x44]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e7841: test eax, eax
        if (!R.zf) { pc = 0x6e7921; continue; } // 6e7843: jne 0x6e7921
        pc = 0x6e7849; continue;
      case 0x6e7849:
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 6e7849: mov eax, dword ptr [esp + 0x6c]
        R.edi = (((R.m.u16(((R.esp + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e784d: movsx edi, word ptr [esp + 0x3c]
        R.logic((R.eax >>> 0) & 0x200000, 32); // 6e7852: test eax, 0x200000
        if (!R.zf) { pc = 0x6e7889; continue; } // 6e7857: jne 0x6e7889
        pc = 0x6e7859; continue;
      case 0x6e7859:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6e7859: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6e785c: mov ecx, dword ptr [0xb63d28]
        R.push((R.eax >>> 0)); // 6e7862: push eax
        R.call(0x62c3d0, { n: 1, thisEcx: false, calleeClean: true }); // 6e7863: call 0x62c3d0
        R.sub(((R.eax >>> 0) & 0xffff), 0x3e8, 16); // 6e7868: cmp ax, 0x3e8
        if (R.cLE) { pc = 0x6e7889; continue; } // 6e786c: jle 0x6e7889
        pc = 0x6e786e; continue;
      case 0x6e786e:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6e786e: mov ecx, dword ptr [ebp]
        R.push((R.ecx >>> 0)); // 6e7871: push ecx
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6e7872: mov ecx, dword ptr [0xb63d28]
        R.call(0x62c3d0, { n: 1, thisEcx: false, calleeClean: true }); // 6e7878: call 0x62c3d0
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6e787d: movsx edx, ax
        R.eax = (0x1f4) | 0; // 6e7880: mov eax, 0x1f4
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7885: sub eax, edx
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7887: add edi, eax
        pc = 0x6e7889; continue;
      case 0x6e7889:
        R.sub((R.edi >>> 0), 0x1388, 32); // 6e7889: cmp edi, 0x1388
        if (!R.cL) { pc = 0x6e78aa; continue; } // 6e788f: jge 0x6e78aa
        pc = 0x6e7891; continue;
      case 0x6e7891:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6e7891: mov eax, dword ptr [esp + 0x20]
        R.eax = (((R.eax + R.eax * 4 + -0x2710) | 0)) | 0; // 6e7895: lea eax, [eax + eax*4 - 0x2710]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6e789c: lea ecx, [eax + eax*4]
        R.eax = (((R.edi + R.ecx * 4) | 0)) | 0; // 6e789f: lea eax, [edi + ecx*4]
        R.edi = (R.pop()) | 0; // 6e78a2: pop edi
        R.esi = (R.pop()) | 0; // 6e78a3: pop esi
        R.ebp = (R.pop()) | 0; // 6e78a4: pop ebp
        R.ebx = (R.pop()) | 0; // 6e78a5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x50, 32)) | 0; // 6e78a6: add esp, 0x50
        return R.ret(0); // 6e78a9: ret 
      case 0x6e78aa:
        R.sub((R.edi >>> 0), 0x2328, 32); // 6e78aa: cmp edi, 0x2328
        if (!R.cL) { pc = 0x6e78cf; continue; } // 6e78b0: jge 0x6e78cf
        pc = 0x6e78b2; continue;
      case 0x6e78b2:
        R.ecx = (((R.edi + R.edi * 2) | 0)) | 0; // 6e78b2: lea ecx, [edi + edi*2]
        R.eax = (0x51eb851f) | 0; // 6e78b5: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e78ba: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 6e78bc: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 6e78bf: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e78c1: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e78c4: add edx, eax
        R.ebx = (((R.ebx + R.edx + -0x118) | 0)) | 0; // 6e78c6: lea ebx, [ebx + edx - 0x118]
        pc = 0x6e78e9; continue; // 6e78cd: jmp 0x6e78e9
      case 0x6e78cf:
        R.ecx = (0x2710) | 0; // 6e78cf: mov ecx, 0x2710
        R.eax = (0xae147ae1) | 0; // 6e78d4: mov eax, 0xae147ae1
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 6e78d9: sub ecx, edi
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e78db: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 6e78dd: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 6e78e0: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6e78e2: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e78e5: add edx, ecx
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 6e78e7: add ebx, edx
        pc = 0x6e78e9; continue;
      case 0x6e78e9:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6e78e9: mov ecx, dword ptr [0xb63d28]
        R.push((R.ebp >>> 0)); // 6e78ef: push ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 6e78f0: mov dword ptr [esp + 0x18], ebx
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 6e78f4: call 0x62ed70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e78f9: test eax, eax
        if (R.zf) { pc = 0x6e7921; continue; } // 6e78fb: je 0x6e7921
        pc = 0x6e78fd; continue;
      case 0x6e78fd:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e78fd: mov ax, word ptr [eax + 0x28]
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 6e7901: cmp ax, 0xa
        if (!R.cLE) { pc = 0x6e7911; continue; } // 6e7905: jg 0x6e7911
        pc = 0x6e7907; continue;
      case 0x6e7907:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6e7907: movsx edx, ax
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 6e790a: neg edx
        R.ebx = (((R.ebx + R.edx * 2) | 0)) | 0; // 6e790c: lea ebx, [ebx + edx*2]
        pc = 0x6e791d; continue; // 6e790f: jmp 0x6e791d
      case 0x6e7911:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6e7911: movsx eax, ax
        R.ecx = (0xffffffec) | 0; // 6e7914: mov ecx, 0xffffffec
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7919: sub ecx, eax
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e791b: add ebx, ecx
        pc = 0x6e791d; continue;
      case 0x6e791d:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 6e791d: mov dword ptr [esp + 0x14], ebx
        pc = 0x6e7921; continue;
      case 0x6e7921:
        R.logic(R.m.u32(((R.esp + 0x6c) | 0) >>> 0) & 0x200000, 32); // 6e7921: test dword ptr [esp + 0x6c], 0x200000
        if (R.zf) { pc = 0x6e796b; continue; } // 6e7929: je 0x6e796b
        pc = 0x6e792b; continue;
      case 0x6e792b:
        R.edi = (((R.m.u16(((R.esp + 0x38) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e792b: movsx edi, word ptr [esp + 0x38]
        R.sub((R.edi >>> 0), 0x63, 32); // 6e7930: cmp edi, 0x63
        if (R.cL) { pc = 0x6e795e; continue; } // 6e7933: jl 0x6e795e
        pc = 0x6e7935; continue;
      case 0x6e7935:
        R.sub(R.m.u8(((R.esi + 0x3c) | 0) >>> 0), 0xe, 8); // 6e7935: cmp byte ptr [esi + 0x3c], 0xe
        if (R.cLE) { pc = 0x6e795e; continue; } // 6e7939: jle 0x6e795e
        pc = 0x6e793b; continue;
      case 0x6e793b:
        R.sub(R.m.u8(((R.esi + 0x2d) | 0) >>> 0), 0x8, 8); // 6e793b: cmp byte ptr [esi + 0x2d], 8
        if (!R.cL) { pc = 0x6e795e; continue; } // 6e793f: jge 0x6e795e
        pc = 0x6e7941; continue;
      case 0x6e7941:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6e7941: mov edx, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6e7944: mov ecx, dword ptr [0xb63d28]
        R.push((R.edx >>> 0)); // 6e794a: push edx
        R.call(0x62c3d0, { n: 1, thisEcx: false, calleeClean: true }); // 6e794b: call 0x62c3d0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1f4, 16); // 6e7950: cmp ax, 0x1f4
        if (!R.cL) { pc = 0x6e795e; continue; } // 6e7954: jge 0x6e795e
        pc = 0x6e7956; continue;
      case 0x6e7956:
        R.ebx = (R.sub((R.ebx >>> 0), 0xc8, 32)) | 0; // 6e7956: sub ebx, 0xc8
        pc = 0x6e7967; continue; // 6e795c: jmp 0x6e7967
      case 0x6e795e:
        R.eax = (0x64) | 0; // 6e795e: mov eax, 0x64
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6e7963: sub eax, edi
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7965: add ebx, eax
        pc = 0x6e7967; continue;
      case 0x6e7967:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 6e7967: mov dword ptr [esp + 0x14], ebx
        pc = 0x6e796b; continue;
      case 0x6e796b:
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 6e796b: mov eax, dword ptr [esp + 0x6c]
        R.logic(((R.eax >>> 8) & 0xff) & 0x10, 8); // 6e796f: test ah, 0x10
        if (R.zf) { pc = 0x6e8150; continue; } // 6e7972: je 0x6e8150
        pc = 0x6e7978; continue;
      case 0x6e7978:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6e7978: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e797c: test eax, eax
        if (R.zf) { pc = 0x6e8150; continue; } // 6e797e: je 0x6e8150
        pc = 0x6e7984; continue;
      case 0x6e7984:
        R.eax = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 6e7984: mov eax, dword ptr [esp + 0x70]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e7988: test eax, eax
        if (R.zf) { pc = 0x6e8150; continue; } // 6e798a: je 0x6e8150
        pc = 0x6e7990; continue;
      case 0x6e7990:
        R.sub(R.m.u32(((R.esp + 0x20) | 0) >>> 0), 0x64, 32); // 6e7990: cmp dword ptr [esp + 0x20], 0x64
        if (R.cL) { pc = 0x6e8150; continue; } // 6e7995: jl 0x6e8150
        pc = 0x6e799b; continue;
      case 0x6e799b:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 0x17, 8); // 6e799b: cmp byte ptr [esp + 0x12], 0x17
        if (!R.cLE) { pc = 0x6e79cc; continue; } // 6e79a0: jg 0x6e79cc
        pc = 0x6e79a2; continue;
      case 0x6e79a2:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6e79a2: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (((R.m.u8(((R.ecx + 0x22) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e79a6: movsx edx, byte ptr [ecx + 0x22]
        R.edx = (R.sub((R.edx >>> 0), 0xa, 32)) | 0; // 6e79aa: sub edx, 0xa
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.edx >>> 0)); // 6e79ad: mov dword ptr [esp + 0x74], edx
        R.fpush(R.m.s32(((R.esp + 0x74) | 0) >>> 0)); // 6e79b1: fild dword ptr [esp + 0x74]
        R.st[0] = R.st[0] * 0.6666666666666666; // 6e79b5: fmul qword ptr [0x96a670]
        R.ftol(); // 6e79bb: call 0x945640
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e79c0: mov edi, dword ptr [esp + 0x14]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6e79c4: add edi, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 6e79c6: mov dword ptr [esp + 0x14], edi
        pc = 0x6e79d0; continue; // 6e79ca: jmp 0x6e79d0
      case 0x6e79cc:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e79cc: mov edi, dword ptr [esp + 0x14]
        pc = 0x6e79d0; continue;
      case 0x6e79d0:
        R.ebp = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 6e79d0: mov ebp, dword ptr [esp + 0x70]
        R.ebx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6e79d4: mov ebx, dword ptr [esp + 0x64]
        R.push((R.ebp >>> 0)); // 6e79d8: push ebp
        R.push((R.ebx >>> 0)); // 6e79d9: push ebx
        R.call(0x547d30, { n: 2, thisEcx: false, calleeClean: false }); // 6e79da: call 0x547d30
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6e79df: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e79e2: test eax, eax
        if (R.zf) { pc = 0x6e7a12; continue; } // 6e79e4: je 0x6e7a12
        pc = 0x6e79e6; continue;
      case 0x6e79e6:
        R.edi = (R.add((R.edi >>> 0), 0xfffffff6, 32)) | 0; // 6e79e6: add edi, -0xa
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.edi >>> 0)); // 6e79e9: mov dword ptr [esp + 0x74], edi
        R.fpush(R.m.s32(((R.esp + 0x74) | 0) >>> 0)); // 6e79ed: fild dword ptr [esp + 0x74]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e79f1: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 6e79f5: fmul qword ptr [0x969040]
        R.m.wf64(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 6e79fb: fstp qword ptr [esp + 0x50]
        R.fcom(R.st[0], R.f64(((R.esp + 0x50) | 0))); // 6e79ff: fcom qword ptr [esp + 0x50]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e7a03: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6e7a05: test ah, 1
        if (!R.zf) { pc = 0x6e7a4a; continue; } // 6e7a08: jne 0x6e7a4a
        pc = 0x6e7a0a; continue;
      case 0x6e7a0a:
        R.fpop(); // 6e7a0a: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x50) | 0))); // 6e7a0c: fld qword ptr [esp + 0x50]
        pc = 0x6e7a4a; continue; // 6e7a10: jmp 0x6e7a4a
      case 0x6e7a12:
        R.push((R.ebp >>> 0)); // 6e7a12: push ebp
        R.push((R.ebx >>> 0)); // 6e7a13: push ebx
        R.call(0x547d60, { n: 2, thisEcx: false, calleeClean: false }); // 6e7a14: call 0x547d60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6e7a19: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e7a1c: test eax, eax
        if (R.zf) { pc = 0x6e7a55; continue; } // 6e7a1e: je 0x6e7a55
        pc = 0x6e7a20; continue;
      case 0x6e7a20:
        R.edi = (R.add((R.edi >>> 0), 0xa, 32)) | 0; // 6e7a20: add edi, 0xa
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.edi >>> 0)); // 6e7a23: mov dword ptr [esp + 0x74], edi
        R.fpush(R.m.s32(((R.esp + 0x74) | 0) >>> 0)); // 6e7a27: fild dword ptr [esp + 0x74]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e7a2b: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.1; // 6e7a2f: fmul qword ptr [0x9689c0]
        R.m.wf64(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 6e7a35: fstp qword ptr [esp + 0x50]
        R.fcom(R.st[0], R.f64(((R.esp + 0x50) | 0))); // 6e7a39: fcom qword ptr [esp + 0x50]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e7a3d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e7a3f: test ah, 0x41
        if (R.zf) { pc = 0x6e7a4a; continue; } // 6e7a42: je 0x6e7a4a
        pc = 0x6e7a44; continue;
      case 0x6e7a44:
        R.fpop(); // 6e7a44: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x50) | 0))); // 6e7a46: fld qword ptr [esp + 0x50]
        pc = 0x6e7a4a; continue;
      case 0x6e7a4a:
        R.ftol(); // 6e7a4a: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 6e7a4f: mov edi, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 6e7a51: mov dword ptr [esp + 0x14], edi
        pc = 0x6e7a55; continue;
      case 0x6e7a55:
        R.ebp = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 6e7a55: mov ebp, dword ptr [esp + 0x78]
        R.push((R.ebp >>> 0)); // 6e7a59: push ebp
        R.push((R.ebx >>> 0)); // 6e7a5a: push ebx
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 6e7a5b: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6e7a60: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e7a63: test eax, eax
        if (R.zf) { pc = 0x6e7a70; continue; } // 6e7a65: je 0x6e7a70
        pc = 0x6e7a67; continue;
      case 0x6e7a67:
        R.edi = (R.sub((R.edi >>> 0), 0x32, 32)) | 0; // 6e7a67: sub edi, 0x32
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 6e7a6a: mov dword ptr [esp + 0x14], edi
        pc = 0x6e7ab1; continue; // 6e7a6e: jmp 0x6e7ab1
      case 0x6e7a70:
        R.push((R.ebp >>> 0)); // 6e7a70: push ebp
        R.push((R.ebx >>> 0)); // 6e7a71: push ebx
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 6e7a72: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6e7a77: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e7a7a: test eax, eax
        if (R.zf) { pc = 0x6e7ab1; continue; } // 6e7a7c: je 0x6e7ab1
        pc = 0x6e7a7e; continue;
      case 0x6e7a7e:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e7a7e: fild dword ptr [esp + 0x14]
        R.edi = (R.add((R.edi >>> 0), 0x14, 32)) | 0; // 6e7a82: add edi, 0x14
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.edi >>> 0)); // 6e7a85: mov dword ptr [esp + 0x74], edi
        R.st[0] = R.st[0] * 1.25; // 6e7a89: fmul qword ptr [0x968928]
        R.fpush(R.m.s32(((R.esp + 0x74) | 0) >>> 0)); // 6e7a8f: fild dword ptr [esp + 0x74]
        R.m.wf64(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 6e7a93: fstp qword ptr [esp + 0x50]
        R.fcom(R.st[0], R.f64(((R.esp + 0x50) | 0))); // 6e7a97: fcom qword ptr [esp + 0x50]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e7a9b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e7a9d: test ah, 0x41
        if (R.zf) { pc = 0x6e7aa8; continue; } // 6e7aa0: je 0x6e7aa8
        pc = 0x6e7aa2; continue;
      case 0x6e7aa2:
        R.fpop(); // 6e7aa2: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x50) | 0))); // 6e7aa4: fld qword ptr [esp + 0x50]
        pc = 0x6e7aa8; continue;
      case 0x6e7aa8:
        R.ftol(); // 6e7aa8: call 0x945640
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6e7aad: mov dword ptr [esp + 0x14], eax
        pc = 0x6e7ab1; continue;
      case 0x6e7ab1:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6e7ab1: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7ab5: movsx eax, byte ptr [esi + 0x44]
        R.edi = (((R.m.u8(((R.ecx + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7ab9: movsx edi, byte ptr [ecx + 0x14]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6e7abd: mov dword ptr [esp + 0x2c], eax
        R.eax = (R.add((R.eax >>> 0), 0xfffffff6, 32)) | 0; // 6e7ac1: add eax, -0xa
        R.ecx = ((R.edi >>> 0)) | 0; // 6e7ac4: mov ecx, edi
        R.m.w32(((R.esp + 0x78) | 0) >>> 0, (R.eax >>> 0)); // 6e7ac6: mov dword ptr [esp + 0x78], eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7aca: imul ecx, eax
        R.eax = (0x55555556) | 0; // 6e7acd: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7ad2: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 6e7ad4: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e7ad6: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7ad9: add edx, eax
        R.sub((R.edx >>> 0), 0xa, 32); // 6e7adb: cmp edx, 0xa
        R.ecx = ((R.edx >>> 0)) | 0; // 6e7ade: mov ecx, edx
        if (R.cL) { pc = 0x6e7ae7; continue; } // 6e7ae0: jl 0x6e7ae7
        pc = 0x6e7ae2; continue;
      case 0x6e7ae2:
        R.ecx = (0xa) | 0; // 6e7ae2: mov ecx, 0xa
        pc = 0x6e7ae7; continue;
      case 0x6e7ae7:
        R.edx = (((R.m.u8(((R.ebx + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7ae7: movsx edx, byte ptr [ebx + 0x5b]
        R.edx = (R.sub((R.edx >>> 0), 0xa, 32)) | 0; // 6e7aeb: sub edx, 0xa
        R.eax = (0x55555556) | 0; // 6e7aee: mov eax, 0x55555556
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7af3: imul edx, edi
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7af6: imul edx
        R.eax = ((R.edx >>> 0)) | 0; // 6e7af8: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e7afa: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7afd: add edx, eax
        R.sub((R.edx >>> 0), 0xa, 32); // 6e7aff: cmp edx, 0xa
        if (R.cL) { pc = 0x6e7b09; continue; } // 6e7b02: jl 0x6e7b09
        pc = 0x6e7b04; continue;
      case 0x6e7b04:
        R.edx = (0xa) | 0; // 6e7b04: mov edx, 0xa
        pc = 0x6e7b09; continue;
      case 0x6e7b09:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6e7b09: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7b0d: add ecx, edx
        R.edx = (((R.m.u8(((R.ebx + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7b0f: movsx edx, byte ptr [ebx + 0x59]
        R.eax = (((R.m.u8(((R.eax + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7b13: movsx eax, byte ptr [eax + 0x59]
        R.edx = (R.sub((R.edx >>> 0), 0xa, 32)) | 0; // 6e7b17: sub edx, 0xa
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7b1a: imul edx, eax
        R.eax = (0x55555556) | 0; // 6e7b1d: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7b22: imul edx
        R.eax = ((R.edx >>> 0)) | 0; // 6e7b24: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e7b26: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7b29: add edx, eax
        R.sub((R.edx >>> 0), 0xa, 32); // 6e7b2b: cmp edx, 0xa
        if (R.cL) { pc = 0x6e7b35; continue; } // 6e7b2e: jl 0x6e7b35
        pc = 0x6e7b30; continue;
      case 0x6e7b30:
        R.edx = (0xa) | 0; // 6e7b30: mov edx, 0xa
        pc = 0x6e7b35; continue;
      case 0x6e7b35:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x68) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e7b35: mov al, byte ptr [esp + 0x68]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7b39: add ecx, edx
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6e7b3b: test al, 1
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.ecx >>> 0)); // 6e7b3d: mov dword ptr [esp + 0x74], ecx
        if (!R.zf) { pc = 0x6e80d8; continue; } // 6e7b41: jne 0x6e80d8
        pc = 0x6e7b47; continue;
      case 0x6e7b47:
        R.eax = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 6e7b47: mov eax, dword ptr [esp + 0x68]
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6e7b4b: test al, 0x80
        if (!R.zf) { pc = 0x6e7b60; continue; } // 6e7b4d: jne 0x6e7b60
        pc = 0x6e7b4f; continue;
      case 0x6e7b4f:
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6e7b4f: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6e7b54: test ax, ax
        if (!R.zf) { pc = 0x6e7b60; continue; } // 6e7b57: jne 0x6e7b60
        pc = 0x6e7b59; continue;
      case 0x6e7b59:
        R.ebx = (0x1) | 0; // 6e7b59: mov ebx, 1
        pc = 0x6e7b62; continue; // 6e7b5e: jmp 0x6e7b62
      case 0x6e7b60:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6e7b60: xor ebx, ebx
        pc = 0x6e7b62; continue;
      case 0x6e7b62:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x68) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e7b62: mov al, byte ptr [esp + 0x68]
        R.logic(((R.eax >>> 0) & 0xff) & 0x6, 8); // 6e7b66: test al, 6
        if (!R.zf) { pc = 0x6e800d; continue; } // 6e7b68: jne 0x6e800d
        pc = 0x6e7b6e; continue;
      case 0x6e7b6e:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6e7b6e: test al, 8
        if (R.zf) { pc = 0x6e7c59; continue; } // 6e7b70: je 0x6e7c59
        pc = 0x6e7b76; continue;
      case 0x6e7b76:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6e7b76: mov eax, dword ptr [esp + 0x1c]
        R.ebp = (((R.m.u8(((R.eax + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7b7a: movsx ebp, byte ptr [eax + 0xe]
        R.edx = (((R.m.u8(((R.eax + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7b7e: movsx edx, byte ptr [eax + 0x1a]
        R.eax = (((R.m.u8(((R.esi + 0x32) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7b82: movsx eax, byte ptr [esi + 0x32]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7b86: imul edx, eax
        R.eax = (0x66666667) | 0; // 6e7b89: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7b8e: imul edx
        R.eax = (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7b90: movsx eax, byte ptr [esi + 0x28]
        R.eax = (R.sub((R.eax >>> 0), 0xa, 32)) | 0; // 6e7b94: sub eax, 0xa
        R.edi = ((R.edx >>> 0)) | 0; // 6e7b97: mov edi, edx
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7b99: imul eax, ebp
        R.edi = (R.sar((R.edi >>> 0), 0x4, 32)) | 0; // 6e7b9c: sar edi, 4
        R.edx = ((R.edi >>> 0)) | 0; // 6e7b9f: mov edx, edi
        R.edx = (R.shr((R.edx >>> 0), 0x1f, 32)) | 0; // 6e7ba1: shr edx, 0x1f
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7ba4: add edi, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6e7ba6: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x7, 32)) | 0; // 6e7ba7: and edx, 7
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7baa: add eax, edx
        R.edx = (((R.m.u8(((R.esi + 0x26) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7bac: movsx edx, byte ptr [esi + 0x26]
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7bb0: imul edx, ebp
        R.eax = (R.sar((R.eax >>> 0), 0x3, 32)) | 0; // 6e7bb3: sar eax, 3
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7bb6: add edi, eax
        R.eax = (0x64d319ff) | 0; // 6e7bb8: mov eax, 0x64d319ff
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7bbd: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x7, 32)) | 0; // 6e7bbf: sar edx, 7
        R.eax = ((R.edx >>> 0)) | 0; // 6e7bc2: mov eax, edx
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6e7bc4: add edx, edi
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e7bc6: shr eax, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7bc9: add eax, edx
        R.edx = (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7bcb: movsx edx, byte ptr [esi + 0x43]
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7bcf: imul edx, ebp
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 6e7bd2: mov dword ptr [esp + 0x74], eax
        R.eax = (0x1b4e81b5) | 0; // 6e7bd6: mov eax, 0x1b4e81b5
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7bdb: imul edx
        R.eax = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 6e7bdd: mov eax, dword ptr [esp + 0x74]
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 6e7be1: sar edx, 4
        R.edi = ((R.edx >>> 0)) | 0; // 6e7be4: mov edi, edx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7be6: add edx, eax
        R.edi = (R.shr((R.edi >>> 0), 0x1f, 32)) | 0; // 6e7be8: shr edi, 0x1f
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7beb: add edi, edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6e7bed: mov edx, dword ptr [esp + 0x1c]
        R.eax = (0x2aaaaaab) | 0; // 6e7bf1: mov eax, 0x2aaaaaab
        R.edx = (((R.m.u8(((R.edx + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7bf6: movsx edx, byte ptr [edx + 0x1f]
        { const p = BigInt(((R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7bfa: imul edx, dword ptr [esp + 0x78]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7bff: imul edx
        R.ebp = ((R.edx >>> 0)) | 0; // 6e7c01: mov ebp, edx
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6e7c03: add edx, edi
        R.edi = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7c05: movsx edi, byte ptr [esi + 0x27]
        R.ebp = (R.shr((R.ebp >>> 0), 0x1f, 32)) | 0; // 6e7c09: shr ebp, 0x1f
        R.eax = (0x88888889) | 0; // 6e7c0c: mov eax, 0x88888889
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7c11: add ebp, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.edi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7c13: imul edi
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6e7c15: add edx, edi
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 6e7c17: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 6e7c1a: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e7c1c: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7c1f: add edx, eax
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e7c21: add edx, ecx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6e7c23: test ebx, ebx
        R.ecx = (((R.edx + R.ebp + -0xa) | 0)) | 0; // 6e7c25: lea ecx, [edx + ebp - 0xa]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.ecx >>> 0)); // 6e7c29: mov dword ptr [esp + 0x74], ecx
        if (R.zf) { pc = 0x6e80d8; continue; } // 6e7c2d: je 0x6e80d8
        pc = 0x6e7c33; continue;
      case 0x6e7c33:
        R.edi = (((R.m.u8(((R.esi + 0x3e) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7c33: movsx edi, byte ptr [esi + 0x3e]
        R.eax = (0x88888889) | 0; // 6e7c37: mov eax, 0x88888889
        { const p = BigInt(R.eax | 0) * BigInt((((R.edi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7c3c: imul edi
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6e7c3e: add edx, edi
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 6e7c40: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 6e7c43: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e7c45: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7c48: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e7c4a: mov eax, dword ptr [esp + 0x2c]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7c4e: add edx, eax
        R.ecx = (((R.ecx + R.edx + -0xf) | 0)) | 0; // 6e7c50: lea ecx, [ecx + edx - 0xf]
        pc = 0x6e80d4; continue; // 6e7c54: jmp 0x6e80d4
      case 0x6e7c59:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6e7c59: test al, 0x10
        if (R.zf) { pc = 0x6e7d85; continue; } // 6e7c5b: je 0x6e7d85
        pc = 0x6e7c61; continue;
      case 0x6e7c61:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6e7c61: mov edx, dword ptr [esp + 0x1c]
        R.eax = (((R.m.u8(((R.esi + 0x32) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7c65: movsx eax, byte ptr [esi + 0x32]
        R.ebp = (((R.m.u8(((R.edx + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7c69: movsx ebp, byte ptr [edx + 0x1a]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ebp >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebp = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7c6d: imul ebp, eax
        R.eax = (0x88888889) | 0; // 6e7c70: mov eax, 0x88888889
        { const p = BigInt(R.eax | 0) * BigInt((((R.ebp >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7c75: imul ebp
        R.edi = ((R.edx >>> 0)) | 0; // 6e7c77: mov edi, edx
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6e7c79: mov eax, dword ptr [esp + 0x1c]
        R.edi = (R.add((R.edi >>> 0), (R.ebp >>> 0), 32)) | 0; // 6e7c7d: add edi, ebp
        R.edi = (R.sar((R.edi >>> 0), 0x5, 32)) | 0; // 6e7c7f: sar edi, 5
        R.ebp = (((R.m.u8(((R.eax + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7c82: movsx ebp, byte ptr [eax + 0xe]
        R.edx = ((R.edi >>> 0)) | 0; // 6e7c86: mov edx, edi
        R.eax = (0x66666667) | 0; // 6e7c88: mov eax, 0x66666667
        R.edx = (R.shr((R.edx >>> 0), 0x1f, 32)) | 0; // 6e7c8d: shr edx, 0x1f
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7c90: add edi, edx
        R.edx = (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7c92: movsx edx, byte ptr [esi + 0x28]
        R.edx = (R.sub((R.edx >>> 0), 0xa, 32)) | 0; // 6e7c96: sub edx, 0xa
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7c99: imul edx, ebp
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7c9c: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6e7c9e: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6e7ca0: mov eax, edx
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6e7ca2: add edx, edi
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e7ca4: shr eax, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7ca7: add eax, edx
        R.edx = (((R.m.u8(((R.esi + 0x26) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7ca9: movsx edx, byte ptr [esi + 0x26]
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7cad: imul edx, ebp
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 6e7cb0: mov dword ptr [esp + 0x74], eax
        R.eax = (0x1b4e81b5) | 0; // 6e7cb4: mov eax, 0x1b4e81b5
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7cb9: imul edx
        R.eax = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 6e7cbb: mov eax, dword ptr [esp + 0x74]
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 6e7cbf: sar edx, 4
        R.edi = ((R.edx >>> 0)) | 0; // 6e7cc2: mov edi, edx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7cc4: add edx, eax
        R.edi = (R.shr((R.edi >>> 0), 0x1f, 32)) | 0; // 6e7cc6: shr edi, 0x1f
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7cc9: add edi, edx
        R.eax = (0x51eb851f) | 0; // 6e7ccb: mov eax, 0x51eb851f
        R.edx = (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7cd0: movsx edx, byte ptr [esi + 0x43]
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7cd4: imul edx, ebp
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7cd7: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 6e7cd9: sar edx, 5
        R.ebp = ((R.edx >>> 0)) | 0; // 6e7cdc: mov ebp, edx
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e7cde: mov eax, dword ptr [esp + 0x2c]
        R.ebp = (R.shr((R.ebp >>> 0), 0x1f, 32)) | 0; // 6e7ce2: shr ebp, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6e7ce5: add edx, edi
        R.eax = (R.add((R.eax >>> 0), 0xfffffff6, 32)) | 0; // 6e7ce7: add eax, -0xa
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7cea: add ebp, edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6e7cec: mov edx, dword ptr [esp + 0x1c]
        R.edx = (((R.m.u8(((R.edx + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7cf0: movsx edx, byte ptr [edx + 0x1f]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7cf4: imul edx, eax
        R.eax = (0x2aaaaaab) | 0; // 6e7cf7: mov eax, 0x2aaaaaab
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7cfc: imul edx
        R.edi = ((R.edx >>> 0)) | 0; // 6e7cfe: mov edi, edx
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 6e7d00: add edx, ebp
        R.edi = (R.shr((R.edi >>> 0), 0x1f, 32)) | 0; // 6e7d02: shr edi, 0x1f
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7d05: add edi, edx
        R.eax = (0x66666667) | 0; // 6e7d07: mov eax, 0x66666667
        R.edx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7d0c: movsx edx, byte ptr [esi + 0x27]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7d10: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 6e7d12: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 6e7d15: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e7d17: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7d1a: add edx, eax
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e7d1c: add edx, ecx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6e7d1e: test ebx, ebx
        R.ecx = (((R.edx + R.edi + -0xa) | 0)) | 0; // 6e7d20: lea ecx, [edx + edi - 0xa]
        if (!R.zf) { pc = 0x6e7d44; continue; } // 6e7d24: jne 0x6e7d44
        pc = 0x6e7d26; continue;
      case 0x6e7d26:
        R.edi = (((R.m.u8(((R.esi + 0x23) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7d26: movsx edi, byte ptr [esi + 0x23]
        R.eax = (0x88888889) | 0; // 6e7d2a: mov eax, 0x88888889
        { const p = BigInt(R.eax | 0) * BigInt((((R.edi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7d2f: imul edi
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6e7d31: add edx, edi
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 6e7d33: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 6e7d36: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e7d38: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7d3b: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7d3d: add ecx, edx
        pc = 0x6e80d4; continue; // 6e7d3f: jmp 0x6e80d4
      case 0x6e7d44:
        R.ebx = (((R.m.u8(((R.esi + 0x3e) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7d44: movsx ebx, byte ptr [esi + 0x3e]
        R.eax = (0x88888889) | 0; // 6e7d48: mov eax, 0x88888889
        { const p = BigInt(R.eax | 0) * BigInt((((R.ebx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7d4d: imul ebx
        R.edi = ((R.edx >>> 0)) | 0; // 6e7d4f: mov edi, edx
        R.eax = (0x88888889) | 0; // 6e7d51: mov eax, 0x88888889
        R.edi = (R.add((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 6e7d56: add edi, ebx
        R.ebx = (((R.m.u8(((R.esi + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7d58: movsx ebx, byte ptr [esi + 0x37]
        R.edi = (R.sar((R.edi >>> 0), 0x3, 32)) | 0; // 6e7d5c: sar edi, 3
        R.edx = ((R.edi >>> 0)) | 0; // 6e7d5f: mov edx, edi
        R.edx = (R.shr((R.edx >>> 0), 0x1f, 32)) | 0; // 6e7d61: shr edx, 0x1f
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7d64: add edi, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ebx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7d66: imul ebx
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6e7d68: add edx, ebx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 6e7d6a: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 6e7d6d: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e7d6f: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7d72: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e7d74: mov eax, dword ptr [esp + 0x2c]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6e7d78: add eax, edi
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7d7a: add edx, eax
        R.ecx = (((R.ecx + R.edx + -0xf) | 0)) | 0; // 6e7d7c: lea ecx, [ecx + edx - 0xf]
        pc = 0x6e80d4; continue; // 6e7d80: jmp 0x6e80d4
      case 0x6e7d85:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6e7d85: test al, 0x20
        if (R.zf) { pc = 0x6e7eae; continue; } // 6e7d87: je 0x6e7eae
        pc = 0x6e7d8d; continue;
      case 0x6e7d8d:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6e7d8d: mov eax, dword ptr [esp + 0x1c]
        R.ebp = (((R.m.u8(((R.eax + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7d91: movsx ebp, byte ptr [eax + 0xe]
        R.edx = (((R.m.u8(((R.eax + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7d95: movsx edx, byte ptr [eax + 0x1a]
        R.eax = (((R.m.u8(((R.esi + 0x32) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7d99: movsx eax, byte ptr [esi + 0x32]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7d9d: imul edx, eax
        R.eax = (0x1b4e81b5) | 0; // 6e7da0: mov eax, 0x1b4e81b5
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7da5: imul edx
        R.eax = (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7da7: movsx eax, byte ptr [esi + 0x28]
        R.eax = (R.sub((R.eax >>> 0), 0xa, 32)) | 0; // 6e7dab: sub eax, 0xa
        R.edi = ((R.edx >>> 0)) | 0; // 6e7dae: mov edi, edx
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7db0: imul eax, ebp
        R.edi = (R.sar((R.edi >>> 0), 0x4, 32)) | 0; // 6e7db3: sar edi, 4
        R.edx = ((R.edi >>> 0)) | 0; // 6e7db6: mov edx, edi
        R.edx = (R.shr((R.edx >>> 0), 0x1f, 32)) | 0; // 6e7db8: shr edx, 0x1f
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7dbb: add edi, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6e7dbd: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 6e7dbe: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7dc1: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 6e7dc3: sar eax, 2
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7dc6: add edi, eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6e7dc8: mov eax, dword ptr [esp + 0x1c]
        R.eax = (((R.m.u8(((R.eax + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7dcc: movsx eax, byte ptr [eax + 0x1f]
        { const p = BigInt(((R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7dd0: imul eax, dword ptr [esp + 0x78]
        R.edx = R.eax < 0 ? -1 : 0; // 6e7dd5: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x7, 32)) | 0; // 6e7dd6: and edx, 7
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7dd9: add eax, edx
        R.edx = (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7ddb: movsx edx, byte ptr [esi + 0x43]
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7ddf: imul edx, ebp
        R.eax = (R.sar((R.eax >>> 0), 0x3, 32)) | 0; // 6e7de2: sar eax, 3
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7de5: add edi, eax
        R.eax = (0x1b4e81b5) | 0; // 6e7de7: mov eax, 0x1b4e81b5
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7dec: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 6e7dee: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 6e7df1: mov eax, edx
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6e7df3: add edx, edi
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e7df5: shr eax, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7df8: add eax, edx
        R.edx = (((R.m.u8(((R.esi + 0x26) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7dfa: movsx edx, byte ptr [esi + 0x26]
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7dfe: imul edx, ebp
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 6e7e01: mov dword ptr [esp + 0x74], eax
        R.eax = (0x1b4e81b5) | 0; // 6e7e05: mov eax, 0x1b4e81b5
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7e0a: imul edx
        R.eax = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 6e7e0c: mov eax, dword ptr [esp + 0x74]
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 6e7e10: sar edx, 4
        R.edi = ((R.edx >>> 0)) | 0; // 6e7e13: mov edi, edx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7e15: add edx, eax
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7e17: movsx eax, byte ptr [esi + 0x27]
        R.edi = (R.shr((R.edi >>> 0), 0x1f, 32)) | 0; // 6e7e1b: shr edi, 0x1f
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7e1e: add edi, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6e7e20: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x7, 32)) | 0; // 6e7e21: and edx, 7
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7e24: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x3, 32)) | 0; // 6e7e26: sar eax, 3
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e7e29: add eax, ecx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6e7e2b: test ebx, ebx
        R.ecx = (((R.eax + R.edi + -0xa) | 0)) | 0; // 6e7e2d: lea ecx, [eax + edi - 0xa]
        if (!R.zf) { pc = 0x6e7e4e; continue; } // 6e7e31: jne 0x6e7e4e
        pc = 0x6e7e33; continue;
      case 0x6e7e33:
        R.edi = (((R.m.u8(((R.esi + 0x23) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7e33: movsx edi, byte ptr [esi + 0x23]
        R.eax = (0x88888889) | 0; // 6e7e37: mov eax, 0x88888889
        { const p = BigInt(R.eax | 0) * BigInt((((R.edi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7e3c: imul edi
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6e7e3e: add edx, edi
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 6e7e40: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 6e7e43: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e7e45: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7e48: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7e4a: add ecx, edx
        pc = 0x6e7e6f; continue; // 6e7e4c: jmp 0x6e7e6f
      case 0x6e7e4e:
        R.edi = (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7e4e: movsx edi, byte ptr [esi + 0x43]
        R.eax = (0x88888889) | 0; // 6e7e52: mov eax, 0x88888889
        { const p = BigInt(R.eax | 0) * BigInt((((R.edi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7e57: imul edi
        R.ebx = (((R.m.u8(((R.esi + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7e59: movsx ebx, byte ptr [esi + 0x1a]
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6e7e5d: add edx, edi
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 6e7e5f: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 6e7e62: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e7e64: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7e67: add edx, eax
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e7e69: add edx, ecx
        R.ecx = (((R.edx + R.ebx + -0xf) | 0)) | 0; // 6e7e6b: lea ecx, [edx + ebx - 0xf]
        pc = 0x6e7e6f; continue;
      case 0x6e7e6f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x26) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e7e6f: mov al, byte ptr [esi + 0x26]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.ecx >>> 0)); // 6e7e72: mov dword ptr [esp + 0x74], ecx
        R.sub(((R.eax >>> 0) & 0xff), 0x1e, 8); // 6e7e76: cmp al, 0x1e
        if (R.cLE) { pc = 0x6e80d8; continue; } // 6e7e78: jle 0x6e80d8
        pc = 0x6e7e7e; continue;
      case 0x6e7e7e:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x36) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e7e7e: mov bl, byte ptr [esi + 0x36]
        R.sub(((R.ebx >>> 0) & 0xff), 0xf, 8); // 6e7e81: cmp bl, 0xf
        if (R.cLE) { pc = 0x6e80d8; continue; } // 6e7e84: jle 0x6e80d8
        pc = 0x6e7e8a; continue;
      case 0x6e7e8a:
        R.edx = (((R.m.u8(((R.esi + 0x26) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7e8a: movsx edx, byte ptr [esi + 0x26]
        R.eax = (0x55555556) | 0; // 6e7e8e: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7e93: imul edx
        R.edi = (((R.m.u8(((R.esi + 0x1b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7e95: movsx edi, byte ptr [esi + 0x1b]
        R.eax = ((R.edx >>> 0)) | 0; // 6e7e99: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e7e9b: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7e9e: add edx, eax
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.edi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7ea0: imul edi, edx
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e7ea3: movsx edx, bl
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.edi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7ea6: imul edi, edx
        pc = 0x6e7ff5; continue; // 6e7ea9: jmp 0x6e7ff5
      case 0x6e7eae:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6e7eae: test al, 0x40
        if (R.zf) { pc = 0x6e80d8; continue; } // 6e7eb0: je 0x6e80d8
        pc = 0x6e7eb6; continue;
      case 0x6e7eb6:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6e7eb6: mov eax, dword ptr [esp + 0x1c]
        R.ebp = (((R.m.u8(((R.eax + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7eba: movsx ebp, byte ptr [eax + 0xe]
        R.edx = (((R.m.u8(((R.eax + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7ebe: movsx edx, byte ptr [eax + 0x1a]
        R.eax = (((R.m.u8(((R.esi + 0x32) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7ec2: movsx eax, byte ptr [esi + 0x32]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7ec6: imul edx, eax
        R.eax = (0x51eb851f) | 0; // 6e7ec9: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7ece: imul edx
        R.edi = ((R.edx >>> 0)) | 0; // 6e7ed0: mov edi, edx
        R.eax = (0x55555556) | 0; // 6e7ed2: mov eax, 0x55555556
        R.edi = (R.sar((R.edi >>> 0), 0x7, 32)) | 0; // 6e7ed7: sar edi, 7
        R.edx = ((R.edi >>> 0)) | 0; // 6e7eda: mov edx, edi
        R.edx = (R.shr((R.edx >>> 0), 0x1f, 32)) | 0; // 6e7edc: shr edx, 0x1f
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7edf: add edi, edx
        R.edx = (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7ee1: movsx edx, byte ptr [esi + 0x28]
        R.edx = (R.sub((R.edx >>> 0), 0xa, 32)) | 0; // 6e7ee5: sub edx, 0xa
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7ee8: imul edx, ebp
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7eeb: imul edx
        R.eax = ((R.edx >>> 0)) | 0; // 6e7eed: mov eax, edx
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6e7eef: add edx, edi
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e7ef1: shr eax, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7ef4: add eax, edx
        R.edx = (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7ef6: movsx edx, byte ptr [esi + 0x43]
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7efa: imul edx, ebp
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 6e7efd: mov dword ptr [esp + 0x74], eax
        R.eax = (0x51eb851f) | 0; // 6e7f01: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7f06: imul edx
        R.eax = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 6e7f08: mov eax, dword ptr [esp + 0x74]
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6e7f0c: sar edx, 6
        R.edi = ((R.edx >>> 0)) | 0; // 6e7f0f: mov edi, edx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7f11: add edx, eax
        R.edi = (R.shr((R.edi >>> 0), 0x1f, 32)) | 0; // 6e7f13: shr edi, 0x1f
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7f16: add edi, edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6e7f18: mov edx, dword ptr [esp + 0x1c]
        R.eax = (0x66666667) | 0; // 6e7f1c: mov eax, 0x66666667
        R.edx = (((R.m.u8(((R.edx + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7f21: movsx edx, byte ptr [edx + 0x1f]
        { const p = BigInt(((R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7f25: imul edx, dword ptr [esp + 0x78]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7f2a: imul edx
        R.eax = ((R.edi >>> 0)) | 0; // 6e7f2c: mov eax, edi
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 6e7f2e: sar edx, 2
        R.edi = ((R.edx >>> 0)) | 0; // 6e7f31: mov edi, edx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7f33: add edx, eax
        R.edi = (R.shr((R.edi >>> 0), 0x1f, 32)) | 0; // 6e7f35: shr edi, 0x1f
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7f38: add edi, edx
        R.eax = (0x5d9f7391) | 0; // 6e7f3a: mov eax, 0x5d9f7391
        R.edx = (((R.m.u8(((R.esi + 0x26) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7f3f: movsx edx, byte ptr [esi + 0x26]
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7f43: imul edx, ebp
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7f46: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6e7f48: sar edx, 6
        R.ebp = ((R.edx >>> 0)) | 0; // 6e7f4b: mov ebp, edx
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6e7f4d: add edx, edi
        R.ebp = (R.shr((R.ebp >>> 0), 0x1f, 32)) | 0; // 6e7f4f: shr ebp, 0x1f
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7f52: add ebp, edx
        R.eax = (0x66666667) | 0; // 6e7f54: mov eax, 0x66666667
        R.edx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7f59: movsx edx, byte ptr [esi + 0x27]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7f5d: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6e7f5f: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6e7f61: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e7f63: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7f66: add edx, eax
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e7f68: add edx, ecx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6e7f6a: test ebx, ebx
        R.ecx = (((R.edx + R.ebp + -0xa) | 0)) | 0; // 6e7f6c: lea ecx, [edx + ebp - 0xa]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.ecx >>> 0)); // 6e7f70: mov dword ptr [esp + 0x74], ecx
        if (R.zf) { pc = 0x6e80d8; continue; } // 6e7f74: je 0x6e80d8
        pc = 0x6e7f7a; continue;
      case 0x6e7f7a:
        R.ebp = (((R.m.u8(((R.esi + 0x33) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7f7a: movsx ebp, byte ptr [esi + 0x33]
        R.eax = (0x88888889) | 0; // 6e7f7e: mov eax, 0x88888889
        { const p = BigInt(R.eax | 0) * BigInt((((R.ebp >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7f83: imul ebp
        R.edi = ((R.edx >>> 0)) | 0; // 6e7f85: mov edi, edx
        R.eax = (0x88888889) | 0; // 6e7f87: mov eax, 0x88888889
        R.edi = (R.add((R.edi >>> 0), (R.ebp >>> 0), 32)) | 0; // 6e7f8c: add edi, ebp
        R.edi = (R.sar((R.edi >>> 0), 0x3, 32)) | 0; // 6e7f8e: sar edi, 3
        R.edx = ((R.edi >>> 0)) | 0; // 6e7f91: mov edx, edi
        R.edx = (R.shr((R.edx >>> 0), 0x1f, 32)) | 0; // 6e7f93: shr edx, 0x1f
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6e7f96: add edi, edx
        R.edx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7f98: movsx edx, byte ptr [esi + 0x27]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7f9c: imul edx
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7f9e: movsx eax, byte ptr [esi + 0x27]
        R.ebx = (((R.m.u8(((R.esi + 0x36) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7fa2: movsx ebx, byte ptr [esi + 0x36]
        R.ebp = (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7fa6: movsx ebp, byte ptr [esi + 0x40]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7faa: add edx, eax
        R.ebp = (R.add((R.ebp >>> 0), (R.ebx >>> 0), 32)) | 0; // 6e7fac: add ebp, ebx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 6e7fae: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 6e7fb1: mov eax, edx
        R.ebp = (R.add((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 6e7fb3: add ebp, edi
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e7fb5: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7fb8: add edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x26) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e7fba: mov al, byte ptr [esi + 0x26]
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 6e7fbd: add edx, ebp
        R.sub(((R.eax >>> 0) & 0xff), 0x1e, 8); // 6e7fbf: cmp al, 0x1e
        R.ecx = (((R.ecx + R.edx + -0x14) | 0)) | 0; // 6e7fc1: lea ecx, [ecx + edx - 0x14]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.ecx >>> 0)); // 6e7fc5: mov dword ptr [esp + 0x74], ecx
        if (R.cLE) { pc = 0x6e80d8; continue; } // 6e7fc9: jle 0x6e80d8
        pc = 0x6e7fcf; continue;
      case 0x6e7fcf:
        R.sub(R.m.u8(((R.esi + 0x36) | 0) >>> 0), 0xf, 8); // 6e7fcf: cmp byte ptr [esi + 0x36], 0xf
        if (R.cLE) { pc = 0x6e80d8; continue; } // 6e7fd3: jle 0x6e80d8
        pc = 0x6e7fd9; continue;
      case 0x6e7fd9:
        R.edx = (((R.m.u8(((R.esi + 0x26) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7fd9: movsx edx, byte ptr [esi + 0x26]
        R.eax = (0x55555556) | 0; // 6e7fdd: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7fe2: imul edx
        R.edi = (((R.m.u8(((R.esi + 0x1b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e7fe4: movsx edi, byte ptr [esi + 0x1b]
        R.eax = ((R.edx >>> 0)) | 0; // 6e7fe8: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e7fea: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e7fed: add edx, eax
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.edi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7fef: imul edi, edx
        { const p = BigInt((((R.ebx >>> 0)) | 0)) * BigInt((((R.edi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 6e7ff2: imul edi, ebx
        pc = 0x6e7ff5; continue;
      case 0x6e7ff5:
        R.eax = (0x57619f1) | 0; // 6e7ff5: mov eax, 0x57619f1
        { const p = BigInt(R.eax | 0) * BigInt((((R.edi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e7ffa: imul edi
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 6e7ffc: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 6e7fff: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e8001: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e8004: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6e8006: add ecx, edx
        pc = 0x6e80d4; continue; // 6e8008: jmp 0x6e80d4
      case 0x6e800d:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6e800d: mov eax, dword ptr [esp + 0x1c]
        R.ebp = (((R.m.u8(((R.eax + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e8011: movsx ebp, byte ptr [eax + 0xe]
        R.edx = (((R.m.u8(((R.eax + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e8015: movsx edx, byte ptr [eax + 0x1a]
        R.eax = (((R.m.u8(((R.esi + 0x32) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e8019: movsx eax, byte ptr [esi + 0x32]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e801d: imul edx, eax
        R.eax = (0x66666667) | 0; // 6e8020: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e8025: imul edx
        R.edi = ((R.edx >>> 0)) | 0; // 6e8027: mov edi, edx
        R.eax = (0x66666667) | 0; // 6e8029: mov eax, 0x66666667
        R.edi = (R.sar((R.edi >>> 0), 0x4, 32)) | 0; // 6e802e: sar edi, 4
        R.edx = ((R.edi >>> 0)) | 0; // 6e8031: mov edx, edi
        R.edx = (R.shr((R.edx >>> 0), 0x1f, 32)) | 0; // 6e8033: shr edx, 0x1f
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6e8036: add edi, edx
        R.edx = (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e8038: movsx edx, byte ptr [esi + 0x28]
        R.edx = (R.sub((R.edx >>> 0), 0xa, 32)) | 0; // 6e803c: sub edx, 0xa
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e803f: imul edx, ebp
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e8042: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 6e8044: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 6e8047: mov eax, edx
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6e8049: add edx, edi
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e804b: shr eax, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e804e: add eax, edx
        R.edx = (((R.m.u8(((R.esi + 0x26) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e8050: movsx edx, byte ptr [esi + 0x26]
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e8054: imul edx, ebp
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 6e8057: mov dword ptr [esp + 0x74], eax
        R.eax = (0x10624dd3) | 0; // 6e805b: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e8060: imul edx
        R.eax = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 6e8062: mov eax, dword ptr [esp + 0x74]
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 6e8066: sar edx, 5
        R.edi = ((R.edx >>> 0)) | 0; // 6e8069: mov edi, edx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e806b: add edx, eax
        R.edi = (R.shr((R.edi >>> 0), 0x1f, 32)) | 0; // 6e806d: shr edi, 0x1f
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6e8070: add edi, edx
        R.eax = (0x5d9f7391) | 0; // 6e8072: mov eax, 0x5d9f7391
        R.edx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e8077: movsx edx, byte ptr [esi + 0x27]
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e807b: imul edx, ebp
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e807e: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x7, 32)) | 0; // 6e8080: sar edx, 7
        R.eax = ((R.edi >>> 0)) | 0; // 6e8083: mov eax, edi
        R.edi = ((R.edx >>> 0)) | 0; // 6e8085: mov edi, edx
        R.edi = (R.shr((R.edi >>> 0), 0x1f, 32)) | 0; // 6e8087: shr edi, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e808a: add edx, eax
        R.eax = (0x10624dd3) | 0; // 6e808c: mov eax, 0x10624dd3
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6e8091: add edi, edx
        R.edx = (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e8093: movsx edx, byte ptr [esi + 0x43]
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e8097: imul edx, ebp
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e809a: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 6e809c: sar edx, 4
        R.ebp = ((R.edx >>> 0)) | 0; // 6e809f: mov ebp, edx
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6e80a1: add edx, edi
        R.ebp = (R.shr((R.ebp >>> 0), 0x1f, 32)) | 0; // 6e80a3: shr ebp, 0x1f
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 6e80a6: add ebp, edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6e80a8: mov edx, dword ptr [esp + 0x1c]
        R.eax = (((R.m.u8(((R.edx + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e80ac: movsx eax, byte ptr [edx + 0x1f]
        { const p = BigInt(((R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6e80b0: imul eax, dword ptr [esp + 0x78]
        R.edx = R.eax < 0 ? -1 : 0; // 6e80b5: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x7, 32)) | 0; // 6e80b6: and edx, 7
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e80b9: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x3, 32)) | 0; // 6e80bb: sar eax, 3
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e80be: add eax, ecx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6e80c0: test ebx, ebx
        R.ecx = (((R.eax + R.ebp + -0xa) | 0)) | 0; // 6e80c2: lea ecx, [eax + ebp - 0xa]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.ecx >>> 0)); // 6e80c6: mov dword ptr [esp + 0x74], ecx
        if (R.zf) { pc = 0x6e80d8; continue; } // 6e80ca: je 0x6e80d8
        pc = 0x6e80cc; continue;
      case 0x6e80cc:
        R.eax = (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e80cc: movsx eax, byte ptr [esi + 0x2e]
        R.ecx = (((R.ecx + R.eax + -0xf) | 0)) | 0; // 6e80d0: lea ecx, [ecx + eax - 0xf]
        pc = 0x6e80d4; continue;
      case 0x6e80d4:
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.ecx >>> 0)); // 6e80d4: mov dword ptr [esp + 0x74], ecx
        pc = 0x6e80d8; continue;
      case 0x6e80d8:
        R.logic(R.m.u8(((R.esp + 0x40) | 0) >>> 0) & 0x40, 8); // 6e80d8: test byte ptr [esp + 0x40], 0x40
        if (R.zf) { pc = 0x6e8119; continue; } // 6e80dd: je 0x6e8119
        pc = 0x6e80df; continue;
      case 0x6e80df:
        R.logic(R.m.u8(((R.esp + 0x68) | 0) >>> 0) & 0x40, 8); // 6e80df: test byte ptr [esp + 0x68], 0x40
        if (R.zf) { pc = 0x6e8119; continue; } // 6e80e4: je 0x6e8119
        pc = 0x6e80e6; continue;
      case 0x6e80e6:
        R.edx = (((R.m.u8(((R.esi + 0x36) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e80e6: movsx edx, byte ptr [esi + 0x36]
        R.eax = (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e80ea: movsx eax, byte ptr [esi + 0x2e]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e80ee: imul edx, eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6e80f1: mov eax, dword ptr [esp + 0x1c]
        R.edx = (R.sub((R.edx >>> 0), 0xc8, 32)) | 0; // 6e80f5: sub edx, 0xc8
        R.eax = (((R.m.u8(((R.eax + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e80fb: movsx eax, byte ptr [eax + 0x13]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e80ff: imul edx, eax
        R.eax = (0x10624dd3) | 0; // 6e8102: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e8107: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 6e8109: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 6e810c: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e810e: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e8111: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6e8113: add ecx, edx
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.ecx >>> 0)); // 6e8115: mov dword ptr [esp + 0x74], ecx
        pc = 0x6e8119; continue;
      case 0x6e8119:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6e8119: test ecx, ecx
        if (R.zf) { pc = 0x6e8150; continue; } // 6e811b: je 0x6e8150
        pc = 0x6e811d; continue;
      case 0x6e811d:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e811d: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.00375; // 6e8121: fmul qword ptr [0x96d580]
        R.st[0] = 1.0 - R.st[0]; // 6e8127: fsubr qword ptr [0x967890]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x74) | 0) >>> 0); // 6e812d: fimul dword ptr [esp + 0x74]
        R.ftol(); // 6e8131: call 0x945640
        R.sub((R.eax >>> 0), 0xffffffb0, 32); // 6e8136: cmp eax, -0x50
        if (!R.cL) { pc = 0x6e8142; continue; } // 6e8139: jge 0x6e8142
        pc = 0x6e813b; continue;
      case 0x6e813b:
        R.eax = (0xffffffb0) | 0; // 6e813b: mov eax, 0xffffffb0
        pc = 0x6e814c; continue; // 6e8140: jmp 0x6e814c
      case 0x6e8142:
        R.sub((R.eax >>> 0), 0x50, 32); // 6e8142: cmp eax, 0x50
        if (R.cLE) { pc = 0x6e814c; continue; } // 6e8145: jle 0x6e814c
        pc = 0x6e8147; continue;
      case 0x6e8147:
        R.eax = (0x50) | 0; // 6e8147: mov eax, 0x50
        pc = 0x6e814c; continue;
      case 0x6e814c:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x14) | 0) >>> 0), (R.eax >>> 0), 32)); // 6e814c: add dword ptr [esp + 0x14], eax
        pc = 0x6e8150; continue;
      case 0x6e8150:
        R.ecx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 6e8150: mov ecx, dword ptr [esp + 0x6c]
        R.logic((R.ecx >>> 0) & 0x1000000, 32); // 6e8154: test ecx, 0x1000000
        if (R.zf) { pc = 0x6e817c; continue; } // 6e815a: je 0x6e817c
        pc = 0x6e815c; continue;
      case 0x6e815c:
        R.eax = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 6e815c: mov eax, dword ptr [esp + 0x70]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e8160: test eax, eax
        if (R.zf) { pc = 0x6e817c; continue; } // 6e8162: je 0x6e817c
        pc = 0x6e8164; continue;
      case 0x6e8164:
        R.ebp = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6e8164: mov ebp, dword ptr [esp + 0x64]
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 6e8168: mov eax, dword ptr [eax + 0x53]
        R.sub(R.m.u32(((R.ebp + 0x1a) | 0) >>> 0), (R.eax >>> 0), 32); // 6e816b: cmp dword ptr [ebp + 0x1a], eax
        if (R.zf) { pc = 0x6e8180; continue; } // 6e816e: je 0x6e8180
        pc = 0x6e8170; continue;
      case 0x6e8170:
        R.sub(R.m.u32(((R.ebp + 0x1e) | 0) >>> 0), (R.eax >>> 0), 32); // 6e8170: cmp dword ptr [ebp + 0x1e], eax
        if (R.zf) { pc = 0x6e8180; continue; } // 6e8173: je 0x6e8180
        pc = 0x6e8175; continue;
      case 0x6e8175:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.sub(R.m.u32(((R.esp + 0x14) | 0) >>> 0), 0x32, 32)); // 6e8175: sub dword ptr [esp + 0x14], 0x32
        pc = 0x6e8180; continue; // 6e817a: jmp 0x6e8180
      case 0x6e817c:
        R.ebp = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6e817c: mov ebp, dword ptr [esp + 0x64]
        pc = 0x6e8180; continue;
      case 0x6e8180:
        R.logic((R.ecx >>> 0) & 0x10000, 32); // 6e8180: test ecx, 0x10000
        if (R.zf) { pc = 0x6e83a6; continue; } // 6e8186: je 0x6e83a6
        pc = 0x6e818c; continue;
      case 0x6e818c:
        R.edi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6e818c: mov edi, dword ptr [esp + 0x34]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e8190: xor bl, bl
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6e8192: test edi, edi
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, 0x0); // 6e8194: mov dword ptr [esp + 0x64], 0
        if (R.zf) { pc = 0x6e8548; continue; } // 6e819c: je 0x6e8548
        pc = 0x6e81a2; continue;
      case 0x6e81a2:
        R.eax = (R.m.u32(((R.edi + 0x45) | 0) >>> 0)) | 0; // 6e81a2: mov eax, dword ptr [edi + 0x45]
        R.logic((R.eax >>> 0) & 0x2808, 32); // 6e81a5: test eax, 0x2808
        if (R.zf) { pc = 0x6e81d7; continue; } // 6e81aa: je 0x6e81d7
        pc = 0x6e81ac; continue;
      case 0x6e81ac:
        R.ecx = (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e81ac: movsx ecx, byte ptr [edi + 0x44]
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.ecx >>> 0)); // 6e81b0: mov dword ptr [esp + 0x64], ecx
        R.fpush(R.m.s32(((R.esp + 0x64) | 0) >>> 0)); // 6e81b4: fild dword ptr [esp + 0x64]
        R.st[0] = R.st[0] * 0.6666666666666666; // 6e81b8: fmul qword ptr [0x96a670]
        R.fpush(-25.0); // 6e81be: fld qword ptr [0x96d578]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 6e81c4: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e81c6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6e81c8: test ah, 1
        if (R.zf) { pc = 0x6e8204; continue; } // 6e81cb: je 0x6e8204
        pc = 0x6e81cd; continue;
      case 0x6e81cd:
        R.fpop(); // 6e81cd: fstp st(0)
        R.fpush(-25.0); // 6e81cf: fld qword ptr [0x96d578]
        pc = 0x6e8204; continue; // 6e81d5: jmp 0x6e8204
      case 0x6e81d7:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e81d7: test eax, eax
        if (R.zf) { pc = 0x6e820d; continue; } // 6e81d9: je 0x6e820d
        pc = 0x6e81db; continue;
      case 0x6e81db:
        R.edx = (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e81db: movsx edx, byte ptr [edi + 0x44]
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.edx >>> 0)); // 6e81df: mov dword ptr [esp + 0x64], edx
        R.fpush(R.m.s32(((R.esp + 0x64) | 0) >>> 0)); // 6e81e3: fild dword ptr [esp + 0x64]
        R.st[0] = R.st[0] * 0.4; // 6e81e7: fmul qword ptr [0x968e00]
        R.fpush(-5.0); // 6e81ed: fld qword ptr [0x96d410]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 6e81f3: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e81f5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6e81f7: test ah, 1
        if (R.zf) { pc = 0x6e8204; continue; } // 6e81fa: je 0x6e8204
        pc = 0x6e81fc; continue;
      case 0x6e81fc:
        R.fpop(); // 6e81fc: fstp st(0)
        R.fpush(-5.0); // 6e81fe: fld qword ptr [0x96d410]
        pc = 0x6e8204; continue;
      case 0x6e8204:
        R.ftol(); // 6e8204: call 0x945640
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 6e8209: mov dword ptr [esp + 0x64], eax
        pc = 0x6e820d; continue;
      case 0x6e820d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e820d: mov al, byte ptr [edi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6e8210: shr al, 4
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e8213: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e8216: dec eax
        R.sub((R.eax >>> 0), 0x6, 32); // 6e8217: cmp eax, 6
        if (!R.cBE) { pc = 0x6e839d; continue; } // 6e821a: ja 0x6e839d
        pc = 0x6e8220; continue;
      case 0x6e8220:
        pc = [0x6e8227, 0x6e828b, 0x6e82e8, 0x6e839d, 0x6e839d, 0x6e839d, 0x6e8398][R.eax >>> 0]; continue; // 6e8220: jmp dword ptr [eax*4 + 0x6e8694]
      case 0x6e8227:
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6e8227: mov ecx, dword ptr [esp + 0x64]
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 6e822b: mov eax, dword ptr [esp + 0x6c]
        R.ecx = (R.add((R.ecx >>> 0), 0x19, 32)) | 0; // 6e822f: add ecx, 0x19
        R.logic((R.eax >>> 0) & 0x800000, 32); // 6e8232: test eax, 0x800000
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.ecx >>> 0)); // 6e8237: mov dword ptr [esp + 0x64], ecx
        if (!R.zf) { pc = 0x6e839d; continue; } // 6e823b: jne 0x6e839d
        pc = 0x6e8241; continue;
      case 0x6e8241:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 6e8241: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebp >>> 0)); // 6e8247: push ebp
        R.call(0x8c7260, { n: 1, thisEcx: false, calleeClean: true }); // 6e8248: call 0x8c7260
        R.edi = ((R.eax >>> 0)) | 0; // 6e824d: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6e824f: test edi, edi
        if (R.zf) { pc = 0x6e839d; continue; } // 6e8251: je 0x6e839d
        pc = 0x6e8257; continue;
      case 0x6e8257:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6e8257: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 6e825d: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: false, calleeClean: true }); // 6e825e: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e8263: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 6e8265: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x6e8340; continue; } // 6e826a: je 0x6e8340
        pc = 0x6e8270; continue;
      case 0x6e8270:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6e8270: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 6e8273: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6e8279: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6e827c: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e827f: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e8281: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 6e8283: lea eax, [edx + ecx*4]
        pc = 0x6e8342; continue; // 6e8286: jmp 0x6e8342
      case 0x6e828b:
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6e828b: mov ecx, dword ptr [esp + 0x64]
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 6e828f: mov eax, dword ptr [esp + 0x6c]
        R.ecx = (R.add((R.ecx >>> 0), 0xf, 32)) | 0; // 6e8293: add ecx, 0xf
        R.logic((R.eax >>> 0) & 0x800000, 32); // 6e8296: test eax, 0x800000
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.ecx >>> 0)); // 6e829b: mov dword ptr [esp + 0x64], ecx
        if (!R.zf) { pc = 0x6e839d; continue; } // 6e829f: jne 0x6e839d
        pc = 0x6e82a5; continue;
      case 0x6e82a5:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 6e82a5: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebp >>> 0)); // 6e82ab: push ebp
        R.call(0x8c7260, { n: 1, thisEcx: false, calleeClean: true }); // 6e82ac: call 0x8c7260
        R.edi = ((R.eax >>> 0)) | 0; // 6e82b1: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6e82b3: test edi, edi
        if (R.zf) { pc = 0x6e839d; continue; } // 6e82b5: je 0x6e839d
        pc = 0x6e82bb; continue;
      case 0x6e82bb:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6e82bb: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 6e82c1: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: false, calleeClean: true }); // 6e82c2: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e82c7: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 6e82c9: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x6e8340; continue; } // 6e82ce: je 0x6e8340
        pc = 0x6e82d0; continue;
      case 0x6e82d0:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6e82d0: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 6e82d3: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6e82d9: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6e82dc: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e82df: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e82e1: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 6e82e3: lea eax, [edx + ecx*4]
        pc = 0x6e8342; continue; // 6e82e6: jmp 0x6e8342
      case 0x6e82e8:
        R.logic(R.m.u32(((R.esp + 0x6c) | 0) >>> 0) & 0x800000, 32); // 6e82e8: test dword ptr [esp + 0x6c], 0x800000
        if (R.zf) { pc = 0x6e8302; continue; } // 6e82f0: je 0x6e8302
        pc = 0x6e82f2; continue;
      case 0x6e82f2:
        R.eax = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6e82f2: mov eax, dword ptr [esp + 0x64]
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 6e82f6: add eax, 0xa
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 6e82f9: mov dword ptr [esp + 0x64], eax
        pc = 0x6e853e; continue; // 6e82fd: jmp 0x6e853e
      case 0x6e8302:
        R.ecx = (((R.m.u8(((R.edi + 0x3f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e8302: movsx ecx, byte ptr [edi + 0x3f]
        R.eax = (((R.m.u8(((R.edi + 0x3e) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e8306: movsx eax, byte ptr [edi + 0x3e]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e830a: sub eax, ecx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6e830c: lea edx, [eax + eax*4]
        R.eax = (((R.m.u16(((R.esp + 0x38) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e830f: movsx eax, word ptr [esp + 0x38]
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.edx >>> 0)); // 6e8314: mov dword ptr [esp + 0x68], edx
        R.fpush(R.m.s32(((R.esp + 0x68) | 0) >>> 0)); // 6e8318: fild dword ptr [esp + 0x68]
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.eax >>> 0)); // 6e831c: mov dword ptr [esp + 0x68], eax
        R.fpush(R.m.s32(((R.esp + 0x68) | 0) >>> 0)); // 6e8320: fild dword ptr [esp + 0x68]
        R.st[0] = R.st[0] * 2.5; // 6e8324: fmul qword ptr [0x968e18]
        R.st[0] = R.st[0] - 225.0; // 6e832a: fsub qword ptr [0x96d570]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6e8330: faddp st(1)
        R.ftol(); // 6e8332: call 0x945640
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x64) | 0) >>> 0), (R.eax >>> 0), 32)); // 6e8337: add dword ptr [esp + 0x64], eax
        pc = 0x6e8241; continue; // 6e833b: jmp 0x6e8241
      case 0x6e8340:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e8340: xor eax, eax
        pc = 0x6e8342; continue;
      case 0x6e8342:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 6e8342: mov ecx, dword ptr [0xde1f54]
        R.push(0x1); // 6e8348: push 1
        R.push((R.eax >>> 0)); // 6e834a: push eax
        R.push((R.ebp >>> 0)); // 6e834b: push ebp
        R.call(0x8c7560, { n: 3, thisEcx: true, calleeClean: true }); // 6e834c: call 0x8c7560
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e8351: test eax, eax
        if (R.zf) { pc = 0x6e839d; continue; } // 6e8353: je 0x6e839d
        pc = 0x6e8355; continue;
      case 0x6e8355:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e8355: xor eax, eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6e8357: xor ecx, ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e8359: mov ax, word ptr [edi + 4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e835d: mov cx, word ptr [edi + 6]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e8361: add ecx, eax
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6e8363: test ecx, ecx
        if (R.zf) { pc = 0x6e837a; continue; } // 6e8365: je 0x6e837a
        pc = 0x6e8367; continue;
      case 0x6e8367:
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6e8367: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6e836a: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6e836d: shl eax, 2
        R.edx = R.eax < 0 ? -1 : 0; // 6e8370: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6e8371: idiv ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6e8373: mov bl, al
        R.sub(((R.ebx >>> 0) & 0xff), 0x46, 8); // 6e8375: cmp bl, 0x46
        if (!R.cL) { pc = 0x6e839d; continue; } // 6e8378: jge 0x6e839d
        pc = 0x6e837a; continue;
      case 0x6e837a:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e837a: movsx eax, bl
        R.edx = R.eax < 0 ? -1 : 0; // 6e837d: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e837e: sub eax, edx
        R.edx = (0x32) | 0; // 6e8380: mov edx, 0x32
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6e8385: sar eax, 1
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e8387: sub edx, eax
        R.eax = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6e8389: mov eax, dword ptr [esp + 0x64]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e838d: add eax, edx
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 6e838f: mov dword ptr [esp + 0x64], eax
        pc = 0x6e853e; continue; // 6e8393: jmp 0x6e853e
      case 0x6e8398:
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, R.sub(R.m.u32(((R.esp + 0x64) | 0) >>> 0), 0x14, 32)); // 6e8398: sub dword ptr [esp + 0x64], 0x14
        pc = 0x6e839d; continue;
      case 0x6e839d:
        R.eax = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6e839d: mov eax, dword ptr [esp + 0x64]
        pc = 0x6e853e; continue; // 6e83a1: jmp 0x6e853e
      case 0x6e83a6:
        R.logic((R.ecx >>> 0) & 0x20000, 32); // 6e83a6: test ecx, 0x20000
        if (R.zf) { pc = 0x6e8548; continue; } // 6e83ac: je 0x6e8548
        pc = 0x6e83b2; continue;
      case 0x6e83b2:
        R.ecx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 6e83b2: mov ecx, dword ptr [esp + 0x70]
        R.push((R.ecx >>> 0)); // 6e83b6: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6e83b7: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 6e83bd: push ebp
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 6e83be: call 0x4cf5f0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e83c3: xor bl, bl
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e83c5: test eax, eax
        if (R.zf) { pc = 0x6e84aa; continue; } // 6e83c7: je 0x6e84aa
        pc = 0x6e83cd; continue;
      case 0x6e83cd:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e83cd: mov dl, byte ptr [eax + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6e83d0: shr dl, 4
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e83d3: movsx eax, dl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e83d6: dec eax
        R.sub((R.eax >>> 0), 0x7, 32); // 6e83d7: cmp eax, 7
        if (!R.cBE) { pc = 0x6e849a; continue; } // 6e83da: ja 0x6e849a
        pc = 0x6e83e0; continue;
      case 0x6e83e0:
        pc = [0x6e83e7, 0x6e83e7, 0x6e83e7, 0x6e8493, 0x6e8493, 0x6e849a, 0x6e849a, 0x6e8493][R.eax >>> 0]; continue; // 6e83e0: jmp dword ptr [eax*4 + 0x6e86b0]
      case 0x6e83e7:
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 6e83e7: mov eax, dword ptr [esp + 0x6c]
        R.ebp = (0xffffffe7) | 0; // 6e83eb: mov ebp, 0xffffffe7
        R.logic((R.eax >>> 0) & 0x800000, 32); // 6e83f0: test eax, 0x800000
        if (!R.zf) { pc = 0x6e849c; continue; } // 6e83f5: jne 0x6e849c
        pc = 0x6e83fb; continue;
      case 0x6e83fb:
        R.eax = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6e83fb: mov eax, dword ptr [esp + 0x64]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 6e83ff: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 6e8405: push eax
        R.call(0x8c7260, { n: 1, thisEcx: false, calleeClean: true }); // 6e8406: call 0x8c7260
        R.edi = ((R.eax >>> 0)) | 0; // 6e840b: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6e840d: test edi, edi
        if (R.zf) { pc = 0x6e849c; continue; } // 6e840f: je 0x6e849c
        pc = 0x6e8415; continue;
      case 0x6e8415:
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6e8415: mov ecx, dword ptr [esp + 0x64]
        R.push((R.ecx >>> 0)); // 6e8419: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6e841a: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: false, calleeClean: true }); // 6e8420: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e8425: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 6e8427: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x6e8446; continue; } // 6e842c: je 0x6e8446
        pc = 0x6e842e; continue;
      case 0x6e842e:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6e842e: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 6e8431: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6e8437: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6e843a: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e843d: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e843f: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 6e8441: lea eax, [ecx + edx*4]
        pc = 0x6e8448; continue; // 6e8444: jmp 0x6e8448
      case 0x6e8446:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e8446: xor eax, eax
        pc = 0x6e8448; continue;
      case 0x6e8448:
        R.edx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6e8448: mov edx, dword ptr [esp + 0x64]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 6e844c: mov ecx, dword ptr [0xde1f54]
        R.push(0x1); // 6e8452: push 1
        R.push((R.eax >>> 0)); // 6e8454: push eax
        R.push((R.edx >>> 0)); // 6e8455: push edx
        R.call(0x8c7560, { n: 3, thisEcx: true, calleeClean: true }); // 6e8456: call 0x8c7560
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e845b: test eax, eax
        if (R.zf) { pc = 0x6e849c; continue; } // 6e845d: je 0x6e849c
        pc = 0x6e845f; continue;
      case 0x6e845f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e845f: xor eax, eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6e8461: xor ecx, ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e8463: mov ax, word ptr [edi + 4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e8467: mov cx, word ptr [edi + 6]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e846b: add ecx, eax
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6e846d: test ecx, ecx
        if (R.zf) { pc = 0x6e8484; continue; } // 6e846f: je 0x6e8484
        pc = 0x6e8471; continue;
      case 0x6e8471:
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6e8471: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6e8474: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6e8477: shl eax, 2
        R.edx = R.eax < 0 ? -1 : 0; // 6e847a: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6e847b: idiv ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6e847d: mov bl, al
        R.sub(((R.ebx >>> 0) & 0xff), 0x46, 8); // 6e847f: cmp bl, 0x46
        if (!R.cL) { pc = 0x6e849c; continue; } // 6e8482: jge 0x6e849c
        pc = 0x6e8484; continue;
      case 0x6e8484:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e8484: movsx eax, bl
        R.edx = R.eax < 0 ? -1 : 0; // 6e8487: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e8488: sub eax, edx
        R.ebp = ((R.eax >>> 0)) | 0; // 6e848a: mov ebp, eax
        R.ebp = (R.sar((R.ebp >>> 0), 0x1, 32)) | 0; // 6e848c: sar ebp, 1
        R.ebp = (R.sub((R.ebp >>> 0), 0x4b, 32)) | 0; // 6e848e: sub ebp, 0x4b
        pc = 0x6e849c; continue; // 6e8491: jmp 0x6e849c
      case 0x6e8493:
        R.ebp = (0x19) | 0; // 6e8493: mov ebp, 0x19
        pc = 0x6e849c; continue; // 6e8498: jmp 0x6e849c
      case 0x6e849a:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6e849a: xor ebp, ebp
        pc = 0x6e849c; continue;
      case 0x6e849c:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e849c: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 6e84a0: add eax, ebp
        R.ebp = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6e84a2: mov ebp, dword ptr [esp + 0x64]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6e84a6: mov dword ptr [esp + 0x14], eax
        pc = 0x6e84aa; continue;
      case 0x6e84aa:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6e84aa: mov eax, dword ptr [esp + 0x44]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e84ae: test eax, eax
        if (!R.zf) { pc = 0x6e8548; continue; } // 6e84b0: jne 0x6e8548
        pc = 0x6e84b6; continue;
      case 0x6e84b6:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6e84b6: mov edx, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6e84b9: mov ecx, dword ptr [0xb63d28]
        R.push((R.edx >>> 0)); // 6e84bf: push edx
        R.call(0x62c3d0, { n: 1, thisEcx: false, calleeClean: true }); // 6e84c0: call 0x62c3d0
        R.sub(((R.eax >>> 0) & 0xffff), 0xfc18, 16); // 6e84c5: cmp ax, 0xfc18
        if (!R.cL) { pc = 0x6e84fe; continue; } // 6e84c9: jge 0x6e84fe
        pc = 0x6e84cb; continue;
      case 0x6e84cb:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6e84cb: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6e84ce: mov ecx, dword ptr [0xb63d28]
        R.push((R.eax >>> 0)); // 6e84d4: push eax
        R.call(0x62c3d0, { n: 1, thisEcx: false, calleeClean: true }); // 6e84d5: call 0x62c3d0
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6e84da: movsx ecx, ax
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.ecx >>> 0)); // 6e84dd: mov dword ptr [esp + 0x64], ecx
        R.fpush(R.m.s32(((R.esp + 0x64) | 0) >>> 0)); // 6e84e1: fild dword ptr [esp + 0x64]
        R.st[0] = R.st[0] * 0.0125; // 6e84e5: fmul qword ptr [0x96a740]
        R.st[0] = R.st[0] + 12.5; // 6e84eb: fadd qword ptr [0x96afc8]
        R.ftol(); // 6e84f1: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e84f6: mov ecx, dword ptr [esp + 0x14]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e84fa: sub ecx, eax
        pc = 0x6e8544; continue; // 6e84fc: jmp 0x6e8544
      case 0x6e84fe:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6e84fe: mov edx, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6e8501: mov ecx, dword ptr [0xb63d28]
        R.push((R.edx >>> 0)); // 6e8507: push edx
        R.call(0x62c3d0, { n: 1, thisEcx: false, calleeClean: true }); // 6e8508: call 0x62c3d0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1f4, 16); // 6e850d: cmp ax, 0x1f4
        if (R.cLE) { pc = 0x6e8548; continue; } // 6e8511: jle 0x6e8548
        pc = 0x6e8513; continue;
      case 0x6e8513:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6e8513: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6e8516: mov ecx, dword ptr [0xb63d28]
        R.push((R.eax >>> 0)); // 6e851c: push eax
        R.call(0x62c3d0, { n: 1, thisEcx: false, calleeClean: true }); // 6e851d: call 0x62c3d0
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6e8522: movsx ecx, ax
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.ecx >>> 0)); // 6e8525: mov dword ptr [esp + 0x64], ecx
        R.fpush(R.m.s32(((R.esp + 0x64) | 0) >>> 0)); // 6e8529: fild dword ptr [esp + 0x64]
        R.st[0] = R.st[0] * 0.05; // 6e852d: fmul qword ptr [0x967888]
        R.st[0] = 25.0 - R.st[0]; // 6e8533: fsubr qword ptr [0x968890]
        R.ftol(); // 6e8539: call 0x945640
        pc = 0x6e853e; continue;
      case 0x6e853e:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e853e: mov ecx, dword ptr [esp + 0x14]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e8542: add ecx, eax
        pc = 0x6e8544; continue;
      case 0x6e8544:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6e8544: mov dword ptr [esp + 0x14], ecx
        pc = 0x6e8548; continue;
      case 0x6e8548:
        R.logic(R.m.u32(((R.esp + 0x6c) | 0) >>> 0) & 0x100000, 32); // 6e8548: test dword ptr [esp + 0x6c], 0x100000
        if (R.zf) { pc = 0x6e856c; continue; } // 6e8550: je 0x6e856c
        pc = 0x6e8552; continue;
      case 0x6e8552:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e8552: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8554: mov al, byte ptr [ebp + 0x22]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6e8557: lea eax, [eax + eax*4]
        R.sub((R.eax >>> 0), 0x32, 32); // 6e855a: cmp eax, 0x32
        if (R.cL) { pc = 0x6e8564; continue; } // 6e855d: jl 0x6e8564
        pc = 0x6e855f; continue;
      case 0x6e855f:
        R.eax = (0x32) | 0; // 6e855f: mov eax, 0x32
        pc = 0x6e8564; continue;
      case 0x6e8564:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e8564: mov ecx, dword ptr [esp + 0x14]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e8568: sub ecx, eax
        pc = 0x6e85c1; continue; // 6e856a: jmp 0x6e85c1
      case 0x6e856c:
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 6e856c: mov eax, dword ptr [esp + 0x58]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e8570: test eax, eax
        if (R.zf) { pc = 0x6e85c5; continue; } // 6e8572: je 0x6e85c5
        pc = 0x6e8574; continue;
      case 0x6e8574:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6e8574: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6e8577: mov eax, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6e857c: cmp edx, eax
        if (!R.cL) { pc = 0x6e85c5; continue; } // 6e857e: jge 0x6e85c5
        pc = 0x6e8580; continue;
      case 0x6e8580:
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 6e8580: mov eax, dword ptr [ebp + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e8583: test eax, eax
        if (!R.zf) { pc = 0x6e859a; continue; } // 6e8585: jne 0x6e859a
        pc = 0x6e8587; continue;
      case 0x6e8587:
        R.sub(R.m.u16(((R.esi + 0x9) | 0) >>> 0), 0x1388, 16); // 6e8587: cmp word ptr [esi + 9], 0x1388
        if (!R.cL) { pc = 0x6e8596; continue; } // 6e858d: jge 0x6e8596
        pc = 0x6e858f; continue;
      case 0x6e858f:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.sub(R.m.u32(((R.esp + 0x14) | 0) >>> 0), 0x1e, 32)); // 6e858f: sub dword ptr [esp + 0x14], 0x1e
        pc = 0x6e85c5; continue; // 6e8594: jmp 0x6e85c5
      case 0x6e8596:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e8596: test eax, eax
        if (R.zf) { pc = 0x6e85c5; continue; } // 6e8598: je 0x6e85c5
        pc = 0x6e859a; continue;
      case 0x6e859a:
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 6e859a: mov eax, dword ptr [eax + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e859d: test eax, eax
        if (R.zf) { pc = 0x6e85c5; continue; } // 6e859f: je 0x6e85c5
        pc = 0x6e85a1; continue;
      case 0x6e85a1:
        R.eax = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e85a1: movsx eax, word ptr [eax + 0x69]
        R.eax = (R.sub((R.eax >>> 0), 0x10, 32)) | 0; // 6e85a5: sub eax, 0x10
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 6e85a8: mov dword ptr [esp + 0x64], eax
        R.fpush(R.m.s32(((R.esp + 0x64) | 0) >>> 0)); // 6e85ac: fild dword ptr [esp + 0x64]
        R.st[0] = R.st[0] * 5.0; // 6e85b0: fmul qword ptr [0x9688a0]
        R.ftol(); // 6e85b6: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e85bb: mov ecx, dword ptr [esp + 0x14]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e85bf: add ecx, eax
        pc = 0x6e85c1; continue;
      case 0x6e85c1:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6e85c1: mov dword ptr [esp + 0x14], ecx
        pc = 0x6e85c5; continue;
      case 0x6e85c5:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6e85c5: mov ecx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6e85cb: mov eax, dword ptr [ebp]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6e85ce: cmp eax, ecx
        if (R.cL) { pc = 0x6e85d7; continue; } // 6e85d0: jl 0x6e85d7
        pc = 0x6e85d2; continue;
      case 0x6e85d2:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.sub(R.m.u32(((R.esp + 0x14) | 0) >>> 0), 0x1e, 32)); // 6e85d2: sub dword ptr [esp + 0x14], 0x1e
        pc = 0x6e85d7; continue;
      case 0x6e85d7:
        R.edx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 6e85d7: mov edx, dword ptr [esp + 0x70]
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 6e85db: mov eax, dword ptr [ebp + 0x39]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6e85de: cmp eax, edx
        if (!R.zf) { pc = 0x6e8619; continue; } // 6e85e0: jne 0x6e8619
        pc = 0x6e85e2; continue;
      case 0x6e85e2:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e85e2: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 6e85e6: add eax, 5
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 6e85e9: mov dword ptr [esp + 0x70], eax
        R.fpush(R.m.s32(((R.esp + 0x70) | 0) >>> 0)); // 6e85ed: fild dword ptr [esp + 0x70]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e85f1: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.05; // 6e85f5: fmul qword ptr [0x9689b8]
        R.m.wf64(((R.esp + 0x58) | 0) >>> 0, R.st[0]); R.fpop(); // 6e85fb: fstp qword ptr [esp + 0x58]
        R.fcom(R.st[0], R.f64(((R.esp + 0x58) | 0))); // 6e85ff: fcom qword ptr [esp + 0x58]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e8603: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e8605: test ah, 0x41
        if (R.zf) { pc = 0x6e8610; continue; } // 6e8608: je 0x6e8610
        pc = 0x6e860a; continue;
      case 0x6e860a:
        R.fpop(); // 6e860a: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x58) | 0))); // 6e860c: fld qword ptr [esp + 0x58]
        pc = 0x6e8610; continue;
      case 0x6e8610:
        R.ftol(); // 6e8610: call 0x945640
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6e8615: mov dword ptr [esp + 0x14], eax
        pc = 0x6e8619; continue;
      case 0x6e8619:
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 6e8619: mov eax, dword ptr [esp + 0x6c]
        R.sub((R.eax >>> 0), 0x800, 32); // 6e861d: cmp eax, 0x800
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6e8622: mov eax, dword ptr [esp + 0x20]
        if (R.zf) { pc = 0x6e6875; continue; } // 6e8626: je 0x6e6875
        pc = 0x6e862c; continue;
      case 0x6e862c:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e862c: test eax, eax
        if (!R.cL) { pc = 0x6e8648; continue; } // 6e862e: jge 0x6e8648
        pc = 0x6e8630; continue;
      case 0x6e8630:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e8630: mov edx, dword ptr [esp + 0x14]
        R.ecx = (0x1f4) | 0; // 6e8634: mov ecx, 0x1f4
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6e8639: sub ecx, edx
        R.edi = (R.pop()) | 0; // 6e863b: pop edi
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6e863c: imul ecx, eax
        R.esi = (R.pop()) | 0; // 6e863f: pop esi
        R.ebp = (R.pop()) | 0; // 6e8640: pop ebp
        R.eax = ((R.ecx >>> 0)) | 0; // 6e8641: mov eax, ecx
        R.ebx = (R.pop()) | 0; // 6e8643: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x50, 32)) | 0; // 6e8644: add esp, 0x50
        return R.ret(0); // 6e8647: ret 
      case 0x6e8648:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e8648: mov ecx, dword ptr [esp + 0x14]
        R.sub((R.ecx >>> 0), 0x1, 32); // 6e864c: cmp ecx, 1
        if (!R.cL) { pc = 0x6e865d; continue; } // 6e864f: jge 0x6e865d
        pc = 0x6e8651; continue;
      case 0x6e8651:
        R.edi = (R.pop()) | 0; // 6e8651: pop edi
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e8652: add ecx, eax
        R.esi = (R.pop()) | 0; // 6e8654: pop esi
        R.ebp = (R.pop()) | 0; // 6e8655: pop ebp
        R.eax = ((R.ecx >>> 0)) | 0; // 6e8656: mov eax, ecx
        R.ebx = (R.pop()) | 0; // 6e8658: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x50, 32)) | 0; // 6e8659: add esp, 0x50
        return R.ret(0); // 6e865c: ret 
      case 0x6e865d:
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6e865d: imul eax, ecx
        R.edi = (R.pop()) | 0; // 6e8660: pop edi
        R.esi = (R.pop()) | 0; // 6e8661: pop esi
        R.ebp = (R.pop()) | 0; // 6e8662: pop ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 6e8663: mov ecx, eax
        R.ebx = (R.pop()) | 0; // 6e8665: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x50, 32)) | 0; // 6e8666: add esp, 0x50
        return R.ret(0); // 6e8669: ret 
      default: throw new Error(`f_6e6340: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
