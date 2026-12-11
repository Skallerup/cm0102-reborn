// 0x79d410 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_79d410(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x79d410;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x79d410:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 79d410: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 79d414: mov ecx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 79d418: push esi
        R.eax = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 79d419: mov eax, dword ptr [eax + 0xc]
        R.ecx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 79d41c: mov ecx, dword ptr [ecx + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79d41f: test eax, eax
        if (R.cL) { pc = 0x79d471; continue; } // 79d421: jl 0x79d471
        pc = 0x79d423; continue;
      case 0x79d423:
        R.edx = (R.m.u32(((0xae2378) | 0) >>> 0)) | 0; // 79d423: mov edx, dword ptr [0xae2378]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 79d429: cmp eax, edx
        if (!R.cLE) { pc = 0x79d471; continue; } // 79d42b: jg 0x79d471
        pc = 0x79d42d; continue;
      case 0x79d42d:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 79d42d: test ecx, ecx
        if (R.cL) { pc = 0x79d46c; continue; } // 79d42f: jl 0x79d46c
        pc = 0x79d431; continue;
      case 0x79d431:
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 79d431: cmp ecx, edx
        if (!R.cLE) { pc = 0x79d46c; continue; } // 79d433: jg 0x79d46c
        pc = 0x79d435; continue;
      case 0x79d435:
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 79d435: lea edx, [eax + eax*2]
        R.push((R.edi >>> 0)); // 79d438: push edi
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 79d439: mov edi, dword ptr [0xae23d0]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 79d43f: lea edx, [edx + edx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 79d442: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 79d445: sub edx, eax
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edx + R.edi + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79d447: mov si, word ptr [edx + edi + 0x69]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 79d44c: lea edx, [ecx + ecx*2]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 79d44f: lea edx, [edx + edx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 79d452: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 79d455: sub edx, ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.edi + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79d457: mov dx, word ptr [edx + edi + 0x69]
        R.edi = (R.pop()) | 0; // 79d45c: pop edi
        R.sub(((R.esi >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 79d45d: cmp si, dx
        if (R.zf) { pc = 0x79d468; continue; } // 79d460: je 0x79d468
        pc = 0x79d462; continue;
      case 0x79d462:
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 79d462: movsx ecx, dx
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 79d465: movsx eax, si
        pc = 0x79d468; continue;
      case 0x79d468:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 79d468: sub eax, ecx
        R.esi = (R.pop()) | 0; // 79d46a: pop esi
        return R.ret(0); // 79d46b: ret 
      case 0x79d46c:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 79d46c: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 79d46f: pop esi
        return R.ret(0); // 79d470: ret 
      case 0x79d471:
        R.eax = (0x1) | 0; // 79d471: mov eax, 1
        R.esi = (R.pop()) | 0; // 79d476: pop esi
        return R.ret(0); // 79d477: ret 
      default: throw new Error(`f_79d410: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
