// 0x4d9460 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4d9460(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4d9460;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4d9460:
        R.eax = (0) | 0; // 4d9460: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 4d9466: push -1
        R.push(0x956f6b); // 4d9468: push 0x956f6b
        R.push((R.eax >>> 0)); // 4d946d: push eax
        /* fs */ // 4d946e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2e0, 32)) | 0; // 4d9475: sub esp, 0x2e0
        R.push((R.edi >>> 0)); // 4d947b: push edi
        R.edi = (R.m.u32(((R.esp + 0x2f4) | 0) >>> 0)) | 0; // 4d947c: mov edi, dword ptr [esp + 0x2f4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4d9483: test edi, edi
        if (!R.zf) { pc = 0x4d94ee; continue; } // 4d9485: jne 0x4d94ee
        pc = 0x4d9487; continue;
      case 0x4d9487:
        R.eax = (((R.esp + 0xe4) | 0)) | 0; // 4d9487: lea eax, [esp + 0xe4]
        R.ecx = (((R.esp + 0x1e4) | 0)) | 0; // 4d948e: lea ecx, [esp + 0x1e4]
        R.push((R.eax >>> 0)); // 4d9495: push eax
        R.push((R.ecx >>> 0)); // 4d9496: push ecx
        R.push((R.edi >>> 0)); // 4d9497: push edi
        R.push((R.edi >>> 0)); // 4d9498: push edi
        R.push(0x9a8190); // 4d9499: push 0x9a8190
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4d949e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4d94a3: add esp, 0x14
        R.edx = (((R.esp + 0xe4) | 0)) | 0; // 4d94a6: lea edx, [esp + 0xe4]
        R.eax = (((R.esp + 0x1e4) | 0)) | 0; // 4d94ad: lea eax, [esp + 0x1e4]
        R.push(0x2ba6); // 4d94b4: push 0x2ba6
        R.push((R.edx >>> 0)); // 4d94b9: push edx
        R.push((R.eax >>> 0)); // 4d94ba: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4d94bb: call 0x90d130
        R.push((R.eax >>> 0)); // 4d94c0: push eax
        R.push(0x9870e8); // 4d94c1: push 0x9870e8
        R.push(0xae24d0); // 4d94c6: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4d94cb: call 0x944c9f
        R.push((R.edi >>> 0)); // 4d94d0: push edi
        R.push(0xae24d0); // 4d94d1: push 0xae24d0
        R.push(0x9870e0); // 4d94d6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4d94db: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4d94e0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 4d94e3: mov dword ptr [0xb67a34], edi
        pc = 0x4d95c2; continue; // 4d94e9: jmp 0x4d95c2
      case 0x4d94ee:
        R.push((R.ebx >>> 0)); // 4d94ee: push ebx
        R.push((R.esi >>> 0)); // 4d94ef: push esi
        R.push(0x0); // 4d94f0: push 0
        R.push(0xbc0); // 4d94f2: push 0xbc0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4d94f7: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 4d94fb: call 0x77bbe0
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 4d9500: mov eax, dword ptr [edi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4d9503: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d9509: add edx, eax
        R.m.w32(((R.esp + 0x2f4) | 0) >>> 0, 0x0); // 4d950b: mov dword ptr [esp + 0x2f4], 0
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4d9516: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4d9519: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d951c: add ecx, eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4d951e: mov eax, dword ptr [edi]
        R.ebx = (((R.edx + R.ecx * 4) | 0)) | 0; // 4d9520: lea ebx, [edx + ecx*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d9523: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 4d9526: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4d9529: mov ecx, dword ptr [ebx]
        R.push((R.ecx >>> 0)); // 4d952b: push ecx
        R.push(0x0); // 4d952c: push 0
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d952e: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 4d9531: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4d9536: lea ecx, [esp + 0x14]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 4d953a: lea esi, [eax + edx*2]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d953d: call 0x785790
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4d9542: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 4d9544: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 4d9548: push edx
        R.push(0x2); // 4d9549: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d954b: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4d9550: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 4d9553: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 4d9556: push ecx
        R.push(0x3); // 4d9557: push 3
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4d9559: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d955d: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4d9562: mov edx, dword ptr [esi + 8]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 4d9565: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 4d9569: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 4d956c: push eax
        R.push(0x4); // 4d956d: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d956f: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4d9574: mov ecx, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 4d9577: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 4d957a: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 4d957e: push edx
        R.push(0x5); // 4d957f: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d9581: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x300) | 0) >>> 0)) | 0; // 4d9586: mov eax, dword ptr [esp + 0x300]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 4d958d: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 4d9591: push eax
        R.push(0x6); // 4d9592: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d9594: call 0x785790
        R.sub(R.m.u8(((R.edi + 0x3f) | 0) >>> 0), 0x1, 8); // 4d9599: cmp byte ptr [edi + 0x3f], 1
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 4d959d: setg al
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4d95a0: movsx ecx, al
        R.push((R.ecx >>> 0)); // 4d95a3: push ecx
        R.push(0x7); // 4d95a4: push 7
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4d95a6: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d95aa: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4d95af: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 4d95b5: lea edx, [esp + 0xc]
        R.push((R.ebx >>> 0)); // 4d95b9: push ebx
        R.push((R.edx >>> 0)); // 4d95ba: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 4d95bb: call 0x7861e0
        R.esi = (R.pop()) | 0; // 4d95c0: pop esi
        R.ebx = (R.pop()) | 0; // 4d95c1: pop ebx
        pc = 0x4d95c2; continue;
      case 0x4d95c2:
        R.ecx = (R.m.u32(((R.esp + 0x2e4) | 0) >>> 0)) | 0; // 4d95c2: mov ecx, dword ptr [esp + 0x2e4]
        R.edi = (R.pop()) | 0; // 4d95c9: pop edi
        /* fs */ // 4d95ca: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2ec, 32)) | 0; // 4d95d1: add esp, 0x2ec
        return R.ret(2); // 4d95d7: ret 8
      default: throw new Error(`f_4d9460: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
