// 0x68e0e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d040=0t, 944c94=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68e0e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68e0e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x68e0e0:
        R.push((R.ebx >>> 0)); // 68e0e0: push ebx
        R.push((R.esi >>> 0)); // 68e0e1: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 68e0e2: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 68e0e4: xor ebx, ebx
        R.push((R.edi >>> 0)); // 68e0e6: push edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68e0e7: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 68e0e9: cmp eax, ebx
        if (R.zf) { pc = 0x68e0f8; continue; } // 68e0eb: je 0x68e0f8
        pc = 0x68e0ed; continue;
      case 0x68e0ed:
        R.push((R.eax >>> 0)); // 68e0ed: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 68e0ee: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68e0f3: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebx >>> 0)); // 68e0f6: mov dword ptr [esi], ebx
        pc = 0x68e0f8; continue;
      case 0x68e0f8:
        R.edi = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 68e0f8: mov edi, dword ptr [esi + 8]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 68e0fb: cmp edi, ebx
        if (R.zf) { pc = 0x68e112; continue; } // 68e0fd: je 0x68e112
        pc = 0x68e0ff; continue;
      case 0x68e0ff:
        R.ecx = ((R.edi >>> 0)) | 0; // 68e0ff: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 68e101: call 0x68d040
        R.push((R.edi >>> 0)); // 68e106: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 68e107: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68e10c: add esp, 4
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 68e10f: mov dword ptr [esi + 8], ebx
        pc = 0x68e112; continue;
      case 0x68e112:
        R.edi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 68e112: mov edi, dword ptr [esi + 4]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 68e115: cmp edi, ebx
        if (R.zf) { pc = 0x68e12c; continue; } // 68e117: je 0x68e12c
        pc = 0x68e119; continue;
      case 0x68e119:
        R.ecx = ((R.edi >>> 0)) | 0; // 68e119: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 68e11b: call 0x68d040
        R.push((R.edi >>> 0)); // 68e120: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 68e121: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68e126: add esp, 4
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 68e129: mov dword ptr [esi + 4], ebx
        pc = 0x68e12c; continue;
      case 0x68e12c:
        R.edi = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 68e12c: mov edi, dword ptr [esi + 0xc]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 68e12f: cmp edi, ebx
        if (R.zf) { pc = 0x68e146; continue; } // 68e131: je 0x68e146
        pc = 0x68e133; continue;
      case 0x68e133:
        R.ecx = ((R.edi >>> 0)) | 0; // 68e133: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 68e135: call 0x68d040
        R.push((R.edi >>> 0)); // 68e13a: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 68e13b: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68e140: add esp, 4
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 68e143: mov dword ptr [esi + 0xc], ebx
        pc = 0x68e146; continue;
      case 0x68e146:
        R.edi = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 68e146: mov edi, dword ptr [esi + 0x10]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 68e149: cmp edi, ebx
        if (R.zf) { pc = 0x68e160; continue; } // 68e14b: je 0x68e160
        pc = 0x68e14d; continue;
      case 0x68e14d:
        R.ecx = ((R.edi >>> 0)) | 0; // 68e14d: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 68e14f: call 0x68d040
        R.push((R.edi >>> 0)); // 68e154: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 68e155: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68e15a: add esp, 4
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 68e15d: mov dword ptr [esi + 0x10], ebx
        pc = 0x68e160; continue;
      case 0x68e160:
        R.edi = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 68e160: mov edi, dword ptr [esi + 0x14]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 68e163: cmp edi, ebx
        if (R.zf) { pc = 0x68e17a; continue; } // 68e165: je 0x68e17a
        pc = 0x68e167; continue;
      case 0x68e167:
        R.ecx = ((R.edi >>> 0)) | 0; // 68e167: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 68e169: call 0x68d040
        R.push((R.edi >>> 0)); // 68e16e: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 68e16f: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68e174: add esp, 4
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 68e177: mov dword ptr [esi + 0x14], ebx
        pc = 0x68e17a; continue;
      case 0x68e17a:
        R.edi = (R.pop()) | 0; // 68e17a: pop edi
        R.esi = (R.pop()) | 0; // 68e17b: pop esi
        R.ebx = (R.pop()) | 0; // 68e17c: pop ebx
        return R.ret(0); // 68e17d: ret 
      default: throw new Error(`f_68e0e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
