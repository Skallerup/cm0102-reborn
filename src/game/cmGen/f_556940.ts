// 0x556940 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 556c70=1tc, 5e8290=9, 7e82e0=2tc, 7e8510=2c, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945333=4, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_556940(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x556940;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x556940:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 556940: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 556946: push ebx
        R.push((R.ebp >>> 0)); // 556947: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 556948: mov ebp, dword ptr [esp + 0x214]
        R.push((R.esi >>> 0)); // 55694f: push esi
        R.push((R.edi >>> 0)); // 556950: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 556951: mov esi, ecx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 556953: xor edi, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((0xfe) & 0xff) << 0)) | 0; // 556955: mov bl, 0xfe
        pc = 0x556957; continue;
      case 0x556957:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 556957: movsx eax, di
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.ebp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55695a: mov al, byte ptr [eax + ebp + 0xc]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 55695e: cmp al, 0xff
        if (R.zf) { pc = 0x556987; continue; } // 556960: je 0x556987
        pc = 0x556962; continue;
      case 0x556962:
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 556962: mov ecx, dword ptr [esp + 0x218]
        R.push(0x0); // 556969: push 0
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 55696b: movsx edx, al
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55696e: mov eax, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 556970: push ecx
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 556971: mov ecx, dword ptr [eax + edx*4]
        R.call(0x7e82e0, { n: 2, thisEcx: true, calleeClean: true }); // 556974: call 0x7e82e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 556979: test eax, eax
        if (R.zf) { pc = 0x556984; continue; } // 55697b: je 0x556984
        pc = 0x55697d; continue;
      case 0x55697d:
        R.sub(R.m.u16(((R.eax + 0x6) | 0) >>> 0), 0xffff, 16); // 55697d: cmp word ptr [eax + 6], -1
        if (!R.cLE) { pc = 0x5569b3; continue; } // 556982: jg 0x5569b3
        pc = 0x556984; continue;
      case 0x556984:
        R.m.w8(((R.ebp + 0x13) | 0) >>> 0, R.logic(R.m.u8(((R.ebp + 0x13) | 0) >>> 0) & ((R.ebx >>> 0) & 0xff), 8)); // 556984: and byte ptr [ebp + 0x13], bl
        pc = 0x556987; continue;
      case 0x556987:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 556987: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), 0x4, 16); // 556988: cmp di, 4
        if (R.cL) { pc = 0x556957; continue; } // 55698c: jl 0x556957
        pc = 0x55698e; continue;
      case 0x55698e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55698e: mov ax, word ptr [esi + 0xa]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 556992: mov ecx, dword ptr [esi + 4]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 556995: xor edi, edi
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 556997: test ax, ax
        if (R.cLE) { pc = 0x556a09; continue; } // 55699a: jle 0x556a09
        pc = 0x55699c; continue;
      case 0x55699c:
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), 0xff, 8); // 55699c: cmp byte ptr [ecx], 0xff
        if (!R.zf) { pc = 0x5569a8; continue; } // 55699f: jne 0x5569a8
        pc = 0x5569a1; continue;
      case 0x5569a1:
        R.sub(R.m.u16(((R.ecx + 0x2) | 0) >>> 0), 0xffff, 16); // 5569a1: cmp word ptr [ecx + 2], -1
        if (R.zf) { pc = 0x5569fd; continue; } // 5569a6: je 0x5569fd
        pc = 0x5569a8; continue;
      case 0x5569a8:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5569a8: inc edi
        R.ecx = (R.add((R.ecx >>> 0), 0x14, 32)) | 0; // 5569a9: add ecx, 0x14
        R.sub(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5569ac: cmp di, ax
        if (R.cL) { pc = 0x55699c; continue; } // 5569af: jl 0x55699c
        pc = 0x5569b1; continue;
      case 0x5569b1:
        pc = 0x556a09; continue; // 5569b1: jmp 0x556a09
      case 0x5569b3:
        R.eax = (((R.m.u16(((R.eax + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 5569b3: movsx eax, word ptr [eax + 6]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5569b7: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5569ba: lea ecx, [eax + eax*4]
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5569bd: lea eax, [edx + ecx*4]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5569c0: mov dl, byte ptr [edx + ecx*4]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 5569c3: cmp dl, 0xff
        if (R.zf) { pc = 0x5569d6; continue; } // 5569c6: je 0x5569d6
        pc = 0x5569c8; continue;
      case 0x5569c8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5569c8: mov cl, byte ptr [ebp]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 5569cb: cmp cl, 0xff
        if (R.zf) { pc = 0x5569d6; continue; } // 5569ce: je 0x5569d6
        pc = 0x5569d0; continue;
      case 0x5569d0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5569d0: add cl, dl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5569d2: mov byte ptr [eax], cl
        pc = 0x5569de; continue; // 5569d4: jmp 0x5569de
      case 0x5569d6:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5569d6: mov cx, word ptr [ebp + 2]
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x2) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 5569da: add word ptr [eax + 2], cx
        pc = 0x5569de; continue;
      case 0x5569de:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5569de: mov bl, byte ptr [ebp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5569e1: mov cl, 1
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5569e3: or bl, cl
        R.edi = (R.pop()) | 0; // 5569e5: pop edi
        R.m.w8(((R.ebp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5569e6: mov byte ptr [ebp + 0x13], bl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5569e9: mov dl, byte ptr [eax + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5569ec: or dl, cl
        R.esi = (R.pop()) | 0; // 5569ee: pop esi
        R.ebp = (R.pop()) | 0; // 5569ef: pop ebp
        R.m.w8(((R.eax + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5569f0: mov byte ptr [eax + 0x13], dl
        R.ebx = (R.pop()) | 0; // 5569f3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 5569f4: add esp, 0x204
        return R.ret(2); // 5569fa: ret 8
      case 0x5569fd:
        R.push((R.ebp >>> 0)); // 5569fd: push ebp
        R.call(0x556c70, { n: 1, thisEcx: true, calleeClean: true }); // 5569fe: call 0x556c70
        R.sub(((R.edi >>> 0) & 0xffff), 0xffff, 16); // 556a03: cmp di, -1
        if (!R.zf) { pc = 0x556a37; continue; } // 556a07: jne 0x556a37
        pc = 0x556a09; continue;
      case 0x556a09:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 556a09: mov dx, word ptr [esi + 0xa]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 556a0d: mov ax, word ptr [esi + 8]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 556a11: cmp dx, ax
        if (!R.cL) { pc = 0x556b17; continue; } // 556a14: jge 0x556b17
        pc = 0x556a1a; continue;
      case 0x556a1a:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 556a1a: mov ecx, dword ptr [esi + 4]
        R.push((R.ebp >>> 0)); // 556a1d: push ebp
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 556a1e: movsx eax, dx
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 556a21: inc edx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 556a22: lea eax, [eax + eax*4]
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 556a25: mov word ptr [esi + 0xa], dx
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 556a29: lea ecx, [ecx + eax*4]
        R.call(0x556c70, { n: 1, thisEcx: true, calleeClean: true }); // 556a2c: call 0x556c70
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 556a31: mov di, word ptr [esi + 0xa]
        R.edi = ((R.edi & 0xffff0000) | (((R.incdec(((R.edi >>> 0) & 0xffff), -1, 16)) & 0xffff) << 0)) | 0; // 556a35: dec di
        pc = 0x556a37; continue;
      case 0x556a37:
        R.ebx = (((R.ebp + 0xc) | 0)) | 0; // 556a37: lea ebx, [ebp + 0xc]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x4); // 556a3a: mov dword ptr [esp + 0x10], 4
        pc = 0x556a42; continue;
      case 0x556a42:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 556a42: mov al, byte ptr [ebx]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 556a44: cmp al, 0xff
        if (R.zf) { pc = 0x556a5e; continue; } // 556a46: je 0x556a5e
        pc = 0x556a48; continue;
      case 0x556a48:
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 556a48: mov ecx, dword ptr [esp + 0x218]
        R.push((R.edi >>> 0)); // 556a4f: push edi
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 556a50: movsx edx, al
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 556a53: mov eax, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 556a55: push ecx
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 556a56: mov ecx, dword ptr [eax + edx*4]
        R.call(0x7e8510, { n: 2, thisEcx: false, calleeClean: true }); // 556a59: call 0x7e8510
        pc = 0x556a5e; continue;
      case 0x556a5e:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 556a5e: mov eax, dword ptr [esp + 0x10]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 556a62: inc ebx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 556a63: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 556a64: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x556a42; continue; } // 556a68: jne 0x556a42
        pc = 0x556a6a; continue;
      case 0x556a6a:
        R.sub(R.m.u8(((R.ebp + 0xf) | 0) >>> 0), 0xff, 8); // 556a6a: cmp byte ptr [ebp + 0xf], 0xff
        if (R.zf) { pc = 0x556c5f; continue; } // 556a6e: je 0x556c5f
        pc = 0x556a74; continue;
      case 0x556a74:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 556a74: mov ax, word ptr [esi + 0x10]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x12) | 0) >>> 0), 16); // 556a78: cmp ax, word ptr [esi + 0x12]
        if (!R.zf) { pc = 0x556c10; continue; } // 556a7c: jne 0x556c10
        pc = 0x556a82; continue;
      case 0x556a82:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 556a82: mov edx, dword ptr [esi + 0xc]
        R.eax = (R.add((R.eax >>> 0), 0x14, 32)) | 0; // 556a85: add eax, 0x14
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 556a88: movsx ecx, ax
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 556a8b: shl ecx, 3
        R.push((R.ecx >>> 0)); // 556a8e: push ecx
        R.push((R.edx >>> 0)); // 556a8f: push edx
        R.m.w16(((R.esi + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 556a90: mov word ptr [esi + 0x10], ax
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 556a94: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 556a99: add esp, 8
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 556a9c: mov dword ptr [esi + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 556a9f: test eax, eax
        if (!R.zf) { pc = 0x556c10; continue; } // 556aa1: jne 0x556c10
        pc = 0x556aa7; continue;
      case 0x556aa7:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 556aa7: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 556aae: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 556ab2: push eax
        R.push((R.ecx >>> 0)); // 556ab3: push ecx
        R.push(0x0); // 556ab4: push 0
        R.push(0x0); // 556ab6: push 0
        R.push(0x9b8f18); // 556ab8: push 0x9b8f18
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 556abd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 556ac2: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 556ac5: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 556acc: lea eax, [esp + 0x14]
        R.push(0x43e); // 556ad0: push 0x43e
        R.push((R.edx >>> 0)); // 556ad5: push edx
        pc = 0x556ad6; continue;
      case 0x556ad6:
        R.push((R.eax >>> 0)); // 556ad6: push eax
        pc = 0x556ad7; continue;
      case 0x556ad7:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 556ad7: call 0x90d130
        R.push((R.eax >>> 0)); // 556adc: push eax
        R.push(0x9870e8); // 556add: push 0x9870e8
        R.push(0xae24d0); // 556ae2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 556ae7: call 0x944c9f
        R.push(0x0); // 556aec: push 0
        R.push(0xae24d0); // 556aee: push 0xae24d0
        R.push(0x9870e0); // 556af3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 556af8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 556afd: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 556b00: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 556b0a: pop edi
        R.esi = (R.pop()) | 0; // 556b0b: pop esi
        R.ebp = (R.pop()) | 0; // 556b0c: pop ebp
        R.ebx = (R.pop()) | 0; // 556b0d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 556b0e: add esp, 0x204
        return R.ret(2); // 556b14: ret 8
      case 0x556b17:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7d00, 16); // 556b17: cmp ax, 0x7d00
        if (!R.cL) { pc = 0x556bdc; continue; } // 556b1b: jge 0x556bdc
        pc = 0x556b21; continue;
      case 0x556b21:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 556b21: mov ecx, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 556b24: add eax, 0x64
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 556b27: mov word ptr [esi + 8], ax
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 556b2b: test ecx, ecx
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 556b2d: movsx eax, ax
        if (!R.zf) { pc = 0x556b43; continue; } // 556b30: jne 0x556b43
        pc = 0x556b32; continue;
      case 0x556b32:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 556b32: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 556b35: shl edx, 2
        R.push((R.edx >>> 0)); // 556b38: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 556b39: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 556b3e: add esp, 4
        pc = 0x556b53; continue; // 556b41: jmp 0x556b53
      case 0x556b43:
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 556b43: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 556b46: shl eax, 2
        R.push((R.eax >>> 0)); // 556b49: push eax
        R.push((R.ecx >>> 0)); // 556b4a: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 556b4b: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 556b50: add esp, 8
        pc = 0x556b53; continue;
      case 0x556b53:
        R.ecx = ((R.eax >>> 0)) | 0; // 556b53: mov ecx, eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 556b55: mov dword ptr [esi + 4], eax
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 556b58: test ecx, ecx
        if (!R.zf) { pc = 0x556b8f; continue; } // 556b5a: jne 0x556b8f
        pc = 0x556b5c; continue;
      case 0x556b5c:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 556b5c: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 556b60: lea edx, [esp + 0x114]
        R.push((R.ecx >>> 0)); // 556b67: push ecx
        R.push((R.edx >>> 0)); // 556b68: push edx
        R.push((R.eax >>> 0)); // 556b69: push eax
        R.push((R.eax >>> 0)); // 556b6a: push eax
        R.push(0x9b8f18); // 556b6b: push 0x9b8f18
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 556b70: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 556b75: add esp, 0x14
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 556b78: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 556b7c: lea ecx, [esp + 0x114]
        R.push(0x410); // 556b83: push 0x410
        R.push((R.eax >>> 0)); // 556b88: push eax
        R.push((R.ecx >>> 0)); // 556b89: push ecx
        pc = 0x556ad7; continue; // 556b8a: jmp 0x556ad7
      case 0x556b8f:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 556b8f: mov di, word ptr [esi + 0xa]
        R.push((R.ebp >>> 0)); // 556b93: push ebp
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 556b94: movsx eax, di
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 556b97: lea edx, [eax + eax*4]
        R.eax = (((R.edi + 0x1) | 0)) | 0; // 556b9a: lea eax, [edi + 1]
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 556b9d: mov word ptr [esi + 0xa], ax
        R.ecx = (((R.ecx + R.edx * 4) | 0)) | 0; // 556ba1: lea ecx, [ecx + edx*4]
        R.call(0x556c70, { n: 1, thisEcx: true, calleeClean: true }); // 556ba4: call 0x556c70
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 556ba9: mov ax, word ptr [esi + 0xa]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 556bad: mov edx, dword ptr [esi + 4]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x8) | 0) >>> 0), 16); // 556bb0: cmp ax, word ptr [esi + 8]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 556bb4: movsx ecx, ax
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 556bb7: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.edx + R.ecx * 4) | 0)) | 0; // 556bba: lea ecx, [edx + ecx*4]
        if (!R.cL) { pc = 0x556a37; continue; } // 556bbd: jge 0x556a37
        pc = 0x556bc3; continue;
      case 0x556bc3:
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 556bc3: or edx, 0xffffffff
        pc = 0x556bc6; continue;
      case 0x556bc6:
        R.m.w8(((R.ecx) | 0) >>> 0, 0xff); // 556bc6: mov byte ptr [ecx], 0xff
        R.m.w16(((R.ecx + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 556bc9: mov word ptr [ecx + 2], dx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 556bcd: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x14, 32)) | 0; // 556bce: add ecx, 0x14
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x8) | 0) >>> 0), 16); // 556bd1: cmp ax, word ptr [esi + 8]
        if (R.cL) { pc = 0x556bc6; continue; } // 556bd5: jl 0x556bc6
        pc = 0x556bd7; continue;
      case 0x556bd7:
        pc = 0x556a37; continue; // 556bd7: jmp 0x556a37
      case 0x556bdc:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 556bdc: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 556be3: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 556be7: push eax
        R.push((R.ecx >>> 0)); // 556be8: push ecx
        R.push(0x0); // 556be9: push 0
        R.push(0x0); // 556beb: push 0
        R.push(0x9b8f18); // 556bed: push 0x9b8f18
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 556bf2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 556bf7: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 556bfa: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 556c01: lea eax, [esp + 0x14]
        R.push(0x401); // 556c05: push 0x401
        R.push((R.edx >>> 0)); // 556c0a: push edx
        pc = 0x556ad6; continue; // 556c0b: jmp 0x556ad6
      case 0x556c10:
        R.ecx = (((R.m.u16(((R.esi + 0x12) | 0) >>> 0)) << 16 >> 16)) | 0; // 556c10: movsx ecx, word ptr [esi + 0x12]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 556c14: mov edx, dword ptr [esi + 0xc]
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 556c17: mov eax, dword ptr [esp + 0x218]
        R.push(0x55e5f0); // 556c1e: push 0x55e5f0
        R.push(0x8); // 556c23: push 8
        R.m.w32(((R.edx + R.ecx * 8) | 0) >>> 0, (R.eax >>> 0)); // 556c25: mov dword ptr [edx + ecx*8], eax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 556c28: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 556c2b: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 556c2e: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 556c31: mov eax, dword ptr [0xae23bc]
        R.ecx = (R.m.u32(((R.eax + R.edx * 2 + 0x1a) | 0) >>> 0)) | 0; // 556c36: mov ecx, dword ptr [eax + edx*2 + 0x1a]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 556c3a: mov eax, dword ptr [esi + 0xc]
        R.edx = (((R.m.u16(((R.esi + 0x12) | 0) >>> 0)) << 16 >> 16)) | 0; // 556c3d: movsx edx, word ptr [esi + 0x12]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 556c41: mov ecx, dword ptr [ecx]
        R.m.w32(((R.eax + R.edx * 8 + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 556c43: mov dword ptr [eax + edx*8 + 4], ecx
        R.m.w16(((R.esi + 0x12) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x12) | 0) >>> 0), 1, 16)); // 556c47: inc word ptr [esi + 0x12]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 556c4b: mov ax, word ptr [esi + 0x12]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 556c4f: movsx edx, ax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 556c52: mov eax, dword ptr [esi + 0xc]
        R.push((R.edx >>> 0)); // 556c55: push edx
        R.push((R.eax >>> 0)); // 556c56: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 556c57: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 556c5c: add esp, 0x10
        pc = 0x556c5f; continue;
      case 0x556c5f:
        R.edi = (R.pop()) | 0; // 556c5f: pop edi
        R.esi = (R.pop()) | 0; // 556c60: pop esi
        R.ebp = (R.pop()) | 0; // 556c61: pop ebp
        R.ebx = (R.pop()) | 0; // 556c62: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 556c63: add esp, 0x204
        return R.ret(2); // 556c69: ret 8
      default: throw new Error(`f_556940: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
