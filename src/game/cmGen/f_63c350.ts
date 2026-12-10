// 0x63c350 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4a30=1tc, 8e8a60=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_63c350(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x63c350;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x63c350:
        R.push((R.ebx >>> 0)); // 63c350: push ebx
        R.ebx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 63c351: mov ebx, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 63c355: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 63c356: mov esi, dword ptr [esp + 0xc]
        R.eax = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 63c35a: mov eax, dword ptr [ebx + 0x14]
        R.push((R.edi >>> 0)); // 63c35d: push edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 63c35e: test eax, eax
        R.edi = ((R.ecx >>> 0)) | 0; // 63c360: mov edi, ecx
        if (R.zf) { pc = 0x63c3b5; continue; } // 63c362: je 0x63c3b5
        pc = 0x63c364; continue;
      case 0x63c364:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 63c364: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf83c) | 0) >>> 0)) | 0; // 63c366: mov ecx, dword ptr [0x9cf83c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 63c36c: cmp eax, ecx
        if (R.zf) { pc = 0x63c380; continue; } // 63c36e: je 0x63c380
        pc = 0x63c370; continue;
      case 0x63c370:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf840) | 0) >>> 0), 32); // 63c370: cmp eax, dword ptr [0x9cf840]
        if (R.zf) { pc = 0x63c380; continue; } // 63c376: je 0x63c380
        pc = 0x63c378; continue;
      case 0x63c378:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf844) | 0) >>> 0), 32); // 63c378: cmp eax, dword ptr [0x9cf844]
        if (!R.zf) { pc = 0x63c3b5; continue; } // 63c37e: jne 0x63c3b5
        pc = 0x63c380; continue;
      case 0x63c380:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 63c380: mov ecx, dword ptr [esi + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 63c383: test ecx, ecx
        if (R.zf) { pc = 0x63c3b5; continue; } // 63c385: je 0x63c3b5
        pc = 0x63c387; continue;
      case 0x63c387:
        R.push((R.ecx >>> 0)); // 63c387: push ecx
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 63c388: mov ecx, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 63c38e: mov edx, dword ptr [ecx + eax*4]
        R.ecx = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 63c391: mov ecx, dword ptr [edx + 8]
        R.call(0x4a4a30, { n: 1, thisEcx: true, calleeClean: true }); // 63c394: call 0x4a4a30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 63c399: test eax, eax
        if (R.zf) { pc = 0x63c3b5; continue; } // 63c39b: je 0x63c3b5
        pc = 0x63c39d; continue;
      case 0x63c39d:
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 63c39d: mov ecx, dword ptr [esi + 0x39]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 63c3a0: test ecx, ecx
        if (R.zf) { pc = 0x63c3b5; continue; } // 63c3a2: je 0x63c3b5
        pc = 0x63c3a4; continue;
      case 0x63c3a4:
        R.eax = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 63c3a4: mov eax, dword ptr [eax + 8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 63c3a7: mov edx, dword ptr [ecx]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 63c3a9: cmp eax, edx
        if (R.zf) { pc = 0x63c3b5; continue; } // 63c3ab: je 0x63c3b5
        pc = 0x63c3ad; continue;
      case 0x63c3ad:
        R.edi = (R.pop()) | 0; // 63c3ad: pop edi
        R.esi = (R.pop()) | 0; // 63c3ae: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 63c3af: mov al, 1
        R.ebx = (R.pop()) | 0; // 63c3b1: pop ebx
        return R.ret(2); // 63c3b2: ret 8
      case 0x63c3b5:
        R.push((R.ebx >>> 0)); // 63c3b5: push ebx
        R.push((R.esi >>> 0)); // 63c3b6: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 63c3b7: mov ecx, edi
        R.call(0x8e8a60, { n: 2, thisEcx: true, calleeClean: true }); // 63c3b9: call 0x8e8a60
        R.edi = (R.pop()) | 0; // 63c3be: pop edi
        R.esi = (R.pop()) | 0; // 63c3bf: pop esi
        R.ebx = (R.pop()) | 0; // 63c3c0: pop ebx
        return R.ret(2); // 63c3c1: ret 8
      default: throw new Error(`f_63c350: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
