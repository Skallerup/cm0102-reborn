// 0x5fb810 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 487810=0t, 5e8290=9, 85e410=0t, 896570=2tc, 8e5710=0t, 90bea0=8, 90d130=0, 944c94=1, 944c9f=0, 944cff=5t, 9466d0=9
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5fb810(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5fb810;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5fb810:
        R.push(0xffffffff); // 5fb810: push -1
        R.push(0x95b016); // 5fb812: push 0x95b016
        R.eax = (0) | 0; // 5fb817: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5fb81d: push eax
        /* fs */ // 5fb81e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x680, 32)) | 0; // 5fb825: sub esp, 0x680
        R.push((R.ebx >>> 0)); // 5fb82b: push ebx
        R.push((R.esi >>> 0)); // 5fb82c: push esi
        R.push((R.edi >>> 0)); // 5fb82d: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5fb82e: mov edi, ecx
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 5fb830: lea ecx, [esp + 0x2c]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 5fb834: mov dword ptr [esp + 0xc], edi
        R.call(0x85e410, { n: 0, thisEcx: true, calleeClean: false }); // 5fb838: call 0x85e410
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5fb83d: xor ebx, ebx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5fb83f: lea ecx, [esp + 0x1c]
        R.m.w32(((R.esp + 0x694) | 0) >>> 0, (R.ebx >>> 0)); // 5fb843: mov dword ptr [esp + 0x694], ebx
        R.call(0x487810, { n: 0, thisEcx: true, calleeClean: false }); // 5fb84a: call 0x487810
        R.eax = (R.m.u32(((R.esp + 0x69c) | 0) >>> 0)) | 0; // 5fb84f: mov eax, dword ptr [esp + 0x69c]
        R.m.w8(((R.esp + 0x694) | 0) >>> 0, 0x1); // 5fb856: mov byte ptr [esp + 0x694], 1
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5fb85e: cmp eax, ebx
        if (!R.zf) { pc = 0x5fb8ab; continue; } // 5fb860: jne 0x5fb8ab
        pc = 0x5fb862; continue;
      case 0x5fb862:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 5fb862: movsx eax, word ptr [0xb77c7a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5fb869: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5fb86c: shl eax, 8
        R.eax = (R.m.u32(((R.eax + 0xb74c26) | 0) >>> 0)) | 0; // 5fb86f: mov eax, dword ptr [eax + 0xb74c26]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5fb875: cmp eax, ebx
        if (!R.zf) { pc = 0x5fb8ab; continue; } // 5fb877: jne 0x5fb8ab
        pc = 0x5fb879; continue;
      case 0x5fb879:
        R.ecx = (((R.esp + 0x7c) | 0)) | 0; // 5fb879: lea ecx, [esp + 0x7c]
        R.edx = (((R.esp + 0x17c) | 0)) | 0; // 5fb87d: lea edx, [esp + 0x17c]
        R.push((R.ecx >>> 0)); // 5fb884: push ecx
        R.push((R.edx >>> 0)); // 5fb885: push edx
        R.push((R.ebx >>> 0)); // 5fb886: push ebx
        R.push((R.ebx >>> 0)); // 5fb887: push ebx
        R.push(0x9cf11c); // 5fb888: push 0x9cf11c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5fb88d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5fb892: add esp, 0x14
        R.eax = (((R.esp + 0x7c) | 0)) | 0; // 5fb895: lea eax, [esp + 0x7c]
        R.ecx = (((R.esp + 0x17c) | 0)) | 0; // 5fb899: lea ecx, [esp + 0x17c]
        R.push(0xae); // 5fb8a0: push 0xae
        R.push((R.eax >>> 0)); // 5fb8a5: push eax
        pc = 0x5fbcb4; continue; // 5fb8a6: jmp 0x5fbcb4
      case 0x5fb8ab:
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5fb8ab: mov esi, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5fb8ad: mov ecx, dword ptr [0xae2364]
        R.esi = (R.sub((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5fb8b3: sub esi, ecx
        R.esi = (R.add((R.esi >>> 0), 0x10, 32)) | 0; // 5fb8b5: add esi, 0x10
        if (R.sf) { pc = 0x5fbc87; continue; } // 5fb8b8: js 0x5fbc87
        pc = 0x5fb8be; continue;
      case 0x5fb8be:
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5fb8be: mov edx, dword ptr [edi + 4]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5fb8c1: dec edx
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 5fb8c2: cmp esi, edx
        if (!R.cLE) { pc = 0x5fbc87; continue; } // 5fb8c4: jg 0x5fbc87
        pc = 0x5fb8ca; continue;
      case 0x5fb8ca:
        R.eax = (((R.esp + 0x484) | 0)) | 0; // 5fb8ca: lea eax, [esp + 0x484]
        R.push((R.ebp >>> 0)); // 5fb8d1: push ebp
        R.push((R.eax >>> 0)); // 5fb8d2: push eax
        R.push(0x9cf15c); // 5fb8d3: push 0x9cf15c
        R.call(0x90bea0, { n: 0, thisEcx: false, calleeClean: false }); // 5fb8d8: call 0x90bea0
        R.ecx = (((R.esp + 0x288) | 0)) | 0; // 5fb8dd: lea ecx, [esp + 0x288]
        R.push((R.ecx >>> 0)); // 5fb8e4: push ecx
        R.push(0x9cf154); // 5fb8e5: push 0x9cf154
        R.call(0x90bea0, { n: 0, thisEcx: false, calleeClean: false }); // 5fb8ea: call 0x90bea0
        R.edx = (((R.esp + 0x394) | 0)) | 0; // 5fb8ef: lea edx, [esp + 0x394]
        R.push((R.edx >>> 0)); // 5fb8f6: push edx
        R.push(0x9898f4); // 5fb8f7: push 0x9898f4
        R.call(0x90bea0, { n: 0, thisEcx: false, calleeClean: false }); // 5fb8fc: call 0x90bea0
        R.eax = (((R.esp + 0x5a4) | 0)) | 0; // 5fb901: lea eax, [esp + 0x5a4]
        R.push((R.eax >>> 0)); // 5fb908: push eax
        R.push(0x9cf14c); // 5fb909: push 0x9cf14c
        R.call(0x90bea0, { n: 8, thisEcx: false, calleeClean: false }); // 5fb90e: call 0x90bea0
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 5fb913: lea eax, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5fb916: add esp, 0x20
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x5); // 5fb919: mov dword ptr [esp + 0x18], 5
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5fb921: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5fb924: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5fb926: sub eax, esi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5fb928: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5fb92b: add eax, esi
        R.ebp = (((R.eax + R.eax * 2) | 0)) | 0; // 5fb92d: lea ebp, [eax + eax*2]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5fb930: mov eax, dword ptr [edi]
        R.ebp = (((R.ebp + R.ebp * 4) | 0)) | 0; // 5fb932: lea ebp, [ebp + ebp*4]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 5fb936: add ebp, eax
        R.ebx = (((R.ebp + 0x18e5) | 0)) | 0; // 5fb938: lea ebx, [ebp + 0x18e5]
        pc = 0x5fb93e; continue;
      case 0x5fb93e:
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 5fb93e: mov ecx, dword ptr [0xde1d08]
        R.push(0x0); // 5fb944: push 0
        R.push(0x0); // 5fb946: push 0
        R.call(0x896570, { n: 2, thisEcx: true, calleeClean: true }); // 5fb948: call 0x896570
        R.esi = ((R.eax >>> 0)) | 0; // 5fb94d: mov esi, eax
        R.edi = (((R.ebx + -0x18e5) | 0)) | 0; // 5fb94f: lea edi, [ebx - 0x18e5]
        R.ecx = (0x638) | 0; // 5fb955: mov ecx, 0x638
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5fb95a: xor eax, eax
        R.str('rep movsd'); // 5fb95c: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 5fb95e: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 5fb960: movsb byte ptr es:[edi], byte ptr [esi]
        R.m.w16(((R.ebx + -0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5fb961: mov word ptr [ebx - 2], ax
        R.m.w16(((R.ebx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5fb965: mov word ptr [ebx], ax
        R.m.w16(((R.ebx + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5fb968: mov word ptr [ebx + 2], ax
        R.ecx = (((R.esp + 0x488) | 0)) | 0; // 5fb96c: lea ecx, [esp + 0x488]
        R.m.w16(((R.ebx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5fb973: mov word ptr [ebx + 4], ax
        R.push(0x104); // 5fb977: push 0x104
        R.edx = (((R.ebx + 0xc) | 0)) | 0; // 5fb97c: lea edx, [ebx + 0xc]
        R.m.w8(((R.ebx + 0x6) | 0) >>> 0, 0x1); // 5fb97f: mov byte ptr [ebx + 6], 1
        R.push((R.ecx >>> 0)); // 5fb983: push ecx
        R.m.w8(((R.ebx + 0x7) | 0) >>> 0, 0x1); // 5fb984: mov byte ptr [ebx + 7], 1
        R.push((R.edx >>> 0)); // 5fb988: push edx
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 5fb989: mov dword ptr [ebx + 8], eax
        R.call(0x9466d0, { n: 0, thisEcx: false, calleeClean: false }); // 5fb98c: call 0x9466d0
        R.ecx = (0x104) | 0; // 5fb991: mov ecx, 0x104
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5fb996: xor eax, eax
        R.edi = (((R.ebx + 0x110) | 0)) | 0; // 5fb998: lea edi, [ebx + 0x110]
        R.m.w8(((R.ebx + 0x10f) | 0) >>> 0, 0x0); // 5fb99e: mov byte ptr [ebx + 0x10f], 0
        R.str('rep stosd'); // 5fb9a5: rep stosd dword ptr es:[edi], eax
        R.ecx = (0x32) | 0; // 5fb9a7: mov ecx, 0x32
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 5fb9ac: or eax, 0xffffffff
        R.edi = (((R.ebx + 0x520) | 0)) | 0; // 5fb9af: lea edi, [ebx + 0x520]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5fb9b5: add esp, 0xc
        R.str('rep stosd'); // 5fb9b8: rep stosd dword ptr es:[edi], eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5fb9ba: mov eax, dword ptr [esp + 0x18]
        R.ebx = (R.add((R.ebx >>> 0), 0x1ecd, 32)) | 0; // 5fb9be: add ebx, 0x1ecd
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5fb9c4: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5fb9c5: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x5fb93e; continue; } // 5fb9c9: jne 0x5fb93e
        pc = 0x5fb9cf; continue;
      case 0x5fb9cf:
        R.eax = (R.m.u32(((R.ebp + 0x9ace) | 0) >>> 0)) | 0; // 5fb9cf: mov eax, dword ptr [ebp + 0x9ace]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5fb9d5: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5fb9d7: cmp eax, ebx
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5fb9d9: mov eax, dword ptr [esp + 0x10]
        if (R.zf) { pc = 0x5fb9e2; continue; } // 5fb9dd: je 0x5fb9e2
        pc = 0x5fb9df; continue;
      case 0x5fb9df:
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, R.incdec(R.m.u32(((R.eax + 0x8) | 0) >>> 0), -1, 32)); // 5fb9df: dec dword ptr [eax + 8]
        pc = 0x5fb9e2; continue;
      case 0x5fb9e2:
        R.sub(R.m.u32(((R.ebp + 0x9a01) | 0) >>> 0), (R.ebx >>> 0), 32); // 5fb9e2: cmp dword ptr [ebp + 0x9a01], ebx
        if (R.zf) { pc = 0x5fb9ed; continue; } // 5fb9e8: je 0x5fb9ed
        pc = 0x5fb9ea; continue;
      case 0x5fb9ea:
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, R.incdec(R.m.u32(((R.eax + 0xc) | 0) >>> 0), -1, 32)); // 5fb9ea: dec dword ptr [eax + 0xc]
        pc = 0x5fb9ed; continue;
      case 0x5fb9ed:
        R.eax = (R.m.u32(((R.ebp + 0x9a59) | 0) >>> 0)) | 0; // 5fb9ed: mov eax, dword ptr [ebp + 0x9a59]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5fb9f3: cmp eax, ebx
        if (R.zf) { pc = 0x5fba13; continue; } // 5fb9f5: je 0x5fba13
        pc = 0x5fb9f7; continue;
      case 0x5fb9f7:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 5fb9f7: mov dword ptr [eax], ebx
        R.esi = (R.m.u32(((R.ebp + 0x9a59) | 0) >>> 0)) | 0; // 5fb9f9: mov esi, dword ptr [ebp + 0x9a59]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5fb9ff: cmp esi, ebx
        if (R.zf) { pc = 0x5fba13; continue; } // 5fba01: je 0x5fba13
        pc = 0x5fba03; continue;
      case 0x5fba03:
        R.ecx = ((R.esi >>> 0)) | 0; // 5fba03: mov ecx, esi
        R.call(0x8e5710, { n: 0, thisEcx: true, calleeClean: false }); // 5fba05: call 0x8e5710
        R.push((R.esi >>> 0)); // 5fba0a: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5fba0b: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5fba10: add esp, 4
        pc = 0x5fba13; continue;
      case 0x5fba13:
        R.eax = (R.m.u32(((R.ebp + 0x9a5d) | 0) >>> 0)) | 0; // 5fba13: mov eax, dword ptr [ebp + 0x9a5d]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5fba19: cmp eax, ebx
        if (R.zf) { pc = 0x5fba39; continue; } // 5fba1b: je 0x5fba39
        pc = 0x5fba1d; continue;
      case 0x5fba1d:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 5fba1d: mov dword ptr [eax], ebx
        R.esi = (R.m.u32(((R.ebp + 0x9a5d) | 0) >>> 0)) | 0; // 5fba1f: mov esi, dword ptr [ebp + 0x9a5d]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5fba25: cmp esi, ebx
        if (R.zf) { pc = 0x5fba39; continue; } // 5fba27: je 0x5fba39
        pc = 0x5fba29; continue;
      case 0x5fba29:
        R.ecx = ((R.esi >>> 0)) | 0; // 5fba29: mov ecx, esi
        R.call(0x8e5710, { n: 0, thisEcx: true, calleeClean: false }); // 5fba2b: call 0x8e5710
        R.push((R.esi >>> 0)); // 5fba30: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5fba31: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5fba36: add esp, 4
        pc = 0x5fba39; continue;
      case 0x5fba39:
        R.m.w32(((R.ebp + 0x9a01) | 0) >>> 0, (R.ebx >>> 0)); // 5fba39: mov dword ptr [ebp + 0x9a01], ebx
        R.m.w8(((R.ebp + 0x9a05) | 0) >>> 0, 0x0); // 5fba3f: mov byte ptr [ebp + 0x9a05], 0
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5fba46: mov eax, dword ptr [esp + 0x30]
        R.esi = (((R.ebp + 0x9a09) | 0)) | 0; // 5fba4a: lea esi, [ebp + 0x9a09]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 5fba50: mov dword ptr [esi], eax
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5fba52: mov ecx, dword ptr [esp + 0x34]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5fba56: mov dword ptr [esi + 4], ecx
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5fba59: mov edx, dword ptr [esp + 0x38]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 5fba5d: mov dword ptr [esi + 8], edx
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5fba60: mov eax, dword ptr [esp + 0x3c]
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 5fba64: mov dword ptr [esi + 0xc], eax
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 5fba67: lea eax, [esp + 0x40]
        R.ecx = (((R.esi + 0x10) | 0)) | 0; // 5fba6b: lea ecx, [esi + 0x10]
        R.edx = (0x3) | 0; // 5fba6e: mov edx, 3
        pc = 0x5fba73; continue;
      case 0x5fba73:
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5fba73: mov edi, dword ptr [eax]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 5fba75: add eax, 4
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edi >>> 0)); // 5fba78: mov dword ptr [ecx], edi
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5fba7a: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5fba7d: dec edx
        if (!R.zf) { pc = 0x5fba73; continue; } // 5fba7e: jne 0x5fba73
        pc = 0x5fba80; continue;
      case 0x5fba80:
        R.edi = (((R.esp + 0x30) | 0)) | 0; // 5fba80: lea edi, [esp + 0x30]
        R.ecx = (0xffffffe4) | 0; // 5fba84: mov ecx, 0xffffffe4
        R.edi = (R.sub((R.edi >>> 0), (R.esi >>> 0), 32)) | 0; // 5fba89: sub edi, esi
        R.eax = (((R.esi + 0x1c) | 0)) | 0; // 5fba8b: lea eax, [esi + 0x1c]
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 5fba8e: sub ecx, esi
        pc = 0x5fba90; continue;
      case 0x5fba90:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fba90: mov dl, byte ptr [edi + eax]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5fba93: mov byte ptr [eax], dl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5fba95: inc eax
        R.edx = (((R.ecx + R.eax) | 0)) | 0; // 5fba96: lea edx, [ecx + eax]
        R.sub((R.edx >>> 0), 0x5, 32); // 5fba99: cmp edx, 5
        if (R.cf) { pc = 0x5fba90; continue; } // 5fba9c: jb 0x5fba90
        pc = 0x5fba9e; continue;
      case 0x5fba9e:
        R.eax = (R.m.u32(((R.esp + 0x51) | 0) >>> 0)) | 0; // 5fba9e: mov eax, dword ptr [esp + 0x51]
        R.ecx = (((R.esp + 0x55) | 0)) | 0; // 5fbaa2: lea ecx, [esp + 0x55]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 5fbaa6: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 5fbaaa: push ecx
        R.push((R.edx >>> 0)); // 5fbaab: push edx
        R.ecx = (((R.esi + 0x25) | 0)) | 0; // 5fbaac: lea ecx, [esi + 0x25]
        R.m.w32(((R.esi + 0x21) | 0) >>> 0, (R.eax >>> 0)); // 5fbaaf: mov dword ptr [esi + 0x21], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5fbab2: call 0x417c10
        R.eax = (((R.esp + 0x5d) | 0)) | 0; // 5fbab7: lea eax, [esp + 0x5d]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5fbabb: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 5fbabf: push eax
        R.push((R.ecx >>> 0)); // 5fbac0: push ecx
        R.ecx = (((R.esi + 0x2d) | 0)) | 0; // 5fbac1: lea ecx, [esi + 0x2d]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5fbac4: call 0x417c10
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x65) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fbac9: mov cl, byte ptr [esp + 0x65]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fbacd: mov al, byte ptr [esi + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 5fbad0: shl cl, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sar(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 5fbad3: sar cl, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5fbad6: xor cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 5fbad8: and cl, 0x3f
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5fbadb: xor cl, al
        R.m.w8(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5fbadd: mov byte ptr [esi + 0x35], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x65) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fbae0: mov al, byte ptr [esp + 0x65]
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 5fbae4: shl al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.sar(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 5fbae6: sar al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5fbae8: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8)) & 0xff) << 0)) | 0; // 5fbaea: and al, 0x40
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5fbaec: xor al, cl
        R.m.w8(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5fbaee: mov byte ptr [esi + 0x35], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x65) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fbaf1: mov cl, byte ptr [esp + 0x65]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5fbaf5: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x7f, 8)) & 0xff) << 0)) | 0; // 5fbaf7: and al, 0x7f
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5fbaf9: xor al, cl
        R.m.w8(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5fbafb: mov byte ptr [esi + 0x35], al
        R.edx = (R.m.u32(((R.esp + 0x66) | 0) >>> 0)) | 0; // 5fbafe: mov edx, dword ptr [esp + 0x66]
        R.m.w32(((R.esi + 0x36) | 0) >>> 0, (R.edx >>> 0)); // 5fbb02: mov dword ptr [esi + 0x36], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fbb05: mov al, byte ptr [esp + 0x6a]
        R.m.w8(((R.esi + 0x3a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5fbb09: mov byte ptr [esi + 0x3a], al
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x6b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fbb0c: mov cx, word ptr [esp + 0x6b]
        R.m.w16(((R.esi + 0x3b) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5fbb11: mov word ptr [esi + 0x3b], cx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fbb15: mov dl, byte ptr [esp + 0x6d]
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5fbb19: mov byte ptr [esi + 0x3d], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fbb1c: mov al, byte ptr [esp + 0x6e]
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5fbb20: mov byte ptr [esi + 0x3e], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x6f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fbb23: mov cl, byte ptr [esp + 0x6f]
        R.m.w8(((R.esi + 0x3f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5fbb27: mov byte ptr [esi + 0x3f], cl
        R.edx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 5fbb2a: mov edx, dword ptr [esp + 0x70]
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 5fbb2e: mov dword ptr [esi + 0x40], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fbb31: mov al, byte ptr [esp + 0x74]
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5fbb35: mov byte ptr [esi + 0x44], al
        R.ecx = (R.m.u32(((R.esp + 0x75) | 0) >>> 0)) | 0; // 5fbb38: mov ecx, dword ptr [esp + 0x75]
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ecx >>> 0)); // 5fbb3c: mov dword ptr [esi + 0x45], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x79) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fbb3f: mov dl, byte ptr [esp + 0x79]
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5fbb43: mov byte ptr [esi + 0x49], dl
        R.eax = (R.m.u32(((R.esp + 0x7a) | 0) >>> 0)) | 0; // 5fbb46: mov eax, dword ptr [esp + 0x7a]
        R.m.w32(((R.esi + 0x4a) | 0) >>> 0, (R.eax >>> 0)); // 5fbb4a: mov dword ptr [esi + 0x4a], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x7e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fbb4d: mov cl, byte ptr [esp + 0x7e]
        R.m.w8(((R.esi + 0x4e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5fbb51: mov byte ptr [esi + 0x4e], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fbb54: mov cl, byte ptr [esi + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x7f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fbb57: mov dl, byte ptr [esp + 0x7f]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5fbb5b: mov al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5fbb5d: xor al, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 5fbb5f: and al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5fbb61: xor al, cl
        R.m.w8(((R.esi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5fbb63: mov byte ptr [esi + 0x4f], al
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x7e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fbb66: mov cx, word ptr [esp + 0x7e]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 8) & 0xff), 8)) & 0xff) << 0)) | 0; // 5fbb6b: xor al, ch
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 5fbb6d: and al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 8) & 0xff), 8)) & 0xff) << 0)) | 0; // 5fbb6f: xor al, ch
        R.ecx = (0x13) | 0; // 5fbb71: mov ecx, 0x13
        R.m.w8(((R.esi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5fbb76: mov byte ptr [esi + 0x4f], al
        R.m.w32(((R.ebp + 0x9a59) | 0) >>> 0, (R.ebx >>> 0)); // 5fbb79: mov dword ptr [ebp + 0x9a59], ebx
        R.m.w32(((R.ebp + 0x9a5d) | 0) >>> 0, (R.ebx >>> 0)); // 5fbb7f: mov dword ptr [ebp + 0x9a5d], ebx
        R.m.w32(((R.ebp + 0x9a61) | 0) >>> 0, (R.ebx >>> 0)); // 5fbb85: mov dword ptr [ebp + 0x9a61], ebx
        R.m.w32(((R.ebp + 0x9a65) | 0) >>> 0, (R.ebx >>> 0)); // 5fbb8b: mov dword ptr [ebp + 0x9a65], ebx
        R.m.w8(((R.ebp + 0x9a69) | 0) >>> 0, 0x0); // 5fbb91: mov byte ptr [ebp + 0x9a69], 0
        R.m.w8(((R.ebp + 0x9a6a) | 0) >>> 0, 0x0); // 5fbb98: mov byte ptr [ebp + 0x9a6a], 0
        R.m.w8(((R.ebp + 0x9a9c) | 0) >>> 0, 0x0); // 5fbb9f: mov byte ptr [ebp + 0x9a9c], 0
        R.m.w32(((R.ebp + 0x9ace) | 0) >>> 0, (R.ebx >>> 0)); // 5fbba6: mov dword ptr [ebp + 0x9ace], ebx
        R.m.w16(((R.ebp + 0x9ad2) | 0) >>> 0, 0x7d); // 5fbbac: mov word ptr [ebp + 0x9ad2], 0x7d
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5fbbb5: xor eax, eax
        R.edi = (((R.ebp + 0x9ad4) | 0)) | 0; // 5fbbb7: lea edi, [ebp + 0x9ad4]
        R.edx = (((R.esp + 0x280) | 0)) | 0; // 5fbbbd: lea edx, [esp + 0x280]
        R.str('rep stosd'); // 5fbbc4: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 5fbbc6: stosw word ptr es:[edi], ax
        R.str('stosb'); // 5fbbc8: stosb byte ptr es:[edi], al
        R.push(0x104); // 5fbbc9: push 0x104
        R.eax = (((R.ebp + 0x9ba8) | 0)) | 0; // 5fbbce: lea eax, [ebp + 0x9ba8]
        R.push((R.edx >>> 0)); // 5fbbd4: push edx
        R.push((R.eax >>> 0)); // 5fbbd5: push eax
        R.call(0x9466d0, { n: 0, thisEcx: false, calleeClean: false }); // 5fbbd6: call 0x9466d0
        R.ecx = (0x104) | 0; // 5fbbdb: mov ecx, 0x104
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5fbbe0: xor eax, eax
        R.edi = (((R.ebp + 0x9cac) | 0)) | 0; // 5fbbe2: lea edi, [ebp + 0x9cac]
        R.m.w8(((R.ebp + 0x9cab) | 0) >>> 0, 0x0); // 5fbbe8: mov byte ptr [ebp + 0x9cab], 0
        R.str('rep stosd'); // 5fbbef: rep stosd dword ptr es:[edi], eax
        R.ecx = (((R.esp + 0x390) | 0)) | 0; // 5fbbf1: lea ecx, [esp + 0x390]
        R.push(0x104); // 5fbbf8: push 0x104
        R.edx = (((R.ebp + 0xa0bc) | 0)) | 0; // 5fbbfd: lea edx, [ebp + 0xa0bc]
        R.push((R.ecx >>> 0)); // 5fbc03: push ecx
        R.push((R.edx >>> 0)); // 5fbc04: push edx
        R.call(0x9466d0, { n: 0, thisEcx: false, calleeClean: false }); // 5fbc05: call 0x9466d0
        R.ecx = (0x104) | 0; // 5fbc0a: mov ecx, 0x104
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5fbc0f: xor eax, eax
        R.edi = (((R.ebp + 0xa1c0) | 0)) | 0; // 5fbc11: lea edi, [ebp + 0xa1c0]
        R.m.w8(((R.ebp + 0xa1bf) | 0) >>> 0, 0x0); // 5fbc17: mov byte ptr [ebp + 0xa1bf], 0
        R.str('rep stosd'); // 5fbc1e: rep stosd dword ptr es:[edi], eax
        R.eax = (((R.esp + 0x5a4) | 0)) | 0; // 5fbc20: lea eax, [esp + 0x5a4]
        R.push(0x104); // 5fbc27: push 0x104
        R.ecx = (((R.ebp + 0xa5d0) | 0)) | 0; // 5fbc2c: lea ecx, [ebp + 0xa5d0]
        R.push((R.eax >>> 0)); // 5fbc32: push eax
        R.push((R.ecx >>> 0)); // 5fbc33: push ecx
        R.call(0x9466d0, { n: 9, thisEcx: false, calleeClean: false }); // 5fbc34: call 0x9466d0
        R.m.w8(((R.ebp + 0xa6d3) | 0) >>> 0, 0x0); // 5fbc39: mov byte ptr [ebp + 0xa6d3], 0
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5fbc40: mov eax, dword ptr [esp + 0x44]
        R.edx = (((R.ebp + 0xa6d4) | 0)) | 0; // 5fbc44: lea edx, [ebp + 0xa6d4]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5fbc4a: add esp, 0x24
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 5fbc4d: mov dword ptr [edx], eax
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5fbc4f: mov ecx, dword ptr [esp + 0x24]
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5fbc53: mov dword ptr [edx + 4], ecx
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5fbc56: mov eax, dword ptr [esp + 0x28]
        R.m.w32(((R.edx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 5fbc5a: mov dword ptr [edx + 8], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fbc5d: mov cx, word ptr [esp + 0x2c]
        R.m.w16(((R.edx + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5fbc62: mov word ptr [edx + 0xc], cx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fbc66: mov al, byte ptr [esp + 0x2e]
        R.m.w32(((R.ebp + 0xa6e3) | 0) >>> 0, (R.ebx >>> 0)); // 5fbc6a: mov dword ptr [ebp + 0xa6e3], ebx
        R.m.w32(((R.ebp + 0xa6e7) | 0) >>> 0, (R.ebx >>> 0)); // 5fbc70: mov dword ptr [ebp + 0xa6e7], ebx
        R.m.w8(((R.edx + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5fbc76: mov byte ptr [edx + 0xe], al
        R.m.w32(((R.ebp + 0xa6eb) | 0) >>> 0, (R.ebx >>> 0)); // 5fbc79: mov dword ptr [ebp + 0xa6eb], ebx
        R.eax = (0x1) | 0; // 5fbc7f: mov eax, 1
        R.ebp = (R.pop()) | 0; // 5fbc84: pop ebp
        pc = 0x5fbce5; continue; // 5fbc85: jmp 0x5fbce5
      case 0x5fbc87:
        R.ecx = (((R.esp + 0x17c) | 0)) | 0; // 5fbc87: lea ecx, [esp + 0x17c]
        R.edx = (((R.esp + 0x7c) | 0)) | 0; // 5fbc8e: lea edx, [esp + 0x7c]
        R.push((R.ecx >>> 0)); // 5fbc92: push ecx
        R.push((R.edx >>> 0)); // 5fbc93: push edx
        R.push((R.ebx >>> 0)); // 5fbc94: push ebx
        R.push((R.ebx >>> 0)); // 5fbc95: push ebx
        R.push(0x9cf11c); // 5fbc96: push 0x9cf11c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5fbc9b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5fbca0: add esp, 0x14
        R.eax = (((R.esp + 0x17c) | 0)) | 0; // 5fbca3: lea eax, [esp + 0x17c]
        R.ecx = (((R.esp + 0x7c) | 0)) | 0; // 5fbcaa: lea ecx, [esp + 0x7c]
        R.push(0xba); // 5fbcae: push 0xba
        R.push((R.eax >>> 0)); // 5fbcb3: push eax
        pc = 0x5fbcb4; continue;
      case 0x5fbcb4:
        R.push((R.ecx >>> 0)); // 5fbcb4: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5fbcb5: call 0x90d130
        R.push((R.eax >>> 0)); // 5fbcba: push eax
        R.push(0x9870e8); // 5fbcbb: push 0x9870e8
        R.push(0xae24d0); // 5fbcc0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5fbcc5: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5fbcca: push ebx
        R.push(0xae24d0); // 5fbccb: push 0xae24d0
        R.push(0x9870e0); // 5fbcd0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5fbcd5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5fbcda: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5fbcdd: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5fbce3: xor eax, eax
        pc = 0x5fbce5; continue;
      case 0x5fbce5:
        R.ecx = (R.m.u32(((R.esp + 0x68c) | 0) >>> 0)) | 0; // 5fbce5: mov ecx, dword ptr [esp + 0x68c]
        R.edi = (R.pop()) | 0; // 5fbcec: pop edi
        R.esi = (R.pop()) | 0; // 5fbced: pop esi
        R.ebx = (R.pop()) | 0; // 5fbcee: pop ebx
        /* fs */ // 5fbcef: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x68c, 32)) | 0; // 5fbcf6: add esp, 0x68c
        return R.ret(1); // 5fbcfc: ret 4
      default: throw new Error(`f_5fb810: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
