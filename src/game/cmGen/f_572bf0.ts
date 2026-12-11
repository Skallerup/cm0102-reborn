// 0x572bf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 682f70=1tc, 683010=2tc, 687430=4tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_572bf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x572bf0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x572bf0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 572bf0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 572bf6: push ebx
        R.push((R.ebp >>> 0)); // 572bf7: push ebp
        R.push((R.esi >>> 0)); // 572bf8: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 572bf9: mov esi, ecx
        R.push((R.edi >>> 0)); // 572bfb: push edi
        R.push(0x588); // 572bfc: push 0x588
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x18); // 572c01: mov word ptr [esi + 0x3e], 0x18
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 572c07: xor bl, bl
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 572c09: call 0x944e46
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 572c0e: xor ebp, ebp
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 572c10: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 572c13: cmp eax, ebp
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 572c15: mov dword ptr [esi + 0xb1], eax
        if (!R.zf) { pc = 0x572c86; continue; } // 572c1b: jne 0x572c86
        pc = 0x572c1d; continue;
      case 0x572c1d:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 572c1d: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 572c21: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 572c28: push eax
        R.push((R.ecx >>> 0)); // 572c29: push ecx
        R.push((R.ebp >>> 0)); // 572c2a: push ebp
        R.push((R.ebp >>> 0)); // 572c2b: push ebp
        R.push(0x9c4374); // 572c2c: push 0x9c4374
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 572c31: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 572c36: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 572c39: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 572c3d: lea eax, [esp + 0x110]
        R.push(0x22d); // 572c44: push 0x22d
        R.push((R.edx >>> 0)); // 572c49: push edx
        R.push((R.eax >>> 0)); // 572c4a: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 572c4b: call 0x90d130
        R.push((R.eax >>> 0)); // 572c50: push eax
        R.push(0x9870e8); // 572c51: push 0x9870e8
        R.push(0xae24d0); // 572c56: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 572c5b: call 0x944c9f
        R.push((R.ebp >>> 0)); // 572c60: push ebp
        R.push(0xae24d0); // 572c61: push 0xae24d0
        R.push(0x9870e0); // 572c66: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 572c6b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 572c70: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 572c73: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 572c79: xor eax, eax
        R.edi = (R.pop()) | 0; // 572c7b: pop edi
        R.esi = (R.pop()) | 0; // 572c7c: pop esi
        R.ebp = (R.pop()) | 0; // 572c7d: pop ebp
        R.ebx = (R.pop()) | 0; // 572c7e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 572c7f: add esp, 0x200
        return R.ret(0); // 572c85: ret 
      case 0x572c86:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 572c86: mov eax, dword ptr [0xae235c]
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 572c8b: mov edi, dword ptr [0xae23b4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 572c91: test eax, eax
        if (R.cLE) { pc = 0x572cd6; continue; } // 572c93: jle 0x572cd6
        pc = 0x572c95; continue;
      case 0x572c95:
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 572c95: mov eax, dword ptr [edi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 572c98: test eax, eax
        if (R.zf) { pc = 0x572cc2; continue; } // 572c9a: je 0x572cc2
        pc = 0x572c9c; continue;
      case 0x572c9c:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 572c9c: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf5c0) | 0) >>> 0)) | 0; // 572c9e: mov eax, dword ptr [0x9cf5c0]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 572ca3: cmp ecx, eax
        if (!R.zf) { pc = 0x572cc2; continue; } // 572ca5: jne 0x572cc2
        pc = 0x572ca7; continue;
      case 0x572ca7:
        R.push(0x0); // 572ca7: push 0
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 572ca9: mov al, bl
        R.push(0x0); // 572cab: push 0
        R.push((R.edi >>> 0)); // 572cad: push edi
        R.push((R.eax >>> 0)); // 572cae: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 572caf: mov ecx, esi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 572cb1: inc bl
        R.call(0x687430, { n: 4, thisEcx: true, calleeClean: true }); // 572cb3: call 0x687430
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 572cb8: movsx dx, bl
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 572cbc: cmp dx, word ptr [esi + 0x3e]
        if (R.zf) { pc = 0x572cd6; continue; } // 572cc0: je 0x572cd6
        pc = 0x572cc2; continue;
      case 0x572cc2:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 572cc2: mov ecx, dword ptr [0xae235c]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 572cc8: inc ebp
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 572cc9: movsx eax, bp
        R.edi = (R.add((R.edi >>> 0), 0x245, 32)) | 0; // 572ccc: add edi, 0x245
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 572cd2: cmp eax, ecx
        if (R.cL) { pc = 0x572c95; continue; } // 572cd4: jl 0x572c95
        pc = 0x572cd6; continue;
      case 0x572cd6:
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 572cd6: movsx cx, bl
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 572cda: cmp cx, word ptr [esi + 0x3e]
        if (R.zf) { pc = 0x572ced; continue; } // 572cde: je 0x572ced
        pc = 0x572ce0; continue;
      case 0x572ce0:
        R.edi = (R.pop()) | 0; // 572ce0: pop edi
        R.esi = (R.pop()) | 0; // 572ce1: pop esi
        R.ebp = (R.pop()) | 0; // 572ce2: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 572ce3: xor eax, eax
        R.ebx = (R.pop()) | 0; // 572ce5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 572ce6: add esp, 0x200
        return R.ret(0); // 572cec: ret 
      case 0x572ced:
        R.push(0x11170); // 572ced: push 0x11170
        R.ecx = ((R.esi >>> 0)) | 0; // 572cf2: mov ecx, esi
        R.call(0x682f70, { n: 1, thisEcx: true, calleeClean: true }); // 572cf4: call 0x682f70
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 572cf9: mov dword ptr [esi + 0x28], eax
        R.m.w8(((R.esi + 0xe1) | 0) >>> 0, 0x1); // 572cfc: mov byte ptr [esi + 0xe1], 1
        R.sub(R.m.u16(((0xae2c92) | 0) >>> 0), 0x7cf, 16); // 572d03: cmp word ptr [0xae2c92], 0x7cf
        if (R.cBE) { pc = 0x572d63; continue; } // 572d0c: jbe 0x572d63
        pc = 0x572d0e; continue;
      case 0x572d0e:
        R.eax = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 572d0e: mov eax, dword ptr [0x9cf5bc]
        R.ebx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 572d13: mov ebx, dword ptr [0xae23d0]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 572d19: lea ecx, [eax + eax*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 572d1c: lea edx, [ecx + ecx*8]
        R.ecx = ((R.esi >>> 0)) | 0; // 572d1f: mov ecx, esi
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 572d21: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 572d24: sub edx, eax
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 572d26: add edx, ebx
        R.push((R.edx >>> 0)); // 572d28: push edx
        R.push(0x59b011); // 572d29: push 0x59b011
        R.call(0x683010, { n: 2, thisEcx: true, calleeClean: true }); // 572d2e: call 0x683010
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 572d33: mov eax, dword ptr [esi + 4]
        R.ecx = ((R.esi >>> 0)) | 0; // 572d36: mov ecx, esi
        R.push((R.eax >>> 0)); // 572d38: push eax
        R.push(0x3e8fa0); // 572d39: push 0x3e8fa0
        R.call(0x683010, { n: 2, thisEcx: true, calleeClean: true }); // 572d3e: call 0x683010
        R.eax = (R.m.u32(((0x9cf5c4) | 0) >>> 0)) | 0; // 572d43: mov eax, dword ptr [0x9cf5c4]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 572d48: mov edi, dword ptr [0xae23d0]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 572d4e: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 572d51: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 572d54: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 572d57: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 572d59: add ecx, edi
        R.push((R.ecx >>> 0)); // 572d5b: push ecx
        R.push(0x3e8fa0); // 572d5c: push 0x3e8fa0
        pc = 0x572d6a; continue; // 572d61: jmp 0x572d6a
      case 0x572d63:
        R.push(0x0); // 572d63: push 0
        R.push(0xf4240); // 572d65: push 0xf4240
        pc = 0x572d6a; continue;
      case 0x572d6a:
        R.ecx = ((R.esi >>> 0)) | 0; // 572d6a: mov ecx, esi
        R.call(0x683010, { n: 2, thisEcx: true, calleeClean: true }); // 572d6c: call 0x683010
        R.edi = (R.pop()) | 0; // 572d71: pop edi
        R.esi = (R.pop()) | 0; // 572d72: pop esi
        R.ebp = (R.pop()) | 0; // 572d73: pop ebp
        R.eax = (0x1) | 0; // 572d74: mov eax, 1
        R.ebx = (R.pop()) | 0; // 572d79: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 572d7a: add esp, 0x200
        return R.ret(0); // 572d80: ret 
      default: throw new Error(`f_572bf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
