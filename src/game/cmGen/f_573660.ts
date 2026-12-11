// 0x573660 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc, 5e8290=0, 68a160=0, 68a1c0=16, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_573660(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x573660;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x573660:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 573660: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 573664: sub esp, 0x208
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 57366a: cmp al, 0xff
        R.push((R.esi >>> 0)); // 57366c: push esi
        R.push((R.edi >>> 0)); // 57366d: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 57366e: mov edi, ecx
        if (!R.zf) { pc = 0x57370e; continue; } // 573670: jne 0x57370e
        pc = 0x573676; continue;
      case 0x573676:
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 573676: mov eax, dword ptr [esp + 0x220]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57367d: test eax, eax
        if (R.zf) { pc = 0x573687; continue; } // 57367f: je 0x573687
        pc = 0x573681; continue;
      case 0x573681:
        R.m.w32(((R.eax) | 0) >>> 0, 0x1); // 573681: mov dword ptr [eax], 1
        pc = 0x573687; continue;
      case 0x573687:
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 573687: mov eax, dword ptr [esp + 0x218]
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 57368e: mov ecx, dword ptr [esp + 0x21c]
        R.push(0x9a6); // 573695: push 0x9a6
        R.m.w16(((R.eax) | 0) >>> 0, 0x26); // 57369a: mov word ptr [eax], 0x26
        R.m.w16(((R.ecx) | 0) >>> 0, 0x0); // 57369f: mov word ptr [ecx], 0
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5736a4: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 5736a9: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5736ab: add esp, 4
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5736ae: test esi, esi
        if (!R.zf) { pc = 0x57371b; continue; } // 5736b0: jne 0x57371b
        pc = 0x5736b2; continue;
      case 0x5736b2:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 5736b2: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 5736b6: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 5736bd: push edx
        R.push((R.eax >>> 0)); // 5736be: push eax
        R.push((R.esi >>> 0)); // 5736bf: push esi
        R.push((R.esi >>> 0)); // 5736c0: push esi
        R.push(0x9c43b0); // 5736c1: push 0x9c43b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5736c6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5736cb: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5736ce: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 5736d2: lea edx, [esp + 0x110]
        R.push(0xa7); // 5736d9: push 0xa7
        R.push((R.ecx >>> 0)); // 5736de: push ecx
        R.push((R.edx >>> 0)); // 5736df: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5736e0: call 0x90d130
        R.push((R.eax >>> 0)); // 5736e5: push eax
        R.push(0x9870e8); // 5736e6: push 0x9870e8
        R.push(0xae24d0); // 5736eb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5736f0: call 0x944c9f
        R.push((R.esi >>> 0)); // 5736f5: push esi
        R.push(0xae24d0); // 5736f6: push 0xae24d0
        R.push(0x9870e0); // 5736fb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 573700: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 573705: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 573708: mov dword ptr [0xb67a34], esi
        pc = 0x57370e; continue;
      case 0x57370e:
        R.edi = (R.pop()) | 0; // 57370e: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57370f: xor eax, eax
        R.esi = (R.pop()) | 0; // 573711: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 573712: add esp, 0x208
        return R.ret(4); // 573718: ret 0x10
      case 0x57371b:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57371b: mov ax, word ptr [edi + 0x40]
        R.push(0x0); // 57371f: push 0
        R.push((R.eax >>> 0)); // 573721: push eax
        R.push(0x1); // 573722: push 1
        R.push(0x5); // 573724: push 5
        R.push(0x0); // 573726: push 0
        R.push(0x7); // 573728: push 7
        R.push(0x13); // 57372a: push 0x13
        R.push(0x0); // 57372c: push 0
        R.push((R.esi >>> 0)); // 57372e: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57372f: call 0x68a160
        R.push(0x0); // 573734: push 0
        R.push(0xffffffff); // 573736: push -1
        R.push(0xffffffff); // 573738: push -1
        R.push(0xffffffff); // 57373a: push -1
        R.push(0x0); // 57373c: push 0
        R.push(0x0); // 57373e: push 0
        R.push((R.esi >>> 0)); // 573740: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 573741: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573746: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57374a: add esp, 0x40
        R.push(0x0); // 57374d: push 0
        R.push((R.ecx >>> 0)); // 57374f: push ecx
        R.push(0x2); // 573750: push 2
        R.push(0x2); // 573752: push 2
        R.push(0x0); // 573754: push 0
        R.push(0x7); // 573756: push 7
        R.push(0x17); // 573758: push 0x17
        R.push(0x1); // 57375a: push 1
        R.push((R.esi >>> 0)); // 57375c: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57375d: call 0x68a160
        R.push(0x0); // 573762: push 0
        R.push(0x2); // 573764: push 2
        R.push(0x2); // 573766: push 2
        R.push(0x1); // 573768: push 1
        R.push(0x0); // 57376a: push 0
        R.push(0x1); // 57376c: push 1
        R.push((R.esi >>> 0)); // 57376e: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57376f: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573774: add esp, 0x40
        R.push(0x0); // 573777: push 0
        R.push(0xffffffff); // 573779: push -1
        R.push(0xffffffff); // 57377b: push -1
        R.push(0xffffffff); // 57377d: push -1
        R.push(0x1); // 57377f: push 1
        R.push(0x1); // 573781: push 1
        R.push((R.esi >>> 0)); // 573783: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573784: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573789: mov dx, word ptr [edi + 0x40]
        R.push(0x0); // 57378d: push 0
        R.push((R.edx >>> 0)); // 57378f: push edx
        R.push(0x1); // 573790: push 1
        R.push(0x5); // 573792: push 5
        R.push(0x0); // 573794: push 0
        R.push(0x7); // 573796: push 7
        R.push(0x1a); // 573798: push 0x1a
        R.push(0x2); // 57379a: push 2
        R.push((R.esi >>> 0)); // 57379c: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 57379d: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5737a2: add esp, 0x40
        R.push(0x0); // 5737a5: push 0
        R.push(0x2); // 5737a7: push 2
        R.push(0x1); // 5737a9: push 1
        R.push(0x6); // 5737ab: push 6
        R.push(0x0); // 5737ad: push 0
        R.push(0x2); // 5737af: push 2
        R.push((R.esi >>> 0)); // 5737b1: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5737b2: call 0x68a1c0
        R.push(0x0); // 5737b7: push 0
        R.push(0x2); // 5737b9: push 2
        R.push(0x1); // 5737bb: push 1
        R.push(0x6); // 5737bd: push 6
        R.push(0x1); // 5737bf: push 1
        R.push(0x2); // 5737c1: push 2
        R.push((R.esi >>> 0)); // 5737c3: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5737c4: call 0x68a1c0
        R.push(0x0); // 5737c9: push 0
        R.push(0x2); // 5737cb: push 2
        R.push(0x2); // 5737cd: push 2
        R.push(0x0); // 5737cf: push 0
        R.push(0x2); // 5737d1: push 2
        R.push(0x2); // 5737d3: push 2
        R.push((R.esi >>> 0)); // 5737d5: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 5737d6: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 5737db: add esp, 0x54
        R.push(0x0); // 5737de: push 0
        R.push(0xffffffff); // 5737e0: push -1
        R.push(0xffffffff); // 5737e2: push -1
        R.push(0xffffffff); // 5737e4: push -1
        R.push(0x3); // 5737e6: push 3
        R.push(0x2); // 5737e8: push 2
        R.push((R.esi >>> 0)); // 5737ea: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5737eb: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5737f0: mov ax, word ptr [edi + 0x40]
        R.push(0x0); // 5737f4: push 0
        R.push((R.eax >>> 0)); // 5737f6: push eax
        R.push(0x2); // 5737f7: push 2
        R.push(0x2); // 5737f9: push 2
        R.push(0x0); // 5737fb: push 0
        R.push(0x8); // 5737fd: push 8
        R.push(0x6); // 5737ff: push 6
        R.push(0x3); // 573801: push 3
        R.push((R.esi >>> 0)); // 573803: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 573804: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573809: add esp, 0x40
        R.push(0x0); // 57380c: push 0
        R.push(0x2); // 57380e: push 2
        R.push(0x2); // 573810: push 2
        R.push(0x1); // 573812: push 1
        R.push(0x0); // 573814: push 0
        R.push(0x3); // 573816: push 3
        R.push((R.esi >>> 0)); // 573818: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573819: call 0x68a1c0
        R.push(0x0); // 57381e: push 0
        R.push(0xffffffff); // 573820: push -1
        R.push(0xffffffff); // 573822: push -1
        R.push(0xffffffff); // 573824: push -1
        R.push(0x1); // 573826: push 1
        R.push(0x3); // 573828: push 3
        R.push((R.esi >>> 0)); // 57382a: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57382b: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573830: mov cx, word ptr [edi + 0x40]
        R.push(0x0); // 573834: push 0
        R.push((R.ecx >>> 0)); // 573836: push ecx
        R.push(0x1); // 573837: push 1
        R.push(0x5); // 573839: push 5
        R.push(0x0); // 57383b: push 0
        R.push(0x8); // 57383d: push 8
        R.push(0x9); // 57383f: push 9
        R.push(0x4); // 573841: push 4
        R.push((R.esi >>> 0)); // 573843: push esi
        R.call(0x68a160, { n: 23, thisEcx: false, calleeClean: false }); // 573844: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 573849: add esp, 0x5c
        R.push(0x0); // 57384c: push 0
        R.push(0x2); // 57384e: push 2
        R.push(0x1); // 573850: push 1
        R.push(0x6); // 573852: push 6
        R.push(0x0); // 573854: push 0
        R.push(0x4); // 573856: push 4
        R.push((R.esi >>> 0)); // 573858: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573859: call 0x68a1c0
        R.push(0x0); // 57385e: push 0
        R.push(0x2); // 573860: push 2
        R.push(0x1); // 573862: push 1
        R.push(0x6); // 573864: push 6
        R.push(0x1); // 573866: push 1
        R.push(0x4); // 573868: push 4
        R.push((R.esi >>> 0)); // 57386a: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57386b: call 0x68a1c0
        R.push(0x0); // 573870: push 0
        R.push(0x2); // 573872: push 2
        R.push(0x2); // 573874: push 2
        R.push(0x0); // 573876: push 0
        R.push(0x2); // 573878: push 2
        R.push(0x4); // 57387a: push 4
        R.push((R.esi >>> 0)); // 57387c: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 57387d: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 573882: add esp, 0x54
        R.push(0x0); // 573885: push 0
        R.push(0xffffffff); // 573887: push -1
        R.push(0xffffffff); // 573889: push -1
        R.push(0xffffffff); // 57388b: push -1
        R.push(0x3); // 57388d: push 3
        R.push(0x4); // 57388f: push 4
        R.push((R.esi >>> 0)); // 573891: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573892: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573897: mov dx, word ptr [edi + 0x40]
        R.push(0x0); // 57389b: push 0
        R.push((R.edx >>> 0)); // 57389d: push edx
        R.push(0x1); // 57389e: push 1
        R.push(0x5); // 5738a0: push 5
        R.push(0x0); // 5738a2: push 0
        R.push(0x8); // 5738a4: push 8
        R.push(0x10); // 5738a6: push 0x10
        R.push(0x5); // 5738a8: push 5
        R.push((R.esi >>> 0)); // 5738aa: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 5738ab: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5738b0: add esp, 0x40
        R.push(0x0); // 5738b3: push 0
        R.push(0x2); // 5738b5: push 2
        R.push(0x1); // 5738b7: push 1
        R.push(0x6); // 5738b9: push 6
        R.push(0x0); // 5738bb: push 0
        R.push(0x5); // 5738bd: push 5
        R.push((R.esi >>> 0)); // 5738bf: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5738c0: call 0x68a1c0
        R.push(0x0); // 5738c5: push 0
        R.push(0x2); // 5738c7: push 2
        R.push(0x1); // 5738c9: push 1
        R.push(0x6); // 5738cb: push 6
        R.push(0x1); // 5738cd: push 1
        R.push(0x5); // 5738cf: push 5
        R.push((R.esi >>> 0)); // 5738d1: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5738d2: call 0x68a1c0
        R.push(0x0); // 5738d7: push 0
        R.push(0x2); // 5738d9: push 2
        R.push(0x2); // 5738db: push 2
        R.push(0x0); // 5738dd: push 0
        R.push(0x2); // 5738df: push 2
        R.push(0x5); // 5738e1: push 5
        R.push((R.esi >>> 0)); // 5738e3: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 5738e4: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 5738e9: add esp, 0x54
        R.push(0x0); // 5738ec: push 0
        R.push(0xffffffff); // 5738ee: push -1
        R.push(0xffffffff); // 5738f0: push -1
        R.push(0xffffffff); // 5738f2: push -1
        R.push(0x3); // 5738f4: push 3
        R.push(0x5); // 5738f6: push 5
        R.push((R.esi >>> 0)); // 5738f8: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5738f9: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5738fe: mov ax, word ptr [edi + 0x40]
        R.push(0x0); // 573902: push 0
        R.push((R.eax >>> 0)); // 573904: push eax
        R.push(0x1); // 573905: push 1
        R.push(0x5); // 573907: push 5
        R.push(0x0); // 573909: push 0
        R.push(0x8); // 57390b: push 8
        R.push(0x17); // 57390d: push 0x17
        R.push(0x6); // 57390f: push 6
        R.push((R.esi >>> 0)); // 573911: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 573912: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573917: add esp, 0x40
        R.push(0x0); // 57391a: push 0
        R.push(0x2); // 57391c: push 2
        R.push(0x1); // 57391e: push 1
        R.push(0x6); // 573920: push 6
        R.push(0x0); // 573922: push 0
        R.push(0x6); // 573924: push 6
        R.push((R.esi >>> 0)); // 573926: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573927: call 0x68a1c0
        R.push(0x0); // 57392c: push 0
        R.push(0x2); // 57392e: push 2
        R.push(0x1); // 573930: push 1
        R.push(0x6); // 573932: push 6
        R.push(0x1); // 573934: push 1
        R.push(0x6); // 573936: push 6
        R.push((R.esi >>> 0)); // 573938: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573939: call 0x68a1c0
        R.push(0x0); // 57393e: push 0
        R.push(0x2); // 573940: push 2
        R.push(0x2); // 573942: push 2
        R.push(0x0); // 573944: push 0
        R.push(0x2); // 573946: push 2
        R.push(0x6); // 573948: push 6
        R.push((R.esi >>> 0)); // 57394a: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 57394b: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 573950: add esp, 0x54
        R.push(0x0); // 573953: push 0
        R.push(0xffffffff); // 573955: push -1
        R.push(0xffffffff); // 573957: push -1
        R.push(0xffffffff); // 573959: push -1
        R.push(0x3); // 57395b: push 3
        R.push(0x6); // 57395d: push 6
        R.push((R.esi >>> 0)); // 57395f: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573960: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573965: mov cx, word ptr [edi + 0x40]
        R.push(0x0); // 573969: push 0
        R.push((R.ecx >>> 0)); // 57396b: push ecx
        R.push(0x1); // 57396c: push 1
        R.push(0x5); // 57396e: push 5
        R.push(0x0); // 573970: push 0
        R.push(0x8); // 573972: push 8
        R.push(0x1e); // 573974: push 0x1e
        R.push(0x7); // 573976: push 7
        R.push((R.esi >>> 0)); // 573978: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 573979: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57397e: add esp, 0x40
        R.push(0x0); // 573981: push 0
        R.push(0x2); // 573983: push 2
        R.push(0x1); // 573985: push 1
        R.push(0x6); // 573987: push 6
        R.push(0x0); // 573989: push 0
        R.push(0x7); // 57398b: push 7
        R.push((R.esi >>> 0)); // 57398d: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57398e: call 0x68a1c0
        R.push(0x0); // 573993: push 0
        R.push(0xffffffff); // 573995: push -1
        R.push(0xffffffff); // 573997: push -1
        R.push(0xffffffff); // 573999: push -1
        R.push(0x1); // 57399b: push 1
        R.push(0x7); // 57399d: push 7
        R.push((R.esi >>> 0)); // 57399f: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5739a0: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5739a5: mov dx, word ptr [edi + 0x40]
        R.push(0x0); // 5739a9: push 0
        R.push((R.edx >>> 0)); // 5739ab: push edx
        R.push(0x1); // 5739ac: push 1
        R.push(0x5); // 5739ae: push 5
        R.push(0x0); // 5739b0: push 0
        R.push(0x9); // 5739b2: push 9
        R.push(0xd); // 5739b4: push 0xd
        R.push(0x8); // 5739b6: push 8
        R.push((R.esi >>> 0)); // 5739b8: push esi
        R.call(0x68a160, { n: 23, thisEcx: false, calleeClean: false }); // 5739b9: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 5739be: add esp, 0x5c
        R.push(0x0); // 5739c1: push 0
        R.push(0x2); // 5739c3: push 2
        R.push(0x1); // 5739c5: push 1
        R.push(0x6); // 5739c7: push 6
        R.push(0x0); // 5739c9: push 0
        R.push(0x8); // 5739cb: push 8
        R.push((R.esi >>> 0)); // 5739cd: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5739ce: call 0x68a1c0
        R.push(0x0); // 5739d3: push 0
        R.push(0x2); // 5739d5: push 2
        R.push(0x1); // 5739d7: push 1
        R.push(0x6); // 5739d9: push 6
        R.push(0x1); // 5739db: push 1
        R.push(0x8); // 5739dd: push 8
        R.push((R.esi >>> 0)); // 5739df: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5739e0: call 0x68a1c0
        R.push(0x0); // 5739e5: push 0
        R.push(0x2); // 5739e7: push 2
        R.push(0x2); // 5739e9: push 2
        R.push(0x0); // 5739eb: push 0
        R.push(0x2); // 5739ed: push 2
        R.push(0x8); // 5739ef: push 8
        R.push((R.esi >>> 0)); // 5739f1: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 5739f2: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 5739f7: add esp, 0x54
        R.push(0x0); // 5739fa: push 0
        R.push(0xffffffff); // 5739fc: push -1
        R.push(0xffffffff); // 5739fe: push -1
        R.push(0xffffffff); // 573a00: push -1
        R.push(0x3); // 573a02: push 3
        R.push(0x8); // 573a04: push 8
        R.push((R.esi >>> 0)); // 573a06: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573a07: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573a0c: mov ax, word ptr [edi + 0x40]
        R.push(0x0); // 573a10: push 0
        R.push((R.eax >>> 0)); // 573a12: push eax
        R.push(0x1); // 573a13: push 1
        R.push(0x5); // 573a15: push 5
        R.push(0x0); // 573a17: push 0
        R.push(0x9); // 573a19: push 9
        R.push(0x15); // 573a1b: push 0x15
        R.push(0x9); // 573a1d: push 9
        R.push((R.esi >>> 0)); // 573a1f: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 573a20: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573a25: add esp, 0x40
        R.push(0x0); // 573a28: push 0
        R.push(0x2); // 573a2a: push 2
        R.push(0x1); // 573a2c: push 1
        R.push(0x6); // 573a2e: push 6
        R.push(0x0); // 573a30: push 0
        R.push(0x9); // 573a32: push 9
        R.push((R.esi >>> 0)); // 573a34: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573a35: call 0x68a1c0
        R.push(0x0); // 573a3a: push 0
        R.push(0x2); // 573a3c: push 2
        R.push(0x1); // 573a3e: push 1
        R.push(0x6); // 573a40: push 6
        R.push(0x1); // 573a42: push 1
        R.push(0x9); // 573a44: push 9
        R.push((R.esi >>> 0)); // 573a46: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573a47: call 0x68a1c0
        R.push(0x0); // 573a4c: push 0
        R.push(0x2); // 573a4e: push 2
        R.push(0x2); // 573a50: push 2
        R.push(0x0); // 573a52: push 0
        R.push(0x2); // 573a54: push 2
        R.push(0x9); // 573a56: push 9
        R.push((R.esi >>> 0)); // 573a58: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 573a59: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 573a5e: add esp, 0x54
        R.push(0x0); // 573a61: push 0
        R.push(0xffffffff); // 573a63: push -1
        R.push(0xffffffff); // 573a65: push -1
        R.push(0xffffffff); // 573a67: push -1
        R.push(0x3); // 573a69: push 3
        R.push(0x9); // 573a6b: push 9
        R.push((R.esi >>> 0)); // 573a6d: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573a6e: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573a73: mov cx, word ptr [edi + 0x40]
        R.push(0x0); // 573a77: push 0
        R.push((R.ecx >>> 0)); // 573a79: push ecx
        R.push(0x1); // 573a7a: push 1
        R.push(0x5); // 573a7c: push 5
        R.push(0x0); // 573a7e: push 0
        R.push(0x9); // 573a80: push 9
        R.push(0x1c); // 573a82: push 0x1c
        R.push(0xa); // 573a84: push 0xa
        R.push((R.esi >>> 0)); // 573a86: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 573a87: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573a8c: add esp, 0x40
        R.push(0x0); // 573a8f: push 0
        R.push(0x2); // 573a91: push 2
        R.push(0x1); // 573a93: push 1
        R.push(0x6); // 573a95: push 6
        R.push(0x0); // 573a97: push 0
        R.push(0xa); // 573a99: push 0xa
        R.push((R.esi >>> 0)); // 573a9b: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573a9c: call 0x68a1c0
        R.push(0x0); // 573aa1: push 0
        R.push(0x2); // 573aa3: push 2
        R.push(0x1); // 573aa5: push 1
        R.push(0x6); // 573aa7: push 6
        R.push(0x1); // 573aa9: push 1
        R.push(0xa); // 573aab: push 0xa
        R.push((R.esi >>> 0)); // 573aad: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573aae: call 0x68a1c0
        R.push(0x0); // 573ab3: push 0
        R.push(0x2); // 573ab5: push 2
        R.push(0x2); // 573ab7: push 2
        R.push(0x0); // 573ab9: push 0
        R.push(0x2); // 573abb: push 2
        R.push(0xa); // 573abd: push 0xa
        R.push((R.esi >>> 0)); // 573abf: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 573ac0: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 573ac5: add esp, 0x54
        R.push(0x0); // 573ac8: push 0
        R.push(0xffffffff); // 573aca: push -1
        R.push(0xffffffff); // 573acc: push -1
        R.push(0xffffffff); // 573ace: push -1
        R.push(0x3); // 573ad0: push 3
        R.push(0xa); // 573ad2: push 0xa
        R.push((R.esi >>> 0)); // 573ad4: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573ad5: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573ada: mov dx, word ptr [edi + 0x40]
        R.push(0x0); // 573ade: push 0
        R.push((R.edx >>> 0)); // 573ae0: push edx
        R.push(0x1); // 573ae1: push 1
        R.push(0x5); // 573ae3: push 5
        R.push(0x0); // 573ae5: push 0
        R.push(0xa); // 573ae7: push 0xa
        R.push(0x4); // 573ae9: push 4
        R.push(0xb); // 573aeb: push 0xb
        R.push((R.esi >>> 0)); // 573aed: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 573aee: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573af3: add esp, 0x40
        R.push(0x0); // 573af6: push 0
        R.push(0x2); // 573af8: push 2
        R.push(0x1); // 573afa: push 1
        R.push(0x6); // 573afc: push 6
        R.push(0x0); // 573afe: push 0
        R.push(0xb); // 573b00: push 0xb
        R.push((R.esi >>> 0)); // 573b02: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573b03: call 0x68a1c0
        R.push(0x0); // 573b08: push 0
        R.push(0x2); // 573b0a: push 2
        R.push(0x1); // 573b0c: push 1
        R.push(0x6); // 573b0e: push 6
        R.push(0x1); // 573b10: push 1
        R.push(0xb); // 573b12: push 0xb
        R.push((R.esi >>> 0)); // 573b14: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573b15: call 0x68a1c0
        R.push(0x0); // 573b1a: push 0
        R.push(0x2); // 573b1c: push 2
        R.push(0x2); // 573b1e: push 2
        R.push(0x0); // 573b20: push 0
        R.push(0x2); // 573b22: push 2
        R.push(0xb); // 573b24: push 0xb
        R.push((R.esi >>> 0)); // 573b26: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 573b27: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 573b2c: add esp, 0x54
        R.push(0x0); // 573b2f: push 0
        R.push(0xffffffff); // 573b31: push -1
        R.push(0xffffffff); // 573b33: push -1
        R.push(0xffffffff); // 573b35: push -1
        R.push(0x3); // 573b37: push 3
        R.push(0xb); // 573b39: push 0xb
        R.push((R.esi >>> 0)); // 573b3b: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573b3c: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573b41: mov ax, word ptr [edi + 0x40]
        R.push(0x0); // 573b45: push 0
        R.push((R.eax >>> 0)); // 573b47: push eax
        R.push(0x1); // 573b48: push 1
        R.push(0x5); // 573b4a: push 5
        R.push(0x0); // 573b4c: push 0
        R.push(0xa); // 573b4e: push 0xa
        R.push(0xb); // 573b50: push 0xb
        R.push(0xc); // 573b52: push 0xc
        R.push((R.esi >>> 0)); // 573b54: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 573b55: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573b5a: add esp, 0x40
        R.push(0x0); // 573b5d: push 0
        R.push(0x2); // 573b5f: push 2
        R.push(0x1); // 573b61: push 1
        R.push(0x6); // 573b63: push 6
        R.push(0x0); // 573b65: push 0
        R.push(0xc); // 573b67: push 0xc
        R.push((R.esi >>> 0)); // 573b69: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573b6a: call 0x68a1c0
        R.push(0x0); // 573b6f: push 0
        R.push(0x2); // 573b71: push 2
        R.push(0x1); // 573b73: push 1
        R.push(0x6); // 573b75: push 6
        R.push(0x1); // 573b77: push 1
        R.push(0xc); // 573b79: push 0xc
        R.push((R.esi >>> 0)); // 573b7b: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573b7c: call 0x68a1c0
        R.push(0x0); // 573b81: push 0
        R.push(0x2); // 573b83: push 2
        R.push(0x2); // 573b85: push 2
        R.push(0x0); // 573b87: push 0
        R.push(0x2); // 573b89: push 2
        R.push(0xc); // 573b8b: push 0xc
        R.push((R.esi >>> 0)); // 573b8d: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 573b8e: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 573b93: add esp, 0x54
        R.push(0x0); // 573b96: push 0
        R.push(0xffffffff); // 573b98: push -1
        R.push(0xffffffff); // 573b9a: push -1
        R.push(0xffffffff); // 573b9c: push -1
        R.push(0x3); // 573b9e: push 3
        R.push(0xc); // 573ba0: push 0xc
        R.push((R.esi >>> 0)); // 573ba2: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573ba3: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573ba8: mov cx, word ptr [edi + 0x40]
        R.push(0x0); // 573bac: push 0
        R.push((R.ecx >>> 0)); // 573bae: push ecx
        R.push(0x1); // 573baf: push 1
        R.push(0x5); // 573bb1: push 5
        R.push(0x0); // 573bb3: push 0
        R.push(0xa); // 573bb5: push 0xa
        R.push(0x12); // 573bb7: push 0x12
        R.push(0xd); // 573bb9: push 0xd
        R.push((R.esi >>> 0)); // 573bbb: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 573bbc: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573bc1: add esp, 0x40
        R.push(0x0); // 573bc4: push 0
        R.push(0x2); // 573bc6: push 2
        R.push(0x1); // 573bc8: push 1
        R.push(0x6); // 573bca: push 6
        R.push(0x0); // 573bcc: push 0
        R.push(0xd); // 573bce: push 0xd
        R.push((R.esi >>> 0)); // 573bd0: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573bd1: call 0x68a1c0
        R.push(0x0); // 573bd6: push 0
        R.push(0x2); // 573bd8: push 2
        R.push(0x1); // 573bda: push 1
        R.push(0x6); // 573bdc: push 6
        R.push(0x1); // 573bde: push 1
        R.push(0xd); // 573be0: push 0xd
        R.push((R.esi >>> 0)); // 573be2: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573be3: call 0x68a1c0
        R.push(0x0); // 573be8: push 0
        R.push(0x2); // 573bea: push 2
        R.push(0x2); // 573bec: push 2
        R.push(0x0); // 573bee: push 0
        R.push(0x2); // 573bf0: push 2
        R.push(0xd); // 573bf2: push 0xd
        R.push((R.esi >>> 0)); // 573bf4: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 573bf5: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 573bfa: add esp, 0x54
        R.push(0x0); // 573bfd: push 0
        R.push(0xffffffff); // 573bff: push -1
        R.push(0xffffffff); // 573c01: push -1
        R.push(0xffffffff); // 573c03: push -1
        R.push(0x3); // 573c05: push 3
        R.push(0xd); // 573c07: push 0xd
        R.push((R.esi >>> 0)); // 573c09: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573c0a: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573c0f: mov dx, word ptr [edi + 0x40]
        R.push(0x0); // 573c13: push 0
        R.push((R.edx >>> 0)); // 573c15: push edx
        R.push(0x1); // 573c16: push 1
        R.push(0x5); // 573c18: push 5
        R.push(0x0); // 573c1a: push 0
        R.push(0xa); // 573c1c: push 0xa
        R.push(0x19); // 573c1e: push 0x19
        R.push(0xe); // 573c20: push 0xe
        R.push((R.esi >>> 0)); // 573c22: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 573c23: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573c28: add esp, 0x40
        R.push(0x0); // 573c2b: push 0
        R.push(0x2); // 573c2d: push 2
        R.push(0x1); // 573c2f: push 1
        R.push(0x6); // 573c31: push 6
        R.push(0x0); // 573c33: push 0
        R.push(0xe); // 573c35: push 0xe
        R.push((R.esi >>> 0)); // 573c37: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573c38: call 0x68a1c0
        R.push(0x0); // 573c3d: push 0
        R.push(0x2); // 573c3f: push 2
        R.push(0x1); // 573c41: push 1
        R.push(0x6); // 573c43: push 6
        R.push(0x1); // 573c45: push 1
        R.push(0xe); // 573c47: push 0xe
        R.push((R.esi >>> 0)); // 573c49: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573c4a: call 0x68a1c0
        R.push(0x0); // 573c4f: push 0
        R.push(0x2); // 573c51: push 2
        R.push(0x2); // 573c53: push 2
        R.push(0x0); // 573c55: push 0
        R.push(0x2); // 573c57: push 2
        R.push(0xe); // 573c59: push 0xe
        R.push((R.esi >>> 0)); // 573c5b: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 573c5c: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 573c61: add esp, 0x54
        R.push(0x0); // 573c64: push 0
        R.push(0xffffffff); // 573c66: push -1
        R.push(0xffffffff); // 573c68: push -1
        R.push(0xffffffff); // 573c6a: push -1
        R.push(0x3); // 573c6c: push 3
        R.push(0xe); // 573c6e: push 0xe
        R.push((R.esi >>> 0)); // 573c70: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573c71: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573c76: mov ax, word ptr [edi + 0x40]
        R.push(0x0); // 573c7a: push 0
        R.push((R.eax >>> 0)); // 573c7c: push eax
        R.push(0x1); // 573c7d: push 1
        R.push(0x5); // 573c7f: push 5
        R.push(0x0); // 573c81: push 0
        R.push(0xb); // 573c83: push 0xb
        R.push(0x2); // 573c85: push 2
        R.push(0xf); // 573c87: push 0xf
        R.push((R.esi >>> 0)); // 573c89: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 573c8a: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573c8f: add esp, 0x40
        R.push(0x0); // 573c92: push 0
        R.push(0x2); // 573c94: push 2
        R.push(0x1); // 573c96: push 1
        R.push(0x6); // 573c98: push 6
        R.push(0x0); // 573c9a: push 0
        R.push(0xf); // 573c9c: push 0xf
        R.push((R.esi >>> 0)); // 573c9e: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573c9f: call 0x68a1c0
        R.push(0x0); // 573ca4: push 0
        R.push(0x2); // 573ca6: push 2
        R.push(0x1); // 573ca8: push 1
        R.push(0x6); // 573caa: push 6
        R.push(0x1); // 573cac: push 1
        R.push(0xf); // 573cae: push 0xf
        R.push((R.esi >>> 0)); // 573cb0: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573cb1: call 0x68a1c0
        R.push(0x0); // 573cb6: push 0
        R.push(0x2); // 573cb8: push 2
        R.push(0x2); // 573cba: push 2
        R.push(0x0); // 573cbc: push 0
        R.push(0x2); // 573cbe: push 2
        R.push(0xf); // 573cc0: push 0xf
        R.push((R.esi >>> 0)); // 573cc2: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 573cc3: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 573cc8: add esp, 0x54
        R.push(0x0); // 573ccb: push 0
        R.push(0xffffffff); // 573ccd: push -1
        R.push(0xffffffff); // 573ccf: push -1
        R.push(0xffffffff); // 573cd1: push -1
        R.push(0x3); // 573cd3: push 3
        R.push(0xf); // 573cd5: push 0xf
        R.push((R.esi >>> 0)); // 573cd7: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573cd8: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573cdd: mov cx, word ptr [edi + 0x40]
        R.push(0x0); // 573ce1: push 0
        R.push((R.ecx >>> 0)); // 573ce3: push ecx
        R.push(0x1); // 573ce4: push 1
        R.push(0x5); // 573ce6: push 5
        R.push(0x0); // 573ce8: push 0
        R.push(0xb); // 573cea: push 0xb
        R.push(0x9); // 573cec: push 9
        R.push(0x10); // 573cee: push 0x10
        R.push((R.esi >>> 0)); // 573cf0: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 573cf1: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573cf6: add esp, 0x40
        R.push(0x0); // 573cf9: push 0
        R.push(0x2); // 573cfb: push 2
        R.push(0x1); // 573cfd: push 1
        R.push(0x6); // 573cff: push 6
        R.push(0x0); // 573d01: push 0
        R.push(0x10); // 573d03: push 0x10
        R.push((R.esi >>> 0)); // 573d05: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573d06: call 0x68a1c0
        R.push(0x0); // 573d0b: push 0
        R.push(0x2); // 573d0d: push 2
        R.push(0x1); // 573d0f: push 1
        R.push(0x6); // 573d11: push 6
        R.push(0x1); // 573d13: push 1
        R.push(0x10); // 573d15: push 0x10
        R.push((R.esi >>> 0)); // 573d17: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573d18: call 0x68a1c0
        R.push(0x0); // 573d1d: push 0
        R.push(0x2); // 573d1f: push 2
        R.push(0x2); // 573d21: push 2
        R.push(0x0); // 573d23: push 0
        R.push(0x2); // 573d25: push 2
        R.push(0x10); // 573d27: push 0x10
        R.push((R.esi >>> 0)); // 573d29: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 573d2a: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 573d2f: add esp, 0x54
        R.push(0x0); // 573d32: push 0
        R.push(0xffffffff); // 573d34: push -1
        R.push(0xffffffff); // 573d36: push -1
        R.push(0xffffffff); // 573d38: push -1
        R.push(0x3); // 573d3a: push 3
        R.push(0x10); // 573d3c: push 0x10
        R.push((R.esi >>> 0)); // 573d3e: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573d3f: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573d44: mov dx, word ptr [edi + 0x40]
        R.push(0x0); // 573d48: push 0
        R.push((R.edx >>> 0)); // 573d4a: push edx
        R.push(0x1); // 573d4b: push 1
        R.push(0x5); // 573d4d: push 5
        R.push(0x0); // 573d4f: push 0
        R.push(0xb); // 573d51: push 0xb
        R.push(0x10); // 573d53: push 0x10
        R.push(0x11); // 573d55: push 0x11
        R.push((R.esi >>> 0)); // 573d57: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 573d58: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573d5d: add esp, 0x40
        R.push(0x0); // 573d60: push 0
        R.push(0x2); // 573d62: push 2
        R.push(0x1); // 573d64: push 1
        R.push(0x6); // 573d66: push 6
        R.push(0x0); // 573d68: push 0
        R.push(0x11); // 573d6a: push 0x11
        R.push((R.esi >>> 0)); // 573d6c: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573d6d: call 0x68a1c0
        R.push(0x0); // 573d72: push 0
        R.push(0x2); // 573d74: push 2
        R.push(0x1); // 573d76: push 1
        R.push(0x6); // 573d78: push 6
        R.push(0x1); // 573d7a: push 1
        R.push(0x11); // 573d7c: push 0x11
        R.push((R.esi >>> 0)); // 573d7e: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 573d7f: call 0x68a1c0
        R.push(0x0); // 573d84: push 0
        R.push(0x2); // 573d86: push 2
        R.push(0x2); // 573d88: push 2
        R.push(0x0); // 573d8a: push 0
        R.push(0x2); // 573d8c: push 2
        R.push(0x11); // 573d8e: push 0x11
        R.push((R.esi >>> 0)); // 573d90: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 573d91: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 573d96: add esp, 0x54
        R.push(0x0); // 573d99: push 0
        R.push(0xffffffff); // 573d9b: push -1
        R.push(0xffffffff); // 573d9d: push -1
        R.push(0xffffffff); // 573d9f: push -1
        R.push(0x3); // 573da1: push 3
        R.push(0x11); // 573da3: push 0x11
        R.push((R.esi >>> 0)); // 573da5: push esi
        R.call(0x68a1c0, { n: 7, thisEcx: false, calleeClean: false }); // 573da6: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573dab: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 573daf: add esp, 0x1c
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 573db2: lea ecx, [esp + 8]
        R.push(0xffffffff); // 573db6: push -1
        R.push((R.eax >>> 0)); // 573db8: push eax
        R.push(0xb); // 573db9: push 0xb
        R.push(0x1); // 573dbb: push 1
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 573dbd: call 0x549f70
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x451) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573dc2: mov cx, word ptr [esi + 0x451]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 573dc9: sub cx, word ptr [eax]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 573dcc: inc ecx
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 573dcd: movsx eax, cx
        R.eax = (R.add((R.eax >>> 0), 0xfffffff3, 32)) | 0; // 573dd0: add eax, -0xd
        R.sub((R.eax >>> 0), 0x6, 32); // 573dd3: cmp eax, 6
        if (!R.cBE) { pc = 0x57430e; continue; } // 573dd6: ja 0x57430e
        pc = 0x573ddc; continue;
      case 0x573ddc:
        pc = [0x573de3, 0x573ea0, 0x573f5d, 0x57401a, 0x5740d7, 0x574194, 0x574251][R.eax >>> 0]; continue; // 573ddc: jmp dword ptr [eax*4 + 0x5749fc]
      case 0x573de3:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573de3: mov dx, word ptr [edi + 0x40]
        R.push(0x0); // 573de7: push 0
        R.push((R.edx >>> 0)); // 573de9: push edx
        R.push(0x1); // 573dea: push 1
        R.push(0xffffffff); // 573dec: push -1
        R.push(0x0); // 573dee: push 0
        R.push(0xb); // 573df0: push 0xb
        R.push(0x14); // 573df2: push 0x14
        R.push(0x12); // 573df4: push 0x12
        R.push((R.esi >>> 0)); // 573df6: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 573df7: call 0x68a160
        R.push(0x0); // 573dfc: push 0
        R.push(0xffffffff); // 573dfe: push -1
        R.push(0xffffffff); // 573e00: push -1
        R.push(0xffffffff); // 573e02: push -1
        R.push(0x0); // 573e04: push 0
        R.push(0x12); // 573e06: push 0x12
        R.push((R.esi >>> 0)); // 573e08: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 573e09: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573e0e: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573e12: add esp, 0x40
        R.push(0x0); // 573e15: push 0
        R.push((R.eax >>> 0)); // 573e17: push eax
        R.push(0x1); // 573e18: push 1
        R.push(0xffffffff); // 573e1a: push -1
        R.push(0x0); // 573e1c: push 0
        R.push(0xb); // 573e1e: push 0xb
        R.push(0x1b); // 573e20: push 0x1b
        R.push(0x13); // 573e22: push 0x13
        R.push((R.esi >>> 0)); // 573e24: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 573e25: call 0x68a160
        R.push(0x0); // 573e2a: push 0
        R.push(0xffffffff); // 573e2c: push -1
        R.push(0xffffffff); // 573e2e: push -1
        R.push(0xffffffff); // 573e30: push -1
        R.push(0x0); // 573e32: push 0
        R.push(0x13); // 573e34: push 0x13
        R.push((R.esi >>> 0)); // 573e36: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 573e37: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573e3c: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573e40: add esp, 0x40
        R.push(0x0); // 573e43: push 0
        R.push((R.ecx >>> 0)); // 573e45: push ecx
        R.push(0x2); // 573e46: push 2
        R.push(0xffffffff); // 573e48: push -1
        R.push(0x0); // 573e4a: push 0
        R.push(0xb); // 573e4c: push 0xb
        R.push(0x1e); // 573e4e: push 0x1e
        R.push(0x14); // 573e50: push 0x14
        R.push((R.esi >>> 0)); // 573e52: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 573e53: call 0x68a160
        R.push(0x0); // 573e58: push 0
        R.push(0xffffffff); // 573e5a: push -1
        R.push(0xffffffff); // 573e5c: push -1
        R.push(0xffffffff); // 573e5e: push -1
        R.push(0x0); // 573e60: push 0
        R.push(0x14); // 573e62: push 0x14
        R.push((R.esi >>> 0)); // 573e64: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 573e65: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573e6a: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573e6e: add esp, 0x40
        R.push(0x0); // 573e71: push 0
        R.push((R.edx >>> 0)); // 573e73: push edx
        R.push(0x1); // 573e74: push 1
        R.push(0xffffffff); // 573e76: push -1
        R.push(0x1); // 573e78: push 1
        R.push(0x0); // 573e7a: push 0
        R.push(0x3); // 573e7c: push 3
        R.push(0x15); // 573e7e: push 0x15
        R.push((R.esi >>> 0)); // 573e80: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 573e81: call 0x68a160
        R.push(0x0); // 573e86: push 0
        R.push(0xffffffff); // 573e88: push -1
        R.push(0xffffffff); // 573e8a: push -1
        R.push(0xffffffff); // 573e8c: push -1
        R.push(0x0); // 573e8e: push 0
        R.push(0x15); // 573e90: push 0x15
        R.push((R.esi >>> 0)); // 573e92: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 573e93: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573e98: add esp, 0x40
        pc = 0x574429; continue; // 573e9b: jmp 0x574429
      case 0x573ea0:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573ea0: mov ax, word ptr [edi + 0x40]
        R.push(0x0); // 573ea4: push 0
        R.push((R.eax >>> 0)); // 573ea6: push eax
        R.push(0x1); // 573ea7: push 1
        R.push(0xffffffff); // 573ea9: push -1
        R.push(0x0); // 573eab: push 0
        R.push(0xb); // 573ead: push 0xb
        R.push(0x15); // 573eaf: push 0x15
        R.push(0x12); // 573eb1: push 0x12
        R.push((R.esi >>> 0)); // 573eb3: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 573eb4: call 0x68a160
        R.push(0x0); // 573eb9: push 0
        R.push(0xffffffff); // 573ebb: push -1
        R.push(0xffffffff); // 573ebd: push -1
        R.push(0xffffffff); // 573ebf: push -1
        R.push(0x0); // 573ec1: push 0
        R.push(0x12); // 573ec3: push 0x12
        R.push((R.esi >>> 0)); // 573ec5: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 573ec6: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573ecb: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573ecf: add esp, 0x40
        R.push(0x0); // 573ed2: push 0
        R.push((R.ecx >>> 0)); // 573ed4: push ecx
        R.push(0x1); // 573ed5: push 1
        R.push(0xffffffff); // 573ed7: push -1
        R.push(0x0); // 573ed9: push 0
        R.push(0xb); // 573edb: push 0xb
        R.push(0x1a); // 573edd: push 0x1a
        R.push(0x13); // 573edf: push 0x13
        R.push((R.esi >>> 0)); // 573ee1: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 573ee2: call 0x68a160
        R.push(0x0); // 573ee7: push 0
        R.push(0xffffffff); // 573ee9: push -1
        R.push(0xffffffff); // 573eeb: push -1
        R.push(0xffffffff); // 573eed: push -1
        R.push(0x0); // 573eef: push 0
        R.push(0x13); // 573ef1: push 0x13
        R.push((R.esi >>> 0)); // 573ef3: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 573ef4: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573ef9: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573efd: add esp, 0x40
        R.push(0x0); // 573f00: push 0
        R.push((R.edx >>> 0)); // 573f02: push edx
        R.push(0x1); // 573f03: push 1
        R.push(0xffffffff); // 573f05: push -1
        R.push(0x0); // 573f07: push 0
        R.push(0xb); // 573f09: push 0xb
        R.push(0x1c); // 573f0b: push 0x1c
        R.push(0x14); // 573f0d: push 0x14
        R.push((R.esi >>> 0)); // 573f0f: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 573f10: call 0x68a160
        R.push(0x0); // 573f15: push 0
        R.push(0xffffffff); // 573f17: push -1
        R.push(0xffffffff); // 573f19: push -1
        R.push(0xffffffff); // 573f1b: push -1
        R.push(0x0); // 573f1d: push 0
        R.push(0x14); // 573f1f: push 0x14
        R.push((R.esi >>> 0)); // 573f21: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 573f22: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573f27: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573f2b: add esp, 0x40
        R.push(0x0); // 573f2e: push 0
        R.push((R.eax >>> 0)); // 573f30: push eax
        R.push(0x1); // 573f31: push 1
        R.push(0xffffffff); // 573f33: push -1
        R.push(0x1); // 573f35: push 1
        R.push(0x0); // 573f37: push 0
        R.push(0x1); // 573f39: push 1
        R.push(0x15); // 573f3b: push 0x15
        R.push((R.esi >>> 0)); // 573f3d: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 573f3e: call 0x68a160
        R.push(0x0); // 573f43: push 0
        R.push(0xffffffff); // 573f45: push -1
        R.push(0xffffffff); // 573f47: push -1
        R.push(0xffffffff); // 573f49: push -1
        R.push(0x0); // 573f4b: push 0
        R.push(0x15); // 573f4d: push 0x15
        R.push((R.esi >>> 0)); // 573f4f: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 573f50: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573f55: add esp, 0x40
        pc = 0x574429; continue; // 573f58: jmp 0x574429
      case 0x573f5d:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573f5d: mov cx, word ptr [edi + 0x40]
        R.push(0x0); // 573f61: push 0
        R.push((R.ecx >>> 0)); // 573f63: push ecx
        R.push(0x1); // 573f64: push 1
        R.push(0xffffffff); // 573f66: push -1
        R.push(0x0); // 573f68: push 0
        R.push(0xb); // 573f6a: push 0xb
        R.push(0x16); // 573f6c: push 0x16
        R.push(0x12); // 573f6e: push 0x12
        R.push((R.esi >>> 0)); // 573f70: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 573f71: call 0x68a160
        R.push(0x0); // 573f76: push 0
        R.push(0xffffffff); // 573f78: push -1
        R.push(0xffffffff); // 573f7a: push -1
        R.push(0xffffffff); // 573f7c: push -1
        R.push(0x0); // 573f7e: push 0
        R.push(0x12); // 573f80: push 0x12
        R.push((R.esi >>> 0)); // 573f82: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 573f83: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573f88: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573f8c: add esp, 0x40
        R.push(0x0); // 573f8f: push 0
        R.push((R.edx >>> 0)); // 573f91: push edx
        R.push(0x1); // 573f92: push 1
        R.push(0xffffffff); // 573f94: push -1
        R.push(0x0); // 573f96: push 0
        R.push(0xb); // 573f98: push 0xb
        R.push(0x1a); // 573f9a: push 0x1a
        R.push(0x13); // 573f9c: push 0x13
        R.push((R.esi >>> 0)); // 573f9e: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 573f9f: call 0x68a160
        R.push(0x0); // 573fa4: push 0
        R.push(0xffffffff); // 573fa6: push -1
        R.push(0xffffffff); // 573fa8: push -1
        R.push(0xffffffff); // 573faa: push -1
        R.push(0x0); // 573fac: push 0
        R.push(0x13); // 573fae: push 0x13
        R.push((R.esi >>> 0)); // 573fb0: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 573fb1: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573fb6: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573fba: add esp, 0x40
        R.push(0x0); // 573fbd: push 0
        R.push((R.eax >>> 0)); // 573fbf: push eax
        R.push(0x1); // 573fc0: push 1
        R.push(0xffffffff); // 573fc2: push -1
        R.push(0x0); // 573fc4: push 0
        R.push(0xb); // 573fc6: push 0xb
        R.push(0x1d); // 573fc8: push 0x1d
        R.push(0x14); // 573fca: push 0x14
        R.push((R.esi >>> 0)); // 573fcc: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 573fcd: call 0x68a160
        R.push(0x0); // 573fd2: push 0
        R.push(0xffffffff); // 573fd4: push -1
        R.push(0xffffffff); // 573fd6: push -1
        R.push(0xffffffff); // 573fd8: push -1
        R.push(0x0); // 573fda: push 0
        R.push(0x14); // 573fdc: push 0x14
        R.push((R.esi >>> 0)); // 573fde: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 573fdf: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 573fe4: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 573fe8: add esp, 0x40
        R.push(0x0); // 573feb: push 0
        R.push((R.ecx >>> 0)); // 573fed: push ecx
        R.push(0x1); // 573fee: push 1
        R.push(0xffffffff); // 573ff0: push -1
        R.push(0x1); // 573ff2: push 1
        R.push(0x0); // 573ff4: push 0
        R.push(0x1); // 573ff6: push 1
        R.push(0x15); // 573ff8: push 0x15
        R.push((R.esi >>> 0)); // 573ffa: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 573ffb: call 0x68a160
        R.push(0x0); // 574000: push 0
        R.push(0xffffffff); // 574002: push -1
        R.push(0xffffffff); // 574004: push -1
        R.push(0xffffffff); // 574006: push -1
        R.push(0x0); // 574008: push 0
        R.push(0x15); // 57400a: push 0x15
        R.push((R.esi >>> 0)); // 57400c: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57400d: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 574012: add esp, 0x40
        pc = 0x574429; continue; // 574015: jmp 0x574429
      case 0x57401a:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57401a: mov dx, word ptr [edi + 0x40]
        R.push(0x0); // 57401e: push 0
        R.push((R.edx >>> 0)); // 574020: push edx
        R.push(0x1); // 574021: push 1
        R.push(0xffffffff); // 574023: push -1
        R.push(0x0); // 574025: push 0
        R.push(0xb); // 574027: push 0xb
        R.push(0x17); // 574029: push 0x17
        R.push(0x12); // 57402b: push 0x12
        R.push((R.esi >>> 0)); // 57402d: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57402e: call 0x68a160
        R.push(0x0); // 574033: push 0
        R.push(0xffffffff); // 574035: push -1
        R.push(0xffffffff); // 574037: push -1
        R.push(0xffffffff); // 574039: push -1
        R.push(0x0); // 57403b: push 0
        R.push(0x12); // 57403d: push 0x12
        R.push((R.esi >>> 0)); // 57403f: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 574040: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 574045: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 574049: add esp, 0x40
        R.push(0x0); // 57404c: push 0
        R.push((R.eax >>> 0)); // 57404e: push eax
        R.push(0x1); // 57404f: push 1
        R.push(0xffffffff); // 574051: push -1
        R.push(0x0); // 574053: push 0
        R.push(0xb); // 574055: push 0xb
        R.push(0x1a); // 574057: push 0x1a
        R.push(0x13); // 574059: push 0x13
        R.push((R.esi >>> 0)); // 57405b: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57405c: call 0x68a160
        R.push(0x0); // 574061: push 0
        R.push(0xffffffff); // 574063: push -1
        R.push(0xffffffff); // 574065: push -1
        R.push(0xffffffff); // 574067: push -1
        R.push(0x0); // 574069: push 0
        R.push(0x13); // 57406b: push 0x13
        R.push((R.esi >>> 0)); // 57406d: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57406e: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 574073: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 574077: add esp, 0x40
        R.push(0x0); // 57407a: push 0
        R.push((R.ecx >>> 0)); // 57407c: push ecx
        R.push(0x1); // 57407d: push 1
        R.push(0xffffffff); // 57407f: push -1
        R.push(0x0); // 574081: push 0
        R.push(0xb); // 574083: push 0xb
        R.push(0x1e); // 574085: push 0x1e
        R.push(0x14); // 574087: push 0x14
        R.push((R.esi >>> 0)); // 574089: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57408a: call 0x68a160
        R.push(0x0); // 57408f: push 0
        R.push(0xffffffff); // 574091: push -1
        R.push(0xffffffff); // 574093: push -1
        R.push(0xffffffff); // 574095: push -1
        R.push(0x0); // 574097: push 0
        R.push(0x14); // 574099: push 0x14
        R.push((R.esi >>> 0)); // 57409b: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57409c: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5740a1: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5740a5: add esp, 0x40
        R.push(0x0); // 5740a8: push 0
        R.push((R.edx >>> 0)); // 5740aa: push edx
        R.push(0x1); // 5740ab: push 1
        R.push(0xffffffff); // 5740ad: push -1
        R.push(0x1); // 5740af: push 1
        R.push(0x0); // 5740b1: push 0
        R.push(0x1); // 5740b3: push 1
        R.push(0x15); // 5740b5: push 0x15
        R.push((R.esi >>> 0)); // 5740b7: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5740b8: call 0x68a160
        R.push(0x0); // 5740bd: push 0
        R.push(0xffffffff); // 5740bf: push -1
        R.push(0xffffffff); // 5740c1: push -1
        R.push(0xffffffff); // 5740c3: push -1
        R.push(0x0); // 5740c5: push 0
        R.push(0x15); // 5740c7: push 0x15
        R.push((R.esi >>> 0)); // 5740c9: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5740ca: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5740cf: add esp, 0x40
        pc = 0x574429; continue; // 5740d2: jmp 0x574429
      case 0x5740d7:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5740d7: mov ax, word ptr [edi + 0x40]
        R.push(0x0); // 5740db: push 0
        R.push((R.eax >>> 0)); // 5740dd: push eax
        R.push(0x2); // 5740de: push 2
        R.push(0xffffffff); // 5740e0: push -1
        R.push(0x0); // 5740e2: push 0
        R.push(0xb); // 5740e4: push 0xb
        R.push(0x15); // 5740e6: push 0x15
        R.push(0x12); // 5740e8: push 0x12
        R.push((R.esi >>> 0)); // 5740ea: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5740eb: call 0x68a160
        R.push(0x0); // 5740f0: push 0
        R.push(0xffffffff); // 5740f2: push -1
        R.push(0xffffffff); // 5740f4: push -1
        R.push(0xffffffff); // 5740f6: push -1
        R.push(0x0); // 5740f8: push 0
        R.push(0x12); // 5740fa: push 0x12
        R.push((R.esi >>> 0)); // 5740fc: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5740fd: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 574102: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 574106: add esp, 0x40
        R.push(0x0); // 574109: push 0
        R.push((R.ecx >>> 0)); // 57410b: push ecx
        R.push(0x1); // 57410c: push 1
        R.push(0xffffffff); // 57410e: push -1
        R.push(0x0); // 574110: push 0
        R.push(0xb); // 574112: push 0xb
        R.push(0x1a); // 574114: push 0x1a
        R.push(0x13); // 574116: push 0x13
        R.push((R.esi >>> 0)); // 574118: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 574119: call 0x68a160
        R.push(0x0); // 57411e: push 0
        R.push(0xffffffff); // 574120: push -1
        R.push(0xffffffff); // 574122: push -1
        R.push(0xffffffff); // 574124: push -1
        R.push(0x0); // 574126: push 0
        R.push(0x13); // 574128: push 0x13
        R.push((R.esi >>> 0)); // 57412a: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57412b: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 574130: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 574134: add esp, 0x40
        R.push(0x0); // 574137: push 0
        R.push((R.edx >>> 0)); // 574139: push edx
        R.push(0x1); // 57413a: push 1
        R.push(0xffffffff); // 57413c: push -1
        R.push(0x0); // 57413e: push 0
        R.push(0xb); // 574140: push 0xb
        R.push(0x1f); // 574142: push 0x1f
        R.push(0x14); // 574144: push 0x14
        R.push((R.esi >>> 0)); // 574146: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 574147: call 0x68a160
        R.push(0x0); // 57414c: push 0
        R.push(0xffffffff); // 57414e: push -1
        R.push(0xffffffff); // 574150: push -1
        R.push(0xffffffff); // 574152: push -1
        R.push(0x0); // 574154: push 0
        R.push(0x14); // 574156: push 0x14
        R.push((R.esi >>> 0)); // 574158: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 574159: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57415e: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 574162: add esp, 0x40
        R.push(0x0); // 574165: push 0
        R.push((R.eax >>> 0)); // 574167: push eax
        R.push(0x2); // 574168: push 2
        R.push(0xffffffff); // 57416a: push -1
        R.push(0x1); // 57416c: push 1
        R.push(0x0); // 57416e: push 0
        R.push(0x4); // 574170: push 4
        R.push(0x15); // 574172: push 0x15
        R.push((R.esi >>> 0)); // 574174: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 574175: call 0x68a160
        R.push(0x0); // 57417a: push 0
        R.push(0xffffffff); // 57417c: push -1
        R.push(0xffffffff); // 57417e: push -1
        R.push(0xffffffff); // 574180: push -1
        R.push(0x0); // 574182: push 0
        R.push(0x15); // 574184: push 0x15
        R.push((R.esi >>> 0)); // 574186: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 574187: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57418c: add esp, 0x40
        pc = 0x574429; continue; // 57418f: jmp 0x574429
      case 0x574194:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 574194: mov cx, word ptr [edi + 0x40]
        R.push(0x0); // 574198: push 0
        R.push((R.ecx >>> 0)); // 57419a: push ecx
        R.push(0x2); // 57419b: push 2
        R.push(0xffffffff); // 57419d: push -1
        R.push(0x0); // 57419f: push 0
        R.push(0xb); // 5741a1: push 0xb
        R.push(0x16); // 5741a3: push 0x16
        R.push(0x12); // 5741a5: push 0x12
        R.push((R.esi >>> 0)); // 5741a7: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5741a8: call 0x68a160
        R.push(0x0); // 5741ad: push 0
        R.push(0xffffffff); // 5741af: push -1
        R.push(0xffffffff); // 5741b1: push -1
        R.push(0xffffffff); // 5741b3: push -1
        R.push(0x0); // 5741b5: push 0
        R.push(0x12); // 5741b7: push 0x12
        R.push((R.esi >>> 0)); // 5741b9: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5741ba: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5741bf: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5741c3: add esp, 0x40
        R.push(0x0); // 5741c6: push 0
        R.push((R.edx >>> 0)); // 5741c8: push edx
        R.push(0x1); // 5741c9: push 1
        R.push(0xffffffff); // 5741cb: push -1
        R.push(0x0); // 5741cd: push 0
        R.push(0xb); // 5741cf: push 0xb
        R.push(0x1a); // 5741d1: push 0x1a
        R.push(0x13); // 5741d3: push 0x13
        R.push((R.esi >>> 0)); // 5741d5: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5741d6: call 0x68a160
        R.push(0x0); // 5741db: push 0
        R.push(0xffffffff); // 5741dd: push -1
        R.push(0xffffffff); // 5741df: push -1
        R.push(0xffffffff); // 5741e1: push -1
        R.push(0x0); // 5741e3: push 0
        R.push(0x13); // 5741e5: push 0x13
        R.push((R.esi >>> 0)); // 5741e7: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5741e8: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5741ed: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5741f1: add esp, 0x40
        R.push(0x0); // 5741f4: push 0
        R.push((R.eax >>> 0)); // 5741f6: push eax
        R.push(0x2); // 5741f7: push 2
        R.push(0xffffffff); // 5741f9: push -1
        R.push(0x0); // 5741fb: push 0
        R.push(0xb); // 5741fd: push 0xb
        R.push(0x1c); // 5741ff: push 0x1c
        R.push(0x14); // 574201: push 0x14
        R.push((R.esi >>> 0)); // 574203: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 574204: call 0x68a160
        R.push(0x0); // 574209: push 0
        R.push(0xffffffff); // 57420b: push -1
        R.push(0xffffffff); // 57420d: push -1
        R.push(0xffffffff); // 57420f: push -1
        R.push(0x0); // 574211: push 0
        R.push(0x14); // 574213: push 0x14
        R.push((R.esi >>> 0)); // 574215: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 574216: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57421b: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57421f: add esp, 0x40
        R.push(0x0); // 574222: push 0
        R.push((R.ecx >>> 0)); // 574224: push ecx
        R.push(0x1); // 574225: push 1
        R.push(0xffffffff); // 574227: push -1
        R.push(0x1); // 574229: push 1
        R.push(0x0); // 57422b: push 0
        R.push(0x1); // 57422d: push 1
        R.push(0x15); // 57422f: push 0x15
        R.push((R.esi >>> 0)); // 574231: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 574232: call 0x68a160
        R.push(0x0); // 574237: push 0
        R.push(0xffffffff); // 574239: push -1
        R.push(0xffffffff); // 57423b: push -1
        R.push(0xffffffff); // 57423d: push -1
        R.push(0x0); // 57423f: push 0
        R.push(0x15); // 574241: push 0x15
        R.push((R.esi >>> 0)); // 574243: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 574244: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 574249: add esp, 0x40
        pc = 0x574429; continue; // 57424c: jmp 0x574429
      case 0x574251:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 574251: mov dx, word ptr [edi + 0x40]
        R.push(0x0); // 574255: push 0
        R.push((R.edx >>> 0)); // 574257: push edx
        R.push(0x1); // 574258: push 1
        R.push(0xffffffff); // 57425a: push -1
        R.push(0x0); // 57425c: push 0
        R.push(0xb); // 57425e: push 0xb
        R.push(0x1a); // 574260: push 0x1a
        R.push(0x12); // 574262: push 0x12
        R.push((R.esi >>> 0)); // 574264: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 574265: call 0x68a160
        R.push(0x0); // 57426a: push 0
        R.push(0xffffffff); // 57426c: push -1
        R.push(0xffffffff); // 57426e: push -1
        R.push(0xffffffff); // 574270: push -1
        R.push(0x0); // 574272: push 0
        R.push(0x12); // 574274: push 0x12
        R.push((R.esi >>> 0)); // 574276: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 574277: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57427c: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 574280: add esp, 0x40
        R.push(0x0); // 574283: push 0
        R.push((R.eax >>> 0)); // 574285: push eax
        R.push(0x2); // 574286: push 2
        R.push(0xffffffff); // 574288: push -1
        R.push(0x0); // 57428a: push 0
        R.push(0xb); // 57428c: push 0xb
        R.push(0x1c); // 57428e: push 0x1c
        R.push(0x13); // 574290: push 0x13
        R.push((R.esi >>> 0)); // 574292: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 574293: call 0x68a160
        R.push(0x0); // 574298: push 0
        R.push(0xffffffff); // 57429a: push -1
        R.push(0xffffffff); // 57429c: push -1
        R.push(0xffffffff); // 57429e: push -1
        R.push(0x0); // 5742a0: push 0
        R.push(0x13); // 5742a2: push 0x13
        R.push((R.esi >>> 0)); // 5742a4: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5742a5: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5742aa: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5742ae: add esp, 0x40
        R.push(0x0); // 5742b1: push 0
        R.push((R.ecx >>> 0)); // 5742b3: push ecx
        R.push(0x1); // 5742b4: push 1
        R.push(0xffffffff); // 5742b6: push -1
        R.push(0x1); // 5742b8: push 1
        R.push(0x0); // 5742ba: push 0
        R.push(0x2); // 5742bc: push 2
        R.push(0x14); // 5742be: push 0x14
        R.push((R.esi >>> 0)); // 5742c0: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5742c1: call 0x68a160
        R.push(0x0); // 5742c6: push 0
        R.push(0xffffffff); // 5742c8: push -1
        R.push(0xffffffff); // 5742ca: push -1
        R.push(0xffffffff); // 5742cc: push -1
        R.push(0x0); // 5742ce: push 0
        R.push(0x14); // 5742d0: push 0x14
        R.push((R.esi >>> 0)); // 5742d2: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5742d3: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5742d8: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5742dc: add esp, 0x40
        R.push(0x0); // 5742df: push 0
        R.push((R.edx >>> 0)); // 5742e1: push edx
        R.push(0x2); // 5742e2: push 2
        R.push(0xffffffff); // 5742e4: push -1
        R.push(0x1); // 5742e6: push 1
        R.push(0x0); // 5742e8: push 0
        R.push(0x5); // 5742ea: push 5
        R.push(0x15); // 5742ec: push 0x15
        R.push((R.esi >>> 0)); // 5742ee: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5742ef: call 0x68a160
        R.push(0x0); // 5742f4: push 0
        R.push(0xffffffff); // 5742f6: push -1
        R.push(0xffffffff); // 5742f8: push -1
        R.push(0xffffffff); // 5742fa: push -1
        R.push(0x0); // 5742fc: push 0
        R.push(0x15); // 5742fe: push 0x15
        R.push((R.esi >>> 0)); // 574300: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 574301: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 574306: add esp, 0x40
        pc = 0x574429; continue; // 574309: jmp 0x574429
      case 0x57430e:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 57430e: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 574315: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 574319: push eax
        R.push((R.ecx >>> 0)); // 57431a: push ecx
        R.push(0x0); // 57431b: push 0
        R.push(0x0); // 57431d: push 0
        R.push(0x9c43b0); // 57431f: push 0x9c43b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 574324: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 574329: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 57432c: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 574333: lea eax, [esp + 0x10]
        R.push(0x173); // 574337: push 0x173
        R.push((R.edx >>> 0)); // 57433c: push edx
        R.push((R.eax >>> 0)); // 57433d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57433e: call 0x90d130
        R.push((R.eax >>> 0)); // 574343: push eax
        R.push(0x9870e8); // 574344: push 0x9870e8
        R.push(0xae24d0); // 574349: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57434e: call 0x944c9f
        R.push(0x0); // 574353: push 0
        R.push(0xae24d0); // 574355: push 0xae24d0
        R.push(0x9870e0); // 57435a: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 57435f: call 0x5e8290
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 574364: mov dword ptr [0xb67a34], 0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57436e: mov cx, word ptr [edi + 0x40]
        R.push(0x0); // 574372: push 0
        R.push((R.ecx >>> 0)); // 574374: push ecx
        R.push(0x1); // 574375: push 1
        R.push(0x5); // 574377: push 5
        R.push(0x0); // 574379: push 0
        R.push(0xb); // 57437b: push 0xb
        R.push(0x1a); // 57437d: push 0x1a
        R.push(0x12); // 57437f: push 0x12
        R.push((R.esi >>> 0)); // 574381: push esi
        R.call(0x68a160, { n: 18, thisEcx: false, calleeClean: false }); // 574382: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 574387: add esp, 0x48
        R.push(0x0); // 57438a: push 0
        R.push(0xffffffff); // 57438c: push -1
        R.push(0xffffffff); // 57438e: push -1
        R.push(0xffffffff); // 574390: push -1
        R.push(0x0); // 574392: push 0
        R.push(0x12); // 574394: push 0x12
        R.push((R.esi >>> 0)); // 574396: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 574397: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57439c: mov dx, word ptr [edi + 0x40]
        R.push(0x0); // 5743a0: push 0
        R.push((R.edx >>> 0)); // 5743a2: push edx
        R.push(0x2); // 5743a3: push 2
        R.push(0x0); // 5743a5: push 0
        R.push(0x0); // 5743a7: push 0
        R.push(0xb); // 5743a9: push 0xb
        R.push(0x1c); // 5743ab: push 0x1c
        R.push(0x13); // 5743ad: push 0x13
        R.push((R.esi >>> 0)); // 5743af: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 5743b0: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5743b5: add esp, 0x40
        R.push(0x0); // 5743b8: push 0
        R.push(0xffffffff); // 5743ba: push -1
        R.push(0xffffffff); // 5743bc: push -1
        R.push(0xffffffff); // 5743be: push -1
        R.push(0x0); // 5743c0: push 0
        R.push(0x13); // 5743c2: push 0x13
        R.push((R.esi >>> 0)); // 5743c4: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5743c5: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5743ca: mov ax, word ptr [edi + 0x40]
        R.push(0x0); // 5743ce: push 0
        R.push((R.eax >>> 0)); // 5743d0: push eax
        R.push(0x1); // 5743d1: push 1
        R.push(0xffffffff); // 5743d3: push -1
        R.push(0x1); // 5743d5: push 1
        R.push(0x0); // 5743d7: push 0
        R.push(0x2); // 5743d9: push 2
        R.push(0x14); // 5743db: push 0x14
        R.push((R.esi >>> 0)); // 5743dd: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 5743de: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5743e3: add esp, 0x40
        R.push(0x0); // 5743e6: push 0
        R.push(0xffffffff); // 5743e8: push -1
        R.push(0xffffffff); // 5743ea: push -1
        R.push(0xffffffff); // 5743ec: push -1
        R.push(0x0); // 5743ee: push 0
        R.push(0x14); // 5743f0: push 0x14
        R.push((R.esi >>> 0)); // 5743f2: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5743f3: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5743f8: mov cx, word ptr [edi + 0x40]
        R.push(0x0); // 5743fc: push 0
        R.push((R.ecx >>> 0)); // 5743fe: push ecx
        R.push(0x2); // 5743ff: push 2
        R.push(0xffffffff); // 574401: push -1
        R.push(0x1); // 574403: push 1
        R.push(0x0); // 574405: push 0
        R.push(0x5); // 574407: push 5
        R.push(0x15); // 574409: push 0x15
        R.push((R.esi >>> 0)); // 57440b: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 57440c: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 574411: add esp, 0x40
        R.push(0x0); // 574414: push 0
        R.push(0xffffffff); // 574416: push -1
        R.push(0xffffffff); // 574418: push -1
        R.push(0xffffffff); // 57441a: push -1
        R.push(0x0); // 57441c: push 0
        R.push(0x15); // 57441e: push 0x15
        R.push((R.esi >>> 0)); // 574420: push esi
        R.call(0x68a1c0, { n: 7, thisEcx: false, calleeClean: false }); // 574421: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 574426: add esp, 0x1c
        pc = 0x574429; continue;
      case 0x574429:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 574429: mov dx, word ptr [edi + 0x40]
        R.push(0x0); // 57442d: push 0
        R.push((R.edx >>> 0)); // 57442f: push edx
        R.push(0x1); // 574430: push 1
        R.push(0x5); // 574432: push 5
        R.push(0x1); // 574434: push 1
        R.push(0x0); // 574436: push 0
        R.push(0xd); // 574438: push 0xd
        R.push(0x16); // 57443a: push 0x16
        R.push((R.esi >>> 0)); // 57443c: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57443d: call 0x68a160
        R.push(0x0); // 574442: push 0
        R.push(0x2); // 574444: push 2
        R.push(0x1); // 574446: push 1
        R.push(0x6); // 574448: push 6
        R.push(0x0); // 57444a: push 0
        R.push(0x16); // 57444c: push 0x16
        R.push((R.esi >>> 0)); // 57444e: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57444f: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 574454: add esp, 0x40
        R.push(0x0); // 574457: push 0
        R.push(0x2); // 574459: push 2
        R.push(0x1); // 57445b: push 1
        R.push(0x6); // 57445d: push 6
        R.push(0x1); // 57445f: push 1
        R.push(0x16); // 574461: push 0x16
        R.push((R.esi >>> 0)); // 574463: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 574464: call 0x68a1c0
        R.push(0x0); // 574469: push 0
        R.push(0x2); // 57446b: push 2
        R.push(0x2); // 57446d: push 2
        R.push(0x0); // 57446f: push 0
        R.push(0x2); // 574471: push 2
        R.push(0x16); // 574473: push 0x16
        R.push((R.esi >>> 0)); // 574475: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 574476: call 0x68a1c0
        R.push(0x0); // 57447b: push 0
        R.push(0xffffffff); // 57447d: push -1
        R.push(0xffffffff); // 57447f: push -1
        R.push(0xffffffff); // 574481: push -1
        R.push(0x3); // 574483: push 3
        R.push(0x16); // 574485: push 0x16
        R.push((R.esi >>> 0)); // 574487: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 574488: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57448d: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 574491: add esp, 0x54
        R.push(0x0); // 574494: push 0
        R.push((R.eax >>> 0)); // 574496: push eax
        R.push(0x1); // 574497: push 1
        R.push(0x5); // 574499: push 5
        R.push(0x1); // 57449b: push 1
        R.push(0x0); // 57449d: push 0
        R.push(0x14); // 57449f: push 0x14
        R.push(0x17); // 5744a1: push 0x17
        R.push((R.esi >>> 0)); // 5744a3: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5744a4: call 0x68a160
        R.push(0x0); // 5744a9: push 0
        R.push(0x2); // 5744ab: push 2
        R.push(0x1); // 5744ad: push 1
        R.push(0x6); // 5744af: push 6
        R.push(0x0); // 5744b1: push 0
        R.push(0x17); // 5744b3: push 0x17
        R.push((R.esi >>> 0)); // 5744b5: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5744b6: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5744bb: add esp, 0x40
        R.push(0x0); // 5744be: push 0
        R.push(0x2); // 5744c0: push 2
        R.push(0x1); // 5744c2: push 1
        R.push(0x6); // 5744c4: push 6
        R.push(0x1); // 5744c6: push 1
        R.push(0x17); // 5744c8: push 0x17
        R.push((R.esi >>> 0)); // 5744ca: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5744cb: call 0x68a1c0
        R.push(0x0); // 5744d0: push 0
        R.push(0x2); // 5744d2: push 2
        R.push(0x2); // 5744d4: push 2
        R.push(0x0); // 5744d6: push 0
        R.push(0x2); // 5744d8: push 2
        R.push(0x17); // 5744da: push 0x17
        R.push((R.esi >>> 0)); // 5744dc: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5744dd: call 0x68a1c0
        R.push(0x0); // 5744e2: push 0
        R.push(0xffffffff); // 5744e4: push -1
        R.push(0xffffffff); // 5744e6: push -1
        R.push(0xffffffff); // 5744e8: push -1
        R.push(0x3); // 5744ea: push 3
        R.push(0x17); // 5744ec: push 0x17
        R.push((R.esi >>> 0)); // 5744ee: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 5744ef: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5744f4: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 5744f8: add esp, 0x54
        R.push(0x0); // 5744fb: push 0
        R.push((R.ecx >>> 0)); // 5744fd: push ecx
        R.push(0x1); // 5744fe: push 1
        R.push(0x5); // 574500: push 5
        R.push(0x1); // 574502: push 1
        R.push(0x0); // 574504: push 0
        R.push(0x1f); // 574506: push 0x1f
        R.push(0x18); // 574508: push 0x18
        R.push((R.esi >>> 0)); // 57450a: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57450b: call 0x68a160
        R.push(0x0); // 574510: push 0
        R.push(0x2); // 574512: push 2
        R.push(0x1); // 574514: push 1
        R.push(0x6); // 574516: push 6
        R.push(0x0); // 574518: push 0
        R.push(0x18); // 57451a: push 0x18
        R.push((R.esi >>> 0)); // 57451c: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57451d: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 574522: add esp, 0x40
        R.push(0x0); // 574525: push 0
        R.push(0x2); // 574527: push 2
        R.push(0x1); // 574529: push 1
        R.push(0x6); // 57452b: push 6
        R.push(0x1); // 57452d: push 1
        R.push(0x18); // 57452f: push 0x18
        R.push((R.esi >>> 0)); // 574531: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 574532: call 0x68a1c0
        R.push(0x0); // 574537: push 0
        R.push(0x2); // 574539: push 2
        R.push(0x2); // 57453b: push 2
        R.push(0x0); // 57453d: push 0
        R.push(0x2); // 57453f: push 2
        R.push(0x18); // 574541: push 0x18
        R.push((R.esi >>> 0)); // 574543: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 574544: call 0x68a1c0
        R.push(0x0); // 574549: push 0
        R.push(0xffffffff); // 57454b: push -1
        R.push(0xffffffff); // 57454d: push -1
        R.push(0xffffffff); // 57454f: push -1
        R.push(0x3); // 574551: push 3
        R.push(0x18); // 574553: push 0x18
        R.push((R.esi >>> 0)); // 574555: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 574556: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57455b: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 57455f: add esp, 0x54
        R.push(0x0); // 574562: push 0
        R.push((R.edx >>> 0)); // 574564: push edx
        R.push(0x1); // 574565: push 1
        R.push(0x5); // 574567: push 5
        R.push(0x1); // 574569: push 1
        R.push(0x1); // 57456b: push 1
        R.push(0x3); // 57456d: push 3
        R.push(0x19); // 57456f: push 0x19
        R.push((R.esi >>> 0)); // 574571: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 574572: call 0x68a160
        R.push(0x0); // 574577: push 0
        R.push(0x2); // 574579: push 2
        R.push(0x1); // 57457b: push 1
        R.push(0x6); // 57457d: push 6
        R.push(0x0); // 57457f: push 0
        R.push(0x19); // 574581: push 0x19
        R.push((R.esi >>> 0)); // 574583: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 574584: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 574589: add esp, 0x40
        R.push(0x0); // 57458c: push 0
        R.push(0x2); // 57458e: push 2
        R.push(0x1); // 574590: push 1
        R.push(0x6); // 574592: push 6
        R.push(0x1); // 574594: push 1
        R.push(0x19); // 574596: push 0x19
        R.push((R.esi >>> 0)); // 574598: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 574599: call 0x68a1c0
        R.push(0x0); // 57459e: push 0
        R.push(0x2); // 5745a0: push 2
        R.push(0x2); // 5745a2: push 2
        R.push(0x0); // 5745a4: push 0
        R.push(0x2); // 5745a6: push 2
        R.push(0x19); // 5745a8: push 0x19
        R.push((R.esi >>> 0)); // 5745aa: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5745ab: call 0x68a1c0
        R.push(0x0); // 5745b0: push 0
        R.push(0xffffffff); // 5745b2: push -1
        R.push(0xffffffff); // 5745b4: push -1
        R.push(0xffffffff); // 5745b6: push -1
        R.push(0x3); // 5745b8: push 3
        R.push(0x19); // 5745ba: push 0x19
        R.push((R.esi >>> 0)); // 5745bc: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 5745bd: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5745c2: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 5745c6: add esp, 0x54
        R.push(0x0); // 5745c9: push 0
        R.push((R.eax >>> 0)); // 5745cb: push eax
        R.push(0x1); // 5745cc: push 1
        R.push(0x5); // 5745ce: push 5
        R.push(0x1); // 5745d0: push 1
        R.push(0x1); // 5745d2: push 1
        R.push(0xa); // 5745d4: push 0xa
        R.push(0x1a); // 5745d6: push 0x1a
        R.push((R.esi >>> 0)); // 5745d8: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5745d9: call 0x68a160
        R.push(0x0); // 5745de: push 0
        R.push(0x2); // 5745e0: push 2
        R.push(0x1); // 5745e2: push 1
        R.push(0x6); // 5745e4: push 6
        R.push(0x0); // 5745e6: push 0
        R.push(0x1a); // 5745e8: push 0x1a
        R.push((R.esi >>> 0)); // 5745ea: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5745eb: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5745f0: add esp, 0x40
        R.push(0x0); // 5745f3: push 0
        R.push(0x2); // 5745f5: push 2
        R.push(0x1); // 5745f7: push 1
        R.push(0x6); // 5745f9: push 6
        R.push(0x1); // 5745fb: push 1
        R.push(0x1a); // 5745fd: push 0x1a
        R.push((R.esi >>> 0)); // 5745ff: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 574600: call 0x68a1c0
        R.push(0x0); // 574605: push 0
        R.push(0x2); // 574607: push 2
        R.push(0x2); // 574609: push 2
        R.push(0x0); // 57460b: push 0
        R.push(0x2); // 57460d: push 2
        R.push(0x1a); // 57460f: push 0x1a
        R.push((R.esi >>> 0)); // 574611: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 574612: call 0x68a1c0
        R.push(0x0); // 574617: push 0
        R.push(0xffffffff); // 574619: push -1
        R.push(0xffffffff); // 57461b: push -1
        R.push(0xffffffff); // 57461d: push -1
        R.push(0x3); // 57461f: push 3
        R.push(0x1a); // 574621: push 0x1a
        R.push((R.esi >>> 0)); // 574623: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 574624: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 574629: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 57462d: add esp, 0x54
        R.push(0x0); // 574630: push 0
        R.push((R.ecx >>> 0)); // 574632: push ecx
        R.push(0x1); // 574633: push 1
        R.push(0x5); // 574635: push 5
        R.push(0x1); // 574637: push 1
        R.push(0x1); // 574639: push 1
        R.push(0x18); // 57463b: push 0x18
        R.push(0x1b); // 57463d: push 0x1b
        R.push((R.esi >>> 0)); // 57463f: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 574640: call 0x68a160
        R.push(0x0); // 574645: push 0
        R.push(0x2); // 574647: push 2
        R.push(0x1); // 574649: push 1
        R.push(0x6); // 57464b: push 6
        R.push(0x0); // 57464d: push 0
        R.push(0x1b); // 57464f: push 0x1b
        R.push((R.esi >>> 0)); // 574651: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 574652: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 574657: add esp, 0x40
        R.push(0x0); // 57465a: push 0
        R.push(0x2); // 57465c: push 2
        R.push(0x1); // 57465e: push 1
        R.push(0x6); // 574660: push 6
        R.push(0x1); // 574662: push 1
        R.push(0x1b); // 574664: push 0x1b
        R.push((R.esi >>> 0)); // 574666: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 574667: call 0x68a1c0
        R.push(0x0); // 57466c: push 0
        R.push(0x2); // 57466e: push 2
        R.push(0x2); // 574670: push 2
        R.push(0x0); // 574672: push 0
        R.push(0x2); // 574674: push 2
        R.push(0x1b); // 574676: push 0x1b
        R.push((R.esi >>> 0)); // 574678: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 574679: call 0x68a1c0
        R.push(0x0); // 57467e: push 0
        R.push(0xffffffff); // 574680: push -1
        R.push(0xffffffff); // 574682: push -1
        R.push(0xffffffff); // 574684: push -1
        R.push(0x3); // 574686: push 3
        R.push(0x1b); // 574688: push 0x1b
        R.push((R.esi >>> 0)); // 57468a: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 57468b: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 574690: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 574694: add esp, 0x54
        R.push(0x0); // 574697: push 0
        R.push((R.edx >>> 0)); // 574699: push edx
        R.push(0x1); // 57469a: push 1
        R.push(0x5); // 57469c: push 5
        R.push(0x1); // 57469e: push 1
        R.push(0x2); // 5746a0: push 2
        R.push(0x3); // 5746a2: push 3
        R.push(0x1c); // 5746a4: push 0x1c
        R.push((R.esi >>> 0)); // 5746a6: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5746a7: call 0x68a160
        R.push(0x0); // 5746ac: push 0
        R.push(0x2); // 5746ae: push 2
        R.push(0x1); // 5746b0: push 1
        R.push(0x6); // 5746b2: push 6
        R.push(0x0); // 5746b4: push 0
        R.push(0x1c); // 5746b6: push 0x1c
        R.push((R.esi >>> 0)); // 5746b8: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5746b9: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5746be: add esp, 0x40
        R.push(0x0); // 5746c1: push 0
        R.push(0x2); // 5746c3: push 2
        R.push(0x1); // 5746c5: push 1
        R.push(0x6); // 5746c7: push 6
        R.push(0x1); // 5746c9: push 1
        R.push(0x1c); // 5746cb: push 0x1c
        R.push((R.esi >>> 0)); // 5746cd: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5746ce: call 0x68a1c0
        R.push(0x0); // 5746d3: push 0
        R.push(0x2); // 5746d5: push 2
        R.push(0x2); // 5746d7: push 2
        R.push(0x0); // 5746d9: push 0
        R.push(0x2); // 5746db: push 2
        R.push(0x1c); // 5746dd: push 0x1c
        R.push((R.esi >>> 0)); // 5746df: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5746e0: call 0x68a1c0
        R.push(0x0); // 5746e5: push 0
        R.push(0xffffffff); // 5746e7: push -1
        R.push(0xffffffff); // 5746e9: push -1
        R.push(0xffffffff); // 5746eb: push -1
        R.push(0x3); // 5746ed: push 3
        R.push(0x1c); // 5746ef: push 0x1c
        R.push((R.esi >>> 0)); // 5746f1: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 5746f2: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5746f7: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 5746fb: add esp, 0x54
        R.push(0x0); // 5746fe: push 0
        R.push((R.eax >>> 0)); // 574700: push eax
        R.push(0x1); // 574701: push 1
        R.push(0x5); // 574703: push 5
        R.push(0x1); // 574705: push 1
        R.push(0x2); // 574707: push 2
        R.push(0x11); // 574709: push 0x11
        R.push(0x1d); // 57470b: push 0x1d
        R.push((R.esi >>> 0)); // 57470d: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57470e: call 0x68a160
        R.push(0x0); // 574713: push 0
        R.push(0x2); // 574715: push 2
        R.push(0x1); // 574717: push 1
        R.push(0x6); // 574719: push 6
        R.push(0x0); // 57471b: push 0
        R.push(0x1d); // 57471d: push 0x1d
        R.push((R.esi >>> 0)); // 57471f: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 574720: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 574725: add esp, 0x40
        R.push(0x0); // 574728: push 0
        R.push(0x2); // 57472a: push 2
        R.push(0x1); // 57472c: push 1
        R.push(0x6); // 57472e: push 6
        R.push(0x1); // 574730: push 1
        R.push(0x1d); // 574732: push 0x1d
        R.push((R.esi >>> 0)); // 574734: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 574735: call 0x68a1c0
        R.push(0x0); // 57473a: push 0
        R.push(0x2); // 57473c: push 2
        R.push(0x2); // 57473e: push 2
        R.push(0x0); // 574740: push 0
        R.push(0x2); // 574742: push 2
        R.push(0x1d); // 574744: push 0x1d
        R.push((R.esi >>> 0)); // 574746: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 574747: call 0x68a1c0
        R.push(0x0); // 57474c: push 0
        R.push(0xffffffff); // 57474e: push -1
        R.push(0xffffffff); // 574750: push -1
        R.push(0xffffffff); // 574752: push -1
        R.push(0x3); // 574754: push 3
        R.push(0x1d); // 574756: push 0x1d
        R.push((R.esi >>> 0)); // 574758: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 574759: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57475e: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 574762: add esp, 0x54
        R.push(0x0); // 574765: push 0
        R.push((R.ecx >>> 0)); // 574767: push ecx
        R.push(0x1); // 574768: push 1
        R.push(0x5); // 57476a: push 5
        R.push(0x1); // 57476c: push 1
        R.push(0x2); // 57476e: push 2
        R.push(0x1f); // 574770: push 0x1f
        R.push(0x1e); // 574772: push 0x1e
        R.push((R.esi >>> 0)); // 574774: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 574775: call 0x68a160
        R.push(0x0); // 57477a: push 0
        R.push(0x2); // 57477c: push 2
        R.push(0x1); // 57477e: push 1
        R.push(0x6); // 574780: push 6
        R.push(0x0); // 574782: push 0
        R.push(0x1e); // 574784: push 0x1e
        R.push((R.esi >>> 0)); // 574786: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 574787: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57478c: add esp, 0x40
        R.push(0x0); // 57478f: push 0
        R.push(0x2); // 574791: push 2
        R.push(0x1); // 574793: push 1
        R.push(0x6); // 574795: push 6
        R.push(0x1); // 574797: push 1
        R.push(0x1e); // 574799: push 0x1e
        R.push((R.esi >>> 0)); // 57479b: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57479c: call 0x68a1c0
        R.push(0x0); // 5747a1: push 0
        R.push(0x2); // 5747a3: push 2
        R.push(0x2); // 5747a5: push 2
        R.push(0x0); // 5747a7: push 0
        R.push(0x2); // 5747a9: push 2
        R.push(0x1e); // 5747ab: push 0x1e
        R.push((R.esi >>> 0)); // 5747ad: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5747ae: call 0x68a1c0
        R.push(0x0); // 5747b3: push 0
        R.push(0xffffffff); // 5747b5: push -1
        R.push(0xffffffff); // 5747b7: push -1
        R.push(0xffffffff); // 5747b9: push -1
        R.push(0x3); // 5747bb: push 3
        R.push(0x1e); // 5747bd: push 0x1e
        R.push((R.esi >>> 0)); // 5747bf: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 5747c0: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 5747c5: add esp, 0x54
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5747c8: mov dx, word ptr [edi + 0x40]
        R.push(0x0); // 5747cc: push 0
        R.push((R.edx >>> 0)); // 5747ce: push edx
        R.push(0x1); // 5747cf: push 1
        R.push(0x5); // 5747d1: push 5
        R.push(0x1); // 5747d3: push 1
        R.push(0x3); // 5747d5: push 3
        R.push(0x7); // 5747d7: push 7
        R.push(0x1f); // 5747d9: push 0x1f
        R.push((R.esi >>> 0)); // 5747db: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5747dc: call 0x68a160
        R.push(0x0); // 5747e1: push 0
        R.push(0x2); // 5747e3: push 2
        R.push(0x1); // 5747e5: push 1
        R.push(0x6); // 5747e7: push 6
        R.push(0x0); // 5747e9: push 0
        R.push(0x1f); // 5747eb: push 0x1f
        R.push((R.esi >>> 0)); // 5747ed: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5747ee: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5747f3: add esp, 0x40
        R.push(0x0); // 5747f6: push 0
        R.push(0x2); // 5747f8: push 2
        R.push(0x1); // 5747fa: push 1
        R.push(0x6); // 5747fc: push 6
        R.push(0x1); // 5747fe: push 1
        R.push(0x1f); // 574800: push 0x1f
        R.push((R.esi >>> 0)); // 574802: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 574803: call 0x68a1c0
        R.push(0x0); // 574808: push 0
        R.push(0x2); // 57480a: push 2
        R.push(0x2); // 57480c: push 2
        R.push(0x0); // 57480e: push 0
        R.push(0x2); // 574810: push 2
        R.push(0x1f); // 574812: push 0x1f
        R.push((R.esi >>> 0)); // 574814: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 574815: call 0x68a1c0
        R.push(0x0); // 57481a: push 0
        R.push(0xffffffff); // 57481c: push -1
        R.push(0xffffffff); // 57481e: push -1
        R.push(0xffffffff); // 574820: push -1
        R.push(0x3); // 574822: push 3
        R.push(0x1f); // 574824: push 0x1f
        R.push((R.esi >>> 0)); // 574826: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 574827: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57482c: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 574830: add esp, 0x54
        R.push(0x0); // 574833: push 0
        R.push((R.eax >>> 0)); // 574835: push eax
        R.push(0x1); // 574836: push 1
        R.push(0x5); // 574838: push 5
        R.push(0x1); // 57483a: push 1
        R.push(0x3); // 57483c: push 3
        R.push(0xe); // 57483e: push 0xe
        R.push(0x20); // 574840: push 0x20
        R.push((R.esi >>> 0)); // 574842: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 574843: call 0x68a160
        R.push(0x0); // 574848: push 0
        R.push(0xffffffff); // 57484a: push -1
        R.push(0xffffffff); // 57484c: push -1
        R.push(0xffffffff); // 57484e: push -1
        R.push(0x0); // 574850: push 0
        R.push(0x20); // 574852: push 0x20
        R.push((R.esi >>> 0)); // 574854: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 574855: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57485a: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57485e: add esp, 0x40
        R.push(0x0); // 574861: push 0
        R.push((R.ecx >>> 0)); // 574863: push ecx
        R.push(0x2); // 574864: push 2
        R.push(0x2); // 574866: push 2
        R.push(0x1); // 574868: push 1
        R.push(0x3); // 57486a: push 3
        R.push(0x12); // 57486c: push 0x12
        R.push(0x21); // 57486e: push 0x21
        R.push((R.esi >>> 0)); // 574870: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 574871: call 0x68a160
        R.push(0x0); // 574876: push 0
        R.push(0xffffffff); // 574878: push -1
        R.push(0xffffffff); // 57487a: push -1
        R.push(0xffffffff); // 57487c: push -1
        R.push(0x0); // 57487e: push 0
        R.push(0x21); // 574880: push 0x21
        R.push((R.esi >>> 0)); // 574882: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 574883: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 574888: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57488c: add esp, 0x40
        R.push(0x0); // 57488f: push 0
        R.push((R.edx >>> 0)); // 574891: push edx
        R.push(0x1); // 574892: push 1
        R.push(0x5); // 574894: push 5
        R.push(0x1); // 574896: push 1
        R.push(0x3); // 574898: push 3
        R.push(0x15); // 57489a: push 0x15
        R.push(0x22); // 57489c: push 0x22
        R.push((R.esi >>> 0)); // 57489e: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57489f: call 0x68a160
        R.push(0x0); // 5748a4: push 0
        R.push(0x2); // 5748a6: push 2
        R.push(0x1); // 5748a8: push 1
        R.push(0x6); // 5748aa: push 6
        R.push(0x0); // 5748ac: push 0
        R.push(0x22); // 5748ae: push 0x22
        R.push((R.esi >>> 0)); // 5748b0: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5748b1: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5748b6: add esp, 0x40
        R.push(0x0); // 5748b9: push 0
        R.push(0x2); // 5748bb: push 2
        R.push(0x1); // 5748bd: push 1
        R.push(0x6); // 5748bf: push 6
        R.push(0x1); // 5748c1: push 1
        R.push(0x22); // 5748c3: push 0x22
        R.push((R.esi >>> 0)); // 5748c5: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5748c6: call 0x68a1c0
        R.push(0x0); // 5748cb: push 0
        R.push(0x2); // 5748cd: push 2
        R.push(0x2); // 5748cf: push 2
        R.push(0x0); // 5748d1: push 0
        R.push(0x2); // 5748d3: push 2
        R.push(0x22); // 5748d5: push 0x22
        R.push((R.esi >>> 0)); // 5748d7: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5748d8: call 0x68a1c0
        R.push(0x0); // 5748dd: push 0
        R.push(0xffffffff); // 5748df: push -1
        R.push(0xffffffff); // 5748e1: push -1
        R.push(0xffffffff); // 5748e3: push -1
        R.push(0x3); // 5748e5: push 3
        R.push(0x22); // 5748e7: push 0x22
        R.push((R.esi >>> 0)); // 5748e9: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 5748ea: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5748ef: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 5748f3: add esp, 0x54
        R.push(0x0); // 5748f6: push 0
        R.push((R.eax >>> 0)); // 5748f8: push eax
        R.push(0x1); // 5748f9: push 1
        R.push(0x5); // 5748fb: push 5
        R.push(0x1); // 5748fd: push 1
        R.push(0x3); // 5748ff: push 3
        R.push(0x1c); // 574901: push 0x1c
        R.push(0x23); // 574903: push 0x23
        R.push((R.esi >>> 0)); // 574905: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 574906: call 0x68a160
        R.push(0x0); // 57490b: push 0
        R.push(0x2); // 57490d: push 2
        R.push(0x1); // 57490f: push 1
        R.push(0x6); // 574911: push 6
        R.push(0x0); // 574913: push 0
        R.push(0x23); // 574915: push 0x23
        R.push((R.esi >>> 0)); // 574917: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 574918: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57491d: add esp, 0x40
        R.push(0x0); // 574920: push 0
        R.push(0x2); // 574922: push 2
        R.push(0x1); // 574924: push 1
        R.push(0x6); // 574926: push 6
        R.push(0x1); // 574928: push 1
        R.push(0x23); // 57492a: push 0x23
        R.push((R.esi >>> 0)); // 57492c: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57492d: call 0x68a1c0
        R.push(0x0); // 574932: push 0
        R.push(0x2); // 574934: push 2
        R.push(0x2); // 574936: push 2
        R.push(0x0); // 574938: push 0
        R.push(0x2); // 57493a: push 2
        R.push(0x23); // 57493c: push 0x23
        R.push((R.esi >>> 0)); // 57493e: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57493f: call 0x68a1c0
        R.push(0x0); // 574944: push 0
        R.push(0xffffffff); // 574946: push -1
        R.push(0xffffffff); // 574948: push -1
        R.push(0xffffffff); // 57494a: push -1
        R.push(0x3); // 57494c: push 3
        R.push(0x23); // 57494e: push 0x23
        R.push((R.esi >>> 0)); // 574950: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 574951: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 574956: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 57495a: add esp, 0x54
        R.push(0x0); // 57495d: push 0
        R.push((R.ecx >>> 0)); // 57495f: push ecx
        R.push(0x1); // 574960: push 1
        R.push(0x5); // 574962: push 5
        R.push(0x1); // 574964: push 1
        R.push(0x4); // 574966: push 4
        R.push(0x5); // 574968: push 5
        R.push(0x24); // 57496a: push 0x24
        R.push((R.esi >>> 0)); // 57496c: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57496d: call 0x68a160
        R.push(0x0); // 574972: push 0
        R.push(0x2); // 574974: push 2
        R.push(0x1); // 574976: push 1
        R.push(0x6); // 574978: push 6
        R.push(0x0); // 57497a: push 0
        R.push(0x24); // 57497c: push 0x24
        R.push((R.esi >>> 0)); // 57497e: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57497f: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 574984: add esp, 0x40
        R.push(0x0); // 574987: push 0
        R.push(0x2); // 574989: push 2
        R.push(0x1); // 57498b: push 1
        R.push(0x6); // 57498d: push 6
        R.push(0x1); // 57498f: push 1
        R.push(0x24); // 574991: push 0x24
        R.push((R.esi >>> 0)); // 574993: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 574994: call 0x68a1c0
        R.push(0x0); // 574999: push 0
        R.push(0x2); // 57499b: push 2
        R.push(0x2); // 57499d: push 2
        R.push(0x0); // 57499f: push 0
        R.push(0x2); // 5749a1: push 2
        R.push(0x24); // 5749a3: push 0x24
        R.push((R.esi >>> 0)); // 5749a5: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5749a6: call 0x68a1c0
        R.push(0x0); // 5749ab: push 0
        R.push(0xffffffff); // 5749ad: push -1
        R.push(0xffffffff); // 5749af: push -1
        R.push(0xffffffff); // 5749b1: push -1
        R.push(0x3); // 5749b3: push 3
        R.push(0x24); // 5749b5: push 0x24
        R.push((R.esi >>> 0)); // 5749b7: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 5749b8: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5749bd: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 5749c1: add esp, 0x54
        R.push(0x0); // 5749c4: push 0
        R.push((R.edx >>> 0)); // 5749c6: push edx
        R.push(0x1); // 5749c7: push 1
        R.push(0x6); // 5749c9: push 6
        R.push(0x1); // 5749cb: push 1
        R.push(0x4); // 5749cd: push 4
        R.push(0x14); // 5749cf: push 0x14
        R.push(0x25); // 5749d1: push 0x25
        R.push((R.esi >>> 0)); // 5749d3: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5749d4: call 0x68a160
        R.push(0x0); // 5749d9: push 0
        R.push(0xffffffff); // 5749db: push -1
        R.push(0xffffffff); // 5749dd: push -1
        R.push(0xffffffff); // 5749df: push -1
        R.push(0x0); // 5749e1: push 0
        R.push(0x25); // 5749e3: push 0x25
        R.push((R.esi >>> 0)); // 5749e5: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5749e6: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5749eb: add esp, 0x40
        R.eax = ((R.esi >>> 0)) | 0; // 5749ee: mov eax, esi
        R.edi = (R.pop()) | 0; // 5749f0: pop edi
        R.esi = (R.pop()) | 0; // 5749f1: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 5749f2: add esp, 0x208
        return R.ret(4); // 5749f8: ret 0x10
      default: throw new Error(`f_573660: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
