// 0x72b160 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_72b160(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x72b160;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x72b160:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 72b160: mov edx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 72b164: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 72b165: mov esi, dword ptr [esp + 8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72b169: mov al, byte ptr [esi + 2]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 72b16c: cmp al, 1
        if (R.zf) { pc = 0x72b178; continue; } // 72b16e: je 0x72b178
        pc = 0x72b170; continue;
      case 0x72b170:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 72b170: cmp al, 2
        if (R.zf) { pc = 0x72b178; continue; } // 72b172: je 0x72b178
        pc = 0x72b174; continue;
      case 0x72b174:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 72b174: cmp al, 3
        if (!R.zf) { pc = 0x72b18a; continue; } // 72b176: jne 0x72b18a
        pc = 0x72b178; continue;
      case 0x72b178:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72b178: mov cl, byte ptr [edx + 2]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 72b17b: cmp cl, 1
        if (R.zf) { pc = 0x72b1ac; continue; } // 72b17e: je 0x72b1ac
        pc = 0x72b180; continue;
      case 0x72b180:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 72b180: cmp cl, 2
        if (R.zf) { pc = 0x72b1ac; continue; } // 72b183: je 0x72b1ac
        pc = 0x72b185; continue;
      case 0x72b185:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 72b185: cmp cl, 3
        if (R.zf) { pc = 0x72b1ac; continue; } // 72b188: je 0x72b1ac
        pc = 0x72b18a; continue;
      case 0x72b18a:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 72b18a: cmp al, 7
        if (R.zf) { pc = 0x72b192; continue; } // 72b18c: je 0x72b192
        pc = 0x72b18e; continue;
      case 0x72b18e:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 72b18e: cmp al, 8
        if (!R.zf) { pc = 0x72b19f; continue; } // 72b190: jne 0x72b19f
        pc = 0x72b192; continue;
      case 0x72b192:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72b192: mov cl, byte ptr [edx + 2]
        R.sub(((R.ecx >>> 0) & 0xff), 0x7, 8); // 72b195: cmp cl, 7
        if (R.zf) { pc = 0x72b1ac; continue; } // 72b198: je 0x72b1ac
        pc = 0x72b19a; continue;
      case 0x72b19a:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 72b19a: cmp cl, 8
        if (R.zf) { pc = 0x72b1ac; continue; } // 72b19d: je 0x72b1ac
        pc = 0x72b19f; continue;
      case 0x72b19f:
        R.ecx = (((R.m.u8(((R.edx + 0x2) | 0) >>> 0)) << 24 >> 24)) | 0; // 72b19f: movsx ecx, byte ptr [edx + 2]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 72b1a3: movsx eax, al
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 72b1a6: sub eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72b1a8: test eax, eax
        if (!R.zf) { pc = 0x72b1c6; continue; } // 72b1aa: jne 0x72b1c6
        pc = 0x72b1ac; continue;
      case 0x72b1ac:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 72b1ac: xor eax, eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 72b1ae: xor ecx, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72b1b0: mov al, byte ptr [esi + 3]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72b1b3: mov cl, byte ptr [edx + 3]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 72b1b6: sub eax, ecx
        if (!R.zf) { pc = 0x72b1c6; continue; } // 72b1b8: jne 0x72b1c6
        pc = 0x72b1ba; continue;
      case 0x72b1ba:
        R.eax = (((R.m.u8(((R.esi) | 0) >>> 0)) << 24 >> 24)) | 0; // 72b1ba: movsx eax, byte ptr [esi]
        R.edx = (((R.m.u8(((R.edx) | 0) >>> 0)) << 24 >> 24)) | 0; // 72b1bd: movsx edx, byte ptr [edx]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 72b1c0: sar eax, 1
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 72b1c2: sar edx, 1
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 72b1c4: sub eax, edx
        pc = 0x72b1c6; continue;
      case 0x72b1c6:
        R.esi = (R.pop()) | 0; // 72b1c6: pop esi
        return R.ret(0); // 72b1c7: ret 
      default: throw new Error(`f_72b160: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
