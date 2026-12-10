// 0x802cb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_802cb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x802cb0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x802cb0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 802cb0: mov dl, byte ptr [esp + 4]
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 802cb4: mov eax, dword ptr [esp + 8]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 802cb8: cmp dl, 0xff
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 802cbb: mov byte ptr [eax], dl
        if (R.zf) { pc = 0x802cda; continue; } // 802cbd: je 0x802cda
        pc = 0x802cbf; continue;
      case 0x802cbf:
        R.eax = (((R.m.u16(((R.ecx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 802cbf: movsx eax, word ptr [ecx + 0x382a]
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 802cc6: movsx edx, dl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 802cc9: lea eax, [eax + eax*4]
        R.eax = (((R.edx + R.eax * 2) | 0)) | 0; // 802ccc: lea eax, [edx + eax*2]
        R.m.w32(((R.ecx + R.eax * 4 + 0x26250a) | 0) >>> 0, 0x1); // 802ccf: mov dword ptr [ecx + eax*4 + 0x26250a], 1
        pc = 0x802cda; continue;
      case 0x802cda:
        return R.ret(2); // 802cda: ret 8
      default: throw new Error(`f_802cb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
