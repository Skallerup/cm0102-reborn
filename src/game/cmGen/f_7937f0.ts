// 0x7937f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4a30=1tc, 8e8a60=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7937f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7937f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7937f0:
        R.push((R.ebx >>> 0)); // 7937f0: push ebx
        R.ebx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7937f1: mov ebx, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 7937f5: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7937f6: mov esi, dword ptr [esp + 0xc]
        R.eax = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 7937fa: mov eax, dword ptr [ebx + 0x14]
        R.push((R.edi >>> 0)); // 7937fd: push edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7937fe: test eax, eax
        R.edi = ((R.ecx >>> 0)) | 0; // 793800: mov edi, ecx
        if (R.zf) { pc = 0x793855; continue; } // 793802: je 0x793855
        pc = 0x793804; continue;
      case 0x793804:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 793804: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf8c0) | 0) >>> 0)) | 0; // 793806: mov ecx, dword ptr [0x9cf8c0]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 79380c: cmp eax, ecx
        if (R.zf) { pc = 0x793820; continue; } // 79380e: je 0x793820
        pc = 0x793810; continue;
      case 0x793810:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf8c8) | 0) >>> 0), 32); // 793810: cmp eax, dword ptr [0x9cf8c8]
        if (R.zf) { pc = 0x793820; continue; } // 793816: je 0x793820
        pc = 0x793818; continue;
      case 0x793818:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf8c4) | 0) >>> 0), 32); // 793818: cmp eax, dword ptr [0x9cf8c4]
        if (!R.zf) { pc = 0x793855; continue; } // 79381e: jne 0x793855
        pc = 0x793820; continue;
      case 0x793820:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 793820: mov ecx, dword ptr [esi + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 793823: test ecx, ecx
        if (R.zf) { pc = 0x793855; continue; } // 793825: je 0x793855
        pc = 0x793827; continue;
      case 0x793827:
        R.push((R.ecx >>> 0)); // 793827: push ecx
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 793828: mov ecx, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 79382e: mov edx, dword ptr [ecx + eax*4]
        R.ecx = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 793831: mov ecx, dword ptr [edx + 8]
        R.call(0x4a4a30, { n: 1, thisEcx: true, calleeClean: true }); // 793834: call 0x4a4a30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 793839: test eax, eax
        if (R.zf) { pc = 0x793855; continue; } // 79383b: je 0x793855
        pc = 0x79383d; continue;
      case 0x79383d:
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 79383d: mov ecx, dword ptr [esi + 0x39]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 793840: test ecx, ecx
        if (R.zf) { pc = 0x793855; continue; } // 793842: je 0x793855
        pc = 0x793844; continue;
      case 0x793844:
        R.eax = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 793844: mov eax, dword ptr [eax + 8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 793847: mov edx, dword ptr [ecx]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 793849: cmp eax, edx
        if (R.zf) { pc = 0x793855; continue; } // 79384b: je 0x793855
        pc = 0x79384d; continue;
      case 0x79384d:
        R.edi = (R.pop()) | 0; // 79384d: pop edi
        R.esi = (R.pop()) | 0; // 79384e: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 79384f: mov al, 1
        R.ebx = (R.pop()) | 0; // 793851: pop ebx
        return R.ret(2); // 793852: ret 8
      case 0x793855:
        R.push((R.ebx >>> 0)); // 793855: push ebx
        R.push((R.esi >>> 0)); // 793856: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 793857: mov ecx, edi
        R.call(0x8e8a60, { n: 2, thisEcx: true, calleeClean: true }); // 793859: call 0x8e8a60
        R.edi = (R.pop()) | 0; // 79385e: pop edi
        R.esi = (R.pop()) | 0; // 79385f: pop esi
        R.ebx = (R.pop()) | 0; // 793860: pop ebx
        return R.ret(2); // 793861: ret 8
      default: throw new Error(`f_7937f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
