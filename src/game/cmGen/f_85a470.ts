// 0x85a470 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 541f90=0, 600a50=5, 85a760=2c, 85a850=3c, 945333=7
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85a470(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85a470;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x85a470:
        R.esp = (R.sub((R.esp >>> 0), 0x108, 32)) | 0; // 85a470: sub esp, 0x108
        R.eax = (R.m.u32(((R.esp + 0x110) | 0) >>> 0)) | 0; // 85a476: mov eax, dword ptr [esp + 0x110]
        R.push((R.ebx >>> 0)); // 85a47d: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 85a47e: mov ebx, ecx
        R.push((R.ebp >>> 0)); // 85a480: push ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85a481: test eax, eax
        R.push((R.esi >>> 0)); // 85a483: push esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 85a484: mov dword ptr [esp + 0x14], ebx
        if (R.zf) { pc = 0x85a750; continue; } // 85a488: je 0x85a750
        pc = 0x85a48e; continue;
      case 0x85a48e:
        R.push((R.edi >>> 0)); // 85a48e: push edi
        R.ecx = (0xc) | 0; // 85a48f: mov ecx, 0xc
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 85a494: xor eax, eax
        R.edi = (((R.esp + 0x1c) | 0)) | 0; // 85a496: lea edi, [esp + 0x1c]
        R.str('rep stosd'); // 85a49a: rep stosd dword ptr es:[edi], eax
        R.ebp = (R.m.u32(((R.esp + 0x11c) | 0) >>> 0)) | 0; // 85a49c: mov ebp, dword ptr [esp + 0x11c]
        R.push(0x0); // 85a4a3: push 0
        R.str('stosw'); // 85a4a5: stosw word ptr es:[edi], ax
        R.eax = (((R.esp + 0x54) | 0)) | 0; // 85a4a7: lea eax, [esp + 0x54]
        R.push((R.eax >>> 0)); // 85a4ab: push eax
        R.push((R.ebp >>> 0)); // 85a4ac: push ebp
        R.call(0x541f90, { n: 0, thisEcx: false, calleeClean: false }); // 85a4ad: call 0x541f90
        R.push(0x540130); // 85a4b2: push 0x540130
        R.push(0x4); // 85a4b7: push 4
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 85a4b9: lea ecx, [esp + 0x64]
        R.push(0x32); // 85a4bd: push 0x32
        R.push((R.ecx >>> 0)); // 85a4bf: push ecx
        R.call(0x945333, { n: 7, thisEcx: false, calleeClean: false }); // 85a4c0: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 85a4c5: add esp, 0x1c
        R.esi = (((R.esp + 0x50) | 0)) | 0; // 85a4c8: lea esi, [esp + 0x50]
        R.edi = (0x32) | 0; // 85a4cc: mov edi, 0x32
        pc = 0x85a4d1; continue;
      case 0x85a4d1:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 85a4d1: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85a4d3: test eax, eax
        if (R.zf) { pc = 0x85a511; continue; } // 85a4d5: je 0x85a511
        pc = 0x85a4d7; continue;
      case 0x85a4d7:
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 85a4d7: mov ecx, dword ptr [eax + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 85a4da: test ecx, ecx
        if (R.zf) { pc = 0x85a50b; continue; } // 85a4dc: je 0x85a50b
        pc = 0x85a4de; continue;
      case 0x85a4de:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 85a4de: mov edx, dword ptr [0xae2364]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edx >>> 0), 32); // 85a4e4: cmp dword ptr [eax], edx
        if (!R.cL) { pc = 0x85a507; continue; } // 85a4e6: jge 0x85a507
        pc = 0x85a4e8; continue;
      case 0x85a4e8:
        R.push((R.ebp >>> 0)); // 85a4e8: push ebp
        R.push((R.eax >>> 0)); // 85a4e9: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 85a4ea: mov ecx, ebx
        R.call(0x85a760, { n: 2, thisEcx: false, calleeClean: true }); // 85a4ec: call 0x85a760
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85a4f1: movsx eax, al
        R.edx = R.eax < 0 ? -1 : 0; // 85a4f4: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 85a4f5: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 85a4f7: sub eax, edx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 85a4f9: test al, al
        if (R.zf) { pc = 0x85a511; continue; } // 85a4fb: je 0x85a511
        pc = 0x85a4fd; continue;
      case 0x85a4fd:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85a4fd: movsx eax, al
        R.m.w8(((R.esp + R.eax + 0x1b) | 0) >>> 0, 0x1); // 85a500: mov byte ptr [esp + eax + 0x1b], 1
        pc = 0x85a511; continue; // 85a505: jmp 0x85a511
      case 0x85a507:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 85a507: test ecx, ecx
        if (!R.zf) { pc = 0x85a511; continue; } // 85a509: jne 0x85a511
        pc = 0x85a50b; continue;
      case 0x85a50b:
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 85a50b: mov dword ptr [esi], 0
        pc = 0x85a511; continue;
      case 0x85a511:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 85a511: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 85a514: dec edi
        if (!R.zf) { pc = 0x85a4d1; continue; } // 85a515: jne 0x85a4d1
        pc = 0x85a517; continue;
      case 0x85a517:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 85a517: or ecx, 0xffffffff
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85a51a: xor al, al
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 85a51c: mov dword ptr [esp + 0x10], ecx
        R.edi = (R.pop()) | 0; // 85a520: pop edi
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 85a521: mov byte ptr [esp + 0x10], cl
        pc = 0x85a525; continue;
      case 0x85a525:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 85a525: test al, al
        if (!R.zf) { pc = 0x85a750; continue; } // 85a527: jne 0x85a750
        pc = 0x85a52d; continue;
      case 0x85a52d:
        R.esi = (R.m.u32(((R.esp + 0x11c) | 0) >>> 0)) | 0; // 85a52d: mov esi, dword ptr [esp + 0x11c]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 85a534: mov edx, dword ptr [0xae2364]
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), (R.edx >>> 0), 32); // 85a53a: cmp dword ptr [esi], edx
        if (!R.cL) { pc = 0x85a745; continue; } // 85a53c: jge 0x85a745
        pc = 0x85a542; continue;
      case 0x85a542:
        R.push((R.ebp >>> 0)); // 85a542: push ebp
        R.push((R.esi >>> 0)); // 85a543: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 85a544: mov ecx, ebx
        R.call(0x85a760, { n: 2, thisEcx: false, calleeClean: true }); // 85a546: call 0x85a760
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 85a54b: test al, al
        if (!R.zf) { pc = 0x85a745; continue; } // 85a54d: jne 0x85a745
        pc = 0x85a553; continue;
      case 0x85a553:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 85a553: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.eax + 0xf) | 0) >>> 0), 0xf, 8); // 85a556: cmp byte ptr [eax + 0xf], 0xf
        if (R.cL) { pc = 0x85a56b; continue; } // 85a55a: jl 0x85a56b
        pc = 0x85a55c; continue;
      case 0x85a55c:
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, 0x0); // 85a55c: mov byte ptr [esp + 0xc], 0
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, 0xff); // 85a561: mov byte ptr [esp + 0xd], 0xff
        pc = 0x85a5f3; continue; // 85a566: jmp 0x85a5f3
      case 0x85a56b:
        R.sub(R.m.u8(((R.eax + 0x11) | 0) >>> 0), 0xf, 8); // 85a56b: cmp byte ptr [eax + 0x11], 0xf
        if (!R.cL) { pc = 0x85a5bb; continue; } // 85a56f: jge 0x85a5bb
        pc = 0x85a571; continue;
      case 0x85a571:
        R.sub(R.m.u8(((R.eax + 0x10) | 0) >>> 0), 0xf, 8); // 85a571: cmp byte ptr [eax + 0x10], 0xf
        if (!R.cL) { pc = 0x85a5bb; continue; } // 85a575: jge 0x85a5bb
        pc = 0x85a577; continue;
      case 0x85a577:
        R.sub(R.m.u8(((R.eax + 0x13) | 0) >>> 0), 0xf, 8); // 85a577: cmp byte ptr [eax + 0x13], 0xf
        if (!R.cL) { pc = 0x85a5aa; continue; } // 85a57b: jge 0x85a5aa
        pc = 0x85a57d; continue;
      case 0x85a57d:
        R.sub(R.m.u8(((R.eax + 0x12) | 0) >>> 0), 0xf, 8); // 85a57d: cmp byte ptr [eax + 0x12], 0xf
        if (!R.cL) { pc = 0x85a5aa; continue; } // 85a581: jge 0x85a5aa
        pc = 0x85a583; continue;
      case 0x85a583:
        R.sub(R.m.u8(((R.eax + 0x14) | 0) >>> 0), 0xf, 8); // 85a583: cmp byte ptr [eax + 0x14], 0xf
        if (!R.cL) { pc = 0x85a5aa; continue; } // 85a587: jge 0x85a5aa
        pc = 0x85a589; continue;
      case 0x85a589:
        R.sub(R.m.u8(((R.eax + 0x15) | 0) >>> 0), 0xf, 8); // 85a589: cmp byte ptr [eax + 0x15], 0xf
        if (R.cL) { pc = 0x85a5f3; continue; } // 85a58d: jl 0x85a5f3
        pc = 0x85a58f; continue;
      case 0x85a58f:
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, 0x7); // 85a58f: mov byte ptr [esp + 0xc], 7
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, 0x8); // 85a594: mov byte ptr [esp + 0xd], 8
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, 0x9); // 85a599: mov byte ptr [esp + 0xe], 9
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0xa); // 85a59e: mov byte ptr [esp + 0xf], 0xa
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0xff); // 85a5a3: mov byte ptr [esp + 0x10], 0xff
        pc = 0x85a5f3; continue; // 85a5a8: jmp 0x85a5f3
      case 0x85a5aa:
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, 0x5); // 85a5aa: mov byte ptr [esp + 0xc], 5
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, 0x6); // 85a5af: mov byte ptr [esp + 0xd], 6
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, 0x7); // 85a5b4: mov byte ptr [esp + 0xe], 7
        pc = 0x85a5ee; continue; // 85a5b9: jmp 0x85a5ee
      case 0x85a5bb:
        R.sub(R.m.u8(((R.eax + 0x17) | 0) >>> 0), 0xf, 8); // 85a5bb: cmp byte ptr [eax + 0x17], 0xf
        if (R.cL) { pc = 0x85a5cd; continue; } // 85a5bf: jl 0x85a5cd
        pc = 0x85a5c1; continue;
      case 0x85a5c1:
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, 0x1); // 85a5c1: mov byte ptr [esp + 0xc], 1
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, 0xff); // 85a5c6: mov byte ptr [esp + 0xd], 0xff
        pc = 0x85a5f3; continue; // 85a5cb: jmp 0x85a5f3
      case 0x85a5cd:
        R.sub(R.m.u8(((R.eax + 0x18) | 0) >>> 0), 0xf, 8); // 85a5cd: cmp byte ptr [eax + 0x18], 0xf
        if (R.cL) { pc = 0x85a5df; continue; } // 85a5d1: jl 0x85a5df
        pc = 0x85a5d3; continue;
      case 0x85a5d3:
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, 0x2); // 85a5d3: mov byte ptr [esp + 0xc], 2
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, 0xff); // 85a5d8: mov byte ptr [esp + 0xd], 0xff
        pc = 0x85a5f3; continue; // 85a5dd: jmp 0x85a5f3
      case 0x85a5df:
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, 0x3); // 85a5df: mov byte ptr [esp + 0xc], 3
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, 0x4); // 85a5e4: mov byte ptr [esp + 0xd], 4
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, 0x5); // 85a5e9: mov byte ptr [esp + 0xe], 5
        pc = 0x85a5ee; continue;
      case 0x85a5ee:
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0xff); // 85a5ee: mov byte ptr [esp + 0xf], 0xff
        pc = 0x85a5f3; continue;
      case 0x85a5f3:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85a5f3: xor bl, bl
        pc = 0x85a5f5; continue;
      case 0x85a5f5:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85a5f5: movsx eax, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85a5f8: mov al, byte ptr [esp + eax + 0xc]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 85a5fc: cmp al, 0xff
        if (R.zf) { pc = 0x85a666; continue; } // 85a5fe: je 0x85a666
        pc = 0x85a600; continue;
      case 0x85a600:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85a600: movsx ecx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.ecx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85a603: mov al, byte ptr [esp + ecx + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 85a607: test al, al
        if (R.zf) { pc = 0x85a614; continue; } // 85a609: je 0x85a614
        pc = 0x85a60b; continue;
      case 0x85a60b:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85a60b: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 85a60d: cmp bl, 5
        if (R.cL) { pc = 0x85a5f5; continue; } // 85a610: jl 0x85a5f5
        pc = 0x85a612; continue;
      case 0x85a612:
        pc = 0x85a666; continue; // 85a612: jmp 0x85a666
      case 0x85a614:
        R.push(0x0); // 85a614: push 0
        R.push(0x0); // 85a616: push 0
        R.push(0x1); // 85a618: push 1
        R.push(0x0); // 85a61a: push 0
        R.push((R.ebp >>> 0)); // 85a61c: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 85a61d: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85a622: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85a625: test eax, eax
        if (R.zf) { pc = 0x85a639; continue; } // 85a627: je 0x85a639
        pc = 0x85a629; continue;
      case 0x85a629:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85a629: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85a62c: mov al, byte ptr [esp + edx + 0xc]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 85a630: mov byte ptr [esp + 0x13], al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85a634: inc al
        R.push((R.eax >>> 0)); // 85a636: push eax
        pc = 0x85a64a; continue; // 85a637: jmp 0x85a64a
      case 0x85a639:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85a639: movsx ecx, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 85a63c: or dl, 0xff
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.ecx + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85a63f: mov al, byte ptr [esp + ecx + 0xc]
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85a643: sub dl, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 85a645: mov byte ptr [esp + 0x13], al
        R.push((R.edx >>> 0)); // 85a649: push edx
        pc = 0x85a64a; continue;
      case 0x85a64a:
        R.eax = (R.m.u32(((R.esp + 0x120) | 0) >>> 0)) | 0; // 85a64a: mov eax, dword ptr [esp + 0x120]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 85a651: mov ecx, dword ptr [esp + 0x18]
        R.push((R.ebp >>> 0)); // 85a655: push ebp
        R.push((R.eax >>> 0)); // 85a656: push eax
        R.call(0x85a850, { n: 3, thisEcx: false, calleeClean: true }); // 85a657: call 0x85a850
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 85a65c: movsx ecx, byte ptr [esp + 0x13]
        R.m.w8(((R.esp + R.ecx + 0x18) | 0) >>> 0, 0x1); // 85a661: mov byte ptr [esp + ecx + 0x18], 1
        pc = 0x85a666; continue;
      case 0x85a666:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85a666: movsx edx, bl
        R.sub(R.m.u8(((R.esp + R.edx + 0xc) | 0) >>> 0), 0xff, 8); // 85a669: cmp byte ptr [esp + edx + 0xc], 0xff
        if (!R.zf) { pc = 0x85a745; continue; } // 85a66e: jne 0x85a745
        pc = 0x85a674; continue;
      case 0x85a674:
        R.ebx = ((R.ebx & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 85a674: mov bl, 0xb
        pc = 0x85a676; continue;
      case 0x85a676:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85a676: movsx eax, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85a679: mov cl, byte ptr [esp + eax + 0x18]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 85a67d: test cl, cl
        if (R.zf) { pc = 0x85a68a; continue; } // 85a67f: je 0x85a68a
        pc = 0x85a681; continue;
      case 0x85a681:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85a681: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 85a683: cmp bl, 0x32
        if (R.cL) { pc = 0x85a676; continue; } // 85a686: jl 0x85a676
        pc = 0x85a688; continue;
      case 0x85a688:
        pc = 0x85a6ce; continue; // 85a688: jmp 0x85a6ce
      case 0x85a68a:
        R.push(0x0); // 85a68a: push 0
        R.push(0x0); // 85a68c: push 0
        R.push(0x1); // 85a68e: push 1
        R.push(0x0); // 85a690: push 0
        R.push((R.ebp >>> 0)); // 85a692: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 85a693: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85a698: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85a69b: test eax, eax
        if (R.zf) { pc = 0x85a6af; continue; } // 85a69d: je 0x85a6af
        pc = 0x85a69f; continue;
      case 0x85a69f:
        R.edx = (R.m.u32(((R.esp + 0x11c) | 0) >>> 0)) | 0; // 85a69f: mov edx, dword ptr [esp + 0x11c]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 85a6a6: mov cl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85a6a8: inc cl
        R.push((R.ecx >>> 0)); // 85a6aa: push ecx
        R.push((R.ebp >>> 0)); // 85a6ab: push ebp
        R.push((R.edx >>> 0)); // 85a6ac: push edx
        pc = 0x85a6bd; continue; // 85a6ad: jmp 0x85a6bd
      case 0x85a6af:
        R.ecx = (R.m.u32(((R.esp + 0x11c) | 0) >>> 0)) | 0; // 85a6af: mov ecx, dword ptr [esp + 0x11c]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 85a6b6: or al, 0xff
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85a6b8: sub al, bl
        R.push((R.eax >>> 0)); // 85a6ba: push eax
        R.push((R.ebp >>> 0)); // 85a6bb: push ebp
        R.push((R.ecx >>> 0)); // 85a6bc: push ecx
        pc = 0x85a6bd; continue;
      case 0x85a6bd:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 85a6bd: mov ecx, dword ptr [esp + 0x20]
        R.call(0x85a850, { n: 3, thisEcx: false, calleeClean: true }); // 85a6c1: call 0x85a850
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85a6c6: movsx edx, bl
        R.m.w8(((R.esp + R.edx + 0x18) | 0) >>> 0, 0x1); // 85a6c9: mov byte ptr [esp + edx + 0x18], 1
        pc = 0x85a6ce; continue;
      case 0x85a6ce:
        R.eax = (R.m.u32(((R.esp + 0x11c) | 0) >>> 0)) | 0; // 85a6ce: mov eax, dword ptr [esp + 0x11c]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 85a6d5: mov ecx, dword ptr [esp + 0x14]
        R.push((R.ebp >>> 0)); // 85a6d9: push ebp
        R.push((R.eax >>> 0)); // 85a6da: push eax
        R.call(0x85a760, { n: 2, thisEcx: false, calleeClean: true }); // 85a6db: call 0x85a760
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 85a6e0: test al, al
        if (!R.zf) { pc = 0x85a745; continue; } // 85a6e2: jne 0x85a745
        pc = 0x85a6e4; continue;
      case 0x85a6e4:
        R.ebx = ((R.ebx & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 85a6e4: mov bl, 0xa
        pc = 0x85a6e6; continue;
      case 0x85a6e6:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85a6e6: movsx ecx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.ecx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85a6e9: mov al, byte ptr [esp + ecx + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 85a6ed: test al, al
        if (R.zf) { pc = 0x85a700; continue; } // 85a6ef: je 0x85a700
        pc = 0x85a6f1; continue;
      case 0x85a6f1:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 85a6f1: dec bl
        if (!R.sf) { pc = 0x85a6e6; continue; } // 85a6f3: jns 0x85a6e6
        pc = 0x85a6f5; continue;
      case 0x85a6f5:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 85a6f5: mov ebx, dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 85a6f9: mov al, 1
        pc = 0x85a525; continue; // 85a6fb: jmp 0x85a525
      case 0x85a700:
        R.push(0x0); // 85a700: push 0
        R.push(0x0); // 85a702: push 0
        R.push(0x1); // 85a704: push 1
        R.push(0x0); // 85a706: push 0
        R.push((R.ebp >>> 0)); // 85a708: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 85a709: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85a70e: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85a711: test eax, eax
        if (R.zf) { pc = 0x85a725; continue; } // 85a713: je 0x85a725
        pc = 0x85a715; continue;
      case 0x85a715:
        R.eax = (R.m.u32(((R.esp + 0x11c) | 0) >>> 0)) | 0; // 85a715: mov eax, dword ptr [esp + 0x11c]
        R.edx = ((R.edx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 85a71c: mov dl, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85a71e: inc dl
        R.push((R.edx >>> 0)); // 85a720: push edx
        R.push((R.ebp >>> 0)); // 85a721: push ebp
        R.push((R.eax >>> 0)); // 85a722: push eax
        pc = 0x85a734; continue; // 85a723: jmp 0x85a734
      case 0x85a725:
        R.edx = (R.m.u32(((R.esp + 0x11c) | 0) >>> 0)) | 0; // 85a725: mov edx, dword ptr [esp + 0x11c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 85a72c: or cl, 0xff
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85a72f: sub cl, bl
        R.push((R.ecx >>> 0)); // 85a731: push ecx
        R.push((R.ebp >>> 0)); // 85a732: push ebp
        R.push((R.edx >>> 0)); // 85a733: push edx
        pc = 0x85a734; continue;
      case 0x85a734:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 85a734: mov ecx, dword ptr [esp + 0x20]
        R.call(0x85a850, { n: 3, thisEcx: false, calleeClean: true }); // 85a738: call 0x85a850
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85a73d: movsx eax, bl
        R.m.w8(((R.esp + R.eax + 0x18) | 0) >>> 0, 0x1); // 85a740: mov byte ptr [esp + eax + 0x18], 1
        pc = 0x85a745; continue;
      case 0x85a745:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 85a745: mov ebx, dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 85a749: mov al, 1
        pc = 0x85a525; continue; // 85a74b: jmp 0x85a525
      case 0x85a750:
        R.esi = (R.pop()) | 0; // 85a750: pop esi
        R.ebp = (R.pop()) | 0; // 85a751: pop ebp
        R.ebx = (R.pop()) | 0; // 85a752: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x108, 32)) | 0; // 85a753: add esp, 0x108
        return R.ret(2); // 85a759: ret 8
      default: throw new Error(`f_85a470: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
