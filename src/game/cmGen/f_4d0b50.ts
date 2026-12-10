// 0x4d0b50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 598370=0t, 5a0590=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4d0b50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4d0b50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4d0b50:
        R.push((R.esi >>> 0)); // 4d0b50: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 4d0b51: mov esi, dword ptr [esp + 8]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4d0b55: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d0b57: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4d0b5a: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d0b5d: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4d0b5f: mov eax, dword ptr [0xae2d0c]
        R.eax = (R.m.u32(((R.edx + R.eax) | 0) >>> 0)) | 0; // 4d0b64: mov eax, dword ptr [edx + eax]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4d0b67: cmp eax, -1
        if (R.zf) { pc = 0x4d0bc3; continue; } // 4d0b6a: je 0x4d0bc3
        pc = 0x4d0b6c; continue;
      case 0x4d0b6c:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d0b6c: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4d0b6f: mov eax, dword ptr [ecx]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4d0b71: shl edx, 4
        R.push((R.edi >>> 0)); // 4d0b74: push edi
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4d0b75: mov edi, dword ptr [0xae23b4]
        R.ecx = (((R.edx + R.eax) | 0)) | 0; // 4d0b7b: lea ecx, [edx + eax]
        R.eax = (R.m.u32(((R.edx + R.eax + 0x4) | 0) >>> 0)) | 0; // 4d0b7e: mov eax, dword ptr [edx + eax + 4]
        R.m.w32(((R.ecx) | 0) >>> 0, 0xffffffff); // 4d0b82: mov dword ptr [ecx], 0xffffffff
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 4d0b88: add edi, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4d0b8a: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4d0b8d: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d0b90: add edx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4d0b92: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d0b94: lea ecx, [eax + eax*4]
        R.edx = (((R.edi + R.edx * 4) | 0)) | 0; // 4d0b97: lea edx, [edi + edx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4d0b9a: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d0b9d: sub ecx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4d0b9f: mov eax, dword ptr [0xae2d0c]
        R.push((R.edx >>> 0)); // 4d0ba4: push edx
        R.m.w32(((R.ecx + R.eax) | 0) >>> 0, 0xffffffff); // 4d0ba5: mov dword ptr [ecx + eax], 0xffffffff
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 4d0bac: mov ecx, dword ptr [0xae2a38]
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 4d0bb2: call 0x5a0590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d0bb7: test eax, eax
        R.edi = (R.pop()) | 0; // 4d0bb9: pop edi
        if (R.zf) { pc = 0x4d0bc3; continue; } // 4d0bba: je 0x4d0bc3
        pc = 0x4d0bbc; continue;
      case 0x4d0bbc:
        R.ecx = ((R.eax >>> 0)) | 0; // 4d0bbc: mov ecx, eax
        R.call(0x598370, { n: 0, thisEcx: true, calleeClean: false }); // 4d0bbe: call 0x598370
        pc = 0x4d0bc3; continue;
      case 0x4d0bc3:
        R.esi = (R.pop()) | 0; // 4d0bc3: pop esi
        return R.ret(1); // 4d0bc4: ret 4
      default: throw new Error(`f_4d0b50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
