// 0x5757a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=0, 521eb0=16, 549f70=4tc, 5e8290=9, 68a160=0, 68a1c0=16, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5757a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5757a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5757a0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5757a0: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 5757a4: sub esp, 0x208
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 5757aa: cmp al, 0xff
        R.push((R.ebx >>> 0)); // 5757ac: push ebx
        R.push((R.esi >>> 0)); // 5757ad: push esi
        R.push((R.edi >>> 0)); // 5757ae: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5757af: mov edi, ecx
        if (!R.zf) { pc = 0x57644b; continue; } // 5757b1: jne 0x57644b
        pc = 0x5757b7; continue;
      case 0x5757b7:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 5757b7: mov eax, dword ptr [esp + 0x224]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5757be: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5757c0: cmp eax, ebx
        if (R.zf) { pc = 0x5757ca; continue; } // 5757c2: je 0x5757ca
        pc = 0x5757c4; continue;
      case 0x5757c4:
        R.m.w32(((R.eax) | 0) >>> 0, 0x1); // 5757c4: mov dword ptr [eax], 1
        pc = 0x5757ca; continue;
      case 0x5757ca:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 5757ca: mov eax, dword ptr [esp + 0x21c]
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 5757d1: mov ecx, dword ptr [esp + 0x220]
        R.push(0xbae); // 5757d8: push 0xbae
        R.m.w16(((R.eax) | 0) >>> 0, 0x2e); // 5757dd: mov word ptr [eax], 0x2e
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5757e2: mov word ptr [ecx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5757e5: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 5757ea: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5757ec: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5757ef: cmp esi, ebx
        if (!R.zf) { pc = 0x575825; continue; } // 5757f1: jne 0x575825
        pc = 0x5757f3; continue;
      case 0x5757f3:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 5757f3: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 5757f7: lea eax, [esp + 0x114]
        R.push((R.edx >>> 0)); // 5757fe: push edx
        R.push((R.eax >>> 0)); // 5757ff: push eax
        R.push((R.ebx >>> 0)); // 575800: push ebx
        R.push((R.ebx >>> 0)); // 575801: push ebx
        R.push(0x9c43e8); // 575802: push 0x9c43e8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 575807: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57580c: add esp, 0x14
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 57580f: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 575813: lea edx, [esp + 0x114]
        R.push(0xae); // 57581a: push 0xae
        R.push((R.ecx >>> 0)); // 57581f: push ecx
        pc = 0x5764ba; continue; // 575820: jmp 0x5764ba
      case 0x575825:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575825: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 575829: push ebx
        R.push((R.eax >>> 0)); // 57582a: push eax
        R.push(0x1); // 57582b: push 1
        R.push(0x5); // 57582d: push 5
        R.push((R.ebx >>> 0)); // 57582f: push ebx
        R.push(0x7); // 575830: push 7
        R.push(0xc); // 575832: push 0xc
        R.push((R.ebx >>> 0)); // 575834: push ebx
        R.push((R.esi >>> 0)); // 575835: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575836: call 0x68a160
        R.push((R.ebx >>> 0)); // 57583b: push ebx
        R.push(0xffffffff); // 57583c: push -1
        R.push(0xffffffff); // 57583e: push -1
        R.push(0xffffffff); // 575840: push -1
        R.push((R.ebx >>> 0)); // 575842: push ebx
        R.push((R.ebx >>> 0)); // 575843: push ebx
        R.push((R.esi >>> 0)); // 575844: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575845: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57584a: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57584e: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575851: push ebx
        R.push((R.ecx >>> 0)); // 575852: push ecx
        R.push(0x1); // 575853: push 1
        R.push(0x5); // 575855: push 5
        R.push((R.ebx >>> 0)); // 575857: push ebx
        R.push(0x7); // 575858: push 7
        R.push(0x13); // 57585a: push 0x13
        R.push(0x1); // 57585c: push 1
        R.push((R.esi >>> 0)); // 57585e: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57585f: call 0x68a160
        R.push((R.ebx >>> 0)); // 575864: push ebx
        R.push(0xffffffff); // 575865: push -1
        R.push(0xffffffff); // 575867: push -1
        R.push(0xffffffff); // 575869: push -1
        R.push((R.ebx >>> 0)); // 57586b: push ebx
        R.push(0x1); // 57586c: push 1
        R.push((R.esi >>> 0)); // 57586e: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57586f: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575874: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575878: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57587b: push ebx
        R.push((R.edx >>> 0)); // 57587c: push edx
        R.push(0x1); // 57587d: push 1
        R.push(0x5); // 57587f: push 5
        R.push((R.ebx >>> 0)); // 575881: push ebx
        R.push(0x7); // 575882: push 7
        R.push(0x1a); // 575884: push 0x1a
        R.push(0x2); // 575886: push 2
        R.push((R.esi >>> 0)); // 575888: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575889: call 0x68a160
        R.push((R.ebx >>> 0)); // 57588e: push ebx
        R.push(0xffffffff); // 57588f: push -1
        R.push(0xffffffff); // 575891: push -1
        R.push(0xffffffff); // 575893: push -1
        R.push((R.ebx >>> 0)); // 575895: push ebx
        R.push(0x2); // 575896: push 2
        R.push((R.esi >>> 0)); // 575898: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575899: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57589e: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5758a2: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5758a5: push ebx
        R.push((R.eax >>> 0)); // 5758a6: push eax
        R.push(0x2); // 5758a7: push 2
        R.push((R.ebx >>> 0)); // 5758a9: push ebx
        R.push((R.ebx >>> 0)); // 5758aa: push ebx
        R.push(0x7); // 5758ab: push 7
        R.push(0x1c); // 5758ad: push 0x1c
        R.push(0x3); // 5758af: push 3
        R.push((R.esi >>> 0)); // 5758b1: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5758b2: call 0x68a160
        R.push((R.ebx >>> 0)); // 5758b7: push ebx
        R.push(0xffffffff); // 5758b8: push -1
        R.push(0xffffffff); // 5758ba: push -1
        R.push(0xffffffff); // 5758bc: push -1
        R.push((R.ebx >>> 0)); // 5758be: push ebx
        R.push(0x3); // 5758bf: push 3
        R.push((R.esi >>> 0)); // 5758c1: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5758c2: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5758c7: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5758ca: push ebx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5758cb: mov cx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 5758cf: push ecx
        R.push(0x1); // 5758d0: push 1
        R.push(0x5); // 5758d2: push 5
        R.push((R.ebx >>> 0)); // 5758d4: push ebx
        R.push(0x8); // 5758d5: push 8
        R.push(0x2); // 5758d7: push 2
        R.push(0x4); // 5758d9: push 4
        R.push((R.esi >>> 0)); // 5758db: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5758dc: call 0x68a160
        R.push((R.ebx >>> 0)); // 5758e1: push ebx
        R.push(0xffffffff); // 5758e2: push -1
        R.push(0xffffffff); // 5758e4: push -1
        R.push(0xffffffff); // 5758e6: push -1
        R.push((R.ebx >>> 0)); // 5758e8: push ebx
        R.push(0x4); // 5758e9: push 4
        R.push((R.esi >>> 0)); // 5758eb: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5758ec: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5758f1: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5758f5: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5758f8: push ebx
        R.push((R.edx >>> 0)); // 5758f9: push edx
        R.push(0x1); // 5758fa: push 1
        R.push(0x5); // 5758fc: push 5
        R.push((R.ebx >>> 0)); // 5758fe: push ebx
        R.push(0x8); // 5758ff: push 8
        R.push(0x9); // 575901: push 9
        R.push(0x5); // 575903: push 5
        R.push((R.esi >>> 0)); // 575905: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575906: call 0x68a160
        R.push((R.ebx >>> 0)); // 57590b: push ebx
        R.push(0xffffffff); // 57590c: push -1
        R.push(0xffffffff); // 57590e: push -1
        R.push(0xffffffff); // 575910: push -1
        R.push((R.ebx >>> 0)); // 575912: push ebx
        R.push(0x5); // 575913: push 5
        R.push((R.esi >>> 0)); // 575915: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575916: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57591b: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57591f: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575922: push ebx
        R.push((R.eax >>> 0)); // 575923: push eax
        R.push(0x2); // 575924: push 2
        R.push(0x2); // 575926: push 2
        R.push((R.ebx >>> 0)); // 575928: push ebx
        R.push(0x8); // 575929: push 8
        R.push(0xd); // 57592b: push 0xd
        R.push(0x6); // 57592d: push 6
        R.push((R.esi >>> 0)); // 57592f: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575930: call 0x68a160
        R.push((R.ebx >>> 0)); // 575935: push ebx
        R.push(0xffffffff); // 575936: push -1
        R.push(0xffffffff); // 575938: push -1
        R.push(0xffffffff); // 57593a: push -1
        R.push((R.ebx >>> 0)); // 57593c: push ebx
        R.push(0x6); // 57593d: push 6
        R.push((R.esi >>> 0)); // 57593f: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575940: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575945: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575949: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57594c: push ebx
        R.push((R.ecx >>> 0)); // 57594d: push ecx
        R.push(0x1); // 57594e: push 1
        R.push(0x5); // 575950: push 5
        R.push((R.ebx >>> 0)); // 575952: push ebx
        R.push(0x8); // 575953: push 8
        R.push(0x10); // 575955: push 0x10
        R.push(0x7); // 575957: push 7
        R.push((R.esi >>> 0)); // 575959: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57595a: call 0x68a160
        R.push((R.ebx >>> 0)); // 57595f: push ebx
        R.push(0xffffffff); // 575960: push -1
        R.push(0xffffffff); // 575962: push -1
        R.push(0xffffffff); // 575964: push -1
        R.push((R.ebx >>> 0)); // 575966: push ebx
        R.push(0x7); // 575967: push 7
        R.push((R.esi >>> 0)); // 575969: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57596a: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57596f: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575973: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575976: push ebx
        R.push((R.edx >>> 0)); // 575977: push edx
        R.push(0x1); // 575978: push 1
        R.push(0x5); // 57597a: push 5
        R.push((R.ebx >>> 0)); // 57597c: push ebx
        R.push(0x8); // 57597d: push 8
        R.push(0x17); // 57597f: push 0x17
        R.push(0x8); // 575981: push 8
        R.push((R.esi >>> 0)); // 575983: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575984: call 0x68a160
        R.push((R.ebx >>> 0)); // 575989: push ebx
        R.push(0xffffffff); // 57598a: push -1
        R.push(0xffffffff); // 57598c: push -1
        R.push(0xffffffff); // 57598e: push -1
        R.push((R.ebx >>> 0)); // 575990: push ebx
        R.push(0x8); // 575991: push 8
        R.push((R.esi >>> 0)); // 575993: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575994: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575999: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57599d: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5759a0: push ebx
        R.push((R.eax >>> 0)); // 5759a1: push eax
        R.push(0x1); // 5759a2: push 1
        R.push(0x5); // 5759a4: push 5
        R.push((R.ebx >>> 0)); // 5759a6: push ebx
        R.push(0x8); // 5759a7: push 8
        R.push(0x1e); // 5759a9: push 0x1e
        R.push(0x9); // 5759ab: push 9
        R.push((R.esi >>> 0)); // 5759ad: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5759ae: call 0x68a160
        R.push((R.ebx >>> 0)); // 5759b3: push ebx
        R.push(0xffffffff); // 5759b4: push -1
        R.push(0xffffffff); // 5759b6: push -1
        R.push(0xffffffff); // 5759b8: push -1
        R.push((R.ebx >>> 0)); // 5759ba: push ebx
        R.push(0x9); // 5759bb: push 9
        R.push((R.esi >>> 0)); // 5759bd: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5759be: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5759c3: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5759c7: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5759ca: push ebx
        R.push((R.ecx >>> 0)); // 5759cb: push ecx
        R.push(0x1); // 5759cc: push 1
        R.push(0x5); // 5759ce: push 5
        R.push((R.ebx >>> 0)); // 5759d0: push ebx
        R.push(0x9); // 5759d1: push 9
        R.push(0x7); // 5759d3: push 7
        R.push(0xa); // 5759d5: push 0xa
        R.push((R.esi >>> 0)); // 5759d7: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5759d8: call 0x68a160
        R.push((R.ebx >>> 0)); // 5759dd: push ebx
        R.push(0xffffffff); // 5759de: push -1
        R.push(0xffffffff); // 5759e0: push -1
        R.push(0xffffffff); // 5759e2: push -1
        R.push((R.ebx >>> 0)); // 5759e4: push ebx
        R.push(0xa); // 5759e5: push 0xa
        R.push((R.esi >>> 0)); // 5759e7: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5759e8: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5759ed: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5759f1: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5759f4: push ebx
        R.push((R.edx >>> 0)); // 5759f5: push edx
        R.push(0x1); // 5759f6: push 1
        R.push(0x5); // 5759f8: push 5
        R.push((R.ebx >>> 0)); // 5759fa: push ebx
        R.push(0x9); // 5759fb: push 9
        R.push(0xe); // 5759fd: push 0xe
        R.push(0xb); // 5759ff: push 0xb
        R.push((R.esi >>> 0)); // 575a01: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575a02: call 0x68a160
        R.push((R.ebx >>> 0)); // 575a07: push ebx
        R.push(0xffffffff); // 575a08: push -1
        R.push(0xffffffff); // 575a0a: push -1
        R.push(0xffffffff); // 575a0c: push -1
        R.push((R.ebx >>> 0)); // 575a0e: push ebx
        R.push(0xb); // 575a0f: push 0xb
        R.push((R.esi >>> 0)); // 575a11: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575a12: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575a17: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575a1b: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575a1e: push ebx
        R.push((R.eax >>> 0)); // 575a1f: push eax
        R.push(0x2); // 575a20: push 2
        R.push(0x1); // 575a22: push 1
        R.push((R.ebx >>> 0)); // 575a24: push ebx
        R.push(0x9); // 575a25: push 9
        R.push(0x11); // 575a27: push 0x11
        R.push(0xc); // 575a29: push 0xc
        R.push((R.esi >>> 0)); // 575a2b: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575a2c: call 0x68a160
        R.push((R.ebx >>> 0)); // 575a31: push ebx
        R.push(0xffffffff); // 575a32: push -1
        R.push(0xffffffff); // 575a34: push -1
        R.push(0xffffffff); // 575a36: push -1
        R.push((R.ebx >>> 0)); // 575a38: push ebx
        R.push(0xc); // 575a39: push 0xc
        R.push((R.esi >>> 0)); // 575a3b: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575a3c: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575a41: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575a45: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575a48: push ebx
        R.push((R.ecx >>> 0)); // 575a49: push ecx
        R.push(0x1); // 575a4a: push 1
        R.push(0x5); // 575a4c: push 5
        R.push((R.ebx >>> 0)); // 575a4e: push ebx
        R.push(0x9); // 575a4f: push 9
        R.push(0x15); // 575a51: push 0x15
        R.push(0xd); // 575a53: push 0xd
        R.push((R.esi >>> 0)); // 575a55: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575a56: call 0x68a160
        R.push((R.ebx >>> 0)); // 575a5b: push ebx
        R.push(0xffffffff); // 575a5c: push -1
        R.push(0xffffffff); // 575a5e: push -1
        R.push(0xffffffff); // 575a60: push -1
        R.push((R.ebx >>> 0)); // 575a62: push ebx
        R.push(0xd); // 575a63: push 0xd
        R.push((R.esi >>> 0)); // 575a65: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575a66: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575a6b: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575a6f: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575a72: push ebx
        R.push((R.edx >>> 0)); // 575a73: push edx
        R.push(0x2); // 575a74: push 2
        R.push(0x1); // 575a76: push 1
        R.push((R.ebx >>> 0)); // 575a78: push ebx
        R.push(0x9); // 575a79: push 9
        R.push(0x18); // 575a7b: push 0x18
        R.push(0xe); // 575a7d: push 0xe
        R.push((R.esi >>> 0)); // 575a7f: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575a80: call 0x68a160
        R.push((R.ebx >>> 0)); // 575a85: push ebx
        R.push(0xffffffff); // 575a86: push -1
        R.push(0xffffffff); // 575a88: push -1
        R.push(0xffffffff); // 575a8a: push -1
        R.push((R.ebx >>> 0)); // 575a8c: push ebx
        R.push(0xe); // 575a8d: push 0xe
        R.push((R.esi >>> 0)); // 575a8f: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575a90: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575a95: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575a99: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575a9c: push ebx
        R.push((R.eax >>> 0)); // 575a9d: push eax
        R.push(0x1); // 575a9e: push 1
        R.push(0x5); // 575aa0: push 5
        R.push((R.ebx >>> 0)); // 575aa2: push ebx
        R.push(0x9); // 575aa3: push 9
        R.push(0x1c); // 575aa5: push 0x1c
        R.push(0xf); // 575aa7: push 0xf
        R.push((R.esi >>> 0)); // 575aa9: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575aaa: call 0x68a160
        R.push((R.ebx >>> 0)); // 575aaf: push ebx
        R.push(0xffffffff); // 575ab0: push -1
        R.push(0xffffffff); // 575ab2: push -1
        R.push(0xffffffff); // 575ab4: push -1
        R.push((R.ebx >>> 0)); // 575ab6: push ebx
        R.push(0xf); // 575ab7: push 0xf
        R.push((R.esi >>> 0)); // 575ab9: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575aba: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575abf: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575ac3: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575ac6: push ebx
        R.push((R.ecx >>> 0)); // 575ac7: push ecx
        R.push(0x1); // 575ac8: push 1
        R.push(0x5); // 575aca: push 5
        R.push((R.ebx >>> 0)); // 575acc: push ebx
        R.push(0xa); // 575acd: push 0xa
        R.push(0x4); // 575acf: push 4
        R.push(0x10); // 575ad1: push 0x10
        R.push((R.esi >>> 0)); // 575ad3: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575ad4: call 0x68a160
        R.push((R.ebx >>> 0)); // 575ad9: push ebx
        R.push(0xffffffff); // 575ada: push -1
        R.push(0xffffffff); // 575adc: push -1
        R.push(0xffffffff); // 575ade: push -1
        R.push((R.ebx >>> 0)); // 575ae0: push ebx
        R.push(0x10); // 575ae1: push 0x10
        R.push((R.esi >>> 0)); // 575ae3: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575ae4: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575ae9: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575aed: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575af0: push ebx
        R.push((R.edx >>> 0)); // 575af1: push edx
        R.push(0x1); // 575af2: push 1
        R.push(0x5); // 575af4: push 5
        R.push((R.ebx >>> 0)); // 575af6: push ebx
        R.push(0xa); // 575af7: push 0xa
        R.push(0xb); // 575af9: push 0xb
        R.push(0x11); // 575afb: push 0x11
        R.push((R.esi >>> 0)); // 575afd: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575afe: call 0x68a160
        R.push((R.ebx >>> 0)); // 575b03: push ebx
        R.push(0xffffffff); // 575b04: push -1
        R.push(0xffffffff); // 575b06: push -1
        R.push(0xffffffff); // 575b08: push -1
        R.push((R.ebx >>> 0)); // 575b0a: push ebx
        R.push(0x11); // 575b0b: push 0x11
        R.push((R.esi >>> 0)); // 575b0d: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575b0e: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575b13: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575b17: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575b1a: push ebx
        R.push((R.eax >>> 0)); // 575b1b: push eax
        R.push(0x1); // 575b1c: push 1
        R.push(0x5); // 575b1e: push 5
        R.push((R.ebx >>> 0)); // 575b20: push ebx
        R.push(0xa); // 575b21: push 0xa
        R.push(0x12); // 575b23: push 0x12
        R.push(0x12); // 575b25: push 0x12
        R.push((R.esi >>> 0)); // 575b27: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575b28: call 0x68a160
        R.push((R.ebx >>> 0)); // 575b2d: push ebx
        R.push(0xffffffff); // 575b2e: push -1
        R.push(0xffffffff); // 575b30: push -1
        R.push(0xffffffff); // 575b32: push -1
        R.push((R.ebx >>> 0)); // 575b34: push ebx
        R.push(0x12); // 575b35: push 0x12
        R.push((R.esi >>> 0)); // 575b37: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575b38: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575b3d: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575b41: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575b44: push ebx
        R.push((R.ecx >>> 0)); // 575b45: push ecx
        R.push(0x1); // 575b46: push 1
        R.push(0x5); // 575b48: push 5
        R.push((R.ebx >>> 0)); // 575b4a: push ebx
        R.push(0xa); // 575b4b: push 0xa
        R.push(0x19); // 575b4d: push 0x19
        R.push(0x13); // 575b4f: push 0x13
        R.push((R.esi >>> 0)); // 575b51: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575b52: call 0x68a160
        R.push((R.ebx >>> 0)); // 575b57: push ebx
        R.push(0xffffffff); // 575b58: push -1
        R.push(0xffffffff); // 575b5a: push -1
        R.push(0xffffffff); // 575b5c: push -1
        R.push((R.ebx >>> 0)); // 575b5e: push ebx
        R.push(0x13); // 575b5f: push 0x13
        R.push((R.esi >>> 0)); // 575b61: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575b62: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575b67: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575b6b: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575b6e: push ebx
        R.push((R.edx >>> 0)); // 575b6f: push edx
        R.push(0x1); // 575b70: push 1
        R.push(0x5); // 575b72: push 5
        R.push((R.ebx >>> 0)); // 575b74: push ebx
        R.push(0xb); // 575b75: push 0xb
        R.push(0x2); // 575b77: push 2
        R.push(0x14); // 575b79: push 0x14
        R.push((R.esi >>> 0)); // 575b7b: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575b7c: call 0x68a160
        R.push((R.ebx >>> 0)); // 575b81: push ebx
        R.push(0xffffffff); // 575b82: push -1
        R.push(0xffffffff); // 575b84: push -1
        R.push(0xffffffff); // 575b86: push -1
        R.push((R.ebx >>> 0)); // 575b88: push ebx
        R.push(0x14); // 575b89: push 0x14
        R.push((R.esi >>> 0)); // 575b8b: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575b8c: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575b91: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575b95: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575b98: push ebx
        R.push((R.eax >>> 0)); // 575b99: push eax
        R.push(0x1); // 575b9a: push 1
        R.push(0x5); // 575b9c: push 5
        R.push((R.ebx >>> 0)); // 575b9e: push ebx
        R.push(0xb); // 575b9f: push 0xb
        R.push(0x9); // 575ba1: push 9
        R.push(0x15); // 575ba3: push 0x15
        R.push((R.esi >>> 0)); // 575ba5: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575ba6: call 0x68a160
        R.push((R.ebx >>> 0)); // 575bab: push ebx
        R.push(0xffffffff); // 575bac: push -1
        R.push(0xffffffff); // 575bae: push -1
        R.push(0xffffffff); // 575bb0: push -1
        R.push((R.ebx >>> 0)); // 575bb2: push ebx
        R.push(0x15); // 575bb3: push 0x15
        R.push((R.esi >>> 0)); // 575bb5: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575bb6: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575bbb: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575bbf: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575bc2: push ebx
        R.push((R.ecx >>> 0)); // 575bc3: push ecx
        R.push(0x1); // 575bc4: push 1
        R.push(0x5); // 575bc6: push 5
        R.push((R.ebx >>> 0)); // 575bc8: push ebx
        R.push(0xb); // 575bc9: push 0xb
        R.push(0x10); // 575bcb: push 0x10
        R.push(0x16); // 575bcd: push 0x16
        R.push((R.esi >>> 0)); // 575bcf: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575bd0: call 0x68a160
        R.push((R.ebx >>> 0)); // 575bd5: push ebx
        R.push(0xffffffff); // 575bd6: push -1
        R.push(0xffffffff); // 575bd8: push -1
        R.push(0xffffffff); // 575bda: push -1
        R.push((R.ebx >>> 0)); // 575bdc: push ebx
        R.push(0x16); // 575bdd: push 0x16
        R.push((R.esi >>> 0)); // 575bdf: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575be0: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575be5: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575be9: add esp, 0x40
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 575bec: lea ecx, [esp + 0xc]
        R.push(0xffffffff); // 575bf0: push -1
        R.push((R.edx >>> 0)); // 575bf2: push edx
        R.push(0xb); // 575bf3: push 0xb
        R.push(0x1); // 575bf5: push 1
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 575bf7: call 0x549f70
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x596) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575bfc: mov cx, word ptr [esi + 0x596]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 575c03: sub cx, word ptr [eax]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 575c06: inc ecx
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 575c07: movsx eax, cx
        R.eax = (R.add((R.eax >>> 0), 0xfffffff3, 32)) | 0; // 575c0a: add eax, -0xd
        R.sub((R.eax >>> 0), 0x6, 32); // 575c0d: cmp eax, 6
        if (!R.cBE) { pc = 0x57600c; continue; } // 575c10: ja 0x57600c
        pc = 0x575c16; continue;
      case 0x575c16:
        pc = [0x575c1d, 0x575caf, 0x575d41, 0x575dd3, 0x575e65, 0x575ef7, 0x575f5f][R.eax >>> 0]; continue; // 575c16: jmp dword ptr [eax*4 + 0x57660c]
      case 0x575c1d:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575c1d: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 575c21: push ebx
        R.push((R.edx >>> 0)); // 575c22: push edx
        R.push(0x1); // 575c23: push 1
        R.push(0xffffffff); // 575c25: push -1
        R.push((R.ebx >>> 0)); // 575c27: push ebx
        R.push(0xb); // 575c28: push 0xb
        R.push(0x14); // 575c2a: push 0x14
        R.push(0x17); // 575c2c: push 0x17
        R.push((R.esi >>> 0)); // 575c2e: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575c2f: call 0x68a160
        R.push((R.ebx >>> 0)); // 575c34: push ebx
        R.push(0xffffffff); // 575c35: push -1
        R.push(0xffffffff); // 575c37: push -1
        R.push(0xffffffff); // 575c39: push -1
        R.push((R.ebx >>> 0)); // 575c3b: push ebx
        R.push(0x17); // 575c3c: push 0x17
        R.push((R.esi >>> 0)); // 575c3e: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575c3f: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575c44: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575c48: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575c4b: push ebx
        R.push((R.eax >>> 0)); // 575c4c: push eax
        R.push(0x1); // 575c4d: push 1
        R.push(0xffffffff); // 575c4f: push -1
        R.push((R.ebx >>> 0)); // 575c51: push ebx
        R.push(0xb); // 575c52: push 0xb
        R.push(0x1b); // 575c54: push 0x1b
        R.push(0x18); // 575c56: push 0x18
        R.push((R.esi >>> 0)); // 575c58: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575c59: call 0x68a160
        R.push((R.ebx >>> 0)); // 575c5e: push ebx
        R.push(0xffffffff); // 575c5f: push -1
        R.push(0xffffffff); // 575c61: push -1
        R.push(0xffffffff); // 575c63: push -1
        R.push((R.ebx >>> 0)); // 575c65: push ebx
        R.push(0x18); // 575c66: push 0x18
        R.push((R.esi >>> 0)); // 575c68: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575c69: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575c6e: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575c72: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575c75: push ebx
        R.push((R.ecx >>> 0)); // 575c76: push ecx
        R.push(0x2); // 575c77: push 2
        R.push(0xffffffff); // 575c79: push -1
        R.push((R.ebx >>> 0)); // 575c7b: push ebx
        R.push(0xb); // 575c7c: push 0xb
        R.push(0x1e); // 575c7e: push 0x1e
        R.push(0x19); // 575c80: push 0x19
        R.push((R.esi >>> 0)); // 575c82: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575c83: call 0x68a160
        R.push((R.ebx >>> 0)); // 575c88: push ebx
        R.push(0xffffffff); // 575c89: push -1
        R.push(0xffffffff); // 575c8b: push -1
        R.push(0xffffffff); // 575c8d: push -1
        R.push((R.ebx >>> 0)); // 575c8f: push ebx
        R.push(0x19); // 575c90: push 0x19
        R.push((R.esi >>> 0)); // 575c92: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575c93: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575c98: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575c9c: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575c9f: push ebx
        R.push((R.edx >>> 0)); // 575ca0: push edx
        R.push(0x1); // 575ca1: push 1
        R.push(0xffffffff); // 575ca3: push -1
        R.push(0x1); // 575ca5: push 1
        R.push((R.ebx >>> 0)); // 575ca7: push ebx
        R.push(0x3); // 575ca8: push 3
        pc = 0x575fec; continue; // 575caa: jmp 0x575fec
      case 0x575caf:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575caf: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 575cb3: push ebx
        R.push((R.eax >>> 0)); // 575cb4: push eax
        R.push(0x1); // 575cb5: push 1
        R.push(0xffffffff); // 575cb7: push -1
        R.push((R.ebx >>> 0)); // 575cb9: push ebx
        R.push(0xb); // 575cba: push 0xb
        R.push(0x15); // 575cbc: push 0x15
        R.push(0x17); // 575cbe: push 0x17
        R.push((R.esi >>> 0)); // 575cc0: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575cc1: call 0x68a160
        R.push((R.ebx >>> 0)); // 575cc6: push ebx
        R.push(0xffffffff); // 575cc7: push -1
        R.push(0xffffffff); // 575cc9: push -1
        R.push(0xffffffff); // 575ccb: push -1
        R.push((R.ebx >>> 0)); // 575ccd: push ebx
        R.push(0x17); // 575cce: push 0x17
        R.push((R.esi >>> 0)); // 575cd0: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575cd1: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575cd6: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575cda: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575cdd: push ebx
        R.push((R.ecx >>> 0)); // 575cde: push ecx
        R.push(0x1); // 575cdf: push 1
        R.push(0xffffffff); // 575ce1: push -1
        R.push((R.ebx >>> 0)); // 575ce3: push ebx
        R.push(0xb); // 575ce4: push 0xb
        R.push(0x1a); // 575ce6: push 0x1a
        R.push(0x18); // 575ce8: push 0x18
        R.push((R.esi >>> 0)); // 575cea: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575ceb: call 0x68a160
        R.push((R.ebx >>> 0)); // 575cf0: push ebx
        R.push(0xffffffff); // 575cf1: push -1
        R.push(0xffffffff); // 575cf3: push -1
        R.push(0xffffffff); // 575cf5: push -1
        R.push((R.ebx >>> 0)); // 575cf7: push ebx
        R.push(0x18); // 575cf8: push 0x18
        R.push((R.esi >>> 0)); // 575cfa: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575cfb: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575d00: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575d04: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575d07: push ebx
        R.push((R.edx >>> 0)); // 575d08: push edx
        R.push(0x1); // 575d09: push 1
        R.push(0xffffffff); // 575d0b: push -1
        R.push((R.ebx >>> 0)); // 575d0d: push ebx
        R.push(0xb); // 575d0e: push 0xb
        R.push(0x1c); // 575d10: push 0x1c
        R.push(0x19); // 575d12: push 0x19
        R.push((R.esi >>> 0)); // 575d14: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575d15: call 0x68a160
        R.push((R.ebx >>> 0)); // 575d1a: push ebx
        R.push(0xffffffff); // 575d1b: push -1
        R.push(0xffffffff); // 575d1d: push -1
        R.push(0xffffffff); // 575d1f: push -1
        R.push((R.ebx >>> 0)); // 575d21: push ebx
        R.push(0x19); // 575d22: push 0x19
        R.push((R.esi >>> 0)); // 575d24: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575d25: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575d2a: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575d2e: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575d31: push ebx
        R.push((R.eax >>> 0)); // 575d32: push eax
        R.push(0x1); // 575d33: push 1
        R.push(0xffffffff); // 575d35: push -1
        R.push(0x1); // 575d37: push 1
        R.push((R.ebx >>> 0)); // 575d39: push ebx
        R.push(0x1); // 575d3a: push 1
        pc = 0x575fec; continue; // 575d3c: jmp 0x575fec
      case 0x575d41:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575d41: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 575d45: push ebx
        R.push((R.ecx >>> 0)); // 575d46: push ecx
        R.push(0x1); // 575d47: push 1
        R.push(0xffffffff); // 575d49: push -1
        R.push((R.ebx >>> 0)); // 575d4b: push ebx
        R.push(0xb); // 575d4c: push 0xb
        R.push(0x16); // 575d4e: push 0x16
        R.push(0x17); // 575d50: push 0x17
        R.push((R.esi >>> 0)); // 575d52: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575d53: call 0x68a160
        R.push((R.ebx >>> 0)); // 575d58: push ebx
        R.push(0xffffffff); // 575d59: push -1
        R.push(0xffffffff); // 575d5b: push -1
        R.push(0xffffffff); // 575d5d: push -1
        R.push((R.ebx >>> 0)); // 575d5f: push ebx
        R.push(0x17); // 575d60: push 0x17
        R.push((R.esi >>> 0)); // 575d62: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575d63: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575d68: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575d6c: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575d6f: push ebx
        R.push((R.edx >>> 0)); // 575d70: push edx
        R.push(0x1); // 575d71: push 1
        R.push(0xffffffff); // 575d73: push -1
        R.push((R.ebx >>> 0)); // 575d75: push ebx
        R.push(0xb); // 575d76: push 0xb
        R.push(0x1a); // 575d78: push 0x1a
        R.push(0x18); // 575d7a: push 0x18
        R.push((R.esi >>> 0)); // 575d7c: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575d7d: call 0x68a160
        R.push((R.ebx >>> 0)); // 575d82: push ebx
        R.push(0xffffffff); // 575d83: push -1
        R.push(0xffffffff); // 575d85: push -1
        R.push(0xffffffff); // 575d87: push -1
        R.push((R.ebx >>> 0)); // 575d89: push ebx
        R.push(0x18); // 575d8a: push 0x18
        R.push((R.esi >>> 0)); // 575d8c: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575d8d: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575d92: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575d96: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575d99: push ebx
        R.push((R.eax >>> 0)); // 575d9a: push eax
        R.push(0x1); // 575d9b: push 1
        R.push(0xffffffff); // 575d9d: push -1
        R.push((R.ebx >>> 0)); // 575d9f: push ebx
        R.push(0xb); // 575da0: push 0xb
        R.push(0x1d); // 575da2: push 0x1d
        pc = 0x575da4; continue;
      case 0x575da4:
        R.push(0x19); // 575da4: push 0x19
        R.push((R.esi >>> 0)); // 575da6: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575da7: call 0x68a160
        R.push((R.ebx >>> 0)); // 575dac: push ebx
        R.push(0xffffffff); // 575dad: push -1
        R.push(0xffffffff); // 575daf: push -1
        R.push(0xffffffff); // 575db1: push -1
        R.push((R.ebx >>> 0)); // 575db3: push ebx
        R.push(0x19); // 575db4: push 0x19
        R.push((R.esi >>> 0)); // 575db6: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575db7: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575dbc: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575dc0: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575dc3: push ebx
        R.push((R.ecx >>> 0)); // 575dc4: push ecx
        R.push(0x1); // 575dc5: push 1
        R.push(0xffffffff); // 575dc7: push -1
        R.push(0x1); // 575dc9: push 1
        R.push((R.ebx >>> 0)); // 575dcb: push ebx
        R.push(0x1); // 575dcc: push 1
        pc = 0x575fec; continue; // 575dce: jmp 0x575fec
      case 0x575dd3:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575dd3: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 575dd7: push ebx
        R.push((R.edx >>> 0)); // 575dd8: push edx
        R.push(0x1); // 575dd9: push 1
        R.push(0xffffffff); // 575ddb: push -1
        R.push((R.ebx >>> 0)); // 575ddd: push ebx
        R.push(0xb); // 575dde: push 0xb
        R.push(0x17); // 575de0: push 0x17
        R.push(0x17); // 575de2: push 0x17
        R.push((R.esi >>> 0)); // 575de4: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575de5: call 0x68a160
        R.push((R.ebx >>> 0)); // 575dea: push ebx
        R.push(0xffffffff); // 575deb: push -1
        R.push(0xffffffff); // 575ded: push -1
        R.push(0xffffffff); // 575def: push -1
        R.push((R.ebx >>> 0)); // 575df1: push ebx
        R.push(0x17); // 575df2: push 0x17
        R.push((R.esi >>> 0)); // 575df4: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575df5: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575dfa: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575dfe: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575e01: push ebx
        R.push((R.eax >>> 0)); // 575e02: push eax
        R.push(0x1); // 575e03: push 1
        R.push(0xffffffff); // 575e05: push -1
        R.push((R.ebx >>> 0)); // 575e07: push ebx
        R.push(0xb); // 575e08: push 0xb
        R.push(0x1a); // 575e0a: push 0x1a
        R.push(0x18); // 575e0c: push 0x18
        R.push((R.esi >>> 0)); // 575e0e: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575e0f: call 0x68a160
        R.push((R.ebx >>> 0)); // 575e14: push ebx
        R.push(0xffffffff); // 575e15: push -1
        R.push(0xffffffff); // 575e17: push -1
        R.push(0xffffffff); // 575e19: push -1
        R.push((R.ebx >>> 0)); // 575e1b: push ebx
        R.push(0x18); // 575e1c: push 0x18
        R.push((R.esi >>> 0)); // 575e1e: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575e1f: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575e24: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575e28: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575e2b: push ebx
        R.push((R.ecx >>> 0)); // 575e2c: push ecx
        R.push(0x1); // 575e2d: push 1
        R.push(0xffffffff); // 575e2f: push -1
        R.push((R.ebx >>> 0)); // 575e31: push ebx
        R.push(0xb); // 575e32: push 0xb
        R.push(0x1e); // 575e34: push 0x1e
        R.push(0x19); // 575e36: push 0x19
        R.push((R.esi >>> 0)); // 575e38: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575e39: call 0x68a160
        R.push((R.ebx >>> 0)); // 575e3e: push ebx
        R.push(0xffffffff); // 575e3f: push -1
        R.push(0xffffffff); // 575e41: push -1
        R.push(0xffffffff); // 575e43: push -1
        R.push((R.ebx >>> 0)); // 575e45: push ebx
        R.push(0x19); // 575e46: push 0x19
        R.push((R.esi >>> 0)); // 575e48: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575e49: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575e4e: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575e52: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575e55: push ebx
        R.push((R.edx >>> 0)); // 575e56: push edx
        R.push(0x1); // 575e57: push 1
        R.push(0xffffffff); // 575e59: push -1
        R.push(0x1); // 575e5b: push 1
        R.push((R.ebx >>> 0)); // 575e5d: push ebx
        R.push(0x1); // 575e5e: push 1
        pc = 0x575fec; continue; // 575e60: jmp 0x575fec
      case 0x575e65:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575e65: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 575e69: push ebx
        R.push((R.eax >>> 0)); // 575e6a: push eax
        R.push(0x2); // 575e6b: push 2
        R.push(0xffffffff); // 575e6d: push -1
        R.push((R.ebx >>> 0)); // 575e6f: push ebx
        R.push(0xb); // 575e70: push 0xb
        R.push(0x15); // 575e72: push 0x15
        R.push(0x17); // 575e74: push 0x17
        R.push((R.esi >>> 0)); // 575e76: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575e77: call 0x68a160
        R.push((R.ebx >>> 0)); // 575e7c: push ebx
        R.push(0xffffffff); // 575e7d: push -1
        R.push(0xffffffff); // 575e7f: push -1
        R.push(0xffffffff); // 575e81: push -1
        R.push((R.ebx >>> 0)); // 575e83: push ebx
        R.push(0x17); // 575e84: push 0x17
        R.push((R.esi >>> 0)); // 575e86: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575e87: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575e8c: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575e90: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575e93: push ebx
        R.push((R.ecx >>> 0)); // 575e94: push ecx
        R.push(0x1); // 575e95: push 1
        R.push(0xffffffff); // 575e97: push -1
        R.push((R.ebx >>> 0)); // 575e99: push ebx
        R.push(0xb); // 575e9a: push 0xb
        R.push(0x1a); // 575e9c: push 0x1a
        R.push(0x18); // 575e9e: push 0x18
        R.push((R.esi >>> 0)); // 575ea0: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575ea1: call 0x68a160
        R.push((R.ebx >>> 0)); // 575ea6: push ebx
        R.push(0xffffffff); // 575ea7: push -1
        R.push(0xffffffff); // 575ea9: push -1
        R.push(0xffffffff); // 575eab: push -1
        R.push((R.ebx >>> 0)); // 575ead: push ebx
        R.push(0x18); // 575eae: push 0x18
        R.push((R.esi >>> 0)); // 575eb0: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575eb1: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575eb6: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575eba: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575ebd: push ebx
        R.push((R.edx >>> 0)); // 575ebe: push edx
        R.push(0x1); // 575ebf: push 1
        R.push(0xffffffff); // 575ec1: push -1
        R.push((R.ebx >>> 0)); // 575ec3: push ebx
        R.push(0xb); // 575ec4: push 0xb
        R.push(0x1f); // 575ec6: push 0x1f
        R.push(0x19); // 575ec8: push 0x19
        R.push((R.esi >>> 0)); // 575eca: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575ecb: call 0x68a160
        R.push((R.ebx >>> 0)); // 575ed0: push ebx
        R.push(0xffffffff); // 575ed1: push -1
        R.push(0xffffffff); // 575ed3: push -1
        R.push(0xffffffff); // 575ed5: push -1
        R.push((R.ebx >>> 0)); // 575ed7: push ebx
        R.push(0x19); // 575ed8: push 0x19
        R.push((R.esi >>> 0)); // 575eda: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575edb: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575ee0: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575ee4: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575ee7: push ebx
        R.push((R.eax >>> 0)); // 575ee8: push eax
        R.push(0x2); // 575ee9: push 2
        R.push(0xffffffff); // 575eeb: push -1
        R.push(0x1); // 575eed: push 1
        R.push((R.ebx >>> 0)); // 575eef: push ebx
        R.push(0x4); // 575ef0: push 4
        pc = 0x575fec; continue; // 575ef2: jmp 0x575fec
      case 0x575ef7:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575ef7: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 575efb: push ebx
        R.push((R.ecx >>> 0)); // 575efc: push ecx
        R.push(0x2); // 575efd: push 2
        R.push(0xffffffff); // 575eff: push -1
        R.push((R.ebx >>> 0)); // 575f01: push ebx
        R.push(0xb); // 575f02: push 0xb
        R.push(0x16); // 575f04: push 0x16
        R.push(0x17); // 575f06: push 0x17
        R.push((R.esi >>> 0)); // 575f08: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575f09: call 0x68a160
        R.push((R.ebx >>> 0)); // 575f0e: push ebx
        R.push(0xffffffff); // 575f0f: push -1
        R.push(0xffffffff); // 575f11: push -1
        R.push(0xffffffff); // 575f13: push -1
        R.push((R.ebx >>> 0)); // 575f15: push ebx
        R.push(0x17); // 575f16: push 0x17
        R.push((R.esi >>> 0)); // 575f18: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575f19: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575f1e: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575f22: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575f25: push ebx
        R.push((R.edx >>> 0)); // 575f26: push edx
        R.push(0x1); // 575f27: push 1
        R.push(0xffffffff); // 575f29: push -1
        R.push((R.ebx >>> 0)); // 575f2b: push ebx
        R.push(0xb); // 575f2c: push 0xb
        R.push(0x1a); // 575f2e: push 0x1a
        R.push(0x18); // 575f30: push 0x18
        R.push((R.esi >>> 0)); // 575f32: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575f33: call 0x68a160
        R.push((R.ebx >>> 0)); // 575f38: push ebx
        R.push(0xffffffff); // 575f39: push -1
        R.push(0xffffffff); // 575f3b: push -1
        R.push(0xffffffff); // 575f3d: push -1
        R.push((R.ebx >>> 0)); // 575f3f: push ebx
        R.push(0x18); // 575f40: push 0x18
        R.push((R.esi >>> 0)); // 575f42: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575f43: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575f48: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575f4c: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575f4f: push ebx
        R.push((R.eax >>> 0)); // 575f50: push eax
        R.push(0x2); // 575f51: push 2
        R.push(0xffffffff); // 575f53: push -1
        R.push((R.ebx >>> 0)); // 575f55: push ebx
        R.push(0xb); // 575f56: push 0xb
        R.push(0x1c); // 575f58: push 0x1c
        pc = 0x575da4; continue; // 575f5a: jmp 0x575da4
      case 0x575f5f:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575f5f: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 575f63: push ebx
        R.push((R.edx >>> 0)); // 575f64: push edx
        R.push(0x1); // 575f65: push 1
        R.push(0xffffffff); // 575f67: push -1
        R.push((R.ebx >>> 0)); // 575f69: push ebx
        R.push(0xb); // 575f6a: push 0xb
        R.push(0x1a); // 575f6c: push 0x1a
        R.push(0x17); // 575f6e: push 0x17
        R.push((R.esi >>> 0)); // 575f70: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575f71: call 0x68a160
        R.push((R.ebx >>> 0)); // 575f76: push ebx
        R.push(0xffffffff); // 575f77: push -1
        R.push(0xffffffff); // 575f79: push -1
        R.push(0xffffffff); // 575f7b: push -1
        R.push((R.ebx >>> 0)); // 575f7d: push ebx
        R.push(0x17); // 575f7e: push 0x17
        R.push((R.esi >>> 0)); // 575f80: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575f81: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575f86: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575f8a: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575f8d: push ebx
        R.push((R.eax >>> 0)); // 575f8e: push eax
        R.push(0x2); // 575f8f: push 2
        R.push(0xffffffff); // 575f91: push -1
        R.push((R.ebx >>> 0)); // 575f93: push ebx
        R.push(0xb); // 575f94: push 0xb
        R.push(0x1c); // 575f96: push 0x1c
        R.push(0x18); // 575f98: push 0x18
        R.push((R.esi >>> 0)); // 575f9a: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575f9b: call 0x68a160
        R.push((R.ebx >>> 0)); // 575fa0: push ebx
        R.push(0xffffffff); // 575fa1: push -1
        R.push(0xffffffff); // 575fa3: push -1
        R.push(0xffffffff); // 575fa5: push -1
        R.push((R.ebx >>> 0)); // 575fa7: push ebx
        R.push(0x18); // 575fa8: push 0x18
        R.push((R.esi >>> 0)); // 575faa: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575fab: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575fb0: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575fb4: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575fb7: push ebx
        R.push((R.ecx >>> 0)); // 575fb8: push ecx
        R.push(0x1); // 575fb9: push 1
        R.push(0xffffffff); // 575fbb: push -1
        R.push(0x1); // 575fbd: push 1
        R.push((R.ebx >>> 0)); // 575fbf: push ebx
        R.push(0x2); // 575fc0: push 2
        R.push(0x19); // 575fc2: push 0x19
        R.push((R.esi >>> 0)); // 575fc4: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575fc5: call 0x68a160
        R.push((R.ebx >>> 0)); // 575fca: push ebx
        R.push(0xffffffff); // 575fcb: push -1
        R.push(0xffffffff); // 575fcd: push -1
        R.push(0xffffffff); // 575fcf: push -1
        R.push((R.ebx >>> 0)); // 575fd1: push ebx
        R.push(0x19); // 575fd2: push 0x19
        R.push((R.esi >>> 0)); // 575fd4: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575fd5: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 575fda: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 575fde: add esp, 0x40
        R.push((R.ebx >>> 0)); // 575fe1: push ebx
        R.push((R.edx >>> 0)); // 575fe2: push edx
        R.push(0x2); // 575fe3: push 2
        R.push(0xffffffff); // 575fe5: push -1
        R.push(0x1); // 575fe7: push 1
        R.push((R.ebx >>> 0)); // 575fe9: push ebx
        R.push(0x5); // 575fea: push 5
        pc = 0x575fec; continue;
      case 0x575fec:
        R.push(0x1a); // 575fec: push 0x1a
        R.push((R.esi >>> 0)); // 575fee: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 575fef: call 0x68a160
        R.push((R.ebx >>> 0)); // 575ff4: push ebx
        R.push(0xffffffff); // 575ff5: push -1
        R.push(0xffffffff); // 575ff7: push -1
        R.push(0xffffffff); // 575ff9: push -1
        R.push((R.ebx >>> 0)); // 575ffb: push ebx
        R.push(0x1a); // 575ffc: push 0x1a
        R.push((R.esi >>> 0)); // 575ffe: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 575fff: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 576004: add esp, 0x40
        pc = 0x57610f; continue; // 576007: jmp 0x57610f
      case 0x57600c:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 57600c: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 576013: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 576017: push eax
        R.push((R.ecx >>> 0)); // 576018: push ecx
        R.push((R.ebx >>> 0)); // 576019: push ebx
        R.push((R.ebx >>> 0)); // 57601a: push ebx
        R.push(0x9c43e8); // 57601b: push 0x9c43e8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 576020: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 576025: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 576028: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 57602f: lea eax, [esp + 0x14]
        R.push(0x15c); // 576033: push 0x15c
        R.push((R.edx >>> 0)); // 576038: push edx
        R.push((R.eax >>> 0)); // 576039: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57603a: call 0x90d130
        R.push((R.eax >>> 0)); // 57603f: push eax
        R.push(0x9870e8); // 576040: push 0x9870e8
        R.push(0xae24d0); // 576045: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57604a: call 0x944c9f
        R.push((R.ebx >>> 0)); // 57604f: push ebx
        R.push(0xae24d0); // 576050: push 0xae24d0
        R.push(0x9870e0); // 576055: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 57605a: call 0x5e8290
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 57605f: mov dword ptr [0xb67a34], ebx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 576065: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 576069: push ebx
        R.push((R.ecx >>> 0)); // 57606a: push ecx
        R.push(0x1); // 57606b: push 1
        R.push(0x5); // 57606d: push 5
        R.push((R.ebx >>> 0)); // 57606f: push ebx
        R.push(0xb); // 576070: push 0xb
        R.push(0x1a); // 576072: push 0x1a
        R.push(0x17); // 576074: push 0x17
        R.push((R.esi >>> 0)); // 576076: push esi
        R.call(0x68a160, { n: 18, thisEcx: false, calleeClean: false }); // 576077: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 57607c: add esp, 0x48
        R.push((R.ebx >>> 0)); // 57607f: push ebx
        R.push(0xffffffff); // 576080: push -1
        R.push(0xffffffff); // 576082: push -1
        R.push(0xffffffff); // 576084: push -1
        R.push((R.ebx >>> 0)); // 576086: push ebx
        R.push(0x17); // 576087: push 0x17
        R.push((R.esi >>> 0)); // 576089: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57608a: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57608f: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 576093: push ebx
        R.push((R.edx >>> 0)); // 576094: push edx
        R.push(0x2); // 576095: push 2
        R.push((R.ebx >>> 0)); // 576097: push ebx
        R.push((R.ebx >>> 0)); // 576098: push ebx
        R.push(0xb); // 576099: push 0xb
        R.push(0x1c); // 57609b: push 0x1c
        R.push(0x18); // 57609d: push 0x18
        R.push((R.esi >>> 0)); // 57609f: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 5760a0: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5760a5: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5760a8: push ebx
        R.push(0xffffffff); // 5760a9: push -1
        R.push(0xffffffff); // 5760ab: push -1
        R.push(0xffffffff); // 5760ad: push -1
        R.push((R.ebx >>> 0)); // 5760af: push ebx
        R.push(0x18); // 5760b0: push 0x18
        R.push((R.esi >>> 0)); // 5760b2: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5760b3: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5760b8: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 5760bc: push ebx
        R.push((R.eax >>> 0)); // 5760bd: push eax
        R.push(0x1); // 5760be: push 1
        R.push(0xffffffff); // 5760c0: push -1
        R.push(0x1); // 5760c2: push 1
        R.push((R.ebx >>> 0)); // 5760c4: push ebx
        R.push(0x2); // 5760c5: push 2
        R.push(0x19); // 5760c7: push 0x19
        R.push((R.esi >>> 0)); // 5760c9: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 5760ca: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5760cf: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5760d2: push ebx
        R.push(0xffffffff); // 5760d3: push -1
        R.push(0xffffffff); // 5760d5: push -1
        R.push(0xffffffff); // 5760d7: push -1
        R.push((R.ebx >>> 0)); // 5760d9: push ebx
        R.push(0x19); // 5760da: push 0x19
        R.push((R.esi >>> 0)); // 5760dc: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5760dd: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5760e2: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 5760e6: push ebx
        R.push((R.ecx >>> 0)); // 5760e7: push ecx
        R.push(0x2); // 5760e8: push 2
        R.push(0xffffffff); // 5760ea: push -1
        R.push(0x1); // 5760ec: push 1
        R.push((R.ebx >>> 0)); // 5760ee: push ebx
        R.push(0x5); // 5760ef: push 5
        R.push(0x1a); // 5760f1: push 0x1a
        R.push((R.esi >>> 0)); // 5760f3: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 5760f4: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5760f9: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5760fc: push ebx
        R.push(0xffffffff); // 5760fd: push -1
        R.push(0xffffffff); // 5760ff: push -1
        R.push(0xffffffff); // 576101: push -1
        R.push((R.ebx >>> 0)); // 576103: push ebx
        R.push(0x1a); // 576104: push 0x1a
        R.push((R.esi >>> 0)); // 576106: push esi
        R.call(0x68a1c0, { n: 7, thisEcx: false, calleeClean: false }); // 576107: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 57610c: add esp, 0x1c
        pc = 0x57610f; continue;
      case 0x57610f:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57610f: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 576113: push ebx
        R.push((R.edx >>> 0)); // 576114: push edx
        R.push(0x1); // 576115: push 1
        R.push(0x5); // 576117: push 5
        R.push(0x1); // 576119: push 1
        R.push((R.ebx >>> 0)); // 57611b: push ebx
        R.push(0xd); // 57611c: push 0xd
        R.push(0x1b); // 57611e: push 0x1b
        R.push((R.esi >>> 0)); // 576120: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 576121: call 0x68a160
        R.push((R.ebx >>> 0)); // 576126: push ebx
        R.push(0xffffffff); // 576127: push -1
        R.push(0xffffffff); // 576129: push -1
        R.push(0xffffffff); // 57612b: push -1
        R.push((R.ebx >>> 0)); // 57612d: push ebx
        R.push(0x1b); // 57612e: push 0x1b
        R.push((R.esi >>> 0)); // 576130: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 576131: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 576136: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57613a: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57613d: push ebx
        R.push((R.eax >>> 0)); // 57613e: push eax
        R.push(0x1); // 57613f: push 1
        R.push(0x5); // 576141: push 5
        R.push(0x1); // 576143: push 1
        R.push((R.ebx >>> 0)); // 576145: push ebx
        R.push(0x14); // 576146: push 0x14
        R.push(0x1c); // 576148: push 0x1c
        R.push((R.esi >>> 0)); // 57614a: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57614b: call 0x68a160
        R.push((R.ebx >>> 0)); // 576150: push ebx
        R.push(0xffffffff); // 576151: push -1
        R.push(0xffffffff); // 576153: push -1
        R.push(0xffffffff); // 576155: push -1
        R.push((R.ebx >>> 0)); // 576157: push ebx
        R.push(0x1c); // 576158: push 0x1c
        R.push((R.esi >>> 0)); // 57615a: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57615b: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 576160: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 576164: add esp, 0x40
        R.push((R.ebx >>> 0)); // 576167: push ebx
        R.push((R.ecx >>> 0)); // 576168: push ecx
        R.push(0x1); // 576169: push 1
        R.push(0x5); // 57616b: push 5
        R.push(0x1); // 57616d: push 1
        R.push(0x1); // 57616f: push 1
        R.push(0x3); // 576171: push 3
        R.push(0x1d); // 576173: push 0x1d
        R.push((R.esi >>> 0)); // 576175: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 576176: call 0x68a160
        R.push((R.ebx >>> 0)); // 57617b: push ebx
        R.push(0xffffffff); // 57617c: push -1
        R.push(0xffffffff); // 57617e: push -1
        R.push(0xffffffff); // 576180: push -1
        R.push((R.ebx >>> 0)); // 576182: push ebx
        R.push(0x1d); // 576183: push 0x1d
        R.push((R.esi >>> 0)); // 576185: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 576186: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57618b: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57618f: add esp, 0x40
        R.push((R.ebx >>> 0)); // 576192: push ebx
        R.push((R.edx >>> 0)); // 576193: push edx
        R.push(0x1); // 576194: push 1
        R.push(0x5); // 576196: push 5
        R.push(0x1); // 576198: push 1
        R.push(0x1); // 57619a: push 1
        R.push(0xa); // 57619c: push 0xa
        R.push(0x1e); // 57619e: push 0x1e
        R.push((R.esi >>> 0)); // 5761a0: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5761a1: call 0x68a160
        R.push((R.ebx >>> 0)); // 5761a6: push ebx
        R.push(0xffffffff); // 5761a7: push -1
        R.push(0xffffffff); // 5761a9: push -1
        R.push(0xffffffff); // 5761ab: push -1
        R.push((R.ebx >>> 0)); // 5761ad: push ebx
        R.push(0x1e); // 5761ae: push 0x1e
        R.push((R.esi >>> 0)); // 5761b0: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5761b1: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5761b6: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5761b9: push ebx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5761ba: mov ax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 5761be: push eax
        R.push(0x1); // 5761bf: push 1
        R.push(0x5); // 5761c1: push 5
        R.push(0x1); // 5761c3: push 1
        R.push(0x1); // 5761c5: push 1
        R.push(0x11); // 5761c7: push 0x11
        R.push(0x1f); // 5761c9: push 0x1f
        R.push((R.esi >>> 0)); // 5761cb: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5761cc: call 0x68a160
        R.push((R.ebx >>> 0)); // 5761d1: push ebx
        R.push(0xffffffff); // 5761d2: push -1
        R.push(0xffffffff); // 5761d4: push -1
        R.push(0xffffffff); // 5761d6: push -1
        R.push((R.ebx >>> 0)); // 5761d8: push ebx
        R.push(0x1f); // 5761d9: push 0x1f
        R.push((R.esi >>> 0)); // 5761db: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5761dc: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5761e1: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5761e5: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5761e8: push ebx
        R.push((R.ecx >>> 0)); // 5761e9: push ecx
        R.push(0x2); // 5761ea: push 2
        R.push(0x1); // 5761ec: push 1
        R.push(0x1); // 5761ee: push 1
        R.push(0x1); // 5761f0: push 1
        R.push(0x14); // 5761f2: push 0x14
        R.push(0x20); // 5761f4: push 0x20
        R.push((R.esi >>> 0)); // 5761f6: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5761f7: call 0x68a160
        R.push((R.ebx >>> 0)); // 5761fc: push ebx
        R.push(0xffffffff); // 5761fd: push -1
        R.push(0xffffffff); // 5761ff: push -1
        R.push(0xffffffff); // 576201: push -1
        R.push((R.ebx >>> 0)); // 576203: push ebx
        R.push(0x20); // 576204: push 0x20
        R.push((R.esi >>> 0)); // 576206: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 576207: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57620c: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 576210: add esp, 0x40
        R.push((R.ebx >>> 0)); // 576213: push ebx
        R.push((R.edx >>> 0)); // 576214: push edx
        R.push(0x1); // 576215: push 1
        R.push(0x5); // 576217: push 5
        R.push(0x1); // 576219: push 1
        R.push(0x1); // 57621b: push 1
        R.push(0x18); // 57621d: push 0x18
        R.push(0x21); // 57621f: push 0x21
        R.push((R.esi >>> 0)); // 576221: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 576222: call 0x68a160
        R.push((R.ebx >>> 0)); // 576227: push ebx
        R.push(0xffffffff); // 576228: push -1
        R.push(0xffffffff); // 57622a: push -1
        R.push(0xffffffff); // 57622c: push -1
        R.push((R.ebx >>> 0)); // 57622e: push ebx
        R.push(0x21); // 57622f: push 0x21
        R.push((R.esi >>> 0)); // 576231: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 576232: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 576237: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57623b: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57623e: push ebx
        R.push((R.eax >>> 0)); // 57623f: push eax
        R.push(0x1); // 576240: push 1
        R.push(0x5); // 576242: push 5
        R.push(0x1); // 576244: push 1
        R.push(0x2); // 576246: push 2
        R.push(0x3); // 576248: push 3
        R.push(0x22); // 57624a: push 0x22
        R.push((R.esi >>> 0)); // 57624c: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57624d: call 0x68a160
        R.push((R.ebx >>> 0)); // 576252: push ebx
        R.push(0xffffffff); // 576253: push -1
        R.push(0xffffffff); // 576255: push -1
        R.push(0xffffffff); // 576257: push -1
        R.push((R.ebx >>> 0)); // 576259: push ebx
        R.push(0x22); // 57625a: push 0x22
        R.push((R.esi >>> 0)); // 57625c: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57625d: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 576262: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 576266: add esp, 0x40
        R.push((R.ebx >>> 0)); // 576269: push ebx
        R.push((R.ecx >>> 0)); // 57626a: push ecx
        R.push(0x2); // 57626b: push 2
        R.push(0x2); // 57626d: push 2
        R.push(0x1); // 57626f: push 1
        R.push(0x2); // 576271: push 2
        R.push(0x7); // 576273: push 7
        R.push(0x23); // 576275: push 0x23
        R.push((R.esi >>> 0)); // 576277: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 576278: call 0x68a160
        R.push((R.ebx >>> 0)); // 57627d: push ebx
        R.push(0xffffffff); // 57627e: push -1
        R.push(0xffffffff); // 576280: push -1
        R.push(0xffffffff); // 576282: push -1
        R.push((R.ebx >>> 0)); // 576284: push ebx
        R.push(0x23); // 576285: push 0x23
        R.push((R.esi >>> 0)); // 576287: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 576288: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57628d: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 576291: add esp, 0x40
        R.push((R.ebx >>> 0)); // 576294: push ebx
        R.push((R.edx >>> 0)); // 576295: push edx
        R.push(0x1); // 576296: push 1
        R.push(0x5); // 576298: push 5
        R.push(0x1); // 57629a: push 1
        R.push(0x2); // 57629c: push 2
        R.push(0xa); // 57629e: push 0xa
        R.push(0x24); // 5762a0: push 0x24
        R.push((R.esi >>> 0)); // 5762a2: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5762a3: call 0x68a160
        R.push((R.ebx >>> 0)); // 5762a8: push ebx
        R.push(0xffffffff); // 5762a9: push -1
        R.push(0xffffffff); // 5762ab: push -1
        R.push(0xffffffff); // 5762ad: push -1
        R.push((R.ebx >>> 0)); // 5762af: push ebx
        R.push(0x24); // 5762b0: push 0x24
        R.push((R.esi >>> 0)); // 5762b2: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5762b3: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5762b8: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5762bc: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5762bf: push ebx
        R.push((R.eax >>> 0)); // 5762c0: push eax
        R.push(0x2); // 5762c1: push 2
        R.push(0x1); // 5762c3: push 1
        R.push(0x1); // 5762c5: push 1
        R.push(0x2); // 5762c7: push 2
        R.push(0x11); // 5762c9: push 0x11
        R.push(0x25); // 5762cb: push 0x25
        R.push((R.esi >>> 0)); // 5762cd: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5762ce: call 0x68a160
        R.push((R.ebx >>> 0)); // 5762d3: push ebx
        R.push(0xffffffff); // 5762d4: push -1
        R.push(0xffffffff); // 5762d6: push -1
        R.push(0xffffffff); // 5762d8: push -1
        R.push((R.ebx >>> 0)); // 5762da: push ebx
        R.push(0x25); // 5762db: push 0x25
        R.push((R.esi >>> 0)); // 5762dd: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5762de: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5762e3: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5762e7: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5762ea: push ebx
        R.push((R.ecx >>> 0)); // 5762eb: push ecx
        R.push(0x1); // 5762ec: push 1
        R.push(0x5); // 5762ee: push 5
        R.push(0x1); // 5762f0: push 1
        R.push(0x2); // 5762f2: push 2
        R.push(0x18); // 5762f4: push 0x18
        R.push(0x26); // 5762f6: push 0x26
        R.push((R.esi >>> 0)); // 5762f8: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5762f9: call 0x68a160
        R.push((R.ebx >>> 0)); // 5762fe: push ebx
        R.push(0xffffffff); // 5762ff: push -1
        R.push(0xffffffff); // 576301: push -1
        R.push(0xffffffff); // 576303: push -1
        R.push((R.ebx >>> 0)); // 576305: push ebx
        R.push(0x26); // 576306: push 0x26
        R.push((R.esi >>> 0)); // 576308: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 576309: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57630e: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 576312: add esp, 0x40
        R.push((R.ebx >>> 0)); // 576315: push ebx
        R.push((R.edx >>> 0)); // 576316: push edx
        R.push(0x1); // 576317: push 1
        R.push(0x5); // 576319: push 5
        R.push(0x1); // 57631b: push 1
        R.push(0x2); // 57631d: push 2
        R.push(0x1f); // 57631f: push 0x1f
        R.push(0x27); // 576321: push 0x27
        R.push((R.esi >>> 0)); // 576323: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 576324: call 0x68a160
        R.push((R.ebx >>> 0)); // 576329: push ebx
        R.push(0xffffffff); // 57632a: push -1
        R.push(0xffffffff); // 57632c: push -1
        R.push(0xffffffff); // 57632e: push -1
        R.push((R.ebx >>> 0)); // 576330: push ebx
        R.push(0x27); // 576331: push 0x27
        R.push((R.esi >>> 0)); // 576333: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 576334: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 576339: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57633d: add esp, 0x40
        R.push((R.ebx >>> 0)); // 576340: push ebx
        R.push((R.eax >>> 0)); // 576341: push eax
        R.push(0x1); // 576342: push 1
        R.push(0x5); // 576344: push 5
        R.push(0x1); // 576346: push 1
        R.push(0x3); // 576348: push 3
        R.push(0x7); // 57634a: push 7
        R.push(0x28); // 57634c: push 0x28
        R.push((R.esi >>> 0)); // 57634e: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57634f: call 0x68a160
        R.push((R.ebx >>> 0)); // 576354: push ebx
        R.push(0xffffffff); // 576355: push -1
        R.push(0xffffffff); // 576357: push -1
        R.push(0xffffffff); // 576359: push -1
        R.push((R.ebx >>> 0)); // 57635b: push ebx
        R.push(0x28); // 57635c: push 0x28
        R.push((R.esi >>> 0)); // 57635e: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57635f: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 576364: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 576368: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57636b: push ebx
        R.push((R.ecx >>> 0)); // 57636c: push ecx
        R.push(0x1); // 57636d: push 1
        R.push(0x5); // 57636f: push 5
        R.push(0x1); // 576371: push 1
        R.push(0x3); // 576373: push 3
        R.push(0xe); // 576375: push 0xe
        R.push(0x29); // 576377: push 0x29
        R.push((R.esi >>> 0)); // 576379: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57637a: call 0x68a160
        R.push((R.ebx >>> 0)); // 57637f: push ebx
        R.push(0xffffffff); // 576380: push -1
        R.push(0xffffffff); // 576382: push -1
        R.push(0xffffffff); // 576384: push -1
        R.push((R.ebx >>> 0)); // 576386: push ebx
        R.push(0x29); // 576387: push 0x29
        R.push((R.esi >>> 0)); // 576389: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57638a: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57638f: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 576393: add esp, 0x40
        R.push((R.ebx >>> 0)); // 576396: push ebx
        R.push((R.edx >>> 0)); // 576397: push edx
        R.push(0x2); // 576398: push 2
        R.push((R.ebx >>> 0)); // 57639a: push ebx
        R.push(0x1); // 57639b: push 1
        R.push(0x3); // 57639d: push 3
        R.push(0x10); // 57639f: push 0x10
        R.push(0x2a); // 5763a1: push 0x2a
        R.push((R.esi >>> 0)); // 5763a3: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5763a4: call 0x68a160
        R.push((R.ebx >>> 0)); // 5763a9: push ebx
        R.push(0xffffffff); // 5763aa: push -1
        R.push(0xffffffff); // 5763ac: push -1
        R.push(0xffffffff); // 5763ae: push -1
        R.push((R.ebx >>> 0)); // 5763b0: push ebx
        R.push(0x2a); // 5763b1: push 0x2a
        R.push((R.esi >>> 0)); // 5763b3: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5763b4: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5763b9: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5763bd: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5763c0: push ebx
        R.push((R.eax >>> 0)); // 5763c1: push eax
        R.push(0x1); // 5763c2: push 1
        R.push(0x5); // 5763c4: push 5
        R.push(0x1); // 5763c6: push 1
        R.push(0x3); // 5763c8: push 3
        R.push(0x15); // 5763ca: push 0x15
        R.push(0x2b); // 5763cc: push 0x2b
        R.push((R.esi >>> 0)); // 5763ce: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5763cf: call 0x68a160
        R.push((R.ebx >>> 0)); // 5763d4: push ebx
        R.push(0xffffffff); // 5763d5: push -1
        R.push(0xffffffff); // 5763d7: push -1
        R.push(0xffffffff); // 5763d9: push -1
        R.push((R.ebx >>> 0)); // 5763db: push ebx
        R.push(0x2b); // 5763dc: push 0x2b
        R.push((R.esi >>> 0)); // 5763de: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5763df: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5763e4: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5763e8: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5763eb: push ebx
        R.push((R.ecx >>> 0)); // 5763ec: push ecx
        R.push(0x1); // 5763ed: push 1
        R.push(0x5); // 5763ef: push 5
        R.push(0x1); // 5763f1: push 1
        R.push(0x3); // 5763f3: push 3
        R.push(0x1c); // 5763f5: push 0x1c
        R.push(0x2c); // 5763f7: push 0x2c
        R.push((R.esi >>> 0)); // 5763f9: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5763fa: call 0x68a160
        R.push((R.ebx >>> 0)); // 5763ff: push ebx
        R.push(0xffffffff); // 576400: push -1
        R.push(0xffffffff); // 576402: push -1
        R.push(0xffffffff); // 576404: push -1
        R.push((R.ebx >>> 0)); // 576406: push ebx
        R.push(0x2c); // 576407: push 0x2c
        R.push((R.esi >>> 0)); // 576409: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57640a: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57640f: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 576413: add esp, 0x40
        R.push((R.ebx >>> 0)); // 576416: push ebx
        R.push((R.edx >>> 0)); // 576417: push edx
        R.push(0x1); // 576418: push 1
        R.push(0x6); // 57641a: push 6
        R.push(0x1); // 57641c: push 1
        R.push(0x4); // 57641e: push 4
        R.push(0x6); // 576420: push 6
        R.push(0x2d); // 576422: push 0x2d
        R.push((R.esi >>> 0)); // 576424: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 576425: call 0x68a160
        R.push((R.ebx >>> 0)); // 57642a: push ebx
        R.push(0xffffffff); // 57642b: push -1
        R.push(0xffffffff); // 57642d: push -1
        R.push(0xffffffff); // 57642f: push -1
        R.push((R.ebx >>> 0)); // 576431: push ebx
        R.push(0x2d); // 576432: push 0x2d
        R.push((R.esi >>> 0)); // 576434: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 576435: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57643a: add esp, 0x40
        R.eax = ((R.esi >>> 0)) | 0; // 57643d: mov eax, esi
        R.edi = (R.pop()) | 0; // 57643f: pop edi
        R.esi = (R.pop()) | 0; // 576440: pop esi
        R.ebx = (R.pop()) | 0; // 576441: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 576442: add esp, 0x208
        return R.ret(4); // 576448: ret 0x10
      case 0x57644b:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 57644b: xor ebx, ebx
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 57644d: cmp al, bl
        if (!R.zf) { pc = 0x5764e9; continue; } // 57644f: jne 0x5764e9
        pc = 0x576455; continue;
      case 0x576455:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 576455: mov eax, dword ptr [esp + 0x224]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 57645c: cmp eax, ebx
        if (R.zf) { pc = 0x576462; continue; } // 57645e: je 0x576462
        pc = 0x576460; continue;
      case 0x576460:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 576460: mov dword ptr [eax], ebx
        pc = 0x576462; continue;
      case 0x576462:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 576462: mov eax, dword ptr [esp + 0x21c]
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 576469: mov ecx, dword ptr [esp + 0x220]
        R.push(0xd0); // 576470: push 0xd0
        R.m.w16(((R.eax) | 0) >>> 0, 0x2); // 576475: mov word ptr [eax], 2
        R.m.w16(((R.ecx) | 0) >>> 0, 0xa0); // 57647a: mov word ptr [ecx], 0xa0
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 57647f: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 576484: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 576486: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 576489: cmp esi, ebx
        if (!R.zf) { pc = 0x5764f7; continue; } // 57648b: jne 0x5764f7
        pc = 0x57648d; continue;
      case 0x57648d:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 57648d: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 576494: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 576498: push edx
        R.push((R.eax >>> 0)); // 576499: push eax
        R.push((R.ebx >>> 0)); // 57649a: push ebx
        R.push((R.ebx >>> 0)); // 57649b: push ebx
        R.push(0x9c43e8); // 57649c: push 0x9c43e8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5764a1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5764a6: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 5764a9: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 5764b0: lea edx, [esp + 0x14]
        R.push(0x1b5); // 5764b4: push 0x1b5
        R.push((R.ecx >>> 0)); // 5764b9: push ecx
        pc = 0x5764ba; continue;
      case 0x5764ba:
        R.push((R.edx >>> 0)); // 5764ba: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5764bb: call 0x90d130
        R.push((R.eax >>> 0)); // 5764c0: push eax
        R.push(0x9870e8); // 5764c1: push 0x9870e8
        R.push(0xae24d0); // 5764c6: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5764cb: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5764d0: push ebx
        R.push(0xae24d0); // 5764d1: push 0xae24d0
        R.push(0x9870e0); // 5764d6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5764db: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5764e0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5764e3: mov dword ptr [0xb67a34], ebx
        pc = 0x5764e9; continue;
      case 0x5764e9:
        R.edi = (R.pop()) | 0; // 5764e9: pop edi
        R.esi = (R.pop()) | 0; // 5764ea: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5764eb: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5764ed: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 5764ee: add esp, 0x208
        return R.ret(4); // 5764f4: ret 0x10
      case 0x5764f7:
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 5764f7: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 5764fb: push eax
        R.push((R.ebx >>> 0)); // 5764fc: push ebx
        R.push(0x1); // 5764fd: push 1
        R.push(0x4); // 5764ff: push 4
        R.push(0x7); // 576501: push 7
        R.push((R.ebx >>> 0)); // 576503: push ebx
        R.push((R.esi >>> 0)); // 576504: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 576505: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 57650a: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 57650e: push ebx
        R.push((R.ecx >>> 0)); // 57650f: push ecx
        R.push(0x1); // 576510: push 1
        R.push(0x5); // 576512: push 5
        R.push(0x1); // 576514: push 1
        R.push(0x4); // 576516: push 4
        R.push(0xc); // 576518: push 0xc
        R.push((R.ebx >>> 0)); // 57651a: push ebx
        R.push((R.esi >>> 0)); // 57651b: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 57651c: call 0x521eb0
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0x82); // 576521: mov word ptr [esi + 7], 0x82
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 576527: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57652b: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x204); // 57652f: mov word ptr [esi + 0xd], 0x204
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0x5); // 576535: mov byte ptr [esi + 0x17], 5
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, 0x4); // 576539: mov word ptr [esi + 0x18], 4
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x2); // 57653f: mov word ptr [esi + 0x1a], 2
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, 0x4); // 576545: mov word ptr [esi + 0x1c], 4
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, 0x3); // 57654b: mov word ptr [esi + 0xf], 3
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 576551: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 576555: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x2); // 576558: mov byte ptr [esi + 0x21], 2
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0x4); // 57655c: mov byte ptr [esi + 0x22], 4
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 576560: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 576563: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 576566: mov dword ptr [esi + 0x64], ebx
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 576569: movsx edx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57656d: add esp, 0x40
        R.push((R.edx >>> 0)); // 576570: push edx
        R.push(0x3); // 576571: push 3
        R.push(0x1); // 576573: push 1
        R.push(0x4); // 576575: push 4
        R.push(0x11); // 576577: push 0x11
        R.push(0x1); // 576579: push 1
        R.push((R.esi >>> 0)); // 57657b: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 57657c: call 0x521e60
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 576581: movsx eax, word ptr [edi + 0x40]
        R.push(0x4); // 576585: push 4
        R.edi = (0x1) | 0; // 576587: mov edi, 1
        R.push((R.eax >>> 0)); // 57658c: push eax
        R.push((R.edi >>> 0)); // 57658d: push edi
        R.push(0x6); // 57658e: push 6
        R.push((R.edi >>> 0)); // 576590: push edi
        R.push(0x4); // 576591: push 4
        R.push(0x1b); // 576593: push 0x1b
        R.push((R.edi >>> 0)); // 576595: push edi
        R.push((R.esi >>> 0)); // 576596: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 576597: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57659c: add esp, 0x40
        R.m.w16(((R.esi + 0x71) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 57659f: mov word ptr [esi + 0x71], di
        R.m.w16(((R.esi + 0x82) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5765a3: mov word ptr [esi + 0x82], di
        R.m.w16(((R.esi + 0x6f) | 0) >>> 0, 0x96); // 5765aa: mov word ptr [esi + 0x6f], 0x96
        R.m.w16(((R.esi + 0x73) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5765b0: mov word ptr [esi + 0x73], bx
        R.m.w16(((R.esi + 0x75) | 0) >>> 0, 0x3); // 5765b4: mov word ptr [esi + 0x75], 3
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, 0x5); // 5765ba: mov byte ptr [esi + 0x7f], 5
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, 0x2); // 5765be: mov word ptr [esi + 0x80], 2
        R.m.w16(((R.esi + 0x84) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5765c7: mov word ptr [esi + 0x84], bx
        R.m.w16(((R.esi + 0x77) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5765ce: mov word ptr [esi + 0x77], bx
        R.m.w16(((R.esi + 0x86) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5765d2: mov word ptr [esi + 0x86], bx
        R.m.w8(((R.esi + 0x88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5765d9: mov byte ptr [esi + 0x88], bl
        R.m.w8(((R.esi + 0x89) | 0) >>> 0, 0x1); // 5765df: mov byte ptr [esi + 0x89], 1
        R.m.w8(((R.esi + 0x8a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5765e6: mov byte ptr [esi + 0x8a], bl
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.ebx >>> 0)); // 5765ec: mov dword ptr [esi + 0xc4], ebx
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 5765f2: mov dword ptr [esi + 0xc8], ebx
        R.m.w32(((R.esi + 0xcc) | 0) >>> 0, (R.ebx >>> 0)); // 5765f8: mov dword ptr [esi + 0xcc], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 5765fe: mov eax, esi
        R.edi = (R.pop()) | 0; // 576600: pop edi
        R.esi = (R.pop()) | 0; // 576601: pop esi
        R.ebx = (R.pop()) | 0; // 576602: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 576603: add esp, 0x208
        return R.ret(4); // 576609: ret 0x10
      default: throw new Error(`f_5757a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
