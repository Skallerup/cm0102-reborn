// 0x6b7cf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6b7cf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6b7cf0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6b7cf0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 6b7cf0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 6b7cf4: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b7cfa: test eax, eax
        if (R.zf) { pc = 0x6b7dd7; continue; } // 6b7cfc: je 0x6b7dd7
        pc = 0x6b7d02; continue;
      case 0x6b7d02:
        R.ecx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 6b7d02: mov ecx, dword ptr [esp + 0x208]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6b7d09: test ecx, ecx
        if (R.zf) { pc = 0x6b7dd7; continue; } // 6b7d0b: je 0x6b7dd7
        pc = 0x6b7d11; continue;
      case 0x6b7d11:
        R.sub(R.m.u32(((R.eax + 0x1c) | 0) >>> 0), (R.ecx >>> 0), 32); // 6b7d11: cmp dword ptr [eax + 0x1c], ecx
        if (R.zf) { pc = 0x6b7d34; continue; } // 6b7d14: je 0x6b7d34
        pc = 0x6b7d16; continue;
      case 0x6b7d16:
        R.sub(R.m.u32(((R.eax + 0x20) | 0) >>> 0), (R.ecx >>> 0), 32); // 6b7d16: cmp dword ptr [eax + 0x20], ecx
        if (!R.zf) { pc = 0x6b7da5; continue; } // 6b7d19: jne 0x6b7da5
        pc = 0x6b7d1f; continue;
      case 0x6b7d1f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b7d1f: mov cl, byte ptr [eax + 0x49]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6b7d22: cmp cl, 0xff
        if (R.cLE) { pc = 0x6b7d77; continue; } // 6b7d25: jle 0x6b7d77
        pc = 0x6b7d27; continue;
      case 0x6b7d27:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x4a) | 0) >>> 0), 8); // 6b7d27: cmp cl, byte ptr [eax + 0x4a]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6b7d2a: setl al
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6b7d2d: add esp, 0x200
        return R.ret(0); // 6b7d33: ret 
      case 0x6b7d34:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b7d34: mov cl, byte ptr [eax + 0x49]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6b7d37: cmp cl, 0xff
        if (R.cLE) { pc = 0x6b7d49; continue; } // 6b7d3a: jle 0x6b7d49
        pc = 0x6b7d3c; continue;
      case 0x6b7d3c:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x4a) | 0) >>> 0), 8); // 6b7d3c: cmp cl, byte ptr [eax + 0x4a]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6b7d3f: setg al
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6b7d42: add esp, 0x200
        return R.ret(0); // 6b7d48: ret 
      case 0x6b7d49:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b7d49: mov cl, byte ptr [eax + 0x47]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6b7d4c: cmp cl, 0xff
        if (R.cLE) { pc = 0x6b7d5e; continue; } // 6b7d4f: jle 0x6b7d5e
        pc = 0x6b7d51; continue;
      case 0x6b7d51:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x48) | 0) >>> 0), 8); // 6b7d51: cmp cl, byte ptr [eax + 0x48]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6b7d54: setg al
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6b7d57: add esp, 0x200
        return R.ret(0); // 6b7d5d: ret 
      case 0x6b7d5e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b7d5e: mov cl, byte ptr [eax + 0x43]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6b7d61: cmp cl, 0xff
        if (R.cLE) { pc = 0x6b7e3a; continue; } // 6b7d64: jle 0x6b7e3a
        pc = 0x6b7d6a; continue;
      case 0x6b7d6a:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x44) | 0) >>> 0), 8); // 6b7d6a: cmp cl, byte ptr [eax + 0x44]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6b7d6d: setg al
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6b7d70: add esp, 0x200
        return R.ret(0); // 6b7d76: ret 
      case 0x6b7d77:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b7d77: mov cl, byte ptr [eax + 0x47]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6b7d7a: cmp cl, 0xff
        if (R.cLE) { pc = 0x6b7d8c; continue; } // 6b7d7d: jle 0x6b7d8c
        pc = 0x6b7d7f; continue;
      case 0x6b7d7f:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x48) | 0) >>> 0), 8); // 6b7d7f: cmp cl, byte ptr [eax + 0x48]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6b7d82: setl al
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6b7d85: add esp, 0x200
        return R.ret(0); // 6b7d8b: ret 
      case 0x6b7d8c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b7d8c: mov cl, byte ptr [eax + 0x43]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6b7d8f: cmp cl, 0xff
        if (R.cLE) { pc = 0x6b7e3a; continue; } // 6b7d92: jle 0x6b7e3a
        pc = 0x6b7d98; continue;
      case 0x6b7d98:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x44) | 0) >>> 0), 8); // 6b7d98: cmp cl, byte ptr [eax + 0x44]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6b7d9b: setl al
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6b7d9e: add esp, 0x200
        return R.ret(0); // 6b7da4: ret 
      case 0x6b7da5:
        R.eax = (((R.esp) | 0)) | 0; // 6b7da5: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 6b7da9: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 6b7db0: push eax
        R.push((R.ecx >>> 0)); // 6b7db1: push ecx
        R.push(0x0); // 6b7db2: push 0
        R.push(0x0); // 6b7db4: push 0
        R.push(0xa15708); // 6b7db6: push 0xa15708
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6b7dbb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b7dc0: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 6b7dc3: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 6b7dc7: lea eax, [esp + 0x100]
        R.push(0xcfb); // 6b7dce: push 0xcfb
        R.push((R.edx >>> 0)); // 6b7dd3: push edx
        R.push((R.eax >>> 0)); // 6b7dd4: push eax
        pc = 0x6b7e07; continue; // 6b7dd5: jmp 0x6b7e07
      case 0x6b7dd7:
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 6b7dd7: lea ecx, [esp + 0x100]
        R.edx = (((R.esp) | 0)) | 0; // 6b7dde: lea edx, [esp]
        R.push((R.ecx >>> 0)); // 6b7de2: push ecx
        R.push((R.edx >>> 0)); // 6b7de3: push edx
        R.push(0x0); // 6b7de4: push 0
        R.push(0x0); // 6b7de6: push 0
        R.push(0xa15708); // 6b7de8: push 0xa15708
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6b7ded: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b7df2: add esp, 0x14
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 6b7df5: lea eax, [esp + 0x100]
        R.ecx = (((R.esp) | 0)) | 0; // 6b7dfc: lea ecx, [esp]
        R.push(0xced); // 6b7e00: push 0xced
        R.push((R.eax >>> 0)); // 6b7e05: push eax
        R.push((R.ecx >>> 0)); // 6b7e06: push ecx
        pc = 0x6b7e07; continue;
      case 0x6b7e07:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6b7e07: call 0x90d130
        R.push((R.eax >>> 0)); // 6b7e0c: push eax
        R.push(0x9870e8); // 6b7e0d: push 0x9870e8
        R.push(0xae24d0); // 6b7e12: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6b7e17: call 0x944c9f
        R.push(0x0); // 6b7e1c: push 0
        R.push(0xae24d0); // 6b7e1e: push 0xae24d0
        R.push(0x9870e0); // 6b7e23: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6b7e28: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6b7e2d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6b7e30: mov dword ptr [0xb67a34], 0
        pc = 0x6b7e3a; continue;
      case 0x6b7e3a:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6b7e3a: xor al, al
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6b7e3c: add esp, 0x200
        return R.ret(0); // 6b7e42: ret 
      default: throw new Error(`f_6b7cf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
