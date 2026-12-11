// 0x540490 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 540520=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_540490(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x540490;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x540490:
        R.push((R.ebx >>> 0)); // 540490: push ebx
        R.push((R.esi >>> 0)); // 540491: push esi
        R.push((R.edi >>> 0)); // 540492: push edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 540493: mov edi, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 540497: push edi
        R.call(0x540520, { n: 0, thisEcx: false, calleeClean: false }); // 540498: call 0x540520
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 54049d: mov esi, dword ptr [esp + 0x18]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5404a1: mov bl, al
        R.push((R.esi >>> 0)); // 5404a3: push esi
        R.call(0x540520, { n: 2, thisEcx: false, calleeClean: false }); // 5404a4: call 0x540520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5404a9: add esp, 8
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5404ac: cmp bl, al
        if (!R.zf) { pc = 0x5404b6; continue; } // 5404ae: jne 0x5404b6
        pc = 0x5404b0; continue;
      case 0x5404b0:
        R.edi = (R.pop()) | 0; // 5404b0: pop edi
        R.esi = (R.pop()) | 0; // 5404b1: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5404b2: mov al, 1
        R.ebx = (R.pop()) | 0; // 5404b4: pop ebx
        return R.ret(0); // 5404b5: ret 
      case 0x5404b6:
        R.sub(((R.ebx >>> 0) & 0xff), 0x8, 8); // 5404b6: cmp bl, 8
        if (!R.zf) { pc = 0x5404bf; continue; } // 5404b9: jne 0x5404bf
        pc = 0x5404bb; continue;
      case 0x5404bb:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 5404bb: cmp al, 9
        if (R.zf) { pc = 0x5404c8; continue; } // 5404bd: je 0x5404c8
        pc = 0x5404bf; continue;
      case 0x5404bf:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 5404bf: cmp al, 8
        if (!R.zf) { pc = 0x5404ce; continue; } // 5404c1: jne 0x5404ce
        pc = 0x5404c3; continue;
      case 0x5404c3:
        R.sub(((R.ebx >>> 0) & 0xff), 0x9, 8); // 5404c3: cmp bl, 9
        if (!R.zf) { pc = 0x5404ce; continue; } // 5404c6: jne 0x5404ce
        pc = 0x5404c8; continue;
      case 0x5404c8:
        R.edi = (R.pop()) | 0; // 5404c8: pop edi
        R.esi = (R.pop()) | 0; // 5404c9: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5404ca: mov al, 1
        R.ebx = (R.pop()) | 0; // 5404cc: pop ebx
        return R.ret(0); // 5404cd: ret 
      case 0x5404ce:
        R.sub(((R.ebx >>> 0) & 0xff), 0x8, 8); // 5404ce: cmp bl, 8
        if (!R.zf) { pc = 0x5404d7; continue; } // 5404d1: jne 0x5404d7
        pc = 0x5404d3; continue;
      case 0x5404d3:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 5404d3: cmp al, 7
        if (R.zf) { pc = 0x5404e0; continue; } // 5404d5: je 0x5404e0
        pc = 0x5404d7; continue;
      case 0x5404d7:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 5404d7: cmp al, 8
        if (!R.zf) { pc = 0x5404e6; continue; } // 5404d9: jne 0x5404e6
        pc = 0x5404db; continue;
      case 0x5404db:
        R.sub(((R.ebx >>> 0) & 0xff), 0x7, 8); // 5404db: cmp bl, 7
        if (!R.zf) { pc = 0x5404e6; continue; } // 5404de: jne 0x5404e6
        pc = 0x5404e0; continue;
      case 0x5404e0:
        R.edi = (R.pop()) | 0; // 5404e0: pop edi
        R.esi = (R.pop()) | 0; // 5404e1: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5404e2: mov al, 1
        R.ebx = (R.pop()) | 0; // 5404e4: pop ebx
        return R.ret(0); // 5404e5: ret 
      case 0x5404e6:
        R.ecx = (R.m.u32(((0x9cf1dc) | 0) >>> 0)) | 0; // 5404e6: mov ecx, dword ptr [0x9cf1dc]
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 5404ec: cmp bl, 6
        if (!R.zf) { pc = 0x5404f5; continue; } // 5404ef: jne 0x5404f5
        pc = 0x5404f1; continue;
      case 0x5404f1:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), (R.ecx >>> 0), 32); // 5404f1: cmp dword ptr [esi], ecx
        if (R.zf) { pc = 0x540515; continue; } // 5404f3: je 0x540515
        pc = 0x5404f5; continue;
      case 0x5404f5:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 5404f5: cmp al, 6
        if (!R.zf) { pc = 0x5404fd; continue; } // 5404f7: jne 0x5404fd
        pc = 0x5404f9; continue;
      case 0x5404f9:
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), (R.ecx >>> 0), 32); // 5404f9: cmp dword ptr [edi], ecx
        if (R.zf) { pc = 0x540515; continue; } // 5404fb: je 0x540515
        pc = 0x5404fd; continue;
      case 0x5404fd:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 5404fd: cmp bl, 6
        if (!R.zf) { pc = 0x540506; continue; } // 540500: jne 0x540506
        pc = 0x540502; continue;
      case 0x540502:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 540502: cmp al, 7
        if (R.zf) { pc = 0x54050f; continue; } // 540504: je 0x54050f
        pc = 0x540506; continue;
      case 0x540506:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 540506: cmp al, 6
        if (!R.zf) { pc = 0x540515; continue; } // 540508: jne 0x540515
        pc = 0x54050a; continue;
      case 0x54050a:
        R.sub(((R.ebx >>> 0) & 0xff), 0x7, 8); // 54050a: cmp bl, 7
        if (!R.zf) { pc = 0x540515; continue; } // 54050d: jne 0x540515
        pc = 0x54050f; continue;
      case 0x54050f:
        R.edi = (R.pop()) | 0; // 54050f: pop edi
        R.esi = (R.pop()) | 0; // 540510: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 540511: mov al, 1
        R.ebx = (R.pop()) | 0; // 540513: pop ebx
        return R.ret(0); // 540514: ret 
      case 0x540515:
        R.edi = (R.pop()) | 0; // 540515: pop edi
        R.esi = (R.pop()) | 0; // 540516: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 540517: xor al, al
        R.ebx = (R.pop()) | 0; // 540519: pop ebx
        return R.ret(0); // 54051a: ret 
      default: throw new Error(`f_540490: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
