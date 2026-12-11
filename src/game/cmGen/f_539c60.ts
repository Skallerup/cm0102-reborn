// 0x539c60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 945e40=4c, 945e80=4c, 946a04=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_539c60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x539c60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x539c60:
        R.esp = (R.sub((R.esp >>> 0), 0x14, 32)) | 0; // 539c60: sub esp, 0x14
        R.push((R.ebx >>> 0)); // 539c63: push ebx
        R.push((R.ebp >>> 0)); // 539c64: push ebp
        R.push((R.esi >>> 0)); // 539c65: push esi
        R.push((R.edi >>> 0)); // 539c66: push edi
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 539c67: mov edi, dword ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 539c6b: mov dword ptr [esp + 0x14], 0
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 539c73: test edi, edi
        if (R.zf) { pc = 0x539d6b; continue; } // 539c75: je 0x539d6b
        pc = 0x539c7b; continue;
      case 0x539c7b:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 539c7b: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 539c7d: mov ecx, dword ptr [0xae2338]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 539c83: lea eax, [eax + eax*8]
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 539c86: lea ecx, [ecx + eax*4]
        R.eax = (R.m.u32(((R.ecx + 0x18) | 0) >>> 0)) | 0; // 539c89: mov eax, dword ptr [ecx + 0x18]
        R.sub((R.eax >>> 0), 0x64, 32); // 539c8c: cmp eax, 0x64
        if (R.cLE) { pc = 0x539daa; continue; } // 539c8f: jle 0x539daa
        pc = 0x539c95; continue;
      case 0x539c95:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 539c95: mov edx, dword ptr [ecx]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0xff); // 539c97: mov byte ptr [esp + 0x28], 0xff
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 539c9c: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x14); // 539ca0: mov dword ptr [esp + 0x10], 0x14
        R.edx = R.eax < 0 ? -1 : 0; // 539ca8: cdq 
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 539ca9: mov dword ptr [esp + 0x1c], eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 539cad: mov dword ptr [esp + 0x20], edx
        pc = 0x539cb1; continue;
      case 0x539cb1:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 539cb1: call 0x946a04
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 539cb6: mov ecx, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 539cba: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 539cbb: mov ecx, dword ptr [esp + 0x20]
        R.edx = R.eax < 0 ? -1 : 0; // 539cbf: cdq 
        R.push((R.ecx >>> 0)); // 539cc0: push ecx
        R.push((R.edx >>> 0)); // 539cc1: push edx
        R.push((R.eax >>> 0)); // 539cc2: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 539cc3: call 0x945e40
        R.push(0x0); // 539cc8: push 0
        R.push(0x8000); // 539cca: push 0x8000
        R.push((R.edx >>> 0)); // 539ccf: push edx
        R.push((R.eax >>> 0)); // 539cd0: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 539cd1: call 0x945e80
        R.ecx = ((R.edx >>> 0)) | 0; // 539cd6: mov ecx, edx
        R.edx = ((R.eax >>> 0)) | 0; // 539cd8: mov edx, eax
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 539cda: mov ecx, dword ptr [esp + 0x18]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 539cde: add edx, ecx
        R.ecx = (R.m.u32(((0xae23f0) | 0) >>> 0)) | 0; // 539ce0: mov ecx, dword ptr [0xae23f0]
        R.eax = (((R.edx + R.edx * 2) | 0)) | 0; // 539ce6: lea eax, [edx + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 539ce9: lea eax, [eax + eax*4]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 4 + 0x3b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539cec: mov bl, byte ptr [ecx + eax*4 + 0x3b]
        R.esi = (((R.ecx + R.eax * 4) | 0)) | 0; // 539cf0: lea esi, [ecx + eax*4]
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x28) | 0) >>> 0), 8); // 539cf3: cmp bl, byte ptr [esp + 0x28]
        if (R.cLE) { pc = 0x539d42; continue; } // 539cf7: jle 0x539d42
        pc = 0x539cf9; continue;
      case 0x539cf9:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 539cf9: test esi, esi
        if (R.zf) { pc = 0x539d3a; continue; } // 539cfb: je 0x539d3a
        pc = 0x539cfd; continue;
      case 0x539cfd:
        R.sub(R.m.u8(((R.esi) | 0) >>> 0), 0x0, 8); // 539cfd: cmp byte ptr [esi], 0
        if (R.zf) { pc = 0x539d3a; continue; } // 539d00: je 0x539d3a
        pc = 0x539d02; continue;
      case 0x539d02:
        R.edi = ((R.esi >>> 0)) | 0; // 539d02: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 539d04: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 539d07: xor eax, eax
        R.str('repne scasb'); // 539d09: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 539d0b: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 539d0d: dec ecx
        R.sub((R.ecx >>> 0), 0x1, 32); // 539d0e: cmp ecx, 1
        if (R.zf) { pc = 0x539d42; continue; } // 539d11: je 0x539d42
        pc = 0x539d13; continue;
      case 0x539d13:
        R.edi = ((R.esi >>> 0)) | 0; // 539d13: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 539d15: or ecx, 0xffffffff
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 539d18: xor ebp, ebp
        R.str('repne scasb'); // 539d1a: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 539d1c: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 539d1e: dec ecx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 539d1f: test ecx, ecx
        if (R.cLE) { pc = 0x539d3a; continue; } // 539d21: jle 0x539d3a
        pc = 0x539d23; continue;
      case 0x539d23:
        R.sub(R.m.u8(((R.esi + R.ebp) | 0) >>> 0), 0x2e, 8); // 539d23: cmp byte ptr [esi + ebp], 0x2e
        if (R.zf) { pc = 0x539d42; continue; } // 539d27: je 0x539d42
        pc = 0x539d29; continue;
      case 0x539d29:
        R.edi = ((R.esi >>> 0)) | 0; // 539d29: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 539d2b: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 539d2e: xor eax, eax
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 539d30: inc ebp
        R.str('repne scasb'); // 539d31: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 539d33: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 539d35: dec ecx
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 539d36: cmp ebp, ecx
        if (R.cL) { pc = 0x539d23; continue; } // 539d38: jl 0x539d23
        pc = 0x539d3a; continue;
      case 0x539d3a:
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 539d3a: mov byte ptr [esp + 0x28], bl
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 539d3e: mov dword ptr [esp + 0x14], edx
        pc = 0x539d42; continue;
      case 0x539d42:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 539d42: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 539d46: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 539d47: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x539cb1; continue; } // 539d4b: jne 0x539cb1
        pc = 0x539d51; continue;
      case 0x539d51:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 539d51: mov eax, dword ptr [esp + 0x14]
        R.edi = (R.pop()) | 0; // 539d55: pop edi
        R.esi = (R.pop()) | 0; // 539d56: pop esi
        R.ebp = (R.pop()) | 0; // 539d57: pop ebp
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 539d58: lea eax, [eax + eax*2]
        R.ebx = (R.pop()) | 0; // 539d5b: pop ebx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 539d5c: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23f0) | 0) >>> 0)) | 0; // 539d5f: mov eax, dword ptr [0xae23f0]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 539d64: lea eax, [eax + edx*4]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 539d67: add esp, 0x14
        return R.ret(0); // 539d6a: ret 
      case 0x539d6b:
        R.esi = (R.m.u32(((0xae2398) | 0) >>> 0)) | 0; // 539d6b: mov esi, dword ptr [0xae2398]
        R.sub((R.esi >>> 0), 0x7fff, 32); // 539d71: cmp esi, 0x7fff
        if (R.cLE) { pc = 0x539d7e; continue; } // 539d77: jle 0x539d7e
        pc = 0x539d79; continue;
      case 0x539d79:
        R.esi = (0x7fff) | 0; // 539d79: mov esi, 0x7fff
        pc = 0x539d7e; continue;
      case 0x539d7e:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 539d7e: call 0x946a04
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 539d83: imul esi
        R.push(0x0); // 539d85: push 0
        R.push(0x8000); // 539d87: push 0x8000
        R.push((R.edx >>> 0)); // 539d8c: push edx
        R.push((R.eax >>> 0)); // 539d8d: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 539d8e: call 0x945e80
        R.edx = (R.m.u32(((0xae23f0) | 0) >>> 0)) | 0; // 539d93: mov edx, dword ptr [0xae23f0]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 539d99: lea eax, [eax + eax*2]
        R.edi = (R.pop()) | 0; // 539d9c: pop edi
        R.esi = (R.pop()) | 0; // 539d9d: pop esi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 539d9e: lea ecx, [eax + eax*4]
        R.ebp = (R.pop()) | 0; // 539da1: pop ebp
        R.ebx = (R.pop()) | 0; // 539da2: pop ebx
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 539da3: lea eax, [edx + ecx*4]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 539da6: add esp, 0x14
        return R.ret(0); // 539da9: ret 
      case 0x539daa:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x77) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539daa: mov al, byte ptr [edi + 0x77]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 539dad: test al, al
        if (!R.zf) { pc = 0x539df0; continue; } // 539daf: jne 0x539df0
        pc = 0x539db1; continue;
      case 0x539db1:
        R.esi = (R.m.u32(((0xae2398) | 0) >>> 0)) | 0; // 539db1: mov esi, dword ptr [0xae2398]
        R.sub((R.esi >>> 0), 0x7fff, 32); // 539db7: cmp esi, 0x7fff
        if (R.cLE) { pc = 0x539dc4; continue; } // 539dbd: jle 0x539dc4
        pc = 0x539dbf; continue;
      case 0x539dbf:
        R.esi = (0x7fff) | 0; // 539dbf: mov esi, 0x7fff
        pc = 0x539dc4; continue;
      case 0x539dc4:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 539dc4: call 0x946a04
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 539dc9: imul esi
        R.push(0x0); // 539dcb: push 0
        R.push(0x8000); // 539dcd: push 0x8000
        R.push((R.edx >>> 0)); // 539dd2: push edx
        R.push((R.eax >>> 0)); // 539dd3: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 539dd4: call 0x945e80
        R.ecx = (R.m.u32(((0xae23f4) | 0) >>> 0)) | 0; // 539dd9: mov ecx, dword ptr [0xae23f4]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 539ddf: lea eax, [eax + eax*2]
        R.edi = (R.pop()) | 0; // 539de2: pop edi
        R.esi = (R.pop()) | 0; // 539de3: pop esi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 539de4: lea eax, [eax + eax*4]
        R.ebp = (R.pop()) | 0; // 539de7: pop ebp
        R.ebx = (R.pop()) | 0; // 539de8: pop ebx
        R.eax = (((R.ecx + R.eax * 4) | 0)) | 0; // 539de9: lea eax, [ecx + eax*4]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 539dec: add esp, 0x14
        return R.ret(0); // 539def: ret 
      case 0x539df0:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 539df0: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 539df3: dec eax
        R.ebp = (0x5) | 0; // 539df4: mov ebp, 5
        R.sub((R.eax >>> 0), 0x1f, 32); // 539df9: cmp eax, 0x1f
        if (!R.cBE) { pc = 0x539f87; continue; } // 539dfc: ja 0x539f87
        pc = 0x539e02; continue;
      case 0x539e02:
        pc = [0x539e09, 0x539e23, 0x539eeb, 0x539e2d, 0x539ef9, 0x539e37, 0x539e41, 0x539e4b, 0x539e55, 0x539e5f, 0x539e69, 0x539e73, 0x539e7d, 0x539e87, 0x539e91, 0x539e9b, 0x539ea5, 0x539ed6, 0x539edd, 0x539ee4, 0x539eeb, 0x539ef2, 0x539ef9, 0x539f00, 0x539f07, 0x539f0e, 0x539f15, 0x539f1c, 0x539f23, 0x539f2a, 0x539f31, 0x539f38][R.eax >>> 0]; continue; // 539e02: jmp dword ptr [eax*4 + 0x53a060]
      case 0x539e09:
        R.eax = (R.m.u32(((0x9cf204) | 0) >>> 0)) | 0; // 539e09: mov eax, dword ptr [0x9cf204]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 539e0e: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 539e11: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 539e14: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 539e16: mov eax, dword ptr [0xae23a8]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 539e1b: lea esi, [eax + edx*2]
        pc = 0x539f4e; continue; // 539e1e: jmp 0x539f4e
      case 0x539e23:
        R.eax = (R.m.u32(((0x9cf458) | 0) >>> 0)) | 0; // 539e23: mov eax, dword ptr [0x9cf458]
        pc = 0x539f3d; continue; // 539e28: jmp 0x539f3d
      case 0x539e2d:
        R.eax = (R.m.u32(((0x9cf298) | 0) >>> 0)) | 0; // 539e2d: mov eax, dword ptr [0x9cf298]
        pc = 0x539f3d; continue; // 539e32: jmp 0x539f3d
      case 0x539e37:
        R.eax = (R.m.u32(((0x9cf2b8) | 0) >>> 0)) | 0; // 539e37: mov eax, dword ptr [0x9cf2b8]
        pc = 0x539f3d; continue; // 539e3c: jmp 0x539f3d
      case 0x539e41:
        R.eax = (R.m.u32(((0x9cf338) | 0) >>> 0)) | 0; // 539e41: mov eax, dword ptr [0x9cf338]
        pc = 0x539f3d; continue; // 539e46: jmp 0x539f3d
      case 0x539e4b:
        R.eax = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 539e4b: mov eax, dword ptr [0x9cf2e4]
        pc = 0x539f3d; continue; // 539e50: jmp 0x539f3d
      case 0x539e55:
        R.eax = (R.m.u32(((0x9cf2fc) | 0) >>> 0)) | 0; // 539e55: mov eax, dword ptr [0x9cf2fc]
        pc = 0x539f3d; continue; // 539e5a: jmp 0x539f3d
      case 0x539e5f:
        R.eax = (R.m.u32(((0x9cf300) | 0) >>> 0)) | 0; // 539e5f: mov eax, dword ptr [0x9cf300]
        pc = 0x539f3d; continue; // 539e64: jmp 0x539f3d
      case 0x539e69:
        R.eax = (R.m.u32(((0x9cf314) | 0) >>> 0)) | 0; // 539e69: mov eax, dword ptr [0x9cf314]
        pc = 0x539f3d; continue; // 539e6e: jmp 0x539f3d
      case 0x539e73:
        R.eax = (R.m.u32(((0x9cf31c) | 0) >>> 0)) | 0; // 539e73: mov eax, dword ptr [0x9cf31c]
        pc = 0x539f3d; continue; // 539e78: jmp 0x539f3d
      case 0x539e7d:
        R.eax = (R.m.u32(((0x9cf35c) | 0) >>> 0)) | 0; // 539e7d: mov eax, dword ptr [0x9cf35c]
        pc = 0x539f3d; continue; // 539e82: jmp 0x539f3d
      case 0x539e87:
        R.eax = (R.m.u32(((0x9cf344) | 0) >>> 0)) | 0; // 539e87: mov eax, dword ptr [0x9cf344]
        pc = 0x539f3d; continue; // 539e8c: jmp 0x539f3d
      case 0x539e91:
        R.eax = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 539e91: mov eax, dword ptr [0x9cf360]
        pc = 0x539f3d; continue; // 539e96: jmp 0x539f3d
      case 0x539e9b:
        R.eax = (R.m.u32(((0x9cf36c) | 0) >>> 0)) | 0; // 539e9b: mov eax, dword ptr [0x9cf36c]
        pc = 0x539f3d; continue; // 539ea0: jmp 0x539f3d
      case 0x539ea5:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 539ea5: call 0x946a04
        R.edx = R.eax < 0 ? -1 : 0; // 539eaa: cdq 
        R.push(0x0); // 539eab: push 0
        R.push(0x2); // 539ead: push 2
        R.push((R.edx >>> 0)); // 539eaf: push edx
        R.push((R.eax >>> 0)); // 539eb0: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 539eb1: call 0x945e40
        R.push(0x0); // 539eb6: push 0
        R.push(0x8000); // 539eb8: push 0x8000
        R.push((R.edx >>> 0)); // 539ebd: push edx
        R.push((R.eax >>> 0)); // 539ebe: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 539ebf: call 0x945e80
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 539ec4: test eax, eax
        if (R.zf) { pc = 0x539ecf; continue; } // 539ec6: je 0x539ecf
        pc = 0x539ec8; continue;
      case 0x539ec8:
        R.eax = (R.m.u32(((0x9cf484) | 0) >>> 0)) | 0; // 539ec8: mov eax, dword ptr [0x9cf484]
        pc = 0x539f3d; continue; // 539ecd: jmp 0x539f3d
      case 0x539ecf:
        R.eax = (R.m.u32(((0x9cf404) | 0) >>> 0)) | 0; // 539ecf: mov eax, dword ptr [0x9cf404]
        pc = 0x539f3d; continue; // 539ed4: jmp 0x539f3d
      case 0x539ed6:
        R.eax = (R.m.u32(((0x9cf430) | 0) >>> 0)) | 0; // 539ed6: mov eax, dword ptr [0x9cf430]
        pc = 0x539f3d; continue; // 539edb: jmp 0x539f3d
      case 0x539edd:
        R.eax = (R.m.u32(((0x9cf434) | 0) >>> 0)) | 0; // 539edd: mov eax, dword ptr [0x9cf434]
        pc = 0x539f3d; continue; // 539ee2: jmp 0x539f3d
      case 0x539ee4:
        R.eax = (R.m.u32(((0x9cf444) | 0) >>> 0)) | 0; // 539ee4: mov eax, dword ptr [0x9cf444]
        pc = 0x539f3d; continue; // 539ee9: jmp 0x539f3d
      case 0x539eeb:
        R.eax = (R.m.u32(((0x9cf448) | 0) >>> 0)) | 0; // 539eeb: mov eax, dword ptr [0x9cf448]
        pc = 0x539f3d; continue; // 539ef0: jmp 0x539f3d
      case 0x539ef2:
        R.eax = (R.m.u32(((0x9cf408) | 0) >>> 0)) | 0; // 539ef2: mov eax, dword ptr [0x9cf408]
        pc = 0x539f3d; continue; // 539ef7: jmp 0x539f3d
      case 0x539ef9:
        R.eax = (R.m.u32(((0x9cf2ac) | 0) >>> 0)) | 0; // 539ef9: mov eax, dword ptr [0x9cf2ac]
        pc = 0x539f3d; continue; // 539efe: jmp 0x539f3d
      case 0x539f00:
        R.eax = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 539f00: mov eax, dword ptr [0x9cf488]
        pc = 0x539f3d; continue; // 539f05: jmp 0x539f3d
      case 0x539f07:
        R.eax = (R.m.u32(((0x9cf4dc) | 0) >>> 0)) | 0; // 539f07: mov eax, dword ptr [0x9cf4dc]
        pc = 0x539f3d; continue; // 539f0c: jmp 0x539f3d
      case 0x539f0e:
        R.eax = (R.m.u32(((0x9cf270) | 0) >>> 0)) | 0; // 539f0e: mov eax, dword ptr [0x9cf270]
        pc = 0x539f3d; continue; // 539f13: jmp 0x539f3d
      case 0x539f15:
        R.eax = (R.m.u32(((0x9cf3b8) | 0) >>> 0)) | 0; // 539f15: mov eax, dword ptr [0x9cf3b8]
        pc = 0x539f3d; continue; // 539f1a: jmp 0x539f3d
      case 0x539f1c:
        R.eax = (R.m.u32(((0x9cf428) | 0) >>> 0)) | 0; // 539f1c: mov eax, dword ptr [0x9cf428]
        pc = 0x539f3d; continue; // 539f21: jmp 0x539f3d
      case 0x539f23:
        R.eax = (R.m.u32(((0x9cf470) | 0) >>> 0)) | 0; // 539f23: mov eax, dword ptr [0x9cf470]
        pc = 0x539f3d; continue; // 539f28: jmp 0x539f3d
      case 0x539f2a:
        R.eax = (R.m.u32(((0x9cf4a8) | 0) >>> 0)) | 0; // 539f2a: mov eax, dword ptr [0x9cf4a8]
        pc = 0x539f3d; continue; // 539f2f: jmp 0x539f3d
      case 0x539f31:
        R.eax = (R.m.u32(((0x9cf348) | 0) >>> 0)) | 0; // 539f31: mov eax, dword ptr [0x9cf348]
        pc = 0x539f3d; continue; // 539f36: jmp 0x539f3d
      case 0x539f38:
        R.eax = (R.m.u32(((0x9cf2c0) | 0) >>> 0)) | 0; // 539f38: mov eax, dword ptr [0x9cf2c0]
        pc = 0x539f3d; continue;
      case 0x539f3d:
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 539f3d: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 539f43: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 539f46: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 539f49: add ecx, eax
        R.esi = (((R.edx + R.ecx * 2) | 0)) | 0; // 539f4b: lea esi, [edx + ecx*2]
        pc = 0x539f4e; continue;
      case 0x539f4e:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 539f4e: test esi, esi
        if (R.zf) { pc = 0x539f87; continue; } // 539f50: je 0x539f87
        pc = 0x539f52; continue;
      case 0x539f52:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 539f52: call 0x946a04
        R.edx = R.eax < 0 ? -1 : 0; // 539f57: cdq 
        R.push(0x0); // 539f58: push 0
        R.push(0x14); // 539f5a: push 0x14
        R.push((R.edx >>> 0)); // 539f5c: push edx
        R.push((R.eax >>> 0)); // 539f5d: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 539f5e: call 0x945e40
        R.push(0x0); // 539f63: push 0
        R.push(0x8000); // 539f65: push 0x8000
        R.push((R.edx >>> 0)); // 539f6a: push edx
        R.push((R.eax >>> 0)); // 539f6b: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 539f6c: call 0x945e80
        R.ecx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 539f71: mov ecx, dword ptr [0xae2338]
        R.ebx = ((R.eax >>> 0)) | 0; // 539f77: mov ebx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 539f79: mov eax, dword ptr [esi]
        R.ebx = (R.add((R.ebx >>> 0), 0xf, 32)) | 0; // 539f7b: add ebx, 0xf
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 539f7e: lea eax, [eax + eax*8]
        R.sub(R.m.u32(((R.ecx + R.eax * 4 + 0x18) | 0) >>> 0), (R.ebx >>> 0), 32); // 539f81: cmp dword ptr [ecx + eax*4 + 0x18], ebx
        if (!R.cL) { pc = 0x539fda; continue; } // 539f85: jge 0x539fda
        pc = 0x539f87; continue;
      case 0x539f87:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 539f87: xor bl, bl
        pc = 0x539f89; continue;
      case 0x539f89:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 539f89: call 0x946a04
        { const p = BigInt(R.eax | 0) * BigInt(((R.m.u32(((0xae2350) | 0) >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 539f8e: imul dword ptr [0xae2350]
        R.push(0x0); // 539f94: push 0
        R.push(0x8000); // 539f96: push 0x8000
        R.push((R.edx >>> 0)); // 539f9b: push edx
        R.push((R.eax >>> 0)); // 539f9c: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 539f9d: call 0x945e80
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 539fa2: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 539fa8: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 539fab: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 539fae: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x77) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539fb0: mov al, byte ptr [edx + ecx*2 + 0x77]
        R.esi = (((R.edx + R.ecx * 2) | 0)) | 0; // 539fb4: lea esi, [edx + ecx*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x77) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539fb7: mov cl, byte ptr [edi + 0x77]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 539fba: cmp al, cl
        R.ecx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 539fbc: mov ecx, dword ptr [0xae2338]
        if (!R.zf) { pc = 0x539fcf; continue; } // 539fc2: jne 0x539fcf
        pc = 0x539fc4; continue;
      case 0x539fc4:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 539fc4: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 539fc6: lea edx, [eax + eax*8]
        R.sub(R.m.u32(((R.ecx + R.edx * 4 + 0x18) | 0) >>> 0), (R.ebp >>> 0), 32); // 539fc9: cmp dword ptr [ecx + edx*4 + 0x18], ebp
        if (!R.cLE) { pc = 0x539fd6; continue; } // 539fcd: jg 0x539fd6
        pc = 0x539fcf; continue;
      case 0x539fcf:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 539fcf: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x28, 8); // 539fd1: cmp bl, 0x28
        if (R.cL) { pc = 0x539f89; continue; } // 539fd4: jl 0x539f89
        pc = 0x539fd6; continue;
      case 0x539fd6:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 539fd6: test esi, esi
        if (R.zf) { pc = 0x539fee; continue; } // 539fd8: je 0x539fee
        pc = 0x539fda; continue;
      case 0x539fda:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 539fda: mov eax, dword ptr [esi]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 539fdc: lea eax, [eax + eax*8]
        R.edi = (R.m.u32(((R.ecx + R.eax * 4 + 0x18) | 0) >>> 0)) | 0; // 539fdf: mov edi, dword ptr [ecx + eax*4 + 0x18]
        R.eax = (((R.ecx + R.eax * 4) | 0)) | 0; // 539fe3: lea eax, [ecx + eax*4]
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 539fe6: cmp edi, ebp
        if (R.cL) { pc = 0x539fee; continue; } // 539fe8: jl 0x539fee
        pc = 0x539fea; continue;
      case 0x539fea:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 539fea: test esi, esi
        if (!R.zf) { pc = 0x53a02d; continue; } // 539fec: jne 0x53a02d
        pc = 0x539fee; continue;
      case 0x539fee:
        R.esi = (R.m.u32(((0xae2398) | 0) >>> 0)) | 0; // 539fee: mov esi, dword ptr [0xae2398]
        R.sub((R.esi >>> 0), 0x7fff, 32); // 539ff4: cmp esi, 0x7fff
        if (R.cLE) { pc = 0x53a001; continue; } // 539ffa: jle 0x53a001
        pc = 0x539ffc; continue;
      case 0x539ffc:
        R.esi = (0x7fff) | 0; // 539ffc: mov esi, 0x7fff
        pc = 0x53a001; continue;
      case 0x53a001:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 53a001: call 0x946a04
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 53a006: imul esi
        R.push(0x0); // 53a008: push 0
        R.push(0x8000); // 53a00a: push 0x8000
        R.push((R.edx >>> 0)); // 53a00f: push edx
        R.push((R.eax >>> 0)); // 53a010: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 53a011: call 0x945e80
        R.edx = (R.m.u32(((0xae23f0) | 0) >>> 0)) | 0; // 53a016: mov edx, dword ptr [0xae23f0]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 53a01c: lea eax, [eax + eax*2]
        R.edi = (R.pop()) | 0; // 53a01f: pop edi
        R.esi = (R.pop()) | 0; // 53a020: pop esi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 53a021: lea ecx, [eax + eax*4]
        R.ebp = (R.pop()) | 0; // 53a024: pop ebp
        R.ebx = (R.pop()) | 0; // 53a025: pop ebx
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 53a026: lea eax, [edx + ecx*4]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 53a029: add esp, 0x14
        return R.ret(0); // 53a02c: ret 
      case 0x53a02d:
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 53a02d: mov esi, dword ptr [eax]
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 53a02f: call 0x946a04
        { const p = BigInt(R.eax | 0) * BigInt((((R.edi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 53a034: imul edi
        R.push(0x0); // 53a036: push 0
        R.push(0x8000); // 53a038: push 0x8000
        R.push((R.edx >>> 0)); // 53a03d: push edx
        R.push((R.eax >>> 0)); // 53a03e: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 53a03f: call 0x945e80
        R.ecx = (R.m.u32(((0xae23f0) | 0) >>> 0)) | 0; // 53a044: mov ecx, dword ptr [0xae23f0]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 53a04a: add eax, esi
        R.edi = (R.pop()) | 0; // 53a04c: pop edi
        R.esi = (R.pop()) | 0; // 53a04d: pop esi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 53a04e: lea eax, [eax + eax*2]
        R.ebp = (R.pop()) | 0; // 53a051: pop ebp
        R.ebx = (R.pop()) | 0; // 53a052: pop ebx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 53a053: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 4) | 0)) | 0; // 53a056: lea eax, [ecx + eax*4]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 53a059: add esp, 0x14
        return R.ret(0); // 53a05c: ret 
      default: throw new Error(`f_539c60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
