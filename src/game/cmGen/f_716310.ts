// 0x716310 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b5270=1tc, 6c38c0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_716310(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x716310;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x716310:
        R.push((R.esi >>> 0)); // 716310: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 716311: mov esi, ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 716313: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 716319: test ecx, ecx
        if (R.zf) { pc = 0x716329; continue; } // 71631b: je 0x716329
        pc = 0x71631d; continue;
      case 0x71631d:
        R.push((R.esi >>> 0)); // 71631d: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 71631e: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 716323: cmp ax, 1
        if (R.zf) { pc = 0x716363; continue; } // 716327: je 0x716363
        pc = 0x716329; continue;
      case 0x716329:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716329: mov al, byte ptr [esi + 0x19]
        R.push((R.eax >>> 0)); // 71632c: push eax
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 71632d: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 716331: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 716334: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 716337: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 716339: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 71633c: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71633f: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 716345: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + R.ecx + 0x91e2) | 0)) | 0; // 716348: lea ecx, [eax + ecx + 0x91e2]
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 71634f: call 0x5b5270
        R.eax = (R.logic((R.eax >>> 0) & 0x80000000, 32)) | 0; // 716354: and eax, 0x80000000
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 716359: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 71635b: or eax, ecx
        if (R.zf) { pc = 0x716363; continue; } // 71635d: je 0x716363
        pc = 0x71635f; continue;
      case 0x71635f:
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 71635f: mov al, 3
        R.esi = (R.pop()) | 0; // 716361: pop esi
        return R.ret(0); // 716362: ret 
      case 0x716363:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 716363: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 716369: test ecx, ecx
        if (R.zf) { pc = 0x716379; continue; } // 71636b: je 0x716379
        pc = 0x71636d; continue;
      case 0x71636d:
        R.push((R.esi >>> 0)); // 71636d: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 71636e: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 716373: cmp ax, 1
        if (R.zf) { pc = 0x7163b3; continue; } // 716377: je 0x7163b3
        pc = 0x716379; continue;
      case 0x716379:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 716379: movsx eax, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71637d: mov dl, byte ptr [esi + 0x19]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 716380: lea ecx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 716383: push edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 716384: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 716387: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 716389: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 71638c: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71638f: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 716395: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + R.ecx + 0x91e2) | 0)) | 0; // 716398: lea ecx, [eax + ecx + 0x91e2]
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 71639f: call 0x5b5270
        R.eax = (R.logic((R.eax >>> 0) & 0x80000, 32)) | 0; // 7163a4: and eax, 0x80000
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7163a9: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 7163ab: or eax, ecx
        if (R.zf) { pc = 0x7163b3; continue; } // 7163ad: je 0x7163b3
        pc = 0x7163af; continue;
      case 0x7163af:
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 7163af: mov al, 4
        R.esi = (R.pop()) | 0; // 7163b1: pop esi
        return R.ret(0); // 7163b2: ret 
      case 0x7163b3:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7163b3: xor al, al
        R.esi = (R.pop()) | 0; // 7163b5: pop esi
        return R.ret(0); // 7163b6: ret 
      default: throw new Error(`f_716310: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
