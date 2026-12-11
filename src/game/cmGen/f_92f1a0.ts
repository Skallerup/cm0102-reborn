// 0x92f1a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6847c0=2tc, 92e7f0=0t, 92f230=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_92f1a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x92f1a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x92f1a0:
        R.push((R.ebx >>> 0)); // 92f1a0: push ebx
        R.ebx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 92f1a1: mov ebx, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 92f1a5: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 92f1a6: mov esi, ecx
        R.push((R.edi >>> 0)); // 92f1a8: push edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 92f1a9: mov edi, dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x18e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92f1ad: mov ax, word ptr [esi + 0x18e]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi) | 0) >>> 0), 16); // 92f1b4: cmp ax, word ptr [edi]
        if (!R.zf) { pc = 0x92f1db; continue; } // 92f1b7: jne 0x92f1db
        pc = 0x92f1b9; continue;
      case 0x92f1b9:
        R.ecx = (((R.m.u16(((R.esi + 0x190) | 0) >>> 0)) << 16 >> 16)) | 0; // 92f1b9: movsx ecx, word ptr [esi + 0x190]
        R.edx = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 92f1c0: movsx edx, word ptr [esi + 0x40]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92f1c4: xor eax, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 92f1c6: add ecx, edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92f1c8: mov ax, word ptr [edi + 2]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 92f1cc: cmp ecx, eax
        if (!R.zf) { pc = 0x92f1db; continue; } // 92f1ce: jne 0x92f1db
        pc = 0x92f1d0; continue;
      case 0x92f1d0:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 92f1d0: test ebx, ebx
        if (R.zf) { pc = 0x92f1db; continue; } // 92f1d2: je 0x92f1db
        pc = 0x92f1d4; continue;
      case 0x92f1d4:
        R.ecx = ((R.esi >>> 0)) | 0; // 92f1d4: mov ecx, esi
        R.call(0x92f230, { n: 0, thisEcx: true, calleeClean: false }); // 92f1d6: call 0x92f230
        pc = 0x92f1db; continue;
      case 0x92f1db:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0xb6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92f1db: mov cx, word ptr [esi + 0xb6]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edi) | 0) >>> 0), 16); // 92f1e2: cmp cx, word ptr [edi]
        if (!R.zf) { pc = 0x92f213; continue; } // 92f1e5: jne 0x92f213
        pc = 0x92f1e7; continue;
      case 0x92f1e7:
        R.edx = (((R.m.u16(((R.esi + 0xb8) | 0) >>> 0)) << 16 >> 16)) | 0; // 92f1e7: movsx edx, word ptr [esi + 0xb8]
        R.eax = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 92f1ee: movsx eax, word ptr [esi + 0x40]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 92f1f2: xor ecx, ecx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92f1f4: add edx, eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92f1f6: mov cx, word ptr [edi + 2]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 92f1fa: cmp edx, ecx
        if (!R.zf) { pc = 0x92f213; continue; } // 92f1fc: jne 0x92f213
        pc = 0x92f1fe; continue;
      case 0x92f1fe:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 92f1fe: test ebx, ebx
        if (R.zf) { pc = 0x92f213; continue; } // 92f200: je 0x92f213
        pc = 0x92f202; continue;
      case 0x92f202:
        R.eax = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 92f202: mov eax, dword ptr [esi + 0xb1]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92f208: test eax, eax
        if (!R.zf) { pc = 0x92f213; continue; } // 92f20a: jne 0x92f213
        pc = 0x92f20c; continue;
      case 0x92f20c:
        R.ecx = ((R.esi >>> 0)) | 0; // 92f20c: mov ecx, esi
        R.call(0x92e7f0, { n: 0, thisEcx: true, calleeClean: false }); // 92f20e: call 0x92e7f0
        pc = 0x92f213; continue;
      case 0x92f213:
        R.push((R.ebx >>> 0)); // 92f213: push ebx
        R.push((R.edi >>> 0)); // 92f214: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 92f215: mov ecx, esi
        R.call(0x6847c0, { n: 2, thisEcx: true, calleeClean: true }); // 92f217: call 0x6847c0
        R.edi = (R.pop()) | 0; // 92f21c: pop edi
        R.esi = (R.pop()) | 0; // 92f21d: pop esi
        R.ebx = (R.pop()) | 0; // 92f21e: pop ebx
        return R.ret(2); // 92f21f: ret 8
      default: throw new Error(`f_92f1a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
