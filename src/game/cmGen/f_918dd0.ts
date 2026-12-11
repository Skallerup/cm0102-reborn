// 0x918dd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_918dd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x918dd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x918dd0:
        R.eax = (((R.m.u8(((R.ecx + 0xf6) | 0) >>> 0)) << 24 >> 24)) | 0; // 918dd0: movsx eax, byte ptr [ecx + 0xf6]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 918dd7: sub esp, 0x200
        R.sub((R.eax >>> 0), 0x3, 32); // 918ddd: cmp eax, 3
        if (!R.cBE) { pc = 0x918e3b; continue; } // 918de0: ja 0x918e3b
        pc = 0x918de2; continue;
      case 0x918de2:
        pc = [0x918e9e, 0x918de9, 0x918dfc, 0x918e20][R.eax >>> 0]; continue; // 918de2: jmp dword ptr [eax*4 + 0x918eac]
      case 0x918de9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x204) | 0) >>> 0)) & 0xff) << 0)) | 0; // 918de9: mov al, byte ptr [esp + 0x204]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 918df0: cmp al, 2
        if (R.zf) { pc = 0x918e13; continue; } // 918df2: je 0x918e13
        pc = 0x918df4; continue;
      case 0x918df4:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 918df4: cmp al, 4
        if (R.zf) { pc = 0x918e13; continue; } // 918df6: je 0x918e13
        pc = 0x918df8; continue;
      case 0x918df8:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 918df8: cmp al, 6
        pc = 0x918e09; continue; // 918dfa: jmp 0x918e09
      case 0x918dfc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x204) | 0) >>> 0)) & 0xff) << 0)) | 0; // 918dfc: mov al, byte ptr [esp + 0x204]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 918e03: cmp al, 2
        if (R.zf) { pc = 0x918e13; continue; } // 918e05: je 0x918e13
        pc = 0x918e07; continue;
      case 0x918e07:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 918e07: cmp al, 4
        pc = 0x918e09; continue;
      case 0x918e09:
        if (R.zf) { pc = 0x918e13; continue; } // 918e09: je 0x918e13
        pc = 0x918e0b; continue;
      case 0x918e0b:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 918e0b: cmp al, 7
        if (!R.zf) { pc = 0x918e9e; continue; } // 918e0d: jne 0x918e9e
        pc = 0x918e13; continue;
      case 0x918e13:
        R.eax = ((R.eax & 0xffff0000) | (((0x6) & 0xffff) << 0)) | 0; // 918e13: mov ax, 6
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 918e17: add esp, 0x200
        return R.ret(1); // 918e1d: ret 4
      case 0x918e20:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x204) | 0) >>> 0)) & 0xff) << 0)) | 0; // 918e20: mov dl, byte ptr [esp + 0x204]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 918e27: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 918e29: cmp dl, 2
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 918e2c: setne al
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 918e2f: add eax, 5
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 918e32: add esp, 0x200
        return R.ret(1); // 918e38: ret 4
      case 0x918e3b:
        R.eax = (((R.esp) | 0)) | 0; // 918e3b: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 918e3f: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 918e46: push eax
        R.push((R.ecx >>> 0)); // 918e47: push ecx
        R.push(0x0); // 918e48: push 0
        R.push(0x0); // 918e4a: push 0
        R.push(0xad4a6c); // 918e4c: push 0xad4a6c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 918e51: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 918e56: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 918e59: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 918e5d: lea eax, [esp + 0x100]
        R.push(0x25f); // 918e64: push 0x25f
        R.push((R.edx >>> 0)); // 918e69: push edx
        R.push((R.eax >>> 0)); // 918e6a: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 918e6b: call 0x90d130
        R.push((R.eax >>> 0)); // 918e70: push eax
        R.push(0x9870e8); // 918e71: push 0x9870e8
        R.push(0xae24d0); // 918e76: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 918e7b: call 0x944c9f
        R.push(0x0); // 918e80: push 0
        R.push(0xae24d0); // 918e82: push 0xae24d0
        R.push(0x9870e0); // 918e87: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 918e8c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 918e91: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 918e94: mov dword ptr [0xb67a34], 0
        pc = 0x918e9e; continue;
      case 0x918e9e:
        R.eax = ((R.eax & 0xffff0000) | (((0x5) & 0xffff) << 0)) | 0; // 918e9e: mov ax, 5
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 918ea2: add esp, 0x200
        return R.ret(1); // 918ea8: ret 4
      default: throw new Error(`f_918dd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
