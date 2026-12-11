// 0x40fdf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afbd0=3, 53b3d0=1, 5e8290=9, 5fa730=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=5, 9452ca=1t, 945333=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_40fdf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x40fdf0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x40fdf0:
        R.esp = (R.sub((R.esp >>> 0), 0x3a8, 32)) | 0; // 40fdf0: sub esp, 0x3a8
        R.push((R.ebx >>> 0)); // 40fdf6: push ebx
        R.push((R.ebp >>> 0)); // 40fdf7: push ebp
        R.push((R.esi >>> 0)); // 40fdf8: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 40fdf9: mov esi, ecx
        R.push((R.edi >>> 0)); // 40fdfb: push edi
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 40fdfc: xor ebp, ebp
        R.push(0x30); // 40fdfe: push 0x30
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 40fe00: xor ebx, ebx
        R.m.w16(((R.esi + 0xf2) | 0) >>> 0, 0xc); // 40fe02: mov word ptr [esi + 0xf2], 0xc
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 40fe0b: mov dword ptr [esp + 0x18], ebp
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 40fe0f: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 40fe14: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 40fe17: cmp eax, ebp
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.eax >>> 0)); // 40fe19: mov dword ptr [esi + 0xee], eax
        if (!R.zf) { pc = 0x40fe8a; continue; } // 40fe1f: jne 0x40fe8a
        pc = 0x40fe21; continue;
      case 0x40fe21:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 40fe21: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 40fe25: lea ecx, [esp + 0x128]
        R.push((R.eax >>> 0)); // 40fe2c: push eax
        R.push((R.ecx >>> 0)); // 40fe2d: push ecx
        R.push((R.ebp >>> 0)); // 40fe2e: push ebp
        R.push((R.ebp >>> 0)); // 40fe2f: push ebp
        R.push(0x987ba0); // 40fe30: push 0x987ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 40fe35: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 40fe3a: add esp, 0x14
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 40fe3d: lea edx, [esp + 0x28]
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 40fe41: lea eax, [esp + 0x128]
        R.push(0x35b); // 40fe48: push 0x35b
        R.push((R.edx >>> 0)); // 40fe4d: push edx
        R.push((R.eax >>> 0)); // 40fe4e: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 40fe4f: call 0x90d130
        R.push((R.eax >>> 0)); // 40fe54: push eax
        R.push(0x9870e8); // 40fe55: push 0x9870e8
        R.push(0xae24d0); // 40fe5a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 40fe5f: call 0x944c9f
        R.push((R.ebp >>> 0)); // 40fe64: push ebp
        R.push(0xae24d0); // 40fe65: push 0xae24d0
        R.push(0x9870e0); // 40fe6a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 40fe6f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 40fe74: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 40fe77: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 40fe7d: xor eax, eax
        R.edi = (R.pop()) | 0; // 40fe7f: pop edi
        R.esi = (R.pop()) | 0; // 40fe80: pop esi
        R.ebp = (R.pop()) | 0; // 40fe81: pop ebp
        R.ebx = (R.pop()) | 0; // 40fe82: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x3a8, 32)) | 0; // 40fe83: add esp, 0x3a8
        return R.ret(0); // 40fe89: ret 
      case 0x40fe8a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 40fe8a: mov ax, word ptr [esi + 0x40]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 40fe8e: lea ecx, [esp + 0x24]
        R.push(0x1); // 40fe92: push 1
        R.push((R.ecx >>> 0)); // 40fe94: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 40fe95: mov ecx, dword ptr [esi + 4]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 40fe98: lea edx, [esp + 0x28]
        R.push((R.edx >>> 0)); // 40fe9c: push edx
        R.push((R.eax >>> 0)); // 40fe9d: push eax
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 40fe9e: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 40fea0: mov ecx, dword ptr [0xb5e134]
        R.push((R.edx >>> 0)); // 40fea6: push edx
        R.call(0x5fa730, { n: 5, thisEcx: true, calleeClean: true }); // 40fea7: call 0x5fa730
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 40feac: mov dl, al
        R.eax = ((R.eax & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 40feae: movsx ax, dl
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 40feb2: cmp ax, bp
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 40feb5: mov byte ptr [esp + 0x13], dl
        if (R.cLE) { pc = 0x40fef6; continue; } // 40feb9: jle 0x40fef6
        pc = 0x40febb; continue;
      case 0x40febb:
        R.edi = (((R.esp + 0x20) | 0)) | 0; // 40febb: lea edi, [esp + 0x20]
        R.ebp = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 40febf: movsx ebp, ax
        pc = 0x40fec2; continue;
      case 0x40fec2:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 40fec2: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 40fec4: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 40feca: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 40fecd: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 40fed0: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 40fed2: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 40fed5: push eax
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 40fed6: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 40fedb: mov ecx, dword ptr [esi + 0xee]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 40fee1: add esp, 4
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 40fee4: add edi, 4
        R.m.w32(((R.ecx + R.ebx * 4) | 0) >>> 0, (R.eax >>> 0)); // 40fee7: mov dword ptr [ecx + ebx*4], eax
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 40feea: inc ebx
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 40feeb: dec ebp
        if (!R.zf) { pc = 0x40fec2; continue; } // 40feec: jne 0x40fec2
        pc = 0x40feee; continue;
      case 0x40feee:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 40feee: mov ebp, dword ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 40fef2: mov dl, byte ptr [esp + 0x13]
        pc = 0x40fef6; continue;
      case 0x40fef6:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 40fef6: mov eax, dword ptr [0xae2350]
        R.edi = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 40fefb: mov edi, dword ptr [0xae23a8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 40ff01: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 40ff03: mov dword ptr [esp + 0x18], 0
        if (R.cLE) { pc = 0x40ff9c; continue; } // 40ff0b: jle 0x40ff9c
        pc = 0x40ff11; continue;
      case 0x40ff11:
        R.eax = (R.m.u32(((R.edi + 0x71) | 0) >>> 0)) | 0; // 40ff11: mov eax, dword ptr [edi + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 40ff14: test eax, eax
        if (R.zf) { pc = 0x40ff7c; continue; } // 40ff16: je 0x40ff7c
        pc = 0x40ff18; continue;
      case 0x40ff18:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 40ff18: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cfa0c) | 0) >>> 0)) | 0; // 40ff1a: mov ecx, dword ptr [0x9cfa0c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 40ff20: cmp eax, ecx
        if (!R.zf) { pc = 0x40ff7c; continue; } // 40ff22: jne 0x40ff7c
        pc = 0x40ff24; continue;
      case 0x40ff24:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x64, 16); // 40ff24: cmp bp, 0x64
        if (!R.cL) { pc = 0x40ff7c; continue; } // 40ff28: jge 0x40ff7c
        pc = 0x40ff2a; continue;
      case 0x40ff2a:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 40ff2a: test dl, dl
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 40ff2c: mov dword ptr [esp + 0x1c], 0
        if (R.cLE) { pc = 0x40ff60; continue; } // 40ff34: jle 0x40ff60
        pc = 0x40ff36; continue;
      case 0x40ff36:
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 40ff36: mov eax, dword ptr [esi + 0xee]
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 40ff3c: movsx ecx, dl
        pc = 0x40ff3f; continue;
      case 0x40ff3f:
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 40ff3f: mov ebp, dword ptr [eax]
        R.sub(R.m.u32(((R.ebp + 0x53) | 0) >>> 0), (R.edi >>> 0), 32); // 40ff41: cmp dword ptr [ebp + 0x53], edi
        if (!R.zf) { pc = 0x40ff4e; continue; } // 40ff44: jne 0x40ff4e
        pc = 0x40ff46; continue;
      case 0x40ff46:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 40ff46: mov dword ptr [esp + 0x1c], 1
        pc = 0x40ff4e; continue;
      case 0x40ff4e:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 40ff4e: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 40ff51: dec ecx
        if (!R.zf) { pc = 0x40ff3f; continue; } // 40ff52: jne 0x40ff3f
        pc = 0x40ff54; continue;
      case 0x40ff54:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 40ff54: mov eax, dword ptr [esp + 0x1c]
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 40ff58: mov ebp, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 40ff5c: test eax, eax
        if (!R.zf) { pc = 0x40ff7c; continue; } // 40ff5e: jne 0x40ff7c
        pc = 0x40ff60; continue;
      case 0x40ff60:
        R.push((R.edi >>> 0)); // 40ff60: push edi
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 40ff61: call 0x53b3d0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 40ff66: mov dl, byte ptr [esp + 0x17]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 40ff6a: add esp, 4
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 40ff6d: movsx ecx, bp
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 40ff70: inc ebp
        R.m.w32(((R.esp + R.ecx * 4 + 0x228) | 0) >>> 0, (R.eax >>> 0)); // 40ff71: mov dword ptr [esp + ecx*4 + 0x228], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 40ff78: mov dword ptr [esp + 0x14], ebp
        pc = 0x40ff7c; continue;
      case 0x40ff7c:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 40ff7c: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 40ff80: mov ecx, dword ptr [0xae2350]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 40ff86: inc eax
        R.edi = (R.add((R.edi >>> 0), 0x122, 32)) | 0; // 40ff87: add edi, 0x122
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 40ff8d: mov dword ptr [esp + 0x18], eax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 40ff91: movsx eax, ax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 40ff94: cmp eax, ecx
        if (R.cL) { pc = 0x40ff11; continue; } // 40ff96: jl 0x40ff11
        pc = 0x40ff9c; continue;
      case 0x40ff9c:
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esi + 0xf2) | 0) >>> 0), 16); // 40ff9c: cmp bp, word ptr [esi + 0xf2]
        if (!R.cL) { pc = 0x40ffb2; continue; } // 40ffa3: jge 0x40ffb2
        pc = 0x40ffa5; continue;
      case 0x40ffa5:
        R.edi = (R.pop()) | 0; // 40ffa5: pop edi
        R.esi = (R.pop()) | 0; // 40ffa6: pop esi
        R.ebp = (R.pop()) | 0; // 40ffa7: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 40ffa8: xor eax, eax
        R.ebx = (R.pop()) | 0; // 40ffaa: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x3a8, 32)) | 0; // 40ffab: add esp, 0x3a8
        return R.ret(0); // 40ffb1: ret 
      case 0x40ffb2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 40ffb2: mov cl, byte ptr [esi + 0xf2]
        R.eax = (((R.esp + 0x228) | 0)) | 0; // 40ffb8: lea eax, [esp + 0x228]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 40ffbf: sub cl, dl
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 40ffc1: movsx dx, cl
        R.push((R.edx >>> 0)); // 40ffc5: push edx
        R.push((R.ebp >>> 0)); // 40ffc6: push ebp
        R.push((R.eax >>> 0)); // 40ffc7: push eax
        R.call(0x4afbd0, { n: 3, thisEcx: false, calleeClean: false }); // 40ffc8: call 0x4afbd0
        R.edx = (((R.m.u8(((R.esp + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 40ffcd: movsx edx, byte ptr [esp + 0x1f]
        R.eax = (((R.m.u16(((R.esi + 0xf2) | 0) >>> 0)) << 16 >> 16)) | 0; // 40ffd2: movsx eax, word ptr [esi + 0xf2]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 40ffd9: sub eax, edx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 40ffdb: add esp, 0xc
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 40ffde: xor ecx, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 40ffe0: test eax, eax
        if (R.cLE) { pc = 0x410008; continue; } // 40ffe2: jle 0x410008
        pc = 0x40ffe4; continue;
      case 0x40ffe4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 40ffe4: xor eax, eax
        pc = 0x40ffe6; continue;
      case 0x40ffe6:
        R.edi = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 40ffe6: mov edi, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esp + R.eax * 4 + 0x228) | 0) >>> 0)) | 0; // 40ffec: mov eax, dword ptr [esp + eax*4 + 0x228]
        R.m.w32(((R.edi + R.ebx * 4) | 0) >>> 0, (R.eax >>> 0)); // 40fff3: mov dword ptr [edi + ebx*4], eax
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 40fff6: inc ebx
        R.edi = (((R.m.u16(((R.esi + 0xf2) | 0) >>> 0)) << 16 >> 16)) | 0; // 40fff7: movsx edi, word ptr [esi + 0xf2]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 40fffe: inc ecx
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 40ffff: sub edi, edx
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 410001: movsx eax, cx
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 410004: cmp eax, edi
        if (R.cL) { pc = 0x40ffe6; continue; } // 410006: jl 0x40ffe6
        pc = 0x410008; continue;
      case 0x410008:
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 410008: mov ecx, dword ptr [esi + 0xee]
        R.push(0x4b07d0); // 41000e: push 0x4b07d0
        R.push(0x4); // 410013: push 4
        R.push((R.ebx >>> 0)); // 410015: push ebx
        R.push((R.ecx >>> 0)); // 410016: push ecx
        R.call(0x945333, { n: 0, thisEcx: false, calleeClean: false }); // 410017: call 0x945333
        R.push(0x30); // 41001c: push 0x30
        R.call(0x944e46, { n: 5, thisEcx: false, calleeClean: false }); // 41001e: call 0x944e46
        R.ebx = ((R.eax >>> 0)) | 0; // 410023: mov ebx, eax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 410025: xor edi, edi
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 410027: add esp, 0x14
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 41002a: cmp ebx, edi
        if (!R.zf) { pc = 0x410097; continue; } // 41002c: jne 0x410097
        pc = 0x41002e; continue;
      case 0x41002e:
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 41002e: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 410035: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 410039: push edx
        R.push((R.eax >>> 0)); // 41003a: push eax
        R.push((R.edi >>> 0)); // 41003b: push edi
        R.push((R.edi >>> 0)); // 41003c: push edi
        R.push(0x987ba0); // 41003d: push 0x987ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 410042: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 410047: add esp, 0x14
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 41004a: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 410051: lea edx, [esp + 0x28]
        R.push(0x39a); // 410055: push 0x39a
        R.push((R.ecx >>> 0)); // 41005a: push ecx
        R.push((R.edx >>> 0)); // 41005b: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 41005c: call 0x90d130
        R.push((R.eax >>> 0)); // 410061: push eax
        R.push(0x9870e8); // 410062: push 0x9870e8
        R.push(0xae24d0); // 410067: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 41006c: call 0x944c9f
        R.push((R.edi >>> 0)); // 410071: push edi
        R.push(0xae24d0); // 410072: push 0xae24d0
        R.push(0x9870e0); // 410077: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 41007c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 410081: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 410084: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 41008a: xor eax, eax
        R.edi = (R.pop()) | 0; // 41008c: pop edi
        R.esi = (R.pop()) | 0; // 41008d: pop esi
        R.ebp = (R.pop()) | 0; // 41008e: pop ebp
        R.ebx = (R.pop()) | 0; // 41008f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x3a8, 32)) | 0; // 410090: add esp, 0x3a8
        return R.ret(0); // 410096: ret 
      case 0x410097:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 410097: mov dword ptr [esp + 0x14], edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x3); // 41009b: mov dword ptr [esp + 0x1c], 3
        pc = 0x4100a3; continue;
      case 0x4100a3:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 4100a3: xor ebp, ebp
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4100a5: xor edi, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x4); // 4100a7: mov dword ptr [esp + 0x18], 4
        pc = 0x4100af; continue;
      case 0x4100af:
        R.push(0x3); // 4100af: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4100b1: call 0x90cfc0
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 4100b6: movsx ax, al
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 4100ba: mov edx, dword ptr [esi + 0xee]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4100c0: add esp, 4
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4100c3: movsx ecx, ax
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 4100c6: add ecx, edi
        R.sub(R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0), 0x0, 32); // 4100c8: cmp dword ptr [edx + ecx*4], 0
        if (!R.zf) { pc = 0x4100ed; continue; } // 4100cc: jne 0x4100ed
        pc = 0x4100ce; continue;
      case 0x4100ce:
        R.push(0x3); // 4100ce: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4100d0: call 0x90cfc0
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 4100d5: movsx ax, al
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 4100d9: mov edx, dword ptr [esi + 0xee]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4100df: add esp, 4
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4100e2: movsx ecx, ax
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 4100e5: add ecx, edi
        R.sub(R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0), 0x0, 32); // 4100e7: cmp dword ptr [edx + ecx*4], 0
        if (R.zf) { pc = 0x4100ce; continue; } // 4100eb: je 0x4100ce
        pc = 0x4100ed; continue;
      case 0x4100ed:
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 4100ed: mov ecx, dword ptr [esi + 0xee]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4100f3: mov edx, dword ptr [esp + 0x14]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4100f7: movsx eax, ax
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 4100fa: add eax, edi
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 4100fc: add edx, ebp
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 4100fe: shl eax, 2
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 410101: inc ebp
        R.edi = (R.add((R.edi >>> 0), 0x3, 32)) | 0; // 410102: add edi, 3
        R.ecx = (R.m.u32(((R.eax + R.ecx) | 0) >>> 0)) | 0; // 410105: mov ecx, dword ptr [eax + ecx]
        R.m.w32(((R.ebx + R.edx * 4) | 0) >>> 0, (R.ecx >>> 0)); // 410108: mov dword ptr [ebx + edx*4], ecx
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 41010b: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.eax + R.edx) | 0) >>> 0, 0x0); // 410111: mov dword ptr [eax + edx], 0
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 410118: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 41011c: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 41011d: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x4100af; continue; } // 410121: jne 0x4100af
        pc = 0x410123; continue;
      case 0x410123:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 410123: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 410127: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 41012b: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 41012e: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 41012f: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 410133: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x4100a3; continue; } // 410137: jne 0x4100a3
        pc = 0x41013d; continue;
      case 0x41013d:
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 41013d: mov eax, dword ptr [esi + 0xee]
        R.push((R.eax >>> 0)); // 410143: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 410144: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 410149: add esp, 4
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.ebx >>> 0)); // 41014c: mov dword ptr [esi + 0xee], ebx
        R.eax = (0x1) | 0; // 410152: mov eax, 1
        R.edi = (R.pop()) | 0; // 410157: pop edi
        R.esi = (R.pop()) | 0; // 410158: pop esi
        R.ebp = (R.pop()) | 0; // 410159: pop ebp
        R.ebx = (R.pop()) | 0; // 41015a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x3a8, 32)) | 0; // 41015b: add esp, 0x3a8
        return R.ret(0); // 410161: ret 
      default: throw new Error(`f_40fdf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
