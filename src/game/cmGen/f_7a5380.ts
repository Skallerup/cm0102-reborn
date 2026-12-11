// 0x7a5380 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 5a8f60=0, 5cc7d0=0, 5e8290=9, 66f4e0=0, 7a58f0=0t, 7a81a0=3tc, 7acfc0=0t, 7adcd0=1tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a5380(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a5380;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a5380:
        R.esp = (R.sub((R.esp >>> 0), 0x4e0, 32)) | 0; // 7a5380: sub esp, 0x4e0
        R.push((R.ebx >>> 0)); // 7a5386: push ebx
        R.push((R.ebp >>> 0)); // 7a5387: push ebp
        R.push((R.esi >>> 0)); // 7a5388: push esi
        R.push((R.edi >>> 0)); // 7a5389: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 7a538a: mov edi, ecx
        pc = 0x7a538c; continue;
      case 0x7a538c:
        R.eax = (((R.esp + 0x210) | 0)) | 0; // 7a538c: lea eax, [esp + 0x210]
        R.push((R.eax >>> 0)); // 7a5393: push eax
        R.push(0xc8); // 7a5394: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 7a5399: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a539f: test eax, eax
        if (R.zf) { pc = 0x7a5439; continue; } // 7a53a1: je 0x7a5439
        pc = 0x7a53a7; continue;
      case 0x7a53a7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x210) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a53a7: mov al, byte ptr [esp + 0x210]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7a53ae: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7a53b0: test al, al
        if (R.zf) { pc = 0x7a5439; continue; } // 7a53b2: je 0x7a5439
        pc = 0x7a53b8; continue;
      case 0x7a53b8:
        R.esi = (((R.esp + 0x210) | 0)) | 0; // 7a53b8: lea esi, [esp + 0x210]
        pc = 0x7a53bf; continue;
      case 0x7a53bf:
        R.push((R.esi >>> 0)); // 7a53bf: push esi
        R.api('kernel32.dll!GetDriveTypeA'); // 7a53c0: call dword ptr [0x967100]
        R.sub((R.eax >>> 0), 0x5, 32); // 7a53c6: cmp eax, 5
        if (!R.zf) { pc = 0x7a5421; continue; } // 7a53c9: jne 0x7a5421
        pc = 0x7a53cb; continue;
      case 0x7a53cb:
        R.push(0x65); // 7a53cb: push 0x65
        R.push(0x78); // 7a53cd: push 0x78
        R.push(0x65); // 7a53cf: push 0x65
        R.push(0x2e); // 7a53d1: push 0x2e
        R.push(0x32); // 7a53d3: push 0x32
        R.push(0x30); // 7a53d5: push 0x30
        R.push(0x31); // 7a53d7: push 0x31
        R.push(0x30); // 7a53d9: push 0x30
        R.push(0x6d); // 7a53db: push 0x6d
        R.push(0x63); // 7a53dd: push 0x63
        R.push((R.esi >>> 0)); // 7a53df: push esi
        R.ecx = (((R.esp + 0x304) | 0)) | 0; // 7a53e0: lea ecx, [esp + 0x304]
        R.push(0x987e00); // 7a53e7: push 0x987e00
        R.push((R.ecx >>> 0)); // 7a53ec: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7a53ed: call 0x944c9f
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7a53f2: xor ebp, ebp
        R.edx = (((R.esp + 0x410) | 0)) | 0; // 7a53f4: lea edx, [esp + 0x410]
        R.push((R.ebp >>> 0)); // 7a53fb: push ebp
        R.eax = (((R.esp + 0x310) | 0)) | 0; // 7a53fc: lea eax, [esp + 0x310]
        R.push((R.edx >>> 0)); // 7a5403: push edx
        R.push((R.eax >>> 0)); // 7a5404: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 7a5405: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 7a540a: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a540d: test eax, eax
        if (R.zf) { pc = 0x7a5479; continue; } // 7a540f: je 0x7a5479
        pc = 0x7a5411; continue;
      case 0x7a5411:
        R.ecx = (((R.esp + 0x3dc) | 0)) | 0; // 7a5411: lea ecx, [esp + 0x3dc]
        R.push((R.ecx >>> 0)); // 7a5418: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 7a5419: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a541e: add esp, 4
        pc = 0x7a5421; continue;
      case 0x7a5421:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 7a5421: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7a5424: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x210) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a5427: mov al, byte ptr [esp + edx + 0x210]
        R.esi = (((R.esp + R.edx + 0x210) | 0)) | 0; // 7a542e: lea esi, [esp + edx + 0x210]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7a5435: test al, al
        if (!R.zf) { pc = 0x7a53bf; continue; } // 7a5437: jne 0x7a53bf
        pc = 0x7a5439; continue;
      case 0x7a5439:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7a5439: lea eax, [esp + 0x10]
        R.push(0x987df4); // 7a543d: push 0x987df4
        R.push((R.eax >>> 0)); // 7a5442: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7a5443: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7a5448: add esp, 8
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7a544b: lea ecx, [esp + 0x110]
        R.push(0x987dc4); // 7a5452: push 0x987dc4
        R.push((R.ecx >>> 0)); // 7a5457: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 7a5458: call 0x66f4e0
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 7a545d: lea edx, [esp + 0x118]
        R.push(0x1); // 7a5464: push 1
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 7a5466: lea eax, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 7a546a: push edx
        R.push((R.eax >>> 0)); // 7a546b: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 7a546c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a5471: add esp, 0x14
        pc = 0x7a538c; continue; // 7a5474: jmp 0x7a538c
      case 0x7a5479:
        R.push(0x1964); // 7a5479: push 0x1964
        R.call(0x944e46, { n: 0, thisEcx: false, calleeClean: false }); // 7a547e: call 0x944e46
        R.esi = (0xfa) | 0; // 7a5483: mov esi, 0xfa
        R.push(0xbb8); // 7a5488: push 0xbb8
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 7a548d: mov dword ptr [edi + 4], eax
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 7a5490: mov dword ptr [edi + 0xc], esi
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.ebp >>> 0)); // 7a5493: mov dword ptr [edi + 8], ebp
        R.call(0x944e46, { n: 0, thisEcx: false, calleeClean: false }); // 7a5496: call 0x944e46
        R.push(0xfa0); // 7a549b: push 0xfa0
        R.m.w32(((R.edi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7a54a0: mov dword ptr [edi + 0x10], eax
        R.m.w32(((R.edi + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 7a54a3: mov dword ptr [edi + 0x18], esi
        R.m.w32(((R.edi + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 7a54a6: mov dword ptr [edi + 0x14], ebp
        R.call(0x944e46, { n: 0, thisEcx: false, calleeClean: false }); // 7a54a9: call 0x944e46
        R.push(0xfa0); // 7a54ae: push 0xfa0
        R.m.w32(((R.edi + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 7a54b3: mov dword ptr [edi + 0x1c], eax
        R.m.w32(((R.edi + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 7a54b6: mov dword ptr [edi + 0x24], esi
        R.m.w32(((R.edi + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 7a54b9: mov dword ptr [edi + 0x20], ebp
        R.call(0x944e46, { n: 4, thisEcx: false, calleeClean: false }); // 7a54bc: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7a54c1: add esp, 0x10
        R.ecx = ((R.edi >>> 0)) | 0; // 7a54c4: mov ecx, edi
        R.m.w32(((R.edi + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 7a54c6: mov dword ptr [edi + 0x3c], eax
        R.m.w32(((R.edi + 0x44) | 0) >>> 0, (R.esi >>> 0)); // 7a54c9: mov dword ptr [edi + 0x44], esi
        R.m.w32(((R.edi + 0x40) | 0) >>> 0, (R.ebp >>> 0)); // 7a54cc: mov dword ptr [edi + 0x40], ebp
        R.call(0x7acfc0, { n: 0, thisEcx: true, calleeClean: false }); // 7a54cf: call 0x7acfc0
        R.eax = (R.m.u32(((R.esp + 0x4f4) | 0) >>> 0)) | 0; // 7a54d4: mov eax, dword ptr [esp + 0x4f4]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7a54db: cmp eax, ebp
        if (!R.zf) { pc = 0x7a5505; continue; } // 7a54dd: jne 0x7a5505
        pc = 0x7a54df; continue;
      case 0x7a54df:
        R.ecx = ((R.edi >>> 0)) | 0; // 7a54df: mov ecx, edi
        R.call(0x7a58f0, { n: 0, thisEcx: true, calleeClean: false }); // 7a54e1: call 0x7a58f0
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7a54e6: xor esi, esi
        pc = 0x7a54e8; continue;
      case 0x7a54e8:
        R.ecx = (R.m.u32(((0xae2368) | 0) >>> 0)) | 0; // 7a54e8: mov ecx, dword ptr [0xae2368]
        R.push(0xffffffff); // 7a54ee: push -1
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 7a54f0: sub ecx, esi
        R.push(0xffffffff); // 7a54f2: push -1
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7a54f4: dec ecx
        R.push((R.ecx >>> 0)); // 7a54f5: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 7a54f6: mov ecx, edi
        R.call(0x7a81a0, { n: 3, thisEcx: true, calleeClean: true }); // 7a54f8: call 0x7a81a0
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 7a54fd: inc esi
        R.sub((R.esi >>> 0), 0xa, 32); // 7a54fe: cmp esi, 0xa
        if (R.cL) { pc = 0x7a54e8; continue; } // 7a5501: jl 0x7a54e8
        pc = 0x7a5503; continue;
      case 0x7a5503:
        pc = 0x7a550d; continue; // 7a5503: jmp 0x7a550d
      case 0x7a5505:
        R.push((R.eax >>> 0)); // 7a5505: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7a5506: mov ecx, edi
        R.call(0x7adcd0, { n: 1, thisEcx: true, calleeClean: true }); // 7a5508: call 0x7adcd0
        pc = 0x7a550d; continue;
      case 0x7a550d:
        R.sub(R.m.u32(((R.edi + 0x4) | 0) >>> 0), (R.ebp >>> 0), 32); // 7a550d: cmp dword ptr [edi + 4], ebp
        if (!R.zf) { pc = 0x7a557c; continue; } // 7a5510: jne 0x7a557c
        pc = 0x7a5512; continue;
      case 0x7a5512:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7a5512: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7a5516: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 7a551d: push edx
        R.push((R.eax >>> 0)); // 7a551e: push eax
        R.push((R.ebp >>> 0)); // 7a551f: push ebp
        R.push((R.ebp >>> 0)); // 7a5520: push ebp
        R.push(0xa6bf9c); // 7a5521: push 0xa6bf9c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7a5526: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a552b: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7a552e: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 7a5532: lea edx, [esp + 0x110]
        R.push(0x7f); // 7a5539: push 0x7f
        R.push((R.ecx >>> 0)); // 7a553b: push ecx
        R.push((R.edx >>> 0)); // 7a553c: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7a553d: call 0x90d130
        R.push((R.eax >>> 0)); // 7a5542: push eax
        R.push(0x9870e8); // 7a5543: push 0x9870e8
        R.push(0xae24d0); // 7a5548: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7a554d: call 0x944c9f
        R.push((R.ebp >>> 0)); // 7a5552: push ebp
        R.push(0xae24d0); // 7a5553: push 0xae24d0
        R.push(0x9870e0); // 7a5558: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7a555d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7a5562: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 7a5565: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7a556b: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7a5570: call 0x5a8f60
        R.push(0xffffffff); // 7a5575: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 7a5577: call 0x945934
        pc = 0x7a557c; continue;
      case 0x7a557c:
        R.sub(R.m.u32(((R.edi + 0x10) | 0) >>> 0), (R.ebp >>> 0), 32); // 7a557c: cmp dword ptr [edi + 0x10], ebp
        if (!R.zf) { pc = 0x7a55ee; continue; } // 7a557f: jne 0x7a55ee
        pc = 0x7a5581; continue;
      case 0x7a5581:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7a5581: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7a5585: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 7a558c: push eax
        R.push((R.ecx >>> 0)); // 7a558d: push ecx
        R.push((R.ebp >>> 0)); // 7a558e: push ebp
        R.push((R.ebp >>> 0)); // 7a558f: push ebp
        R.push(0xa6bf9c); // 7a5590: push 0xa6bf9c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7a5595: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a559a: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7a559d: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7a55a1: lea eax, [esp + 0x110]
        R.push(0x83); // 7a55a8: push 0x83
        R.push((R.edx >>> 0)); // 7a55ad: push edx
        R.push((R.eax >>> 0)); // 7a55ae: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7a55af: call 0x90d130
        R.push((R.eax >>> 0)); // 7a55b4: push eax
        R.push(0x9870e8); // 7a55b5: push 0x9870e8
        R.push(0xae24d0); // 7a55ba: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7a55bf: call 0x944c9f
        R.push((R.ebp >>> 0)); // 7a55c4: push ebp
        R.push(0xae24d0); // 7a55c5: push 0xae24d0
        R.push(0x9870e0); // 7a55ca: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7a55cf: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7a55d4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 7a55d7: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7a55dd: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7a55e2: call 0x5a8f60
        R.push(0xffffffff); // 7a55e7: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 7a55e9: call 0x945934
        pc = 0x7a55ee; continue;
      case 0x7a55ee:
        R.sub(R.m.u32(((R.edi + 0x1c) | 0) >>> 0), (R.ebp >>> 0), 32); // 7a55ee: cmp dword ptr [edi + 0x1c], ebp
        if (!R.zf) { pc = 0x7a5660; continue; } // 7a55f1: jne 0x7a5660
        pc = 0x7a55f3; continue;
      case 0x7a55f3:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7a55f3: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 7a55f7: lea edx, [esp + 0x110]
        R.push((R.ecx >>> 0)); // 7a55fe: push ecx
        R.push((R.edx >>> 0)); // 7a55ff: push edx
        R.push((R.ebp >>> 0)); // 7a5600: push ebp
        R.push((R.ebp >>> 0)); // 7a5601: push ebp
        R.push(0xa6bf9c); // 7a5602: push 0xa6bf9c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7a5607: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a560c: add esp, 0x14
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7a560f: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7a5613: lea ecx, [esp + 0x110]
        R.push(0x87); // 7a561a: push 0x87
        R.push((R.eax >>> 0)); // 7a561f: push eax
        R.push((R.ecx >>> 0)); // 7a5620: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7a5621: call 0x90d130
        R.push((R.eax >>> 0)); // 7a5626: push eax
        R.push(0x9870e8); // 7a5627: push 0x9870e8
        R.push(0xae24d0); // 7a562c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7a5631: call 0x944c9f
        R.push((R.ebp >>> 0)); // 7a5636: push ebp
        R.push(0xae24d0); // 7a5637: push 0xae24d0
        R.push(0x9870e0); // 7a563c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7a5641: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7a5646: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 7a5649: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7a564f: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7a5654: call 0x5a8f60
        R.push(0xffffffff); // 7a5659: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 7a565b: call 0x945934
        pc = 0x7a5660; continue;
      case 0x7a5660:
        R.sub(R.m.u32(((R.edi + 0x3c) | 0) >>> 0), (R.ebp >>> 0), 32); // 7a5660: cmp dword ptr [edi + 0x3c], ebp
        if (!R.zf) { pc = 0x7a56d2; continue; } // 7a5663: jne 0x7a56d2
        pc = 0x7a5665; continue;
      case 0x7a5665:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7a5665: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7a5669: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 7a5670: push edx
        R.push((R.eax >>> 0)); // 7a5671: push eax
        R.push((R.ebp >>> 0)); // 7a5672: push ebp
        R.push((R.ebp >>> 0)); // 7a5673: push ebp
        R.push(0xa6bf9c); // 7a5674: push 0xa6bf9c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7a5679: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a567e: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7a5681: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 7a5685: lea edx, [esp + 0x110]
        R.push(0x8b); // 7a568c: push 0x8b
        R.push((R.ecx >>> 0)); // 7a5691: push ecx
        R.push((R.edx >>> 0)); // 7a5692: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7a5693: call 0x90d130
        R.push((R.eax >>> 0)); // 7a5698: push eax
        R.push(0x9870e8); // 7a5699: push 0x9870e8
        R.push(0xae24d0); // 7a569e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7a56a3: call 0x944c9f
        R.push((R.ebp >>> 0)); // 7a56a8: push ebp
        R.push(0xae24d0); // 7a56a9: push 0xae24d0
        R.push(0x9870e0); // 7a56ae: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7a56b3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7a56b8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 7a56bb: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7a56c1: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7a56c6: call 0x5a8f60
        R.push(0xffffffff); // 7a56cb: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 7a56cd: call 0x945934
        pc = 0x7a56d2; continue;
      case 0x7a56d2:
        R.eax = ((R.edi >>> 0)) | 0; // 7a56d2: mov eax, edi
        R.edi = (R.pop()) | 0; // 7a56d4: pop edi
        R.esi = (R.pop()) | 0; // 7a56d5: pop esi
        R.ebp = (R.pop()) | 0; // 7a56d6: pop ebp
        R.ebx = (R.pop()) | 0; // 7a56d7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x4e0, 32)) | 0; // 7a56d8: add esp, 0x4e0
        return R.ret(1); // 7a56de: ret 4
      default: throw new Error(`f_7a5380: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
