// 0x4da590 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d020=0t, 68d040=63t, 68d1b0=0t, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7863f0=2tc, 786780=1tc, 842180=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4da590(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4da590;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4da590:
        R.eax = (0) | 0; // 4da590: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 4da596: push -1
        R.push(0x956ff6); // 4da598: push 0x956ff6
        R.push((R.eax >>> 0)); // 4da59d: push eax
        /* fs */ // 4da59e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xf0, 32)) | 0; // 4da5a5: sub esp, 0xf0
        R.push((R.esi >>> 0)); // 4da5ab: push esi
        R.esi = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 4da5ac: mov esi, dword ptr [esp + 0x104]
        R.push((R.edi >>> 0)); // 4da5b3: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 4da5b4: mov edi, ecx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4da5b6: test esi, esi
        if (!R.zf) { pc = 0x4da5be; continue; } // 4da5b8: jne 0x4da5be
        pc = 0x4da5ba; continue;
      case 0x4da5ba:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4da5ba: xor eax, eax
        pc = 0x4da5f5; continue; // 4da5bc: jmp 0x4da5f5
      case 0x4da5be:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4da5be: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4da5c0: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4da5c6: cmp eax, ecx
        if (R.cL) { pc = 0x4da5ce; continue; } // 4da5c8: jl 0x4da5ce
        pc = 0x4da5ca; continue;
      case 0x4da5ca:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4da5ca: xor eax, eax
        pc = 0x4da5f5; continue; // 4da5cc: jmp 0x4da5f5
      case 0x4da5ce:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4da5ce: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4da5d4: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4da5d7: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4da5da: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 4da5dc: mov eax, dword ptr [ecx + edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4da5df: test eax, eax
        if (!R.cL) { pc = 0x4da5e7; continue; } // 4da5e1: jge 0x4da5e7
        pc = 0x4da5e3; continue;
      case 0x4da5e3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4da5e3: xor eax, eax
        pc = 0x4da5f5; continue; // 4da5e5: jmp 0x4da5f5
      case 0x4da5e7:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4da5e7: mov ecx, dword ptr [0xae1050]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4da5ed: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4da5f0: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32)) | 0; // 4da5f3: add eax, dword ptr [ecx]
        pc = 0x4da5f5; continue;
      case 0x4da5f5:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4da5f5: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 4da5f7: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x4da9d9; continue; } // 4da5fc: je 0x4da9d9
        pc = 0x4da602; continue;
      case 0x4da602:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4da602: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4da605: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4da60b: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4da60d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4da610: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4da613: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 4da615: lea eax, [ecx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4da618: test eax, eax
        if (R.zf) { pc = 0x4da9d9; continue; } // 4da61a: je 0x4da9d9
        pc = 0x4da620; continue;
      case 0x4da620:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 4da620: lea ecx, [esp + 8]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 4da624: call 0x68d020
        R.push(0x0); // 4da629: push 0
        R.push(0xbb9); // 4da62b: push 0xbb9
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 4da630: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x108) | 0) >>> 0, 0x0); // 4da634: mov dword ptr [esp + 0x108], 0
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 4da63f: call 0x77bbe0
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4da644: test esi, esi
        R.m.w8(((R.esp + 0x100) | 0) >>> 0, 0x1); // 4da646: mov byte ptr [esp + 0x100], 1
        if (!R.zf) { pc = 0x4da654; continue; } // 4da64e: jne 0x4da654
        pc = 0x4da650; continue;
      case 0x4da650:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4da650: xor eax, eax
        pc = 0x4da68a; continue; // 4da652: jmp 0x4da68a
      case 0x4da654:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4da654: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4da656: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4da65c: cmp eax, ecx
        if (R.cL) { pc = 0x4da664; continue; } // 4da65e: jl 0x4da664
        pc = 0x4da660; continue;
      case 0x4da660:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4da660: xor eax, eax
        pc = 0x4da68a; continue; // 4da662: jmp 0x4da68a
      case 0x4da664:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4da664: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4da667: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4da66a: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4da66c: mov eax, dword ptr [0xae2d0c]
        R.eax = (R.m.u32(((R.edx + R.eax) | 0) >>> 0)) | 0; // 4da671: mov eax, dword ptr [edx + eax]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4da674: test eax, eax
        if (!R.cL) { pc = 0x4da67c; continue; } // 4da676: jge 0x4da67c
        pc = 0x4da678; continue;
      case 0x4da678:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4da678: xor eax, eax
        pc = 0x4da68a; continue; // 4da67a: jmp 0x4da68a
      case 0x4da67c:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4da67c: mov ecx, dword ptr [0xae1050]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4da682: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4da685: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32)) | 0; // 4da688: add eax, dword ptr [ecx]
        pc = 0x4da68a; continue;
      case 0x4da68a:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4da68a: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 4da68c: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x4da6ab; continue; } // 4da691: je 0x4da6ab
        pc = 0x4da693; continue;
      case 0x4da693:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4da693: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4da696: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4da69c: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4da69f: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4da6a2: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4da6a4: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 4da6a6: lea eax, [ecx + edx*4]
        pc = 0x4da6ad; continue; // 4da6a9: jmp 0x4da6ad
      case 0x4da6ab:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4da6ab: xor eax, eax
        pc = 0x4da6ad; continue;
      case 0x4da6ad:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4da6ad: mov edx, dword ptr [eax]
        R.push((R.ebx >>> 0)); // 4da6af: push ebx
        R.push((R.ebp >>> 0)); // 4da6b0: push ebp
        R.push((R.edx >>> 0)); // 4da6b1: push edx
        R.push(0x0); // 4da6b2: push 0
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 4da6b4: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4da6b8: call 0x785790
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4da6bd: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 4da6bf: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 4da6c3: push eax
        R.push(0x2); // 4da6c4: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4da6c6: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4da6cb: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 4da6ce: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 4da6d1: lea ecx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 4da6d5: push edx
        R.push(0x3); // 4da6d6: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4da6d8: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4da6dd: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 4da6e0: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 4da6e3: push ecx
        R.push(0x4); // 4da6e4: push 4
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 4da6e6: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4da6ea: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4da6ef: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 4da6f2: lea ecx, [esp + 0x20]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 4da6f6: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 4da6f9: push eax
        R.push(0x5); // 4da6fa: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4da6fc: call 0x785790
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x114) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4da701: mov bl, byte ptr [esp + 0x114]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4da708: movsx ecx, bl
        R.push((R.ecx >>> 0)); // 4da70b: push ecx
        R.push(0x6); // 4da70c: push 6
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 4da70e: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4da712: call 0x785790
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4da717: mov edx, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4da71d: mov ecx, dword ptr [0xae2d0c]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4da723: test esi, esi
        if (!R.zf) { pc = 0x4da72b; continue; } // 4da725: jne 0x4da72b
        pc = 0x4da727; continue;
      case 0x4da727:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4da727: xor eax, eax
        pc = 0x4da757; continue; // 4da729: jmp 0x4da757
      case 0x4da72b:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4da72b: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4da72d: cmp eax, edx
        if (R.cL) { pc = 0x4da735; continue; } // 4da72f: jl 0x4da735
        pc = 0x4da731; continue;
      case 0x4da731:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4da731: xor eax, eax
        pc = 0x4da757; continue; // 4da733: jmp 0x4da757
      case 0x4da735:
        R.ebp = (((R.eax + R.eax * 4) | 0)) | 0; // 4da735: lea ebp, [eax + eax*4]
        R.ebp = (R.shl((R.ebp >>> 0), 0x4, 32)) | 0; // 4da738: shl ebp, 4
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 4da73b: sub ebp, eax
        R.eax = (R.m.u32(((R.ecx + R.ebp) | 0) >>> 0)) | 0; // 4da73d: mov eax, dword ptr [ecx + ebp]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4da740: test eax, eax
        if (!R.cL) { pc = 0x4da748; continue; } // 4da742: jge 0x4da748
        pc = 0x4da744; continue;
      case 0x4da744:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4da744: xor eax, eax
        pc = 0x4da757; continue; // 4da746: jmp 0x4da757
      case 0x4da748:
        R.ebp = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4da748: mov ebp, dword ptr [0xae1050]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4da74e: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4da751: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ebp) | 0) >>> 0), 32)) | 0; // 4da754: add eax, dword ptr [ebp]
        pc = 0x4da757; continue;
      case 0x4da757:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4da757: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 4da759: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x4da780; continue; } // 4da75e: je 0x4da780
        pc = 0x4da760; continue;
      case 0x4da760:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4da760: mov eax, dword ptr [eax + 4]
        R.ebp = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4da763: mov ebp, dword ptr [0xae23b4]
        R.ebx = (((R.eax + R.eax * 8) | 0)) | 0; // 4da769: lea ebx, [eax + eax*8]
        R.ebx = (R.shl((R.ebx >>> 0), 0x4, 32)) | 0; // 4da76c: shl ebx, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 4da76f: add ebx, eax
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 4da771: add ebp, eax
        R.ebp = (((R.ebp + R.ebx * 4) | 0)) | 0; // 4da773: lea ebp, [ebp + ebx*4]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x114) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4da777: mov bl, byte ptr [esp + 0x114]
        pc = 0x4da782; continue; // 4da77e: jmp 0x4da782
      case 0x4da780:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 4da780: xor ebp, ebp
        pc = 0x4da782; continue;
      case 0x4da782:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 4da782: cmp bl, 6
        if (!R.zf) { pc = 0x4da7c8; continue; } // 4da785: jne 0x4da7c8
        pc = 0x4da787; continue;
      case 0x4da787:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4da787: test esi, esi
        if (!R.zf) { pc = 0x4da793; continue; } // 4da789: jne 0x4da793
        pc = 0x4da78b; continue;
      case 0x4da78b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4da78b: xor eax, eax
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4da78d: mov eax, dword ptr [eax + 4]
        R.push((R.eax >>> 0)); // 4da790: push eax
        pc = 0x4da7ca; continue; // 4da791: jmp 0x4da7ca
      case 0x4da793:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4da793: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4da795: cmp eax, edx
        if (R.cL) { pc = 0x4da7a1; continue; } // 4da797: jl 0x4da7a1
        pc = 0x4da799; continue;
      case 0x4da799:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4da799: xor eax, eax
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4da79b: mov eax, dword ptr [eax + 4]
        R.push((R.eax >>> 0)); // 4da79e: push eax
        pc = 0x4da7ca; continue; // 4da79f: jmp 0x4da7ca
      case 0x4da7a1:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4da7a1: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4da7a4: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4da7a7: sub edx, eax
        R.eax = (R.m.u32(((R.edx + R.ecx) | 0) >>> 0)) | 0; // 4da7a9: mov eax, dword ptr [edx + ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4da7ac: test eax, eax
        if (!R.cL) { pc = 0x4da7b8; continue; } // 4da7ae: jge 0x4da7b8
        pc = 0x4da7b0; continue;
      case 0x4da7b0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4da7b0: xor eax, eax
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4da7b2: mov eax, dword ptr [eax + 4]
        R.push((R.eax >>> 0)); // 4da7b5: push eax
        pc = 0x4da7ca; continue; // 4da7b6: jmp 0x4da7ca
      case 0x4da7b8:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4da7b8: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4da7ba: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4da7bd: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4da7c0: add eax, ecx
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4da7c2: mov eax, dword ptr [eax + 4]
        R.push((R.eax >>> 0)); // 4da7c5: push eax
        pc = 0x4da7ca; continue; // 4da7c6: jmp 0x4da7ca
      case 0x4da7c8:
        R.push(0xffffffff); // 4da7c8: push -1
        pc = 0x4da7ca; continue;
      case 0x4da7ca:
        R.push(0x7); // 4da7ca: push 7
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 4da7cc: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4da7d0: call 0x785790
        R.edi = (R.m.u32(((R.esp + 0x118) | 0) >>> 0)) | 0; // 4da7d5: mov edi, dword ptr [esp + 0x118]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 4da7dc: lea ecx, [esp + 0x20]
        R.push((R.edi >>> 0)); // 4da7e0: push edi
        R.push(0x8); // 4da7e1: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4da7e3: call 0x785790
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4da7e8: test edi, edi
        if (R.zf) { pc = 0x4da920; continue; } // 4da7ea: je 0x4da920
        pc = 0x4da7f0; continue;
      case 0x4da7f0:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 4da7f0: mov eax, dword ptr [esi + 0x61]
        R.ecx = (0x1b58) | 0; // 4da7f3: mov ecx, 0x1b58
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4da7f8: test eax, eax
        if (R.zf) { pc = 0x4da920; continue; } // 4da7fa: je 0x4da920
        pc = 0x4da800; continue;
      case 0x4da800:
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 4da800: cmp word ptr [eax + 0xd], cx
        if (R.cLE) { pc = 0x4da81b; continue; } // 4da804: jle 0x4da81b
        pc = 0x4da806; continue;
      case 0x4da806:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 4da806: lea ecx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 4da80a: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4da80b: mov ecx, dword ptr [0xb7431c]
        R.call(0x786780, { n: 1, thisEcx: true, calleeClean: true }); // 4da811: call 0x786780
        pc = 0x4da9c3; continue; // 4da816: jmp 0x4da9c3
      case 0x4da81b:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4da81b: test eax, eax
        if (R.zf) { pc = 0x4da920; continue; } // 4da81d: je 0x4da920
        pc = 0x4da823; continue;
      case 0x4da823:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 4da823: cmp word ptr [eax + 0xb], cx
        if (R.cLE) { pc = 0x4da920; continue; } // 4da827: jle 0x4da920
        pc = 0x4da82d; continue;
      case 0x4da82d:
        R.edx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 4da82d: mov edx, dword ptr [esi + 0x1a]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4da830: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 4da836: lea eax, [esp + 0x20]
        R.push((R.edx >>> 0)); // 4da83a: push edx
        R.push((R.eax >>> 0)); // 4da83b: push eax
        R.call(0x7863f0, { n: 2, thisEcx: true, calleeClean: true }); // 4da83c: call 0x7863f0
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 4da841: mov eax, dword ptr [ebp + 0x53]
        R.ecx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 4da844: mov ecx, dword ptr [esi + 0x1a]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4da847: cmp ecx, eax
        if (R.zf) { pc = 0x4da85c; continue; } // 4da849: je 0x4da85c
        pc = 0x4da84b; continue;
      case 0x4da84b:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 4da84b: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 4da84f: push eax
        R.push((R.ecx >>> 0)); // 4da850: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4da851: mov ecx, dword ptr [0xb7431c]
        R.call(0x7863f0, { n: 2, thisEcx: true, calleeClean: true }); // 4da857: call 0x7863f0
        pc = 0x4da85c; continue;
      case 0x4da85c:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 4da85c: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4da85f: test eax, eax
        if (R.zf) { pc = 0x4da887; continue; } // 4da861: je 0x4da887
        pc = 0x4da863; continue;
      case 0x4da863:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 4da863: cmp eax, ebp
        if (R.zf) { pc = 0x4da887; continue; } // 4da865: je 0x4da887
        pc = 0x4da867; continue;
      case 0x4da867:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 4da867: mov eax, dword ptr [eax + 0x53]
        R.ecx = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 4da86a: mov ecx, dword ptr [ebp + 0x53]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4da86d: cmp eax, ecx
        if (R.zf) { pc = 0x4da887; continue; } // 4da86f: je 0x4da887
        pc = 0x4da871; continue;
      case 0x4da871:
        R.sub((R.eax >>> 0), R.m.u32(((R.esi + 0x1a) | 0) >>> 0), 32); // 4da871: cmp eax, dword ptr [esi + 0x1a]
        if (R.zf) { pc = 0x4da887; continue; } // 4da874: je 0x4da887
        pc = 0x4da876; continue;
      case 0x4da876:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4da876: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 4da87c: lea edx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 4da880: push eax
        R.push((R.edx >>> 0)); // 4da881: push edx
        R.call(0x7863f0, { n: 2, thisEcx: true, calleeClean: true }); // 4da882: call 0x7863f0
        pc = 0x4da887; continue;
      case 0x4da887:
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4da887: mov eax, dword ptr [0xde1f54]
        R.push(0x0); // 4da88c: push 0
        R.push(0x1); // 4da88e: push 1
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 4da890: lea edx, [esp + 0x18]
        R.ecx = (R.m.u32(((R.eax + 0x856) | 0) >>> 0)) | 0; // 4da894: mov ecx, dword ptr [eax + 0x856]
        R.push(0x1); // 4da89a: push 1
        R.push((R.edx >>> 0)); // 4da89c: push edx
        R.push((R.esi >>> 0)); // 4da89d: push esi
        R.call(0x842180, { n: 5, thisEcx: true, calleeClean: true }); // 4da89e: call 0x842180
        R.eax = (R.m.u32(((R.esp + 0x12) | 0) >>> 0)) | 0; // 4da8a3: mov eax, dword ptr [esp + 0x12]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4da8a7: lea ecx, [esp + 0x10]
        R.m.w32(((R.esp + 0x1a) | 0) >>> 0, (R.eax >>> 0)); // 4da8ab: mov dword ptr [esp + 0x1a], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4da8af: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4da8b4: test eax, eax
        if (R.zf) { pc = 0x4da9c3; continue; } // 4da8b6: je 0x4da9c3
        pc = 0x4da8bc; continue;
      case 0x4da8bc:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4da8bc: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4da8bf: mov ecx, dword ptr [ebp]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4da8c2: cmp eax, ecx
        if (R.zf) { pc = 0x4da90e; continue; } // 4da8c4: je 0x4da90e
        pc = 0x4da8c6; continue;
      case 0x4da8c6:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 4da8c6: cmp bl, 6
        if (!R.zf) { pc = 0x4da8d2; continue; } // 4da8c9: jne 0x4da8d2
        pc = 0x4da8cb; continue;
      case 0x4da8cb:
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 4da8cb: mov ecx, dword ptr [esi + 0x39]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32); // 4da8ce: cmp eax, dword ptr [ecx]
        if (R.zf) { pc = 0x4da90e; continue; } // 4da8d0: je 0x4da90e
        pc = 0x4da8d2; continue;
      case 0x4da8d2:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4da8d2: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4da8d8: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4da8db: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4da8de: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4da8e0: add ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx * 4 + 0x53) | 0) >>> 0)) | 0; // 4da8e2: mov eax, dword ptr [ecx + edx*4 + 0x53]
        R.ecx = (((R.ecx + R.edx * 4) | 0)) | 0; // 4da8e6: lea ecx, [ecx + edx*4]
        R.edx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 4da8e9: mov edx, dword ptr [esi + 0x1a]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4da8ec: cmp eax, edx
        if (R.zf) { pc = 0x4da90e; continue; } // 4da8ee: je 0x4da90e
        pc = 0x4da8f0; continue;
      case 0x4da8f0:
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 4da8f0: mov edx, dword ptr [esi + 0x39]
        R.sub((R.eax >>> 0), R.m.u32(((R.edx + 0x53) | 0) >>> 0), 32); // 4da8f3: cmp eax, dword ptr [edx + 0x53]
        if (R.zf) { pc = 0x4da90e; continue; } // 4da8f6: je 0x4da90e
        pc = 0x4da8f8; continue;
      case 0x4da8f8:
        R.sub((R.eax >>> 0), R.m.u32(((R.ebp + 0x53) | 0) >>> 0), 32); // 4da8f8: cmp eax, dword ptr [ebp + 0x53]
        if (R.zf) { pc = 0x4da90e; continue; } // 4da8fb: je 0x4da90e
        pc = 0x4da8fd; continue;
      case 0x4da8fd:
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 4da8fd: lea eax, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 4da901: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4da902: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 4da908: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 4da909: call 0x7861e0
        pc = 0x4da90e; continue;
      case 0x4da90e:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4da90e: lea ecx, [esp + 0x10]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4da912: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4da917: test eax, eax
        if (!R.zf) { pc = 0x4da8bc; continue; } // 4da919: jne 0x4da8bc
        pc = 0x4da91b; continue;
      case 0x4da91b:
        pc = 0x4da9c3; continue; // 4da91b: jmp 0x4da9c3
      case 0x4da920:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 4da920: lea ecx, [esp + 0x20]
        R.push((R.ebp >>> 0)); // 4da924: push ebp
        R.push((R.ecx >>> 0)); // 4da925: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4da926: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 4da92c: call 0x7861e0
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 4da931: cmp bl, 6
        if (!R.zf) { pc = 0x4da94a; continue; } // 4da934: jne 0x4da94a
        pc = 0x4da936; continue;
      case 0x4da936:
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 4da936: mov edx, dword ptr [esi + 0x39]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4da939: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 4da93f: lea eax, [esp + 0x20]
        R.push((R.edx >>> 0)); // 4da943: push edx
        R.push((R.eax >>> 0)); // 4da944: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 4da945: call 0x7861e0
        pc = 0x4da94a; continue;
      case 0x4da94a:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4da94a: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 4da950: push 0
        R.push(0x1); // 4da952: push 1
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 4da954: lea edx, [esp + 0x18]
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 4da958: mov ecx, dword ptr [ecx + 0x856]
        R.push(0x1); // 4da95e: push 1
        R.push((R.edx >>> 0)); // 4da960: push edx
        R.push((R.esi >>> 0)); // 4da961: push esi
        R.call(0x842180, { n: 5, thisEcx: true, calleeClean: true }); // 4da962: call 0x842180
        R.eax = (R.m.u32(((R.esp + 0x12) | 0) >>> 0)) | 0; // 4da967: mov eax, dword ptr [esp + 0x12]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4da96b: lea ecx, [esp + 0x10]
        R.m.w32(((R.esp + 0x1a) | 0) >>> 0, (R.eax >>> 0)); // 4da96f: mov dword ptr [esp + 0x1a], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4da973: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4da978: test eax, eax
        if (R.zf) { pc = 0x4da9c3; continue; } // 4da97a: je 0x4da9c3
        pc = 0x4da97c; continue;
      case 0x4da97c:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4da97c: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4da97f: mov ecx, dword ptr [ebp]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4da982: cmp eax, ecx
        if (R.zf) { pc = 0x4da9b6; continue; } // 4da984: je 0x4da9b6
        pc = 0x4da986; continue;
      case 0x4da986:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 4da986: cmp bl, 6
        if (!R.zf) { pc = 0x4da992; continue; } // 4da989: jne 0x4da992
        pc = 0x4da98b; continue;
      case 0x4da98b:
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 4da98b: mov ecx, dword ptr [esi + 0x39]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32); // 4da98e: cmp eax, dword ptr [ecx]
        if (R.zf) { pc = 0x4da9b6; continue; } // 4da990: je 0x4da9b6
        pc = 0x4da992; continue;
      case 0x4da992:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4da992: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4da998: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4da99b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4da99e: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4da9a0: add ecx, eax
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 4da9a2: lea eax, [esp + 0x20]
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 4da9a6: lea edx, [ecx + edx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4da9a9: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 4da9af: push edx
        R.push((R.eax >>> 0)); // 4da9b0: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 4da9b1: call 0x7861e0
        pc = 0x4da9b6; continue;
      case 0x4da9b6:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4da9b6: lea ecx, [esp + 0x10]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4da9ba: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4da9bf: test eax, eax
        if (!R.zf) { pc = 0x4da97c; continue; } // 4da9c1: jne 0x4da97c
        pc = 0x4da9c3; continue;
      case 0x4da9c3:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4da9c3: lea ecx, [esp + 0x10]
        R.m.w32(((R.esp + 0x108) | 0) >>> 0, 0xffffffff); // 4da9c7: mov dword ptr [esp + 0x108], 0xffffffff
        R.call(0x68d040, { n: 63, thisEcx: true, calleeClean: false }); // 4da9d2: call 0x68d040
        R.ebp = (R.pop()) | 0; // 4da9d7: pop ebp
        R.ebx = (R.pop()) | 0; // 4da9d8: pop ebx
        pc = 0x4da9d9; continue;
      case 0x4da9d9:
        R.ecx = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 4da9d9: mov ecx, dword ptr [esp + 0xf8]
        R.edi = (R.pop()) | 0; // 4da9e0: pop edi
        R.esi = (R.pop()) | 0; // 4da9e1: pop esi
        /* fs */ // 4da9e2: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xfc, 32)) | 0; // 4da9e9: add esp, 0xfc
        return R.ret(3); // 4da9ef: ret 0xc
      default: throw new Error(`f_4da590: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
