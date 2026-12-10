// 0x90cfc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 946a04=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90cfc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90cfc0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x90cfc0:
        R.push((R.ecx >>> 0)); // 90cfc0: push ecx
        R.push((R.esi >>> 0)); // 90cfc1: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 90cfc2: mov esi, dword ptr [esp + 0xc]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 90cfc6: test esi, esi
        if (!R.zf) { pc = 0x90cfcf; continue; } // 90cfc8: jne 0x90cfcf
        pc = 0x90cfca; continue;
      case 0x90cfca:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90cfca: xor eax, eax
        R.esi = (R.pop()) | 0; // 90cfcc: pop esi
        R.ecx = (R.pop()) | 0; // 90cfcd: pop ecx
        return R.ret(0); // 90cfce: ret 
      case 0x90cfcf:
        R.ecx = (R.m.u32(((0xde1f60) | 0) >>> 0)) | 0; // 90cfcf: mov ecx, dword ptr [0xde1f60]
        R.eax = (R.m.u32(((0xde2798) | 0) >>> 0)) | 0; // 90cfd5: mov eax, dword ptr [0xde2798]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 90cfda: add ecx, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 90cfdd: cmp ecx, eax
        R.m.w32(((0xde1f60) | 0) >>> 0, (R.ecx >>> 0)); // 90cfdf: mov dword ptr [0xde1f60], ecx
        if (R.cBE) { pc = 0x90d008; continue; } // 90cfe5: jbe 0x90d008
        pc = 0x90cfe7; continue;
      case 0x90cfe7:
        R.m.w32(((0xde1f60) | 0) >>> 0, 0xaa2454); // 90cfe7: mov dword ptr [0xde1f60], 0xaa2454
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 90cff1: call 0x946a04
        R.ecx = (R.m.u32(((0xde1f60) | 0) >>> 0)) | 0; // 90cff6: mov ecx, dword ptr [0xde1f60]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 90cffc: and eax, 0xffff
        R.m.w32(((0xde1f5c) | 0) >>> 0, (R.eax >>> 0)); // 90d001: mov dword ptr [0xde1f5c], eax
        pc = 0x90d00d; continue; // 90d006: jmp 0x90d00d
      case 0x90d008:
        R.eax = (R.m.u32(((0xde1f5c) | 0) >>> 0)) | 0; // 90d008: mov eax, dword ptr [0xde1f5c]
        pc = 0x90d00d; continue;
      case 0x90d00d:
        R.sub((R.esi >>> 0), 0xffff, 32); // 90d00d: cmp esi, 0xffff
        if (!R.cLE) { pc = 0x90d02d; continue; } // 90d013: jg 0x90d02d
        pc = 0x90d015; continue;
      case 0x90d015:
        R.sub((R.esi >>> 0), 0xffff0001, 32); // 90d015: cmp esi, 0xffff0001
        if (R.cL) { pc = 0x90d02d; continue; } // 90d01b: jl 0x90d02d
        pc = 0x90d01d; continue;
      case 0x90d01d:
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32)) | 0; // 90d01d: add eax, dword ptr [ecx]
        R.edx = R.eax < 0 ? -1 : 0; // 90d01f: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 90d020: idiv esi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 90d022: test esi, esi
        if (!R.cLE) { pc = 0x90d028; continue; } // 90d024: jg 0x90d028
        pc = 0x90d026; continue;
      case 0x90d026:
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 90d026: neg edx
        pc = 0x90d028; continue;
      case 0x90d028:
        R.eax = ((R.edx >>> 0)) | 0; // 90d028: mov eax, edx
        R.esi = (R.pop()) | 0; // 90d02a: pop esi
        R.ecx = (R.pop()) | 0; // 90d02b: pop ecx
        return R.ret(0); // 90d02c: ret 
      case 0x90d02d:
        R.push((R.edi >>> 0)); // 90d02d: push edi
        R.edi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 90d02e: mov edi, dword ptr [ecx]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 90d030: add eax, edi
        R.ecx = (0xffff) | 0; // 90d032: mov ecx, 0xffff
        R.edx = R.eax < 0 ? -1 : 0; // 90d037: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 90d038: idiv ecx
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 90d03a: mov dword ptr [esp + 8], edx
        R.fpush(R.m.s32(((R.esp + 0x8) | 0) >>> 0)); // 90d03e: fild dword ptr [esp + 8]
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 90d042: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.5259021896696422e-05; // 90d046: fmul qword ptr [0x970a70]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 90d04c: fmulp st(1)
        R.ftol(); // 90d04e: call 0x945640
        R.ecx = (((R.esi + R.esi * 4) | 0)) | 0; // 90d053: lea ecx, [esi + esi*4]
        R.edi = ((R.eax >>> 0)) | 0; // 90d056: mov edi, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 90d058: shl ecx, 1
        R.eax = (0x80008001) | 0; // 90d05a: mov eax, 0x80008001
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 90d05f: imul ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 90d061: add edx, ecx
        R.edx = (R.sar((R.edx >>> 0), 0xf, 32)) | 0; // 90d063: sar edx, 0xf
        R.eax = ((R.edx >>> 0)) | 0; // 90d066: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 90d068: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 90d06b: add edx, eax
        R.push((R.edx >>> 0)); // 90d06d: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 90d06e: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 90d073: mov ecx, eax
        R.eax = (0x66666667) | 0; // 90d075: mov eax, 0x66666667
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 90d07a: add ecx, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90d07d: add esp, 4
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 90d080: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 90d082: sar edx, 2
        R.ecx = ((R.edx >>> 0)) | 0; // 90d085: mov ecx, edx
        R.eax = (((R.esi + -0x1) | 0)) | 0; // 90d087: lea eax, [esi - 1]
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 90d08a: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 90d08d: add edx, ecx
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 90d08f: add edi, edx
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 90d091: cmp edi, eax
        if (R.cLE) { pc = 0x90d097; continue; } // 90d093: jle 0x90d097
        pc = 0x90d095; continue;
      case 0x90d095:
        R.edi = ((R.eax >>> 0)) | 0; // 90d095: mov edi, eax
        pc = 0x90d097; continue;
      case 0x90d097:
        R.eax = ((R.edi >>> 0)) | 0; // 90d097: mov eax, edi
        R.edi = (R.pop()) | 0; // 90d099: pop edi
        R.esi = (R.pop()) | 0; // 90d09a: pop esi
        R.ecx = (R.pop()) | 0; // 90d09b: pop ecx
        return R.ret(0); // 90d09c: ret 
      default: throw new Error(`f_90cfc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
