// 0x8b4b20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8b4b20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8b4b20;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8b4b20:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8b4b20: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 8b4b24: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 8b4b2a: push ebx
        R.push((R.esi >>> 0)); // 8b4b2b: push esi
        R.push((R.edi >>> 0)); // 8b4b2c: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8b4b2d: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8b4b2f: cmp eax, edi
        R.esi = ((R.ecx >>> 0)) | 0; // 8b4b31: mov esi, ecx
        if (!R.zf) { pc = 0x8b4b65; continue; } // 8b4b33: jne 0x8b4b65
        pc = 0x8b4b35; continue;
      case 0x8b4b35:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 8b4b35: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 8b4b39: lea ecx, [esp + 0x114]
        R.push((R.eax >>> 0)); // 8b4b40: push eax
        R.push((R.ecx >>> 0)); // 8b4b41: push ecx
        R.push((R.edi >>> 0)); // 8b4b42: push edi
        R.push((R.edi >>> 0)); // 8b4b43: push edi
        R.push(0xa8ccd0); // 8b4b44: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b4b49: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b4b4e: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 8b4b51: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 8b4b55: lea eax, [esp + 0x114]
        R.push(0x995); // 8b4b5c: push 0x995
        R.push((R.edx >>> 0)); // 8b4b61: push edx
        R.push((R.eax >>> 0)); // 8b4b62: push eax
        pc = 0x8b4bd5; continue; // 8b4b63: jmp 0x8b4bd5
      case 0x8b4b65:
        R.ebx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 8b4b65: mov ebx, dword ptr [esp + 0x21c]
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 8b4b6c: cmp ebx, edi
        if (!R.zf) { pc = 0x8b4ba0; continue; } // 8b4b6e: jne 0x8b4ba0
        pc = 0x8b4b70; continue;
      case 0x8b4b70:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 8b4b70: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 8b4b77: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 8b4b7b: push ecx
        R.push((R.edx >>> 0)); // 8b4b7c: push edx
        R.push((R.edi >>> 0)); // 8b4b7d: push edi
        R.push((R.edi >>> 0)); // 8b4b7e: push edi
        R.push(0xa8ccd0); // 8b4b7f: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b4b84: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b4b89: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 8b4b8c: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8b4b93: lea ecx, [esp + 0x14]
        R.push(0x99c); // 8b4b97: push 0x99c
        R.push((R.eax >>> 0)); // 8b4b9c: push eax
        R.push((R.ecx >>> 0)); // 8b4b9d: push ecx
        pc = 0x8b4bd5; continue; // 8b4b9e: jmp 0x8b4bd5
      case 0x8b4ba0:
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 8b4ba0: mov ecx, dword ptr [eax + 0x61]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 8b4ba3: cmp ecx, edi
        if (!R.zf) { pc = 0x8b4c11; continue; } // 8b4ba5: jne 0x8b4c11
        pc = 0x8b4ba7; continue;
      case 0x8b4ba7:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 8b4ba7: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 8b4bae: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 8b4bb2: push edx
        R.push((R.eax >>> 0)); // 8b4bb3: push eax
        R.push((R.edi >>> 0)); // 8b4bb4: push edi
        R.push((R.edi >>> 0)); // 8b4bb5: push edi
        R.push(0xa8ccd0); // 8b4bb6: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b4bbb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b4bc0: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 8b4bc3: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 8b4bca: lea edx, [esp + 0x14]
        R.push(0x9a3); // 8b4bce: push 0x9a3
        R.push((R.ecx >>> 0)); // 8b4bd3: push ecx
        R.push((R.edx >>> 0)); // 8b4bd4: push edx
        pc = 0x8b4bd5; continue;
      case 0x8b4bd5:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8b4bd5: call 0x90d130
        R.push((R.eax >>> 0)); // 8b4bda: push eax
        R.push(0x9870e8); // 8b4bdb: push 0x9870e8
        R.push(0xae24d0); // 8b4be0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b4be5: call 0x944c9f
        R.push((R.edi >>> 0)); // 8b4bea: push edi
        R.push(0xae24d0); // 8b4beb: push 0xae24d0
        R.push(0x9870e0); // 8b4bf0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8b4bf5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8b4bfa: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 8b4bfd: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8b4c03: xor eax, eax
        R.edi = (R.pop()) | 0; // 8b4c05: pop edi
        R.esi = (R.pop()) | 0; // 8b4c06: pop esi
        R.ebx = (R.pop()) | 0; // 8b4c07: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 8b4c08: add esp, 0x208
        return R.ret(2); // 8b4c0e: ret 8
      case 0x8b4c11:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8b4c11: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((R.esi + 0x651d) | 0) >>> 0)) | 0; // 8b4c13: mov edx, dword ptr [esi + 0x651d]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 8b4c19: lea ecx, [ecx + ecx*2]
        R.logic(R.m.u8(((R.edx + R.ecx * 2 + 0x5) | 0) >>> 0) & 0x10, 8); // 8b4c1c: test byte ptr [edx + ecx*2 + 5], 0x10
        if (!R.zf) { pc = 0x8b4c31; continue; } // 8b4c21: jne 0x8b4c31
        pc = 0x8b4c23; continue;
      case 0x8b4c23:
        R.edi = (R.pop()) | 0; // 8b4c23: pop edi
        R.esi = (R.pop()) | 0; // 8b4c24: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8b4c25: xor eax, eax
        R.ebx = (R.pop()) | 0; // 8b4c27: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 8b4c28: add esp, 0x208
        return R.ret(2); // 8b4c2e: ret 8
      case 0x8b4c31:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8b4c31: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.esi + 0x6525) | 0) >>> 0)) | 0; // 8b4c33: mov ecx, dword ptr [esi + 0x6525]
        R.edx = (R.m.u32(((R.esi + 0x6521) | 0) >>> 0)) | 0; // 8b4c39: mov edx, dword ptr [esi + 0x6521]
        R.push(0x8b4e00); // 8b4c3f: push 0x8b4e00
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8b4c44: mov dword ptr [esp + 0x10], eax
        R.push(0x8); // 8b4c48: push 8
        R.push((R.ecx >>> 0)); // 8b4c4a: push ecx
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 8b4c4b: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 8b4c4f: push edx
        R.push((R.eax >>> 0)); // 8b4c50: push eax
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 8b4c51: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b4c56: add esp, 0x14
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8b4c59: cmp eax, edi
        if (!R.zf) { pc = 0x8b4c6b; continue; } // 8b4c5b: jne 0x8b4c6b
        pc = 0x8b4c5d; continue;
      case 0x8b4c5d:
        R.edi = (R.pop()) | 0; // 8b4c5d: pop edi
        R.esi = (R.pop()) | 0; // 8b4c5e: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8b4c5f: xor eax, eax
        R.ebx = (R.pop()) | 0; // 8b4c61: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 8b4c62: add esp, 0x208
        return R.ret(2); // 8b4c68: ret 8
      case 0x8b4c6b:
        R.ecx = (R.m.u32(((R.esi + 0x6521) | 0) >>> 0)) | 0; // 8b4c6b: mov ecx, dword ptr [esi + 0x6521]
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8b4c71: mov edx, dword ptr [esp + 0xc]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8b4c75: cmp eax, ecx
        R.push((R.ebp >>> 0)); // 8b4c77: push ebp
        if (R.cBE) { pc = 0x8b4c8c; continue; } // 8b4c78: jbe 0x8b4c8c
        pc = 0x8b4c7a; continue;
      case 0x8b4c7a:
        R.eax = (R.sub((R.eax >>> 0), 0x8, 32)) | 0; // 8b4c7a: sub eax, 8
        R.ebp = ((R.edx >>> 0)) | 0; // 8b4c7d: mov ebp, edx
        R.ebp = (R.sub((R.ebp >>> 0), R.m.u32(((R.eax) | 0) >>> 0), 32)) | 0; // 8b4c7f: sub ebp, dword ptr [eax]
        if (!R.zf) { pc = 0x8b4c89; continue; } // 8b4c81: jne 0x8b4c89
        pc = 0x8b4c83; continue;
      case 0x8b4c83:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8b4c83: cmp eax, ecx
        if (!R.cBE) { pc = 0x8b4c7a; continue; } // 8b4c85: ja 0x8b4c7a
        pc = 0x8b4c87; continue;
      case 0x8b4c87:
        pc = 0x8b4c8c; continue; // 8b4c87: jmp 0x8b4c8c
      case 0x8b4c89:
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 8b4c89: add eax, 8
        pc = 0x8b4c8c; continue;
      case 0x8b4c8c:
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 8b4c8c: mov dword ptr [ebx], eax
        R.ecx = (R.m.u32(((R.esi + 0x6525) | 0) >>> 0)) | 0; // 8b4c8e: mov ecx, dword ptr [esi + 0x6525]
        R.esi = (R.m.u32(((R.esi + 0x6521) | 0) >>> 0)) | 0; // 8b4c94: mov esi, dword ptr [esi + 0x6521]
        R.ebp = (R.pop()) | 0; // 8b4c9a: pop ebp
        R.ecx = (((R.esi + R.ecx * 8 + -0x8) | 0)) | 0; // 8b4c9b: lea ecx, [esi + ecx*8 - 8]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8b4c9f: cmp eax, ecx
        if (!R.cBE) { pc = 0x8b4cb3; continue; } // 8b4ca1: ja 0x8b4cb3
        pc = 0x8b4ca3; continue;
      case 0x8b4ca3:
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8b4ca3: mov ebx, dword ptr [eax]
        R.esi = ((R.edx >>> 0)) | 0; // 8b4ca5: mov esi, edx
        R.esi = (R.sub((R.esi >>> 0), (R.ebx >>> 0), 32)) | 0; // 8b4ca7: sub esi, ebx
        if (!R.zf) { pc = 0x8b4cb3; continue; } // 8b4ca9: jne 0x8b4cb3
        pc = 0x8b4cab; continue;
      case 0x8b4cab:
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 8b4cab: add eax, 8
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 8b4cae: inc edi
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8b4caf: cmp eax, ecx
        if (R.cBE) { pc = 0x8b4ca3; continue; } // 8b4cb1: jbe 0x8b4ca3
        pc = 0x8b4cb3; continue;
      case 0x8b4cb3:
        R.eax = ((R.edi >>> 0)) | 0; // 8b4cb3: mov eax, edi
        R.edi = (R.pop()) | 0; // 8b4cb5: pop edi
        R.esi = (R.pop()) | 0; // 8b4cb6: pop esi
        R.ebx = (R.pop()) | 0; // 8b4cb7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 8b4cb8: add esp, 0x208
        return R.ret(2); // 8b4cbe: ret 8
      default: throw new Error(`f_8b4b20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
