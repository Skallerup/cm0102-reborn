// 0x76bab0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 5409b0=1, 549ef0=2tc, 54cab0=2tc, 54cdb0=2tc, 76c060=1tc, 76c120=5tc, 76d880=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76bab0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76bab0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x76bab0:
        R.eax = (0) | 0; // 76bab0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 76bab6: push -1
        R.push(0x95dd28); // 76bab8: push 0x95dd28
        R.push((R.eax >>> 0)); // 76babd: push eax
        /* fs */ // 76babe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 76bac5: sub esp, 0x18
        R.push((R.ebp >>> 0)); // 76bac8: push ebp
        R.push((R.esi >>> 0)); // 76bac9: push esi
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 76baca: mov esi, dword ptr [esp + 0x30]
        R.push((R.edi >>> 0)); // 76bace: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 76bacf: mov ebp, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76bad1: mov al, byte ptr [esi + 0x40]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76bad4: test al, al
        if (!R.zf) { pc = 0x76bae2; continue; } // 76bad6: jne 0x76bae2
        pc = 0x76bad8; continue;
      case 0x76bad8:
        R.logic(R.m.u8(((R.esi + 0x4e) | 0) >>> 0) & 0x1, 8); // 76bad8: test byte ptr [esi + 0x4e], 1
        if (!R.zf) { pc = 0x76c043; continue; } // 76badc: jne 0x76c043
        pc = 0x76bae2; continue;
      case 0x76bae2:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 76bae2: mov eax, dword ptr [esi + 0x1c]
        R.push((R.eax >>> 0)); // 76bae5: push eax
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 76bae6: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76baeb: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76baee: test eax, eax
        if (R.zf) { pc = 0x76bafc; continue; } // 76baf0: je 0x76bafc
        pc = 0x76baf2; continue;
      case 0x76baf2:
        R.logic(R.m.u8(((R.esi + 0x4e) | 0) >>> 0) & 0x2, 8); // 76baf2: test byte ptr [esi + 0x4e], 2
        if (!R.zf) { pc = 0x76c043; continue; } // 76baf6: jne 0x76c043
        pc = 0x76bafc; continue;
      case 0x76bafc:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bafc: mov cx, word ptr [esi + 0x28]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bb00: mov dx, word ptr [esi + 0x2a]
        R.push((R.ecx >>> 0)); // 76bb04: push ecx
        R.push((R.edx >>> 0)); // 76bb05: push edx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 76bb06: lea ecx, [esp + 0x24]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 76bb0a: call 0x549ef0
        R.edi = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 76bb0f: mov edi, dword ptr [0xae2c90]
        R.eax = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 76bb15: mov eax, dword ptr [0xae2c94]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 76bb1a: lea ecx, [esp + 0x14]
        R.push(0x2); // 76bb1e: push 2
        R.push((R.ecx >>> 0)); // 76bb20: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 76bb21: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x0); // 76bb25: mov dword ptr [esp + 0x34], 0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 76bb2d: mov dword ptr [esp + 0x14], edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 76bb31: mov dword ptr [esp + 0x18], eax
        R.call(0x54cab0, { n: 2, thisEcx: true, calleeClean: true }); // 76bb35: call 0x54cab0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bb3a: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bb3e: mov dx, word ptr [esp + 0xe]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 76bb43: cmp dx, cx
        if (R.cf) { pc = 0x76c043; continue; } // 76bb46: jb 0x76c043
        pc = 0x76bb4c; continue;
      case 0x76bb4c:
        if (!R.cBE) { pc = 0x76bb60; continue; } // 76bb4c: ja 0x76bb60
        pc = 0x76bb4e; continue;
      case 0x76bb4e:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 76bb4e: xor edx, edx
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 76bb50: cmp di, word ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 76bb53: setl dl
        R.eax = ((R.edx >>> 0)) | 0; // 76bb56: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76bb58: test eax, eax
        if (!R.zf) { pc = 0x76c043; continue; } // 76bb5a: jne 0x76c043
        pc = 0x76bb60; continue;
      case 0x76bb60:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 76bb60: mov ecx, dword ptr [esi + 0x1c]
        R.push((R.ebx >>> 0)); // 76bb63: push ebx
        R.push((R.ecx >>> 0)); // 76bb64: push ecx
        R.eax = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 76bb65: mov eax, dword ptr [ecx + 0x53]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76bb68: mov eax, dword ptr [eax]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 76bb6a: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 76bb6d: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 76bb70: mov edx, dword ptr [ebp + 4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 76bb73: lea eax, [eax + eax*4]
        R.edi = (((R.edx + R.eax * 2) | 0)) | 0; // 76bb76: lea edi, [edx + eax*2]
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 76bb79: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76bb7e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76bb81: test eax, eax
        if (!R.zf) { pc = 0x76bc4a; continue; } // 76bb83: jne 0x76bc4a
        pc = 0x76bb89; continue;
      case 0x76bb89:
        R.eax = (R.m.u32(((R.edi + 0x3e) | 0) >>> 0)) | 0; // 76bb89: mov eax, dword ptr [edi + 0x3e]
        R.ecx = (R.m.u32(((R.edi + 0x3a) | 0) >>> 0)) | 0; // 76bb8c: mov ecx, dword ptr [edi + 0x3a]
        R.ebx = (((R.edi + 0x3a) | 0)) | 0; // 76bb8f: lea ebx, [edi + 0x3a]
        R.push((R.eax >>> 0)); // 76bb92: push eax
        R.push((R.ecx >>> 0)); // 76bb93: push ecx
        R.ecx = (0xae2c90) | 0; // 76bb94: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 76bb99: call 0x54cdb0
        R.sub((R.eax >>> 0), 0xe, 32); // 76bb9e: cmp eax, 0xe
        if (!R.cLE) { pc = 0x76bc10; continue; } // 76bba1: jg 0x76bc10
        pc = 0x76bba3; continue;
      case 0x76bba3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76bba3: mov al, byte ptr [edi + 0x43]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76bba6: test al, al
        if (R.zf) { pc = 0x76bc10; continue; } // 76bba8: je 0x76bc10
        pc = 0x76bbaa; continue;
      case 0x76bbaa:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 76bbaa: lea edx, [esp + 0x18]
        R.push(0xae2c90); // 76bbae: push 0xae2c90
        R.push((R.edx >>> 0)); // 76bbb3: push edx
        R.ecx = (((R.edi + 0x32) | 0)) | 0; // 76bbb4: lea ecx, [edi + 0x32]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 76bbb7: call 0x417c10
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bbbc: mov ax, word ptr [esi + 0x28]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bbc0: mov cx, word ptr [esi + 0x2a]
        R.push((R.eax >>> 0)); // 76bbc4: push eax
        R.push((R.ecx >>> 0)); // 76bbc5: push ecx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 76bbc6: lea ecx, [esp + 0x18]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 76bbca: call 0x549ef0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 76bbcf: mov eax, dword ptr [ebx]
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 76bbd1: mov edx, dword ptr [ebx + 4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 76bbd4: mov dword ptr [esp + 0x18], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bbd8: mov cx, word ptr [esp + 0x1a]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 76bbdd: mov dword ptr [esp + 0x1c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bbe1: mov dx, word ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 76bbe6: cmp cx, dx
        if (R.cf) { pc = 0x76bbfd; continue; } // 76bbe9: jb 0x76bbfd
        pc = 0x76bbeb; continue;
      case 0x76bbeb:
        if (!R.cBE) { pc = 0x76bc28; continue; } // 76bbeb: ja 0x76bc28
        pc = 0x76bbed; continue;
      case 0x76bbed:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 76bbed: xor ecx, ecx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x10) | 0) >>> 0), 16); // 76bbef: cmp ax, word ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 76bbf4: setl cl
        R.eax = ((R.ecx >>> 0)) | 0; // 76bbf7: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76bbf9: test eax, eax
        if (R.zf) { pc = 0x76bc28; continue; } // 76bbfb: je 0x76bc28
        pc = 0x76bbfd; continue;
      case 0x76bbfd:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 76bbfd: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 76bc01: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 76bc05: push edx
        R.push((R.eax >>> 0)); // 76bc06: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 76bc07: mov ecx, ebx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 76bc09: call 0x417c10
        pc = 0x76bc28; continue; // 76bc0e: jmp 0x76bc28
      case 0x76bc10:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 76bc10: mov ecx, dword ptr [esi + 0x1c]
        R.push(0x0); // 76bc13: push 0
        R.push((R.esi >>> 0)); // 76bc15: push esi
        R.push(0xae2c90); // 76bc16: push 0xae2c90
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 76bc1b: mov edx, dword ptr [ecx + 0x53]
        R.push(0x0); // 76bc1e: push 0
        R.push((R.edx >>> 0)); // 76bc20: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 76bc21: mov ecx, ebp
        R.call(0x76c120, { n: 5, thisEcx: true, calleeClean: true }); // 76bc23: call 0x76c120
        pc = 0x76bc28; continue;
      case 0x76bc28:
        R.logic(R.m.u8(((R.esi + 0x4e) | 0) >>> 0) & 0x2, 8); // 76bc28: test byte ptr [esi + 0x4e], 2
        if (!R.zf) { pc = 0x76bc4a; continue; } // 76bc2c: jne 0x76bc4a
        pc = 0x76bc2e; continue;
      case 0x76bc2e:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 76bc2e: mov eax, dword ptr [esi + 0x1c]
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 76bc31: mov ecx, dword ptr [eax + 0x53]
        R.push((R.ecx >>> 0)); // 76bc34: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 76bc35: mov ecx, ebp
        R.call(0x76d880, { n: 1, thisEcx: true, calleeClean: true }); // 76bc37: call 0x76d880
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 76bc3c: mov edx, dword ptr [esi + 0x20]
        R.ecx = ((R.ebp >>> 0)) | 0; // 76bc3f: mov ecx, ebp
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 76bc41: mov eax, dword ptr [edx + 0x53]
        R.push((R.eax >>> 0)); // 76bc44: push eax
        R.call(0x76d880, { n: 1, thisEcx: true, calleeClean: true }); // 76bc45: call 0x76d880
        pc = 0x76bc4a; continue;
      case 0x76bc4a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x4d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bc4a: mov ax, word ptr [esi + 0x4d]
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 76bc4e: test ah, 1
        if (R.zf) { pc = 0x76bcf8; continue; } // 76bc51: je 0x76bcf8
        pc = 0x76bc57; continue;
      case 0x76bc57:
        R.ecx = (R.m.u32(((R.edi + 0x52) | 0) >>> 0)) | 0; // 76bc57: mov ecx, dword ptr [edi + 0x52]
        R.edx = (R.m.u32(((R.edi + 0x4e) | 0) >>> 0)) | 0; // 76bc5a: mov edx, dword ptr [edi + 0x4e]
        R.ebx = (((R.edi + 0x4e) | 0)) | 0; // 76bc5d: lea ebx, [edi + 0x4e]
        R.push((R.ecx >>> 0)); // 76bc60: push ecx
        R.push((R.edx >>> 0)); // 76bc61: push edx
        R.ecx = (0xae2c90) | 0; // 76bc62: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 76bc67: call 0x54cdb0
        R.sub((R.eax >>> 0), 0xe, 32); // 76bc6c: cmp eax, 0xe
        if (!R.cLE) { pc = 0x76bce9; continue; } // 76bc6f: jg 0x76bce9
        pc = 0x76bc71; continue;
      case 0x76bc71:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76bc71: mov al, byte ptr [edi + 0x57]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76bc74: test al, al
        if (R.zf) { pc = 0x76bce9; continue; } // 76bc76: je 0x76bce9
        pc = 0x76bc78; continue;
      case 0x76bc78:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 76bc78: lea eax, [esp + 0x18]
        R.push(0xae2c90); // 76bc7c: push 0xae2c90
        R.push((R.eax >>> 0)); // 76bc81: push eax
        R.ecx = (((R.edi + 0x46) | 0)) | 0; // 76bc82: lea ecx, [edi + 0x46]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 76bc85: call 0x417c10
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bc8a: mov cx, word ptr [esi + 0x28]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bc8e: mov dx, word ptr [esi + 0x2a]
        R.push((R.ecx >>> 0)); // 76bc92: push ecx
        R.push((R.edx >>> 0)); // 76bc93: push edx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 76bc94: lea ecx, [esp + 0x18]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 76bc98: call 0x549ef0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 76bc9d: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 76bc9f: mov ecx, dword ptr [ebx + 4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bca2: mov dx, word ptr [esp + 0x12]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 76bca7: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 76bcab: mov dword ptr [esp + 0x1c], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bcaf: mov cx, word ptr [esp + 0x1a]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 76bcb4: cmp cx, dx
        if (R.cf) { pc = 0x76bcd3; continue; } // 76bcb7: jb 0x76bcd3
        pc = 0x76bcb9; continue;
      case 0x76bcb9:
        if (!R.cBE) { pc = 0x76bdd4; continue; } // 76bcb9: ja 0x76bdd4
        pc = 0x76bcbf; continue;
      case 0x76bcbf:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 76bcbf: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x10) | 0) >>> 0), 16); // 76bcc1: cmp ax, word ptr [esp + 0x10]
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 76bcc6: setl dl
        R.eax = ((R.edx >>> 0)) | 0; // 76bcc9: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76bccb: test eax, eax
        if (R.zf) { pc = 0x76bdd4; continue; } // 76bccd: je 0x76bdd4
        pc = 0x76bcd3; continue;
      case 0x76bcd3:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 76bcd3: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 76bcd7: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 76bcdb: push eax
        R.push((R.ecx >>> 0)); // 76bcdc: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 76bcdd: mov ecx, ebx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 76bcdf: call 0x417c10
        pc = 0x76bdd4; continue; // 76bce4: jmp 0x76bdd4
      case 0x76bce9:
        R.push(0x0); // 76bce9: push 0
        R.push((R.esi >>> 0)); // 76bceb: push esi
        R.push(0xae2c90); // 76bcec: push 0xae2c90
        R.push(0x1); // 76bcf1: push 1
        pc = 0x76bdc6; continue; // 76bcf3: jmp 0x76bdc6
      case 0x76bcf8:
        R.logic(((R.eax >>> 8) & 0xff) & 0x2, 8); // 76bcf8: test ah, 2
        if (!R.zf) { pc = 0x76bd11; continue; } // 76bcfb: jne 0x76bd11
        pc = 0x76bcfd; continue;
      case 0x76bcfd:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 76bcfd: mov ecx, dword ptr [esi + 0x1c]
        R.push((R.ecx >>> 0)); // 76bd00: push ecx
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 76bd01: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76bd06: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76bd09: test eax, eax
        if (R.zf) { pc = 0x76bdd4; continue; } // 76bd0b: je 0x76bdd4
        pc = 0x76bd11; continue;
      case 0x76bd11:
        R.edx = (R.m.u32(((R.edi + 0x66) | 0) >>> 0)) | 0; // 76bd11: mov edx, dword ptr [edi + 0x66]
        R.eax = (R.m.u32(((R.edi + 0x62) | 0) >>> 0)) | 0; // 76bd14: mov eax, dword ptr [edi + 0x62]
        R.ebx = (((R.edi + 0x62) | 0)) | 0; // 76bd17: lea ebx, [edi + 0x62]
        R.push((R.edx >>> 0)); // 76bd1a: push edx
        R.push((R.eax >>> 0)); // 76bd1b: push eax
        R.ecx = (0xae2c90) | 0; // 76bd1c: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 76bd21: call 0x54cdb0
        R.sub((R.eax >>> 0), 0xe, 32); // 76bd26: cmp eax, 0xe
        if (!R.cLE) { pc = 0x76bdbc; continue; } // 76bd29: jg 0x76bdbc
        pc = 0x76bd2f; continue;
      case 0x76bd2f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76bd2f: mov al, byte ptr [edi + 0x6b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76bd32: test al, al
        if (R.zf) { pc = 0x76bdbc; continue; } // 76bd34: je 0x76bdbc
        pc = 0x76bd3a; continue;
      case 0x76bd3a:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76bd3a: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf7a0) | 0) >>> 0)) | 0; // 76bd3c: mov eax, dword ptr [0x9cf7a0]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 76bd41: cmp ecx, eax
        if (R.zf) { pc = 0x76bd56; continue; } // 76bd43: je 0x76bd56
        pc = 0x76bd45; continue;
      case 0x76bd45:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 76bd45: mov edx, dword ptr [esi + 0x1c]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 76bd48: mov eax, dword ptr [edx + 0x53]
        R.edx = (R.m.u32(((R.ebp + 0x36) | 0) >>> 0)) | 0; // 76bd4b: mov edx, dword ptr [ebp + 0x36]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76bd4e: mov ecx, dword ptr [eax]
        R.sub(R.m.u8(((R.ecx + R.edx) | 0) >>> 0), 0x0, 8); // 76bd50: cmp byte ptr [ecx + edx], 0
        if (!R.zf) { pc = 0x76bdbc; continue; } // 76bd54: jne 0x76bdbc
        pc = 0x76bd56; continue;
      case 0x76bd56:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 76bd56: lea eax, [esp + 0x18]
        R.push(0xae2c90); // 76bd5a: push 0xae2c90
        R.push((R.eax >>> 0)); // 76bd5f: push eax
        R.ecx = (((R.edi + 0x5a) | 0)) | 0; // 76bd60: lea ecx, [edi + 0x5a]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 76bd63: call 0x417c10
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bd68: mov cx, word ptr [esi + 0x28]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bd6c: mov dx, word ptr [esi + 0x2a]
        R.push((R.ecx >>> 0)); // 76bd70: push ecx
        R.push((R.edx >>> 0)); // 76bd71: push edx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 76bd72: lea ecx, [esp + 0x18]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 76bd76: call 0x549ef0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 76bd7b: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 76bd7d: mov ecx, dword ptr [ebx + 4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bd80: mov dx, word ptr [esp + 0x12]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 76bd85: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 76bd89: mov dword ptr [esp + 0x1c], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bd8d: mov cx, word ptr [esp + 0x1a]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 76bd92: cmp cx, dx
        if (R.cf) { pc = 0x76bda9; continue; } // 76bd95: jb 0x76bda9
        pc = 0x76bd97; continue;
      case 0x76bd97:
        if (!R.cBE) { pc = 0x76bdd4; continue; } // 76bd97: ja 0x76bdd4
        pc = 0x76bd99; continue;
      case 0x76bd99:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 76bd99: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x10) | 0) >>> 0), 16); // 76bd9b: cmp ax, word ptr [esp + 0x10]
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 76bda0: setl dl
        R.eax = ((R.edx >>> 0)) | 0; // 76bda3: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76bda5: test eax, eax
        if (R.zf) { pc = 0x76bdd4; continue; } // 76bda7: je 0x76bdd4
        pc = 0x76bda9; continue;
      case 0x76bda9:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 76bda9: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 76bdad: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 76bdb1: push eax
        R.push((R.ecx >>> 0)); // 76bdb2: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 76bdb3: mov ecx, ebx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 76bdb5: call 0x417c10
        pc = 0x76bdd4; continue; // 76bdba: jmp 0x76bdd4
      case 0x76bdbc:
        R.push(0x0); // 76bdbc: push 0
        R.push((R.esi >>> 0)); // 76bdbe: push esi
        R.push(0xae2c90); // 76bdbf: push 0xae2c90
        R.push(0x2); // 76bdc4: push 2
        pc = 0x76bdc6; continue;
      case 0x76bdc6:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 76bdc6: mov edx, dword ptr [esi + 0x1c]
        R.ecx = ((R.ebp >>> 0)) | 0; // 76bdc9: mov ecx, ebp
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 76bdcb: mov eax, dword ptr [edx + 0x53]
        R.push((R.eax >>> 0)); // 76bdce: push eax
        R.call(0x76c120, { n: 5, thisEcx: true, calleeClean: true }); // 76bdcf: call 0x76c120
        pc = 0x76bdd4; continue;
      case 0x76bdd4:
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 76bdd4: mov ecx, dword ptr [esi + 0x20]
        R.push((R.ecx >>> 0)); // 76bdd7: push ecx
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 76bdd8: mov edx, dword ptr [ecx + 0x53]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 76bddb: mov eax, dword ptr [edx]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 76bddd: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 76bde0: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 76bde3: mov edx, dword ptr [ebp + 4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 76bde6: lea eax, [eax + eax*4]
        R.edi = (((R.edx + R.eax * 2) | 0)) | 0; // 76bde9: lea edi, [edx + eax*2]
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 76bdec: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76bdf1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76bdf4: test eax, eax
        if (!R.zf) { pc = 0x76be9b; continue; } // 76bdf6: jne 0x76be9b
        pc = 0x76bdfc; continue;
      case 0x76bdfc:
        R.eax = (R.m.u32(((R.edi + 0x3e) | 0) >>> 0)) | 0; // 76bdfc: mov eax, dword ptr [edi + 0x3e]
        R.ecx = (R.m.u32(((R.edi + 0x3a) | 0) >>> 0)) | 0; // 76bdff: mov ecx, dword ptr [edi + 0x3a]
        R.ebx = (((R.edi + 0x3a) | 0)) | 0; // 76be02: lea ebx, [edi + 0x3a]
        R.push((R.eax >>> 0)); // 76be05: push eax
        R.push((R.ecx >>> 0)); // 76be06: push ecx
        R.ecx = (0xae2c90) | 0; // 76be07: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 76be0c: call 0x54cdb0
        R.sub((R.eax >>> 0), 0xe, 32); // 76be11: cmp eax, 0xe
        if (!R.cLE) { pc = 0x76be83; continue; } // 76be14: jg 0x76be83
        pc = 0x76be16; continue;
      case 0x76be16:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76be16: mov al, byte ptr [edi + 0x43]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76be19: test al, al
        if (R.zf) { pc = 0x76be83; continue; } // 76be1b: je 0x76be83
        pc = 0x76be1d; continue;
      case 0x76be1d:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 76be1d: lea edx, [esp + 0x18]
        R.push(0xae2c90); // 76be21: push 0xae2c90
        R.push((R.edx >>> 0)); // 76be26: push edx
        R.ecx = (((R.edi + 0x32) | 0)) | 0; // 76be27: lea ecx, [edi + 0x32]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 76be2a: call 0x417c10
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76be2f: mov ax, word ptr [esi + 0x28]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76be33: mov cx, word ptr [esi + 0x2a]
        R.push((R.eax >>> 0)); // 76be37: push eax
        R.push((R.ecx >>> 0)); // 76be38: push ecx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 76be39: lea ecx, [esp + 0x18]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 76be3d: call 0x549ef0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 76be42: mov eax, dword ptr [ebx]
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 76be44: mov edx, dword ptr [ebx + 4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 76be47: mov dword ptr [esp + 0x18], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76be4b: mov cx, word ptr [esp + 0x1a]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 76be50: mov dword ptr [esp + 0x1c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76be54: mov dx, word ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 76be59: cmp cx, dx
        if (R.cf) { pc = 0x76be70; continue; } // 76be5c: jb 0x76be70
        pc = 0x76be5e; continue;
      case 0x76be5e:
        if (!R.cBE) { pc = 0x76be9b; continue; } // 76be5e: ja 0x76be9b
        pc = 0x76be60; continue;
      case 0x76be60:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 76be60: xor ecx, ecx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x10) | 0) >>> 0), 16); // 76be62: cmp ax, word ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 76be67: setl cl
        R.eax = ((R.ecx >>> 0)) | 0; // 76be6a: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76be6c: test eax, eax
        if (R.zf) { pc = 0x76be9b; continue; } // 76be6e: je 0x76be9b
        pc = 0x76be70; continue;
      case 0x76be70:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 76be70: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 76be74: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 76be78: push edx
        R.push((R.eax >>> 0)); // 76be79: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 76be7a: mov ecx, ebx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 76be7c: call 0x417c10
        pc = 0x76be9b; continue; // 76be81: jmp 0x76be9b
      case 0x76be83:
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 76be83: mov ecx, dword ptr [esi + 0x20]
        R.push(0x0); // 76be86: push 0
        R.push((R.esi >>> 0)); // 76be88: push esi
        R.push(0xae2c90); // 76be89: push 0xae2c90
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 76be8e: mov edx, dword ptr [ecx + 0x53]
        R.push(0x0); // 76be91: push 0
        R.push((R.edx >>> 0)); // 76be93: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 76be94: mov ecx, ebp
        R.call(0x76c120, { n: 5, thisEcx: true, calleeClean: true }); // 76be96: call 0x76c120
        pc = 0x76be9b; continue;
      case 0x76be9b:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x4d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76be9b: mov ax, word ptr [esi + 0x4d]
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 76be9f: test ah, 1
        if (R.zf) { pc = 0x76bf49; continue; } // 76bea2: je 0x76bf49
        pc = 0x76bea8; continue;
      case 0x76bea8:
        R.eax = (R.m.u32(((R.edi + 0x52) | 0) >>> 0)) | 0; // 76bea8: mov eax, dword ptr [edi + 0x52]
        R.ecx = (R.m.u32(((R.edi + 0x4e) | 0) >>> 0)) | 0; // 76beab: mov ecx, dword ptr [edi + 0x4e]
        R.ebx = (((R.edi + 0x4e) | 0)) | 0; // 76beae: lea ebx, [edi + 0x4e]
        R.push((R.eax >>> 0)); // 76beb1: push eax
        R.push((R.ecx >>> 0)); // 76beb2: push ecx
        R.ecx = (0xae2c90) | 0; // 76beb3: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 76beb8: call 0x54cdb0
        R.sub((R.eax >>> 0), 0xe, 32); // 76bebd: cmp eax, 0xe
        if (!R.cLE) { pc = 0x76bf3a; continue; } // 76bec0: jg 0x76bf3a
        pc = 0x76bec2; continue;
      case 0x76bec2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76bec2: mov al, byte ptr [edi + 0x57]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76bec5: test al, al
        if (R.zf) { pc = 0x76bf3a; continue; } // 76bec7: je 0x76bf3a
        pc = 0x76bec9; continue;
      case 0x76bec9:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 76bec9: lea edx, [esp + 0x18]
        R.push(0xae2c90); // 76becd: push 0xae2c90
        R.push((R.edx >>> 0)); // 76bed2: push edx
        R.ecx = (((R.edi + 0x46) | 0)) | 0; // 76bed3: lea ecx, [edi + 0x46]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 76bed6: call 0x417c10
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bedb: mov ax, word ptr [esi + 0x28]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bedf: mov cx, word ptr [esi + 0x2a]
        R.push((R.eax >>> 0)); // 76bee3: push eax
        R.push((R.ecx >>> 0)); // 76bee4: push ecx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 76bee5: lea ecx, [esp + 0x18]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 76bee9: call 0x549ef0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 76beee: mov eax, dword ptr [ebx]
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 76bef0: mov edx, dword ptr [ebx + 4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 76bef3: mov dword ptr [esp + 0x18], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bef7: mov cx, word ptr [esp + 0x1a]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 76befc: mov dword ptr [esp + 0x1c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bf00: mov dx, word ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 76bf05: cmp cx, dx
        if (R.cf) { pc = 0x76bf24; continue; } // 76bf08: jb 0x76bf24
        pc = 0x76bf0a; continue;
      case 0x76bf0a:
        if (!R.cBE) { pc = 0x76c026; continue; } // 76bf0a: ja 0x76c026
        pc = 0x76bf10; continue;
      case 0x76bf10:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 76bf10: xor ecx, ecx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x10) | 0) >>> 0), 16); // 76bf12: cmp ax, word ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 76bf17: setl cl
        R.eax = ((R.ecx >>> 0)) | 0; // 76bf1a: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76bf1c: test eax, eax
        if (R.zf) { pc = 0x76c026; continue; } // 76bf1e: je 0x76c026
        pc = 0x76bf24; continue;
      case 0x76bf24:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 76bf24: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 76bf28: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 76bf2c: push edx
        R.push((R.eax >>> 0)); // 76bf2d: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 76bf2e: mov ecx, ebx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 76bf30: call 0x417c10
        pc = 0x76c026; continue; // 76bf35: jmp 0x76c026
      case 0x76bf3a:
        R.push(0x0); // 76bf3a: push 0
        R.push((R.esi >>> 0)); // 76bf3c: push esi
        R.push(0xae2c90); // 76bf3d: push 0xae2c90
        R.push(0x1); // 76bf42: push 1
        pc = 0x76c018; continue; // 76bf44: jmp 0x76c018
      case 0x76bf49:
        R.logic(((R.eax >>> 8) & 0xff) & 0x2, 8); // 76bf49: test ah, 2
        if (!R.zf) { pc = 0x76bf62; continue; } // 76bf4c: jne 0x76bf62
        pc = 0x76bf4e; continue;
      case 0x76bf4e:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 76bf4e: mov eax, dword ptr [esi + 0x20]
        R.push((R.eax >>> 0)); // 76bf51: push eax
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 76bf52: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76bf57: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76bf5a: test eax, eax
        if (R.zf) { pc = 0x76c026; continue; } // 76bf5c: je 0x76c026
        pc = 0x76bf62; continue;
      case 0x76bf62:
        R.ecx = (R.m.u32(((R.edi + 0x66) | 0) >>> 0)) | 0; // 76bf62: mov ecx, dword ptr [edi + 0x66]
        R.edx = (R.m.u32(((R.edi + 0x62) | 0) >>> 0)) | 0; // 76bf65: mov edx, dword ptr [edi + 0x62]
        R.ebx = (((R.edi + 0x62) | 0)) | 0; // 76bf68: lea ebx, [edi + 0x62]
        R.push((R.ecx >>> 0)); // 76bf6b: push ecx
        R.push((R.edx >>> 0)); // 76bf6c: push edx
        R.ecx = (0xae2c90) | 0; // 76bf6d: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 76bf72: call 0x54cdb0
        R.sub((R.eax >>> 0), 0xe, 32); // 76bf77: cmp eax, 0xe
        if (!R.cLE) { pc = 0x76c00e; continue; } // 76bf7a: jg 0x76c00e
        pc = 0x76bf80; continue;
      case 0x76bf80:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76bf80: mov al, byte ptr [edi + 0x6b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76bf83: test al, al
        if (R.zf) { pc = 0x76c00e; continue; } // 76bf85: je 0x76c00e
        pc = 0x76bf8b; continue;
      case 0x76bf8b:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76bf8b: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf7a0) | 0) >>> 0)) | 0; // 76bf8d: mov ecx, dword ptr [0x9cf7a0]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 76bf93: cmp eax, ecx
        if (R.zf) { pc = 0x76bfa8; continue; } // 76bf95: je 0x76bfa8
        pc = 0x76bf97; continue;
      case 0x76bf97:
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 76bf97: mov ecx, dword ptr [esi + 0x20]
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 76bf9a: mov edx, dword ptr [ecx + 0x53]
        R.ecx = (R.m.u32(((R.ebp + 0x36) | 0) >>> 0)) | 0; // 76bf9d: mov ecx, dword ptr [ebp + 0x36]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 76bfa0: mov eax, dword ptr [edx]
        R.sub(R.m.u8(((R.eax + R.ecx) | 0) >>> 0), 0x0, 8); // 76bfa2: cmp byte ptr [eax + ecx], 0
        if (!R.zf) { pc = 0x76c00e; continue; } // 76bfa6: jne 0x76c00e
        pc = 0x76bfa8; continue;
      case 0x76bfa8:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 76bfa8: lea edx, [esp + 0x18]
        R.push(0xae2c90); // 76bfac: push 0xae2c90
        R.push((R.edx >>> 0)); // 76bfb1: push edx
        R.ecx = (((R.edi + 0x5a) | 0)) | 0; // 76bfb2: lea ecx, [edi + 0x5a]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 76bfb5: call 0x417c10
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bfba: mov ax, word ptr [esi + 0x28]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bfbe: mov cx, word ptr [esi + 0x2a]
        R.push((R.eax >>> 0)); // 76bfc2: push eax
        R.push((R.ecx >>> 0)); // 76bfc3: push ecx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 76bfc4: lea ecx, [esp + 0x18]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 76bfc8: call 0x549ef0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 76bfcd: mov eax, dword ptr [ebx]
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 76bfcf: mov edx, dword ptr [ebx + 4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 76bfd2: mov dword ptr [esp + 0x18], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bfd6: mov cx, word ptr [esp + 0x1a]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 76bfdb: mov dword ptr [esp + 0x1c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76bfdf: mov dx, word ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 76bfe4: cmp cx, dx
        if (R.cf) { pc = 0x76bffb; continue; } // 76bfe7: jb 0x76bffb
        pc = 0x76bfe9; continue;
      case 0x76bfe9:
        if (!R.cBE) { pc = 0x76c026; continue; } // 76bfe9: ja 0x76c026
        pc = 0x76bfeb; continue;
      case 0x76bfeb:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 76bfeb: xor ecx, ecx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x10) | 0) >>> 0), 16); // 76bfed: cmp ax, word ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 76bff2: setl cl
        R.eax = ((R.ecx >>> 0)) | 0; // 76bff5: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76bff7: test eax, eax
        if (R.zf) { pc = 0x76c026; continue; } // 76bff9: je 0x76c026
        pc = 0x76bffb; continue;
      case 0x76bffb:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 76bffb: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 76bfff: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 76c003: push edx
        R.push((R.eax >>> 0)); // 76c004: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 76c005: mov ecx, ebx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 76c007: call 0x417c10
        pc = 0x76c026; continue; // 76c00c: jmp 0x76c026
      case 0x76c00e:
        R.push(0x0); // 76c00e: push 0
        R.push((R.esi >>> 0)); // 76c010: push esi
        R.push(0xae2c90); // 76c011: push 0xae2c90
        R.push(0x2); // 76c016: push 2
        pc = 0x76c018; continue;
      case 0x76c018:
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 76c018: mov ecx, dword ptr [esi + 0x20]
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 76c01b: mov edx, dword ptr [ecx + 0x53]
        R.ecx = ((R.ebp >>> 0)) | 0; // 76c01e: mov ecx, ebp
        R.push((R.edx >>> 0)); // 76c020: push edx
        R.call(0x76c120, { n: 5, thisEcx: true, calleeClean: true }); // 76c021: call 0x76c120
        pc = 0x76c026; continue;
      case 0x76c026:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 76c026: mov eax, dword ptr [esi + 0x1c]
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 76c029: mov ecx, dword ptr [eax + 0x53]
        R.push((R.ecx >>> 0)); // 76c02c: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 76c02d: mov ecx, ebp
        R.call(0x76c060, { n: 1, thisEcx: true, calleeClean: true }); // 76c02f: call 0x76c060
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 76c034: mov edx, dword ptr [esi + 0x20]
        R.ecx = ((R.ebp >>> 0)) | 0; // 76c037: mov ecx, ebp
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 76c039: mov eax, dword ptr [edx + 0x53]
        R.push((R.eax >>> 0)); // 76c03c: push eax
        R.call(0x76c060, { n: 1, thisEcx: true, calleeClean: true }); // 76c03d: call 0x76c060
        R.ebx = (R.pop()) | 0; // 76c042: pop ebx
        pc = 0x76c043; continue;
      case 0x76c043:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 76c043: mov ecx, dword ptr [esp + 0x24]
        R.edi = (R.pop()) | 0; // 76c047: pop edi
        R.esi = (R.pop()) | 0; // 76c048: pop esi
        R.ebp = (R.pop()) | 0; // 76c049: pop ebp
        /* fs */ // 76c04a: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 76c051: add esp, 0x24
        return R.ret(1); // 76c054: ret 4
      default: throw new Error(`f_76bab0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
