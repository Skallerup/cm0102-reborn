// 0x51fc00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 49f450=0t, 4ab890=1tc, 5230e0=3tc, 523380=1tc, 5a8f60=0, 5cc7d0=0, 5e8290=6, 66f4e0=0, 68b4f0=2tc, 68b720=1tc, 90bde0=2, 90d130=0, 944c94=1, 944c9f=7, 944cf1=9, 944cff=5t, 944e46=1, 9452ca=1t, 945a09=1, 945b00=2, 945bfe=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_51fc00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x51fc00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x51fc00:
        R.eax = (0) | 0; // 51fc00: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 51fc06: push -1
        R.push(0x9577da); // 51fc08: push 0x9577da
        R.push((R.eax >>> 0)); // 51fc0d: push eax
        /* fs */ // 51fc0e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x45c, 32)) | 0; // 51fc15: sub esp, 0x45c
        R.push((R.ebx >>> 0)); // 51fc1b: push ebx
        R.push((R.ebp >>> 0)); // 51fc1c: push ebp
        R.push((R.esi >>> 0)); // 51fc1d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 51fc1e: mov esi, ecx
        R.push((R.edi >>> 0)); // 51fc20: push edi
        R.ecx = (((R.esp + 0x238) | 0)) | 0; // 51fc21: lea ecx, [esp + 0x238]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 51fc28: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 51fc2b: add eax, 4
        R.push((R.eax >>> 0)); // 51fc2e: push eax
        R.push(0x991944); // 51fc2f: push 0x991944
        R.push((R.ecx >>> 0)); // 51fc34: push ecx
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 51fc35: call 0x944c9f
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x244) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51fc3a: mov al, byte ptr [esp + 0x244]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 51fc41: add esp, 0xc
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 51fc44: xor ebp, ebp
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 51fc46: test al, al
        if (R.zf) { pc = 0x51fc68; continue; } // 51fc48: je 0x51fc68
        pc = 0x51fc4a; continue;
      case 0x51fc4a:
        R.eax = (((R.esp + 0x238) | 0)) | 0; // 51fc4a: lea eax, [esp + 0x238]
        pc = 0x51fc51; continue;
      case 0x51fc51:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51fc51: mov cl, byte ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xff), 0x2f, 8); // 51fc53: cmp cl, 0x2f
        if (R.zf) { pc = 0x51fc5d; continue; } // 51fc56: je 0x51fc5d
        pc = 0x51fc58; continue;
      case 0x51fc58:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2e, 8); // 51fc58: cmp cl, 0x2e
        if (!R.zf) { pc = 0x51fc60; continue; } // 51fc5b: jne 0x51fc60
        pc = 0x51fc5d; continue;
      case 0x51fc5d:
        R.m.w8(((R.eax) | 0) >>> 0, 0x5f); // 51fc5d: mov byte ptr [eax], 0x5f
        pc = 0x51fc60; continue;
      case 0x51fc60:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51fc60: mov cl, byte ptr [eax + 1]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 51fc63: inc eax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 51fc64: test cl, cl
        if (!R.zf) { pc = 0x51fc51; continue; } // 51fc66: jne 0x51fc51
        pc = 0x51fc68; continue;
      case 0x51fc68:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x47c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51fc68: mov al, byte ptr [esp + 0x47c]
        R.ebx = (((R.esi + 0x53) | 0)) | 0; // 51fc6f: lea ebx, [esi + 0x53]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 51fc72: test al, al
        if (R.zf) { pc = 0x51fc86; continue; } // 51fc74: je 0x51fc86
        pc = 0x51fc76; continue;
      case 0x51fc76:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 51fc76: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0x238) | 0)) | 0; // 51fc79: lea ecx, [esp + 0x238]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 51fc80: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 51fc82: push eax
        R.push((R.ecx >>> 0)); // 51fc83: push ecx
        pc = 0x51fc93; continue; // 51fc84: jmp 0x51fc93
      case 0x51fc86:
        R.edx = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 51fc86: movsx edx, word ptr [esi + 0x40]
        R.eax = (((R.esp + 0x238) | 0)) | 0; // 51fc8a: lea eax, [esp + 0x238]
        R.push((R.edx >>> 0)); // 51fc91: push edx
        R.push((R.eax >>> 0)); // 51fc92: push eax
        pc = 0x51fc93; continue;
      case 0x51fc93:
        R.push(0x99b838); // 51fc93: push 0x99b838
        R.push((R.ebx >>> 0)); // 51fc98: push ebx
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 51fc99: call 0x944c9f
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51fc9e: mov al, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 51fca0: add esp, 0x10
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 51fca3: test al, al
        if (R.zf) { pc = 0x51fcb9; continue; } // 51fca5: je 0x51fcb9
        pc = 0x51fca7; continue;
      case 0x51fca7:
        R.eax = ((R.ebx >>> 0)) | 0; // 51fca7: mov eax, ebx
        pc = 0x51fca9; continue;
      case 0x51fca9:
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x2f, 8); // 51fca9: cmp byte ptr [eax], 0x2f
        if (!R.zf) { pc = 0x51fcb1; continue; } // 51fcac: jne 0x51fcb1
        pc = 0x51fcae; continue;
      case 0x51fcae:
        R.m.w8(((R.eax) | 0) >>> 0, 0x5f); // 51fcae: mov byte ptr [eax], 0x5f
        pc = 0x51fcb1; continue;
      case 0x51fcb1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51fcb1: mov cl, byte ptr [eax + 1]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 51fcb4: inc eax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 51fcb5: test cl, cl
        if (!R.zf) { pc = 0x51fca9; continue; } // 51fcb7: jne 0x51fca9
        pc = 0x51fcb9; continue;
      case 0x51fcb9:
        R.push(0x98f928); // 51fcb9: push 0x98f928
        R.push((R.ebx >>> 0)); // 51fcbe: push ebx
        R.push(0x987da0); // 51fcbf: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 51fcc4: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 51fcc9: add esp, 8
        R.push((R.eax >>> 0)); // 51fccc: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 51fccd: call 0x945b00
        R.edi = ((R.eax >>> 0)) | 0; // 51fcd2: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 51fcd4: add esp, 8
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 51fcd7: cmp edi, ebp
        if (R.zf) { pc = 0x520178; continue; } // 51fcd9: je 0x520178
        pc = 0x51fcdf; continue;
      case 0x51fcdf:
        R.push((R.edi >>> 0)); // 51fcdf: push edi
        R.push(0x1); // 51fce0: push 1
        R.push(0x50); // 51fce2: push 0x50
        R.push((R.ebx >>> 0)); // 51fce4: push ebx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 51fce5: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 51fcea: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 51fced: cmp eax, 1
        if (R.zf) { pc = 0x51fd24; continue; } // 51fcf0: je 0x51fd24
        pc = 0x51fcf2; continue;
      case 0x51fcf2:
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 51fcf2: lea ecx, [esp + 0x138]
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 51fcf9: lea edx, [esp + 0x38]
        R.push((R.ecx >>> 0)); // 51fcfd: push ecx
        R.push((R.edx >>> 0)); // 51fcfe: push edx
        R.push((R.ebp >>> 0)); // 51fcff: push ebp
        R.push((R.ebp >>> 0)); // 51fd00: push ebp
        R.push(0x9b55ac); // 51fd01: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51fd06: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51fd0b: add esp, 0x14
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 51fd0e: lea eax, [esp + 0x138]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 51fd15: lea ecx, [esp + 0x38]
        R.push(0x12c7); // 51fd19: push 0x12c7
        R.push((R.eax >>> 0)); // 51fd1e: push eax
        pc = 0x520149; continue; // 51fd1f: jmp 0x520149
      case 0x51fd24:
        R.push((R.edi >>> 0)); // 51fd24: push edi
        R.push(0x1); // 51fd25: push 1
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 51fd27: lea edx, [esp + 0x38]
        R.push(0x4); // 51fd2b: push 4
        R.push((R.edx >>> 0)); // 51fd2d: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 51fd2e: call 0x945bfe
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 51fd33: mov eax, dword ptr [esp + 0x40]
        R.ebx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 51fd37: mov ebx, dword ptr [esi + 8]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 51fd3a: add esp, 0x10
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 51fd3d: cmp eax, ebp
        if (R.zf) { pc = 0x51fd95; continue; } // 51fd3f: je 0x51fd95
        pc = 0x51fd41; continue;
      case 0x51fd41:
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 51fd41: cmp ebx, ebp
        if (R.zf) { pc = 0x51fd55; continue; } // 51fd43: je 0x51fd55
        pc = 0x51fd45; continue;
      case 0x51fd45:
        R.ecx = ((R.ebx >>> 0)) | 0; // 51fd45: mov ecx, ebx
        R.call(0x49f450, { n: 0, thisEcx: true, calleeClean: false }); // 51fd47: call 0x49f450
        R.push((R.ebx >>> 0)); // 51fd4c: push ebx
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 51fd4d: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51fd52: add esp, 4
        pc = 0x51fd55; continue;
      case 0x51fd55:
        R.push(0x5ce); // 51fd55: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 51fd5a: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51fd5f: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 51fd62: mov dword ptr [esp + 0x20], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 51fd66: cmp eax, ebp
        R.m.w32(((R.esp + 0x474) | 0) >>> 0, (R.ebp >>> 0)); // 51fd68: mov dword ptr [esp + 0x474], ebp
        if (R.zf) { pc = 0x51fd7b; continue; } // 51fd6f: je 0x51fd7b
        pc = 0x51fd71; continue;
      case 0x51fd71:
        R.push((R.esi >>> 0)); // 51fd71: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 51fd72: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 51fd74: call 0x49ee70
        pc = 0x51fd7d; continue; // 51fd79: jmp 0x51fd7d
      case 0x51fd7b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51fd7b: xor eax, eax
        pc = 0x51fd7d; continue;
      case 0x51fd7d:
        R.push((R.edi >>> 0)); // 51fd7d: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 51fd7e: mov ecx, eax
        R.m.w32(((R.esp + 0x478) | 0) >>> 0, 0xffffffff); // 51fd80: mov dword ptr [esp + 0x478], 0xffffffff
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 51fd8b: mov dword ptr [esi + 8], eax
        R.call(0x4ab890, { n: 1, thisEcx: true, calleeClean: true }); // 51fd8e: call 0x4ab890
        pc = 0x51fda9; continue; // 51fd93: jmp 0x51fda9
      case 0x51fd95:
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 51fd95: cmp ebx, ebp
        if (R.zf) { pc = 0x51fda9; continue; } // 51fd97: je 0x51fda9
        pc = 0x51fd99; continue;
      case 0x51fd99:
        R.ecx = ((R.ebx >>> 0)) | 0; // 51fd99: mov ecx, ebx
        R.call(0x49f450, { n: 0, thisEcx: true, calleeClean: false }); // 51fd9b: call 0x49f450
        R.push((R.ebx >>> 0)); // 51fda0: push ebx
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 51fda1: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51fda6: add esp, 4
        pc = 0x51fda9; continue;
      case 0x51fda9:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 51fda9: mov eax, dword ptr [esi]
        R.push((R.edi >>> 0)); // 51fdab: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 51fdac: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x20) | 0) >>> 0)); // 51fdae: call dword ptr [eax + 0x20]
        R.push((R.edi >>> 0)); // 51fdb1: push edi
        R.push(0x1); // 51fdb2: push 1
        R.ecx = (((R.esi + 0x28) | 0)) | 0; // 51fdb4: lea ecx, [esi + 0x28]
        R.push(0x4); // 51fdb7: push 4
        R.push((R.ecx >>> 0)); // 51fdb9: push ecx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 51fdba: call 0x945bfe
        R.push((R.edi >>> 0)); // 51fdbf: push edi
        R.push(0x1); // 51fdc0: push 1
        R.edx = (((R.esi + 0x52) | 0)) | 0; // 51fdc2: lea edx, [esi + 0x52]
        R.push(0x1); // 51fdc5: push 1
        R.push((R.edx >>> 0)); // 51fdc7: push edx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 51fdc8: call 0x945bfe
        R.push((R.edi >>> 0)); // 51fdcd: push edi
        R.push(0x1); // 51fdce: push 1
        R.eax = (((R.esi + 0x51) | 0)) | 0; // 51fdd0: lea eax, [esi + 0x51]
        R.push(0x1); // 51fdd3: push 1
        R.push((R.eax >>> 0)); // 51fdd5: push eax
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 51fdd6: call 0x945bfe
        R.push((R.edi >>> 0)); // 51fddb: push edi
        R.push(0x1); // 51fddc: push 1
        R.ecx = (((R.esi + 0x4b) | 0)) | 0; // 51fdde: lea ecx, [esi + 0x4b]
        R.push(0x1); // 51fde1: push 1
        R.push((R.ecx >>> 0)); // 51fde3: push ecx
        R.call(0x945bfe, { n: 16, thisEcx: true, calleeClean: false }); // 51fde4: call 0x945bfe
        R.eax = (R.m.u32(((0xdd7110) | 0) >>> 0)) | 0; // 51fde9: mov eax, dword ptr [0xdd7110]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 51fdee: add esp, 0x40
        R.edx = R.eax < 0 ? -1 : 0; // 51fdf1: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 51fdf2: xor eax, edx
        R.push((R.edi >>> 0)); // 51fdf4: push edi
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 51fdf5: sub eax, edx
        R.push(0x1); // 51fdf7: push 1
        R.sub((R.eax >>> 0), 0x3e013, 32); // 51fdf9: cmp eax, 0x3e013
        if (!R.cL) { pc = 0x51ff18; continue; } // 51fdfe: jge 0x51ff18
        pc = 0x51fe04; continue;
      case 0x51fe04:
        R.edx = (((R.esp + 0x1b) | 0)) | 0; // 51fe04: lea edx, [esp + 0x1b]
        R.push(0x1); // 51fe08: push 1
        R.push((R.edx >>> 0)); // 51fe0a: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 51fe0b: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 51fe10: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 51fe13: cmp eax, 1
        if (R.zf) { pc = 0x51fe4b; continue; } // 51fe16: je 0x51fe4b
        pc = 0x51fe18; continue;
      case 0x51fe18:
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 51fe18: lea eax, [esp + 0x38]
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 51fe1c: lea ecx, [esp + 0x138]
        R.push((R.eax >>> 0)); // 51fe23: push eax
        R.push((R.ecx >>> 0)); // 51fe24: push ecx
        R.push((R.ebp >>> 0)); // 51fe25: push ebp
        R.push((R.ebp >>> 0)); // 51fe26: push ebp
        R.push(0x9b55ac); // 51fe27: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51fe2c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51fe31: add esp, 0x14
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 51fe34: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 51fe38: lea eax, [esp + 0x138]
        R.push(0x12f7); // 51fe3f: push 0x12f7
        R.push((R.edx >>> 0)); // 51fe44: push edx
        R.push((R.eax >>> 0)); // 51fe45: push eax
        pc = 0x52014a; continue; // 51fe46: jmp 0x52014a
      case 0x51fe4b:
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 51fe4b: movsx ecx, byte ptr [esp + 0x13]
        R.push((R.edi >>> 0)); // 51fe50: push edi
        R.push(0x1); // 51fe51: push 1
        R.edx = (((R.esp + 0x1b) | 0)) | 0; // 51fe53: lea edx, [esp + 0x1b]
        R.push(0x1); // 51fe57: push 1
        R.push((R.edx >>> 0)); // 51fe59: push edx
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.ecx >>> 0)); // 51fe5a: mov dword ptr [esi + 0x4c], ecx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 51fe5d: call 0x945bfe
        R.push((R.edi >>> 0)); // 51fe62: push edi
        R.push(0x1); // 51fe63: push 1
        R.eax = (((R.esp + 0x2b) | 0)) | 0; // 51fe65: lea eax, [esp + 0x2b]
        R.push(0x1); // 51fe69: push 1
        R.push((R.eax >>> 0)); // 51fe6b: push eax
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 51fe6c: call 0x945bfe
        R.push((R.edi >>> 0)); // 51fe71: push edi
        R.push(0x1); // 51fe72: push 1
        R.ecx = (((R.esp + 0x3b) | 0)) | 0; // 51fe74: lea ecx, [esp + 0x3b]
        R.push(0x1); // 51fe78: push 1
        R.push((R.ecx >>> 0)); // 51fe7a: push ecx
        R.call(0x945bfe, { n: 12, thisEcx: true, calleeClean: false }); // 51fe7b: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 51fe80: add esp, 0x30
        pc = 0x51fe83; continue;
      case 0x51fe83:
        R.push((R.edi >>> 0)); // 51fe83: push edi
        R.push(0x1); // 51fe84: push 1
        R.ecx = (((R.esi + 0x24) | 0)) | 0; // 51fe86: lea ecx, [esi + 0x24]
        R.push(0x4); // 51fe89: push 4
        R.push((R.ecx >>> 0)); // 51fe8b: push ecx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 51fe8c: call 0x945bfe
        R.push((R.edi >>> 0)); // 51fe91: push edi
        R.push(0x1); // 51fe92: push 1
        R.edx = (((R.esi + 0x49) | 0)) | 0; // 51fe94: lea edx, [esi + 0x49]
        R.push(0x1); // 51fe97: push 1
        R.push((R.edx >>> 0)); // 51fe99: push edx
        R.call(0x945bfe, { n: 8, thisEcx: true, calleeClean: false }); // 51fe9a: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 51fe9f: add esp, 0x20
        R.sub((R.eax >>> 0), 0x1, 32); // 51fea2: cmp eax, 1
        if (R.zf) { pc = 0x51ff62; continue; } // 51fea5: je 0x51ff62
        pc = 0x51feab; continue;
      case 0x51feab:
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 51feab: lea eax, [esp + 0x38]
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 51feaf: lea ecx, [esp + 0x138]
        R.push((R.eax >>> 0)); // 51feb6: push eax
        R.push((R.ecx >>> 0)); // 51feb7: push ecx
        R.push((R.ebp >>> 0)); // 51feb8: push ebp
        R.push((R.ebp >>> 0)); // 51feb9: push ebp
        R.push(0x9b55ac); // 51feba: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51febf: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51fec4: add esp, 0x14
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 51fec7: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 51fecb: lea eax, [esp + 0x138]
        R.push(0x130e); // 51fed2: push 0x130e
        R.push((R.edx >>> 0)); // 51fed7: push edx
        R.push((R.eax >>> 0)); // 51fed8: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 51fed9: call 0x90d130
        R.push((R.eax >>> 0)); // 51fede: push eax
        R.push(0x9870e8); // 51fedf: push 0x9870e8
        R.push(0xae24d0); // 51fee4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 51fee9: call 0x944c9f
        R.push((R.ebp >>> 0)); // 51feee: push ebp
        R.push(0xae24d0); // 51feef: push 0xae24d0
        R.push(0x9870e0); // 51fef4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 51fef9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 51fefe: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 51ff01: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 51ff07: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 51ff0c: call 0x5a8f60
        R.push(0xffffffff); // 51ff11: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 51ff13: call 0x945934
        pc = 0x51ff18; continue;
      case 0x51ff18:
        R.edx = (((R.esi + 0x4c) | 0)) | 0; // 51ff18: lea edx, [esi + 0x4c]
        R.push(0x4); // 51ff1b: push 4
        R.push((R.edx >>> 0)); // 51ff1d: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 51ff1e: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 51ff23: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 51ff26: cmp eax, 1
        if (R.zf) { pc = 0x51fe83; continue; } // 51ff29: je 0x51fe83
        pc = 0x51ff2f; continue;
      case 0x51ff2f:
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 51ff2f: lea eax, [esp + 0x38]
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 51ff33: lea ecx, [esp + 0x138]
        R.push((R.eax >>> 0)); // 51ff3a: push eax
        R.push((R.ecx >>> 0)); // 51ff3b: push ecx
        R.push((R.ebp >>> 0)); // 51ff3c: push ebp
        R.push((R.ebp >>> 0)); // 51ff3d: push ebp
        R.push(0x9b55ac); // 51ff3e: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51ff43: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51ff48: add esp, 0x14
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 51ff4b: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 51ff4f: lea eax, [esp + 0x138]
        R.push(0x1305); // 51ff56: push 0x1305
        R.push((R.edx >>> 0)); // 51ff5b: push edx
        R.push((R.eax >>> 0)); // 51ff5c: push eax
        pc = 0x52014a; continue; // 51ff5d: jmp 0x52014a
      case 0x51ff62:
        R.push((R.edi >>> 0)); // 51ff62: push edi
        R.push(0x1); // 51ff63: push 1
        R.ecx = (((R.esi + 0x4a) | 0)) | 0; // 51ff65: lea ecx, [esi + 0x4a]
        R.push(0x1); // 51ff68: push 1
        R.push((R.ecx >>> 0)); // 51ff6a: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 51ff6b: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 51ff70: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 51ff73: cmp eax, 1
        if (R.zf) { pc = 0x51ffe5; continue; } // 51ff76: je 0x51ffe5
        pc = 0x51ff78; continue;
      case 0x51ff78:
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 51ff78: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 51ff7c: lea eax, [esp + 0x138]
        R.push((R.edx >>> 0)); // 51ff83: push edx
        R.push((R.eax >>> 0)); // 51ff84: push eax
        R.push((R.ebp >>> 0)); // 51ff85: push ebp
        R.push((R.ebp >>> 0)); // 51ff86: push ebp
        R.push(0x9b55ac); // 51ff87: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51ff8c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51ff91: add esp, 0x14
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 51ff94: lea ecx, [esp + 0x38]
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 51ff98: lea edx, [esp + 0x138]
        R.push(0x1314); // 51ff9f: push 0x1314
        R.push((R.ecx >>> 0)); // 51ffa4: push ecx
        R.push((R.edx >>> 0)); // 51ffa5: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 51ffa6: call 0x90d130
        R.push((R.eax >>> 0)); // 51ffab: push eax
        R.push(0x9870e8); // 51ffac: push 0x9870e8
        R.push(0xae24d0); // 51ffb1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 51ffb6: call 0x944c9f
        R.push((R.ebp >>> 0)); // 51ffbb: push ebp
        R.push(0xae24d0); // 51ffbc: push 0xae24d0
        R.push(0x9870e0); // 51ffc1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 51ffc6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 51ffcb: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 51ffce: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 51ffd4: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 51ffd9: call 0x5a8f60
        R.push(0xffffffff); // 51ffde: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 51ffe0: call 0x945934
        pc = 0x51ffe5; continue;
      case 0x51ffe5:
        R.eax = (R.m.u32(((0xdd7110) | 0) >>> 0)) | 0; // 51ffe5: mov eax, dword ptr [0xdd7110]
        R.push((R.edi >>> 0)); // 51ffea: push edi
        R.edx = R.eax < 0 ? -1 : 0; // 51ffeb: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 51ffec: xor eax, edx
        R.push(0x1); // 51ffee: push 1
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 51fff0: sub eax, edx
        R.sub((R.eax >>> 0), 0x3e013, 32); // 51fff2: cmp eax, 0x3e013
        if (!R.cL) { pc = 0x520105; continue; } // 51fff7: jge 0x520105
        pc = 0x51fffd; continue;
      case 0x51fffd:
        R.eax = (((R.esp + 0x1b) | 0)) | 0; // 51fffd: lea eax, [esp + 0x1b]
        R.push(0x1); // 520001: push 1
        R.push((R.eax >>> 0)); // 520003: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 520004: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 520009: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 52000c: cmp eax, 1
        if (R.zf) { pc = 0x520043; continue; } // 52000f: je 0x520043
        pc = 0x520011; continue;
      case 0x520011:
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 520011: lea ecx, [esp + 0x38]
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 520015: lea edx, [esp + 0x138]
        R.push((R.ecx >>> 0)); // 52001c: push ecx
        R.push((R.edx >>> 0)); // 52001d: push edx
        R.push((R.ebp >>> 0)); // 52001e: push ebp
        R.push((R.ebp >>> 0)); // 52001f: push ebp
        R.push(0x9b55ac); // 520020: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 520025: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 52002a: add esp, 0x14
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 52002d: lea eax, [esp + 0x38]
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 520031: lea ecx, [esp + 0x138]
        R.push(0x1327); // 520038: push 0x1327
        R.push((R.eax >>> 0)); // 52003d: push eax
        pc = 0x520149; continue; // 52003e: jmp 0x520149
      case 0x520043:
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 520043: movsx edx, byte ptr [esp + 0x13]
        R.push((R.edi >>> 0)); // 520048: push edi
        R.push(0x1); // 520049: push 1
        R.eax = (((R.esp + 0x1b) | 0)) | 0; // 52004b: lea eax, [esp + 0x1b]
        R.push(0x1); // 52004f: push 1
        R.push((R.eax >>> 0)); // 520051: push eax
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.edx >>> 0)); // 520052: mov dword ptr [esi + 0x45], edx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 520055: call 0x945bfe
        R.push((R.edi >>> 0)); // 52005a: push edi
        R.push(0x1); // 52005b: push 1
        R.ecx = (((R.esp + 0x2b) | 0)) | 0; // 52005d: lea ecx, [esp + 0x2b]
        R.push(0x1); // 520061: push 1
        R.push((R.ecx >>> 0)); // 520063: push ecx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 520064: call 0x945bfe
        R.push((R.edi >>> 0)); // 520069: push edi
        R.push(0x1); // 52006a: push 1
        R.edx = (((R.esp + 0x3b) | 0)) | 0; // 52006c: lea edx, [esp + 0x3b]
        R.push(0x1); // 520070: push 1
        R.push((R.edx >>> 0)); // 520072: push edx
        R.call(0x945bfe, { n: 12, thisEcx: true, calleeClean: false }); // 520073: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 520078: add esp, 0x30
        pc = 0x52007b; continue;
      case 0x52007b:
        R.push((R.edi >>> 0)); // 52007b: push edi
        R.push(0x1); // 52007c: push 1
        R.edx = (((R.esi + 0xb1) | 0)) | 0; // 52007e: lea edx, [esi + 0xb1]
        R.push(0x1); // 520084: push 1
        R.push((R.edx >>> 0)); // 520086: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 520087: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 52008c: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 52008f: cmp eax, 1
        if (R.zf) { pc = 0x52017f; continue; } // 520092: je 0x52017f
        pc = 0x520098; continue;
      case 0x520098:
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 520098: lea eax, [esp + 0x38]
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 52009c: lea ecx, [esp + 0x138]
        R.push((R.eax >>> 0)); // 5200a3: push eax
        R.push((R.ecx >>> 0)); // 5200a4: push ecx
        R.push((R.ebp >>> 0)); // 5200a5: push ebp
        R.push((R.ebp >>> 0)); // 5200a6: push ebp
        R.push(0x9b55ac); // 5200a7: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5200ac: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5200b1: add esp, 0x14
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 5200b4: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 5200b8: lea eax, [esp + 0x138]
        R.push(0x133d); // 5200bf: push 0x133d
        R.push((R.edx >>> 0)); // 5200c4: push edx
        R.push((R.eax >>> 0)); // 5200c5: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5200c6: call 0x90d130
        R.push((R.eax >>> 0)); // 5200cb: push eax
        R.push(0x9870e8); // 5200cc: push 0x9870e8
        R.push(0xae24d0); // 5200d1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5200d6: call 0x944c9f
        R.push((R.ebp >>> 0)); // 5200db: push ebp
        R.push(0xae24d0); // 5200dc: push 0xae24d0
        R.push(0x9870e0); // 5200e1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5200e6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5200eb: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 5200ee: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 5200f4: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 5200f9: call 0x5a8f60
        R.push(0xffffffff); // 5200fe: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 520100: call 0x945934
        pc = 0x520105; continue;
      case 0x520105:
        R.eax = (((R.esi + 0x45) | 0)) | 0; // 520105: lea eax, [esi + 0x45]
        R.push(0x4); // 520108: push 4
        R.push((R.eax >>> 0)); // 52010a: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 52010b: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 520110: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 520113: cmp eax, 1
        if (R.zf) { pc = 0x52007b; continue; } // 520116: je 0x52007b
        pc = 0x52011c; continue;
      case 0x52011c:
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 52011c: lea ecx, [esp + 0x38]
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 520120: lea edx, [esp + 0x138]
        R.push((R.ecx >>> 0)); // 520127: push ecx
        R.push((R.edx >>> 0)); // 520128: push edx
        R.push((R.ebp >>> 0)); // 520129: push ebp
        R.push((R.ebp >>> 0)); // 52012a: push ebp
        R.push(0x9b55ac); // 52012b: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 520130: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 520135: add esp, 0x14
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 520138: lea eax, [esp + 0x38]
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 52013c: lea ecx, [esp + 0x138]
        R.push(0x1335); // 520143: push 0x1335
        R.push((R.eax >>> 0)); // 520148: push eax
        pc = 0x520149; continue;
      case 0x520149:
        R.push((R.ecx >>> 0)); // 520149: push ecx
        pc = 0x52014a; continue;
      case 0x52014a:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 52014a: call 0x90d130
        R.push((R.eax >>> 0)); // 52014f: push eax
        R.push(0x9870e8); // 520150: push 0x9870e8
        R.push(0xae24d0); // 520155: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 52015a: call 0x944c9f
        R.push((R.ebp >>> 0)); // 52015f: push ebp
        R.push(0xae24d0); // 520160: push 0xae24d0
        R.push(0x9870e0); // 520165: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 52016a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 52016f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 520172: mov dword ptr [0xb67a34], ebp
        pc = 0x520178; continue;
      case 0x520178:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 520178: xor eax, eax
        pc = 0x5210d0; continue; // 52017a: jmp 0x5210d0
      case 0x52017f:
        R.push((R.edi >>> 0)); // 52017f: push edi
        R.eax = (((R.esi + 0x3c) | 0)) | 0; // 520180: lea eax, [esi + 0x3c]
        R.push(0x1); // 520183: push 1
        R.push(0x2); // 520185: push 2
        R.push((R.eax >>> 0)); // 520187: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 520188: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 52018d: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 520190: cmp eax, 1
        if (R.zf) { pc = 0x520202; continue; } // 520193: je 0x520202
        pc = 0x520195; continue;
      case 0x520195:
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 520195: lea ecx, [esp + 0x38]
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 520199: lea edx, [esp + 0x138]
        R.push((R.ecx >>> 0)); // 5201a0: push ecx
        R.push((R.edx >>> 0)); // 5201a1: push edx
        R.push((R.ebp >>> 0)); // 5201a2: push ebp
        R.push((R.ebp >>> 0)); // 5201a3: push ebp
        R.push(0x9b55ac); // 5201a4: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5201a9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5201ae: add esp, 0x14
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 5201b1: lea eax, [esp + 0x38]
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 5201b5: lea ecx, [esp + 0x138]
        R.push(0x1343); // 5201bc: push 0x1343
        R.push((R.eax >>> 0)); // 5201c1: push eax
        R.push((R.ecx >>> 0)); // 5201c2: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5201c3: call 0x90d130
        R.push((R.eax >>> 0)); // 5201c8: push eax
        R.push(0x9870e8); // 5201c9: push 0x9870e8
        R.push(0xae24d0); // 5201ce: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5201d3: call 0x944c9f
        R.push((R.ebp >>> 0)); // 5201d8: push ebp
        R.push(0xae24d0); // 5201d9: push 0xae24d0
        R.push(0x9870e0); // 5201de: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5201e3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5201e8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 5201eb: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 5201f1: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 5201f6: call 0x5a8f60
        R.push(0xffffffff); // 5201fb: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 5201fd: call 0x945934
        pc = 0x520202; continue;
      case 0x520202:
        R.push((R.edi >>> 0)); // 520202: push edi
        R.eax = (((R.esi + 0x3e) | 0)) | 0; // 520203: lea eax, [esi + 0x3e]
        R.push(0x1); // 520206: push 1
        R.push(0x2); // 520208: push 2
        R.push((R.eax >>> 0)); // 52020a: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 52020b: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 520210: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 520213: cmp eax, 1
        if (R.zf) { pc = 0x520285; continue; } // 520216: je 0x520285
        pc = 0x520218; continue;
      case 0x520218:
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 520218: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 52021c: lea eax, [esp + 0x138]
        R.push((R.edx >>> 0)); // 520223: push edx
        R.push((R.eax >>> 0)); // 520224: push eax
        R.push((R.ebp >>> 0)); // 520225: push ebp
        R.push((R.ebp >>> 0)); // 520226: push ebp
        R.push(0x9b55ac); // 520227: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 52022c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 520231: add esp, 0x14
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 520234: lea ecx, [esp + 0x38]
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 520238: lea edx, [esp + 0x138]
        R.push(0x1349); // 52023f: push 0x1349
        R.push((R.ecx >>> 0)); // 520244: push ecx
        R.push((R.edx >>> 0)); // 520245: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 520246: call 0x90d130
        R.push((R.eax >>> 0)); // 52024b: push eax
        R.push(0x9870e8); // 52024c: push 0x9870e8
        R.push(0xae24d0); // 520251: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 520256: call 0x944c9f
        R.push((R.ebp >>> 0)); // 52025b: push ebp
        R.push(0xae24d0); // 52025c: push 0xae24d0
        R.push(0x9870e0); // 520261: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 520266: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 52026b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 52026e: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 520274: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 520279: call 0x5a8f60
        R.push(0xffffffff); // 52027e: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 520280: call 0x945934
        pc = 0x520285; continue;
      case 0x520285:
        R.push((R.edi >>> 0)); // 520285: push edi
        R.push(0x1); // 520286: push 1
        R.eax = (((R.esi + 0x40) | 0)) | 0; // 520288: lea eax, [esi + 0x40]
        R.push(0x2); // 52028b: push 2
        R.push((R.eax >>> 0)); // 52028d: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 52028e: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 520293: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 520296: cmp eax, 1
        if (R.zf) { pc = 0x520308; continue; } // 520299: je 0x520308
        pc = 0x52029b; continue;
      case 0x52029b:
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 52029b: lea ecx, [esp + 0x38]
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 52029f: lea edx, [esp + 0x138]
        R.push((R.ecx >>> 0)); // 5202a6: push ecx
        R.push((R.edx >>> 0)); // 5202a7: push edx
        R.push((R.ebp >>> 0)); // 5202a8: push ebp
        R.push((R.ebp >>> 0)); // 5202a9: push ebp
        R.push(0x9b55ac); // 5202aa: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5202af: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5202b4: add esp, 0x14
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 5202b7: lea eax, [esp + 0x38]
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 5202bb: lea ecx, [esp + 0x138]
        R.push(0x134f); // 5202c2: push 0x134f
        R.push((R.eax >>> 0)); // 5202c7: push eax
        R.push((R.ecx >>> 0)); // 5202c8: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5202c9: call 0x90d130
        R.push((R.eax >>> 0)); // 5202ce: push eax
        R.push(0x9870e8); // 5202cf: push 0x9870e8
        R.push(0xae24d0); // 5202d4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5202d9: call 0x944c9f
        R.push((R.ebp >>> 0)); // 5202de: push ebp
        R.push(0xae24d0); // 5202df: push 0xae24d0
        R.push(0x9870e0); // 5202e4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5202e9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5202ee: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 5202f1: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 5202f7: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 5202fc: call 0x5a8f60
        R.push(0xffffffff); // 520301: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 520303: call 0x945934
        pc = 0x520308; continue;
      case 0x520308:
        R.push((R.edi >>> 0)); // 520308: push edi
        R.push(0x1); // 520309: push 1
        R.edx = (((R.esi + 0xab) | 0)) | 0; // 52030b: lea edx, [esi + 0xab]
        R.push(0x1); // 520311: push 1
        R.push((R.edx >>> 0)); // 520313: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 520314: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 520319: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 52031c: cmp eax, 1
        if (R.zf) { pc = 0x52038e; continue; } // 52031f: je 0x52038e
        pc = 0x520321; continue;
      case 0x520321:
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 520321: lea eax, [esp + 0x38]
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 520325: lea ecx, [esp + 0x138]
        R.push((R.eax >>> 0)); // 52032c: push eax
        R.push((R.ecx >>> 0)); // 52032d: push ecx
        R.push((R.ebp >>> 0)); // 52032e: push ebp
        R.push((R.ebp >>> 0)); // 52032f: push ebp
        R.push(0x9b55ac); // 520330: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 520335: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 52033a: add esp, 0x14
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 52033d: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 520341: lea eax, [esp + 0x138]
        R.push(0x1355); // 520348: push 0x1355
        R.push((R.edx >>> 0)); // 52034d: push edx
        R.push((R.eax >>> 0)); // 52034e: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 52034f: call 0x90d130
        R.push((R.eax >>> 0)); // 520354: push eax
        R.push(0x9870e8); // 520355: push 0x9870e8
        R.push(0xae24d0); // 52035a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 52035f: call 0x944c9f
        R.push((R.ebp >>> 0)); // 520364: push ebp
        R.push(0xae24d0); // 520365: push 0xae24d0
        R.push(0x9870e0); // 52036a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 52036f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 520374: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 520377: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 52037d: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 520382: call 0x5a8f60
        R.push(0xffffffff); // 520387: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 520389: call 0x945934
        pc = 0x52038e; continue;
      case 0x52038e:
        R.push((R.edi >>> 0)); // 52038e: push edi
        R.push(0x1); // 52038f: push 1
        R.ecx = (((R.esi + 0xac) | 0)) | 0; // 520391: lea ecx, [esi + 0xac]
        R.push(0x1); // 520397: push 1
        R.push((R.ecx >>> 0)); // 520399: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 52039a: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 52039f: add esp, 0x10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5203a2: test eax, eax
        if (!R.zf) { pc = 0x520413; continue; } // 5203a4: jne 0x520413
        pc = 0x5203a6; continue;
      case 0x5203a6:
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 5203a6: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 5203aa: lea eax, [esp + 0x138]
        R.push((R.edx >>> 0)); // 5203b1: push edx
        R.push((R.eax >>> 0)); // 5203b2: push eax
        R.push((R.ebp >>> 0)); // 5203b3: push ebp
        R.push((R.ebp >>> 0)); // 5203b4: push ebp
        R.push(0x9b55ac); // 5203b5: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5203ba: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5203bf: add esp, 0x14
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 5203c2: lea ecx, [esp + 0x38]
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 5203c6: lea edx, [esp + 0x138]
        R.push(0x135b); // 5203cd: push 0x135b
        R.push((R.ecx >>> 0)); // 5203d2: push ecx
        R.push((R.edx >>> 0)); // 5203d3: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5203d4: call 0x90d130
        R.push((R.eax >>> 0)); // 5203d9: push eax
        R.push(0x9870e8); // 5203da: push 0x9870e8
        R.push(0xae24d0); // 5203df: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5203e4: call 0x944c9f
        R.push((R.ebp >>> 0)); // 5203e9: push ebp
        R.push(0xae24d0); // 5203ea: push 0xae24d0
        R.push(0x9870e0); // 5203ef: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5203f4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5203f9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 5203fc: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 520402: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 520407: call 0x5a8f60
        R.push(0xffffffff); // 52040c: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 52040e: call 0x945934
        pc = 0x520413; continue;
      case 0x520413:
        R.push((R.edi >>> 0)); // 520413: push edi
        R.push(0x1); // 520414: push 1
        R.eax = (((R.esi + 0x42) | 0)) | 0; // 520416: lea eax, [esi + 0x42]
        R.push(0x1); // 520419: push 1
        R.push((R.eax >>> 0)); // 52041b: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 52041c: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 520421: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 520424: cmp eax, 1
        if (R.zf) { pc = 0x520496; continue; } // 520427: je 0x520496
        pc = 0x520429; continue;
      case 0x520429:
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 520429: lea ecx, [esp + 0x38]
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 52042d: lea edx, [esp + 0x138]
        R.push((R.ecx >>> 0)); // 520434: push ecx
        R.push((R.edx >>> 0)); // 520435: push edx
        R.push((R.ebp >>> 0)); // 520436: push ebp
        R.push((R.ebp >>> 0)); // 520437: push ebp
        R.push(0x9b55ac); // 520438: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 52043d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 520442: add esp, 0x14
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 520445: lea eax, [esp + 0x38]
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 520449: lea ecx, [esp + 0x138]
        R.push(0x1361); // 520450: push 0x1361
        R.push((R.eax >>> 0)); // 520455: push eax
        R.push((R.ecx >>> 0)); // 520456: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 520457: call 0x90d130
        R.push((R.eax >>> 0)); // 52045c: push eax
        R.push(0x9870e8); // 52045d: push 0x9870e8
        R.push(0xae24d0); // 520462: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 520467: call 0x944c9f
        R.push((R.ebp >>> 0)); // 52046c: push ebp
        R.push(0xae24d0); // 52046d: push 0xae24d0
        R.push(0x9870e0); // 520472: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 520477: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 52047c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 52047f: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 520485: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 52048a: call 0x5a8f60
        R.push(0xffffffff); // 52048f: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 520491: call 0x945934
        pc = 0x520496; continue;
      case 0x520496:
        R.push((R.edi >>> 0)); // 520496: push edi
        R.push(0x1); // 520497: push 1
        R.edx = (((R.esi + 0x3a) | 0)) | 0; // 520499: lea edx, [esi + 0x3a]
        R.push(0x2); // 52049c: push 2
        R.push((R.edx >>> 0)); // 52049e: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 52049f: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5204a4: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5204a7: cmp eax, 1
        if (R.zf) { pc = 0x520519; continue; } // 5204aa: je 0x520519
        pc = 0x5204ac; continue;
      case 0x5204ac:
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 5204ac: lea eax, [esp + 0x38]
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 5204b0: lea ecx, [esp + 0x138]
        R.push((R.eax >>> 0)); // 5204b7: push eax
        R.push((R.ecx >>> 0)); // 5204b8: push ecx
        R.push((R.ebp >>> 0)); // 5204b9: push ebp
        R.push((R.ebp >>> 0)); // 5204ba: push ebp
        R.push(0x9b55ac); // 5204bb: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5204c0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5204c5: add esp, 0x14
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 5204c8: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 5204cc: lea eax, [esp + 0x138]
        R.push(0x1368); // 5204d3: push 0x1368
        R.push((R.edx >>> 0)); // 5204d8: push edx
        R.push((R.eax >>> 0)); // 5204d9: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5204da: call 0x90d130
        R.push((R.eax >>> 0)); // 5204df: push eax
        R.push(0x9870e8); // 5204e0: push 0x9870e8
        R.push(0xae24d0); // 5204e5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5204ea: call 0x944c9f
        R.push((R.ebp >>> 0)); // 5204ef: push ebp
        R.push(0xae24d0); // 5204f0: push 0xae24d0
        R.push(0x9870e0); // 5204f5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5204fa: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5204ff: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 520502: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 520508: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 52050d: call 0x5a8f60
        R.push(0xffffffff); // 520512: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 520514: call 0x945934
        pc = 0x520519; continue;
      case 0x520519:
        R.push((R.edi >>> 0)); // 520519: push edi
        R.push(0x1); // 52051a: push 1
        R.ecx = (((R.esi + 0x1c) | 0)) | 0; // 52051c: lea ecx, [esi + 0x1c]
        R.push(0x4); // 52051f: push 4
        R.push((R.ecx >>> 0)); // 520521: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 520522: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 520527: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 52052a: cmp eax, 1
        if (R.zf) { pc = 0x52059c; continue; } // 52052d: je 0x52059c
        pc = 0x52052f; continue;
      case 0x52052f:
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 52052f: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 520533: lea eax, [esp + 0x138]
        R.push((R.edx >>> 0)); // 52053a: push edx
        R.push((R.eax >>> 0)); // 52053b: push eax
        R.push((R.ebp >>> 0)); // 52053c: push ebp
        R.push((R.ebp >>> 0)); // 52053d: push ebp
        R.push(0x9b55ac); // 52053e: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 520543: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 520548: add esp, 0x14
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 52054b: lea ecx, [esp + 0x38]
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 52054f: lea edx, [esp + 0x138]
        R.push(0x136f); // 520556: push 0x136f
        R.push((R.ecx >>> 0)); // 52055b: push ecx
        R.push((R.edx >>> 0)); // 52055c: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 52055d: call 0x90d130
        R.push((R.eax >>> 0)); // 520562: push eax
        R.push(0x9870e8); // 520563: push 0x9870e8
        R.push(0xae24d0); // 520568: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 52056d: call 0x944c9f
        R.push((R.ebp >>> 0)); // 520572: push ebp
        R.push(0xae24d0); // 520573: push 0xae24d0
        R.push(0x9870e0); // 520578: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 52057d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 520582: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 520585: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 52058b: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 520590: call 0x5a8f60
        R.push(0xffffffff); // 520595: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 520597: call 0x945934
        pc = 0x52059c; continue;
      case 0x52059c:
        R.push((R.edi >>> 0)); // 52059c: push edi
        R.push(0x1); // 52059d: push 1
        R.eax = (((R.esi + 0x20) | 0)) | 0; // 52059f: lea eax, [esi + 0x20]
        R.push(0x4); // 5205a2: push 4
        R.push((R.eax >>> 0)); // 5205a4: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5205a5: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5205aa: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5205ad: cmp eax, 1
        if (R.zf) { pc = 0x52061f; continue; } // 5205b0: je 0x52061f
        pc = 0x5205b2; continue;
      case 0x5205b2:
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 5205b2: lea ecx, [esp + 0x38]
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 5205b6: lea edx, [esp + 0x138]
        R.push((R.ecx >>> 0)); // 5205bd: push ecx
        R.push((R.edx >>> 0)); // 5205be: push edx
        R.push((R.ebp >>> 0)); // 5205bf: push ebp
        R.push((R.ebp >>> 0)); // 5205c0: push ebp
        R.push(0x9b55ac); // 5205c1: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5205c6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5205cb: add esp, 0x14
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 5205ce: lea eax, [esp + 0x38]
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 5205d2: lea ecx, [esp + 0x138]
        R.push(0x1376); // 5205d9: push 0x1376
        R.push((R.eax >>> 0)); // 5205de: push eax
        R.push((R.ecx >>> 0)); // 5205df: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5205e0: call 0x90d130
        R.push((R.eax >>> 0)); // 5205e5: push eax
        R.push(0x9870e8); // 5205e6: push 0x9870e8
        R.push(0xae24d0); // 5205eb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5205f0: call 0x944c9f
        R.push((R.ebp >>> 0)); // 5205f5: push ebp
        R.push(0xae24d0); // 5205f6: push 0xae24d0
        R.push(0x9870e0); // 5205fb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 520600: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 520605: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 520608: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 52060e: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 520613: call 0x5a8f60
        R.push(0xffffffff); // 520618: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 52061a: call 0x945934
        pc = 0x52061f; continue;
      case 0x52061f:
        R.push((R.edi >>> 0)); // 52061f: push edi
        R.ebp = (((R.esi + 0x18) | 0)) | 0; // 520620: lea ebp, [esi + 0x18]
        R.push(0x1); // 520623: push 1
        R.push(0x4); // 520625: push 4
        R.push((R.ebp >>> 0)); // 520627: push ebp
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 520628: call 0x945bfe
        R.push((R.edi >>> 0)); // 52062d: push edi
        R.ebx = (((R.esi + 0x34) | 0)) | 0; // 52062e: lea ebx, [esi + 0x34]
        R.push(0x1); // 520631: push 1
        R.push(0x2); // 520633: push 2
        R.push((R.ebx >>> 0)); // 520635: push ebx
        R.call(0x945bfe, { n: 8, thisEcx: true, calleeClean: false }); // 520636: call 0x945bfe
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 52063b: mov eax, dword ptr [ebp]
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 52063e: add esp, 0x20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 520641: test eax, eax
        if (R.zf) { pc = 0x520722; continue; } // 520643: je 0x520722
        pc = 0x520649; continue;
      case 0x520649:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 520649: mov ax, word ptr [ebx]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 52064c: test ax, ax
        if (R.zf) { pc = 0x520722; continue; } // 52064f: je 0x520722
        pc = 0x520655; continue;
      case 0x520655:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 520655: movsx eax, ax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 520658: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 52065b: lea eax, [eax + edx*2]
        R.push((R.eax >>> 0)); // 52065e: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 52065f: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 520664: add esp, 4
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 520667: mov dword ptr [ebp], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 52066a: test eax, eax
        if (!R.zf) { pc = 0x520712; continue; } // 52066c: jne 0x520712
        pc = 0x520672; continue;
      case 0x520672:
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 520672: lea ecx, [esp + 0x38]
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 520676: lea edx, [esp + 0x138]
        R.push((R.ecx >>> 0)); // 52067d: push ecx
        R.push((R.edx >>> 0)); // 52067e: push edx
        R.push((R.eax >>> 0)); // 52067f: push eax
        R.push((R.eax >>> 0)); // 520680: push eax
        R.push(0x9b55ac); // 520681: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 520686: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 52068b: add esp, 0x14
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 52068e: lea eax, [esp + 0x38]
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 520692: lea ecx, [esp + 0x138]
        R.push(0x9b58a8); // 520699: push 0x9b58a8
        R.push(0x1385); // 52069e: push 0x1385
        R.push((R.eax >>> 0)); // 5206a3: push eax
        R.push((R.ecx >>> 0)); // 5206a4: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5206a5: call 0x90d130
        R.push((R.eax >>> 0)); // 5206aa: push eax
        R.push(0x9a8120); // 5206ab: push 0x9a8120
        R.push(0xae24d0); // 5206b0: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 5206b5: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 5206ba: add esp, 0x1c
        R.push(0x9a8108); // 5206bd: push 0x9a8108
        R.push(0xae28bc); // 5206c2: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 5206c7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5206cc: add esp, 8
        R.push(0xae24d0); // 5206cf: push 0xae24d0
        R.push(0x9a7ff8); // 5206d4: push 0x9a7ff8
        R.push(0xae26c4); // 5206d9: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 5206de: call 0x66f4e0
        R.push(0x0); // 5206e3: push 0
        R.push(0xae26c4); // 5206e5: push 0xae26c4
        R.push(0xae28bc); // 5206ea: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 5206ef: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5206f4: add esp, 0x18
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5206f7: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 520701: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 520706: call 0x5a8f60
        R.push(0xffffffff); // 52070b: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 52070d: call 0x945934
        pc = 0x520712; continue;
      case 0x520712:
        R.edx = (((R.m.u16(((R.ebx) | 0) >>> 0)) << 16 >> 16)) | 0; // 520712: movsx edx, word ptr [ebx]
        R.push((R.edi >>> 0)); // 520715: push edi
        R.push((R.edx >>> 0)); // 520716: push edx
        R.push(0x13); // 520717: push 0x13
        R.push((R.eax >>> 0)); // 520719: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 52071a: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 52071f: add esp, 0x10
        pc = 0x520722; continue;
      case 0x520722:
        R.push((R.edi >>> 0)); // 520722: push edi
        R.push(0x1); // 520723: push 1
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 520725: lea eax, [esp + 0x30]
        R.push(0x4); // 520729: push 4
        R.push((R.eax >>> 0)); // 52072b: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 52072c: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 520731: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 520734: cmp eax, 1
        if (R.zf) { pc = 0x5207df; continue; } // 520737: je 0x5207df
        pc = 0x52073d; continue;
      case 0x52073d:
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 52073d: lea ecx, [esp + 0x38]
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 520741: lea edx, [esp + 0x138]
        R.push((R.ecx >>> 0)); // 520748: push ecx
        R.push((R.edx >>> 0)); // 520749: push edx
        R.push(0x0); // 52074a: push 0
        R.push(0x0); // 52074c: push 0
        R.push(0x9b55ac); // 52074e: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 520753: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 520758: add esp, 0x14
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 52075b: lea eax, [esp + 0x38]
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 52075f: lea ecx, [esp + 0x138]
        R.push(0x9b5874); // 520766: push 0x9b5874
        R.push(0x138f); // 52076b: push 0x138f
        R.push((R.eax >>> 0)); // 520770: push eax
        R.push((R.ecx >>> 0)); // 520771: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 520772: call 0x90d130
        R.push((R.eax >>> 0)); // 520777: push eax
        R.push(0x9a8120); // 520778: push 0x9a8120
        R.push(0xae24d0); // 52077d: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 520782: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 520787: add esp, 0x1c
        R.push(0x9a8108); // 52078a: push 0x9a8108
        R.push(0xae28bc); // 52078f: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 520794: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 520799: add esp, 8
        R.push(0xae24d0); // 52079c: push 0xae24d0
        R.push(0x9a7ff8); // 5207a1: push 0x9a7ff8
        R.push(0xae26c4); // 5207a6: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 5207ab: call 0x66f4e0
        R.push(0x0); // 5207b0: push 0
        R.push(0xae26c4); // 5207b2: push 0xae26c4
        R.push(0xae28bc); // 5207b7: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 5207bc: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5207c1: add esp, 0x18
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5207c4: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 5207ce: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 5207d3: call 0x5a8f60
        R.push(0xffffffff); // 5207d8: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 5207da: call 0x945934
        pc = 0x5207df; continue;
      case 0x5207df:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5207df: mov eax, dword ptr [esp + 0x28]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5207e3: cmp eax, -1
        if (R.zf) { pc = 0x520801; continue; } // 5207e6: je 0x520801
        pc = 0x5207e8; continue;
      case 0x5207e8:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5207e8: lea ecx, [eax + eax*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 5207eb: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 5207ee: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5207f1: sub edx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 5207f3: mov eax, dword ptr [0xae23d0]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5207f8: add edx, eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5207fa: xor ebx, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 5207fc: mov dword ptr [esi + 4], edx
        pc = 0x520806; continue; // 5207ff: jmp 0x520806
      case 0x520801:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 520801: xor ebx, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 520803: mov dword ptr [esi + 4], ebx
        pc = 0x520806; continue;
      case 0x520806:
        R.eax = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 520806: movsx eax, word ptr [esi + 0x3c]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 52080a: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 52080d: lea edx, [eax + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 520810: shl edx, 3
        R.push((R.edx >>> 0)); // 520813: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 520814: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 520819: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 52081c: cmp eax, ebx
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.eax >>> 0)); // 52081e: mov dword ptr [esi + 0xa3], eax
        if (!R.zf) { pc = 0x5208c5; continue; } // 520824: jne 0x5208c5
        pc = 0x52082a; continue;
      case 0x52082a:
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 52082a: lea eax, [esp + 0x38]
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 52082e: lea ecx, [esp + 0x138]
        R.push((R.eax >>> 0)); // 520835: push eax
        R.push((R.ecx >>> 0)); // 520836: push ecx
        R.push((R.ebx >>> 0)); // 520837: push ebx
        R.push((R.ebx >>> 0)); // 520838: push ebx
        R.push(0x9b55ac); // 520839: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 52083e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 520843: add esp, 0x14
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 520846: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 52084a: lea eax, [esp + 0x138]
        R.push(0x9b5834); // 520851: push 0x9b5834
        R.push(0x139f); // 520856: push 0x139f
        R.push((R.edx >>> 0)); // 52085b: push edx
        R.push((R.eax >>> 0)); // 52085c: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 52085d: call 0x90d130
        R.push((R.eax >>> 0)); // 520862: push eax
        R.push(0x9a8120); // 520863: push 0x9a8120
        R.push(0xae24d0); // 520868: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 52086d: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 520872: add esp, 0x1c
        R.push(0x9a8108); // 520875: push 0x9a8108
        R.push(0xae28bc); // 52087a: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 52087f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 520884: add esp, 8
        R.push(0xae24d0); // 520887: push 0xae24d0
        R.push(0x9a7ff8); // 52088c: push 0x9a7ff8
        R.push(0xae26c4); // 520891: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 520896: call 0x66f4e0
        R.push((R.ebx >>> 0)); // 52089b: push ebx
        R.push(0xae26c4); // 52089c: push 0xae26c4
        R.push(0xae28bc); // 5208a1: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 5208a6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5208ab: add esp, 0x18
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5208ae: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 5208b4: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 5208b9: call 0x5a8f60
        R.push(0xffffffff); // 5208be: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 5208c0: call 0x945934
        pc = 0x5208c5; continue;
      case 0x5208c5:
        R.ecx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5208c5: movsx ecx, word ptr [esi + 0x3c]
        R.push((R.edi >>> 0)); // 5208c9: push edi
        R.push((R.ecx >>> 0)); // 5208ca: push ecx
        R.push(0x68); // 5208cb: push 0x68
        R.push((R.eax >>> 0)); // 5208cd: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5208ce: call 0x945bfe
        R.edx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5208d3: movsx edx, word ptr [esi + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5208d7: add esp, 0x10
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5208da: cmp eax, edx
        if (R.zf) { pc = 0x52094b; continue; } // 5208dc: je 0x52094b
        pc = 0x5208de; continue;
      case 0x5208de:
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 5208de: lea eax, [esp + 0x38]
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 5208e2: lea ecx, [esp + 0x138]
        R.push((R.eax >>> 0)); // 5208e9: push eax
        R.push((R.ecx >>> 0)); // 5208ea: push ecx
        R.push((R.ebx >>> 0)); // 5208eb: push ebx
        R.push((R.ebx >>> 0)); // 5208ec: push ebx
        R.push(0x9b55ac); // 5208ed: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5208f2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5208f7: add esp, 0x14
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 5208fa: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 5208fe: lea eax, [esp + 0x138]
        R.push(0x13a6); // 520905: push 0x13a6
        R.push((R.edx >>> 0)); // 52090a: push edx
        R.push((R.eax >>> 0)); // 52090b: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 52090c: call 0x90d130
        R.push((R.eax >>> 0)); // 520911: push eax
        R.push(0x9870e8); // 520912: push 0x9870e8
        R.push(0xae24d0); // 520917: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 52091c: call 0x944c9f
        R.push((R.ebx >>> 0)); // 520921: push ebx
        R.push(0xae24d0); // 520922: push 0xae24d0
        R.push(0x9870e0); // 520927: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 52092c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 520931: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 520934: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 52093a: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 52093f: call 0x5a8f60
        R.push(0xffffffff); // 520944: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 520946: call 0x945934
        pc = 0x52094b; continue;
      case 0x52094b:
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 52094b: movsx eax, word ptr [esi + 0x3e]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 52094f: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 520952: shl ecx, 1
        R.push((R.ecx >>> 0)); // 520954: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 520955: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52095a: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 52095d: cmp eax, ebx
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.eax >>> 0)); // 52095f: mov dword ptr [esi + 0xa7], eax
        if (!R.zf) { pc = 0x5209d4; continue; } // 520965: jne 0x5209d4
        pc = 0x520967; continue;
      case 0x520967:
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 520967: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 52096b: lea eax, [esp + 0x138]
        R.push((R.edx >>> 0)); // 520972: push edx
        R.push((R.eax >>> 0)); // 520973: push eax
        R.push((R.ebx >>> 0)); // 520974: push ebx
        R.push((R.ebx >>> 0)); // 520975: push ebx
        R.push(0x9b55ac); // 520976: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 52097b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 520980: add esp, 0x14
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 520983: lea ecx, [esp + 0x38]
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 520987: lea edx, [esp + 0x138]
        R.push(0x13ae); // 52098e: push 0x13ae
        R.push((R.ecx >>> 0)); // 520993: push ecx
        R.push((R.edx >>> 0)); // 520994: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 520995: call 0x90d130
        R.push((R.eax >>> 0)); // 52099a: push eax
        R.push(0x9870e8); // 52099b: push 0x9870e8
        R.push(0xae24d0); // 5209a0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5209a5: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5209aa: push ebx
        R.push(0xae24d0); // 5209ab: push 0xae24d0
        R.push(0x9870e0); // 5209b0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5209b5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5209ba: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5209bd: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 5209c3: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 5209c8: call 0x5a8f60
        R.push(0xffffffff); // 5209cd: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 5209cf: call 0x945934
        pc = 0x5209d4; continue;
      case 0x5209d4:
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 5209d4: movsx ecx, word ptr [esi + 0x3e]
        R.push((R.edi >>> 0)); // 5209d8: push edi
        R.push((R.ecx >>> 0)); // 5209d9: push ecx
        R.push(0x6); // 5209da: push 6
        R.push((R.eax >>> 0)); // 5209dc: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5209dd: call 0x945bfe
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 5209e2: movsx ecx, word ptr [esi + 0x3e]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5209e6: add esp, 0x10
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5209e9: cmp eax, ecx
        if (R.zf) { pc = 0x520a5a; continue; } // 5209eb: je 0x520a5a
        pc = 0x5209ed; continue;
      case 0x5209ed:
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 5209ed: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 5209f1: lea eax, [esp + 0x138]
        R.push((R.edx >>> 0)); // 5209f8: push edx
        R.push((R.eax >>> 0)); // 5209f9: push eax
        R.push((R.ebx >>> 0)); // 5209fa: push ebx
        R.push((R.ebx >>> 0)); // 5209fb: push ebx
        R.push(0x9b55ac); // 5209fc: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 520a01: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 520a06: add esp, 0x14
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 520a09: lea ecx, [esp + 0x38]
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 520a0d: lea edx, [esp + 0x138]
        R.push(0x13b6); // 520a14: push 0x13b6
        R.push((R.ecx >>> 0)); // 520a19: push ecx
        R.push((R.edx >>> 0)); // 520a1a: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 520a1b: call 0x90d130
        R.push((R.eax >>> 0)); // 520a20: push eax
        R.push(0x9870e8); // 520a21: push 0x9870e8
        R.push(0xae24d0); // 520a26: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 520a2b: call 0x944c9f
        R.push((R.ebx >>> 0)); // 520a30: push ebx
        R.push(0xae24d0); // 520a31: push 0xae24d0
        R.push(0x9870e0); // 520a36: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 520a3b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 520a40: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 520a43: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 520a49: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 520a4e: call 0x5a8f60
        R.push(0xffffffff); // 520a53: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 520a55: call 0x945934
        pc = 0x520a5a; continue;
      case 0x520a5a:
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 520a5a: cmp ecx, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 520a5c: mov dword ptr [esp + 0x14], ebx
        if (R.cLE) { pc = 0x520aa5; continue; } // 520a60: jle 0x520aa5
        pc = 0x520a62; continue;
      case 0x520a62:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 520a62: xor edx, edx
        pc = 0x520a64; continue;
      case 0x520a64:
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 520a64: mov eax, dword ptr [esi + 0xa7]
        R.ecx = (((R.edx + R.eax) | 0)) | 0; // 520a6a: lea ecx, [edx + eax]
        R.eax = (R.m.u32(((R.edx + R.eax) | 0) >>> 0)) | 0; // 520a6d: mov eax, dword ptr [edx + eax]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 520a70: cmp eax, -1
        if (R.zf) { pc = 0x520a8f; continue; } // 520a73: je 0x520a8f
        pc = 0x520a75; continue;
      case 0x520a75:
        R.ebp = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 520a75: mov ebp, dword ptr [0xae23b4]
        R.ebx = (((R.eax + R.eax * 8) | 0)) | 0; // 520a7b: lea ebx, [eax + eax*8]
        R.ebx = (R.shl((R.ebx >>> 0), 0x4, 32)) | 0; // 520a7e: shl ebx, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 520a81: add ebx, eax
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 520a83: add ebp, eax
        R.eax = (((R.ebp + R.ebx * 4) | 0)) | 0; // 520a85: lea eax, [ebp + ebx*4]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 520a89: xor ebx, ebx
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 520a8b: mov dword ptr [ecx], eax
        pc = 0x520a91; continue; // 520a8d: jmp 0x520a91
      case 0x520a8f:
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebx >>> 0)); // 520a8f: mov dword ptr [ecx], ebx
        pc = 0x520a91; continue;
      case 0x520a91:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 520a91: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.add((R.edx >>> 0), 0x6, 32)) | 0; // 520a95: add edx, 6
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 520a98: movsx ecx, word ptr [esi + 0x3e]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 520a9c: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 520a9d: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 520a9f: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x520a64; continue; } // 520aa3: jl 0x520a64
        pc = 0x520aa5; continue;
      case 0x520aa5:
        R.edx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 520aa5: movsx edx, word ptr [esi + 0x3c]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 520aa9: shl edx, 2
        R.push((R.edx >>> 0)); // 520aac: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 520aad: call 0x944e46
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 520ab2: xor ebp, ebp
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 520ab4: add esp, 4
        R.sub(R.m.u16(((R.esi + 0x3c) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 520ab7: cmp word ptr [esi + 0x3c], bp
        R.m.w32(((R.esi + 0xad) | 0) >>> 0, (R.eax >>> 0)); // 520abb: mov dword ptr [esi + 0xad], eax
        if (R.cLE) { pc = 0x520b04; continue; } // 520ac1: jle 0x520b04
        pc = 0x520ac3; continue;
      case 0x520ac3:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 520ac3: xor ebx, ebx
        pc = 0x520ac5; continue;
      case 0x520ac5:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 520ac5: mov eax, dword ptr [esi + 0xa3]
        R.eax = (((R.m.u16(((R.ebx + R.eax + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 520acb: movsx eax, word ptr [ebx + eax + 0x1a]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 520ad0: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 520ad3: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 520ad6: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 520ad8: sub ecx, eax
        R.push((R.ecx >>> 0)); // 520ada: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 520adb: call 0x944e46
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 520ae0: mov edx, dword ptr [esi + 0xad]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 520ae6: add esp, 4
        R.m.w32(((R.edx + R.ebp * 4) | 0) >>> 0, (R.eax >>> 0)); // 520ae9: mov dword ptr [edx + ebp*4], eax
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 520aec: mov eax, dword ptr [esi + 0xad]
        R.sub(R.m.u32(((R.eax + R.ebp * 4) | 0) >>> 0), 0x0, 32); // 520af2: cmp dword ptr [eax + ebp*4], 0
        if (R.zf) { pc = 0x520b57; continue; } // 520af6: je 0x520b57
        pc = 0x520af8; continue;
      case 0x520af8:
        R.ecx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 520af8: movsx ecx, word ptr [esi + 0x3c]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 520afc: inc ebp
        R.ebx = (R.add((R.ebx >>> 0), 0x68, 32)) | 0; // 520afd: add ebx, 0x68
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 520b00: cmp ebp, ecx
        if (R.cL) { pc = 0x520ac5; continue; } // 520b02: jl 0x520ac5
        pc = 0x520b04; continue;
      case 0x520b04:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 520b04: xor ebp, ebp
        R.sub(R.m.u16(((R.esi + 0x3c) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 520b06: cmp word ptr [esi + 0x3c], bp
        if (R.cLE) { pc = 0x520c3f; continue; } // 520b0a: jle 0x520c3f
        pc = 0x520b10; continue;
      case 0x520b10:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 520b10: xor ebx, ebx
        pc = 0x520b12; continue;
      case 0x520b12:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 520b12: mov eax, dword ptr [esi + 0xa3]
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 520b18: mov edx, dword ptr [esi + 0xad]
        R.push((R.edi >>> 0)); // 520b1e: push edi
        R.push(0x1); // 520b1f: push 1
        R.eax = (((R.m.u16(((R.ebx + R.eax + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 520b21: movsx eax, word ptr [ebx + eax + 0x1a]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 520b26: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 520b29: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 520b2c: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 520b2e: sub ecx, eax
        R.eax = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 520b30: mov eax, dword ptr [edx + ebp*4]
        R.push((R.ecx >>> 0)); // 520b33: push ecx
        R.push((R.eax >>> 0)); // 520b34: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 520b35: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 520b3a: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 520b3d: cmp eax, 1
        if (!R.zf) { pc = 0x520bcb; continue; } // 520b40: jne 0x520bcb
        pc = 0x520b46; continue;
      case 0x520b46:
        R.ecx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 520b46: movsx ecx, word ptr [esi + 0x3c]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 520b4a: inc ebp
        R.ebx = (R.add((R.ebx >>> 0), 0x68, 32)) | 0; // 520b4b: add ebx, 0x68
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 520b4e: cmp ebp, ecx
        if (R.cL) { pc = 0x520b12; continue; } // 520b50: jl 0x520b12
        pc = 0x520b52; continue;
      case 0x520b52:
        pc = 0x520c3f; continue; // 520b52: jmp 0x520c3f
      case 0x520b57:
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 520b57: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 520b5b: lea eax, [esp + 0x138]
        R.push((R.edx >>> 0)); // 520b62: push edx
        R.push((R.eax >>> 0)); // 520b63: push eax
        R.push(0x0); // 520b64: push 0
        R.push(0x0); // 520b66: push 0
        R.push(0x9b55ac); // 520b68: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 520b6d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 520b72: add esp, 0x14
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 520b75: lea ecx, [esp + 0x38]
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 520b79: lea edx, [esp + 0x138]
        R.push(0x13cf); // 520b80: push 0x13cf
        R.push((R.ecx >>> 0)); // 520b85: push ecx
        R.push((R.edx >>> 0)); // 520b86: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 520b87: call 0x90d130
        R.push((R.eax >>> 0)); // 520b8c: push eax
        R.push(0x9870e8); // 520b8d: push 0x9870e8
        R.push(0xae24d0); // 520b92: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 520b97: call 0x944c9f
        R.push(0x0); // 520b9c: push 0
        R.push(0xae24d0); // 520b9e: push 0xae24d0
        R.push(0x9870e0); // 520ba3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 520ba8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 520bad: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 520bb0: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 520bba: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 520bbf: call 0x5a8f60
        R.push(0xffffffff); // 520bc4: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 520bc6: call 0x945934
        pc = 0x520bcb; continue;
      case 0x520bcb:
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 520bcb: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 520bcf: lea eax, [esp + 0x138]
        R.push((R.edx >>> 0)); // 520bd6: push edx
        R.push((R.eax >>> 0)); // 520bd7: push eax
        R.push(0x0); // 520bd8: push 0
        R.push(0x0); // 520bda: push 0
        R.push(0x9b55ac); // 520bdc: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 520be1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 520be6: add esp, 0x14
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 520be9: lea ecx, [esp + 0x38]
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 520bed: lea edx, [esp + 0x138]
        R.push(0x13d9); // 520bf4: push 0x13d9
        R.push((R.ecx >>> 0)); // 520bf9: push ecx
        R.push((R.edx >>> 0)); // 520bfa: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 520bfb: call 0x90d130
        R.push((R.eax >>> 0)); // 520c00: push eax
        R.push(0x9870e8); // 520c01: push 0x9870e8
        R.push(0xae24d0); // 520c06: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 520c0b: call 0x944c9f
        R.push(0x0); // 520c10: push 0
        R.push(0xae24d0); // 520c12: push 0xae24d0
        R.push(0x9870e0); // 520c17: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 520c1c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 520c21: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 520c24: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 520c2e: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 520c33: call 0x5a8f60
        R.push(0xffffffff); // 520c38: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 520c3a: call 0x945934
        pc = 0x520c3f; continue;
      case 0x520c3f:
        R.push((R.edi >>> 0)); // 520c3f: push edi
        R.ebp = (((R.esi + 0x2c) | 0)) | 0; // 520c40: lea ebp, [esi + 0x2c]
        R.push(0x1); // 520c43: push 1
        R.push(0x4); // 520c45: push 4
        R.push((R.ebp >>> 0)); // 520c47: push ebp
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 520c48: call 0x945bfe
        R.push((R.edi >>> 0)); // 520c4d: push edi
        R.ebx = (((R.esi + 0x30) | 0)) | 0; // 520c4e: lea ebx, [esi + 0x30]
        R.push(0x1); // 520c51: push 1
        R.push(0x4); // 520c53: push 4
        R.push((R.ebx >>> 0)); // 520c55: push ebx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 520c56: call 0x945bfe
        R.push((R.edi >>> 0)); // 520c5b: push edi
        R.push(0x1); // 520c5c: push 1
        R.eax = (((R.esi + 0x44) | 0)) | 0; // 520c5e: lea eax, [esi + 0x44]
        R.push(0x1); // 520c61: push 1
        R.push((R.eax >>> 0)); // 520c63: push eax
        R.call(0x945bfe, { n: 12, thisEcx: true, calleeClean: false }); // 520c64: call 0x945bfe
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 520c69: mov eax, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 520c6c: add esp, 0x30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 520c6f: test eax, eax
        if (!R.zf) { pc = 0x520d4a; continue; } // 520c71: jne 0x520d4a
        pc = 0x520c77; continue;
      case 0x520c77:
        R.ebp = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 520c77: mov ebp, dword ptr [ebp]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 520c7a: test ebp, ebp
        if (R.cLE) { pc = 0x520d3f; continue; } // 520c7c: jle 0x520d3f
        pc = 0x520c82; continue;
      case 0x520c82:
        R.ecx = (((R.ebp * 4) | 0)) | 0; // 520c82: lea ecx, [ebp*4]
        R.push((R.ecx >>> 0)); // 520c89: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 520c8a: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 520c8f: add esp, 4
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 520c92: mov dword ptr [esi + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 520c95: test eax, eax
        if (!R.zf) { pc = 0x520d3f; continue; } // 520c97: jne 0x520d3f
        pc = 0x520c9d; continue;
      case 0x520c9d:
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 520c9d: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 520ca1: lea eax, [esp + 0x138]
        R.push((R.edx >>> 0)); // 520ca8: push edx
        R.push((R.eax >>> 0)); // 520ca9: push eax
        R.push(0x0); // 520caa: push 0
        R.push(0x0); // 520cac: push 0
        R.push(0x9b55ac); // 520cae: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 520cb3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 520cb8: add esp, 0x14
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 520cbb: lea ecx, [esp + 0x38]
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 520cbf: lea edx, [esp + 0x138]
        R.push(0x9b57fc); // 520cc6: push 0x9b57fc
        R.push(0x13e9); // 520ccb: push 0x13e9
        R.push((R.ecx >>> 0)); // 520cd0: push ecx
        R.push((R.edx >>> 0)); // 520cd1: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 520cd2: call 0x90d130
        R.push((R.eax >>> 0)); // 520cd7: push eax
        R.push(0x9a8120); // 520cd8: push 0x9a8120
        R.push(0xae24d0); // 520cdd: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 520ce2: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 520ce7: add esp, 0x1c
        R.push(0x9a8108); // 520cea: push 0x9a8108
        R.push(0xae28bc); // 520cef: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 520cf4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 520cf9: add esp, 8
        R.push(0xae24d0); // 520cfc: push 0xae24d0
        R.push(0x9a7ff8); // 520d01: push 0x9a7ff8
        R.push(0xae26c4); // 520d06: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 520d0b: call 0x66f4e0
        R.push(0x0); // 520d10: push 0
        R.push(0xae26c4); // 520d12: push 0xae26c4
        R.push(0xae28bc); // 520d17: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 520d1c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 520d21: add esp, 0x18
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 520d24: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 520d2e: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 520d33: call 0x5a8f60
        R.push(0xffffffff); // 520d38: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 520d3a: call 0x945934
        pc = 0x520d3f; continue;
      case 0x520d3f:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 520d3f: mov eax, dword ptr [esi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 520d42: test eax, eax
        if (R.zf) { pc = 0x520ec8; continue; } // 520d44: je 0x520ec8
        pc = 0x520d4a; continue;
      case 0x520d4a:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 520d4a: mov eax, dword ptr [ebx]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 520d4c: xor ebp, ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 520d4e: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 520d50: mov dword ptr [esp + 0x18], ebp
        if (R.cL) { pc = 0x520ec8; continue; } // 520d54: jl 0x520ec8
        pc = 0x520d5a; continue;
      case 0x520d5a:
        R.push((R.edi >>> 0)); // 520d5a: push edi
        R.push(0x1); // 520d5b: push 1
        R.eax = (((R.esp + 0x1b) | 0)) | 0; // 520d5d: lea eax, [esp + 0x1b]
        R.push(0x1); // 520d61: push 1
        R.push((R.eax >>> 0)); // 520d63: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 520d64: call 0x945bfe
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x23) | 0) >>> 0)) & 0xff) << 0)) | 0; // 520d69: mov al, byte ptr [esp + 0x23]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 520d6d: add esp, 0x10
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 520d70: cmp al, 1
        if (!R.zf) { pc = 0x520e44; continue; } // 520d72: jne 0x520e44
        pc = 0x520d78; continue;
      case 0x520d78:
        R.push((R.edi >>> 0)); // 520d78: push edi
        R.push(0x1); // 520d79: push 1
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 520d7b: lea ecx, [esp + 0x3c]
        R.push(0x2); // 520d7f: push 2
        R.push((R.ecx >>> 0)); // 520d81: push ecx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 520d82: call 0x945bfe
        R.push((R.edi >>> 0)); // 520d87: push edi
        R.push(0x1); // 520d88: push 1
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 520d8a: lea edx, [esp + 0x2c]
        R.push(0x2); // 520d8e: push 2
        R.push((R.edx >>> 0)); // 520d90: push edx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 520d91: call 0x945bfe
        R.eax = (((R.m.u16(((R.esp + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 520d96: movsx eax, word ptr [esp + 0x34]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 520d9b: shl eax, 1
        R.push((R.eax >>> 0)); // 520d9d: push eax
        R.call(0x944e46, { n: 9, thisEcx: false, calleeClean: false }); // 520d9e: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 520da3: add esp, 0x24
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 520da6: mov dword ptr [esp + 0x1c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 520daa: test eax, eax
        if (R.zf) { pc = 0x520fb6; continue; } // 520dac: je 0x520fb6
        pc = 0x520db2; continue;
      case 0x520db2:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 520db2: xor ebx, ebx
        R.sub(R.m.u16(((R.esp + 0x14) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 520db4: cmp word ptr [esp + 0x14], bx
        if (R.cLE) { pc = 0x520dd8; continue; } // 520db9: jle 0x520dd8
        pc = 0x520dbb; continue;
      case 0x520dbb:
        R.ebp = ((R.eax >>> 0)) | 0; // 520dbb: mov ebp, eax
        pc = 0x520dbd; continue;
      case 0x520dbd:
        R.push((R.edi >>> 0)); // 520dbd: push edi
        R.push(0x1); // 520dbe: push 1
        R.push(0x2); // 520dc0: push 2
        R.push((R.ebp >>> 0)); // 520dc2: push ebp
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 520dc3: call 0x945bfe
        R.ecx = (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) << 16 >> 16)) | 0; // 520dc8: movsx ecx, word ptr [esp + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 520dcd: add esp, 0x10
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 520dd0: inc ebx
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 520dd1: add ebp, 2
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 520dd4: cmp ebx, ecx
        if (R.cL) { pc = 0x520dbd; continue; } // 520dd6: jl 0x520dbd
        pc = 0x520dd8; continue;
      case 0x520dd8:
        R.push(0xb2); // 520dd8: push 0xb2
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 520ddd: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 520de2: add esp, 4
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 520de5: mov dword ptr [esp + 0x2c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 520de9: test eax, eax
        R.m.w32(((R.esp + 0x474) | 0) >>> 0, 0x1); // 520deb: mov dword ptr [esp + 0x474], 1
        if (R.zf) { pc = 0x520e10; continue; } // 520df6: je 0x520e10
        pc = 0x520df8; continue;
      case 0x520df8:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 520df8: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 520dfc: mov ecx, dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 520e00: push edx
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 520e01: mov edx, dword ptr [esp + 0x38]
        R.push((R.ecx >>> 0)); // 520e05: push ecx
        R.push((R.edx >>> 0)); // 520e06: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 520e07: mov ecx, eax
        R.call(0x5230e0, { n: 3, thisEcx: true, calleeClean: true }); // 520e09: call 0x5230e0
        pc = 0x520e12; continue; // 520e0e: jmp 0x520e12
      case 0x520e10:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 520e10: xor eax, eax
        pc = 0x520e12; continue;
      case 0x520e12:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 520e12: mov ecx, dword ptr [esi + 0xc]
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 520e15: mov ebx, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 520e19: mov edx, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x474) | 0) >>> 0, 0xffffffff); // 520e1d: mov dword ptr [esp + 0x474], 0xffffffff
        R.push((R.edx >>> 0)); // 520e28: push edx
        R.m.w32(((R.ecx + R.ebx * 4) | 0) >>> 0, (R.eax >>> 0)); // 520e29: mov dword ptr [ecx + ebx*4], eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 520e2c: call 0x9452ca
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 520e31: mov eax, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 520e34: add esp, 4
        R.ecx = (R.m.u32(((R.eax + R.ebx * 4) | 0) >>> 0)) | 0; // 520e37: mov ecx, dword ptr [eax + ebx*4]
        R.push((R.edi >>> 0)); // 520e3a: push edi
        R.call(0x523380, { n: 1, thisEcx: true, calleeClean: true }); // 520e3b: call 0x523380
        R.ebp = ((R.ebx >>> 0)) | 0; // 520e40: mov ebp, ebx
        pc = 0x520eb8; continue; // 520e42: jmp 0x520eb8
      case 0x520e44:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 520e44: cmp al, 2
        if (!R.zf) { pc = 0x520eb8; continue; } // 520e46: jne 0x520eb8
        pc = 0x520e48; continue;
      case 0x520e48:
        R.push((R.edi >>> 0)); // 520e48: push edi
        R.push(0x1); // 520e49: push 1
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 520e4b: lea ecx, [esp + 0x28]
        R.push(0x2); // 520e4f: push 2
        R.push((R.ecx >>> 0)); // 520e51: push ecx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 520e52: call 0x945bfe
        R.push((R.edi >>> 0)); // 520e57: push edi
        R.push(0x1); // 520e58: push 1
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 520e5a: lea edx, [esp + 0x3c]
        R.push(0x2); // 520e5e: push 2
        R.push((R.edx >>> 0)); // 520e60: push edx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 520e61: call 0x945bfe
        R.push(0xee); // 520e66: push 0xee
        R.call(0x944cf1, { n: 9, thisEcx: false, calleeClean: false }); // 520e6b: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 520e70: add esp, 0x24
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 520e73: mov dword ptr [esp + 0x2c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 520e77: test eax, eax
        R.m.w32(((R.esp + 0x474) | 0) >>> 0, 0x2); // 520e79: mov dword ptr [esp + 0x474], 2
        if (R.zf) { pc = 0x520e99; continue; } // 520e84: je 0x520e99
        pc = 0x520e86; continue;
      case 0x520e86:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 520e86: mov ecx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 520e8a: mov edx, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 520e8e: push ecx
        R.push((R.edx >>> 0)); // 520e8f: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 520e90: mov ecx, eax
        R.call(0x68b4f0, { n: 2, thisEcx: true, calleeClean: true }); // 520e92: call 0x68b4f0
        pc = 0x520e9b; continue; // 520e97: jmp 0x520e9b
      case 0x520e99:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 520e99: xor eax, eax
        pc = 0x520e9b; continue;
      case 0x520e9b:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 520e9b: mov ecx, dword ptr [esi + 0xc]
        R.push((R.edi >>> 0)); // 520e9e: push edi
        R.m.w32(((R.esp + 0x478) | 0) >>> 0, 0xffffffff); // 520e9f: mov dword ptr [esp + 0x478], 0xffffffff
        R.m.w32(((R.ecx + R.ebp * 4) | 0) >>> 0, (R.eax >>> 0)); // 520eaa: mov dword ptr [ecx + ebp*4], eax
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 520ead: mov edx, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 520eb0: mov ecx, dword ptr [edx + ebp*4]
        R.call(0x68b720, { n: 1, thisEcx: true, calleeClean: true }); // 520eb3: call 0x68b720
        pc = 0x520eb8; continue;
      case 0x520eb8:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 520eb8: mov eax, dword ptr [esi + 0x30]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 520ebb: inc ebp
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 520ebc: cmp ebp, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 520ebe: mov dword ptr [esp + 0x18], ebp
        if (R.cLE) { pc = 0x520d5a; continue; } // 520ec2: jle 0x520d5a
        pc = 0x520ec8; continue;
      case 0x520ec8:
        R.push((R.edi >>> 0)); // 520ec8: push edi
        R.ebp = (((R.esi + 0x38) | 0)) | 0; // 520ec9: lea ebp, [esi + 0x38]
        R.push(0x1); // 520ecc: push 1
        R.push(0x2); // 520ece: push 2
        R.push((R.ebp >>> 0)); // 520ed0: push ebp
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 520ed1: call 0x945bfe
        R.push((R.edi >>> 0)); // 520ed6: push edi
        R.ebx = (((R.esi + 0x36) | 0)) | 0; // 520ed7: lea ebx, [esi + 0x36]
        R.push(0x1); // 520eda: push 1
        R.push(0x2); // 520edc: push 2
        R.push((R.ebx >>> 0)); // 520ede: push ebx
        R.call(0x945bfe, { n: 8, thisEcx: true, calleeClean: false }); // 520edf: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 520ee4: add esp, 0x20
        R.sub(R.m.u16(((R.ebx) | 0) >>> 0), 0x0, 16); // 520ee7: cmp word ptr [ebx], 0
        if (R.zf) { pc = 0x5210c2; continue; } // 520eeb: je 0x5210c2
        pc = 0x520ef1; continue;
      case 0x520ef1:
        R.eax = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 520ef1: movsx eax, word ptr [ebp]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 520ef5: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 520ef8: shl ecx, 1
        R.push((R.ecx >>> 0)); // 520efa: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 520efb: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 520f00: add esp, 4
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 520f03: mov dword ptr [esi + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 520f06: test eax, eax
        if (!R.zf) { pc = 0x521058; continue; } // 520f08: jne 0x521058
        pc = 0x520f0e; continue;
      case 0x520f0e:
        R.edx = (((R.esp + 0x26c) | 0)) | 0; // 520f0e: lea edx, [esp + 0x26c]
        R.eax = (((R.esp + 0x36c) | 0)) | 0; // 520f15: lea eax, [esp + 0x36c]
        R.push((R.edx >>> 0)); // 520f1c: push edx
        R.push((R.eax >>> 0)); // 520f1d: push eax
        R.push(0x0); // 520f1e: push 0
        R.push(0x0); // 520f20: push 0
        R.push(0x9b55ac); // 520f22: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 520f27: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 520f2c: add esp, 0x14
        R.ecx = (((R.esp + 0x26c) | 0)) | 0; // 520f2f: lea ecx, [esp + 0x26c]
        R.edx = (((R.esp + 0x36c) | 0)) | 0; // 520f36: lea edx, [esp + 0x36c]
        R.push(0x9b57c0); // 520f3d: push 0x9b57c0
        R.push(0x1431); // 520f42: push 0x1431
        R.push((R.ecx >>> 0)); // 520f47: push ecx
        R.push((R.edx >>> 0)); // 520f48: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 520f49: call 0x90d130
        R.push((R.eax >>> 0)); // 520f4e: push eax
        R.push(0x9a8120); // 520f4f: push 0x9a8120
        R.push(0xae24d0); // 520f54: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 520f59: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 520f5e: add esp, 0x1c
        R.push(0x9a8108); // 520f61: push 0x9a8108
        R.push(0xae28bc); // 520f66: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 520f6b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 520f70: add esp, 8
        R.push(0xae24d0); // 520f73: push 0xae24d0
        R.push(0x9a7ff8); // 520f78: push 0x9a7ff8
        R.push(0xae26c4); // 520f7d: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 520f82: call 0x66f4e0
        R.push(0x0); // 520f87: push 0
        R.push(0xae26c4); // 520f89: push 0xae26c4
        R.push(0xae28bc); // 520f8e: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 520f93: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 520f98: add esp, 0x18
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 520f9b: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 520fa5: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 520faa: call 0x5a8f60
        R.push(0xffffffff); // 520faf: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 520fb1: call 0x945934
        pc = 0x520fb6; continue;
      case 0x520fb6:
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 520fb6: lea eax, [esp + 0x38]
        R.ecx = (((R.esp + 0x138) | 0)) | 0; // 520fba: lea ecx, [esp + 0x138]
        R.push((R.eax >>> 0)); // 520fc1: push eax
        R.push((R.ecx >>> 0)); // 520fc2: push ecx
        R.push(0x0); // 520fc3: push 0
        R.push(0x0); // 520fc5: push 0
        R.push(0x9b55ac); // 520fc7: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 520fcc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 520fd1: add esp, 0x14
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 520fd4: lea edx, [esp + 0x38]
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 520fd8: lea eax, [esp + 0x138]
        R.push(0x9b5784); // 520fdf: push 0x9b5784
        R.push(0x1405); // 520fe4: push 0x1405
        R.push((R.edx >>> 0)); // 520fe9: push edx
        R.push((R.eax >>> 0)); // 520fea: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 520feb: call 0x90d130
        R.push((R.eax >>> 0)); // 520ff0: push eax
        R.push(0x9a8120); // 520ff1: push 0x9a8120
        R.push(0xae24d0); // 520ff6: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 520ffb: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 521000: add esp, 0x1c
        R.push(0x9a8108); // 521003: push 0x9a8108
        R.push(0xae28bc); // 521008: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 52100d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 521012: add esp, 8
        R.push(0xae24d0); // 521015: push 0xae24d0
        R.push(0x9a7ff8); // 52101a: push 0x9a7ff8
        R.push(0xae26c4); // 52101f: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 521024: call 0x66f4e0
        R.push(0x0); // 521029: push 0
        R.push(0xae26c4); // 52102b: push 0xae26c4
        R.push(0xae28bc); // 521030: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 521035: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 52103a: add esp, 0x18
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 52103d: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 521047: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 52104c: call 0x5a8f60
        R.push(0xffffffff); // 521051: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 521053: call 0x945934
        pc = 0x521058; continue;
      case 0x521058:
        R.ecx = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 521058: movsx ecx, word ptr [ebp]
        R.push((R.edi >>> 0)); // 52105c: push edi
        R.push((R.ecx >>> 0)); // 52105d: push ecx
        R.push(0x6); // 52105e: push 6
        R.push((R.eax >>> 0)); // 521060: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 521061: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 521066: add esp, 0x10
        R.sub(R.m.u16(((R.ebx) | 0) >>> 0), 0x0, 16); // 521069: cmp word ptr [ebx], 0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 52106d: mov dword ptr [esp + 0x14], 0
        if (R.cLE) { pc = 0x5210c2; continue; } // 521075: jle 0x5210c2
        pc = 0x521077; continue;
      case 0x521077:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 521077: xor ecx, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 521079: mov dword ptr [esp + 0x18], ecx
        pc = 0x52107d; continue;
      case 0x52107d:
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 52107d: mov edx, dword ptr [esi + 0x14]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 521080: add ecx, edx
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 521082: mov eax, dword ptr [ecx]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 521084: cmp eax, -1
        if (R.zf) { pc = 0x5210a1; continue; } // 521087: je 0x5210a1
        pc = 0x521089; continue;
      case 0x521089:
        R.ebp = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 521089: mov ebp, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 52108f: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 521092: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 521095: add edx, eax
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 521097: add ebp, eax
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 521099: lea eax, [ebp + edx*4]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 52109d: mov dword ptr [ecx], eax
        pc = 0x5210a7; continue; // 52109f: jmp 0x5210a7
      case 0x5210a1:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x0); // 5210a1: mov dword ptr [ecx], 0
        pc = 0x5210a7; continue;
      case 0x5210a7:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5210a7: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5210ab: mov ecx, dword ptr [esp + 0x18]
        R.edx = (((R.m.u16(((R.ebx) | 0) >>> 0)) << 16 >> 16)) | 0; // 5210af: movsx edx, word ptr [ebx]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5210b2: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x6, 32)) | 0; // 5210b3: add ecx, 6
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5210b6: cmp eax, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5210b8: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 5210bc: mov dword ptr [esp + 0x18], ecx
        if (R.cL) { pc = 0x52107d; continue; } // 5210c0: jl 0x52107d
        pc = 0x5210c2; continue;
      case 0x5210c2:
        R.push((R.edi >>> 0)); // 5210c2: push edi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 5210c3: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5210c8: add esp, 4
        R.eax = (0x1) | 0; // 5210cb: mov eax, 1
        pc = 0x5210d0; continue;
      case 0x5210d0:
        R.ecx = (R.m.u32(((R.esp + 0x46c) | 0) >>> 0)) | 0; // 5210d0: mov ecx, dword ptr [esp + 0x46c]
        R.edi = (R.pop()) | 0; // 5210d7: pop edi
        R.esi = (R.pop()) | 0; // 5210d8: pop esi
        R.ebp = (R.pop()) | 0; // 5210d9: pop ebp
        R.ebx = (R.pop()) | 0; // 5210da: pop ebx
        /* fs */ // 5210db: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x468, 32)) | 0; // 5210e2: add esp, 0x468
        return R.ret(1); // 5210e8: ret 4
      default: throw new Error(`f_51fc00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
