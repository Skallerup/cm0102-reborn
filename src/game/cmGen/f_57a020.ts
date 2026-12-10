// 0x57a020 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57a020(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57a020;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x57a020:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 57a020: sub esp, 8
        R.push((R.esi >>> 0)); // 57a023: push esi
        R.push(0xffffffff); // 57a024: push -1
        R.esi = ((R.ecx >>> 0)) | 0; // 57a026: mov esi, ecx
        R.push(0x7ce); // 57a028: push 0x7ce
        R.push(0x5); // 57a02d: push 5
        R.push(0x14); // 57a02f: push 0x14
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 57a031: lea ecx, [esp + 0x14]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 57a035: call 0x549f70
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 57a03a: mov ecx, dword ptr [esp + 0x10]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57a03e: mov dx, word ptr [ecx]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 57a041: cmp dx, word ptr [eax]
        if (!R.zf) { pc = 0x57a088; continue; } // 57a044: jne 0x57a088
        pc = 0x57a046; continue;
      case 0x57a046:
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 57a046: mov edx, dword ptr [0xae235c]
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 57a04c: mov eax, dword ptr [0xae23b4]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 57a051: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 57a053: test edx, edx
        if (R.cLE) { pc = 0x57a088; continue; } // 57a055: jle 0x57a088
        pc = 0x57a057; continue;
      case 0x57a057:
        R.push((R.edi >>> 0)); // 57a057: push edi
        pc = 0x57a058; continue;
      case 0x57a058:
        R.edx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 57a058: mov edx, dword ptr [eax + 0x53]
        R.edi = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 57a05b: mov edi, dword ptr [esi + 0xa]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 57a05e: cmp edx, edi
        if (!R.zf) { pc = 0x57a077; continue; } // 57a060: jne 0x57a077
        pc = 0x57a062; continue;
      case 0x57a062:
        R.edi = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 57a062: mov edi, dword ptr [0xde1f54]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 57a068: mov edx, dword ptr [eax]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57a06a: shl edx, 4
        R.edi = (R.m.u32(((R.edi + 0x91c) | 0) >>> 0)) | 0; // 57a06d: mov edi, dword ptr [edi + 0x91c]
        R.m.w8(((R.edx + R.edi) | 0) >>> 0, 0x0); // 57a073: mov byte ptr [edx + edi], 0
        pc = 0x57a077; continue;
      case 0x57a077:
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 57a077: mov edx, dword ptr [0xae235c]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 57a07d: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x245, 32)) | 0; // 57a07e: add eax, 0x245
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 57a083: cmp ecx, edx
        if (R.cL) { pc = 0x57a058; continue; } // 57a085: jl 0x57a058
        pc = 0x57a087; continue;
      case 0x57a087:
        R.edi = (R.pop()) | 0; // 57a087: pop edi
        pc = 0x57a088; continue;
      case 0x57a088:
        R.esi = (R.pop()) | 0; // 57a088: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 57a089: add esp, 8
        return R.ret(1); // 57a08c: ret 4
      default: throw new Error(`f_57a020: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
