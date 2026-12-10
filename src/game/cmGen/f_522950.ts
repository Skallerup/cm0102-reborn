// 0x522950 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_522950(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x522950;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x522950:
        R.push(0xffffffff); // 522950: push -1
        R.push(0x9577fb); // 522952: push 0x9577fb
        R.eax = (0) | 0; // 522957: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 52295d: push eax
        /* fs */ // 52295e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xfc, 32)) | 0; // 522965: sub esp, 0xfc
        R.eax = (((R.m.u16(((R.esp + 0x110) | 0) >>> 0)) << 16 >> 16)) | 0; // 52296b: movsx eax, word ptr [esp + 0x110]
        R.push((R.ebx >>> 0)); // 522973: push ebx
        R.push((R.ebp >>> 0)); // 522974: push ebp
        R.edx = (((R.m.u16(((R.esp + 0x114) | 0) >>> 0)) << 16 >> 16)) | 0; // 522975: movsx edx, word ptr [esp + 0x114]
        R.push((R.esi >>> 0)); // 52297d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 52297e: mov esi, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 522980: lea ecx, [eax + eax*2]
        R.push((R.edi >>> 0)); // 522983: push edi
        R.edi = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 522984: mov edi, dword ptr [esi + 0xad]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 52298a: xor ebp, ebp
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 52298c: lea ecx, [ecx + ecx*8]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 52298f: mov dword ptr [esp + 0x24], ebp
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 522993: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 522995: sub ecx, eax
        R.eax = (R.m.u32(((R.edi + R.edx * 4) | 0) >>> 0)) | 0; // 522997: mov eax, dword ptr [edi + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 52299a: add eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 52299c: mov dword ptr [esp + 0x10], ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 5229a0: mov dword ptr [esp + 0x14], ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 5229a4: mov dword ptr [esp + 0x18], ebp
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5229a8: mov cx, word ptr [eax]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 5229ab: mov dword ptr [esp + 0x1c], ebp
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffff, 16); // 5229af: cmp cx, -1
        if (R.zf) { pc = 0x5229c0; continue; } // 5229b3: je 0x5229c0
        pc = 0x5229b5; continue;
      case 0x5229b5:
        R.sub(R.m.u16(((R.eax + 0x2) | 0) >>> 0), 0xffff, 16); // 5229b5: cmp word ptr [eax + 2], -1
        if (!R.zf) { pc = 0x522c31; continue; } // 5229ba: jne 0x522c31
        pc = 0x5229c0; continue;
      case 0x5229c0:
        R.ebx = (((R.edx + R.edx * 2) | 0)) | 0; // 5229c0: lea ebx, [edx + edx*2]
        R.edx = (((R.edx + R.ebx * 4) | 0)) | 0; // 5229c3: lea edx, [edx + ebx*4]
        R.ebx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 5229c6: mov ebx, dword ptr [esi + 0xa3]
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 5229cc: shl edx, 3
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 5229cf: mov dword ptr [esp + 0x28], edx
        R.sub(R.m.u16(((R.ebx + R.edx + 0x1a) | 0) >>> 0), 0x2, 16); // 5229d3: cmp word ptr [ebx + edx + 0x1a], 2
        if (R.cL) { pc = 0x522c31; continue; } // 5229d9: jl 0x522c31
        pc = 0x5229df; continue;
      case 0x5229df:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffff, 16); // 5229df: cmp cx, -1
        if (!R.zf) { pc = 0x522a4e; continue; } // 5229e3: jne 0x522a4e
        pc = 0x5229e5; continue;
      case 0x5229e5:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5229e5: mov cx, word ptr [eax + 0xe]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffff, 16); // 5229e9: cmp cx, -1
        if (R.zf) { pc = 0x522c31; continue; } // 5229ed: je 0x522c31
        pc = 0x5229f3; continue;
      case 0x5229f3:
        R.ebx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5229f3: movsx ebx, cx
        R.ecx = (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 5229f6: movsx ecx, word ptr [eax + 0xa]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 5229fa: lea edx, [ecx + ecx*2]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 5229fd: lea edx, [edx + edx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 522a00: shl edx, 1
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 522a02: sub edx, ecx
        R.ecx = (R.m.u32(((R.edi + R.ebx * 4) | 0) >>> 0)) | 0; // 522a04: mov ecx, dword ptr [edi + ebx*4]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 522a07: add edx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 522a09: mov cx, word ptr [edx]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffff, 16); // 522a0c: cmp cx, -1
        if (R.zf) { pc = 0x522c31; continue; } // 522a10: je 0x522c31
        pc = 0x522a16; continue;
      case 0x522a16:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.edx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 522a16: mov bx, word ptr [edx + 2]
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 522a1a: cmp bx, -1
        if (R.zf) { pc = 0x522c31; continue; } // 522a1e: je 0x522c31
        pc = 0x522a24; continue;
      case 0x522a24:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 522a24: mov edx, dword ptr [esi + 0xa7]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 522a2a: movsx ecx, cx
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 522a2d: lea ecx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 2) | 0) >>> 0)) | 0; // 522a30: mov ecx, dword ptr [edx + ecx*2]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 522a33: test ecx, ecx
        if (R.zf) { pc = 0x522a3b; continue; } // 522a35: je 0x522a3b
        pc = 0x522a37; continue;
      case 0x522a37:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 522a37: mov dword ptr [esp + 0x10], ecx
        pc = 0x522a3b; continue;
      case 0x522a3b:
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 522a3b: movsx ecx, bx
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 522a3e: lea ecx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 2) | 0) >>> 0)) | 0; // 522a41: mov ecx, dword ptr [edx + ecx*2]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 522a44: test ecx, ecx
        if (R.zf) { pc = 0x522a63; continue; } // 522a46: je 0x522a63
        pc = 0x522a48; continue;
      case 0x522a48:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 522a48: mov dword ptr [esp + 0x14], ecx
        pc = 0x522a63; continue; // 522a4c: jmp 0x522a63
      case 0x522a4e:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 522a4e: mov edx, dword ptr [esi + 0xa7]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 522a54: movsx ecx, cx
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 522a57: lea ecx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 2) | 0) >>> 0)) | 0; // 522a5a: mov ecx, dword ptr [edx + ecx*2]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 522a5d: test ecx, ecx
        if (R.zf) { pc = 0x522a63; continue; } // 522a5f: je 0x522a63
        pc = 0x522a61; continue;
      case 0x522a61:
        R.ebp = ((R.ecx >>> 0)) | 0; // 522a61: mov ebp, ecx
        pc = 0x522a63; continue;
      case 0x522a63:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 522a63: mov cx, word ptr [eax + 2]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffff, 16); // 522a67: cmp cx, -1
        if (!R.zf) { pc = 0x522ad2; continue; } // 522a6b: jne 0x522ad2
        pc = 0x522a6d; continue;
      case 0x522a6d:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 522a6d: mov cx, word ptr [eax + 0x10]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffff, 16); // 522a71: cmp cx, -1
        if (R.zf) { pc = 0x522c31; continue; } // 522a75: je 0x522c31
        pc = 0x522a7b; continue;
      case 0x522a7b:
        R.eax = (((R.m.u16(((R.eax + 0xc) | 0) >>> 0)) << 16 >> 16)) | 0; // 522a7b: movsx eax, word ptr [eax + 0xc]
        R.ebx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 522a7f: movsx ebx, cx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 522a82: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 522a85: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 522a88: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 522a8a: sub ecx, eax
        R.eax = (R.m.u32(((R.edi + R.ebx * 4) | 0) >>> 0)) | 0; // 522a8c: mov eax, dword ptr [edi + ebx*4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 522a8f: add ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 522a91: mov ax, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 522a94: cmp ax, 0xffff
        if (R.zf) { pc = 0x522c31; continue; } // 522a98: je 0x522c31
        pc = 0x522a9e; continue;
      case 0x522a9e:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 522a9e: mov cx, word ptr [ecx + 2]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffff, 16); // 522aa2: cmp cx, -1
        if (R.zf) { pc = 0x522c31; continue; } // 522aa6: je 0x522c31
        pc = 0x522aac; continue;
      case 0x522aac:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 522aac: movsx eax, ax
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 522aaf: lea eax, [eax + eax*2]
        R.eax = (R.m.u32(((R.edx + R.eax * 2) | 0) >>> 0)) | 0; // 522ab2: mov eax, dword ptr [edx + eax*2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 522ab5: test eax, eax
        if (R.zf) { pc = 0x522abd; continue; } // 522ab7: je 0x522abd
        pc = 0x522ab9; continue;
      case 0x522ab9:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 522ab9: mov dword ptr [esp + 0x18], eax
        pc = 0x522abd; continue;
      case 0x522abd:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 522abd: movsx eax, cx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 522ac0: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((R.edx + R.ecx * 2) | 0) >>> 0)) | 0; // 522ac3: mov edx, dword ptr [edx + ecx*2]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 522ac6: test edx, edx
        if (R.zf) { pc = 0x522ae1; continue; } // 522ac8: je 0x522ae1
        pc = 0x522aca; continue;
      case 0x522aca:
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 522aca: mov edi, dword ptr [esp + 0x24]
        R.ebx = ((R.edx >>> 0)) | 0; // 522ace: mov ebx, edx
        pc = 0x522ae9; continue; // 522ad0: jmp 0x522ae9
      case 0x522ad2:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 522ad2: movsx eax, cx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 522ad5: lea eax, [eax + eax*2]
        R.edx = (R.m.u32(((R.edx + R.eax * 2) | 0) >>> 0)) | 0; // 522ad8: mov edx, dword ptr [edx + eax*2]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 522adb: test edx, edx
        R.edi = ((R.edx >>> 0)) | 0; // 522add: mov edi, edx
        if (!R.zf) { pc = 0x522ae5; continue; } // 522adf: jne 0x522ae5
        pc = 0x522ae1; continue;
      case 0x522ae1:
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 522ae1: mov edi, dword ptr [esp + 0x24]
        pc = 0x522ae5; continue;
      case 0x522ae5:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 522ae5: mov ebx, dword ptr [esp + 0x1c]
        pc = 0x522ae9; continue;
      case 0x522ae9:
        R.push(0x0); // 522ae9: push 0
        R.push(0x26); // 522aeb: push 0x26
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 522aed: lea ecx, [esp + 0x34]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 522af1: call 0x77bbe0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 522af6: mov ecx, dword ptr [esi + 4]
        R.m.w32(((R.esp + 0x114) | 0) >>> 0, 0x0); // 522af9: mov dword ptr [esp + 0x114], 0
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 522b04: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 522b06: lea ecx, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 522b0a: push edx
        R.push(0x0); // 522b0b: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 522b0d: call 0x785790
        R.eax = (((R.m.u16(((R.esi + 0x3a) | 0) >>> 0)) << 16 >> 16)) | 0; // 522b12: movsx eax, word ptr [esi + 0x3a]
        R.push((R.eax >>> 0)); // 522b16: push eax
        R.push(0x1); // 522b17: push 1
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 522b19: lea ecx, [esp + 0x34]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 522b1d: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 522b22: mov ecx, dword ptr [esi + 0xa3]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 522b28: mov edx, dword ptr [esp + 0x28]
        R.eax = (((R.m.u16(((R.ecx + R.edx + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 522b2c: movsx eax, word ptr [ecx + edx + 7]
        R.push((R.eax >>> 0)); // 522b31: push eax
        R.push(0x2); // 522b32: push 2
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 522b34: lea ecx, [esp + 0x34]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 522b38: call 0x785790
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 522b3d: test ebp, ebp
        if (R.zf) { pc = 0x522b63; continue; } // 522b3f: je 0x522b63
        pc = 0x522b41; continue;
      case 0x522b41:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 522b41: mov ecx, dword ptr [ebp]
        R.push((R.ecx >>> 0)); // 522b44: push ecx
        R.push(0x3); // 522b45: push 3
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 522b47: lea ecx, [esp + 0x34]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 522b4b: call 0x785790
        R.push(0xffffffff); // 522b50: push -1
        R.push(0x4); // 522b52: push 4
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 522b54: lea ecx, [esp + 0x34]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 522b58: call 0x785790
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 522b5d: mov esi, dword ptr [esp + 0x10]
        pc = 0x522b87; continue; // 522b61: jmp 0x522b87
      case 0x522b63:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 522b63: mov esi, dword ptr [esp + 0x10]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 522b67: lea ecx, [esp + 0x2c]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 522b6b: mov edx, dword ptr [esi]
        R.push((R.edx >>> 0)); // 522b6d: push edx
        R.push(0x3); // 522b6e: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 522b70: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 522b75: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 522b79: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 522b7b: push ecx
        R.push(0x4); // 522b7c: push 4
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 522b7e: lea ecx, [esp + 0x34]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 522b82: call 0x785790
        pc = 0x522b87; continue;
      case 0x522b87:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 522b87: test edi, edi
        if (R.zf) { pc = 0x522b9d; continue; } // 522b89: je 0x522b9d
        pc = 0x522b8b; continue;
      case 0x522b8b:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 522b8b: mov edx, dword ptr [edi]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 522b8d: lea ecx, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 522b91: push edx
        R.push(0x5); // 522b92: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 522b94: call 0x785790
        R.push(0xffffffff); // 522b99: push -1
        pc = 0x522bb2; continue; // 522b9b: jmp 0x522bb2
      case 0x522b9d:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 522b9d: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 522ba1: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 522ba3: push ecx
        R.push(0x5); // 522ba4: push 5
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 522ba6: lea ecx, [esp + 0x34]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 522baa: call 0x785790
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 522baf: mov edx, dword ptr [ebx]
        R.push((R.edx >>> 0)); // 522bb1: push edx
        pc = 0x522bb2; continue;
      case 0x522bb2:
        R.push(0x6); // 522bb2: push 6
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 522bb4: lea ecx, [esp + 0x34]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 522bb8: call 0x785790
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 522bbd: test ebp, ebp
        if (R.zf) { pc = 0x522bc9; continue; } // 522bbf: je 0x522bc9
        pc = 0x522bc1; continue;
      case 0x522bc1:
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 522bc1: lea eax, [esp + 0x2c]
        R.push((R.ebp >>> 0)); // 522bc5: push ebp
        R.push((R.eax >>> 0)); // 522bc6: push eax
        pc = 0x522bec; continue; // 522bc7: jmp 0x522bec
      case 0x522bc9:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 522bc9: test esi, esi
        if (R.zf) { pc = 0x522bde; continue; } // 522bcb: je 0x522bde
        pc = 0x522bcd; continue;
      case 0x522bcd:
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 522bcd: lea ecx, [esp + 0x2c]
        R.push((R.esi >>> 0)); // 522bd1: push esi
        R.push((R.ecx >>> 0)); // 522bd2: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 522bd3: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 522bd9: call 0x7861e0
        pc = 0x522bde; continue;
      case 0x522bde:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 522bde: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 522be2: test eax, eax
        if (R.zf) { pc = 0x522bf7; continue; } // 522be4: je 0x522bf7
        pc = 0x522be6; continue;
      case 0x522be6:
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 522be6: lea edx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 522bea: push eax
        R.push((R.edx >>> 0)); // 522beb: push edx
        pc = 0x522bec; continue;
      case 0x522bec:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 522bec: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 522bf2: call 0x7861e0
        pc = 0x522bf7; continue;
      case 0x522bf7:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 522bf7: test edi, edi
        if (R.zf) { pc = 0x522c03; continue; } // 522bf9: je 0x522c03
        pc = 0x522bfb; continue;
      case 0x522bfb:
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 522bfb: lea eax, [esp + 0x2c]
        R.push((R.edi >>> 0)); // 522bff: push edi
        R.push((R.eax >>> 0)); // 522c00: push eax
        pc = 0x522c26; continue; // 522c01: jmp 0x522c26
      case 0x522c03:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 522c03: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 522c07: test eax, eax
        if (R.zf) { pc = 0x522c1c; continue; } // 522c09: je 0x522c1c
        pc = 0x522c0b; continue;
      case 0x522c0b:
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 522c0b: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 522c0f: push eax
        R.push((R.ecx >>> 0)); // 522c10: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 522c11: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 522c17: call 0x7861e0
        pc = 0x522c1c; continue;
      case 0x522c1c:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 522c1c: test ebx, ebx
        if (R.zf) { pc = 0x522c31; continue; } // 522c1e: je 0x522c31
        pc = 0x522c20; continue;
      case 0x522c20:
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 522c20: lea edx, [esp + 0x2c]
        R.push((R.ebx >>> 0)); // 522c24: push ebx
        R.push((R.edx >>> 0)); // 522c25: push edx
        pc = 0x522c26; continue;
      case 0x522c26:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 522c26: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 522c2c: call 0x7861e0
        pc = 0x522c31; continue;
      case 0x522c31:
        R.ecx = (R.m.u32(((R.esp + 0x10c) | 0) >>> 0)) | 0; // 522c31: mov ecx, dword ptr [esp + 0x10c]
        R.edi = (R.pop()) | 0; // 522c38: pop edi
        R.esi = (R.pop()) | 0; // 522c39: pop esi
        R.ebp = (R.pop()) | 0; // 522c3a: pop ebp
        R.ebx = (R.pop()) | 0; // 522c3b: pop ebx
        /* fs */ // 522c3c: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x108, 32)) | 0; // 522c43: add esp, 0x108
        return R.ret(2); // 522c49: ret 8
      default: throw new Error(`f_522950: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
