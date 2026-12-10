// 0x953222 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_953222(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x953222;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x953222:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 953222: mov eax, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 953226: push esi
        R.sub((R.eax >>> 0), R.m.u32(((0xde43e0) | 0) >>> 0), 32); // 953227: cmp eax, dword ptr [0xde43e0]
        if (!R.cf) { pc = 0x953289; continue; } // 95322d: jae 0x953289
        pc = 0x95322f; continue;
      case 0x95322f:
        R.ecx = ((R.eax >>> 0)) | 0; // 95322f: mov ecx, eax
        R.eax = (R.logic((R.eax >>> 0) & 0x1f, 32)) | 0; // 953231: and eax, 0x1f
        R.ecx = (R.sar((R.ecx >>> 0), 0x5, 32)) | 0; // 953234: sar ecx, 5
        R.ecx = (R.m.u32(((R.ecx * 4 + 0xde42e0) | 0) >>> 0)) | 0; // 953237: mov ecx, dword ptr [ecx*4 + 0xde42e0]
        R.edx = (((R.ecx + R.eax * 8 + 0x4) | 0)) | 0; // 95323e: lea edx, [ecx + eax*8 + 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 8 + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 953242: mov cl, byte ptr [ecx + eax*8 + 4]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x1, 8); // 953246: test cl, 1
        if (R.zf) { pc = 0x953289; continue; } // 953249: je 0x953289
        pc = 0x95324b; continue;
      case 0x95324b:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 95324b: mov al, cl
        R.esi = (0x8000) | 0; // 95324d: mov esi, 0x8000
        R.eax = (R.logic((R.eax >>> 0) & 0x80, 32)) | 0; // 953252: and eax, 0x80
        R.sub(R.m.u32(((R.esp + 0xc) | 0) >>> 0), (R.esi >>> 0), 32); // 953257: cmp dword ptr [esp + 0xc], esi
        if (!R.zf) { pc = 0x953262; continue; } // 95325b: jne 0x953262
        pc = 0x95325d; continue;
      case 0x95325d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x7f, 8)) & 0xff) << 0)) | 0; // 95325d: and cl, 0x7f
        pc = 0x95326f; continue; // 953260: jmp 0x95326f
      case 0x953262:
        R.sub(R.m.u32(((R.esp + 0xc) | 0) >>> 0), 0x4000, 32); // 953262: cmp dword ptr [esp + 0xc], 0x4000
        if (!R.zf) { pc = 0x95327d; continue; } // 95326a: jne 0x95327d
        pc = 0x95326c; continue;
      case 0x95326c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x80, 8)) & 0xff) << 0)) | 0; // 95326c: or cl, 0x80
        pc = 0x95326f; continue;
      case 0x95326f:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 95326f: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 953271: sbb eax, eax
        R.m.w8(((R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 953273: mov byte ptr [edx], cl
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) & 0xc000, 16)) & 0xffff) << 0)) | 0; // 953275: and ax, 0xc000
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 953279: add eax, esi
        R.esi = (R.pop()) | 0; // 95327b: pop esi
        return R.ret(0); // 95327c: ret 
      case 0x95327d:
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0x16); // 95327d: mov dword ptr [0xde2f8c], 0x16
        pc = 0x953293; continue; // 953287: jmp 0x953293
      case 0x953289:
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0x9); // 953289: mov dword ptr [0xde2f8c], 9
        pc = 0x953293; continue;
      case 0x953293:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 953293: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 953296: pop esi
        return R.ret(0); // 953297: ret 
      default: throw new Error(`f_953222: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
