// 0x576820 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a1c50=1tc, 576630=0t, 5e8290=9, 6827d0=1tc, 6835c0=0t, 687970=1tc, 68aa80=0t, 79cee0=1tc, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_576820(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x576820;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x576820:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 576820: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 576826: push ebx
        R.push((R.esi >>> 0)); // 576827: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 576828: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 57682a: xor ebx, ebx
        R.push((R.ebx >>> 0)); // 57682c: push ebx
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 57682d: mov dword ptr [esi + 0x4c], ebx
        R.call(0x687970, { n: 1, thisEcx: true, calleeClean: true }); // 576830: call 0x687970
        R.eax = (R.m.u32(((R.esi + 0xba) | 0) >>> 0)) | 0; // 576835: mov eax, dword ptr [esi + 0xba]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 57683b: cmp eax, ebx
        if (R.zf) { pc = 0x57684e; continue; } // 57683d: je 0x57684e
        pc = 0x57683f; continue;
      case 0x57683f:
        R.push((R.eax >>> 0)); // 57683f: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 576840: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 576845: add esp, 4
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.ebx >>> 0)); // 576848: mov dword ptr [esi + 0xba], ebx
        pc = 0x57684e; continue;
      case 0x57684e:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 57684e: mov ecx, dword ptr [esi + 8]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 576851: cmp ecx, ebx
        if (R.zf) { pc = 0x57685c; continue; } // 576853: je 0x57685c
        pc = 0x576855; continue;
      case 0x576855:
        R.push(0x1); // 576855: push 1
        R.call(0x4a1c50, { n: 1, thisEcx: true, calleeClean: true }); // 576857: call 0x4a1c50
        pc = 0x57685c; continue;
      case 0x57685c:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 57685c: mov eax, dword ptr [esi + 0x30]
        R.push((R.edi >>> 0)); // 57685f: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 576860: xor edi, edi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 576862: cmp eax, ebx
        if (R.cL) { pc = 0x57687e; continue; } // 576864: jl 0x57687e
        pc = 0x576866; continue;
      case 0x576866:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 576866: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 576869: mov ecx, dword ptr [eax + edi*4]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 57686c: cmp ecx, ebx
        if (R.zf) { pc = 0x576876; continue; } // 57686e: je 0x576876
        pc = 0x576870; continue;
      case 0x576870:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 576870: mov edx, dword ptr [ecx]
        R.push(0x1); // 576872: push 1
        R.callInd(R.m.u32(((R.edx) | 0) >>> 0)); // 576874: call dword ptr [edx]
        pc = 0x576876; continue;
      case 0x576876:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 576876: mov eax, dword ptr [esi + 0x30]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 576879: inc edi
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 57687a: cmp edi, eax
        if (R.cLE) { pc = 0x576866; continue; } // 57687c: jle 0x576866
        pc = 0x57687e; continue;
      case 0x57687e:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 57687e: mov eax, dword ptr [esi]
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 576880: inc word ptr [esi + 0x40]
        R.ecx = ((R.esi >>> 0)) | 0; // 576884: mov ecx, esi
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 576886: mov dword ptr [esi + 0x30], 0xffffffff
        R.callInd(R.m.u32(((R.eax + 0x8c) | 0) >>> 0)); // 57688d: call dword ptr [eax + 0x8c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 576893: test eax, eax
        R.edi = (R.pop()) | 0; // 576895: pop edi
        if (!R.zf) { pc = 0x5768ca; continue; } // 576896: jne 0x5768ca
        pc = 0x576898; continue;
      case 0x576898:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 576898: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 57689c: lea edx, [esp + 0x108]
        R.push((R.ecx >>> 0)); // 5768a3: push ecx
        R.push((R.edx >>> 0)); // 5768a4: push edx
        R.push((R.ebx >>> 0)); // 5768a5: push ebx
        R.push((R.ebx >>> 0)); // 5768a6: push ebx
        R.push(0x9c43e8); // 5768a7: push 0x9c43e8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5768ac: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5768b1: add esp, 0x14
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 5768b4: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 5768b8: lea ecx, [esp + 0x108]
        R.push(0x264); // 5768bf: push 0x264
        R.push((R.eax >>> 0)); // 5768c4: push eax
        pc = 0x576979; continue; // 5768c5: jmp 0x576979
      case 0x5768ca:
        R.ecx = ((R.esi >>> 0)) | 0; // 5768ca: mov ecx, esi
        R.call(0x576630, { n: 0, thisEcx: true, calleeClean: false }); // 5768cc: call 0x576630
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5768d1: test eax, eax
        if (!R.zf) { pc = 0x576905; continue; } // 5768d3: jne 0x576905
        pc = 0x5768d5; continue;
      case 0x5768d5:
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 5768d5: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 5768dc: lea eax, [esp + 8]
        R.push((R.edx >>> 0)); // 5768e0: push edx
        R.push((R.eax >>> 0)); // 5768e1: push eax
        R.push((R.ebx >>> 0)); // 5768e2: push ebx
        R.push((R.ebx >>> 0)); // 5768e3: push ebx
        R.push(0x9c43e8); // 5768e4: push 0x9c43e8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5768e9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5768ee: add esp, 0x14
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 5768f1: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 5768f8: lea edx, [esp + 8]
        R.push(0x26b); // 5768fc: push 0x26b
        R.push((R.ecx >>> 0)); // 576901: push ecx
        R.push((R.edx >>> 0)); // 576902: push edx
        pc = 0x57697a; continue; // 576903: jmp 0x57697a
      case 0x576905:
        R.ecx = ((R.esi >>> 0)) | 0; // 576905: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 576907: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57690c: test eax, eax
        if (!R.zf) { pc = 0x576940; continue; } // 57690e: jne 0x576940
        pc = 0x576910; continue;
      case 0x576910:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 576910: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 576917: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 57691b: push eax
        R.push((R.ecx >>> 0)); // 57691c: push ecx
        R.push((R.ebx >>> 0)); // 57691d: push ebx
        R.push((R.ebx >>> 0)); // 57691e: push ebx
        R.push(0x9c43e8); // 57691f: push 0x9c43e8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 576924: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 576929: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 57692c: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 576933: lea eax, [esp + 8]
        R.push(0x271); // 576937: push 0x271
        R.push((R.edx >>> 0)); // 57693c: push edx
        R.push((R.eax >>> 0)); // 57693d: push eax
        pc = 0x57697a; continue; // 57693e: jmp 0x57697a
      case 0x576940:
        R.push((R.ebx >>> 0)); // 576940: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 576941: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 576943: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 576948: test eax, eax
        if (!R.zf) { pc = 0x5769b1; continue; } // 57694a: jne 0x5769b1
        pc = 0x57694c; continue;
      case 0x57694c:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 57694c: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 576953: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 576957: push ecx
        R.push((R.edx >>> 0)); // 576958: push edx
        R.push((R.ebx >>> 0)); // 576959: push ebx
        R.push((R.ebx >>> 0)); // 57695a: push ebx
        R.push(0x9c43e8); // 57695b: push 0x9c43e8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 576960: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 576965: add esp, 0x14
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 576968: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 57696f: lea ecx, [esp + 8]
        R.push(0x278); // 576973: push 0x278
        R.push((R.eax >>> 0)); // 576978: push eax
        pc = 0x576979; continue;
      case 0x576979:
        R.push((R.ecx >>> 0)); // 576979: push ecx
        pc = 0x57697a; continue;
      case 0x57697a:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57697a: call 0x90d130
        R.push((R.eax >>> 0)); // 57697f: push eax
        R.push(0x9870e8); // 576980: push 0x9870e8
        R.push(0xae24d0); // 576985: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57698a: call 0x944c9f
        R.push((R.ebx >>> 0)); // 57698f: push ebx
        R.push(0xae24d0); // 576990: push 0xae24d0
        R.push(0x9870e0); // 576995: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57699a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57699f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5769a2: mov dword ptr [0xb67a34], ebx
        R.esi = (R.pop()) | 0; // 5769a8: pop esi
        R.ebx = (R.pop()) | 0; // 5769a9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5769aa: add esp, 0x200
        return R.ret(0); // 5769b0: ret 
      case 0x5769b1:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5769b1: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 5769b3: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x5c) | 0) >>> 0)); // 5769b5: call dword ptr [edx + 0x5c]
        R.ecx = ((R.esi >>> 0)) | 0; // 5769b8: mov ecx, esi
        R.call(0x68aa80, { n: 0, thisEcx: true, calleeClean: false }); // 5769ba: call 0x68aa80
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5769bf: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((0xb74340) | 0) >>> 0)) | 0; // 5769c2: mov ecx, dword ptr [0xb74340]
        R.push((R.eax >>> 0)); // 5769c8: push eax
        R.call(0x79cee0, { n: 1, thisEcx: true, calleeClean: true }); // 5769c9: call 0x79cee0
        R.esi = (R.pop()) | 0; // 5769ce: pop esi
        R.ebx = (R.pop()) | 0; // 5769cf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5769d0: add esp, 0x200
        return R.ret(0); // 5769d6: ret 
      default: throw new Error(`f_576820: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
