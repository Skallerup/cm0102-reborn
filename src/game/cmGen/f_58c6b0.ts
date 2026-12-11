// 0x58c6b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afd80=2, 53b3d0=0, 58ccb0=3tc, 5e8290=0, 5fa730=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58c6b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58c6b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x58c6b0:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 58c6b0: sub esp, 0x208
        R.push((R.esi >>> 0)); // 58c6b6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 58c6b7: mov esi, ecx
        R.push((R.edi >>> 0)); // 58c6b9: push edi
        R.push(0x20); // 58c6ba: push 0x20
        R.m.w32(((R.esi + 0xf2) | 0) >>> 0, 0x8); // 58c6bc: mov dword ptr [esi + 0xf2], 8
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 58c6c6: call 0x944e46
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 58c6cb: xor edi, edi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58c6cd: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 58c6d0: cmp eax, edi
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.eax >>> 0)); // 58c6d2: mov dword ptr [esi + 0xee], eax
        if (!R.zf) { pc = 0x58c741; continue; } // 58c6d8: jne 0x58c741
        pc = 0x58c6da; continue;
      case 0x58c6da:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 58c6da: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 58c6de: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 58c6e5: push eax
        R.push((R.ecx >>> 0)); // 58c6e6: push ecx
        R.push((R.edi >>> 0)); // 58c6e7: push edi
        R.push((R.edi >>> 0)); // 58c6e8: push edi
        R.push(0x9c7474); // 58c6e9: push 0x9c7474
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58c6ee: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58c6f3: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 58c6f6: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 58c6fa: lea eax, [esp + 0x110]
        R.push(0x35f); // 58c701: push 0x35f
        R.push((R.edx >>> 0)); // 58c706: push edx
        R.push((R.eax >>> 0)); // 58c707: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58c708: call 0x90d130
        R.push((R.eax >>> 0)); // 58c70d: push eax
        R.push(0x9870e8); // 58c70e: push 0x9870e8
        R.push(0xae24d0); // 58c713: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 58c718: call 0x944c9f
        R.push((R.edi >>> 0)); // 58c71d: push edi
        R.push(0xae24d0); // 58c71e: push 0xae24d0
        R.push(0x9870e0); // 58c723: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 58c728: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 58c72d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 58c730: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 58c736: xor eax, eax
        R.edi = (R.pop()) | 0; // 58c738: pop edi
        R.esi = (R.pop()) | 0; // 58c739: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 58c73a: add esp, 0x208
        return R.ret(0); // 58c740: ret 
      case 0x58c741:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58c741: mov ax, word ptr [esi + 0x40]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 58c745: lea ecx, [esp + 0xc]
        R.push(0x1); // 58c749: push 1
        R.push((R.ecx >>> 0)); // 58c74b: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 58c74c: mov ecx, dword ptr [esi + 4]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 58c74f: lea edx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 58c753: push edx
        R.push((R.eax >>> 0)); // 58c754: push eax
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 58c755: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 58c757: mov ecx, dword ptr [0xb5e134]
        R.push((R.edx >>> 0)); // 58c75d: push edx
        R.call(0x5fa730, { n: 5, thisEcx: true, calleeClean: true }); // 58c75e: call 0x5fa730
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 58c763: test al, al
        if (!R.zf) { pc = 0x58c7d5; continue; } // 58c765: jne 0x58c7d5
        pc = 0x58c767; continue;
      case 0x58c767:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 58c767: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 58c76e: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 58c772: push eax
        R.push((R.ecx >>> 0)); // 58c773: push ecx
        R.push((R.edi >>> 0)); // 58c774: push edi
        R.push((R.edi >>> 0)); // 58c775: push edi
        R.push(0x9c7474); // 58c776: push 0x9c7474
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58c77b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58c780: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 58c783: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 58c78a: lea eax, [esp + 0x10]
        R.push(0x366); // 58c78e: push 0x366
        R.push((R.edx >>> 0)); // 58c793: push edx
        R.push((R.eax >>> 0)); // 58c794: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58c795: call 0x90d130
        R.push((R.eax >>> 0)); // 58c79a: push eax
        R.push(0x9870e8); // 58c79b: push 0x9870e8
        R.push(0xae24d0); // 58c7a0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 58c7a5: call 0x944c9f
        R.push((R.edi >>> 0)); // 58c7aa: push edi
        R.push(0xae24d0); // 58c7ab: push 0xae24d0
        R.push(0x9870e0); // 58c7b0: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 58c7b5: call 0x5e8290
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 58c7ba: mov ecx, dword ptr [0xae2350]
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 58c7c0: mov dword ptr [0xb67a34], edi
        R.push((R.ecx >>> 0)); // 58c7c6: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 58c7c7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 58c7cc: add esp, 0x28
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 58c7cf: mov dword ptr [esp + 8], eax
        pc = 0x58c7d9; continue; // 58c7d3: jmp 0x58c7d9
      case 0x58c7d5:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 58c7d5: mov eax, dword ptr [esp + 8]
        pc = 0x58c7d9; continue;
      case 0x58c7d9:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 58c7d9: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 58c7dc: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 58c7df: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 58c7e1: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 58c7e6: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 58c7e9: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 58c7ea: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58c7ef: mov edx, dword ptr [esi + 0xee]
        R.push((R.edi >>> 0)); // 58c7f5: push edi
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 58c7f6: mov dword ptr [edx], eax
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 58c7f8: mov eax, dword ptr [esi + 4]
        R.push((R.eax >>> 0)); // 58c7fb: push eax
        R.call(0x4afd80, { n: 3, thisEcx: false, calleeClean: false }); // 58c7fc: call 0x4afd80
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58c801: mov ecx, dword ptr [esi + 0xee]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 58c807: add esp, 0xc
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 58c80a: mov dword ptr [ecx + 4], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58c80d: mov edx, dword ptr [esi + 0xee]
        R.sub(R.m.u32(((R.edx + 0x4) | 0) >>> 0), (R.edi >>> 0), 32); // 58c813: cmp dword ptr [edx + 4], edi
        if (!R.zf) { pc = 0x58c8aa; continue; } // 58c816: jne 0x58c8aa
        pc = 0x58c81c; continue;
      case 0x58c81c:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 58c81c: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 58c823: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 58c827: push eax
        R.push((R.ecx >>> 0)); // 58c828: push ecx
        R.push((R.edi >>> 0)); // 58c829: push edi
        R.push((R.edi >>> 0)); // 58c82a: push edi
        R.push(0x9c7474); // 58c82b: push 0x9c7474
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58c830: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58c835: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 58c838: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 58c83f: lea eax, [esp + 0x10]
        R.push(0x371); // 58c843: push 0x371
        R.push((R.edx >>> 0)); // 58c848: push edx
        R.push((R.eax >>> 0)); // 58c849: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58c84a: call 0x90d130
        R.push((R.eax >>> 0)); // 58c84f: push eax
        R.push(0x9870e8); // 58c850: push 0x9870e8
        R.push(0xae24d0); // 58c855: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 58c85a: call 0x944c9f
        R.push((R.edi >>> 0)); // 58c85f: push edi
        R.push(0xae24d0); // 58c860: push 0xae24d0
        R.push(0x9870e0); // 58c865: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 58c86a: call 0x5e8290
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 58c86f: mov ecx, dword ptr [0xae2350]
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 58c875: mov eax, dword ptr [0xae235c]
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 58c87a: mov dword ptr [0xb67a34], edi
        R.edx = (((R.ecx + R.ecx) | 0)) | 0; // 58c880: lea edx, [ecx + ecx]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 58c883: sub eax, edx
        R.push((R.eax >>> 0)); // 58c885: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 58c886: call 0x90cfc0
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 58c88b: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 58c891: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 58c894: shl ecx, 4
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 58c897: add esp, 0x28
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 58c89a: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 58c89c: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 58c89e: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58c8a1: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 58c8a7: mov dword ptr [ecx + 4], eax
        pc = 0x58c8aa; continue;
      case 0x58c8aa:
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58c8aa: mov eax, dword ptr [esi + 0xee]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 58c8b0: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 58c8b2: mov ecx, dword ptr [eax + 4]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 58c8b5: cmp edx, ecx
        if (!R.zf) { pc = 0x58c971; continue; } // 58c8b7: jne 0x58c971
        pc = 0x58c8bd; continue;
      case 0x58c8bd:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 58c8bd: mov eax, dword ptr [esi + 4]
        R.push(0x1); // 58c8c0: push 1
        R.push((R.eax >>> 0)); // 58c8c2: push eax
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 58c8c3: call 0x4afd80
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58c8c8: mov ecx, dword ptr [esi + 0xee]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58c8ce: add esp, 8
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 58c8d1: mov dword ptr [ecx + 4], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58c8d4: mov edx, dword ptr [esi + 0xee]
        R.sub(R.m.u32(((R.edx + 0x4) | 0) >>> 0), (R.edi >>> 0), 32); // 58c8da: cmp dword ptr [edx + 4], edi
        if (!R.zf) { pc = 0x58c971; continue; } // 58c8dd: jne 0x58c971
        pc = 0x58c8e3; continue;
      case 0x58c8e3:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 58c8e3: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 58c8ea: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 58c8ee: push eax
        R.push((R.ecx >>> 0)); // 58c8ef: push ecx
        R.push((R.edi >>> 0)); // 58c8f0: push edi
        R.push((R.edi >>> 0)); // 58c8f1: push edi
        R.push(0x9c7474); // 58c8f2: push 0x9c7474
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58c8f7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58c8fc: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 58c8ff: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 58c906: lea eax, [esp + 0x10]
        R.push(0x37c); // 58c90a: push 0x37c
        R.push((R.edx >>> 0)); // 58c90f: push edx
        R.push((R.eax >>> 0)); // 58c910: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58c911: call 0x90d130
        R.push((R.eax >>> 0)); // 58c916: push eax
        R.push(0x9870e8); // 58c917: push 0x9870e8
        R.push(0xae24d0); // 58c91c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 58c921: call 0x944c9f
        R.push((R.edi >>> 0)); // 58c926: push edi
        R.push(0xae24d0); // 58c927: push 0xae24d0
        R.push(0x9870e0); // 58c92c: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 58c931: call 0x5e8290
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 58c936: mov ecx, dword ptr [0xae2350]
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 58c93c: mov eax, dword ptr [0xae235c]
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 58c941: mov dword ptr [0xb67a34], edi
        R.edx = (((R.ecx + R.ecx) | 0)) | 0; // 58c947: lea edx, [ecx + ecx]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 58c94a: sub eax, edx
        R.push((R.eax >>> 0)); // 58c94c: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 58c94d: call 0x90cfc0
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 58c952: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 58c958: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 58c95b: shl ecx, 4
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 58c95e: add esp, 0x28
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 58c961: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 58c963: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 58c965: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58c968: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 58c96e: mov dword ptr [ecx + 4], eax
        pc = 0x58c971; continue;
      case 0x58c971:
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58c971: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((0x9cf7a4) | 0) >>> 0)) | 0; // 58c977: mov eax, dword ptr [0x9cf7a4]
        R.push(0x2); // 58c97c: push 2
        R.push((R.edx >>> 0)); // 58c97e: push edx
        R.push((R.eax >>> 0)); // 58c97f: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 58c980: mov ecx, esi
        R.call(0x58ccb0, { n: 3, thisEcx: true, calleeClean: true }); // 58c982: call 0x58ccb0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58c987: mov ecx, dword ptr [esi + 0xee]
        R.push(0x3); // 58c98d: push 3
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 58c98f: mov dword ptr [ecx + 8], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58c992: mov edx, dword ptr [esi + 0xee]
        R.push((R.edx >>> 0)); // 58c998: push edx
        R.push(0xffffffff); // 58c999: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 58c99b: mov ecx, esi
        R.call(0x58ccb0, { n: 3, thisEcx: true, calleeClean: true }); // 58c99d: call 0x58ccb0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58c9a2: mov ecx, dword ptr [esi + 0xee]
        R.push(0x4); // 58c9a8: push 4
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 58c9aa: mov dword ptr [ecx + 0xc], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58c9ad: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((0x9cf7a8) | 0) >>> 0)) | 0; // 58c9b3: mov eax, dword ptr [0x9cf7a8]
        R.push((R.edx >>> 0)); // 58c9b8: push edx
        R.push((R.eax >>> 0)); // 58c9b9: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 58c9ba: mov ecx, esi
        R.call(0x58ccb0, { n: 3, thisEcx: true, calleeClean: true }); // 58c9bc: call 0x58ccb0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58c9c1: mov ecx, dword ptr [esi + 0xee]
        R.push(0x5); // 58c9c7: push 5
        R.m.w32(((R.ecx + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 58c9c9: mov dword ptr [ecx + 0x10], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58c9cc: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((0x9cf7ac) | 0) >>> 0)) | 0; // 58c9d2: mov eax, dword ptr [0x9cf7ac]
        R.push((R.edx >>> 0)); // 58c9d7: push edx
        R.push((R.eax >>> 0)); // 58c9d8: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 58c9d9: mov ecx, esi
        R.call(0x58ccb0, { n: 3, thisEcx: true, calleeClean: true }); // 58c9db: call 0x58ccb0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58c9e0: mov ecx, dword ptr [esi + 0xee]
        R.push(0x6); // 58c9e6: push 6
        R.m.w32(((R.ecx + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 58c9e8: mov dword ptr [ecx + 0x14], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58c9eb: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((0x9cf8a0) | 0) >>> 0)) | 0; // 58c9f1: mov eax, dword ptr [0x9cf8a0]
        R.push((R.edx >>> 0)); // 58c9f6: push edx
        R.push((R.eax >>> 0)); // 58c9f7: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 58c9f8: mov ecx, esi
        R.call(0x58ccb0, { n: 3, thisEcx: true, calleeClean: true }); // 58c9fa: call 0x58ccb0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58c9ff: mov ecx, dword ptr [esi + 0xee]
        R.push(0x7); // 58ca05: push 7
        R.m.w32(((R.ecx + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 58ca07: mov dword ptr [ecx + 0x18], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58ca0a: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((0x9cf790) | 0) >>> 0)) | 0; // 58ca10: mov eax, dword ptr [0x9cf790]
        R.push((R.edx >>> 0)); // 58ca15: push edx
        R.push((R.eax >>> 0)); // 58ca16: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 58ca17: mov ecx, esi
        R.call(0x58ccb0, { n: 3, thisEcx: true, calleeClean: true }); // 58ca19: call 0x58ccb0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58ca1e: mov ecx, dword ptr [esi + 0xee]
        R.edi = (R.pop()) | 0; // 58ca24: pop edi
        R.esi = (R.pop()) | 0; // 58ca25: pop esi
        R.m.w32(((R.ecx + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 58ca26: mov dword ptr [ecx + 0x1c], eax
        R.eax = (0x1) | 0; // 58ca29: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 58ca2e: add esp, 0x208
        return R.ret(0); // 58ca34: ret 
      default: throw new Error(`f_58c6b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
