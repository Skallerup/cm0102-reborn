// 0x786010 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_786010(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x786010;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x786010:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 786010: sub esp, 8
        R.edx = (0x32) | 0; // 786013: mov edx, 0x32
        R.push((R.ebx >>> 0)); // 786018: push ebx
        R.push((R.esi >>> 0)); // 786019: push esi
        R.push((R.edi >>> 0)); // 78601a: push edi
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 78601b: mov edi, dword ptr [esp + 0x18]
        R.esi = ((R.ecx >>> 0)) | 0; // 78601f: mov esi, ecx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 786021: mov eax, dword ptr [edi]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 786023: mov dword ptr [esi], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 786025: mov cl, byte ptr [edi + 4]
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 786028: mov byte ptr [esi + 4], cl
        R.ecx = ((R.edi >>> 0)) | 0; // 78602b: mov ecx, edi
        R.eax = (((R.esi + 0x5) | 0)) | 0; // 78602d: lea eax, [esi + 5]
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 786030: sub ecx, esi
        pc = 0x786032; continue;
      case 0x786032:
        R.ebx = (R.m.u32(((R.ecx + R.eax) | 0) >>> 0)) | 0; // 786032: mov ebx, dword ptr [ecx + eax]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 786035: mov dword ptr [eax], ebx
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 786037: add eax, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 78603a: dec edx
        if (!R.zf) { pc = 0x786032; continue; } // 78603b: jne 0x786032
        pc = 0x78603d; continue;
      case 0x78603d:
        R.edx = (((R.edi + 0xcd) | 0)) | 0; // 78603d: lea edx, [edi + 0xcd]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 786043: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 786047: push edx
        R.push((R.eax >>> 0)); // 786048: push eax
        R.ecx = (((R.esi + 0xcd) | 0)) | 0; // 786049: lea ecx, [esi + 0xcd]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 78604f: call 0x417c10
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0xd5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 786054: mov cl, byte ptr [edi + 0xd5]
        R.m.w8(((R.esi + 0xd5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 78605a: mov byte ptr [esi + 0xd5], cl
        R.edx = (R.m.u32(((R.edi + 0xd6) | 0) >>> 0)) | 0; // 786060: mov edx, dword ptr [edi + 0xd6]
        R.m.w32(((R.esi + 0xd6) | 0) >>> 0, (R.edx >>> 0)); // 786066: mov dword ptr [esi + 0xd6], edx
        R.eax = (R.m.u32(((R.edi + 0xda) | 0) >>> 0)) | 0; // 78606c: mov eax, dword ptr [edi + 0xda]
        R.m.w32(((R.esi + 0xda) | 0) >>> 0, (R.eax >>> 0)); // 786072: mov dword ptr [esi + 0xda], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0xde) | 0) >>> 0)) & 0xff) << 0)) | 0; // 786078: mov cl, byte ptr [edi + 0xde]
        R.m.w8(((R.esi + 0xde) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 78607e: mov byte ptr [esi + 0xde], cl
        R.eax = ((R.esi >>> 0)) | 0; // 786084: mov eax, esi
        R.edi = (R.pop()) | 0; // 786086: pop edi
        R.esi = (R.pop()) | 0; // 786087: pop esi
        R.ebx = (R.pop()) | 0; // 786088: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 786089: add esp, 8
        return R.ret(1); // 78608c: ret 4
      default: throw new Error(`f_786010: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
