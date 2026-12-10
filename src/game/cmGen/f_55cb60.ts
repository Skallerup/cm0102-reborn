// 0x55cb60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_55cb60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x55cb60;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x55cb60:
        R.push((R.ebx >>> 0)); // 55cb60: push ebx
        R.push((R.ebp >>> 0)); // 55cb61: push ebp
        R.edx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 55cb62: mov edx, dword ptr [ecx + 0x14]
        R.push((R.esi >>> 0)); // 55cb65: push esi
        R.push((R.edi >>> 0)); // 55cb66: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 55cb67: mov edi, dword ptr [esp + 0x14]
        R.esi = (((R.ecx + 0x1c) | 0)) | 0; // 55cb6b: lea esi, [ecx + 0x1c]
        R.eax = (((R.edi * 8) | 0)) | 0; // 55cb6e: lea eax, [edi*8]
        R.ecx = (R.m.u32(((R.esi + 0x2) | 0) >>> 0)) | 0; // 55cb75: mov ecx, dword ptr [esi + 2]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 55cb78: sub eax, edi
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 55cb7a: mov dword ptr [esi + 0xa], ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 55cb7d: mov ecx, esi
        R.ebp = (((R.edi + R.eax * 4) | 0)) | 0; // 55cb7f: lea ebp, [edi + eax*4]
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 55cb82: add ebp, edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 55cb84: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55cb89: test eax, eax
        if (R.zf) { pc = 0x55cbac; continue; } // 55cb8b: je 0x55cbac
        pc = 0x55cb8d; continue;
      case 0x55cb8d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55cb8d: mov bl, byte ptr [esp + 0x18]
        pc = 0x55cb91; continue;
      case 0x55cb91:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55cb91: mov cl, byte ptr [ebp + 0x1c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 55cb94: test cl, cl
        if (R.cLE) { pc = 0x55cbac; continue; } // 55cb96: jle 0x55cbac
        pc = 0x55cb98; continue;
      case 0x55cb98:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edi >>> 0), 32); // 55cb98: cmp dword ptr [eax], edi
        if (!R.zf) { pc = 0x55cba1; continue; } // 55cb9a: jne 0x55cba1
        pc = 0x55cb9c; continue;
      case 0x55cb9c:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 55cb9c: cmp byte ptr [eax + 4], bl
        if (R.zf) { pc = 0x55cbae; continue; } // 55cb9f: je 0x55cbae
        pc = 0x55cba1; continue;
      case 0x55cba1:
        R.ecx = ((R.esi >>> 0)) | 0; // 55cba1: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 55cba3: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55cba8: test eax, eax
        if (!R.zf) { pc = 0x55cb91; continue; } // 55cbaa: jne 0x55cb91
        pc = 0x55cbac; continue;
      case 0x55cbac:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55cbac: xor eax, eax
        pc = 0x55cbae; continue;
      case 0x55cbae:
        R.edi = (R.pop()) | 0; // 55cbae: pop edi
        R.esi = (R.pop()) | 0; // 55cbaf: pop esi
        R.ebp = (R.pop()) | 0; // 55cbb0: pop ebp
        R.ebx = (R.pop()) | 0; // 55cbb1: pop ebx
        return R.ret(2); // 55cbb2: ret 8
      default: throw new Error(`f_55cb60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
