// 0x583480 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 92fe80=11tc, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_583480(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x583480;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x583480:
        R.eax = (0) | 0; // 583480: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 583486: push -1
        R.push(0x958a28); // 583488: push 0x958a28
        R.push((R.eax >>> 0)); // 58348d: push eax
        /* fs */ // 58348e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 583495: sub esp, 0x204
        R.push((R.ebp >>> 0)); // 58349b: push ebp
        R.push((R.esi >>> 0)); // 58349c: push esi
        R.ebp = ((R.ecx >>> 0)) | 0; // 58349d: mov ebp, ecx
        R.push((R.edi >>> 0)); // 58349f: push edi
        R.push(0x10); // 5834a0: push 0x10
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5834a2: xor esi, esi
        R.edi = (R.m.u32(((R.ebp + 0x13) | 0) >>> 0)) | 0; // 5834a4: mov edi, dword ptr [ebp + 0x13]
        R.m.w16(((R.ebp + 0x8) | 0) >>> 0, 0x4); // 5834a7: mov word ptr [ebp + 8], 4
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5834ad: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5834b2: add esp, 4
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5834b5: cmp eax, esi
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5834b7: mov dword ptr [ebp + 4], eax
        if (!R.zf) { pc = 0x58351a; continue; } // 5834ba: jne 0x58351a
        pc = 0x5834bc; continue;
      case 0x5834bc:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5834bc: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 5834c0: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 5834c7: push eax
        R.push((R.ecx >>> 0)); // 5834c8: push ecx
        R.push((R.esi >>> 0)); // 5834c9: push esi
        R.push((R.esi >>> 0)); // 5834ca: push esi
        R.push(0x9c48c8); // 5834cb: push 0x9c48c8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5834d0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5834d5: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 5834d8: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 5834dc: lea eax, [esp + 0x110]
        R.push(0x60); // 5834e3: push 0x60
        R.push((R.edx >>> 0)); // 5834e5: push edx
        R.push((R.eax >>> 0)); // 5834e6: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5834e7: call 0x90d130
        R.push((R.eax >>> 0)); // 5834ec: push eax
        R.push(0x9870e8); // 5834ed: push 0x9870e8
        R.push(0xae24d0); // 5834f2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5834f7: call 0x944c9f
        R.push((R.esi >>> 0)); // 5834fc: push esi
        R.push(0xae24d0); // 5834fd: push 0xae24d0
        R.push(0x9870e0); // 583502: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 583507: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 58350c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 58350f: mov dword ptr [0xb67a34], esi
        pc = 0x583679; continue; // 583515: jmp 0x583679
      case 0x58351a:
        R.push((R.ebx >>> 0)); // 58351a: push ebx
        R.push(0x2b); // 58351b: push 0x2b
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 58351d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 583522: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 583525: mov dword ptr [esp + 0x10], eax
        R.ebx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 583529: mov ebx, dword ptr [esp + 0x224]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 583530: cmp eax, esi
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.esi >>> 0)); // 583532: mov dword ptr [esp + 0x21c], esi
        if (R.zf) { pc = 0x583566; continue; } // 583539: je 0x583566
        pc = 0x58353b; continue;
      case 0x58353b:
        R.esi = (0x1) | 0; // 58353b: mov esi, 1
        R.ecx = (R.m.u32(((0x9cfd6c) | 0) >>> 0)) | 0; // 583540: mov ecx, dword ptr [0x9cfd6c]
        R.push((R.esi >>> 0)); // 583546: push esi
        R.push((R.ebx >>> 0)); // 583547: push ebx
        R.push(0x0); // 583548: push 0
        R.push(0x0); // 58354a: push 0
        R.push((R.esi >>> 0)); // 58354c: push esi
        R.push(0xffffffff); // 58354d: push -1
        R.push(0x1b58); // 58354f: push 0x1b58
        R.push(0x1f40); // 583554: push 0x1f40
        R.push((R.ecx >>> 0)); // 583559: push ecx
        R.push(0x0); // 58355a: push 0
        R.push((R.edi >>> 0)); // 58355c: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 58355d: mov ecx, eax
        R.call(0x92fe80, { n: 11, thisEcx: true, calleeClean: true }); // 58355f: call 0x92fe80
        pc = 0x583568; continue; // 583564: jmp 0x583568
      case 0x583566:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 583566: xor eax, eax
        pc = 0x583568; continue;
      case 0x583568:
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 583568: mov edx, dword ptr [ebp + 4]
        R.push(0x2b); // 58356b: push 0x2b
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0xffffffff); // 58356d: mov dword ptr [esp + 0x220], 0xffffffff
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 583578: mov dword ptr [edx], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 58357a: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58357f: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 583582: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 583586: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x1); // 583588: mov dword ptr [esp + 0x21c], 1
        if (R.zf) { pc = 0x5835bf; continue; } // 583593: je 0x5835bf
        pc = 0x583595; continue;
      case 0x583595:
        R.edx = (R.m.u32(((0x9cfd70) | 0) >>> 0)) | 0; // 583595: mov edx, dword ptr [0x9cfd70]
        R.push(0x1); // 58359b: push 1
        R.push((R.ebx >>> 0)); // 58359d: push ebx
        R.push(0x0); // 58359e: push 0
        R.push(0x0); // 5835a0: push 0
        R.push(0x1); // 5835a2: push 1
        R.push(0xffffffff); // 5835a4: push -1
        R.push(0x1b58); // 5835a6: push 0x1b58
        R.ecx = ((R.esi >>> 0)) | 0; // 5835ab: mov ecx, esi
        R.push(0x1f40); // 5835ad: push 0x1f40
        R.push((R.edx >>> 0)); // 5835b2: push edx
        R.push((R.ecx >>> 0)); // 5835b3: push ecx
        R.push((R.edi >>> 0)); // 5835b4: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 5835b5: mov ecx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5835b7: inc esi
        R.call(0x92fe80, { n: 11, thisEcx: true, calleeClean: true }); // 5835b8: call 0x92fe80
        pc = 0x5835c1; continue; // 5835bd: jmp 0x5835c1
      case 0x5835bf:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5835bf: xor eax, eax
        pc = 0x5835c1; continue;
      case 0x5835c1:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5835c1: mov ecx, dword ptr [ebp + 4]
        R.push(0x2b); // 5835c4: push 0x2b
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0xffffffff); // 5835c6: mov dword ptr [esp + 0x220], 0xffffffff
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5835d1: mov dword ptr [ecx + 4], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5835d4: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5835d9: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5835dc: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5835e0: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x2); // 5835e2: mov dword ptr [esp + 0x21c], 2
        if (R.zf) { pc = 0x583619; continue; } // 5835ed: je 0x583619
        pc = 0x5835ef; continue;
      case 0x5835ef:
        R.edx = (R.m.u32(((0x9cfd74) | 0) >>> 0)) | 0; // 5835ef: mov edx, dword ptr [0x9cfd74]
        R.push(0x1); // 5835f5: push 1
        R.push((R.ebx >>> 0)); // 5835f7: push ebx
        R.push(0x0); // 5835f8: push 0
        R.push(0x0); // 5835fa: push 0
        R.push(0x1); // 5835fc: push 1
        R.push(0xffffffff); // 5835fe: push -1
        R.push(0x1b58); // 583600: push 0x1b58
        R.ecx = ((R.esi >>> 0)) | 0; // 583605: mov ecx, esi
        R.push(0x1f40); // 583607: push 0x1f40
        R.push((R.edx >>> 0)); // 58360c: push edx
        R.push((R.ecx >>> 0)); // 58360d: push ecx
        R.push((R.edi >>> 0)); // 58360e: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 58360f: mov ecx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 583611: inc esi
        R.call(0x92fe80, { n: 11, thisEcx: true, calleeClean: true }); // 583612: call 0x92fe80
        pc = 0x58361b; continue; // 583617: jmp 0x58361b
      case 0x583619:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 583619: xor eax, eax
        pc = 0x58361b; continue;
      case 0x58361b:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 58361b: mov ecx, dword ptr [ebp + 4]
        R.push(0x2b); // 58361e: push 0x2b
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0xffffffff); // 583620: mov dword ptr [esp + 0x220], 0xffffffff
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 58362b: mov dword ptr [ecx + 8], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 58362e: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 583633: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 583636: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58363a: test eax, eax
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0x3); // 58363c: mov dword ptr [esp + 0x21c], 3
        if (R.zf) { pc = 0x583670; continue; } // 583647: je 0x583670
        pc = 0x583649; continue;
      case 0x583649:
        R.edx = (R.m.u32(((0x9cfd78) | 0) >>> 0)) | 0; // 583649: mov edx, dword ptr [0x9cfd78]
        R.push(0x1); // 58364f: push 1
        R.push((R.ebx >>> 0)); // 583651: push ebx
        R.push(0x0); // 583652: push 0
        R.push(0x0); // 583654: push 0
        R.push(0x1); // 583656: push 1
        R.push(0xffffffff); // 583658: push -1
        R.push(0x1b58); // 58365a: push 0x1b58
        R.push(0x1f40); // 58365f: push 0x1f40
        R.push((R.edx >>> 0)); // 583664: push edx
        R.push((R.esi >>> 0)); // 583665: push esi
        R.push((R.edi >>> 0)); // 583666: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 583667: mov ecx, eax
        R.call(0x92fe80, { n: 11, thisEcx: true, calleeClean: true }); // 583669: call 0x92fe80
        pc = 0x583672; continue; // 58366e: jmp 0x583672
      case 0x583670:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 583670: xor eax, eax
        pc = 0x583672; continue;
      case 0x583672:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 583672: mov ecx, dword ptr [ebp + 4]
        R.ebx = (R.pop()) | 0; // 583675: pop ebx
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 583676: mov dword ptr [ecx + 0xc], eax
        pc = 0x583679; continue;
      case 0x583679:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 583679: mov ecx, dword ptr [esp + 0x210]
        R.edi = (R.pop()) | 0; // 583680: pop edi
        R.esi = (R.pop()) | 0; // 583681: pop esi
        R.ebp = (R.pop()) | 0; // 583682: pop ebp
        /* fs */ // 583683: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 58368a: add esp, 0x210
        return R.ret(1); // 583690: ret 4
      default: throw new Error(`f_583480: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
