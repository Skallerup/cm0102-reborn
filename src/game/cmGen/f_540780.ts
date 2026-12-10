// 0x540780 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_540780(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x540780;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x540780:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 540780: mov edx, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 540784: push esi
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 540785: mov eax, dword ptr [edx + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 540788: test eax, eax
        if (!R.zf) { pc = 0x54079a; continue; } // 54078a: jne 0x54079a
        pc = 0x54078c; continue;
      case 0x54078c:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 54078c: mov ecx, dword ptr [esp + 0xc]
        R.esi = (R.pop()) | 0; // 540790: pop esi
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 540791: mov edx, dword ptr [ecx + 4]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 540794: test edx, edx
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 540796: setne al
        return R.ret(0); // 540799: ret 
      case 0x54079a:
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 54079a: mov esi, dword ptr [esp + 0xc]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 54079e: mov ecx, dword ptr [esi + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5407a1: test ecx, ecx
        if (!R.zf) { pc = 0x5407aa; continue; } // 5407a3: jne 0x5407aa
        pc = 0x5407a5; continue;
      case 0x5407a5:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 5407a5: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 5407a8: pop esi
        return R.ret(0); // 5407a9: ret 
      case 0x5407aa:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5407aa: mov eax, dword ptr [eax]
        R.push((R.edi >>> 0)); // 5407ac: push edi
        R.edi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5407ad: mov edi, dword ptr [ecx]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5407af: sub eax, edi
        R.edi = (R.pop()) | 0; // 5407b1: pop edi
        if (!R.zf) { pc = 0x5407d0; continue; } // 5407b2: jne 0x5407d0
        pc = 0x5407b4; continue;
      case 0x5407b4:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5407b4: mov dx, word ptr [edx + 8]
        R.sub(((R.edx >>> 0) & 0xffff), 0xffff, 16); // 5407b8: cmp dx, -1
        if (R.zf) { pc = 0x5407d0; continue; } // 5407bc: je 0x5407d0
        pc = 0x5407be; continue;
      case 0x5407be:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5407be: mov cx, word ptr [esi + 8]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffff, 16); // 5407c2: cmp cx, -1
        if (R.zf) { pc = 0x5407d0; continue; } // 5407c6: je 0x5407d0
        pc = 0x5407c8; continue;
      case 0x5407c8:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5407c8: movsx eax, cx
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5407cb: movsx edx, dx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5407ce: sub eax, edx
        pc = 0x5407d0; continue;
      case 0x5407d0:
        R.esi = (R.pop()) | 0; // 5407d0: pop esi
        return R.ret(0); // 5407d1: ret 
      default: throw new Error(`f_540780: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
