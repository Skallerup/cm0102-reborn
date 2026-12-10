// 0x785670 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_785670(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x785670;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x785670:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 785670: mov eax, dword ptr [ecx]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 785672: sub esp, 0x200
        R.sub((R.eax >>> 0), 0x1, 32); // 785678: cmp eax, 1
        if (R.cL) { pc = 0x78568d; continue; } // 78567b: jl 0x78568d
        pc = 0x78567d; continue;
      case 0x78567d:
        R.sub((R.eax >>> 0), 0x3e8, 32); // 78567d: cmp eax, 0x3e8
        if (!R.cL) { pc = 0x785694; continue; } // 785682: jge 0x785694
        pc = 0x785684; continue;
      case 0x785684:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 785684: mov al, 2
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 785686: add esp, 0x200
        return R.ret(0); // 78568c: ret 
      case 0x78568d:
        R.sub((R.eax >>> 0), 0x3e8, 32); // 78568d: cmp eax, 0x3e8
        if (R.cL) { pc = 0x7856a4; continue; } // 785692: jl 0x7856a4
        pc = 0x785694; continue;
      case 0x785694:
        R.sub((R.eax >>> 0), 0x7d0, 32); // 785694: cmp eax, 0x7d0
        if (!R.cL) { pc = 0x7856ab; continue; } // 785699: jge 0x7856ab
        pc = 0x78569b; continue;
      case 0x78569b:
        R.eax = ((R.eax & 0xffffff00) | (((0x7) & 0xff) << 0)) | 0; // 78569b: mov al, 7
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 78569d: add esp, 0x200
        return R.ret(0); // 7856a3: ret 
      case 0x7856a4:
        R.sub((R.eax >>> 0), 0x7d0, 32); // 7856a4: cmp eax, 0x7d0
        if (R.cL) { pc = 0x7856bb; continue; } // 7856a9: jl 0x7856bb
        pc = 0x7856ab; continue;
      case 0x7856ab:
        R.sub((R.eax >>> 0), 0xbb8, 32); // 7856ab: cmp eax, 0xbb8
        if (!R.cL) { pc = 0x7856c2; continue; } // 7856b0: jge 0x7856c2
        pc = 0x7856b2; continue;
      case 0x7856b2:
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 7856b2: mov al, 3
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7856b4: add esp, 0x200
        return R.ret(0); // 7856ba: ret 
      case 0x7856bb:
        R.sub((R.eax >>> 0), 0xbb8, 32); // 7856bb: cmp eax, 0xbb8
        if (R.cL) { pc = 0x7856d2; continue; } // 7856c0: jl 0x7856d2
        pc = 0x7856c2; continue;
      case 0x7856c2:
        R.sub((R.eax >>> 0), 0xfa0, 32); // 7856c2: cmp eax, 0xfa0
        if (!R.cL) { pc = 0x7856d9; continue; } // 7856c7: jge 0x7856d9
        pc = 0x7856c9; continue;
      case 0x7856c9:
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 7856c9: mov al, 4
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7856cb: add esp, 0x200
        return R.ret(0); // 7856d1: ret 
      case 0x7856d2:
        R.sub((R.eax >>> 0), 0xfa0, 32); // 7856d2: cmp eax, 0xfa0
        if (R.cL) { pc = 0x7856e9; continue; } // 7856d7: jl 0x7856e9
        pc = 0x7856d9; continue;
      case 0x7856d9:
        R.sub((R.eax >>> 0), 0x1388, 32); // 7856d9: cmp eax, 0x1388
        if (!R.cL) { pc = 0x7856f0; continue; } // 7856de: jge 0x7856f0
        pc = 0x7856e0; continue;
      case 0x7856e0:
        R.eax = ((R.eax & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 7856e0: mov al, 5
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7856e2: add esp, 0x200
        return R.ret(0); // 7856e8: ret 
      case 0x7856e9:
        R.sub((R.eax >>> 0), 0x1388, 32); // 7856e9: cmp eax, 0x1388
        if (R.cL) { pc = 0x785700; continue; } // 7856ee: jl 0x785700
        pc = 0x7856f0; continue;
      case 0x7856f0:
        R.sub((R.eax >>> 0), 0x1770, 32); // 7856f0: cmp eax, 0x1770
        if (!R.cL) { pc = 0x785707; continue; } // 7856f5: jge 0x785707
        pc = 0x7856f7; continue;
      case 0x7856f7:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7856f7: mov al, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7856f9: add esp, 0x200
        return R.ret(0); // 7856ff: ret 
      case 0x785700:
        R.sub((R.eax >>> 0), 0x1770, 32); // 785700: cmp eax, 0x1770
        if (R.cL) { pc = 0x785717; continue; } // 785705: jl 0x785717
        pc = 0x785707; continue;
      case 0x785707:
        R.sub((R.eax >>> 0), 0x1790, 32); // 785707: cmp eax, 0x1790
        if (!R.cLE) { pc = 0x785717; continue; } // 78570c: jg 0x785717
        pc = 0x78570e; continue;
      case 0x78570e:
        R.eax = ((R.eax & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 78570e: mov al, 6
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 785710: add esp, 0x200
        return R.ret(0); // 785716: ret 
      case 0x785717:
        R.eax = (((R.esp) | 0)) | 0; // 785717: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 78571b: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 785722: push eax
        R.push((R.ecx >>> 0)); // 785723: push ecx
        R.push(0x0); // 785724: push 0
        R.push(0x0); // 785726: push 0
        R.push(0xa693ec); // 785728: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 78572d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 785732: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 785735: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 785739: lea eax, [esp + 0x100]
        R.push(0x1e4b); // 785740: push 0x1e4b
        R.push((R.edx >>> 0)); // 785745: push edx
        R.push((R.eax >>> 0)); // 785746: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 785747: call 0x90d130
        R.push((R.eax >>> 0)); // 78574c: push eax
        R.push(0x9870e8); // 78574d: push 0x9870e8
        R.push(0xae24d0); // 785752: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 785757: call 0x944c9f
        R.push(0x0); // 78575c: push 0
        R.push(0xae24d0); // 78575e: push 0xae24d0
        R.push(0x9870e0); // 785763: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 785768: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 78576d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 785770: mov dword ptr [0xb67a34], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 78577a: xor al, al
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 78577c: add esp, 0x200
        return R.ret(0); // 785782: ret 
      default: throw new Error(`f_785670: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
