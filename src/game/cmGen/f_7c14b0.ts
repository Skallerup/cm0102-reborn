// 0x7c14b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 66f4e0=2, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7c14b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7c14b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7c14b0:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 7c14b0: mov eax, dword ptr [esp + 8]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7c14b4: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c14ba: test eax, eax
        if (R.zf) { pc = 0x7c15d5; continue; } // 7c14bc: je 0x7c15d5
        pc = 0x7c14c2; continue;
      case 0x7c14c2:
        R.sub(R.m.u32(((R.esp + 0x20c) | 0) >>> 0), 0x33, 32); // 7c14c2: cmp dword ptr [esp + 0x20c], 0x33
        if (R.cL) { pc = 0x7c15d5; continue; } // 7c14ca: jl 0x7c15d5
        pc = 0x7c14d0; continue;
      case 0x7c14d0:
        R.ecx = (((R.m.u8(((R.esp + 0x204) | 0) >>> 0)) << 24 >> 24)) | 0; // 7c14d0: movsx ecx, byte ptr [esp + 0x204]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7c14d8: dec ecx
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 7c14d9: mov byte ptr [eax], 0
        R.sub((R.ecx >>> 0), 0x5, 32); // 7c14dc: cmp ecx, 5
        if (!R.cBE) { pc = 0x7c15a3; continue; } // 7c14df: ja 0x7c15a3
        pc = 0x7c14e5; continue;
      case 0x7c14e5:
        pc = [0x7c14ec, 0x7c150d, 0x7c1529, 0x7c1545, 0x7c1566, 0x7c1587][R.ecx >>> 0]; continue; // 7c14e5: jmp dword ptr [ecx*4 + 0x7c1644]
      case 0x7c14ec:
        R.push(0xad9c64); // 7c14ec: push 0xad9c64
        R.push(0xa783dc); // 7c14f1: push 0xa783dc
        R.push((R.eax >>> 0)); // 7c14f6: push eax
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 7c14f7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7c14fc: add esp, 0xc
        R.eax = (0x1) | 0; // 7c14ff: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7c1504: add esp, 0x200
        return R.ret(3); // 7c150a: ret 0xc
      case 0x7c150d:
        R.push(0x990f4c); // 7c150d: push 0x990f4c
        R.push((R.eax >>> 0)); // 7c1512: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7c1513: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7c1518: add esp, 8
        R.eax = (0x1) | 0; // 7c151b: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7c1520: add esp, 0x200
        return R.ret(3); // 7c1526: ret 0xc
      case 0x7c1529:
        R.push(0x990f48); // 7c1529: push 0x990f48
        R.push((R.eax >>> 0)); // 7c152e: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7c152f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7c1534: add esp, 8
        R.eax = (0x1) | 0; // 7c1537: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7c153c: add esp, 0x200
        return R.ret(3); // 7c1542: ret 0xc
      case 0x7c1545:
        R.push(0xad9c64); // 7c1545: push 0xad9c64
        R.push(0xa783a4); // 7c154a: push 0xa783a4
        R.push((R.eax >>> 0)); // 7c154f: push eax
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 7c1550: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7c1555: add esp, 0xc
        R.eax = (0x1) | 0; // 7c1558: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7c155d: add esp, 0x200
        return R.ret(3); // 7c1563: ret 0xc
      case 0x7c1566:
        R.push(0xad9c64); // 7c1566: push 0xad9c64
        R.push(0xa78368); // 7c156b: push 0xa78368
        R.push((R.eax >>> 0)); // 7c1570: push eax
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 7c1571: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7c1576: add esp, 0xc
        R.eax = (0x1) | 0; // 7c1579: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7c157e: add esp, 0x200
        return R.ret(3); // 7c1584: ret 0xc
      case 0x7c1587:
        R.push(0xa7835c); // 7c1587: push 0xa7835c
        R.push((R.eax >>> 0)); // 7c158c: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7c158d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7c1592: add esp, 8
        R.eax = (0x1) | 0; // 7c1595: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7c159a: add esp, 0x200
        return R.ret(3); // 7c15a0: ret 0xc
      case 0x7c15a3:
        R.eax = (((R.esp) | 0)) | 0; // 7c15a3: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 7c15a7: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 7c15ae: push eax
        R.push((R.ecx >>> 0)); // 7c15af: push ecx
        R.push(0x0); // 7c15b0: push 0
        R.push(0x0); // 7c15b2: push 0
        R.push(0xa78310); // 7c15b4: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c15b9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c15be: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 7c15c1: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 7c15c5: lea eax, [esp + 0x100]
        R.push(0x404); // 7c15cc: push 0x404
        R.push((R.edx >>> 0)); // 7c15d1: push edx
        R.push((R.eax >>> 0)); // 7c15d2: push eax
        pc = 0x7c1605; continue; // 7c15d3: jmp 0x7c1605
      case 0x7c15d5:
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 7c15d5: lea ecx, [esp + 0x100]
        R.edx = (((R.esp) | 0)) | 0; // 7c15dc: lea edx, [esp]
        R.push((R.ecx >>> 0)); // 7c15e0: push ecx
        R.push((R.edx >>> 0)); // 7c15e1: push edx
        R.push(0x0); // 7c15e2: push 0
        R.push(0x0); // 7c15e4: push 0
        R.push(0xa78310); // 7c15e6: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c15eb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c15f0: add esp, 0x14
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 7c15f3: lea eax, [esp + 0x100]
        R.ecx = (((R.esp) | 0)) | 0; // 7c15fa: lea ecx, [esp]
        R.push(0x3ce); // 7c15fe: push 0x3ce
        R.push((R.eax >>> 0)); // 7c1603: push eax
        R.push((R.ecx >>> 0)); // 7c1604: push ecx
        pc = 0x7c1605; continue;
      case 0x7c1605:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c1605: call 0x90d130
        R.push((R.eax >>> 0)); // 7c160a: push eax
        R.push(0x9870e8); // 7c160b: push 0x9870e8
        R.push(0xae24d0); // 7c1610: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c1615: call 0x944c9f
        R.push(0x0); // 7c161a: push 0
        R.push(0xae24d0); // 7c161c: push 0xae24d0
        R.push(0x9870e0); // 7c1621: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c1626: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c162b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7c162e: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c1638: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7c163a: add esp, 0x200
        return R.ret(3); // 7c1640: ret 0xc
      default: throw new Error(`f_7c14b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
