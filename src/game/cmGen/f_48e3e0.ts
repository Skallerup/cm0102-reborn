// 0x48e3e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_48e3e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x48e3e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x48e3e0:
        R.eax = (0) | 0; // 48e3e0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 48e3e6: push -1
        R.push(0x95606b); // 48e3e8: push 0x95606b
        R.push((R.eax >>> 0)); // 48e3ed: push eax
        /* fs */ // 48e3ee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 48e3f5: sub esp, 0xe0
        R.push((R.ebx >>> 0)); // 48e3fb: push ebx
        R.push((R.esi >>> 0)); // 48e3fc: push esi
        R.push((R.edi >>> 0)); // 48e3fd: push edi
        R.edi = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 48e3fe: mov edi, dword ptr [esp + 0xfc]
        R.ebx = ((R.ecx >>> 0)) | 0; // 48e405: mov ebx, ecx
        R.push((R.edi >>> 0)); // 48e407: push edi
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 48e408: mov ecx, dword ptr [0xb7431c]
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 48e40e: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48e413: test eax, eax
        if (R.zf) { pc = 0x48e574; continue; } // 48e415: je 0x48e574
        pc = 0x48e41b; continue;
      case 0x48e41b:
        R.eax = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 48e41b: movsx eax, word ptr [edi + 0x80]
        R.ecx = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 48e422: mov ecx, dword ptr [esp + 0x104]
        R.esi = (R.m.u32(((R.esp + 0x100) | 0) >>> 0)) | 0; // 48e429: mov esi, dword ptr [esp + 0x100]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 48e430: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 48e433: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 48e436: shl eax, 1
        R.edx = R.eax < 0 ? -1 : 0; // 48e438: cdq 
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 48e439: cmp ecx, edx
        if (R.cL) { pc = 0x48e574; continue; } // 48e43b: jl 0x48e574
        pc = 0x48e441; continue;
      case 0x48e441:
        if (!R.cLE) { pc = 0x48e44b; continue; } // 48e441: jg 0x48e44b
        pc = 0x48e443; continue;
      case 0x48e443:
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 48e443: cmp esi, eax
        if (R.cf) { pc = 0x48e574; continue; } // 48e445: jb 0x48e574
        pc = 0x48e44b; continue;
      case 0x48e44b:
        R.push(0x0); // 48e44b: push 0
        R.push(0x1a); // 48e44d: push 0x1a
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 48e44f: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 48e453: call 0x77bbe0
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 48e458: mov edx, dword ptr [ebx + 4]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 48e45b: lea ecx, [esp + 0xc]
        R.m.w32(((R.esp + 0xf4) | 0) >>> 0, 0x0); // 48e45f: mov dword ptr [esp + 0xf4], 0
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 48e46a: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 48e46c: push eax
        R.push(0x0); // 48e46d: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 48e46f: call 0x785790
        R.push((R.esi >>> 0)); // 48e474: push esi
        R.push(0x1); // 48e475: push 1
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 48e477: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 48e47b: call 0x785790
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 48e480: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 48e482: push ecx
        R.push(0x2); // 48e483: push 2
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 48e485: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 48e489: call 0x785790
        R.edx = (((R.m.u8(((R.esp + 0x108) | 0) >>> 0)) << 24 >> 24)) | 0; // 48e48e: movsx edx, byte ptr [esp + 0x108]
        R.push((R.edx >>> 0)); // 48e496: push edx
        R.push(0x3); // 48e497: push 3
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 48e499: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 48e49d: call 0x785790
        R.eax = (((R.m.u16(((R.esp + 0x10c) | 0) >>> 0)) << 16 >> 16)) | 0; // 48e4a2: movsx eax, word ptr [esp + 0x10c]
        R.push((R.eax >>> 0)); // 48e4aa: push eax
        R.push(0x4); // 48e4ab: push 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 48e4ad: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 48e4b1: call 0x785790
        R.ecx = (((R.m.u8(((R.esp + 0x114) | 0) >>> 0)) << 24 >> 24)) | 0; // 48e4b6: movsx ecx, byte ptr [esp + 0x114]
        R.push((R.ecx >>> 0)); // 48e4be: push ecx
        R.push(0x7); // 48e4bf: push 7
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 48e4c1: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 48e4c5: call 0x785790
        R.esi = (R.m.u32(((R.esp + 0x110) | 0) >>> 0)) | 0; // 48e4ca: mov esi, dword ptr [esp + 0x110]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 48e4d1: test esi, esi
        if (R.zf) { pc = 0x48e549; continue; } // 48e4d3: je 0x48e549
        pc = 0x48e4d5; continue;
      case 0x48e4d5:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 48e4d5: mov eax, dword ptr [esi + 0x1c]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 48e4d8: cmp edi, eax
        if (!R.zf) { pc = 0x48e514; continue; } // 48e4da: jne 0x48e514
        pc = 0x48e4dc; continue;
      case 0x48e4dc:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 48e4dc: mov edx, dword ptr [esi + 0x20]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 48e4df: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 48e4e3: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 48e4e5: push eax
        R.push(0x5); // 48e4e6: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 48e4e8: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48e4ed: mov al, byte ptr [esi + 0x3d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 48e4f0: test al, al
        if (R.zf) { pc = 0x48e4f8; continue; } // 48e4f2: je 0x48e4f8
        pc = 0x48e4f4; continue;
      case 0x48e4f4:
        R.push(0x1); // 48e4f4: push 1
        pc = 0x48e558; continue; // 48e4f6: jmp 0x48e558
      case 0x48e4f8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48e4f8: mov cl, byte ptr [esi + 0x4b]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48e4fb: mov al, byte ptr [esi + 0x4c]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 48e4fe: cmp cl, al
        if (R.cLE) { pc = 0x48e506; continue; } // 48e500: jle 0x48e506
        pc = 0x48e502; continue;
      case 0x48e502:
        R.push(0x1); // 48e502: push 1
        pc = 0x48e558; continue; // 48e504: jmp 0x48e558
      case 0x48e506:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48e506: mov dl, byte ptr [esi + 0x43]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48e509: mov al, byte ptr [esi + 0x44]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 48e50c: cmp dl, al
        if (R.cLE) { pc = 0x48e556; continue; } // 48e50e: jle 0x48e556
        pc = 0x48e510; continue;
      case 0x48e510:
        R.push(0x1); // 48e510: push 1
        pc = 0x48e558; continue; // 48e512: jmp 0x48e558
      case 0x48e514:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 48e514: mov eax, dword ptr [eax]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 48e516: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 48e51a: push eax
        R.push(0x5); // 48e51b: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 48e51d: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48e522: mov al, byte ptr [esi + 0x3e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 48e525: test al, al
        if (R.zf) { pc = 0x48e52d; continue; } // 48e527: je 0x48e52d
        pc = 0x48e529; continue;
      case 0x48e529:
        R.push(0x1); // 48e529: push 1
        pc = 0x48e558; continue; // 48e52b: jmp 0x48e558
      case 0x48e52d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48e52d: mov cl, byte ptr [esi + 0x4b]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48e530: mov al, byte ptr [esi + 0x4c]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 48e533: cmp cl, al
        if (!R.cL) { pc = 0x48e53b; continue; } // 48e535: jge 0x48e53b
        pc = 0x48e537; continue;
      case 0x48e537:
        R.push(0x1); // 48e537: push 1
        pc = 0x48e558; continue; // 48e539: jmp 0x48e558
      case 0x48e53b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48e53b: mov dl, byte ptr [esi + 0x43]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48e53e: mov al, byte ptr [esi + 0x44]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 48e541: cmp dl, al
        if (!R.cL) { pc = 0x48e556; continue; } // 48e543: jge 0x48e556
        pc = 0x48e545; continue;
      case 0x48e545:
        R.push(0x1); // 48e545: push 1
        pc = 0x48e558; continue; // 48e547: jmp 0x48e558
      case 0x48e549:
        R.push(0xffffffff); // 48e549: push -1
        R.push(0x5); // 48e54b: push 5
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 48e54d: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 48e551: call 0x785790
        pc = 0x48e556; continue;
      case 0x48e556:
        R.push(0x0); // 48e556: push 0
        pc = 0x48e558; continue;
      case 0x48e558:
        R.push(0x6); // 48e558: push 6
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 48e55a: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 48e55e: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 48e563: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 48e569: lea eax, [esp + 0xc]
        R.push((R.edi >>> 0)); // 48e56d: push edi
        R.push((R.eax >>> 0)); // 48e56e: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 48e56f: call 0x7861e0
        pc = 0x48e574; continue;
      case 0x48e574:
        R.ecx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 48e574: mov ecx, dword ptr [esp + 0xec]
        R.edi = (R.pop()) | 0; // 48e57b: pop edi
        R.esi = (R.pop()) | 0; // 48e57c: pop esi
        R.ebx = (R.pop()) | 0; // 48e57d: pop ebx
        /* fs */ // 48e57e: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 48e585: add esp, 0xec
        return R.ret(7); // 48e58b: ret 0x1c
      default: throw new Error(`f_48e3e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
