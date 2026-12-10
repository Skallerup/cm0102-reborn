// 0x8e4f20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 599800=2tc, 5a0590=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e4f20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e4f20;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8e4f20:
        R.push(0xffffffff); // 8e4f20: push -1
        R.push(0x9648ab); // 8e4f22: push 0x9648ab
        R.eax = (0) | 0; // 8e4f27: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8e4f2d: push eax
        /* fs */ // 8e4f2e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xf0, 32)) | 0; // 8e4f35: sub esp, 0xf0
        R.push((R.ebp >>> 0)); // 8e4f3b: push ebp
        R.push((R.esi >>> 0)); // 8e4f3c: push esi
        R.esi = (R.m.u32(((R.esp + 0x108) | 0) >>> 0)) | 0; // 8e4f3d: mov esi, dword ptr [esp + 0x108]
        R.push((R.edi >>> 0)); // 8e4f44: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8e4f45: xor edi, edi
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8e4f47: mov eax, dword ptr [esi + 0xc]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 8e4f4a: mov dword ptr [esp + 0xc], edi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e4f4e: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8e4f51: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e4f54: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8e4f57: mov eax, dword ptr [0xae23bc]
        R.ebp = (((R.eax + R.edx * 2) | 0)) | 0; // 8e4f5c: lea ebp, [eax + edx*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e4f5f: mov al, byte ptr [eax + edx*2 + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x17, 8); // 8e4f63: cmp al, 0x17
        if (R.cL) { pc = 0x8e51a7; continue; } // 8e4f65: jl 0x8e51a7
        pc = 0x8e4f6b; continue;
      case 0x8e4f6b:
        R.push((R.ebx >>> 0)); // 8e4f6b: push ebx
        R.push((R.edi >>> 0)); // 8e4f6c: push edi
        R.push(0xfc3); // 8e4f6d: push 0xfc3
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8e4f72: lea ecx, [esp + 0x28]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8e4f76: call 0x77bbe0
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8e4f7b: mov ecx, dword ptr [ebp]
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 8e4f7e: mov eax, dword ptr [0xae2d0c]
        R.m.w32(((R.esp + 0x108) | 0) >>> 0, (R.edi >>> 0)); // 8e4f83: mov dword ptr [esp + 0x108], edi
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 8e4f8a: lea edx, [ecx + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e4f8d: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8e4f90: sub edx, ecx
        R.eax = (((R.edx + R.eax + 0x12) | 0)) | 0; // 8e4f92: lea eax, [edx + eax + 0x12]
        R.edx = (0x5) | 0; // 8e4f96: mov edx, 5
        pc = 0x8e4f9b; continue;
      case 0x8e4f9b:
        R.sub(R.m.u32(((R.eax + -0x4) | 0) >>> 0), 0xffffffff, 32); // 8e4f9b: cmp dword ptr [eax - 4], -1
        if (R.zf) { pc = 0x8e4fa7; continue; } // 8e4f9f: je 0x8e4fa7
        pc = 0x8e4fa1; continue;
      case 0x8e4fa1:
        R.ebx = ((R.ebx & 0xffff0000) | (((((R.m.u8(((R.eax) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 8e4fa1: movsx bx, byte ptr [eax]
        R.edi = (R.add((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 8e4fa5: add edi, ebx
        pc = 0x8e4fa7; continue;
      case 0x8e4fa7:
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 8e4fa7: add eax, 5
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 8e4faa: dec edx
        if (!R.zf) { pc = 0x8e4f9b; continue; } // 8e4fab: jne 0x8e4f9b
        pc = 0x8e4fad; continue;
      case 0x8e4fad:
        R.edx = (R.m.u32(((R.esi + 0x1b) | 0) >>> 0)) | 0; // 8e4fad: mov edx, dword ptr [esi + 0x1b]
        R.eax = (0x66666667) | 0; // 8e4fb0: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8e4fb5: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 8e4fb7: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 8e4fba: mov eax, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 8e4fbc: mov dword ptr [esp + 0x10], edi
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 8e4fc0: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e4fc3: add edx, eax
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 8e4fc5: test di, di
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 8e4fc8: mov dword ptr [esp + 0x1c], edx
        if (!R.zf) { pc = 0x8e4fd6; continue; } // 8e4fcc: jne 0x8e4fd6
        pc = 0x8e4fce; continue;
      case 0x8e4fce:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x1); // 8e4fce: mov dword ptr [esp + 0x10], 1
        pc = 0x8e4fd6; continue;
      case 0x8e4fd6:
        R.push((R.ecx >>> 0)); // 8e4fd6: push ecx
        R.push(0x0); // 8e4fd7: push 0
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8e4fd9: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e4fdd: call 0x785790
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8e4fe2: mov ecx, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8e4fe5: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8e4fe8: lea ecx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 8e4fec: push edx
        R.push(0x1); // 8e4fed: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e4fef: call 0x785790
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 8e4ff4: mov eax, dword ptr [ebp + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8e4ff7: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8e4ffa: push ecx
        R.push(0x2); // 8e4ffb: push 2
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8e4ffd: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e5001: call 0x785790
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8e5006: mov edx, dword ptr [ebp + 0xc]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8e5009: lea ecx, [esp + 0x20]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8e500d: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8e5010: push eax
        R.push(0x3); // 8e5011: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e5013: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8e5018: mov ecx, dword ptr [esi + 8]
        R.push((R.ecx >>> 0)); // 8e501b: push ecx
        R.push(0x4); // 8e501c: push 4
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8e501e: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e5022: call 0x785790
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e5027: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8e502d: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e502e: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e5033: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e5035: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e50a2; continue; } // 8e503a: je 0x8e50a2
        pc = 0x8e503c; continue;
      case 0x8e503c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e503c: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8e503f: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8e5042: cmp dl, 5
        if (R.zf) { pc = 0x8e50a2; continue; } // 8e5045: je 0x8e50a2
        pc = 0x8e5047; continue;
      case 0x8e5047:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e5047: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e504a: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e5050: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e5052: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8e5055: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e5058: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8e505a: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e505d: test eax, eax
        if (R.zf) { pc = 0x8e50a2; continue; } // 8e505f: je 0x8e50a2
        pc = 0x8e5061; continue;
      case 0x8e5061:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e5061: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8e5067: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e5068: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e506d: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e506f: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e509c; continue; } // 8e5074: je 0x8e509c
        pc = 0x8e5076; continue;
      case 0x8e5076:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e5076: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8e5079: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8e507c: cmp cl, 5
        if (R.zf) { pc = 0x8e509c; continue; } // 8e507f: je 0x8e509c
        pc = 0x8e5081; continue;
      case 0x8e5081:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e5081: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e5084: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e508a: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e508d: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e5090: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e5092: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8e5094: lea eax, [ecx + edx*4]
        R.eax = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 8e5097: mov eax, dword ptr [ecx + edx*4]
        pc = 0x8e50a5; continue; // 8e509a: jmp 0x8e50a5
      case 0x8e509c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e509c: xor eax, eax
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e509e: mov eax, dword ptr [eax]
        pc = 0x8e50a5; continue; // 8e50a0: jmp 0x8e50a5
      case 0x8e50a2:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8e50a2: or eax, 0xffffffff
        pc = 0x8e50a5; continue;
      case 0x8e50a5:
        R.push((R.eax >>> 0)); // 8e50a5: push eax
        R.push(0x7); // 8e50a6: push 7
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8e50a8: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e50ac: call 0x785790
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 8e50b1: mov dword ptr [esp + 0x14], 0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x5); // 8e50b9: mov dword ptr [esp + 0x18], 5
        pc = 0x8e50c1; continue;
      case 0x8e50c1:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8e50c1: mov eax, dword ptr [ebp]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8e50c4: mov esi, dword ptr [esp + 0x14]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e50c8: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e50cb: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e50ce: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 8e50d0: mov eax, dword ptr [0xae2d0c]
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 8e50d5: add edx, esi
        R.ecx = (((R.edx + R.eax) | 0)) | 0; // 8e50d7: lea ecx, [edx + eax]
        R.eax = (R.m.u32(((R.edx + R.eax + 0xe) | 0) >>> 0)) | 0; // 8e50da: mov eax, dword ptr [edx + eax + 0xe]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 8e50de: cmp eax, -1
        if (R.zf) { pc = 0x8e518c; continue; } // 8e50e1: je 0x8e518c
        pc = 0x8e50e7; continue;
      case 0x8e50e7:
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e50e7: mov ebx, dword ptr [0xae23b4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e50ed: mov cl, byte ptr [ecx + 0x12]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e50f0: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e50f3: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e50f6: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 8e50f8: add eax, ebx
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 8e50fa: cmp cl, 1
        R.edi = (((R.eax + R.edx * 4) | 0)) | 0; // 8e50fd: lea edi, [eax + edx*4]
        if (!R.cL) { pc = 0x8e5109; continue; } // 8e5100: jge 0x8e5109
        pc = 0x8e5102; continue;
      case 0x8e5102:
        R.ecx = (0x1) | 0; // 8e5102: mov ecx, 1
        pc = 0x8e510c; continue; // 8e5107: jmp 0x8e510c
      case 0x8e5109:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8e5109: movsx ecx, cl
        pc = 0x8e510c; continue;
      case 0x8e510c:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8e510c: mov eax, dword ptr [esp + 0x1c]
        R.esi = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 8e5110: movsx esi, word ptr [esp + 0x10]
        R.edx = R.eax < 0 ? -1 : 0; // 8e5115: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 8e5116: idiv esi
        R.esi = ((R.eax >>> 0)) | 0; // 8e5118: mov esi, eax
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 8e511a: imul esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x110) | 0) >>> 0)) | 0; // 8e511d: mov ecx, dword ptr [esp + 0x110]
        R.eax = ((R.esi >>> 0)) | 0; // 8e5124: mov eax, esi
        R.edx = R.eax < 0 ? -1 : 0; // 8e5126: cdq 
        R.push((R.edx >>> 0)); // 8e5127: push edx
        R.push((R.eax >>> 0)); // 8e5128: push eax
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 8e5129: mov eax, dword ptr [ecx + 8]
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8e512c: mov ecx, dword ptr [0xae2a38]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e5132: add ebx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e5134: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e5137: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e513a: add edx, eax
        R.eax = (((R.ebx + R.edx * 4) | 0)) | 0; // 8e513c: lea eax, [ebx + edx*4]
        R.push((R.eax >>> 0)); // 8e513f: push eax
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8e5140: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 8e5145: mov ecx, eax
        R.call(0x599800, { n: 2, thisEcx: true, calleeClean: true }); // 8e5147: call 0x599800
        R.eax = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8e514c: movsx eax, word ptr [edi + 0x80]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e5153: lea ecx, [eax + eax*4]
        R.edx = (((R.eax + R.ecx * 2 + -0x2710) | 0)) | 0; // 8e5156: lea edx, [eax + ecx*2 - 0x2710]
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 8e515d: cmp esi, edx
        if (R.cLE) { pc = 0x8e518c; continue; } // 8e515f: jle 0x8e518c
        pc = 0x8e5161; continue;
      case 0x8e5161:
        R.push((R.esi >>> 0)); // 8e5161: push esi
        R.push(0x5); // 8e5162: push 5
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8e5164: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e5168: call 0x785790
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8e516d: mov eax, dword ptr [edi]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8e516f: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 8e5173: push eax
        R.push(0x6); // 8e5174: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e5176: call 0x785790
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8e517b: lea ecx, [esp + 0x20]
        R.push((R.edi >>> 0)); // 8e517f: push edi
        R.push((R.ecx >>> 0)); // 8e5180: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8e5181: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8e5187: call 0x7861e0
        pc = 0x8e518c; continue;
      case 0x8e518c:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8e518c: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8e5190: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 8e5194: add ecx, 5
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8e5197: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 8e5198: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8e519c: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x8e50c1; continue; } // 8e51a0: jne 0x8e50c1
        pc = 0x8e51a6; continue;
      case 0x8e51a6:
        R.ebx = (R.pop()) | 0; // 8e51a6: pop ebx
        pc = 0x8e51a7; continue;
      case 0x8e51a7:
        R.ecx = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 8e51a7: mov ecx, dword ptr [esp + 0xfc]
        R.edi = (R.pop()) | 0; // 8e51ae: pop edi
        R.esi = (R.pop()) | 0; // 8e51af: pop esi
        R.ebp = (R.pop()) | 0; // 8e51b0: pop ebp
        /* fs */ // 8e51b1: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xfc, 32)) | 0; // 8e51b8: add esp, 0xfc
        return R.ret(1); // 8e51be: ret 4
      default: throw new Error(`f_8e4f20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
