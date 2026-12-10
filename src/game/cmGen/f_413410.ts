// 0x413410 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 58e330=0t, 7682b0=0t, 944c94=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_413410(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x413410;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x413410:
        R.push((R.ebx >>> 0)); // 413410: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 413411: mov ebx, ecx
        R.push((R.esi >>> 0)); // 413413: push esi
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 413414: mov eax, dword ptr [ebx + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413417: test eax, eax
        if (R.zf) { pc = 0x41344d; continue; } // 413419: je 0x41344d
        pc = 0x41341b; continue;
      case 0x41341b:
        R.push((R.edi >>> 0)); // 41341b: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 41341c: xor edi, edi
        pc = 0x41341e; continue;
      case 0x41341e:
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 41341e: mov eax, dword ptr [ebx + 8]
        R.esi = (R.m.u32(((R.edi + R.eax) | 0) >>> 0)) | 0; // 413421: mov esi, dword ptr [edi + eax]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 413424: test esi, esi
        if (R.zf) { pc = 0x413438; continue; } // 413426: je 0x413438
        pc = 0x413428; continue;
      case 0x413428:
        R.ecx = ((R.esi >>> 0)) | 0; // 413428: mov ecx, esi
        R.call(0x7682b0, { n: 0, thisEcx: true, calleeClean: false }); // 41342a: call 0x7682b0
        R.push((R.esi >>> 0)); // 41342f: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 413430: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413435: add esp, 4
        pc = 0x413438; continue;
      case 0x413438:
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 413438: add edi, 4
        R.sub((R.edi >>> 0), 0x78, 32); // 41343b: cmp edi, 0x78
        if (R.cL) { pc = 0x41341e; continue; } // 41343e: jl 0x41341e
        pc = 0x413440; continue;
      case 0x413440:
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 413440: mov ecx, dword ptr [ebx + 8]
        R.push((R.ecx >>> 0)); // 413443: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 413444: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413449: add esp, 4
        R.edi = (R.pop()) | 0; // 41344c: pop edi
        pc = 0x41344d; continue;
      case 0x41344d:
        R.esi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 41344d: mov esi, dword ptr [ebx]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 41344f: test esi, esi
        if (R.zf) { pc = 0x413463; continue; } // 413451: je 0x413463
        pc = 0x413453; continue;
      case 0x413453:
        R.ecx = ((R.esi >>> 0)) | 0; // 413453: mov ecx, esi
        R.call(0x58e330, { n: 0, thisEcx: true, calleeClean: false }); // 413455: call 0x58e330
        R.push((R.esi >>> 0)); // 41345a: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 41345b: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413460: add esp, 4
        pc = 0x413463; continue;
      case 0x413463:
        R.esi = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 413463: mov esi, dword ptr [ebx + 4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 413466: test esi, esi
        if (R.zf) { pc = 0x41347a; continue; } // 413468: je 0x41347a
        pc = 0x41346a; continue;
      case 0x41346a:
        R.ecx = ((R.esi >>> 0)) | 0; // 41346a: mov ecx, esi
        R.call(0x58e330, { n: 0, thisEcx: true, calleeClean: false }); // 41346c: call 0x58e330
        R.push((R.esi >>> 0)); // 413471: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 413472: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413477: add esp, 4
        pc = 0x41347a; continue;
      case 0x41347a:
        R.esi = (R.m.u32(((R.ebx + 0x10) | 0) >>> 0)) | 0; // 41347a: mov esi, dword ptr [ebx + 0x10]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 41347d: test esi, esi
        if (R.zf) { pc = 0x413491; continue; } // 41347f: je 0x413491
        pc = 0x413481; continue;
      case 0x413481:
        R.ecx = ((R.esi >>> 0)) | 0; // 413481: mov ecx, esi
        R.call(0x58e330, { n: 0, thisEcx: true, calleeClean: false }); // 413483: call 0x58e330
        R.push((R.esi >>> 0)); // 413488: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 413489: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41348e: add esp, 4
        pc = 0x413491; continue;
      case 0x413491:
        R.esi = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 413491: mov esi, dword ptr [ebx + 0xc]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 413494: test esi, esi
        if (R.zf) { pc = 0x4134a8; continue; } // 413496: je 0x4134a8
        pc = 0x413498; continue;
      case 0x413498:
        R.ecx = ((R.esi >>> 0)) | 0; // 413498: mov ecx, esi
        R.call(0x58e330, { n: 0, thisEcx: true, calleeClean: false }); // 41349a: call 0x58e330
        R.push((R.esi >>> 0)); // 41349f: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 4134a0: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4134a5: add esp, 4
        pc = 0x4134a8; continue;
      case 0x4134a8:
        R.ebx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 4134a8: mov ebx, dword ptr [ebx + 0x14]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 4134ab: test ebx, ebx
        if (R.zf) { pc = 0x4134b8; continue; } // 4134ad: je 0x4134b8
        pc = 0x4134af; continue;
      case 0x4134af:
        R.push((R.ebx >>> 0)); // 4134af: push ebx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 4134b0: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4134b5: add esp, 4
        pc = 0x4134b8; continue;
      case 0x4134b8:
        R.esi = (R.pop()) | 0; // 4134b8: pop esi
        R.ebx = (R.pop()) | 0; // 4134b9: pop ebx
        return R.ret(0); // 4134ba: ret 
      default: throw new Error(`f_413410: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
