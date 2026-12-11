// 0x56fab0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afbd0=5, 4afd80=4, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56fab0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56fab0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x56fab0:
        R.esp = (R.sub((R.esp >>> 0), 0x734, 32)) | 0; // 56fab0: sub esp, 0x734
        R.edx = (R.m.u32(((0xb63dfc) | 0) >>> 0)) | 0; // 56fab6: mov edx, dword ptr [0xb63dfc]
        R.push((R.ebx >>> 0)); // 56fabc: push ebx
        R.push((R.ebp >>> 0)); // 56fabd: push ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 56fabe: xor eax, eax
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 56fac0: xor ebp, ebp
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 56fac2: xor ebx, ebx
        R.push((R.esi >>> 0)); // 56fac4: push esi
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 56fac5: cmp edx, eax
        R.push((R.edi >>> 0)); // 56fac7: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 56fac8: mov esi, ecx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 56faca: mov dword ptr [esp + 0x2c], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 56face: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 56fad2: mov dword ptr [esp + 0x14], ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 56fad6: mov dword ptr [esp + 0x1c], eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 56fada: mov dword ptr [esp + 0x30], eax
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x16); // 56fade: mov byte ptr [esp + 0x12], 0x16
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x26); // 56fae3: mov byte ptr [esp + 0x13], 0x26
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 56fae8: mov dword ptr [esp + 0x24], eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 56faec: mov dword ptr [esp + 0x28], eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 56faf0: mov dword ptr [esp + 0x34], eax
        if (R.cLE) { pc = 0x56fb89; continue; } // 56faf4: jle 0x56fb89
        pc = 0x56fafa; continue;
      case 0x56fafa:
        R.edi = (R.m.u32(((0xb63e00) | 0) >>> 0)) | 0; // 56fafa: mov edi, dword ptr [0xb63e00]
        R.ebp = (R.m.u32(((0x9cf7bc) | 0) >>> 0)) | 0; // 56fb00: mov ebp, dword ptr [0x9cf7bc]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 56fb06: xor ecx, ecx
        pc = 0x56fb08; continue;
      case 0x56fb08:
        R.ecx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 56fb08: mov ecx, dword ptr [edi + ecx*4]
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 56fb0b: mov ecx, dword ptr [ecx + 4]
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.ebp >>> 0), 32); // 56fb0e: cmp dword ptr [ecx], ebp
        if (R.zf) { pc = 0x56fb1c; continue; } // 56fb10: je 0x56fb1c
        pc = 0x56fb12; continue;
      case 0x56fb12:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 56fb12: inc eax
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56fb13: movsx ecx, ax
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56fb16: cmp ecx, edx
        if (R.cL) { pc = 0x56fb08; continue; } // 56fb18: jl 0x56fb08
        pc = 0x56fb1a; continue;
      case 0x56fb1a:
        pc = 0x56fb85; continue; // 56fb1a: jmp 0x56fb85
      case 0x56fb1c:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56fb1c: movsx edx, ax
        R.ecx = (R.m.u32(((R.edi + R.edx * 4) | 0) >>> 0)) | 0; // 56fb1f: mov ecx, dword ptr [edi + edx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 56fb22: test ecx, ecx
        if (R.zf) { pc = 0x56fb85; continue; } // 56fb24: je 0x56fb85
        pc = 0x56fb26; continue;
      case 0x56fb26:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56fb26: mov ax, word ptr [ecx + 0x40]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16); // 56fb2a: cmp ax, word ptr [esi + 0x40]
        if (!R.zf) { pc = 0x56fb85; continue; } // 56fb2e: jne 0x56fb85
        pc = 0x56fb30; continue;
      case 0x56fb30:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 56fb30: mov edx, dword ptr [ecx]
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 56fb32: lea eax, [esp + 0x34]
        R.push(0x0); // 56fb36: push 0
        R.push((R.eax >>> 0)); // 56fb38: push eax
        R.callInd(R.m.u32(((R.edx + 0x58) | 0) >>> 0)); // 56fb39: call dword ptr [edx + 0x58]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 56fb3c: xor edi, edi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 56fb3e: mov dword ptr [esp + 0x38], eax
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 56fb42: test ax, ax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 56fb45: mov eax, dword ptr [esp + 0x34]
        if (R.cLE) { pc = 0x56fb78; continue; } // 56fb49: jle 0x56fb78
        pc = 0x56fb4b; continue;
      case 0x56fb4b:
        R.ebp = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 56fb4b: mov ebp, dword ptr [0x9cf2e4]
        pc = 0x56fb51; continue;
      case 0x56fb51:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x2, 16); // 56fb51: cmp bx, 2
        if (!R.cL) { pc = 0x56fb78; continue; } // 56fb55: jge 0x56fb78
        pc = 0x56fb57; continue;
      case 0x56fb57:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56fb57: movsx ecx, di
        R.ecx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 56fb5a: mov ecx, dword ptr [eax + ecx*4]
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 56fb5d: mov edx, dword ptr [ecx + 0x53]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 56fb60: test edx, edx
        if (R.zf) { pc = 0x56fb70; continue; } // 56fb62: je 0x56fb70
        pc = 0x56fb64; continue;
      case 0x56fb64:
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.ebp >>> 0), 32); // 56fb64: cmp dword ptr [edx], ebp
        if (!R.zf) { pc = 0x56fb70; continue; } // 56fb66: jne 0x56fb70
        pc = 0x56fb68; continue;
      case 0x56fb68:
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56fb68: movsx edx, bx
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 56fb6b: inc ebx
        R.m.w32(((R.esp + R.edx * 4 + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 56fb6c: mov dword ptr [esp + edx*4 + 0x24], ecx
        pc = 0x56fb70; continue;
      case 0x56fb70:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 56fb70: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esp + 0x38) | 0) >>> 0), 16); // 56fb71: cmp di, word ptr [esp + 0x38]
        if (R.cL) { pc = 0x56fb51; continue; } // 56fb76: jl 0x56fb51
        pc = 0x56fb78; continue;
      case 0x56fb78:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56fb78: test eax, eax
        if (R.zf) { pc = 0x56fb85; continue; } // 56fb7a: je 0x56fb85
        pc = 0x56fb7c; continue;
      case 0x56fb7c:
        R.push((R.eax >>> 0)); // 56fb7c: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 56fb7d: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56fb82: add esp, 4
        pc = 0x56fb85; continue;
      case 0x56fb85:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 56fb85: mov ebp, dword ptr [esp + 0x14]
        pc = 0x56fb89; continue;
      case 0x56fb89:
        R.sub(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 0x7cf, 16); // 56fb89: cmp word ptr [esi + 0x40], 0x7cf
        if (!R.zf) { pc = 0x56fbaf; continue; } // 56fb8f: jne 0x56fbaf
        pc = 0x56fb91; continue;
      case 0x56fb91:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1, 16); // 56fb91: cmp bx, 1
        if (!R.zf) { pc = 0x56fbaf; continue; } // 56fb95: jne 0x56fbaf
        pc = 0x56fb97; continue;
      case 0x56fb97:
        R.sub(R.m.u8(((R.esi + 0xb2) | 0) >>> 0), 0x2, 8); // 56fb97: cmp byte ptr [esi + 0xb2], 2
        if (R.zf) { pc = 0x56fbaf; continue; } // 56fb9e: je 0x56fbaf
        pc = 0x56fba0; continue;
      case 0x56fba0:
        R.m.w8(((R.esi + 0xb4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56fba0: mov byte ptr [esi + 0xb4], bl
        R.m.w8(((R.esi + 0xb3) | 0) >>> 0, 0x0); // 56fba6: mov byte ptr [esi + 0xb3], 0
        pc = 0x56fbbc; continue; // 56fbad: jmp 0x56fbbc
      case 0x56fbaf:
        R.m.w8(((R.esi + 0xb4) | 0) >>> 0, 0x0); // 56fbaf: mov byte ptr [esi + 0xb4], 0
        R.m.w8(((R.esi + 0xb3) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56fbb6: mov byte ptr [esi + 0xb3], bl
        pc = 0x56fbbc; continue;
      case 0x56fbbc:
        R.push(0x390); // 56fbbc: push 0x390
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x98); // 56fbc1: mov word ptr [esi + 0x3e], 0x98
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 56fbc7: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56fbcc: add esp, 4
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.eax >>> 0)); // 56fbcf: mov dword ptr [esi + 0xa7], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56fbd5: test eax, eax
        if (!R.zf) { pc = 0x56fc50; continue; } // 56fbd7: jne 0x56fc50
        pc = 0x56fbd9; continue;
      case 0x56fbd9:
        R.eax = (((R.esp + 0x544) | 0)) | 0; // 56fbd9: lea eax, [esp + 0x544]
        R.ecx = (((R.esp + 0x644) | 0)) | 0; // 56fbe0: lea ecx, [esp + 0x644]
        R.push((R.eax >>> 0)); // 56fbe7: push eax
        R.push((R.ecx >>> 0)); // 56fbe8: push ecx
        R.push(0x0); // 56fbe9: push 0
        R.push(0x0); // 56fbeb: push 0
        R.push(0x9c42cc); // 56fbed: push 0x9c42cc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56fbf2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56fbf7: add esp, 0x14
        R.edx = (((R.esp + 0x544) | 0)) | 0; // 56fbfa: lea edx, [esp + 0x544]
        R.eax = (((R.esp + 0x644) | 0)) | 0; // 56fc01: lea eax, [esp + 0x644]
        R.push(0x1d2); // 56fc08: push 0x1d2
        R.push((R.edx >>> 0)); // 56fc0d: push edx
        R.push((R.eax >>> 0)); // 56fc0e: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56fc0f: call 0x90d130
        R.push((R.eax >>> 0)); // 56fc14: push eax
        R.push(0x9870e8); // 56fc15: push 0x9870e8
        R.push(0xae24d0); // 56fc1a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56fc1f: call 0x944c9f
        R.push(0x0); // 56fc24: push 0
        R.push(0xae24d0); // 56fc26: push 0xae24d0
        R.push(0x9870e0); // 56fc2b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56fc30: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56fc35: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 56fc38: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 56fc42: or eax, 0xffffffff
        R.edi = (R.pop()) | 0; // 56fc45: pop edi
        R.esi = (R.pop()) | 0; // 56fc46: pop esi
        R.ebp = (R.pop()) | 0; // 56fc47: pop ebp
        R.ebx = (R.pop()) | 0; // 56fc48: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x734, 32)) | 0; // 56fc49: add esp, 0x734
        return R.ret(0); // 56fc4f: ret 
      case 0x56fc50:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 56fc50: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x5d) | 0) >>> 0)) | 0; // 56fc53: mov edx, dword ptr [ecx + 0x5d]
        R.logic(R.m.u8(((R.edx + 0x11c) | 0) >>> 0) & 0x4, 8); // 56fc56: test byte ptr [edx + 0x11c], 4
        if (!R.zf) { pc = 0x56fcac; continue; } // 56fc5d: jne 0x56fcac
        pc = 0x56fc5f; continue;
      case 0x56fc5f:
        R.sub(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 0x7d1, 16); // 56fc5f: cmp word ptr [esi + 0x40], 0x7d1
        if (R.zf) { pc = 0x56fcac; continue; } // 56fc65: je 0x56fcac
        pc = 0x56fc67; continue;
      case 0x56fc67:
        R.edi = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 56fc67: mov edi, dword ptr [0xae235c]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 56fc6d: mov ecx, dword ptr [0xae23b4]
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 56fc73: mov ebx, dword ptr [esp + 0x1c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 56fc77: xor edx, edx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 56fc79: test edi, edi
        if (R.cLE) { pc = 0x56fd04; continue; } // 56fc7b: jle 0x56fd04
        pc = 0x56fc81; continue;
      case 0x56fc81:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 56fc81: test ebx, ebx
        if (!R.zf) { pc = 0x56fd04; continue; } // 56fc83: jne 0x56fd04
        pc = 0x56fc85; continue;
      case 0x56fc85:
        R.eax = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 56fc85: mov eax, dword ptr [ecx + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56fc88: test eax, eax
        if (R.zf) { pc = 0x56fca2; continue; } // 56fc8a: je 0x56fca2
        pc = 0x56fc8c; continue;
      case 0x56fc8c:
        R.ebx = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 56fc8c: mov ebx, dword ptr [0x9cf69c]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebx >>> 0), 32); // 56fc92: cmp dword ptr [eax], ebx
        if (!R.zf) { pc = 0x56fc9e; continue; } // 56fc94: jne 0x56fc9e
        pc = 0x56fc96; continue;
      case 0x56fc96:
        R.ebx = ((R.ecx >>> 0)) | 0; // 56fc96: mov ebx, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 56fc98: mov dword ptr [esp + 0x1c], ebx
        pc = 0x56fca2; continue; // 56fc9c: jmp 0x56fca2
      case 0x56fc9e:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 56fc9e: mov ebx, dword ptr [esp + 0x1c]
        pc = 0x56fca2; continue;
      case 0x56fca2:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 56fca2: inc edx
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56fca3: movsx eax, dx
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 56fca6: cmp eax, edi
        if (R.cL) { pc = 0x56fc81; continue; } // 56fca8: jl 0x56fc81
        pc = 0x56fcaa; continue;
      case 0x56fcaa:
        pc = 0x56fd04; continue; // 56fcaa: jmp 0x56fd04
      case 0x56fcac:
        R.eax = (R.m.u32(((0x9cf6a0) | 0) >>> 0)) | 0; // 56fcac: mov eax, dword ptr [0x9cf6a0]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 56fcb1: mov edi, dword ptr [0xae23d0]
        R.push(0x0); // 56fcb7: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 56fcb9: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 56fcbc: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 56fcbf: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 56fcc2: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 56fcc4: add ecx, edi
        R.push((R.ecx >>> 0)); // 56fcc6: push ecx
        R.call(0x4afd80, { n: 0, thisEcx: false, calleeClean: false }); // 56fcc7: call 0x4afd80
        R.ebx = ((R.eax >>> 0)) | 0; // 56fccc: mov ebx, eax
        R.eax = (R.m.u32(((0x9cf6a0) | 0) >>> 0)) | 0; // 56fcce: mov eax, dword ptr [0x9cf6a0]
        R.push(0x1); // 56fcd3: push 1
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 56fcd5: mov dword ptr [esp + 0x28], ebx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 56fcd9: lea ecx, [eax + eax*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 56fcdc: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 56fcdf: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 56fce2: sub edx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 56fce4: mov eax, dword ptr [0xae23d0]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 56fce9: add edx, eax
        R.push((R.edx >>> 0)); // 56fceb: push edx
        R.call(0x4afd80, { n: 4, thisEcx: false, calleeClean: false }); // 56fcec: call 0x4afd80
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 56fcf1: mov ecx, dword ptr [0xae23b4]
        R.edi = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 56fcf7: mov edi, dword ptr [0xae235c]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 56fcfd: add esp, 0x10
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 56fd00: mov dword ptr [esp + 0x30], eax
        pc = 0x56fd04; continue;
      case 0x56fd04:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 56fd04: xor edx, edx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 56fd06: test edi, edi
        if (R.cLE) { pc = 0x56fdbc; continue; } // 56fd08: jle 0x56fdbc
        pc = 0x56fd0e; continue;
      case 0x56fd0e:
        R.edi = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 56fd0e: mov edi, dword ptr [0x9cf2e4]
        pc = 0x56fd14; continue;
      case 0x56fd14:
        R.eax = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 56fd14: mov eax, dword ptr [ecx + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56fd17: test eax, eax
        if (R.zf) { pc = 0x56fda0; continue; } // 56fd19: je 0x56fda0
        pc = 0x56fd1f; continue;
      case 0x56fd1f:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 56fd1f: mov eax, dword ptr [eax]
        R.ebx = (R.m.u32(((0x9cf764) | 0) >>> 0)) | 0; // 56fd21: mov ebx, dword ptr [0x9cf764]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56fd27: cmp eax, ebx
        if (R.zf) { pc = 0x56fd88; continue; } // 56fd29: je 0x56fd88
        pc = 0x56fd2b; continue;
      case 0x56fd2b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf5bc) | 0) >>> 0), 32); // 56fd2b: cmp eax, dword ptr [0x9cf5bc]
        if (R.zf) { pc = 0x56fd88; continue; } // 56fd31: je 0x56fd88
        pc = 0x56fd33; continue;
      case 0x56fd33:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf5c0) | 0) >>> 0), 32); // 56fd33: cmp eax, dword ptr [0x9cf5c0]
        if (R.zf) { pc = 0x56fd88; continue; } // 56fd39: je 0x56fd88
        pc = 0x56fd3b; continue;
      case 0x56fd3b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf5c4) | 0) >>> 0), 32); // 56fd3b: cmp eax, dword ptr [0x9cf5c4]
        if (R.zf) { pc = 0x56fd88; continue; } // 56fd41: je 0x56fd88
        pc = 0x56fd43; continue;
      case 0x56fd43:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf5c8) | 0) >>> 0), 32); // 56fd43: cmp eax, dword ptr [0x9cf5c8]
        if (R.zf) { pc = 0x56fd88; continue; } // 56fd49: je 0x56fd88
        pc = 0x56fd4b; continue;
      case 0x56fd4b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf69c) | 0) >>> 0), 32); // 56fd4b: cmp eax, dword ptr [0x9cf69c]
        if (R.zf) { pc = 0x56fd90; continue; } // 56fd51: je 0x56fd90
        pc = 0x56fd53; continue;
      case 0x56fd53:
        R.ebp = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 56fd53: mov ebp, dword ptr [0xae23a8]
        R.ebx = (((R.edi + R.edi * 8) | 0)) | 0; // 56fd59: lea ebx, [edi + edi*8]
        R.ebx = (R.shl((R.ebx >>> 0), 0x4, 32)) | 0; // 56fd5c: shl ebx, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 56fd5f: add ebx, edi
        R.ebx = (((R.ebp + R.ebx * 2) | 0)) | 0; // 56fd61: lea ebx, [ebp + ebx*2]
        R.ebp = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 56fd65: mov ebp, dword ptr [ecx + 0x53]
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 56fd68: cmp ebp, ebx
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 56fd6a: mov ebp, dword ptr [esp + 0x14]
        if (!R.zf) { pc = 0x56fd88; continue; } // 56fd6e: jne 0x56fd88
        pc = 0x56fd70; continue;
      case 0x56fd70:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x12c, 16); // 56fd70: cmp bp, 0x12c
        if (!R.cL) { pc = 0x56fd88; continue; } // 56fd75: jge 0x56fd88
        pc = 0x56fd77; continue;
      case 0x56fd77:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56fd77: movsx eax, bp
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 56fd7a: inc ebp
        R.m.w32(((R.esp + R.eax * 4 + 0x94) | 0) >>> 0, (R.ecx >>> 0)); // 56fd7b: mov dword ptr [esp + eax*4 + 0x94], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 56fd82: mov dword ptr [esp + 0x14], ebp
        pc = 0x56fda0; continue; // 56fd86: jmp 0x56fda0
      case 0x56fd88:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf69c) | 0) >>> 0), 32); // 56fd88: cmp eax, dword ptr [0x9cf69c]
        if (!R.zf) { pc = 0x56fda0; continue; } // 56fd8e: jne 0x56fda0
        pc = 0x56fd90; continue;
      case 0x56fd90:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 56fd90: mov eax, dword ptr [esp + 0x18]
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56fd94: movsx ebx, ax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 56fd97: inc eax
        R.m.w32(((R.esp + R.ebx * 4 + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 56fd98: mov dword ptr [esp + ebx*4 + 0x3c], ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 56fd9c: mov dword ptr [esp + 0x18], eax
        pc = 0x56fda0; continue;
      case 0x56fda0:
        R.ebx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 56fda0: mov ebx, dword ptr [0xae235c]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 56fda6: inc edx
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56fda7: movsx eax, dx
        R.ecx = (R.add((R.ecx >>> 0), 0x245, 32)) | 0; // 56fdaa: add ecx, 0x245
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56fdb0: cmp eax, ebx
        if (R.cL) { pc = 0x56fd14; continue; } // 56fdb2: jl 0x56fd14
        pc = 0x56fdb8; continue;
      case 0x56fdb8:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 56fdb8: mov ebx, dword ptr [esp + 0x1c]
        pc = 0x56fdbc; continue;
      case 0x56fdbc:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 56fdbc: test ebx, ebx
        if (R.zf) { pc = 0x56feac; continue; } // 56fdbe: je 0x56feac
        pc = 0x56fdc4; continue;
      case 0x56fdc4:
        R.eax = (R.m.u32(((R.ebx + 0x57) | 0) >>> 0)) | 0; // 56fdc4: mov eax, dword ptr [ebx + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56fdc7: test eax, eax
        if (R.zf) { pc = 0x56feac; continue; } // 56fdc9: je 0x56feac
        pc = 0x56fdcf; continue;
      case 0x56fdcf:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 56fdcf: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 56fdd1: mov edx, dword ptr [0x9cf69c]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56fdd7: cmp ecx, edx
        if (!R.zf) { pc = 0x56fe13; continue; } // 56fdd9: jne 0x56fe13
        pc = 0x56fddb; continue;
      case 0x56fddb:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 56fddb: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 56fddf: xor ecx, ecx
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 56fde1: test dx, dx
        if (R.cLE) { pc = 0x56fe09; continue; } // 56fde4: jle 0x56fe09
        pc = 0x56fde6; continue;
      case 0x56fde6:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56fde6: movsx eax, cx
        R.edi = (R.m.u32(((R.esp + R.eax * 4 + 0x3c) | 0) >>> 0)) | 0; // 56fde9: mov edi, dword ptr [esp + eax*4 + 0x3c]
        R.eax = (((R.esp + R.eax * 4 + 0x3c) | 0)) | 0; // 56fded: lea eax, [esp + eax*4 + 0x3c]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 56fdf1: cmp edi, ebx
        if (!R.zf) { pc = 0x56fdff; continue; } // 56fdf3: jne 0x56fdff
        pc = 0x56fdf5; continue;
      case 0x56fdf5:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 56fdf5: dec edx
        R.edi = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56fdf6: movsx edi, dx
        R.edi = (R.m.u32(((R.esp + R.edi * 4 + 0x3c) | 0) >>> 0)) | 0; // 56fdf9: mov edi, dword ptr [esp + edi*4 + 0x3c]
        R.m.w32(((R.eax) | 0) >>> 0, (R.edi >>> 0)); // 56fdfd: mov dword ptr [eax], edi
        pc = 0x56fdff; continue;
      case 0x56fdff:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 56fdff: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 56fe00: cmp cx, dx
        if (R.cL) { pc = 0x56fde6; continue; } // 56fe03: jl 0x56fde6
        pc = 0x56fe05; continue;
      case 0x56fe05:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 56fe05: mov dword ptr [esp + 0x18], edx
        pc = 0x56fe09; continue;
      case 0x56fe09:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x15); // 56fe09: mov byte ptr [esp + 0x12], 0x15
        pc = 0x56feb0; continue; // 56fe0e: jmp 0x56feb0
      case 0x56fe13:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56fe13: test eax, eax
        if (R.zf) { pc = 0x56feac; continue; } // 56fe15: je 0x56feac
        pc = 0x56fe1b; continue;
      case 0x56fe1b:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 56fe1b: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf764) | 0) >>> 0)) | 0; // 56fe1d: mov ecx, dword ptr [0x9cf764]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 56fe23: cmp eax, ecx
        if (R.zf) { pc = 0x56feac; continue; } // 56fe25: je 0x56feac
        pc = 0x56fe2b; continue;
      case 0x56fe2b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf5bc) | 0) >>> 0), 32); // 56fe2b: cmp eax, dword ptr [0x9cf5bc]
        if (R.zf) { pc = 0x56feac; continue; } // 56fe31: je 0x56feac
        pc = 0x56fe33; continue;
      case 0x56fe33:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf5c0) | 0) >>> 0), 32); // 56fe33: cmp eax, dword ptr [0x9cf5c0]
        if (R.zf) { pc = 0x56feac; continue; } // 56fe39: je 0x56feac
        pc = 0x56fe3b; continue;
      case 0x56fe3b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf5c4) | 0) >>> 0), 32); // 56fe3b: cmp eax, dword ptr [0x9cf5c4]
        if (R.zf) { pc = 0x56feac; continue; } // 56fe41: je 0x56feac
        pc = 0x56fe43; continue;
      case 0x56fe43:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf5c8) | 0) >>> 0), 32); // 56fe43: cmp eax, dword ptr [0x9cf5c8]
        if (R.zf) { pc = 0x56feac; continue; } // 56fe49: je 0x56feac
        pc = 0x56fe4b; continue;
      case 0x56fe4b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf69c) | 0) >>> 0), 32); // 56fe4b: cmp eax, dword ptr [0x9cf69c]
        if (R.zf) { pc = 0x56feac; continue; } // 56fe51: je 0x56feac
        pc = 0x56fe53; continue;
      case 0x56fe53:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 56fe53: xor edx, edx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 56fe55: xor ecx, ecx
        R.logic(((R.ebp >>> 0) & 0xffff) & ((R.ebp >>> 0) & 0xffff), 16); // 56fe57: test bp, bp
        if (R.cLE) { pc = 0x56fe91; continue; } // 56fe5a: jle 0x56fe91
        pc = 0x56fe5c; continue;
      case 0x56fe5c:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56fe5c: movsx eax, cx
        R.edi = (R.m.u32(((R.esp + R.eax * 4 + 0x94) | 0) >>> 0)) | 0; // 56fe5f: mov edi, dword ptr [esp + eax*4 + 0x94]
        R.eax = (((R.esp + R.eax * 4 + 0x94) | 0)) | 0; // 56fe66: lea eax, [esp + eax*4 + 0x94]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 56fe6d: cmp edi, ebx
        if (!R.zf) { pc = 0x56fe83; continue; } // 56fe6f: jne 0x56fe83
        pc = 0x56fe71; continue;
      case 0x56fe71:
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 56fe71: dec ebp
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56fe72: movsx edx, bp
        R.edx = (R.m.u32(((R.esp + R.edx * 4 + 0x94) | 0) >>> 0)) | 0; // 56fe75: mov edx, dword ptr [esp + edx*4 + 0x94]
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 56fe7c: mov dword ptr [eax], edx
        R.edx = (0x1) | 0; // 56fe7e: mov edx, 1
        pc = 0x56fe83; continue;
      case 0x56fe83:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 56fe83: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 56fe84: cmp cx, bp
        if (R.cL) { pc = 0x56fe5c; continue; } // 56fe87: jl 0x56fe5c
        pc = 0x56fe89; continue;
      case 0x56fe89:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 56fe89: test edx, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 56fe8b: mov dword ptr [esp + 0x14], ebp
        if (!R.zf) { pc = 0x56fea7; continue; } // 56fe8f: jne 0x56fea7
        pc = 0x56fe91; continue;
      case 0x56fe91:
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 56fe91: dec ebp
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56fe92: movsx eax, bp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 56fe95: mov dword ptr [esp + 0x14], ebp
        R.ecx = (R.m.u32(((R.esp + R.eax * 4 + 0x94) | 0) >>> 0)) | 0; // 56fe99: mov ecx, dword ptr [esp + eax*4 + 0x94]
        R.m.w32(((R.esp + 0x94) | 0) >>> 0, (R.ecx >>> 0)); // 56fea0: mov dword ptr [esp + 0x94], ecx
        pc = 0x56fea7; continue;
      case 0x56fea7:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x25); // 56fea7: mov byte ptr [esp + 0x13], 0x25
        pc = 0x56feac; continue;
      case 0x56feac:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 56feac: mov edx, dword ptr [esp + 0x18]
        pc = 0x56feb0; continue;
      case 0x56feb0:
        R.edi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 56feb0: mov edi, dword ptr [esp + 0x30]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 56feb4: test edi, edi
        if (R.zf) { pc = 0x56ff9e; continue; } // 56feb6: je 0x56ff9e
        pc = 0x56febc; continue;
      case 0x56febc:
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 56febc: mov eax, dword ptr [edi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56febf: test eax, eax
        if (R.zf) { pc = 0x56ff9e; continue; } // 56fec1: je 0x56ff9e
        pc = 0x56fec7; continue;
      case 0x56fec7:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 56fec7: mov ecx, dword ptr [eax]
        R.ebx = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 56fec9: mov ebx, dword ptr [0x9cf69c]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 56fecf: cmp ecx, ebx
        if (!R.zf) { pc = 0x56ff06; continue; } // 56fed1: jne 0x56ff06
        pc = 0x56fed3; continue;
      case 0x56fed3:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 56fed3: xor ecx, ecx
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 56fed5: test dx, dx
        if (R.cLE) { pc = 0x56fefd; continue; } // 56fed8: jle 0x56fefd
        pc = 0x56feda; continue;
      case 0x56feda:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56feda: movsx eax, cx
        R.ebx = (R.m.u32(((R.esp + R.eax * 4 + 0x3c) | 0) >>> 0)) | 0; // 56fedd: mov ebx, dword ptr [esp + eax*4 + 0x3c]
        R.eax = (((R.esp + R.eax * 4 + 0x3c) | 0)) | 0; // 56fee1: lea eax, [esp + eax*4 + 0x3c]
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 56fee5: cmp ebx, edi
        if (!R.zf) { pc = 0x56fef3; continue; } // 56fee7: jne 0x56fef3
        pc = 0x56fee9; continue;
      case 0x56fee9:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 56fee9: dec edx
        R.ebx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56feea: movsx ebx, dx
        R.ebx = (R.m.u32(((R.esp + R.ebx * 4 + 0x3c) | 0) >>> 0)) | 0; // 56feed: mov ebx, dword ptr [esp + ebx*4 + 0x3c]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 56fef1: mov dword ptr [eax], ebx
        pc = 0x56fef3; continue;
      case 0x56fef3:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 56fef3: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 56fef4: cmp cx, dx
        if (R.cL) { pc = 0x56feda; continue; } // 56fef7: jl 0x56feda
        pc = 0x56fef9; continue;
      case 0x56fef9:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 56fef9: mov dword ptr [esp + 0x18], edx
        pc = 0x56fefd; continue;
      case 0x56fefd:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x12) | 0) >>> 0), -1, 8)); // 56fefd: dec byte ptr [esp + 0x12]
        pc = 0x56ff9e; continue; // 56ff01: jmp 0x56ff9e
      case 0x56ff06:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56ff06: test eax, eax
        if (R.zf) { pc = 0x56ff9e; continue; } // 56ff08: je 0x56ff9e
        pc = 0x56ff0e; continue;
      case 0x56ff0e:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 56ff0e: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf764) | 0) >>> 0)) | 0; // 56ff10: mov ecx, dword ptr [0x9cf764]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 56ff16: cmp eax, ecx
        if (R.zf) { pc = 0x56ff9e; continue; } // 56ff18: je 0x56ff9e
        pc = 0x56ff1e; continue;
      case 0x56ff1e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf5bc) | 0) >>> 0), 32); // 56ff1e: cmp eax, dword ptr [0x9cf5bc]
        if (R.zf) { pc = 0x56ff9e; continue; } // 56ff24: je 0x56ff9e
        pc = 0x56ff26; continue;
      case 0x56ff26:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf5c0) | 0) >>> 0), 32); // 56ff26: cmp eax, dword ptr [0x9cf5c0]
        if (R.zf) { pc = 0x56ff9e; continue; } // 56ff2c: je 0x56ff9e
        pc = 0x56ff2e; continue;
      case 0x56ff2e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf5c4) | 0) >>> 0), 32); // 56ff2e: cmp eax, dword ptr [0x9cf5c4]
        if (R.zf) { pc = 0x56ff9e; continue; } // 56ff34: je 0x56ff9e
        pc = 0x56ff36; continue;
      case 0x56ff36:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf5c8) | 0) >>> 0), 32); // 56ff36: cmp eax, dword ptr [0x9cf5c8]
        if (R.zf) { pc = 0x56ff9e; continue; } // 56ff3c: je 0x56ff9e
        pc = 0x56ff3e; continue;
      case 0x56ff3e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf69c) | 0) >>> 0), 32); // 56ff3e: cmp eax, dword ptr [0x9cf69c]
        if (R.zf) { pc = 0x56ff9e; continue; } // 56ff44: je 0x56ff9e
        pc = 0x56ff46; continue;
      case 0x56ff46:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 56ff46: xor edx, edx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 56ff48: xor ecx, ecx
        R.logic(((R.ebp >>> 0) & 0xffff) & ((R.ebp >>> 0) & 0xffff), 16); // 56ff4a: test bp, bp
        if (R.cLE) { pc = 0x56ff84; continue; } // 56ff4d: jle 0x56ff84
        pc = 0x56ff4f; continue;
      case 0x56ff4f:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56ff4f: movsx eax, cx
        R.ebx = (R.m.u32(((R.esp + R.eax * 4 + 0x94) | 0) >>> 0)) | 0; // 56ff52: mov ebx, dword ptr [esp + eax*4 + 0x94]
        R.eax = (((R.esp + R.eax * 4 + 0x94) | 0)) | 0; // 56ff59: lea eax, [esp + eax*4 + 0x94]
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 56ff60: cmp ebx, edi
        if (!R.zf) { pc = 0x56ff76; continue; } // 56ff62: jne 0x56ff76
        pc = 0x56ff64; continue;
      case 0x56ff64:
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 56ff64: dec ebp
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56ff65: movsx edx, bp
        R.edx = (R.m.u32(((R.esp + R.edx * 4 + 0x94) | 0) >>> 0)) | 0; // 56ff68: mov edx, dword ptr [esp + edx*4 + 0x94]
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 56ff6f: mov dword ptr [eax], edx
        R.edx = (0x1) | 0; // 56ff71: mov edx, 1
        pc = 0x56ff76; continue;
      case 0x56ff76:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 56ff76: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 56ff77: cmp cx, bp
        if (R.cL) { pc = 0x56ff4f; continue; } // 56ff7a: jl 0x56ff4f
        pc = 0x56ff7c; continue;
      case 0x56ff7c:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 56ff7c: test edx, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 56ff7e: mov dword ptr [esp + 0x14], ebp
        if (!R.zf) { pc = 0x56ff9a; continue; } // 56ff82: jne 0x56ff9a
        pc = 0x56ff84; continue;
      case 0x56ff84:
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 56ff84: dec ebp
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56ff85: movsx eax, bp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 56ff88: mov dword ptr [esp + 0x14], ebp
        R.ecx = (R.m.u32(((R.esp + R.eax * 4 + 0x94) | 0) >>> 0)) | 0; // 56ff8c: mov ecx, dword ptr [esp + eax*4 + 0x94]
        R.m.w32(((R.esp + 0x98) | 0) >>> 0, (R.ecx >>> 0)); // 56ff93: mov dword ptr [esp + 0x98], ecx
        pc = 0x56ff9a; continue;
      case 0x56ff9a:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x13) | 0) >>> 0), -1, 8)); // 56ff9a: dec byte ptr [esp + 0x13]
        pc = 0x56ff9e; continue;
      case 0x56ff9e:
        R.ebx = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 56ff9e: movsx ebx, word ptr [esp + 0x18]
        R.edi = (((R.ebx + -0x2) | 0)) | 0; // 56ffa3: lea edi, [ebx - 2]
        R.push((R.edi >>> 0)); // 56ffa6: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 56ffa7: call 0x90cfc0
        R.push((R.edi >>> 0)); // 56ffac: push edi
        R.m.w8(((R.esp + 0x2b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 56ffad: mov byte ptr [esp + 0x2b], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 56ffb1: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x2b) | 0) >>> 0)) << 24 >> 24)) | 0; // 56ffb6: movsx edx, byte ptr [esp + 0x2b]
        R.ebp = (R.m.u32(((R.esp + R.edx * 4 + 0x44) | 0) >>> 0)) | 0; // 56ffbb: mov ebp, dword ptr [esp + edx*4 + 0x44]
        R.edi = (((R.esp + R.edi * 4 + 0x44) | 0)) | 0; // 56ffbf: lea edi, [esp + edi*4 + 0x44]
        R.ecx = (((R.esp + R.edx * 4 + 0x44) | 0)) | 0; // 56ffc3: lea ecx, [esp + edx*4 + 0x44]
        R.edx = (((R.esp + R.ebx * 4 + 0x40) | 0)) | 0; // 56ffc7: lea edx, [esp + ebx*4 + 0x40]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 56ffcb: movsx eax, al
        R.ebx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 56ffce: mov ebx, dword ptr [edx]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebx >>> 0)); // 56ffd0: mov dword ptr [ecx], ebx
        R.eax = (((R.esp + R.eax * 4 + 0x44) | 0)) | 0; // 56ffd2: lea eax, [esp + eax*4 + 0x44]
        R.m.w32(((R.edx) | 0) >>> 0, (R.ebp >>> 0)); // 56ffd6: mov dword ptr [edx], ebp
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 56ffd8: mov edx, dword ptr [edi]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 56ffda: mov ecx, dword ptr [eax]
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 56ffdc: mov dword ptr [eax], edx
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 56ffde: mov eax, dword ptr [esp + 0x1c]
        R.m.w32(((R.edi) | 0) >>> 0, (R.ecx >>> 0)); // 56ffe2: mov dword ptr [edi], ecx
        R.edi = ((R.edi & 0xffff0000) | (((((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56ffe4: movsx di, byte ptr [esp + 0x1b]
        R.push((R.edi >>> 0)); // 56ffea: push edi
        R.ecx = (((R.esp + 0xa0) | 0)) | 0; // 56ffeb: lea ecx, [esp + 0xa0]
        R.push((R.eax >>> 0)); // 56fff2: push eax
        R.push((R.ecx >>> 0)); // 56fff3: push ecx
        R.call(0x4afbd0, { n: 5, thisEcx: false, calleeClean: false }); // 56fff4: call 0x4afbd0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56fff9: add esp, 0x14
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 56fffc: test di, di
        if (R.cLE) { pc = 0x570042; continue; } // 56ffff: jle 0x570042
        pc = 0x570001; continue;
      case 0x570001:
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 570001: mov ebp, dword ptr [esp + 0x2c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 570005: xor eax, eax
        R.edx = (((R.esp + 0x94) | 0)) | 0; // 570007: lea edx, [esp + 0x94]
        R.edi = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 57000e: movsx edi, di
        pc = 0x570011; continue;
      case 0x570011:
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 570011: mov ecx, dword ptr [edx]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 570013: test ecx, ecx
        if (R.zf) { pc = 0x57003a; continue; } // 570015: je 0x57003a
        pc = 0x570017; continue;
      case 0x570017:
        R.ebx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 570017: mov ebx, dword ptr [esi + 0xa7]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 57001d: inc ebp
        R.m.w32(((R.ebx + R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 57001e: mov dword ptr [ebx + eax], ecx
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 570021: mov ecx, dword ptr [esi + 0xa7]
        R.m.w8(((R.ecx + R.eax + 0x4) | 0) >>> 0, 0x0); // 570027: mov byte ptr [ecx + eax + 4], 0
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 57002c: mov ecx, dword ptr [esi + 0xa7]
        R.m.w8(((R.ecx + R.eax + 0x5) | 0) >>> 0, 0x0); // 570032: mov byte ptr [ecx + eax + 5], 0
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 570037: add eax, 6
        pc = 0x57003a; continue;
      case 0x57003a:
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 57003a: add edx, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 57003d: dec edi
        if (!R.zf) { pc = 0x570011; continue; } // 57003e: jne 0x570011
        pc = 0x570040; continue;
      case 0x570040:
        pc = 0x570046; continue; // 570040: jmp 0x570046
      case 0x570042:
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 570042: mov ebp, dword ptr [esp + 0x2c]
        pc = 0x570046; continue;
      case 0x570046:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 570046: movsx cx, byte ptr [esp + 0x12]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 57004c: test cx, cx
        if (R.cLE) { pc = 0x57008d; continue; } // 57004f: jle 0x57008d
        pc = 0x570051; continue;
      case 0x570051:
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 570051: lea eax, [ebp + ebp*2]
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 570055: lea edx, [esp + 0x3c]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 570059: shl eax, 1
        R.edi = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 57005b: movsx edi, cx
        pc = 0x57005e; continue;
      case 0x57005e:
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 57005e: mov ecx, dword ptr [edx]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 570060: test ecx, ecx
        if (R.zf) { pc = 0x570087; continue; } // 570062: je 0x570087
        pc = 0x570064; continue;
      case 0x570064:
        R.ebx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 570064: mov ebx, dword ptr [esi + 0xa7]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 57006a: inc ebp
        R.m.w32(((R.ebx + R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 57006b: mov dword ptr [ebx + eax], ecx
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 57006e: mov ecx, dword ptr [esi + 0xa7]
        R.m.w8(((R.ecx + R.eax + 0x4) | 0) >>> 0, 0x0); // 570074: mov byte ptr [ecx + eax + 4], 0
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 570079: mov ecx, dword ptr [esi + 0xa7]
        R.m.w8(((R.ecx + R.eax + 0x5) | 0) >>> 0, 0x0); // 57007f: mov byte ptr [ecx + eax + 5], 0
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 570084: add eax, 6
        pc = 0x570087; continue;
      case 0x570087:
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 570087: add edx, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 57008a: dec edi
        if (!R.zf) { pc = 0x57005e; continue; } // 57008b: jne 0x57005e
        pc = 0x57008d; continue;
      case 0x57008d:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 57008d: mov ecx, dword ptr [esp + 0x1c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 570091: test ecx, ecx
        if (R.zf) { pc = 0x5700bb; continue; } // 570093: je 0x5700bb
        pc = 0x570095; continue;
      case 0x570095:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 570095: mov edx, dword ptr [esi + 0xa7]
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 57009b: lea eax, [ebp + ebp*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 57009f: shl eax, 1
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5700a1: inc ebp
        R.m.w32(((R.edx + R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 5700a2: mov dword ptr [edx + eax], ecx
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 5700a5: mov ecx, dword ptr [esi + 0xa7]
        R.m.w8(((R.ecx + R.eax + 0x4) | 0) >>> 0, 0x0); // 5700ab: mov byte ptr [ecx + eax + 4], 0
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 5700b0: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.edx + R.eax + 0x5) | 0) >>> 0, 0x0); // 5700b6: mov byte ptr [edx + eax + 5], 0
        pc = 0x5700bb; continue;
      case 0x5700bb:
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5700bb: mov ebx, dword ptr [esp + 0x30]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5700bf: test ebx, ebx
        if (R.zf) { pc = 0x5700e9; continue; } // 5700c1: je 0x5700e9
        pc = 0x5700c3; continue;
      case 0x5700c3:
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 5700c3: mov ecx, dword ptr [esi + 0xa7]
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 5700c9: lea eax, [ebp + ebp*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5700cd: shl eax, 1
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5700cf: inc ebp
        R.m.w32(((R.ecx + R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 5700d0: mov dword ptr [ecx + eax], ebx
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 5700d3: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.edx + R.eax + 0x4) | 0) >>> 0, 0x0); // 5700d9: mov byte ptr [edx + eax + 4], 0
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 5700de: mov ecx, dword ptr [esi + 0xa7]
        R.m.w8(((R.ecx + R.eax + 0x5) | 0) >>> 0, 0x0); // 5700e4: mov byte ptr [ecx + eax + 5], 0
        pc = 0x5700e9; continue;
      case 0x5700e9:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5700e9: mov ecx, dword ptr [0xae235c]
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5700ef: mov eax, dword ptr [0xae23b4]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5700f4: xor edi, edi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5700f6: test ecx, ecx
        if (R.cLE) { pc = 0x570163; continue; } // 5700f8: jle 0x570163
        pc = 0x5700fa; continue;
      case 0x5700fa:
        R.ecx = (((R.ebp + R.ebp * 2) | 0)) | 0; // 5700fa: lea ecx, [ebp + ebp*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5700fe: shl ecx, 1
        pc = 0x570100; continue;
      case 0x570100:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 570100: cmp eax, dword ptr [esp + 0x1c]
        if (R.zf) { pc = 0x570152; continue; } // 570104: je 0x570152
        pc = 0x570106; continue;
      case 0x570106:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 570106: cmp eax, ebx
        if (R.zf) { pc = 0x570152; continue; } // 570108: je 0x570152
        pc = 0x57010a; continue;
      case 0x57010a:
        R.edx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 57010a: mov edx, dword ptr [eax + 0x57]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 57010d: test edx, edx
        if (R.zf) { pc = 0x570152; continue; } // 57010f: je 0x570152
        pc = 0x570111; continue;
      case 0x570111:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 570111: mov edx, dword ptr [edx]
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf5c8) | 0) >>> 0), 32); // 570113: cmp edx, dword ptr [0x9cf5c8]
        if (!R.zf) { pc = 0x570152; continue; } // 570119: jne 0x570152
        pc = 0x57011b; continue;
      case 0x57011b:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x24) | 0) >>> 0), 32); // 57011b: cmp eax, dword ptr [esp + 0x24]
        if (R.zf) { pc = 0x570152; continue; } // 57011f: je 0x570152
        pc = 0x570121; continue;
      case 0x570121:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x28) | 0) >>> 0), 32); // 570121: cmp eax, dword ptr [esp + 0x28]
        if (R.zf) { pc = 0x570152; continue; } // 570125: je 0x570152
        pc = 0x570127; continue;
      case 0x570127:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 570127: mov edx, dword ptr [esi + 0xa7]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 57012d: inc ebp
        R.m.w32(((R.ecx + R.edx) | 0) >>> 0, (R.eax >>> 0)); // 57012e: mov dword ptr [ecx + edx], eax
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 570131: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.ecx + R.edx + 0x4) | 0) >>> 0, 0x0); // 570137: mov byte ptr [ecx + edx + 4], 0
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 57013c: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.ecx + R.edx + 0x5) | 0) >>> 0, 0x0); // 570142: mov byte ptr [ecx + edx + 5], 0
        R.ecx = (R.add((R.ecx >>> 0), 0x6, 32)) | 0; // 570147: add ecx, 6
        R.edx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 57014a: movsx edx, word ptr [esi + 0x3e]
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 57014e: cmp ebp, edx
        if (R.zf) { pc = 0x570163; continue; } // 570150: je 0x570163
        pc = 0x570152; continue;
      case 0x570152:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 570152: inc edi
        R.eax = (R.add((R.eax >>> 0), 0x245, 32)) | 0; // 570153: add eax, 0x245
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 570158: movsx edx, di
        R.sub((R.edx >>> 0), R.m.u32(((0xae235c) | 0) >>> 0), 32); // 57015b: cmp edx, dword ptr [0xae235c]
        if (R.cL) { pc = 0x570100; continue; } // 570161: jl 0x570100
        pc = 0x570163; continue;
      case 0x570163:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 570163: mov eax, dword ptr [0xae235c]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 570168: mov ecx, dword ptr [0xae23b4]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 57016e: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 570170: test eax, eax
        if (R.cLE) { pc = 0x5701d6; continue; } // 570172: jle 0x5701d6
        pc = 0x570174; continue;
      case 0x570174:
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 570174: mov ebx, dword ptr [esp + 0x28]
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 570178: lea eax, [ebp + ebp*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 57017c: shl eax, 1
        pc = 0x57017e; continue;
      case 0x57017e:
        R.edx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 57017e: mov edx, dword ptr [ecx + 0x57]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 570181: test edx, edx
        if (R.zf) { pc = 0x5701c4; continue; } // 570183: je 0x5701c4
        pc = 0x570185; continue;
      case 0x570185:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 570185: mov edx, dword ptr [edx]
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf5c4) | 0) >>> 0), 32); // 570187: cmp edx, dword ptr [0x9cf5c4]
        if (!R.zf) { pc = 0x5701c4; continue; } // 57018d: jne 0x5701c4
        pc = 0x57018f; continue;
      case 0x57018f:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x24) | 0) >>> 0), 32); // 57018f: cmp ecx, dword ptr [esp + 0x24]
        if (R.zf) { pc = 0x5701c4; continue; } // 570193: je 0x5701c4
        pc = 0x570195; continue;
      case 0x570195:
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 570195: cmp ecx, ebx
        if (R.zf) { pc = 0x5701c4; continue; } // 570197: je 0x5701c4
        pc = 0x570199; continue;
      case 0x570199:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 570199: mov edx, dword ptr [esi + 0xa7]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 57019f: inc ebp
        R.m.w32(((R.eax + R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 5701a0: mov dword ptr [eax + edx], ecx
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 5701a3: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.eax + R.edx + 0x4) | 0) >>> 0, 0x0); // 5701a9: mov byte ptr [eax + edx + 4], 0
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 5701ae: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.eax + R.edx + 0x5) | 0) >>> 0, 0x0); // 5701b4: mov byte ptr [eax + edx + 5], 0
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 5701b9: add eax, 6
        R.edx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 5701bc: movsx edx, word ptr [esi + 0x3e]
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 5701c0: cmp ebp, edx
        if (R.zf) { pc = 0x5701d6; continue; } // 5701c2: je 0x5701d6
        pc = 0x5701c4; continue;
      case 0x5701c4:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5701c4: inc edi
        R.ecx = (R.add((R.ecx >>> 0), 0x245, 32)) | 0; // 5701c5: add ecx, 0x245
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5701cb: movsx edx, di
        R.sub((R.edx >>> 0), R.m.u32(((0xae235c) | 0) >>> 0), 32); // 5701ce: cmp edx, dword ptr [0xae235c]
        if (R.cL) { pc = 0x57017e; continue; } // 5701d4: jl 0x57017e
        pc = 0x5701d6; continue;
      case 0x5701d6:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5701d6: mov eax, dword ptr [0xae235c]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5701db: mov ecx, dword ptr [0xae23b4]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5701e1: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5701e3: test eax, eax
        if (R.cLE) { pc = 0x570249; continue; } // 5701e5: jle 0x570249
        pc = 0x5701e7; continue;
      case 0x5701e7:
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5701e7: mov ebx, dword ptr [esp + 0x28]
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 5701eb: lea eax, [ebp + ebp*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5701ef: shl eax, 1
        pc = 0x5701f1; continue;
      case 0x5701f1:
        R.edx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 5701f1: mov edx, dword ptr [ecx + 0x57]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5701f4: test edx, edx
        if (R.zf) { pc = 0x570237; continue; } // 5701f6: je 0x570237
        pc = 0x5701f8; continue;
      case 0x5701f8:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5701f8: mov edx, dword ptr [edx]
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf5c0) | 0) >>> 0), 32); // 5701fa: cmp edx, dword ptr [0x9cf5c0]
        if (!R.zf) { pc = 0x570237; continue; } // 570200: jne 0x570237
        pc = 0x570202; continue;
      case 0x570202:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x24) | 0) >>> 0), 32); // 570202: cmp ecx, dword ptr [esp + 0x24]
        if (R.zf) { pc = 0x570237; continue; } // 570206: je 0x570237
        pc = 0x570208; continue;
      case 0x570208:
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 570208: cmp ecx, ebx
        if (R.zf) { pc = 0x570237; continue; } // 57020a: je 0x570237
        pc = 0x57020c; continue;
      case 0x57020c:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 57020c: mov edx, dword ptr [esi + 0xa7]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 570212: inc ebp
        R.m.w32(((R.eax + R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 570213: mov dword ptr [eax + edx], ecx
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 570216: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.eax + R.edx + 0x4) | 0) >>> 0, 0x0); // 57021c: mov byte ptr [eax + edx + 4], 0
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 570221: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.eax + R.edx + 0x5) | 0) >>> 0, 0x0); // 570227: mov byte ptr [eax + edx + 5], 0
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 57022c: add eax, 6
        R.edx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 57022f: movsx edx, word ptr [esi + 0x3e]
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 570233: cmp ebp, edx
        if (R.zf) { pc = 0x570249; continue; } // 570235: je 0x570249
        pc = 0x570237; continue;
      case 0x570237:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 570237: inc edi
        R.ecx = (R.add((R.ecx >>> 0), 0x245, 32)) | 0; // 570238: add ecx, 0x245
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 57023e: movsx edx, di
        R.sub((R.edx >>> 0), R.m.u32(((0xae235c) | 0) >>> 0), 32); // 570241: cmp edx, dword ptr [0xae235c]
        if (R.cL) { pc = 0x5701f1; continue; } // 570247: jl 0x5701f1
        pc = 0x570249; continue;
      case 0x570249:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x3c); // 570249: mov dword ptr [esp + 0x2c], 0x3c
        pc = 0x570251; continue;
      case 0x570251:
        R.push(0x18); // 570251: push 0x18
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 570253: call 0x90cfc0
        R.push(0x18); // 570258: push 0x18
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 57025a: mov bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 57025c: call 0x90cfc0
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 570261: movsx edi, bl
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 570264: movsx ebx, al
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 570267: mov edx, dword ptr [esi + 0xa7]
        R.ecx = ((R.ebp >>> 0)) | 0; // 57026d: mov ecx, ebp
        R.eax = ((R.ebp >>> 0)) | 0; // 57026f: mov eax, ebp
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 570271: sub ecx, edi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 570273: add esp, 8
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 570276: sub eax, ebx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 570278: dec ecx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 570279: dec eax
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 57027a: lea ecx, [ecx + ecx*2]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 57027d: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 570280: shl eax, 1
        R.edi = (R.m.u32(((R.edx + R.ecx * 2) | 0) >>> 0)) | 0; // 570282: mov edi, dword ptr [edx + ecx*2]
        R.ecx = (((R.edx + R.ecx * 2) | 0)) | 0; // 570285: lea ecx, [edx + ecx*2]
        R.edx = (R.m.u32(((R.edx + R.eax) | 0) >>> 0)) | 0; // 570288: mov edx, dword ptr [edx + eax]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 57028b: mov dword ptr [ecx], edx
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 57028d: mov ecx, dword ptr [esi + 0xa7]
        R.m.w32(((R.eax + R.ecx) | 0) >>> 0, (R.edi >>> 0)); // 570293: mov dword ptr [eax + ecx], edi
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 570296: mov eax, dword ptr [esp + 0x2c]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 57029a: dec eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 57029b: mov dword ptr [esp + 0x2c], eax
        if (!R.zf) { pc = 0x570251; continue; } // 57029f: jne 0x570251
        pc = 0x5702a1; continue;
      case 0x5702a1:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5702a1: mov eax, dword ptr [0xae235c]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5702a6: mov ecx, dword ptr [0xae23b4]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5702ac: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5702ae: test eax, eax
        if (R.cLE) { pc = 0x570314; continue; } // 5702b0: jle 0x570314
        pc = 0x5702b2; continue;
      case 0x5702b2:
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5702b2: mov ebx, dword ptr [esp + 0x28]
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 5702b6: lea eax, [ebp + ebp*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5702ba: shl eax, 1
        pc = 0x5702bc; continue;
      case 0x5702bc:
        R.edx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 5702bc: mov edx, dword ptr [ecx + 0x57]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5702bf: test edx, edx
        if (R.zf) { pc = 0x570302; continue; } // 5702c1: je 0x570302
        pc = 0x5702c3; continue;
      case 0x5702c3:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5702c3: mov edx, dword ptr [edx]
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf5bc) | 0) >>> 0), 32); // 5702c5: cmp edx, dword ptr [0x9cf5bc]
        if (!R.zf) { pc = 0x570302; continue; } // 5702cb: jne 0x570302
        pc = 0x5702cd; continue;
      case 0x5702cd:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x24) | 0) >>> 0), 32); // 5702cd: cmp ecx, dword ptr [esp + 0x24]
        if (R.zf) { pc = 0x570302; continue; } // 5702d1: je 0x570302
        pc = 0x5702d3; continue;
      case 0x5702d3:
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 5702d3: cmp ecx, ebx
        if (R.zf) { pc = 0x570302; continue; } // 5702d5: je 0x570302
        pc = 0x5702d7; continue;
      case 0x5702d7:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 5702d7: mov edx, dword ptr [esi + 0xa7]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5702dd: inc ebp
        R.m.w32(((R.eax + R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 5702de: mov dword ptr [eax + edx], ecx
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 5702e1: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.eax + R.edx + 0x4) | 0) >>> 0, 0x0); // 5702e7: mov byte ptr [eax + edx + 4], 0
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 5702ec: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.eax + R.edx + 0x5) | 0) >>> 0, 0x0); // 5702f2: mov byte ptr [eax + edx + 5], 0
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 5702f7: add eax, 6
        R.edx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 5702fa: movsx edx, word ptr [esi + 0x3e]
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 5702fe: cmp ebp, edx
        if (R.zf) { pc = 0x570314; continue; } // 570300: je 0x570314
        pc = 0x570302; continue;
      case 0x570302:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 570302: inc edi
        R.ecx = (R.add((R.ecx >>> 0), 0x245, 32)) | 0; // 570303: add ecx, 0x245
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 570309: movsx edx, di
        R.sub((R.edx >>> 0), R.m.u32(((0xae235c) | 0) >>> 0), 32); // 57030c: cmp edx, dword ptr [0xae235c]
        if (R.cL) { pc = 0x5702bc; continue; } // 570312: jl 0x5702bc
        pc = 0x570314; continue;
      case 0x570314:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xb3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 570314: mov al, byte ptr [esi + 0xb3]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 57031a: xor ecx, ecx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 57031c: test al, al
        if (R.cLE) { pc = 0x57035f; continue; } // 57031e: jle 0x57035f
        pc = 0x570320; continue;
      case 0x570320:
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 570320: lea eax, [ebp + ebp*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 570324: shl eax, 1
        pc = 0x570326; continue;
      case 0x570326:
        R.edi = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 570326: mov edi, dword ptr [esi + 0xa7]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 57032c: inc ebp
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 57032d: movsx edx, cx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 570330: add eax, 6
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 570333: inc ecx
        R.edx = (R.m.u32(((R.esp + R.edx * 4 + 0x24) | 0) >>> 0)) | 0; // 570334: mov edx, dword ptr [esp + edx*4 + 0x24]
        R.m.w32(((R.eax + R.edi + -0x6) | 0) >>> 0, (R.edx >>> 0)); // 570338: mov dword ptr [eax + edi - 6], edx
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 57033c: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.eax + R.edx + -0x2) | 0) >>> 0, 0x0); // 570342: mov byte ptr [eax + edx - 2], 0
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 570347: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.eax + R.edx + -0x1) | 0) >>> 0, 0x0); // 57034d: mov byte ptr [eax + edx - 1], 0
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esi + 0xb3) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 570352: movsx dx, byte ptr [esi + 0xb3]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 57035a: cmp cx, dx
        if (R.cL) { pc = 0x570326; continue; } // 57035d: jl 0x570326
        pc = 0x57035f; continue;
      case 0x57035f:
        R.sub(R.m.u8(((R.esi + 0xb4) | 0) >>> 0), 0x1, 8); // 57035f: cmp byte ptr [esi + 0xb4], 1
        if (!R.zf) { pc = 0x57036c; continue; } // 570366: jne 0x57036c
        pc = 0x570368; continue;
      case 0x570368:
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), -1, 16)); // 570368: dec word ptr [esi + 0x3e]
        pc = 0x57036c; continue;
      case 0x57036c:
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 57036c: movsx eax, word ptr [esi + 0x3e]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 570370: xor ecx, ecx
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 570372: cmp ebp, eax
        R.edi = (R.pop()) | 0; // 570374: pop edi
        R.esi = (R.pop()) | 0; // 570375: pop esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 570376: sete cl
        R.ebp = (R.pop()) | 0; // 570379: pop ebp
        R.eax = ((R.ecx >>> 0)) | 0; // 57037a: mov eax, ecx
        R.ebx = (R.pop()) | 0; // 57037c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x734, 32)) | 0; // 57037d: add esp, 0x734
        return R.ret(0); // 570383: ret 
      default: throw new Error(`f_56fab0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
