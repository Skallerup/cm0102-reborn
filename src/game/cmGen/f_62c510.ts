// 0x62c510 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 62c680=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62c510(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62c510;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x62c510:
        R.push((R.esi >>> 0)); // 62c510: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 62c511: mov esi, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 62c515: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 62c516: mov edi, ecx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 62c518: test esi, esi
        if (!R.zf) { pc = 0x62c524; continue; } // 62c51a: jne 0x62c524
        pc = 0x62c51c; continue;
      case 0x62c51c:
        R.edi = (R.pop()) | 0; // 62c51c: pop edi
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 62c51d: xor ax, ax
        R.esi = (R.pop()) | 0; // 62c520: pop esi
        return R.ret(2); // 62c521: ret 8
      case 0x62c524:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62c524: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62c526: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 62c52c: cmp eax, ecx
        if (R.cL) { pc = 0x62c547; continue; } // 62c52e: jl 0x62c547
        pc = 0x62c530; continue;
      case 0x62c530:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 62c530: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 62c534: pop edi
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 62c535: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 62c537: sbb eax, eax
        R.esi = (R.pop()) | 0; // 62c539: pop esi
        R.eax = (R.logic((R.eax >>> 0) & 0xffffd954, 32)) | 0; // 62c53a: and eax, 0xffffd954
        R.eax = (R.add((R.eax >>> 0), 0x2710, 32)) | 0; // 62c53f: add eax, 0x2710
        return R.ret(2); // 62c544: ret 8
      case 0x62c547:
        R.push((R.esi >>> 0)); // 62c547: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 62c548: mov ecx, edi
        R.call(0x62c680, { n: 1, thisEcx: true, calleeClean: true }); // 62c54a: call 0x62c680
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 62c54f: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62c553: mov esi, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62c555: test eax, eax
        R.ecx = ((R.esi >>> 0)) | 0; // 62c557: mov ecx, esi
        if (R.zf) { pc = 0x62c57f; continue; } // 62c559: je 0x62c57f
        pc = 0x62c55b; continue;
      case 0x62c55b:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62c55b: mov edx, dword ptr [edi]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62c55d: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 62c560: sub ecx, esi
        R.eax = (((R.m.u16(((R.ecx + R.edx + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 62c562: movsx eax, word ptr [ecx + edx + 0xa]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 62c567: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 62c56b: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.009999999776482582; // 62c56f: fmul dword ptr [0x96bac8]
        R.ftol(); // 62c575: call 0x945640
        R.edi = (R.pop()) | 0; // 62c57a: pop edi
        R.esi = (R.pop()) | 0; // 62c57b: pop esi
        return R.ret(2); // 62c57c: ret 8
      case 0x62c57f:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62c57f: mov edx, dword ptr [edi]
        R.edi = (R.pop()) | 0; // 62c581: pop edi
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62c582: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 62c585: sub ecx, esi
        R.esi = (R.pop()) | 0; // 62c587: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + R.edx + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62c588: mov ax, word ptr [ecx + edx + 0xa]
        return R.ret(2); // 62c58d: ret 8
      default: throw new Error(`f_62c510: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
