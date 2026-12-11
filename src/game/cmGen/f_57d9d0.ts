// 0x57d9d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57d9d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57d9d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57d9d0:
        R.eax = (((R.m.u8(((R.ecx + 0xf6) | 0) >>> 0)) << 24 >> 24)) | 0; // 57d9d0: movsx eax, byte ptr [ecx + 0xf6]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 57d9d7: sub esp, 0x200
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 57d9dd: dec eax
        if (R.zf) { pc = 0x57da7b; continue; } // 57d9de: je 0x57da7b
        pc = 0x57d9e4; continue;
      case 0x57d9e4:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 57d9e4: dec eax
        if (R.zf) { pc = 0x57da57; continue; } // 57d9e5: je 0x57da57
        pc = 0x57d9e7; continue;
      case 0x57d9e7:
        R.eax = (((R.esp) | 0)) | 0; // 57d9e7: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 57d9eb: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 57d9f2: push eax
        R.push((R.ecx >>> 0)); // 57d9f3: push ecx
        R.push(0x0); // 57d9f4: push 0
        R.push(0x0); // 57d9f6: push 0
        R.push(0x9c4674); // 57d9f8: push 0x9c4674
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57d9fd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57da02: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 57da05: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 57da09: lea eax, [esp + 0x100]
        R.push(0x245); // 57da10: push 0x245
        R.push((R.edx >>> 0)); // 57da15: push edx
        R.push((R.eax >>> 0)); // 57da16: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57da17: call 0x90d130
        R.push((R.eax >>> 0)); // 57da1c: push eax
        R.push(0x9870e8); // 57da1d: push 0x9870e8
        R.push(0xae24d0); // 57da22: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57da27: call 0x944c9f
        R.push(0x0); // 57da2c: push 0
        R.push(0xae24d0); // 57da2e: push 0xae24d0
        R.push(0x9870e0); // 57da33: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57da38: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57da3d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 57da40: mov dword ptr [0xb67a34], 0
        R.eax = ((R.eax & 0xffff0000) | (((0x5) & 0xffff) << 0)) | 0; // 57da4a: mov ax, 5
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57da4e: add esp, 0x200
        return R.ret(1); // 57da54: ret 4
      case 0x57da57:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x204) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57da57: mov al, byte ptr [esp + 0x204]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 57da5e: test al, al
        if (R.zf) { pc = 0x57da9b; continue; } // 57da60: je 0x57da9b
        pc = 0x57da62; continue;
      case 0x57da62:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 57da62: cmp al, 2
        if (R.zf) { pc = 0x57da9b; continue; } // 57da64: je 0x57da9b
        pc = 0x57da66; continue;
      case 0x57da66:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 57da66: cmp al, 5
        if (R.zf) { pc = 0x57da9b; continue; } // 57da68: je 0x57da9b
        pc = 0x57da6a; continue;
      case 0x57da6a:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 57da6a: cmp al, 7
        if (R.zf) { pc = 0x57da9b; continue; } // 57da6c: je 0x57da9b
        pc = 0x57da6e; continue;
      case 0x57da6e:
        R.eax = ((R.eax & 0xffff0000) | (((0x5) & 0xffff) << 0)) | 0; // 57da6e: mov ax, 5
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57da72: add esp, 0x200
        return R.ret(1); // 57da78: ret 4
      case 0x57da7b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x204) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57da7b: mov al, byte ptr [esp + 0x204]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 57da82: test al, al
        if (R.zf) { pc = 0x57da9b; continue; } // 57da84: je 0x57da9b
        pc = 0x57da86; continue;
      case 0x57da86:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 57da86: cmp al, 2
        if (R.zf) { pc = 0x57da9b; continue; } // 57da88: je 0x57da9b
        pc = 0x57da8a; continue;
      case 0x57da8a:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 57da8a: cmp al, 5
        if (R.zf) { pc = 0x57da9b; continue; } // 57da8c: je 0x57da9b
        pc = 0x57da8e; continue;
      case 0x57da8e:
        R.eax = ((R.eax & 0xffff0000) | (((0x5) & 0xffff) << 0)) | 0; // 57da8e: mov ax, 5
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57da92: add esp, 0x200
        return R.ret(1); // 57da98: ret 4
      case 0x57da9b:
        R.eax = ((R.eax & 0xffff0000) | (((0x6) & 0xffff) << 0)) | 0; // 57da9b: mov ax, 6
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57da9f: add esp, 0x200
        return R.ret(1); // 57daa5: ret 4
      default: throw new Error(`f_57d9d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
