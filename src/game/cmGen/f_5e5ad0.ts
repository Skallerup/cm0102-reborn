// 0x5e5ad0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b18a0=3tc, 5e5060=2t, 5e5d60=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e5ad0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e5ad0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e5ad0:
        R.eax = (0x2004) | 0; // 5e5ad0: mov eax, 0x2004
        R.esp = (R.esp - R.eax) | 0; // 5e5ad5: call 0x945610
        R.eax = (R.m.u32(((R.esp + 0x200c) | 0) >>> 0)) | 0; // 5e5ada: mov eax, dword ptr [esp + 0x200c]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 5e5ae1: lea ecx, [esp + 4]
        R.push((R.eax >>> 0)); // 5e5ae5: push eax
        R.push((R.ecx >>> 0)); // 5e5ae6: push ecx
        R.call(0x5e5060, { n: 2, thisEcx: true, calleeClean: false }); // 5e5ae7: call 0x5e5060
        R.eax = (R.m.u32(((0x9cc2c4) | 0) >>> 0)) | 0; // 5e5aec: mov eax, dword ptr [0x9cc2c4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5e5af1: add esp, 8
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5e5af4: cmp eax, -1
        if (R.zf) { pc = 0x5e5bfd; continue; } // 5e5af7: je 0x5e5bfd
        pc = 0x5e5afd; continue;
      case 0x5e5afd:
        R.eax = (((R.m.u16(((R.esp + 0x2008) | 0) >>> 0)) << 16 >> 16)) | 0; // 5e5afd: movsx eax, word ptr [esp + 0x2008]
        R.sub((R.eax >>> 0), 0x7, 32); // 5e5b05: cmp eax, 7
        if (!R.cBE) { pc = 0x5e5c31; continue; } // 5e5b08: ja 0x5e5c31
        pc = 0x5e5b0e; continue;
      case 0x5e5b0e:
        pc = [0x5e5b15, 0x5e5b32, 0x5e5b4f, 0x5e5b6c, 0x5e5b89, 0x5e5ba6, 0x5e5bc3, 0x5e5be0][R.eax >>> 0]; continue; // 5e5b0e: jmp dword ptr [eax*4 + 0x5e5cac]
      case 0x5e5b15:
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 5e5b15: lea edx, [esp + 4]
        R.ecx = (0xaebdf4) | 0; // 5e5b19: mov ecx, 0xaebdf4
        R.push((R.edx >>> 0)); // 5e5b1e: push edx
        R.push(0x9); // 5e5b1f: push 9
        R.push(0x0); // 5e5b21: push 0
        R.call(0x5b18a0, { n: 3, thisEcx: true, calleeClean: true }); // 5e5b23: call 0x5b18a0
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e5b28: movsx eax, ax
        R.esp = (R.add((R.esp >>> 0), 0x2004, 32)) | 0; // 5e5b2b: add esp, 0x2004
        return R.ret(0); // 5e5b31: ret 
      case 0x5e5b32:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 5e5b32: lea eax, [esp + 4]
        R.ecx = (0xaebdf8) | 0; // 5e5b36: mov ecx, 0xaebdf8
        R.push((R.eax >>> 0)); // 5e5b3b: push eax
        R.push(0x9); // 5e5b3c: push 9
        R.push(0x0); // 5e5b3e: push 0
        R.call(0x5b18a0, { n: 3, thisEcx: true, calleeClean: true }); // 5e5b40: call 0x5b18a0
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e5b45: movsx eax, ax
        R.esp = (R.add((R.esp >>> 0), 0x2004, 32)) | 0; // 5e5b48: add esp, 0x2004
        return R.ret(0); // 5e5b4e: ret 
      case 0x5e5b4f:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 5e5b4f: lea ecx, [esp + 4]
        R.push((R.ecx >>> 0)); // 5e5b53: push ecx
        R.push(0xa); // 5e5b54: push 0xa
        R.push(0x0); // 5e5b56: push 0
        R.ecx = (0xaebdf8) | 0; // 5e5b58: mov ecx, 0xaebdf8
        R.call(0x5b18a0, { n: 3, thisEcx: true, calleeClean: true }); // 5e5b5d: call 0x5b18a0
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e5b62: movsx eax, ax
        R.esp = (R.add((R.esp >>> 0), 0x2004, 32)) | 0; // 5e5b65: add esp, 0x2004
        return R.ret(0); // 5e5b6b: ret 
      case 0x5e5b6c:
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 5e5b6c: lea edx, [esp + 4]
        R.ecx = (0xaebdfc) | 0; // 5e5b70: mov ecx, 0xaebdfc
        R.push((R.edx >>> 0)); // 5e5b75: push edx
        R.push(0xe); // 5e5b76: push 0xe
        R.push(0x0); // 5e5b78: push 0
        R.call(0x5b18a0, { n: 3, thisEcx: true, calleeClean: true }); // 5e5b7a: call 0x5b18a0
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e5b7f: movsx eax, ax
        R.esp = (R.add((R.esp >>> 0), 0x2004, 32)) | 0; // 5e5b82: add esp, 0x2004
        return R.ret(0); // 5e5b88: ret 
      case 0x5e5b89:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 5e5b89: lea eax, [esp + 4]
        R.ecx = (0xaebdfc) | 0; // 5e5b8d: mov ecx, 0xaebdfc
        R.push((R.eax >>> 0)); // 5e5b92: push eax
        R.push(0x10); // 5e5b93: push 0x10
        R.push(0x0); // 5e5b95: push 0
        R.call(0x5b18a0, { n: 3, thisEcx: true, calleeClean: true }); // 5e5b97: call 0x5b18a0
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e5b9c: movsx eax, ax
        R.esp = (R.add((R.esp >>> 0), 0x2004, 32)) | 0; // 5e5b9f: add esp, 0x2004
        return R.ret(0); // 5e5ba5: ret 
      case 0x5e5ba6:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 5e5ba6: lea ecx, [esp + 4]
        R.push((R.ecx >>> 0)); // 5e5baa: push ecx
        R.push(0x12); // 5e5bab: push 0x12
        R.push(0x0); // 5e5bad: push 0
        R.ecx = (0xaebdfc) | 0; // 5e5baf: mov ecx, 0xaebdfc
        R.call(0x5b18a0, { n: 3, thisEcx: true, calleeClean: true }); // 5e5bb4: call 0x5b18a0
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e5bb9: movsx eax, ax
        R.esp = (R.add((R.esp >>> 0), 0x2004, 32)) | 0; // 5e5bbc: add esp, 0x2004
        return R.ret(0); // 5e5bc2: ret 
      case 0x5e5bc3:
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 5e5bc3: lea edx, [esp + 4]
        R.ecx = (0xaebe00) | 0; // 5e5bc7: mov ecx, 0xaebe00
        R.push((R.edx >>> 0)); // 5e5bcc: push edx
        R.push(0x14); // 5e5bcd: push 0x14
        R.push(0x0); // 5e5bcf: push 0
        R.call(0x5b18a0, { n: 3, thisEcx: true, calleeClean: true }); // 5e5bd1: call 0x5b18a0
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e5bd6: movsx eax, ax
        R.esp = (R.add((R.esp >>> 0), 0x2004, 32)) | 0; // 5e5bd9: add esp, 0x2004
        return R.ret(0); // 5e5bdf: ret 
      case 0x5e5be0:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 5e5be0: lea eax, [esp + 4]
        R.ecx = (0xaebe00) | 0; // 5e5be4: mov ecx, 0xaebe00
        R.push((R.eax >>> 0)); // 5e5be9: push eax
        R.push(0x16); // 5e5bea: push 0x16
        R.push(0x0); // 5e5bec: push 0
        R.call(0x5b18a0, { n: 3, thisEcx: true, calleeClean: true }); // 5e5bee: call 0x5b18a0
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e5bf3: movsx eax, ax
        R.esp = (R.add((R.esp >>> 0), 0x2004, 32)) | 0; // 5e5bf6: add esp, 0x2004
        return R.ret(0); // 5e5bfc: ret 
      case 0x5e5bfd:
        R.ecx = (R.m.u32(((R.esp + 0x2008) | 0) >>> 0)) | 0; // 5e5bfd: mov ecx, dword ptr [esp + 0x2008]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffff, 16); // 5e5c04: cmp cx, -1
        if (!R.zf) { pc = 0x5e5c13; continue; } // 5e5c08: jne 0x5e5c13
        pc = 0x5e5c0a; continue;
      case 0x5e5c0a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e5c0a: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x2004, 32)) | 0; // 5e5c0c: add esp, 0x2004
        return R.ret(0); // 5e5c12: ret 
      case 0x5e5c13:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e5c13: movsx eax, cx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5e5c16: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 5e5c19: shl edx, 8
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e5c1c: add edx, eax
        R.eax = (((R.edx * 4 + 0xae1dac) | 0)) | 0; // 5e5c1e: lea eax, [edx*4 + 0xae1dac]
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 5e5c25: lea edx, [esp + 4]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5e5c29: test edx, edx
        R.m.w32(((R.esp) | 0) >>> 0, (R.eax >>> 0)); // 5e5c2b: mov dword ptr [esp], eax
        if (!R.zf) { pc = 0x5e5c3a; continue; } // 5e5c2f: jne 0x5e5c3a
        pc = 0x5e5c31; continue;
      case 0x5e5c31:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e5c31: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x2004, 32)) | 0; // 5e5c33: add esp, 0x2004
        return R.ret(0); // 5e5c39: ret 
      case 0x5e5c3a:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5e5c3a: mov eax, dword ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 5e5c3e: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5e5c3f: xor ebx, ebx
        R.push((R.edi >>> 0)); // 5e5c41: push edi
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5e5c42: test ax, ax
        R.edi = (0x1) | 0; // 5e5c45: mov edi, 1
        if (R.zf) { pc = 0x5e5c9e; continue; } // 5e5c4a: je 0x5e5c9e
        pc = 0x5e5c4c; continue;
      case 0x5e5c4c:
        R.push((R.ebp >>> 0)); // 5e5c4c: push ebp
        R.push((R.esi >>> 0)); // 5e5c4d: push esi
        R.ebp = (((R.esp + 0x14) | 0)) | 0; // 5e5c4e: lea ebp, [esp + 0x14]
        pc = 0x5e5c52; continue;
      case 0x5e5c52:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7c, 16); // 5e5c52: cmp ax, 0x7c
        if (!R.zf) { pc = 0x5e5c5f; continue; } // 5e5c56: jne 0x5e5c5f
        pc = 0x5e5c58; continue;
      case 0x5e5c58:
        R.eax = (0x20) | 0; // 5e5c58: mov eax, 0x20
        pc = 0x5e5c65; continue; // 5e5c5d: jmp 0x5e5c65
      case 0x5e5c5f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x20, 16); // 5e5c5f: cmp ax, 0x20
        if (R.cf) { pc = 0x5e5c8f; continue; } // 5e5c63: jb 0x5e5c8f
        pc = 0x5e5c65; continue;
      case 0x5e5c65:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e5c65: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 5e5c69: and eax, 0xffff
        R.push((R.edi >>> 0)); // 5e5c6e: push edi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5e5c6f: lea eax, [eax + eax*4]
        R.esi = (R.m.u32(((R.edx + R.eax * 4 + 0x4) | 0) >>> 0)) | 0; // 5e5c72: mov esi, dword ptr [edx + eax*4 + 4]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 5e5c76: lea eax, [esp + 0x18]
        R.push((R.eax >>> 0)); // 5e5c7a: push eax
        R.push((R.ecx >>> 0)); // 5e5c7b: push ecx
        R.call(0x5e5d60, { n: 3, thisEcx: false, calleeClean: false }); // 5e5c7c: call 0x5e5d60
        R.ecx = (R.m.u32(((R.esp + 0x2024) | 0) >>> 0)) | 0; // 5e5c81: mov ecx, dword ptr [esp + 0x2024]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5e5c88: add eax, esi
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5e5c8a: add esp, 0xc
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e5c8d: add ebx, eax
        pc = 0x5e5c8f; continue;
      case 0x5e5c8f:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e5c8f: mov ax, word ptr [ebp + 2]
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 5e5c93: add ebp, 2
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5e5c96: inc edi
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5e5c97: test ax, ax
        if (!R.zf) { pc = 0x5e5c52; continue; } // 5e5c9a: jne 0x5e5c52
        pc = 0x5e5c9c; continue;
      case 0x5e5c9c:
        R.esi = (R.pop()) | 0; // 5e5c9c: pop esi
        R.ebp = (R.pop()) | 0; // 5e5c9d: pop ebp
        pc = 0x5e5c9e; continue;
      case 0x5e5c9e:
        R.eax = ((R.ebx >>> 0)) | 0; // 5e5c9e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 5e5ca0: pop edi
        R.ebx = (R.pop()) | 0; // 5e5ca1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2004, 32)) | 0; // 5e5ca2: add esp, 0x2004
        return R.ret(0); // 5e5ca8: ret 
      default: throw new Error(`f_5e5ad0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
