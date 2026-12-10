// 0x8cfc90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 43f4e0=1tc, 4cf5a0=1tc, 53b620=1, 54a110=0t, 598800=5tc, 5a0590=1tc, 600a50=5, 68d020=0t, 68d040=0t, 68d1b0=0t, 8420e0=2tc, 8cd240=3c, 8cd450=4tc, 8cdb80=6c, 8cdd80=3tc, 8cee70=2tc, 8e7a70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cfc90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cfc90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8cfc90:
        R.push(0xffffffff); // 8cfc90: push -1
        R.push(0x963ff8); // 8cfc92: push 0x963ff8
        R.eax = (0) | 0; // 8cfc97: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8cfc9d: push eax
        /* fs */ // 8cfc9e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x28, 32)) | 0; // 8cfca5: sub esp, 0x28
        R.push((R.ebx >>> 0)); // 8cfca8: push ebx
        R.push((R.ebp >>> 0)); // 8cfca9: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 8cfcaa: mov ebp, ecx
        R.push((R.esi >>> 0)); // 8cfcac: push esi
        R.push((R.edi >>> 0)); // 8cfcad: push edi
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8cfcae: lea ecx, [esp + 0x20]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8cfcb2: call 0x54a110
        R.esi = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 8cfcb7: mov esi, dword ptr [esp + 0x48]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8cfcbb: mov edx, dword ptr [0xae23b4]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x0); // 8cfcc1: mov dword ptr [esp + 0x40], 0
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8cfcc9: mov eax, dword ptr [esi + 8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cfccc: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cfcce: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8cfcd1: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cfcd4: add ecx, eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8cfcd6: mov eax, dword ptr [esi + 0xc]
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 8cfcd9: lea edi, [edx + ecx*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8cfcdc: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8cfcdf: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cfce2: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8cfce8: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8cfceb: mov eax, dword ptr [0xae23bc]
        R.ebx = (((R.eax + R.edx * 2) | 0)) | 0; // 8cfcf0: lea ebx, [eax + edx*2]
        R.push((R.ebx >>> 0)); // 8cfcf3: push ebx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8cfcf4: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cfcf9: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8cfcfb: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8cfd29; continue; } // 8cfd00: je 0x8cfd29
        pc = 0x8cfd02; continue;
      case 0x8cfd02:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cfd02: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8cfd05: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8cfd08: cmp cl, 5
        if (R.zf) { pc = 0x8cfd29; continue; } // 8cfd0b: je 0x8cfd29
        pc = 0x8cfd0d; continue;
      case 0x8cfd0d:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8cfd0d: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8cfd10: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cfd16: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8cfd19: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cfd1c: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cfd1e: add ecx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8cfd20: lea edx, [ecx + edx*4]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 8cfd23: mov dword ptr [esp + 0x48], edx
        pc = 0x8cfd31; continue; // 8cfd27: jmp 0x8cfd31
      case 0x8cfd29:
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x0); // 8cfd29: mov dword ptr [esp + 0x48], 0
        pc = 0x8cfd31; continue;
      case 0x8cfd31:
        R.logic(R.m.u8(((R.esi + 0x30) | 0) >>> 0) & 0xf, 8); // 8cfd31: test byte ptr [esi + 0x30], 0xf
        if (R.zf) { pc = 0x8cfd9a; continue; } // 8cfd35: je 0x8cfd9a
        pc = 0x8cfd37; continue;
      case 0x8cfd37:
        R.sub(R.m.u8(((R.esi + 0x2c) | 0) >>> 0), 0x13, 8); // 8cfd37: cmp byte ptr [esi + 0x2c], 0x13
        if (R.zf) { pc = 0x8cfd9a; continue; } // 8cfd3b: je 0x8cfd9a
        pc = 0x8cfd3d; continue;
      case 0x8cfd3d:
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 8cfd3d: lea eax, [esp + 0x20]
        R.ecx = ((R.ebp >>> 0)) | 0; // 8cfd41: mov ecx, ebp
        R.push((R.eax >>> 0)); // 8cfd43: push eax
        R.push((R.esi >>> 0)); // 8cfd44: push esi
        R.call(0x8cee70, { n: 2, thisEcx: true, calleeClean: true }); // 8cfd45: call 0x8cee70
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 8cfd4a: mov ecx, dword ptr [esp + 0x50]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8cfd4e: test ecx, ecx
        if (R.zf) { pc = 0x8cfd55; continue; } // 8cfd50: je 0x8cfd55
        pc = 0x8cfd52; continue;
      case 0x8cfd52:
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8cfd52: mov word ptr [ecx], ax
        pc = 0x8cfd55; continue;
      case 0x8cfd55:
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 8cfd55: test ax, ax
        if (!R.zf) { pc = 0x8cfe0f; continue; } // 8cfd58: jne 0x8cfe0f
        pc = 0x8cfd5e; continue;
      case 0x8cfd5e:
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 8cfd5e: mov eax, dword ptr [0xae2c90]
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 8cfd63: mov ecx, dword ptr [0xae2c94]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8cfd69: mov dx, word ptr [esp + 0x22]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8cfd6e: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 8cfd72: mov dword ptr [esp + 0x1c], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8cfd76: mov cx, word ptr [esp + 0x1a]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 8cfd7b: cmp cx, dx
        if (R.cf) { pc = 0x8cffec; continue; } // 8cfd7e: jb 0x8cffec
        pc = 0x8cfd84; continue;
      case 0x8cfd84:
        if (!R.cBE) { pc = 0x8cfd9a; continue; } // 8cfd84: ja 0x8cfd9a
        pc = 0x8cfd86; continue;
      case 0x8cfd86:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8cfd86: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x20) | 0) >>> 0), 16); // 8cfd88: cmp ax, word ptr [esp + 0x20]
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 8cfd8d: setl dl
        R.eax = ((R.edx >>> 0)) | 0; // 8cfd90: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cfd92: test eax, eax
        if (!R.zf) { pc = 0x8cffec; continue; } // 8cfd94: jne 0x8cffec
        pc = 0x8cfd9a; continue;
      case 0x8cfd9a:
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 8cfd9a: mov eax, dword ptr [esp + 0x54]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cfd9e: test eax, eax
        if (!R.zf) { pc = 0x8cfe16; continue; } // 8cfda0: jne 0x8cfe16
        pc = 0x8cfda2; continue;
      case 0x8cfda2:
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 8cfda2: mov eax, dword ptr [ebx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cfda5: test eax, eax
        if (R.zf) { pc = 0x8cfe16; continue; } // 8cfda7: je 0x8cfe16
        pc = 0x8cfda9; continue;
      case 0x8cfda9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cfda9: mov al, byte ptr [esi + 0x11]
        R.push((R.eax >>> 0)); // 8cfdac: push eax
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 8cfdad: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8cfdb2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cfdb5: test eax, eax
        if (R.zf) { pc = 0x8cfe16; continue; } // 8cfdb7: je 0x8cfe16
        pc = 0x8cfdb9; continue;
      case 0x8cfdb9:
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 8cfdb9: mov eax, dword ptr [esp + 0x4c]
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 8cfdbd: mov ecx, dword ptr [esp + 0x48]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8cfdc1: cmp eax, ecx
        if (!R.zf) { pc = 0x8cfdf2; continue; } // 8cfdc3: jne 0x8cfdf2
        pc = 0x8cfdc5; continue;
      case 0x8cfdc5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cfdc5: mov cl, byte ptr [esi + 0x2f]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8cfdc8: test cl, cl
        if (!R.zf) { pc = 0x8cfdf2; continue; } // 8cfdca: jne 0x8cfdf2
        pc = 0x8cfdcc; continue;
      case 0x8cfdcc:
        R.push(0x0); // 8cfdcc: push 0
        R.push(0x0); // 8cfdce: push 0
        R.push((R.esi >>> 0)); // 8cfdd0: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8cfdd1: mov ecx, ebp
        R.call(0x8cd240, { n: 3, thisEcx: false, calleeClean: true }); // 8cfdd3: call 0x8cd240
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cfdd8: test eax, eax
        if (!R.zf) { pc = 0x8cfdee; continue; } // 8cfdda: jne 0x8cfdee
        pc = 0x8cfddc; continue;
      case 0x8cfddc:
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 8cfddc: mov ecx, dword ptr [esp + 0x50]
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 8cfde0: mov edx, dword ptr [esp + 0x4c]
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 8cfde4: mov eax, dword ptr [esp + 0x48]
        R.push((R.ecx >>> 0)); // 8cfde8: push ecx
        R.push((R.edx >>> 0)); // 8cfde9: push edx
        R.push((R.ebx >>> 0)); // 8cfdea: push ebx
        R.push((R.eax >>> 0)); // 8cfdeb: push eax
        pc = 0x8cfe02; continue; // 8cfdec: jmp 0x8cfe02
      case 0x8cfdee:
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 8cfdee: mov eax, dword ptr [esp + 0x4c]
        pc = 0x8cfdf2; continue;
      case 0x8cfdf2:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8cfdf2: cmp eax, edi
        if (!R.zf) { pc = 0x8cfe16; continue; } // 8cfdf4: jne 0x8cfe16
        pc = 0x8cfdf6; continue;
      case 0x8cfdf6:
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 8cfdf6: mov ecx, dword ptr [esp + 0x50]
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 8cfdfa: mov edx, dword ptr [esp + 0x48]
        R.push((R.ecx >>> 0)); // 8cfdfe: push ecx
        R.push((R.eax >>> 0)); // 8cfdff: push eax
        R.push((R.ebx >>> 0)); // 8cfe00: push ebx
        R.push((R.edx >>> 0)); // 8cfe01: push edx
        pc = 0x8cfe02; continue;
      case 0x8cfe02:
        R.push((R.edi >>> 0)); // 8cfe02: push edi
        R.push((R.esi >>> 0)); // 8cfe03: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8cfe04: mov ecx, ebp
        R.call(0x8cdb80, { n: 6, thisEcx: false, calleeClean: true }); // 8cfe06: call 0x8cdb80
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cfe0b: test eax, eax
        if (R.zf) { pc = 0x8cfe16; continue; } // 8cfe0d: je 0x8cfe16
        pc = 0x8cfe0f; continue;
      case 0x8cfe0f:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 8cfe0f: mov al, 2
        pc = 0x8cffee; continue; // 8cfe11: jmp 0x8cffee
      case 0x8cfe16:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8cfe16: mov ecx, dword ptr [0xae2a38]
        R.push(0x0); // 8cfe1c: push 0
        R.push(0x0); // 8cfe1e: push 0
        R.push(0x0); // 8cfe20: push 0
        R.push(0x0); // 8cfe22: push 0
        R.push((R.ebx >>> 0)); // 8cfe24: push ebx
        R.push((R.edi >>> 0)); // 8cfe25: push edi
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8cfe26: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 8cfe2b: mov ecx, eax
        R.call(0x598800, { n: 5, thisEcx: true, calleeClean: true }); // 8cfe2d: call 0x598800
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 8cfe32: test edx, edx
        if (!R.cLE) { pc = 0x8cfe42; continue; } // 8cfe34: jg 0x8cfe42
        pc = 0x8cfe36; continue;
      case 0x8cfe36:
        if (R.cL) { pc = 0x8cfe3c; continue; } // 8cfe36: jl 0x8cfe3c
        pc = 0x8cfe38; continue;
      case 0x8cfe38:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cfe38: test eax, eax
        if (!R.cf) { pc = 0x8cfe42; continue; } // 8cfe3a: jae 0x8cfe42
        pc = 0x8cfe3c; continue;
      case 0x8cfe3c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cfe3c: xor eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 8cfe3e: mov dword ptr [esp + 0x1c], eax
        pc = 0x8cfe42; continue;
      case 0x8cfe42:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 8cfe42: mov dword ptr [esp + 0x14], eax
        R.push(0x4); // 8cfe46: push 4
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8cfe48: lea ecx, [esp + 0x18]
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, 0x1); // 8cfe4c: mov byte ptr [esp + 0x44], 1
        R.call(0x43f4e0, { n: 1, thisEcx: true, calleeClean: true }); // 8cfe51: call 0x43f4e0
        R.edx = R.eax < 0 ? -1 : 0; // 8cfe56: cdq 
        R.push(0x0); // 8cfe57: push 0
        R.push(0x1); // 8cfe59: push 1
        R.ebx = ((R.eax >>> 0)) | 0; // 8cfe5b: mov ebx, eax
        R.push(0x1); // 8cfe5d: push 1
        R.push(0x0); // 8cfe5f: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 8cfe61: mov ecx, esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 8cfe63: mov dword ptr [esp + 0x28], ebx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 8cfe67: mov dword ptr [esp + 0x2c], edx
        R.call(0x8e7a70, { n: 4, thisEcx: true, calleeClean: true }); // 8cfe6b: call 0x8e7a70
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8cfe70: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 8cfe74: mov eax, dword ptr [esp + 0x4c]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8cfe78: cmp eax, edi
        if (!R.zf) { pc = 0x8cff85; continue; } // 8cfe7a: jne 0x8cff85
        pc = 0x8cfe80; continue;
      case 0x8cfe80:
        R.fpush(R.i64(((R.esp + 0x18) | 0))); // 8cfe80: fild qword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.1; // 8cfe84: fmul qword ptr [0x9689c0]
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 8cfe8a: fild dword ptr [esp + 0x10]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 8cfe8e: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8cfe90: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8cfe92: test ah, 0x41
        if (!R.zf) { pc = 0x8cff6a; continue; } // 8cfe95: jne 0x8cff6a
        pc = 0x8cfe9b; continue;
      case 0x8cfe9b:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 8cfe9b: mov eax, dword ptr [esp + 0x50]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cfe9f: test eax, eax
        if (R.zf) { pc = 0x8cfea8; continue; } // 8cfea1: je 0x8cfea8
        pc = 0x8cfea3; continue;
      case 0x8cfea3:
        R.m.w16(((R.eax) | 0) >>> 0, 0x3); // 8cfea3: mov word ptr [eax], 3
        pc = 0x8cfea8; continue;
      case 0x8cfea8:
        R.push(0x0); // 8cfea8: push 0
        R.push(0x0); // 8cfeaa: push 0
        R.push(0x1); // 8cfeac: push 1
        R.push(0x0); // 8cfeae: push 0
        R.push((R.edi >>> 0)); // 8cfeb0: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8cfeb1: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8cfeb6: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cfeb9: test eax, eax
        if (!R.zf) { pc = 0x8cffa8; continue; } // 8cfebb: jne 0x8cffa8
        pc = 0x8cfec1; continue;
      case 0x8cfec1:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8cfec1: lea ecx, [esp + 0x28]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 8cfec5: call 0x68d020
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8cfeca: mov ecx, dword ptr [ebp + 0x856]
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8cfed0: mov esi, dword ptr [esp + 0x1c]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 8cfed4: lea eax, [esp + 0x28]
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, 0x2); // 8cfed8: mov byte ptr [esp + 0x40], 2
        R.push((R.eax >>> 0)); // 8cfedd: push eax
        R.push((R.edi >>> 0)); // 8cfede: push edi
        R.call(0x8420e0, { n: 2, thisEcx: true, calleeClean: true }); // 8cfedf: call 0x8420e0
        R.ecx = (R.m.u32(((R.esp + 0x2a) | 0) >>> 0)) | 0; // 8cfee4: mov ecx, dword ptr [esp + 0x2a]
        R.m.w32(((R.esp + 0x32) | 0) >>> 0, (R.ecx >>> 0)); // 8cfee8: mov dword ptr [esp + 0x32], ecx
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8cfeec: lea ecx, [esp + 0x28]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8cfef0: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cfef5: test eax, eax
        if (R.zf) { pc = 0x8cff31; continue; } // 8cfef7: je 0x8cff31
        pc = 0x8cfef9; continue;
      case 0x8cfef9:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8cfef9: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8cfefb: mov ecx, dword ptr [0xae23bc]
        R.push(0x0); // 8cff01: push 0
        R.push((R.edi >>> 0)); // 8cff03: push edi
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8cff04: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8cff07: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8cff0a: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8cff0d: lea edx, [ecx + eax*2]
        R.ecx = ((R.ebp >>> 0)) | 0; // 8cff10: mov ecx, ebp
        R.push((R.edx >>> 0)); // 8cff12: push edx
        R.call(0x8cdd80, { n: 3, thisEcx: true, calleeClean: true }); // 8cff13: call 0x8cdd80
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cff18: test eax, eax
        if (R.zf) { pc = 0x8cff24; continue; } // 8cff1a: je 0x8cff24
        pc = 0x8cff1c; continue;
      case 0x8cff1c:
        R.eax = (R.m.u32(((R.eax + 0x1b) | 0) >>> 0)) | 0; // 8cff1c: mov eax, dword ptr [eax + 0x1b]
        R.edx = R.eax < 0 ? -1 : 0; // 8cff1f: cdq 
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cff20: add ebx, eax
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 8cff22: adc esi, edx
        pc = 0x8cff24; continue;
      case 0x8cff24:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8cff24: lea ecx, [esp + 0x28]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8cff28: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cff2d: test eax, eax
        if (!R.zf) { pc = 0x8cfef9; continue; } // 8cff2f: jne 0x8cfef9
        pc = 0x8cff31; continue;
      case 0x8cff31:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8cff31: mov eax, dword ptr [esp + 0x10]
        R.edx = R.eax < 0 ? -1 : 0; // 8cff35: cdq 
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 8cff36: cmp esi, edx
        if (R.cL) { pc = 0x8cff55; continue; } // 8cff38: jl 0x8cff55
        pc = 0x8cff3a; continue;
      case 0x8cff3a:
        if (!R.cLE) { pc = 0x8cff40; continue; } // 8cff3a: jg 0x8cff40
        pc = 0x8cff3c; continue;
      case 0x8cff3c:
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 8cff3c: cmp ebx, eax
        if (R.cBE) { pc = 0x8cff55; continue; } // 8cff3e: jbe 0x8cff55
        pc = 0x8cff40; continue;
      case 0x8cff40:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8cff40: lea ecx, [esp + 0x28]
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, 0x1); // 8cff44: mov byte ptr [esp + 0x40], 1
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 8cff49: call 0x68d040
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 8cff4e: mov al, 1
        pc = 0x8cffee; continue; // 8cff50: jmp 0x8cffee
      case 0x8cff55:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8cff55: lea ecx, [esp + 0x28]
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, 0x1); // 8cff59: mov byte ptr [esp + 0x40], 1
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 8cff5e: call 0x68d040
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 8cff63: mov al, 2
        pc = 0x8cffee; continue; // 8cff65: jmp 0x8cffee
      case 0x8cff6a:
        R.ebx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 8cff6a: mov ebx, dword ptr [esp + 0x50]
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 8cff6e: mov eax, dword ptr [esp + 0x54]
        R.push((R.ebx >>> 0)); // 8cff72: push ebx
        R.push((R.eax >>> 0)); // 8cff73: push eax
        R.push((R.esi >>> 0)); // 8cff74: push esi
        R.push((R.edi >>> 0)); // 8cff75: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8cff76: mov ecx, ebp
        R.call(0x8cd450, { n: 4, thisEcx: true, calleeClean: true }); // 8cff78: call 0x8cd450
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cff7d: test eax, eax
        if (!R.zf) { pc = 0x8cff89; continue; } // 8cff7f: jne 0x8cff89
        pc = 0x8cff81; continue;
      case 0x8cff81:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 8cff81: mov al, 1
        pc = 0x8cffee; continue; // 8cff83: jmp 0x8cffee
      case 0x8cff85:
        R.ebx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 8cff85: mov ebx, dword ptr [esp + 0x50]
        pc = 0x8cff89; continue;
      case 0x8cff89:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 8cff89: mov eax, dword ptr [esp + 0x48]
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 8cff8d: mov ecx, dword ptr [esp + 0x4c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8cff91: cmp eax, ecx
        if (!R.zf) { pc = 0x8cffac; continue; } // 8cff93: jne 0x8cffac
        pc = 0x8cff95; continue;
      case 0x8cff95:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 8cff95: mov ecx, dword ptr [esp + 0x54]
        R.push((R.ebx >>> 0)); // 8cff99: push ebx
        R.push((R.ecx >>> 0)); // 8cff9a: push ecx
        R.push((R.esi >>> 0)); // 8cff9b: push esi
        R.push((R.eax >>> 0)); // 8cff9c: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 8cff9d: mov ecx, ebp
        R.call(0x8cd450, { n: 4, thisEcx: true, calleeClean: true }); // 8cff9f: call 0x8cd450
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cffa4: test eax, eax
        if (!R.zf) { pc = 0x8cffac; continue; } // 8cffa6: jne 0x8cffac
        pc = 0x8cffa8; continue;
      case 0x8cffa8:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 8cffa8: mov al, 1
        pc = 0x8cffee; continue; // 8cffaa: jmp 0x8cffee
      case 0x8cffac:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8cffac: test ebx, ebx
        if (R.zf) { pc = 0x8cffb5; continue; } // 8cffae: je 0x8cffb5
        pc = 0x8cffb0; continue;
      case 0x8cffb0:
        R.m.w16(((R.ebx) | 0) >>> 0, 0x0); // 8cffb0: mov word ptr [ebx], 0
        pc = 0x8cffb5; continue;
      case 0x8cffb5:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8cffb5: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cffb8: test eax, eax
        if (!R.zf) { pc = 0x8cffcc; continue; } // 8cffba: jne 0x8cffcc
        pc = 0x8cffbc; continue;
      case 0x8cffbc:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cffbc: mov dl, byte ptr [esi + 0x11]
        R.push((R.edx >>> 0)); // 8cffbf: push edx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 8cffc0: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8cffc5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cffc8: test eax, eax
        if (R.zf) { pc = 0x8cffec; continue; } // 8cffca: je 0x8cffec
        pc = 0x8cffcc; continue;
      case 0x8cffcc:
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 8cffcc: mov edx, dword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8cffd0: xor al, al
        R.ebp = (R.add((R.ebp >>> 0), 0x8ac, 32)) | 0; // 8cffd2: add ebp, 0x8ac
        R.ecx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 8cffd8: mov ecx, dword ptr [edx + 0x53]
        pc = 0x8cffdb; continue;
      case 0x8cffdb:
        R.edi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8cffdb: mov edi, dword ptr [ebp]
        R.sub(R.m.u32(((R.edi + 0xa) | 0) >>> 0), (R.ecx >>> 0), 32); // 8cffde: cmp dword ptr [edi + 0xa], ecx
        if (R.zf) { pc = 0x8d0003; continue; } // 8cffe1: je 0x8d0003
        pc = 0x8cffe3; continue;
      case 0x8cffe3:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8cffe3: inc al
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 8cffe5: add ebp, 4
        R.sub(((R.eax >>> 0) & 0xff), 0x1c, 8); // 8cffe8: cmp al, 0x1c
        if (R.cL) { pc = 0x8cffdb; continue; } // 8cffea: jl 0x8cffdb
        pc = 0x8cffec; continue;
      case 0x8cffec:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8cffec: xor al, al
        pc = 0x8cffee; continue;
      case 0x8cffee:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8cffee: mov ecx, dword ptr [esp + 0x38]
        R.edi = (R.pop()) | 0; // 8cfff2: pop edi
        R.esi = (R.pop()) | 0; // 8cfff3: pop esi
        R.ebp = (R.pop()) | 0; // 8cfff4: pop ebp
        R.ebx = (R.pop()) | 0; // 8cfff5: pop ebx
        /* fs */ // 8cfff6: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x34, 32)) | 0; // 8cfffd: add esp, 0x34
        return R.ret(4); // 8d0000: ret 0x10
      case 0x8d0003:
        R.ebp = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8d0003: mov ebp, dword ptr [ebp]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8d0006: test ebp, ebp
        if (R.zf) { pc = 0x8cffec; continue; } // 8d0008: je 0x8cffec
        pc = 0x8d000a; continue;
      case 0x8d000a:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8d000a: mov eax, dword ptr [ebp]
        R.push((R.ebx >>> 0)); // 8d000d: push ebx
        R.push(0xae2c90); // 8d000e: push 0xae2c90
        R.push((R.edx >>> 0)); // 8d0013: push edx
        R.push((R.esi >>> 0)); // 8d0014: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8d0015: mov ecx, ebp
        R.callInd(R.m.u32(((R.eax + 0xc) | 0) >>> 0)); // 8d0017: call dword ptr [eax + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d001a: test eax, eax
        if (!R.zf) { pc = 0x8cffec; continue; } // 8d001c: jne 0x8cffec
        pc = 0x8d001e; continue;
      case 0x8d001e:
        R.sub(R.m.u16(((R.ebx) | 0) >>> 0), 0x9, 16); // 8d001e: cmp word ptr [ebx], 9
        if (!R.zf) { pc = 0x8d002f; continue; } // 8d0022: jne 0x8d002f
        pc = 0x8d0024; continue;
      case 0x8d0024:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d0024: mov cl, byte ptr [esi + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 8d0027: and cl, 0xf
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8d002a: cmp cl, 5
        if (R.zf) { pc = 0x8cffec; continue; } // 8d002d: je 0x8cffec
        pc = 0x8d002f; continue;
      case 0x8d002f:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 8d002f: mov al, 2
        pc = 0x8cffee; continue; // 8d0031: jmp 0x8cffee
      default: throw new Error(`f_8cfc90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
