// 0x84cd10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 945a09=1, 945b00=2, 945bfe=0t, 946fa0=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_84cd10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x84cd10;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x84cd10:
        R.esp = (R.sub((R.esp >>> 0), 0x58, 32)) | 0; // 84cd10: sub esp, 0x58
        R.push((R.ebx >>> 0)); // 84cd13: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 84cd14: mov ebx, ecx
        R.push((R.esi >>> 0)); // 84cd16: push esi
        R.push((R.edi >>> 0)); // 84cd17: push edi
        R.eax = (R.m.u32(((R.ebx + 0x28) | 0) >>> 0)) | 0; // 84cd18: mov eax, dword ptr [ebx + 0x28]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, 0x0); // 84cd1b: mov dword ptr [esp + 0xc], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84cd23: test eax, eax
        if (R.zf) { pc = 0x84ceeb; continue; } // 84cd25: je 0x84ceeb
        pc = 0x84cd2b; continue;
      case 0x84cd2b:
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 84cd2b: mov eax, dword ptr [esp + 0x6c]
        R.push(0x98f928); // 84cd2f: push 0x98f928
        R.push((R.eax >>> 0)); // 84cd34: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 84cd35: call 0x945b00
        R.edi = ((R.eax >>> 0)) | 0; // 84cd3a: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 84cd3c: add esp, 8
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 84cd3f: test edi, edi
        if (R.zf) { pc = 0x84ceeb; continue; } // 84cd41: je 0x84ceeb
        pc = 0x84cd47; continue;
      case 0x84cd47:
        R.push((R.edi >>> 0)); // 84cd47: push edi
        R.push(0x1); // 84cd48: push 1
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 84cd4a: lea ecx, [esp + 0x40]
        R.push(0x2c); // 84cd4e: push 0x2c
        R.push((R.ecx >>> 0)); // 84cd50: push ecx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 84cd51: call 0x945bfe
        R.push(0x4); // 84cd56: push 4
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 84cd58: lea edx, [esp + 0x4c]
        R.push(0xa82808); // 84cd5c: push 0xa82808
        R.push((R.edx >>> 0)); // 84cd61: push edx
        R.call(0x946fa0, { n: 7, thisEcx: false, calleeClean: false }); // 84cd62: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 84cd67: add esp, 0x1c
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84cd6a: test eax, eax
        if (!R.zf) { pc = 0x84cee2; continue; } // 84cd6c: jne 0x84cee2
        pc = 0x84cd72; continue;
      case 0x84cd72:
        R.push(0x4); // 84cd72: push 4
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 84cd74: lea eax, [esp + 0x44]
        R.push(0xa82800); // 84cd78: push 0xa82800
        R.push((R.eax >>> 0)); // 84cd7d: push eax
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 84cd7e: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 84cd83: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84cd86: test eax, eax
        if (!R.zf) { pc = 0x84cee2; continue; } // 84cd88: jne 0x84cee2
        pc = 0x84cd8e; continue;
      case 0x84cd8e:
        R.push(0x3); // 84cd8e: push 3
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 84cd90: lea ecx, [esp + 0x48]
        R.push(0xa827fc); // 84cd94: push 0xa827fc
        R.push((R.ecx >>> 0)); // 84cd99: push ecx
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 84cd9a: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 84cd9f: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84cda2: test eax, eax
        if (!R.zf) { pc = 0x84cee2; continue; } // 84cda4: jne 0x84cee2
        pc = 0x84cdaa; continue;
      case 0x84cdaa:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 84cdaa: xor edx, edx
        R.ecx = ((R.ecx & 0xffff0000) | (((0x1) & 0xffff) << 0)) | 0; // 84cdac: mov cx, 1
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x4e) | 0) >>> 0), 16); // 84cdb0: cmp cx, word ptr [esp + 0x4e]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 84cdb5: mov dword ptr [esp + 0x10], edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 84cdb9: mov dword ptr [esp + 0x14], edx
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 84cdbd: mov ecx, dword ptr [esp + 0x58]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 84cdc1: mov dword ptr [esp + 0x18], edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x4c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 84cdc5: mov ax, word ptr [esp + 0x4c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 84cdca: mov dword ptr [esp + 0x1c], edx
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 84cdce: mov word ptr [esp + 0x10], ax
        R.m.w16(((R.esp + 0x20) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 84cdd3: mov word ptr [esp + 0x20], dx
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 84cdd8: mov eax, dword ptr [esp + 0x50]
        R.edx = (R.sub((R.edx >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 84cddc: sbb edx, edx
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 84cdde: mov word ptr [esp + 0x1c], cx
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 84cde3: neg edx
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 84cde5: inc edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 84cde6: mov dword ptr [esp + 0x14], eax
        R.m.w16(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 84cdea: mov word ptr [esp + 0x12], dx
        R.edx = ((R.ecx >>> 0)) | 0; // 84cdef: mov edx, ecx
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 84cdf1: and edx, 0xffff
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 84cdf7: xor ecx, ecx
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 84cdf9: imul edx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x5a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 84cdfc: mov ax, word ptr [esp + 0x5a]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 84ce01: mov dword ptr [esp + 0x24], ecx
        R.m.w16(((R.esp + 0x1e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 84ce05: mov word ptr [esp + 0x1e], ax
        R.eax = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 84ce0a: mov eax, dword ptr [esp + 0x60]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 84ce0e: mov dword ptr [esp + 0x28], ecx
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.eax >>> 0)); // 84ce12: mov dword ptr [esp + 0x6c], eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 84ce16: mov dword ptr [esp + 0x2c], ecx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 84ce1a: mov dword ptr [esp + 0x2c], eax
        R.eax = (((R.m.u8(((R.esp + 0x68) | 0) >>> 0)) << 24 >> 24)) | 0; // 84ce1e: movsx eax, byte ptr [esp + 0x68]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 84ce23: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 84ce27: mov dword ptr [esp + 0x30], ecx
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 84ce2b: lea edx, [esp + 0x10]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 84ce2f: mov dword ptr [esp + 0x34], ecx
        R.esi = (((R.ebx + R.eax * 4) | 0)) | 0; // 84ce33: lea esi, [ebx + eax*4]
        R.eax = (R.m.u32(((R.ebx + 0x28) | 0) >>> 0)) | 0; // 84ce36: mov eax, dword ptr [ebx + 0x28]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 84ce39: mov dword ptr [esp + 0x34], edx
        R.push(0x0); // 84ce3d: push 0
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 84ce3f: lea edx, [esp + 0x28]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x14); // 84ce43: mov dword ptr [esp + 0x28], 0x14
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0xe2); // 84ce4b: mov dword ptr [esp + 0x2c], 0xe2
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 84ce53: mov ecx, dword ptr [eax]
        R.push((R.esi >>> 0)); // 84ce55: push esi
        R.push((R.edx >>> 0)); // 84ce56: push edx
        R.push((R.eax >>> 0)); // 84ce57: push eax
        R.callInd(R.m.u32(((R.ecx + 0xc) | 0) >>> 0)); // 84ce58: call dword ptr [ecx + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84ce5b: test eax, eax
        if (!R.zf) { pc = 0x84cedc; continue; } // 84ce5d: jne 0x84cedc
        pc = 0x84ce5f; continue;
      case 0x84ce5f:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 84ce5f: mov eax, dword ptr [esi]
        R.push(0x0); // 84ce61: push 0
        R.push(0x0); // 84ce63: push 0
        R.edx = (((R.esp + 0x74) | 0)) | 0; // 84ce65: lea edx, [esp + 0x74]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 84ce69: mov ecx, dword ptr [eax]
        R.push(0x0); // 84ce6b: push 0
        R.push((R.edx >>> 0)); // 84ce6d: push edx
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 84ce6e: lea edx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 84ce72: push edx
        R.edx = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 84ce73: mov edx, dword ptr [esp + 0x80]
        R.push((R.edx >>> 0)); // 84ce7a: push edx
        R.push(0x0); // 84ce7b: push 0
        R.push((R.eax >>> 0)); // 84ce7d: push eax
        R.callInd(R.m.u32(((R.ecx + 0x2c) | 0) >>> 0)); // 84ce7e: call dword ptr [ecx + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84ce81: test eax, eax
        if (!R.zf) { pc = 0x84cedc; continue; } // 84ce83: jne 0x84cedc
        pc = 0x84ce85; continue;
      case 0x84ce85:
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 84ce85: mov eax, dword ptr [esp + 0x6c]
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 84ce89: mov ecx, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 84ce8d: push edi
        R.push((R.eax >>> 0)); // 84ce8e: push eax
        R.push(0x1); // 84ce8f: push 1
        R.push((R.ecx >>> 0)); // 84ce91: push ecx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 84ce92: call 0x945bfe
        R.push((R.edi >>> 0)); // 84ce97: push edi
        R.call(0x945a09, { n: 5, thisEcx: false, calleeClean: false }); // 84ce98: call 0x945a09
        R.ecx = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 84ce9d: mov ecx, dword ptr [esp + 0x80]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 84cea4: mov eax, dword ptr [esi]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 84cea6: add esp, 0x14
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 84cea9: mov edx, dword ptr [eax]
        R.push(0x0); // 84ceab: push 0
        R.push(0x0); // 84cead: push 0
        R.push((R.ecx >>> 0)); // 84ceaf: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 84ceb0: mov ecx, dword ptr [esp + 0x18]
        R.push((R.ecx >>> 0)); // 84ceb4: push ecx
        R.push((R.eax >>> 0)); // 84ceb5: push eax
        R.callInd(R.m.u32(((R.edx + 0x4c) | 0) >>> 0)); // 84ceb6: call dword ptr [edx + 0x4c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84ceb9: test eax, eax
        if (R.zf) { pc = 0x84cece; continue; } // 84cebb: je 0x84cece
        pc = 0x84cebd; continue;
      case 0x84cebd:
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 84cebd: mov dword ptr [esi], 0
        R.edi = (R.pop()) | 0; // 84cec3: pop edi
        R.esi = (R.pop()) | 0; // 84cec4: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 84cec5: xor eax, eax
        R.ebx = (R.pop()) | 0; // 84cec7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x58, 32)) | 0; // 84cec8: add esp, 0x58
        return R.ret(2); // 84cecb: ret 8
      case 0x84cece:
        R.edi = (R.pop()) | 0; // 84cece: pop edi
        R.esi = (R.pop()) | 0; // 84cecf: pop esi
        R.eax = (0x1) | 0; // 84ced0: mov eax, 1
        R.ebx = (R.pop()) | 0; // 84ced5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x58, 32)) | 0; // 84ced6: add esp, 0x58
        return R.ret(2); // 84ced9: ret 8
      case 0x84cedc:
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 84cedc: mov dword ptr [esi], 0
        pc = 0x84cee2; continue;
      case 0x84cee2:
        R.push((R.edi >>> 0)); // 84cee2: push edi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 84cee3: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 84cee8: add esp, 4
        pc = 0x84ceeb; continue;
      case 0x84ceeb:
        R.edi = (R.pop()) | 0; // 84ceeb: pop edi
        R.esi = (R.pop()) | 0; // 84ceec: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 84ceed: xor eax, eax
        R.ebx = (R.pop()) | 0; // 84ceef: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x58, 32)) | 0; // 84cef0: add esp, 0x58
        return R.ret(2); // 84cef3: ret 8
      default: throw new Error(`f_84cd10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
