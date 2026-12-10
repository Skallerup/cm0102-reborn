// 0x556d00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 7e8590=1c, 90d130=0, 944c9f=0, 944cff=5t, 945333=4, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_556d00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x556d00;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x556d00:
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 556d00: sub esp, 0x20c
        R.eax = (((R.m.u16(((R.esp + 0x214) | 0) >>> 0)) << 16 >> 16)) | 0; // 556d06: movsx eax, word ptr [esp + 0x214]
        R.push((R.ebx >>> 0)); // 556d0e: push ebx
        R.push((R.ebp >>> 0)); // 556d0f: push ebp
        R.push((R.esi >>> 0)); // 556d10: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 556d11: mov esi, ecx
        R.ebp = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 556d13: mov ebp, dword ptr [esp + 0x21c]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 556d1a: lea eax, [eax + eax*4]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 556d1d: mov ecx, dword ptr [esi + 4]
        R.push((R.edi >>> 0)); // 556d20: push edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 556d21: xor bl, bl
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 556d23: lea edx, [ecx + eax*4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 556d26: mov dword ptr [esp + 0x10], edx
        pc = 0x556d2a; continue;
      case 0x556d2a:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 556d2a: mov ecx, dword ptr [esp + 0x10]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 556d2e: movsx eax, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 556d31: mov al, byte ptr [eax + ecx + 0xc]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 556d35: cmp al, 0xff
        if (R.zf) { pc = 0x556e63; continue; } // 556d37: je 0x556e63
        pc = 0x556d3d; continue;
      case 0x556d3d:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 556d3d: movsx edx, al
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 556d40: mov eax, dword ptr [esi]
        R.push((R.ebp >>> 0)); // 556d42: push ebp
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 556d43: mov ecx, dword ptr [eax + edx*4]
        R.call(0x7e8590, { n: 1, thisEcx: false, calleeClean: true }); // 556d46: call 0x7e8590
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 556d4b: cmp bl, 3
        if (!R.zf) { pc = 0x556e63; continue; } // 556d4e: jne 0x556e63
        pc = 0x556d54; continue;
      case 0x556d54:
        R.ecx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 556d54: lea ecx, [ebp + ebp*4]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 556d58: mov edx, dword ptr [0xae23bc]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 556d5e: mov dword ptr [esp + 0x14], ebp
        R.push(0x55e5f0); // 556d62: push 0x55e5f0
        R.eax = (((R.ebp + R.ecx * 2) | 0)) | 0; // 556d67: lea eax, [ebp + ecx*2]
        R.push(0x8); // 556d6b: push 8
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 556d6d: lea edi, [eax + eax*4]
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 556d70: shl edi, 1
        R.eax = (R.m.u32(((R.edi + R.edx + 0x1a) | 0) >>> 0)) | 0; // 556d72: mov eax, dword ptr [edi + edx + 0x1a]
        R.edx = (((R.m.u16(((R.esi + 0x12) | 0) >>> 0)) << 16 >> 16)) | 0; // 556d76: movsx edx, word ptr [esi + 0x12]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 556d7a: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 556d7c: mov eax, dword ptr [esi + 0xc]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 556d7f: mov dword ptr [esp + 0x20], ecx
        R.push((R.edx >>> 0)); // 556d83: push edx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 556d84: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 556d88: push eax
        R.push((R.ecx >>> 0)); // 556d89: push ecx
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 556d8a: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 556d8f: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 556d92: test eax, eax
        if (!R.zf) { pc = 0x556e34; continue; } // 556d94: jne 0x556e34
        pc = 0x556d9a; continue;
      case 0x556d9a:
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 556d9a: mov edx, dword ptr [0xae23bc]
        R.edi = (R.m.u32(((R.edi + R.edx + 0x1e) | 0) >>> 0)) | 0; // 556da0: mov edi, dword ptr [edi + edx + 0x1e]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 556da4: test edi, edi
        if (R.zf) { pc = 0x556dcf; continue; } // 556da6: je 0x556dcf
        pc = 0x556da8; continue;
      case 0x556da8:
        R.ecx = (((R.m.u16(((R.esi + 0x12) | 0) >>> 0)) << 16 >> 16)) | 0; // 556da8: movsx ecx, word ptr [esi + 0x12]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 556dac: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 556dae: mov edx, dword ptr [esi + 0xc]
        R.push(0x55e5f0); // 556db1: push 0x55e5f0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 556db6: mov dword ptr [esp + 0x1c], eax
        R.push(0x8); // 556dba: push 8
        R.push((R.ecx >>> 0)); // 556dbc: push ecx
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 556dbd: lea eax, [esp + 0x20]
        R.push((R.edx >>> 0)); // 556dc1: push edx
        R.push((R.eax >>> 0)); // 556dc2: push eax
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 556dc3: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 556dc8: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 556dcb: test eax, eax
        if (!R.zf) { pc = 0x556e34; continue; } // 556dcd: jne 0x556e34
        pc = 0x556dcf; continue;
      case 0x556dcf:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 556dcf: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 556dd3: lea edx, [esp + 0x11c]
        R.push((R.ecx >>> 0)); // 556dda: push ecx
        R.push((R.edx >>> 0)); // 556ddb: push edx
        R.push(0x0); // 556ddc: push 0
        R.push(0x0); // 556dde: push 0
        R.push(0x9b8f18); // 556de0: push 0x9b8f18
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 556de5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 556dea: add esp, 0x14
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 556ded: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 556df1: lea ecx, [esp + 0x11c]
        R.push(0x47d); // 556df8: push 0x47d
        R.push((R.eax >>> 0)); // 556dfd: push eax
        R.push((R.ecx >>> 0)); // 556dfe: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 556dff: call 0x90d130
        R.push((R.eax >>> 0)); // 556e04: push eax
        R.push(0x9870e8); // 556e05: push 0x9870e8
        R.push(0xae24d0); // 556e0a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 556e0f: call 0x944c9f
        R.push(0x0); // 556e14: push 0
        R.push(0xae24d0); // 556e16: push 0xae24d0
        R.push(0x9870e0); // 556e1b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 556e20: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 556e25: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 556e28: mov dword ptr [0xb67a34], 0
        pc = 0x556e63; continue; // 556e32: jmp 0x556e63
      case 0x556e34:
        R.m.w16(((R.esi + 0x12) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x12) | 0) >>> 0), -1, 16)); // 556e34: dec word ptr [esi + 0x12]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 556e38: mov ecx, dword ptr [esi + 0xc]
        R.edx = (((R.m.u16(((R.esi + 0x12) | 0) >>> 0)) << 16 >> 16)) | 0; // 556e3b: movsx edx, word ptr [esi + 0x12]
        R.push(0x55e5f0); // 556e3f: push 0x55e5f0
        R.push(0x8); // 556e44: push 8
        R.edi = (R.m.u32(((R.ecx + R.edx * 8) | 0) >>> 0)) | 0; // 556e46: mov edi, dword ptr [ecx + edx*8]
        R.m.w32(((R.eax) | 0) >>> 0, (R.edi >>> 0)); // 556e49: mov dword ptr [eax], edi
        R.edx = (R.m.u32(((R.ecx + R.edx * 8 + 0x4) | 0) >>> 0)) | 0; // 556e4b: mov edx, dword ptr [ecx + edx*8 + 4]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 556e4f: mov dword ptr [eax + 4], edx
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 556e52: mov ecx, dword ptr [esi + 0xc]
        R.eax = (((R.m.u16(((R.esi + 0x12) | 0) >>> 0)) << 16 >> 16)) | 0; // 556e55: movsx eax, word ptr [esi + 0x12]
        R.push((R.eax >>> 0)); // 556e59: push eax
        R.push((R.ecx >>> 0)); // 556e5a: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 556e5b: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 556e60: add esp, 0x10
        pc = 0x556e63; continue;
      case 0x556e63:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 556e63: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 556e65: cmp bl, 4
        if (R.cL) { pc = 0x556d2a; continue; } // 556e68: jl 0x556d2a
        pc = 0x556e6e; continue;
      case 0x556e6e:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 556e6e: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 556e72: pop edi
        R.esi = (R.pop()) | 0; // 556e73: pop esi
        R.ebp = (R.pop()) | 0; // 556e74: pop ebp
        R.m.w8(((R.eax) | 0) >>> 0, 0xff); // 556e75: mov byte ptr [eax], 0xff
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, 0xffff); // 556e78: mov word ptr [eax + 2], 0xffff
        R.ebx = (R.pop()) | 0; // 556e7e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 556e7f: add esp, 0x20c
        return R.ret(2); // 556e85: ret 8
      default: throw new Error(`f_556d00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
