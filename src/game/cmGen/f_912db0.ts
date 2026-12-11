// 0x912db0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_912db0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x912db0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x912db0:
        R.eax = (((R.m.u8(((R.ecx + 0xee) | 0) >>> 0)) << 24 >> 24)) | 0; // 912db0: movsx eax, byte ptr [ecx + 0xee]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 912db7: sub esp, 0x200
        R.sub((R.eax >>> 0), 0x3, 32); // 912dbd: cmp eax, 3
        if (!R.cBE) { pc = 0x912e24; continue; } // 912dc0: ja 0x912e24
        pc = 0x912dc2; continue;
      case 0x912dc2:
        pc = [0x912e87, 0x912dc9, 0x912de4, 0x912e04][R.eax >>> 0]; continue; // 912dc2: jmp dword ptr [eax*4 + 0x912e94]
      case 0x912dc9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x204) | 0) >>> 0)) & 0xff) << 0)) | 0; // 912dc9: mov dl, byte ptr [esp + 0x204]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 912dd0: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 912dd2: cmp dl, 1
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 912dd5: setne al
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 912dd8: add eax, 3
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 912ddb: add esp, 0x200
        return R.ret(1); // 912de1: ret 4
      case 0x912de4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x204) | 0) >>> 0)) & 0xff) << 0)) | 0; // 912de4: mov al, byte ptr [esp + 0x204]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 912deb: cmp al, 3
        if (R.zf) { pc = 0x912df7; continue; } // 912ded: je 0x912df7
        pc = 0x912def; continue;
      case 0x912def:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 912def: cmp al, 6
        if (!R.zf) { pc = 0x912e87; continue; } // 912df1: jne 0x912e87
        pc = 0x912df7; continue;
      case 0x912df7:
        R.eax = ((R.eax & 0xffff0000) | (((0x3) & 0xffff) << 0)) | 0; // 912df7: mov ax, 3
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 912dfb: add esp, 0x200
        return R.ret(1); // 912e01: ret 4
      case 0x912e04:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x204) | 0) >>> 0)) & 0xff) << 0)) | 0; // 912e04: mov al, byte ptr [esp + 0x204]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 912e0b: cmp al, 1
        if (R.zf) { pc = 0x912e17; continue; } // 912e0d: je 0x912e17
        pc = 0x912e0f; continue;
      case 0x912e0f:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 912e0f: cmp al, 3
        if (R.zf) { pc = 0x912e17; continue; } // 912e11: je 0x912e17
        pc = 0x912e13; continue;
      case 0x912e13:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 912e13: cmp al, 5
        if (!R.zf) { pc = 0x912e87; continue; } // 912e15: jne 0x912e87
        pc = 0x912e17; continue;
      case 0x912e17:
        R.eax = ((R.eax & 0xffff0000) | (((0x3) & 0xffff) << 0)) | 0; // 912e17: mov ax, 3
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 912e1b: add esp, 0x200
        return R.ret(1); // 912e21: ret 4
      case 0x912e24:
        R.eax = (((R.esp) | 0)) | 0; // 912e24: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 912e28: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 912e2f: push eax
        R.push((R.ecx >>> 0)); // 912e30: push ecx
        R.push(0x0); // 912e31: push 0
        R.push(0x0); // 912e33: push 0
        R.push(0xad4680); // 912e35: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 912e3a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 912e3f: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 912e42: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 912e46: lea eax, [esp + 0x100]
        R.push(0x37f); // 912e4d: push 0x37f
        R.push((R.edx >>> 0)); // 912e52: push edx
        R.push((R.eax >>> 0)); // 912e53: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 912e54: call 0x90d130
        R.push((R.eax >>> 0)); // 912e59: push eax
        R.push(0x9870e8); // 912e5a: push 0x9870e8
        R.push(0xae24d0); // 912e5f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 912e64: call 0x944c9f
        R.push(0x0); // 912e69: push 0
        R.push(0xae24d0); // 912e6b: push 0xae24d0
        R.push(0x9870e0); // 912e70: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 912e75: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 912e7a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 912e7d: mov dword ptr [0xb67a34], 0
        pc = 0x912e87; continue;
      case 0x912e87:
        R.eax = ((R.eax & 0xffff0000) | (((0x4) & 0xffff) << 0)) | 0; // 912e87: mov ax, 4
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 912e8b: add esp, 0x200
        return R.ret(1); // 912e91: ret 4
      default: throw new Error(`f_912db0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
