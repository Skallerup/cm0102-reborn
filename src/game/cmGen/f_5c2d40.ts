// 0x5c2d40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 549ef0=2tc, 54c5b0=2tc, 54cab0=2tc, 68d020=0t, 944cf1=1, 9462bb=4c, 9463af=5c, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c2d40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c2d40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c2d40:
        R.push(0xffffffff); // 5c2d40: push -1
        R.push(0x959e4e); // 5c2d42: push 0x959e4e
        R.eax = (0) | 0; // 5c2d47: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5c2d4d: push eax
        /* fs */ // 5c2d4e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x70, 32)) | 0; // 5c2d55: sub esp, 0x70
        R.push((R.ebx >>> 0)); // 5c2d58: push ebx
        R.push((R.ebp >>> 0)); // 5c2d59: push ebp
        R.push((R.esi >>> 0)); // 5c2d5a: push esi
        R.push((R.edi >>> 0)); // 5c2d5b: push edi
        R.push(0x5a53c0); // 5c2d5c: push 0x5a53c0
        R.push(0x54a110); // 5c2d61: push 0x54a110
        R.push(0x2); // 5c2d66: push 2
        R.eax = (((R.esp + 0x64) | 0)) | 0; // 5c2d68: lea eax, [esp + 0x64]
        R.push(0x8); // 5c2d6c: push 8
        R.push((R.eax >>> 0)); // 5c2d6e: push eax
        R.call(0x9463af, { n: 5, thisEcx: false, calleeClean: true }); // 5c2d6f: call 0x9463af
        R.ebp = (0xb63d60) | 0; // 5c2d74: mov ebp, 0xb63d60
        R.m.w32(((R.esp + 0x88) | 0) >>> 0, 0x0); // 5c2d79: mov dword ptr [esp + 0x88], 0
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5c2d84: mov dword ptr [esp + 0x10], ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x23); // 5c2d88: mov dword ptr [esp + 0x1c], 0x23
        pc = 0x5c2d90; continue;
      case 0x5c2d90:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c2d90: mov eax, dword ptr [ebp]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c2d93: test eax, eax
        if (R.zf) { pc = 0x5c2fe5; continue; } // 5c2d95: je 0x5c2fe5
        pc = 0x5c2d9b; continue;
      case 0x5c2d9b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c2d9b: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5c2da1: test cl, cl
        if (R.zf) { pc = 0x5c2fe5; continue; } // 5c2da3: je 0x5c2fe5
        pc = 0x5c2da9; continue;
      case 0x5c2da9:
        R.eax = (R.m.u32(((R.ebp + 0x26) | 0) >>> 0)) | 0; // 5c2da9: mov eax, dword ptr [ebp + 0x26]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c2dac: test eax, eax
        if (R.zf) { pc = 0x5c2e86; continue; } // 5c2dae: je 0x5c2e86
        pc = 0x5c2db4; continue;
      case 0x5c2db4:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c2db4: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5c2db6: mov edx, dword ptr [0xadadfc]
        R.esi = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 5c2dbc: mov esi, dword ptr [edx + ecx*4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5c2dbf: test esi, esi
        if (R.zf) { pc = 0x5c2e86; continue; } // 5c2dc1: je 0x5c2e86
        pc = 0x5c2dc7; continue;
      case 0x5c2dc7:
        R.sub(R.m.u8(((R.esi + 0x43) | 0) >>> 0), 0x1, 8); // 5c2dc7: cmp byte ptr [esi + 0x43], 1
        if (!R.zf) { pc = 0x5c2e86; continue; } // 5c2dcb: jne 0x5c2e86
        pc = 0x5c2dd1; continue;
      case 0x5c2dd1:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 5c2dd1: mov eax, dword ptr [esi + 0xa3]
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5c2dd7: movsx cx, byte ptr [eax + 5]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x3) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c2ddc: mov dx, word ptr [eax + 3]
        R.push((R.ecx >>> 0)); // 5c2de0: push ecx
        R.push((R.edx >>> 0)); // 5c2de1: push edx
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 5c2de2: lea ecx, [esp + 0x38]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 5c2de6: call 0x549ef0
        R.push((R.eax >>> 0)); // 5c2deb: push eax
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 5c2dec: lea eax, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 5c2df0: push eax
        R.ecx = (((R.esp + 0x60) | 0)) | 0; // 5c2df1: lea ecx, [esp + 0x60]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5c2df5: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 5c2dfa: mov eax, dword ptr [esi + 0xa3]
        R.sub(R.m.u8(((R.eax + 0x21) | 0) >>> 0), 0x2, 8); // 5c2e00: cmp byte ptr [eax + 0x21], 2
        if (!R.zf) { pc = 0x5c2e51; continue; } // 5c2e04: jne 0x5c2e51
        pc = 0x5c2e06; continue;
      case 0x5c2e06:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5c2e06: movsx cx, byte ptr [eax + 5]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x3) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c2e0b: mov dx, word ptr [eax + 3]
        R.push((R.ecx >>> 0)); // 5c2e0f: push ecx
        R.push((R.edx >>> 0)); // 5c2e10: push edx
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 5c2e11: lea ecx, [esp + 0x48]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 5c2e15: call 0x549ef0
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 5c2e1a: mov ecx, dword ptr [esi + 0xa3]
        R.m.w8(((R.esp + 0x88) | 0) >>> 0, 0x1); // 5c2e20: mov byte ptr [esp + 0x88], 1
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x22) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5c2e28: movsx dx, byte ptr [ecx + 0x22]
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 5c2e2d: lea ecx, [esp + 0x48]
        R.push((R.edx >>> 0)); // 5c2e31: push edx
        R.push((R.ecx >>> 0)); // 5c2e32: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 5c2e33: mov ecx, eax
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c2e35: call 0x54c5b0
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 5c2e3a: lea edx, [esp + 0x50]
        R.push((R.eax >>> 0)); // 5c2e3e: push eax
        R.push((R.edx >>> 0)); // 5c2e3f: push edx
        R.ecx = (((R.esp + 0x60) | 0)) | 0; // 5c2e40: lea ecx, [esp + 0x60]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5c2e44: call 0x417c10
        R.m.w8(((R.esp + 0x88) | 0) >>> 0, 0x0); // 5c2e49: mov byte ptr [esp + 0x88], 0
        pc = 0x5c2e51; continue;
      case 0x5c2e51:
        R.esi = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 5c2e51: mov esi, dword ptr [esi + 0xa7]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c2e57: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c2e59: test eax, eax
        if (R.zf) { pc = 0x5c2e65; continue; } // 5c2e5b: je 0x5c2e65
        pc = 0x5c2e5d; continue;
      case 0x5c2e5d:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c2e5d: mov eax, dword ptr [eax]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5c2e5f: mov dword ptr [esp + 0x14], eax
        pc = 0x5c2e6d; continue; // 5c2e63: jmp 0x5c2e6d
      case 0x5c2e65:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xffffffff); // 5c2e65: mov dword ptr [esp + 0x14], 0xffffffff
        pc = 0x5c2e6d; continue;
      case 0x5c2e6d:
        R.esi = (R.m.u32(((R.esi + 0x6) | 0) >>> 0)) | 0; // 5c2e6d: mov esi, dword ptr [esi + 6]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5c2e70: test esi, esi
        if (R.zf) { pc = 0x5c2e7c; continue; } // 5c2e72: je 0x5c2e7c
        pc = 0x5c2e74; continue;
      case 0x5c2e74:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c2e74: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 5c2e76: mov dword ptr [esp + 0x18], ecx
        pc = 0x5c2e91; continue; // 5c2e7a: jmp 0x5c2e91
      case 0x5c2e7c:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0xffffffff); // 5c2e7c: mov dword ptr [esp + 0x18], 0xffffffff
        pc = 0x5c2e91; continue; // 5c2e84: jmp 0x5c2e91
      case 0x5c2e86:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 5c2e86: or eax, 0xffffffff
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5c2e89: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5c2e8d: mov dword ptr [esp + 0x18], eax
        pc = 0x5c2e91; continue;
      case 0x5c2e91:
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5c2e91: lea edx, [esp + 0x28]
        R.push(0x1); // 5c2e95: push 1
        R.push((R.edx >>> 0)); // 5c2e97: push edx
        R.ecx = (((R.ebp + 0x2a) | 0)) | 0; // 5c2e98: lea ecx, [ebp + 0x2a]
        R.call(0x54cab0, { n: 2, thisEcx: true, calleeClean: true }); // 5c2e9b: call 0x54cab0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c2ea0: mov ax, word ptr [esp + 0x2a]
        R.edx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 5c2ea5: mov edx, dword ptr [0xae2c90]
        R.eax = ((R.eax & 0xffff0000) | (((R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((0xae2c92) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 5c2eab: sub ax, word ptr [0xae2c92]
        R.m.w8(((R.esp + 0x88) | 0) >>> 0, 0x2); // 5c2eb2: mov byte ptr [esp + 0x88], 2
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c2eba: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 5c2ebd: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5c2ec0: mov ecx, dword ptr [esp + 0x28]
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 5c2ec4: lea edi, [eax + eax*4]
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 5c2ec7: sub edi, edx
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c2ec9: add edi, ecx
        R.ebx = (((R.edi + -0x12) | 0)) | 0; // 5c2ecb: lea ebx, [edi - 0x12]
        R.sub(((R.ebx >>> 0) & 0xffff), 0x3, 16); // 5c2ece: cmp bx, 3
        if (!R.cL) { pc = 0x5c2ed9; continue; } // 5c2ed2: jge 0x5c2ed9
        pc = 0x5c2ed4; continue;
      case 0x5c2ed4:
        R.ebx = (0x3) | 0; // 5c2ed4: mov ebx, 3
        pc = 0x5c2ed9; continue;
      case 0x5c2ed9:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c2ed9: mov edx, dword ptr [ebp]
        R.ebp = (R.m.u32(((R.esp + 0x90) | 0) >>> 0)) | 0; // 5c2edc: mov ebp, dword ptr [esp + 0x90]
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, 0x0); // 5c2ee3: mov dword ptr [esp + 0x68], 0
        R.m.w8(((R.esp + 0x6c) | 0) >>> 0, 0x0); // 5c2eeb: mov byte ptr [esp + 0x6c], 0
        R.m.w8(((R.esp + 0x6d) | 0) >>> 0, 0xff); // 5c2ef0: mov byte ptr [esp + 0x6d], 0xff
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5c2ef5: mov eax, dword ptr [edx]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5c2ef7: xor ecx, ecx
        R.m.w32(((R.esp + 0x6e) | 0) >>> 0, (R.eax >>> 0)); // 5c2ef9: mov dword ptr [esp + 0x6e], eax
        R.eax = (R.m.u32(((R.esp + 0x94) | 0) >>> 0)) | 0; // 5c2efd: mov eax, dword ptr [esp + 0x94]
        R.m.w32(((R.esp + 0x72) | 0) >>> 0, (R.ecx >>> 0)); // 5c2f04: mov dword ptr [esp + 0x72], ecx
        R.m.w32(((R.esp + 0x76) | 0) >>> 0, (R.ecx >>> 0)); // 5c2f08: mov dword ptr [esp + 0x76], ecx
        R.push(0x5c5290); // 5c2f0c: push 0x5c5290
        R.m.w32(((R.esp + 0x7e) | 0) >>> 0, (R.ecx >>> 0)); // 5c2f11: mov dword ptr [esp + 0x7e], ecx
        R.push(0x4); // 5c2f15: push 4
        R.push((R.eax >>> 0)); // 5c2f17: push eax
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 5c2f18: lea ecx, [esp + 0x2c]
        R.edx = (((R.esp + 0x74) | 0)) | 0; // 5c2f1c: lea edx, [esp + 0x74]
        R.push((R.ebp >>> 0)); // 5c2f20: push ebp
        R.push((R.ecx >>> 0)); // 5c2f21: push ecx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 5c2f22: mov dword ptr [esp + 0x34], edx
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 5c2f26: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c2f2b: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c2f2e: test eax, eax
        if (R.zf) { pc = 0x5c2fd9; continue; } // 5c2f30: je 0x5c2fd9
        pc = 0x5c2f36; continue;
      case 0x5c2f36:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5c2f36: cmp eax, ebp
        if (R.cBE) { pc = 0x5c2f56; continue; } // 5c2f38: jbe 0x5c2f56
        pc = 0x5c2f3a; continue;
      case 0x5c2f3a:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c2f3a: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5c2f3e: mov ecx, dword ptr [edx]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5c2f40: mov ecx, dword ptr [ecx]
        pc = 0x5c2f42; continue;
      case 0x5c2f42:
        R.edx = (R.m.u32(((R.eax + -0x4) | 0) >>> 0)) | 0; // 5c2f42: mov edx, dword ptr [eax - 4]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 5c2f45: sub eax, 4
        R.sub(R.m.u32(((R.edx + 0x6) | 0) >>> 0), (R.ecx >>> 0), 32); // 5c2f48: cmp dword ptr [edx + 6], ecx
        if (!R.zf) { pc = 0x5c2f53; continue; } // 5c2f4b: jne 0x5c2f53
        pc = 0x5c2f4d; continue;
      case 0x5c2f4d:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5c2f4d: cmp eax, ebp
        if (!R.cBE) { pc = 0x5c2f42; continue; } // 5c2f4f: ja 0x5c2f42
        pc = 0x5c2f51; continue;
      case 0x5c2f51:
        pc = 0x5c2f56; continue; // 5c2f51: jmp 0x5c2f56
      case 0x5c2f53:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 5c2f53: add eax, 4
        pc = 0x5c2f56; continue;
      case 0x5c2f56:
        R.ecx = (R.m.u32(((R.esp + 0x94) | 0) >>> 0)) | 0; // 5c2f56: mov ecx, dword ptr [esp + 0x94]
        R.esi = ((R.eax >>> 0)) | 0; // 5c2f5d: mov esi, eax
        R.ebp = (((R.ebp + R.ecx * 4 + -0x4) | 0)) | 0; // 5c2f5f: lea ebp, [ebp + ecx*4 - 4]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5c2f63: cmp eax, ebp
        if (!R.cf) { pc = 0x5c2fd9; continue; } // 5c2f65: jae 0x5c2fd9
        pc = 0x5c2f67; continue;
      case 0x5c2f67:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c2f67: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5c2f69: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c2f6b: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c2f71: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c2f73: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5c2f76: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c2f79: add ecx, eax
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4 + 0x53) | 0) >>> 0)) | 0; // 5c2f7b: mov ecx, dword ptr [edx + ecx*4 + 0x53]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c2f7f: mov edx, dword ptr [esp + 0x10]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32); // 5c2f83: cmp ecx, dword ptr [edx]
        if (!R.zf) { pc = 0x5c2fd9; continue; } // 5c2f85: jne 0x5c2fd9
        pc = 0x5c2f87; continue;
      case 0x5c2f87:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32); // 5c2f87: cmp eax, dword ptr [esp + 0x14]
        if (R.zf) { pc = 0x5c2f93; continue; } // 5c2f8b: je 0x5c2f93
        pc = 0x5c2f8d; continue;
      case 0x5c2f8d:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 5c2f8d: cmp eax, dword ptr [esp + 0x18]
        if (!R.zf) { pc = 0x5c2fc5; continue; } // 5c2f91: jne 0x5c2fc5
        pc = 0x5c2f93; continue;
      case 0x5c2f93:
        R.push(0xe); // 5c2f93: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c2f95: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c2f9a: add esp, 4
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5c2f9d: mov dword ptr [esp + 0x24], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c2fa1: test eax, eax
        R.m.w8(((R.esp + 0x88) | 0) >>> 0, 0x3); // 5c2fa3: mov byte ptr [esp + 0x88], 3
        if (R.zf) { pc = 0x5c2fb6; continue; } // 5c2fab: je 0x5c2fb6
        pc = 0x5c2fad; continue;
      case 0x5c2fad:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c2fad: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c2faf: call 0x68d020
        pc = 0x5c2fb8; continue; // 5c2fb4: jmp 0x5c2fb8
      case 0x5c2fb6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c2fb6: xor eax, eax
        pc = 0x5c2fb8; continue;
      case 0x5c2fb8:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c2fb8: mov ecx, dword ptr [esi]
        R.m.w8(((R.esp + 0x88) | 0) >>> 0, 0x2); // 5c2fba: mov byte ptr [esp + 0x88], 2
        R.m.w32(((R.ecx + 0x12) | 0) >>> 0, (R.eax >>> 0)); // 5c2fc2: mov dword ptr [ecx + 0x12], eax
        pc = 0x5c2fc5; continue;
      case 0x5c2fc5:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c2fc5: mov edx, dword ptr [esi]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 5c2fc7: add esi, 4
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 5c2fca: cmp esi, ebp
        R.m.w16(((R.edx + 0xe) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5c2fcc: mov word ptr [edx + 0xe], bx
        R.eax = (R.m.u32(((R.esi + -0x4) | 0) >>> 0)) | 0; // 5c2fd0: mov eax, dword ptr [esi - 4]
        R.m.w16(((R.eax + 0x10) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5c2fd3: mov word ptr [eax + 0x10], di
        if (R.cf) { pc = 0x5c2f67; continue; } // 5c2fd7: jb 0x5c2f67
        pc = 0x5c2fd9; continue;
      case 0x5c2fd9:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c2fd9: mov ebp, dword ptr [esp + 0x10]
        R.m.w8(((R.esp + 0x88) | 0) >>> 0, 0x0); // 5c2fdd: mov byte ptr [esp + 0x88], 0
        pc = 0x5c2fe5; continue;
      case 0x5c2fe5:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5c2fe5: mov eax, dword ptr [esp + 0x1c]
        R.ebp = (R.add((R.ebp >>> 0), 0x48, 32)) | 0; // 5c2fe9: add ebp, 0x48
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5c2fec: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5c2fed: mov dword ptr [esp + 0x10], ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5c2ff1: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x5c2d90; continue; } // 5c2ff5: jne 0x5c2d90
        pc = 0x5c2ffb; continue;
      case 0x5c2ffb:
        R.push(0x5a53c0); // 5c2ffb: push 0x5a53c0
        R.push(0x2); // 5c3000: push 2
        R.ecx = (((R.esp + 0x60) | 0)) | 0; // 5c3002: lea ecx, [esp + 0x60]
        R.push(0x8); // 5c3006: push 8
        R.push((R.ecx >>> 0)); // 5c3008: push ecx
        R.m.w32(((R.esp + 0x98) | 0) >>> 0, 0xffffffff); // 5c3009: mov dword ptr [esp + 0x98], 0xffffffff
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 5c3014: call 0x9462bb
        R.ecx = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 5c3019: mov ecx, dword ptr [esp + 0x80]
        R.edi = (R.pop()) | 0; // 5c3020: pop edi
        R.esi = (R.pop()) | 0; // 5c3021: pop esi
        R.ebp = (R.pop()) | 0; // 5c3022: pop ebp
        R.ebx = (R.pop()) | 0; // 5c3023: pop ebx
        /* fs */ // 5c3024: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x7c, 32)) | 0; // 5c302b: add esp, 0x7c
        return R.ret(2); // 5c302e: ret 8
      default: throw new Error(`f_5c2d40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
