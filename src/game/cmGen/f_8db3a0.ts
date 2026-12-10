// 0x8db3a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8db3a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8db3a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8db3a0:
        R.push(0xffffffff); // 8db3a0: push -1
        R.push(0x9644db); // 8db3a2: push 0x9644db
        R.eax = (0) | 0; // 8db3a7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8db3ad: push eax
        /* fs */ // 8db3ae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 8db3b5: sub esp, 0xe0
        R.push((R.ebx >>> 0)); // 8db3bb: push ebx
        R.push((R.esi >>> 0)); // 8db3bc: push esi
        R.push((R.edi >>> 0)); // 8db3bd: push edi
        R.edi = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 8db3be: mov edi, dword ptr [esp + 0xfc]
        R.push(0x0); // 8db3c5: push 0
        R.push(0xfa7); // 8db3c7: push 0xfa7
        R.eax = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 8db3cc: mov eax, dword ptr [edi + 9]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8db3cf: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8db3d2: lea eax, [eax + ecx*2]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8db3d5: lea ecx, [esp + 0x14]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8db3d9: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8db3dc: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 8db3e1: lea esi, [eax + edx*2]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8db3e4: call 0x77bbe0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8db3e9: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0xf4) | 0) >>> 0, 0x0); // 8db3eb: mov dword ptr [esp + 0xf4], 0
        R.push((R.ecx >>> 0)); // 8db3f6: push ecx
        R.push(0x0); // 8db3f7: push 0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8db3f9: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8db3fd: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8db402: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8db405: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8db409: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8db40c: push eax
        R.push(0x1); // 8db40d: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8db40f: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8db414: mov ecx, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8db417: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8db41a: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 8db41e: push edx
        R.push(0x2); // 8db41f: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8db421: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8db426: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8db429: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8db42c: push ecx
        R.push(0x3); // 8db42d: push 3
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8db42f: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8db433: call 0x785790
        R.edx = (((R.m.u8(((R.edi) | 0) >>> 0)) << 24 >> 24)) | 0; // 8db438: movsx edx, byte ptr [edi]
        R.push((R.edx >>> 0)); // 8db43b: push edx
        R.push(0x4); // 8db43c: push 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8db43e: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8db442: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x5) | 0) >>> 0)) | 0; // 8db447: mov eax, dword ptr [edi + 5]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8db44a: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 8db44e: push eax
        R.push(0x5); // 8db44f: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8db451: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x1) | 0) >>> 0)) | 0; // 8db456: mov ecx, dword ptr [edi + 1]
        R.push((R.ecx >>> 0)); // 8db459: push ecx
        R.push(0x6); // 8db45a: push 6
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8db45c: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8db460: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x100) | 0) >>> 0)) | 0; // 8db465: mov edx, dword ptr [esp + 0x100]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8db46c: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 8db470: push edx
        R.push(0x7); // 8db471: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8db473: call 0x785790
        R.ebx = (R.m.u32(((R.esp + 0x108) | 0) >>> 0)) | 0; // 8db478: mov ebx, dword ptr [esp + 0x108]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8db47f: lea ecx, [esp + 0xc]
        R.push((R.ebx >>> 0)); // 8db483: push ebx
        R.push(0x8); // 8db484: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8db486: call 0x785790
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8db48b: test ebx, ebx
        if (R.zf) { pc = 0x8db49c; continue; } // 8db48d: je 0x8db49c
        pc = 0x8db48f; continue;
      case 0x8db48f:
        R.eax = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 8db48f: mov eax, dword ptr [esp + 0x104]
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 8db496: mov ecx, dword ptr [eax + 8]
        R.push((R.ecx >>> 0)); // 8db499: push ecx
        pc = 0x8db505; continue; // 8db49a: jmp 0x8db505
      case 0x8db49c:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8db49c: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8db4a2: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8db4a3: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8db4a8: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8db4aa: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8db55d; continue; } // 8db4af: je 0x8db55d
        pc = 0x8db4b5; continue;
      case 0x8db4b5:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8db4b5: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8db4b8: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8db4be: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8db4c0: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8db4c3: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8db4c6: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8db4c8: lea eax, [ecx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8db4cb: test eax, eax
        if (R.zf) { pc = 0x8db55d; continue; } // 8db4cd: je 0x8db55d
        pc = 0x8db4d3; continue;
      case 0x8db4d3:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8db4d3: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8db4d9: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8db4da: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8db4df: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8db4e1: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8db500; continue; } // 8db4e6: je 0x8db500
        pc = 0x8db4e8; continue;
      case 0x8db4e8:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8db4e8: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8db4eb: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8db4f1: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8db4f4: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8db4f7: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8db4f9: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8db4fb: lea eax, [ecx + edx*4]
        pc = 0x8db502; continue; // 8db4fe: jmp 0x8db502
      case 0x8db500:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8db500: xor eax, eax
        pc = 0x8db502; continue;
      case 0x8db502:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8db502: mov edx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 8db504: push edx
        pc = 0x8db505; continue;
      case 0x8db505:
        R.push(0x9); // 8db505: push 9
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8db507: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8db50b: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x5) | 0) >>> 0)) | 0; // 8db510: mov eax, dword ptr [edi + 5]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8db513: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8db519: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8db51b: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8db51e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8db521: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8db523: lea eax, [edx + ecx*4]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8db526: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 8db52a: push eax
        R.push((R.ecx >>> 0)); // 8db52b: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8db52c: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8db532: call 0x7861e0
        R.edi = (R.m.u32(((R.edi + 0x1) | 0) >>> 0)) | 0; // 8db537: mov edi, dword ptr [edi + 1]
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8db53a: mov eax, dword ptr [0xae23b4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 8db53f: add eax, edi
        R.edx = (((R.edi + R.edi * 8) | 0)) | 0; // 8db541: lea edx, [edi + edi*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8db544: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 8db547: add edx, edi
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 8db549: lea ecx, [eax + edx*4]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 8db54c: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 8db550: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8db551: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 8db557: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8db558: call 0x7861e0
        pc = 0x8db55d; continue;
      case 0x8db55d:
        R.ecx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 8db55d: mov ecx, dword ptr [esp + 0xec]
        R.edi = (R.pop()) | 0; // 8db564: pop edi
        R.esi = (R.pop()) | 0; // 8db565: pop esi
        R.ebx = (R.pop()) | 0; // 8db566: pop ebx
        /* fs */ // 8db567: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 8db56e: add esp, 0xec
        return R.ret(4); // 8db574: ret 0x10
      default: throw new Error(`f_8db3a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
