// 0x922810 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 90bde0=2, 90cba0=2, 90d130=0, 922c40=2tc, 944c9f=0, 944cff=5t, 944e46=1, 945a09=1, 945b00=2, 946fd8=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_922810(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x922810;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x922810:
        R.esp = (R.sub((R.esp >>> 0), 0x5f0, 32)) | 0; // 922810: sub esp, 0x5f0
        R.push((R.ebx >>> 0)); // 922816: push ebx
        R.push((R.ebp >>> 0)); // 922817: push ebp
        R.push((R.esi >>> 0)); // 922818: push esi
        R.push((R.edi >>> 0)); // 922819: push edi
        R.push(0x9899fc); // 92281a: push 0x9899fc
        R.push(0xad4e18); // 92281f: push 0xad4e18
        R.edi = ((R.ecx >>> 0)) | 0; // 922824: mov edi, ecx
        R.push(0x9b5348); // 922826: push 0x9b5348
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 92282b: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 922830: add esp, 8
        R.push((R.eax >>> 0)); // 922833: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 922834: call 0x945b00
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 922839: xor esi, esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 92283b: add esp, 8
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 92283e: cmp eax, esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 922840: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x9228b0; continue; } // 922844: jne 0x9228b0
        pc = 0x922846; continue;
      case 0x922846:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 922846: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 92284a: lea ecx, [esp + 0x118]
        R.push((R.eax >>> 0)); // 922851: push eax
        R.push((R.ecx >>> 0)); // 922852: push ecx
        R.push((R.esi >>> 0)); // 922853: push esi
        R.push((R.esi >>> 0)); // 922854: push esi
        R.push(0xad4dec); // 922855: push 0xad4dec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92285a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92285f: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 922862: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 922866: lea eax, [esp + 0x118]
        R.push(0x68); // 92286d: push 0x68
        R.push((R.edx >>> 0)); // 92286f: push edx
        R.push((R.eax >>> 0)); // 922870: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 922871: call 0x90d130
        R.push((R.eax >>> 0)); // 922876: push eax
        R.push(0x9870e8); // 922877: push 0x9870e8
        R.push(0xae24d0); // 92287c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 922881: call 0x944c9f
        R.push((R.esi >>> 0)); // 922886: push esi
        R.push(0xae24d0); // 922887: push 0xae24d0
        R.push(0x9870e0); // 92288c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 922891: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 922896: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 922899: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 92289f: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 9228a4: call 0x5a8f60
        R.push(0xffffffff); // 9228a9: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 9228ab: call 0x945934
        pc = 0x9228b0; continue;
      case 0x9228b0:
        R.ecx = (((R.esp + 0x218) | 0)) | 0; // 9228b0: lea ecx, [esp + 0x218]
        R.push((R.ecx >>> 0)); // 9228b7: push ecx
        R.push((R.eax >>> 0)); // 9228b8: push eax
        R.call(0x90cba0, { n: 2, thisEcx: false, calleeClean: false }); // 9228b9: call 0x90cba0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 9228be: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9228c1: test eax, eax
        if (!R.zf) { pc = 0x92292f; continue; } // 9228c3: jne 0x92292f
        pc = 0x9228c5; continue;
      case 0x9228c5:
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 9228c5: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 9228cc: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 9228d0: push edx
        R.push((R.eax >>> 0)); // 9228d1: push eax
        R.push((R.esi >>> 0)); // 9228d2: push esi
        R.push((R.esi >>> 0)); // 9228d3: push esi
        R.push(0xad4dec); // 9228d4: push 0xad4dec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 9228d9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9228de: add esp, 0x14
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 9228e1: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 9228e8: lea edx, [esp + 0x18]
        R.push(0x6f); // 9228ec: push 0x6f
        R.push((R.ecx >>> 0)); // 9228ee: push ecx
        R.push((R.edx >>> 0)); // 9228ef: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 9228f0: call 0x90d130
        R.push((R.eax >>> 0)); // 9228f5: push eax
        R.push(0x9870e8); // 9228f6: push 0x9870e8
        R.push(0xae24d0); // 9228fb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 922900: call 0x944c9f
        R.push((R.esi >>> 0)); // 922905: push esi
        R.push(0xae24d0); // 922906: push 0xae24d0
        R.push(0x9870e0); // 92290b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 922910: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 922915: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 922918: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 92291e: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 922923: call 0x5a8f60
        R.push(0xffffffff); // 922928: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 92292a: call 0x945934
        pc = 0x92292f; continue;
      case 0x92292f:
        R.ebp = (((R.edi + 0x8) | 0)) | 0; // 92292f: lea ebp, [edi + 8]
        R.eax = (((R.esp + 0x218) | 0)) | 0; // 922932: lea eax, [esp + 0x218]
        R.push((R.ebp >>> 0)); // 922939: push ebp
        R.push(0x98c11c); // 92293a: push 0x98c11c
        R.push((R.eax >>> 0)); // 92293f: push eax
        R.call(0x946fd8, { n: 3, thisEcx: false, calleeClean: false }); // 922940: call 0x946fd8
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 922945: add esp, 0xc
        R.sub((R.eax >>> 0), 0x1, 32); // 922948: cmp eax, 1
        if (R.zf) { pc = 0x9229b7; continue; } // 92294b: je 0x9229b7
        pc = 0x92294d; continue;
      case 0x92294d:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 92294d: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 922954: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 922958: push ecx
        R.push((R.edx >>> 0)); // 922959: push edx
        R.push((R.esi >>> 0)); // 92295a: push esi
        R.push((R.esi >>> 0)); // 92295b: push esi
        R.push(0xad4dec); // 92295c: push 0xad4dec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 922961: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 922966: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 922969: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 922970: lea ecx, [esp + 0x18]
        R.push(0x75); // 922974: push 0x75
        R.push((R.eax >>> 0)); // 922976: push eax
        R.push((R.ecx >>> 0)); // 922977: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 922978: call 0x90d130
        R.push((R.eax >>> 0)); // 92297d: push eax
        R.push(0x9870e8); // 92297e: push 0x9870e8
        R.push(0xae24d0); // 922983: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 922988: call 0x944c9f
        R.push((R.esi >>> 0)); // 92298d: push esi
        R.push(0xae24d0); // 92298e: push 0xae24d0
        R.push(0x9870e0); // 922993: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 922998: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92299d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 9229a0: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 9229a6: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 9229ab: call 0x5a8f60
        R.push(0xffffffff); // 9229b0: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 9229b2: call 0x945934
        pc = 0x9229b7; continue;
      case 0x9229b7:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 9229b7: mov eax, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 9229ba: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 9229bd: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 9229c0: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 9229c3: shl eax, 1
        R.push((R.eax >>> 0)); // 9229c5: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 9229c6: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9229cb: add esp, 4
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 9229ce: cmp eax, esi
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 9229d0: mov dword ptr [edi], eax
        if (!R.zf) { pc = 0x922a3e; continue; } // 9229d2: jne 0x922a3e
        pc = 0x9229d4; continue;
      case 0x9229d4:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 9229d4: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 9229db: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 9229df: push ecx
        R.push((R.edx >>> 0)); // 9229e0: push edx
        R.push((R.esi >>> 0)); // 9229e1: push esi
        R.push((R.esi >>> 0)); // 9229e2: push esi
        R.push(0xad4dec); // 9229e3: push 0xad4dec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 9229e8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9229ed: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 9229f0: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 9229f7: lea ecx, [esp + 0x18]
        R.push(0x7e); // 9229fb: push 0x7e
        R.push((R.eax >>> 0)); // 9229fd: push eax
        R.push((R.ecx >>> 0)); // 9229fe: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 9229ff: call 0x90d130
        R.push((R.eax >>> 0)); // 922a04: push eax
        R.push(0x9870e8); // 922a05: push 0x9870e8
        R.push(0xae24d0); // 922a0a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 922a0f: call 0x944c9f
        R.push((R.esi >>> 0)); // 922a14: push esi
        R.push(0xae24d0); // 922a15: push 0xae24d0
        R.push(0x9870e0); // 922a1a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 922a1f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 922a24: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 922a27: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 922a2d: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 922a32: call 0x5a8f60
        R.push(0xffffffff); // 922a37: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 922a39: call 0x945934
        pc = 0x922a3e; continue;
      case 0x922a3e:
        R.edx = (R.m.u32(((0xae2354) | 0) >>> 0)) | 0; // 922a3e: mov edx, dword ptr [0xae2354]
        R.eax = (((R.edx * 4) | 0)) | 0; // 922a44: lea eax, [edx*4]
        R.push((R.eax >>> 0)); // 922a4b: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 922a4c: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 922a51: add esp, 4
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 922a54: cmp eax, esi
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 922a56: mov dword ptr [edi + 4], eax
        if (!R.zf) { pc = 0x922ac8; continue; } // 922a59: jne 0x922ac8
        pc = 0x922a5b; continue;
      case 0x922a5b:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 922a5b: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 922a62: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 922a66: push ecx
        R.push((R.edx >>> 0)); // 922a67: push edx
        R.push((R.esi >>> 0)); // 922a68: push esi
        R.push((R.esi >>> 0)); // 922a69: push esi
        R.push(0xad4dec); // 922a6a: push 0xad4dec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 922a6f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 922a74: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 922a77: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 922a7e: lea ecx, [esp + 0x18]
        R.push(0x86); // 922a82: push 0x86
        R.push((R.eax >>> 0)); // 922a87: push eax
        R.push((R.ecx >>> 0)); // 922a88: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 922a89: call 0x90d130
        R.push((R.eax >>> 0)); // 922a8e: push eax
        R.push(0x9870e8); // 922a8f: push 0x9870e8
        R.push(0xae24d0); // 922a94: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 922a99: call 0x944c9f
        R.push((R.esi >>> 0)); // 922a9e: push esi
        R.push(0xae24d0); // 922a9f: push 0xae24d0
        R.push(0x9870e0); // 922aa4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 922aa9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 922aae: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 922ab1: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 922ab7: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 922abc: call 0x5a8f60
        R.push(0xffffffff); // 922ac1: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 922ac3: call 0x945934
        pc = 0x922ac8; continue;
      case 0x922ac8:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 922ac8: mov eax, dword ptr [ebp]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 922acb: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 922acd: cmp eax, esi
        if (R.cLE) { pc = 0x922af9; continue; } // 922acf: jle 0x922af9
        pc = 0x922ad1; continue;
      case 0x922ad1:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 922ad1: mov ecx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 922ad3: mov eax, dword ptr [esp + 0x14]
        R.edx = ((R.esi >>> 0)) | 0; // 922ad7: mov edx, esi
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 922ad9: add edx, ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 922adb: mov ecx, edi
        R.push((R.edx >>> 0)); // 922add: push edx
        R.push((R.eax >>> 0)); // 922ade: push eax
        R.call(0x922c40, { n: 2, thisEcx: true, calleeClean: true }); // 922adf: call 0x922c40
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 922ae4: test al, al
        if (R.zf) { pc = 0x922bc0; continue; } // 922ae6: je 0x922bc0
        pc = 0x922aec; continue;
      case 0x922aec:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 922aec: mov eax, dword ptr [ebp]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 922aef: inc ebx
        R.esi = (R.add((R.esi >>> 0), 0x6e, 32)) | 0; // 922af0: add esi, 0x6e
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 922af3: cmp ebx, eax
        if (R.cL) { pc = 0x922ad1; continue; } // 922af5: jl 0x922ad1
        pc = 0x922af7; continue;
      case 0x922af7:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 922af7: xor esi, esi
        pc = 0x922af9; continue;
      case 0x922af9:
        R.eax = (R.m.u32(((0xae2354) | 0) >>> 0)) | 0; // 922af9: mov eax, dword ptr [0xae2354]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 922afe: test eax, eax
        if (R.cLE) { pc = 0x922ba8; continue; } // 922b00: jle 0x922ba8
        pc = 0x922b06; continue;
      case 0x922b06:
        R.push(0x64); // 922b06: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 922b08: call 0x90cfc0
        R.push(0x64); // 922b0d: push 0x64
        R.ebx = ((R.eax >>> 0)) | 0; // 922b0f: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 922b11: call 0x90cfc0
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 922b16: add ebx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 922b18: mov dword ptr [esp + 0x18], ebx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 922b1c: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.5; // 922b20: fmul qword ptr [0x968968]
        R.ftol(); // 922b26: call 0x945640
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 922b2b: mov edx, dword ptr [edi + 4]
        R.push(0x64); // 922b2e: push 0x64
        R.m.w8(((R.edx + R.esi * 4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 922b30: mov byte ptr [edx + esi*4], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 922b33: call 0x90cfc0
        R.push(0x64); // 922b38: push 0x64
        R.ebx = ((R.eax >>> 0)) | 0; // 922b3a: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 922b3c: call 0x90cfc0
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 922b41: add ebx, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 922b43: mov dword ptr [esp + 0x20], ebx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 922b47: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.5; // 922b4b: fmul qword ptr [0x968968]
        R.ftol(); // 922b51: call 0x945640
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 922b56: mov ecx, dword ptr [edi + 4]
        R.push(0x64); // 922b59: push 0x64
        R.m.w8(((R.ecx + R.esi * 4 + 0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 922b5b: mov byte ptr [ecx + esi*4 + 1], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 922b5f: call 0x90cfc0
        R.push(0x64); // 922b64: push 0x64
        R.ebx = ((R.eax >>> 0)) | 0; // 922b66: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 922b68: call 0x90cfc0
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 922b6d: add ebx, eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 922b6f: mov dword ptr [esp + 0x28], ebx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 922b73: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.5; // 922b77: fmul qword ptr [0x968968]
        R.ftol(); // 922b7d: call 0x945640
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 922b82: mov edx, dword ptr [edi + 4]
        R.push(0x3); // 922b85: push 3
        R.m.w8(((R.edx + R.esi * 4 + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 922b87: mov byte ptr [edx + esi*4 + 2], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 922b8b: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 922b90: mov ecx, dword ptr [edi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 922b93: add esp, 0x1c
        R.m.w8(((R.ecx + R.esi * 4 + 0x3) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 922b96: mov byte ptr [ecx + esi*4 + 3], al
        R.eax = (R.m.u32(((0xae2354) | 0) >>> 0)) | 0; // 922b9a: mov eax, dword ptr [0xae2354]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 922b9f: inc esi
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 922ba0: cmp esi, eax
        if (R.cL) { pc = 0x922b06; continue; } // 922ba2: jl 0x922b06
        pc = 0x922ba8; continue;
      case 0x922ba8:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 922ba8: mov edx, dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 922bac: push edx
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 922bad: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 922bb2: add esp, 4
        R.edi = (R.pop()) | 0; // 922bb5: pop edi
        R.esi = (R.pop()) | 0; // 922bb6: pop esi
        R.ebp = (R.pop()) | 0; // 922bb7: pop ebp
        R.ebx = (R.pop()) | 0; // 922bb8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x5f0, 32)) | 0; // 922bb9: add esp, 0x5f0
        return R.ret(0); // 922bbf: ret 
      case 0x922bc0:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 922bc0: test ebx, ebx
        if (!R.zf) { pc = 0x922af7; continue; } // 922bc2: jne 0x922af7
        pc = 0x922bc8; continue;
      case 0x922bc8:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 922bc8: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 922bcf: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 922bd3: push ecx
        R.push((R.edx >>> 0)); // 922bd4: push edx
        R.push((R.ebx >>> 0)); // 922bd5: push ebx
        R.push((R.ebx >>> 0)); // 922bd6: push ebx
        R.push(0xad4dec); // 922bd7: push 0xad4dec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 922bdc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 922be1: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 922be4: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 922beb: lea ecx, [esp + 0x18]
        R.push(0x92); // 922bef: push 0x92
        R.push((R.eax >>> 0)); // 922bf4: push eax
        R.push((R.ecx >>> 0)); // 922bf5: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 922bf6: call 0x90d130
        R.push((R.eax >>> 0)); // 922bfb: push eax
        R.push(0x9870e8); // 922bfc: push 0x9870e8
        R.push(0xae24d0); // 922c01: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 922c06: call 0x944c9f
        R.push((R.ebx >>> 0)); // 922c0b: push ebx
        R.push(0xae24d0); // 922c0c: push 0xae24d0
        R.push(0x9870e0); // 922c11: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 922c16: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 922c1b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 922c1e: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 922c24: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 922c29: call 0x5a8f60
        R.push(0xffffffff); // 922c2e: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 922c30: call 0x945934
      default: throw new Error(`f_922810: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
