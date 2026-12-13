// 0x547870 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_547870(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x547870;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x547870:
        R.push((R.esi >>> 0)); // 547870: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 547871: mov esi, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 547875: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 547876: test esi, esi
        if (R.zf) { pc = 0x54793d; continue; } // 547878: je 0x54793d
        pc = 0x54787e; continue;
      case 0x54787e:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 54787e: mov edi, dword ptr [esp + 0x10]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 547882: test edi, edi
        if (R.zf) { pc = 0x54793d; continue; } // 547884: je 0x54793d
        pc = 0x54788a; continue;
      case 0x54788a:
        R.edx = (R.m.u32(((R.esi + 0x9b) | 0) >>> 0)) | 0; // 54788a: mov edx, dword ptr [esi + 0x9b]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 547890: cmp edx, edi
        if (R.zf) { pc = 0x54793d; continue; } // 547892: je 0x54793d
        pc = 0x547898; continue;
      case 0x547898:
        R.ecx = (R.m.u32(((R.esi + 0x9f) | 0) >>> 0)) | 0; // 547898: mov ecx, dword ptr [esi + 0x9f]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 54789e: cmp ecx, edi
        if (R.zf) { pc = 0x54793d; continue; } // 5478a0: je 0x54793d
        pc = 0x5478a6; continue;
      case 0x5478a6:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 5478a6: mov eax, dword ptr [esi + 0xa3]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5478ac: cmp eax, edi
        if (R.zf) { pc = 0x54793d; continue; } // 5478ae: je 0x54793d
        pc = 0x5478b4; continue;
      case 0x5478b4:
        R.sub(R.m.u32(((R.esi + 0xa7) | 0) >>> 0), (R.edi >>> 0), 32); // 5478b4: cmp dword ptr [esi + 0xa7], edi
        if (!R.zf) { pc = 0x5478c9; continue; } // 5478ba: jne 0x5478c9
        pc = 0x5478bc; continue;
      case 0x5478bc:
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, 0x0); // 5478bc: mov dword ptr [esi + 0xa7], 0
        R.edi = (R.pop()) | 0; // 5478c6: pop edi
        R.esi = (R.pop()) | 0; // 5478c7: pop esi
        return R.ret(0); // 5478c8: ret 
      case 0x5478c9:
        R.sub(R.m.u32(((R.esi + 0xab) | 0) >>> 0), (R.edi >>> 0), 32); // 5478c9: cmp dword ptr [esi + 0xab], edi
        if (!R.zf) { pc = 0x5478de; continue; } // 5478cf: jne 0x5478de
        pc = 0x5478d1; continue;
      case 0x5478d1:
        R.m.w32(((R.esi + 0xab) | 0) >>> 0, 0x0); // 5478d1: mov dword ptr [esi + 0xab], 0
        R.edi = (R.pop()) | 0; // 5478db: pop edi
        R.esi = (R.pop()) | 0; // 5478dc: pop esi
        return R.ret(0); // 5478dd: ret 
      case 0x5478de:
        R.sub(R.m.u32(((R.esi + 0xaf) | 0) >>> 0), (R.edi >>> 0), 32); // 5478de: cmp dword ptr [esi + 0xaf], edi
        if (!R.zf) { pc = 0x5478f3; continue; } // 5478e4: jne 0x5478f3
        pc = 0x5478e6; continue;
      case 0x5478e6:
        R.m.w32(((R.esi + 0xaf) | 0) >>> 0, 0x0); // 5478e6: mov dword ptr [esi + 0xaf], 0
        R.edi = (R.pop()) | 0; // 5478f0: pop edi
        R.esi = (R.pop()) | 0; // 5478f1: pop esi
        return R.ret(0); // 5478f2: ret 
      case 0x5478f3:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5478f3: test edx, edx
        if (R.zf) { pc = 0x547937; continue; } // 5478f5: je 0x547937
        pc = 0x5478f7; continue;
      case 0x5478f7:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5478f7: test ecx, ecx
        if (!R.zf) { pc = 0x547904; continue; } // 5478f9: jne 0x547904
        pc = 0x5478fb; continue;
      case 0x5478fb:
        R.m.w32(((R.esi + 0x9f) | 0) >>> 0, (R.edi >>> 0)); // 5478fb: mov dword ptr [esi + 0x9f], edi
        R.edi = (R.pop()) | 0; // 547901: pop edi
        R.esi = (R.pop()) | 0; // 547902: pop esi
        return R.ret(0); // 547903: ret 
      case 0x547904:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 547904: test eax, eax
        if (!R.zf) { pc = 0x547911; continue; } // 547906: jne 0x547911
        pc = 0x547908; continue;
      case 0x547908:
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.edi >>> 0)); // 547908: mov dword ptr [esi + 0xa3], edi
        R.edi = (R.pop()) | 0; // 54790e: pop edi
        R.esi = (R.pop()) | 0; // 54790f: pop esi
        return R.ret(0); // 547910: ret 
      case 0x547911:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 547911: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 547915: test eax, eax
        if (R.zf) { pc = 0x54793d; continue; } // 547917: je 0x54793d
        pc = 0x547919; continue;
      case 0x547919:
        R.push(0x3); // 547919: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 54791b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 547920: add esp, 4
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 547923: sub eax, 0
        if (R.zf) { pc = 0x547937; continue; } // 547926: je 0x547937
        pc = 0x547928; continue;
      case 0x547928:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 547928: dec eax
        if (R.zf) { pc = 0x5478fb; continue; } // 547929: je 0x5478fb
        pc = 0x54792b; continue;
      case 0x54792b:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54792b: dec eax
        if (!R.zf) { pc = 0x54793d; continue; } // 54792c: jne 0x54793d
        pc = 0x54792e; continue;
      case 0x54792e:
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.edi >>> 0)); // 54792e: mov dword ptr [esi + 0xa3], edi
        R.edi = (R.pop()) | 0; // 547934: pop edi
        R.esi = (R.pop()) | 0; // 547935: pop esi
        return R.ret(0); // 547936: ret 
      case 0x547937:
        R.m.w32(((R.esi + 0x9b) | 0) >>> 0, (R.edi >>> 0)); // 547937: mov dword ptr [esi + 0x9b], edi
        pc = 0x54793d; continue;
      case 0x54793d:
        R.edi = (R.pop()) | 0; // 54793d: pop edi
        R.esi = (R.pop()) | 0; // 54793e: pop esi
        return R.ret(0); // 54793f: ret 
      default: throw new Error(`f_547870: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
