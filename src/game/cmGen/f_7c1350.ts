// 0x7c1350 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf6d0=1tc, 53b900=1, 5e8290=9, 669360=1, 7c5fe0=6tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7c1350(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7c1350;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7c1350:
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 7c1350: sub esp, 0x20c
        R.eax = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 7c1356: mov eax, dword ptr [esp + 0x210]
        R.push((R.ebx >>> 0)); // 7c135d: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7c135e: xor ebx, ebx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 7c1360: mov dword ptr [esp + 0xc], ecx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7c1364: cmp eax, ebx
        if (!R.zf) { pc = 0x7c13d0; continue; } // 7c1366: jne 0x7c13d0
        pc = 0x7c1368; continue;
      case 0x7c1368:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7c1368: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7c136c: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 7c1373: push eax
        R.push((R.ecx >>> 0)); // 7c1374: push ecx
        R.push((R.ebx >>> 0)); // 7c1375: push ebx
        R.push((R.ebx >>> 0)); // 7c1376: push ebx
        R.push(0xa78310); // 7c1377: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c137c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c1381: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7c1384: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7c1388: lea eax, [esp + 0x110]
        R.push(0x396); // 7c138f: push 0x396
        R.push((R.edx >>> 0)); // 7c1394: push edx
        R.push((R.eax >>> 0)); // 7c1395: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c1396: call 0x90d130
        R.push((R.eax >>> 0)); // 7c139b: push eax
        R.push(0x9870e8); // 7c139c: push 0x9870e8
        R.push(0xae24d0); // 7c13a1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c13a6: call 0x944c9f
        R.push((R.ebx >>> 0)); // 7c13ab: push ebx
        R.push(0xae24d0); // 7c13ac: push 0xae24d0
        R.push(0x9870e0); // 7c13b1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c13b6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c13bb: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 7c13be: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c13c4: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7c13c6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 7c13c7: add esp, 0x20c
        return R.ret(1); // 7c13cd: ret 4
      case 0x7c13d0:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 7c13d0: mov eax, dword ptr [0xae235c]
        R.push((R.ebp >>> 0)); // 7c13d5: push ebp
        R.push((R.esi >>> 0)); // 7c13d6: push esi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7c13d7: cmp eax, ebx
        R.push((R.edi >>> 0)); // 7c13d9: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 7c13da: mov dword ptr [esp + 0x10], ebx
        if (R.cLE) { pc = 0x7c1499; continue; } // 7c13de: jle 0x7c1499
        pc = 0x7c13e4; continue;
      case 0x7c13e4:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 7c13e4: mov dword ptr [esp + 0x14], ebx
        pc = 0x7c13e8; continue;
      case 0x7c13e8:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7c13e8: mov ecx, dword ptr [0xae23b4]
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c13ee: add ebx, ecx
        R.push((R.ebx >>> 0)); // 7c13f0: push ebx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 7c13f1: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c13f6: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c13f9: test eax, eax
        if (!R.zf) { pc = 0x7c1499; continue; } // 7c13fb: jne 0x7c1499
        pc = 0x7c1401; continue;
      case 0x7c1401:
        R.push((R.ebx >>> 0)); // 7c1401: push ebx
        R.call(0x669360, { n: 1, thisEcx: false, calleeClean: false }); // 7c1402: call 0x669360
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7c1407: movsx eax, al
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 7c140a: mov ecx, dword ptr [esp + 0x224]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c1411: add esp, 4
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7c1414: lea edx, [eax + eax*8]
        R.eax = (((R.edx * 8 + 0xb63d60) | 0)) | 0; // 7c1417: lea eax, [edx*8 + 0xb63d60]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7c141e: cmp eax, ecx
        if (!R.zf) { pc = 0x7c1474; continue; } // 7c1420: jne 0x7c1474
        pc = 0x7c1422; continue;
      case 0x7c1422:
        R.edi = (((R.ebx + 0xd7) | 0)) | 0; // 7c1422: lea edi, [ebx + 0xd7]
        R.ebp = (0x32) | 0; // 7c1428: mov ebp, 0x32
        pc = 0x7c142d; continue;
      case 0x7c142d:
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7c142d: mov esi, dword ptr [edi]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7c142f: test esi, esi
        if (R.zf) { pc = 0x7c146e; continue; } // 7c1431: je 0x7c146e
        pc = 0x7c1433; continue;
      case 0x7c1433:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7c1433: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c1436: test eax, eax
        if (R.zf) { pc = 0x7c146e; continue; } // 7c1438: je 0x7c146e
        pc = 0x7c143a; continue;
      case 0x7c143a:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7c143a: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7c143c: mov eax, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7c1441: cmp ecx, eax
        if (!R.cL) { pc = 0x7c146e; continue; } // 7c1443: jge 0x7c146e
        pc = 0x7c1445; continue;
      case 0x7c1445:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7c1445: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 7c144b: push esi
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 7c144c: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c1451: test eax, eax
        if (R.zf) { pc = 0x7c145a; continue; } // 7c1453: je 0x7c145a
        pc = 0x7c1455; continue;
      case 0x7c1455:
        R.sub(R.m.u32(((R.esi + 0x39) | 0) >>> 0), (R.ebx >>> 0), 32); // 7c1455: cmp dword ptr [esi + 0x39], ebx
        if (!R.zf) { pc = 0x7c146e; continue; } // 7c1458: jne 0x7c146e
        pc = 0x7c145a; continue;
      case 0x7c145a:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7c145a: mov ecx, dword ptr [esp + 0x18]
        R.push(0x0); // 7c145e: push 0
        R.push(0xffffffff); // 7c1460: push -1
        R.push(0x0); // 7c1462: push 0
        R.push(0x0); // 7c1464: push 0
        R.push(0xffffffff); // 7c1466: push -1
        R.push((R.esi >>> 0)); // 7c1468: push esi
        R.call(0x7c5fe0, { n: 6, thisEcx: true, calleeClean: true }); // 7c1469: call 0x7c5fe0
        pc = 0x7c146e; continue;
      case 0x7c146e:
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 7c146e: add edi, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 7c1471: dec ebp
        if (!R.zf) { pc = 0x7c142d; continue; } // 7c1472: jne 0x7c142d
        pc = 0x7c1474; continue;
      case 0x7c1474:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c1474: mov eax, dword ptr [esp + 0x10]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7c1478: mov ebx, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 7c147c: mov ecx, dword ptr [0xae235c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7c1482: inc eax
        R.ebx = (R.add((R.ebx >>> 0), 0x245, 32)) | 0; // 7c1483: add ebx, 0x245
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7c1489: cmp eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7c148b: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 7c148f: mov dword ptr [esp + 0x14], ebx
        if (R.cL) { pc = 0x7c13e8; continue; } // 7c1493: jl 0x7c13e8
        pc = 0x7c1499; continue;
      case 0x7c1499:
        R.edi = (R.pop()) | 0; // 7c1499: pop edi
        R.esi = (R.pop()) | 0; // 7c149a: pop esi
        R.ebp = (R.pop()) | 0; // 7c149b: pop ebp
        R.eax = (0x1) | 0; // 7c149c: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7c14a1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 7c14a2: add esp, 0x20c
        return R.ret(1); // 7c14a8: ret 4
      default: throw new Error(`f_7c1350: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
