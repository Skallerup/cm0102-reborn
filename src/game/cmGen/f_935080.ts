// 0x935080 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_935080(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x935080;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x935080:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 935080: mov ecx, dword ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 935084: push ebx
        R.push((R.esi >>> 0)); // 935085: push esi
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 935086: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 935088: test eax, eax
        if (!R.zf) { pc = 0x9350aa; continue; } // 93508a: jne 0x9350aa
        pc = 0x93508c; continue;
      case 0x93508c:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93508c: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 935090: xor ecx, ecx
        R.esi = (R.pop()) | 0; // 935092: pop esi
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0x0, 32); // 935093: cmp dword ptr [eax], 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 935096: setl cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 935099: dec ecx
        R.ebx = (R.pop()) | 0; // 93509a: pop ebx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x8000, 32)) | 0; // 93509b: and ecx, 0x8000
        R.ecx = (R.add((R.ecx >>> 0), 0xffffc000, 32)) | 0; // 9350a1: add ecx, 0xffffc000
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 9350a7: mov dword ptr [eax], ecx
        return R.ret(0); // 9350a9: ret 
      case 0x9350aa:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9350aa: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 9350ae: mov esi, dword ptr [edx]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 9350b0: test esi, esi
        if (!R.zf) { pc = 0x9350cd; continue; } // 9350b2: jne 0x9350cd
        pc = 0x9350b4; continue;
      case 0x9350b4:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 9350b4: xor edx, edx
        R.esi = (R.pop()) | 0; // 9350b6: pop esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9350b7: test eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 9350b9: setl dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 9350bc: dec edx
        R.ebx = (R.pop()) | 0; // 9350bd: pop ebx
        R.edx = (R.logic((R.edx >>> 0) & 0x8000, 32)) | 0; // 9350be: and edx, 0x8000
        R.edx = (R.add((R.edx >>> 0), 0xffffc000, 32)) | 0; // 9350c4: add edx, 0xffffc000
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 9350ca: mov dword ptr [ecx], edx
        return R.ret(0); // 9350cc: ret 
      case 0x9350cd:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9350cd: test eax, eax
        R.ecx = ((R.eax >>> 0)) | 0; // 9350cf: mov ecx, eax
        if (!R.cL) { pc = 0x9350d5; continue; } // 9350d1: jge 0x9350d5
        pc = 0x9350d3; continue;
      case 0x9350d3:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 9350d3: neg ecx
        pc = 0x9350d5; continue;
      case 0x9350d5:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 9350d5: test esi, esi
        R.edx = ((R.esi >>> 0)) | 0; // 9350d7: mov edx, esi
        if (!R.cL) { pc = 0x9350dd; continue; } // 9350d9: jge 0x9350dd
        pc = 0x9350db; continue;
      case 0x9350db:
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 9350db: neg edx
        pc = 0x9350dd; continue;
      case 0x9350dd:
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 9350dd: cmp ecx, edx
        if (R.cLE) { pc = 0x9350e5; continue; } // 9350df: jle 0x9350e5
        pc = 0x9350e1; continue;
      case 0x9350e1:
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 9350e1: sar edx, 1
        pc = 0x9350e7; continue; // 9350e3: jmp 0x9350e7
      case 0x9350e5:
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 9350e5: sar ecx, 1
        pc = 0x9350e7; continue;
      case 0x9350e7:
        R.eax = (R.shl((R.eax >>> 0), 0xe, 32)) | 0; // 9350e7: shl eax, 0xe
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 9350ea: add ecx, edx
        R.push((R.ebp >>> 0)); // 9350ec: push ebp
        R.edx = R.eax < 0 ? -1 : 0; // 9350ed: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 9350ee: idiv ecx
        R.push((R.edi >>> 0)); // 9350f0: push edi
        R.edi = ((R.eax >>> 0)) | 0; // 9350f1: mov edi, eax
        R.eax = ((R.esi >>> 0)) | 0; // 9350f3: mov eax, esi
        R.eax = (R.shl((R.eax >>> 0), 0xe, 32)) | 0; // 9350f5: shl eax, 0xe
        R.edx = R.eax < 0 ? -1 : 0; // 9350f8: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 9350f9: idiv ecx
        R.ecx = (0x4000) | 0; // 9350fb: mov ecx, 0x4000
        R.ebx = ((R.eax >>> 0)) | 0; // 935100: mov ebx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 935102: mov eax, edi
        R.esi = ((R.ebx >>> 0)) | 0; // 935104: mov esi, ebx
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 935106: imul eax, edi
        { const p = BigInt((((R.ebx >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 935109: imul esi, ebx
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 93510c: add esi, eax
        pc = 0x93510e; continue;
      case 0x93510e:
        R.eax = ((R.esi >>> 0)) | 0; // 93510e: mov eax, esi
        R.ebp = ((R.ecx >>> 0)) | 0; // 935110: mov ebp, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 935112: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 935113: idiv ecx
        R.ecx = (((R.eax + R.ecx + 0x1) | 0)) | 0; // 935115: lea ecx, [eax + ecx + 1]
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 935119: sar ecx, 1
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 93511b: cmp ebp, ecx
        if (!R.zf) { pc = 0x93510e; continue; } // 93511d: jne 0x93510e
        pc = 0x93511f; continue;
      case 0x93511f:
        R.eax = ((R.edi >>> 0)) | 0; // 93511f: mov eax, edi
        R.edi = (R.pop()) | 0; // 935121: pop edi
        R.eax = (R.shl((R.eax >>> 0), 0xe, 32)) | 0; // 935122: shl eax, 0xe
        R.edx = R.eax < 0 ? -1 : 0; // 935125: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 935126: idiv ecx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 935128: mov edx, dword ptr [esp + 0x10]
        R.ebp = (R.pop()) | 0; // 93512c: pop ebp
        R.esi = (R.pop()) | 0; // 93512d: pop esi
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 93512e: mov dword ptr [edx], eax
        R.eax = ((R.ebx >>> 0)) | 0; // 935130: mov eax, ebx
        R.eax = (R.shl((R.eax >>> 0), 0xe, 32)) | 0; // 935132: shl eax, 0xe
        R.edx = R.eax < 0 ? -1 : 0; // 935135: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 935136: idiv ecx
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 935138: mov ecx, dword ptr [esp + 0xc]
        R.ebx = (R.pop()) | 0; // 93513c: pop ebx
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 93513d: mov dword ptr [ecx], eax
        return R.ret(0); // 93513f: ret 
      default: throw new Error(`f_935080: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
