// 0x768310 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54c5b0=2tc, 54cfb0=0t, 767f60=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_768310(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x768310;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x768310:
        R.push(0xffffffff); // 768310: push -1
        R.push(0x95dbc8); // 768312: push 0x95dbc8
        R.eax = (0) | 0; // 768317: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 76831d: push eax
        /* fs */ // 76831e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 768325: sub esp, 8
        R.push((R.esi >>> 0)); // 768328: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 768329: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 76832b: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 76832f: lea eax, [esp + 4]
        R.push(0x1); // 768333: push 1
        R.push((R.eax >>> 0)); // 768335: push eax
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 768336: call 0x54c5b0
        R.eax = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 76833b: mov eax, dword ptr [esi + 0xa]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 76833e: mov dword ptr [esp + 0x14], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 768346: test eax, eax
        if (R.zf) { pc = 0x76838e; continue; } // 768348: je 0x76838e
        pc = 0x76834a; continue;
      case 0x76834a:
        R.push((R.ebx >>> 0)); // 76834a: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76834b: mov bl, byte ptr [eax + 0xc]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 76834e: lea ecx, [esp + 8]
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 768352: call 0x54cfb0
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 768357: cmp bl, al
        R.ebx = (R.pop()) | 0; // 768359: pop ebx
        if (!R.zf) { pc = 0x768370; continue; } // 76835a: jne 0x768370
        pc = 0x76835c; continue;
      case 0x76835c:
        R.ecx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 76835c: mov ecx, dword ptr [esi + 0xa]
        R.eax = (R.m.u32(((R.esp + 0x6) | 0) >>> 0)) | 0; // 76835f: mov eax, dword ptr [esp + 6]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 768363: and eax, 0xffff
        R.edx = (((R.m.u16(((R.ecx + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 768368: movsx edx, word ptr [ecx + 0xd]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 76836c: cmp edx, eax
        if (R.zf) { pc = 0x76838e; continue; } // 76836e: je 0x76838e
        pc = 0x768370; continue;
      case 0x768370:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 768370: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 768372: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0xc) | 0) >>> 0)); // 768374: call dword ptr [edx + 0xc]
        R.eax = (R.m.u32(((R.esp + 0x6) | 0) >>> 0)) | 0; // 768377: mov eax, dword ptr [esp + 6]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 76837b: lea ecx, [esp + 4]
        R.push((R.eax >>> 0)); // 76837f: push eax
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 768380: call 0x54cfb0
        R.ecx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 768385: mov ecx, dword ptr [esi + 0xa]
        R.push((R.eax >>> 0)); // 768388: push eax
        R.call(0x767f60, { n: 2, thisEcx: true, calleeClean: true }); // 768389: call 0x767f60
        pc = 0x76838e; continue;
      case 0x76838e:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 76838e: mov ecx, dword ptr [esp + 0xc]
        R.esi = (R.pop()) | 0; // 768392: pop esi
        /* fs */ // 768393: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 76839a: add esp, 0x14
        return R.ret(1); // 76839d: ret 4
      default: throw new Error(`f_768310: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
