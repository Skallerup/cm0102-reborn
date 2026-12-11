// 0x586900 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a2540=2tc, 4c08f0=2, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_586900(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x586900;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x586900:
        R.esp = (R.sub((R.esp >>> 0), 0x220, 32)) | 0; // 586900: sub esp, 0x220
        R.push((R.ebp >>> 0)); // 586906: push ebp
        R.push((R.esi >>> 0)); // 586907: push esi
        R.push((R.edi >>> 0)); // 586908: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 586909: mov edi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 58690b: mov al, 1
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 58690d: xor esi, esi
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 58690f: mov byte ptr [esp + 0x14], al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 586913: mov byte ptr [esp + 0xf], al
        R.sub(R.m.u32(((R.edi + 0x8) | 0) >>> 0), (R.esi >>> 0), 32); // 586917: cmp dword ptr [edi + 8], esi
        if (!R.zf) { pc = 0x58694c; continue; } // 58691a: jne 0x58694c
        pc = 0x58691c; continue;
      case 0x58691c:
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 58691c: lea eax, [esp + 0x2c]
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 586920: lea ecx, [esp + 0x12c]
        R.push((R.eax >>> 0)); // 586927: push eax
        R.push((R.ecx >>> 0)); // 586928: push ecx
        R.push((R.esi >>> 0)); // 586929: push esi
        R.push((R.esi >>> 0)); // 58692a: push esi
        R.push(0x9c4900); // 58692b: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 586930: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 586935: add esp, 0x14
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 586938: lea edx, [esp + 0x2c]
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 58693c: lea eax, [esp + 0x12c]
        R.push(0x81b); // 586943: push 0x81b
        R.push((R.edx >>> 0)); // 586948: push edx
        R.push((R.eax >>> 0)); // 586949: push eax
        pc = 0x586990; continue; // 58694a: jmp 0x586990
      case 0x58694c:
        R.ecx = (((R.m.u16(((R.edi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 58694c: movsx ecx, word ptr [edi + 0x36]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 586950: shl ecx, 2
        R.push((R.ecx >>> 0)); // 586953: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 586954: call 0x944e46
        R.ebp = ((R.eax >>> 0)) | 0; // 586959: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58695b: add esp, 4
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 58695e: cmp ebp, esi
        if (!R.zf) { pc = 0x5869c8; continue; } // 586960: jne 0x5869c8
        pc = 0x586962; continue;
      case 0x586962:
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 586962: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 586969: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 58696d: push edx
        R.push((R.eax >>> 0)); // 58696e: push eax
        R.push((R.esi >>> 0)); // 58696f: push esi
        R.push((R.esi >>> 0)); // 586970: push esi
        R.push(0x9c4900); // 586971: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 586976: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58697b: add esp, 0x14
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 58697e: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 586985: lea edx, [esp + 0x2c]
        R.push(0x823); // 586989: push 0x823
        R.push((R.ecx >>> 0)); // 58698e: push ecx
        R.push((R.edx >>> 0)); // 58698f: push edx
        pc = 0x586990; continue;
      case 0x586990:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 586990: call 0x90d130
        R.push((R.eax >>> 0)); // 586995: push eax
        R.push(0x9870e8); // 586996: push 0x9870e8
        R.push(0xae24d0); // 58699b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5869a0: call 0x944c9f
        R.push((R.esi >>> 0)); // 5869a5: push esi
        R.push(0xae24d0); // 5869a6: push 0xae24d0
        R.push(0x9870e0); // 5869ab: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5869b0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5869b5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 5869b8: mov dword ptr [0xb67a34], esi
        R.edi = (R.pop()) | 0; // 5869be: pop edi
        R.esi = (R.pop()) | 0; // 5869bf: pop esi
        R.ebp = (R.pop()) | 0; // 5869c0: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 5869c1: add esp, 0x220
        return R.ret(0); // 5869c7: ret 
      case 0x5869c8:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5869c8: xor ecx, ecx
        R.sub(R.m.u16(((R.edi + 0x36) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 5869ca: cmp word ptr [edi + 0x36], si
        R.push((R.ebx >>> 0)); // 5869ce: push ebx
        if (R.cLE) { pc = 0x5869e8; continue; } // 5869cf: jle 0x5869e8
        pc = 0x5869d1; continue;
      case 0x5869d1:
        R.ebx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 5869d1: mov ebx, dword ptr [edi + 0x14]
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5869d4: movsx eax, cx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5869d7: inc ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5869d8: lea edx, [eax + eax*2]
        R.edx = (R.m.u32(((R.ebx + R.edx * 2) | 0) >>> 0)) | 0; // 5869db: mov edx, dword ptr [ebx + edx*2]
        R.m.w32(((R.ebp + R.eax * 4) | 0) >>> 0, (R.edx >>> 0)); // 5869de: mov dword ptr [ebp + eax*4], edx
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x36) | 0) >>> 0), 16); // 5869e2: cmp cx, word ptr [edi + 0x36]
        if (R.cL) { pc = 0x5869d1; continue; } // 5869e6: jl 0x5869d1
        pc = 0x5869e8; continue;
      case 0x5869e8:
        R.eax = (((R.m.u16(((R.edi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 5869e8: movsx eax, word ptr [edi + 0x36]
        R.push((R.eax >>> 0)); // 5869ec: push eax
        R.push((R.ebp >>> 0)); // 5869ed: push ebp
        R.call(0x4c08f0, { n: 2, thisEcx: false, calleeClean: false }); // 5869ee: call 0x4c08f0
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5869f3: mov edx, dword ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5869f5: add esp, 8
        R.eax = (((R.esp + 0x2e) | 0)) | 0; // 5869f8: lea eax, [esp + 0x2e]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5869fc: lea ecx, [esp + 0x24]
        R.push(0x0); // 586a00: push 0
        R.push((R.eax >>> 0)); // 586a02: push eax
        R.push((R.ecx >>> 0)); // 586a03: push ecx
        R.push(0xc); // 586a04: push 0xc
        R.ecx = ((R.edi >>> 0)) | 0; // 586a06: mov ecx, edi
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 586a08: call dword ptr [edx + 0x3c]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 586a0b: mov edx, dword ptr [esp + 0x24]
        R.ebx = ((R.eax >>> 0)) | 0; // 586a0f: mov ebx, eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 586a11: mov dword ptr [esp + 0x28], ebx
        R.eax = (((R.edx + -0x1) | 0)) | 0; // 586a15: lea eax, [edx - 1]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 586a18: test ax, ax
        if (R.cL) { pc = 0x586ae6; continue; } // 586a1b: jl 0x586ae6
        pc = 0x586a21; continue;
      case 0x586a21:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 586a21: movsx eax, ax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 586a24: mov dword ptr [esp + 0x1c], eax
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 586a28: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 586a2b: lea edx, [eax + ecx*4]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 586a2e: lea ecx, [eax + 1]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 586a31: mov dword ptr [esp + 0x14], ecx
        R.ebx = (((R.ebx + R.edx * 8 + 0x1a) | 0)) | 0; // 586a35: lea ebx, [ebx + edx*8 + 0x1a]
        pc = 0x586a39; continue;
      case 0x586a39:
        R.edx = (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) << 16 >> 16)) | 0; // 586a39: movsx edx, word ptr [esp + 0x24]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 586a3e: dec edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 586a3f: cmp eax, edx
        if (!R.zf) { pc = 0x586a83; continue; } // 586a41: jne 0x586a83
        pc = 0x586a43; continue;
      case 0x586a43:
        R.sub(R.m.u16(((R.ebx) | 0) >>> 0), 0x0, 16); // 586a43: cmp word ptr [ebx], 0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 586a47: mov dword ptr [esp + 0x20], 0
        if (R.cLE) { pc = 0x586a83; continue; } // 586a4f: jle 0x586a83
        pc = 0x586a51; continue;
      case 0x586a51:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 586a51: mov ecx, dword ptr [esp + 0x18]
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 586a55: movsx eax, si
        R.push((R.ecx >>> 0)); // 586a58: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 586a59: mov ecx, dword ptr [edi + 8]
        R.eax = (R.m.u32(((R.ebp + R.eax * 4) | 0) >>> 0)) | 0; // 586a5c: mov eax, dword ptr [ebp + eax*4]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 586a60: inc esi
        R.push((R.eax >>> 0)); // 586a61: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 586a62: call 0x4a2540
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 586a67: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 586a6b: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 586a6d: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 586a71: mov eax, dword ptr [esp + 0x20]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 586a75: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebx) | 0) >>> 0), 16); // 586a76: cmp ax, word ptr [ebx]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 586a79: mov dword ptr [esp + 0x20], eax
        if (R.cL) { pc = 0x586a51; continue; } // 586a7d: jl 0x586a51
        pc = 0x586a7f; continue;
      case 0x586a7f:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 586a7f: mov eax, dword ptr [esp + 0x1c]
        pc = 0x586a83; continue;
      case 0x586a83:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 586a83: mov dl, byte ptr [esp + 0x13]
        R.sub(R.m.u16(((R.ebx) | 0) >>> 0), 0x0, 16); // 586a87: cmp word ptr [ebx], 0
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 586a8b: mov byte ptr [esp + 0x18], dl
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 586a8f: mov dword ptr [esp + 0x20], 0
        if (R.cLE) { pc = 0x586acb; continue; } // 586a97: jle 0x586acb
        pc = 0x586a99; continue;
      case 0x586a99:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 586a99: mov ecx, dword ptr [esp + 0x18]
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 586a9d: movsx eax, si
        R.push((R.ecx >>> 0)); // 586aa0: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 586aa1: mov ecx, dword ptr [edi + 8]
        R.eax = (R.m.u32(((R.ebp + R.eax * 4) | 0) >>> 0)) | 0; // 586aa4: mov eax, dword ptr [ebp + eax*4]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 586aa8: inc esi
        R.push((R.eax >>> 0)); // 586aa9: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 586aaa: call 0x4a2540
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 586aaf: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 586ab3: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 586ab5: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 586ab9: mov eax, dword ptr [esp + 0x20]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 586abd: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebx) | 0) >>> 0), 16); // 586abe: cmp ax, word ptr [ebx]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 586ac1: mov dword ptr [esp + 0x20], eax
        if (R.cL) { pc = 0x586a99; continue; } // 586ac5: jl 0x586a99
        pc = 0x586ac7; continue;
      case 0x586ac7:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 586ac7: mov eax, dword ptr [esp + 0x1c]
        pc = 0x586acb; continue;
      case 0x586acb:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 586acb: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 586acf: dec eax
        R.ebx = (R.sub((R.ebx >>> 0), 0x68, 32)) | 0; // 586ad0: sub ebx, 0x68
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 586ad3: dec ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 586ad4: mov dword ptr [esp + 0x1c], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 586ad8: mov dword ptr [esp + 0x14], ecx
        if (!R.zf) { pc = 0x586a39; continue; } // 586adc: jne 0x586a39
        pc = 0x586ae2; continue;
      case 0x586ae2:
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 586ae2: mov ebx, dword ptr [esp + 0x28]
        pc = 0x586ae6; continue;
      case 0x586ae6:
        R.push((R.ebx >>> 0)); // 586ae6: push ebx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 586ae7: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 586aec: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x2); // 586aef: mov dword ptr [esp + 0x14], 2
        pc = 0x586af7; continue;
      case 0x586af7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 586af7: mov dl, byte ptr [esp + 0x13]
        R.ebx = (0x4) | 0; // 586afb: mov ebx, 4
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 586b00: mov al, dl
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 586b02: mov byte ptr [esp + 0x18], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 586b06: add al, bl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 586b08: mov byte ptr [esp + 0x13], al
        pc = 0x586b0c; continue;
      case 0x586b0c:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 586b0c: mov ecx, dword ptr [esp + 0x18]
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 586b10: movsx eax, si
        R.push((R.ecx >>> 0)); // 586b13: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 586b14: mov ecx, dword ptr [edi + 8]
        R.eax = (R.m.u32(((R.ebp + R.eax * 4) | 0) >>> 0)) | 0; // 586b17: mov eax, dword ptr [ebp + eax*4]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 586b1b: inc esi
        R.push((R.eax >>> 0)); // 586b1c: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 586b1d: call 0x4a2540
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 586b22: dec ebx
        if (!R.zf) { pc = 0x586b0c; continue; } // 586b23: jne 0x586b0c
        pc = 0x586b25; continue;
      case 0x586b25:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 586b25: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 586b29: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 586b2a: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x586af7; continue; } // 586b2e: jne 0x586af7
        pc = 0x586b30; continue;
      case 0x586b30:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x2); // 586b30: mov dword ptr [esp + 0x14], 2
        pc = 0x586b38; continue;
      case 0x586b38:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 586b38: mov dl, byte ptr [esp + 0x13]
        R.ebx = (0x8) | 0; // 586b3c: mov ebx, 8
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 586b41: mov al, dl
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 586b43: mov byte ptr [esp + 0x18], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 586b47: add al, bl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 586b49: mov byte ptr [esp + 0x13], al
        pc = 0x586b4d; continue;
      case 0x586b4d:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 586b4d: mov ecx, dword ptr [esp + 0x18]
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 586b51: movsx eax, si
        R.push((R.ecx >>> 0)); // 586b54: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 586b55: mov ecx, dword ptr [edi + 8]
        R.eax = (R.m.u32(((R.ebp + R.eax * 4) | 0) >>> 0)) | 0; // 586b58: mov eax, dword ptr [ebp + eax*4]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 586b5c: inc esi
        R.push((R.eax >>> 0)); // 586b5d: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 586b5e: call 0x4a2540
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 586b63: dec ebx
        if (!R.zf) { pc = 0x586b4d; continue; } // 586b64: jne 0x586b4d
        pc = 0x586b66; continue;
      case 0x586b66:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 586b66: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 586b6a: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 586b6b: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x586b38; continue; } // 586b6f: jne 0x586b38
        pc = 0x586b71; continue;
      case 0x586b71:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 586b71: mov ax, word ptr [edi + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | (((R.incdec(((R.eax >>> 0) & 0xffff), -1, 16)) & 0xffff) << 0)) | 0; // 586b75: dec ax
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 586b77: test ax, ax
        if (R.cL) { pc = 0x586bec; continue; } // 586b7a: jl 0x586bec
        pc = 0x586b7c; continue;
      case 0x586b7c:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 586b7c: movsx ecx, ax
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 586b7f: lea edx, [ecx + ecx*2]
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 586b82: lea eax, [ecx + edx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 586b85: shl eax, 3
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 586b88: inc ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 586b89: mov dword ptr [esp + 0x1c], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 586b8d: mov dword ptr [esp + 0x14], ecx
        pc = 0x586b91; continue;
      case 0x586b91:
        R.edx = (R.m.u32(((R.edi + 0xa3) | 0) >>> 0)) | 0; // 586b91: mov edx, dword ptr [edi + 0xa3]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 586b97: mov cl, byte ptr [esp + 0x13]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 586b9b: xor ebx, ebx
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 586b9d: mov byte ptr [esp + 0x18], cl
        R.sub(R.m.u16(((R.edx + R.eax + 0x1a) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 586ba1: cmp word ptr [edx + eax + 0x1a], bx
        if (R.cLE) { pc = 0x586bda; continue; } // 586ba6: jle 0x586bda
        pc = 0x586ba8; continue;
      case 0x586ba8:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 586ba8: mov ecx, dword ptr [esp + 0x18]
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 586bac: movsx eax, si
        R.push((R.ecx >>> 0)); // 586baf: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 586bb0: mov ecx, dword ptr [edi + 8]
        R.eax = (R.m.u32(((R.ebp + R.eax * 4) | 0) >>> 0)) | 0; // 586bb3: mov eax, dword ptr [ebp + eax*4]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 586bb7: inc esi
        R.push((R.eax >>> 0)); // 586bb8: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 586bb9: call 0x4a2540
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 586bbe: mov al, byte ptr [esp + 0x13]
        R.edx = (R.m.u32(((R.edi + 0xa3) | 0) >>> 0)) | 0; // 586bc2: mov edx, dword ptr [edi + 0xa3]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 586bc8: inc al
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 586bca: inc ebx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 586bcb: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 586bcf: mov eax, dword ptr [esp + 0x1c]
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.edx + R.eax + 0x1a) | 0) >>> 0), 16); // 586bd3: cmp bx, word ptr [edx + eax + 0x1a]
        if (R.cL) { pc = 0x586ba8; continue; } // 586bd8: jl 0x586ba8
        pc = 0x586bda; continue;
      case 0x586bda:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 586bda: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.sub((R.eax >>> 0), 0x68, 32)) | 0; // 586bde: sub eax, 0x68
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 586be1: dec ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 586be2: mov dword ptr [esp + 0x1c], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 586be6: mov dword ptr [esp + 0x14], ecx
        if (!R.zf) { pc = 0x586b91; continue; } // 586bea: jne 0x586b91
        pc = 0x586bec; continue;
      case 0x586bec:
        R.push((R.ebp >>> 0)); // 586bec: push ebp
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 586bed: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 586bf2: add esp, 4
        R.ebx = (R.pop()) | 0; // 586bf5: pop ebx
        R.edi = (R.pop()) | 0; // 586bf6: pop edi
        R.esi = (R.pop()) | 0; // 586bf7: pop esi
        R.ebp = (R.pop()) | 0; // 586bf8: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 586bf9: add esp, 0x220
        return R.ret(0); // 586bff: ret 
      default: throw new Error(`f_586900: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
