// 0x935f90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_935f90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x935f90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x935f90:
        R.push((R.ebx >>> 0)); // 935f90: push ebx
        R.ebx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 935f91: mov ebx, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 935f95: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 935f96: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 935f9a: push edi
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 935f9b: mov edi, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 935f9f: mov ecx, dword ptr [esi + 0x12]
        R.edx = (R.m.u32(((R.esi + 0x16) | 0) >>> 0)) | 0; // 935fa2: mov edx, dword ptr [esi + 0x16]
        R.eax = (((R.m.u16(((R.ecx + R.edi * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935fa5: movsx eax, word ptr [ecx + edi*2]
        R.ecx = (((R.m.u16(((R.ecx + R.ebx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935fa9: movsx ecx, word ptr [ecx + ebx*2]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 935fad: sub eax, ecx
        R.ecx = (((R.m.u16(((R.edx + R.edi * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935faf: movsx ecx, word ptr [edx + edi*2]
        R.edx = (((R.m.u16(((R.edx + R.ebx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935fb3: movsx edx, word ptr [edx + ebx*2]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 935fb7: sub ecx, edx
        R.ebx = ((R.eax >>> 0)) | 0; // 935fb9: mov ebx, eax
        { const p = BigInt(((R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0)) * BigInt((((R.ebx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebx = (Number(BigInt.asIntN(32, p))) | 0; } // 935fbb: imul ebx, dword ptr [esp + 0x20]
        R.edx = ((R.ecx >>> 0)) | 0; // 935fc0: mov edx, ecx
        { const p = BigInt(((R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 935fc2: imul edx, dword ptr [esp + 0x1c]
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 935fc7: sub ebx, edx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 935fc9: test ebx, ebx
        if (R.cLE) { pc = 0x936053; continue; } // 935fcb: jle 0x936053
        pc = 0x935fd1; continue;
      case 0x935fd1:
        R.edx = (R.m.u32(((R.esi + 0x40) | 0) >>> 0)) | 0; // 935fd1: mov edx, dword ptr [esi + 0x40]
        R.ebx = (R.m.u32(((R.esi + 0x44) | 0) >>> 0)) | 0; // 935fd4: mov ebx, dword ptr [esi + 0x44]
        R.push((R.ebp >>> 0)); // 935fd7: push ebp
        R.edx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 935fd8: mov edx, dword ptr [edx + edi*4]
        R.ebx = (R.m.u32(((R.ebx + R.edi * 4) | 0) >>> 0)) | 0; // 935fdb: mov ebx, dword ptr [ebx + edi*4]
        R.ebp = ((R.edx >>> 0)) | 0; // 935fde: mov ebp, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 935fe0: mov dword ptr [esp + 0x18], ebx
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.ebp >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebp = (Number(BigInt.asIntN(32, p))) | 0; } // 935fe4: imul ebp, ecx
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ebx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebx = (Number(BigInt.asIntN(32, p))) | 0; } // 935fe7: imul ebx, eax
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 935fea: sub ebx, ebp
        R.ebp = (R.pop()) | 0; // 935fec: pop ebp
        if (!R.sf) { pc = 0x936016; continue; } // 935fed: jns 0x936016
        pc = 0x935fef; continue;
      case 0x935fef:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 935fef: mov ebx, dword ptr [esp + 0x14]
        { const p = BigInt(((R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 935ff3: imul edx, dword ptr [esp + 0x1c]
        { const p = BigInt(((R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0)) * BigInt((((R.ebx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebx = (Number(BigInt.asIntN(32, p))) | 0; } // 935ff8: imul ebx, dword ptr [esp + 0x20]
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 935ffd: add edx, ebx
        R.edx = (R.logic((R.edx >>> 0) & 0xffffc000, 32)) | 0; // 935fff: and edx, 0xffffc000
        R.sub((R.edx >>> 0), 0xf07b0000, 32); // 936005: cmp edx, 0xf07b0000
        if (!R.cLE) { pc = 0x936016; continue; } // 93600b: jg 0x936016
        pc = 0x93600d; continue;
      case 0x93600d:
        R.edi = (R.pop()) | 0; // 93600d: pop edi
        R.esi = (R.pop()) | 0; // 93600e: pop esi
        R.eax = (0x1) | 0; // 93600f: mov eax, 1
        R.ebx = (R.pop()) | 0; // 936014: pop ebx
        return R.ret(0); // 936015: ret 
      case 0x936016:
        R.edx = (R.m.u32(((R.esi + 0x48) | 0) >>> 0)) | 0; // 936016: mov edx, dword ptr [esi + 0x48]
        R.esi = (R.m.u32(((R.esi + 0x4c) | 0) >>> 0)) | 0; // 936019: mov esi, dword ptr [esi + 0x4c]
        R.edx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 93601c: mov edx, dword ptr [edx + edi*4]
        R.edi = (R.m.u32(((R.esi + R.edi * 4) | 0) >>> 0)) | 0; // 93601f: mov edi, dword ptr [esi + edi*4]
        R.esi = ((R.edx >>> 0)) | 0; // 936022: mov esi, edx
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 936024: imul esi, ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 936027: mov ecx, edi
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 936029: imul ecx, eax
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 93602c: sub ecx, esi
        if (!R.sf) { pc = 0x936053; continue; } // 93602e: jns 0x936053
        pc = 0x936030; continue;
      case 0x936030:
        { const p = BigInt(((R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 936030: imul edx, dword ptr [esp + 0x1c]
        { const p = BigInt(((R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0)) * BigInt((((R.edi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 936035: imul edi, dword ptr [esp + 0x20]
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 93603a: add edx, edi
        R.edx = (R.logic((R.edx >>> 0) & 0xffffc000, 32)) | 0; // 93603c: and edx, 0xffffc000
        R.sub((R.edx >>> 0), 0xf07b0000, 32); // 936042: cmp edx, 0xf07b0000
        if (!R.cLE) { pc = 0x936053; continue; } // 936048: jg 0x936053
        pc = 0x93604a; continue;
      case 0x93604a:
        R.edi = (R.pop()) | 0; // 93604a: pop edi
        R.esi = (R.pop()) | 0; // 93604b: pop esi
        R.eax = (0x1) | 0; // 93604c: mov eax, 1
        R.ebx = (R.pop()) | 0; // 936051: pop ebx
        return R.ret(0); // 936052: ret 
      case 0x936053:
        R.edi = (R.pop()) | 0; // 936053: pop edi
        R.esi = (R.pop()) | 0; // 936054: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 936055: xor eax, eax
        R.ebx = (R.pop()) | 0; // 936057: pop ebx
        return R.ret(0); // 936058: ret 
      default: throw new Error(`f_935f90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
