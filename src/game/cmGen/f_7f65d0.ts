// 0x7f65d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4a30=1tc, 8e8a60=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7f65d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7f65d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7f65d0:
        R.push((R.ebx >>> 0)); // 7f65d0: push ebx
        R.push((R.esi >>> 0)); // 7f65d1: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7f65d2: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 7f65d6: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7f65d7: mov edi, dword ptr [esp + 0x14]
        R.ebx = ((R.ecx >>> 0)) | 0; // 7f65db: mov ebx, ecx
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 7f65dd: mov eax, dword ptr [edi + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f65e0: test eax, eax
        if (R.zf) { pc = 0x7f663e; continue; } // 7f65e2: je 0x7f663e
        pc = 0x7f65e4; continue;
      case 0x7f65e4:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7f65e4: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf75c) | 0) >>> 0)) | 0; // 7f65e6: mov ecx, dword ptr [0x9cf75c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7f65ec: cmp eax, ecx
        if (R.zf) { pc = 0x7f65f8; continue; } // 7f65ee: je 0x7f65f8
        pc = 0x7f65f0; continue;
      case 0x7f65f0:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf760) | 0) >>> 0), 32); // 7f65f0: cmp eax, dword ptr [0x9cf760]
        if (!R.zf) { pc = 0x7f663e; continue; } // 7f65f6: jne 0x7f663e
        pc = 0x7f65f8; continue;
      case 0x7f65f8:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7f65f8: mov ecx, dword ptr [esi + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7f65fb: test ecx, ecx
        if (R.zf) { pc = 0x7f663e; continue; } // 7f65fd: je 0x7f663e
        pc = 0x7f65ff; continue;
      case 0x7f65ff:
        R.push((R.ecx >>> 0)); // 7f65ff: push ecx
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 7f6600: mov ecx, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 7f6606: mov edx, dword ptr [ecx + eax*4]
        R.ecx = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 7f6609: mov ecx, dword ptr [edx + 8]
        R.call(0x4a4a30, { n: 1, thisEcx: true, calleeClean: true }); // 7f660c: call 0x4a4a30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f6611: test eax, eax
        if (R.zf) { pc = 0x7f663e; continue; } // 7f6613: je 0x7f663e
        pc = 0x7f6615; continue;
      case 0x7f6615:
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 7f6615: mov ecx, dword ptr [esi + 0x39]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7f6618: test ecx, ecx
        if (R.zf) { pc = 0x7f663e; continue; } // 7f661a: je 0x7f663e
        pc = 0x7f661c; continue;
      case 0x7f661c:
        R.edx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 7f661c: mov edx, dword ptr [eax + 8]
        R.push((R.ebp >>> 0)); // 7f661f: push ebp
        R.ebp = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7f6620: mov ebp, dword ptr [ecx]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 7f6622: cmp edx, ebp
        R.ebp = (R.pop()) | 0; // 7f6624: pop ebp
        if (R.zf) { pc = 0x7f663e; continue; } // 7f6625: je 0x7f663e
        pc = 0x7f6627; continue;
      case 0x7f6627:
        R.eax = (((R.m.u8(((R.eax + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 7f6627: movsx eax, byte ptr [eax + 0x1c]
        R.ecx = (((R.m.u16(((R.edi + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 7f662b: movsx ecx, word ptr [edi + 0x34]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 7f662f: add eax, 2
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7f6632: cmp ecx, eax
        if (!R.cL) { pc = 0x7f663e; continue; } // 7f6634: jge 0x7f663e
        pc = 0x7f6636; continue;
      case 0x7f6636:
        R.edi = (R.pop()) | 0; // 7f6636: pop edi
        R.esi = (R.pop()) | 0; // 7f6637: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7f6638: mov al, 1
        R.ebx = (R.pop()) | 0; // 7f663a: pop ebx
        return R.ret(2); // 7f663b: ret 8
      case 0x7f663e:
        R.push((R.edi >>> 0)); // 7f663e: push edi
        R.push((R.esi >>> 0)); // 7f663f: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 7f6640: mov ecx, ebx
        R.call(0x8e8a60, { n: 2, thisEcx: true, calleeClean: true }); // 7f6642: call 0x8e8a60
        R.edi = (R.pop()) | 0; // 7f6647: pop edi
        R.esi = (R.pop()) | 0; // 7f6648: pop esi
        R.ebx = (R.pop()) | 0; // 7f6649: pop ebx
        return R.ret(2); // 7f664a: ret 8
      default: throw new Error(`f_7f65d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
