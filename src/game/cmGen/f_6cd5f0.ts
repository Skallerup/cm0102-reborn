// 0x6cd5f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 714d30=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cd5f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cd5f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cd5f0:
        R.push((R.esi >>> 0)); // 6cd5f0: push esi
        R.push((R.edi >>> 0)); // 6cd5f1: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6cd5f2: mov edi, dword ptr [esp + 0xc]
        R.esi = ((R.ecx >>> 0)) | 0; // 6cd5f6: mov esi, ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 6cd5f8: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6cd5fa: call 0x714d30
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd5ff: mov cl, byte ptr [edi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd605: test al, al
        if (!R.zf) { pc = 0x6cd62f; continue; } // 6cd607: jne 0x6cd62f
        pc = 0x6cd609; continue;
      case 0x6cd609:
        R.eax = (R.m.u32(((R.esi + 0xf58e) | 0) >>> 0)) | 0; // 6cd609: mov eax, dword ptr [esi + 0xf58e]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cd60f: test eax, eax
        if (R.zf) { pc = 0x6cd623; continue; } // 6cd611: je 0x6cd623
        pc = 0x6cd613; continue;
      case 0x6cd613:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd613: mov al, byte ptr [eax + 0x103]
        R.edi = (R.pop()) | 0; // 6cd619: pop edi
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cd61a: cmp cl, al
        R.esi = (R.pop()) | 0; // 6cd61c: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6cd61d: setle al
        return R.ret(1); // 6cd620: ret 4
      case 0x6cd623:
        R.eax = ((R.eax & 0xffffff00) | (((0xc) & 0xff) << 0)) | 0; // 6cd623: mov al, 0xc
        R.edi = (R.pop()) | 0; // 6cd625: pop edi
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cd626: cmp cl, al
        R.esi = (R.pop()) | 0; // 6cd628: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6cd629: setle al
        return R.ret(1); // 6cd62c: ret 4
      case 0x6cd62f:
        R.eax = (R.m.u32(((R.esi + 0xf592) | 0) >>> 0)) | 0; // 6cd62f: mov eax, dword ptr [esi + 0xf592]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cd635: test eax, eax
        if (R.zf) { pc = 0x6cd649; continue; } // 6cd637: je 0x6cd649
        pc = 0x6cd639; continue;
      case 0x6cd639:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd639: mov al, byte ptr [eax + 0x103]
        R.edi = (R.pop()) | 0; // 6cd63f: pop edi
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cd640: cmp cl, al
        R.esi = (R.pop()) | 0; // 6cd642: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6cd643: setge al
        return R.ret(1); // 6cd646: ret 4
      case 0x6cd649:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 6cd649: or al, 0xff
        R.edi = (R.pop()) | 0; // 6cd64b: pop edi
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cd64c: cmp cl, al
        R.esi = (R.pop()) | 0; // 6cd64e: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6cd64f: setge al
        return R.ret(1); // 6cd652: ret 4
      default: throw new Error(`f_6cd5f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
