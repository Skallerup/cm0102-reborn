// 0x6b98c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5b57c0=1tc, 5cc7d0=0, 5e8290=9, 5fd480=1c, 600a50=5, 6bac40=0t, 6bba10=0t, 6bbe40=0t, 6bc030=1tc, 6bd6b0=1tc, 6bd760=0t, 6bd930=0t, 6be710=1tc, 6beeb0=0t, 6c3010=3tc, 6c30e0=4tc, 6c3aa0=0t, 6c54a0=0t, 6c9cd0=2tc, 6cd660=0t, 6ce110=1tc, 6ce460=1tc, 6ceb90=3tc, 6cf750=2tc, 6d0b60=0t, 6d0f80=0t, 6d1210=1tc, 6d1cc0=1, 6d4a20=132t, 6d6f70=7tc, 6f0630=0t, 6f46b0=2tc, 6f4920=4tc, 6f4aa0=0t, 6f55c0=0t, 6f6c00=3tc, 7103e0=0t, 713fc0=1tc, 714d00=0t, 7160f0=0t, 7164b0=2tc, 717410=0t, 896290=1tc, 896fe0=4tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6b98c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6b98c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6b98c0:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 6b98c0: sub esp, 0x210
        R.push((R.ebx >>> 0)); // 6b98c6: push ebx
        R.push((R.ebp >>> 0)); // 6b98c7: push ebp
        R.push((R.esi >>> 0)); // 6b98c8: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6b98c9: mov esi, ecx
        R.push((R.edi >>> 0)); // 6b98cb: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6b98cc: xor edi, edi
        R.sub(R.m.u8(((R.esi) | 0) >>> 0), 0x0, 8); // 6b98ce: cmp byte ptr [esi], 0
        if (R.zf) { pc = 0x6b99a8; continue; } // 6b98d1: je 0x6b99a8
        pc = 0x6b98d7; continue;
      case 0x6b98d7:
        R.call(0x6beeb0, { n: 0, thisEcx: true, calleeClean: false }); // 6b98d7: call 0x6beeb0
        R.ecx = ((R.esi >>> 0)) | 0; // 6b98dc: mov ecx, esi
        R.call(0x6d0f80, { n: 0, thisEcx: true, calleeClean: false }); // 6b98de: call 0x6d0f80
        R.push((R.esi >>> 0)); // 6b98e3: push esi
        R.call(0x6d1cc0, { n: 1, thisEcx: false, calleeClean: false }); // 6b98e4: call 0x6d1cc0
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6b98e9: mov eax, dword ptr [esi + 0x4792]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b98ef: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b98f2: mov cl, byte ptr [eax + 0x40]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6b98f5: test cl, cl
        if (!R.zf) { pc = 0x6b9947; continue; } // 6b98f7: jne 0x6b9947
        pc = 0x6b98f9; continue;
      case 0x6b98f9:
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6b98f9: mov eax, dword ptr [eax + 0x1c]
        R.push((R.edi >>> 0)); // 6b98fc: push edi
        R.push((R.edi >>> 0)); // 6b98fd: push edi
        R.push(0x1); // 6b98fe: push 1
        R.push(0x1); // 6b9900: push 1
        R.push((R.eax >>> 0)); // 6b9902: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6b9903: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b9908: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b990b: test eax, eax
        if (R.zf) { pc = 0x6b9947; continue; } // 6b990d: je 0x6b9947
        pc = 0x6b990f; continue;
      case 0x6b990f:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6b990f: mov ecx, dword ptr [esi + 0x4792]
        R.edx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6b9915: mov edx, dword ptr [ecx + 0x1c]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6b9918: mov ecx, dword ptr [0xb63c98]
        R.eax = (R.m.u32(((R.edx + 0xcf) | 0) >>> 0)) | 0; // 6b991e: mov eax, dword ptr [edx + 0xcf]
        R.push((R.eax >>> 0)); // 6b9924: push eax
        R.call(0x5fd480, { n: 1, thisEcx: false, calleeClean: true }); // 6b9925: call 0x5fd480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b992a: test eax, eax
        if (!R.zf) { pc = 0x6b9947; continue; } // 6b992c: jne 0x6b9947
        pc = 0x6b992e; continue;
      case 0x6b992e:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6b992e: mov ecx, dword ptr [esi + 0x4792]
        R.push((R.edi >>> 0)); // 6b9934: push edi
        R.push((R.edi >>> 0)); // 6b9935: push edi
        R.push(0x1); // 6b9936: push 1
        R.edx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6b9938: mov edx, dword ptr [ecx + 0x1c]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6b993b: mov ecx, dword ptr [0xde1d08]
        R.push((R.edx >>> 0)); // 6b9941: push edx
        R.call(0x896fe0, { n: 4, thisEcx: true, calleeClean: true }); // 6b9942: call 0x896fe0
        pc = 0x6b9947; continue;
      case 0x6b9947:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6b9947: mov eax, dword ptr [esi + 0x4792]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b994d: mov cl, byte ptr [eax + 0x41]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6b9950: test cl, cl
        if (!R.zf) { pc = 0x6baade; continue; } // 6b9952: jne 0x6baade
        pc = 0x6b9958; continue;
      case 0x6b9958:
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6b9958: mov eax, dword ptr [eax + 0x20]
        R.push((R.edi >>> 0)); // 6b995b: push edi
        R.push((R.edi >>> 0)); // 6b995c: push edi
        R.push(0x1); // 6b995d: push 1
        R.push(0x1); // 6b995f: push 1
        R.push((R.eax >>> 0)); // 6b9961: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6b9962: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b9967: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b996a: test eax, eax
        if (R.zf) { pc = 0x6baade; continue; } // 6b996c: je 0x6baade
        pc = 0x6b9972; continue;
      case 0x6b9972:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6b9972: mov ecx, dword ptr [esi + 0x4792]
        R.edx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6b9978: mov edx, dword ptr [ecx + 0x20]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6b997b: mov ecx, dword ptr [0xb63c98]
        R.eax = (R.m.u32(((R.edx + 0xcf) | 0) >>> 0)) | 0; // 6b9981: mov eax, dword ptr [edx + 0xcf]
        R.push((R.eax >>> 0)); // 6b9987: push eax
        R.call(0x5fd480, { n: 1, thisEcx: false, calleeClean: true }); // 6b9988: call 0x5fd480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b998d: test eax, eax
        if (!R.zf) { pc = 0x6baade; continue; } // 6b998f: jne 0x6baade
        pc = 0x6b9995; continue;
      case 0x6b9995:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6b9995: mov ecx, dword ptr [esi + 0x4792]
        R.push((R.edi >>> 0)); // 6b999b: push edi
        R.push((R.edi >>> 0)); // 6b999c: push edi
        R.push(0x1); // 6b999d: push 1
        R.edx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6b999f: mov edx, dword ptr [ecx + 0x20]
        R.push((R.edx >>> 0)); // 6b99a2: push edx
        pc = 0x6baad3; continue; // 6b99a3: jmp 0x6baad3
      case 0x6b99a8:
        R.eax = (((R.esi + 0x47af) | 0)) | 0; // 6b99a8: lea eax, [esi + 0x47af]
        R.edx = (0x2) | 0; // 6b99ae: mov edx, 2
        pc = 0x6b99b3; continue;
      case 0x6b99b3:
        R.ecx = (0x14) | 0; // 6b99b3: mov ecx, 0x14
        pc = 0x6b99b8; continue;
      case 0x6b99b8:
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 6b99b8: cmp byte ptr [eax], 0
        if (R.cL) { pc = 0x6b99c8; continue; } // 6b99bb: jl 0x6b99c8
        pc = 0x6b99bd; continue;
      case 0x6b99bd:
        R.sub(R.m.u32(((R.eax + 0x185) | 0) >>> 0), (R.edi >>> 0), 32); // 6b99bd: cmp dword ptr [eax + 0x185], edi
        if (!R.zf) { pc = 0x6b99c8; continue; } // 6b99c3: jne 0x6b99c8
        pc = 0x6b99c5; continue;
      case 0x6b99c5:
        R.m.w8(((R.eax) | 0) >>> 0, 0xfb); // 6b99c5: mov byte ptr [eax], 0xfb
        pc = 0x6b99c8; continue;
      case 0x6b99c8:
        R.eax = (R.add((R.eax >>> 0), 0x1be, 32)) | 0; // 6b99c8: add eax, 0x1be
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6b99cd: dec ecx
        if (!R.zf) { pc = 0x6b99b8; continue; } // 6b99ce: jne 0x6b99b8
        pc = 0x6b99d0; continue;
      case 0x6b99d0:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6b99d0: dec edx
        if (!R.zf) { pc = 0x6b99b3; continue; } // 6b99d1: jne 0x6b99b3
        pc = 0x6b99d3; continue;
      case 0x6b99d3:
        R.eax = (R.m.u32(((R.esi + 0xf576) | 0) >>> 0)) | 0; // 6b99d3: mov eax, dword ptr [esi + 0xf576]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6b99d9: cmp eax, edi
        if (R.zf) { pc = 0x6b99eb; continue; } // 6b99db: je 0x6b99eb
        pc = 0x6b99dd; continue;
      case 0x6b99dd:
        R.sub(R.m.u32(((R.eax + 0x19e) | 0) >>> 0), (R.edi >>> 0), 32); // 6b99dd: cmp dword ptr [eax + 0x19e], edi
        if (!R.zf) { pc = 0x6b99eb; continue; } // 6b99e3: jne 0x6b99eb
        pc = 0x6b99e5; continue;
      case 0x6b99e5:
        R.m.w32(((R.esi + 0xf576) | 0) >>> 0, (R.edi >>> 0)); // 6b99e5: mov dword ptr [esi + 0xf576], edi
        pc = 0x6b99eb; continue;
      case 0x6b99eb:
        R.eax = (R.m.u32(((R.esi + 0xf57a) | 0) >>> 0)) | 0; // 6b99eb: mov eax, dword ptr [esi + 0xf57a]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6b99f1: cmp eax, edi
        if (R.zf) { pc = 0x6b9a03; continue; } // 6b99f3: je 0x6b9a03
        pc = 0x6b99f5; continue;
      case 0x6b99f5:
        R.sub(R.m.u32(((R.eax + 0x19e) | 0) >>> 0), (R.edi >>> 0), 32); // 6b99f5: cmp dword ptr [eax + 0x19e], edi
        if (!R.zf) { pc = 0x6b9a03; continue; } // 6b99fb: jne 0x6b9a03
        pc = 0x6b99fd; continue;
      case 0x6b99fd:
        R.m.w32(((R.esi + 0xf57a) | 0) >>> 0, (R.edi >>> 0)); // 6b99fd: mov dword ptr [esi + 0xf57a], edi
        pc = 0x6b9a03; continue;
      case 0x6b9a03:
        R.eax = (R.m.u32(((R.esi + 0xf57e) | 0) >>> 0)) | 0; // 6b9a03: mov eax, dword ptr [esi + 0xf57e]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6b9a09: cmp eax, edi
        if (R.zf) { pc = 0x6b9a1b; continue; } // 6b9a0b: je 0x6b9a1b
        pc = 0x6b9a0d; continue;
      case 0x6b9a0d:
        R.sub(R.m.u32(((R.eax + 0x19e) | 0) >>> 0), (R.edi >>> 0), 32); // 6b9a0d: cmp dword ptr [eax + 0x19e], edi
        if (!R.zf) { pc = 0x6b9a1b; continue; } // 6b9a13: jne 0x6b9a1b
        pc = 0x6b9a15; continue;
      case 0x6b9a15:
        R.m.w32(((R.esi + 0xf57e) | 0) >>> 0, (R.edi >>> 0)); // 6b9a15: mov dword ptr [esi + 0xf57e], edi
        pc = 0x6b9a1b; continue;
      case 0x6b9a1b:
        R.eax = (R.m.u32(((R.esi + 0xf5ae) | 0) >>> 0)) | 0; // 6b9a1b: mov eax, dword ptr [esi + 0xf5ae]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6b9a21: cmp eax, edi
        if (R.zf) { pc = 0x6b9a33; continue; } // 6b9a23: je 0x6b9a33
        pc = 0x6b9a25; continue;
      case 0x6b9a25:
        R.sub(R.m.u32(((R.eax + 0x19e) | 0) >>> 0), (R.edi >>> 0), 32); // 6b9a25: cmp dword ptr [eax + 0x19e], edi
        if (!R.zf) { pc = 0x6b9a33; continue; } // 6b9a2b: jne 0x6b9a33
        pc = 0x6b9a2d; continue;
      case 0x6b9a2d:
        R.m.w32(((R.esi + 0xf5ae) | 0) >>> 0, (R.edi >>> 0)); // 6b9a2d: mov dword ptr [esi + 0xf5ae], edi
        pc = 0x6b9a33; continue;
      case 0x6b9a33:
        R.eax = (R.m.u32(((R.esi + 0x91de) | 0) >>> 0)) | 0; // 6b9a33: mov eax, dword ptr [esi + 0x91de]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6b9a39: cmp eax, edi
        if (R.zf) { pc = 0x6b9a4b; continue; } // 6b9a3b: je 0x6b9a4b
        pc = 0x6b9a3d; continue;
      case 0x6b9a3d:
        R.sub(R.m.u32(((R.eax + 0x19e) | 0) >>> 0), (R.edi >>> 0), 32); // 6b9a3d: cmp dword ptr [eax + 0x19e], edi
        if (!R.zf) { pc = 0x6b9a4b; continue; } // 6b9a43: jne 0x6b9a4b
        pc = 0x6b9a45; continue;
      case 0x6b9a45:
        R.m.w32(((R.esi + 0x91de) | 0) >>> 0, (R.edi >>> 0)); // 6b9a45: mov dword ptr [esi + 0x91de], edi
        pc = 0x6b9a4b; continue;
      case 0x6b9a4b:
        R.eax = (R.m.u32(((R.esi + 0xf586) | 0) >>> 0)) | 0; // 6b9a4b: mov eax, dword ptr [esi + 0xf586]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6b9a51: cmp eax, edi
        if (R.zf) { pc = 0x6b9a63; continue; } // 6b9a53: je 0x6b9a63
        pc = 0x6b9a55; continue;
      case 0x6b9a55:
        R.sub(R.m.u32(((R.eax + 0x19e) | 0) >>> 0), (R.edi >>> 0), 32); // 6b9a55: cmp dword ptr [eax + 0x19e], edi
        if (!R.zf) { pc = 0x6b9a63; continue; } // 6b9a5b: jne 0x6b9a63
        pc = 0x6b9a5d; continue;
      case 0x6b9a5d:
        R.m.w32(((R.esi + 0xf586) | 0) >>> 0, (R.edi >>> 0)); // 6b9a5d: mov dword ptr [esi + 0xf586], edi
        pc = 0x6b9a63; continue;
      case 0x6b9a63:
        R.eax = (R.m.u32(((R.esi + 0xf58a) | 0) >>> 0)) | 0; // 6b9a63: mov eax, dword ptr [esi + 0xf58a]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6b9a69: cmp eax, edi
        if (R.zf) { pc = 0x6b9a7b; continue; } // 6b9a6b: je 0x6b9a7b
        pc = 0x6b9a6d; continue;
      case 0x6b9a6d:
        R.sub(R.m.u32(((R.eax + 0x19e) | 0) >>> 0), (R.edi >>> 0), 32); // 6b9a6d: cmp dword ptr [eax + 0x19e], edi
        if (!R.zf) { pc = 0x6b9a7b; continue; } // 6b9a73: jne 0x6b9a7b
        pc = 0x6b9a75; continue;
      case 0x6b9a75:
        R.m.w32(((R.esi + 0xf58a) | 0) >>> 0, (R.edi >>> 0)); // 6b9a75: mov dword ptr [esi + 0xf58a], edi
        pc = 0x6b9a7b; continue;
      case 0x6b9a7b:
        R.eax = (R.m.u32(((R.esi + 0xf5a6) | 0) >>> 0)) | 0; // 6b9a7b: mov eax, dword ptr [esi + 0xf5a6]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6b9a81: cmp eax, edi
        if (R.zf) { pc = 0x6b9a93; continue; } // 6b9a83: je 0x6b9a93
        pc = 0x6b9a85; continue;
      case 0x6b9a85:
        R.sub(R.m.u32(((R.eax + 0x19e) | 0) >>> 0), (R.edi >>> 0), 32); // 6b9a85: cmp dword ptr [eax + 0x19e], edi
        if (!R.zf) { pc = 0x6b9a93; continue; } // 6b9a8b: jne 0x6b9a93
        pc = 0x6b9a8d; continue;
      case 0x6b9a8d:
        R.m.w32(((R.esi + 0xf5a6) | 0) >>> 0, (R.edi >>> 0)); // 6b9a8d: mov dword ptr [esi + 0xf5a6], edi
        pc = 0x6b9a93; continue;
      case 0x6b9a93:
        R.eax = (R.m.u32(((R.esi + 0xf5aa) | 0) >>> 0)) | 0; // 6b9a93: mov eax, dword ptr [esi + 0xf5aa]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6b9a99: cmp eax, edi
        if (R.zf) { pc = 0x6b9aab; continue; } // 6b9a9b: je 0x6b9aab
        pc = 0x6b9a9d; continue;
      case 0x6b9a9d:
        R.sub(R.m.u32(((R.eax + 0x19e) | 0) >>> 0), (R.edi >>> 0), 32); // 6b9a9d: cmp dword ptr [eax + 0x19e], edi
        if (!R.zf) { pc = 0x6b9aab; continue; } // 6b9aa3: jne 0x6b9aab
        pc = 0x6b9aa5; continue;
      case 0x6b9aa5:
        R.m.w32(((R.esi + 0xf5aa) | 0) >>> 0, (R.edi >>> 0)); // 6b9aa5: mov dword ptr [esi + 0xf5aa], edi
        pc = 0x6b9aab; continue;
      case 0x6b9aab:
        R.eax = (R.m.u32(((R.esi + 0xf58e) | 0) >>> 0)) | 0; // 6b9aab: mov eax, dword ptr [esi + 0xf58e]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6b9ab1: cmp eax, edi
        if (R.zf) { pc = 0x6b9ac3; continue; } // 6b9ab3: je 0x6b9ac3
        pc = 0x6b9ab5; continue;
      case 0x6b9ab5:
        R.sub(R.m.u32(((R.eax + 0x19e) | 0) >>> 0), (R.edi >>> 0), 32); // 6b9ab5: cmp dword ptr [eax + 0x19e], edi
        if (!R.zf) { pc = 0x6b9ac3; continue; } // 6b9abb: jne 0x6b9ac3
        pc = 0x6b9abd; continue;
      case 0x6b9abd:
        R.m.w32(((R.esi + 0xf58e) | 0) >>> 0, (R.edi >>> 0)); // 6b9abd: mov dword ptr [esi + 0xf58e], edi
        pc = 0x6b9ac3; continue;
      case 0x6b9ac3:
        R.eax = (R.m.u32(((R.esi + 0xf592) | 0) >>> 0)) | 0; // 6b9ac3: mov eax, dword ptr [esi + 0xf592]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6b9ac9: cmp eax, edi
        if (R.zf) { pc = 0x6b9adb; continue; } // 6b9acb: je 0x6b9adb
        pc = 0x6b9acd; continue;
      case 0x6b9acd:
        R.sub(R.m.u32(((R.eax + 0x19e) | 0) >>> 0), (R.edi >>> 0), 32); // 6b9acd: cmp dword ptr [eax + 0x19e], edi
        if (!R.zf) { pc = 0x6b9adb; continue; } // 6b9ad3: jne 0x6b9adb
        pc = 0x6b9ad5; continue;
      case 0x6b9ad5:
        R.m.w32(((R.esi + 0xf592) | 0) >>> 0, (R.edi >>> 0)); // 6b9ad5: mov dword ptr [esi + 0xf592], edi
        pc = 0x6b9adb; continue;
      case 0x6b9adb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x224) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9adb: mov al, byte ptr [esp + 0x224]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9ae2: test al, al
        if (R.zf) { pc = 0x6ba752; continue; } // 6b9ae4: je 0x6ba752
        pc = 0x6b9aea; continue;
      case 0x6b9aea:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9aea: mov cl, byte ptr [esi + 0x8eb4]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6b9af0: cmp cl, 1
        if (!R.zf) { pc = 0x6b9b0a; continue; } // 6b9af3: jne 0x6b9b0a
        pc = 0x6b9af5; continue;
      case 0x6b9af5:
        R.push(0x0); // 6b9af5: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6b9af7: mov ecx, esi
        R.call(0x6d1210, { n: 1, thisEcx: true, calleeClean: true }); // 6b9af9: call 0x6d1210
        R.m.w8(((R.esp + 0x224) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x224) | 0) >>> 0), -1, 8)); // 6b9afe: dec byte ptr [esp + 0x224]
        pc = 0x6ba743; continue; // 6b9b05: jmp 0x6ba743
      case 0x6b9b0a:
        R.eax = (((R.m.u8(((R.esi + 0x8eb3) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b9b0a: movsx eax, byte ptr [esi + 0x8eb3]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6b9b11: dec eax
        R.sub((R.eax >>> 0), 0x5, 32); // 6b9b12: cmp eax, 5
        if (!R.cBE) { pc = 0x6b9b64; continue; } // 6b9b15: ja 0x6b9b64
        pc = 0x6b9b17; continue;
      case 0x6b9b17:
        pc = [0x6b9b1e, 0x6b9b1e, 0x6b9b1e, 0x6b9b41, 0x6b9b41, 0x6b9b41][R.eax >>> 0]; continue; // 6b9b17: jmp dword ptr [eax*4 + 0x6bab64]
      case 0x6b9b1e:
        R.push(0x4); // 6b9b1e: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6b9b20: mov ecx, esi
        R.call(0x6be710, { n: 1, thisEcx: true, calleeClean: true }); // 6b9b22: call 0x6be710
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9b27: mov al, byte ptr [esi + 0x8eb3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9b2d: test al, al
        if (R.zf) { pc = 0x6ba761; continue; } // 6b9b2f: je 0x6ba761
        pc = 0x6b9b35; continue;
      case 0x6b9b35:
        R.m.w8(((R.esp + 0x224) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x224) | 0) >>> 0), -1, 8)); // 6b9b35: dec byte ptr [esp + 0x224]
        pc = 0x6ba743; continue; // 6b9b3c: jmp 0x6ba743
      case 0x6b9b41:
        R.push(0x3); // 6b9b41: push 3
        R.ecx = ((R.esi >>> 0)) | 0; // 6b9b43: mov ecx, esi
        R.call(0x6be710, { n: 1, thisEcx: true, calleeClean: true }); // 6b9b45: call 0x6be710
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9b4a: mov al, byte ptr [esi + 0x8eb3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9b50: test al, al
        if (R.zf) { pc = 0x6ba849; continue; } // 6b9b52: je 0x6ba849
        pc = 0x6b9b58; continue;
      case 0x6b9b58:
        R.m.w8(((R.esp + 0x224) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x224) | 0) >>> 0), -1, 8)); // 6b9b58: dec byte ptr [esp + 0x224]
        pc = 0x6ba743; continue; // 6b9b5f: jmp 0x6ba743
      case 0x6b9b64:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1ca) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9b64: mov al, byte ptr [esi + 0x1ca]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9b6a: test al, al
        if (!R.zf) { pc = 0x6b9bc8; continue; } // 6b9b6c: jne 0x6b9bc8
        pc = 0x6b9b6e; continue;
      case 0x6b9b6e:
        R.sub(R.m.u8(((R.esi + 0x8eb2) | 0) >>> 0), 0x8, 8); // 6b9b6e: cmp byte ptr [esi + 0x8eb2], 8
        if (!R.zf) { pc = 0x6b9bc8; continue; } // 6b9b75: jne 0x6b9bc8
        pc = 0x6b9b77; continue;
      case 0x6b9b77:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9b77: mov al, byte ptr [esi + 0x1a8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9b7d: test al, al
        if (!R.zf) { pc = 0x6b9bc8; continue; } // 6b9b7f: jne 0x6b9bc8
        pc = 0x6b9b81; continue;
      case 0x6b9b81:
        R.sub(R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0), 0x1, 16); // 6b9b81: cmp word ptr [esi + 0x8ed0], 1
        R.push(0x0); // 6b9b89: push 0
        R.push(0xffffffff); // 6b9b8b: push -1
        R.push(0xffffffff); // 6b9b8d: push -1
        if (!R.cLE) { pc = 0x6b9ba2; continue; } // 6b9b8f: jg 0x6b9ba2
        pc = 0x6b9b91; continue;
      case 0x6b9b91:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9b91: mov al, byte ptr [esi + 0x8eae]
        R.push((R.eax >>> 0)); // 6b9b97: push eax
        R.push(0xffffffff); // 6b9b98: push -1
        R.push((R.esi >>> 0)); // 6b9b9a: push esi
        R.push(0x212f); // 6b9b9b: push 0x212f
        pc = 0x6b9bb1; continue; // 6b9ba0: jmp 0x6b9bb1
      case 0x6b9ba2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9ba2: mov cl, byte ptr [esi + 0x8eae]
        R.push((R.ecx >>> 0)); // 6b9ba8: push ecx
        R.push(0xffffffff); // 6b9ba9: push -1
        R.push((R.esi >>> 0)); // 6b9bab: push esi
        R.push(0x1f74); // 6b9bac: push 0x1f74
        pc = 0x6b9bb1; continue;
      case 0x6b9bb1:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6b9bb1: mov ecx, dword ptr [esi + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6b9bb7: call 0x6d6f70
        R.m.w8(((R.esi + 0x1ca) | 0) >>> 0, 0x1); // 6b9bbc: mov byte ptr [esi + 0x1ca], 1
        pc = 0x6ba743; continue; // 6b9bc3: jmp 0x6ba743
      case 0x6b9bc8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9bc8: mov al, byte ptr [esi + 0x8eb2]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9bce: test al, al
        if (R.zf) { pc = 0x6b9ca1; continue; } // 6b9bd0: je 0x6b9ca1
        pc = 0x6b9bd6; continue;
      case 0x6b9bd6:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6b9bd6: test cl, cl
        if (!R.zf) { pc = 0x6b9ca1; continue; } // 6b9bd8: jne 0x6b9ca1
        pc = 0x6b9bde; continue;
      case 0x6b9bde:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9bde: mov al, byte ptr [esi + 0x1a8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9be4: test al, al
        if (!R.zf) { pc = 0x6b9ca1; continue; } // 6b9be6: jne 0x6b9ca1
        pc = 0x6b9bec; continue;
      case 0x6b9bec:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6b9bec: mov byte ptr [esp + 0x11], cl
        pc = 0x6b9bf0; continue;
      case 0x6b9bf0:
        R.push(0x2); // 6b9bf0: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b9bf2: call 0x90cfc0
        R.push(0x14); // 6b9bf7: push 0x14
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6b9bf9: mov bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b9bfb: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6b9c00: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9c02: mov al, byte ptr [esp + 0x19]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6b9c06: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6b9c09: inc al
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b9c0b: mov byte ptr [esp + 0x11], al
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6b9c0f: mov byte ptr [esp + 0x12], cl
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b9c13: movsx eax, bl
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b9c16: lea edx, [eax + eax*4]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b9c19: movsx eax, cl
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 6b9c1c: lea eax, [eax + edx*4]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6b9c1f: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b9c26: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6b9c28: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b9c2b: sub ecx, eax
        R.eax = (((R.esi + R.ecx * 2) | 0)) | 0; // 6b9c2d: lea eax, [esi + ecx*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx * 2 + 0x47af) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9c30: mov cl, byte ptr [esi + ecx*2 + 0x47af]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6b9c37: test cl, cl
        if (!R.cL) { pc = 0x6b9c55; continue; } // 6b9c39: jge 0x6b9c55
        pc = 0x6b9c3b; continue;
      case 0x6b9c3b:
        R.sub(R.m.u8(((R.esp + 0x11) | 0) >>> 0), 0x14, 8); // 6b9c3b: cmp byte ptr [esp + 0x11], 0x14
        if (!R.cL) { pc = 0x6b9ca1; continue; } // 6b9c40: jge 0x6b9ca1
        pc = 0x6b9c42; continue;
      case 0x6b9c42:
        R.push(0x0); // 6b9c42: push 0
        R.push(0x1); // 6b9c44: push 1
        R.ecx = (((R.eax + 0x4796) | 0)) | 0; // 6b9c46: lea ecx, [eax + 0x4796]
        R.call(0x7164b0, { n: 2, thisEcx: true, calleeClean: true }); // 6b9c4c: call 0x7164b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9c51: test al, al
        if (R.zf) { pc = 0x6b9bf0; continue; } // 6b9c53: je 0x6b9bf0
        pc = 0x6b9c55; continue;
      case 0x6b9c55:
        R.sub(R.m.u8(((R.esp + 0x11) | 0) >>> 0), 0x14, 8); // 6b9c55: cmp byte ptr [esp + 0x11], 0x14
        if (!R.cL) { pc = 0x6b9ca1; continue; } // 6b9c5a: jge 0x6b9ca1
        pc = 0x6b9c5c; continue;
      case 0x6b9c5c:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b9c5c: movsx eax, bl
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b9c5f: lea edx, [eax + eax*4]
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b9c62: movsx eax, byte ptr [esp + 0x12]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 6b9c67: lea eax, [eax + edx*4]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6b9c6a: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b9c71: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6b9c73: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b9c76: sub ecx, eax
        R.eax = (((R.esi + R.ecx * 2) | 0)) | 0; // 6b9c78: lea eax, [esi + ecx*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx * 2 + 0x47af) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9c7b: mov cl, byte ptr [esi + ecx*2 + 0x47af]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6b9c82: test cl, cl
        if (R.cL) { pc = 0x6b9ca1; continue; } // 6b9c84: jl 0x6b9ca1
        pc = 0x6b9c86; continue;
      case 0x6b9c86:
        R.eax = (R.add((R.eax >>> 0), 0x4796, 32)) | 0; // 6b9c86: add eax, 0x4796
        R.ecx = ((R.esi >>> 0)) | 0; // 6b9c8b: mov ecx, esi
        R.push((R.eax >>> 0)); // 6b9c8d: push eax
        R.call(0x6d1210, { n: 1, thisEcx: true, calleeClean: true }); // 6b9c8e: call 0x6d1210
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9c93: mov al, byte ptr [esi + 0x8eb4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9c99: test al, al
        if (!R.zf) { pc = 0x6ba743; continue; } // 6b9c9b: jne 0x6ba743
        pc = 0x6b9ca1; continue;
      case 0x6b9ca1:
        R.sub(R.m.u8(((R.esi + 0x8eb4) | 0) >>> 0), 0x2, 8); // 6b9ca1: cmp byte ptr [esi + 0x8eb4], 2
        if (!R.zf) { pc = 0x6b9cb1; continue; } // 6b9ca8: jne 0x6b9cb1
        pc = 0x6b9caa; continue;
      case 0x6b9caa:
        R.m.w8(((R.esi + 0x8eb4) | 0) >>> 0, 0x0); // 6b9caa: mov byte ptr [esi + 0x8eb4], 0
        pc = 0x6b9cb1; continue;
      case 0x6b9cb1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x475a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9cb1: mov al, byte ptr [esi + 0x475a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9cb7: test al, al
        if (R.zf) { pc = 0x6b9db5; continue; } // 6b9cb9: je 0x6b9db5
        pc = 0x6b9cbf; continue;
      case 0x6b9cbf:
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6b9cbf: mov eax, dword ptr [esi + 0x4761]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6b9cc5: xor ebp, ebp
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6b9cc7: cmp eax, ebp
        if (R.zf) { pc = 0x6b9db7; continue; } // 6b9cc9: je 0x6b9db7
        pc = 0x6b9ccf; continue;
      case 0x6b9ccf:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9ccf: mov cl, byte ptr [eax + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6b9cd2: test cl, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b9cd4: sete al
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6b9cd7: cmp al, 0xff
        if (R.cLE) { pc = 0x6b9db7; continue; } // 6b9cd9: jle 0x6b9db7
        pc = 0x6b9cdf; continue;
      case 0x6b9cdf:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9cdf: mov dl, byte ptr [esi + 0x8eb2]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6b9ce5: test dl, dl
        if (R.zf) { pc = 0x6b9d54; continue; } // 6b9ce7: je 0x6b9d54
        pc = 0x6b9ce9; continue;
      case 0x6b9ce9:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6b9ce9: cmp al, 0xff
        if (R.zf) { pc = 0x6b9db7; continue; } // 6b9ceb: je 0x6b9db7
        pc = 0x6b9cf1; continue;
      case 0x6b9cf1:
        if (R.cLE) { pc = 0x6b9d35; continue; } // 6b9cf1: jle 0x6b9d35
        pc = 0x6b9cf3; continue;
      case 0x6b9cf3:
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6b9cf3: mov eax, dword ptr [esi + 0xf582]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6b9cf9: cmp eax, ebp
        if (R.zf) { pc = 0x6b9d35; continue; } // 6b9cfb: je 0x6b9d35
        pc = 0x6b9cfd; continue;
      case 0x6b9cfd:
        R.edx = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b9cfd: movsx edx, byte ptr [eax + 0x27]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b9d01: xor eax, eax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6b9d03: test cl, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b9d05: sete al
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6b9d08: cmp edx, eax
        if (!R.zf) { pc = 0x6b9d35; continue; } // 6b9d0a: jne 0x6b9d35
        pc = 0x6b9d0c; continue;
      case 0x6b9d0c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9d0c: mov al, byte ptr [esi + 0x8ea8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x475c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9d12: mov dl, byte ptr [esi + 0x475c]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6b9d18: cmp al, dl
        if (R.cLE) { pc = 0x6b9d23; continue; } // 6b9d1a: jle 0x6b9d23
        pc = 0x6b9d1c; continue;
      case 0x6b9d1c:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6b9d1c: cmp cl, 1
        if (R.zf) { pc = 0x6b9d29; continue; } // 6b9d1f: je 0x6b9d29
        pc = 0x6b9d21; continue;
      case 0x6b9d21:
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6b9d21: cmp al, dl
        pc = 0x6b9d23; continue;
      case 0x6b9d23:
        if (!R.cL) { pc = 0x6b9d35; continue; } // 6b9d23: jge 0x6b9d35
        pc = 0x6b9d25; continue;
      case 0x6b9d25:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6b9d25: test cl, cl
        if (!R.zf) { pc = 0x6b9d35; continue; } // 6b9d27: jne 0x6b9d35
        pc = 0x6b9d29; continue;
      case 0x6b9d29:
        R.ecx = ((R.esi >>> 0)) | 0; // 6b9d29: mov ecx, esi
        R.call(0x6bba10, { n: 0, thisEcx: true, calleeClean: false }); // 6b9d2b: call 0x6bba10
        pc = 0x6b9db7; continue; // 6b9d30: jmp 0x6b9db7
      case 0x6b9d35:
        R.push(0x5); // 6b9d35: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b9d37: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b9d3c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b9d3f: test eax, eax
        if (!R.zf) { pc = 0x6b9db7; continue; } // 6b9d41: jne 0x6b9db7
        pc = 0x6b9d43; continue;
      case 0x6b9d43:
        R.ecx = ((R.esi >>> 0)) | 0; // 6b9d43: mov ecx, esi
        R.call(0x6bac40, { n: 0, thisEcx: true, calleeClean: false }); // 6b9d45: call 0x6bac40
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9d4a: test al, al
        if (!R.zf) { pc = 0x6ba743; continue; } // 6b9d4c: jne 0x6ba743
        pc = 0x6b9d52; continue;
      case 0x6b9d52:
        pc = 0x6b9db5; continue; // 6b9d52: jmp 0x6b9db5
      case 0x6b9d54:
        R.push(0x7); // 6b9d54: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b9d56: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b9d5b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b9d5e: test eax, eax
        if (!R.zf) { pc = 0x6b9db7; continue; } // 6b9d60: jne 0x6b9db7
        pc = 0x6b9d62; continue;
      case 0x6b9d62:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x475a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9d62: mov al, byte ptr [esi + 0x475a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9d68: test al, al
        if (R.zf) { pc = 0x6b9d84; continue; } // 6b9d6a: je 0x6b9d84
        pc = 0x6b9d6c; continue;
      case 0x6b9d6c:
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6b9d6c: mov eax, dword ptr [esi + 0x4761]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6b9d72: cmp eax, ebp
        if (R.zf) { pc = 0x6b9d84; continue; } // 6b9d74: je 0x6b9d84
        pc = 0x6b9d76; continue;
      case 0x6b9d76:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9d76: mov cl, byte ptr [eax + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6b9d79: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b9d7b: sete cl
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6b9d7e: mov byte ptr [esp + 0x18], cl
        pc = 0x6b9d89; continue; // 6b9d82: jmp 0x6b9d89
      case 0x6b9d84:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0xff); // 6b9d84: mov byte ptr [esp + 0x18], 0xff
        pc = 0x6b9d89; continue;
      case 0x6b9d89:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6b9d89: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6b9d8d: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.ebp >>> 0)); // 6b9d93: push ebp
        R.push(0xffffffff); // 6b9d94: push -1
        R.push(0xffffffff); // 6b9d96: push -1
        R.push((R.edx >>> 0)); // 6b9d98: push edx
        R.push(0xffffffff); // 6b9d99: push -1
        R.push((R.esi >>> 0)); // 6b9d9b: push esi
        R.push(0x20ef); // 6b9d9c: push 0x20ef
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6b9da1: call 0x6d6f70
        R.ecx = ((R.esi >>> 0)) | 0; // 6b9da6: mov ecx, esi
        R.call(0x6bac40, { n: 0, thisEcx: true, calleeClean: false }); // 6b9da8: call 0x6bac40
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9dad: test al, al
        if (!R.zf) { pc = 0x6ba743; continue; } // 6b9daf: jne 0x6ba743
        pc = 0x6b9db5; continue;
      case 0x6b9db5:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6b9db5: xor ebp, ebp
        pc = 0x6b9db7; continue;
      case 0x6b9db7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9db7: mov al, byte ptr [esi + 0x1a8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9dbd: test al, al
        if (!R.zf) { pc = 0x6b9e72; continue; } // 6b9dbf: jne 0x6b9e72
        pc = 0x6b9dc5; continue;
      case 0x6b9dc5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9dc5: mov al, byte ptr [esi + 0x8eb2]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9dcb: test al, al
        if (R.zf) { pc = 0x6b9dd6; continue; } // 6b9dcd: je 0x6b9dd6
        pc = 0x6b9dcf; continue;
      case 0x6b9dcf:
        R.ecx = ((R.esi >>> 0)) | 0; // 6b9dcf: mov ecx, esi
        R.call(0x6c54a0, { n: 0, thisEcx: true, calleeClean: false }); // 6b9dd1: call 0x6c54a0
        pc = 0x6b9dd6; continue;
      case 0x6b9dd6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9dd6: mov al, byte ptr [esi + 0x1a8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9ddc: test al, al
        if (!R.zf) { pc = 0x6b9e72; continue; } // 6b9dde: jne 0x6b9e72
        pc = 0x6b9de4; continue;
      case 0x6b9de4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9de4: mov al, byte ptr [esi + 0x8eb2]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9dea: test al, al
        if (R.zf) { pc = 0x6b9e72; continue; } // 6b9dec: je 0x6b9e72
        pc = 0x6b9df2; continue;
      case 0x6b9df2:
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6b9df2: mov ecx, dword ptr [esi + 0xf582]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6b9df8: cmp ecx, ebp
        if (R.zf) { pc = 0x6b9e03; continue; } // 6b9dfa: je 0x6b9e03
        pc = 0x6b9dfc; continue;
      case 0x6b9dfc:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9dfc: mov dl, byte ptr [ecx + 0x19]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6b9dff: test dl, dl
        if (!R.cL) { pc = 0x6b9e72; continue; } // 6b9e01: jge 0x6b9e72
        pc = 0x6b9e03; continue;
      case 0x6b9e03:
        R.push((R.ebp >>> 0)); // 6b9e03: push ebp
        R.push((R.eax >>> 0)); // 6b9e04: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9e05: mov al, byte ptr [esi + 0x8eae]
        R.ecx = ((R.esi >>> 0)) | 0; // 6b9e0b: mov ecx, esi
        R.push((R.eax >>> 0)); // 6b9e0d: push eax
        R.call(0x6ceb90, { n: 3, thisEcx: true, calleeClean: true }); // 6b9e0e: call 0x6ceb90
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9e13: mov cl, byte ptr [esi + 0x8ea8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9e19: mov dl, byte ptr [esi + 0x8ea7]
        R.push((R.ecx >>> 0)); // 6b9e1f: push ecx
        R.push((R.edx >>> 0)); // 6b9e20: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 6b9e21: mov ecx, eax
        R.m.w32(((R.esi + 0xf582) | 0) >>> 0, (R.eax >>> 0)); // 6b9e23: mov dword ptr [esi + 0xf582], eax
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6b9e29: call 0x6f46b0
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6b9e2e: mov eax, dword ptr [esi + 0xf582]
        R.m.w16(((R.eax + 0x19c) | 0) >>> 0, 0xc8); // 6b9e34: mov word ptr [eax + 0x19c], 0xc8
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6b9e3d: mov ecx, dword ptr [esi + 0xf582]
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 6b9e43: call 0x6f0630
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9e48: mov al, byte ptr [esi + 0x8eae]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9e4e: mov cl, byte ptr [esi + 0x8ea8]
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6b9e54: neg al
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9e56: mov dl, byte ptr [esi + 0x8ea7]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 6b9e5c: sbb al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf7, 8)) & 0xff) << 0)) | 0; // 6b9e5e: and al, 0xf7
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 6b9e60: add al, 0xa
        R.push((R.eax >>> 0)); // 6b9e62: push eax
        R.push(0x4); // 6b9e63: push 4
        R.push((R.ecx >>> 0)); // 6b9e65: push ecx
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6b9e66: mov ecx, dword ptr [esi + 0xf582]
        R.push((R.edx >>> 0)); // 6b9e6c: push edx
        R.call(0x6f4920, { n: 4, thisEcx: true, calleeClean: true }); // 6b9e6d: call 0x6f4920
        pc = 0x6b9e72; continue;
      case 0x6b9e72:
        R.m.w16(((R.esi + 0x8ed2) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x8ed2) | 0) >>> 0), 1, 16)); // 6b9e72: inc word ptr [esi + 0x8ed2]
        R.sub(R.m.u16(((R.esi + 0x8ed2) | 0) >>> 0), 0x1, 16); // 6b9e79: cmp word ptr [esi + 0x8ed2], 1
        if (!R.cL) { pc = 0x6b9e91; continue; } // 6b9e81: jge 0x6b9e91
        pc = 0x6b9e83; continue;
      case 0x6b9e83:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9e83: mov al, byte ptr [esi + 0x1a8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9e89: test al, al
        if (R.zf) { pc = 0x6b9f44; continue; } // 6b9e8b: je 0x6b9f44
        pc = 0x6b9e91; continue;
      case 0x6b9e91:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x224) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9e91: mov dl, byte ptr [esp + 0x224]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf638) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9e98: mov al, byte ptr [esi + 0xf638]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6b9e9e: dec dl
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6b9ea0: cmp al, 0xff
        R.m.w8(((R.esp + 0x224) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6b9ea2: mov byte ptr [esp + 0x224], dl
        if (R.zf) { pc = 0x6b9ec2; continue; } // 6b9ea9: je 0x6b9ec2
        pc = 0x6b9eab; continue;
      case 0x6b9eab:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6b9eab: movsx ax, al
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b9eaf: lea ecx, [eax + eax*4]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 6b9eb2: lea edx, [eax + ecx*2]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0), 16); // 6b9eb5: cmp dx, word ptr [esi + 0x8ed0]
        if (R.cL) { pc = 0x6ba906; continue; } // 6b9ebc: jl 0x6ba906
        pc = 0x6b9ec2; continue;
      case 0x6b9ec2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ebb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9ec2: mov al, byte ptr [esi + 0x8ebb]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9ec8: test al, al
        if (R.zf) { pc = 0x6b9ed8; continue; } // 6b9eca: je 0x6b9ed8
        pc = 0x6b9ecc; continue;
      case 0x6b9ecc:
        R.push(0x3de); // 6b9ecc: push 0x3de
        R.ecx = ((R.esi >>> 0)) | 0; // 6b9ed1: mov ecx, esi
        R.call(0x6ce460, { n: 1, thisEcx: true, calleeClean: true }); // 6b9ed3: call 0x6ce460
        pc = 0x6b9ed8; continue;
      case 0x6b9ed8:
        R.m.w16(((R.esi + 0x8ed0) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0), 1, 16)); // 6b9ed8: inc word ptr [esi + 0x8ed0]
        R.ecx = ((R.esi >>> 0)) | 0; // 6b9edf: mov ecx, esi
        R.m.w16(((R.esi + 0x8ed2) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 6b9ee1: mov word ptr [esi + 0x8ed2], bp
        R.call(0x6bd930, { n: 0, thisEcx: true, calleeClean: false }); // 6b9ee8: call 0x6bd930
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b9eed: movsx eax, al
        R.sub((R.eax >>> 0), 0x4, 32); // 6b9ef0: cmp eax, 4
        if (!R.cBE) { pc = 0x6baaf4; continue; } // 6b9ef3: ja 0x6baaf4
        pc = 0x6b9ef9; continue;
      case 0x6b9ef9:
        pc = [0x6b9f00, 0x6baa10, 0x6baa10, 0x6baa10, 0x6ba94d][R.eax >>> 0]; continue; // 6b9ef9: jmp dword ptr [eax*4 + 0x6bab7c]
      case 0x6b9f00:
        R.edi = (((R.esi + 0x4796) | 0)) | 0; // 6b9f00: lea edi, [esi + 0x4796]
        R.ebx = (0x14) | 0; // 6b9f06: mov ebx, 0x14
        pc = 0x6b9f0b; continue;
      case 0x6b9f0b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9f0b: mov al, byte ptr [edi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9f0e: test al, al
        if (R.cL) { pc = 0x6b9f19; continue; } // 6b9f10: jl 0x6b9f19
        pc = 0x6b9f12; continue;
      case 0x6b9f12:
        R.ecx = ((R.edi >>> 0)) | 0; // 6b9f12: mov ecx, edi
        R.call(0x6f55c0, { n: 0, thisEcx: true, calleeClean: false }); // 6b9f14: call 0x6f55c0
        pc = 0x6b9f19; continue;
      case 0x6b9f19:
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6b9f19: add edi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6b9f1f: dec ebx
        if (!R.zf) { pc = 0x6b9f0b; continue; } // 6b9f20: jne 0x6b9f0b
        pc = 0x6b9f22; continue;
      case 0x6b9f22:
        R.edi = (((R.esi + 0x6a6e) | 0)) | 0; // 6b9f22: lea edi, [esi + 0x6a6e]
        R.ebx = (0x14) | 0; // 6b9f28: mov ebx, 0x14
        pc = 0x6b9f2d; continue;
      case 0x6b9f2d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9f2d: mov al, byte ptr [edi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9f30: test al, al
        if (R.cL) { pc = 0x6b9f3b; continue; } // 6b9f32: jl 0x6b9f3b
        pc = 0x6b9f34; continue;
      case 0x6b9f34:
        R.ecx = ((R.edi >>> 0)) | 0; // 6b9f34: mov ecx, edi
        R.call(0x6f55c0, { n: 0, thisEcx: true, calleeClean: false }); // 6b9f36: call 0x6f55c0
        pc = 0x6b9f3b; continue;
      case 0x6b9f3b:
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6b9f3b: add edi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6b9f41: dec ebx
        if (!R.zf) { pc = 0x6b9f2d; continue; } // 6b9f42: jne 0x6b9f2d
        pc = 0x6b9f44; continue;
      case 0x6b9f44:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9f44: mov al, byte ptr [esi + 0x8eb2]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9f4a: test al, al
        if (!R.zf) { pc = 0x6b9fa3; continue; } // 6b9f4c: jne 0x6b9fa3
        pc = 0x6b9f4e; continue;
      case 0x6b9f4e:
        R.ecx = ((R.esi >>> 0)) | 0; // 6b9f4e: mov ecx, esi
        R.call(0x6bbe40, { n: 0, thisEcx: true, calleeClean: false }); // 6b9f50: call 0x6bbe40
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9f55: mov al, byte ptr [esi + 0x8eb2]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9f5b: test al, al
        if (R.zf) { pc = 0x6b9fa3; continue; } // 6b9f5d: je 0x6b9fa3
        pc = 0x6b9f5f; continue;
      case 0x6b9f5f:
        R.push(0xa); // 6b9f5f: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b9f61: call 0x90cfc0
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b9f66: movsx edx, al
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6b9f69: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6b9f6d: fild dword ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6b9f71: movsx cx, al
        R.st[0] = R.st[0] * 0.8; // 6b9f75: fmul qword ptr [0x9689b0]
        R.m.w16(((R.esi + 0x8ed0) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 6b9f7b: add word ptr [esi + 0x8ed0], cx
        R.ftol(); // 6b9f82: call 0x945640
        R.push((R.eax >>> 0)); // 6b9f87: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b9f88: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9f8d: mov cl, byte ptr [esi + 0x8eb7]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6b9f93: add esp, 8
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6b9f96: add cl, al
        R.m.w8(((R.esi + 0x8eb7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6b9f98: mov byte ptr [esi + 0x8eb7], cl
        pc = 0x6ba743; continue; // 6b9f9e: jmp 0x6ba743
      case 0x6b9fa3:
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6b9fa3: mov eax, dword ptr [esi + 0xf582]
        R.ecx = (R.m.u32(((R.esi + 0xf5aa) | 0) >>> 0)) | 0; // 6b9fa9: mov ecx, dword ptr [esi + 0xf5aa]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6b9faf: cmp ecx, eax
        if (R.zf) { pc = 0x6b9fc3; continue; } // 6b9fb1: je 0x6b9fc3
        pc = 0x6b9fb3; continue;
      case 0x6b9fb3:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6b9fb3: cmp eax, ebp
        if (R.zf) { pc = 0x6b9fc3; continue; } // 6b9fb5: je 0x6b9fc3
        pc = 0x6b9fb7; continue;
      case 0x6b9fb7:
        R.m.w32(((R.esi + 0xf5aa) | 0) >>> 0, (R.ebp >>> 0)); // 6b9fb7: mov dword ptr [esi + 0xf5aa], ebp
        R.m.w32(((R.esi + 0xf5a6) | 0) >>> 0, (R.ebp >>> 0)); // 6b9fbd: mov dword ptr [esi + 0xf5a6], ebp
        pc = 0x6b9fc3; continue;
      case 0x6b9fc3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ebb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9fc3: mov al, byte ptr [esi + 0x8ebb]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9fc9: mov cl, byte ptr [esi + 0x8eae]
        R.push((R.eax >>> 0)); // 6b9fcf: push eax
        R.push((R.ecx >>> 0)); // 6b9fd0: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6b9fd1: mov ecx, esi
        R.call(0x6cf750, { n: 2, thisEcx: true, calleeClean: true }); // 6b9fd3: call 0x6cf750
        R.edi = (((R.esi + 0x4796) | 0)) | 0; // 6b9fd8: lea edi, [esi + 0x4796]
        R.ebx = (0x14) | 0; // 6b9fde: mov ebx, 0x14
        pc = 0x6b9fe3; continue;
      case 0x6b9fe3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9fe3: mov al, byte ptr [edi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9fe6: test al, al
        if (R.cL) { pc = 0x6b9ff1; continue; } // 6b9fe8: jl 0x6b9ff1
        pc = 0x6b9fea; continue;
      case 0x6b9fea:
        R.ecx = ((R.edi >>> 0)) | 0; // 6b9fea: mov ecx, edi
        R.call(0x6f4aa0, { n: 0, thisEcx: true, calleeClean: false }); // 6b9fec: call 0x6f4aa0
        pc = 0x6b9ff1; continue;
      case 0x6b9ff1:
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6b9ff1: add edi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6b9ff7: dec ebx
        if (!R.zf) { pc = 0x6b9fe3; continue; } // 6b9ff8: jne 0x6b9fe3
        pc = 0x6b9ffa; continue;
      case 0x6b9ffa:
        R.edi = (((R.esi + 0x6a6e) | 0)) | 0; // 6b9ffa: lea edi, [esi + 0x6a6e]
        R.ebx = (0x14) | 0; // 6ba000: mov ebx, 0x14
        pc = 0x6ba005; continue;
      case 0x6ba005:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba005: mov al, byte ptr [edi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ba008: test al, al
        if (R.cL) { pc = 0x6ba013; continue; } // 6ba00a: jl 0x6ba013
        pc = 0x6ba00c; continue;
      case 0x6ba00c:
        R.ecx = ((R.edi >>> 0)) | 0; // 6ba00c: mov ecx, edi
        R.call(0x6f4aa0, { n: 0, thisEcx: true, calleeClean: false }); // 6ba00e: call 0x6f4aa0
        pc = 0x6ba013; continue;
      case 0x6ba013:
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6ba013: add edi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6ba019: dec ebx
        if (!R.zf) { pc = 0x6ba005; continue; } // 6ba01a: jne 0x6ba005
        pc = 0x6ba01c; continue;
      case 0x6ba01c:
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba01c: mov ecx, esi
        R.call(0x6c3aa0, { n: 0, thisEcx: true, calleeClean: false }); // 6ba01e: call 0x6c3aa0
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba023: mov ecx, esi
        R.call(0x6cd660, { n: 0, thisEcx: true, calleeClean: false }); // 6ba025: call 0x6cd660
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba02a: mov ecx, esi
        R.call(0x6bd760, { n: 0, thisEcx: true, calleeClean: false }); // 6ba02c: call 0x6bd760
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba031: mov al, byte ptr [esi + 0x8ea7]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba037: mov cl, byte ptr [esi + 0x8ea8]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6ba03d: cmp al, 2
        R.m.w32(((R.esi + 0x91de) | 0) >>> 0, (R.ebp >>> 0)); // 6ba03f: mov dword ptr [esi + 0x91de], ebp
        if (R.cL) { pc = 0x6ba058; continue; } // 6ba045: jl 0x6ba058
        pc = 0x6ba047; continue;
      case 0x6ba047:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6ba047: cmp al, 6
        if (!R.cLE) { pc = 0x6ba058; continue; } // 6ba049: jg 0x6ba058
        pc = 0x6ba04b; continue;
      case 0x6ba04b:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ba04b: test cl, cl
        if (R.cL) { pc = 0x6ba058; continue; } // 6ba04d: jl 0x6ba058
        pc = 0x6ba04f; continue;
      case 0x6ba04f:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6ba04f: cmp cl, 1
        if (!R.cLE) { pc = 0x6ba058; continue; } // 6ba052: jg 0x6ba058
        pc = 0x6ba054; continue;
      case 0x6ba054:
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6ba054: mov dl, 1
        pc = 0x6ba05a; continue; // 6ba056: jmp 0x6ba05a
      case 0x6ba058:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ba058: xor dl, dl
        pc = 0x6ba05a; continue;
      case 0x6ba05a:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ba05a: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ba05c: sete dl
        R.push((R.edx >>> 0)); // 6ba05f: push edx
        R.push((R.ecx >>> 0)); // 6ba060: push ecx
        R.push((R.eax >>> 0)); // 6ba061: push eax
        R.push((R.ebp >>> 0)); // 6ba062: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba063: mov ecx, esi
        R.call(0x6c30e0, { n: 4, thisEcx: true, calleeClean: true }); // 6ba065: call 0x6c30e0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba06a: mov cl, byte ptr [esi + 0x8ea8]
        R.m.w32(((R.esi + 0xf586) | 0) >>> 0, (R.eax >>> 0)); // 6ba070: mov dword ptr [esi + 0xf586], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba076: mov al, byte ptr [esi + 0x8ea7]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6ba07c: cmp al, 2
        if (R.cL) { pc = 0x6ba092; continue; } // 6ba07e: jl 0x6ba092
        pc = 0x6ba080; continue;
      case 0x6ba080:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6ba080: cmp al, 6
        if (!R.cLE) { pc = 0x6ba092; continue; } // 6ba082: jg 0x6ba092
        pc = 0x6ba084; continue;
      case 0x6ba084:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6ba084: cmp cl, 0xa
        if (R.cL) { pc = 0x6ba092; continue; } // 6ba087: jl 0x6ba092
        pc = 0x6ba089; continue;
      case 0x6ba089:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 6ba089: cmp cl, 0xb
        if (!R.cLE) { pc = 0x6ba092; continue; } // 6ba08c: jg 0x6ba092
        pc = 0x6ba08e; continue;
      case 0x6ba08e:
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6ba08e: mov dl, 1
        pc = 0x6ba094; continue; // 6ba090: jmp 0x6ba094
      case 0x6ba092:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ba092: xor dl, dl
        pc = 0x6ba094; continue;
      case 0x6ba094:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ba094: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ba096: sete dl
        R.push((R.edx >>> 0)); // 6ba099: push edx
        R.push((R.ecx >>> 0)); // 6ba09a: push ecx
        R.push((R.eax >>> 0)); // 6ba09b: push eax
        R.push(0x1); // 6ba09c: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba09e: mov ecx, esi
        R.call(0x6c30e0, { n: 4, thisEcx: true, calleeClean: true }); // 6ba0a0: call 0x6c30e0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba0a5: mov cl, byte ptr [esi + 0x8ea7]
        R.m.w32(((R.esi + 0xf58a) | 0) >>> 0, (R.eax >>> 0)); // 6ba0ab: mov dword ptr [esi + 0xf58a], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba0b1: mov al, byte ptr [esi + 0x8ea8]
        R.push((R.eax >>> 0)); // 6ba0b7: push eax
        R.push((R.ecx >>> 0)); // 6ba0b8: push ecx
        R.push((R.ebp >>> 0)); // 6ba0b9: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba0ba: mov ecx, esi
        R.call(0x6ce110, { n: 1, thisEcx: true, calleeClean: true }); // 6ba0bc: call 0x6ce110
        R.push((R.eax >>> 0)); // 6ba0c1: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba0c2: mov ecx, esi
        R.call(0x6c3010, { n: 3, thisEcx: true, calleeClean: true }); // 6ba0c4: call 0x6c3010
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba0c9: mov dl, byte ptr [esi + 0x8ea8]
        R.m.w8(((R.esi + 0x8eac) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ba0cf: mov byte ptr [esi + 0x8eac], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba0d5: mov al, byte ptr [esi + 0x8ea7]
        R.push((R.edx >>> 0)); // 6ba0db: push edx
        R.push((R.eax >>> 0)); // 6ba0dc: push eax
        R.push(0x1); // 6ba0dd: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba0df: mov ecx, esi
        R.call(0x6ce110, { n: 1, thisEcx: true, calleeClean: true }); // 6ba0e1: call 0x6ce110
        R.push((R.eax >>> 0)); // 6ba0e6: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba0e7: mov ecx, esi
        R.call(0x6c3010, { n: 3, thisEcx: true, calleeClean: true }); // 6ba0e9: call 0x6c3010
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba0ee: mov cl, byte ptr [esi + 0x8ea7]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba0f4: mov dl, byte ptr [esi + 0x8ea8]
        R.m.w8(((R.esi + 0x8ead) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ba0fa: mov byte ptr [esi + 0x8ead], al
        R.m.w8(((R.esi + 0x2) | 0) >>> 0, 0xff); // 6ba100: mov byte ptr [esi + 2], 0xff
        R.m.w8(((R.esi + 0x3) | 0) >>> 0, 0xff); // 6ba104: mov byte ptr [esi + 3], 0xff
        R.eax = (R.m.u32(((R.esi + 0x9766) | 0) >>> 0)) | 0; // 6ba108: mov eax, dword ptr [esi + 0x9766]
        R.edi = (0x1000) | 0; // 6ba10e: mov edi, 0x1000
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ba113: mov byte ptr [esp + 0x13], cl
        R.logic((R.edi >>> 0) & (R.eax >>> 0), 32); // 6ba117: test edi, eax
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ba119: mov byte ptr [esp + 0x12], dl
        if (R.zf) { pc = 0x6ba127; continue; } // 6ba11d: je 0x6ba127
        pc = 0x6ba11f; continue;
      case 0x6ba11f:
        R.push((R.ebp >>> 0)); // 6ba11f: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba120: mov ecx, esi
        R.call(0x6bd6b0, { n: 1, thisEcx: true, calleeClean: true }); // 6ba122: call 0x6bd6b0
        pc = 0x6ba127; continue;
      case 0x6ba127:
        R.logic(R.m.u32(((R.esi + 0xb049) | 0) >>> 0) & (R.edi >>> 0), 32); // 6ba127: test dword ptr [esi + 0xb049], edi
        if (R.zf) { pc = 0x6ba138; continue; } // 6ba12d: je 0x6ba138
        pc = 0x6ba12f; continue;
      case 0x6ba12f:
        R.push(0x1); // 6ba12f: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba131: mov ecx, esi
        R.call(0x6bd6b0, { n: 1, thisEcx: true, calleeClean: true }); // 6ba133: call 0x6bd6b0
        pc = 0x6ba138; continue;
      case 0x6ba138:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba138: mov cl, byte ptr [esi + 0x8eb8]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ba13e: xor al, al
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ba140: test cl, cl
        if (R.cLE) { pc = 0x6ba175; continue; } // 6ba142: jle 0x6ba175
        pc = 0x6ba144; continue;
      case 0x6ba144:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ba144: movsx ecx, al
        R.edx = (R.m.u32(((R.esi + R.ecx * 4 + 0x8f7e) | 0) >>> 0)) | 0; // 6ba147: mov edx, dword ptr [esi + ecx*4 + 0x8f7e]
        R.ecx = (((R.esi + R.ecx * 4 + 0x8f7e) | 0)) | 0; // 6ba14e: lea ecx, [esi + ecx*4 + 0x8f7e]
        R.m.w8(((R.edx + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ba155: mov byte ptr [edx + 0x18], al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ba158: inc al
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6ba15a: mov edx, dword ptr [ecx]
        R.m.w8(((R.edx + 0x101) | 0) >>> 0, 0x0); // 6ba15c: mov byte ptr [edx + 0x101], 0
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6ba163: mov ecx, dword ptr [ecx]
        R.m.w32(((R.ecx + 0x1aa) | 0) >>> 0, (R.ebp >>> 0)); // 6ba165: mov dword ptr [ecx + 0x1aa], ebp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba16b: mov cl, byte ptr [esi + 0x8eb8]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6ba171: cmp al, cl
        if (R.cL) { pc = 0x6ba144; continue; } // 6ba173: jl 0x6ba144
        pc = 0x6ba175; continue;
      case 0x6ba175:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba175: mov al, byte ptr [esi + 0x8eb8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ba17b: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ba17d: test al, al
        if (R.cLE) { pc = 0x6ba347; continue; } // 6ba17f: jle 0x6ba347
        pc = 0x6ba185; continue;
      case 0x6ba185:
        R.ebp = (0x4000) | 0; // 6ba185: mov ebp, 0x4000
        pc = 0x6ba18a; continue;
      case 0x6ba18a:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ba18a: movsx edx, bl
        R.edi = (R.m.u32(((R.esi + R.edx * 4 + 0x8f7e) | 0) >>> 0)) | 0; // 6ba18d: mov edi, dword ptr [esi + edx*4 + 0x8f7e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba194: mov al, byte ptr [edi + 0x19]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ba197: mov byte ptr [esp + 0x1c], al
        R.eax = (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ba19b: movsx eax, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6ba19f: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6ba1a3: lea edx, [eax + eax*4]
        R.push((R.ecx >>> 0)); // 6ba1a6: push ecx
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6ba1a7: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ba1aa: sub edx, eax
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 6ba1ac: lea ecx, [eax + edx*4]
        R.edx = (((R.esi + R.eax) | 0)) | 0; // 6ba1af: lea edx, [esi + eax]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6ba1b2: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.edx + R.ecx * 2 + 0x91e2) | 0)) | 0; // 6ba1b5: lea ecx, [edx + ecx*2 + 0x91e2]
        R.call(0x5b57c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ba1bc: call 0x5b57c0
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6ba1c1: test al, 1
        if (!R.zf) { pc = 0x6ba335; continue; } // 6ba1c3: jne 0x6ba335
        pc = 0x6ba1c9; continue;
      case 0x6ba1c9:
        R.ecx = ((R.edi >>> 0)) | 0; // 6ba1c9: mov ecx, edi
        R.call(0x7160f0, { n: 0, thisEcx: true, calleeClean: false }); // 6ba1cb: call 0x7160f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ba1d0: test eax, eax
        if (!R.zf) { pc = 0x6ba220; continue; } // 6ba1d2: jne 0x6ba220
        pc = 0x6ba1d4; continue;
      case 0x6ba1d4:
        R.ecx = ((R.edi >>> 0)) | 0; // 6ba1d4: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6ba1d6: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6ba1db: cmp ax, 1
        if (R.zf) { pc = 0x6ba335; continue; } // 6ba1df: je 0x6ba335
        pc = 0x6ba1e5; continue;
      case 0x6ba1e5:
        R.sub((R.edi >>> 0), R.m.u32(((R.esi + 0xf582) | 0) >>> 0), 32); // 6ba1e5: cmp edi, dword ptr [esi + 0xf582]
        if (R.zf) { pc = 0x6ba335; continue; } // 6ba1eb: je 0x6ba335
        pc = 0x6ba1f1; continue;
      case 0x6ba1f1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba1f1: mov cl, byte ptr [edi + 0x27]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ba1f4: movsx eax, cl
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6ba1f7: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6ba1fa: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ba1fd: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 6ba1ff: lea edx, [eax + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6ba202: add eax, esi
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 6ba204: lea edx, [edx + edx*4]
        R.logic(R.m.u32(((R.eax + R.edx * 2 + 0x9766) | 0) >>> 0) & (R.ebp >>> 0), 32); // 6ba207: test dword ptr [eax + edx*2 + 0x9766], ebp
        if (R.zf) { pc = 0x6ba244; continue; } // 6ba20e: je 0x6ba244
        pc = 0x6ba210; continue;
      case 0x6ba210:
        R.push((R.edi >>> 0)); // 6ba210: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba211: mov ecx, esi
        R.call(0x6bc030, { n: 1, thisEcx: true, calleeClean: true }); // 6ba213: call 0x6bc030
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ba218: test eax, eax
        if (R.zf) { pc = 0x6ba335; continue; } // 6ba21a: je 0x6ba335
        pc = 0x6ba220; continue;
      case 0x6ba220:
        R.m.w32(((R.edi + 0x1aa) | 0) >>> 0, (R.eax >>> 0)); // 6ba220: mov dword ptr [edi + 0x1aa], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba226: mov cl, byte ptr [eax + 0x101]
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 6ba22c: cmp cl, 3
        if (!R.cL) { pc = 0x6ba335; continue; } // 6ba22f: jge 0x6ba335
        pc = 0x6ba235; continue;
      case 0x6ba235:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ba235: movsx ecx, cl
        R.m.w32(((R.eax + R.ecx * 4 + 0x1ae) | 0) >>> 0, (R.edi >>> 0)); // 6ba238: mov dword ptr [eax + ecx*4 + 0x1ae], edi
        pc = 0x6ba32f; continue; // 6ba23f: jmp 0x6ba32f
      case 0x6ba244:
        R.sub(R.m.u8(((R.esi + 0x8eae) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 6ba244: cmp byte ptr [esi + 0x8eae], cl
        if (!R.zf) { pc = 0x6ba276; continue; } // 6ba24a: jne 0x6ba276
        pc = 0x6ba24c; continue;
      case 0x6ba24c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba24c: mov dl, byte ptr [esi + 0x8ea8]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ba252: test cl, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ba254: sete al
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6ba257: cmp al, 1
        if (!R.zf) { pc = 0x6ba265; continue; } // 6ba259: jne 0x6ba265
        pc = 0x6ba25b; continue;
      case 0x6ba25b:
        R.sub(((R.edx >>> 0) & 0xff), 0x3, 8); // 6ba25b: cmp dl, 3
        if (R.cL) { pc = 0x6ba276; continue; } // 6ba25e: jl 0x6ba276
        pc = 0x6ba260; continue;
      case 0x6ba260:
        pc = 0x6ba335; continue; // 6ba260: jmp 0x6ba335
      case 0x6ba265:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ba265: test al, al
        if (!R.zf) { pc = 0x6ba335; continue; } // 6ba267: jne 0x6ba335
        pc = 0x6ba26d; continue;
      case 0x6ba26d:
        R.sub(((R.edx >>> 0) & 0xff), 0x8, 8); // 6ba26d: cmp dl, 8
        if (R.cLE) { pc = 0x6ba335; continue; } // 6ba270: jle 0x6ba335
        pc = 0x6ba276; continue;
      case 0x6ba276:
        R.ecx = ((R.edi >>> 0)) | 0; // 6ba276: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6ba278: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6ba27d: test al, 4
        if (!R.zf) { pc = 0x6ba28c; continue; } // 6ba27f: jne 0x6ba28c
        pc = 0x6ba281; continue;
      case 0x6ba281:
        R.ecx = ((R.edi >>> 0)) | 0; // 6ba281: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6ba283: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6ba288: test al, 2
        if (R.zf) { pc = 0x6ba297; continue; } // 6ba28a: je 0x6ba297
        pc = 0x6ba28c; continue;
      case 0x6ba28c:
        R.ecx = ((R.edi >>> 0)) | 0; // 6ba28c: mov ecx, edi
        R.call(0x714d00, { n: 0, thisEcx: true, calleeClean: false }); // 6ba28e: call 0x714d00
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ba293: test al, al
        if (!R.zf) { pc = 0x6ba308; continue; } // 6ba295: jne 0x6ba308
        pc = 0x6ba297; continue;
      case 0x6ba297:
        R.ecx = ((R.edi >>> 0)) | 0; // 6ba297: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6ba299: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6ba29e: test al, 8
        if (!R.zf) { pc = 0x6ba2ad; continue; } // 6ba2a0: jne 0x6ba2ad
        pc = 0x6ba2a2; continue;
      case 0x6ba2a2:
        R.ecx = ((R.edi >>> 0)) | 0; // 6ba2a2: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6ba2a4: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6ba2a9: test al, 0x10
        if (R.zf) { pc = 0x6ba2cf; continue; } // 6ba2ab: je 0x6ba2cf
        pc = 0x6ba2ad; continue;
      case 0x6ba2ad:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba2ad: mov al, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba2b0: mov cl, byte ptr [esi + 0x8ea8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ba2b6: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ba2b8: sete al
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6ba2bb: cmp al, 1
        if (!R.zf) { pc = 0x6ba2c6; continue; } // 6ba2bd: jne 0x6ba2c6
        pc = 0x6ba2bf; continue;
      case 0x6ba2bf:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 6ba2bf: cmp cl, 3
        if (R.cL) { pc = 0x6ba308; continue; } // 6ba2c2: jl 0x6ba308
        pc = 0x6ba2c4; continue;
      case 0x6ba2c4:
        pc = 0x6ba2cf; continue; // 6ba2c4: jmp 0x6ba2cf
      case 0x6ba2c6:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ba2c6: test al, al
        if (!R.zf) { pc = 0x6ba2cf; continue; } // 6ba2c8: jne 0x6ba2cf
        pc = 0x6ba2ca; continue;
      case 0x6ba2ca:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6ba2ca: cmp cl, 8
        if (!R.cLE) { pc = 0x6ba308; continue; } // 6ba2cd: jg 0x6ba308
        pc = 0x6ba2cf; continue;
      case 0x6ba2cf:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba2cf: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba2d2: mov cl, byte ptr [esi + 0x8ea8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba2d8: mov al, byte ptr [esi + 0x8ea7]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6ba2de: cmp dl, 1
        if (!R.zf) { pc = 0x6ba2f7; continue; } // 6ba2e1: jne 0x6ba2f7
        pc = 0x6ba2e3; continue;
      case 0x6ba2e3:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6ba2e3: cmp al, 2
        if (R.cL) { pc = 0x6ba335; continue; } // 6ba2e5: jl 0x6ba335
        pc = 0x6ba2e7; continue;
      case 0x6ba2e7:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6ba2e7: cmp al, 6
        if (!R.cLE) { pc = 0x6ba335; continue; } // 6ba2e9: jg 0x6ba335
        pc = 0x6ba2eb; continue;
      case 0x6ba2eb:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6ba2eb: cmp cl, 0xa
        if (R.cL) { pc = 0x6ba335; continue; } // 6ba2ee: jl 0x6ba335
        pc = 0x6ba2f0; continue;
      case 0x6ba2f0:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 6ba2f0: cmp cl, 0xb
        if (R.cLE) { pc = 0x6ba308; continue; } // 6ba2f3: jle 0x6ba308
        pc = 0x6ba2f5; continue;
      case 0x6ba2f5:
        pc = 0x6ba335; continue; // 6ba2f5: jmp 0x6ba335
      case 0x6ba2f7:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6ba2f7: cmp al, 2
        if (R.cL) { pc = 0x6ba335; continue; } // 6ba2f9: jl 0x6ba335
        pc = 0x6ba2fb; continue;
      case 0x6ba2fb:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6ba2fb: cmp al, 6
        if (!R.cLE) { pc = 0x6ba335; continue; } // 6ba2fd: jg 0x6ba335
        pc = 0x6ba2ff; continue;
      case 0x6ba2ff:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ba2ff: test cl, cl
        if (R.cL) { pc = 0x6ba335; continue; } // 6ba301: jl 0x6ba335
        pc = 0x6ba303; continue;
      case 0x6ba303:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6ba303: cmp cl, 1
        if (!R.cLE) { pc = 0x6ba335; continue; } // 6ba306: jg 0x6ba335
        pc = 0x6ba308; continue;
      case 0x6ba308:
        R.push((R.edi >>> 0)); // 6ba308: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba309: mov ecx, esi
        R.call(0x6bc030, { n: 1, thisEcx: true, calleeClean: true }); // 6ba30b: call 0x6bc030
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ba310: test eax, eax
        if (R.zf) { pc = 0x6ba335; continue; } // 6ba312: je 0x6ba335
        pc = 0x6ba314; continue;
      case 0x6ba314:
        R.m.w32(((R.edi + 0x1aa) | 0) >>> 0, (R.eax >>> 0)); // 6ba314: mov dword ptr [edi + 0x1aa], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba31a: mov cl, byte ptr [eax + 0x101]
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 6ba320: cmp cl, 3
        if (!R.cL) { pc = 0x6ba335; continue; } // 6ba323: jge 0x6ba335
        pc = 0x6ba325; continue;
      case 0x6ba325:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ba325: movsx edx, cl
        R.m.w32(((R.eax + R.edx * 4 + 0x1ae) | 0) >>> 0, (R.edi >>> 0)); // 6ba328: mov dword ptr [eax + edx*4 + 0x1ae], edi
        pc = 0x6ba32f; continue;
      case 0x6ba32f:
        R.m.w8(((R.eax + 0x101) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0x101) | 0) >>> 0), 1, 8)); // 6ba32f: inc byte ptr [eax + 0x101]
        pc = 0x6ba335; continue;
      case 0x6ba335:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba335: mov al, byte ptr [esi + 0x8eb8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ba33b: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6ba33d: cmp bl, al
        if (R.cL) { pc = 0x6ba18a; continue; } // 6ba33f: jl 0x6ba18a
        pc = 0x6ba345; continue;
      case 0x6ba345:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6ba345: xor ebp, ebp
        pc = 0x6ba347; continue;
      case 0x6ba347:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba347: mov al, byte ptr [esi + 0x8eb8]
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x0); // 6ba34d: mov byte ptr [esp + 0x11], 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ba352: test al, al
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 6ba354: mov dword ptr [esp + 0x14], ebp
        if (R.cLE) { pc = 0x6ba743; continue; } // 6ba358: jle 0x6ba743
        pc = 0x6ba35e; continue;
      case 0x6ba35e:
        R.ebp = (((R.esi + 0x8f7e) | 0)) | 0; // 6ba35e: lea ebp, [esi + 0x8f7e]
        pc = 0x6ba364; continue;
      case 0x6ba364:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6ba364: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.eax + 0x1aa) | 0) >>> 0)) | 0; // 6ba367: mov ecx, dword ptr [eax + 0x1aa]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ba36d: test ecx, ecx
        if (R.zf) { pc = 0x6ba382; continue; } // 6ba36f: je 0x6ba382
        pc = 0x6ba371; continue;
      case 0x6ba371:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba371: mov cl, byte ptr [esi + 0x8eae]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba377: mov dl, byte ptr [eax + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6ba37a: cmp cl, dl
        if (!R.zf) { pc = 0x6ba692; continue; } // 6ba37c: jne 0x6ba692
        pc = 0x6ba382; continue;
      case 0x6ba382:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba382: mov cl, byte ptr [esp + 0x11]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ba386: test cl, cl
        if (R.zf) { pc = 0x6ba3a1; continue; } // 6ba388: je 0x6ba3a1
        pc = 0x6ba38a; continue;
      case 0x6ba38a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x104) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba38a: mov bl, byte ptr [eax + 0x104]
        R.push(0xa); // 6ba390: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ba392: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ba397: movsx edx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ba39a: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6ba39d: cmp edx, eax
        if (R.cLE) { pc = 0x6ba3a9; continue; } // 6ba39f: jle 0x6ba3a9
        pc = 0x6ba3a1; continue;
      case 0x6ba3a1:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6ba3a1: mov ecx, dword ptr [ebp]
        R.call(0x7103e0, { n: 0, thisEcx: true, calleeClean: false }); // 6ba3a4: call 0x7103e0
        pc = 0x6ba3a9; continue;
      case 0x6ba3a9:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6ba3a9: mov ecx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ba3ac: mov ax, word ptr [ecx + 0x198]
        R.sub(((R.eax >>> 0) & 0xffff), 0x11, 16); // 6ba3b3: cmp ax, 0x11
        if (!R.zf) { pc = 0x6ba3dc; continue; } // 6ba3b7: jne 0x6ba3dc
        pc = 0x6ba3b9; continue;
      case 0x6ba3b9:
        R.fpush(R.f32(((R.ecx + 0x71) | 0))); // 6ba3b9: fld dword ptr [ecx + 0x71]
        R.st[0] = R.st[0] * 100.0; // 6ba3bc: fmul dword ptr [0x968960]
        R.st[0] = 2010.0 - R.st[0]; // 6ba3c2: fsubr dword ptr [0x96d2c0]
        R.ftol(); // 6ba3c8: call 0x945640
        R.push((R.eax >>> 0)); // 6ba3cd: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ba3ce: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ba3d3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ba3d6: test eax, eax
        if (!R.zf) { pc = 0x6ba40b; continue; } // 6ba3d8: jne 0x6ba40b
        pc = 0x6ba3da; continue;
      case 0x6ba3da:
        pc = 0x6ba406; continue; // 6ba3da: jmp 0x6ba406
      case 0x6ba3dc:
        R.sub(((R.eax >>> 0) & 0xffff), 0x12, 16); // 6ba3dc: cmp ax, 0x12
        if (!R.zf) { pc = 0x6ba40b; continue; } // 6ba3e0: jne 0x6ba40b
        pc = 0x6ba3e2; continue;
      case 0x6ba3e2:
        R.fpush(R.f32(((R.ecx + 0xc1) | 0))); // 6ba3e2: fld dword ptr [ecx + 0xc1]
        R.st[0] = R.st[0] * 100.0; // 6ba3e8: fmul dword ptr [0x968960]
        R.st[0] = 2010.0 - R.st[0]; // 6ba3ee: fsubr dword ptr [0x96d2c0]
        R.ftol(); // 6ba3f4: call 0x945640
        R.push((R.eax >>> 0)); // 6ba3f9: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ba3fa: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ba3ff: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ba402: test eax, eax
        if (!R.zf) { pc = 0x6ba40b; continue; } // 6ba404: jne 0x6ba40b
        pc = 0x6ba406; continue;
      case 0x6ba406:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x1); // 6ba406: mov byte ptr [esp + 0x11], 1
        pc = 0x6ba40b; continue;
      case 0x6ba40b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba40b: mov al, byte ptr [esi + 0x8eb2]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ba411: test al, al
        if (!R.zf) { pc = 0x6ba6f3; continue; } // 6ba413: jne 0x6ba6f3
        pc = 0x6ba419; continue;
      case 0x6ba419:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba419: mov al, byte ptr [esi + 0x1a8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ba41f: test al, al
        if (!R.zf) { pc = 0x6ba6f3; continue; } // 6ba421: jne 0x6ba6f3
        pc = 0x6ba427; continue;
      case 0x6ba427:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1c5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba427: mov al, byte ptr [esi + 0x1c5]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ba42d: test al, al
        if (R.zf) { pc = 0x6ba468; continue; } // 6ba42f: je 0x6ba468
        pc = 0x6ba431; continue;
      case 0x6ba431:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6ba431: dec al
        R.m.w8(((R.esi + 0x1c5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ba433: mov byte ptr [esi + 0x1c5], al
        if (!R.zf) { pc = 0x6ba468; continue; } // 6ba439: jne 0x6ba468
        pc = 0x6ba43b; continue;
      case 0x6ba43b:
        R.sub(R.m.u8(((R.esi + 0x8ea9) | 0) >>> 0), 0x4, 8); // 6ba43b: cmp byte ptr [esi + 0x8ea9], 4
        if (!R.zf) { pc = 0x6ba468; continue; } // 6ba442: jne 0x6ba468
        pc = 0x6ba444; continue;
      case 0x6ba444:
        R.eax = (R.m.u32(((R.esi + 0x477e) | 0) >>> 0)) | 0; // 6ba444: mov eax, dword ptr [esi + 0x477e]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ba44a: test eax, eax
        if (!R.zf) { pc = 0x6ba468; continue; } // 6ba44c: jne 0x6ba468
        pc = 0x6ba44e; continue;
      case 0x6ba44e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1c7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba44e: mov al, byte ptr [esi + 0x1c7]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1c6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba454: mov cl, byte ptr [esi + 0x1c6]
        R.push((R.eax >>> 0)); // 6ba45a: push eax
        R.push((R.ecx >>> 0)); // 6ba45b: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba45c: mov ecx, esi
        R.call(0x6c9cd0, { n: 2, thisEcx: true, calleeClean: true }); // 6ba45e: call 0x6c9cd0
        pc = 0x6ba53b; continue; // 6ba463: jmp 0x6ba53b
      case 0x6ba468:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1c5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba468: mov al, byte ptr [esi + 0x1c5]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ba46e: test al, al
        if (!R.zf) { pc = 0x6ba53b; continue; } // 6ba470: jne 0x6ba53b
        pc = 0x6ba476; continue;
      case 0x6ba476:
        R.ecx = (R.m.u32(((R.esi + 0x477e) | 0) >>> 0)) | 0; // 6ba476: mov ecx, dword ptr [esi + 0x477e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ba47c: test ecx, ecx
        if (R.zf) { pc = 0x6ba53b; continue; } // 6ba47e: je 0x6ba53b
        pc = 0x6ba484; continue;
      case 0x6ba484:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba484: mov dl, byte ptr [ecx + 0x102]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba48a: mov al, byte ptr [esi + 0x8ea7]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6ba490: cmp dl, al
        if (!R.zf) { pc = 0x6ba4bc; continue; } // 6ba492: jne 0x6ba4bc
        pc = 0x6ba494; continue;
      case 0x6ba494:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba494: mov al, byte ptr [ecx + 0x103]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba49a: mov dl, byte ptr [esi + 0x8ea8]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6ba4a0: cmp al, dl
        if (!R.zf) { pc = 0x6ba4bc; continue; } // 6ba4a2: jne 0x6ba4bc
        pc = 0x6ba4a4; continue;
      case 0x6ba4a4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1c9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba4a4: mov dl, byte ptr [esi + 0x1c9]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1c8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba4aa: mov al, byte ptr [esi + 0x1c8]
        R.push((R.edx >>> 0)); // 6ba4b0: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x8ed6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ba4b1: mov dx, word ptr [esi + 0x8ed6]
        R.push((R.eax >>> 0)); // 6ba4b8: push eax
        R.push((R.edx >>> 0)); // 6ba4b9: push edx
        pc = 0x6ba536; continue; // 6ba4ba: jmp 0x6ba536
      case 0x6ba4bc:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esi + 0xf57a) | 0) >>> 0), 32); // 6ba4bc: cmp ecx, dword ptr [esi + 0xf57a]
        if (!R.zf) { pc = 0x6ba53b; continue; } // 6ba4c2: jne 0x6ba53b
        pc = 0x6ba4c4; continue;
      case 0x6ba4c4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba4c4: mov al, byte ptr [ecx + 0x2b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ba4c7: test al, al
        if (!R.zf) { pc = 0x6ba53b; continue; } // 6ba4c9: jne 0x6ba53b
        pc = 0x6ba4cb; continue;
      case 0x6ba4cb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x105) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba4cb: mov al, byte ptr [ecx + 0x105]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ba4d1: test al, al
        if (R.zf) { pc = 0x6ba53b; continue; } // 6ba4d3: je 0x6ba53b
        pc = 0x6ba4d5; continue;
      case 0x6ba4d5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba4d5: mov al, byte ptr [ecx + 0x107]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ba4db: test al, al
        if (R.zf) { pc = 0x6ba53b; continue; } // 6ba4dd: je 0x6ba53b
        pc = 0x6ba4df; continue;
      case 0x6ba4df:
        R.push(0x1); // 6ba4df: push 1
        R.edi = ((R.ecx >>> 0)) | 0; // 6ba4e1: mov edi, ecx
        R.m.w8(((R.esi + 0x1c5) | 0) >>> 0, 0x1); // 6ba4e3: mov byte ptr [esi + 0x1c5], 1
        R.call(0x713fc0, { n: 1, thisEcx: true, calleeClean: true }); // 6ba4ea: call 0x713fc0
        R.ecx = (R.m.u32(((R.esi + 0x477e) | 0) >>> 0)) | 0; // 6ba4ef: mov ecx, dword ptr [esi + 0x477e]
        R.m.w8(((R.esi + 0x1c5) | 0) >>> 0, 0x0); // 6ba4f5: mov byte ptr [esi + 0x1c5], 0
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 6ba4fc: cmp ecx, edi
        if (!R.zf) { pc = 0x6ba53b; continue; } // 6ba4fe: jne 0x6ba53b
        pc = 0x6ba500; continue;
      case 0x6ba500:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba500: mov al, byte ptr [ecx + 0x102]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba506: mov dl, byte ptr [esi + 0x8ea7]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6ba50c: cmp al, dl
        if (!R.zf) { pc = 0x6ba53b; continue; } // 6ba50e: jne 0x6ba53b
        pc = 0x6ba510; continue;
      case 0x6ba510:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba510: mov dl, byte ptr [ecx + 0x103]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba516: mov al, byte ptr [esi + 0x8ea8]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6ba51c: cmp dl, al
        if (!R.zf) { pc = 0x6ba53b; continue; } // 6ba51e: jne 0x6ba53b
        pc = 0x6ba520; continue;
      case 0x6ba520:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1c9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba520: mov al, byte ptr [esi + 0x1c9]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1c8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba526: mov dl, byte ptr [esi + 0x1c8]
        R.push((R.eax >>> 0)); // 6ba52c: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x8ed6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ba52d: mov ax, word ptr [esi + 0x8ed6]
        R.push((R.edx >>> 0)); // 6ba534: push edx
        R.push((R.eax >>> 0)); // 6ba535: push eax
        pc = 0x6ba536; continue;
      case 0x6ba536:
        R.call(0x6f6c00, { n: 3, thisEcx: true, calleeClean: true }); // 6ba536: call 0x6f6c00
        pc = 0x6ba53b; continue;
      case 0x6ba53b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba53b: mov al, byte ptr [esi + 0x8eb2]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ba541: test al, al
        if (!R.zf) { pc = 0x6ba6b2; continue; } // 6ba543: jne 0x6ba6b2
        pc = 0x6ba549; continue;
      case 0x6ba549:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba549: mov al, byte ptr [esi + 0x1a8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ba54f: test al, al
        if (!R.zf) { pc = 0x6ba6b2; continue; } // 6ba551: jne 0x6ba6b2
        pc = 0x6ba557; continue;
      case 0x6ba557:
        R.eax = (R.m.u32(((R.esi + 0x91de) | 0) >>> 0)) | 0; // 6ba557: mov eax, dword ptr [esi + 0x91de]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ba55d: test eax, eax
        if (!R.zf) { pc = 0x6ba743; continue; } // 6ba55f: jne 0x6ba743
        pc = 0x6ba565; continue;
      case 0x6ba565:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6ba565: mov ecx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ba568: mov ax, word ptr [ecx + 0x198]
        R.sub(((R.eax >>> 0) & 0xffff), 0x104, 16); // 6ba56f: cmp ax, 0x104
        if (R.zf) { pc = 0x6ba57b; continue; } // 6ba573: je 0x6ba57b
        pc = 0x6ba575; continue;
      case 0x6ba575:
        R.sub(((R.eax >>> 0) & 0xffff), 0x76, 16); // 6ba575: cmp ax, 0x76
        if (!R.zf) { pc = 0x6ba59e; continue; } // 6ba579: jne 0x6ba59e
        pc = 0x6ba57b; continue;
      case 0x6ba57b:
        R.sub(R.m.u32(((R.esp + 0x14) | 0) >>> 0), 0x16, 32); // 6ba57b: cmp dword ptr [esp + 0x14], 0x16
        if (!R.cL) { pc = 0x6ba59e; continue; } // 6ba580: jge 0x6ba59e
        pc = 0x6ba582; continue;
      case 0x6ba582:
        R.edx = (((R.m.u8(((R.esi + 0x8eb8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ba582: movsx edx, byte ptr [esi + 0x8eb8]
        R.m.w32(((R.esi + R.edx * 4 + 0x8f7e) | 0) >>> 0, (R.ecx >>> 0)); // 6ba589: mov dword ptr [esi + edx*4 + 0x8f7e], ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba590: mov al, byte ptr [esi + 0x8eb8]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ba596: inc al
        R.m.w8(((R.esi + 0x8eb8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ba598: mov byte ptr [esi + 0x8eb8], al
        pc = 0x6ba59e; continue;
      case 0x6ba59e:
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba59e: mov ecx, esi
        R.call(0x6c3aa0, { n: 0, thisEcx: true, calleeClean: false }); // 6ba5a0: call 0x6c3aa0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba5a5: mov al, byte ptr [esi + 0x8ea7]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba5ab: mov cl, byte ptr [esp + 0x13]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6ba5af: cmp cl, al
        if (!R.zf) { pc = 0x6ba5c5; continue; } // 6ba5b1: jne 0x6ba5c5
        pc = 0x6ba5b3; continue;
      case 0x6ba5b3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba5b3: mov cl, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba5b7: mov dl, byte ptr [esi + 0x8ea8]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6ba5bd: cmp cl, dl
        if (R.zf) { pc = 0x6ba692; continue; } // 6ba5bf: je 0x6ba692
        pc = 0x6ba5c5; continue;
      case 0x6ba5c5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba5c5: mov cl, byte ptr [esi + 0x8ea8]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6ba5cb: cmp al, 2
        if (R.cL) { pc = 0x6ba5e0; continue; } // 6ba5cd: jl 0x6ba5e0
        pc = 0x6ba5cf; continue;
      case 0x6ba5cf:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6ba5cf: cmp al, 6
        if (!R.cLE) { pc = 0x6ba5e0; continue; } // 6ba5d1: jg 0x6ba5e0
        pc = 0x6ba5d3; continue;
      case 0x6ba5d3:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ba5d3: test cl, cl
        if (R.cL) { pc = 0x6ba5e0; continue; } // 6ba5d5: jl 0x6ba5e0
        pc = 0x6ba5d7; continue;
      case 0x6ba5d7:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6ba5d7: cmp cl, 1
        if (!R.cLE) { pc = 0x6ba5e0; continue; } // 6ba5da: jg 0x6ba5e0
        pc = 0x6ba5dc; continue;
      case 0x6ba5dc:
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6ba5dc: mov dl, 1
        pc = 0x6ba5e2; continue; // 6ba5de: jmp 0x6ba5e2
      case 0x6ba5e0:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ba5e0: xor dl, dl
        pc = 0x6ba5e2; continue;
      case 0x6ba5e2:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ba5e2: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ba5e4: sete dl
        R.push((R.edx >>> 0)); // 6ba5e7: push edx
        R.push((R.ecx >>> 0)); // 6ba5e8: push ecx
        R.push((R.eax >>> 0)); // 6ba5e9: push eax
        R.push(0x0); // 6ba5ea: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba5ec: mov ecx, esi
        R.call(0x6c30e0, { n: 4, thisEcx: true, calleeClean: true }); // 6ba5ee: call 0x6c30e0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba5f3: mov cl, byte ptr [esi + 0x8ea8]
        R.m.w32(((R.esi + 0xf586) | 0) >>> 0, (R.eax >>> 0)); // 6ba5f9: mov dword ptr [esi + 0xf586], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba5ff: mov al, byte ptr [esi + 0x8ea7]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6ba605: cmp al, 2
        if (R.cL) { pc = 0x6ba61b; continue; } // 6ba607: jl 0x6ba61b
        pc = 0x6ba609; continue;
      case 0x6ba609:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6ba609: cmp al, 6
        if (!R.cLE) { pc = 0x6ba61b; continue; } // 6ba60b: jg 0x6ba61b
        pc = 0x6ba60d; continue;
      case 0x6ba60d:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6ba60d: cmp cl, 0xa
        if (R.cL) { pc = 0x6ba61b; continue; } // 6ba610: jl 0x6ba61b
        pc = 0x6ba612; continue;
      case 0x6ba612:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 6ba612: cmp cl, 0xb
        if (!R.cLE) { pc = 0x6ba61b; continue; } // 6ba615: jg 0x6ba61b
        pc = 0x6ba617; continue;
      case 0x6ba617:
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6ba617: mov dl, 1
        pc = 0x6ba61d; continue; // 6ba619: jmp 0x6ba61d
      case 0x6ba61b:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ba61b: xor dl, dl
        pc = 0x6ba61d; continue;
      case 0x6ba61d:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ba61d: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ba61f: sete dl
        R.push((R.edx >>> 0)); // 6ba622: push edx
        R.push((R.ecx >>> 0)); // 6ba623: push ecx
        R.push((R.eax >>> 0)); // 6ba624: push eax
        R.push(0x1); // 6ba625: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba627: mov ecx, esi
        R.call(0x6c30e0, { n: 4, thisEcx: true, calleeClean: true }); // 6ba629: call 0x6c30e0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba62e: mov cl, byte ptr [esi + 0x8ea7]
        R.m.w32(((R.esi + 0xf58a) | 0) >>> 0, (R.eax >>> 0)); // 6ba634: mov dword ptr [esi + 0xf58a], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba63a: mov al, byte ptr [esi + 0x8ea8]
        R.push((R.eax >>> 0)); // 6ba640: push eax
        R.push((R.ecx >>> 0)); // 6ba641: push ecx
        R.push(0x0); // 6ba642: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba644: mov ecx, esi
        R.call(0x6ce110, { n: 1, thisEcx: true, calleeClean: true }); // 6ba646: call 0x6ce110
        R.push((R.eax >>> 0)); // 6ba64b: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba64c: mov ecx, esi
        R.call(0x6c3010, { n: 3, thisEcx: true, calleeClean: true }); // 6ba64e: call 0x6c3010
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba653: mov dl, byte ptr [esi + 0x8ea8]
        R.m.w8(((R.esi + 0x8eac) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ba659: mov byte ptr [esi + 0x8eac], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba65f: mov al, byte ptr [esi + 0x8ea7]
        R.push((R.edx >>> 0)); // 6ba665: push edx
        R.push((R.eax >>> 0)); // 6ba666: push eax
        R.push(0x1); // 6ba667: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba669: mov ecx, esi
        R.call(0x6ce110, { n: 1, thisEcx: true, calleeClean: true }); // 6ba66b: call 0x6ce110
        R.push((R.eax >>> 0)); // 6ba670: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba671: mov ecx, esi
        R.call(0x6c3010, { n: 3, thisEcx: true, calleeClean: true }); // 6ba673: call 0x6c3010
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba678: mov cl, byte ptr [esi + 0x8ea7]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba67e: mov dl, byte ptr [esi + 0x8ea8]
        R.m.w8(((R.esi + 0x8ead) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ba684: mov byte ptr [esi + 0x8ead], al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ba68a: mov byte ptr [esp + 0x13], cl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ba68e: mov byte ptr [esp + 0x12], dl
        pc = 0x6ba692; continue;
      case 0x6ba692:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6ba692: mov eax, dword ptr [esp + 0x14]
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 6ba696: add ebp, 4
        R.ecx = (((R.m.u8(((R.esi + 0x8eb8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ba699: movsx ecx, byte ptr [esi + 0x8eb8]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6ba6a0: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6ba6a1: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6ba6a3: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x6ba364; continue; } // 6ba6a7: jl 0x6ba364
        pc = 0x6ba6ad; continue;
      case 0x6ba6ad:
        pc = 0x6ba743; continue; // 6ba6ad: jmp 0x6ba743
      case 0x6ba6b2:
        R.push(0xa); // 6ba6b2: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ba6b4: call 0x90cfc0
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6ba6b9: movsx dx, al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ba6bd: movsx eax, al
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6ba6c0: mov dword ptr [esp + 0x18], eax
        R.m.w16(((R.esi + 0x8ed0) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 6ba6c4: add word ptr [esi + 0x8ed0], dx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6ba6cb: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.8; // 6ba6cf: fmul qword ptr [0x9689b0]
        R.ftol(); // 6ba6d5: call 0x945640
        R.push((R.eax >>> 0)); // 6ba6da: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ba6db: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba6e0: mov cl, byte ptr [esi + 0x8eb7]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ba6e6: add esp, 8
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ba6e9: add cl, al
        R.m.w8(((R.esi + 0x8eb7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ba6eb: mov byte ptr [esi + 0x8eb7], cl
        pc = 0x6ba743; continue; // 6ba6f1: jmp 0x6ba743
      case 0x6ba6f3:
        R.push(0xa); // 6ba6f3: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ba6f5: call 0x90cfc0
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ba6fa: movsx edx, al
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6ba6fd: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6ba701: fild dword ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6ba705: movsx cx, al
        R.st[0] = R.st[0] * 0.8; // 6ba709: fmul qword ptr [0x9689b0]
        R.m.w16(((R.esi + 0x8ed0) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 6ba70f: add word ptr [esi + 0x8ed0], cx
        R.ftol(); // 6ba716: call 0x945640
        R.push((R.eax >>> 0)); // 6ba71b: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ba71c: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba721: mov cl, byte ptr [esi + 0x8eb7]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ba727: add esp, 8
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ba72a: add cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba72c: mov al, byte ptr [esi + 0x8eb5]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ba732: test al, al
        R.m.w8(((R.esi + 0x8eb7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ba734: mov byte ptr [esi + 0x8eb7], cl
        if (R.zf) { pc = 0x6ba743; continue; } // 6ba73a: je 0x6ba743
        pc = 0x6ba73c; continue;
      case 0x6ba73c:
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba73c: mov ecx, esi
        R.call(0x6d0b60, { n: 0, thisEcx: true, calleeClean: false }); // 6ba73e: call 0x6d0b60
        pc = 0x6ba743; continue;
      case 0x6ba743:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x224) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba743: mov al, byte ptr [esp + 0x224]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ba74a: test al, al
        if (!R.zf) { pc = 0x6b9aea; continue; } // 6ba74c: jne 0x6b9aea
        pc = 0x6ba752; continue;
      case 0x6ba752:
        R.edi = (R.pop()) | 0; // 6ba752: pop edi
        R.esi = (R.pop()) | 0; // 6ba753: pop esi
        R.ebp = (R.pop()) | 0; // 6ba754: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6ba755: mov al, 1
        R.ebx = (R.pop()) | 0; // 6ba757: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 6ba758: add esp, 0x210
        return R.ret(1); // 6ba75e: ret 4
      case 0x6ba761:
        R.push((R.esi >>> 0)); // 6ba761: push esi
        R.call(0x6d1cc0, { n: 1, thisEcx: false, calleeClean: false }); // 6ba762: call 0x6d1cc0
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6ba767: mov eax, dword ptr [esi + 0x4792]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ba76d: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba770: mov cl, byte ptr [eax + 0x40]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ba773: test cl, cl
        if (!R.zf) { pc = 0x6ba7c7; continue; } // 6ba775: jne 0x6ba7c7
        pc = 0x6ba777; continue;
      case 0x6ba777:
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6ba777: mov eax, dword ptr [eax + 0x1c]
        R.push(0x0); // 6ba77a: push 0
        R.push(0x0); // 6ba77c: push 0
        R.push(0x1); // 6ba77e: push 1
        R.push(0x1); // 6ba780: push 1
        R.push((R.eax >>> 0)); // 6ba782: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6ba783: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6ba788: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ba78b: test eax, eax
        if (R.zf) { pc = 0x6ba7c7; continue; } // 6ba78d: je 0x6ba7c7
        pc = 0x6ba78f; continue;
      case 0x6ba78f:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6ba78f: mov ecx, dword ptr [esi + 0x4792]
        R.edx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6ba795: mov edx, dword ptr [ecx + 0x1c]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6ba798: mov ecx, dword ptr [0xb63c98]
        R.eax = (R.m.u32(((R.edx + 0xcf) | 0) >>> 0)) | 0; // 6ba79e: mov eax, dword ptr [edx + 0xcf]
        R.push((R.eax >>> 0)); // 6ba7a4: push eax
        R.call(0x5fd480, { n: 1, thisEcx: false, calleeClean: true }); // 6ba7a5: call 0x5fd480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ba7aa: test eax, eax
        if (!R.zf) { pc = 0x6ba7c7; continue; } // 6ba7ac: jne 0x6ba7c7
        pc = 0x6ba7ae; continue;
      case 0x6ba7ae:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6ba7ae: mov ecx, dword ptr [esi + 0x4792]
        R.push((R.eax >>> 0)); // 6ba7b4: push eax
        R.push((R.eax >>> 0)); // 6ba7b5: push eax
        R.push(0x1); // 6ba7b6: push 1
        R.edx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6ba7b8: mov edx, dword ptr [ecx + 0x1c]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6ba7bb: mov ecx, dword ptr [0xde1d08]
        R.push((R.edx >>> 0)); // 6ba7c1: push edx
        R.call(0x896fe0, { n: 4, thisEcx: true, calleeClean: true }); // 6ba7c2: call 0x896fe0
        pc = 0x6ba7c7; continue;
      case 0x6ba7c7:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6ba7c7: mov eax, dword ptr [esi + 0x4792]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba7cd: mov cl, byte ptr [eax + 0x41]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ba7d0: test cl, cl
        if (!R.zf) { pc = 0x6ba824; continue; } // 6ba7d2: jne 0x6ba824
        pc = 0x6ba7d4; continue;
      case 0x6ba7d4:
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6ba7d4: mov eax, dword ptr [eax + 0x20]
        R.push(0x0); // 6ba7d7: push 0
        R.push(0x0); // 6ba7d9: push 0
        R.push(0x1); // 6ba7db: push 1
        R.push(0x1); // 6ba7dd: push 1
        R.push((R.eax >>> 0)); // 6ba7df: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6ba7e0: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6ba7e5: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ba7e8: test eax, eax
        if (R.zf) { pc = 0x6ba824; continue; } // 6ba7ea: je 0x6ba824
        pc = 0x6ba7ec; continue;
      case 0x6ba7ec:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6ba7ec: mov ecx, dword ptr [esi + 0x4792]
        R.edx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6ba7f2: mov edx, dword ptr [ecx + 0x20]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6ba7f5: mov ecx, dword ptr [0xb63c98]
        R.eax = (R.m.u32(((R.edx + 0xcf) | 0) >>> 0)) | 0; // 6ba7fb: mov eax, dword ptr [edx + 0xcf]
        R.push((R.eax >>> 0)); // 6ba801: push eax
        R.call(0x5fd480, { n: 1, thisEcx: false, calleeClean: true }); // 6ba802: call 0x5fd480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ba807: test eax, eax
        if (!R.zf) { pc = 0x6ba824; continue; } // 6ba809: jne 0x6ba824
        pc = 0x6ba80b; continue;
      case 0x6ba80b:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6ba80b: mov ecx, dword ptr [esi + 0x4792]
        R.push((R.eax >>> 0)); // 6ba811: push eax
        R.push((R.eax >>> 0)); // 6ba812: push eax
        R.push(0x1); // 6ba813: push 1
        R.edx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6ba815: mov edx, dword ptr [ecx + 0x20]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6ba818: mov ecx, dword ptr [0xde1d08]
        R.push((R.edx >>> 0)); // 6ba81e: push edx
        R.call(0x896fe0, { n: 4, thisEcx: true, calleeClean: true }); // 6ba81f: call 0x896fe0
        pc = 0x6ba824; continue;
      case 0x6ba824:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x8ed4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ba824: mov ax, word ptr [esi + 0x8ed4]
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba82b: mov ecx, esi
        R.push((R.eax >>> 0)); // 6ba82d: push eax
        R.call(0x6ce460, { n: 1, thisEcx: true, calleeClean: true }); // 6ba82e: call 0x6ce460
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba833: mov ecx, esi
        R.call(0x6d4a20, { n: 132, thisEcx: true, calleeClean: false }); // 6ba835: call 0x6d4a20
        R.edi = (R.pop()) | 0; // 6ba83a: pop edi
        R.esi = (R.pop()) | 0; // 6ba83b: pop esi
        R.ebp = (R.pop()) | 0; // 6ba83c: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6ba83d: mov al, 2
        R.ebx = (R.pop()) | 0; // 6ba83f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 6ba840: add esp, 0x210
        return R.ret(1); // 6ba846: ret 4
      case 0x6ba849:
        R.push((R.esi >>> 0)); // 6ba849: push esi
        R.call(0x6d1cc0, { n: 1, thisEcx: false, calleeClean: false }); // 6ba84a: call 0x6d1cc0
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6ba84f: mov eax, dword ptr [esi + 0x4792]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ba855: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba858: mov cl, byte ptr [eax + 0x40]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ba85b: test cl, cl
        if (!R.zf) { pc = 0x6ba8af; continue; } // 6ba85d: jne 0x6ba8af
        pc = 0x6ba85f; continue;
      case 0x6ba85f:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6ba85f: mov ecx, dword ptr [eax + 0x1c]
        R.push(0x0); // 6ba862: push 0
        R.push(0x0); // 6ba864: push 0
        R.push(0x1); // 6ba866: push 1
        R.push(0x1); // 6ba868: push 1
        R.push((R.ecx >>> 0)); // 6ba86a: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6ba86b: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6ba870: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ba873: test eax, eax
        if (R.zf) { pc = 0x6ba8af; continue; } // 6ba875: je 0x6ba8af
        pc = 0x6ba877; continue;
      case 0x6ba877:
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6ba877: mov edx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6ba87d: mov eax, dword ptr [edx + 0x1c]
        R.ecx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 6ba880: mov ecx, dword ptr [eax + 0xcf]
        R.push((R.ecx >>> 0)); // 6ba886: push ecx
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6ba887: mov ecx, dword ptr [0xb63c98]
        R.call(0x5fd480, { n: 1, thisEcx: false, calleeClean: true }); // 6ba88d: call 0x5fd480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ba892: test eax, eax
        if (!R.zf) { pc = 0x6ba8af; continue; } // 6ba894: jne 0x6ba8af
        pc = 0x6ba896; continue;
      case 0x6ba896:
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6ba896: mov edx, dword ptr [esi + 0x4792]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6ba89c: mov ecx, dword ptr [0xde1d08]
        R.push((R.eax >>> 0)); // 6ba8a2: push eax
        R.push((R.eax >>> 0)); // 6ba8a3: push eax
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6ba8a4: mov eax, dword ptr [edx + 0x1c]
        R.push(0x1); // 6ba8a7: push 1
        R.push((R.eax >>> 0)); // 6ba8a9: push eax
        R.call(0x896fe0, { n: 4, thisEcx: true, calleeClean: true }); // 6ba8aa: call 0x896fe0
        pc = 0x6ba8af; continue;
      case 0x6ba8af:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6ba8af: mov eax, dword ptr [esi + 0x4792]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba8b5: mov cl, byte ptr [eax + 0x41]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ba8b8: test cl, cl
        if (!R.zf) { pc = 0x6baade; continue; } // 6ba8ba: jne 0x6baade
        pc = 0x6ba8c0; continue;
      case 0x6ba8c0:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6ba8c0: mov ecx, dword ptr [eax + 0x20]
        R.push(0x0); // 6ba8c3: push 0
        R.push(0x0); // 6ba8c5: push 0
        R.push(0x1); // 6ba8c7: push 1
        R.push(0x1); // 6ba8c9: push 1
        R.push((R.ecx >>> 0)); // 6ba8cb: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6ba8cc: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6ba8d1: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ba8d4: test eax, eax
        if (R.zf) { pc = 0x6baade; continue; } // 6ba8d6: je 0x6baade
        pc = 0x6ba8dc; continue;
      case 0x6ba8dc:
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6ba8dc: mov edx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6ba8e2: mov eax, dword ptr [edx + 0x20]
        R.ecx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 6ba8e5: mov ecx, dword ptr [eax + 0xcf]
        R.push((R.ecx >>> 0)); // 6ba8eb: push ecx
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6ba8ec: mov ecx, dword ptr [0xb63c98]
        R.call(0x5fd480, { n: 1, thisEcx: false, calleeClean: true }); // 6ba8f2: call 0x5fd480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ba8f7: test eax, eax
        if (!R.zf) { pc = 0x6baade; continue; } // 6ba8f9: jne 0x6baade
        pc = 0x6ba8ff; continue;
      case 0x6ba8ff:
        R.push((R.eax >>> 0)); // 6ba8ff: push eax
        R.push((R.eax >>> 0)); // 6ba900: push eax
        pc = 0x6baac7; continue; // 6ba901: jmp 0x6baac7
      case 0x6ba906:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6ba906: mov ecx, dword ptr [esi + 0x4792]
        R.push((R.ebp >>> 0)); // 6ba90c: push ebp
        R.push(0xffffffff); // 6ba90d: push -1
        R.eax = ((R.eax & 0xffffff00) | (((0xfd) & 0xff) << 0)) | 0; // 6ba90f: mov al, 0xfd
        R.push(0xffffffff); // 6ba911: push -1
        R.push((R.ebp >>> 0)); // 6ba913: push ebp
        R.m.w8(((R.esi + 0xf5bd) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ba914: mov byte ptr [esi + 0xf5bd], al
        R.m.w8(((R.esi + 0xf5f3) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ba91a: mov byte ptr [esi + 0xf5f3], al
        R.push(0xffffffff); // 6ba920: push -1
        R.m.w8(((R.ecx + 0x43) | 0) >>> 0, 0xfd); // 6ba922: mov byte ptr [ecx + 0x43], 0xfd
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6ba926: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.esi >>> 0)); // 6ba92c: push esi
        R.push(0x217b); // 6ba92d: push 0x217b
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x0); // 6ba932: mov byte ptr [esi + 0x8eb2], 0
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6ba939: call 0x6d6f70
        R.edi = (R.pop()) | 0; // 6ba93e: pop edi
        R.esi = (R.pop()) | 0; // 6ba93f: pop esi
        R.ebp = (R.pop()) | 0; // 6ba940: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x8) & 0xff) << 0)) | 0; // 6ba941: mov al, 8
        R.ebx = (R.pop()) | 0; // 6ba943: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 6ba944: add esp, 0x210
        return R.ret(1); // 6ba94a: ret 4
      case 0x6ba94d:
        R.ecx = ((R.esi >>> 0)) | 0; // 6ba94d: mov ecx, esi
        R.call(0x6d0f80, { n: 0, thisEcx: true, calleeClean: false }); // 6ba94f: call 0x6d0f80
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6ba954: mov eax, dword ptr [esi + 0x4792]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba95a: mov dl, byte ptr [eax + 0x4b]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 6ba95d: cmp dl, 0xff
        if (R.zf) { pc = 0x6ba98e; continue; } // 6ba960: je 0x6ba98e
        pc = 0x6ba962; continue;
      case 0x6ba962:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba962: mov cl, byte ptr [eax + 0x47]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6ba965: cmp cl, 0xff
        if (R.zf) { pc = 0x6ba97a; continue; } // 6ba968: je 0x6ba97a
        pc = 0x6ba96a; continue;
      case 0x6ba96a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ba96a: add cl, dl
        R.m.w8(((R.eax + 0x4b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ba96c: mov byte ptr [eax + 0x4b], cl
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6ba96f: mov eax, dword ptr [esi + 0x4792]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba975: mov dl, byte ptr [eax + 0x48]
        pc = 0x6ba98b; continue; // 6ba978: jmp 0x6ba98b
      case 0x6ba97a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba97a: mov cl, byte ptr [eax + 0x43]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ba97d: add cl, dl
        R.m.w8(((R.eax + 0x4b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ba97f: mov byte ptr [eax + 0x4b], cl
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6ba982: mov eax, dword ptr [esi + 0x4792]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba988: mov dl, byte ptr [eax + 0x44]
        pc = 0x6ba98b; continue;
      case 0x6ba98b:
        R.m.w8(((R.eax + 0x4c) | 0) >>> 0, R.add(R.m.u8(((R.eax + 0x4c) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8)); // 6ba98b: add byte ptr [eax + 0x4c], dl
        pc = 0x6ba98e; continue;
      case 0x6ba98e:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6ba98e: mov eax, dword ptr [esi + 0x4792]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xfffffffe, 32); // 6ba994: cmp dword ptr [eax], -2
        if (R.zf) { pc = 0x6ba9a5; continue; } // 6ba997: je 0x6ba9a5
        pc = 0x6ba999; continue;
      case 0x6ba999:
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6ba999: mov ecx, dword ptr [0xde1d08]
        R.push((R.eax >>> 0)); // 6ba99f: push eax
        R.call(0x896290, { n: 1, thisEcx: true, calleeClean: true }); // 6ba9a0: call 0x896290
        pc = 0x6ba9a5; continue;
      case 0x6ba9a5:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ba9a5: mov bl, byte ptr [esi + 0x8eb3]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6ba9ab: test bl, bl
        if (R.zf) { pc = 0x6baa1f; continue; } // 6ba9ad: je 0x6baa1f
        pc = 0x6ba9af; continue;
      case 0x6ba9af:
        R.ecx = (((R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ba9af: movsx ecx, word ptr [esi + 0x8ed0]
        R.eax = (0x88888889) | 0; // 6ba9b6: mov eax, 0x88888889
        R.push((R.ebp >>> 0)); // 6ba9bb: push ebp
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6ba9bc: imul ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ba9be: add edx, ecx
        R.push(0xffffffff); // 6ba9c0: push -1
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 6ba9c2: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 6ba9c5: mov eax, edx
        R.push(0xffffffff); // 6ba9c7: push -1
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6ba9c9: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ba9cc: add edx, eax
        R.push((R.ebp >>> 0)); // 6ba9ce: push ebp
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt(30); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6ba9cf: imul edx, edx, 0x1e
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6ba9d2: cmp bl, 1
        R.push(0xffffffff); // 6ba9d5: push -1
        R.m.w16(((R.esi + 0x8ed0) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6ba9d7: mov word ptr [esi + 0x8ed0], dx
        R.push((R.esi >>> 0)); // 6ba9de: push esi
        if (!R.zf) { pc = 0x6baa00; continue; } // 6ba9df: jne 0x6baa00
        pc = 0x6ba9e1; continue;
      case 0x6ba9e1:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6ba9e1: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0x2003); // 6ba9e7: push 0x2003
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6ba9ec: call 0x6d6f70
        R.edi = (R.pop()) | 0; // 6ba9f1: pop edi
        R.esi = (R.pop()) | 0; // 6ba9f2: pop esi
        R.ebp = (R.pop()) | 0; // 6ba9f3: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6ba9f4: mov al, 4
        R.ebx = (R.pop()) | 0; // 6ba9f6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 6ba9f7: add esp, 0x210
        return R.ret(1); // 6ba9fd: ret 4
      case 0x6baa00:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6baa00: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0x2002); // 6baa06: push 0x2002
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6baa0b: call 0x6d6f70
        pc = 0x6baa10; continue;
      case 0x6baa10:
        R.edi = (R.pop()) | 0; // 6baa10: pop edi
        R.esi = (R.pop()) | 0; // 6baa11: pop esi
        R.ebp = (R.pop()) | 0; // 6baa12: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6baa13: mov al, 4
        R.ebx = (R.pop()) | 0; // 6baa15: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 6baa16: add esp, 0x210
        return R.ret(1); // 6baa1c: ret 4
      case 0x6baa1f:
        R.push((R.esi >>> 0)); // 6baa1f: push esi
        R.call(0x6d1cc0, { n: 1, thisEcx: false, calleeClean: false }); // 6baa20: call 0x6d1cc0
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6baa25: mov eax, dword ptr [esi + 0x4792]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6baa2b: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6baa2e: mov cl, byte ptr [eax + 0x40]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6baa31: test cl, cl
        if (!R.zf) { pc = 0x6baa83; continue; } // 6baa33: jne 0x6baa83
        pc = 0x6baa35; continue;
      case 0x6baa35:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6baa35: mov ecx, dword ptr [eax + 0x1c]
        R.push((R.ebp >>> 0)); // 6baa38: push ebp
        R.push((R.ebp >>> 0)); // 6baa39: push ebp
        R.push(0x1); // 6baa3a: push 1
        R.push(0x1); // 6baa3c: push 1
        R.push((R.ecx >>> 0)); // 6baa3e: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6baa3f: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6baa44: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6baa47: test eax, eax
        if (R.zf) { pc = 0x6baa83; continue; } // 6baa49: je 0x6baa83
        pc = 0x6baa4b; continue;
      case 0x6baa4b:
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6baa4b: mov edx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6baa51: mov eax, dword ptr [edx + 0x1c]
        R.ecx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 6baa54: mov ecx, dword ptr [eax + 0xcf]
        R.push((R.ecx >>> 0)); // 6baa5a: push ecx
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6baa5b: mov ecx, dword ptr [0xb63c98]
        R.call(0x5fd480, { n: 1, thisEcx: false, calleeClean: true }); // 6baa61: call 0x5fd480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6baa66: test eax, eax
        if (!R.zf) { pc = 0x6baa83; continue; } // 6baa68: jne 0x6baa83
        pc = 0x6baa6a; continue;
      case 0x6baa6a:
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6baa6a: mov edx, dword ptr [esi + 0x4792]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6baa70: mov ecx, dword ptr [0xde1d08]
        R.push((R.ebp >>> 0)); // 6baa76: push ebp
        R.push((R.ebp >>> 0)); // 6baa77: push ebp
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6baa78: mov eax, dword ptr [edx + 0x1c]
        R.push(0x1); // 6baa7b: push 1
        R.push((R.eax >>> 0)); // 6baa7d: push eax
        R.call(0x896fe0, { n: 4, thisEcx: true, calleeClean: true }); // 6baa7e: call 0x896fe0
        pc = 0x6baa83; continue;
      case 0x6baa83:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6baa83: mov eax, dword ptr [esi + 0x4792]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6baa89: mov cl, byte ptr [eax + 0x41]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6baa8c: test cl, cl
        if (!R.zf) { pc = 0x6baade; continue; } // 6baa8e: jne 0x6baade
        pc = 0x6baa90; continue;
      case 0x6baa90:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6baa90: mov ecx, dword ptr [eax + 0x20]
        R.push((R.ebp >>> 0)); // 6baa93: push ebp
        R.push((R.ebp >>> 0)); // 6baa94: push ebp
        R.push(0x1); // 6baa95: push 1
        R.push(0x1); // 6baa97: push 1
        R.push((R.ecx >>> 0)); // 6baa99: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6baa9a: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6baa9f: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6baaa2: test eax, eax
        if (R.zf) { pc = 0x6baade; continue; } // 6baaa4: je 0x6baade
        pc = 0x6baaa6; continue;
      case 0x6baaa6:
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6baaa6: mov edx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6baaac: mov eax, dword ptr [edx + 0x20]
        R.ecx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 6baaaf: mov ecx, dword ptr [eax + 0xcf]
        R.push((R.ecx >>> 0)); // 6baab5: push ecx
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6baab6: mov ecx, dword ptr [0xb63c98]
        R.call(0x5fd480, { n: 1, thisEcx: false, calleeClean: true }); // 6baabc: call 0x5fd480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6baac1: test eax, eax
        if (!R.zf) { pc = 0x6baade; continue; } // 6baac3: jne 0x6baade
        pc = 0x6baac5; continue;
      case 0x6baac5:
        R.push((R.ebp >>> 0)); // 6baac5: push ebp
        R.push((R.ebp >>> 0)); // 6baac6: push ebp
        pc = 0x6baac7; continue;
      case 0x6baac7:
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6baac7: mov edx, dword ptr [esi + 0x4792]
        R.push(0x1); // 6baacd: push 1
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6baacf: mov eax, dword ptr [edx + 0x20]
        R.push((R.eax >>> 0)); // 6baad2: push eax
        pc = 0x6baad3; continue;
      case 0x6baad3:
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6baad3: mov ecx, dword ptr [0xde1d08]
        R.call(0x896fe0, { n: 4, thisEcx: true, calleeClean: true }); // 6baad9: call 0x896fe0
        pc = 0x6baade; continue;
      case 0x6baade:
        R.ecx = ((R.esi >>> 0)) | 0; // 6baade: mov ecx, esi
        R.call(0x6d4a20, { n: 132, thisEcx: true, calleeClean: false }); // 6baae0: call 0x6d4a20
        R.edi = (R.pop()) | 0; // 6baae5: pop edi
        R.esi = (R.pop()) | 0; // 6baae6: pop esi
        R.ebp = (R.pop()) | 0; // 6baae7: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6baae8: mov al, 2
        R.ebx = (R.pop()) | 0; // 6baaea: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 6baaeb: add esp, 0x210
        return R.ret(1); // 6baaf1: ret 4
      case 0x6baaf4:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 6baaf4: lea ecx, [esp + 0x20]
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 6baaf8: lea edx, [esp + 0x120]
        R.push((R.ecx >>> 0)); // 6baaff: push ecx
        R.push((R.edx >>> 0)); // 6bab00: push edx
        R.push((R.ebp >>> 0)); // 6bab01: push ebp
        R.push((R.ebp >>> 0)); // 6bab02: push ebp
        R.push(0xa15884); // 6bab03: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6bab08: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6bab0d: add esp, 0x14
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 6bab10: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 6bab14: lea ecx, [esp + 0x120]
        R.push(0x776); // 6bab1b: push 0x776
        R.push((R.eax >>> 0)); // 6bab20: push eax
        R.push((R.ecx >>> 0)); // 6bab21: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6bab22: call 0x90d130
        R.push((R.eax >>> 0)); // 6bab27: push eax
        R.push(0x9870e8); // 6bab28: push 0x9870e8
        R.push(0xae24d0); // 6bab2d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6bab32: call 0x944c9f
        R.push((R.ebp >>> 0)); // 6bab37: push ebp
        R.push(0xae24d0); // 6bab38: push 0xae24d0
        R.push(0x9870e0); // 6bab3d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6bab42: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6bab47: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 6bab4a: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6bab50: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6bab55: call 0x5a8f60
        R.push(0xffffffff); // 6bab5a: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6bab5c: call 0x945934
      default: throw new Error(`f_6b98c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
