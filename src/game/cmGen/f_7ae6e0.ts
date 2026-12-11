// 0x7ae6e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7ae6e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7ae6e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7ae6e0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ae6e0: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7ae6e4: sub esp, 0x200
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7ae6ea: cmp al, 1
        if (R.zf) { pc = 0x7ae768; continue; } // 7ae6ec: je 0x7ae768
        pc = 0x7ae6ee; continue;
      case 0x7ae6ee:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7ae6ee: cmp al, 2
        if (R.zf) { pc = 0x7ae768; continue; } // 7ae6f0: je 0x7ae768
        pc = 0x7ae6f2; continue;
      case 0x7ae6f2:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 7ae6f2: cmp al, 3
        if (R.zf) { pc = 0x7ae768; continue; } // 7ae6f4: je 0x7ae768
        pc = 0x7ae6f6; continue;
      case 0x7ae6f6:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 7ae6f6: cmp al, 4
        if (R.zf) { pc = 0x7ae768; continue; } // 7ae6f8: je 0x7ae768
        pc = 0x7ae6fa; continue;
      case 0x7ae6fa:
        R.eax = (((R.esp) | 0)) | 0; // 7ae6fa: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 7ae6fe: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 7ae705: push eax
        R.push((R.ecx >>> 0)); // 7ae706: push ecx
        R.push(0x0); // 7ae707: push 0
        R.push(0x0); // 7ae709: push 0
        R.push(0xa701b0); // 7ae70b: push 0xa701b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7ae710: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7ae715: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 7ae718: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 7ae71c: lea eax, [esp + 0x100]
        R.push(0xea); // 7ae723: push 0xea
        R.push((R.edx >>> 0)); // 7ae728: push edx
        R.push((R.eax >>> 0)); // 7ae729: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7ae72a: call 0x90d130
        R.push((R.eax >>> 0)); // 7ae72f: push eax
        R.push(0x9870e8); // 7ae730: push 0x9870e8
        R.push(0xae24d0); // 7ae735: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7ae73a: call 0x944c9f
        R.push(0x0); // 7ae73f: push 0
        R.push(0xae24d0); // 7ae741: push 0xae24d0
        R.push(0x9870e0); // 7ae746: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7ae74b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7ae750: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7ae753: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7ae75d: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7ae75f: add esp, 0x200
        return R.ret(1); // 7ae765: ret 4
      case 0x7ae768:
        R.m.w8(((R.ecx + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7ae768: mov byte ptr [ecx + 0xa], al
        R.eax = (0x1) | 0; // 7ae76b: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7ae770: add esp, 0x200
        return R.ret(1); // 7ae776: ret 4
      default: throw new Error(`f_7ae6e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
