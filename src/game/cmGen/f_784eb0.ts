// 0x784eb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 785670=0t, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_784eb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x784eb0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x784eb0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 784eb0: sub esp, 0x200
        R.push((R.esi >>> 0)); // 784eb6: push esi
        R.push((R.edi >>> 0)); // 784eb7: push edi
        R.edi = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 784eb8: mov edi, dword ptr [esp + 0x20c]
        R.esi = ((R.ecx >>> 0)) | 0; // 784ebf: mov esi, ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 784ec1: test edi, edi
        if (!R.zf) { pc = 0x784f2e; continue; } // 784ec3: jne 0x784f2e
        pc = 0x784ec5; continue;
      case 0x784ec5:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 784ec5: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 784ec9: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 784ed0: push eax
        R.push((R.ecx >>> 0)); // 784ed1: push ecx
        R.push((R.edi >>> 0)); // 784ed2: push edi
        R.push((R.edi >>> 0)); // 784ed3: push edi
        R.push(0xa693ec); // 784ed4: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 784ed9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 784ede: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 784ee1: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 784ee5: lea eax, [esp + 0x108]
        R.push(0x1b50); // 784eec: push 0x1b50
        R.push((R.edx >>> 0)); // 784ef1: push edx
        R.push((R.eax >>> 0)); // 784ef2: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 784ef3: call 0x90d130
        R.push((R.eax >>> 0)); // 784ef8: push eax
        R.push(0x9870e8); // 784ef9: push 0x9870e8
        R.push(0xae24d0); // 784efe: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 784f03: call 0x944c9f
        R.push((R.edi >>> 0)); // 784f08: push edi
        R.push(0xae24d0); // 784f09: push 0xae24d0
        R.push(0x9870e0); // 784f0e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 784f13: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 784f18: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 784f1b: mov dword ptr [0xb67a34], edi
        pc = 0x784f21; continue;
      case 0x784f21:
        R.edi = (R.pop()) | 0; // 784f21: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 784f22: xor al, al
        R.esi = (R.pop()) | 0; // 784f24: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 784f25: add esp, 0x200
        return R.ret(1); // 784f2b: ret 4
      case 0x784f2e:
        R.ecx = ((R.esi >>> 0)) | 0; // 784f2e: mov ecx, esi
        R.call(0x785670, { n: 0, thisEcx: true, calleeClean: false }); // 784f30: call 0x785670
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 784f35: cmp al, 2
        if (!R.zf) { pc = 0x7850be; continue; } // 784f37: jne 0x7850be
        pc = 0x784f3d; continue;
      case 0x784f3d:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 784f3d: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0x1c, 32); // 784f3f: cmp eax, 0x1c
        if (R.zf) { pc = 0x784f21; continue; } // 784f42: je 0x784f21
        pc = 0x784f44; continue;
      case 0x784f44:
        R.sub((R.eax >>> 0), 0x1d, 32); // 784f44: cmp eax, 0x1d
        if (R.zf) { pc = 0x784f21; continue; } // 784f47: je 0x784f21
        pc = 0x784f49; continue;
      case 0x784f49:
        R.sub((R.eax >>> 0), 0x1e, 32); // 784f49: cmp eax, 0x1e
        if (R.zf) { pc = 0x784f21; continue; } // 784f4c: je 0x784f21
        pc = 0x784f4e; continue;
      case 0x784f4e:
        R.sub((R.eax >>> 0), 0x20, 32); // 784f4e: cmp eax, 0x20
        if (R.zf) { pc = 0x784f21; continue; } // 784f51: je 0x784f21
        pc = 0x784f53; continue;
      case 0x784f53:
        R.sub((R.eax >>> 0), 0x21, 32); // 784f53: cmp eax, 0x21
        if (R.zf) { pc = 0x784f21; continue; } // 784f56: je 0x784f21
        pc = 0x784f58; continue;
      case 0x784f58:
        R.sub((R.eax >>> 0), 0x22, 32); // 784f58: cmp eax, 0x22
        if (R.zf) { pc = 0x784f21; continue; } // 784f5b: je 0x784f21
        pc = 0x784f5d; continue;
      case 0x784f5d:
        R.sub((R.eax >>> 0), 0x1f, 32); // 784f5d: cmp eax, 0x1f
        if (R.zf) { pc = 0x784f21; continue; } // 784f60: je 0x784f21
        pc = 0x784f62; continue;
      case 0x784f62:
        R.sub((R.eax >>> 0), 0x23, 32); // 784f62: cmp eax, 0x23
        if (R.zf) { pc = 0x784f21; continue; } // 784f65: je 0x784f21
        pc = 0x784f67; continue;
      case 0x784f67:
        R.sub((R.eax >>> 0), 0x24, 32); // 784f67: cmp eax, 0x24
        if (R.zf) { pc = 0x784f21; continue; } // 784f6a: je 0x784f21
        pc = 0x784f6c; continue;
      case 0x784f6c:
        R.sub((R.eax >>> 0), 0x25, 32); // 784f6c: cmp eax, 0x25
        if (R.zf) { pc = 0x784f21; continue; } // 784f6f: je 0x784f21
        pc = 0x784f71; continue;
      case 0x784f71:
        R.sub((R.eax >>> 0), 0x1b, 32); // 784f71: cmp eax, 0x1b
        if (R.zf) { pc = 0x784f21; continue; } // 784f74: je 0x784f21
        pc = 0x784f76; continue;
      case 0x784f76:
        R.sub((R.eax >>> 0), 0x2a, 32); // 784f76: cmp eax, 0x2a
        if (R.zf) { pc = 0x784f21; continue; } // 784f79: je 0x784f21
        pc = 0x784f7b; continue;
      case 0x784f7b:
        R.sub((R.eax >>> 0), 0x2c, 32); // 784f7b: cmp eax, 0x2c
        if (R.zf) { pc = 0x784f21; continue; } // 784f7e: je 0x784f21
        pc = 0x784f80; continue;
      case 0x784f80:
        R.sub((R.eax >>> 0), 0x2f, 32); // 784f80: cmp eax, 0x2f
        if (R.zf) { pc = 0x784f21; continue; } // 784f83: je 0x784f21
        pc = 0x784f85; continue;
      case 0x784f85:
        R.sub((R.eax >>> 0), 0x2e, 32); // 784f85: cmp eax, 0x2e
        if (R.zf) { pc = 0x784f21; continue; } // 784f88: je 0x784f21
        pc = 0x784f8a; continue;
      case 0x784f8a:
        R.sub((R.eax >>> 0), 0x2, 32); // 784f8a: cmp eax, 2
        if (R.zf) { pc = 0x784f21; continue; } // 784f8d: je 0x784f21
        pc = 0x784f8f; continue;
      case 0x784f8f:
        R.sub((R.eax >>> 0), 0x29, 32); // 784f8f: cmp eax, 0x29
        if (R.zf) { pc = 0x784f21; continue; } // 784f92: je 0x784f21
        pc = 0x784f94; continue;
      case 0x784f94:
        R.sub((R.eax >>> 0), 0x2b, 32); // 784f94: cmp eax, 0x2b
        if (R.zf) { pc = 0x784f21; continue; } // 784f97: je 0x784f21
        pc = 0x784f99; continue;
      case 0x784f99:
        R.sub((R.eax >>> 0), 0x1, 32); // 784f99: cmp eax, 1
        if (R.zf) { pc = 0x784f21; continue; } // 784f9c: je 0x784f21
        pc = 0x784f9e; continue;
      case 0x784f9e:
        R.sub((R.eax >>> 0), 0x3, 32); // 784f9e: cmp eax, 3
        if (R.zf) { pc = 0x784f21; continue; } // 784fa1: je 0x784f21
        pc = 0x784fa7; continue;
      case 0x784fa7:
        R.sub((R.eax >>> 0), 0x4, 32); // 784fa7: cmp eax, 4
        if (R.zf) { pc = 0x784f21; continue; } // 784faa: je 0x784f21
        pc = 0x784fb0; continue;
      case 0x784fb0:
        R.sub((R.eax >>> 0), 0x5, 32); // 784fb0: cmp eax, 5
        if (R.zf) { pc = 0x784f21; continue; } // 784fb3: je 0x784f21
        pc = 0x784fb9; continue;
      case 0x784fb9:
        R.sub((R.eax >>> 0), 0x6, 32); // 784fb9: cmp eax, 6
        if (R.zf) { pc = 0x784f21; continue; } // 784fbc: je 0x784f21
        pc = 0x784fc2; continue;
      case 0x784fc2:
        R.sub((R.eax >>> 0), 0x7, 32); // 784fc2: cmp eax, 7
        if (!R.zf) { pc = 0x784fd4; continue; } // 784fc5: jne 0x784fd4
        pc = 0x784fc7; continue;
      case 0x784fc7:
        R.edi = (R.pop()) | 0; // 784fc7: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 784fc8: mov al, 1
        R.esi = (R.pop()) | 0; // 784fca: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 784fcb: add esp, 0x200
        return R.ret(1); // 784fd1: ret 4
      case 0x784fd4:
        R.sub((R.eax >>> 0), 0x8, 32); // 784fd4: cmp eax, 8
        if (!R.zf) { pc = 0x784fe6; continue; } // 784fd7: jne 0x784fe6
        pc = 0x784fd9; continue;
      case 0x784fd9:
        R.edi = (R.pop()) | 0; // 784fd9: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 784fda: mov al, 1
        R.esi = (R.pop()) | 0; // 784fdc: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 784fdd: add esp, 0x200
        return R.ret(1); // 784fe3: ret 4
      case 0x784fe6:
        R.sub((R.eax >>> 0), 0x9, 32); // 784fe6: cmp eax, 9
        if (!R.zf) { pc = 0x784ff8; continue; } // 784fe9: jne 0x784ff8
        pc = 0x784feb; continue;
      case 0x784feb:
        R.edi = (R.pop()) | 0; // 784feb: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 784fec: mov al, 1
        R.esi = (R.pop()) | 0; // 784fee: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 784fef: add esp, 0x200
        return R.ret(1); // 784ff5: ret 4
      case 0x784ff8:
        R.sub((R.eax >>> 0), 0xa, 32); // 784ff8: cmp eax, 0xa
        if (!R.zf) { pc = 0x78500a; continue; } // 784ffb: jne 0x78500a
        pc = 0x784ffd; continue;
      case 0x784ffd:
        R.edi = (R.pop()) | 0; // 784ffd: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 784ffe: mov al, 1
        R.esi = (R.pop()) | 0; // 785000: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 785001: add esp, 0x200
        return R.ret(1); // 785007: ret 4
      case 0x78500a:
        R.sub((R.eax >>> 0), 0xb, 32); // 78500a: cmp eax, 0xb
        if (!R.zf) { pc = 0x78501c; continue; } // 78500d: jne 0x78501c
        pc = 0x78500f; continue;
      case 0x78500f:
        R.edi = (R.pop()) | 0; // 78500f: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 785010: mov al, 1
        R.esi = (R.pop()) | 0; // 785012: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 785013: add esp, 0x200
        return R.ret(1); // 785019: ret 4
      case 0x78501c:
        R.sub((R.eax >>> 0), 0xc, 32); // 78501c: cmp eax, 0xc
        if (R.zf) { pc = 0x784f21; continue; } // 78501f: je 0x784f21
        pc = 0x785025; continue;
      case 0x785025:
        R.sub((R.eax >>> 0), 0xd, 32); // 785025: cmp eax, 0xd
        if (R.zf) { pc = 0x784f21; continue; } // 785028: je 0x784f21
        pc = 0x78502e; continue;
      case 0x78502e:
        R.sub((R.eax >>> 0), 0x10, 32); // 78502e: cmp eax, 0x10
        if (R.zf) { pc = 0x784f21; continue; } // 785031: je 0x784f21
        pc = 0x785037; continue;
      case 0x785037:
        R.sub((R.eax >>> 0), 0x11, 32); // 785037: cmp eax, 0x11
        if (R.zf) { pc = 0x784f21; continue; } // 78503a: je 0x784f21
        pc = 0x785040; continue;
      case 0x785040:
        R.sub((R.eax >>> 0), 0x12, 32); // 785040: cmp eax, 0x12
        if (R.zf) { pc = 0x784f21; continue; } // 785043: je 0x784f21
        pc = 0x785049; continue;
      case 0x785049:
        R.sub((R.eax >>> 0), 0x13, 32); // 785049: cmp eax, 0x13
        if (R.zf) { pc = 0x784f21; continue; } // 78504c: je 0x784f21
        pc = 0x785052; continue;
      case 0x785052:
        R.sub((R.eax >>> 0), 0x14, 32); // 785052: cmp eax, 0x14
        if (R.zf) { pc = 0x784f21; continue; } // 785055: je 0x784f21
        pc = 0x78505b; continue;
      case 0x78505b:
        R.sub((R.eax >>> 0), 0x26, 32); // 78505b: cmp eax, 0x26
        if (R.zf) { pc = 0x784f21; continue; } // 78505e: je 0x784f21
        pc = 0x785064; continue;
      case 0x785064:
        R.sub((R.eax >>> 0), 0x27, 32); // 785064: cmp eax, 0x27
        if (!R.zf) { pc = 0x785076; continue; } // 785067: jne 0x785076
        pc = 0x785069; continue;
      case 0x785069:
        R.edi = (R.pop()) | 0; // 785069: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 78506a: mov al, 1
        R.esi = (R.pop()) | 0; // 78506c: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 78506d: add esp, 0x200
        return R.ret(1); // 785073: ret 4
      case 0x785076:
        R.sub((R.eax >>> 0), 0x15, 32); // 785076: cmp eax, 0x15
        if (R.zf) { pc = 0x784f21; continue; } // 785079: je 0x784f21
        pc = 0x78507f; continue;
      case 0x78507f:
        R.sub((R.eax >>> 0), 0x16, 32); // 78507f: cmp eax, 0x16
        if (R.zf) { pc = 0x784f21; continue; } // 785082: je 0x784f21
        pc = 0x785088; continue;
      case 0x785088:
        R.sub((R.eax >>> 0), 0x17, 32); // 785088: cmp eax, 0x17
        if (R.zf) { pc = 0x784f21; continue; } // 78508b: je 0x784f21
        pc = 0x785091; continue;
      case 0x785091:
        R.sub((R.eax >>> 0), 0x18, 32); // 785091: cmp eax, 0x18
        if (R.zf) { pc = 0x784f21; continue; } // 785094: je 0x784f21
        pc = 0x78509a; continue;
      case 0x78509a:
        R.sub((R.eax >>> 0), 0x19, 32); // 78509a: cmp eax, 0x19
        if (R.zf) { pc = 0x784f21; continue; } // 78509d: je 0x784f21
        pc = 0x7850a3; continue;
      case 0x7850a3:
        R.sub((R.eax >>> 0), 0x1a, 32); // 7850a3: cmp eax, 0x1a
        if (R.zf) { pc = 0x784f21; continue; } // 7850a6: je 0x784f21
        pc = 0x7850ac; continue;
      case 0x7850ac:
        R.sub((R.eax >>> 0), 0x28, 32); // 7850ac: cmp eax, 0x28
        if (!R.zf) { pc = 0x785123; continue; } // 7850af: jne 0x785123
        pc = 0x7850b1; continue;
      case 0x7850b1:
        R.edi = (R.pop()) | 0; // 7850b1: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7850b2: mov al, 1
        R.esi = (R.pop()) | 0; // 7850b4: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7850b5: add esp, 0x200
        return R.ret(1); // 7850bb: ret 4
      case 0x7850be:
        R.ecx = ((R.esi >>> 0)) | 0; // 7850be: mov ecx, esi
        R.call(0x785670, { n: 0, thisEcx: true, calleeClean: false }); // 7850c0: call 0x785670
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 7850c5: cmp al, 7
        if (!R.zf) { pc = 0x7850ea; continue; } // 7850c7: jne 0x7850ea
        pc = 0x7850c9; continue;
      case 0x7850c9:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7850c9: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0x3e8, 32); // 7850cb: cmp eax, 0x3e8
        if (R.zf) { pc = 0x784f21; continue; } // 7850d0: je 0x784f21
        pc = 0x7850d6; continue;
      case 0x7850d6:
        R.sub((R.eax >>> 0), 0x3e9, 32); // 7850d6: cmp eax, 0x3e9
        if (!R.zf) { pc = 0x785123; continue; } // 7850db: jne 0x785123
        pc = 0x7850dd; continue;
      case 0x7850dd:
        R.edi = (R.pop()) | 0; // 7850dd: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7850de: xor al, al
        R.esi = (R.pop()) | 0; // 7850e0: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7850e1: add esp, 0x200
        return R.ret(1); // 7850e7: ret 4
      case 0x7850ea:
        R.ecx = ((R.esi >>> 0)) | 0; // 7850ea: mov ecx, esi
        R.call(0x785670, { n: 0, thisEcx: true, calleeClean: false }); // 7850ec: call 0x785670
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 7850f1: cmp al, 3
        if (!R.zf) { pc = 0x785123; continue; } // 7850f3: jne 0x785123
        pc = 0x7850f5; continue;
      case 0x7850f5:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7850f5: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0x7d0, 32); // 7850f7: cmp eax, 0x7d0
        if (R.zf) { pc = 0x784f21; continue; } // 7850fc: je 0x784f21
        pc = 0x785102; continue;
      case 0x785102:
        R.sub((R.eax >>> 0), 0x7d1, 32); // 785102: cmp eax, 0x7d1
        if (R.zf) { pc = 0x784f21; continue; } // 785107: je 0x784f21
        pc = 0x78510d; continue;
      case 0x78510d:
        R.sub((R.eax >>> 0), 0x7d2, 32); // 78510d: cmp eax, 0x7d2
        if (R.zf) { pc = 0x784f21; continue; } // 785112: je 0x784f21
        pc = 0x785118; continue;
      case 0x785118:
        R.sub((R.eax >>> 0), 0x7d3, 32); // 785118: cmp eax, 0x7d3
        if (R.zf) { pc = 0x784f21; continue; } // 78511d: je 0x784f21
        pc = 0x785123; continue;
      case 0x785123:
        R.ecx = ((R.esi >>> 0)) | 0; // 785123: mov ecx, esi
        R.call(0x785670, { n: 0, thisEcx: true, calleeClean: false }); // 785125: call 0x785670
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 78512a: cmp al, 6
        if (!R.zf) { pc = 0x785200; continue; } // 78512c: jne 0x785200
        pc = 0x785132; continue;
      case 0x785132:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 785132: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0x177f, 32); // 785134: cmp eax, 0x177f
        if (R.zf) { pc = 0x784f21; continue; } // 785139: je 0x784f21
        pc = 0x78513f; continue;
      case 0x78513f:
        R.sub((R.eax >>> 0), 0x1779, 32); // 78513f: cmp eax, 0x1779
        if (R.zf) { pc = 0x784f21; continue; } // 785144: je 0x784f21
        pc = 0x78514a; continue;
      case 0x78514a:
        R.sub((R.eax >>> 0), 0x1780, 32); // 78514a: cmp eax, 0x1780
        if (R.zf) { pc = 0x784f21; continue; } // 78514f: je 0x784f21
        pc = 0x785155; continue;
      case 0x785155:
        R.sub((R.eax >>> 0), 0x177d, 32); // 785155: cmp eax, 0x177d
        if (R.zf) { pc = 0x784f21; continue; } // 78515a: je 0x784f21
        pc = 0x785160; continue;
      case 0x785160:
        R.sub((R.eax >>> 0), 0x177a, 32); // 785160: cmp eax, 0x177a
        if (R.zf) { pc = 0x784f21; continue; } // 785165: je 0x784f21
        pc = 0x78516b; continue;
      case 0x78516b:
        R.sub((R.eax >>> 0), 0x177b, 32); // 78516b: cmp eax, 0x177b
        if (R.zf) { pc = 0x784f21; continue; } // 785170: je 0x784f21
        pc = 0x785176; continue;
      case 0x785176:
        R.sub((R.eax >>> 0), 0x1783, 32); // 785176: cmp eax, 0x1783
        if (R.zf) { pc = 0x784f21; continue; } // 78517b: je 0x784f21
        pc = 0x785181; continue;
      case 0x785181:
        R.sub((R.eax >>> 0), 0x1784, 32); // 785181: cmp eax, 0x1784
        if (R.zf) { pc = 0x784f21; continue; } // 785186: je 0x784f21
        pc = 0x78518c; continue;
      case 0x78518c:
        R.sub((R.eax >>> 0), 0x1786, 32); // 78518c: cmp eax, 0x1786
        if (R.zf) { pc = 0x784f21; continue; } // 785191: je 0x784f21
        pc = 0x785197; continue;
      case 0x785197:
        R.sub((R.eax >>> 0), 0x177c, 32); // 785197: cmp eax, 0x177c
        if (R.zf) { pc = 0x784f21; continue; } // 78519c: je 0x784f21
        pc = 0x7851a2; continue;
      case 0x7851a2:
        R.sub((R.eax >>> 0), 0x1775, 32); // 7851a2: cmp eax, 0x1775
        if (R.zf) { pc = 0x784f21; continue; } // 7851a7: je 0x784f21
        pc = 0x7851ad; continue;
      case 0x7851ad:
        R.sub((R.eax >>> 0), 0x1778, 32); // 7851ad: cmp eax, 0x1778
        if (R.zf) { pc = 0x784f21; continue; } // 7851b2: je 0x784f21
        pc = 0x7851b8; continue;
      case 0x7851b8:
        R.sub((R.eax >>> 0), 0x1774, 32); // 7851b8: cmp eax, 0x1774
        if (R.zf) { pc = 0x784f21; continue; } // 7851bd: je 0x784f21
        pc = 0x7851c3; continue;
      case 0x7851c3:
        R.sub((R.eax >>> 0), 0x1777, 32); // 7851c3: cmp eax, 0x1777
        if (R.zf) { pc = 0x784f21; continue; } // 7851c8: je 0x784f21
        pc = 0x7851ce; continue;
      case 0x7851ce:
        R.sub((R.eax >>> 0), 0x1776, 32); // 7851ce: cmp eax, 0x1776
        if (R.zf) { pc = 0x784f21; continue; } // 7851d3: je 0x784f21
        pc = 0x7851d9; continue;
      case 0x7851d9:
        R.sub((R.eax >>> 0), 0x1770, 32); // 7851d9: cmp eax, 0x1770
        if (!R.zf) { pc = 0x784f21; continue; } // 7851de: jne 0x784f21
        pc = 0x7851e4; continue;
      case 0x7851e4:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7851e4: mov ecx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 7851ea: mov eax, dword ptr [esi + 5]
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffff0, 32)) | 0; // 7851ed: add ecx, -0x10
        R.edi = (R.pop()) | 0; // 7851f0: pop edi
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7851f1: cmp eax, ecx
        R.esi = (R.pop()) | 0; // 7851f3: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 7851f4: setge al
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7851f7: add esp, 0x200
        return R.ret(1); // 7851fd: ret 4
      case 0x785200:
        R.ecx = ((R.esi >>> 0)) | 0; // 785200: mov ecx, esi
        R.call(0x785670, { n: 0, thisEcx: true, calleeClean: false }); // 785202: call 0x785670
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 785207: cmp al, 4
        if (!R.zf) { pc = 0x7853dd; continue; } // 785209: jne 0x7853dd
        pc = 0x78520f; continue;
      case 0x78520f:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 78520f: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xbbb, 32); // 785211: cmp eax, 0xbbb
        if (R.zf) { pc = 0x784f21; continue; } // 785216: je 0x784f21
        pc = 0x78521c; continue;
      case 0x78521c:
        R.sub((R.eax >>> 0), 0xbba, 32); // 78521c: cmp eax, 0xbba
        if (R.zf) { pc = 0x784f21; continue; } // 785221: je 0x784f21
        pc = 0x785227; continue;
      case 0x785227:
        R.sub((R.eax >>> 0), 0xbd0, 32); // 785227: cmp eax, 0xbd0
        if (R.zf) { pc = 0x784f21; continue; } // 78522c: je 0x784f21
        pc = 0x785232; continue;
      case 0x785232:
        R.sub((R.eax >>> 0), 0xbdf, 32); // 785232: cmp eax, 0xbdf
        if (R.zf) { pc = 0x784f21; continue; } // 785237: je 0x784f21
        pc = 0x78523d; continue;
      case 0x78523d:
        R.sub((R.eax >>> 0), 0xbdb, 32); // 78523d: cmp eax, 0xbdb
        if (R.zf) { pc = 0x784f21; continue; } // 785242: je 0x784f21
        pc = 0x785248; continue;
      case 0x785248:
        R.sub((R.eax >>> 0), 0xbdd, 32); // 785248: cmp eax, 0xbdd
        if (R.zf) { pc = 0x784f21; continue; } // 78524d: je 0x784f21
        pc = 0x785253; continue;
      case 0x785253:
        R.sub((R.eax >>> 0), 0xbdc, 32); // 785253: cmp eax, 0xbdc
        if (R.zf) { pc = 0x784f21; continue; } // 785258: je 0x784f21
        pc = 0x78525e; continue;
      case 0x78525e:
        R.sub((R.eax >>> 0), 0xbcf, 32); // 78525e: cmp eax, 0xbcf
        if (R.zf) { pc = 0x784f21; continue; } // 785263: je 0x784f21
        pc = 0x785269; continue;
      case 0x785269:
        R.sub((R.eax >>> 0), 0xbda, 32); // 785269: cmp eax, 0xbda
        if (R.zf) { pc = 0x784f21; continue; } // 78526e: je 0x784f21
        pc = 0x785274; continue;
      case 0x785274:
        R.sub((R.eax >>> 0), 0xbde, 32); // 785274: cmp eax, 0xbde
        if (R.zf) { pc = 0x784f21; continue; } // 785279: je 0x784f21
        pc = 0x78527f; continue;
      case 0x78527f:
        R.sub((R.eax >>> 0), 0xbd9, 32); // 78527f: cmp eax, 0xbd9
        if (R.zf) { pc = 0x784f21; continue; } // 785284: je 0x784f21
        pc = 0x78528a; continue;
      case 0x78528a:
        R.sub((R.eax >>> 0), 0xbce, 32); // 78528a: cmp eax, 0xbce
        if (R.zf) { pc = 0x784f21; continue; } // 78528f: je 0x784f21
        pc = 0x785295; continue;
      case 0x785295:
        R.sub((R.eax >>> 0), 0xbcd, 32); // 785295: cmp eax, 0xbcd
        if (R.zf) { pc = 0x784f21; continue; } // 78529a: je 0x784f21
        pc = 0x7852a0; continue;
      case 0x7852a0:
        R.sub((R.eax >>> 0), 0xbb8, 32); // 7852a0: cmp eax, 0xbb8
        if (!R.zf) { pc = 0x7852b4; continue; } // 7852a5: jne 0x7852b4
        pc = 0x7852a7; continue;
      case 0x7852a7:
        R.edi = (R.pop()) | 0; // 7852a7: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7852a8: mov al, 1
        R.esi = (R.pop()) | 0; // 7852aa: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7852ab: add esp, 0x200
        return R.ret(1); // 7852b1: ret 4
      case 0x7852b4:
        R.sub((R.eax >>> 0), 0xbc7, 32); // 7852b4: cmp eax, 0xbc7
        if (R.zf) { pc = 0x784f21; continue; } // 7852b9: je 0x784f21
        pc = 0x7852bf; continue;
      case 0x7852bf:
        R.sub((R.eax >>> 0), 0xbc8, 32); // 7852bf: cmp eax, 0xbc8
        if (R.zf) { pc = 0x784f21; continue; } // 7852c4: je 0x784f21
        pc = 0x7852ca; continue;
      case 0x7852ca:
        R.sub((R.eax >>> 0), 0xbc9, 32); // 7852ca: cmp eax, 0xbc9
        if (R.zf) { pc = 0x784f21; continue; } // 7852cf: je 0x784f21
        pc = 0x7852d5; continue;
      case 0x7852d5:
        R.sub((R.eax >>> 0), 0xbcb, 32); // 7852d5: cmp eax, 0xbcb
        if (R.zf) { pc = 0x784f21; continue; } // 7852da: je 0x784f21
        pc = 0x7852e0; continue;
      case 0x7852e0:
        R.sub((R.eax >>> 0), 0xbca, 32); // 7852e0: cmp eax, 0xbca
        if (R.zf) { pc = 0x784f21; continue; } // 7852e5: je 0x784f21
        pc = 0x7852eb; continue;
      case 0x7852eb:
        R.sub((R.eax >>> 0), 0xbc6, 32); // 7852eb: cmp eax, 0xbc6
        if (R.zf) { pc = 0x784f21; continue; } // 7852f0: je 0x784f21
        pc = 0x7852f6; continue;
      case 0x7852f6:
        R.sub((R.eax >>> 0), 0xbc5, 32); // 7852f6: cmp eax, 0xbc5
        if (R.zf) { pc = 0x784f21; continue; } // 7852fb: je 0x784f21
        pc = 0x785301; continue;
      case 0x785301:
        R.sub((R.eax >>> 0), 0xbb9, 32); // 785301: cmp eax, 0xbb9
        if (!R.zf) { pc = 0x785315; continue; } // 785306: jne 0x785315
        pc = 0x785308; continue;
      case 0x785308:
        R.edi = (R.pop()) | 0; // 785308: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 785309: mov al, 1
        R.esi = (R.pop()) | 0; // 78530b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 78530c: add esp, 0x200
        return R.ret(1); // 785312: ret 4
      case 0x785315:
        R.sub((R.eax >>> 0), 0xbbc, 32); // 785315: cmp eax, 0xbbc
        if (R.zf) { pc = 0x784f21; continue; } // 78531a: je 0x784f21
        pc = 0x785320; continue;
      case 0x785320:
        R.sub((R.eax >>> 0), 0xbbe, 32); // 785320: cmp eax, 0xbbe
        if (R.zf) { pc = 0x784f21; continue; } // 785325: je 0x784f21
        pc = 0x78532b; continue;
      case 0x78532b:
        R.sub((R.eax >>> 0), 0xbbd, 32); // 78532b: cmp eax, 0xbbd
        if (R.zf) { pc = 0x784f21; continue; } // 785330: je 0x784f21
        pc = 0x785336; continue;
      case 0x785336:
        R.sub((R.eax >>> 0), 0xbe6, 32); // 785336: cmp eax, 0xbe6
        if (R.zf) { pc = 0x784f21; continue; } // 78533b: je 0x784f21
        pc = 0x785341; continue;
      case 0x785341:
        R.sub((R.eax >>> 0), 0xbea, 32); // 785341: cmp eax, 0xbea
        if (R.zf) { pc = 0x784f21; continue; } // 785346: je 0x784f21
        pc = 0x78534c; continue;
      case 0x78534c:
        R.sub((R.eax >>> 0), 0xbe8, 32); // 78534c: cmp eax, 0xbe8
        if (R.zf) { pc = 0x784f21; continue; } // 785351: je 0x784f21
        pc = 0x785357; continue;
      case 0x785357:
        R.sub((R.eax >>> 0), 0xbbf, 32); // 785357: cmp eax, 0xbbf
        if (R.zf) { pc = 0x784f21; continue; } // 78535c: je 0x784f21
        pc = 0x785362; continue;
      case 0x785362:
        R.sub((R.eax >>> 0), 0xbe1, 32); // 785362: cmp eax, 0xbe1
        if (R.zf) { pc = 0x784f21; continue; } // 785367: je 0x784f21
        pc = 0x78536d; continue;
      case 0x78536d:
        R.sub((R.eax >>> 0), 0xbe2, 32); // 78536d: cmp eax, 0xbe2
        if (R.zf) { pc = 0x784f21; continue; } // 785372: je 0x784f21
        pc = 0x785378; continue;
      case 0x785378:
        R.sub((R.eax >>> 0), 0xbe4, 32); // 785378: cmp eax, 0xbe4
        if (R.zf) { pc = 0x784f21; continue; } // 78537d: je 0x784f21
        pc = 0x785383; continue;
      case 0x785383:
        R.sub((R.eax >>> 0), 0xbe5, 32); // 785383: cmp eax, 0xbe5
        if (R.zf) { pc = 0x784f21; continue; } // 785388: je 0x784f21
        pc = 0x78538e; continue;
      case 0x78538e:
        R.sub((R.eax >>> 0), 0xbe3, 32); // 78538e: cmp eax, 0xbe3
        if (R.zf) { pc = 0x784f21; continue; } // 785393: je 0x784f21
        pc = 0x785399; continue;
      case 0x785399:
        R.sub((R.eax >>> 0), 0xbc0, 32); // 785399: cmp eax, 0xbc0
        if (R.zf) { pc = 0x784f21; continue; } // 78539e: je 0x784f21
        pc = 0x7853a4; continue;
      case 0x7853a4:
        R.sub((R.eax >>> 0), 0xbc1, 32); // 7853a4: cmp eax, 0xbc1
        if (R.zf) { pc = 0x784f21; continue; } // 7853a9: je 0x784f21
        pc = 0x7853af; continue;
      case 0x7853af:
        R.sub((R.eax >>> 0), 0xbc2, 32); // 7853af: cmp eax, 0xbc2
        if (R.zf) { pc = 0x784f21; continue; } // 7853b4: je 0x784f21
        pc = 0x7853ba; continue;
      case 0x7853ba:
        R.sub((R.eax >>> 0), 0xbc3, 32); // 7853ba: cmp eax, 0xbc3
        if (R.zf) { pc = 0x784f21; continue; } // 7853bf: je 0x784f21
        pc = 0x7853c5; continue;
      case 0x7853c5:
        R.sub((R.eax >>> 0), 0xbc4, 32); // 7853c5: cmp eax, 0xbc4
        if (!R.zf) { pc = 0x784f21; continue; } // 7853ca: jne 0x784f21
        pc = 0x7853d0; continue;
      case 0x7853d0:
        R.edi = (R.pop()) | 0; // 7853d0: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7853d1: mov al, 1
        R.esi = (R.pop()) | 0; // 7853d3: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7853d4: add esp, 0x200
        return R.ret(1); // 7853da: ret 4
      case 0x7853dd:
        R.ecx = ((R.esi >>> 0)) | 0; // 7853dd: mov ecx, esi
        R.call(0x785670, { n: 0, thisEcx: true, calleeClean: false }); // 7853df: call 0x785670
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 7853e4: cmp al, 5
        if (!R.zf) { pc = 0x785630; continue; } // 7853e6: jne 0x785630
        pc = 0x7853ec; continue;
      case 0x7853ec:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7853ec: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xfbc, 32); // 7853ee: cmp eax, 0xfbc
        if (R.zf) { pc = 0x784f21; continue; } // 7853f3: je 0x784f21
        pc = 0x7853f9; continue;
      case 0x7853f9:
        R.sub((R.eax >>> 0), 0xfbd, 32); // 7853f9: cmp eax, 0xfbd
        if (R.zf) { pc = 0x784f21; continue; } // 7853fe: je 0x784f21
        pc = 0x785404; continue;
      case 0x785404:
        R.sub((R.eax >>> 0), 0xfbe, 32); // 785404: cmp eax, 0xfbe
        if (R.zf) { pc = 0x784f21; continue; } // 785409: je 0x784f21
        pc = 0x78540f; continue;
      case 0x78540f:
        R.sub((R.eax >>> 0), 0xfa0, 32); // 78540f: cmp eax, 0xfa0
        if (!R.zf) { pc = 0x785423; continue; } // 785414: jne 0x785423
        pc = 0x785416; continue;
      case 0x785416:
        R.edi = (R.pop()) | 0; // 785416: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 785417: mov al, 1
        R.esi = (R.pop()) | 0; // 785419: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 78541a: add esp, 0x200
        return R.ret(1); // 785420: ret 4
      case 0x785423:
        R.sub((R.eax >>> 0), 0xfa1, 32); // 785423: cmp eax, 0xfa1
        if (!R.zf) { pc = 0x785454; continue; } // 785428: jne 0x785454
        pc = 0x78542a; continue;
      case 0x78542a:
        R.eax = (R.m.u32(((R.esi + 0x19) | 0) >>> 0)) | 0; // 78542a: mov eax, dword ptr [esi + 0x19]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 78542d: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 785433: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 785435: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 785438: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 78543b: add edx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx * 4 + 0xcf) | 0) >>> 0)) | 0; // 78543d: mov eax, dword ptr [ecx + edx*4 + 0xcf]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 785444: cmp eax, edi
        R.edi = (R.pop()) | 0; // 785446: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 785447: sete al
        R.esi = (R.pop()) | 0; // 78544a: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 78544b: add esp, 0x200
        return R.ret(1); // 785451: ret 4
      case 0x785454:
        R.sub((R.eax >>> 0), 0xfa2, 32); // 785454: cmp eax, 0xfa2
        if (R.zf) { pc = 0x784f21; continue; } // 785459: je 0x784f21
        pc = 0x78545f; continue;
      case 0x78545f:
        R.sub((R.eax >>> 0), 0xfa3, 32); // 78545f: cmp eax, 0xfa3
        if (R.zf) { pc = 0x784f21; continue; } // 785464: je 0x784f21
        pc = 0x78546a; continue;
      case 0x78546a:
        R.sub((R.eax >>> 0), 0xfac, 32); // 78546a: cmp eax, 0xfac
        if (R.zf) { pc = 0x784f21; continue; } // 78546f: je 0x784f21
        pc = 0x785475; continue;
      case 0x785475:
        R.sub((R.eax >>> 0), 0xfa4, 32); // 785475: cmp eax, 0xfa4
        if (!R.zf) { pc = 0x785489; continue; } // 78547a: jne 0x785489
        pc = 0x78547c; continue;
      case 0x78547c:
        R.edi = (R.pop()) | 0; // 78547c: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 78547d: mov al, 1
        R.esi = (R.pop()) | 0; // 78547f: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 785480: add esp, 0x200
        return R.ret(1); // 785486: ret 4
      case 0x785489:
        R.sub((R.eax >>> 0), 0xfa5, 32); // 785489: cmp eax, 0xfa5
        if (R.zf) { pc = 0x784f21; continue; } // 78548e: je 0x784f21
        pc = 0x785494; continue;
      case 0x785494:
        R.sub((R.eax >>> 0), 0xfa7, 32); // 785494: cmp eax, 0xfa7
        if (R.zf) { pc = 0x784f21; continue; } // 785499: je 0x784f21
        pc = 0x78549f; continue;
      case 0x78549f:
        R.sub((R.eax >>> 0), 0xfa6, 32); // 78549f: cmp eax, 0xfa6
        if (R.zf) { pc = 0x784f21; continue; } // 7854a4: je 0x784f21
        pc = 0x7854aa; continue;
      case 0x7854aa:
        R.sub((R.eax >>> 0), 0xfa8, 32); // 7854aa: cmp eax, 0xfa8
        if (R.zf) { pc = 0x784f21; continue; } // 7854af: je 0x784f21
        pc = 0x7854b5; continue;
      case 0x7854b5:
        R.sub((R.eax >>> 0), 0xfa9, 32); // 7854b5: cmp eax, 0xfa9
        if (R.zf) { pc = 0x784f21; continue; } // 7854ba: je 0x784f21
        pc = 0x7854c0; continue;
      case 0x7854c0:
        R.sub((R.eax >>> 0), 0xfab, 32); // 7854c0: cmp eax, 0xfab
        if (R.zf) { pc = 0x784f21; continue; } // 7854c5: je 0x784f21
        pc = 0x7854cb; continue;
      case 0x7854cb:
        R.sub((R.eax >>> 0), 0xfad, 32); // 7854cb: cmp eax, 0xfad
        if (!R.zf) { pc = 0x7854df; continue; } // 7854d0: jne 0x7854df
        pc = 0x7854d2; continue;
      case 0x7854d2:
        R.edi = (R.pop()) | 0; // 7854d2: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7854d3: mov al, 1
        R.esi = (R.pop()) | 0; // 7854d5: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7854d6: add esp, 0x200
        return R.ret(1); // 7854dc: ret 4
      case 0x7854df:
        R.sub((R.eax >>> 0), 0xfae, 32); // 7854df: cmp eax, 0xfae
        if (!R.zf) { pc = 0x7854f3; continue; } // 7854e4: jne 0x7854f3
        pc = 0x7854e6; continue;
      case 0x7854e6:
        R.edi = (R.pop()) | 0; // 7854e6: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7854e7: mov al, 1
        R.esi = (R.pop()) | 0; // 7854e9: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7854ea: add esp, 0x200
        return R.ret(1); // 7854f0: ret 4
      case 0x7854f3:
        R.sub((R.eax >>> 0), 0xfaf, 32); // 7854f3: cmp eax, 0xfaf
        if (!R.zf) { pc = 0x785507; continue; } // 7854f8: jne 0x785507
        pc = 0x7854fa; continue;
      case 0x7854fa:
        R.edi = (R.pop()) | 0; // 7854fa: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7854fb: mov al, 1
        R.esi = (R.pop()) | 0; // 7854fd: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7854fe: add esp, 0x200
        return R.ret(1); // 785504: ret 4
      case 0x785507:
        R.sub((R.eax >>> 0), 0xfb0, 32); // 785507: cmp eax, 0xfb0
        if (!R.zf) { pc = 0x78551b; continue; } // 78550c: jne 0x78551b
        pc = 0x78550e; continue;
      case 0x78550e:
        R.edi = (R.pop()) | 0; // 78550e: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 78550f: mov al, 1
        R.esi = (R.pop()) | 0; // 785511: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 785512: add esp, 0x200
        return R.ret(1); // 785518: ret 4
      case 0x78551b:
        R.sub((R.eax >>> 0), 0xfb1, 32); // 78551b: cmp eax, 0xfb1
        if (R.zf) { pc = 0x784f21; continue; } // 785520: je 0x784f21
        pc = 0x785526; continue;
      case 0x785526:
        R.sub((R.eax >>> 0), 0xfb2, 32); // 785526: cmp eax, 0xfb2
        if (!R.zf) { pc = 0x78553a; continue; } // 78552b: jne 0x78553a
        pc = 0x78552d; continue;
      case 0x78552d:
        R.edi = (R.pop()) | 0; // 78552d: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 78552e: mov al, 1
        R.esi = (R.pop()) | 0; // 785530: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 785531: add esp, 0x200
        return R.ret(1); // 785537: ret 4
      case 0x78553a:
        R.sub((R.eax >>> 0), 0xfb3, 32); // 78553a: cmp eax, 0xfb3
        if (R.zf) { pc = 0x784f21; continue; } // 78553f: je 0x784f21
        pc = 0x785545; continue;
      case 0x785545:
        R.sub((R.eax >>> 0), 0xfb4, 32); // 785545: cmp eax, 0xfb4
        if (!R.zf) { pc = 0x785559; continue; } // 78554a: jne 0x785559
        pc = 0x78554c; continue;
      case 0x78554c:
        R.edi = (R.pop()) | 0; // 78554c: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 78554d: mov al, 1
        R.esi = (R.pop()) | 0; // 78554f: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 785550: add esp, 0x200
        return R.ret(1); // 785556: ret 4
      case 0x785559:
        R.sub((R.eax >>> 0), 0xfb5, 32); // 785559: cmp eax, 0xfb5
        if (R.zf) { pc = 0x784f21; continue; } // 78555e: je 0x784f21
        pc = 0x785564; continue;
      case 0x785564:
        R.sub((R.eax >>> 0), 0xfb6, 32); // 785564: cmp eax, 0xfb6
        if (!R.zf) { pc = 0x7855b2; continue; } // 785569: jne 0x7855b2
        pc = 0x78556b; continue;
      case 0x78556b:
        R.eax = (R.m.u32(((R.esi + 0x15) | 0) >>> 0)) | 0; // 78556b: mov eax, dword ptr [esi + 0x15]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 78556e: mov ecx, dword ptr [0xae23b4]
        R.push((R.ebx >>> 0)); // 785574: push ebx
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 785575: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 785578: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 78557b: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 78557d: add eax, ecx
        R.ebx = (R.m.u32(((R.eax + R.edx * 4 + 0xcf) | 0) >>> 0)) | 0; // 78557f: mov ebx, dword ptr [eax + edx*4 + 0xcf]
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 785586: cmp ebx, edi
        R.ebx = (R.pop()) | 0; // 785588: pop ebx
        if (R.zf) { pc = 0x7855a5; continue; } // 785589: je 0x7855a5
        pc = 0x78558b; continue;
      case 0x78558b:
        R.eax = (R.m.u32(((R.esi + 0x19) | 0) >>> 0)) | 0; // 78558b: mov eax, dword ptr [esi + 0x19]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 78558e: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 785590: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 785593: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 785596: add edx, eax
        R.sub(R.m.u32(((R.ecx + R.edx * 4 + 0xcf) | 0) >>> 0), (R.edi >>> 0), 32); // 785598: cmp dword ptr [ecx + edx*4 + 0xcf], edi
        if (!R.zf) { pc = 0x784f21; continue; } // 78559f: jne 0x784f21
        pc = 0x7855a5; continue;
      case 0x7855a5:
        R.edi = (R.pop()) | 0; // 7855a5: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7855a6: mov al, 1
        R.esi = (R.pop()) | 0; // 7855a8: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7855a9: add esp, 0x200
        return R.ret(1); // 7855af: ret 4
      case 0x7855b2:
        R.sub((R.eax >>> 0), 0xfb7, 32); // 7855b2: cmp eax, 0xfb7
        if (!R.zf) { pc = 0x7855c6; continue; } // 7855b7: jne 0x7855c6
        pc = 0x7855b9; continue;
      case 0x7855b9:
        R.edi = (R.pop()) | 0; // 7855b9: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7855ba: mov al, 1
        R.esi = (R.pop()) | 0; // 7855bc: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7855bd: add esp, 0x200
        return R.ret(1); // 7855c3: ret 4
      case 0x7855c6:
        R.sub((R.eax >>> 0), 0xfb8, 32); // 7855c6: cmp eax, 0xfb8
        if (!R.zf) { pc = 0x7855da; continue; } // 7855cb: jne 0x7855da
        pc = 0x7855cd; continue;
      case 0x7855cd:
        R.edi = (R.pop()) | 0; // 7855cd: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7855ce: mov al, 1
        R.esi = (R.pop()) | 0; // 7855d0: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7855d1: add esp, 0x200
        return R.ret(1); // 7855d7: ret 4
      case 0x7855da:
        R.sub((R.eax >>> 0), 0xfb9, 32); // 7855da: cmp eax, 0xfb9
        if (R.zf) { pc = 0x784f21; continue; } // 7855df: je 0x784f21
        pc = 0x7855e5; continue;
      case 0x7855e5:
        R.sub((R.eax >>> 0), 0xfba, 32); // 7855e5: cmp eax, 0xfba
        if (R.zf) { pc = 0x784f21; continue; } // 7855ea: je 0x784f21
        pc = 0x7855f0; continue;
      case 0x7855f0:
        R.sub((R.eax >>> 0), 0xfbb, 32); // 7855f0: cmp eax, 0xfbb
        if (!R.zf) { pc = 0x785604; continue; } // 7855f5: jne 0x785604
        pc = 0x7855f7; continue;
      case 0x7855f7:
        R.edi = (R.pop()) | 0; // 7855f7: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7855f8: mov al, 1
        R.esi = (R.pop()) | 0; // 7855fa: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7855fb: add esp, 0x200
        return R.ret(1); // 785601: ret 4
      case 0x785604:
        R.sub((R.eax >>> 0), 0xfbf, 32); // 785604: cmp eax, 0xfbf
        if (!R.zf) { pc = 0x785618; continue; } // 785609: jne 0x785618
        pc = 0x78560b; continue;
      case 0x78560b:
        R.edi = (R.pop()) | 0; // 78560b: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 78560c: mov al, 1
        R.esi = (R.pop()) | 0; // 78560e: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 78560f: add esp, 0x200
        return R.ret(1); // 785615: ret 4
      case 0x785618:
        R.sub((R.eax >>> 0), 0xfc0, 32); // 785618: cmp eax, 0xfc0
        if (!R.zf) { pc = 0x784f21; continue; } // 78561d: jne 0x784f21
        pc = 0x785623; continue;
      case 0x785623:
        R.edi = (R.pop()) | 0; // 785623: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 785624: mov al, 1
        R.esi = (R.pop()) | 0; // 785626: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 785627: add esp, 0x200
        return R.ret(1); // 78562d: ret 4
      case 0x785630:
        R.ecx = ((R.esi >>> 0)) | 0; // 785630: mov ecx, esi
        R.call(0x785670, { n: 0, thisEcx: true, calleeClean: false }); // 785632: call 0x785670
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 785637: cmp al, 1
        if (!R.zf) { pc = 0x784f21; continue; } // 785639: jne 0x784f21
        pc = 0x78563f; continue;
      case 0x78563f:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 78563f: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0x138d, 32); // 785641: cmp eax, 0x138d
        if (R.zf) { pc = 0x784f21; continue; } // 785646: je 0x784f21
        pc = 0x78564c; continue;
      case 0x78564c:
        R.sub((R.eax >>> 0), 0x138c, 32); // 78564c: cmp eax, 0x138c
        if (R.zf) { pc = 0x784f21; continue; } // 785651: je 0x784f21
        pc = 0x785657; continue;
      case 0x785657:
        R.sub((R.eax >>> 0), 0x1388, 32); // 785657: cmp eax, 0x1388
        if (!R.zf) { pc = 0x784f21; continue; } // 78565c: jne 0x784f21
        pc = 0x785662; continue;
      case 0x785662:
        R.edi = (R.pop()) | 0; // 785662: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 785663: mov al, 1
        R.esi = (R.pop()) | 0; // 785665: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 785666: add esp, 0x200
        return R.ret(1); // 78566c: ret 4
      default: throw new Error(`f_784eb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
