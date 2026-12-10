// 0x7a56f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d040=0t, 944c94=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a56f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a56f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7a56f0:
        R.push((R.ebp >>> 0)); // 7a56f0: push ebp
        R.push((R.esi >>> 0)); // 7a56f1: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7a56f2: mov esi, ecx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7a56f4: xor ebp, ebp
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7a56f6: mov eax, dword ptr [esi + 4]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7a56f9: cmp eax, ebp
        if (R.zf) { pc = 0x7a5709; continue; } // 7a56fb: je 0x7a5709
        pc = 0x7a56fd; continue;
      case 0x7a56fd:
        R.push((R.eax >>> 0)); // 7a56fd: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7a56fe: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a5703: add esp, 4
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 7a5706: mov dword ptr [esi + 4], ebp
        pc = 0x7a5709; continue;
      case 0x7a5709:
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 7a5709: mov eax, dword ptr [esi + 0x10]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7a570c: cmp eax, ebp
        if (R.zf) { pc = 0x7a571c; continue; } // 7a570e: je 0x7a571c
        pc = 0x7a5710; continue;
      case 0x7a5710:
        R.push((R.eax >>> 0)); // 7a5710: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7a5711: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a5716: add esp, 4
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 7a5719: mov dword ptr [esi + 0x10], ebp
        pc = 0x7a571c; continue;
      case 0x7a571c:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7a571c: mov eax, dword ptr [esi + 0x1c]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7a571f: cmp eax, ebp
        if (R.zf) { pc = 0x7a572f; continue; } // 7a5721: je 0x7a572f
        pc = 0x7a5723; continue;
      case 0x7a5723:
        R.push((R.eax >>> 0)); // 7a5723: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7a5724: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a5729: add esp, 4
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 7a572c: mov dword ptr [esi + 0x1c], ebp
        pc = 0x7a572f; continue;
      case 0x7a572f:
        R.eax = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 7a572f: mov eax, dword ptr [esi + 0x3c]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7a5732: cmp eax, ebp
        if (R.zf) { pc = 0x7a5742; continue; } // 7a5734: je 0x7a5742
        pc = 0x7a5736; continue;
      case 0x7a5736:
        R.push((R.eax >>> 0)); // 7a5736: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7a5737: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a573c: add esp, 4
        R.m.w32(((R.esi + 0x3c) | 0) >>> 0, (R.ebp >>> 0)); // 7a573f: mov dword ptr [esi + 0x3c], ebp
        pc = 0x7a5742; continue;
      case 0x7a5742:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), (R.ebp >>> 0), 32); // 7a5742: cmp dword ptr [esi], ebp
        if (R.zf) { pc = 0x7a5785; continue; } // 7a5744: je 0x7a5785
        pc = 0x7a5746; continue;
      case 0x7a5746:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 7a5746: mov eax, dword ptr [0xae2350]
        R.push((R.ebx >>> 0)); // 7a574b: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7a574c: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7a574e: cmp eax, ebp
        if (R.cLE) { pc = 0x7a5777; continue; } // 7a5750: jle 0x7a5777
        pc = 0x7a5752; continue;
      case 0x7a5752:
        R.push((R.edi >>> 0)); // 7a5752: push edi
        pc = 0x7a5753; continue;
      case 0x7a5753:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7a5753: mov eax, dword ptr [esi]
        R.edi = (R.m.u32(((R.eax + R.ebx * 4) | 0) >>> 0)) | 0; // 7a5755: mov edi, dword ptr [eax + ebx*4]
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 7a5758: cmp edi, ebp
        if (R.zf) { pc = 0x7a576c; continue; } // 7a575a: je 0x7a576c
        pc = 0x7a575c; continue;
      case 0x7a575c:
        R.ecx = ((R.edi >>> 0)) | 0; // 7a575c: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 7a575e: call 0x68d040
        R.push((R.edi >>> 0)); // 7a5763: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7a5764: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a5769: add esp, 4
        pc = 0x7a576c; continue;
      case 0x7a576c:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 7a576c: mov eax, dword ptr [0xae2350]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 7a5771: inc ebx
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 7a5772: cmp ebx, eax
        if (R.cL) { pc = 0x7a5753; continue; } // 7a5774: jl 0x7a5753
        pc = 0x7a5776; continue;
      case 0x7a5776:
        R.edi = (R.pop()) | 0; // 7a5776: pop edi
        pc = 0x7a5777; continue;
      case 0x7a5777:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7a5777: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 7a5779: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7a577a: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a577f: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebp >>> 0)); // 7a5782: mov dword ptr [esi], ebp
        R.ebx = (R.pop()) | 0; // 7a5784: pop ebx
        pc = 0x7a5785; continue;
      case 0x7a5785:
        R.esi = (R.pop()) | 0; // 7a5785: pop esi
        R.ebp = (R.pop()) | 0; // 7a5786: pop ebp
        return R.ret(0); // 7a5787: ret 
      default: throw new Error(`f_7a56f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
