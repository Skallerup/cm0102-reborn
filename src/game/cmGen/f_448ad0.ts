// 0x448ad0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 452710=2tc, 4528d0=2tc, 452cb0=2tc, 669950=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_448ad0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x448ad0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x448ad0:
        R.push((R.ecx >>> 0)); // 448ad0: push ecx
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 448ad1: mov eax, dword ptr [esp + 0xc]
        R.push((R.ebx >>> 0)); // 448ad5: push ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 448ad6: test eax, eax
        R.push((R.esi >>> 0)); // 448ad8: push esi
        R.ebx = ((R.ecx >>> 0)) | 0; // 448ad9: mov ebx, ecx
        if (R.zf) { pc = 0x448c9d; continue; } // 448adb: je 0x448c9d
        pc = 0x448ae1; continue;
      case 0x448ae1:
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 448ae1: mov esi, dword ptr [esp + 0x18]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 448ae5: test esi, esi
        if (R.zf) { pc = 0x448c9d; continue; } // 448ae7: je 0x448c9d
        pc = 0x448aed; continue;
      case 0x448aed:
        R.push((R.ebp >>> 0)); // 448aed: push ebp
        R.push((R.edi >>> 0)); // 448aee: push edi
        R.push(0x1); // 448aef: push 1
        R.push((R.esi >>> 0)); // 448af1: push esi
        R.call(0x4528d0, { n: 2, thisEcx: true, calleeClean: true }); // 448af2: call 0x4528d0
        R.push(0x1); // 448af7: push 1
        R.push((R.esi >>> 0)); // 448af9: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 448afa: mov ecx, ebx
        R.edi = ((R.eax >>> 0)) | 0; // 448afc: mov edi, eax
        R.call(0x452710, { n: 2, thisEcx: true, calleeClean: true }); // 448afe: call 0x452710
        R.ebp = ((R.eax >>> 0)) | 0; // 448b03: mov ebp, eax
        R.eax = (R.m.u32(((R.edi + 0x36b) | 0) >>> 0)) | 0; // 448b05: mov eax, dword ptr [edi + 0x36b]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 448b0b: cmp eax, -1
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 448b0e: mov dword ptr [esp + 0x20], ebp
        if (!R.zf) { pc = 0x448b1a; continue; } // 448b12: jne 0x448b1a
        pc = 0x448b14; continue;
      case 0x448b14:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 448b14: mov eax, dword ptr [esp + 0x18]
        pc = 0x448b20; continue; // 448b18: jmp 0x448b20
      case 0x448b1a:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 448b1a: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 448b1e: add eax, ecx
        pc = 0x448b20; continue;
      case 0x448b20:
        R.push((R.esi >>> 0)); // 448b20: push esi
        R.m.w32(((R.edi + 0x36b) | 0) >>> 0, (R.eax >>> 0)); // 448b21: mov dword ptr [edi + 0x36b], eax
        R.m.w16(((R.edi + 0x36f) | 0) >>> 0, 0x0); // 448b27: mov word ptr [edi + 0x36f], 0
        R.call(0x669950, { n: 1, thisEcx: true, calleeClean: false }); // 448b30: call 0x669950
        R.ecx = (R.m.u32(((R.edi + 0x36b) | 0) >>> 0)) | 0; // 448b35: mov ecx, dword ptr [edi + 0x36b]
        R.edx = ((R.eax >>> 0)) | 0; // 448b3b: mov edx, eax
        R.eax = (R.m.u32(((R.ebp + 0x36b) | 0) >>> 0)) | 0; // 448b3d: mov eax, dword ptr [ebp + 0x36b]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 448b43: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 448b46: cmp ecx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 448b48: mov dword ptr [esp + 0x10], edx
        if (R.cLE) { pc = 0x448bc1; continue; } // 448b4c: jle 0x448bc1
        pc = 0x448b4e; continue;
      case 0x448b4e:
        R.eax = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 448b4e: movsx eax, word ptr [esi + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x1f4, 32)) | 0; // 448b55: add eax, 0x1f4
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 448b5a: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 448b5d: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 448b60: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 448b63: shl eax, 3
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 448b66: cmp ecx, eax
        if (R.cL) { pc = 0x448ba9; continue; } // 448b68: jl 0x448ba9
        pc = 0x448b6a; continue;
      case 0x448b6a:
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x36f) | 0) >>> 0), 16); // 448b6a: cmp dx, word ptr [ebp + 0x36f]
        if (R.zf) { pc = 0x448ba9; continue; } // 448b71: je 0x448ba9
        pc = 0x448b73; continue;
      case 0x448b73:
        R.edx = (R.m.u32(((R.ebx + 0x2c) | 0) >>> 0)) | 0; // 448b73: mov edx, dword ptr [ebx + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 448b76: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 448b78: test edx, edx
        if (R.cLE) { pc = 0x448b97; continue; } // 448b7a: jle 0x448b97
        pc = 0x448b7c; continue;
      case 0x448b7c:
        R.ebp = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 448b7c: mov ebp, dword ptr [esi]
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 448b7e: mov eax, dword ptr [ebx + 0x24]
        pc = 0x448b81; continue;
      case 0x448b81:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebp >>> 0), 32); // 448b81: cmp dword ptr [eax], ebp
        if (!R.zf) { pc = 0x448b8b; continue; } // 448b83: jne 0x448b8b
        pc = 0x448b85; continue;
      case 0x448b85:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x1f, 8); // 448b85: cmp byte ptr [eax + 4], 0x1f
        if (R.zf) { pc = 0x448ba5; continue; } // 448b89: je 0x448ba5
        pc = 0x448b8b; continue;
      case 0x448b8b:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 448b8b: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 448b8c: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 448b8f: cmp ecx, edx
        if (R.cL) { pc = 0x448b81; continue; } // 448b91: jl 0x448b81
        pc = 0x448b93; continue;
      case 0x448b93:
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 448b93: mov ebp, dword ptr [esp + 0x20]
        pc = 0x448b97; continue;
      case 0x448b97:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 448b97: mov ecx, dword ptr [esi]
        R.push(0x1f); // 448b99: push 0x1f
        R.push((R.ecx >>> 0)); // 448b9b: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 448b9c: mov ecx, ebx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 448b9e: call 0x452cb0
        pc = 0x448ba9; continue; // 448ba3: jmp 0x448ba9
      case 0x448ba5:
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 448ba5: mov ebp, dword ptr [esp + 0x20]
        pc = 0x448ba9; continue;
      case 0x448ba9:
        R.edx = (R.m.u32(((R.edi + 0x36b) | 0) >>> 0)) | 0; // 448ba9: mov edx, dword ptr [edi + 0x36b]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 448baf: mov ax, word ptr [esp + 0x10]
        R.m.w32(((R.ebp + 0x36b) | 0) >>> 0, (R.edx >>> 0)); // 448bb4: mov dword ptr [ebp + 0x36b], edx
        R.m.w16(((R.ebp + 0x36f) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 448bba: mov word ptr [ebp + 0x36f], ax
        pc = 0x448bc1; continue;
      case 0x448bc1:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 448bc1: mov ebp, dword ptr [esp + 0x1c]
        R.push(0x1); // 448bc5: push 1
        R.push((R.ebp >>> 0)); // 448bc7: push ebp
        R.ecx = ((R.ebx >>> 0)) | 0; // 448bc8: mov ecx, ebx
        R.call(0x4528d0, { n: 2, thisEcx: true, calleeClean: true }); // 448bca: call 0x4528d0
        R.push(0x1); // 448bcf: push 1
        R.push((R.ebp >>> 0)); // 448bd1: push ebp
        R.ecx = ((R.ebx >>> 0)) | 0; // 448bd2: mov ecx, ebx
        R.esi = ((R.eax >>> 0)) | 0; // 448bd4: mov esi, eax
        R.call(0x452710, { n: 2, thisEcx: true, calleeClean: true }); // 448bd6: call 0x452710
        R.edi = ((R.eax >>> 0)) | 0; // 448bdb: mov edi, eax
        R.eax = (R.m.u32(((R.esi + 0x365) | 0) >>> 0)) | 0; // 448bdd: mov eax, dword ptr [esi + 0x365]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 448be3: cmp eax, -1
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 448be6: mov dword ptr [esp + 0x20], edi
        if (!R.zf) { pc = 0x448bf8; continue; } // 448bea: jne 0x448bf8
        pc = 0x448bec; continue;
      case 0x448bec:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 448bec: mov ecx, dword ptr [esp + 0x18]
        R.m.w32(((R.esi + 0x365) | 0) >>> 0, (R.ecx >>> 0)); // 448bf0: mov dword ptr [esi + 0x365], ecx
        pc = 0x448c04; continue; // 448bf6: jmp 0x448c04
      case 0x448bf8:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 448bf8: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 448bfc: add eax, edx
        R.m.w32(((R.esi + 0x365) | 0) >>> 0, (R.eax >>> 0)); // 448bfe: mov dword ptr [esi + 0x365], eax
        pc = 0x448c04; continue;
      case 0x448c04:
        R.push((R.ebp >>> 0)); // 448c04: push ebp
        R.m.w16(((R.esi + 0x369) | 0) >>> 0, 0x0); // 448c05: mov word ptr [esi + 0x369], 0
        R.call(0x669950, { n: 1, thisEcx: true, calleeClean: false }); // 448c0e: call 0x669950
        R.ecx = (R.m.u32(((R.edi + 0x365) | 0) >>> 0)) | 0; // 448c13: mov ecx, dword ptr [edi + 0x365]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 448c19: mov dword ptr [esp + 0x14], eax
        R.eax = (R.m.u32(((R.esi + 0x365) | 0) >>> 0)) | 0; // 448c1d: mov eax, dword ptr [esi + 0x365]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 448c23: add esp, 4
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 448c26: cmp eax, ecx
        if (R.cLE) { pc = 0x448c90; continue; } // 448c28: jle 0x448c90
        pc = 0x448c2a; continue;
      case 0x448c2a:
        R.eax = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 448c2a: movsx eax, word ptr [ebp + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x1f4, 32)) | 0; // 448c31: add eax, 0x1f4
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 448c36: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 448c39: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 448c3c: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 448c3f: shl eax, 3
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 448c42: cmp ecx, eax
        if (R.cL) { pc = 0x448c78; continue; } // 448c44: jl 0x448c78
        pc = 0x448c46; continue;
      case 0x448c46:
        R.edi = (R.m.u32(((R.ebx + 0x2c) | 0) >>> 0)) | 0; // 448c46: mov edi, dword ptr [ebx + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 448c49: xor ecx, ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 448c4b: test edi, edi
        if (R.cLE) { pc = 0x448c67; continue; } // 448c4d: jle 0x448c67
        pc = 0x448c4f; continue;
      case 0x448c4f:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 448c4f: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 448c52: mov eax, dword ptr [ebx + 0x24]
        pc = 0x448c55; continue;
      case 0x448c55:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edx >>> 0), 32); // 448c55: cmp dword ptr [eax], edx
        if (!R.zf) { pc = 0x448c5f; continue; } // 448c57: jne 0x448c5f
        pc = 0x448c59; continue;
      case 0x448c59:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x1e, 8); // 448c59: cmp byte ptr [eax + 4], 0x1e
        if (R.zf) { pc = 0x448c74; continue; } // 448c5d: je 0x448c74
        pc = 0x448c5f; continue;
      case 0x448c5f:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 448c5f: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 448c60: add eax, 6
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 448c63: cmp ecx, edi
        if (R.cL) { pc = 0x448c55; continue; } // 448c65: jl 0x448c55
        pc = 0x448c67; continue;
      case 0x448c67:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 448c67: mov ecx, dword ptr [ebp]
        R.push(0x1e); // 448c6a: push 0x1e
        R.push((R.ecx >>> 0)); // 448c6c: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 448c6d: mov ecx, ebx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 448c6f: call 0x452cb0
        pc = 0x448c74; continue;
      case 0x448c74:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 448c74: mov edi, dword ptr [esp + 0x20]
        pc = 0x448c78; continue;
      case 0x448c78:
        R.edx = (R.m.u32(((R.esi + 0x365) | 0) >>> 0)) | 0; // 448c78: mov edx, dword ptr [esi + 0x365]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 448c7e: mov ax, word ptr [esp + 0x10]
        R.m.w32(((R.edi + 0x365) | 0) >>> 0, (R.edx >>> 0)); // 448c83: mov dword ptr [edi + 0x365], edx
        R.m.w16(((R.edi + 0x369) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 448c89: mov word ptr [edi + 0x369], ax
        pc = 0x448c90; continue;
      case 0x448c90:
        R.edi = (R.pop()) | 0; // 448c90: pop edi
        R.ebp = (R.pop()) | 0; // 448c91: pop ebp
        R.esi = (R.pop()) | 0; // 448c92: pop esi
        R.eax = (0x1) | 0; // 448c93: mov eax, 1
        R.ebx = (R.pop()) | 0; // 448c98: pop ebx
        R.ecx = (R.pop()) | 0; // 448c99: pop ecx
        return R.ret(3); // 448c9a: ret 0xc
      case 0x448c9d:
        R.esi = (R.pop()) | 0; // 448c9d: pop esi
        R.eax = (0x1) | 0; // 448c9e: mov eax, 1
        R.ebx = (R.pop()) | 0; // 448ca3: pop ebx
        R.ecx = (R.pop()) | 0; // 448ca4: pop ecx
        return R.ret(3); // 448ca5: ret 0xc
      default: throw new Error(`f_448ad0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
