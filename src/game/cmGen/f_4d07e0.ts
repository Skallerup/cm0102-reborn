// 0x4d07e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53c190=5, 540980=2, 540a50=3, 542740=1, 556570=1tc, 598370=0t, 5a0590=1tc, 5e8290=9, 7c5fe0=6tc, 843e10=4tc, 849ce0=4tc, 896c60=4tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4d07e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4d07e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4d07e0:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 4d07e0: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 4d07e6: push ebx
        R.push((R.esi >>> 0)); // 4d07e7: push esi
        R.esi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 4d07e8: mov esi, dword ptr [esp + 0x214]
        R.push((R.edi >>> 0)); // 4d07ef: push edi
        R.ebx = ((R.ecx >>> 0)) | 0; // 4d07f0: mov ebx, ecx
        R.edi = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 4d07f2: mov edi, dword ptr [esi + 0x39]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4d07f5: test edi, edi
        if (!R.zf) { pc = 0x4d082c; continue; } // 4d07f7: jne 0x4d082c
        pc = 0x4d07f9; continue;
      case 0x4d07f9:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 4d07f9: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 4d07fd: lea ecx, [esp + 0x114]
        R.push((R.eax >>> 0)); // 4d0804: push eax
        R.push((R.ecx >>> 0)); // 4d0805: push ecx
        R.push((R.edi >>> 0)); // 4d0806: push edi
        R.push((R.edi >>> 0)); // 4d0807: push edi
        R.push(0x9a8190); // 4d0808: push 0x9a8190
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4d080d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4d0812: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 4d0815: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 4d0819: lea eax, [esp + 0x114]
        R.push(0x1729); // 4d0820: push 0x1729
        R.push((R.edx >>> 0)); // 4d0825: push edx
        R.push((R.eax >>> 0)); // 4d0826: push eax
        pc = 0x4d08bd; continue; // 4d0827: jmp 0x4d08bd
      case 0x4d082c:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4d082c: lea ecx, [esp + 0x10]
        R.push(0x1); // 4d0830: push 1
        R.push((R.ecx >>> 0)); // 4d0832: push ecx
        R.push((R.edi >>> 0)); // 4d0833: push edi
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 4d0834: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4d0839: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d083c: test eax, eax
        if (R.zf) { pc = 0x4d0857; continue; } // 4d083e: je 0x4d0857
        pc = 0x4d0840; continue;
      case 0x4d0840:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4d0840: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d0844: test eax, eax
        if (!R.zf) { pc = 0x4d0857; continue; } // 4d0846: jne 0x4d0857
        pc = 0x4d0848; continue;
      case 0x4d0848:
        R.push(0x1); // 4d0848: push 1
        R.push(0x0); // 4d084a: push 0
        R.push((R.edi >>> 0)); // 4d084c: push edi
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 4d084d: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4d0852: add esp, 0xc
        R.edi = ((R.eax >>> 0)) | 0; // 4d0855: mov edi, eax
        pc = 0x4d0857; continue;
      case 0x4d0857:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4d0857: test esi, esi
        if (R.zf) { pc = 0x4d088d; continue; } // 4d0859: je 0x4d088d
        pc = 0x4d085b; continue;
      case 0x4d085b:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4d085b: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4d085d: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4d0863: cmp eax, ecx
        if (!R.cL) { pc = 0x4d088d; continue; } // 4d0865: jge 0x4d088d
        pc = 0x4d0867; continue;
      case 0x4d0867:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d0867: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4d086a: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d086d: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4d086f: mov eax, dword ptr [0xae2d0c]
        R.eax = (R.m.u32(((R.edx + R.eax) | 0) >>> 0)) | 0; // 4d0874: mov eax, dword ptr [edx + eax]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d0877: test eax, eax
        if (R.cL) { pc = 0x4d088d; continue; } // 4d0879: jl 0x4d088d
        pc = 0x4d087b; continue;
      case 0x4d087b:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4d087b: mov edx, dword ptr [ebx]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d087d: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4d0880: shl eax, 4
        R.ecx = ((R.eax >>> 0)) | 0; // 4d0883: mov ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 4d0885: add ecx, edx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 4d0887: mov dword ptr [esp + 0xc], ecx
        if (!R.zf) { pc = 0x4d08fc; continue; } // 4d088b: jne 0x4d08fc
        pc = 0x4d088d; continue;
      case 0x4d088d:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 4d088d: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 4d0894: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 4d0898: push ecx
        R.push((R.edx >>> 0)); // 4d0899: push edx
        R.push(0x0); // 4d089a: push 0
        R.push(0x0); // 4d089c: push 0
        R.push(0x9a8190); // 4d089e: push 0x9a8190
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4d08a3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4d08a8: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 4d08ab: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4d08b2: lea ecx, [esp + 0x14]
        R.push(0x1735); // 4d08b6: push 0x1735
        R.push((R.eax >>> 0)); // 4d08bb: push eax
        R.push((R.ecx >>> 0)); // 4d08bc: push ecx
        pc = 0x4d08bd; continue;
      case 0x4d08bd:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4d08bd: call 0x90d130
        R.push((R.eax >>> 0)); // 4d08c2: push eax
        R.push(0x9870e8); // 4d08c3: push 0x9870e8
        R.push(0xae24d0); // 4d08c8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4d08cd: call 0x944c9f
        R.push(0x0); // 4d08d2: push 0
        R.push(0xae24d0); // 4d08d4: push 0xae24d0
        R.push(0x9870e0); // 4d08d9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4d08de: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4d08e3: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4d08e6: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 4d08f0: pop edi
        R.esi = (R.pop()) | 0; // 4d08f1: pop esi
        R.ebx = (R.pop()) | 0; // 4d08f2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 4d08f3: add esp, 0x208
        return R.ret(1); // 4d08f9: ret 4
      case 0x4d08fc:
        R.edx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4d08fc: mov edx, dword ptr [0xae1050]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4d0902: mov ecx, dword ptr [edx]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d0904: add ecx, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.ecx >>> 0)); // 4d0906: mov dword ptr [0xae1080], ecx
        if (R.zf) { pc = 0x4d0926; continue; } // 4d090c: je 0x4d0926
        pc = 0x4d090e; continue;
      case 0x4d090e:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 4d090e: mov eax, dword ptr [ecx + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4d0911: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4d0917: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4d091a: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d091d: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d091f: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4d0921: lea eax, [edx + ecx*4]
        pc = 0x4d0928; continue; // 4d0924: jmp 0x4d0928
      case 0x4d0926:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4d0926: xor eax, eax
        pc = 0x4d0928; continue;
      case 0x4d0928:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4d0928: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 4d092a: mov ecx, dword ptr [0xb74350]
        R.push(0x0); // 4d0930: push 0
        R.push((R.eax >>> 0)); // 4d0932: push eax
        R.push(0x0); // 4d0933: push 0
        R.push(0x0); // 4d0935: push 0
        R.push(0xffffffff); // 4d0937: push -1
        R.push((R.esi >>> 0)); // 4d0939: push esi
        R.call(0x7c5fe0, { n: 6, thisEcx: true, calleeClean: true }); // 4d093a: call 0x7c5fe0
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 4d093f: mov ecx, dword ptr [0xae28f0]
        R.push((R.esi >>> 0)); // 4d0945: push esi
        R.call(0x556570, { n: 1, thisEcx: true, calleeClean: true }); // 4d0946: call 0x556570
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 4d094b: mov ecx, dword ptr [esi + 0x39]
        R.push(0x1); // 4d094e: push 1
        R.push(0x0); // 4d0950: push 0
        R.push((R.esi >>> 0)); // 4d0952: push esi
        R.push((R.ecx >>> 0)); // 4d0953: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 4d0954: mov ecx, dword ptr [0xde1d08]
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 4d095a: call 0x896c60
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 4d095f: mov edx, dword ptr [esi + 0x39]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 4d0962: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 4d0968: push 1
        R.push(0x1); // 4d096a: push 1
        R.push((R.esi >>> 0)); // 4d096c: push esi
        R.push((R.edx >>> 0)); // 4d096d: push edx
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 4d096e: call 0x896c60
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4d0973: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4d0975: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d097b: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4d097e: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d0981: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx + 0x4) | 0) >>> 0)) | 0; // 4d0983: mov eax, dword ptr [ecx + edx + 4]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4d0987: cmp eax, -1
        if (R.zf) { pc = 0x4d09b2; continue; } // 4d098a: je 0x4d09b2
        pc = 0x4d098c; continue;
      case 0x4d098c:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4d098c: mov ecx, dword ptr [ebx]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d098e: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4d0991: shl eax, 4
        R.m.w32(((R.eax + R.ecx) | 0) >>> 0, 0xffffffff); // 4d0994: mov dword ptr [eax + ecx], 0xffffffff
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4d099b: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d099d: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4d09a0: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d09a3: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4d09a5: mov eax, dword ptr [0xae2d0c]
        R.m.w32(((R.edx + R.eax + 0x4) | 0) >>> 0, 0xffffffff); // 4d09aa: mov dword ptr [edx + eax + 4], 0xffffffff
        pc = 0x4d09b2; continue;
      case 0x4d09b2:
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 4d09b2: mov ecx, dword ptr [esi + 0x39]
        R.push(0x0); // 4d09b5: push 0
        R.push(0x1); // 4d09b7: push 1
        R.push(0x0); // 4d09b9: push 0
        R.push((R.esi >>> 0)); // 4d09bb: push esi
        R.push((R.ecx >>> 0)); // 4d09bc: push ecx
        R.call(0x53c190, { n: 5, thisEcx: false, calleeClean: false }); // 4d09bd: call 0x53c190
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 4d09c2: mov ecx, dword ptr [0xae2a38]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4d09c8: add esp, 0x14
        R.push((R.edi >>> 0)); // 4d09cb: push edi
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 4d09cc: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 4d09d1: mov ecx, eax
        R.call(0x598370, { n: 0, thisEcx: true, calleeClean: false }); // 4d09d3: call 0x598370
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4d09d8: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4d09da: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4d09e0: cmp eax, ecx
        if (R.cL) { pc = 0x4d09e8; continue; } // 4d09e2: jl 0x4d09e8
        pc = 0x4d09e4; continue;
      case 0x4d09e4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4d09e4: xor eax, eax
        pc = 0x4d0a0e; continue; // 4d09e6: jmp 0x4d0a0e
      case 0x4d09e8:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d09e8: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4d09eb: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d09ee: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4d09f0: mov eax, dword ptr [0xae2d0c]
        R.eax = (R.m.u32(((R.edx + R.eax) | 0) >>> 0)) | 0; // 4d09f5: mov eax, dword ptr [edx + eax]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d09f8: test eax, eax
        if (!R.cL) { pc = 0x4d0a00; continue; } // 4d09fa: jge 0x4d0a00
        pc = 0x4d09fc; continue;
      case 0x4d09fc:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4d09fc: xor eax, eax
        pc = 0x4d0a0e; continue; // 4d09fe: jmp 0x4d0a0e
      case 0x4d0a00:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4d0a00: mov ecx, dword ptr [0xae1050]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d0a06: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4d0a09: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32)) | 0; // 4d0a0c: add eax, dword ptr [ecx]
        pc = 0x4d0a0e; continue;
      case 0x4d0a0e:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d0a0e: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 4d0a10: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x4d0a2f; continue; } // 4d0a15: je 0x4d0a2f
        pc = 0x4d0a17; continue;
      case 0x4d0a17:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4d0a17: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4d0a1a: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4d0a20: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4d0a23: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d0a26: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d0a28: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 4d0a2a: lea eax, [ecx + edx*4]
        pc = 0x4d0a31; continue; // 4d0a2d: jmp 0x4d0a31
      case 0x4d0a2f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4d0a2f: xor eax, eax
        pc = 0x4d0a31; continue;
      case 0x4d0a31:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 4d0a31: mov ecx, dword ptr [0xae2a38]
        R.push((R.eax >>> 0)); // 4d0a37: push eax
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 4d0a38: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 4d0a3d: mov ecx, eax
        R.call(0x598370, { n: 0, thisEcx: true, calleeClean: false }); // 4d0a3f: call 0x598370
        R.edx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4d0a44: mov edx, dword ptr [0xde1f54]
        R.push(0x0); // 4d0a4a: push 0
        R.push(0x0); // 4d0a4c: push 0
        R.push((R.esi >>> 0)); // 4d0a4e: push esi
        R.ecx = (R.m.u32(((R.edx + 0x856) | 0) >>> 0)) | 0; // 4d0a4f: mov ecx, dword ptr [edx + 0x856]
        R.push((R.edi >>> 0)); // 4d0a55: push edi
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 4d0a56: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d0a5b: test eax, eax
        if (R.zf) { pc = 0x4d0a75; continue; } // 4d0a5d: je 0x4d0a75
        pc = 0x4d0a5f; continue;
      case 0x4d0a5f:
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4d0a5f: mov eax, dword ptr [0xde1f54]
        R.push(0x0); // 4d0a64: push 0
        R.push(0x4); // 4d0a66: push 4
        R.push((R.edi >>> 0)); // 4d0a68: push edi
        R.ecx = (R.m.u32(((R.eax + 0x856) | 0) >>> 0)) | 0; // 4d0a69: mov ecx, dword ptr [eax + 0x856]
        R.push((R.esi >>> 0)); // 4d0a6f: push esi
        R.call(0x843e10, { n: 4, thisEcx: true, calleeClean: true }); // 4d0a70: call 0x843e10
        pc = 0x4d0a75; continue;
      case 0x4d0a75:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4d0a75: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4d0a77: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4d0a7d: cmp eax, ecx
        if (R.cL) { pc = 0x4d0a85; continue; } // 4d0a7f: jl 0x4d0a85
        pc = 0x4d0a81; continue;
      case 0x4d0a81:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4d0a81: xor eax, eax
        pc = 0x4d0aac; continue; // 4d0a83: jmp 0x4d0aac
      case 0x4d0a85:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4d0a85: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d0a8b: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4d0a8e: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d0a91: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 4d0a93: mov eax, dword ptr [ecx + edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d0a96: test eax, eax
        if (!R.cL) { pc = 0x4d0a9e; continue; } // 4d0a98: jge 0x4d0a9e
        pc = 0x4d0a9a; continue;
      case 0x4d0a9a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4d0a9a: xor eax, eax
        pc = 0x4d0aac; continue; // 4d0a9c: jmp 0x4d0aac
      case 0x4d0a9e:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4d0a9e: mov ecx, dword ptr [0xae1050]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d0aa4: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4d0aa7: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32)) | 0; // 4d0aaa: add eax, dword ptr [ecx]
        pc = 0x4d0aac; continue;
      case 0x4d0aac:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d0aac: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 4d0aae: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x4d0acd; continue; } // 4d0ab3: je 0x4d0acd
        pc = 0x4d0ab5; continue;
      case 0x4d0ab5:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4d0ab5: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4d0ab8: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4d0abe: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4d0ac1: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d0ac4: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d0ac6: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 4d0ac8: lea eax, [ecx + edx*4]
        pc = 0x4d0acf; continue; // 4d0acb: jmp 0x4d0acf
      case 0x4d0acd:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4d0acd: xor eax, eax
        pc = 0x4d0acf; continue;
      case 0x4d0acf:
        R.push((R.eax >>> 0)); // 4d0acf: push eax
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, (R.eax >>> 0)); // 4d0ad0: mov dword ptr [esi + 0x39], eax
        R.call(0x542740, { n: 1, thisEcx: false, calleeClean: false }); // 4d0ad3: call 0x542740
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4d0ad8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d0adb: test eax, eax
        if (R.zf) { pc = 0x4d0aed; continue; } // 4d0add: je 0x4d0aed
        pc = 0x4d0adf; continue;
      case 0x4d0adf:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4d0adf: mov edx, dword ptr [esp + 0xc]
        R.logic(R.m.u8(((R.edx + 0x35) | 0) >>> 0) & 0x40, 8); // 4d0ae3: test byte ptr [edx + 0x35], 0x40
        if (R.zf) { pc = 0x4d0b28; continue; } // 4d0ae7: je 0x4d0b28
        pc = 0x4d0ae9; continue;
      case 0x4d0ae9:
        R.push(0x2); // 4d0ae9: push 2
        pc = 0x4d0b2a; continue; // 4d0aeb: jmp 0x4d0b2a
      case 0x4d0aed:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 4d0aed: mov eax, dword ptr [esi + 0x39]
        R.push(0x1); // 4d0af0: push 1
        R.push(0x0); // 4d0af2: push 0
        R.push((R.eax >>> 0)); // 4d0af4: push eax
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 4d0af5: call 0x540a50
        R.edi = ((R.eax >>> 0)) | 0; // 4d0afa: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4d0afc: add esp, 0xc
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4d0aff: test edi, edi
        if (R.zf) { pc = 0x4d0b28; continue; } // 4d0b01: je 0x4d0b28
        pc = 0x4d0b03; continue;
      case 0x4d0b03:
        R.push(0x1); // 4d0b03: push 1
        R.push((R.esi >>> 0)); // 4d0b05: push esi
        R.call(0x540980, { n: 2, thisEcx: false, calleeClean: false }); // 4d0b06: call 0x540980
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4d0b0b: add esp, 8
        R.eax = (((R.edi + 0xd7) | 0)) | 0; // 4d0b0e: lea eax, [edi + 0xd7]
        R.ecx = (0x32) | 0; // 4d0b14: mov ecx, 0x32
        pc = 0x4d0b19; continue;
      case 0x4d0b19:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 4d0b19: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x4d0b20; continue; } // 4d0b1b: jne 0x4d0b20
        pc = 0x4d0b1d; continue;
      case 0x4d0b1d:
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, (R.edi >>> 0)); // 4d0b1d: mov dword ptr [esi + 0x39], edi
        pc = 0x4d0b20; continue;
      case 0x4d0b20:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 4d0b20: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 4d0b23: dec ecx
        if (!R.zf) { pc = 0x4d0b19; continue; } // 4d0b24: jne 0x4d0b19
        pc = 0x4d0b26; continue;
      case 0x4d0b26:
        pc = 0x4d0b33; continue; // 4d0b26: jmp 0x4d0b33
      case 0x4d0b28:
        R.push(0x1); // 4d0b28: push 1
        pc = 0x4d0b2a; continue;
      case 0x4d0b2a:
        R.push((R.esi >>> 0)); // 4d0b2a: push esi
        R.call(0x540980, { n: 2, thisEcx: false, calleeClean: false }); // 4d0b2b: call 0x540980
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4d0b30: add esp, 8
        pc = 0x4d0b33; continue;
      case 0x4d0b33:
        R.sub(R.m.u8(((R.esi + 0x6d) | 0) >>> 0), 0x10, 8); // 4d0b33: cmp byte ptr [esi + 0x6d], 0x10
        if (!R.zf) { pc = 0x4d0b3d; continue; } // 4d0b37: jne 0x4d0b3d
        pc = 0x4d0b39; continue;
      case 0x4d0b39:
        R.m.w8(((R.esi + 0x6d) | 0) >>> 0, 0x4); // 4d0b39: mov byte ptr [esi + 0x6d], 4
        pc = 0x4d0b3d; continue;
      case 0x4d0b3d:
        R.edi = (R.pop()) | 0; // 4d0b3d: pop edi
        R.esi = (R.pop()) | 0; // 4d0b3e: pop esi
        R.ebx = (R.pop()) | 0; // 4d0b3f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 4d0b40: add esp, 0x208
        return R.ret(1); // 4d0b46: ret 4
      default: throw new Error(`f_4d07e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
