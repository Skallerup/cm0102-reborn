// 0x4b0700 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4b0700(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4b0700;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4b0700:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4b0700: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((0x9cf6b0) | 0) >>> 0)) | 0; // 4b0704: mov ecx, dword ptr [0x9cf6b0]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4b070a: cmp eax, ecx
        if (R.zf) { pc = 0x4b0772; continue; } // 4b070c: je 0x4b0772
        pc = 0x4b070e; continue;
      case 0x4b070e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf5d8) | 0) >>> 0), 32); // 4b070e: cmp eax, dword ptr [0x9cf5d8]
        if (R.zf) { pc = 0x4b0772; continue; } // 4b0714: je 0x4b0772
        pc = 0x4b0716; continue;
      case 0x4b0716:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf548) | 0) >>> 0), 32); // 4b0716: cmp eax, dword ptr [0x9cf548]
        if (R.zf) { pc = 0x4b0772; continue; } // 4b071c: je 0x4b0772
        pc = 0x4b071e; continue;
      case 0x4b071e:
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 4b071e: mov edx, dword ptr [0xae23d0]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 4b0724: lea ecx, [eax + eax*2]
        R.push((R.esi >>> 0)); // 4b0727: push esi
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 4b0728: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 4b072b: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4b072e: sub ecx, eax
        R.esi = (R.m.u32(((R.ecx + R.edx + 0x5d) | 0) >>> 0)) | 0; // 4b0730: mov esi, dword ptr [ecx + edx + 0x5d]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4b0734: test esi, esi
        R.esi = (R.pop()) | 0; // 4b0736: pop esi
        if (!R.zf) { pc = 0x4b073c; continue; } // 4b0737: jne 0x4b073c
        pc = 0x4b0739; continue;
      case 0x4b0739:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4b0739: xor eax, eax
        return R.ret(0); // 4b073b: ret 
      case 0x4b073c:
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 4b073c: mov ecx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 4b0742: mov eax, dword ptr [ecx + eax*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4b0745: test eax, eax
        if (R.zf) { pc = 0x4b076f; continue; } // 4b0747: je 0x4b076f
        pc = 0x4b0749; continue;
      case 0x4b0749:
        R.sub(R.m.u8(((R.eax + 0x43) | 0) >>> 0), 0x2, 8); // 4b0749: cmp byte ptr [eax + 0x43], 2
        if (!R.zf) { pc = 0x4b076f; continue; } // 4b074d: jne 0x4b076f
        pc = 0x4b074f; continue;
      case 0x4b074f:
        R.sub(R.m.u16(((R.eax + 0x3e) | 0) >>> 0), 0x0, 16); // 4b074f: cmp word ptr [eax + 0x3e], 0
        if (R.zf) { pc = 0x4b076f; continue; } // 4b0754: je 0x4b076f
        pc = 0x4b0756; continue;
      case 0x4b0756:
        R.ecx = (R.m.u32(((R.eax + 0xb1) | 0) >>> 0)) | 0; // 4b0756: mov ecx, dword ptr [eax + 0xb1]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4b075c: test ecx, ecx
        if (R.zf) { pc = 0x4b076f; continue; } // 4b075e: je 0x4b076f
        pc = 0x4b0760; continue;
      case 0x4b0760:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4b0760: mov ecx, dword ptr [ecx]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4b0762: mov eax, dword ptr [eax + 4]
        R.sub(R.m.u32(((R.ecx + 0x57) | 0) >>> 0), (R.eax >>> 0), 32); // 4b0765: cmp dword ptr [ecx + 0x57], eax
        if (R.zf) { pc = 0x4b0772; continue; } // 4b0768: je 0x4b0772
        pc = 0x4b076a; continue;
      case 0x4b076a:
        R.sub(R.m.u32(((R.ecx + 0x60) | 0) >>> 0), (R.eax >>> 0), 32); // 4b076a: cmp dword ptr [ecx + 0x60], eax
        if (R.zf) { pc = 0x4b0772; continue; } // 4b076d: je 0x4b0772
        pc = 0x4b076f; continue;
      case 0x4b076f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4b076f: xor eax, eax
        return R.ret(0); // 4b0771: ret 
      case 0x4b0772:
        R.eax = (0x1) | 0; // 4b0772: mov eax, 1
        return R.ret(0); // 4b0777: ret 
      default: throw new Error(`f_4b0700: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
