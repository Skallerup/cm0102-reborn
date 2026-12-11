// 0x79d480 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_79d480(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x79d480;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x79d480:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 79d480: mov edx, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 79d484: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 79d485: mov esi, dword ptr [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x16) | 0) >>> 0)) | 0; // 79d489: mov eax, dword ptr [edx + 0x16]
        R.ecx = (R.m.u32(((R.esi + 0x16) | 0) >>> 0)) | 0; // 79d48c: mov ecx, dword ptr [esi + 0x16]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79d48f: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 79d491: mov ecx, dword ptr [ecx]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 79d493: cmp eax, ecx
        if (R.zf) { pc = 0x79d49b; continue; } // 79d495: je 0x79d49b
        pc = 0x79d497; continue;
      case 0x79d497:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 79d497: sub eax, ecx
        R.esi = (R.pop()) | 0; // 79d499: pop esi
        return R.ret(0); // 79d49a: ret 
      case 0x79d49b:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.edx + 0x28) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 79d49b: movsx ax, byte ptr [edx + 0x28]
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 79d4a0: movsx cx, byte ptr [esi + 0x28]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 79d4a5: lea eax, [eax + eax*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 79d4a8: lea ecx, [ecx + ecx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 79d4ab: lea eax, [eax + eax*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 79d4ae: lea ecx, [ecx + ecx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 79d4b1: shl eax, 1
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edx + 0x22) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 79d4b3: add ax, word ptr [edx + 0x22]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 79d4b7: shl ecx, 1
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x22) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 79d4b9: add cx, word ptr [esi + 0x22]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 79d4bd: cmp ax, cx
        if (!R.zf) { pc = 0x79d4ca; continue; } // 79d4c0: jne 0x79d4ca
        pc = 0x79d4c2; continue;
      case 0x79d4c2:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 79d4c2: mov eax, dword ptr [edx]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79d4c4: mov ecx, dword ptr [esi]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 79d4c6: sub eax, ecx
        R.esi = (R.pop()) | 0; // 79d4c8: pop esi
        return R.ret(0); // 79d4c9: ret 
      case 0x79d4ca:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 79d4ca: movsx edx, cx
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 79d4cd: movsx eax, ax
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 79d4d0: sub eax, edx
        R.esi = (R.pop()) | 0; // 79d4d2: pop esi
        return R.ret(0); // 79d4d3: ret 
      default: throw new Error(`f_79d480: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
