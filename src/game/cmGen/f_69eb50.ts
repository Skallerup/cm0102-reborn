// 0x69eb50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 544820=1, 5a0590=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_69eb50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x69eb50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x69eb50:
        R.push((R.esi >>> 0)); // 69eb50: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 69eb51: mov esi, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 69eb55: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 69eb56: mov edi, ecx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 69eb58: test esi, esi
        if (R.zf) { pc = 0x69ebae; continue; } // 69eb5a: je 0x69ebae
        pc = 0x69eb5c; continue;
      case 0x69eb5c:
        R.push((R.esi >>> 0)); // 69eb5c: push esi
        R.call(0x544820, { n: 1, thisEcx: false, calleeClean: false }); // 69eb5d: call 0x544820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69eb62: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69eb65: test al, al
        if (R.zf) { pc = 0x69ebae; continue; } // 69eb67: je 0x69ebae
        pc = 0x69eb69; continue;
      case 0x69eb69:
        R.push((R.esi >>> 0)); // 69eb69: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69eb6a: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69eb6f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69eb72: test eax, eax
        if (!R.zf) { pc = 0x69ebae; continue; } // 69eb74: jne 0x69ebae
        pc = 0x69eb76; continue;
      case 0x69eb76:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 69eb76: mov ecx, dword ptr [0xae2a38]
        R.push((R.esi >>> 0)); // 69eb7c: push esi
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 69eb7d: call 0x5a0590
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69eb82: mov ecx, dword ptr [esi]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 69eb84: lea edx, [ecx + ecx*8]
        R.ecx = (((R.ecx + R.edx * 8) | 0)) | 0; // 69eb87: lea ecx, [ecx + edx*8]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69eb8a: mov edx, dword ptr [edi]
        R.sub(R.m.u16(((R.ecx + R.edx + 0x8) | 0) >>> 0), 0xbb8, 16); // 69eb8c: cmp word ptr [ecx + edx + 8], 0xbb8
        if (!R.cL) { pc = 0x69ebae; continue; } // 69eb93: jge 0x69ebae
        pc = 0x69eb95; continue;
      case 0x69eb95:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69eb95: test eax, eax
        if (R.zf) { pc = 0x69ebae; continue; } // 69eb97: je 0x69ebae
        pc = 0x69eb99; continue;
      case 0x69eb99:
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 69eb99: mov ecx, dword ptr [eax + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 69eb9c: test ecx, ecx
        if (!R.cLE) { pc = 0x69ebae; continue; } // 69eb9e: jg 0x69ebae
        pc = 0x69eba0; continue;
      case 0x69eba0:
        if (R.cL) { pc = 0x69eba7; continue; } // 69eba0: jl 0x69eba7
        pc = 0x69eba2; continue;
      case 0x69eba2:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0x0, 32); // 69eba2: cmp dword ptr [eax], 0
        if (!R.cf) { pc = 0x69ebae; continue; } // 69eba5: jae 0x69ebae
        pc = 0x69eba7; continue;
      case 0x69eba7:
        R.edi = (R.pop()) | 0; // 69eba7: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 69eba8: mov al, 1
        R.esi = (R.pop()) | 0; // 69ebaa: pop esi
        return R.ret(1); // 69ebab: ret 4
      case 0x69ebae:
        R.edi = (R.pop()) | 0; // 69ebae: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 69ebaf: xor al, al
        R.esi = (R.pop()) | 0; // 69ebb1: pop esi
        return R.ret(1); // 69ebb2: ret 4
      default: throw new Error(`f_69eb50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
