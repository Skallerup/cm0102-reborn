// 0x6827d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 682b30=1tc, 683210=2t, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6827d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6827d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x6827d0:
        R.esp = (R.sub((R.esp >>> 0), 0x4c, 32)) | 0; // 6827d0: sub esp, 0x4c
        R.push((R.ebx >>> 0)); // 6827d3: push ebx
        R.push((R.ebp >>> 0)); // 6827d4: push ebp
        R.push((R.esi >>> 0)); // 6827d5: push esi
        R.push((R.edi >>> 0)); // 6827d6: push edi
        R.edi = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 6827d7: mov edi, dword ptr [esp + 0x60]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6827db: xor ebp, ebp
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6827dd: test edi, edi
        R.ebx = ((R.ecx >>> 0)) | 0; // 6827df: mov ebx, ecx
        if (!R.zf) { pc = 0x6827ef; continue; } // 6827e1: jne 0x6827ef
        pc = 0x6827e3; continue;
      case 0x6827e3:
        R.eax = (R.m.u32(((R.ebx + 0xb1) | 0) >>> 0)) | 0; // 6827e3: mov eax, dword ptr [ebx + 0xb1]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 6827e9: mov dword ptr [esp + 0x60], eax
        R.edi = ((R.eax >>> 0)) | 0; // 6827ed: mov edi, eax
        pc = 0x6827ef; continue;
      case 0x6827ef:
        R.sub(R.m.u16(((R.ebx + 0xa7) | 0) >>> 0), 0xffff, 16); // 6827ef: cmp word ptr [ebx + 0xa7], -1
        if (!R.zf) { pc = 0x682816; continue; } // 6827f7: jne 0x682816
        pc = 0x6827f9; continue;
      case 0x6827f9:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6827f9: mov ax, word ptr [ebx + 0x3e]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6827fd: test ax, ax
        if (R.cLE) { pc = 0x682816; continue; } // 682800: jle 0x682816
        pc = 0x682802; continue;
      case 0x682802:
        R.ecx = (R.m.u32(((R.ebx + 0x45) | 0) >>> 0)) | 0; // 682802: mov ecx, dword ptr [ebx + 0x45]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 682805: test ecx, ecx
        if (R.zf) { pc = 0x682816; continue; } // 682807: je 0x682816
        pc = 0x682809; continue;
      case 0x682809:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 682809: dec eax
        { const p = BigInt(((R.m.u16(((R.ebx + 0x3c) | 0) >>> 0)) << 16 >> 16)) * BigInt(((((R.eax >>> 0) & 0xffff)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 68280a: imul ax, word ptr [ebx + 0x3c]
        R.m.w16(((R.ebx + 0xa7) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68280f: mov word ptr [ebx + 0xa7], ax
        pc = 0x682816; continue;
      case 0x682816:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 682816: test edi, edi
        if (R.zf) { pc = 0x682b1f; continue; } // 682818: je 0x682b1f
        pc = 0x68281e; continue;
      case 0x68281e:
        R.m.w32(((0xb679fc) | 0) >>> 0, (R.ebx >>> 0)); // 68281e: mov dword ptr [0xb679fc], ebx
        R.esi = (R.m.u32(((R.ebx + 0xad) | 0) >>> 0)) | 0; // 682824: mov esi, dword ptr [ebx + 0xad]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 68282a: xor cl, cl
        R.edx = ((R.edx & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 68282c: mov dl, 6
        pc = 0x68282e; continue;
      case 0x68282e:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 68282e: test esi, esi
        if (!R.zf) { pc = 0x682842; continue; } // 682830: jne 0x682842
        pc = 0x682832; continue;
      case 0x682832:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 682832: movsx eax, cl
        R.sub(R.m.u8(((R.eax + R.ebx + 0xc5) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 682835: cmp byte ptr [eax + ebx + 0xc5], dl
        if (R.zf) { pc = 0x682aa8; continue; } // 68283c: je 0x682aa8
        pc = 0x682842; continue;
      case 0x682842:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 682842: movsx eax, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.ebx + 0xc5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 682845: mov al, byte ptr [eax + ebx + 0xc5]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 68284c: test al, al
        if (R.zf) { pc = 0x68287c; continue; } // 68284e: je 0x68287c
        pc = 0x682850; continue;
      case 0x682850:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 682850: cmp al, 4
        if (!R.zf) { pc = 0x682862; continue; } // 682852: jne 0x682862
        pc = 0x682854; continue;
      case 0x682854:
        R.sub(R.m.u16(((R.ebx + 0x3e) | 0) >>> 0), 0x0, 16); // 682854: cmp word ptr [ebx + 0x3e], 0
        if (R.zf) { pc = 0x682862; continue; } // 682859: je 0x682862
        pc = 0x68285b; continue;
      case 0x68285b:
        R.eax = (R.m.u32(((R.edi + 0x5) | 0) >>> 0)) | 0; // 68285b: mov eax, dword ptr [edi + 5]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68285e: test eax, eax
        if (!R.zf) { pc = 0x68286b; continue; } // 682860: jne 0x68286b
        pc = 0x682862; continue;
      case 0x682862:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 682862: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 682864: cmp cl, 4
        if (R.cL) { pc = 0x68282e; continue; } // 682867: jl 0x68282e
        pc = 0x682869; continue;
      case 0x682869:
        pc = 0x68287c; continue; // 682869: jmp 0x68287c
      case 0x68286b:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 68286b: test cl, cl
        if (!R.zf) { pc = 0x682874; continue; } // 68286d: jne 0x682874
        pc = 0x68286f; continue;
      case 0x68286f:
        R.ebp = (0x1) | 0; // 68286f: mov ebp, 1
        pc = 0x682874; continue;
      case 0x682874:
        R.push((R.edi >>> 0)); // 682874: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 682875: mov ecx, ebx
        R.call(0x682b30, { n: 1, thisEcx: true, calleeClean: true }); // 682877: call 0x682b30
        pc = 0x68287c; continue;
      case 0x68287c:
        R.ecx = (R.m.u32(((R.ebx + 0xa3) | 0) >>> 0)) | 0; // 68287c: mov ecx, dword ptr [ebx + 0xa3]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 682882: test ebp, ebp
        R.m.w32(((0xb67a00) | 0) >>> 0, (R.ecx >>> 0)); // 682884: mov dword ptr [0xb67a00], ecx
        if (R.zf) { pc = 0x682a9a; continue; } // 68288a: je 0x682a9a
        pc = 0x682890; continue;
      case 0x682890:
        R.edx = (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 682890: movsx edx, word ptr [ebx + 0x3e]
        R.push(0x683410); // 682894: push 0x683410
        R.push(0x3b); // 682899: push 0x3b
        R.push((R.edx >>> 0)); // 68289b: push edx
        R.push((R.edi >>> 0)); // 68289c: push edi
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 68289d: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6828a2: add esp, 0x10
        pc = 0x6828a5; continue;
      case 0x6828a5:
        R.ecx = (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6828a5: movsx ecx, word ptr [ebx + 0x3e]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6828a9: xor eax, eax
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6828ab: dec ecx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6828ac: test ecx, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6828ae: mov dword ptr [esp + 0x1c], eax
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6828b2: mov byte ptr [esp + 0x13], al
        if (R.cLE) { pc = 0x682ac1; continue; } // 6828b6: jle 0x682ac1
        pc = 0x6828bc; continue;
      case 0x6828bc:
        R.edx = (((R.eax * 8) | 0)) | 0; // 6828bc: lea edx, [eax*8]
        R.ecx = (R.m.u32(((R.ebx + 0xb1) | 0) >>> 0)) | 0; // 6828c3: mov ecx, dword ptr [ebx + 0xb1]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6828c9: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 6828cb: lea edx, [eax + edx*4]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 6828ce: lea esi, [eax + edx*2]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 6828d1: mov dword ptr [esp + 0x14], esi
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6828d5: add esi, ecx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6828d7: inc eax
        R.edx = (((R.eax * 8) | 0)) | 0; // 6828d8: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6828df: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 6828e1: lea edx, [eax + edx*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6828e4: lea eax, [eax + edx*2]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6828e7: mov dword ptr [esp + 0x18], eax
        R.edi = (((R.eax + R.ecx) | 0)) | 0; // 6828eb: lea edi, [eax + ecx]
        R.eax = (R.m.u32(((0xb679fc) | 0) >>> 0)) | 0; // 6828ee: mov eax, dword ptr [0xb679fc]
        R.ebp = (R.m.u32(((R.eax + 0xad) | 0) >>> 0)) | 0; // 6828f3: mov ebp, dword ptr [eax + 0xad]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6828f9: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6828fb: test eax, eax
        if (R.zf) { pc = 0x68294f; continue; } // 6828fd: je 0x68294f
        pc = 0x6828ff; continue;
      case 0x6828ff:
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), 0x0, 32); // 6828ff: cmp dword ptr [edi], 0
        if (R.zf) { pc = 0x68294f; continue; } // 682902: je 0x68294f
        pc = 0x682904; continue;
      case 0x682904:
        R.eax = (R.m.u32(((0xb67a00) | 0) >>> 0)) | 0; // 682904: mov eax, dword ptr [0xb67a00]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 682909: test eax, eax
        if (R.zf) { pc = 0x682925; continue; } // 68290b: je 0x682925
        pc = 0x68290d; continue;
      case 0x68290d:
        R.push((R.edi >>> 0)); // 68290d: push edi
        R.push((R.esi >>> 0)); // 68290e: push esi
        R.callInd((R.eax >>> 0)); // 68290f: call eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 682911: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 682914: test eax, eax
        if (R.zf) { pc = 0x682925; continue; } // 682916: je 0x682925
        pc = 0x682918; continue;
      case 0x682918:
        R.push((R.edi >>> 0)); // 682918: push edi
        R.push((R.esi >>> 0)); // 682919: push esi
        R.callInd(R.m.u32(((0xb67a00) | 0) >>> 0)); // 68291a: call dword ptr [0xb67a00]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 682920: add esp, 8
        pc = 0x68294b; continue; // 682923: jmp 0x68294b
      case 0x682925:
        R.eax = (((R.ebp * 8) | 0)) | 0; // 682925: lea eax, [ebp*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 68292c: sub eax, ebp
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 68292e: shl eax, 1
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + R.esi + 0x19) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 682930: mov cx, word ptr [eax + esi + 0x19]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.edi + 0x19) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 682935: mov dx, word ptr [eax + edi + 0x19]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 68293a: cmp cx, dx
        if (R.zf) { pc = 0x6829ed; continue; } // 68293d: je 0x6829ed
        pc = 0x682943; continue;
      case 0x682943:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 682943: movsx eax, dx
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 682946: movsx ecx, cx
        pc = 0x682949; continue;
      case 0x682949:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 682949: sub eax, ecx
        pc = 0x68294b; continue;
      case 0x68294b:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68294b: test eax, eax
        if (!R.zf) { pc = 0x6829be; continue; } // 68294d: jne 0x6829be
        pc = 0x68294f; continue;
      case 0x68294f:
        R.eax = (R.m.u32(((R.ebx + 0xb1) | 0) >>> 0)) | 0; // 68294f: mov eax, dword ptr [ebx + 0xb1]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 682955: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 682959: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 68295d: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 68295f: add ecx, eax
        R.push((R.edx >>> 0)); // 682961: push edx
        R.push((R.ecx >>> 0)); // 682962: push ecx
        R.call(0x683210, { n: 2, thisEcx: true, calleeClean: false }); // 682963: call 0x683210
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 682968: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68296b: test eax, eax
        if (R.cLE) { pc = 0x6829be; continue; } // 68296d: jle 0x6829be
        pc = 0x68296f; continue;
      case 0x68296f:
        R.eax = (R.m.u32(((R.ebx + 0xb1) | 0) >>> 0)) | 0; // 68296f: mov eax, dword ptr [ebx + 0xb1]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 682975: mov edx, dword ptr [esp + 0x14]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 682979: add edx, eax
        R.ecx = (0xe) | 0; // 68297b: mov ecx, 0xe
        R.esi = ((R.edx >>> 0)) | 0; // 682980: mov esi, edx
        R.edi = (((R.esp + 0x20) | 0)) | 0; // 682982: lea edi, [esp + 0x20]
        R.str('rep movsd'); // 682986: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 682988: mov ebp, dword ptr [esp + 0x18]
        R.ecx = (0xe) | 0; // 68298c: mov ecx, 0xe
        R.str('movsw'); // 682991: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 682993: movsb byte ptr es:[edi], byte ptr [esi]
        R.esi = (((R.eax + R.ebp) | 0)) | 0; // 682994: lea esi, [eax + ebp]
        R.edi = ((R.edx >>> 0)) | 0; // 682997: mov edi, edx
        R.str('rep movsd'); // 682999: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 68299b: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 68299d: movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = (R.m.u32(((R.ebx + 0xb1) | 0) >>> 0)) | 0; // 68299e: mov eax, dword ptr [ebx + 0xb1]
        R.edi = ((R.ebp >>> 0)) | 0; // 6829a4: mov edi, ebp
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6829a6: add edi, eax
        R.ecx = (0xe) | 0; // 6829a8: mov ecx, 0xe
        R.esi = (((R.esp + 0x20) | 0)) | 0; // 6829ad: lea esi, [esp + 0x20]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 6829b1: mov dword ptr [esp + 0x1c], 1
        R.str('rep movsd'); // 6829b9: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 6829bb: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 6829bd: movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x6829be; continue;
      case 0x6829be:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6829be: mov al, byte ptr [esp + 0x13]
        R.ecx = (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6829c2: movsx ecx, word ptr [ebx + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6829c6: inc al
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6829c8: dec ecx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6829c9: mov byte ptr [esp + 0x13], al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6829cd: movsx eax, al
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6829d0: cmp eax, ecx
        if (R.cL) { pc = 0x6828bc; continue; } // 6829d2: jl 0x6828bc
        pc = 0x6829d8; continue;
      case 0x6829d8:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6829d8: mov eax, dword ptr [esp + 0x1c]
        R.edi = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 6829dc: mov edi, dword ptr [esp + 0x60]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6829e0: test eax, eax
        if (!R.zf) { pc = 0x6828a5; continue; } // 6829e2: jne 0x6828a5
        pc = 0x6829e8; continue;
      case 0x6829e8:
        pc = 0x682ac1; continue; // 6829e8: jmp 0x682ac1
      case 0x6829ed:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6829ed: mov cl, byte ptr [eax + esi + 0x11]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6829f1: test cl, cl
        if (!R.zf) { pc = 0x682a1a; continue; } // 6829f3: jne 0x682a1a
        pc = 0x6829f5; continue;
      case 0x6829f5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6829f5: mov cl, byte ptr [eax + edi + 0x11]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6829f9: test cl, cl
        if (!R.zf) { pc = 0x682a1a; continue; } // 6829fb: jne 0x682a1a
        pc = 0x6829fd; continue;
      case 0x6829fd:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6829fd: mov esi, dword ptr [esi]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6829ff: test esi, esi
        if (R.zf) { pc = 0x68294f; continue; } // 682a01: je 0x68294f
        pc = 0x682a07; continue;
      case 0x682a07:
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 682a07: mov edi, dword ptr [edi]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 682a09: test edi, edi
        if (R.zf) { pc = 0x68294f; continue; } // 682a0b: je 0x68294f
        pc = 0x682a11; continue;
      case 0x682a11:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 682a11: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 682a13: mov ecx, dword ptr [edi]
        pc = 0x682949; continue; // 682a15: jmp 0x682949
      case 0x682a1a:
        R.edx = (R.m.u32(((0xb679fc) | 0) >>> 0)) | 0; // 682a1a: mov edx, dword ptr [0xb679fc]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 682a20: xor ecx, ecx
        R.eax = (((R.m.u16(((R.edx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 682a22: movsx eax, word ptr [edx + 0x3e]
        R.edx = (((R.eax + -0x1) | 0)) | 0; // 682a26: lea edx, [eax - 1]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 682a29: test edx, edx
        if (R.cLE) { pc = 0x68294f; continue; } // 682a2b: jle 0x68294f
        pc = 0x682a31; continue;
      case 0x682a31:
        R.esi = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 682a31: mov esi, dword ptr [esi + 5]
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 682a34: mov edi, dword ptr [edi]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 682a36: xor eax, eax
        pc = 0x682a38; continue;
      case 0x682a38:
        R.ebp = (((R.eax * 8) | 0)) | 0; // 682a38: lea ebp, [eax*8]
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 682a3f: sub ebp, eax
        R.sub(R.m.u32(((R.esi + R.ebp * 2) | 0) >>> 0), (R.edi >>> 0), 32); // 682a41: cmp dword ptr [esi + ebp*2], edi
        if (R.zf) { pc = 0x682a53; continue; } // 682a44: je 0x682a53
        pc = 0x682a46; continue;
      case 0x682a46:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 682a46: inc ecx
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 682a47: movsx eax, cx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 682a4a: cmp eax, edx
        if (R.cL) { pc = 0x682a38; continue; } // 682a4c: jl 0x682a38
        pc = 0x682a4e; continue;
      case 0x682a4e:
        pc = 0x68294f; continue; // 682a4e: jmp 0x68294f
      case 0x682a53:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 682a53: movsx eax, cx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 682a56: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 682a5d: sub ecx, eax
        R.eax = (((R.esi + R.ecx * 2) | 0)) | 0; // 682a5f: lea eax, [esi + ecx*2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 682a62: test eax, eax
        if (R.zf) { pc = 0x68294f; continue; } // 682a64: je 0x68294f
        pc = 0x682a6a; continue;
      case 0x682a6a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 682a6a: mov cl, byte ptr [eax + 5]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 682a6d: mov dl, byte ptr [eax + 7]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 682a70: cmp cl, dl
        if (!R.cLE) { pc = 0x6829be; continue; } // 682a72: jg 0x6829be
        pc = 0x682a78; continue;
      case 0x682a78:
        if (R.cL) { pc = 0x6829be; continue; } // 682a78: jl 0x6829be
        pc = 0x682a7e; continue;
      case 0x682a7e:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 682a7e: mov cx, word ptr [eax + 8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 682a82: mov ax, word ptr [eax + 0xa]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 682a86: cmp cx, ax
        if (!R.cLE) { pc = 0x6829be; continue; } // 682a89: jg 0x6829be
        pc = 0x682a8f; continue;
      case 0x682a8f:
        if (R.cL) { pc = 0x6829be; continue; } // 682a8f: jl 0x6829be
        pc = 0x682a95; continue;
      case 0x682a95:
        pc = 0x68294f; continue; // 682a95: jmp 0x68294f
      case 0x682a9a:
        R.edx = (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 682a9a: movsx edx, word ptr [ebx + 0x3e]
        R.push(0x683210); // 682a9e: push 0x683210
        R.push(0x3b); // 682aa3: push 0x3b
        R.push((R.edx >>> 0)); // 682aa5: push edx
        pc = 0x682ab8; continue; // 682aa6: jmp 0x682ab8
      case 0x682aa8:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 682aa8: test esi, esi
        if (!R.zf) { pc = 0x682ac1; continue; } // 682aaa: jne 0x682ac1
        pc = 0x682aac; continue;
      case 0x682aac:
        R.eax = (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 682aac: movsx eax, word ptr [ebx + 0x3e]
        R.push(0x683210); // 682ab0: push 0x683210
        R.push(0x3b); // 682ab5: push 0x3b
        R.push((R.eax >>> 0)); // 682ab7: push eax
        pc = 0x682ab8; continue;
      case 0x682ab8:
        R.push((R.edi >>> 0)); // 682ab8: push edi
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 682ab9: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 682abe: add esp, 0x10
        pc = 0x682ac1; continue;
      case 0x682ac1:
        R.sub(R.m.u8(((R.ebx + 0x44) | 0) >>> 0), 0xfe, 8); // 682ac1: cmp byte ptr [ebx + 0x44], 0xfe
        if (R.zf) { pc = 0x682b1f; continue; } // 682ac5: je 0x682b1f
        pc = 0x682ac7; continue;
      case 0x682ac7:
        R.eax = (R.m.u32(((R.ebx + 0xad) | 0) >>> 0)) | 0; // 682ac7: mov eax, dword ptr [ebx + 0xad]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 682acd: test eax, eax
        if (!R.zf) { pc = 0x682b1f; continue; } // 682acf: jne 0x682b1f
        pc = 0x682ad1; continue;
      case 0x682ad1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 682ad1: xor cl, cl
        R.sub(R.m.u16(((R.ebx + 0x3e) | 0) >>> 0), 0x0, 16); // 682ad3: cmp word ptr [ebx + 0x3e], 0
        if (R.cLE) { pc = 0x682b1f; continue; } // 682ad8: jle 0x682b1f
        pc = 0x682ada; continue;
      case 0x682ada:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 682ada: movsx eax, cl
        R.edx = (((R.eax * 8) | 0)) | 0; // 682add: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 682ae4: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 682ae6: lea edx, [eax + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 682ae9: add eax, edi
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 682aeb: lea eax, [eax + edx*2]
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 682aee: mov byte ptr [eax + 4], cl
        R.esi = (R.m.u32(((R.eax + 0x9) | 0) >>> 0)) | 0; // 682af1: mov esi, dword ptr [eax + 9]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 682af4: test esi, esi
        if (R.zf) { pc = 0x682b13; continue; } // 682af6: je 0x682b13
        pc = 0x682af8; continue;
      case 0x682af8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 682af8: mov al, byte ptr [eax + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 682afb: test al, al
        if (R.cLE) { pc = 0x682b13; continue; } // 682afd: jle 0x682b13
        pc = 0x682aff; continue;
      case 0x682aff:
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 682aff: movsx dx, al
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ebx + 0xa7) | 0) >>> 0), 16); // 682b03: cmp dx, word ptr [ebx + 0xa7]
        if (!R.cLE) { pc = 0x682b13; continue; } // 682b0a: jg 0x682b13
        pc = 0x682b0c; continue;
      case 0x682b0c:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 682b0c: movsx eax, al
        R.m.w8(((R.eax + R.esi + -0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 682b0f: mov byte ptr [eax + esi - 1], cl
        pc = 0x682b13; continue;
      case 0x682b13:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 682b13: inc cl
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 682b15: movsx dx, cl
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x3e) | 0) >>> 0), 16); // 682b19: cmp dx, word ptr [ebx + 0x3e]
        if (R.cL) { pc = 0x682ada; continue; } // 682b1d: jl 0x682ada
        pc = 0x682b1f; continue;
      case 0x682b1f:
        R.edi = (R.pop()) | 0; // 682b1f: pop edi
        R.esi = (R.pop()) | 0; // 682b20: pop esi
        R.ebp = (R.pop()) | 0; // 682b21: pop ebp
        R.eax = (0x1) | 0; // 682b22: mov eax, 1
        R.ebx = (R.pop()) | 0; // 682b27: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x4c, 32)) | 0; // 682b28: add esp, 0x4c
        return R.ret(1); // 682b2b: ret 4
      default: throw new Error(`f_6827d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
