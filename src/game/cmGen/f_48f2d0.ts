// 0x48f2d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_48f2d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x48f2d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x48f2d0:
        R.sub(R.m.u8(((R.ecx + 0x44) | 0) >>> 0), 0xff, 8); // 48f2d0: cmp byte ptr [ecx + 0x44], 0xff
        if (R.zf) { pc = 0x48f2fa; continue; } // 48f2d4: je 0x48f2fa
        pc = 0x48f2d6; continue;
      case 0x48f2d6:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 48f2d6: mov eax, dword ptr [0xadadfc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48f2db: test eax, eax
        if (R.zf) { pc = 0x48f2fa; continue; } // 48f2dd: je 0x48f2fa
        pc = 0x48f2df; continue;
      case 0x48f2df:
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 48f2df: mov edx, dword ptr [ecx + 4]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 48f2e2: mov edx, dword ptr [edx]
        R.eax = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 48f2e4: mov eax, dword ptr [eax + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48f2e7: test eax, eax
        if (R.zf) { pc = 0x48f2fa; continue; } // 48f2e9: je 0x48f2fa
        pc = 0x48f2eb; continue;
      case 0x48f2eb:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 48f2eb: mov ecx, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 48f2ef: mov edx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 48f2f1: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 48f2f2: mov ecx, eax
        R.callInd(R.m.u32(((R.edx + 0x7c) | 0) >>> 0)); // 48f2f4: call dword ptr [edx + 0x7c]
        return R.ret(1); // 48f2f7: ret 4
      case 0x48f2fa:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48f2fa: mov al, byte ptr [ecx + 0x49]
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 48f2fd: mov edx, dword ptr [esp + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 48f301: and al, 0xf
        R.push((R.esi >>> 0)); // 48f303: push esi
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edx + 0x4d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48f304: mov si, word ptr [edx + 0x4d]
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 48f308: movsx ax, al
        R.esi = (R.logic((R.esi >>> 0) & 0xfff0, 32)) | 0; // 48f30c: and esi, 0xfff0
        R.eax = (R.logic((R.eax >>> 0) | (R.esi >>> 0), 32)) | 0; // 48f312: or eax, esi
        R.esi = (R.pop()) | 0; // 48f314: pop esi
        R.m.w16(((R.edx + 0x4d) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 48f315: mov word ptr [edx + 0x4d], ax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48f319: mov cl, byte ptr [ecx + 0x4a]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 48f31c: and cl, 0xf
        R.eax = (R.logic((R.eax >>> 0) & 0xff0f, 32)) | 0; // 48f31f: and eax, 0xff0f
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 48f324: movsx cx, cl
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 48f328: shl ecx, 4
        R.ecx = (R.logic((R.ecx >>> 0) | (R.eax >>> 0), 32)) | 0; // 48f32b: or ecx, eax
        R.m.w16(((R.edx + 0x4d) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 48f32d: mov word ptr [edx + 0x4d], cx
        return R.ret(1); // 48f331: ret 4
      default: throw new Error(`f_48f2d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
