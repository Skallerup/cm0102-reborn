// 0x934260 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_934260(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x934260;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x934260:
        R.sub(R.m.u16(((R.esp + 0xc) | 0) >>> 0), 0x0, 16); // 934260: cmp word ptr [esp + 0xc], 0
        R.push((R.esi >>> 0)); // 934266: push esi
        R.push((R.edi >>> 0)); // 934267: push edi
        if (R.zf) { pc = 0x934273; continue; } // 934268: je 0x934273
        pc = 0x93426a; continue;
      case 0x93426a:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93426a: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.m.u32(((R.eax + 0x18) | 0) >>> 0)) | 0; // 93426e: mov esi, dword ptr [eax + 0x18]
        pc = 0x93427a; continue; // 934271: jmp 0x93427a
      case 0x934273:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 934273: mov ecx, dword ptr [esp + 0x10]
        R.esi = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 934277: mov esi, dword ptr [ecx + 0x1c]
        pc = 0x93427a; continue;
      case 0x93427a:
        R.edx = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 93427a: movsx edx, word ptr [esp + 0x18]
        R.eax = (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) << 16 >> 16)) | 0; // 93427f: movsx eax, word ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esi + R.edx * 4) | 0) >>> 0)) | 0; // 934284: mov ecx, dword ptr [esi + edx*4]
        R.edi = (((R.esi + R.edx * 4) | 0)) | 0; // 934287: lea edi, [esi + edx*4]
        R.edx = (((R.esi + R.eax * 4) | 0)) | 0; // 93428a: lea edx, [esi + eax*4]
        R.eax = (R.m.u32(((R.esi + R.eax * 4) | 0) >>> 0)) | 0; // 93428d: mov eax, dword ptr [esi + eax*4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 934290: cmp eax, ecx
        if (R.cLE) { pc = 0x9342b0; continue; } // 934292: jle 0x9342b0
        pc = 0x934294; continue;
      case 0x934294:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.eax >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 934294: mov cx, ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edi) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 934297: sub cx, word ptr [edi]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93429a: movsx ecx, cx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 93429d: sub eax, ecx
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 93429f: mov dword ptr [edx], eax
        R.edx = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 9342a1: movsx edx, word ptr [esp + 0x20]
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 9342a6: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.esi + R.edx * 4) | 0) >>> 0)) | 0; // 9342a9: mov edx, dword ptr [esi + edx*4]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 9342ac: sub edx, ecx
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 9342ae: mov dword ptr [eax], edx
        pc = 0x9342b0; continue;
      case 0x9342b0:
        R.edi = (R.pop()) | 0; // 9342b0: pop edi
        R.esi = (R.pop()) | 0; // 9342b1: pop esi
        return R.ret(0); // 9342b2: ret 
      default: throw new Error(`f_934260: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
