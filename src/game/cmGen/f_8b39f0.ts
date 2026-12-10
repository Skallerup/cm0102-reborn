// 0x8b39f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 5e8290=9, 62c400=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8b39f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8b39f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8b39f0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 8b39f0: sub esp, 0x200
        R.push((R.ebp >>> 0)); // 8b39f6: push ebp
        R.push((R.esi >>> 0)); // 8b39f7: push esi
        R.esi = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 8b39f8: mov esi, dword ptr [esp + 0x20c]
        R.push((R.edi >>> 0)); // 8b39ff: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8b3a00: test esi, esi
        R.ebp = ((R.ecx >>> 0)) | 0; // 8b3a02: mov ebp, ecx
        if (R.zf) { pc = 0x8b3bdc; continue; } // 8b3a04: je 0x8b3bdc
        pc = 0x8b3a0a; continue;
      case 0x8b3a0a:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8b3a0a: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8b3a0d: test eax, eax
        if (R.zf) { pc = 0x8b3bdc; continue; } // 8b3a0f: je 0x8b3bdc
        pc = 0x8b3a15; continue;
      case 0x8b3a15:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8b3a15: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8b3a1b: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8b3a1c: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8b3a21: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8b3a23: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8b3b93; continue; } // 8b3a28: je 0x8b3b93
        pc = 0x8b3a2e; continue;
      case 0x8b3a2e:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8b3a2e: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8b3a31: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b3a37: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8b3a39: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8b3a3c: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b3a3f: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8b3a41: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8b3a44: test eax, eax
        if (R.zf) { pc = 0x8b3b93; continue; } // 8b3a46: je 0x8b3b93
        pc = 0x8b3a4c; continue;
      case 0x8b3a4c:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8b3a4c: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8b3a52: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8b3a53: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8b3a58: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8b3a5a: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8b3a79; continue; } // 8b3a5f: je 0x8b3a79
        pc = 0x8b3a61; continue;
      case 0x8b3a61:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8b3a61: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8b3a64: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8b3a6a: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8b3a6d: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b3a70: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b3a72: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8b3a74: lea eax, [edx + ecx*4]
        pc = 0x8b3a7b; continue; // 8b3a77: jmp 0x8b3a7b
      case 0x8b3a79:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8b3a79: xor eax, eax
        pc = 0x8b3a7b; continue;
      case 0x8b3a7b:
        R.edi = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 8b3a7b: mov edi, dword ptr [eax + 0xcf]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8b3a81: test edi, edi
        if (R.zf) { pc = 0x8b3b93; continue; } // 8b3a83: je 0x8b3b93
        pc = 0x8b3a89; continue;
      case 0x8b3a89:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b3a89: mov eax, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8b3a8e: mov ecx, dword ptr [edi]
        R.eax = (R.add((R.eax >>> 0), 0xfffffff0, 32)) | 0; // 8b3a90: add eax, -0x10
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8b3a93: cmp ecx, eax
        if (R.cL) { pc = 0x8b3b93; continue; } // 8b3a95: jl 0x8b3b93
        pc = 0x8b3a9b; continue;
      case 0x8b3a9b:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 8b3a9b: mov ecx, dword ptr [0xb63d28]
        R.push((R.esi >>> 0)); // 8b3aa1: push esi
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 8b3aa2: call 0x62c400
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8b3aa7: cmp al, 2
        if (!R.zf) { pc = 0x8b3b11; continue; } // 8b3aa9: jne 0x8b3b11
        pc = 0x8b3aab; continue;
      case 0x8b3aab:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b3aab: mov ecx, dword ptr [0xae2364]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8b3ab1: mov edx, dword ptr [edi]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8b3ab3: sub ecx, edx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 8b3ab5: dec ecx
        if (R.sf) { pc = 0x8b3add; continue; } // 8b3ab6: js 0x8b3add
        pc = 0x8b3ab8; continue;
      case 0x8b3ab8:
        R.sub((R.ecx >>> 0), 0x10, 32); // 8b3ab8: cmp ecx, 0x10
        if (!R.cL) { pc = 0x8b3add; continue; } // 8b3abb: jge 0x8b3add
        pc = 0x8b3abd; continue;
      case 0x8b3abd:
        R.eax = ((R.ecx >>> 0)) | 0; // 8b3abd: mov eax, ecx
        R.edi = (R.pop()) | 0; // 8b3abf: pop edi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 8b3ac0: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b3ac3: sub eax, ecx
        R.esi = (R.pop()) | 0; // 8b3ac5: pop esi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8b3ac6: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8b3ac9: lea ecx, [eax + eax*4]
        R.eax = (((R.ebp + R.ecx * 2 + 0x4d8) | 0)) | 0; // 8b3acc: lea eax, [ebp + ecx*2 + 0x4d8]
        R.ebp = (R.pop()) | 0; // 8b3ad3: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8b3ad4: add esp, 0x200
        return R.ret(1); // 8b3ada: ret 4
      case 0x8b3add:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 8b3add: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 8b3ae1: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 8b3ae8: push edx
        R.push((R.eax >>> 0)); // 8b3ae9: push eax
        R.push(0x0); // 8b3aea: push 0
        R.push(0x0); // 8b3aec: push 0
        R.push(0xa8ccd0); // 8b3aee: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b3af3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b3af8: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8b3afb: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 8b3aff: lea edx, [esp + 0x10c]
        R.push(0x68f); // 8b3b06: push 0x68f
        R.push((R.ecx >>> 0)); // 8b3b0b: push ecx
        pc = 0x8b3c0b; continue; // 8b3b0c: jmp 0x8b3c0b
      case 0x8b3b11:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8b3b11: mov eax, dword ptr [esi + 0x61]
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8b3b14: mov esi, dword ptr [edi]
        R.edx = (R.m.u32(((R.ebp + 0x651d) | 0) >>> 0)) | 0; // 8b3b16: mov edx, dword ptr [ebp + 0x651d]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8b3b1c: mov eax, dword ptr [eax]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 8b3b1e: lea ecx, [eax + eax*2]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b3b21: mov eax, dword ptr [0xae2364]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 8b3b26: sub eax, esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b3b28: mov cl, byte ptr [edx + ecx*2]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8b3b2b: dec eax
        if (R.sf) { pc = 0x8b3b61; continue; } // 8b3b2c: js 0x8b3b61
        pc = 0x8b3b2e; continue;
      case 0x8b3b2e:
        R.sub((R.eax >>> 0), 0x10, 32); // 8b3b2e: cmp eax, 0x10
        if (!R.cL) { pc = 0x8b3b61; continue; } // 8b3b31: jge 0x8b3b61
        pc = 0x8b3b33; continue;
      case 0x8b3b33:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8b3b33: test cl, cl
        if (R.cL) { pc = 0x8b3b3c; continue; } // 8b3b35: jl 0x8b3b3c
        pc = 0x8b3b37; continue;
      case 0x8b3b37:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 8b3b37: cmp cl, 0xa
        if (R.cL) { pc = 0x8b3b3e; continue; } // 8b3b3a: jl 0x8b3b3e
        pc = 0x8b3b3c; continue;
      case 0x8b3b3c:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 8b3b3c: mov cl, 1
        pc = 0x8b3b3e; continue;
      case 0x8b3b3e:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b3b3e: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8b3b41: lea eax, [eax + eax*4]
        R.edi = (R.pop()) | 0; // 8b3b44: pop edi
        R.esi = (R.pop()) | 0; // 8b3b45: pop esi
        R.ecx = (((R.ecx + R.eax * 2 + 0x7) | 0)) | 0; // 8b3b46: lea ecx, [ecx + eax*2 + 7]
        R.eax = ((R.ecx >>> 0)) | 0; // 8b3b4a: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 8b3b4c: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b3b4f: sub eax, ecx
        R.edx = (((R.ebp + R.eax * 4) | 0)) | 0; // 8b3b51: lea edx, [ebp + eax*4]
        R.ebp = (R.pop()) | 0; // 8b3b55: pop ebp
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b3b56: add eax, edx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8b3b58: add esp, 0x200
        return R.ret(1); // 8b3b5e: ret 4
      case 0x8b3b61:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 8b3b61: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8b3b68: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 8b3b6c: push eax
        R.push((R.ecx >>> 0)); // 8b3b6d: push ecx
        R.push(0x0); // 8b3b6e: push 0
        R.push(0x0); // 8b3b70: push 0
        R.push(0xa8ccd0); // 8b3b72: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b3b77: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b3b7c: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 8b3b7f: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 8b3b86: lea eax, [esp + 0xc]
        R.push(0x68f); // 8b3b8a: push 0x68f
        R.push((R.edx >>> 0)); // 8b3b8f: push edx
        R.push((R.eax >>> 0)); // 8b3b90: push eax
        pc = 0x8b3c0c; continue; // 8b3b91: jmp 0x8b3c0c
      case 0x8b3b93:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 8b3b93: mov ecx, dword ptr [0xb63d28]
        R.push((R.esi >>> 0)); // 8b3b99: push esi
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 8b3b9a: call 0x62c400
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8b3b9f: cmp al, 2
        if (!R.zf) { pc = 0x8b3bb1; continue; } // 8b3ba1: jne 0x8b3bb1
        pc = 0x8b3ba3; continue;
      case 0x8b3ba3:
        R.edi = (R.pop()) | 0; // 8b3ba3: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 8b3ba4: mov eax, ebp
        R.esi = (R.pop()) | 0; // 8b3ba6: pop esi
        R.ebp = (R.pop()) | 0; // 8b3ba7: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8b3ba8: add esp, 0x200
        return R.ret(1); // 8b3bae: ret 4
      case 0x8b3bb1:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8b3bb1: mov ecx, dword ptr [esi + 0x61]
        R.edi = (R.pop()) | 0; // 8b3bb4: pop edi
        R.esi = (R.pop()) | 0; // 8b3bb5: pop esi
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8b3bb6: mov eax, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 8b3bb8: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.ebp + 0x651d) | 0) >>> 0)) | 0; // 8b3bbb: mov eax, dword ptr [ebp + 0x651d]
        R.ecx = (((R.m.u8(((R.eax + R.edx * 2) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b3bc1: movsx ecx, byte ptr [eax + edx*2]
        R.eax = ((R.ecx >>> 0)) | 0; // 8b3bc5: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 8b3bc7: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b3bca: sub eax, ecx
        R.ecx = (((R.ebp + R.eax * 4) | 0)) | 0; // 8b3bcc: lea ecx, [ebp + eax*4]
        R.ebp = (R.pop()) | 0; // 8b3bd0: pop ebp
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b3bd1: add eax, ecx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8b3bd3: add esp, 0x200
        return R.ret(1); // 8b3bd9: ret 4
      case 0x8b3bdc:
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 8b3bdc: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 8b3be3: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 8b3be7: push edx
        R.push((R.eax >>> 0)); // 8b3be8: push eax
        R.push(0x0); // 8b3be9: push 0
        R.push(0x0); // 8b3beb: push 0
        R.push(0xa8ccd0); // 8b3bed: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b3bf2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b3bf7: add esp, 0x14
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 8b3bfa: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 8b3c01: lea edx, [esp + 0xc]
        R.push(0x6ad); // 8b3c05: push 0x6ad
        R.push((R.ecx >>> 0)); // 8b3c0a: push ecx
        pc = 0x8b3c0b; continue;
      case 0x8b3c0b:
        R.push((R.edx >>> 0)); // 8b3c0b: push edx
        pc = 0x8b3c0c; continue;
      case 0x8b3c0c:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8b3c0c: call 0x90d130
        R.push((R.eax >>> 0)); // 8b3c11: push eax
        R.push(0x9870e8); // 8b3c12: push 0x9870e8
        R.push(0xae24d0); // 8b3c17: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b3c1c: call 0x944c9f
        R.push(0x0); // 8b3c21: push 0
        R.push(0xae24d0); // 8b3c23: push 0xae24d0
        R.push(0x9870e0); // 8b3c28: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8b3c2d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8b3c32: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8b3c35: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8b3c3f: xor eax, eax
        R.edi = (R.pop()) | 0; // 8b3c41: pop edi
        R.esi = (R.pop()) | 0; // 8b3c42: pop esi
        R.ebp = (R.pop()) | 0; // 8b3c43: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8b3c44: add esp, 0x200
        return R.ret(1); // 8b3c4a: ret 4
      default: throw new Error(`f_8b39f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
