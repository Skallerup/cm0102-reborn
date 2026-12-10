// 0x803a90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 564080=3c, 5e8290=9, 77ac30=3tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_803a90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x803a90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x803a90:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 803a90: sub esp, 0x200
        R.push((R.esi >>> 0)); // 803a96: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 803a97: mov esi, ecx
        R.push((R.edi >>> 0)); // 803a99: push edi
        R.edi = (((R.esi + 0x37fe) | 0)) | 0; // 803a9a: lea edi, [esi + 0x37fe]
        R.m.w32(((R.esi + 0x3802) | 0) >>> 0, 0x0); // 803aa0: mov dword ptr [esi + 0x3802], 0
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 803aaa: mov eax, dword ptr [edi + 4]
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 803aad: mov edx, dword ptr [edi + 8]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 803ab0: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 803ab3: cmp ecx, edx
        if (R.cBE) { pc = 0x803b1c; continue; } // 803ab5: jbe 0x803b1c
        pc = 0x803ab7; continue;
      case 0x803ab7:
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 803ab7: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 803abb: lea eax, [esp + 0x108]
        R.push((R.edx >>> 0)); // 803ac2: push edx
        R.push((R.eax >>> 0)); // 803ac3: push eax
        R.push(0x0); // 803ac4: push 0
        R.push(0x0); // 803ac6: push 0
        R.push(0x9c3734); // 803ac8: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 803acd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 803ad2: add esp, 0x14
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 803ad5: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 803ad9: lea edx, [esp + 0x108]
        R.push(0x85); // 803ae0: push 0x85
        R.push((R.ecx >>> 0)); // 803ae5: push ecx
        R.push((R.edx >>> 0)); // 803ae6: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 803ae7: call 0x90d130
        R.push((R.eax >>> 0)); // 803aec: push eax
        R.push(0x9870e8); // 803aed: push 0x9870e8
        R.push(0xae24d0); // 803af2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 803af7: call 0x944c9f
        R.push(0x0); // 803afc: push 0
        R.push(0xae24d0); // 803afe: push 0xae24d0
        R.push(0x9870e0); // 803b03: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 803b08: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 803b0d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 803b10: mov dword ptr [0xb67a34], 0
        pc = 0x803b29; continue; // 803b1a: jmp 0x803b29
      case 0x803b1c:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 803b1c: mov ecx, dword ptr [edi]
        R.m.w8(((R.ecx + R.eax) | 0) >>> 0, 0x16); // 803b1e: mov byte ptr [ecx + eax], 0x16
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 803b22: mov eax, dword ptr [edi + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 803b25: inc eax
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 803b26: mov dword ptr [edi + 4], eax
        pc = 0x803b29; continue;
      case 0x803b29:
        R.eax = (((R.m.u16(((R.esi + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 803b29: movsx eax, word ptr [esi + 0x382a]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 803b30: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 803b33: shl edx, 8
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.esi + 0x7d4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 803b36: mov ax, word ptr [edx + esi + 0x7d4]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 803b3e: test ax, ax
        if (!R.zf) { pc = 0x803b61; continue; } // 803b41: jne 0x803b61
        pc = 0x803b43; continue;
      case 0x803b43:
        R.eax = (R.m.u32(((R.esi + 0x3840) | 0) >>> 0)) | 0; // 803b43: mov eax, dword ptr [esi + 0x3840]
        R.push((R.edi >>> 0)); // 803b49: push edi
        R.push(0x0); // 803b4a: push 0
        R.push((R.eax >>> 0)); // 803b4c: push eax
        R.ecx = (((R.esi + 0x3844) | 0)) | 0; // 803b4d: lea ecx, [esi + 0x3844]
        R.call(0x564080, { n: 3, thisEcx: false, calleeClean: true }); // 803b53: call 0x564080
        R.edi = (R.pop()) | 0; // 803b58: pop edi
        R.esi = (R.pop()) | 0; // 803b59: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 803b5a: add esp, 0x200
        return R.ret(0); // 803b60: ret 
      case 0x803b61:
        R.ecx = (R.m.u32(((R.esi + 0x3802) | 0) >>> 0)) | 0; // 803b61: mov ecx, dword ptr [esi + 0x3802]
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 803b67: mov edi, dword ptr [edi]
        R.push((R.eax >>> 0)); // 803b69: push eax
        R.push((R.ecx >>> 0)); // 803b6a: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x3840) | 0) >>> 0)) | 0; // 803b6b: mov ecx, dword ptr [esi + 0x3840]
        R.push((R.edi >>> 0)); // 803b71: push edi
        R.call(0x77ac30, { n: 3, thisEcx: true, calleeClean: true }); // 803b72: call 0x77ac30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 803b77: test eax, eax
        if (!R.zf) { pc = 0x803bdc; continue; } // 803b79: jne 0x803bdc
        pc = 0x803b7b; continue;
      case 0x803b7b:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 803b7b: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 803b82: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 803b86: push ecx
        R.push((R.edx >>> 0)); // 803b87: push edx
        R.push((R.eax >>> 0)); // 803b88: push eax
        R.push((R.eax >>> 0)); // 803b89: push eax
        R.push(0xa7ddbc); // 803b8a: push 0xa7ddbc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 803b8f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 803b94: add esp, 0x14
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 803b97: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 803b9e: lea ecx, [esp + 8]
        R.push(0xd30); // 803ba2: push 0xd30
        R.push((R.eax >>> 0)); // 803ba7: push eax
        R.push((R.ecx >>> 0)); // 803ba8: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 803ba9: call 0x90d130
        R.push((R.eax >>> 0)); // 803bae: push eax
        R.push(0x9870e8); // 803baf: push 0x9870e8
        R.push(0xae24d0); // 803bb4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 803bb9: call 0x944c9f
        R.push(0x0); // 803bbe: push 0
        R.push(0xae24d0); // 803bc0: push 0xae24d0
        R.push(0x9870e0); // 803bc5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 803bca: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 803bcf: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 803bd2: mov dword ptr [0xb67a34], 0
        pc = 0x803bdc; continue;
      case 0x803bdc:
        R.edi = (R.pop()) | 0; // 803bdc: pop edi
        R.esi = (R.pop()) | 0; // 803bdd: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 803bde: add esp, 0x200
        return R.ret(0); // 803be4: ret 
      default: throw new Error(`f_803a90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
