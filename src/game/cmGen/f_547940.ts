// 0x547940 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_547940(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x547940;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x547940:
        R.push((R.esi >>> 0)); // 547940: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 547941: mov esi, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 547945: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 547946: test esi, esi
        if (R.zf) { pc = 0x547a0d; continue; } // 547948: je 0x547a0d
        pc = 0x54794e; continue;
      case 0x54794e:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 54794e: mov edi, dword ptr [esp + 0x10]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 547952: test edi, edi
        if (R.zf) { pc = 0x547a0d; continue; } // 547954: je 0x547a0d
        pc = 0x54795a; continue;
      case 0x54795a:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 54795a: mov edx, dword ptr [esi + 0xa7]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 547960: cmp edx, edi
        if (R.zf) { pc = 0x547a0d; continue; } // 547962: je 0x547a0d
        pc = 0x547968; continue;
      case 0x547968:
        R.ecx = (R.m.u32(((R.esi + 0xab) | 0) >>> 0)) | 0; // 547968: mov ecx, dword ptr [esi + 0xab]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 54796e: cmp ecx, edi
        if (R.zf) { pc = 0x547a0d; continue; } // 547970: je 0x547a0d
        pc = 0x547976; continue;
      case 0x547976:
        R.eax = (R.m.u32(((R.esi + 0xaf) | 0) >>> 0)) | 0; // 547976: mov eax, dword ptr [esi + 0xaf]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 54797c: cmp eax, edi
        if (R.zf) { pc = 0x547a0d; continue; } // 54797e: je 0x547a0d
        pc = 0x547984; continue;
      case 0x547984:
        R.sub(R.m.u32(((R.esi + 0x9b) | 0) >>> 0), (R.edi >>> 0), 32); // 547984: cmp dword ptr [esi + 0x9b], edi
        if (!R.zf) { pc = 0x547999; continue; } // 54798a: jne 0x547999
        pc = 0x54798c; continue;
      case 0x54798c:
        R.m.w32(((R.esi + 0x9b) | 0) >>> 0, 0x0); // 54798c: mov dword ptr [esi + 0x9b], 0
        R.edi = (R.pop()) | 0; // 547996: pop edi
        R.esi = (R.pop()) | 0; // 547997: pop esi
        return R.ret(0); // 547998: ret 
      case 0x547999:
        R.sub(R.m.u32(((R.esi + 0x9f) | 0) >>> 0), (R.edi >>> 0), 32); // 547999: cmp dword ptr [esi + 0x9f], edi
        if (!R.zf) { pc = 0x5479ae; continue; } // 54799f: jne 0x5479ae
        pc = 0x5479a1; continue;
      case 0x5479a1:
        R.m.w32(((R.esi + 0x9f) | 0) >>> 0, 0x0); // 5479a1: mov dword ptr [esi + 0x9f], 0
        R.edi = (R.pop()) | 0; // 5479ab: pop edi
        R.esi = (R.pop()) | 0; // 5479ac: pop esi
        return R.ret(0); // 5479ad: ret 
      case 0x5479ae:
        R.sub(R.m.u32(((R.esi + 0xa3) | 0) >>> 0), (R.edi >>> 0), 32); // 5479ae: cmp dword ptr [esi + 0xa3], edi
        if (!R.zf) { pc = 0x5479c3; continue; } // 5479b4: jne 0x5479c3
        pc = 0x5479b6; continue;
      case 0x5479b6:
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, 0x0); // 5479b6: mov dword ptr [esi + 0xa3], 0
        R.edi = (R.pop()) | 0; // 5479c0: pop edi
        R.esi = (R.pop()) | 0; // 5479c1: pop esi
        return R.ret(0); // 5479c2: ret 
      case 0x5479c3:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5479c3: test edx, edx
        if (R.zf) { pc = 0x547a07; continue; } // 5479c5: je 0x547a07
        pc = 0x5479c7; continue;
      case 0x5479c7:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5479c7: test ecx, ecx
        if (!R.zf) { pc = 0x5479d4; continue; } // 5479c9: jne 0x5479d4
        pc = 0x5479cb; continue;
      case 0x5479cb:
        R.m.w32(((R.esi + 0xab) | 0) >>> 0, (R.edi >>> 0)); // 5479cb: mov dword ptr [esi + 0xab], edi
        R.edi = (R.pop()) | 0; // 5479d1: pop edi
        R.esi = (R.pop()) | 0; // 5479d2: pop esi
        return R.ret(0); // 5479d3: ret 
      case 0x5479d4:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5479d4: test eax, eax
        if (!R.zf) { pc = 0x5479e1; continue; } // 5479d6: jne 0x5479e1
        pc = 0x5479d8; continue;
      case 0x5479d8:
        R.m.w32(((R.esi + 0xaf) | 0) >>> 0, (R.edi >>> 0)); // 5479d8: mov dword ptr [esi + 0xaf], edi
        R.edi = (R.pop()) | 0; // 5479de: pop edi
        R.esi = (R.pop()) | 0; // 5479df: pop esi
        return R.ret(0); // 5479e0: ret 
      case 0x5479e1:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5479e1: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5479e5: test eax, eax
        if (R.zf) { pc = 0x547a0d; continue; } // 5479e7: je 0x547a0d
        pc = 0x5479e9; continue;
      case 0x5479e9:
        R.push(0x3); // 5479e9: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5479eb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5479f0: add esp, 4
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 5479f3: sub eax, 0
        if (R.zf) { pc = 0x547a07; continue; } // 5479f6: je 0x547a07
        pc = 0x5479f8; continue;
      case 0x5479f8:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5479f8: dec eax
        if (R.zf) { pc = 0x5479cb; continue; } // 5479f9: je 0x5479cb
        pc = 0x5479fb; continue;
      case 0x5479fb:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5479fb: dec eax
        if (!R.zf) { pc = 0x547a0d; continue; } // 5479fc: jne 0x547a0d
        pc = 0x5479fe; continue;
      case 0x5479fe:
        R.m.w32(((R.esi + 0xaf) | 0) >>> 0, (R.edi >>> 0)); // 5479fe: mov dword ptr [esi + 0xaf], edi
        R.edi = (R.pop()) | 0; // 547a04: pop edi
        R.esi = (R.pop()) | 0; // 547a05: pop esi
        return R.ret(0); // 547a06: ret 
      case 0x547a07:
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.edi >>> 0)); // 547a07: mov dword ptr [esi + 0xa7], edi
        pc = 0x547a0d; continue;
      case 0x547a0d:
        R.edi = (R.pop()) | 0; // 547a0d: pop edi
        R.esi = (R.pop()) | 0; // 547a0e: pop esi
        return R.ret(0); // 547a0f: ret 
      default: throw new Error(`f_547940: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
