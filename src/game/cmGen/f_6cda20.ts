// 0x6cda20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 5fd210=1c, 5fd480=1c, 6bbb60=1tc, 6bbf60=0t, 6cdd50=2tc, 6ce110=1tc, 6e1090=1tc, 6e1a40=0t, 6e1aa0=0t, 717410=0t, 897590=3tc, 897760=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cda20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cda20;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cda20:
        R.push((R.ecx >>> 0)); // 6cda20: push ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cda21: mov al, byte ptr [esp + 0xc]
        R.push((R.ebx >>> 0)); // 6cda25: push ebx
        R.push((R.ebp >>> 0)); // 6cda26: push ebp
        R.push((R.esi >>> 0)); // 6cda27: push esi
        R.push((R.edi >>> 0)); // 6cda28: push edi
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6cda29: mov edi, dword ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cda2d: test al, al
        R.esi = ((R.ecx >>> 0)) | 0; // 6cda2f: mov esi, ecx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 6cda31: mov byte ptr [esp + 0x13], 0
        if (!R.zf) { pc = 0x6cdaca; continue; } // 6cda36: jne 0x6cdaca
        pc = 0x6cda3c; continue;
      case 0x6cda3c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x23) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cda3c: mov cl, byte ptr [edi + 0x23]
        R.eax = (0x2e8ba2e9) | 0; // 6cda3f: mov eax, 0x2e8ba2e9
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cda44: inc cl
        R.m.w8(((R.edi + 0x23) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cda46: mov byte ptr [edi + 0x23], cl
        R.ecx = (((R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6cda49: movsx ecx, word ptr [esi + 0x8ed0]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6cda50: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6cda52: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6cda54: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6cda56: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6cda59: add edx, eax
        R.m.w8(((R.edi + 0x21) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cda5b: mov byte ptr [edi + 0x21], dl
        R.eax = (((R.m.u16(((R.esi + 0x8ed4) | 0) >>> 0)) << 16 >> 16)) | 0; // 6cda5e: movsx eax, word ptr [esi + 0x8ed4]
        R.sub((R.eax >>> 0), 0x483, 32); // 6cda65: cmp eax, 0x483
        if (!R.cLE) { pc = 0x6cdaa9; continue; } // 6cda6a: jg 0x6cdaa9
        pc = 0x6cda6c; continue;
      case 0x6cda6c:
        if (R.zf) { pc = 0x6cda9a; continue; } // 6cda6c: je 0x6cda9a
        pc = 0x6cda6e; continue;
      case 0x6cda6e:
        R.sub((R.eax >>> 0), 0x1ef, 32); // 6cda6e: cmp eax, 0x1ef
        if (R.zf) { pc = 0x6cda8b; continue; } // 6cda73: je 0x6cda8b
        pc = 0x6cda75; continue;
      case 0x6cda75:
        R.sub((R.eax >>> 0), 0x3de, 32); // 6cda75: cmp eax, 0x3de
        if (!R.zf) { pc = 0x6cdac0; continue; } // 6cda7a: jne 0x6cdac0
        pc = 0x6cda7c; continue;
      case 0x6cda7c:
        R.sub(((R.edx >>> 0) & 0xff), 0x5a, 8); // 6cda7c: cmp dl, 0x5a
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cda7f: movsx eax, dl
        if (R.cL) { pc = 0x6cdabd; continue; } // 6cda82: jl 0x6cdabd
        pc = 0x6cda84; continue;
      case 0x6cda84:
        R.eax = (0x5a) | 0; // 6cda84: mov eax, 0x5a
        pc = 0x6cdabd; continue; // 6cda89: jmp 0x6cdabd
      case 0x6cda8b:
        R.sub(((R.edx >>> 0) & 0xff), 0x2d, 8); // 6cda8b: cmp dl, 0x2d
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cda8e: movsx eax, dl
        if (R.cL) { pc = 0x6cdabd; continue; } // 6cda91: jl 0x6cdabd
        pc = 0x6cda93; continue;
      case 0x6cda93:
        R.eax = (0x2d) | 0; // 6cda93: mov eax, 0x2d
        pc = 0x6cdabd; continue; // 6cda98: jmp 0x6cdabd
      case 0x6cda9a:
        R.sub(((R.edx >>> 0) & 0xff), 0x69, 8); // 6cda9a: cmp dl, 0x69
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cda9d: movsx eax, dl
        if (R.cL) { pc = 0x6cdabd; continue; } // 6cdaa0: jl 0x6cdabd
        pc = 0x6cdaa2; continue;
      case 0x6cdaa2:
        R.eax = (0x69) | 0; // 6cdaa2: mov eax, 0x69
        pc = 0x6cdabd; continue; // 6cdaa7: jmp 0x6cdabd
      case 0x6cdaa9:
        R.sub((R.eax >>> 0), 0x528, 32); // 6cdaa9: cmp eax, 0x528
        if (!R.zf) { pc = 0x6cdac0; continue; } // 6cdaae: jne 0x6cdac0
        pc = 0x6cdab0; continue;
      case 0x6cdab0:
        R.sub(((R.edx >>> 0) & 0xff), 0x78, 8); // 6cdab0: cmp dl, 0x78
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cdab3: movsx eax, dl
        if (R.cL) { pc = 0x6cdabd; continue; } // 6cdab6: jl 0x6cdabd
        pc = 0x6cdab8; continue;
      case 0x6cdab8:
        R.eax = (0x78) | 0; // 6cdab8: mov eax, 0x78
        pc = 0x6cdabd; continue;
      case 0x6cdabd:
        R.m.w8(((R.edi + 0x21) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cdabd: mov byte ptr [edi + 0x21], al
        pc = 0x6cdac0; continue;
      case 0x6cdac0:
        R.push(0xfffffffd); // 6cdac0: push -3
        R.push((R.edi >>> 0)); // 6cdac2: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6cdac3: mov ecx, esi
        R.call(0x6cdd50, { n: 2, thisEcx: true, calleeClean: true }); // 6cdac5: call 0x6cdd50
        pc = 0x6cdaca; continue;
      case 0x6cdaca:
        R.ecx = ((R.edi >>> 0)) | 0; // 6cdaca: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6cdacc: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6cdad1: cmp ax, 1
        if (!R.zf) { pc = 0x6cdadb; continue; } // 6cdad5: jne 0x6cdadb
        pc = 0x6cdad7; continue;
      case 0x6cdad7:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cdad7: mov byte ptr [esp + 0x13], al
        pc = 0x6cdadb; continue;
      case 0x6cdadb:
        R.m.w8(((R.edi + 0x19) | 0) >>> 0, 0xfd); // 6cdadb: mov byte ptr [edi + 0x19], 0xfd
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdadf: mov al, byte ptr [esi]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cdae1: test al, al
        if (!R.zf) { pc = 0x6cdb85; continue; } // 6cdae3: jne 0x6cdb85
        pc = 0x6cdae9; continue;
      case 0x6cdae9:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdae9: mov bl, byte ptr [edi + 0x27]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cdaec: movsx eax, bl
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6cdaef: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6cdaf2: lea edx, [eax + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6cdaf5: shl edx, 4
        R.eax = (R.m.u32(((R.edx + R.esi + 0x904d) | 0) >>> 0)) | 0; // 6cdaf8: mov eax, dword ptr [edx + esi + 0x904d]
        R.ebp = (((R.edx + R.esi) | 0)) | 0; // 6cdaff: lea ebp, [edx + esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cdb02: test eax, eax
        if (R.zf) { pc = 0x6cdb85; continue; } // 6cdb04: je 0x6cdb85
        pc = 0x6cdb06; continue;
      case 0x6cdb06:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6cdb06: mov edx, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6cdb0c: mov ecx, dword ptr [eax]
        R.edx = (R.add((R.edx >>> 0), 0xfffffff0, 32)) | 0; // 6cdb0e: add edx, -0x10
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6cdb11: cmp ecx, edx
        if (R.cL) { pc = 0x6cdb85; continue; } // 6cdb13: jl 0x6cdb85
        pc = 0x6cdb15; continue;
      case 0x6cdb15:
        R.sub((R.ecx >>> 0), R.m.u32(((0xae2364) | 0) >>> 0), 32); // 6cdb15: cmp ecx, dword ptr [0xae2364]
        if (!R.cL) { pc = 0x6cdb85; continue; } // 6cdb1b: jge 0x6cdb85
        pc = 0x6cdb1d; continue;
      case 0x6cdb1d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdb1d: mov cl, byte ptr [eax + 0x5f]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cdb20: test cl, cl
        if (R.zf) { pc = 0x6cdb85; continue; } // 6cdb22: je 0x6cdb85
        pc = 0x6cdb24; continue;
      case 0x6cdb24:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6cdb24: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6cdb2a: push eax
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 6cdb2b: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cdb30: test eax, eax
        if (!R.zf) { pc = 0x6cdb85; continue; } // 6cdb32: jne 0x6cdb85
        pc = 0x6cdb34; continue;
      case 0x6cdb34:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x904b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdb34: mov al, byte ptr [ebp + 0x904b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cdb3a: test al, al
        if (R.zf) { pc = 0x6cdcf6; continue; } // 6cdb3c: je 0x6cdcf6
        pc = 0x6cdb42; continue;
      case 0x6cdb42:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cdb42: test bl, bl
        if (!R.zf) { pc = 0x6cdb51; continue; } // 6cdb44: jne 0x6cdb51
        pc = 0x6cdb46; continue;
      case 0x6cdb46:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6cdb46: mov eax, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6cdb4c: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6cdb5a; continue; // 6cdb4f: jmp 0x6cdb5a
      case 0x6cdb51:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6cdb51: mov ecx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6cdb57: mov eax, dword ptr [ecx + 0x20]
        pc = 0x6cdb5a; continue;
      case 0x6cdb5a:
        R.push((R.eax >>> 0)); // 6cdb5a: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6cdb5b: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cdb60: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cdb63: test eax, eax
        if (!R.zf) { pc = 0x6cdcf6; continue; } // 6cdb65: jne 0x6cdcf6
        pc = 0x6cdb6b; continue;
      case 0x6cdb6b:
        R.ebp = (R.m.u32(((R.ebp + 0x904d) | 0) >>> 0)) | 0; // 6cdb6b: mov ebp, dword ptr [ebp + 0x904d]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6cdb71: mov ecx, dword ptr [0xb63c98]
        R.push((R.ebp >>> 0)); // 6cdb77: push ebp
        R.call(0x5fd480, { n: 1, thisEcx: false, calleeClean: true }); // 6cdb78: call 0x5fd480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cdb7d: test eax, eax
        if (!R.zf) { pc = 0x6cdcf6; continue; } // 6cdb7f: jne 0x6cdcf6
        pc = 0x6cdb85; continue;
      case 0x6cdb85:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1a3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdb85: mov al, byte ptr [esi + 0x1a3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cdb8b: test al, al
        if (!R.zf) { pc = 0x6cdcf6; continue; } // 6cdb8d: jne 0x6cdcf6
        pc = 0x6cdb93; continue;
      case 0x6cdb93:
        R.eax = (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cdb93: movsx eax, byte ptr [edi + 0x27]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6cdb97: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 6cdb9a: lea eax, [eax + edx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 6cdb9d: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6cdba0: add eax, esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x9049) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdba2: mov cl, byte ptr [eax + 0x9049]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cdba8: test cl, cl
        if (R.zf) { pc = 0x6cdbcf; continue; } // 6cdbaa: je 0x6cdbcf
        pc = 0x6cdbac; continue;
      case 0x6cdbac:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdbac: mov cl, byte ptr [esp + 0x13]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cdbb0: test cl, cl
        if (R.zf) { pc = 0x6cdbcf; continue; } // 6cdbb2: je 0x6cdbcf
        pc = 0x6cdbb4; continue;
      case 0x6cdbb4:
        R.push(0x1); // 6cdbb4: push 1
        R.ecx = (((R.eax + 0x9032) | 0)) | 0; // 6cdbb6: lea ecx, [eax + 0x9032]
        R.call(0x6e1090, { n: 1, thisEcx: true, calleeClean: true }); // 6cdbbc: call 0x6e1090
        R.sub(R.m.u8(((R.esi) | 0) >>> 0), 0x0, 8); // 6cdbc1: cmp byte ptr [esi], 0
        if (!R.zf) { pc = 0x6cdce4; continue; } // 6cdbc4: jne 0x6cdce4
        pc = 0x6cdbca; continue;
      case 0x6cdbca:
        pc = 0x6cdcd1; continue; // 6cdbca: jmp 0x6cdcd1
      case 0x6cdbcf:
        R.sub(R.m.u8(((R.esi) | 0) >>> 0), 0x0, 8); // 6cdbcf: cmp byte ptr [esi], 0
        if (!R.zf) { pc = 0x6cdce4; continue; } // 6cdbd2: jne 0x6cdce4
        pc = 0x6cdbd8; continue;
      case 0x6cdbd8:
        R.ecx = (((R.eax + 0x9032) | 0)) | 0; // 6cdbd8: lea ecx, [eax + 0x9032]
        R.call(0x6e1aa0, { n: 0, thisEcx: true, calleeClean: false }); // 6cdbde: call 0x6e1aa0
        R.eax = (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cdbe3: movsx eax, byte ptr [edi + 0x27]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6cdbe7: xor ebp, ebp
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6cdbe9: lea ecx, [eax + eax*2]
        R.push((R.ebp >>> 0)); // 6cdbec: push ebp
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6cdbed: lea edx, [eax + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6cdbf0: shl edx, 4
        R.ecx = (((R.edx + R.esi + 0x9032) | 0)) | 0; // 6cdbf3: lea ecx, [edx + esi + 0x9032]
        R.call(0x6e1090, { n: 1, thisEcx: true, calleeClean: true }); // 6cdbfa: call 0x6e1090
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdbff: mov bl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6cdc02: mov ecx, dword ptr [esi + 0x4792]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cdc08: test bl, bl
        if (R.zf) { pc = 0x6cdc1b; continue; } // 6cdc0a: je 0x6cdc1b
        pc = 0x6cdc0c; continue;
      case 0x6cdc0c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdc0c: mov dl, byte ptr [ecx + 0x41]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6cdc0f: mov ecx, dword ptr [ecx + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6cdc12: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cdc14: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cdc16: sete al
        pc = 0x6cdc28; continue; // 6cdc19: jmp 0x6cdc28
      case 0x6cdc1b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdc1b: mov dl, byte ptr [ecx + 0x40]
        R.ecx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6cdc1e: mov ecx, dword ptr [ecx + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6cdc21: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cdc23: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cdc25: sete al
        pc = 0x6cdc28; continue;
      case 0x6cdc28:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cdc28: movsx eax, al
        R.push((R.ebp >>> 0)); // 6cdc2b: push ebp
        R.push((R.eax >>> 0)); // 6cdc2c: push eax
        R.push((R.ecx >>> 0)); // 6cdc2d: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6cdc2e: mov ecx, dword ptr [0xde1d08]
        R.call(0x897590, { n: 3, thisEcx: true, calleeClean: true }); // 6cdc34: call 0x897590
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cdc39: movsx ecx, al
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cdc3c: movsx eax, bl
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6cdc3f: lea edx, [eax + eax*4]
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 6cdc42: lea eax, [ecx + edx*4]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6cdc45: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6cdc4c: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6cdc4e: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6cdc51: sub ecx, eax
        R.edx = (((R.esi + R.ecx * 2 + 0x4796) | 0)) | 0; // 6cdc53: lea edx, [esi + ecx*2 + 0x4796]
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 6cdc5a: cmp edi, edx
        if (!R.zf) { pc = 0x6cdcb1; continue; } // 6cdc5c: jne 0x6cdcb1
        pc = 0x6cdc5e; continue;
      case 0x6cdc5e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdc5e: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6cdc61: mov eax, dword ptr [esi + 0x4792]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cdc67: test dl, dl
        if (R.zf) { pc = 0x6cdc72; continue; } // 6cdc69: je 0x6cdc72
        pc = 0x6cdc6b; continue;
      case 0x6cdc6b:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdc6b: mov bl, byte ptr [eax + 0x41]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6cdc6e: xor ecx, ecx
        pc = 0x6cdc77; continue; // 6cdc70: jmp 0x6cdc77
      case 0x6cdc72:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdc72: mov bl, byte ptr [eax + 0x40]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6cdc75: xor ecx, ecx
        pc = 0x6cdc77; continue;
      case 0x6cdc77:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cdc77: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cdc79: sete cl
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cdc7c: test dl, dl
        if (R.zf) { pc = 0x6cdc85; continue; } // 6cdc7e: je 0x6cdc85
        pc = 0x6cdc80; continue;
      case 0x6cdc80:
        R.ebx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6cdc80: mov ebx, dword ptr [eax + 0x20]
        pc = 0x6cdc88; continue; // 6cdc83: jmp 0x6cdc88
      case 0x6cdc85:
        R.ebx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6cdc85: mov ebx, dword ptr [eax + 0x1c]
        pc = 0x6cdc88; continue;
      case 0x6cdc88:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cdc88: movsx eax, cl
        R.push((R.eax >>> 0)); // 6cdc8b: push eax
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cdc8c: movsx eax, dl
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6cdc8f: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6cdc92: lea edx, [eax + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6cdc95: shl edx, 4
        R.ecx = (((R.edx + R.esi + 0x9032) | 0)) | 0; // 6cdc98: lea ecx, [edx + esi + 0x9032]
        R.call(0x6e1a40, { n: 0, thisEcx: true, calleeClean: false }); // 6cdc9f: call 0x6e1a40
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6cdca4: mov ecx, dword ptr [0xde1d08]
        R.push((R.eax >>> 0)); // 6cdcaa: push eax
        R.push((R.ebx >>> 0)); // 6cdcab: push ebx
        R.call(0x897760, { n: 3, thisEcx: true, calleeClean: true }); // 6cdcac: call 0x897760
        pc = 0x6cdcb1; continue;
      case 0x6cdcb1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdcb1: mov al, byte ptr [edi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cdcb4: test al, al
        if (!R.zf) { pc = 0x6cdcc0; continue; } // 6cdcb6: jne 0x6cdcc0
        pc = 0x6cdcb8; continue;
      case 0x6cdcb8:
        R.m.w32(((R.esi + 0xf59e) | 0) >>> 0, (R.ebp >>> 0)); // 6cdcb8: mov dword ptr [esi + 0xf59e], ebp
        pc = 0x6cdcc6; continue; // 6cdcbe: jmp 0x6cdcc6
      case 0x6cdcc0:
        R.m.w32(((R.esi + 0xf5a2) | 0) >>> 0, (R.ebp >>> 0)); // 6cdcc0: mov dword ptr [esi + 0xf5a2], ebp
        pc = 0x6cdcc6; continue;
      case 0x6cdcc6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdcc6: mov al, byte ptr [edi + 0x27]
        R.ecx = ((R.esi >>> 0)) | 0; // 6cdcc9: mov ecx, esi
        R.push((R.eax >>> 0)); // 6cdccb: push eax
        R.call(0x6ce110, { n: 1, thisEcx: true, calleeClean: true }); // 6cdccc: call 0x6ce110
        pc = 0x6cdcd1; continue;
      case 0x6cdcd1:
        R.ecx = (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cdcd1: movsx ecx, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6cdcd5: mov dx, word ptr [esi + 0x8ed0]
        R.m.w16(((R.esi + R.ecx * 2 + 0x8ecc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6cdcdc: mov word ptr [esi + ecx*2 + 0x8ecc], dx
        pc = 0x6cdce4; continue;
      case 0x6cdce4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdce4: mov al, byte ptr [edi + 0x27]
        R.ecx = ((R.esi >>> 0)) | 0; // 6cdce7: mov ecx, esi
        R.push((R.eax >>> 0)); // 6cdce9: push eax
        R.call(0x6bbb60, { n: 1, thisEcx: true, calleeClean: true }); // 6cdcea: call 0x6bbb60
        R.ecx = ((R.esi >>> 0)) | 0; // 6cdcef: mov ecx, esi
        R.call(0x6bbf60, { n: 0, thisEcx: true, calleeClean: false }); // 6cdcf1: call 0x6bbf60
        pc = 0x6cdcf6; continue;
      case 0x6cdcf6:
        R.edi = (R.pop()) | 0; // 6cdcf6: pop edi
        R.esi = (R.pop()) | 0; // 6cdcf7: pop esi
        R.ebp = (R.pop()) | 0; // 6cdcf8: pop ebp
        R.ebx = (R.pop()) | 0; // 6cdcf9: pop ebx
        R.ecx = (R.pop()) | 0; // 6cdcfa: pop ecx
        return R.ret(2); // 6cdcfb: ret 8
      default: throw new Error(`f_6cda20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
