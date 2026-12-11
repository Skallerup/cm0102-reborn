// 0x5554a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 555860=1tc, 55d420=1tc, 58e280=2tc, 5e8290=9, 66f4e0=0, 68d020=0t, 90bde0=2, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5554a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5554a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5554a0:
        R.push(0xffffffff); // 5554a0: push -1
        R.push(0x957c8c); // 5554a2: push 0x957c8c
        R.eax = (0) | 0; // 5554a7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5554ad: push eax
        /* fs */ // 5554ae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x4e8, 32)) | 0; // 5554b5: sub esp, 0x4e8
        R.push((R.ebx >>> 0)); // 5554bb: push ebx
        R.push((R.ebp >>> 0)); // 5554bc: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 5554bd: mov ebp, ecx
        R.push((R.esi >>> 0)); // 5554bf: push esi
        R.push((R.edi >>> 0)); // 5554c0: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5554c1: mov dword ptr [esp + 0x10], ebp
        R.ecx = (((R.ebp + 0x1c) | 0)) | 0; // 5554c5: lea ecx, [ebp + 0x1c]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5554c8: call 0x68d020
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5554cd: xor edi, edi
        R.m.w32(((R.esp + 0x500) | 0) >>> 0, (R.edi >>> 0)); // 5554cf: mov dword ptr [esp + 0x500], edi
        pc = 0x5554d6; continue;
      case 0x5554d6:
        R.eax = (((R.esp + 0x218) | 0)) | 0; // 5554d6: lea eax, [esp + 0x218]
        R.push((R.eax >>> 0)); // 5554dd: push eax
        R.push(0xc8); // 5554de: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 5554e3: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5554e9: test eax, eax
        if (R.zf) { pc = 0x55557d; continue; } // 5554eb: je 0x55557d
        pc = 0x5554f1; continue;
      case 0x5554f1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x218) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5554f1: mov al, byte ptr [esp + 0x218]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5554f8: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5554fa: test al, al
        if (R.zf) { pc = 0x55557d; continue; } // 5554fc: je 0x55557d
        pc = 0x5554fe; continue;
      case 0x5554fe:
        R.esi = (((R.esp + 0x218) | 0)) | 0; // 5554fe: lea esi, [esp + 0x218]
        pc = 0x555505; continue;
      case 0x555505:
        R.push((R.esi >>> 0)); // 555505: push esi
        R.api('kernel32.dll!GetDriveTypeA'); // 555506: call dword ptr [0x967100]
        R.sub((R.eax >>> 0), 0x5, 32); // 55550c: cmp eax, 5
        if (!R.zf) { pc = 0x555565; continue; } // 55550f: jne 0x555565
        pc = 0x555511; continue;
      case 0x555511:
        R.push(0x65); // 555511: push 0x65
        R.push(0x78); // 555513: push 0x78
        R.push(0x65); // 555515: push 0x65
        R.push(0x2e); // 555517: push 0x2e
        R.push(0x32); // 555519: push 0x32
        R.push(0x30); // 55551b: push 0x30
        R.push(0x31); // 55551d: push 0x31
        R.push(0x30); // 55551f: push 0x30
        R.push(0x6d); // 555521: push 0x6d
        R.push(0x63); // 555523: push 0x63
        R.push((R.esi >>> 0)); // 555525: push esi
        R.ecx = (((R.esp + 0x30c) | 0)) | 0; // 555526: lea ecx, [esp + 0x30c]
        R.push(0x987e00); // 55552d: push 0x987e00
        R.push((R.ecx >>> 0)); // 555532: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 555533: call 0x944c9f
        R.edx = (((R.esp + 0x418) | 0)) | 0; // 555538: lea edx, [esp + 0x418]
        R.push((R.edi >>> 0)); // 55553f: push edi
        R.eax = (((R.esp + 0x318) | 0)) | 0; // 555540: lea eax, [esp + 0x318]
        R.push((R.edx >>> 0)); // 555547: push edx
        R.push((R.eax >>> 0)); // 555548: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 555549: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 55554e: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 555551: test eax, eax
        if (R.zf) { pc = 0x5555bd; continue; } // 555553: je 0x5555bd
        pc = 0x555555; continue;
      case 0x555555:
        R.ecx = (((R.esp + 0x3e4) | 0)) | 0; // 555555: lea ecx, [esp + 0x3e4]
        R.push((R.ecx >>> 0)); // 55555c: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 55555d: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 555562: add esp, 4
        pc = 0x555565; continue;
      case 0x555565:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 555565: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 555568: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x218) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55556b: mov al, byte ptr [esp + edx + 0x218]
        R.esi = (((R.esp + R.edx + 0x218) | 0)) | 0; // 555572: lea esi, [esp + edx + 0x218]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 555579: test al, al
        if (!R.zf) { pc = 0x555505; continue; } // 55557b: jne 0x555505
        pc = 0x55557d; continue;
      case 0x55557d:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 55557d: lea eax, [esp + 0x118]
        R.push(0x987df4); // 555584: push 0x987df4
        R.push((R.eax >>> 0)); // 555589: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 55558a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 55558f: add esp, 8
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 555592: lea ecx, [esp + 0x18]
        R.push(0x987dc4); // 555596: push 0x987dc4
        R.push((R.ecx >>> 0)); // 55559b: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 55559c: call 0x66f4e0
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 5555a1: lea edx, [esp + 0x20]
        R.push(0x1); // 5555a5: push 1
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 5555a7: lea eax, [esp + 0x124]
        R.push((R.edx >>> 0)); // 5555ae: push edx
        R.push((R.eax >>> 0)); // 5555af: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 5555b0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5555b5: add esp, 0x14
        pc = 0x5554d6; continue; // 5555b8: jmp 0x5554d6
      case 0x5555bd:
        R.push(0x8); // 5555bd: push 8
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 5555bf: mov dword ptr [ebp + 4], edi
        R.m.w16(((R.ebp + 0x8) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5555c2: mov word ptr [ebp + 8], di
        R.m.w16(((R.ebp + 0xa) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5555c6: mov word ptr [ebp + 0xa], di
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 5555ca: mov dword ptr [ebp + 0xc], edi
        R.m.w16(((R.ebp + 0x10) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5555cd: mov word ptr [ebp + 0x10], di
        R.m.w16(((R.ebp + 0x12) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5555d1: mov word ptr [ebp + 0x12], di
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5555d5: call 0x944cf1
        R.esi = ((R.eax >>> 0)) | 0; // 5555da: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5555dc: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 5555df: mov dword ptr [esp + 0x14], esi
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5555e3: cmp esi, edi
        R.m.w8(((R.esp + 0x500) | 0) >>> 0, 0x1); // 5555e5: mov byte ptr [esp + 0x500], 1
        if (R.zf) { pc = 0x55560d; continue; } // 5555ed: je 0x55560d
        pc = 0x5555ef; continue;
      case 0x5555ef:
        R.push(0x14); // 5555ef: push 0x14
        R.push(0x9b8f48); // 5555f1: push 0x9b8f48
        R.push(0x987da0); // 5555f6: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 5555fb: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 555600: add esp, 8
        R.ecx = ((R.esi >>> 0)) | 0; // 555603: mov ecx, esi
        R.push((R.eax >>> 0)); // 555605: push eax
        R.call(0x58e280, { n: 2, thisEcx: true, calleeClean: true }); // 555606: call 0x58e280
        pc = 0x55560f; continue; // 55560b: jmp 0x55560f
      case 0x55560d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55560d: xor eax, eax
        pc = 0x55560f; continue;
      case 0x55560f:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 55560f: cmp eax, edi
        R.m.w8(((R.esp + 0x500) | 0) >>> 0, 0x0); // 555611: mov byte ptr [esp + 0x500], 0
        R.m.w32(((R.ebp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 555619: mov dword ptr [ebp + 0x18], eax
        if (!R.zf) { pc = 0x55567c; continue; } // 55561c: jne 0x55567c
        pc = 0x55561e; continue;
      case 0x55561e:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 55561e: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 555625: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 555629: push ecx
        R.push((R.edx >>> 0)); // 55562a: push edx
        R.push((R.edi >>> 0)); // 55562b: push edi
        R.push((R.edi >>> 0)); // 55562c: push edi
        R.push(0x9b8f18); // 55562d: push 0x9b8f18
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 555632: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 555637: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 55563a: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 555641: lea ecx, [esp + 0x18]
        R.push(0x7c); // 555645: push 0x7c
        R.push((R.eax >>> 0)); // 555647: push eax
        R.push((R.ecx >>> 0)); // 555648: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 555649: call 0x90d130
        R.push((R.eax >>> 0)); // 55564e: push eax
        R.push(0x9870e8); // 55564f: push 0x9870e8
        R.push(0xae24d0); // 555654: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 555659: call 0x944c9f
        R.push((R.edi >>> 0)); // 55565e: push edi
        R.push(0xae24d0); // 55565f: push 0xae24d0
        R.push(0x9870e0); // 555664: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 555669: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 55566e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 555671: mov dword ptr [0xb67a34], edi
        pc = 0x555767; continue; // 555677: jmp 0x555767
      case 0x55567c:
        R.eax = (R.m.u32(((R.esp + 0x508) | 0) >>> 0)) | 0; // 55567c: mov eax, dword ptr [esp + 0x508]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 555683: cmp eax, edi
        if (R.zf) { pc = 0x555697; continue; } // 555685: je 0x555697
        pc = 0x555687; continue;
      case 0x555687:
        R.push((R.eax >>> 0)); // 555687: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 555688: mov ecx, ebp
        R.call(0x555860, { n: 1, thisEcx: true, calleeClean: true }); // 55568a: call 0x555860
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55568f: test eax, eax
        if (!R.zf) { pc = 0x555767; continue; } // 555691: jne 0x555767
        pc = 0x555697; continue;
      case 0x555697:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 555697: mov eax, dword ptr [0xae2364]
        R.edx = (((R.eax * 8) | 0)) | 0; // 55569c: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5556a3: sub edx, eax
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 5556a5: lea eax, [eax + edx*4]
        R.push((R.eax >>> 0)); // 5556a8: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5556a9: call 0x944e46
        R.edi = ((R.eax >>> 0)) | 0; // 5556ae: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5556b0: add esp, 4
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5556b3: test edi, edi
        R.m.w32(((R.ebp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 5556b5: mov dword ptr [ebp + 0x14], edi
        if (!R.zf) { pc = 0x555718; continue; } // 5556b8: jne 0x555718
        pc = 0x5556ba; continue;
      case 0x5556ba:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 5556ba: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 5556c1: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 5556c5: push ecx
        R.push((R.edx >>> 0)); // 5556c6: push edx
        R.push((R.eax >>> 0)); // 5556c7: push eax
        R.push((R.eax >>> 0)); // 5556c8: push eax
        R.push(0x9b8f18); // 5556c9: push 0x9b8f18
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5556ce: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5556d3: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 5556d6: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5556dd: lea ecx, [esp + 0x18]
        R.push(0x1603); // 5556e1: push 0x1603
        R.push((R.eax >>> 0)); // 5556e6: push eax
        R.push((R.ecx >>> 0)); // 5556e7: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5556e8: call 0x90d130
        R.push((R.eax >>> 0)); // 5556ed: push eax
        R.push(0x9870e8); // 5556ee: push 0x9870e8
        R.push(0xae24d0); // 5556f3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5556f8: call 0x944c9f
        R.push((R.edi >>> 0)); // 5556fd: push edi
        R.push(0xae24d0); // 5556fe: push 0xae24d0
        R.push(0x9870e0); // 555703: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 555708: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 55570d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 555710: mov dword ptr [0xb67a34], edi
        pc = 0x55575e; continue; // 555716: jmp 0x55575e
      case 0x555718:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 555718: mov eax, dword ptr [0xae2364]
        R.edx = (((R.eax * 8) | 0)) | 0; // 55571d: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 555724: sub edx, eax
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 555726: lea ecx, [eax + edx*4]
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 555729: or eax, 0xffffffff
        R.edx = ((R.ecx >>> 0)) | 0; // 55572c: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 55572e: shr ecx, 2
        R.str('rep stosd'); // 555731: rep stosd dword ptr es:[edi], eax
        R.ecx = ((R.edx >>> 0)) | 0; // 555733: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 555735: and ecx, 3
        R.str('rep stosb'); // 555738: rep stosb byte ptr es:[edi], al
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 55573a: mov ecx, dword ptr [0xae2364]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 555740: xor eax, eax
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 555742: test ecx, ecx
        if (R.cLE) { pc = 0x55575e; continue; } // 555744: jle 0x55575e
        pc = 0x555746; continue;
      case 0x555746:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 555746: xor ecx, ecx
        pc = 0x555748; continue;
      case 0x555748:
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 555748: mov edx, dword ptr [ebp + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 55574b: inc eax
        R.m.w8(((R.ecx + R.edx + 0x1c) | 0) >>> 0, 0x0); // 55574c: mov byte ptr [ecx + edx + 0x1c], 0
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 555751: mov edx, dword ptr [0xae2364]
        R.ecx = (R.add((R.ecx >>> 0), 0x1d, 32)) | 0; // 555757: add ecx, 0x1d
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 55575a: cmp eax, edx
        if (R.cL) { pc = 0x555748; continue; } // 55575c: jl 0x555748
        pc = 0x55575e; continue;
      case 0x55575e:
        R.push(0x0); // 55575e: push 0
        R.ecx = ((R.ebp >>> 0)) | 0; // 555760: mov ecx, ebp
        R.call(0x55d420, { n: 1, thisEcx: true, calleeClean: true }); // 555762: call 0x55d420
        pc = 0x555767; continue;
      case 0x555767:
        R.ecx = (R.m.u32(((R.esp + 0x4f8) | 0) >>> 0)) | 0; // 555767: mov ecx, dword ptr [esp + 0x4f8]
        R.edi = (R.pop()) | 0; // 55576e: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 55576f: mov eax, ebp
        R.esi = (R.pop()) | 0; // 555771: pop esi
        R.ebp = (R.pop()) | 0; // 555772: pop ebp
        R.ebx = (R.pop()) | 0; // 555773: pop ebx
        /* fs */ // 555774: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x4f4, 32)) | 0; // 55577b: add esp, 0x4f4
        return R.ret(1); // 555781: ret 4
      default: throw new Error(`f_5554a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
