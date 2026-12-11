// 0x519c90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_519c90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x519c90;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x519c90:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 519c90: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 519c96: push ebx
        R.push((R.ebp >>> 0)); // 519c97: push ebp
        R.push((R.esi >>> 0)); // 519c98: push esi
        R.push((R.edi >>> 0)); // 519c99: push edi
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 519c9a: mov edi, dword ptr [esp + 0x214]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 519ca1: test edi, edi
        if (!R.zf) { pc = 0x519d11; continue; } // 519ca3: jne 0x519d11
        pc = 0x519ca5; continue;
      case 0x519ca5:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 519ca5: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 519ca9: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 519cb0: push eax
        R.push((R.ecx >>> 0)); // 519cb1: push ecx
        R.push((R.edi >>> 0)); // 519cb2: push edi
        R.push((R.edi >>> 0)); // 519cb3: push edi
        R.push(0x9b55ac); // 519cb4: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 519cb9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 519cbe: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 519cc1: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 519cc5: lea eax, [esp + 0x110]
        R.push(0x387); // 519ccc: push 0x387
        R.push((R.edx >>> 0)); // 519cd1: push edx
        R.push((R.eax >>> 0)); // 519cd2: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 519cd3: call 0x90d130
        R.push((R.eax >>> 0)); // 519cd8: push eax
        R.push(0x9870e8); // 519cd9: push 0x9870e8
        R.push(0xae24d0); // 519cde: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 519ce3: call 0x944c9f
        R.push((R.edi >>> 0)); // 519ce8: push edi
        R.push(0xae24d0); // 519ce9: push 0xae24d0
        R.push(0x9870e0); // 519cee: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 519cf3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 519cf8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 519cfb: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 519d01: or eax, 0xffffffff
        R.edi = (R.pop()) | 0; // 519d04: pop edi
        R.esi = (R.pop()) | 0; // 519d05: pop esi
        R.ebp = (R.pop()) | 0; // 519d06: pop ebp
        R.ebx = (R.pop()) | 0; // 519d07: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 519d08: add esp, 0x200
        return R.ret(1); // 519d0e: ret 4
      case 0x519d11:
        R.edx = (((R.m.u16(((R.edi + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 519d11: movsx edx, word ptr [edi + 0x34]
        R.ebx = (R.m.u32(((R.ecx + 0xa3) | 0) >>> 0)) | 0; // 519d15: mov ebx, dword ptr [ecx + 0xa3]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 519d1b: xor eax, eax
        R.esi = (((R.edx + R.edx * 2) | 0)) | 0; // 519d1d: lea esi, [edx + edx*2]
        R.esi = (((R.edx + R.esi * 4) | 0)) | 0; // 519d20: lea esi, [edx + esi*4]
        R.ebx = (((R.m.u16(((R.ebx + R.esi * 8 + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 519d23: movsx ebx, word ptr [ebx + esi*8 + 0x1a]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 519d28: test ebx, ebx
        if (R.cLE) { pc = 0x519d80; continue; } // 519d2a: jle 0x519d80
        pc = 0x519d2c; continue;
      case 0x519d2c:
        R.esi = (R.m.u32(((R.ecx + 0xad) | 0) >>> 0)) | 0; // 519d2c: mov esi, dword ptr [ecx + 0xad]
        R.edx = (R.m.u32(((R.esi + R.edx * 4) | 0) >>> 0)) | 0; // 519d32: mov edx, dword ptr [esi + edx*4]
        pc = 0x519d35; continue;
      case 0x519d35:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 519d35: mov si, word ptr [edx]
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 519d38: test si, si
        if (R.cL) { pc = 0x519d56; continue; } // 519d3b: jl 0x519d56
        pc = 0x519d3d; continue;
      case 0x519d3d:
        R.ebp = (R.m.u32(((R.ecx + 0xa7) | 0) >>> 0)) | 0; // 519d3d: mov ebp, dword ptr [ecx + 0xa7]
        R.esi = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 519d43: movsx esi, si
        R.esi = (((R.esi + R.esi * 2) | 0)) | 0; // 519d46: lea esi, [esi + esi*2]
        R.esi = (R.m.u32(((R.ebp + R.esi * 2) | 0) >>> 0)) | 0; // 519d49: mov esi, dword ptr [ebp + esi*2]
        R.ebp = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 519d4d: mov ebp, dword ptr [edi + 0xc]
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 519d50: mov esi, dword ptr [esi]
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 519d52: cmp esi, ebp
        if (R.zf) { pc = 0x519d83; continue; } // 519d54: je 0x519d83
        pc = 0x519d56; continue;
      case 0x519d56:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 519d56: mov si, word ptr [edx + 2]
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 519d5a: test si, si
        if (R.cL) { pc = 0x519d78; continue; } // 519d5d: jl 0x519d78
        pc = 0x519d5f; continue;
      case 0x519d5f:
        R.ebp = (R.m.u32(((R.ecx + 0xa7) | 0) >>> 0)) | 0; // 519d5f: mov ebp, dword ptr [ecx + 0xa7]
        R.esi = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 519d65: movsx esi, si
        R.esi = (((R.esi + R.esi * 2) | 0)) | 0; // 519d68: lea esi, [esi + esi*2]
        R.esi = (R.m.u32(((R.ebp + R.esi * 2) | 0) >>> 0)) | 0; // 519d6b: mov esi, dword ptr [ebp + esi*2]
        R.ebp = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 519d6f: mov ebp, dword ptr [edi + 0xc]
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 519d72: mov esi, dword ptr [esi]
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 519d74: cmp esi, ebp
        if (R.zf) { pc = 0x519d83; continue; } // 519d76: je 0x519d83
        pc = 0x519d78; continue;
      case 0x519d78:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 519d78: inc eax
        R.edx = (R.add((R.edx >>> 0), 0x35, 32)) | 0; // 519d79: add edx, 0x35
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 519d7c: cmp eax, ebx
        if (R.cL) { pc = 0x519d35; continue; } // 519d7e: jl 0x519d35
        pc = 0x519d80; continue;
      case 0x519d80:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 519d80: or eax, 0xffffffff
        pc = 0x519d83; continue;
      case 0x519d83:
        R.edi = (R.pop()) | 0; // 519d83: pop edi
        R.esi = (R.pop()) | 0; // 519d84: pop esi
        R.ebp = (R.pop()) | 0; // 519d85: pop ebp
        R.ebx = (R.pop()) | 0; // 519d86: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 519d87: add esp, 0x200
        return R.ret(1); // 519d8d: ret 4
      default: throw new Error(`f_519c90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
