// 0x4448a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 58e330=0t, 944c94=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4448a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4448a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4448a0:
        R.push((R.ebx >>> 0)); // 4448a0: push ebx
        R.push((R.esi >>> 0)); // 4448a1: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4448a2: mov esi, ecx
        R.push((R.edi >>> 0)); // 4448a4: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4448a5: xor edi, edi
        R.ebx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4448a7: mov ebx, dword ptr [esi]
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 4448a9: cmp ebx, edi
        if (R.zf) { pc = 0x4448bf; continue; } // 4448ab: je 0x4448bf
        pc = 0x4448ad; continue;
      case 0x4448ad:
        R.ecx = ((R.ebx >>> 0)) | 0; // 4448ad: mov ecx, ebx
        R.call(0x58e330, { n: 0, thisEcx: true, calleeClean: false }); // 4448af: call 0x58e330
        R.push((R.ebx >>> 0)); // 4448b4: push ebx
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 4448b5: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4448ba: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, (R.edi >>> 0)); // 4448bd: mov dword ptr [esi], edi
        pc = 0x4448bf; continue;
      case 0x4448bf:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4448bf: mov eax, dword ptr [esi + 4]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4448c2: cmp eax, edi
        if (R.zf) { pc = 0x4448d8; continue; } // 4448c4: je 0x4448d8
        pc = 0x4448c6; continue;
      case 0x4448c6:
        R.push((R.eax >>> 0)); // 4448c6: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 4448c7: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4448cc: add esp, 4
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 4448cf: mov dword ptr [esi + 4], edi
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 4448d2: mov dword ptr [esi + 8], edi
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 4448d5: mov dword ptr [esi + 0xc], edi
        pc = 0x4448d8; continue;
      case 0x4448d8:
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 4448d8: mov eax, dword ptr [esi + 0x10]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4448db: cmp eax, edi
        if (R.zf) { pc = 0x4448f1; continue; } // 4448dd: je 0x4448f1
        pc = 0x4448df; continue;
      case 0x4448df:
        R.push((R.eax >>> 0)); // 4448df: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 4448e0: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4448e5: add esp, 4
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 4448e8: mov dword ptr [esi + 0x10], edi
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 4448eb: mov dword ptr [esi + 0x14], edi
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 4448ee: mov dword ptr [esi + 0x18], edi
        pc = 0x4448f1; continue;
      case 0x4448f1:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 4448f1: mov eax, dword ptr [esi + 0x1c]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4448f4: cmp eax, edi
        if (R.zf) { pc = 0x444907; continue; } // 4448f6: je 0x444907
        pc = 0x4448f8; continue;
      case 0x4448f8:
        R.push((R.eax >>> 0)); // 4448f8: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 4448f9: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4448fe: add esp, 4
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 444901: mov dword ptr [esi + 0x1c], edi
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 444904: mov dword ptr [esi + 0x20], edi
        pc = 0x444907; continue;
      case 0x444907:
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 444907: mov eax, dword ptr [esi + 0x24]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 44490a: cmp eax, edi
        if (R.zf) { pc = 0x444920; continue; } // 44490c: je 0x444920
        pc = 0x44490e; continue;
      case 0x44490e:
        R.push((R.eax >>> 0)); // 44490e: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 44490f: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 444914: add esp, 4
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.edi >>> 0)); // 444917: mov dword ptr [esi + 0x24], edi
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 44491a: mov dword ptr [esi + 0x28], edi
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 44491d: mov dword ptr [esi + 0x2c], edi
        pc = 0x444920; continue;
      case 0x444920:
        R.edi = (R.pop()) | 0; // 444920: pop edi
        R.esi = (R.pop()) | 0; // 444921: pop esi
        R.ebx = (R.pop()) | 0; // 444922: pop ebx
        return R.ret(0); // 444923: ret 
      default: throw new Error(`f_4448a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
