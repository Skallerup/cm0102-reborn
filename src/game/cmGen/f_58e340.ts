// 0x58e340 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=0, 66f4e0=0, 90d130=0, 944c9f=7, 944cff=5t, 945a09=1, 945b00=2, 945bfe=7t, 945ce6=7t, 946a22=0, 946aae=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58e340(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58e340;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x58e340:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 58e340: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 58e346: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 58e347: mov ebx, dword ptr [esp + 0x210]
        R.push((R.ebp >>> 0)); // 58e34e: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 58e34f: mov ebp, dword ptr [esp + 0x218]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 58e356: mov eax, dword ptr [ebx]
        R.push((R.esi >>> 0)); // 58e358: push esi
        R.push((R.edi >>> 0)); // 58e359: push edi
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 58e35a: cmp eax, -1
        R.edi = ((R.ecx >>> 0)) | 0; // 58e35d: mov edi, ecx
        if (!R.zf) { pc = 0x58e4af; continue; } // 58e35f: jne 0x58e4af
        pc = 0x58e365; continue;
      case 0x58e365:
        R.sub(R.m.u32(((R.ebp) | 0) >>> 0), 0xffffffff, 32); // 58e365: cmp dword ptr [ebp], -1
        if (!R.zf) { pc = 0x58e4af; continue; } // 58e369: jne 0x58e4af
        pc = 0x58e36f; continue;
      case 0x58e36f:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 58e36f: mov eax, dword ptr [edi]
        R.push(0x9c79b0); // 58e371: push 0x9c79b0
        R.push((R.eax >>> 0)); // 58e376: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 58e377: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 58e37c: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58e37e: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 58e381: test esi, esi
        if (!R.zf) { pc = 0x58e3ee; continue; } // 58e383: jne 0x58e3ee
        pc = 0x58e385; continue;
      case 0x58e385:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58e385: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 58e389: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 58e390: push ecx
        R.push((R.edx >>> 0)); // 58e391: push edx
        R.push((R.eax >>> 0)); // 58e392: push eax
        R.push((R.eax >>> 0)); // 58e393: push eax
        R.push(0x9c7540); // 58e394: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58e399: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58e39e: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 58e3a1: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 58e3a5: lea ecx, [esp + 0x118]
        R.push(0x9c7980); // 58e3ac: push 0x9c7980
        R.push(0x58); // 58e3b1: push 0x58
        R.push((R.eax >>> 0)); // 58e3b3: push eax
        R.push((R.ecx >>> 0)); // 58e3b4: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58e3b5: call 0x90d130
        R.push((R.eax >>> 0)); // 58e3ba: push eax
        R.push(0x9a8120); // 58e3bb: push 0x9a8120
        R.push(0xae24d0); // 58e3c0: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 58e3c5: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58e3ca: add esp, 0x1c
        R.push(0x9c7970); // 58e3cd: push 0x9c7970
        R.push(0xae28bc); // 58e3d2: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 58e3d7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58e3dc: add esp, 8
        R.push(0xae24d0); // 58e3df: push 0xae24d0
        R.push(0x9c78b0); // 58e3e4: push 0x9c78b0
        pc = 0x58e68a; continue; // 58e3e9: jmp 0x58e68a
      case 0x58e3ee:
        R.push(0x2); // 58e3ee: push 2
        R.push(0x0); // 58e3f0: push 0
        R.push((R.esi >>> 0)); // 58e3f2: push esi
        R.call(0x946a22, { n: 0, thisEcx: false, calleeClean: false }); // 58e3f3: call 0x946a22
        R.push((R.esi >>> 0)); // 58e3f8: push esi
        R.call(0x946aae, { n: 0, thisEcx: false, calleeClean: false }); // 58e3f9: call 0x946aae
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 58e3fe: mov dword ptr [ebp], eax
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 58e401: mov dword ptr [ebx], eax
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 58e403: mov edx, dword ptr [edi + 4]
        R.eax = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 58e406: mov eax, dword ptr [esp + 0x234]
        R.push((R.esi >>> 0)); // 58e40d: push esi
        R.push(0x1); // 58e40e: push 1
        R.push((R.edx >>> 0)); // 58e410: push edx
        R.push((R.eax >>> 0)); // 58e411: push eax
        R.call(0x945ce6, { n: 8, thisEcx: true, calleeClean: false }); // 58e412: call 0x945ce6
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 58e417: add esp, 0x20
        R.sub((R.eax >>> 0), 0x1, 32); // 58e41a: cmp eax, 1
        if (R.zf) { pc = 0x58e455; continue; } // 58e41d: je 0x58e455
        pc = 0x58e41f; continue;
      case 0x58e41f:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 58e41f: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58e426: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 58e42a: push ecx
        R.push((R.edx >>> 0)); // 58e42b: push edx
        R.push(0x0); // 58e42c: push 0
        R.push(0x0); // 58e42e: push 0
        R.push(0x9c7540); // 58e430: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58e435: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58e43a: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58e43d: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58e444: lea ecx, [esp + 0x18]
        R.push(0x9c7880); // 58e448: push 0x9c7880
        R.push(0x65); // 58e44d: push 0x65
        R.push((R.eax >>> 0)); // 58e44f: push eax
        pc = 0x58e91e; continue; // 58e450: jmp 0x58e91e
      case 0x58e455:
        R.push((R.esi >>> 0)); // 58e455: push esi
        R.push(0x1); // 58e456: push 1
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58e458: lea edx, [esp + 0x18]
        R.push(0x4); // 58e45c: push 4
        R.push((R.edx >>> 0)); // 58e45e: push edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0xffffffff); // 58e45f: mov dword ptr [esp + 0x20], 0xffffffff
        R.call(0x945ce6, { n: 4, thisEcx: true, calleeClean: false }); // 58e467: call 0x945ce6
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 58e46c: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 58e46f: cmp eax, 1
        if (R.zf) { pc = 0x58e98b; continue; } // 58e472: je 0x58e98b
        pc = 0x58e478; continue;
      case 0x58e478:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58e478: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58e47f: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 58e483: push eax
        R.push((R.ecx >>> 0)); // 58e484: push ecx
        R.push(0x0); // 58e485: push 0
        R.push(0x0); // 58e487: push 0
        R.push(0x9c7540); // 58e489: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58e48e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58e493: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 58e496: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 58e49d: lea eax, [esp + 0x18]
        R.push(0x9c784c); // 58e4a1: push 0x9c784c
        R.push(0x6e); // 58e4a6: push 0x6e
        R.push((R.edx >>> 0)); // 58e4a8: push edx
        R.push((R.eax >>> 0)); // 58e4a9: push eax
        pc = 0x58e91f; continue; // 58e4aa: jmp 0x58e91f
      case 0x58e4af:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 58e4af: cmp eax, -1
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 58e4b2: mov eax, dword ptr [ebp]
        if (R.zf) { pc = 0x58e5b6; continue; } // 58e4b5: je 0x58e5b6
        pc = 0x58e4bb; continue;
      case 0x58e4bb:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 58e4bb: cmp eax, -1
        if (!R.zf) { pc = 0x58e5bf; continue; } // 58e4be: jne 0x58e5bf
        pc = 0x58e4c4; continue;
      case 0x58e4c4:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 58e4c4: mov ecx, dword ptr [edi]
        R.push(0x9c7848); // 58e4c6: push 0x9c7848
        R.push((R.ecx >>> 0)); // 58e4cb: push ecx
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 58e4cc: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 58e4d1: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58e4d3: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 58e4d6: test esi, esi
        if (!R.zf) { pc = 0x58e50f; continue; } // 58e4d8: jne 0x58e50f
        pc = 0x58e4da; continue;
      case 0x58e4da:
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 58e4da: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 58e4e1: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 58e4e5: push edx
        R.push((R.eax >>> 0)); // 58e4e6: push eax
        R.push((R.esi >>> 0)); // 58e4e7: push esi
        R.push((R.esi >>> 0)); // 58e4e8: push esi
        R.push(0x9c7540); // 58e4e9: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58e4ee: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58e4f3: add esp, 0x14
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 58e4f6: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58e4fd: lea edx, [esp + 0x18]
        R.push(0x9c781c); // 58e501: push 0x9c781c
        R.push(0x7f); // 58e506: push 0x7f
        R.push((R.ecx >>> 0)); // 58e508: push ecx
        R.push((R.edx >>> 0)); // 58e509: push edx
        pc = 0x58e656; continue; // 58e50a: jmp 0x58e656
      case 0x58e50f:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 58e50f: mov eax, dword ptr [ebx]
        R.push(0x0); // 58e511: push 0
        R.push((R.eax >>> 0)); // 58e513: push eax
        R.push((R.esi >>> 0)); // 58e514: push esi
        R.call(0x946a22, { n: 3, thisEcx: false, calleeClean: false }); // 58e515: call 0x946a22
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 58e51a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58e51d: test eax, eax
        if (R.zf) { pc = 0x58e55a; continue; } // 58e51f: je 0x58e55a
        pc = 0x58e521; continue;
      case 0x58e521:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 58e521: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58e528: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 58e52c: push ecx
        R.push((R.edx >>> 0)); // 58e52d: push edx
        R.push(0x0); // 58e52e: push 0
        R.push(0x0); // 58e530: push 0
        R.push(0x9c7540); // 58e532: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58e537: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58e53c: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58e53f: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58e546: lea ecx, [esp + 0x18]
        R.push(0x9c77e8); // 58e54a: push 0x9c77e8
        R.push(0x86); // 58e54f: push 0x86
        R.push((R.eax >>> 0)); // 58e554: push eax
        pc = 0x58e91e; continue; // 58e555: jmp 0x58e91e
      case 0x58e55a:
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 58e55a: mov edx, dword ptr [edi + 4]
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 58e55d: mov eax, dword ptr [esp + 0x224]
        R.push((R.esi >>> 0)); // 58e564: push esi
        R.push(0x1); // 58e565: push 1
        R.push((R.edx >>> 0)); // 58e567: push edx
        R.push((R.eax >>> 0)); // 58e568: push eax
        R.call(0x945ce6, { n: 4, thisEcx: true, calleeClean: false }); // 58e569: call 0x945ce6
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 58e56e: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 58e571: cmp eax, 1
        if (R.zf) { pc = 0x58e5af; continue; } // 58e574: je 0x58e5af
        pc = 0x58e576; continue;
      case 0x58e576:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 58e576: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58e57d: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 58e581: push ecx
        R.push((R.edx >>> 0)); // 58e582: push edx
        R.push(0x0); // 58e583: push 0
        R.push(0x0); // 58e585: push 0
        R.push(0x9c7540); // 58e587: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58e58c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58e591: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58e594: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58e59b: lea ecx, [esp + 0x18]
        R.push(0x9c77bc); // 58e59f: push 0x9c77bc
        R.push(0x8e); // 58e5a4: push 0x8e
        R.push((R.eax >>> 0)); // 58e5a9: push eax
        pc = 0x58e91e; continue; // 58e5aa: jmp 0x58e91e
      case 0x58e5af:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 58e5af: mov edx, dword ptr [ebx]
        pc = 0x58e988; continue; // 58e5b1: jmp 0x58e988
      case 0x58e5b6:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 58e5b6: cmp eax, -1
        if (R.zf) { pc = 0x58e994; continue; } // 58e5b9: je 0x58e994
        pc = 0x58e5bf; continue;
      case 0x58e5bf:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 58e5bf: mov eax, dword ptr [edi]
        R.push(0x9c7848); // 58e5c1: push 0x9c7848
        R.push((R.eax >>> 0)); // 58e5c6: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 58e5c7: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 58e5cc: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58e5ce: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 58e5d1: test esi, esi
        if (!R.zf) { pc = 0x58e60a; continue; } // 58e5d3: jne 0x58e60a
        pc = 0x58e5d5; continue;
      case 0x58e5d5:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 58e5d5: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58e5dc: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 58e5e0: push ecx
        R.push((R.edx >>> 0)); // 58e5e1: push edx
        R.push((R.eax >>> 0)); // 58e5e2: push eax
        R.push((R.eax >>> 0)); // 58e5e3: push eax
        R.push(0x9c7540); // 58e5e4: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58e5e9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58e5ee: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58e5f1: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58e5f8: lea ecx, [esp + 0x18]
        R.push(0x9c781c); // 58e5fc: push 0x9c781c
        R.push(0xa1); // 58e601: push 0xa1
        R.push((R.eax >>> 0)); // 58e606: push eax
        R.push((R.ecx >>> 0)); // 58e607: push ecx
        pc = 0x58e656; continue; // 58e608: jmp 0x58e656
      case 0x58e60a:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 58e60a: mov edx, dword ptr [ebp]
        R.push(0x0); // 58e60d: push 0
        R.push((R.edx >>> 0)); // 58e60f: push edx
        R.push((R.esi >>> 0)); // 58e610: push esi
        R.call(0x946a22, { n: 3, thisEcx: false, calleeClean: false }); // 58e611: call 0x946a22
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 58e616: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58e619: test eax, eax
        if (R.zf) { pc = 0x58e6b5; continue; } // 58e61b: je 0x58e6b5
        pc = 0x58e621; continue;
      case 0x58e621:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58e621: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58e628: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 58e62c: push eax
        R.push((R.ecx >>> 0)); // 58e62d: push ecx
        R.push(0x0); // 58e62e: push 0
        R.push(0x0); // 58e630: push 0
        R.push(0x9c7540); // 58e632: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58e637: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58e63c: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 58e63f: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 58e646: lea eax, [esp + 0x18]
        R.push(0x9c7788); // 58e64a: push 0x9c7788
        R.push(0xa8); // 58e64f: push 0xa8
        R.push((R.edx >>> 0)); // 58e654: push edx
        R.push((R.eax >>> 0)); // 58e655: push eax
        pc = 0x58e656; continue;
      case 0x58e656:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58e656: call 0x90d130
        R.push((R.eax >>> 0)); // 58e65b: push eax
        R.push(0x9a8120); // 58e65c: push 0x9a8120
        R.push(0xae24d0); // 58e661: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 58e666: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58e66b: add esp, 0x1c
        R.push(0x9c7774); // 58e66e: push 0x9c7774
        R.push(0xae28bc); // 58e673: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 58e678: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58e67d: add esp, 8
        R.push(0xae24d0); // 58e680: push 0xae24d0
        R.push(0x9c7680); // 58e685: push 0x9c7680
        pc = 0x58e68a; continue;
      case 0x58e68a:
        R.push(0xae26c4); // 58e68a: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 58e68f: call 0x66f4e0
        R.push(0x0); // 58e694: push 0
        R.push(0xae26c4); // 58e696: push 0xae26c4
        R.push(0xae28bc); // 58e69b: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 58e6a0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 58e6a5: add esp, 0x18
        R.edi = (R.pop()) | 0; // 58e6a8: pop edi
        R.esi = (R.pop()) | 0; // 58e6a9: pop esi
        R.ebp = (R.pop()) | 0; // 58e6aa: pop ebp
        R.ebx = (R.pop()) | 0; // 58e6ab: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 58e6ac: add esp, 0x208
        return R.ret(3); // 58e6b2: ret 0xc
      case 0x58e6b5:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 58e6b5: mov ecx, dword ptr [edi + 4]
        R.push(0x1); // 58e6b8: push 1
        R.push((R.ecx >>> 0)); // 58e6ba: push ecx
        R.push((R.esi >>> 0)); // 58e6bb: push esi
        R.call(0x946a22, { n: 0, thisEcx: false, calleeClean: false }); // 58e6bc: call 0x946a22
        R.push((R.esi >>> 0)); // 58e6c1: push esi
        R.push(0x1); // 58e6c2: push 1
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 58e6c4: lea edx, [esp + 0x24]
        R.push(0x4); // 58e6c8: push 4
        R.push((R.edx >>> 0)); // 58e6ca: push edx
        R.call(0x945bfe, { n: 7, thisEcx: true, calleeClean: false }); // 58e6cb: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58e6d0: add esp, 0x1c
        R.sub((R.eax >>> 0), 0x1, 32); // 58e6d3: cmp eax, 1
        if (R.zf) { pc = 0x58e746; continue; } // 58e6d6: je 0x58e746
        pc = 0x58e6d8; continue;
      case 0x58e6d8:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58e6d8: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58e6df: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 58e6e3: push eax
        R.push((R.ecx >>> 0)); // 58e6e4: push ecx
        R.push(0x0); // 58e6e5: push 0
        R.push(0x0); // 58e6e7: push 0
        R.push(0x9c7540); // 58e6e9: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58e6ee: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58e6f3: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 58e6f6: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 58e6fd: lea eax, [esp + 0x18]
        R.push(0x9c764c); // 58e701: push 0x9c764c
        R.push(0xb1); // 58e706: push 0xb1
        R.push((R.edx >>> 0)); // 58e70b: push edx
        R.push((R.eax >>> 0)); // 58e70c: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58e70d: call 0x90d130
        R.push((R.eax >>> 0)); // 58e712: push eax
        R.push(0x9a8120); // 58e713: push 0x9a8120
        R.push(0xae24d0); // 58e718: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 58e71d: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58e722: add esp, 0x1c
        R.push(0x9c7970); // 58e725: push 0x9c7970
        R.push(0xae28bc); // 58e72a: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 58e72f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58e734: add esp, 8
        R.push(0xae24d0); // 58e737: push 0xae24d0
        R.push(0x9c78b0); // 58e73c: push 0x9c78b0
        pc = 0x58e953; continue; // 58e741: jmp 0x58e953
      case 0x58e746:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 58e746: mov eax, dword ptr [esp + 0x10]
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 58e74a: or ebx, 0xffffffff
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 58e74d: cmp eax, ebx
        if (R.cLE) { pc = 0x58e803; continue; } // 58e74f: jle 0x58e803
        pc = 0x58e755; continue;
      case 0x58e755:
        R.push(0x0); // 58e755: push 0
        R.push((R.eax >>> 0)); // 58e757: push eax
        R.push((R.esi >>> 0)); // 58e758: push esi
        R.call(0x946a22, { n: 3, thisEcx: false, calleeClean: false }); // 58e759: call 0x946a22
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 58e75e: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58e761: test eax, eax
        if (R.zf) { pc = 0x58e79e; continue; } // 58e763: je 0x58e79e
        pc = 0x58e765; continue;
      case 0x58e765:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 58e765: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58e76c: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 58e770: push ecx
        R.push((R.edx >>> 0)); // 58e771: push edx
        R.push(0x0); // 58e772: push 0
        R.push(0x0); // 58e774: push 0
        R.push(0x9c7540); // 58e776: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58e77b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58e780: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58e783: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58e78a: lea ecx, [esp + 0x18]
        R.push(0x9c7614); // 58e78e: push 0x9c7614
        R.push(0xbc); // 58e793: push 0xbc
        R.push((R.eax >>> 0)); // 58e798: push eax
        pc = 0x58e91e; continue; // 58e799: jmp 0x58e91e
      case 0x58e79e:
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 58e79e: mov edx, dword ptr [edi + 4]
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 58e7a1: mov eax, dword ptr [esp + 0x224]
        R.push((R.esi >>> 0)); // 58e7a8: push esi
        R.push(0x1); // 58e7a9: push 1
        R.push((R.edx >>> 0)); // 58e7ab: push edx
        R.push((R.eax >>> 0)); // 58e7ac: push eax
        R.call(0x945ce6, { n: 4, thisEcx: true, calleeClean: false }); // 58e7ad: call 0x945ce6
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 58e7b2: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 58e7b5: cmp eax, 1
        if (R.zf) { pc = 0x58e7f3; continue; } // 58e7b8: je 0x58e7f3
        pc = 0x58e7ba; continue;
      case 0x58e7ba:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 58e7ba: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58e7c1: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 58e7c5: push ecx
        R.push((R.edx >>> 0)); // 58e7c6: push edx
        R.push(0x0); // 58e7c7: push 0
        R.push(0x0); // 58e7c9: push 0
        R.push(0x9c7540); // 58e7cb: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58e7d0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58e7d5: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58e7d8: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58e7df: lea ecx, [esp + 0x18]
        R.push(0x9c75e4); // 58e7e3: push 0x9c75e4
        R.push(0xc4); // 58e7e8: push 0xc4
        R.push((R.eax >>> 0)); // 58e7ed: push eax
        pc = 0x58e91e; continue; // 58e7ee: jmp 0x58e91e
      case 0x58e7f3:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 58e7f3: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 58e7f7: mov dword ptr [esp + 0x10], ebx
        R.m.w32(((R.ebp) | 0) >>> 0, (R.edx >>> 0)); // 58e7fb: mov dword ptr [ebp], edx
        pc = 0x58e98b; continue; // 58e7fe: jmp 0x58e98b
      case 0x58e803:
        R.push(0x2); // 58e803: push 2
        R.push(0x0); // 58e805: push 0
        R.push((R.esi >>> 0)); // 58e807: push esi
        R.call(0x946a22, { n: 0, thisEcx: false, calleeClean: false }); // 58e808: call 0x946a22
        R.push((R.esi >>> 0)); // 58e80d: push esi
        R.call(0x946aae, { n: 0, thisEcx: false, calleeClean: false }); // 58e80e: call 0x946aae
        R.ecx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 58e813: mov ecx, dword ptr [esp + 0x234]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 58e81a: mov dword ptr [esp + 0x24], eax
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 58e81e: mov eax, dword ptr [edi + 4]
        R.push((R.esi >>> 0)); // 58e821: push esi
        R.push(0x1); // 58e822: push 1
        R.push((R.eax >>> 0)); // 58e824: push eax
        R.push((R.ecx >>> 0)); // 58e825: push ecx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 58e826: mov dword ptr [esp + 0x30], ebx
        R.call(0x945ce6, { n: 8, thisEcx: true, calleeClean: false }); // 58e82a: call 0x945ce6
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 58e82f: add esp, 0x20
        R.sub((R.eax >>> 0), 0x1, 32); // 58e832: cmp eax, 1
        if (R.zf) { pc = 0x58e871; continue; } // 58e835: je 0x58e871
        pc = 0x58e837; continue;
      case 0x58e837:
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 58e837: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 58e83e: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 58e842: push edx
        R.push((R.eax >>> 0)); // 58e843: push eax
        R.push(0x0); // 58e844: push 0
        R.push(0x0); // 58e846: push 0
        R.push(0x9c7540); // 58e848: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58e84d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58e852: add esp, 0x14
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 58e855: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58e85c: lea edx, [esp + 0x18]
        R.push(0x9c75e4); // 58e860: push 0x9c75e4
        R.push(0xdb); // 58e865: push 0xdb
        R.push((R.ecx >>> 0)); // 58e86a: push ecx
        R.push((R.edx >>> 0)); // 58e86b: push edx
        pc = 0x58e91f; continue; // 58e86c: jmp 0x58e91f
      case 0x58e871:
        R.push((R.esi >>> 0)); // 58e871: push esi
        R.push(0x1); // 58e872: push 1
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 58e874: lea eax, [esp + 0x18]
        R.push(0x4); // 58e878: push 4
        R.push((R.eax >>> 0)); // 58e87a: push eax
        R.call(0x945ce6, { n: 4, thisEcx: true, calleeClean: false }); // 58e87b: call 0x945ce6
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 58e880: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 58e883: cmp eax, 1
        if (R.zf) { pc = 0x58e8be; continue; } // 58e886: je 0x58e8be
        pc = 0x58e888; continue;
      case 0x58e888:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 58e888: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58e88f: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 58e893: push ecx
        R.push((R.edx >>> 0)); // 58e894: push edx
        R.push(0x0); // 58e895: push 0
        R.push(0x0); // 58e897: push 0
        R.push(0x9c7540); // 58e899: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58e89e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58e8a3: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58e8a6: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58e8ad: lea ecx, [esp + 0x18]
        R.push(0x9c75ac); // 58e8b1: push 0x9c75ac
        R.push(0xe2); // 58e8b6: push 0xe2
        R.push((R.eax >>> 0)); // 58e8bb: push eax
        pc = 0x58e91e; continue; // 58e8bc: jmp 0x58e91e
      case 0x58e8be:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 58e8be: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 58e8c1: mov eax, dword ptr [edi + 4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 58e8c4: add edx, eax
        R.push(0x0); // 58e8c6: push 0
        R.push((R.edx >>> 0)); // 58e8c8: push edx
        R.push((R.esi >>> 0)); // 58e8c9: push esi
        R.call(0x946a22, { n: 0, thisEcx: false, calleeClean: false }); // 58e8ca: call 0x946a22
        R.push((R.esi >>> 0)); // 58e8cf: push esi
        R.push(0x1); // 58e8d0: push 1
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 58e8d2: lea eax, [esp + 0x28]
        R.push(0x4); // 58e8d6: push 4
        R.push((R.eax >>> 0)); // 58e8d8: push eax
        R.call(0x945ce6, { n: 7, thisEcx: true, calleeClean: false }); // 58e8d9: call 0x945ce6
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58e8de: add esp, 0x1c
        R.sub((R.eax >>> 0), 0x1, 32); // 58e8e1: cmp eax, 1
        if (R.zf) { pc = 0x58e984; continue; } // 58e8e4: je 0x58e984
        pc = 0x58e8ea; continue;
      case 0x58e8ea:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 58e8ea: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58e8f1: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 58e8f5: push ecx
        R.push((R.edx >>> 0)); // 58e8f6: push edx
        R.push(0x0); // 58e8f7: push 0
        R.push(0x0); // 58e8f9: push 0
        R.push(0x9c7540); // 58e8fb: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58e900: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58e905: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58e908: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58e90f: lea ecx, [esp + 0x18]
        R.push(0x9c756c); // 58e913: push 0x9c756c
        R.push(0xec); // 58e918: push 0xec
        R.push((R.eax >>> 0)); // 58e91d: push eax
        pc = 0x58e91e; continue;
      case 0x58e91e:
        R.push((R.ecx >>> 0)); // 58e91e: push ecx
        pc = 0x58e91f; continue;
      case 0x58e91f:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58e91f: call 0x90d130
        R.push((R.eax >>> 0)); // 58e924: push eax
        R.push(0x9a8120); // 58e925: push 0x9a8120
        R.push(0xae24d0); // 58e92a: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 58e92f: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58e934: add esp, 0x1c
        R.push(0x9c7774); // 58e937: push 0x9c7774
        R.push(0xae28bc); // 58e93c: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 58e941: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58e946: add esp, 8
        R.push(0xae24d0); // 58e949: push 0xae24d0
        R.push(0x9c7680); // 58e94e: push 0x9c7680
        pc = 0x58e953; continue;
      case 0x58e953:
        R.push(0xae26c4); // 58e953: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 58e958: call 0x66f4e0
        R.push(0x0); // 58e95d: push 0
        R.push(0xae26c4); // 58e95f: push 0xae26c4
        R.push(0xae28bc); // 58e964: push 0xae28bc
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 58e969: call 0x5e8290
        R.push((R.esi >>> 0)); // 58e96e: push esi
        R.call(0x945a09, { n: 7, thisEcx: false, calleeClean: false }); // 58e96f: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58e974: add esp, 0x1c
        R.edi = (R.pop()) | 0; // 58e977: pop edi
        R.esi = (R.pop()) | 0; // 58e978: pop esi
        R.ebp = (R.pop()) | 0; // 58e979: pop ebp
        R.ebx = (R.pop()) | 0; // 58e97a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 58e97b: add esp, 0x208
        return R.ret(3); // 58e981: ret 0xc
      case 0x58e984:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 58e984: mov edx, dword ptr [esp + 0x14]
        pc = 0x58e988; continue;
      case 0x58e988:
        R.m.w32(((R.ebp) | 0) >>> 0, (R.edx >>> 0)); // 58e988: mov dword ptr [ebp], edx
        pc = 0x58e98b; continue;
      case 0x58e98b:
        R.push((R.esi >>> 0)); // 58e98b: push esi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 58e98c: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58e991: add esp, 4
        pc = 0x58e994; continue;
      case 0x58e994:
        R.edi = (R.pop()) | 0; // 58e994: pop edi
        R.esi = (R.pop()) | 0; // 58e995: pop esi
        R.ebp = (R.pop()) | 0; // 58e996: pop ebp
        R.ebx = (R.pop()) | 0; // 58e997: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 58e998: add esp, 0x208
        return R.ret(3); // 58e99e: ret 0xc
      default: throw new Error(`f_58e340: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
