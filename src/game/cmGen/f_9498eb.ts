// 0x9498eb – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9498eb(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9498eb;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9498eb:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 9498eb: mov eax, dword ptr [esp + 4]
        R.edx = (0xad6d58) | 0; // 9498ef: mov edx, 0xad6d58
        R.push((R.esi >>> 0)); // 9498f4: push esi
        R.ecx = ((R.edx >>> 0)) | 0; // 9498f5: mov ecx, edx
        pc = 0x9498f7; continue;
      case 0x9498f7:
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0x10) | 0) >>> 0), 32); // 9498f7: cmp eax, dword ptr [ecx + 0x10]
        if (R.cBE) { pc = 0x949901; continue; } // 9498fa: jbe 0x949901
        pc = 0x9498fc; continue;
      case 0x9498fc:
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0x14) | 0) >>> 0), 32); // 9498fc: cmp eax, dword ptr [ecx + 0x14]
        if (R.cf) { pc = 0x949909; continue; } // 9498ff: jb 0x949909
        pc = 0x949901; continue;
      case 0x949901:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 949901: mov ecx, dword ptr [ecx]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 949903: cmp ecx, edx
        if (R.zf) { pc = 0x94993e; continue; } // 949905: je 0x94993e
        pc = 0x949907; continue;
      case 0x949907:
        pc = 0x9498f7; continue; // 949907: jmp 0x9498f7
      case 0x949909:
        R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8); // 949909: test al, 0xf
        if (!R.zf) { pc = 0x94993e; continue; } // 94990b: jne 0x94993e
        pc = 0x94990d; continue;
      case 0x94990d:
        R.esi = ((R.eax >>> 0)) | 0; // 94990d: mov esi, eax
        R.edx = (0x100) | 0; // 94990f: mov edx, 0x100
        R.esi = (R.logic((R.esi >>> 0) & 0xfff, 32)) | 0; // 949914: and esi, 0xfff
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 94991a: cmp esi, edx
        if (R.cf) { pc = 0x94993e; continue; } // 94991c: jb 0x94993e
        pc = 0x94991e; continue;
      case 0x94991e:
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 94991e: mov esi, dword ptr [esp + 0xc]
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 949922: mov dword ptr [esi], ecx
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 949924: mov esi, dword ptr [esp + 0x10]
        R.ecx = ((R.eax >>> 0)) | 0; // 949928: mov ecx, eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.logic(((R.ecx >>> 0) & 0xffff) & 0xf000, 16)) & 0xffff) << 0)) | 0; // 94992a: and cx, 0xf000
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 94992f: sub eax, ecx
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 949931: mov dword ptr [esi], ecx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 949933: sub eax, edx
        R.esi = (R.pop()) | 0; // 949935: pop esi
        R.eax = (R.sar((R.eax >>> 0), 0x4, 32)) | 0; // 949936: sar eax, 4
        R.eax = (((R.eax + R.ecx + 0x8) | 0)) | 0; // 949939: lea eax, [eax + ecx + 8]
        return R.ret(0); // 94993d: ret 
      case 0x94993e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 94993e: xor eax, eax
        R.esi = (R.pop()) | 0; // 949940: pop esi
        return R.ret(0); // 949941: ret 
      default: throw new Error(`f_9498eb: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
