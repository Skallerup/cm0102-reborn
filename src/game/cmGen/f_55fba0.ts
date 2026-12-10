// 0x55fba0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 402ac0=14tc, 560140=1tc, 5601e0=1tc, 560290=1tc, 560340=1tc, 5603e0=1tc, 569540=2tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_55fba0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x55fba0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x55fba0:
        R.eax = (R.m.u32(((0xae290c) | 0) >>> 0)) | 0; // 55fba0: mov eax, dword ptr [0xae290c]
        R.edx = (R.m.u32(((0xae2910) | 0) >>> 0)) | 0; // 55fba5: mov edx, dword ptr [0xae2910]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 55fbab: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 55fbb1: push ebx
        R.push((R.ebp >>> 0)); // 55fbb2: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 55fbb3: mov ebp, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 55fbb5: xor ebx, ebx
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 55fbb7: lea ecx, [eax + 2]
        R.push((R.esi >>> 0)); // 55fbba: push esi
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 55fbbb: cmp ecx, edx
        R.push((R.edi >>> 0)); // 55fbbd: push edi
        R.esi = (0x2) | 0; // 55fbbe: mov esi, 2
        if (R.cBE) { pc = 0x55fc23; continue; } // 55fbc3: jbe 0x55fc23
        pc = 0x55fbc5; continue;
      case 0x55fbc5:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 55fbc5: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 55fbc9: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 55fbd0: push edx
        R.push((R.eax >>> 0)); // 55fbd1: push eax
        R.push((R.ebx >>> 0)); // 55fbd2: push ebx
        R.push((R.ebx >>> 0)); // 55fbd3: push ebx
        R.push(0x9c3734); // 55fbd4: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 55fbd9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 55fbde: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 55fbe1: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 55fbe5: lea edx, [esp + 0x110]
        R.push(0x86); // 55fbec: push 0x86
        R.push((R.ecx >>> 0)); // 55fbf1: push ecx
        R.push((R.edx >>> 0)); // 55fbf2: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 55fbf3: call 0x90d130
        R.push((R.eax >>> 0)); // 55fbf8: push eax
        R.push(0x9870e8); // 55fbf9: push 0x9870e8
        R.push(0xae24d0); // 55fbfe: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 55fc03: call 0x944c9f
        R.push((R.ebx >>> 0)); // 55fc08: push ebx
        R.push(0xae24d0); // 55fc09: push 0xae24d0
        R.push(0x9870e0); // 55fc0e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 55fc13: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 55fc18: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 55fc1b: mov dword ptr [0xb67a34], ebx
        pc = 0x55fc41; continue; // 55fc21: jmp 0x55fc41
      case 0x55fc23:
        R.ecx = (R.m.u32(((0xae2908) | 0) >>> 0)) | 0; // 55fc23: mov ecx, dword ptr [0xae2908]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x214) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55fc29: mov dx, word ptr [esp + 0x214]
        R.m.w16(((R.eax + R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 55fc31: mov word ptr [eax + ecx], dx
        R.eax = (R.m.u32(((0xae290c) | 0) >>> 0)) | 0; // 55fc35: mov eax, dword ptr [0xae290c]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 55fc3a: add eax, esi
        R.m.w32(((0xae290c) | 0) >>> 0, (R.eax >>> 0)); // 55fc3c: mov dword ptr [0xae290c], eax
        pc = 0x55fc41; continue;
      case 0x55fc41:
        R.eax = (R.m.u32(((0xae290c) | 0) >>> 0)) | 0; // 55fc41: mov eax, dword ptr [0xae290c]
        R.edx = (R.m.u32(((0xae2910) | 0) >>> 0)) | 0; // 55fc46: mov edx, dword ptr [0xae2910]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 55fc4c: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 55fc4f: cmp ecx, edx
        if (R.cBE) { pc = 0x55fcb1; continue; } // 55fc51: jbe 0x55fcb1
        pc = 0x55fc53; continue;
      case 0x55fc53:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 55fc53: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 55fc5a: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 55fc5e: push edx
        R.push((R.eax >>> 0)); // 55fc5f: push eax
        R.push((R.ebx >>> 0)); // 55fc60: push ebx
        R.push((R.ebx >>> 0)); // 55fc61: push ebx
        R.push(0x9c3734); // 55fc62: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 55fc67: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 55fc6c: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 55fc6f: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 55fc76: lea edx, [esp + 0x10]
        R.push(0x86); // 55fc7a: push 0x86
        R.push((R.ecx >>> 0)); // 55fc7f: push ecx
        R.push((R.edx >>> 0)); // 55fc80: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 55fc81: call 0x90d130
        R.push((R.eax >>> 0)); // 55fc86: push eax
        R.push(0x9870e8); // 55fc87: push 0x9870e8
        R.push(0xae24d0); // 55fc8c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 55fc91: call 0x944c9f
        R.push((R.ebx >>> 0)); // 55fc96: push ebx
        R.push(0xae24d0); // 55fc97: push 0xae24d0
        R.push(0x9870e0); // 55fc9c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 55fca1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 55fca6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 55fca9: mov dword ptr [0xb67a34], ebx
        pc = 0x55fccf; continue; // 55fcaf: jmp 0x55fccf
      case 0x55fcb1:
        R.ecx = (R.m.u32(((0xae2908) | 0) >>> 0)) | 0; // 55fcb1: mov ecx, dword ptr [0xae2908]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x218) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55fcb7: mov dx, word ptr [esp + 0x218]
        R.m.w16(((R.eax + R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 55fcbf: mov word ptr [eax + ecx], dx
        R.eax = (R.m.u32(((0xae290c) | 0) >>> 0)) | 0; // 55fcc3: mov eax, dword ptr [0xae290c]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 55fcc8: add eax, esi
        R.m.w32(((0xae290c) | 0) >>> 0, (R.eax >>> 0)); // 55fcca: mov dword ptr [0xae290c], eax
        pc = 0x55fccf; continue;
      case 0x55fccf:
        R.eax = (R.m.u32(((0xae290c) | 0) >>> 0)) | 0; // 55fccf: mov eax, dword ptr [0xae290c]
        R.edx = (R.m.u32(((0xae2910) | 0) >>> 0)) | 0; // 55fcd4: mov edx, dword ptr [0xae2910]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 55fcda: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 55fcdd: cmp ecx, edx
        if (R.cBE) { pc = 0x55fd3f; continue; } // 55fcdf: jbe 0x55fd3f
        pc = 0x55fce1; continue;
      case 0x55fce1:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 55fce1: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 55fce8: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 55fcec: push edx
        R.push((R.eax >>> 0)); // 55fced: push eax
        R.push((R.ebx >>> 0)); // 55fcee: push ebx
        R.push((R.ebx >>> 0)); // 55fcef: push ebx
        R.push(0x9c3734); // 55fcf0: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 55fcf5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 55fcfa: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 55fcfd: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 55fd04: lea edx, [esp + 0x10]
        R.push(0x86); // 55fd08: push 0x86
        R.push((R.ecx >>> 0)); // 55fd0d: push ecx
        R.push((R.edx >>> 0)); // 55fd0e: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 55fd0f: call 0x90d130
        R.push((R.eax >>> 0)); // 55fd14: push eax
        R.push(0x9870e8); // 55fd15: push 0x9870e8
        R.push(0xae24d0); // 55fd1a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 55fd1f: call 0x944c9f
        R.push((R.ebx >>> 0)); // 55fd24: push ebx
        R.push(0xae24d0); // 55fd25: push 0xae24d0
        R.push(0x9870e0); // 55fd2a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 55fd2f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 55fd34: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 55fd37: mov dword ptr [0xb67a34], ebx
        pc = 0x55fd5d; continue; // 55fd3d: jmp 0x55fd5d
      case 0x55fd3f:
        R.ecx = (R.m.u32(((0xae2908) | 0) >>> 0)) | 0; // 55fd3f: mov ecx, dword ptr [0xae2908]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x21c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55fd45: mov dx, word ptr [esp + 0x21c]
        R.m.w16(((R.eax + R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 55fd4d: mov word ptr [eax + ecx], dx
        R.eax = (R.m.u32(((0xae290c) | 0) >>> 0)) | 0; // 55fd51: mov eax, dword ptr [0xae290c]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 55fd56: add eax, esi
        R.m.w32(((0xae290c) | 0) >>> 0, (R.eax >>> 0)); // 55fd58: mov dword ptr [0xae290c], eax
        pc = 0x55fd5d; continue;
      case 0x55fd5d:
        R.eax = (R.m.u32(((0xae290c) | 0) >>> 0)) | 0; // 55fd5d: mov eax, dword ptr [0xae290c]
        R.edx = (R.m.u32(((0xae2910) | 0) >>> 0)) | 0; // 55fd62: mov edx, dword ptr [0xae2910]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 55fd68: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 55fd6b: cmp ecx, edx
        if (R.cBE) { pc = 0x55fdcd; continue; } // 55fd6d: jbe 0x55fdcd
        pc = 0x55fd6f; continue;
      case 0x55fd6f:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 55fd6f: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 55fd76: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 55fd7a: push edx
        R.push((R.eax >>> 0)); // 55fd7b: push eax
        R.push((R.ebx >>> 0)); // 55fd7c: push ebx
        R.push((R.ebx >>> 0)); // 55fd7d: push ebx
        R.push(0x9c3734); // 55fd7e: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 55fd83: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 55fd88: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 55fd8b: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 55fd92: lea edx, [esp + 0x10]
        R.push(0x86); // 55fd96: push 0x86
        R.push((R.ecx >>> 0)); // 55fd9b: push ecx
        R.push((R.edx >>> 0)); // 55fd9c: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 55fd9d: call 0x90d130
        R.push((R.eax >>> 0)); // 55fda2: push eax
        R.push(0x9870e8); // 55fda3: push 0x9870e8
        R.push(0xae24d0); // 55fda8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 55fdad: call 0x944c9f
        R.push((R.ebx >>> 0)); // 55fdb2: push ebx
        R.push(0xae24d0); // 55fdb3: push 0xae24d0
        R.push(0x9870e0); // 55fdb8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 55fdbd: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 55fdc2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 55fdc5: mov dword ptr [0xb67a34], ebx
        pc = 0x55fdeb; continue; // 55fdcb: jmp 0x55fdeb
      case 0x55fdcd:
        R.ecx = (R.m.u32(((0xae2908) | 0) >>> 0)) | 0; // 55fdcd: mov ecx, dword ptr [0xae2908]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x220) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55fdd3: mov dx, word ptr [esp + 0x220]
        R.m.w16(((R.eax + R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 55fddb: mov word ptr [eax + ecx], dx
        R.eax = (R.m.u32(((0xae290c) | 0) >>> 0)) | 0; // 55fddf: mov eax, dword ptr [0xae290c]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 55fde4: add eax, esi
        R.m.w32(((0xae290c) | 0) >>> 0, (R.eax >>> 0)); // 55fde6: mov dword ptr [0xae290c], eax
        pc = 0x55fdeb; continue;
      case 0x55fdeb:
        R.eax = (R.m.u32(((0xae290c) | 0) >>> 0)) | 0; // 55fdeb: mov eax, dword ptr [0xae290c]
        R.edx = (R.m.u32(((0xae2910) | 0) >>> 0)) | 0; // 55fdf0: mov edx, dword ptr [0xae2910]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 55fdf6: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 55fdf9: cmp ecx, edx
        if (R.cBE) { pc = 0x55fe5b; continue; } // 55fdfb: jbe 0x55fe5b
        pc = 0x55fdfd; continue;
      case 0x55fdfd:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 55fdfd: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 55fe04: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 55fe08: push edx
        R.push((R.eax >>> 0)); // 55fe09: push eax
        R.push((R.ebx >>> 0)); // 55fe0a: push ebx
        R.push((R.ebx >>> 0)); // 55fe0b: push ebx
        R.push(0x9c3734); // 55fe0c: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 55fe11: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 55fe16: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 55fe19: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 55fe20: lea edx, [esp + 0x10]
        R.push(0x8a); // 55fe24: push 0x8a
        R.push((R.ecx >>> 0)); // 55fe29: push ecx
        R.push((R.edx >>> 0)); // 55fe2a: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 55fe2b: call 0x90d130
        R.push((R.eax >>> 0)); // 55fe30: push eax
        R.push(0x9870e8); // 55fe31: push 0x9870e8
        R.push(0xae24d0); // 55fe36: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 55fe3b: call 0x944c9f
        R.push((R.ebx >>> 0)); // 55fe40: push ebx
        R.push(0xae24d0); // 55fe41: push 0xae24d0
        R.push(0x9870e0); // 55fe46: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 55fe4b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 55fe50: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 55fe53: mov dword ptr [0xb67a34], ebx
        pc = 0x55fe76; continue; // 55fe59: jmp 0x55fe76
      case 0x55fe5b:
        R.ecx = (R.m.u32(((0xae2908) | 0) >>> 0)) | 0; // 55fe5b: mov ecx, dword ptr [0xae2908]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x224) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55fe61: mov dl, byte ptr [esp + 0x224]
        R.m.w8(((R.eax + R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 55fe68: mov byte ptr [eax + ecx], dl
        R.eax = (R.m.u32(((0xae290c) | 0) >>> 0)) | 0; // 55fe6b: mov eax, dword ptr [0xae290c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 55fe70: inc eax
        R.m.w32(((0xae290c) | 0) >>> 0, (R.eax >>> 0)); // 55fe71: mov dword ptr [0xae290c], eax
        pc = 0x55fe76; continue;
      case 0x55fe76:
        R.eax = (R.m.u32(((0xae290c) | 0) >>> 0)) | 0; // 55fe76: mov eax, dword ptr [0xae290c]
        R.edx = (R.m.u32(((0xae2910) | 0) >>> 0)) | 0; // 55fe7b: mov edx, dword ptr [0xae2910]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 55fe81: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 55fe84: cmp ecx, edx
        if (R.cBE) { pc = 0x55feed; continue; } // 55fe86: jbe 0x55feed
        pc = 0x55fe88; continue;
      case 0x55fe88:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 55fe88: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 55fe8f: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 55fe93: push edx
        R.push((R.eax >>> 0)); // 55fe94: push eax
        R.push((R.ebx >>> 0)); // 55fe95: push ebx
        R.push((R.ebx >>> 0)); // 55fe96: push ebx
        R.push(0x9c3734); // 55fe97: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 55fe9c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 55fea1: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 55fea4: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 55feab: lea edx, [esp + 0x10]
        R.push(0x85); // 55feaf: push 0x85
        R.push((R.ecx >>> 0)); // 55feb4: push ecx
        R.push((R.edx >>> 0)); // 55feb5: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 55feb6: call 0x90d130
        R.push((R.eax >>> 0)); // 55febb: push eax
        R.push(0x9870e8); // 55febc: push 0x9870e8
        R.push(0xae24d0); // 55fec1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 55fec6: call 0x944c9f
        R.push((R.ebx >>> 0)); // 55fecb: push ebx
        R.push(0xae24d0); // 55fecc: push 0xae24d0
        R.push(0x9870e0); // 55fed1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 55fed6: call 0x5e8290
        R.edi = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 55fedb: mov edi, dword ptr [esp + 0x24c]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 55fee2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 55fee5: mov dword ptr [0xb67a34], ebx
        pc = 0x55ff0d; continue; // 55feeb: jmp 0x55ff0d
      case 0x55feed:
        R.edi = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 55feed: mov edi, dword ptr [esp + 0x228]
        R.edx = (R.m.u32(((0xae2908) | 0) >>> 0)) | 0; // 55fef4: mov edx, dword ptr [0xae2908]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 55fefa: cmp edi, ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 55fefc: setne cl
        R.m.w8(((R.eax + R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 55feff: mov byte ptr [eax + edx], cl
        R.eax = (R.m.u32(((0xae290c) | 0) >>> 0)) | 0; // 55ff02: mov eax, dword ptr [0xae290c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 55ff07: inc eax
        R.m.w32(((0xae290c) | 0) >>> 0, (R.eax >>> 0)); // 55ff08: mov dword ptr [0xae290c], eax
        pc = 0x55ff0d; continue;
      case 0x55ff0d:
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 55ff0d: cmp edi, ebx
        if (R.zf) { pc = 0x55ff4e; continue; } // 55ff0f: je 0x55ff4e
        pc = 0x55ff11; continue;
      case 0x55ff11:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u8(((R.esp + 0x224) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55ff11: movzx si, byte ptr [esp + 0x224]
        R.push((R.esi >>> 0)); // 55ff1a: push esi
        R.ecx = (0xae2908) | 0; // 55ff1b: mov ecx, 0xae2908
        R.call(0x5601e0, { n: 1, thisEcx: true, calleeClean: true }); // 55ff20: call 0x5601e0
        R.edx = (R.m.u32(((0xae2908) | 0) >>> 0)) | 0; // 55ff25: mov edx, dword ptr [0xae2908]
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 55ff2b: movsx eax, si
        R.esi = ((R.edi >>> 0)) | 0; // 55ff2e: mov esi, edi
        R.edi = (R.m.u32(((0xae290c) | 0) >>> 0)) | 0; // 55ff30: mov edi, dword ptr [0xae290c]
        R.ecx = ((R.eax >>> 0)) | 0; // 55ff36: mov ecx, eax
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 55ff38: add edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 55ff3a: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 55ff3c: shr ecx, 2
        R.str('rep movsd'); // 55ff3f: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 55ff41: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 55ff43: and ecx, 3
        R.str('rep movsb'); // 55ff46: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.m.w32(((0xae290c) | 0) >>> 0, R.add(R.m.u32(((0xae290c) | 0) >>> 0), (R.eax >>> 0), 32)); // 55ff48: add dword ptr [0xae290c], eax
        pc = 0x55ff4e; continue;
      case 0x55ff4e:
        R.eax = (R.m.u32(((0xae290c) | 0) >>> 0)) | 0; // 55ff4e: mov eax, dword ptr [0xae290c]
        R.edx = (R.m.u32(((0xae2910) | 0) >>> 0)) | 0; // 55ff53: mov edx, dword ptr [0xae2910]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 55ff59: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 55ff5c: cmp ecx, edx
        if (R.cBE) { pc = 0x55ffbe; continue; } // 55ff5e: jbe 0x55ffbe
        pc = 0x55ff60; continue;
      case 0x55ff60:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 55ff60: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 55ff67: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 55ff6b: push edx
        R.push((R.eax >>> 0)); // 55ff6c: push eax
        R.push((R.ebx >>> 0)); // 55ff6d: push ebx
        R.push((R.ebx >>> 0)); // 55ff6e: push ebx
        R.push(0x9c3734); // 55ff6f: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 55ff74: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 55ff79: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 55ff7c: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 55ff83: lea edx, [esp + 0x10]
        R.push(0x8a); // 55ff87: push 0x8a
        R.push((R.ecx >>> 0)); // 55ff8c: push ecx
        R.push((R.edx >>> 0)); // 55ff8d: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 55ff8e: call 0x90d130
        R.push((R.eax >>> 0)); // 55ff93: push eax
        R.push(0x9870e8); // 55ff94: push 0x9870e8
        R.push(0xae24d0); // 55ff99: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 55ff9e: call 0x944c9f
        R.push((R.ebx >>> 0)); // 55ffa3: push ebx
        R.push(0xae24d0); // 55ffa4: push 0xae24d0
        R.push(0x9870e0); // 55ffa9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 55ffae: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 55ffb3: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 55ffb6: mov dword ptr [0xb67a34], ebx
        pc = 0x55ffd9; continue; // 55ffbc: jmp 0x55ffd9
      case 0x55ffbe:
        R.ecx = (R.m.u32(((0xae2908) | 0) >>> 0)) | 0; // 55ffbe: mov ecx, dword ptr [0xae2908]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x22c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55ffc4: mov dl, byte ptr [esp + 0x22c]
        R.m.w8(((R.eax + R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 55ffcb: mov byte ptr [eax + ecx], dl
        R.eax = (R.m.u32(((0xae290c) | 0) >>> 0)) | 0; // 55ffce: mov eax, dword ptr [0xae290c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 55ffd3: inc eax
        R.m.w32(((0xae290c) | 0) >>> 0, (R.eax >>> 0)); // 55ffd4: mov dword ptr [0xae290c], eax
        pc = 0x55ffd9; continue;
      case 0x55ffd9:
        R.esi = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 55ffd9: mov esi, dword ptr [esp + 0x230]
        R.ecx = (0xae2908) | 0; // 55ffe0: mov ecx, 0xae2908
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 55ffe5: cmp esi, ebx
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 55ffe7: setne al
        R.push((R.eax >>> 0)); // 55ffea: push eax
        R.call(0x560140, { n: 1, thisEcx: true, calleeClean: true }); // 55ffeb: call 0x560140
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 55fff0: cmp esi, ebx
        if (R.zf) { pc = 0x560009; continue; } // 55fff2: je 0x560009
        pc = 0x55fff4; continue;
      case 0x55fff4:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.esp + 0x22c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55fff4: movzx cx, byte ptr [esp + 0x22c]
        R.push((R.ecx >>> 0)); // 55fffd: push ecx
        R.push((R.esi >>> 0)); // 55fffe: push esi
        R.ecx = (0xae2908) | 0; // 55ffff: mov ecx, 0xae2908
        R.call(0x569540, { n: 2, thisEcx: true, calleeClean: true }); // 560004: call 0x569540
        pc = 0x560009; continue;
      case 0x560009:
        R.esi = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 560009: mov esi, dword ptr [esp + 0x234]
        R.ecx = (0xae2908) | 0; // 560010: mov ecx, 0xae2908
        R.push((R.esi >>> 0)); // 560015: push esi
        R.call(0x560340, { n: 1, thisEcx: true, calleeClean: true }); // 560016: call 0x560340
        R.ebx = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 56001b: mov ebx, dword ptr [esp + 0x238]
        R.ecx = (0xae2908) | 0; // 560022: mov ecx, 0xae2908
        R.push((R.ebx >>> 0)); // 560027: push ebx
        R.call(0x560290, { n: 1, thisEcx: true, calleeClean: true }); // 560028: call 0x560290
        R.edx = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 56002d: mov edx, dword ptr [esp + 0x23c]
        R.ecx = (0xae2908) | 0; // 560034: mov ecx, 0xae2908
        R.push((R.edx >>> 0)); // 560039: push edx
        R.call(0x5601e0, { n: 1, thisEcx: true, calleeClean: true }); // 56003a: call 0x5601e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x12e99e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56003f: mov cx, word ptr [ebp + 0x12e99e]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xf9, 16); // 560046: cmp cx, 0xf9
        if (R.cL) { pc = 0x560068; continue; } // 56004b: jl 0x560068
        pc = 0x56004d; continue;
      case 0x56004d:
        R.edi = (R.pop()) | 0; // 56004d: pop edi
        R.m.w32(((R.ebp + 0x12f54d) | 0) >>> 0, 0x1); // 56004e: mov dword ptr [ebp + 0x12f54d], 1
        R.esi = (R.pop()) | 0; // 560058: pop esi
        R.ebp = (R.pop()) | 0; // 560059: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 56005a: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 56005e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56005f: add esp, 0x200
        return R.ret(11); // 560065: ret 0x2c
      case 0x560068:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 560068: movsx eax, cx
        R.edi = ((R.ebp >>> 0)) | 0; // 56006b: mov edi, ebp
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 56006d: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 560070: shl edx, 6
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 560073: sub edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 560075: shl edx, 4
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 560078: add edi, edx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 56007a: inc ecx
        R.m.w16(((R.ebp + 0x12e99e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 56007b: mov word ptr [ebp + 0x12e99e], cx
        R.edx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 560082: mov edx, dword ptr [esp + 0x230]
        R.edi = (((R.eax + R.edi + 0x4) | 0)) | 0; // 560089: lea edi, [eax + edi + 4]
        R.ecx = (0x2fc) | 0; // 56008d: mov ecx, 0x2fc
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 560092: xor eax, eax
        R.str('rep stosd'); // 560094: rep stosd dword ptr es:[edi], eax
        R.ecx = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 560096: mov ecx, dword ptr [esp + 0x23c]
        R.push((R.ecx >>> 0)); // 56009d: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 56009e: mov ecx, dword ptr [esp + 0x230]
        R.push((R.ebx >>> 0)); // 5600a5: push ebx
        R.push((R.esi >>> 0)); // 5600a6: push esi
        R.push((R.edx >>> 0)); // 5600a7: push edx
        R.edx = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 5600a8: mov edx, dword ptr [esp + 0x238]
        R.push((R.ecx >>> 0)); // 5600af: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 5600b0: mov ecx, dword ptr [esp + 0x238]
        R.push((R.edx >>> 0)); // 5600b7: push edx
        R.edx = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 5600b8: mov edx, dword ptr [esp + 0x238]
        R.push((R.ecx >>> 0)); // 5600bf: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 5600c0: mov ecx, dword ptr [esp + 0x238]
        R.str('stosb'); // 5600c7: stosb byte ptr es:[edi], al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x12e99e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5600c8: mov ax, word ptr [ebp + 0x12e99e]
        R.push((R.edx >>> 0)); // 5600cf: push edx
        R.edx = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 5600d0: mov edx, dword ptr [esp + 0x238]
        R.push((R.ecx >>> 0)); // 5600d7: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 5600d8: mov ecx, dword ptr [esp + 0x238]
        R.push((R.edx >>> 0)); // 5600df: push edx
        R.edx = (((R.eax + -0x1) | 0)) | 0; // 5600e0: lea edx, [eax - 1]
        R.push((R.ecx >>> 0)); // 5600e3: push ecx
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5600e4: movsx eax, ax
        R.ecx = (((R.ebp + 0xba95e) | 0)) | 0; // 5600e7: lea ecx, [ebp + 0xba95e]
        R.push((R.edx >>> 0)); // 5600ed: push edx
        R.push((R.ecx >>> 0)); // 5600ee: push ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5600ef: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 5600f2: shl ecx, 6
        R.edx = (((R.ebp + 0x4) | 0)) | 0; // 5600f5: lea edx, [ebp + 4]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5600f8: sub ecx, eax
        R.push((R.edx >>> 0)); // 5600fa: push edx
        R.edx = ((R.ebp >>> 0)) | 0; // 5600fb: mov edx, ebp
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5600fd: shl ecx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 560100: add edx, ecx
        R.ecx = (((R.eax + R.edx + -0xbed) | 0)) | 0; // 560102: lea ecx, [eax + edx - 0xbed]
        R.call(0x402ac0, { n: 14, thisEcx: true, calleeClean: true }); // 560109: call 0x402ac0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x12e99e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56010e: mov ax, word ptr [ebp + 0x12e99e]
        R.ecx = ((R.ebp >>> 0)) | 0; // 560115: mov ecx, ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.incdec(((R.eax >>> 0) & 0xffff), -1, 16)) & 0xffff) << 0)) | 0; // 560117: dec ax
        R.push((R.eax >>> 0)); // 560119: push eax
        R.call(0x5603e0, { n: 1, thisEcx: true, calleeClean: true }); // 56011a: call 0x5603e0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x12e99e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56011f: mov ax, word ptr [ebp + 0x12e99e]
        R.edi = (R.pop()) | 0; // 560126: pop edi
        R.esi = (R.pop()) | 0; // 560127: pop esi
        R.ebp = (R.pop()) | 0; // 560128: pop ebp
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 560129: dec eax
        R.ebx = (R.pop()) | 0; // 56012a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56012b: add esp, 0x200
        return R.ret(11); // 560131: ret 0x2c
      default: throw new Error(`f_55fba0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
