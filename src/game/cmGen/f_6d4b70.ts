// 0x6d4b70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48f150=1tc, 4a4850=1tc, 54c8e0=2tc, 6ce310=7tc, 757da0=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d4b70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d4b70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d4b70:
        R.push(0xffffffff); // 6d4b70: push -1
        R.push(0x95d400); // 6d4b72: push 0x95d400
        R.eax = (0) | 0; // 6d4b77: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 6d4b7d: push eax
        /* fs */ // 6d4b7e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 6d4b85: sub esp, 0x18
        R.push((R.ebx >>> 0)); // 6d4b88: push ebx
        R.push((R.ebp >>> 0)); // 6d4b89: push ebp
        R.push((R.esi >>> 0)); // 6d4b8a: push esi
        R.push((R.edi >>> 0)); // 6d4b8b: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 6d4b8c: mov esi, ecx
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 6d4b8e: lea eax, [esp + 0x18]
        R.push(0xa); // 6d4b92: push 0xa
        R.push((R.eax >>> 0)); // 6d4b94: push eax
        R.ecx = (0xae2c90) | 0; // 6d4b95: mov ecx, 0xae2c90
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 6d4b9a: call 0x54c8e0
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 6d4b9f: lea ecx, [esp + 0x20]
        R.push(0x1e); // 6d4ba3: push 0x1e
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6d4ba5: xor ebx, ebx
        R.push((R.ecx >>> 0)); // 6d4ba7: push ecx
        R.ecx = (0xae2c90) | 0; // 6d4ba8: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebx >>> 0)); // 6d4bad: mov dword ptr [esp + 0x38], ebx
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 6d4bb1: call 0x54c8e0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d4bb6: mov ax, word ptr [esp + 0x3c]
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, 0x1); // 6d4bbb: mov byte ptr [esp + 0x30], 1
        R.sub(((R.eax >>> 0) & 0xffff), 0x1f40, 16); // 6d4bc0: cmp ax, 0x1f40
        if (R.cL) { pc = 0x6d5837; continue; } // 6d4bc4: jl 0x6d5837
        pc = 0x6d4bca; continue;
      case 0x6d4bca:
        R.sub(((R.eax >>> 0) & 0xffff), 0x21e4, 16); // 6d4bca: cmp ax, 0x21e4
        if (!R.cLE) { pc = 0x6d5837; continue; } // 6d4bce: jg 0x6d5837
        pc = 0x6d4bd4; continue;
      case 0x6d4bd4:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6d4bd4: mov ecx, dword ptr [esp + 0x38]
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d4bd8: movsx edi, cl
        R.ebp = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d4bdb: movsx ebp, ax
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 6d4bde: lea eax, [edi + edi*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d4be1: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6d4be4: lea edx, [eax + eax*4]
        R.eax = (((R.ebp + R.edx * 8) | 0)) | 0; // 6d4be7: lea eax, [ebp + edx*8]
        R.edx = (R.m.u32(((R.esi + R.eax * 4 + -0x7ae2) | 0) >>> 0)) | 0; // 6d4beb: mov edx, dword ptr [esi + eax*4 - 0x7ae2]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6d4bf2: test edx, edx
        if (!R.zf) { pc = 0x6d5837; continue; } // 6d4bf4: jne 0x6d5837
        pc = 0x6d4bfa; continue;
      case 0x6d4bfa:
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d4bfa: mov edx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x14) | 0) >>> 0)) | 0; // 6d4c00: mov eax, dword ptr [edx + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d4c03: test eax, eax
        if (R.zf) { pc = 0x6d5837; continue; } // 6d4c05: je 0x6d5837
        pc = 0x6d4c0b; continue;
      case 0x6d4c0b:
        R.eax = (((R.esp + 0x13) | 0)) | 0; // 6d4c0b: lea eax, [esp + 0x13]
        R.push((R.ebx >>> 0)); // 6d4c0f: push ebx
        R.push((R.eax >>> 0)); // 6d4c10: push eax
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6d4c11: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x1d) | 0)) | 0; // 6d4c15: lea eax, [esp + 0x1d]
        R.push((R.edx >>> 0)); // 6d4c19: push edx
        R.push((R.eax >>> 0)); // 6d4c1a: push eax
        R.edx = (((R.esp + 0x26) | 0)) | 0; // 6d4c1b: lea edx, [esp + 0x26]
        R.eax = (((R.esp + 0x27) | 0)) | 0; // 6d4c1f: lea eax, [esp + 0x27]
        R.push((R.edx >>> 0)); // 6d4c23: push edx
        R.push((R.eax >>> 0)); // 6d4c24: push eax
        R.push((R.ecx >>> 0)); // 6d4c25: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6d4c26: mov ecx, esi
        R.call(0x6ce310, { n: 7, thisEcx: true, calleeClean: true }); // 6d4c28: call 0x6ce310
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d4c2d: mov edx, dword ptr [esi + 0x4792]
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d4c33: mov byte ptr [esp + 0x3c], al
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6d4c37: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6d4c3c: mov ecx, dword ptr [edx]
        R.eax = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 6d4c3e: mov eax, dword ptr [eax + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d4c41: test eax, eax
        if (R.zf) { pc = 0x6d4c66; continue; } // 6d4c43: je 0x6d4c66
        pc = 0x6d4c45; continue;
      case 0x6d4c45:
        R.eax = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 6d4c45: mov eax, dword ptr [eax + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d4c48: test eax, eax
        if (R.zf) { pc = 0x6d4c66; continue; } // 6d4c4a: je 0x6d4c66
        pc = 0x6d4c4c; continue;
      case 0x6d4c4c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d4c4c: mov cl, byte ptr [esp + 0x38]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d4c50: test cl, cl
        if (R.zf) { pc = 0x6d4c59; continue; } // 6d4c52: je 0x6d4c59
        pc = 0x6d4c54; continue;
      case 0x6d4c54:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6d4c54: mov edx, dword ptr [edx + 0x20]
        pc = 0x6d4c5c; continue; // 6d4c57: jmp 0x6d4c5c
      case 0x6d4c59:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6d4c59: mov edx, dword ptr [edx + 0x1c]
        pc = 0x6d4c5c; continue;
      case 0x6d4c5c:
        R.push((R.edx >>> 0)); // 6d4c5c: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 6d4c5d: mov ecx, eax
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 6d4c5f: call 0x4a4850
        R.ebx = ((R.eax >>> 0)) | 0; // 6d4c64: mov ebx, eax
        pc = 0x6d4c66; continue;
      case 0x6d4c66:
        R.eax = (((R.ebp + -0x21a3) | 0)) | 0; // 6d4c66: lea eax, [ebp - 0x21a3]
        R.sub((R.eax >>> 0), 0xc, 32); // 6d4c6c: cmp eax, 0xc
        if (!R.cBE) { pc = 0x6d58b0; continue; } // 6d4c6f: ja 0x6d58b0
        pc = 0x6d4c75; continue;
      case 0x6d4c75:
        pc = [0x6d4c7c, 0x6d4e5c, 0x6d4f47, 0x6d503d, 0x6d5139, 0x6d52d2, 0x6d53c0, 0x6d5509, 0x6d5652, 0x6d56ad, 0x6d5733, 0x6d578b, 0x6d57f3][R.eax >>> 0]; continue; // 6d4c75: jmp dword ptr [eax*4 + 0x6d58b8]
      case 0x6d4c7c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d4c7c: mov bl, byte ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d4c80: mov eax, dword ptr [esi + 0x4792]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d4c86: test bl, bl
        if (R.zf) { pc = 0x6d4c8f; continue; } // 6d4c88: je 0x6d4c8f
        pc = 0x6d4c8a; continue;
      case 0x6d4c8a:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d4c8a: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d4c92; continue; // 6d4c8d: jmp 0x6d4c92
      case 0x6d4c8f:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d4c8f: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d4c92; continue;
      case 0x6d4c92:
        R.ecx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 6d4c92: mov ecx, dword ptr [ecx + 0x57]
        R.edx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6d4c95: mov edx, dword ptr [eax + 0x14]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6d4c98: cmp ecx, edx
        if (!R.zf) { pc = 0x6d5837; continue; } // 6d4c9a: jne 0x6d5837
        pc = 0x6d4ca0; continue;
      case 0x6d4ca0:
        R.push(0x3); // 6d4ca0: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d4ca2: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d4ca7: movsx edx, byte ptr [esp + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d4cac: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6d4caf: cmp edx, eax
        if (R.cLE) { pc = 0x6d5837; continue; } // 6d4cb1: jle 0x6d5837
        pc = 0x6d4cb7; continue;
      case 0x6d4cb7:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d4cb7: mov eax, dword ptr [esi + 0x4792]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d4cbd: test bl, bl
        if (R.zf) { pc = 0x6d4cc6; continue; } // 6d4cbf: je 0x6d4cc6
        pc = 0x6d4cc1; continue;
      case 0x6d4cc1:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d4cc1: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d4cc9; continue; // 6d4cc4: jmp 0x6d4cc9
      case 0x6d4cc6:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d4cc6: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d4cc9; continue;
      case 0x6d4cc9:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6d4cc9: mov eax, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 6d4ccb: push ecx
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6d4ccc: mov ecx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 6d4cd2: mov ecx, dword ptr [ecx + eax*4]
        R.call(0x48f150, { n: 1, thisEcx: true, calleeClean: true }); // 6d4cd5: call 0x48f150
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d4cda: test eax, eax
        if (R.zf) { pc = 0x6d5837; continue; } // 6d4cdc: je 0x6d5837
        pc = 0x6d4ce2; continue;
      case 0x6d4ce2:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d4ce2: test bl, bl
        if (R.zf) { pc = 0x6d4cf1; continue; } // 6d4ce4: je 0x6d4cf1
        pc = 0x6d4ce6; continue;
      case 0x6d4ce6:
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d4ce6: mov edx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6d4cec: mov eax, dword ptr [edx + 0x20]
        pc = 0x6d4cfa; continue; // 6d4cef: jmp 0x6d4cfa
      case 0x6d4cf1:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d4cf1: mov eax, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d4cf7: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6d4cfa; continue;
      case 0x6d4cfa:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6d4cfa: lea ecx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 6d4cfe: push ecx
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6d4cff: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x61); // 6d4d05: push 0x61
        R.push(0xffffffff); // 6d4d07: push -1
        R.push((R.eax >>> 0)); // 6d4d09: push eax
        R.push(0x0); // 6d4d0a: push 0
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 6d4d0c: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d4d11: test eax, eax
        if (R.zf) { pc = 0x6d4d64; continue; } // 6d4d13: je 0x6d4d64
        pc = 0x6d4d15; continue;
      case 0x6d4d15:
        R.eax = (((R.edi * 8) | 0)) | 0; // 6d4d15: lea eax, [edi*8]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6d4d1c: xor ebp, ebp
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d4d1e: sub eax, edi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6d4d20: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d4d23: sub eax, edi
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6d4d25: lea edx, [eax + eax*4]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d4d28: xor eax, eax
        R.ecx = (((R.esi + R.edx * 8 + 0x4796) | 0)) | 0; // 6d4d2a: lea ecx, [esi + edx*8 + 0x4796]
        R.edx = (0x14) | 0; // 6d4d31: mov edx, 0x14
        R.ecx = (R.add((R.ecx >>> 0), 0x35, 32)) | 0; // 6d4d36: add ecx, 0x35
        pc = 0x6d4d39; continue;
      case 0x6d4d39:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + -0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d4d39: mov bl, byte ptr [ecx - 0x1c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d4d3c: test bl, bl
        if (!R.cL) { pc = 0x6d4d46; continue; } // 6d4d3e: jge 0x6d4d46
        pc = 0x6d4d40; continue;
      case 0x6d4d40:
        R.ebx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d4d40: movsx ebx, word ptr [ecx]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6d4d43: add eax, ebx
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 6d4d45: inc ebp
        pc = 0x6d4d46; continue;
      case 0x6d4d46:
        R.ecx = (R.add((R.ecx >>> 0), 0x1be, 32)) | 0; // 6d4d46: add ecx, 0x1be
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6d4d4c: dec edx
        if (!R.zf) { pc = 0x6d4d39; continue; } // 6d4d4d: jne 0x6d4d39
        pc = 0x6d4d4f; continue;
      case 0x6d4d4f:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6d4d4f: test ebp, ebp
        if (R.zf) { pc = 0x6d4d60; continue; } // 6d4d51: je 0x6d4d60
        pc = 0x6d4d53; continue;
      case 0x6d4d53:
        R.edx = R.eax < 0 ? -1 : 0; // 6d4d53: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6d4d54: idiv ebp
        R.sub(((R.eax >>> 0) & 0xffff), 0x1f40, 16); // 6d4d56: cmp ax, 0x1f40
        if (!R.cLE) { pc = 0x6d58b0; continue; } // 6d4d5a: jg 0x6d58b0
        pc = 0x6d4d60; continue;
      case 0x6d4d60:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d4d60: mov bl, byte ptr [esp + 0x38]
        pc = 0x6d4d64; continue;
      case 0x6d4d64:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d4d64: test bl, bl
        if (R.zf) { pc = 0x6d4d73; continue; } // 6d4d66: je 0x6d4d73
        pc = 0x6d4d68; continue;
      case 0x6d4d68:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d4d68: mov eax, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d4d6e: mov eax, dword ptr [eax + 0x20]
        pc = 0x6d4d7c; continue; // 6d4d71: jmp 0x6d4d7c
      case 0x6d4d73:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d4d73: mov ecx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6d4d79: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6d4d7c; continue;
      case 0x6d4d7c:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6d4d7c: mov ecx, dword ptr [0xb6b7c8]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6d4d82: lea edx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 6d4d86: push edx
        R.push(0x62); // 6d4d87: push 0x62
        R.push(0xffffffff); // 6d4d89: push -1
        R.push((R.eax >>> 0)); // 6d4d8b: push eax
        R.push(0x0); // 6d4d8c: push 0
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 6d4d8e: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d4d93: test eax, eax
        if (R.zf) { pc = 0x6d4de6; continue; } // 6d4d95: je 0x6d4de6
        pc = 0x6d4d97; continue;
      case 0x6d4d97:
        R.eax = (((R.edi * 8) | 0)) | 0; // 6d4d97: lea eax, [edi*8]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6d4d9e: xor ebp, ebp
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d4da0: sub eax, edi
        R.edx = (0x14) | 0; // 6d4da2: mov edx, 0x14
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6d4da7: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d4daa: sub eax, edi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d4dac: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 8 + 0x4796) | 0)) | 0; // 6d4daf: lea ecx, [esi + eax*8 + 0x4796]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d4db6: xor eax, eax
        R.ecx = (R.add((R.ecx >>> 0), 0x35, 32)) | 0; // 6d4db8: add ecx, 0x35
        pc = 0x6d4dbb; continue;
      case 0x6d4dbb:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + -0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d4dbb: mov bl, byte ptr [ecx - 0x1c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d4dbe: test bl, bl
        if (!R.cL) { pc = 0x6d4dc8; continue; } // 6d4dc0: jge 0x6d4dc8
        pc = 0x6d4dc2; continue;
      case 0x6d4dc2:
        R.ebx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d4dc2: movsx ebx, word ptr [ecx]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6d4dc5: add eax, ebx
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 6d4dc7: inc ebp
        pc = 0x6d4dc8; continue;
      case 0x6d4dc8:
        R.ecx = (R.add((R.ecx >>> 0), 0x1be, 32)) | 0; // 6d4dc8: add ecx, 0x1be
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6d4dce: dec edx
        if (!R.zf) { pc = 0x6d4dbb; continue; } // 6d4dcf: jne 0x6d4dbb
        pc = 0x6d4dd1; continue;
      case 0x6d4dd1:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6d4dd1: test ebp, ebp
        if (R.zf) { pc = 0x6d4de2; continue; } // 6d4dd3: je 0x6d4de2
        pc = 0x6d4dd5; continue;
      case 0x6d4dd5:
        R.edx = R.eax < 0 ? -1 : 0; // 6d4dd5: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6d4dd6: idiv ebp
        R.sub(((R.eax >>> 0) & 0xffff), 0x1e46, 16); // 6d4dd8: cmp ax, 0x1e46
        if (!R.cLE) { pc = 0x6d58b0; continue; } // 6d4ddc: jg 0x6d58b0
        pc = 0x6d4de2; continue;
      case 0x6d4de2:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d4de2: mov bl, byte ptr [esp + 0x38]
        pc = 0x6d4de6; continue;
      case 0x6d4de6:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d4de6: test bl, bl
        if (R.zf) { pc = 0x6d4df5; continue; } // 6d4de8: je 0x6d4df5
        pc = 0x6d4dea; continue;
      case 0x6d4dea:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d4dea: mov ecx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6d4df0: mov eax, dword ptr [ecx + 0x20]
        pc = 0x6d4dfe; continue; // 6d4df3: jmp 0x6d4dfe
      case 0x6d4df5:
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d4df5: mov edx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6d4dfb: mov eax, dword ptr [edx + 0x1c]
        pc = 0x6d4dfe; continue;
      case 0x6d4dfe:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6d4dfe: lea ecx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 6d4e02: push ecx
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6d4e03: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x63); // 6d4e09: push 0x63
        R.push(0xffffffff); // 6d4e0b: push -1
        R.push((R.eax >>> 0)); // 6d4e0d: push eax
        R.push(0x0); // 6d4e0e: push 0
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 6d4e10: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d4e15: test eax, eax
        if (R.zf) { pc = 0x6d5837; continue; } // 6d4e17: je 0x6d5837
        pc = 0x6d4e1d; continue;
      case 0x6d4e1d:
        R.eax = (((R.edi * 8) | 0)) | 0; // 6d4e1d: lea eax, [edi*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d4e24: sub eax, edi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6d4e26: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d4e29: sub eax, edi
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6d4e2b: lea edx, [eax + eax*4]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d4e2e: xor eax, eax
        R.ecx = (((R.esi + R.edx * 8 + 0x4796) | 0)) | 0; // 6d4e30: lea ecx, [esi + edx*8 + 0x4796]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6d4e37: xor esi, esi
        R.ecx = (R.add((R.ecx >>> 0), 0x35, 32)) | 0; // 6d4e39: add ecx, 0x35
        R.edx = (0x14) | 0; // 6d4e3c: mov edx, 0x14
        pc = 0x6d4e41; continue;
      case 0x6d4e41:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + -0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d4e41: mov bl, byte ptr [ecx - 0x1c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d4e44: test bl, bl
        if (!R.cL) { pc = 0x6d4e4e; continue; } // 6d4e46: jge 0x6d4e4e
        pc = 0x6d4e48; continue;
      case 0x6d4e48:
        R.edi = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d4e48: movsx edi, word ptr [ecx]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d4e4b: add eax, edi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6d4e4d: inc esi
        pc = 0x6d4e4e; continue;
      case 0x6d4e4e:
        R.ecx = (R.add((R.ecx >>> 0), 0x1be, 32)) | 0; // 6d4e4e: add ecx, 0x1be
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6d4e54: dec edx
        if (!R.zf) { pc = 0x6d4e41; continue; } // 6d4e55: jne 0x6d4e41
        pc = 0x6d4e57; continue;
      case 0x6d4e57:
        pc = 0x6d501e; continue; // 6d4e57: jmp 0x6d501e
      case 0x6d4e5c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d4e5c: mov bl, byte ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d4e60: mov eax, dword ptr [esi + 0x4792]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d4e66: test bl, bl
        if (R.zf) { pc = 0x6d4e6f; continue; } // 6d4e68: je 0x6d4e6f
        pc = 0x6d4e6a; continue;
      case 0x6d4e6a:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d4e6a: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d4e72; continue; // 6d4e6d: jmp 0x6d4e72
      case 0x6d4e6f:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d4e6f: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d4e72; continue;
      case 0x6d4e72:
        R.ecx = (R.m.u32(((R.ecx + 0x1db) | 0) >>> 0)) | 0; // 6d4e72: mov ecx, dword ptr [ecx + 0x1db]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6d4e78: mov edx, dword ptr [eax]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6d4e7a: cmp ecx, edx
        if (!R.zf) { pc = 0x6d5837; continue; } // 6d4e7c: jne 0x6d5837
        pc = 0x6d4e82; continue;
      case 0x6d4e82:
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d4e82: movsx edx, byte ptr [esp + 0x13]
        R.edx = (R.add((R.edx >>> 0), 0x3, 32)) | 0; // 6d4e87: add edx, 3
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 6d4e8a: neg edx
        R.edx = (R.sub((R.edx >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6d4e8c: sbb edx, edx
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 6d4e8e: and edx, 3
        R.push((R.edx >>> 0)); // 6d4e91: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d4e92: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d4e97: movsx ecx, byte ptr [esp + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d4e9c: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6d4e9f: cmp ecx, eax
        if (R.cLE) { pc = 0x6d5837; continue; } // 6d4ea1: jle 0x6d5837
        pc = 0x6d4ea7; continue;
      case 0x6d4ea7:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d4ea7: mov eax, dword ptr [esi + 0x4792]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d4ead: test bl, bl
        if (R.zf) { pc = 0x6d4eb6; continue; } // 6d4eaf: je 0x6d4eb6
        pc = 0x6d4eb1; continue;
      case 0x6d4eb1:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d4eb1: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d4eb9; continue; // 6d4eb4: jmp 0x6d4eb9
      case 0x6d4eb6:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d4eb6: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d4eb9; continue;
      case 0x6d4eb9:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6d4eb9: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6d4ebb: mov eax, dword ptr [0xadadfc]
        R.push((R.ecx >>> 0)); // 6d4ec0: push ecx
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 6d4ec1: mov ecx, dword ptr [eax + edx*4]
        R.call(0x48f150, { n: 1, thisEcx: true, calleeClean: true }); // 6d4ec4: call 0x48f150
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d4ec9: test eax, eax
        if (R.zf) { pc = 0x6d5837; continue; } // 6d4ecb: je 0x6d5837
        pc = 0x6d4ed1; continue;
      case 0x6d4ed1:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d4ed1: test bl, bl
        if (R.zf) { pc = 0x6d4ee0; continue; } // 6d4ed3: je 0x6d4ee0
        pc = 0x6d4ed5; continue;
      case 0x6d4ed5:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d4ed5: mov ecx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6d4edb: mov eax, dword ptr [ecx + 0x20]
        pc = 0x6d4ee9; continue; // 6d4ede: jmp 0x6d4ee9
      case 0x6d4ee0:
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d4ee0: mov edx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6d4ee6: mov eax, dword ptr [edx + 0x1c]
        pc = 0x6d4ee9; continue;
      case 0x6d4ee9:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 6d4ee9: lea ecx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 6d4eed: push ecx
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6d4eee: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x5c); // 6d4ef4: push 0x5c
        R.push(0xffffffff); // 6d4ef6: push -1
        R.push((R.eax >>> 0)); // 6d4ef8: push eax
        R.push(0x0); // 6d4ef9: push 0
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 6d4efb: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d4f00: test eax, eax
        if (R.zf) { pc = 0x6d5837; continue; } // 6d4f02: je 0x6d5837
        pc = 0x6d4f08; continue;
      case 0x6d4f08:
        R.eax = (((R.edi * 8) | 0)) | 0; // 6d4f08: lea eax, [edi*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d4f0f: sub eax, edi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6d4f11: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d4f14: sub eax, edi
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6d4f16: lea edx, [eax + eax*4]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d4f19: xor eax, eax
        R.ecx = (((R.esi + R.edx * 8 + 0x4796) | 0)) | 0; // 6d4f1b: lea ecx, [esi + edx*8 + 0x4796]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6d4f22: xor esi, esi
        R.ecx = (R.add((R.ecx >>> 0), 0x35, 32)) | 0; // 6d4f24: add ecx, 0x35
        R.edx = (0x14) | 0; // 6d4f27: mov edx, 0x14
        pc = 0x6d4f2c; continue;
      case 0x6d4f2c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + -0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d4f2c: mov bl, byte ptr [ecx - 0x1c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d4f2f: test bl, bl
        if (!R.cL) { pc = 0x6d4f39; continue; } // 6d4f31: jge 0x6d4f39
        pc = 0x6d4f33; continue;
      case 0x6d4f33:
        R.edi = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d4f33: movsx edi, word ptr [ecx]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d4f36: add eax, edi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6d4f38: inc esi
        pc = 0x6d4f39; continue;
      case 0x6d4f39:
        R.ecx = (R.add((R.ecx >>> 0), 0x1be, 32)) | 0; // 6d4f39: add ecx, 0x1be
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6d4f3f: dec edx
        if (!R.zf) { pc = 0x6d4f2c; continue; } // 6d4f40: jne 0x6d4f2c
        pc = 0x6d4f42; continue;
      case 0x6d4f42:
        pc = 0x6d501e; continue; // 6d4f42: jmp 0x6d501e
      case 0x6d4f47:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d4f47: mov bl, byte ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d4f4b: mov eax, dword ptr [esi + 0x4792]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d4f51: test bl, bl
        if (R.zf) { pc = 0x6d4f5a; continue; } // 6d4f53: je 0x6d4f5a
        pc = 0x6d4f55; continue;
      case 0x6d4f55:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d4f55: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d4f5d; continue; // 6d4f58: jmp 0x6d4f5d
      case 0x6d4f5a:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d4f5a: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d4f5d; continue;
      case 0x6d4f5d:
        R.ecx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 6d4f5d: mov ecx, dword ptr [ecx + 0x57]
        R.edx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6d4f60: mov edx, dword ptr [eax + 0x14]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6d4f63: cmp ecx, edx
        if (!R.zf) { pc = 0x6d5837; continue; } // 6d4f65: jne 0x6d5837
        pc = 0x6d4f6b; continue;
      case 0x6d4f6b:
        R.push(0x3); // 6d4f6b: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d4f6d: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d4f72: movsx edx, byte ptr [esp + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d4f77: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6d4f7a: cmp edx, eax
        if (R.cLE) { pc = 0x6d5837; continue; } // 6d4f7c: jle 0x6d5837
        pc = 0x6d4f82; continue;
      case 0x6d4f82:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d4f82: mov eax, dword ptr [esi + 0x4792]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d4f88: test bl, bl
        if (R.zf) { pc = 0x6d4f91; continue; } // 6d4f8a: je 0x6d4f91
        pc = 0x6d4f8c; continue;
      case 0x6d4f8c:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d4f8c: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d4f94; continue; // 6d4f8f: jmp 0x6d4f94
      case 0x6d4f91:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d4f91: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d4f94; continue;
      case 0x6d4f94:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6d4f94: mov eax, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 6d4f96: push ecx
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6d4f97: mov ecx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 6d4f9d: mov ecx, dword ptr [ecx + eax*4]
        R.call(0x48f150, { n: 1, thisEcx: true, calleeClean: true }); // 6d4fa0: call 0x48f150
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d4fa5: test eax, eax
        if (R.zf) { pc = 0x6d5837; continue; } // 6d4fa7: je 0x6d5837
        pc = 0x6d4fad; continue;
      case 0x6d4fad:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d4fad: test bl, bl
        if (R.zf) { pc = 0x6d4fbc; continue; } // 6d4faf: je 0x6d4fbc
        pc = 0x6d4fb1; continue;
      case 0x6d4fb1:
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d4fb1: mov edx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6d4fb7: mov eax, dword ptr [edx + 0x20]
        pc = 0x6d4fc5; continue; // 6d4fba: jmp 0x6d4fc5
      case 0x6d4fbc:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d4fbc: mov eax, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d4fc2: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6d4fc5; continue;
      case 0x6d4fc5:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6d4fc5: lea ecx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 6d4fc9: push ecx
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6d4fca: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x5f); // 6d4fd0: push 0x5f
        R.push(0xffffffff); // 6d4fd2: push -1
        R.push((R.eax >>> 0)); // 6d4fd4: push eax
        R.push(0x0); // 6d4fd5: push 0
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 6d4fd7: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d4fdc: test eax, eax
        if (R.zf) { pc = 0x6d5837; continue; } // 6d4fde: je 0x6d5837
        pc = 0x6d4fe4; continue;
      case 0x6d4fe4:
        R.eax = (((R.edi * 8) | 0)) | 0; // 6d4fe4: lea eax, [edi*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d4feb: sub eax, edi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6d4fed: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d4ff0: sub eax, edi
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6d4ff2: lea edx, [eax + eax*4]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d4ff5: xor eax, eax
        R.ecx = (((R.esi + R.edx * 8 + 0x4796) | 0)) | 0; // 6d4ff7: lea ecx, [esi + edx*8 + 0x4796]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6d4ffe: xor esi, esi
        R.ecx = (R.add((R.ecx >>> 0), 0x35, 32)) | 0; // 6d5000: add ecx, 0x35
        R.edx = (0x14) | 0; // 6d5003: mov edx, 0x14
        pc = 0x6d5008; continue;
      case 0x6d5008:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + -0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d5008: mov bl, byte ptr [ecx - 0x1c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d500b: test bl, bl
        if (!R.cL) { pc = 0x6d5015; continue; } // 6d500d: jge 0x6d5015
        pc = 0x6d500f; continue;
      case 0x6d500f:
        R.edi = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d500f: movsx edi, word ptr [ecx]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d5012: add eax, edi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6d5014: inc esi
        pc = 0x6d5015; continue;
      case 0x6d5015:
        R.ecx = (R.add((R.ecx >>> 0), 0x1be, 32)) | 0; // 6d5015: add ecx, 0x1be
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6d501b: dec edx
        if (!R.zf) { pc = 0x6d5008; continue; } // 6d501c: jne 0x6d5008
        pc = 0x6d501e; continue;
      case 0x6d501e:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6d501e: test esi, esi
        if (R.zf) { pc = 0x6d5837; continue; } // 6d5020: je 0x6d5837
        pc = 0x6d5026; continue;
      case 0x6d5026:
        R.edx = R.eax < 0 ? -1 : 0; // 6d5026: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6d5027: idiv esi
        R.sub(((R.eax >>> 0) & 0xffff), 0x1d4c, 16); // 6d5029: cmp ax, 0x1d4c
        if (R.cLE) { pc = 0x6d5837; continue; } // 6d502d: jle 0x6d5837
        pc = 0x6d5033; continue;
      case 0x6d5033:
        R.eax = (0x1) | 0; // 6d5033: mov eax, 1
        pc = 0x6d5839; continue; // 6d5038: jmp 0x6d5839
      case 0x6d503d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d503d: mov bl, byte ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d5041: mov eax, dword ptr [esi + 0x4792]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d5047: test bl, bl
        if (R.zf) { pc = 0x6d5050; continue; } // 6d5049: je 0x6d5050
        pc = 0x6d504b; continue;
      case 0x6d504b:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d504b: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d5053; continue; // 6d504e: jmp 0x6d5053
      case 0x6d5050:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d5050: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d5053; continue;
      case 0x6d5053:
        R.ecx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 6d5053: mov ecx, dword ptr [ecx + 0x57]
        R.edx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6d5056: mov edx, dword ptr [eax + 0x14]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6d5059: cmp ecx, edx
        if (!R.zf) { pc = 0x6d5837; continue; } // 6d505b: jne 0x6d5837
        pc = 0x6d5061; continue;
      case 0x6d5061:
        R.push(0xfffffffd); // 6d5061: push -3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d5063: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d5068: movsx edx, byte ptr [esp + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d506d: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6d5070: cmp edx, eax
        if (!R.cL) { pc = 0x6d5837; continue; } // 6d5072: jge 0x6d5837
        pc = 0x6d5078; continue;
      case 0x6d5078:
        R.ecx = (((R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d5078: movsx ecx, word ptr [esi + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 6d507f: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d5084: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6d5086: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6d5088: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d508a: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d508d: add edx, eax
        R.sub((R.edx >>> 0), 0x1e, 32); // 6d508f: cmp edx, 0x1e
        if (R.cLE) { pc = 0x6d5837; continue; } // 6d5092: jle 0x6d5837
        pc = 0x6d5098; continue;
      case 0x6d5098:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d5098: mov eax, dword ptr [esi + 0x4792]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d509e: test bl, bl
        if (R.zf) { pc = 0x6d50a7; continue; } // 6d50a0: je 0x6d50a7
        pc = 0x6d50a2; continue;
      case 0x6d50a2:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d50a2: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d50aa; continue; // 6d50a5: jmp 0x6d50aa
      case 0x6d50a7:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d50a7: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d50aa; continue;
      case 0x6d50aa:
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6d50aa: mov edx, dword ptr [0xadadfc]
        R.push((R.ecx >>> 0)); // 6d50b0: push ecx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6d50b1: mov ecx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6d50b3: mov ecx, dword ptr [edx + ecx*4]
        R.call(0x48f150, { n: 1, thisEcx: true, calleeClean: true }); // 6d50b6: call 0x48f150
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d50bb: test eax, eax
        if (R.zf) { pc = 0x6d5837; continue; } // 6d50bd: je 0x6d5837
        pc = 0x6d50c3; continue;
      case 0x6d50c3:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d50c3: test bl, bl
        if (R.zf) { pc = 0x6d50d2; continue; } // 6d50c5: je 0x6d50d2
        pc = 0x6d50c7; continue;
      case 0x6d50c7:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d50c7: mov eax, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d50cd: mov eax, dword ptr [eax + 0x20]
        pc = 0x6d50db; continue; // 6d50d0: jmp 0x6d50db
      case 0x6d50d2:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d50d2: mov ecx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6d50d8: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6d50db; continue;
      case 0x6d50db:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6d50db: mov ecx, dword ptr [0xb6b7c8]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6d50e1: lea edx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 6d50e5: push edx
        R.push(0x3f); // 6d50e6: push 0x3f
        R.push(0xffffffff); // 6d50e8: push -1
        R.push((R.eax >>> 0)); // 6d50ea: push eax
        R.push(0x0); // 6d50eb: push 0
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 6d50ed: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d50f2: test eax, eax
        if (R.zf) { pc = 0x6d5837; continue; } // 6d50f4: je 0x6d5837
        pc = 0x6d50fa; continue;
      case 0x6d50fa:
        R.eax = (((R.edi * 8) | 0)) | 0; // 6d50fa: lea eax, [edi*8]
        R.edx = (0x14) | 0; // 6d5101: mov edx, 0x14
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d5106: sub eax, edi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6d5108: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d510b: sub eax, edi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d510d: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 8 + 0x4796) | 0)) | 0; // 6d5110: lea ecx, [esi + eax*8 + 0x4796]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d5117: xor eax, eax
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6d5119: xor esi, esi
        R.ecx = (R.add((R.ecx >>> 0), 0x35, 32)) | 0; // 6d511b: add ecx, 0x35
        pc = 0x6d511e; continue;
      case 0x6d511e:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + -0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d511e: mov bl, byte ptr [ecx - 0x1c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d5121: test bl, bl
        if (!R.cL) { pc = 0x6d512b; continue; } // 6d5123: jge 0x6d512b
        pc = 0x6d5125; continue;
      case 0x6d5125:
        R.edi = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d5125: movsx edi, word ptr [ecx]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d5128: add eax, edi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6d512a: inc esi
        pc = 0x6d512b; continue;
      case 0x6d512b:
        R.ecx = (R.add((R.ecx >>> 0), 0x1be, 32)) | 0; // 6d512b: add ecx, 0x1be
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6d5131: dec edx
        if (!R.zf) { pc = 0x6d511e; continue; } // 6d5132: jne 0x6d511e
        pc = 0x6d5134; continue;
      case 0x6d5134:
        pc = 0x6d54ea; continue; // 6d5134: jmp 0x6d54ea
      case 0x6d5139:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d5139: mov bl, byte ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d513d: mov eax, dword ptr [esi + 0x4792]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d5143: test bl, bl
        if (R.zf) { pc = 0x6d514c; continue; } // 6d5145: je 0x6d514c
        pc = 0x6d5147; continue;
      case 0x6d5147:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d5147: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d514f; continue; // 6d514a: jmp 0x6d514f
      case 0x6d514c:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d514c: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d514f; continue;
      case 0x6d514f:
        R.ecx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 6d514f: mov ecx, dword ptr [ecx + 0x57]
        R.edx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6d5152: mov edx, dword ptr [eax + 0x14]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6d5155: cmp ecx, edx
        if (!R.zf) { pc = 0x6d5837; continue; } // 6d5157: jne 0x6d5837
        pc = 0x6d515d; continue;
      case 0x6d515d:
        R.push(0xfffffffd); // 6d515d: push -3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d515f: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d5164: movsx edx, byte ptr [esp + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d5169: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6d516c: cmp edx, eax
        if (!R.cL) { pc = 0x6d5837; continue; } // 6d516e: jge 0x6d5837
        pc = 0x6d5174; continue;
      case 0x6d5174:
        R.ecx = (((R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d5174: movsx ecx, word ptr [esi + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 6d517b: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d5180: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6d5182: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6d5184: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d5186: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d5189: add edx, eax
        R.sub((R.edx >>> 0), 0x1e, 32); // 6d518b: cmp edx, 0x1e
        if (R.cLE) { pc = 0x6d5837; continue; } // 6d518e: jle 0x6d5837
        pc = 0x6d5194; continue;
      case 0x6d5194:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d5194: mov eax, dword ptr [esi + 0x4792]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d519a: test bl, bl
        if (R.zf) { pc = 0x6d51a3; continue; } // 6d519c: je 0x6d51a3
        pc = 0x6d519e; continue;
      case 0x6d519e:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d519e: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d51a6; continue; // 6d51a1: jmp 0x6d51a6
      case 0x6d51a3:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d51a3: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d51a6; continue;
      case 0x6d51a6:
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6d51a6: mov edx, dword ptr [0xadadfc]
        R.push((R.ecx >>> 0)); // 6d51ac: push ecx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6d51ad: mov ecx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6d51af: mov ecx, dword ptr [edx + ecx*4]
        R.call(0x48f150, { n: 1, thisEcx: true, calleeClean: true }); // 6d51b2: call 0x48f150
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d51b7: test eax, eax
        if (R.zf) { pc = 0x6d5837; continue; } // 6d51b9: je 0x6d5837
        pc = 0x6d51bf; continue;
      case 0x6d51bf:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d51bf: test bl, bl
        if (R.zf) { pc = 0x6d51ce; continue; } // 6d51c1: je 0x6d51ce
        pc = 0x6d51c3; continue;
      case 0x6d51c3:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d51c3: mov eax, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d51c9: mov eax, dword ptr [eax + 0x20]
        pc = 0x6d51d7; continue; // 6d51cc: jmp 0x6d51d7
      case 0x6d51ce:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d51ce: mov ecx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6d51d4: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6d51d7; continue;
      case 0x6d51d7:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6d51d7: mov ecx, dword ptr [0xb6b7c8]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6d51dd: lea edx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 6d51e1: push edx
        R.push(0x61); // 6d51e2: push 0x61
        R.push(0xffffffff); // 6d51e4: push -1
        R.push((R.eax >>> 0)); // 6d51e6: push eax
        R.push(0x0); // 6d51e7: push 0
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 6d51e9: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d51ee: test eax, eax
        if (!R.zf) { pc = 0x6d5293; continue; } // 6d51f0: jne 0x6d5293
        pc = 0x6d51f6; continue;
      case 0x6d51f6:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d51f6: test bl, bl
        if (R.zf) { pc = 0x6d5205; continue; } // 6d51f8: je 0x6d5205
        pc = 0x6d51fa; continue;
      case 0x6d51fa:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d51fa: mov eax, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d5200: mov eax, dword ptr [eax + 0x20]
        pc = 0x6d520e; continue; // 6d5203: jmp 0x6d520e
      case 0x6d5205:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d5205: mov ecx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6d520b: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6d520e; continue;
      case 0x6d520e:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6d520e: mov ecx, dword ptr [0xb6b7c8]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6d5214: lea edx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 6d5218: push edx
        R.push(0x62); // 6d5219: push 0x62
        R.push(0xffffffff); // 6d521b: push -1
        R.push((R.eax >>> 0)); // 6d521d: push eax
        R.push(0x0); // 6d521e: push 0
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 6d5220: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d5225: test eax, eax
        if (!R.zf) { pc = 0x6d5293; continue; } // 6d5227: jne 0x6d5293
        pc = 0x6d5229; continue;
      case 0x6d5229:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d5229: test bl, bl
        if (R.zf) { pc = 0x6d5238; continue; } // 6d522b: je 0x6d5238
        pc = 0x6d522d; continue;
      case 0x6d522d:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d522d: mov eax, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d5233: mov eax, dword ptr [eax + 0x20]
        pc = 0x6d5241; continue; // 6d5236: jmp 0x6d5241
      case 0x6d5238:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d5238: mov ecx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6d523e: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6d5241; continue;
      case 0x6d5241:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6d5241: mov ecx, dword ptr [0xb6b7c8]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6d5247: lea edx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 6d524b: push edx
        R.push(0x41); // 6d524c: push 0x41
        R.push(0xffffffff); // 6d524e: push -1
        R.push((R.eax >>> 0)); // 6d5250: push eax
        R.push(0x0); // 6d5251: push 0
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 6d5253: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d5258: test eax, eax
        if (!R.zf) { pc = 0x6d5293; continue; } // 6d525a: jne 0x6d5293
        pc = 0x6d525c; continue;
      case 0x6d525c:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d525c: test bl, bl
        if (R.zf) { pc = 0x6d526b; continue; } // 6d525e: je 0x6d526b
        pc = 0x6d5260; continue;
      case 0x6d5260:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d5260: mov eax, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d5266: mov eax, dword ptr [eax + 0x20]
        pc = 0x6d5274; continue; // 6d5269: jmp 0x6d5274
      case 0x6d526b:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d526b: mov ecx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6d5271: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6d5274; continue;
      case 0x6d5274:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6d5274: mov ecx, dword ptr [0xb6b7c8]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6d527a: lea edx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 6d527e: push edx
        R.push(0x63); // 6d527f: push 0x63
        R.push(0xffffffff); // 6d5281: push -1
        R.push((R.eax >>> 0)); // 6d5283: push eax
        R.push(0x0); // 6d5284: push 0
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 6d5286: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d528b: test eax, eax
        if (R.zf) { pc = 0x6d5837; continue; } // 6d528d: je 0x6d5837
        pc = 0x6d5293; continue;
      case 0x6d5293:
        R.eax = (((R.edi * 8) | 0)) | 0; // 6d5293: lea eax, [edi*8]
        R.edx = (0x14) | 0; // 6d529a: mov edx, 0x14
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d529f: sub eax, edi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6d52a1: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d52a4: sub eax, edi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d52a6: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 8 + 0x4796) | 0)) | 0; // 6d52a9: lea ecx, [esi + eax*8 + 0x4796]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d52b0: xor eax, eax
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6d52b2: xor esi, esi
        R.ecx = (R.add((R.ecx >>> 0), 0x35, 32)) | 0; // 6d52b4: add ecx, 0x35
        pc = 0x6d52b7; continue;
      case 0x6d52b7:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + -0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d52b7: mov bl, byte ptr [ecx - 0x1c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d52ba: test bl, bl
        if (!R.cL) { pc = 0x6d52c4; continue; } // 6d52bc: jge 0x6d52c4
        pc = 0x6d52be; continue;
      case 0x6d52be:
        R.edi = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d52be: movsx edi, word ptr [ecx]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d52c1: add eax, edi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6d52c3: inc esi
        pc = 0x6d52c4; continue;
      case 0x6d52c4:
        R.ecx = (R.add((R.ecx >>> 0), 0x1be, 32)) | 0; // 6d52c4: add ecx, 0x1be
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6d52ca: dec edx
        if (!R.zf) { pc = 0x6d52b7; continue; } // 6d52cb: jne 0x6d52b7
        pc = 0x6d52cd; continue;
      case 0x6d52cd:
        pc = 0x6d54ea; continue; // 6d52cd: jmp 0x6d54ea
      case 0x6d52d2:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d52d2: mov bl, byte ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d52d6: mov eax, dword ptr [esi + 0x4792]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d52dc: test bl, bl
        if (R.zf) { pc = 0x6d52e5; continue; } // 6d52de: je 0x6d52e5
        pc = 0x6d52e0; continue;
      case 0x6d52e0:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d52e0: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d52e8; continue; // 6d52e3: jmp 0x6d52e8
      case 0x6d52e5:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d52e5: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d52e8; continue;
      case 0x6d52e8:
        R.ecx = (R.m.u32(((R.ecx + 0x1db) | 0) >>> 0)) | 0; // 6d52e8: mov ecx, dword ptr [ecx + 0x1db]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6d52ee: mov edx, dword ptr [eax]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6d52f0: cmp ecx, edx
        if (!R.zf) { pc = 0x6d5837; continue; } // 6d52f2: jne 0x6d5837
        pc = 0x6d52f8; continue;
      case 0x6d52f8:
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d52f8: movsx edx, byte ptr [esp + 0x13]
        R.eax = (0xfffffffd) | 0; // 6d52fd: mov eax, 0xfffffffd
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6d5302: sub eax, edx
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 6d5304: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6d5306: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfd, 8)) & 0xff) << 0)) | 0; // 6d5308: and al, 0xfd
        R.push((R.eax >>> 0)); // 6d530a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d530b: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d5310: movsx ecx, byte ptr [esp + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d5315: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6d5318: cmp ecx, eax
        if (!R.cL) { pc = 0x6d5837; continue; } // 6d531a: jge 0x6d5837
        pc = 0x6d5320; continue;
      case 0x6d5320:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d5320: mov eax, dword ptr [esi + 0x4792]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d5326: test bl, bl
        if (R.zf) { pc = 0x6d532f; continue; } // 6d5328: je 0x6d532f
        pc = 0x6d532a; continue;
      case 0x6d532a:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d532a: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d5332; continue; // 6d532d: jmp 0x6d5332
      case 0x6d532f:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d532f: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d5332; continue;
      case 0x6d5332:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6d5332: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6d5334: mov eax, dword ptr [0xadadfc]
        R.push((R.ecx >>> 0)); // 6d5339: push ecx
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 6d533a: mov ecx, dword ptr [eax + edx*4]
        R.call(0x48f150, { n: 1, thisEcx: true, calleeClean: true }); // 6d533d: call 0x48f150
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d5342: test eax, eax
        if (R.zf) { pc = 0x6d5837; continue; } // 6d5344: je 0x6d5837
        pc = 0x6d534a; continue;
      case 0x6d534a:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d534a: test bl, bl
        if (R.zf) { pc = 0x6d5359; continue; } // 6d534c: je 0x6d5359
        pc = 0x6d534e; continue;
      case 0x6d534e:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d534e: mov ecx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6d5354: mov eax, dword ptr [ecx + 0x20]
        pc = 0x6d5362; continue; // 6d5357: jmp 0x6d5362
      case 0x6d5359:
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d5359: mov edx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6d535f: mov eax, dword ptr [edx + 0x1c]
        pc = 0x6d5362; continue;
      case 0x6d5362:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 6d5362: lea ecx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 6d5366: push ecx
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6d5367: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x5c); // 6d536d: push 0x5c
        R.push(0xffffffff); // 6d536f: push -1
        R.push((R.eax >>> 0)); // 6d5371: push eax
        R.push(0x0); // 6d5372: push 0
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 6d5374: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d5379: test eax, eax
        if (R.zf) { pc = 0x6d5837; continue; } // 6d537b: je 0x6d5837
        pc = 0x6d5381; continue;
      case 0x6d5381:
        R.eax = (((R.edi * 8) | 0)) | 0; // 6d5381: lea eax, [edi*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d5388: sub eax, edi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6d538a: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d538d: sub eax, edi
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6d538f: lea edx, [eax + eax*4]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d5392: xor eax, eax
        R.ecx = (((R.esi + R.edx * 8 + 0x4796) | 0)) | 0; // 6d5394: lea ecx, [esi + edx*8 + 0x4796]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6d539b: xor esi, esi
        R.ecx = (R.add((R.ecx >>> 0), 0x35, 32)) | 0; // 6d539d: add ecx, 0x35
        R.edx = (0x14) | 0; // 6d53a0: mov edx, 0x14
        pc = 0x6d53a5; continue;
      case 0x6d53a5:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + -0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d53a5: mov bl, byte ptr [ecx - 0x1c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d53a8: test bl, bl
        if (!R.cL) { pc = 0x6d53b2; continue; } // 6d53aa: jge 0x6d53b2
        pc = 0x6d53ac; continue;
      case 0x6d53ac:
        R.edi = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d53ac: movsx edi, word ptr [ecx]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d53af: add eax, edi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6d53b1: inc esi
        pc = 0x6d53b2; continue;
      case 0x6d53b2:
        R.ecx = (R.add((R.ecx >>> 0), 0x1be, 32)) | 0; // 6d53b2: add ecx, 0x1be
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6d53b8: dec edx
        if (!R.zf) { pc = 0x6d53a5; continue; } // 6d53b9: jne 0x6d53a5
        pc = 0x6d53bb; continue;
      case 0x6d53bb:
        pc = 0x6d54ea; continue; // 6d53bb: jmp 0x6d54ea
      case 0x6d53c0:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d53c0: mov bl, byte ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d53c4: mov eax, dword ptr [esi + 0x4792]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d53ca: test bl, bl
        if (R.zf) { pc = 0x6d53d3; continue; } // 6d53cc: je 0x6d53d3
        pc = 0x6d53ce; continue;
      case 0x6d53ce:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d53ce: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d53d6; continue; // 6d53d1: jmp 0x6d53d6
      case 0x6d53d3:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d53d3: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d53d6; continue;
      case 0x6d53d6:
        R.ecx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 6d53d6: mov ecx, dword ptr [ecx + 0x57]
        R.edx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6d53d9: mov edx, dword ptr [eax + 0x14]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6d53dc: cmp ecx, edx
        if (!R.zf) { pc = 0x6d5837; continue; } // 6d53de: jne 0x6d5837
        pc = 0x6d53e4; continue;
      case 0x6d53e4:
        R.push(0xfffffffd); // 6d53e4: push -3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d53e6: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d53eb: movsx edx, byte ptr [esp + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d53f0: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6d53f3: cmp edx, eax
        if (!R.cL) { pc = 0x6d5837; continue; } // 6d53f5: jge 0x6d5837
        pc = 0x6d53fb; continue;
      case 0x6d53fb:
        R.ecx = (((R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d53fb: movsx ecx, word ptr [esi + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 6d5402: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d5407: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6d5409: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6d540b: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d540d: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d5410: add edx, eax
        R.sub((R.edx >>> 0), 0x1e, 32); // 6d5412: cmp edx, 0x1e
        if (R.cLE) { pc = 0x6d5837; continue; } // 6d5415: jle 0x6d5837
        pc = 0x6d541b; continue;
      case 0x6d541b:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d541b: mov eax, dword ptr [esi + 0x4792]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d5421: test bl, bl
        if (R.zf) { pc = 0x6d542a; continue; } // 6d5423: je 0x6d542a
        pc = 0x6d5425; continue;
      case 0x6d5425:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d5425: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d542d; continue; // 6d5428: jmp 0x6d542d
      case 0x6d542a:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d542a: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d542d; continue;
      case 0x6d542d:
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6d542d: mov edx, dword ptr [0xadadfc]
        R.push((R.ecx >>> 0)); // 6d5433: push ecx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6d5434: mov ecx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6d5436: mov ecx, dword ptr [edx + ecx*4]
        R.call(0x48f150, { n: 1, thisEcx: true, calleeClean: true }); // 6d5439: call 0x48f150
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d543e: test eax, eax
        if (R.zf) { pc = 0x6d5837; continue; } // 6d5440: je 0x6d5837
        pc = 0x6d5446; continue;
      case 0x6d5446:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d5446: test bl, bl
        if (R.zf) { pc = 0x6d5455; continue; } // 6d5448: je 0x6d5455
        pc = 0x6d544a; continue;
      case 0x6d544a:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d544a: mov eax, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d5450: mov eax, dword ptr [eax + 0x20]
        pc = 0x6d545e; continue; // 6d5453: jmp 0x6d545e
      case 0x6d5455:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d5455: mov ecx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6d545b: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6d545e; continue;
      case 0x6d545e:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6d545e: mov ecx, dword ptr [0xb6b7c8]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6d5464: lea edx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 6d5468: push edx
        R.push(0x5f); // 6d5469: push 0x5f
        R.push(0xffffffff); // 6d546b: push -1
        R.push((R.eax >>> 0)); // 6d546d: push eax
        R.push(0x0); // 6d546e: push 0
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 6d5470: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d5475: test eax, eax
        if (!R.zf) { pc = 0x6d54b0; continue; } // 6d5477: jne 0x6d54b0
        pc = 0x6d5479; continue;
      case 0x6d5479:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d5479: test bl, bl
        if (R.zf) { pc = 0x6d5488; continue; } // 6d547b: je 0x6d5488
        pc = 0x6d547d; continue;
      case 0x6d547d:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d547d: mov eax, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d5483: mov eax, dword ptr [eax + 0x20]
        pc = 0x6d5491; continue; // 6d5486: jmp 0x6d5491
      case 0x6d5488:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d5488: mov ecx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6d548e: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6d5491; continue;
      case 0x6d5491:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6d5491: mov ecx, dword ptr [0xb6b7c8]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6d5497: lea edx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 6d549b: push edx
        R.push(0x40); // 6d549c: push 0x40
        R.push(0xffffffff); // 6d549e: push -1
        R.push((R.eax >>> 0)); // 6d54a0: push eax
        R.push(0x0); // 6d54a1: push 0
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 6d54a3: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d54a8: test eax, eax
        if (R.zf) { pc = 0x6d5837; continue; } // 6d54aa: je 0x6d5837
        pc = 0x6d54b0; continue;
      case 0x6d54b0:
        R.eax = (((R.edi * 8) | 0)) | 0; // 6d54b0: lea eax, [edi*8]
        R.edx = (0x14) | 0; // 6d54b7: mov edx, 0x14
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d54bc: sub eax, edi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6d54be: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d54c1: sub eax, edi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d54c3: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 8 + 0x4796) | 0)) | 0; // 6d54c6: lea ecx, [esi + eax*8 + 0x4796]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d54cd: xor eax, eax
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6d54cf: xor esi, esi
        R.ecx = (R.add((R.ecx >>> 0), 0x35, 32)) | 0; // 6d54d1: add ecx, 0x35
        pc = 0x6d54d4; continue;
      case 0x6d54d4:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + -0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d54d4: mov bl, byte ptr [ecx - 0x1c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d54d7: test bl, bl
        if (!R.cL) { pc = 0x6d54e1; continue; } // 6d54d9: jge 0x6d54e1
        pc = 0x6d54db; continue;
      case 0x6d54db:
        R.edi = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d54db: movsx edi, word ptr [ecx]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d54de: add eax, edi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6d54e0: inc esi
        pc = 0x6d54e1; continue;
      case 0x6d54e1:
        R.ecx = (R.add((R.ecx >>> 0), 0x1be, 32)) | 0; // 6d54e1: add ecx, 0x1be
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6d54e7: dec edx
        if (!R.zf) { pc = 0x6d54d4; continue; } // 6d54e8: jne 0x6d54d4
        pc = 0x6d54ea; continue;
      case 0x6d54ea:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6d54ea: test esi, esi
        if (R.zf) { pc = 0x6d58b0; continue; } // 6d54ec: je 0x6d58b0
        pc = 0x6d54f2; continue;
      case 0x6d54f2:
        R.edx = R.eax < 0 ? -1 : 0; // 6d54f2: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6d54f3: idiv esi
        R.sub(((R.eax >>> 0) & 0xffff), 0x1a2c, 16); // 6d54f5: cmp ax, 0x1a2c
        if (!R.cL) { pc = 0x6d5837; continue; } // 6d54f9: jge 0x6d5837
        pc = 0x6d54ff; continue;
      case 0x6d54ff:
        R.eax = (0x1) | 0; // 6d54ff: mov eax, 1
        pc = 0x6d5839; continue; // 6d5504: jmp 0x6d5839
      case 0x6d5509:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d5509: mov bl, byte ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d550d: mov eax, dword ptr [esi + 0x4792]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d5513: test bl, bl
        if (R.zf) { pc = 0x6d551c; continue; } // 6d5515: je 0x6d551c
        pc = 0x6d5517; continue;
      case 0x6d5517:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d5517: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d551f; continue; // 6d551a: jmp 0x6d551f
      case 0x6d551c:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d551c: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d551f; continue;
      case 0x6d551f:
        R.ecx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 6d551f: mov ecx, dword ptr [ecx + 0x57]
        R.edx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6d5522: mov edx, dword ptr [eax + 0x14]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6d5525: cmp ecx, edx
        if (!R.zf) { pc = 0x6d5837; continue; } // 6d5527: jne 0x6d5837
        pc = 0x6d552d; continue;
      case 0x6d552d:
        R.push(0x3); // 6d552d: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d552f: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d5534: movsx edx, byte ptr [esp + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d5539: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6d553c: cmp edx, eax
        if (R.cLE) { pc = 0x6d5837; continue; } // 6d553e: jle 0x6d5837
        pc = 0x6d5544; continue;
      case 0x6d5544:
        R.ecx = (((R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d5544: movsx ecx, word ptr [esi + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 6d554b: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d5550: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6d5552: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6d5554: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d5556: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d5559: add edx, eax
        R.sub((R.edx >>> 0), 0x1e, 32); // 6d555b: cmp edx, 0x1e
        if (R.cLE) { pc = 0x6d5837; continue; } // 6d555e: jle 0x6d5837
        pc = 0x6d5564; continue;
      case 0x6d5564:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d5564: mov eax, dword ptr [esi + 0x4792]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d556a: test bl, bl
        if (R.zf) { pc = 0x6d5573; continue; } // 6d556c: je 0x6d5573
        pc = 0x6d556e; continue;
      case 0x6d556e:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d556e: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d5576; continue; // 6d5571: jmp 0x6d5576
      case 0x6d5573:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d5573: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d5576; continue;
      case 0x6d5576:
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6d5576: mov edx, dword ptr [0xadadfc]
        R.push((R.ecx >>> 0)); // 6d557c: push ecx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6d557d: mov ecx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6d557f: mov ecx, dword ptr [edx + ecx*4]
        R.call(0x48f150, { n: 1, thisEcx: true, calleeClean: true }); // 6d5582: call 0x48f150
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d5587: test eax, eax
        if (R.zf) { pc = 0x6d5837; continue; } // 6d5589: je 0x6d5837
        pc = 0x6d558f; continue;
      case 0x6d558f:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d558f: test bl, bl
        if (R.zf) { pc = 0x6d559e; continue; } // 6d5591: je 0x6d559e
        pc = 0x6d5593; continue;
      case 0x6d5593:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d5593: mov eax, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d5599: mov eax, dword ptr [eax + 0x20]
        pc = 0x6d55a7; continue; // 6d559c: jmp 0x6d55a7
      case 0x6d559e:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d559e: mov ecx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6d55a4: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6d55a7; continue;
      case 0x6d55a7:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6d55a7: mov ecx, dword ptr [0xb6b7c8]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6d55ad: lea edx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 6d55b1: push edx
        R.push(0x3f); // 6d55b2: push 0x3f
        R.push(0xffffffff); // 6d55b4: push -1
        R.push((R.eax >>> 0)); // 6d55b6: push eax
        R.push(0x0); // 6d55b7: push 0
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 6d55b9: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d55be: test eax, eax
        if (!R.zf) { pc = 0x6d55f9; continue; } // 6d55c0: jne 0x6d55f9
        pc = 0x6d55c2; continue;
      case 0x6d55c2:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d55c2: test bl, bl
        if (R.zf) { pc = 0x6d55d1; continue; } // 6d55c4: je 0x6d55d1
        pc = 0x6d55c6; continue;
      case 0x6d55c6:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d55c6: mov eax, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d55cc: mov eax, dword ptr [eax + 0x20]
        pc = 0x6d55da; continue; // 6d55cf: jmp 0x6d55da
      case 0x6d55d1:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d55d1: mov ecx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6d55d7: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6d55da; continue;
      case 0x6d55da:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6d55da: mov ecx, dword ptr [0xb6b7c8]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6d55e0: lea edx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 6d55e4: push edx
        R.push(0x60); // 6d55e5: push 0x60
        R.push(0xffffffff); // 6d55e7: push -1
        R.push((R.eax >>> 0)); // 6d55e9: push eax
        R.push(0x0); // 6d55ea: push 0
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 6d55ec: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d55f1: test eax, eax
        if (R.zf) { pc = 0x6d5837; continue; } // 6d55f3: je 0x6d5837
        pc = 0x6d55f9; continue;
      case 0x6d55f9:
        R.eax = (((R.edi * 8) | 0)) | 0; // 6d55f9: lea eax, [edi*8]
        R.edx = (0x14) | 0; // 6d5600: mov edx, 0x14
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d5605: sub eax, edi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6d5607: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d560a: sub eax, edi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d560c: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 8 + 0x4796) | 0)) | 0; // 6d560f: lea ecx, [esi + eax*8 + 0x4796]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d5616: xor eax, eax
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6d5618: xor esi, esi
        R.ecx = (R.add((R.ecx >>> 0), 0x35, 32)) | 0; // 6d561a: add ecx, 0x35
        pc = 0x6d561d; continue;
      case 0x6d561d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + -0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d561d: mov bl, byte ptr [ecx - 0x1c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d5620: test bl, bl
        if (!R.cL) { pc = 0x6d562a; continue; } // 6d5622: jge 0x6d562a
        pc = 0x6d5624; continue;
      case 0x6d5624:
        R.edi = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d5624: movsx edi, word ptr [ecx]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d5627: add eax, edi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6d5629: inc esi
        pc = 0x6d562a; continue;
      case 0x6d562a:
        R.ecx = (R.add((R.ecx >>> 0), 0x1be, 32)) | 0; // 6d562a: add ecx, 0x1be
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6d5630: dec edx
        if (!R.zf) { pc = 0x6d561d; continue; } // 6d5631: jne 0x6d561d
        pc = 0x6d5633; continue;
      case 0x6d5633:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6d5633: test esi, esi
        if (R.zf) { pc = 0x6d5837; continue; } // 6d5635: je 0x6d5837
        pc = 0x6d563b; continue;
      case 0x6d563b:
        R.edx = R.eax < 0 ? -1 : 0; // 6d563b: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6d563c: idiv esi
        R.sub(((R.eax >>> 0) & 0xffff), 0x1b58, 16); // 6d563e: cmp ax, 0x1b58
        if (R.cLE) { pc = 0x6d5837; continue; } // 6d5642: jle 0x6d5837
        pc = 0x6d5648; continue;
      case 0x6d5648:
        R.eax = (0x1) | 0; // 6d5648: mov eax, 1
        pc = 0x6d5839; continue; // 6d564d: jmp 0x6d5839
      case 0x6d5652:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d5652: mov al, byte ptr [esp + 0x38]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d5656: test al, al
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d5658: mov eax, dword ptr [esi + 0x4792]
        if (R.zf) { pc = 0x6d5665; continue; } // 6d565e: je 0x6d5665
        pc = 0x6d5660; continue;
      case 0x6d5660:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d5660: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d5668; continue; // 6d5663: jmp 0x6d5668
      case 0x6d5665:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d5665: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d5668; continue;
      case 0x6d5668:
        R.ecx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 6d5668: mov ecx, dword ptr [ecx + 0x57]
        R.edx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6d566b: mov edx, dword ptr [eax + 0x14]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6d566e: cmp ecx, edx
        if (!R.zf) { pc = 0x6d5837; continue; } // 6d5670: jne 0x6d5837
        pc = 0x6d5676; continue;
      case 0x6d5676:
        R.push(0x2); // 6d5676: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d5678: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d567d: movsx edx, byte ptr [esp + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d5682: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6d5685: inc eax
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6d5686: cmp edx, eax
        if (R.cLE) { pc = 0x6d5837; continue; } // 6d5688: jle 0x6d5837
        pc = 0x6d568e; continue;
      case 0x6d568e:
        R.ecx = (((R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d568e: movsx ecx, word ptr [esi + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 6d5695: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d569a: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6d569c: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6d569e: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d56a0: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d56a3: add edx, eax
        R.sub((R.edx >>> 0), 0x1e, 32); // 6d56a5: cmp edx, 0x1e
        pc = 0x6d587a; continue; // 6d56a8: jmp 0x6d587a
      case 0x6d56ad:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d56ad: mov al, byte ptr [esp + 0x38]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d56b1: test al, al
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d56b3: mov eax, dword ptr [esi + 0x4792]
        if (R.zf) { pc = 0x6d56c0; continue; } // 6d56b9: je 0x6d56c0
        pc = 0x6d56bb; continue;
      case 0x6d56bb:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d56bb: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d56c3; continue; // 6d56be: jmp 0x6d56c3
      case 0x6d56c0:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d56c0: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d56c3; continue;
      case 0x6d56c3:
        R.ecx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 6d56c3: mov ecx, dword ptr [ecx + 0x57]
        R.edx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6d56c6: mov edx, dword ptr [eax + 0x14]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6d56c9: cmp ecx, edx
        if (!R.zf) { pc = 0x6d5837; continue; } // 6d56cb: jne 0x6d5837
        pc = 0x6d56d1; continue;
      case 0x6d56d1:
        R.push(0x2); // 6d56d1: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d56d3: call 0x90cfc0
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 6d56d8: or edx, 0xffffffff
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d56db: add esp, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d56de: sub edx, eax
        R.eax = (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d56e0: movsx eax, byte ptr [esp + 0x3c]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6d56e5: cmp eax, edx
        if (!R.cL) { pc = 0x6d5837; continue; } // 6d56e7: jge 0x6d5837
        pc = 0x6d56ed; continue;
      case 0x6d56ed:
        R.ecx = (((R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d56ed: movsx ecx, word ptr [esi + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 6d56f4: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d56f9: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6d56fb: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 6d56fd: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6d56ff: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d5702: add edx, ecx
        pc = 0x6d5704; continue;
      case 0x6d5704:
        R.sub((R.edx >>> 0), 0x1e, 32); // 6d5704: cmp edx, 0x1e
        if (R.cLE) { pc = 0x6d5837; continue; } // 6d5707: jle 0x6d5837
        pc = 0x6d570d; continue;
      case 0x6d570d:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6d570d: test ebx, ebx
        if (R.zf) { pc = 0x6d5837; continue; } // 6d570f: je 0x6d5837
        pc = 0x6d5715; continue;
      case 0x6d5715:
        R.push(0x3); // 6d5715: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d5717: call 0x90cfc0
        R.ecx = (R.m.u32(((R.ebx + 0x2d) | 0) >>> 0)) | 0; // 6d571c: mov ecx, dword ptr [ebx + 0x2d]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d571f: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6d5722: inc eax
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6d5723: cmp ecx, eax
        if (R.cLE) { pc = 0x6d5837; continue; } // 6d5725: jle 0x6d5837
        pc = 0x6d572b; continue;
      case 0x6d572b:
        R.esi = (R.m.u32(((R.ebx + 0x55) | 0) >>> 0)) | 0; // 6d572b: mov esi, dword ptr [ebx + 0x55]
        pc = 0x6d5895; continue; // 6d572e: jmp 0x6d5895
      case 0x6d5733:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d5733: mov al, byte ptr [esp + 0x38]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d5737: test al, al
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d5739: mov eax, dword ptr [esi + 0x4792]
        if (R.zf) { pc = 0x6d5746; continue; } // 6d573f: je 0x6d5746
        pc = 0x6d5741; continue;
      case 0x6d5741:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d5741: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d5749; continue; // 6d5744: jmp 0x6d5749
      case 0x6d5746:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d5746: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d5749; continue;
      case 0x6d5749:
        R.edx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 6d5749: mov edx, dword ptr [ecx + 0x57]
        R.ecx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6d574c: mov ecx, dword ptr [eax + 0x14]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6d574f: cmp edx, ecx
        if (!R.zf) { pc = 0x6d5837; continue; } // 6d5751: jne 0x6d5837
        pc = 0x6d5757; continue;
      case 0x6d5757:
        R.push(0x3); // 6d5757: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d5759: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d575e: movsx ecx, byte ptr [esp + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d5763: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6d5766: inc eax
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6d5767: cmp ecx, eax
        if (R.cLE) { pc = 0x6d5837; continue; } // 6d5769: jle 0x6d5837
        pc = 0x6d576f; continue;
      case 0x6d576f:
        R.ecx = (((R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d576f: movsx ecx, word ptr [esi + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 6d5776: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d577b: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6d577d: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6d577f: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d5781: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d5784: add edx, eax
        pc = 0x6d5704; continue; // 6d5786: jmp 0x6d5704
      case 0x6d578b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d578b: mov al, byte ptr [esp + 0x38]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d578f: test al, al
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d5791: mov eax, dword ptr [esi + 0x4792]
        if (R.zf) { pc = 0x6d579e; continue; } // 6d5797: je 0x6d579e
        pc = 0x6d5799; continue;
      case 0x6d5799:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d5799: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d57a1; continue; // 6d579c: jmp 0x6d57a1
      case 0x6d579e:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d579e: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d57a1; continue;
      case 0x6d57a1:
        R.ecx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 6d57a1: mov ecx, dword ptr [ecx + 0x57]
        R.edx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6d57a4: mov edx, dword ptr [eax + 0x14]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6d57a7: cmp ecx, edx
        if (!R.zf) { pc = 0x6d5837; continue; } // 6d57a9: jne 0x6d5837
        pc = 0x6d57af; continue;
      case 0x6d57af:
        R.push(0xfffffffd); // 6d57af: push -3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d57b1: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d57b6: movsx edx, byte ptr [esp + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d57bb: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6d57be: cmp edx, eax
        if (!R.cL) { pc = 0x6d5837; continue; } // 6d57c0: jge 0x6d5837
        pc = 0x6d57c2; continue;
      case 0x6d57c2:
        R.ecx = (((R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d57c2: movsx ecx, word ptr [esi + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 6d57c9: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d57ce: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6d57d0: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6d57d2: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d57d4: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d57d7: add edx, eax
        R.sub((R.edx >>> 0), 0x1e, 32); // 6d57d9: cmp edx, 0x1e
        if (R.cLE) { pc = 0x6d5837; continue; } // 6d57dc: jle 0x6d5837
        pc = 0x6d57de; continue;
      case 0x6d57de:
        R.sub((R.edx >>> 0), 0x4b, 32); // 6d57de: cmp edx, 0x4b
        if (R.cLE) { pc = 0x6d587c; continue; } // 6d57e1: jle 0x6d587c
        pc = 0x6d57e7; continue;
      case 0x6d57e7:
        R.sub(R.m.u8(((R.esp + 0x3c) | 0) >>> 0), 0xff, 8); // 6d57e7: cmp byte ptr [esp + 0x3c], 0xff
        if (R.cL) { pc = 0x6d5837; continue; } // 6d57ec: jl 0x6d5837
        pc = 0x6d57ee; continue;
      case 0x6d57ee:
        pc = 0x6d587c; continue; // 6d57ee: jmp 0x6d587c
      case 0x6d57f3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d57f3: mov al, byte ptr [esp + 0x38]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d57f7: test al, al
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d57f9: mov eax, dword ptr [esi + 0x4792]
        if (R.zf) { pc = 0x6d5806; continue; } // 6d57ff: je 0x6d5806
        pc = 0x6d5801; continue;
      case 0x6d5801:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d5801: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d5809; continue; // 6d5804: jmp 0x6d5809
      case 0x6d5806:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d5806: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d5809; continue;
      case 0x6d5809:
        R.ecx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 6d5809: mov ecx, dword ptr [ecx + 0x57]
        R.edx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6d580c: mov edx, dword ptr [eax + 0x14]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6d580f: cmp ecx, edx
        if (!R.zf) { pc = 0x6d5837; continue; } // 6d5811: jne 0x6d5837
        pc = 0x6d5813; continue;
      case 0x6d5813:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d5813: mov al, byte ptr [esp + 0x3c]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6d5817: cmp al, 0xff
        if (!R.zf) { pc = 0x6d584e; continue; } // 6d5819: jne 0x6d584e
        pc = 0x6d581b; continue;
      case 0x6d581b:
        R.ecx = (((R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d581b: movsx ecx, word ptr [esi + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 6d5822: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d5827: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6d5829: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6d582b: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d582d: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d5830: add edx, eax
        R.sub((R.edx >>> 0), 0x50, 32); // 6d5832: cmp edx, 0x50
        if (!R.cLE) { pc = 0x6d587c; continue; } // 6d5835: jg 0x6d587c
        pc = 0x6d5837; continue;
      case 0x6d5837:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d5837: xor eax, eax
        pc = 0x6d5839; continue;
      case 0x6d5839:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6d5839: mov ecx, dword ptr [esp + 0x28]
        R.edi = (R.pop()) | 0; // 6d583d: pop edi
        R.esi = (R.pop()) | 0; // 6d583e: pop esi
        R.ebp = (R.pop()) | 0; // 6d583f: pop ebp
        R.ebx = (R.pop()) | 0; // 6d5840: pop ebx
        /* fs */ // 6d5841: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6d5848: add esp, 0x24
        return R.ret(3); // 6d584b: ret 0xc
      case 0x6d584e:
        R.sub(((R.eax >>> 0) & 0xff), 0xfe, 8); // 6d584e: cmp al, 0xfe
        if (!R.zf) { pc = 0x6d5837; continue; } // 6d5850: jne 0x6d5837
        pc = 0x6d5852; continue;
      case 0x6d5852:
        R.push(0xa); // 6d5852: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d5854: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d5859: movsx ecx, word ptr [esi + 0x8ed0]
        R.edi = ((R.eax >>> 0)) | 0; // 6d5860: mov edi, eax
        R.eax = (0x2e8ba2e9) | 0; // 6d5862: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d5867: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6d5869: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 6d586b: mov ecx, edx
        R.edi = (R.add((R.edi >>> 0), 0x46, 32)) | 0; // 6d586d: add edi, 0x46
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6d5870: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d5873: add edx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d5875: add esp, 4
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 6d5878: cmp edx, edi
        pc = 0x6d587a; continue;
      case 0x6d587a:
        if (R.cLE) { pc = 0x6d5837; continue; } // 6d587a: jle 0x6d5837
        pc = 0x6d587c; continue;
      case 0x6d587c:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6d587c: test ebx, ebx
        if (R.zf) { pc = 0x6d5837; continue; } // 6d587e: je 0x6d5837
        pc = 0x6d5880; continue;
      case 0x6d5880:
        R.push(0x3); // 6d5880: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d5882: call 0x90cfc0
        R.ecx = (R.m.u32(((R.ebx + 0x19) | 0) >>> 0)) | 0; // 6d5887: mov ecx, dword ptr [ebx + 0x19]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d588a: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6d588d: inc eax
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6d588e: cmp ecx, eax
        if (R.cLE) { pc = 0x6d5837; continue; } // 6d5890: jle 0x6d5837
        pc = 0x6d5892; continue;
      case 0x6d5892:
        R.esi = (R.m.u32(((R.ebx + 0x41) | 0) >>> 0)) | 0; // 6d5892: mov esi, dword ptr [ebx + 0x41]
        pc = 0x6d5895; continue;
      case 0x6d5895:
        R.push(0x5); // 6d5895: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d5897: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 6d589c: add eax, 8
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d589f: add esp, 4
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 6d58a2: cmp esi, eax
        if (R.cLE) { pc = 0x6d5837; continue; } // 6d58a4: jle 0x6d5837
        pc = 0x6d58a6; continue;
      case 0x6d58a6:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6d58a6: mov eax, dword ptr [esp + 0x40]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d58aa: test eax, eax
        if (R.zf) { pc = 0x6d58b0; continue; } // 6d58ac: je 0x6d58b0
        pc = 0x6d58ae; continue;
      case 0x6d58ae:
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 6d58ae: mov dword ptr [eax], esi
        pc = 0x6d58b0; continue;
      case 0x6d58b0:
        R.eax = (0x1) | 0; // 6d58b0: mov eax, 1
        pc = 0x6d5839; continue; // 6d58b5: jmp 0x6d5839
      default: throw new Error(`f_6d4b70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
