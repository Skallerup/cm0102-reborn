// 0x448e30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 452710=2tc, 4528d0=2tc, 453120=4, 53b900=1, 77bbe0=2tc, 7861e0=2c, 7863f0=2tc, 7875e0=1c, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_448e30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x448e30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x448e30:
        R.eax = (0) | 0; // 448e30: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 448e36: push -1
        R.push(0x9554bb); // 448e38: push 0x9554bb
        R.push((R.eax >>> 0)); // 448e3d: push eax
        /* fs */ // 448e3e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe8, 32)) | 0; // 448e45: sub esp, 0xe8
        R.push((R.ebx >>> 0)); // 448e4b: push ebx
        R.push((R.edi >>> 0)); // 448e4c: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 448e4d: mov edi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 448e4f: xor ebx, ebx
        R.sub(R.m.u32(((R.edi + 0x24) | 0) >>> 0), (R.ebx >>> 0), 32); // 448e51: cmp dword ptr [edi + 0x24], ebx
        if (R.zf) { pc = 0x448f7a; continue; } // 448e54: je 0x448f7a
        pc = 0x448e5a; continue;
      case 0x448e5a:
        R.eax = (R.m.u32(((R.edi + 0x2c) | 0) >>> 0)) | 0; // 448e5a: mov eax, dword ptr [edi + 0x2c]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 448e5d: mov dword ptr [esp + 8], ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 448e61: cmp eax, ebx
        if (R.cLE) { pc = 0x448f5f; continue; } // 448e63: jle 0x448f5f
        pc = 0x448e69; continue;
      case 0x448e69:
        R.push((R.ebp >>> 0)); // 448e69: push ebp
        R.push((R.esi >>> 0)); // 448e6a: push esi
        pc = 0x448e6b; continue;
      case 0x448e6b:
        R.eax = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 448e6b: mov eax, dword ptr [edi + 0x24]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 448e6e: add eax, ebx
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 448e70: mov esi, dword ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 448e72: mov cl, byte ptr [eax + 4]
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 448e75: mov eax, dword ptr [0xae23b4]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 448e7a: mov byte ptr [esp + 0x14], cl
        R.edx = (((R.esi + R.esi * 8) | 0)) | 0; // 448e7e: lea edx, [esi + esi*8]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 448e81: mov ecx, dword ptr [0xb7431c]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 448e87: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 448e8a: add edx, esi
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 448e8c: add eax, esi
        R.ebp = (((R.eax + R.edx * 4) | 0)) | 0; // 448e8e: lea ebp, [eax + edx*4]
        R.push((R.ebp >>> 0)); // 448e91: push ebp
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 448e92: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 448e97: test eax, eax
        if (!R.zf) { pc = 0x448eac; continue; } // 448e99: jne 0x448eac
        pc = 0x448e9b; continue;
      case 0x448e9b:
        R.push((R.ebp >>> 0)); // 448e9b: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 448e9c: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 448ea1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 448ea4: test eax, eax
        if (R.zf) { pc = 0x448f44; continue; } // 448ea6: je 0x448f44
        pc = 0x448eac; continue;
      case 0x448eac:
        R.push(0x0); // 448eac: push 0
        R.push(0x3e8); // 448eae: push 0x3e8
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 448eb3: lea ecx, [esp + 0x20]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 448eb7: call 0x77bbe0
        R.ecx = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 448ebc: mov ecx, dword ptr [edi + 0x24]
        R.m.w32(((R.esp + 0x100) | 0) >>> 0, 0x0); // 448ebf: mov dword ptr [esp + 0x100], 0
        R.sub(R.m.u8(((R.ebx + R.ecx + 0x5) | 0) >>> 0), 0x2, 8); // 448eca: cmp byte ptr [ebx + ecx + 5], 2
        if (!R.zf) { pc = 0x448ee7; continue; } // 448ecf: jne 0x448ee7
        pc = 0x448ed1; continue;
      case 0x448ed1:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 448ed1: mov eax, dword ptr [esp + 0x14]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 448ed5: lea edx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 448ed9: push edx
        R.push((R.eax >>> 0)); // 448eda: push eax
        R.push(0x0); // 448edb: push 0
        R.push((R.ebp >>> 0)); // 448edd: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 448ede: mov ecx, edi
        R.call(0x4528d0, { n: 2, thisEcx: true, calleeClean: true }); // 448ee0: call 0x4528d0
        pc = 0x448efb; continue; // 448ee5: jmp 0x448efb
      case 0x448ee7:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 448ee7: mov edx, dword ptr [esp + 0x14]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 448eeb: lea ecx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 448eef: push ecx
        R.push((R.edx >>> 0)); // 448ef0: push edx
        R.push(0x0); // 448ef1: push 0
        R.push((R.ebp >>> 0)); // 448ef3: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 448ef4: mov ecx, edi
        R.call(0x452710, { n: 2, thisEcx: true, calleeClean: true }); // 448ef6: call 0x452710
        pc = 0x448efb; continue;
      case 0x448efb:
        R.push((R.eax >>> 0)); // 448efb: push eax
        R.push((R.esi >>> 0)); // 448efc: push esi
        R.call(0x453120, { n: 4, thisEcx: false, calleeClean: false }); // 448efd: call 0x453120
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 448f02: add esp, 0x10
        R.push((R.ebp >>> 0)); // 448f05: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 448f06: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 448f0b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 448f0e: test eax, eax
        if (R.zf) { pc = 0x448f28; continue; } // 448f10: je 0x448f28
        pc = 0x448f12; continue;
      case 0x448f12:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 448f12: mov eax, dword ptr [ebp + 0x53]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 448f15: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 448f19: push eax
        R.push((R.ecx >>> 0)); // 448f1a: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 448f1b: mov ecx, dword ptr [0xb7431c]
        R.call(0x7863f0, { n: 2, thisEcx: true, calleeClean: true }); // 448f21: call 0x7863f0
        pc = 0x448f39; continue; // 448f26: jmp 0x448f39
      case 0x448f28:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 448f28: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 448f2e: lea edx, [esp + 0x18]
        R.push((R.ebp >>> 0)); // 448f32: push ebp
        R.push((R.edx >>> 0)); // 448f33: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 448f34: call 0x7861e0
        pc = 0x448f39; continue;
      case 0x448f39:
        R.m.w32(((R.esp + 0x100) | 0) >>> 0, 0xffffffff); // 448f39: mov dword ptr [esp + 0x100], 0xffffffff
        pc = 0x448f44; continue;
      case 0x448f44:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 448f44: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.edi + 0x2c) | 0) >>> 0)) | 0; // 448f48: mov ecx, dword ptr [edi + 0x2c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 448f4b: inc eax
        R.ebx = (R.add((R.ebx >>> 0), 0x6, 32)) | 0; // 448f4c: add ebx, 6
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 448f4f: cmp eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 448f51: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x448e6b; continue; } // 448f55: jl 0x448e6b
        pc = 0x448f5b; continue;
      case 0x448f5b:
        R.esi = (R.pop()) | 0; // 448f5b: pop esi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 448f5c: xor ebx, ebx
        R.ebp = (R.pop()) | 0; // 448f5e: pop ebp
        pc = 0x448f5f; continue;
      case 0x448f5f:
        R.sub(R.m.u32(((R.edi + 0x28) | 0) >>> 0), 0x64, 32); // 448f5f: cmp dword ptr [edi + 0x28], 0x64
        if (R.cL) { pc = 0x448f77; continue; } // 448f63: jl 0x448f77
        pc = 0x448f65; continue;
      case 0x448f65:
        R.eax = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 448f65: mov eax, dword ptr [edi + 0x24]
        R.push((R.eax >>> 0)); // 448f68: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 448f69: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 448f6e: add esp, 4
        R.m.w32(((R.edi + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 448f71: mov dword ptr [edi + 0x24], ebx
        R.m.w32(((R.edi + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 448f74: mov dword ptr [edi + 0x28], ebx
        pc = 0x448f77; continue;
      case 0x448f77:
        R.m.w32(((R.edi + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 448f77: mov dword ptr [edi + 0x2c], ebx
        pc = 0x448f7a; continue;
      case 0x448f7a:
        R.ecx = (R.m.u32(((R.esp + 0xf0) | 0) >>> 0)) | 0; // 448f7a: mov ecx, dword ptr [esp + 0xf0]
        R.edi = (R.pop()) | 0; // 448f81: pop edi
        R.eax = (0x1) | 0; // 448f82: mov eax, 1
        R.ebx = (R.pop()) | 0; // 448f87: pop ebx
        /* fs */ // 448f88: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xf4, 32)) | 0; // 448f8f: add esp, 0xf4
        return R.ret(0); // 448f95: ret 
      default: throw new Error(`f_448e30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
