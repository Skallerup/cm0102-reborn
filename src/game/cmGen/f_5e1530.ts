// 0x5e1530 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a1c50=1tc, 5e8290=9, 687970=1tc, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e1530(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e1530;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5e1530:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5e1530: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 5e1536: push ebx
        R.push((R.esi >>> 0)); // 5e1537: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5e1538: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5e153a: xor ebx, ebx
        R.push((R.ebx >>> 0)); // 5e153c: push ebx
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 5e153d: mov dword ptr [esi + 0x4c], ebx
        R.call(0x687970, { n: 1, thisEcx: true, calleeClean: true }); // 5e1540: call 0x687970
        R.eax = (R.m.u32(((R.esi + 0xba) | 0) >>> 0)) | 0; // 5e1545: mov eax, dword ptr [esi + 0xba]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5e154b: cmp eax, ebx
        if (R.zf) { pc = 0x5e155e; continue; } // 5e154d: je 0x5e155e
        pc = 0x5e154f; continue;
      case 0x5e154f:
        R.push((R.eax >>> 0)); // 5e154f: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5e1550: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e1555: add esp, 4
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.ebx >>> 0)); // 5e1558: mov dword ptr [esi + 0xba], ebx
        pc = 0x5e155e; continue;
      case 0x5e155e:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 5e155e: mov ecx, dword ptr [esi + 8]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 5e1561: cmp ecx, ebx
        if (R.zf) { pc = 0x5e156c; continue; } // 5e1563: je 0x5e156c
        pc = 0x5e1565; continue;
      case 0x5e1565:
        R.push(0x1); // 5e1565: push 1
        R.call(0x4a1c50, { n: 1, thisEcx: true, calleeClean: true }); // 5e1567: call 0x4a1c50
        pc = 0x5e156c; continue;
      case 0x5e156c:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 5e156c: mov eax, dword ptr [esi + 0x30]
        R.push((R.edi >>> 0)); // 5e156f: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5e1570: xor edi, edi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5e1572: cmp eax, ebx
        if (R.cL) { pc = 0x5e158e; continue; } // 5e1574: jl 0x5e158e
        pc = 0x5e1576; continue;
      case 0x5e1576:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5e1576: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 5e1579: mov ecx, dword ptr [eax + edi*4]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 5e157c: cmp ecx, ebx
        if (R.zf) { pc = 0x5e1586; continue; } // 5e157e: je 0x5e1586
        pc = 0x5e1580; continue;
      case 0x5e1580:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5e1580: mov edx, dword ptr [ecx]
        R.push(0x1); // 5e1582: push 1
        R.callInd(R.m.u32(((R.edx) | 0) >>> 0)); // 5e1584: call dword ptr [edx]
        pc = 0x5e1586; continue;
      case 0x5e1586:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 5e1586: mov eax, dword ptr [esi + 0x30]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5e1589: inc edi
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5e158a: cmp edi, eax
        if (R.cLE) { pc = 0x5e1576; continue; } // 5e158c: jle 0x5e1576
        pc = 0x5e158e; continue;
      case 0x5e158e:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5e158e: mov eax, dword ptr [esi]
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 0x2, 16)); // 5e1590: add word ptr [esi + 0x40], 2
        R.ecx = ((R.esi >>> 0)) | 0; // 5e1595: mov ecx, esi
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 5e1597: mov dword ptr [esi + 0x45], ebx
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 5e159a: mov dword ptr [esi + 0x30], 0xffffffff
        R.callInd(R.m.u32(((R.eax + 0x8c) | 0) >>> 0)); // 5e15a1: call dword ptr [eax + 0x8c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e15a7: test eax, eax
        R.edi = (R.pop()) | 0; // 5e15a9: pop edi
        if (!R.zf) { pc = 0x5e1608; continue; } // 5e15aa: jne 0x5e1608
        pc = 0x5e15ac; continue;
      case 0x5e15ac:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 5e15ac: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 5e15b0: lea edx, [esp + 0x108]
        R.push((R.ecx >>> 0)); // 5e15b7: push ecx
        R.push((R.edx >>> 0)); // 5e15b8: push edx
        R.push((R.ebx >>> 0)); // 5e15b9: push ebx
        R.push((R.ebx >>> 0)); // 5e15ba: push ebx
        R.push(0x9cd640); // 5e15bb: push 0x9cd640
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5e15c0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e15c5: add esp, 0x14
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 5e15c8: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 5e15cc: lea ecx, [esp + 0x108]
        R.push(0x28b); // 5e15d3: push 0x28b
        R.push((R.eax >>> 0)); // 5e15d8: push eax
        R.push((R.ecx >>> 0)); // 5e15d9: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5e15da: call 0x90d130
        R.push((R.eax >>> 0)); // 5e15df: push eax
        R.push(0x9870e8); // 5e15e0: push 0x9870e8
        R.push(0xae24d0); // 5e15e5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5e15ea: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5e15ef: push ebx
        R.push(0xae24d0); // 5e15f0: push 0xae24d0
        R.push(0x9870e0); // 5e15f5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5e15fa: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5e15ff: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5e1602: mov dword ptr [0xb67a34], ebx
        pc = 0x5e1608; continue;
      case 0x5e1608:
        R.esi = (R.pop()) | 0; // 5e1608: pop esi
        R.ebx = (R.pop()) | 0; // 5e1609: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5e160a: add esp, 0x200
        return R.ret(0); // 5e1610: ret 
      default: throw new Error(`f_5e1530: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
