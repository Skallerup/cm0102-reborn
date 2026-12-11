// 0x917830 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 6826d0=1tc, 68b100=22tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_917830(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x917830;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x917830:
        R.push(0xffffffff); // 917830: push -1
        R.push(0x96591e); // 917832: push 0x96591e
        R.eax = (0) | 0; // 917837: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 91783d: push eax
        /* fs */ // 91783e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x41c, 32)) | 0; // 917845: sub esp, 0x41c
        R.push((R.ebx >>> 0)); // 91784b: push ebx
        R.push((R.ebp >>> 0)); // 91784c: push ebp
        R.push((R.esi >>> 0)); // 91784d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 91784e: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 917850: mov al, 3
        R.push((R.edi >>> 0)); // 917852: push edi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xba) | 0) >>> 0)) & 0xff) << 0)) | 0; // 917853: mov cl, byte ptr [esi + 0xba]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 917859: mov bl, byte ptr [esi + 0x30]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 91785c: sub al, cl
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 91785e: mov byte ptr [esp + 0x1c], bl
        R.push(0x18); // 917862: push 0x18
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x1); // 917864: mov byte ptr [esp + 0x14], 1
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, 0x2); // 917869: mov byte ptr [esp + 0x15], 2
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0x3); // 91786e: mov byte ptr [esp + 0x16], 3
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x0); // 917873: mov byte ptr [esp + 0x17], 0
        R.m.w8(((R.esp + 0x1d) | 0) >>> 0, 0x0); // 917878: mov byte ptr [esp + 0x1d], 0
        R.m.w8(((R.esp + 0x1e) | 0) >>> 0, 0x0); // 91787d: mov byte ptr [esp + 0x1e], 0
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, 0x0); // 917882: mov byte ptr [esp + 0x1f], 0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 917887: sub bl, 3
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 91788a: mov byte ptr [esp + 0x1c], al
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 91788e: call 0x944e46
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 917893: xor edi, edi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 917895: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 917898: cmp eax, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 91789a: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x917901; continue; } // 91789e: jne 0x917901
        pc = 0x9178a0; continue;
      case 0x9178a0:
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 9178a0: lea ecx, [esp + 0x2c]
        R.edx = (((R.esp + 0x22c) | 0)) | 0; // 9178a4: lea edx, [esp + 0x22c]
        R.push((R.ecx >>> 0)); // 9178ab: push ecx
        R.push((R.edx >>> 0)); // 9178ac: push edx
        R.push((R.edi >>> 0)); // 9178ad: push edi
        R.push((R.edi >>> 0)); // 9178ae: push edi
        R.push(0xad4850); // 9178af: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 9178b4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9178b9: add esp, 0x14
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 9178bc: lea eax, [esp + 0x2c]
        R.ecx = (((R.esp + 0x22c) | 0)) | 0; // 9178c0: lea ecx, [esp + 0x22c]
        R.push(0x723); // 9178c7: push 0x723
        R.push((R.eax >>> 0)); // 9178cc: push eax
        R.push((R.ecx >>> 0)); // 9178cd: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 9178ce: call 0x90d130
        R.push((R.eax >>> 0)); // 9178d3: push eax
        R.push(0x9870e8); // 9178d4: push 0x9870e8
        R.push(0xae24d0); // 9178d9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 9178de: call 0x944c9f
        R.push((R.edi >>> 0)); // 9178e3: push edi
        R.push(0xae24d0); // 9178e4: push 0xae24d0
        R.push(0x9870e0); // 9178e9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 9178ee: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 9178f3: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 9178f6: mov dword ptr [0xb67a34], edi
        pc = 0x917a78; continue; // 9178fc: jmp 0x917a78
      case 0x917901:
        R.ebp = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 917901: movsx ebp, bl
        R.ebx = ((R.eax >>> 0)) | 0; // 917904: mov ebx, eax
        pc = 0x917906; continue;
      case 0x917906:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 917906: mov edx, dword ptr [esi + 0xc]
        R.push((R.edi >>> 0)); // 917909: push edi
        R.ecx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 91790a: mov ecx, dword ptr [edx + ebp*4]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 91790d: call 0x6826d0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 917912: mov eax, dword ptr [eax]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 917914: inc edi
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 917915: mov dword ptr [ebx], eax
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 917917: add ebx, 4
        R.sub((R.edi >>> 0), 0x2, 32); // 91791a: cmp edi, 2
        if (R.cL) { pc = 0x917906; continue; } // 91791d: jl 0x917906
        pc = 0x91791f; continue;
      case 0x91791f:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 91791f: mov ecx, dword ptr [esp + 0x14]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 917923: xor edi, edi
        R.ebx = (((R.ecx + 0x8) | 0)) | 0; // 917925: lea ebx, [ecx + 8]
        pc = 0x917928; continue;
      case 0x917928:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 917928: mov edx, dword ptr [esi + 0xc]
        R.push((R.edi >>> 0)); // 91792b: push edi
        R.ecx = (R.m.u32(((R.edx + R.ebp * 4 + 0x4) | 0) >>> 0)) | 0; // 91792c: mov ecx, dword ptr [edx + ebp*4 + 4]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 917930: call 0x6826d0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 917935: mov eax, dword ptr [eax]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 917937: inc edi
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 917938: mov dword ptr [ebx], eax
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 91793a: add ebx, 4
        R.sub((R.edi >>> 0), 0x2, 32); // 91793d: cmp edi, 2
        if (R.cL) { pc = 0x917928; continue; } // 917940: jl 0x917928
        pc = 0x917942; continue;
      case 0x917942:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 917942: mov ecx, dword ptr [esp + 0x14]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 917946: xor edi, edi
        R.ebx = (((R.ecx + 0x10) | 0)) | 0; // 917948: lea ebx, [ecx + 0x10]
        pc = 0x91794b; continue;
      case 0x91794b:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 91794b: mov edx, dword ptr [esi + 0xc]
        R.push((R.edi >>> 0)); // 91794e: push edi
        R.ecx = (R.m.u32(((R.edx + R.ebp * 4 + 0x8) | 0) >>> 0)) | 0; // 91794f: mov ecx, dword ptr [edx + ebp*4 + 8]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 917953: call 0x6826d0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 917958: mov eax, dword ptr [eax]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 91795a: inc edi
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 91795b: mov dword ptr [ebx], eax
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 91795d: add ebx, 4
        R.sub((R.edi >>> 0), 0x2, 32); // 917960: cmp edi, 2
        if (R.cL) { pc = 0x91794b; continue; } // 917963: jl 0x91794b
        pc = 0x917965; continue;
      case 0x917965:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 917965: mov edi, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 917969: mov edx, dword ptr [esi]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 91796b: xor ebp, ebp
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 91796d: lea eax, [esp + 0x24]
        R.push((R.ebp >>> 0)); // 917971: push ebp
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 917972: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 917976: push eax
        R.push((R.ecx >>> 0)); // 917977: push ecx
        R.push((R.edi >>> 0)); // 917978: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 917979: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 91797b: call dword ptr [edx + 0x3c]
        R.push(0xee); // 91797e: push 0xee
        R.ebx = ((R.eax >>> 0)) | 0; // 917983: mov ebx, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 917985: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91798a: add esp, 4
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 91798d: mov dword ptr [esp + 0x28], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 917991: cmp eax, ebp
        R.m.w32(((R.esp + 0x434) | 0) >>> 0, (R.ebp >>> 0)); // 917993: mov dword ptr [esp + 0x434], ebp
        if (R.zf) { pc = 0x9179e0; continue; } // 91799a: je 0x9179e0
        pc = 0x91799c; continue;
      case 0x91799c:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 91799c: mov edx, dword ptr [esp + 0x24]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9179a0: mov cx, word ptr [esi + 0x40]
        R.push(0x2); // 9179a4: push 2
        R.push((R.ebp >>> 0)); // 9179a6: push ebp
        R.push(0xffffffff); // 9179a7: push -1
        R.push(0x24); // 9179a9: push 0x24
        R.push((R.ebp >>> 0)); // 9179ab: push ebp
        R.push(0x4); // 9179ac: push 4
        R.push(0x14); // 9179ae: push 0x14
        R.push((R.edx >>> 0)); // 9179b0: push edx
        R.push((R.edi >>> 0)); // 9179b1: push edi
        R.push((R.ecx >>> 0)); // 9179b2: push ecx
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 9179b3: lea edx, [esp + 0x40]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 9179b7: lea ecx, [esp + 0x38]
        R.push((R.edx >>> 0)); // 9179bb: push edx
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 9179bc: mov edx, dword ptr [esp + 0x4c]
        R.push((R.ecx >>> 0)); // 9179c0: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 9179c1: mov ecx, dword ptr [esi + 4]
        R.push(0xa); // 9179c4: push 0xa
        R.push(0x1); // 9179c6: push 1
        R.push(0x3); // 9179c8: push 3
        R.push((R.edx >>> 0)); // 9179ca: push edx
        R.edx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 9179cb: mov edx, dword ptr [esp + 0x54]
        R.push((R.ebx >>> 0)); // 9179cf: push ebx
        R.push((R.ecx >>> 0)); // 9179d0: push ecx
        R.push(0x2); // 9179d1: push 2
        R.push((R.edx >>> 0)); // 9179d3: push edx
        R.push(0x6); // 9179d4: push 6
        R.push((R.esi >>> 0)); // 9179d6: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 9179d7: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 9179d9: call 0x68b100
        pc = 0x9179e2; continue; // 9179de: jmp 0x9179e2
      case 0x9179e0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9179e0: xor eax, eax
        pc = 0x9179e2; continue;
      case 0x9179e2:
        R.edi = (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 9179e2: movsx edi, byte ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 9179e7: mov ecx, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9179ea: mov edx, dword ptr [esp + 0x14]
        R.edi = (R.shl((R.edi >>> 0), 0x2, 32)) | 0; // 9179ee: shl edi, 2
        R.push((R.edx >>> 0)); // 9179f1: push edx
        R.m.w32(((R.esp + 0x438) | 0) >>> 0, 0xffffffff); // 9179f2: mov dword ptr [esp + 0x438], 0xffffffff
        R.m.w32(((R.ecx + R.edi) | 0) >>> 0, (R.eax >>> 0)); // 9179fd: mov dword ptr [ecx + edi], eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 917a00: call 0x9452ca
        R.push((R.ebx >>> 0)); // 917a05: push ebx
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 917a06: call 0x9452ca
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 917a0b: mov eax, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 917a0e: add esp, 8
        R.sub(R.m.u32(((R.eax + R.edi) | 0) >>> 0), (R.ebp >>> 0), 32); // 917a11: cmp dword ptr [eax + edi], ebp
        if (!R.zf) { pc = 0x917a78; continue; } // 917a14: jne 0x917a78
        pc = 0x917a16; continue;
      case 0x917a16:
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 917a16: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x32c) | 0)) | 0; // 917a1d: lea edx, [esp + 0x32c]
        R.push((R.ecx >>> 0)); // 917a24: push ecx
        R.push((R.edx >>> 0)); // 917a25: push edx
        R.push((R.ebp >>> 0)); // 917a26: push ebp
        R.push((R.ebp >>> 0)); // 917a27: push ebp
        R.push(0xad4850); // 917a28: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 917a2d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 917a32: add esp, 0x14
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 917a35: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x32c) | 0)) | 0; // 917a3c: lea ecx, [esp + 0x32c]
        R.push(0x742); // 917a43: push 0x742
        R.push((R.eax >>> 0)); // 917a48: push eax
        R.push((R.ecx >>> 0)); // 917a49: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 917a4a: call 0x90d130
        R.push((R.eax >>> 0)); // 917a4f: push eax
        R.push(0x9870e8); // 917a50: push 0x9870e8
        R.push(0xae24d0); // 917a55: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 917a5a: call 0x944c9f
        R.push((R.ebp >>> 0)); // 917a5f: push ebp
        R.push(0xae24d0); // 917a60: push 0xae24d0
        R.push(0x9870e0); // 917a65: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 917a6a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 917a6f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 917a72: mov dword ptr [0xb67a34], ebp
        pc = 0x917a78; continue;
      case 0x917a78:
        R.ecx = (R.m.u32(((R.esp + 0x42c) | 0) >>> 0)) | 0; // 917a78: mov ecx, dword ptr [esp + 0x42c]
        R.edi = (R.pop()) | 0; // 917a7f: pop edi
        R.esi = (R.pop()) | 0; // 917a80: pop esi
        R.ebp = (R.pop()) | 0; // 917a81: pop ebp
        R.ebx = (R.pop()) | 0; // 917a82: pop ebx
        /* fs */ // 917a83: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x428, 32)) | 0; // 917a8a: add esp, 0x428
        return R.ret(0); // 917a90: ret 
      default: throw new Error(`f_917830: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
