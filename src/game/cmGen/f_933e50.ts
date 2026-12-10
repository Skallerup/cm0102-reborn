// 0x933e50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_933e50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x933e50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x933e50:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 933e50: mov edx, dword ptr [esp + 4]
        R.sub(R.m.u16(((R.esp + 0xc) | 0) >>> 0), 0x0, 16); // 933e54: cmp word ptr [esp + 0xc], 0
        R.push((R.ebx >>> 0)); // 933e5a: push ebx
        R.push((R.ebp >>> 0)); // 933e5b: push ebp
        R.push((R.esi >>> 0)); // 933e5c: push esi
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edx + 0x29c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 933e5d: mov si, word ptr [edx + 0x29c]
        R.push((R.edi >>> 0)); // 933e64: push edi
        if (R.zf) { pc = 0x933e7c; continue; } // 933e65: je 0x933e7c
        pc = 0x933e67; continue;
      case 0x933e67:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 933e67: mov eax, dword ptr [esp + 0x18]
        R.ebp = (R.m.u32(((R.edx + 0x29e) | 0) >>> 0)) | 0; // 933e6b: mov ebp, dword ptr [edx + 0x29e]
        R.ebx = (R.m.u32(((R.edx + 0x12) | 0) >>> 0)) | 0; // 933e71: mov ebx, dword ptr [edx + 0x12]
        R.ecx = (R.m.u32(((R.eax + 0x18) | 0) >>> 0)) | 0; // 933e74: mov ecx, dword ptr [eax + 0x18]
        R.ebp = (R.shl((R.ebp >>> 0), 0x6, 32)) | 0; // 933e77: shl ebp, 6
        pc = 0x933e8f; continue; // 933e7a: jmp 0x933e8f
      case 0x933e7c:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 933e7c: mov eax, dword ptr [esp + 0x18]
        R.ebp = (R.m.u32(((R.edx + 0x2a2) | 0) >>> 0)) | 0; // 933e80: mov ebp, dword ptr [edx + 0x2a2]
        R.ebx = (R.m.u32(((R.edx + 0x16) | 0) >>> 0)) | 0; // 933e86: mov ebx, dword ptr [edx + 0x16]
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 933e89: mov ecx, dword ptr [eax + 0x1c]
        R.ebp = (R.shl((R.ebp >>> 0), 0x6, 32)) | 0; // 933e8c: shl ebp, 6
        pc = 0x933e8f; continue;
      case 0x933e8f:
        R.eax = (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) << 16 >> 16)) | 0; // 933e8f: movsx eax, word ptr [esp + 0x2c]
        R.edx = (R.m.u32(((R.edx + 0x426) | 0) >>> 0)) | 0; // 933e94: mov edx, dword ptr [edx + 0x426]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 933e9a: mov dword ptr [esp + 0x1c], ecx
        R.ecx = (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 933e9e: movsx ecx, word ptr [esp + 0x28]
        R.eax = (((R.m.u16(((R.ebx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 933ea3: movsx eax, word ptr [ebx + eax*2]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 933ea7: mov dword ptr [esp + 0x28], edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 933eab: mov dword ptr [esp + 0x18], eax
        R.edx = (((R.m.u16(((R.ebx + R.ecx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 933eaf: movsx edx, word ptr [ebx + ecx*2]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 933eb3: sub eax, edx
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 933eb5: imul eax, ebp
        R.esi = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 933eb8: movsx esi, si
        R.edi = ((R.esi >>> 0)) | 0; // 933ebb: mov edi, esi
        R.edi = (R.sar((R.edi >>> 0), 0x1, 32)) | 0; // 933ebd: sar edi, 1
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 933ebf: add eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 933ec1: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 933ec2: idiv esi
        { const p = BigInt(((R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 933ec4: imul eax, dword ptr [esp + 0x28]
        R.eax = (R.add((R.eax >>> 0), 0x20, 32)) | 0; // 933ec9: add eax, 0x20
        R.eax = (R.sar((R.eax >>> 0), 0x6, 32)) | 0; // 933ecc: sar eax, 6
        R.edx = R.eax < 0 ? -1 : 0; // 933ecf: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3f, 32)) | 0; // 933ed0: and edx, 0x3f
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 933ed3: add eax, edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 933ed5: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.sar((R.eax >>> 0), 0x6, 32)) | 0; // 933ed9: sar eax, 6
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 933edc: mov ecx, dword ptr [edx + ecx*4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 933edf: add ecx, eax
        R.eax = (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) << 16 >> 16)) | 0; // 933ee1: movsx eax, word ptr [esp + 0x24]
        R.edx = (((R.m.u16(((R.ebx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 933ee6: movsx edx, word ptr [ebx + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 933eea: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 933eee: sub eax, edx
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 933ef0: imul eax, ebp
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 933ef3: add eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 933ef5: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 933ef6: idiv esi
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 933ef8: mov edx, dword ptr [esp + 0x14]
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 933efc: mov esi, dword ptr [esp + 0x1c]
        { const p = BigInt(((R.m.u32(((R.edx + 0x426) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 933f00: imul eax, dword ptr [edx + 0x426]
        R.eax = (R.add((R.eax >>> 0), 0x20, 32)) | 0; // 933f07: add eax, 0x20
        R.eax = (R.sar((R.eax >>> 0), 0x6, 32)) | 0; // 933f0a: sar eax, 6
        R.edx = R.eax < 0 ? -1 : 0; // 933f0d: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3f, 32)) | 0; // 933f0e: and edx, 0x3f
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 933f11: add eax, edx
        R.edx = (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) << 16 >> 16)) | 0; // 933f13: movsx edx, word ptr [esp + 0x24]
        R.eax = (R.sar((R.eax >>> 0), 0x6, 32)) | 0; // 933f18: sar eax, 6
        R.ebx = (R.m.u32(((R.esi + R.edx * 4) | 0) >>> 0)) | 0; // 933f1b: mov ebx, dword ptr [esi + edx*4]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 933f1e: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 933f22: add eax, ebx
        R.edi = (R.m.u32(((R.edx + 0x42a) | 0) >>> 0)) | 0; // 933f24: mov edi, dword ptr [edx + 0x42a]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 933f2a: test edi, edi
        if (!R.zf) { pc = 0x933f44; continue; } // 933f2c: jne 0x933f44
        pc = 0x933f2e; continue;
      case 0x933f2e:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 933f2e: cmp eax, ecx
        if (R.cL) { pc = 0x933f3b; continue; } // 933f30: jl 0x933f3b
        pc = 0x933f32; continue;
      case 0x933f32:
        R.eax = (R.sub((R.eax >>> 0), 0x40, 32)) | 0; // 933f32: sub eax, 0x40
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 933f35: cmp eax, ecx
        if (!R.cL) { pc = 0x933f44; continue; } // 933f37: jge 0x933f44
        pc = 0x933f39; continue;
      case 0x933f39:
        pc = 0x933f42; continue; // 933f39: jmp 0x933f42
      case 0x933f3b:
        R.eax = (R.add((R.eax >>> 0), 0x40, 32)) | 0; // 933f3b: add eax, 0x40
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 933f3e: cmp eax, ecx
        if (R.cLE) { pc = 0x933f44; continue; } // 933f40: jle 0x933f44
        pc = 0x933f42; continue;
      case 0x933f42:
        R.eax = ((R.ecx >>> 0)) | 0; // 933f42: mov eax, ecx
        pc = 0x933f44; continue;
      case 0x933f44:
        R.sub(R.m.u32(((R.edx + 0x2a6) | 0) >>> 0), 0x2, 32); // 933f44: cmp dword ptr [edx + 0x2a6], 2
        if (!R.zf) { pc = 0x933f62; continue; } // 933f4b: jne 0x933f62
        pc = 0x933f4d; continue;
      case 0x933f4d:
        R.eax = (((R.eax + R.ecx + 0x1) | 0)) | 0; // 933f4d: lea eax, [eax + ecx + 1]
        R.edx = R.eax < 0 ? -1 : 0; // 933f51: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 933f52: sub eax, edx
        R.ecx = ((R.eax >>> 0)) | 0; // 933f54: mov ecx, eax
        R.eax = (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) << 16 >> 16)) | 0; // 933f56: movsx eax, word ptr [esp + 0x2c]
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 933f5b: sar ecx, 1
        R.m.w32(((R.esi + R.eax * 4) | 0) >>> 0, (R.ecx >>> 0)); // 933f5d: mov dword ptr [esi + eax*4], ecx
        pc = 0x933f7c; continue; // 933f60: jmp 0x933f7c
      case 0x933f62:
        R.ecx = (((R.eax + R.ecx * 2 + 0x1) | 0)) | 0; // 933f62: lea ecx, [eax + ecx*2 + 1]
        R.eax = (0x55555556) | 0; // 933f66: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 933f6b: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 933f6d: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 933f6f: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 933f72: add edx, eax
        R.eax = (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) << 16 >> 16)) | 0; // 933f74: movsx eax, word ptr [esp + 0x2c]
        R.m.w32(((R.esi + R.eax * 4) | 0) >>> 0, (R.edx >>> 0)); // 933f79: mov dword ptr [esi + eax*4], edx
        pc = 0x933f7c; continue;
      case 0x933f7c:
        R.eax = (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) << 16 >> 16)) | 0; // 933f7c: movsx eax, word ptr [esp + 0x2c]
        R.edi = (R.pop()) | 0; // 933f81: pop edi
        R.ecx = (R.m.u32(((R.esi + R.eax * 4) | 0) >>> 0)) | 0; // 933f82: mov ecx, dword ptr [esi + eax*4]
        R.ecx = (R.add((R.ecx >>> 0), 0x20, 32)) | 0; // 933f85: add ecx, 0x20
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffffffc0, 32)) | 0; // 933f88: and ecx, 0xffffffc0
        R.m.w32(((R.esi + R.eax * 4) | 0) >>> 0, (R.ecx >>> 0)); // 933f8b: mov dword ptr [esi + eax*4], ecx
        R.esi = (R.pop()) | 0; // 933f8e: pop esi
        R.ebp = (R.pop()) | 0; // 933f8f: pop ebp
        R.ebx = (R.pop()) | 0; // 933f90: pop ebx
        return R.ret(0); // 933f91: ret 
      default: throw new Error(`f_933e50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
