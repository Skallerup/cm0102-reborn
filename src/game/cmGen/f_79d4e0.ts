// 0x79d4e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_79d4e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x79d4e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x79d4e0:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 79d4e0: mov edx, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 79d4e4: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 79d4e5: mov esi, dword ptr [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x16) | 0) >>> 0)) | 0; // 79d4e9: mov eax, dword ptr [edx + 0x16]
        R.ecx = (R.m.u32(((R.esi + 0x16) | 0) >>> 0)) | 0; // 79d4ec: mov ecx, dword ptr [esi + 0x16]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79d4ef: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 79d4f1: mov ecx, dword ptr [ecx]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 79d4f3: cmp eax, ecx
        if (R.zf) { pc = 0x79d4fb; continue; } // 79d4f5: je 0x79d4fb
        pc = 0x79d4f7; continue;
      case 0x79d4f7:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 79d4f7: sub eax, ecx
        R.esi = (R.pop()) | 0; // 79d4f9: pop esi
        return R.ret(0); // 79d4fa: ret 
      case 0x79d4fb:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.edx + 0x28) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 79d4fb: movsx ax, byte ptr [edx + 0x28]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 79d500: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 79d503: lea ecx, [eax + eax*4]
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 79d506: movsx ax, byte ptr [esi + 0x28]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 79d50b: shl ecx, 1
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edx + 0x22) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 79d50d: add cx, word ptr [edx + 0x22]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 79d511: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 79d514: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 79d517: shl eax, 1
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x22) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 79d519: add ax, word ptr [esi + 0x22]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 79d51d: cmp cx, ax
        if (!R.zf) { pc = 0x79d52a; continue; } // 79d520: jne 0x79d52a
        pc = 0x79d522; continue;
      case 0x79d522:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79d522: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 79d524: mov ecx, dword ptr [edx]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 79d526: sub eax, ecx
        R.esi = (R.pop()) | 0; // 79d528: pop esi
        return R.ret(0); // 79d529: ret 
      case 0x79d52a:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 79d52a: movsx eax, ax
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 79d52d: movsx edx, cx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 79d530: sub eax, edx
        R.esi = (R.pop()) | 0; // 79d532: pop esi
        return R.ret(0); // 79d533: ret 
      default: throw new Error(`f_79d4e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
