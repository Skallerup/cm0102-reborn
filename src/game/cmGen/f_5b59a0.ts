// 0x5b59a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b5a60=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5b59a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b59a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5b59a0:
        R.push((R.ebx >>> 0)); // 5b59a0: push ebx
        R.push((R.esi >>> 0)); // 5b59a1: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5b59a2: mov esi, ecx
        R.push((R.edi >>> 0)); // 5b59a4: push edi
        R.ebx = (0xb) | 0; // 5b59a5: mov ebx, 0xb
        R.m.w32(((R.esi + 0x187b) | 0) >>> 0, 0x0); // 5b59aa: mov dword ptr [esi + 0x187b], 0
        R.edi = (((R.esi + 0x12d) | 0)) | 0; // 5b59b4: lea edi, [esi + 0x12d]
        pc = 0x5b59ba; continue;
      case 0x5b59ba:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b59ba: mov ax, word ptr [edi]
        R.ecx = ((R.esi >>> 0)) | 0; // 5b59bd: mov ecx, esi
        R.push((R.eax >>> 0)); // 5b59bf: push eax
        R.call(0x5b5a60, { n: 1, thisEcx: false, calleeClean: true }); // 5b59c0: call 0x5b5a60
        R.ecx = (R.m.u32(((R.esi + 0x187b) | 0) >>> 0)) | 0; // 5b59c5: mov ecx, dword ptr [esi + 0x187b]
        R.edi = (R.add((R.edi >>> 0), 0x2, 32)) | 0; // 5b59cb: add edi, 2
        R.ecx = (R.logic((R.ecx >>> 0) | (R.eax >>> 0), 32)) | 0; // 5b59ce: or ecx, eax
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 5b59d0: dec ebx
        R.m.w32(((R.esi + 0x187b) | 0) >>> 0, (R.ecx >>> 0)); // 5b59d1: mov dword ptr [esi + 0x187b], ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 5b59d7: mov eax, ecx
        if (!R.zf) { pc = 0x5b59ba; continue; } // 5b59d9: jne 0x5b59ba
        pc = 0x5b59db; continue;
      case 0x5b59db:
        R.sub((R.eax >>> 0), 0x101176c1, 32); // 5b59db: cmp eax, 0x101176c1
        if (R.zf) { pc = 0x5b5a52; continue; } // 5b59e0: je 0x5b5a52
        pc = 0x5b59e2; continue;
      case 0x5b59e2:
        R.sub((R.eax >>> 0), 0x101b26c1, 32); // 5b59e2: cmp eax, 0x101b26c1
        if (R.zf) { pc = 0x5b5a52; continue; } // 5b59e7: je 0x5b5a52
        pc = 0x5b59e9; continue;
      case 0x5b59e9:
        R.sub((R.eax >>> 0), 0x38115381, 32); // 5b59e9: cmp eax, 0x38115381
        if (R.zf) { pc = 0x5b5a44; continue; } // 5b59ee: je 0x5b5a44
        pc = 0x5b59f0; continue;
      case 0x5b59f0:
        R.sub((R.eax >>> 0), 0x3a242381, 32); // 5b59f0: cmp eax, 0x3a242381
        if (R.zf) { pc = 0x5b5a44; continue; } // 5b59f5: je 0x5b5a44
        pc = 0x5b59f7; continue;
      case 0x5b59f7:
        R.sub((R.eax >>> 0), 0x280e07c1, 32); // 5b59f7: cmp eax, 0x280e07c1
        if (R.zf) { pc = 0x5b5a36; continue; } // 5b59fc: je 0x5b5a36
        pc = 0x5b59fe; continue;
      case 0x5b59fe:
        R.sub((R.eax >>> 0), 0x91a07c1, 32); // 5b59fe: cmp eax, 0x91a07c1
        if (R.zf) { pc = 0x5b5a36; continue; } // 5b5a03: je 0x5b5a36
        pc = 0x5b5a05; continue;
      case 0x5b5a05:
        R.sub((R.eax >>> 0), 0x2884ab81, 32); // 5b5a05: cmp eax, 0x2884ab81
        if (R.zf) { pc = 0x5b5a36; continue; } // 5b5a0a: je 0x5b5a36
        pc = 0x5b5a0c; continue;
      case 0x5b5a0c:
        R.sub((R.eax >>> 0), 0x280aab81, 32); // 5b5a0c: cmp eax, 0x280aab81
        if (R.zf) { pc = 0x5b5a36; continue; } // 5b5a11: je 0x5b5a36
        pc = 0x5b5a13; continue;
      case 0x5b5a13:
        R.sub((R.eax >>> 0), 0x288c07c1, 32); // 5b5a13: cmp eax, 0x288c07c1
        if (R.zf) { pc = 0x5b5a36; continue; } // 5b5a18: je 0x5b5a36
        pc = 0x5b5a1a; continue;
      case 0x5b5a1a:
        R.sub((R.eax >>> 0), 0x281507c1, 32); // 5b5a1a: cmp eax, 0x281507c1
        if (R.zf) { pc = 0x5b5a36; continue; } // 5b5a1f: je 0x5b5a36
        pc = 0x5b5a21; continue;
      case 0x5b5a21:
        R.sub((R.eax >>> 0), 0x288a8b81, 32); // 5b5a21: cmp eax, 0x288a8b81
        if (!R.zf) { pc = 0x5b5a5c; continue; } // 5b5a26: jne 0x5b5a5c
        pc = 0x5b5a28; continue;
      case 0x5b5a28:
        R.m.w32(((R.esi + 0x187b) | 0) >>> 0, 0x281b2381); // 5b5a28: mov dword ptr [esi + 0x187b], 0x281b2381
        R.edi = (R.pop()) | 0; // 5b5a32: pop edi
        R.esi = (R.pop()) | 0; // 5b5a33: pop esi
        R.ebx = (R.pop()) | 0; // 5b5a34: pop ebx
        return R.ret(0); // 5b5a35: ret 
      case 0x5b5a36:
        R.m.w32(((R.esi + 0x187b) | 0) >>> 0, 0x280e8b81); // 5b5a36: mov dword ptr [esi + 0x187b], 0x280e8b81
        R.edi = (R.pop()) | 0; // 5b5a40: pop edi
        R.esi = (R.pop()) | 0; // 5b5a41: pop esi
        R.ebx = (R.pop()) | 0; // 5b5a42: pop ebx
        return R.ret(0); // 5b5a43: ret 
      case 0x5b5a44:
        R.m.w32(((R.esi + 0x187b) | 0) >>> 0, 0x381b0381); // 5b5a44: mov dword ptr [esi + 0x187b], 0x381b0381
        R.edi = (R.pop()) | 0; // 5b5a4e: pop edi
        R.esi = (R.pop()) | 0; // 5b5a4f: pop esi
        R.ebx = (R.pop()) | 0; // 5b5a50: pop ebx
        return R.ret(0); // 5b5a51: ret 
      case 0x5b5a52:
        R.m.w32(((R.esi + 0x187b) | 0) >>> 0, 0x101f06c1); // 5b5a52: mov dword ptr [esi + 0x187b], 0x101f06c1
        pc = 0x5b5a5c; continue;
      case 0x5b5a5c:
        R.edi = (R.pop()) | 0; // 5b5a5c: pop edi
        R.esi = (R.pop()) | 0; // 5b5a5d: pop esi
        R.ebx = (R.pop()) | 0; // 5b5a5e: pop ebx
        return R.ret(0); // 5b5a5f: ret 
      default: throw new Error(`f_5b59a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
