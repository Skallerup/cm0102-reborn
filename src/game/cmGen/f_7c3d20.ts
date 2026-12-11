// 0x7c3d20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 7c3e40=2tc, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7c3d20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7c3d20;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7c3d20:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7c3d20: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 7c3d24: sub esp, 0x204
        R.push((R.esi >>> 0)); // 7c3d2a: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7c3d2b: xor esi, esi
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 7c3d2d: cmp eax, esi
        if (!R.zf) { pc = 0x7c3d61; continue; } // 7c3d2f: jne 0x7c3d61
        pc = 0x7c3d31; continue;
      case 0x7c3d31:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 7c3d31: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 7c3d35: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 7c3d3c: push eax
        R.push((R.ecx >>> 0)); // 7c3d3d: push ecx
        R.push((R.esi >>> 0)); // 7c3d3e: push esi
        R.push((R.esi >>> 0)); // 7c3d3f: push esi
        R.push(0xa78310); // 7c3d40: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c3d45: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c3d4a: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 7c3d4d: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 7c3d51: lea eax, [esp + 0x108]
        R.push(0xb4b); // 7c3d58: push 0xb4b
        R.push((R.edx >>> 0)); // 7c3d5d: push edx
        R.push((R.eax >>> 0)); // 7c3d5e: push eax
        pc = 0x7c3dad; continue; // 7c3d5f: jmp 0x7c3dad
      case 0x7c3d61:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7c3d61: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7c3d63: mov edx, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7c3d69: cmp ecx, edx
        if (R.cL) { pc = 0x7c3d7a; continue; } // 7c3d6b: jl 0x7c3d7a
        pc = 0x7c3d6d; continue;
      case 0x7c3d6d:
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 7c3d6d: xor ax, ax
        R.esi = (R.pop()) | 0; // 7c3d70: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7c3d71: add esp, 0x204
        return R.ret(1); // 7c3d77: ret 4
      case 0x7c3d7a:
        R.sub(R.m.u32(((R.eax + 0x61) | 0) >>> 0), (R.esi >>> 0), 32); // 7c3d7a: cmp dword ptr [eax + 0x61], esi
        if (!R.zf) { pc = 0x7c3de8; continue; } // 7c3d7d: jne 0x7c3de8
        pc = 0x7c3d7f; continue;
      case 0x7c3d7f:
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 7c3d7f: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 7c3d86: lea eax, [esp + 8]
        R.push((R.edx >>> 0)); // 7c3d8a: push edx
        R.push((R.eax >>> 0)); // 7c3d8b: push eax
        R.push((R.esi >>> 0)); // 7c3d8c: push esi
        R.push((R.esi >>> 0)); // 7c3d8d: push esi
        R.push(0xa78310); // 7c3d8e: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c3d93: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c3d98: add esp, 0x14
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 7c3d9b: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 7c3da2: lea edx, [esp + 8]
        R.push(0xb5d); // 7c3da6: push 0xb5d
        R.push((R.ecx >>> 0)); // 7c3dab: push ecx
        R.push((R.edx >>> 0)); // 7c3dac: push edx
        pc = 0x7c3dad; continue;
      case 0x7c3dad:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c3dad: call 0x90d130
        R.push((R.eax >>> 0)); // 7c3db2: push eax
        R.push(0x9870e8); // 7c3db3: push 0x9870e8
        R.push(0xae24d0); // 7c3db8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c3dbd: call 0x944c9f
        R.push((R.esi >>> 0)); // 7c3dc2: push esi
        R.push(0xae24d0); // 7c3dc3: push 0xae24d0
        R.push(0x9870e0); // 7c3dc8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c3dcd: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c3dd2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 7c3dd5: mov dword ptr [0xb67a34], esi
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 7c3ddb: xor ax, ax
        R.esi = (R.pop()) | 0; // 7c3dde: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7c3ddf: add esp, 0x204
        return R.ret(1); // 7c3de5: ret 4
      case 0x7c3de8:
        R.push((R.ebx >>> 0)); // 7c3de8: push ebx
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 7c3de9: lea ecx, [esp + 8]
        R.push((R.edi >>> 0)); // 7c3ded: push edi
        R.push((R.ecx >>> 0)); // 7c3dee: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 7c3def: mov ecx, dword ptr [0xb74350]
        R.push((R.eax >>> 0)); // 7c3df5: push eax
        R.call(0x7c3e40, { n: 2, thisEcx: true, calleeClean: true }); // 7c3df6: call 0x7c3e40
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c3dfb: xor edx, edx
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 7c3dfd: cmp eax, esi
        if (R.zf) { pc = 0x7c3e20; continue; } // 7c3dff: je 0x7c3e20
        pc = 0x7c3e01; continue;
      case 0x7c3e01:
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7c3e01: mov edi, dword ptr [esp + 0xc]
        R.ecx = (((R.eax + 0xdf) | 0)) | 0; // 7c3e05: lea ecx, [eax + 0xdf]
        pc = 0x7c3e0b; continue;
      case 0x7c3e0b:
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 7c3e0b: cmp edx, edi
        if (!R.cL) { pc = 0x7c3e20; continue; } // 7c3e0d: jge 0x7c3e20
        pc = 0x7c3e0f; continue;
      case 0x7c3e0f:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c3e0f: movzx bx, byte ptr [ecx]
        R.esi = (R.add((R.esi >>> 0), (R.ebx >>> 0), 32)) | 0; // 7c3e13: add esi, ebx
        R.edx = (R.add((R.edx >>> 0), 0x6, 32)) | 0; // 7c3e15: add edx, 6
        R.ecx = (R.add((R.ecx >>> 0), 0x102, 32)) | 0; // 7c3e18: add ecx, 0x102
        pc = 0x7c3e0b; continue; // 7c3e1e: jmp 0x7c3e0b
      case 0x7c3e20:
        R.push((R.eax >>> 0)); // 7c3e20: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7c3e21: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c3e26: add esp, 4
        R.eax = ((R.eax & 0xffff0000) | (((((R.esi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 7c3e29: mov ax, si
        R.edi = (R.pop()) | 0; // 7c3e2c: pop edi
        R.ebx = (R.pop()) | 0; // 7c3e2d: pop ebx
        R.esi = (R.pop()) | 0; // 7c3e2e: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7c3e2f: add esp, 0x204
        return R.ret(1); // 7c3e35: ret 4
      default: throw new Error(`f_7c3d20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
