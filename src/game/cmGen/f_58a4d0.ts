// 0x58a4d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7863f0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58a4d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58a4d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x58a4d0:
        R.eax = (0) | 0; // 58a4d0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 58a4d6: push -1
        R.push(0x958c9b); // 58a4d8: push 0x958c9b
        R.push((R.eax >>> 0)); // 58a4dd: push eax
        /* fs */ // 58a4de: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 58a4e5: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 58a4eb: push esi
        R.esi = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 58a4ec: mov esi, dword ptr [esp + 0xf4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 58a4f3: test esi, esi
        if (R.zf) { pc = 0x58a63e; continue; } // 58a4f5: je 0x58a63e
        pc = 0x58a4fb; continue;
      case 0x58a4fb:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 58a4fb: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58a4fe: test eax, eax
        if (R.zf) { pc = 0x58a63e; continue; } // 58a500: je 0x58a63e
        pc = 0x58a506; continue;
      case 0x58a506:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 58a506: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58a50c: test eax, eax
        if (R.zf) { pc = 0x58a63e; continue; } // 58a50e: je 0x58a63e
        pc = 0x58a514; continue;
      case 0x58a514:
        R.push((R.ebx >>> 0)); // 58a514: push ebx
        R.push((R.edi >>> 0)); // 58a515: push edi
        R.push(0x0); // 58a516: push 0
        R.push(0x178c); // 58a518: push 0x178c
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 58a51d: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 58a521: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58a526: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 58a528: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 58a52c: push eax
        R.push(0x0); // 58a52d: push 0
        R.m.w32(((R.esp + 0xfc) | 0) >>> 0, 0x0); // 58a52f: mov dword ptr [esp + 0xfc], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58a53a: call 0x785790
        R.edi = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 58a53f: mov edi, dword ptr [esi + 0xcf]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 58a545: test edi, edi
        if (R.zf) { pc = 0x58a584; continue; } // 58a547: je 0x58a584
        pc = 0x58a549; continue;
      case 0x58a549:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 58a549: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 58a54b: push ecx
        R.push(0x1); // 58a54c: push 1
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 58a54e: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58a552: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 58a557: mov edx, dword ptr [edi + 4]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 58a55a: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 58a55e: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 58a561: push eax
        R.push(0x2); // 58a562: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58a564: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 58a569: mov ecx, dword ptr [edi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 58a56c: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 58a56f: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 58a573: push edx
        R.push(0x3); // 58a574: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58a576: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 58a57b: mov eax, dword ptr [edi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 58a57e: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 58a581: push ecx
        pc = 0x58a5ad; continue; // 58a582: jmp 0x58a5ad
      case 0x58a584:
        R.push(0xffffffff); // 58a584: push -1
        R.push(0x1); // 58a586: push 1
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 58a588: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58a58c: call 0x785790
        R.push(0xffffffff); // 58a591: push -1
        R.push(0x2); // 58a593: push 2
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 58a595: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58a599: call 0x785790
        R.push(0xffffffff); // 58a59e: push -1
        R.push(0x3); // 58a5a0: push 3
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 58a5a2: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58a5a6: call 0x785790
        R.push(0xffffffff); // 58a5ab: push -1
        pc = 0x58a5ad; continue;
      case 0x58a5ad:
        R.push(0x4); // 58a5ad: push 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 58a5af: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58a5b3: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 58a5b8: mov edx, dword ptr [esi + 0x53]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 58a5bb: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 58a5bf: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 58a5c1: push eax
        R.push(0x5); // 58a5c2: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58a5c4: call 0x785790
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x100) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58a5c9: mov bl, byte ptr [esp + 0x100]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 58a5d0: movsx ecx, bl
        R.push((R.ecx >>> 0)); // 58a5d3: push ecx
        R.push(0x6); // 58a5d4: push 6
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 58a5d6: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58a5da: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 58a5df: mov edx, dword ptr [esp + 0x104]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 58a5e6: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 58a5ea: push edx
        R.push(0x7); // 58a5eb: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58a5ed: call 0x785790
        R.edi = (R.pop()) | 0; // 58a5f2: pop edi
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 58a5f3: test bl, bl
        R.ebx = (R.pop()) | 0; // 58a5f5: pop ebx
        if (R.zf) { pc = 0x58a62d; continue; } // 58a5f6: je 0x58a62d
        pc = 0x58a5f8; continue;
      case 0x58a5f8:
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0x128e, 16); // 58a5f8: cmp word ptr [esi + 0x80], 0x128e
        if (R.cLE) { pc = 0x58a62d; continue; } // 58a601: jle 0x58a62d
        pc = 0x58a603; continue;
      case 0x58a603:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 58a603: mov eax, dword ptr [esi + 0x53]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 58a606: lea ecx, [esp + 4]
        R.push((R.eax >>> 0)); // 58a60a: push eax
        R.push((R.ecx >>> 0)); // 58a60b: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 58a60c: mov ecx, dword ptr [0xb7431c]
        R.call(0x7863f0, { n: 2, thisEcx: true, calleeClean: true }); // 58a612: call 0x7863f0
        R.esi = (R.pop()) | 0; // 58a617: pop esi
        R.ecx = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 58a618: mov ecx, dword ptr [esp + 0xe0]
        /* fs */ // 58a61f: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 58a626: add esp, 0xec
        return R.ret(0); // 58a62c: ret 
      case 0x58a62d:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 58a62d: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 58a633: lea edx, [esp + 4]
        R.push((R.esi >>> 0)); // 58a637: push esi
        R.push((R.edx >>> 0)); // 58a638: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 58a639: call 0x7861e0
        pc = 0x58a63e; continue;
      case 0x58a63e:
        R.ecx = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 58a63e: mov ecx, dword ptr [esp + 0xe4]
        R.esi = (R.pop()) | 0; // 58a645: pop esi
        /* fs */ // 58a646: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 58a64d: add esp, 0xec
        return R.ret(0); // 58a653: ret 
      default: throw new Error(`f_58a4d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
