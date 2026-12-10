// 0x56a3b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7863f0=2tc, 786780=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56a3b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56a3b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x56a3b0:
        R.eax = (0) | 0; // 56a3b0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 56a3b6: push -1
        R.push(0x9580eb); // 56a3b8: push 0x9580eb
        R.push((R.eax >>> 0)); // 56a3bd: push eax
        /* fs */ // 56a3be: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 56a3c5: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 56a3cb: push esi
        R.esi = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 56a3cc: mov esi, dword ptr [esp + 0xf4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 56a3d3: test esi, esi
        R.push((R.edi >>> 0)); // 56a3d5: push edi
        if (R.zf) { pc = 0x56a53b; continue; } // 56a3d6: je 0x56a53b
        pc = 0x56a3dc; continue;
      case 0x56a3dc:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 56a3dc: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56a3df: test eax, eax
        if (R.zf) { pc = 0x56a53b; continue; } // 56a3e1: je 0x56a53b
        pc = 0x56a3e7; continue;
      case 0x56a3e7:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 56a3e7: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56a3ea: test eax, eax
        if (R.zf) { pc = 0x56a53b; continue; } // 56a3ec: je 0x56a53b
        pc = 0x56a3f2; continue;
      case 0x56a3f2:
        R.edi = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 56a3f2: mov edi, dword ptr [esp + 0xfc]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 56a3f9: test edi, edi
        if (R.zf) { pc = 0x56a53b; continue; } // 56a3fb: je 0x56a53b
        pc = 0x56a401; continue;
      case 0x56a401:
        R.push(0x0); // 56a401: push 0
        R.push(0xbe9); // 56a403: push 0xbe9
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 56a408: lea ecx, [esp + 0x10]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 56a40c: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56a411: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 56a413: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 56a417: push eax
        R.push(0x0); // 56a418: push 0
        R.m.w32(((R.esp + 0xf8) | 0) >>> 0, 0x0); // 56a41a: mov dword ptr [esp + 0xf8], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 56a425: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 56a42a: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 56a42d: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 56a430: lea ecx, [esp + 8]
        R.push((R.edx >>> 0)); // 56a434: push edx
        R.push(0x1); // 56a435: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 56a437: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 56a43c: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 56a43f: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 56a442: push ecx
        R.push(0x2); // 56a443: push 2
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 56a445: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 56a449: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 56a44e: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 56a451: lea ecx, [esp + 8]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 56a455: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 56a458: push eax
        R.push(0x3); // 56a459: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 56a45b: call 0x785790
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 56a460: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 56a462: push ecx
        R.push(0x4); // 56a463: push 4
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 56a465: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 56a469: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 56a46e: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56a471: test eax, eax
        if (R.zf) { pc = 0x56a47a; continue; } // 56a473: je 0x56a47a
        pc = 0x56a475; continue;
      case 0x56a475:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 56a475: mov edx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 56a477: push edx
        pc = 0x56a47c; continue; // 56a478: jmp 0x56a47c
      case 0x56a47a:
        R.push(0xffffffff); // 56a47a: push -1
        pc = 0x56a47c; continue;
      case 0x56a47c:
        R.push(0x5); // 56a47c: push 5
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 56a47e: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 56a482: call 0x785790
        R.eax = (((R.m.u8(((R.esp + 0x104) | 0) >>> 0)) << 24 >> 24)) | 0; // 56a487: movsx eax, byte ptr [esp + 0x104]
        R.push((R.eax >>> 0)); // 56a48f: push eax
        R.push(0x6); // 56a490: push 6
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 56a492: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 56a496: call 0x785790
        R.ecx = (((R.m.u8(((R.esp + 0x108) | 0) >>> 0)) << 24 >> 24)) | 0; // 56a49b: movsx ecx, byte ptr [esp + 0x108]
        R.push((R.ecx >>> 0)); // 56a4a3: push ecx
        R.push(0x7); // 56a4a4: push 7
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 56a4a6: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 56a4aa: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 56a4af: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56a4b2: test eax, eax
        if (R.zf) { pc = 0x56a4c2; continue; } // 56a4b4: je 0x56a4c2
        pc = 0x56a4b6; continue;
      case 0x56a4b6:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 56a4b6: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56a4b9: test eax, eax
        if (R.zf) { pc = 0x56a4c2; continue; } // 56a4bb: je 0x56a4c2
        pc = 0x56a4bd; continue;
      case 0x56a4bd:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 56a4bd: mov edx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 56a4bf: push edx
        pc = 0x56a4c4; continue; // 56a4c0: jmp 0x56a4c4
      case 0x56a4c2:
        R.push(0xffffffff); // 56a4c2: push -1
        pc = 0x56a4c4; continue;
      case 0x56a4c4:
        R.push(0x8); // 56a4c4: push 8
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 56a4c6: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 56a4ca: call 0x785790
        R.eax = (((R.m.u8(((R.esp + 0x100) | 0) >>> 0)) << 24 >> 24)) | 0; // 56a4cf: movsx eax, byte ptr [esp + 0x100]
        R.push((R.eax >>> 0)); // 56a4d7: push eax
        R.push(0x9); // 56a4d8: push 9
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 56a4da: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 56a4de: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 56a4e3: mov ecx, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xd) | 0) >>> 0), 0x1d4c, 16); // 56a4e6: cmp word ptr [ecx + 0xd], 0x1d4c
        if (R.cLE) { pc = 0x56a500; continue; } // 56a4ec: jle 0x56a500
        pc = 0x56a4ee; continue;
      case 0x56a4ee:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 56a4ee: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 56a4f4: lea edx, [esp + 8]
        R.push((R.edx >>> 0)); // 56a4f8: push edx
        R.call(0x786780, { n: 1, thisEcx: true, calleeClean: true }); // 56a4f9: call 0x786780
        pc = 0x56a53b; continue; // 56a4fe: jmp 0x56a53b
      case 0x56a500:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 56a500: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56a503: test eax, eax
        if (R.zf) { pc = 0x56a51f; continue; } // 56a505: je 0x56a51f
        pc = 0x56a507; continue;
      case 0x56a507:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 56a507: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56a50a: test eax, eax
        if (R.zf) { pc = 0x56a51f; continue; } // 56a50c: je 0x56a51f
        pc = 0x56a50e; continue;
      case 0x56a50e:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 56a50e: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 56a514: push eax
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 56a515: lea eax, [esp + 0xc]
        R.push((R.eax >>> 0)); // 56a519: push eax
        R.call(0x7863f0, { n: 2, thisEcx: true, calleeClean: true }); // 56a51a: call 0x7863f0
        pc = 0x56a51f; continue;
      case 0x56a51f:
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 56a51f: mov ecx, dword ptr [esi + 0x39]
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 56a522: mov eax, dword ptr [esi + 0x1a]
        R.sub(R.m.u32(((R.ecx + 0x53) | 0) >>> 0), (R.eax >>> 0), 32); // 56a525: cmp dword ptr [ecx + 0x53], eax
        if (R.zf) { pc = 0x56a53b; continue; } // 56a528: je 0x56a53b
        pc = 0x56a52a; continue;
      case 0x56a52a:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 56a52a: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 56a530: lea edx, [esp + 8]
        R.push((R.eax >>> 0)); // 56a534: push eax
        R.push((R.edx >>> 0)); // 56a535: push edx
        R.call(0x7863f0, { n: 2, thisEcx: true, calleeClean: true }); // 56a536: call 0x7863f0
        pc = 0x56a53b; continue;
      case 0x56a53b:
        R.ecx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 56a53b: mov ecx, dword ptr [esp + 0xe8]
        R.edi = (R.pop()) | 0; // 56a542: pop edi
        R.esi = (R.pop()) | 0; // 56a543: pop esi
        /* fs */ // 56a544: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 56a54b: add esp, 0xec
        return R.ret(5); // 56a551: ret 0x14
      default: throw new Error(`f_56a3b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
