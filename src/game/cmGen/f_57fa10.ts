// 0x57fa10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 549ef0=2tc, 549f70=4tc, 54a110=0t, 54c770=2tc, 5e8290=9, 6826d0=1tc, 6827d0=1tc, 88c6d0=12tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57fa10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57fa10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57fa10:
        R.push(0xffffffff); // 57fa10: push -1
        R.push(0x958980); // 57fa12: push 0x958980
        R.eax = (0) | 0; // 57fa17: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 57fa1d: push eax
        /* fs */ // 57fa1e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x230, 32)) | 0; // 57fa25: sub esp, 0x230
        R.push((R.ebx >>> 0)); // 57fa2b: push ebx
        R.push((R.ebp >>> 0)); // 57fa2c: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 57fa2d: mov ebp, ecx
        R.push((R.esi >>> 0)); // 57fa2f: push esi
        R.push((R.edi >>> 0)); // 57fa30: push edi
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 57fa31: lea ecx, [esp + 0x30]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 57fa35: call 0x54a110
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 57fa3a: lea ecx, [esp + 0x38]
        R.m.w32(((R.esp + 0x248) | 0) >>> 0, 0x0); // 57fa3e: mov dword ptr [esp + 0x248], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 57fa49: call 0x54a110
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57fa4e: mov ax, word ptr [ebp + 0x40]
        R.m.w8(((R.esp + 0x248) | 0) >>> 0, 0x1); // 57fa52: mov byte ptr [esp + 0x248], 1
        R.sub(((R.eax >>> 0) & 0xffff), 0x7ce, 16); // 57fa5a: cmp ax, 0x7ce
        if (!R.zf) { pc = 0x57fa84; continue; } // 57fa5e: jne 0x57fa84
        pc = 0x57fa60; continue;
      case 0x57fa60:
        R.push(0xffffffff); // 57fa60: push -1
        R.push(0x7ce); // 57fa62: push 0x7ce
        R.push(0x5); // 57fa67: push 5
        R.push(0x1); // 57fa69: push 1
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 57fa6b: lea ecx, [esp + 0x30]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 57fa6f: call 0x549f70
        R.push((R.eax >>> 0)); // 57fa74: push eax
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 57fa75: lea eax, [esp + 0x1c]
        R.m.w8(((R.esp + 0x24c) | 0) >>> 0, 0x2); // 57fa79: mov byte ptr [esp + 0x24c], 2
        R.push((R.eax >>> 0)); // 57fa81: push eax
        pc = 0x57faad; continue; // 57fa82: jmp 0x57faad
      case 0x57fa84:
        R.ecx = (R.m.u32(((R.ebp + 0xba) | 0) >>> 0)) | 0; // 57fa84: mov ecx, dword ptr [ebp + 0xba]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57fa8a: mov dx, word ptr [ecx + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 57fa8e: add dx, ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57fa91: mov ax, word ptr [ecx]
        R.push((R.edx >>> 0)); // 57fa94: push edx
        R.push((R.eax >>> 0)); // 57fa95: push eax
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 57fa96: lea ecx, [esp + 0x28]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 57fa9a: call 0x549ef0
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 57fa9f: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 57faa3: push eax
        R.m.w8(((R.esp + 0x24c) | 0) >>> 0, 0x3); // 57faa4: mov byte ptr [esp + 0x24c], 3
        R.push((R.ecx >>> 0)); // 57faac: push ecx
        pc = 0x57faad; continue;
      case 0x57faad:
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 57faad: lea ecx, [esp + 0x38]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 57fab1: call 0x417c10
        R.eax = (((R.m.u16(((R.ebp + 0xa9) | 0) >>> 0)) << 16 >> 16)) | 0; // 57fab6: movsx eax, word ptr [ebp + 0xa9]
        R.edx = ((R.eax >>> 0)) | 0; // 57fabd: mov edx, eax
        R.m.w8(((R.esp + 0x248) | 0) >>> 0, 0x1); // 57fabf: mov byte ptr [esp + 0x248], 1
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 57fac7: shl edx, 6
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57faca: add edx, eax
        R.eax = (R.m.u32(((R.ebp + 0xba) | 0) >>> 0)) | 0; // 57facc: mov eax, dword ptr [ebp + 0xba]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 57fad2: add eax, edx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + -0x3f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57fad4: mov cx, word ptr [eax - 0x3f]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + -0x41) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57fad8: mov dx, word ptr [eax - 0x41]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 57fadc: add cx, word ptr [ebp + 0x40]
        R.push((R.ecx >>> 0)); // 57fae0: push ecx
        R.push((R.edx >>> 0)); // 57fae1: push edx
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 57fae2: lea ecx, [esp + 0x28]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 57fae6: call 0x549ef0
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 57faeb: lea ecx, [esp + 0x18]
        R.push(0x1); // 57faef: push 1
        R.push((R.ecx >>> 0)); // 57faf1: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 57faf2: mov ecx, eax
        R.m.w8(((R.esp + 0x250) | 0) >>> 0, 0x4); // 57faf4: mov byte ptr [esp + 0x250], 4
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 57fafc: call 0x54c770
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 57fb01: lea edx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 57fb05: push eax
        R.push((R.edx >>> 0)); // 57fb06: push edx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 57fb07: lea ecx, [esp + 0x40]
        R.m.w8(((R.esp + 0x250) | 0) >>> 0, 0x5); // 57fb0b: mov byte ptr [esp + 0x250], 5
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 57fb13: call 0x417c10
        R.eax = (0xfffffffc) | 0; // 57fb18: mov eax, 0xfffffffc
        R.m.w8(((R.esp + 0x248) | 0) >>> 0, 0x1); // 57fb1d: mov byte ptr [esp + 0x248], 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0xffffffc5); // 57fb25: mov dword ptr [esp + 0x10], 0xffffffc5
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 57fb2d: mov dword ptr [esp + 0x14], eax
        pc = 0x57fb37; continue; // 57fb31: jmp 0x57fb37
      case 0x57fb33:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 57fb33: mov eax, dword ptr [esp + 0x14]
        pc = 0x57fb37; continue;
      case 0x57fb37:
        R.sub((R.eax >>> 0), 0xfffffffc, 32); // 57fb37: cmp eax, -4
        if (R.cLE) { pc = 0x57fb44; continue; } // 57fb3a: jle 0x57fb44
        pc = 0x57fb3c; continue;
      case 0x57fb3c:
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 57fb3c: mov ecx, dword ptr [ebp + 0xc]
        R.esi = (R.m.u32(((R.ecx + R.eax) | 0) >>> 0)) | 0; // 57fb3f: mov esi, dword ptr [ecx + eax]
        pc = 0x57fb46; continue; // 57fb42: jmp 0x57fb46
      case 0x57fb44:
        R.esi = ((R.ebp >>> 0)) | 0; // 57fb44: mov esi, ebp
        pc = 0x57fb46; continue;
      case 0x57fb46:
        R.push(0x0); // 57fb46: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 57fb48: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 57fb4a: call 0x6827d0
        R.push(0x1); // 57fb4f: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 57fb51: mov ecx, esi
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 57fb53: call 0x6826d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 57fb58: mov edx, dword ptr [eax]
        R.push(0x10); // 57fb5a: push 0x10
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 57fb5c: mov dword ptr [esp + 0x1c], edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 57fb60: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57fb65: add esp, 4
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 57fb68: mov dword ptr [esp + 0x28], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57fb6c: test eax, eax
        if (R.zf) { pc = 0x57fcf1; continue; } // 57fb6e: je 0x57fcf1
        pc = 0x57fb74; continue;
      case 0x57fb74:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 57fb74: xor edi, edi
        R.ebx = ((R.eax >>> 0)) | 0; // 57fb76: mov ebx, eax
        pc = 0x57fb78; continue;
      case 0x57fb78:
        R.push((R.edi >>> 0)); // 57fb78: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 57fb79: mov ecx, esi
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 57fb7b: call 0x6826d0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 57fb80: mov eax, dword ptr [eax]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 57fb82: inc edi
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 57fb83: add ebx, 4
        R.sub((R.edi >>> 0), 0x4, 32); // 57fb86: cmp edi, 4
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 57fb89: mov ecx, dword ptr [eax]
        R.m.w32(((R.ebx + -0x4) | 0) >>> 0, (R.ecx >>> 0)); // 57fb8b: mov dword ptr [ebx - 4], ecx
        if (R.cL) { pc = 0x57fb78; continue; } // 57fb8e: jl 0x57fb78
        pc = 0x57fb90; continue;
      case 0x57fb90:
        R.push(0xee); // 57fb90: push 0xee
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 57fb95: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57fb9a: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 57fb9d: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57fba1: test eax, eax
        R.m.w8(((R.esp + 0x248) | 0) >>> 0, 0x6); // 57fba3: mov byte ptr [esp + 0x248], 6
        if (R.zf) { pc = 0x57fbfa; continue; } // 57fbab: je 0x57fbfa
        pc = 0x57fbad; continue;
      case 0x57fbad:
        R.esi = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 57fbad: movsx esi, word ptr [esi + 0x3e]
        R.edx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 57fbb1: mov edx, dword ptr [ebp + 0x10]
        R.push((R.edx >>> 0)); // 57fbb4: push edx
        R.edx = (((R.esi + -0x1) | 0)) | 0; // 57fbb5: lea edx, [esi - 1]
        { const p = BigInt((((R.esi >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 57fbb8: imul edx, esi
        R.ecx = (((R.edx + R.edx * 8) | 0)) | 0; // 57fbbb: lea ecx, [edx + edx*8]
        R.edx = (((R.ebp + 0xc5) | 0)) | 0; // 57fbbe: lea edx, [ebp + 0xc5]
        R.push((R.ecx >>> 0)); // 57fbc4: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57fbc5: mov cl, byte ptr [ebp + 0xc3]
        R.push((R.edx >>> 0)); // 57fbcb: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0xc2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57fbcc: mov dl, byte ptr [ebp + 0xc2]
        R.push((R.ecx >>> 0)); // 57fbd2: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 57fbd3: mov ecx, dword ptr [ebp + 4]
        R.push((R.edx >>> 0)); // 57fbd6: push edx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 57fbd7: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 57fbd9: lea ecx, [esp + 0x4c]
        R.push((R.edx >>> 0)); // 57fbdd: push edx
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 57fbde: lea edx, [esp + 0x48]
        R.push((R.ecx >>> 0)); // 57fbe2: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 57fbe3: mov ecx, dword ptr [esp + 0x44]
        R.push((R.edx >>> 0)); // 57fbe7: push edx
        R.push(0xffffffff); // 57fbe8: push -1
        R.push(0xffffffff); // 57fbea: push -1
        R.push((R.ecx >>> 0)); // 57fbec: push ecx
        R.push(0x4); // 57fbed: push 4
        R.ecx = ((R.eax >>> 0)) | 0; // 57fbef: mov ecx, eax
        R.call(0x88c6d0, { n: 12, thisEcx: true, calleeClean: true }); // 57fbf1: call 0x88c6d0
        R.ebx = ((R.eax >>> 0)) | 0; // 57fbf6: mov ebx, eax
        pc = 0x57fbfc; continue; // 57fbf8: jmp 0x57fbfc
      case 0x57fbfa:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 57fbfa: xor ebx, ebx
        pc = 0x57fbfc; continue;
      case 0x57fbfc:
        R.m.w8(((R.esp + 0x248) | 0) >>> 0, 0x1); // 57fbfc: mov byte ptr [esp + 0x248], 1
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 57fc04: xor esi, esi
        pc = 0x57fc06; continue;
      case 0x57fc06:
        R.push((R.esi >>> 0)); // 57fc06: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 57fc07: mov ecx, ebx
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 57fc09: call 0x6826d0
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 57fc0e: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 57fc12: mov ecx, dword ptr [eax]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 57fc14: cmp ecx, edx
        if (R.zf) { pc = 0x57fc20; continue; } // 57fc16: je 0x57fc20
        pc = 0x57fc18; continue;
      case 0x57fc18:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 57fc18: inc esi
        R.sub((R.esi >>> 0), 0x4, 32); // 57fc19: cmp esi, 4
        if (R.cL) { pc = 0x57fc06; continue; } // 57fc1c: jl 0x57fc06
        pc = 0x57fc1e; continue;
      case 0x57fc1e:
        pc = 0x57fc8c; continue; // 57fc1e: jmp 0x57fc8c
      case 0x57fc20:
        R.eax = (((R.esi * 8) | 0)) | 0; // 57fc20: lea eax, [esi*8]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 57fc27: sub eax, esi
        R.ecx = (((R.esi + R.eax * 4) | 0)) | 0; // 57fc29: lea ecx, [esi + eax*4]
        R.eax = (((R.m.u8(((R.ebp + 0x100) | 0) >>> 0)) << 24 >> 24)) | 0; // 57fc2c: movsx eax, byte ptr [ebp + 0x100]
        R.edx = (((R.esi + R.ecx * 2) | 0)) | 0; // 57fc33: lea edx, [esi + ecx*2]
        R.esi = (R.m.u32(((R.ebx + 0xb1) | 0) >>> 0)) | 0; // 57fc36: mov esi, dword ptr [ebx + 0xb1]
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 57fc3c: mov ecx, dword ptr [ebp + 0xc]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 57fc3f: add esi, edx
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 57fc41: mov edx, dword ptr [ecx + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 57fc44: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.edx + 0xb1) | 0) >>> 0)) | 0; // 57fc48: mov ecx, dword ptr [edx + 0xb1]
        R.edi = (((R.ecx + R.eax + 0x3b) | 0)) | 0; // 57fc4e: lea edi, [ecx + eax + 0x3b]
        R.ecx = (0xe) | 0; // 57fc52: mov ecx, 0xe
        R.str('rep movsd'); // 57fc57: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 57fc59: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 57fc5b: movsb byte ptr es:[edi], byte ptr [esi]
        R.edx = (((R.m.u8(((R.ebp + 0x100) | 0) >>> 0)) << 24 >> 24)) | 0; // 57fc5c: movsx edx, byte ptr [ebp + 0x100]
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 57fc63: mov ecx, dword ptr [ebp + 0xc]
        R.edx = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 57fc66: mov edx, dword ptr [ecx + edx*4]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 57fc69: xor ecx, ecx
        R.edx = (R.m.u32(((R.edx + 0xb1) | 0) >>> 0)) | 0; // 57fc6b: mov edx, dword ptr [edx + 0xb1]
        R.m.w32(((R.edx + R.eax + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 57fc71: mov dword ptr [edx + eax + 0x44], ecx
        R.esi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 57fc75: mov esi, dword ptr [ebp + 0xc]
        R.edx = (((R.m.u8(((R.ebp + 0x100) | 0) >>> 0)) << 24 >> 24)) | 0; // 57fc78: movsx edx, byte ptr [ebp + 0x100]
        R.edx = (R.m.u32(((R.esi + R.edx * 4) | 0) >>> 0)) | 0; // 57fc7f: mov edx, dword ptr [esi + edx*4]
        R.edx = (R.m.u32(((R.edx + 0xb1) | 0) >>> 0)) | 0; // 57fc82: mov edx, dword ptr [edx + 0xb1]
        R.m.w32(((R.edx + R.eax + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 57fc88: mov dword ptr [edx + eax + 0x40], ecx
        pc = 0x57fc8c; continue;
      case 0x57fc8c:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 57fc8c: test ebx, ebx
        if (R.zf) { pc = 0x57fc98; continue; } // 57fc8e: je 0x57fc98
        pc = 0x57fc90; continue;
      case 0x57fc90:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 57fc90: mov eax, dword ptr [ebx]
        R.push(0x1); // 57fc92: push 1
        R.ecx = ((R.ebx >>> 0)) | 0; // 57fc94: mov ecx, ebx
        R.callInd(R.m.u32(((R.eax) | 0) >>> 0)); // 57fc96: call dword ptr [eax]
        pc = 0x57fc98; continue;
      case 0x57fc98:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 57fc98: mov ecx, dword ptr [esp + 0x28]
        R.push((R.ecx >>> 0)); // 57fc9c: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 57fc9d: call 0x9452ca
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 57fca2: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 57fca6: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 57fcaa: add eax, 4
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57fcad: add esp, 4
        R.edx = (R.add((R.edx >>> 0), 0x3b, 32)) | 0; // 57fcb0: add edx, 0x3b
        R.sub((R.eax >>> 0), 0x20, 32); // 57fcb3: cmp eax, 0x20
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 57fcb6: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 57fcba: mov dword ptr [esp + 0x10], edx
        if (R.cL) { pc = 0x57fb33; continue; } // 57fcbe: jl 0x57fb33
        pc = 0x57fcc4; continue;
      case 0x57fcc4:
        R.eax = (((R.m.u8(((R.ebp + 0x100) | 0) >>> 0)) << 24 >> 24)) | 0; // 57fcc4: movsx eax, byte ptr [ebp + 0x100]
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 57fccb: mov ecx, dword ptr [ebp + 0xc]
        R.push(0x0); // 57fcce: push 0
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 57fcd0: mov ecx, dword ptr [ecx + eax*4]
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 57fcd3: call 0x6827d0
        pc = 0x57fcd8; continue;
      case 0x57fcd8:
        R.ecx = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 57fcd8: mov ecx, dword ptr [esp + 0x240]
        R.edi = (R.pop()) | 0; // 57fcdf: pop edi
        R.esi = (R.pop()) | 0; // 57fce0: pop esi
        R.ebp = (R.pop()) | 0; // 57fce1: pop ebp
        R.ebx = (R.pop()) | 0; // 57fce2: pop ebx
        /* fs */ // 57fce3: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x23c, 32)) | 0; // 57fcea: add esp, 0x23c
        return R.ret(0); // 57fcf0: ret 
      case 0x57fcf1:
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 57fcf1: lea edx, [esp + 0x40]
        R.eax = (((R.esp + 0x140) | 0)) | 0; // 57fcf5: lea eax, [esp + 0x140]
        R.push((R.edx >>> 0)); // 57fcfc: push edx
        R.push((R.eax >>> 0)); // 57fcfd: push eax
        R.push(0x0); // 57fcfe: push 0
        R.push(0x0); // 57fd00: push 0
        R.push(0x9c4674); // 57fd02: push 0x9c4674
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57fd07: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57fd0c: add esp, 0x14
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 57fd0f: lea ecx, [esp + 0x40]
        R.edx = (((R.esp + 0x140) | 0)) | 0; // 57fd13: lea edx, [esp + 0x140]
        R.push(0x55b); // 57fd1a: push 0x55b
        R.push((R.ecx >>> 0)); // 57fd1f: push ecx
        R.push((R.edx >>> 0)); // 57fd20: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57fd21: call 0x90d130
        R.push((R.eax >>> 0)); // 57fd26: push eax
        R.push(0x9870e8); // 57fd27: push 0x9870e8
        R.push(0xae24d0); // 57fd2c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57fd31: call 0x944c9f
        R.push(0x0); // 57fd36: push 0
        R.push(0xae24d0); // 57fd38: push 0xae24d0
        R.push(0x9870e0); // 57fd3d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57fd42: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57fd47: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 57fd4a: mov dword ptr [0xb67a34], 0
        pc = 0x57fcd8; continue; // 57fd54: jmp 0x57fcd8
      default: throw new Error(`f_57fa10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
