// 0x76d430 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76d430(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76d430;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x76d430:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 76d430: mov edx, dword ptr [esp + 0xc]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 76d434: sub esp, 0x200
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 76d43a: test edx, edx
        R.push((R.esi >>> 0)); // 76d43c: push esi
        if (R.zf) { pc = 0x76d4ef; continue; } // 76d43d: je 0x76d4ef
        pc = 0x76d443; continue;
      case 0x76d443:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 76d443: mov ecx, dword ptr [esp + 0x214]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 76d44a: test ecx, ecx
        if (R.zf) { pc = 0x76d4ef; continue; } // 76d44c: je 0x76d4ef
        pc = 0x76d452; continue;
      case 0x76d452:
        R.eax = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 76d452: mov eax, dword ptr [esp + 0x208]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76d459: test eax, eax
        if (R.zf) { pc = 0x76d4c0; continue; } // 76d45b: je 0x76d4c0
        pc = 0x76d45d; continue;
      case 0x76d45d:
        R.eax = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 76d45d: mov eax, dword ptr [eax + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76d460: test eax, eax
        if (R.zf) { pc = 0x76d4c0; continue; } // 76d462: je 0x76d4c0
        pc = 0x76d464; continue;
      case 0x76d464:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76d464: mov eax, dword ptr [eax]
        R.esi = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 76d466: mov esi, dword ptr [0x9cf79c]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 76d46c: cmp eax, esi
        if (R.zf) { pc = 0x76d4b0; continue; } // 76d46e: je 0x76d4b0
        pc = 0x76d470; continue;
      case 0x76d470:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a0) | 0) >>> 0), 32); // 76d470: cmp eax, dword ptr [0x9cf7a0]
        if (R.zf) { pc = 0x76d4b0; continue; } // 76d476: je 0x76d4b0
        pc = 0x76d478; continue;
      case 0x76d478:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a4) | 0) >>> 0), 32); // 76d478: cmp eax, dword ptr [0x9cf7a4]
        if (R.zf) { pc = 0x76d4b0; continue; } // 76d47e: je 0x76d4b0
        pc = 0x76d480; continue;
      case 0x76d480:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a8) | 0) >>> 0), 32); // 76d480: cmp eax, dword ptr [0x9cf7a8]
        if (R.zf) { pc = 0x76d4b0; continue; } // 76d486: je 0x76d4b0
        pc = 0x76d488; continue;
      case 0x76d488:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7ac) | 0) >>> 0), 32); // 76d488: cmp eax, dword ptr [0x9cf7ac]
        if (R.zf) { pc = 0x76d4b0; continue; } // 76d48e: je 0x76d4b0
        pc = 0x76d490; continue;
      case 0x76d490:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf790) | 0) >>> 0), 32); // 76d490: cmp eax, dword ptr [0x9cf790]
        if (R.zf) { pc = 0x76d4b0; continue; } // 76d496: je 0x76d4b0
        pc = 0x76d498; continue;
      case 0x76d498:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf8a0) | 0) >>> 0), 32); // 76d498: cmp eax, dword ptr [0x9cf8a0]
        if (R.zf) { pc = 0x76d4b0; continue; } // 76d49e: je 0x76d4b0
        pc = 0x76d4a0; continue;
      case 0x76d4a0:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf78c) | 0) >>> 0), 32); // 76d4a0: cmp eax, dword ptr [0x9cf78c]
        if (R.zf) { pc = 0x76d4b0; continue; } // 76d4a6: je 0x76d4b0
        pc = 0x76d4a8; continue;
      case 0x76d4a8:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf964) | 0) >>> 0), 32); // 76d4a8: cmp eax, dword ptr [0x9cf964]
        if (!R.zf) { pc = 0x76d4c0; continue; } // 76d4ae: jne 0x76d4c0
        pc = 0x76d4b0; continue;
      case 0x76d4b0:
        R.m.w8(((R.edx) | 0) >>> 0, 0x17); // 76d4b0: mov byte ptr [edx], 0x17
        R.m.w8(((R.ecx) | 0) >>> 0, 0x17); // 76d4b3: mov byte ptr [ecx], 0x17
        R.esi = (R.pop()) | 0; // 76d4b6: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 76d4b7: add esp, 0x200
        return R.ret(4); // 76d4bd: ret 0x10
      case 0x76d4c0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76d4c0: mov al, byte ptr [esp + 0x20c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76d4c7: test al, al
        if (R.zf) { pc = 0x76d4df; continue; } // 76d4c9: je 0x76d4df
        pc = 0x76d4cb; continue;
      case 0x76d4cb:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 76d4cb: cmp al, 2
        if (R.zf) { pc = 0x76d4df; continue; } // 76d4cd: je 0x76d4df
        pc = 0x76d4cf; continue;
      case 0x76d4cf:
        R.m.w8(((R.edx) | 0) >>> 0, 0x18); // 76d4cf: mov byte ptr [edx], 0x18
        R.m.w8(((R.ecx) | 0) >>> 0, 0x16); // 76d4d2: mov byte ptr [ecx], 0x16
        R.esi = (R.pop()) | 0; // 76d4d5: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 76d4d6: add esp, 0x200
        return R.ret(4); // 76d4dc: ret 0x10
      case 0x76d4df:
        R.m.w8(((R.edx) | 0) >>> 0, 0x1a); // 76d4df: mov byte ptr [edx], 0x1a
        R.m.w8(((R.ecx) | 0) >>> 0, 0x16); // 76d4e2: mov byte ptr [ecx], 0x16
        R.esi = (R.pop()) | 0; // 76d4e5: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 76d4e6: add esp, 0x200
        return R.ret(4); // 76d4ec: ret 0x10
      case 0x76d4ef:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 76d4ef: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 76d4f3: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 76d4fa: push eax
        R.push((R.ecx >>> 0)); // 76d4fb: push ecx
        R.push(0x0); // 76d4fc: push 0
        R.push(0x0); // 76d4fe: push 0
        R.push(0xa5b2a4); // 76d500: push 0xa5b2a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 76d505: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 76d50a: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 76d50d: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 76d511: lea eax, [esp + 0x104]
        R.push(0x7da); // 76d518: push 0x7da
        R.push((R.edx >>> 0)); // 76d51d: push edx
        R.push((R.eax >>> 0)); // 76d51e: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 76d51f: call 0x90d130
        R.push((R.eax >>> 0)); // 76d524: push eax
        R.push(0x9870e8); // 76d525: push 0x9870e8
        R.push(0xae24d0); // 76d52a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 76d52f: call 0x944c9f
        R.push(0x0); // 76d534: push 0
        R.push(0xae24d0); // 76d536: push 0xae24d0
        R.push(0x9870e0); // 76d53b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 76d540: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 76d545: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 76d548: mov dword ptr [0xb67a34], 0
        R.esi = (R.pop()) | 0; // 76d552: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 76d553: add esp, 0x200
        return R.ret(4); // 76d559: ret 0x10
      default: throw new Error(`f_76d430: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
