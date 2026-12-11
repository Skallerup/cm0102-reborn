// 0x5ca4f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5cb9b0=6tc, 5cc510=129t, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ca4f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ca4f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5ca4f0:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 5ca4f0: sub esp, 0x204
        R.push((R.esi >>> 0)); // 5ca4f6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5ca4f7: mov esi, ecx
        R.push((R.edi >>> 0)); // 5ca4f9: push edi
        R.push(0xfa0); // 5ca4fa: push 0xfa0
        R.m.w32(((R.esi + 0x34f0) | 0) >>> 0, 0xc8); // 5ca4ff: mov dword ptr [esi + 0x34f0], 0xc8
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5ca509: call 0x944e46
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5ca50e: xor edi, edi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ca510: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5ca513: cmp eax, edi
        R.m.w32(((R.esi + 0x34ec) | 0) >>> 0, (R.eax >>> 0)); // 5ca515: mov dword ptr [esi + 0x34ec], eax
        if (!R.zf) { pc = 0x5ca588; continue; } // 5ca51b: jne 0x5ca588
        pc = 0x5ca51d; continue;
      case 0x5ca51d:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 5ca51d: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 5ca521: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 5ca528: push eax
        R.push((R.ecx >>> 0)); // 5ca529: push ecx
        R.push((R.edi >>> 0)); // 5ca52a: push edi
        R.push((R.edi >>> 0)); // 5ca52b: push edi
        R.push(0x9cd0a0); // 5ca52c: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ca531: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ca536: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 5ca539: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 5ca53d: lea eax, [esp + 0x10c]
        R.push(0x15d5); // 5ca544: push 0x15d5
        R.push((R.edx >>> 0)); // 5ca549: push edx
        R.push((R.eax >>> 0)); // 5ca54a: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ca54b: call 0x90d130
        R.push((R.eax >>> 0)); // 5ca550: push eax
        R.push(0x9870e8); // 5ca551: push 0x9870e8
        R.push(0xae24d0); // 5ca556: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ca55b: call 0x944c9f
        R.push((R.edi >>> 0)); // 5ca560: push edi
        R.push(0xae24d0); // 5ca561: push 0xae24d0
        R.push(0x9870e0); // 5ca566: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ca56b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ca570: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5ca573: mov dword ptr [0xb67a34], edi
        R.m.w32(((R.esi + 0x34f0) | 0) >>> 0, (R.edi >>> 0)); // 5ca579: mov dword ptr [esi + 0x34f0], edi
        R.edi = (R.pop()) | 0; // 5ca57f: pop edi
        R.esi = (R.pop()) | 0; // 5ca580: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 5ca581: add esp, 0x204
        return R.ret(0); // 5ca587: ret 
      case 0x5ca588:
        R.ecx = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca588: mov ecx, dword ptr [0x9cfa08]
        R.edx = (0xa) | 0; // 5ca58e: mov edx, 0xa
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 5ca593: or edi, 0xffffffff
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5ca596: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5ca599: mov byte ptr [eax + 1], dl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x9); // 5ca59c: mov byte ptr [eax + 2], 9
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x0); // 5ca5a0: mov byte ptr [eax + 0xb], 0
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 5ca5a4: mov dword ptr [eax + 0xc], ecx
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5ca5a7: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca5aa: mov eax, dword ptr [esi + 0x34ec]
        R.ecx = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca5b0: mov ecx, dword ptr [0x9cfa08]
        R.eax = (R.add((R.eax >>> 0), 0x14, 32)) | 0; // 5ca5b6: add eax, 0x14
        R.push((R.ebx >>> 0)); // 5ca5b9: push ebx
        R.push((R.ebp >>> 0)); // 5ca5ba: push ebp
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5ca5bb: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x12); // 5ca5be: mov byte ptr [eax + 1], 0x12
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5ca5c2: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x0); // 5ca5c5: mov byte ptr [eax + 0xb], 0
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 5ca5c9: mov dword ptr [eax + 0xc], ecx
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5ca5cc: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca5cf: mov eax, dword ptr [esi + 0x34ec]
        R.ebx = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca5d5: mov ebx, dword ptr [0x9cfa08]
        R.eax = (R.add((R.eax >>> 0), 0x28, 32)) | 0; // 5ca5db: add eax, 0x28
        R.ecx = (0x6) | 0; // 5ca5de: mov ecx, 6
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ca5e3: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0xf); // 5ca5e5: mov byte ptr [eax + 1], 0xf
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0xb); // 5ca5e9: mov byte ptr [eax + 2], 0xb
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x0); // 5ca5ed: mov byte ptr [eax + 0xb], 0
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 5ca5f1: mov dword ptr [eax + 0xc], ebx
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5ca5f4: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca5f7: mov eax, dword ptr [esi + 0x34ec]
        R.ebx = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca5fd: mov ebx, dword ptr [0x9cfa08]
        R.eax = (R.add((R.eax >>> 0), 0x3c, 32)) | 0; // 5ca603: add eax, 0x3c
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ca606: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0xc); // 5ca608: mov byte ptr [eax + 1], 0xc
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x0); // 5ca60c: mov byte ptr [eax + 2], 0
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5ca610: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 5ca614: mov dword ptr [eax + 0xc], ebx
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5ca617: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca61a: mov eax, dword ptr [esi + 0x34ec]
        R.ebx = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca620: mov ebx, dword ptr [0x9cfa08]
        R.eax = (R.add((R.eax >>> 0), 0x50, 32)) | 0; // 5ca626: add eax, 0x50
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ca629: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x18); // 5ca62b: mov byte ptr [eax + 1], 0x18
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x1); // 5ca62f: mov byte ptr [eax + 2], 1
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5ca633: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 5ca637: mov dword ptr [eax + 0xc], ebx
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5ca63a: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca63d: mov eax, dword ptr [esi + 0x34ec]
        R.ebx = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca643: mov ebx, dword ptr [0x9cfa08]
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 5ca649: add eax, 0x64
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5ca64c: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x18); // 5ca64f: mov byte ptr [eax + 1], 0x18
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x2); // 5ca653: mov byte ptr [eax + 2], 2
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5ca657: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 5ca65b: mov dword ptr [eax + 0xc], ebx
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5ca65e: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca661: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca667: mov ebp, dword ptr [0x9cfa08]
        R.eax = (R.add((R.eax >>> 0), 0x78, 32)) | 0; // 5ca66d: add eax, 0x78
        R.ebx = (0x3) | 0; // 5ca670: mov ebx, 3
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5ca675: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x1c); // 5ca678: mov byte ptr [eax + 1], 0x1c
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5ca67c: mov byte ptr [eax + 2], bl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5ca67f: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5ca683: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5ca686: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca689: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca68f: mov ebp, dword ptr [0x9cfa08]
        R.eax = (R.add((R.eax >>> 0), 0x8c, 32)) | 0; // 5ca695: add eax, 0x8c
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5ca69a: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x9); // 5ca69d: mov byte ptr [eax + 1], 9
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x5); // 5ca6a1: mov byte ptr [eax + 2], 5
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5ca6a5: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5ca6a9: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5ca6ac: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca6af: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca6b5: mov ebp, dword ptr [0x9cfa08]
        R.eax = (R.add((R.eax >>> 0), 0xa0, 32)) | 0; // 5ca6bb: add eax, 0xa0
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ca6c0: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x18); // 5ca6c2: mov byte ptr [eax + 1], 0x18
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ca6c6: mov byte ptr [eax + 2], cl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5ca6c9: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5ca6cd: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5ca6d0: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca6d3: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca6d9: mov ebp, dword ptr [0x9cfa08]
        R.eax = (R.add((R.eax >>> 0), 0xb4, 32)) | 0; // 5ca6df: add eax, 0xb4
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5ca6e4: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x12); // 5ca6e7: mov byte ptr [eax + 1], 0x12
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x7); // 5ca6eb: mov byte ptr [eax + 2], 7
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5ca6ef: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5ca6f3: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5ca6f6: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca6f9: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca6ff: mov ebp, dword ptr [0x9cfa08]
        R.eax = (R.add((R.eax >>> 0), 0xc8, 32)) | 0; // 5ca705: add eax, 0xc8
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5ca70a: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x9); // 5ca70d: mov byte ptr [eax + 1], 9
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x9); // 5ca711: mov byte ptr [eax + 2], 9
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5ca715: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5ca719: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5ca71c: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((0x9cf77c) | 0) >>> 0)) | 0; // 5ca71f: mov eax, dword ptr [0x9cf77c]
        R.ebp = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca724: mov ebp, dword ptr [0x9cfa08]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5ca72a: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca72e: mov eax, dword ptr [esi + 0x34ec]
        R.eax = (R.add((R.eax >>> 0), 0xdc, 32)) | 0; // 5ca734: add eax, 0xdc
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5ca739: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ca73c: mov ebp, dword ptr [esp + 0x10]
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5ca740: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x1); // 5ca743: mov byte ptr [eax + 1], 1
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x5); // 5ca747: mov byte ptr [eax + 2], 5
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x2); // 5ca74b: mov byte ptr [eax + 0xb], 2
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5ca74f: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf77c) | 0) >>> 0)) | 0; // 5ca752: mov eax, dword ptr [0x9cf77c]
        R.ebp = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca757: mov ebp, dword ptr [0x9cfa08]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5ca75d: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca761: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0xfc) | 0) >>> 0, (R.ebp >>> 0)); // 5ca767: mov dword ptr [eax + 0xfc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ca76d: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0xf0, 32)) | 0; // 5ca771: add eax, 0xf0
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5ca776: mov dword ptr [eax + 0x10], ebp
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5ca779: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0xf); // 5ca77c: mov byte ptr [eax + 1], 0xf
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x5); // 5ca780: mov byte ptr [eax + 2], 5
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x2); // 5ca784: mov byte ptr [eax + 0xb], 2
        R.eax = (R.m.u32(((0x9cf77c) | 0) >>> 0)) | 0; // 5ca788: mov eax, dword ptr [0x9cf77c]
        R.ebp = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca78d: mov ebp, dword ptr [0x9cfa08]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5ca793: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca797: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x110) | 0) >>> 0, (R.ebp >>> 0)); // 5ca79d: mov dword ptr [eax + 0x110], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ca7a3: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x104, 32)) | 0; // 5ca7a7: add eax, 0x104
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ca7ac: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x1); // 5ca7ae: mov byte ptr [eax + 1], 1
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x9); // 5ca7b2: mov byte ptr [eax + 2], 9
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x2); // 5ca7b6: mov byte ptr [eax + 0xb], 2
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5ca7ba: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf77c) | 0) >>> 0)) | 0; // 5ca7bd: mov eax, dword ptr [0x9cf77c]
        R.ebp = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca7c2: mov ebp, dword ptr [0x9cfa08]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5ca7c8: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca7cc: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x124) | 0) >>> 0, (R.ebp >>> 0)); // 5ca7d2: mov dword ptr [eax + 0x124], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ca7d8: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x118, 32)) | 0; // 5ca7dc: add eax, 0x118
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ca7e1: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5ca7e3: mov byte ptr [eax + 1], dl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5ca7e6: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x2); // 5ca7e9: mov byte ptr [eax + 0xb], 2
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5ca7ed: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf77c) | 0) >>> 0)) | 0; // 5ca7f0: mov eax, dword ptr [0x9cf77c]
        R.ebp = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca7f5: mov ebp, dword ptr [0x9cfa08]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5ca7fb: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca7ff: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x138) | 0) >>> 0, (R.ebp >>> 0)); // 5ca805: mov dword ptr [eax + 0x138], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ca80b: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x12c, 32)) | 0; // 5ca80f: add eax, 0x12c
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ca814: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0xc); // 5ca816: mov byte ptr [eax + 1], 0xc
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x0); // 5ca81a: mov byte ptr [eax + 2], 0
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5ca81e: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5ca821: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf77c) | 0) >>> 0)) | 0; // 5ca824: mov eax, dword ptr [0x9cf77c]
        R.ebp = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca829: mov ebp, dword ptr [0x9cfa08]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5ca82f: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca833: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x14c) | 0) >>> 0, (R.ebp >>> 0)); // 5ca839: mov dword ptr [eax + 0x14c], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ca83f: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x140, 32)) | 0; // 5ca843: add eax, 0x140
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ca848: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x18); // 5ca84a: mov byte ptr [eax + 1], 0x18
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x1); // 5ca84e: mov byte ptr [eax + 2], 1
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5ca852: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5ca855: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf77c) | 0) >>> 0)) | 0; // 5ca858: mov eax, dword ptr [0x9cf77c]
        R.ebp = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca85d: mov ebp, dword ptr [0x9cfa08]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5ca863: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca867: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x160) | 0) >>> 0, (R.ebp >>> 0)); // 5ca86d: mov dword ptr [eax + 0x160], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ca873: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x154, 32)) | 0; // 5ca877: add eax, 0x154
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5ca87c: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x5); // 5ca87f: mov byte ptr [eax + 1], 5
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5ca883: mov byte ptr [eax + 2], bl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5ca886: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5ca889: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf77c) | 0) >>> 0)) | 0; // 5ca88c: mov eax, dword ptr [0x9cf77c]
        R.ebp = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca891: mov ebp, dword ptr [0x9cfa08]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5ca897: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca89b: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x174) | 0) >>> 0, (R.ebp >>> 0)); // 5ca8a1: mov dword ptr [eax + 0x174], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ca8a7: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x168, 32)) | 0; // 5ca8ab: add eax, 0x168
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ca8b0: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x1b); // 5ca8b2: mov byte ptr [eax + 1], 0x1b
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5ca8b6: mov byte ptr [eax + 2], bl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5ca8b9: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5ca8bc: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf77c) | 0) >>> 0)) | 0; // 5ca8bf: mov eax, dword ptr [0x9cf77c]
        R.ebp = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca8c4: mov ebp, dword ptr [0x9cfa08]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5ca8ca: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca8ce: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x188) | 0) >>> 0, (R.ebp >>> 0)); // 5ca8d4: mov dword ptr [eax + 0x188], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ca8da: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x17c, 32)) | 0; // 5ca8de: add eax, 0x17c
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5ca8e3: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x7); // 5ca8e6: mov byte ptr [eax + 1], 7
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x5); // 5ca8ea: mov byte ptr [eax + 2], 5
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5ca8ee: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5ca8f1: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf77c) | 0) >>> 0)) | 0; // 5ca8f4: mov eax, dword ptr [0x9cf77c]
        R.ebp = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca8f9: mov ebp, dword ptr [0x9cfa08]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5ca8ff: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca903: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x19c) | 0) >>> 0, (R.ebp >>> 0)); // 5ca909: mov dword ptr [eax + 0x19c], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ca90f: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x190, 32)) | 0; // 5ca913: add eax, 0x190
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ca918: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x18); // 5ca91a: mov byte ptr [eax + 1], 0x18
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ca91e: mov byte ptr [eax + 2], cl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5ca921: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5ca924: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf77c) | 0) >>> 0)) | 0; // 5ca927: mov eax, dword ptr [0x9cf77c]
        R.ebp = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca92c: mov ebp, dword ptr [0x9cfa08]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5ca932: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca936: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x1b0) | 0) >>> 0, (R.ebp >>> 0)); // 5ca93c: mov dword ptr [eax + 0x1b0], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ca942: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x1a4, 32)) | 0; // 5ca946: add eax, 0x1a4
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ca94b: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x11); // 5ca94d: mov byte ptr [eax + 1], 0x11
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x7); // 5ca951: mov byte ptr [eax + 2], 7
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5ca955: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5ca958: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf77c) | 0) >>> 0)) | 0; // 5ca95b: mov eax, dword ptr [0x9cf77c]
        R.ebp = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca960: mov ebp, dword ptr [0x9cfa08]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5ca966: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca96a: mov eax, dword ptr [esi + 0x34ec]
        R.m.w8(((R.eax + 0x1b8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ca970: mov byte ptr [eax + 0x1b8], cl
        R.eax = (R.add((R.eax >>> 0), 0x1b8, 32)) | 0; // 5ca976: add eax, 0x1b8
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x1c); // 5ca97b: mov byte ptr [eax + 1], 0x1c
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x8); // 5ca97f: mov byte ptr [eax + 2], 8
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5ca983: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ca986: mov ebp, dword ptr [esp + 0x10]
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5ca98a: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5ca98d: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf77c) | 0) >>> 0)) | 0; // 5ca990: mov eax, dword ptr [0x9cf77c]
        R.ebp = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 5ca995: mov ebp, dword ptr [0x9cfa08]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5ca99b: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca99f: mov eax, dword ptr [esi + 0x34ec]
        R.eax = (R.add((R.eax >>> 0), 0x1cc, 32)) | 0; // 5ca9a5: add eax, 0x1cc
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5ca9aa: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ca9ad: mov ebp, dword ptr [esp + 0x10]
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5ca9b1: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x14); // 5ca9b4: mov byte ptr [eax + 1], 0x14
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x9); // 5ca9b8: mov byte ptr [eax + 2], 9
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5ca9bc: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5ca9bf: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca9c2: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 5ca9c8: mov ebp, dword ptr [0x9cfa1c]
        R.eax = (R.add((R.eax >>> 0), 0x1e0, 32)) | 0; // 5ca9ce: add eax, 0x1e0
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5ca9d3: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x10); // 5ca9d6: mov byte ptr [eax + 1], 0x10
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x7); // 5ca9da: mov byte ptr [eax + 2], 7
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x0); // 5ca9de: mov byte ptr [eax + 0xb], 0
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5ca9e2: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5ca9e5: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5ca9e8: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 5ca9ee: mov ebp, dword ptr [0x9cfa1c]
        R.eax = (R.add((R.eax >>> 0), 0x1f4, 32)) | 0; // 5ca9f4: add eax, 0x1f4
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5ca9f9: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ca9fc: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x8); // 5ca9ff: mov byte ptr [eax + 2], 8
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x0); // 5caa03: mov byte ptr [eax + 0xb], 0
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5caa07: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5caa0a: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5caa0d: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 5caa13: mov ebp, dword ptr [0x9cfa1c]
        R.eax = (R.add((R.eax >>> 0), 0x208, 32)) | 0; // 5caa19: add eax, 0x208
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5caa1e: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x7); // 5caa21: mov byte ptr [eax + 1], 7
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x9); // 5caa25: mov byte ptr [eax + 2], 9
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x0); // 5caa29: mov byte ptr [eax + 0xb], 0
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5caa2d: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5caa30: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5caa33: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 5caa39: mov ebp, dword ptr [0x9cfa1c]
        R.eax = (R.add((R.eax >>> 0), 0x21c, 32)) | 0; // 5caa3f: add eax, 0x21c
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5caa44: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0xf); // 5caa47: mov byte ptr [eax + 1], 0xf
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5caa4b: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x0); // 5caa4e: mov byte ptr [eax + 0xb], 0
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5caa52: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5caa55: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5caa58: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 5caa5e: mov ebp, dword ptr [0x9cfa1c]
        R.eax = (R.add((R.eax >>> 0), 0x230, 32)) | 0; // 5caa64: add eax, 0x230
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5caa69: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x1d); // 5caa6c: mov byte ptr [eax + 1], 0x1d
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x2); // 5caa70: mov byte ptr [eax + 2], 2
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5caa74: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5caa78: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5caa7b: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5caa7e: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 5caa84: mov ebp, dword ptr [0x9cfa1c]
        R.eax = (R.add((R.eax >>> 0), 0x244, 32)) | 0; // 5caa8a: add eax, 0x244
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5caa8f: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x1a); // 5caa92: mov byte ptr [eax + 1], 0x1a
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5caa96: mov byte ptr [eax + 2], bl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5caa99: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5caa9d: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5caaa0: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5caaa3: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 5caaa9: mov ebp, dword ptr [0x9cfa1c]
        R.eax = (R.add((R.eax >>> 0), 0x258, 32)) | 0; // 5caaaf: add eax, 0x258
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5caab4: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x10); // 5caab7: mov byte ptr [eax + 1], 0x10
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x7); // 5caabb: mov byte ptr [eax + 2], 7
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5caabf: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5caac3: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5caac6: mov dword ptr [eax + 0x10], edi
        R.ebp = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 5caac9: mov ebp, dword ptr [0x9cfa1c]
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5caacf: mov eax, dword ptr [esi + 0x34ec]
        R.eax = (R.add((R.eax >>> 0), 0x26c, 32)) | 0; // 5caad5: add eax, 0x26c
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5caada: mov dword ptr [eax + 0xc], ebp
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5caadd: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5caae0: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x8); // 5caae3: mov byte ptr [eax + 2], 8
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5caae7: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5caaeb: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5caaee: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 5caaf4: mov ebp, dword ptr [0x9cfa1c]
        R.eax = (R.add((R.eax >>> 0), 0x280, 32)) | 0; // 5caafa: add eax, 0x280
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5caaff: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x7); // 5cab02: mov byte ptr [eax + 1], 7
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x9); // 5cab06: mov byte ptr [eax + 2], 9
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5cab0a: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cab0e: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cab11: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((0x9cf778) | 0) >>> 0)) | 0; // 5cab14: mov eax, dword ptr [0x9cf778]
        R.ebp = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 5cab19: mov ebp, dword ptr [0x9cfa1c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cab1f: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cab23: mov eax, dword ptr [esi + 0x34ec]
        R.eax = (R.add((R.eax >>> 0), 0x294, 32)) | 0; // 5cab29: add eax, 0x294
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cab2e: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cab31: mov ebp, dword ptr [esp + 0x10]
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cab35: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x1a); // 5cab38: mov byte ptr [eax + 1], 0x1a
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cab3c: mov byte ptr [eax + 2], bl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x2); // 5cab3f: mov byte ptr [eax + 0xb], 2
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cab43: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf778) | 0) >>> 0)) | 0; // 5cab46: mov eax, dword ptr [0x9cf778]
        R.ebp = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 5cab4b: mov ebp, dword ptr [0x9cfa1c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cab51: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cab55: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x2b4) | 0) >>> 0, (R.ebp >>> 0)); // 5cab5b: mov dword ptr [eax + 0x2b4], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cab61: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x2a8, 32)) | 0; // 5cab65: add eax, 0x2a8
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cab6a: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x1a); // 5cab6c: mov byte ptr [eax + 1], 0x1a
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cab70: mov byte ptr [eax + 2], cl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x2); // 5cab73: mov byte ptr [eax + 0xb], 2
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cab77: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf778) | 0) >>> 0)) | 0; // 5cab7a: mov eax, dword ptr [0x9cf778]
        R.ebp = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 5cab7f: mov ebp, dword ptr [0x9cfa1c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cab85: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cab89: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x2c8) | 0) >>> 0, (R.ebp >>> 0)); // 5cab8f: mov dword ptr [eax + 0x2c8], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cab95: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x2bc, 32)) | 0; // 5cab99: add eax, 0x2bc
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cab9e: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5caba1: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x8); // 5caba4: mov byte ptr [eax + 2], 8
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x2); // 5caba8: mov byte ptr [eax + 0xb], 2
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cabac: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf778) | 0) >>> 0)) | 0; // 5cabaf: mov eax, dword ptr [0x9cf778]
        R.ebp = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 5cabb4: mov ebp, dword ptr [0x9cfa1c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cabba: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cabbe: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x2dc) | 0) >>> 0, (R.ebp >>> 0)); // 5cabc4: mov dword ptr [eax + 0x2dc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cabca: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x2d0, 32)) | 0; // 5cabce: add eax, 0x2d0
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5cabd3: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x7); // 5cabd6: mov byte ptr [eax + 1], 7
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x9); // 5cabda: mov byte ptr [eax + 2], 9
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x2); // 5cabde: mov byte ptr [eax + 0xb], 2
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cabe2: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf778) | 0) >>> 0)) | 0; // 5cabe5: mov eax, dword ptr [0x9cf778]
        R.ebp = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 5cabea: mov ebp, dword ptr [0x9cfa1c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cabf0: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cabf4: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x2f0) | 0) >>> 0, (R.ebp >>> 0)); // 5cabfa: mov dword ptr [eax + 0x2f0], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cac00: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x2e4, 32)) | 0; // 5cac04: add eax, 0x2e4
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cac09: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0xf); // 5cac0c: mov byte ptr [eax + 1], 0xf
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5cac10: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x2); // 5cac13: mov byte ptr [eax + 0xb], 2
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cac17: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf778) | 0) >>> 0)) | 0; // 5cac1a: mov eax, dword ptr [0x9cf778]
        R.ebp = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 5cac1f: mov ebp, dword ptr [0x9cfa1c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cac25: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cac29: mov eax, dword ptr [esi + 0x34ec]
        R.eax = (R.add((R.eax >>> 0), 0x2f8, 32)) | 0; // 5cac2f: add eax, 0x2f8
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cac34: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cac37: mov ebp, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cac3b: mov dword ptr [eax + 0x10], ebp
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cac3e: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x1a); // 5cac41: mov byte ptr [eax + 1], 0x1a
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cac45: mov byte ptr [eax + 2], bl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cac48: mov byte ptr [eax + 0xb], bl
        R.eax = (R.m.u32(((0x9cf778) | 0) >>> 0)) | 0; // 5cac4b: mov eax, dword ptr [0x9cf778]
        R.ebp = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 5cac50: mov ebp, dword ptr [0x9cfa1c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cac56: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cac5a: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x318) | 0) >>> 0, (R.ebp >>> 0)); // 5cac60: mov dword ptr [eax + 0x318], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cac66: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x30c, 32)) | 0; // 5cac6a: add eax, 0x30c
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cac6f: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x4); // 5cac71: mov byte ptr [eax + 1], 4
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x5); // 5cac75: mov byte ptr [eax + 2], 5
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cac79: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cac7c: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf778) | 0) >>> 0)) | 0; // 5cac7f: mov eax, dword ptr [0x9cf778]
        R.ebp = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 5cac84: mov ebp, dword ptr [0x9cfa1c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cac8a: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cac8e: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x32c) | 0) >>> 0, (R.ebp >>> 0)); // 5cac94: mov dword ptr [eax + 0x32c], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cac9a: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x320, 32)) | 0; // 5cac9e: add eax, 0x320
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5caca3: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x1a); // 5caca5: mov byte ptr [eax + 1], 0x1a
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5caca9: mov byte ptr [eax + 2], cl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cacac: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cacaf: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf778) | 0) >>> 0)) | 0; // 5cacb2: mov eax, dword ptr [0x9cf778]
        R.ebp = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 5cacb7: mov ebp, dword ptr [0x9cfa1c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cacbd: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cacc1: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x340) | 0) >>> 0, (R.ebp >>> 0)); // 5cacc7: mov dword ptr [eax + 0x340], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5caccd: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x334, 32)) | 0; // 5cacd1: add eax, 0x334
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cacd6: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x10); // 5cacd9: mov byte ptr [eax + 1], 0x10
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x7); // 5cacdd: mov byte ptr [eax + 2], 7
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cace1: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cace4: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf778) | 0) >>> 0)) | 0; // 5cace7: mov eax, dword ptr [0x9cf778]
        R.ebp = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 5cacec: mov ebp, dword ptr [0x9cfa1c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cacf2: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cacf6: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x354) | 0) >>> 0, (R.ebp >>> 0)); // 5cacfc: mov dword ptr [eax + 0x354], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cad02: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x348, 32)) | 0; // 5cad06: add eax, 0x348
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cad0b: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cad0e: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x8); // 5cad11: mov byte ptr [eax + 2], 8
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cad15: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cad18: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf778) | 0) >>> 0)) | 0; // 5cad1b: mov eax, dword ptr [0x9cf778]
        R.ebp = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 5cad20: mov ebp, dword ptr [0x9cfa1c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cad26: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cad2a: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x368) | 0) >>> 0, (R.ebp >>> 0)); // 5cad30: mov dword ptr [eax + 0x368], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cad36: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x35c, 32)) | 0; // 5cad3a: add eax, 0x35c
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cad3f: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x7); // 5cad42: mov byte ptr [eax + 1], 7
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x9); // 5cad46: mov byte ptr [eax + 2], 9
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cad4a: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cad4d: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf778) | 0) >>> 0)) | 0; // 5cad50: mov eax, dword ptr [0x9cf778]
        R.ebp = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 5cad55: mov ebp, dword ptr [0x9cfa1c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cad5b: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cad5f: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x37c) | 0) >>> 0, (R.ebp >>> 0)); // 5cad65: mov dword ptr [eax + 0x37c], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cad6b: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x370, 32)) | 0; // 5cad6f: add eax, 0x370
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cad74: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0xf); // 5cad77: mov byte ptr [eax + 1], 0xf
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5cad7b: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cad7e: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cad81: mov dword ptr [eax + 0x10], ebp
        R.ebp = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 5cad84: mov ebp, dword ptr [0x9cfa18]
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cad8a: mov eax, dword ptr [esi + 0x34ec]
        R.eax = (R.add((R.eax >>> 0), 0x384, 32)) | 0; // 5cad90: add eax, 0x384
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5cad95: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5cad98: mov byte ptr [eax + 1], dl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x9); // 5cad9b: mov byte ptr [eax + 2], 9
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x0); // 5cad9f: mov byte ptr [eax + 0xb], 0
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cada3: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cada6: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cada9: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 5cadaf: mov ebp, dword ptr [0x9cfa18]
        R.eax = (R.add((R.eax >>> 0), 0x398, 32)) | 0; // 5cadb5: add eax, 0x398
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cadba: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x12); // 5cadbd: mov byte ptr [eax + 1], 0x12
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5cadc1: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x0); // 5cadc4: mov byte ptr [eax + 0xb], 0
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cadc8: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cadcb: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cadce: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 5cadd4: mov ebp, dword ptr [0x9cfa18]
        R.eax = (R.add((R.eax >>> 0), 0x3ac, 32)) | 0; // 5cadda: add eax, 0x3ac
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5caddf: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0xf); // 5cade1: mov byte ptr [eax + 1], 0xf
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0xb); // 5cade5: mov byte ptr [eax + 2], 0xb
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x0); // 5cade9: mov byte ptr [eax + 0xb], 0
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5caded: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cadf0: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cadf3: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 5cadf9: mov ebp, dword ptr [0x9cfa18]
        R.eax = (R.add((R.eax >>> 0), 0x3c0, 32)) | 0; // 5cadff: add eax, 0x3c0
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cae04: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5cae06: mov byte ptr [eax + 1], dl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x0); // 5cae09: mov byte ptr [eax + 2], 0
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5cae0d: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cae11: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cae14: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cae17: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 5cae1d: mov ebp, dword ptr [0x9cfa18]
        R.eax = (R.add((R.eax >>> 0), 0x3d4, 32)) | 0; // 5cae23: add eax, 0x3d4
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cae28: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x18); // 5cae2b: mov byte ptr [eax + 1], 0x18
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x2); // 5cae2f: mov byte ptr [eax + 2], 2
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5cae33: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cae37: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cae3a: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cae3d: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 5cae43: mov ebp, dword ptr [0x9cfa18]
        R.eax = (R.add((R.eax >>> 0), 0x3e8, 32)) | 0; // 5cae49: add eax, 0x3e8
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cae4e: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x19); // 5cae50: mov byte ptr [eax + 1], 0x19
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cae54: mov byte ptr [eax + 2], cl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5cae57: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cae5b: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cae5e: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cae61: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 5cae67: mov ebp, dword ptr [0x9cfa18]
        R.eax = (R.add((R.eax >>> 0), 0x3fc, 32)) | 0; // 5cae6d: add eax, 0x3fc
        R.m.w8(((R.eax) | 0) >>> 0, 0x1); // 5cae72: mov byte ptr [eax], 1
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x7); // 5cae75: mov byte ptr [eax + 1], 7
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x8); // 5cae79: mov byte ptr [eax + 2], 8
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5cae7d: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cae81: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cae84: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cae87: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 5cae8d: mov ebp, dword ptr [0x9cfa18]
        R.eax = (R.add((R.eax >>> 0), 0x410, 32)) | 0; // 5cae93: add eax, 0x410
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5cae98: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x9); // 5cae9b: mov byte ptr [eax + 1], 9
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x9); // 5cae9f: mov byte ptr [eax + 2], 9
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5caea3: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5caea7: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5caeaa: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5caead: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 5caeb3: mov ebp, dword ptr [0x9cfa18]
        R.eax = (R.add((R.eax >>> 0), 0x424, 32)) | 0; // 5caeb9: add eax, 0x424
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5caebe: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x11); // 5caec1: mov byte ptr [eax + 1], 0x11
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5caec5: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5caec8: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5caecc: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5caecf: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((0x9cf76c) | 0) >>> 0)) | 0; // 5caed2: mov eax, dword ptr [0x9cf76c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5caed7: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5caedb: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 5caee1: mov ebp, dword ptr [0x9cfa18]
        R.eax = (R.add((R.eax >>> 0), 0x438, 32)) | 0; // 5caee7: add eax, 0x438
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5caeec: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5caeef: mov ebp, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5caef3: mov dword ptr [eax + 0x10], ebp
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5caef6: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5caef8: mov byte ptr [eax + 1], dl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0xb); // 5caefb: mov byte ptr [eax + 2], 0xb
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x2); // 5caeff: mov byte ptr [eax + 0xb], 2
        R.eax = (R.m.u32(((0x9cf76c) | 0) >>> 0)) | 0; // 5caf03: mov eax, dword ptr [0x9cf76c]
        R.ebp = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 5caf08: mov ebp, dword ptr [0x9cfa18]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5caf0e: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5caf12: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x458) | 0) >>> 0, (R.ebp >>> 0)); // 5caf18: mov dword ptr [eax + 0x458], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5caf1e: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x44c, 32)) | 0; // 5caf22: add eax, 0x44c
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5caf27: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x1); // 5caf29: mov byte ptr [eax + 1], 1
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x1); // 5caf2d: mov byte ptr [eax + 2], 1
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5caf31: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5caf34: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf76c) | 0) >>> 0)) | 0; // 5caf37: mov eax, dword ptr [0x9cf76c]
        R.ebp = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 5caf3c: mov ebp, dword ptr [0x9cfa18]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5caf42: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5caf46: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x46c) | 0) >>> 0, (R.ebp >>> 0)); // 5caf4c: mov dword ptr [eax + 0x46c], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5caf52: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x460, 32)) | 0; // 5caf56: add eax, 0x460
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5caf5b: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5caf5e: mov byte ptr [eax + 1], dl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5caf61: mov byte ptr [eax + 2], bl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5caf64: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5caf67: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf76c) | 0) >>> 0)) | 0; // 5caf6a: mov eax, dword ptr [0x9cf76c]
        R.ebp = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 5caf6f: mov ebp, dword ptr [0x9cfa18]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5caf75: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5caf79: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x480) | 0) >>> 0, (R.ebp >>> 0)); // 5caf7f: mov dword ptr [eax + 0x480], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5caf85: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x474, 32)) | 0; // 5caf89: add eax, 0x474
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5caf8e: mov dword ptr [eax + 0x10], ebp
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5caf91: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0xf); // 5caf94: mov byte ptr [eax + 1], 0xf
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5caf98: mov byte ptr [eax + 2], bl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5caf9b: mov byte ptr [eax + 0xb], bl
        R.eax = (R.m.u32(((0x9cf76c) | 0) >>> 0)) | 0; // 5caf9e: mov eax, dword ptr [0x9cf76c]
        R.ebp = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 5cafa3: mov ebp, dword ptr [0x9cfa18]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cafa9: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cafad: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x494) | 0) >>> 0, (R.ebp >>> 0)); // 5cafb3: mov dword ptr [eax + 0x494], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cafb9: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x488, 32)) | 0; // 5cafbd: add eax, 0x488
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5cafc2: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5cafc5: mov byte ptr [eax + 1], dl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cafc8: mov byte ptr [eax + 2], cl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cafcb: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cafce: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf76c) | 0) >>> 0)) | 0; // 5cafd1: mov eax, dword ptr [0x9cf76c]
        R.ebp = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 5cafd6: mov ebp, dword ptr [0x9cfa18]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cafdc: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cafe0: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x4a8) | 0) >>> 0, (R.ebp >>> 0)); // 5cafe6: mov dword ptr [eax + 0x4a8], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cafec: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x49c, 32)) | 0; // 5caff0: add eax, 0x49c
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5caff5: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x11); // 5caff8: mov byte ptr [eax + 1], 0x11
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x8); // 5caffc: mov byte ptr [eax + 2], 8
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb000: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb003: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf76c) | 0) >>> 0)) | 0; // 5cb006: mov eax, dword ptr [0x9cf76c]
        R.ebp = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 5cb00b: mov ebp, dword ptr [0x9cfa18]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb011: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb015: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x4bc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb01b: mov dword ptr [eax + 0x4bc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb021: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x4b0, 32)) | 0; // 5cb025: add eax, 0x4b0
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5cb02a: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x1d); // 5cb02d: mov byte ptr [eax + 1], 0x1d
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x9); // 5cb031: mov byte ptr [eax + 2], 9
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb035: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb038: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf76c) | 0) >>> 0)) | 0; // 5cb03b: mov eax, dword ptr [0x9cf76c]
        R.ebp = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 5cb040: mov ebp, dword ptr [0x9cfa18]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb046: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb04a: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x4d0) | 0) >>> 0, (R.ebp >>> 0)); // 5cb050: mov dword ptr [eax + 0x4d0], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb056: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x4c4, 32)) | 0; // 5cb05a: add eax, 0x4c4
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb05f: mov dword ptr [eax + 0x10], ebp
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5cb062: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x1d); // 5cb065: mov byte ptr [eax + 1], 0x1d
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5cb069: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb06c: mov byte ptr [eax + 0xb], bl
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb06f: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb075: mov ebp, dword ptr [0x9cfa10]
        R.eax = (R.add((R.eax >>> 0), 0x4d8, 32)) | 0; // 5cb07b: add eax, 0x4d8
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5cb080: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x18); // 5cb083: mov byte ptr [eax + 1], 0x18
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x2); // 5cb087: mov byte ptr [eax + 2], 2
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x0); // 5cb08b: mov byte ptr [eax + 0xb], 0
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb08f: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cb092: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb095: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb09b: mov ebp, dword ptr [0x9cfa10]
        R.eax = (R.add((R.eax >>> 0), 0x4ec, 32)) | 0; // 5cb0a1: add eax, 0x4ec
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cb0a6: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x19); // 5cb0a9: mov byte ptr [eax + 1], 0x19
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb0ad: mov byte ptr [eax + 2], bl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x0); // 5cb0b0: mov byte ptr [eax + 0xb], 0
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb0b4: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cb0b7: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((0x9cf784) | 0) >>> 0)) | 0; // 5cb0ba: mov eax, dword ptr [0x9cf784]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb0bf: mov ebp, dword ptr [0x9cfa10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb0c5: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb0c9: mov eax, dword ptr [esi + 0x34ec]
        R.eax = (R.add((R.eax >>> 0), 0x500, 32)) | 0; // 5cb0cf: add eax, 0x500
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb0d4: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb0d7: mov ebp, dword ptr [esp + 0x10]
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5cb0db: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x2); // 5cb0de: mov byte ptr [eax + 1], 2
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x8); // 5cb0e2: mov byte ptr [eax + 2], 8
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x0); // 5cb0e6: mov byte ptr [eax + 0xb], 0
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb0ea: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb0ed: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb0f3: mov ebp, dword ptr [0x9cfa10]
        R.eax = (R.add((R.eax >>> 0), 0x514, 32)) | 0; // 5cb0f9: add eax, 0x514
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cb0fe: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0xf); // 5cb101: mov byte ptr [eax + 1], 0xf
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5cb105: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x0); // 5cb108: mov byte ptr [eax + 0xb], 0
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb10c: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cb10f: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((0x9cf784) | 0) >>> 0)) | 0; // 5cb112: mov eax, dword ptr [0x9cf784]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb117: mov ebp, dword ptr [0x9cfa10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb11d: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb121: mov eax, dword ptr [esi + 0x34ec]
        R.eax = (R.add((R.eax >>> 0), 0x528, 32)) | 0; // 5cb127: add eax, 0x528
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb12c: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb12f: mov ebp, dword ptr [esp + 0x10]
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5cb133: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x7); // 5cb136: mov byte ptr [eax + 1], 7
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x9); // 5cb13a: mov byte ptr [eax + 2], 9
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x0); // 5cb13e: mov byte ptr [eax + 0xb], 0
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb142: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb145: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb14b: mov ebp, dword ptr [0x9cfa10]
        R.eax = (R.add((R.eax >>> 0), 0x53c, 32)) | 0; // 5cb151: add eax, 0x53c
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cb156: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0xf); // 5cb159: mov byte ptr [eax + 1], 0xf
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5cb15d: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5cb160: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb164: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cb167: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((0x9cf784) | 0) >>> 0)) | 0; // 5cb16a: mov eax, dword ptr [0x9cf784]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb16f: mov ebp, dword ptr [0x9cfa10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb175: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb179: mov eax, dword ptr [esi + 0x34ec]
        R.eax = (R.add((R.eax >>> 0), 0x550, 32)) | 0; // 5cb17f: add eax, 0x550
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5cb184: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x18); // 5cb187: mov byte ptr [eax + 1], 0x18
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x2); // 5cb18b: mov byte ptr [eax + 2], 2
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb18f: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb192: mov ebp, dword ptr [esp + 0x10]
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5cb196: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb19a: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf784) | 0) >>> 0)) | 0; // 5cb19d: mov eax, dword ptr [0x9cf784]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb1a2: mov ebp, dword ptr [0x9cfa10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb1a8: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb1ac: mov eax, dword ptr [esi + 0x34ec]
        R.eax = (R.add((R.eax >>> 0), 0x564, 32)) | 0; // 5cb1b2: add eax, 0x564
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb1b7: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb1ba: mov ebp, dword ptr [esp + 0x10]
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cb1be: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x19); // 5cb1c1: mov byte ptr [eax + 1], 0x19
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb1c5: mov byte ptr [eax + 2], bl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5cb1c8: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb1cc: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf784) | 0) >>> 0)) | 0; // 5cb1cf: mov eax, dword ptr [0x9cf784]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb1d4: mov ebp, dword ptr [0x9cfa10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb1da: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb1de: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x584) | 0) >>> 0, (R.ebp >>> 0)); // 5cb1e4: mov dword ptr [eax + 0x584], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb1ea: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x578, 32)) | 0; // 5cb1ee: add eax, 0x578
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cb1f3: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cb1f6: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x5); // 5cb1f9: mov byte ptr [eax + 2], 5
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5cb1fd: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb201: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf784) | 0) >>> 0)) | 0; // 5cb204: mov eax, dword ptr [0x9cf784]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb209: mov ebp, dword ptr [0x9cfa10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb20f: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb213: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x598) | 0) >>> 0, (R.ebp >>> 0)); // 5cb219: mov dword ptr [eax + 0x598], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb21f: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x58c, 32)) | 0; // 5cb223: add eax, 0x58c
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5cb228: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x2); // 5cb22b: mov byte ptr [eax + 1], 2
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x8); // 5cb22f: mov byte ptr [eax + 2], 8
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5cb233: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb237: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf784) | 0) >>> 0)) | 0; // 5cb23a: mov eax, dword ptr [0x9cf784]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb23f: mov ebp, dword ptr [0x9cfa10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb245: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb249: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x5ac) | 0) >>> 0, (R.ebp >>> 0)); // 5cb24f: mov dword ptr [eax + 0x5ac], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb255: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x5a0, 32)) | 0; // 5cb259: add eax, 0x5a0
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cb25e: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cb261: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x8); // 5cb264: mov byte ptr [eax + 2], 8
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5cb268: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb26c: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb26f: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb275: mov ebp, dword ptr [0x9cfa10]
        R.eax = (R.add((R.eax >>> 0), 0x5b4, 32)) | 0; // 5cb27b: add eax, 0x5b4
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5cb280: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x18); // 5cb283: mov byte ptr [eax + 1], 0x18
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x2); // 5cb287: mov byte ptr [eax + 2], 2
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x2); // 5cb28b: mov byte ptr [eax + 0xb], 2
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb28f: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cb292: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb295: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb29b: mov ebp, dword ptr [0x9cfa10]
        R.eax = (R.add((R.eax >>> 0), 0x5c8, 32)) | 0; // 5cb2a1: add eax, 0x5c8
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cb2a6: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x19); // 5cb2a9: mov byte ptr [eax + 1], 0x19
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb2ad: mov byte ptr [eax + 2], bl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x2); // 5cb2b0: mov byte ptr [eax + 0xb], 2
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb2b4: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cb2b7: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((0x9cf784) | 0) >>> 0)) | 0; // 5cb2ba: mov eax, dword ptr [0x9cf784]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb2bf: mov ebp, dword ptr [0x9cfa10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb2c5: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb2c9: mov eax, dword ptr [esi + 0x34ec]
        R.eax = (R.add((R.eax >>> 0), 0x5dc, 32)) | 0; // 5cb2cf: add eax, 0x5dc
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb2d4: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb2d7: mov ebp, dword ptr [esp + 0x10]
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5cb2db: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x7); // 5cb2de: mov byte ptr [eax + 1], 7
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x9); // 5cb2e2: mov byte ptr [eax + 2], 9
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x2); // 5cb2e6: mov byte ptr [eax + 0xb], 2
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb2ea: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb2ed: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb2f3: mov ebp, dword ptr [0x9cfa10]
        R.eax = (R.add((R.eax >>> 0), 0x5f0, 32)) | 0; // 5cb2f9: add eax, 0x5f0
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb2fe: mov dword ptr [eax + 0xc], ebp
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cb301: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0xf); // 5cb304: mov byte ptr [eax + 1], 0xf
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5cb308: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x2); // 5cb30b: mov byte ptr [eax + 0xb], 2
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cb30f: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb312: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb318: mov ebp, dword ptr [0x9cfa10]
        R.eax = (R.add((R.eax >>> 0), 0x604, 32)) | 0; // 5cb31e: add eax, 0x604
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cb323: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0xf); // 5cb326: mov byte ptr [eax + 1], 0xf
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5cb32a: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb32d: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb330: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cb333: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((0x9cf780) | 0) >>> 0)) | 0; // 5cb336: mov eax, dword ptr [0x9cf780]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb33b: mov ebp, dword ptr [0x9cfa10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb341: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb345: mov eax, dword ptr [esi + 0x34ec]
        R.eax = (R.add((R.eax >>> 0), 0x618, 32)) | 0; // 5cb34b: add eax, 0x618
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb350: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb353: mov ebp, dword ptr [esp + 0x10]
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5cb357: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x7); // 5cb35a: mov byte ptr [eax + 1], 7
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x9); // 5cb35e: mov byte ptr [eax + 2], 9
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x2); // 5cb362: mov byte ptr [eax + 0xb], 2
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb366: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf780) | 0) >>> 0)) | 0; // 5cb369: mov eax, dword ptr [0x9cf780]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb36e: mov ebp, dword ptr [0x9cfa10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb374: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb378: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x638) | 0) >>> 0, (R.ebp >>> 0)); // 5cb37e: mov dword ptr [eax + 0x638], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb384: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x62c, 32)) | 0; // 5cb388: add eax, 0x62c
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb38d: mov dword ptr [eax + 0x10], ebp
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5cb390: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x18); // 5cb393: mov byte ptr [eax + 1], 0x18
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x2); // 5cb397: mov byte ptr [eax + 2], 2
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb39b: mov byte ptr [eax + 0xb], bl
        R.eax = (R.m.u32(((0x9cf780) | 0) >>> 0)) | 0; // 5cb39e: mov eax, dword ptr [0x9cf780]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb3a3: mov ebp, dword ptr [0x9cfa10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb3a9: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb3ad: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x64c) | 0) >>> 0, (R.ebp >>> 0)); // 5cb3b3: mov dword ptr [eax + 0x64c], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb3b9: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x640, 32)) | 0; // 5cb3bd: add eax, 0x640
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cb3c2: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x19); // 5cb3c5: mov byte ptr [eax + 1], 0x19
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb3c9: mov byte ptr [eax + 2], bl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb3cc: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb3cf: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf780) | 0) >>> 0)) | 0; // 5cb3d2: mov eax, dword ptr [0x9cf780]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb3d7: mov ebp, dword ptr [0x9cfa10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb3dd: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb3e1: mov eax, dword ptr [esi + 0x34ec]
        R.m.w32(((R.eax + 0x660) | 0) >>> 0, (R.ebp >>> 0)); // 5cb3e7: mov dword ptr [eax + 0x660], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb3ed: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x654, 32)) | 0; // 5cb3f1: add eax, 0x654
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cb3f6: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cb3f9: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x5); // 5cb3fc: mov byte ptr [eax + 2], 5
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb400: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb403: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf780) | 0) >>> 0)) | 0; // 5cb406: mov eax, dword ptr [0x9cf780]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb40b: mov ebp, dword ptr [0x9cfa10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb411: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb415: mov eax, dword ptr [esi + 0x34ec]
        R.m.w8(((R.eax + 0x668) | 0) >>> 0, 0x5); // 5cb41b: mov byte ptr [eax + 0x668], 5
        R.eax = (R.add((R.eax >>> 0), 0x668, 32)) | 0; // 5cb422: add eax, 0x668
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x2); // 5cb427: mov byte ptr [eax + 1], 2
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x8); // 5cb42b: mov byte ptr [eax + 2], 8
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb42f: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb432: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb435: mov ebp, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb439: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf780) | 0) >>> 0)) | 0; // 5cb43c: mov eax, dword ptr [0x9cf780]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb441: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb445: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb44b: mov ebp, dword ptr [0x9cfa10]
        R.eax = (R.add((R.eax >>> 0), 0x67c, 32)) | 0; // 5cb451: add eax, 0x67c
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cb456: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cb459: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x8); // 5cb45c: mov byte ptr [eax + 2], 8
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb460: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb463: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb466: mov ebp, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb46a: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf780) | 0) >>> 0)) | 0; // 5cb46d: mov eax, dword ptr [0x9cf780]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5cb472: mov ebp, dword ptr [0x9cfa10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb478: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb47c: mov eax, dword ptr [esi + 0x34ec]
        R.m.w8(((R.eax + 0x690) | 0) >>> 0, 0x5); // 5cb482: mov byte ptr [eax + 0x690], 5
        R.eax = (R.add((R.eax >>> 0), 0x690, 32)) | 0; // 5cb489: add eax, 0x690
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x7); // 5cb48e: mov byte ptr [eax + 1], 7
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x9); // 5cb492: mov byte ptr [eax + 2], 9
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb496: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb499: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb49c: mov ebp, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb4a0: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb4a3: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 5cb4a9: mov ebp, dword ptr [0x9cfa14]
        R.eax = (R.add((R.eax >>> 0), 0x6a4, 32)) | 0; // 5cb4af: add eax, 0x6a4
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5cb4b4: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x19); // 5cb4b7: mov byte ptr [eax + 1], 0x19
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x7); // 5cb4bb: mov byte ptr [eax + 2], 7
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x0); // 5cb4bf: mov byte ptr [eax + 0xb], 0
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb4c3: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cb4c6: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb4c9: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 5cb4cf: mov ebp, dword ptr [0x9cfa14]
        R.eax = (R.add((R.eax >>> 0), 0x6b8, 32)) | 0; // 5cb4d5: add eax, 0x6b8
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cb4da: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x12); // 5cb4dd: mov byte ptr [eax + 1], 0x12
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5cb4e1: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x0); // 5cb4e4: mov byte ptr [eax + 0xb], 0
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb4e8: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cb4eb: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb4ee: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 5cb4f4: mov ebp, dword ptr [0x9cfa14]
        R.eax = (R.add((R.eax >>> 0), 0x6cc, 32)) | 0; // 5cb4fa: add eax, 0x6cc
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cb4ff: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0xf); // 5cb501: mov byte ptr [eax + 1], 0xf
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0xb); // 5cb505: mov byte ptr [eax + 2], 0xb
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x0); // 5cb509: mov byte ptr [eax + 0xb], 0
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb50d: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cb510: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb513: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 5cb519: mov ebp, dword ptr [0x9cfa14]
        R.eax = (R.add((R.eax >>> 0), 0x6e0, 32)) | 0; // 5cb51f: add eax, 0x6e0
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cb524: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5cb526: mov byte ptr [eax + 1], dl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x0); // 5cb529: mov byte ptr [eax + 2], 0
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5cb52d: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb531: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cb534: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb537: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 5cb53d: mov ebp, dword ptr [0x9cfa14]
        R.eax = (R.add((R.eax >>> 0), 0x6f4, 32)) | 0; // 5cb543: add eax, 0x6f4
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cb548: mov byte ptr [eax], cl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x17); // 5cb54a: mov byte ptr [eax + 1], 0x17
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x1); // 5cb54e: mov byte ptr [eax + 2], 1
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5cb552: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb556: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cb559: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb55c: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 5cb562: mov ebp, dword ptr [0x9cfa14]
        R.eax = (R.add((R.eax >>> 0), 0x708, 32)) | 0; // 5cb568: add eax, 0x708
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cb56d: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x18); // 5cb570: mov byte ptr [eax + 1], 0x18
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x2); // 5cb574: mov byte ptr [eax + 2], 2
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5cb578: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb57c: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cb57f: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb582: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 5cb588: mov ebp, dword ptr [0x9cfa14]
        R.eax = (R.add((R.eax >>> 0), 0x71c, 32)) | 0; // 5cb58e: add eax, 0x71c
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 5cb593: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x1c); // 5cb596: mov byte ptr [eax + 1], 0x1c
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb59a: mov byte ptr [eax + 2], bl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5cb59d: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb5a1: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cb5a4: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb5a7: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 5cb5ad: mov ebp, dword ptr [0x9cfa14]
        R.eax = (R.add((R.eax >>> 0), 0x730, 32)) | 0; // 5cb5b3: add eax, 0x730
        R.m.w8(((R.eax) | 0) >>> 0, 0x1); // 5cb5b8: mov byte ptr [eax], 1
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x7); // 5cb5bb: mov byte ptr [eax + 1], 7
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x8); // 5cb5bf: mov byte ptr [eax + 2], 8
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5cb5c3: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb5c7: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cb5ca: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb5cd: mov eax, dword ptr [esi + 0x34ec]
        R.ebp = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 5cb5d3: mov ebp, dword ptr [0x9cfa14]
        R.eax = (R.add((R.eax >>> 0), 0x744, 32)) | 0; // 5cb5d9: add eax, 0x744
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5cb5de: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x9); // 5cb5e1: mov byte ptr [eax + 1], 9
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x9); // 5cb5e5: mov byte ptr [eax + 2], 9
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x1); // 5cb5e9: mov byte ptr [eax + 0xb], 1
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb5ed: mov dword ptr [eax + 0xc], ebp
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5cb5f0: mov dword ptr [eax + 0x10], edi
        R.eax = (R.m.u32(((0x9cf770) | 0) >>> 0)) | 0; // 5cb5f3: mov eax, dword ptr [0x9cf770]
        R.ebp = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 5cb5f8: mov ebp, dword ptr [0x9cfa14]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb5fe: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb602: mov eax, dword ptr [esi + 0x34ec]
        R.eax = (R.add((R.eax >>> 0), 0x758, 32)) | 0; // 5cb608: add eax, 0x758
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5cb60d: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x19); // 5cb610: mov byte ptr [eax + 1], 0x19
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cb614: mov byte ptr [eax + 2], cl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x2); // 5cb617: mov byte ptr [eax + 0xb], 2
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb61b: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb61e: mov ebp, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb622: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf770) | 0) >>> 0)) | 0; // 5cb625: mov eax, dword ptr [0x9cf770]
        R.ebp = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 5cb62a: mov ebp, dword ptr [0x9cfa14]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb630: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb634: mov eax, dword ptr [esi + 0x34ec]
        R.m.w8(((R.eax + 0x76c) | 0) >>> 0, 0x5); // 5cb63a: mov byte ptr [eax + 0x76c], 5
        R.eax = (R.add((R.eax >>> 0), 0x76c, 32)) | 0; // 5cb641: add eax, 0x76c
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x19); // 5cb646: mov byte ptr [eax + 1], 0x19
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x7); // 5cb64a: mov byte ptr [eax + 2], 7
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x2); // 5cb64e: mov byte ptr [eax + 0xb], 2
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb652: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb655: mov ebp, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb659: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf770) | 0) >>> 0)) | 0; // 5cb65c: mov eax, dword ptr [0x9cf770]
        R.ebp = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 5cb661: mov ebp, dword ptr [0x9cfa14]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb667: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb66b: mov eax, dword ptr [esi + 0x34ec]
        R.m.w8(((R.eax + 0x780) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cb671: mov byte ptr [eax + 0x780], cl
        R.eax = (R.add((R.eax >>> 0), 0x780, 32)) | 0; // 5cb677: add eax, 0x780
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x11); // 5cb67c: mov byte ptr [eax + 1], 0x11
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5cb680: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x2); // 5cb683: mov byte ptr [eax + 0xb], 2
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb687: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb68a: mov ebp, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb68e: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf770) | 0) >>> 0)) | 0; // 5cb691: mov eax, dword ptr [0x9cf770]
        R.ebp = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 5cb696: mov ebp, dword ptr [0x9cfa14]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb69c: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb6a0: mov eax, dword ptr [esi + 0x34ec]
        R.m.w8(((R.eax + 0x794) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cb6a6: mov byte ptr [eax + 0x794], cl
        R.eax = (R.add((R.eax >>> 0), 0x794, 32)) | 0; // 5cb6ac: add eax, 0x794
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x1a); // 5cb6b1: mov byte ptr [eax + 1], 0x1a
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x0); // 5cb6b5: mov byte ptr [eax + 2], 0
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb6b9: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb6bc: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb6bf: mov ebp, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb6c3: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf770) | 0) >>> 0)) | 0; // 5cb6c6: mov eax, dword ptr [0x9cf770]
        R.ebp = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 5cb6cb: mov ebp, dword ptr [0x9cfa14]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb6d1: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb6d5: mov eax, dword ptr [esi + 0x34ec]
        R.m.w8(((R.eax + 0x7a8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cb6db: mov byte ptr [eax + 0x7a8], cl
        R.eax = (R.add((R.eax >>> 0), 0x7a8, 32)) | 0; // 5cb6e1: add eax, 0x7a8
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x17); // 5cb6e6: mov byte ptr [eax + 1], 0x17
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x1); // 5cb6ea: mov byte ptr [eax + 2], 1
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb6ee: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb6f1: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb6f4: mov ebp, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb6f8: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf770) | 0) >>> 0)) | 0; // 5cb6fb: mov eax, dword ptr [0x9cf770]
        R.ebp = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 5cb700: mov ebp, dword ptr [0x9cfa14]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb706: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb70a: mov eax, dword ptr [esi + 0x34ec]
        R.m.w8(((R.eax + 0x7bc) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cb710: mov byte ptr [eax + 0x7bc], cl
        R.eax = (R.add((R.eax >>> 0), 0x7bc, 32)) | 0; // 5cb716: add eax, 0x7bc
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x2); // 5cb71b: mov byte ptr [eax + 1], 2
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x2); // 5cb71f: mov byte ptr [eax + 2], 2
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb723: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb726: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb729: mov ebp, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb72d: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf770) | 0) >>> 0)) | 0; // 5cb730: mov eax, dword ptr [0x9cf770]
        R.ebp = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 5cb735: mov ebp, dword ptr [0x9cfa14]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb73b: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb73f: mov eax, dword ptr [esi + 0x34ec]
        R.m.w8(((R.eax + 0x7d0) | 0) >>> 0, 0x5); // 5cb745: mov byte ptr [eax + 0x7d0], 5
        R.eax = (R.add((R.eax >>> 0), 0x7d0, 32)) | 0; // 5cb74c: add eax, 0x7d0
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0xf); // 5cb751: mov byte ptr [eax + 1], 0xf
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x2); // 5cb755: mov byte ptr [eax + 2], 2
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb759: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb75c: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb75f: mov ebp, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb763: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf770) | 0) >>> 0)) | 0; // 5cb766: mov eax, dword ptr [0x9cf770]
        R.ebp = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 5cb76b: mov ebp, dword ptr [0x9cfa14]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb771: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb775: mov eax, dword ptr [esi + 0x34ec]
        R.m.w8(((R.eax + 0x7e4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cb77b: mov byte ptr [eax + 0x7e4], cl
        R.eax = (R.add((R.eax >>> 0), 0x7e4, 32)) | 0; // 5cb781: add eax, 0x7e4
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x14); // 5cb786: mov byte ptr [eax + 1], 0x14
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb78a: mov byte ptr [eax + 2], bl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb78d: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb790: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb793: mov ebp, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb797: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf770) | 0) >>> 0)) | 0; // 5cb79a: mov eax, dword ptr [0x9cf770]
        R.ebp = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 5cb79f: mov ebp, dword ptr [0x9cfa14]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb7a5: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb7a9: mov eax, dword ptr [esi + 0x34ec]
        R.m.w8(((R.eax + 0x7f8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cb7af: mov byte ptr [eax + 0x7f8], cl
        R.eax = (R.add((R.eax >>> 0), 0x7f8, 32)) | 0; // 5cb7b5: add eax, 0x7f8
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x1d); // 5cb7ba: mov byte ptr [eax + 1], 0x1d
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x5); // 5cb7be: mov byte ptr [eax + 2], 5
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb7c2: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb7c5: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb7c8: mov ebp, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb7cc: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf770) | 0) >>> 0)) | 0; // 5cb7cf: mov eax, dword ptr [0x9cf770]
        R.ebp = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 5cb7d4: mov ebp, dword ptr [0x9cfa14]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb7da: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb7de: mov eax, dword ptr [esi + 0x34ec]
        R.m.w8(((R.eax + 0x80c) | 0) >>> 0, 0x2); // 5cb7e4: mov byte ptr [eax + 0x80c], 2
        R.eax = (R.add((R.eax >>> 0), 0x80c, 32)) | 0; // 5cb7eb: add eax, 0x80c
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x9); // 5cb7f0: mov byte ptr [eax + 1], 9
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x8); // 5cb7f4: mov byte ptr [eax + 2], 8
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb7f8: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb7fb: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb7fe: mov ebp, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb802: mov dword ptr [eax + 0x10], ebp
        R.eax = (R.m.u32(((0x9cf770) | 0) >>> 0)) | 0; // 5cb805: mov eax, dword ptr [0x9cf770]
        R.ebp = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 5cb80a: mov ebp, dword ptr [0x9cfa14]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cb810: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb814: mov eax, dword ptr [esi + 0x34ec]
        R.m.w8(((R.eax + 0x820) | 0) >>> 0, 0x2); // 5cb81a: mov byte ptr [eax + 0x820], 2
        R.eax = (R.add((R.eax >>> 0), 0x820, 32)) | 0; // 5cb821: add eax, 0x820
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x1); // 5cb826: mov byte ptr [eax + 1], 1
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x9); // 5cb82a: mov byte ptr [eax + 2], 9
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5cb82e: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5cb831: mov dword ptr [eax + 0xc], ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cb834: mov ebp, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5cb838: mov dword ptr [eax + 0x10], ebp
        R.ebp = (R.m.u32(((0x9cf770) | 0) >>> 0)) | 0; // 5cb83b: mov ebp, dword ptr [0x9cf770]
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb841: mov eax, dword ptr [esi + 0x34ec]
        R.push((R.ebp >>> 0)); // 5cb847: push ebp
        R.ebp = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 5cb848: mov ebp, dword ptr [0x9cfa14]
        R.eax = (R.add((R.eax >>> 0), 0x834, 32)) | 0; // 5cb84e: add eax, 0x834
        R.push((R.ebp >>> 0)); // 5cb853: push ebp
        R.push((R.ebx >>> 0)); // 5cb854: push ebx
        R.push((R.edx >>> 0)); // 5cb855: push edx
        R.push(0x10); // 5cb856: push 0x10
        R.push((R.ecx >>> 0)); // 5cb858: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 5cb859: mov ecx, eax
        R.call(0x5cb9b0, { n: 6, thisEcx: true, calleeClean: true }); // 5cb85b: call 0x5cb9b0
        R.edx = (R.m.u32(((0x9cfa0c) | 0) >>> 0)) | 0; // 5cb860: mov edx, dword ptr [0x9cfa0c]
        R.ecx = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb866: mov ecx, dword ptr [esi + 0x34ec]
        R.push((R.edi >>> 0)); // 5cb86c: push edi
        R.push((R.edx >>> 0)); // 5cb86d: push edx
        R.push(0x1); // 5cb86e: push 1
        R.push(0x5); // 5cb870: push 5
        R.push(0x9); // 5cb872: push 9
        R.ecx = (R.add((R.ecx >>> 0), 0x848, 32)) | 0; // 5cb874: add ecx, 0x848
        R.push(0x2); // 5cb87a: push 2
        R.call(0x5cb9b0, { n: 6, thisEcx: true, calleeClean: true }); // 5cb87c: call 0x5cb9b0
        R.eax = (R.m.u32(((0x9cfa0c) | 0) >>> 0)) | 0; // 5cb881: mov eax, dword ptr [0x9cfa0c]
        R.ecx = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb886: mov ecx, dword ptr [esi + 0x34ec]
        R.push((R.edi >>> 0)); // 5cb88c: push edi
        R.push((R.eax >>> 0)); // 5cb88d: push eax
        R.push(0x1); // 5cb88e: push 1
        R.push(0x8); // 5cb890: push 8
        R.push(0x7); // 5cb892: push 7
        R.ecx = (R.add((R.ecx >>> 0), 0x85c, 32)) | 0; // 5cb894: add ecx, 0x85c
        R.push(0x1); // 5cb89a: push 1
        R.call(0x5cb9b0, { n: 6, thisEcx: true, calleeClean: true }); // 5cb89c: call 0x5cb9b0
        R.edx = (R.m.u32(((0x9cf774) | 0) >>> 0)) | 0; // 5cb8a1: mov edx, dword ptr [0x9cf774]
        R.eax = (R.m.u32(((0x9cfa0c) | 0) >>> 0)) | 0; // 5cb8a7: mov eax, dword ptr [0x9cfa0c]
        R.ecx = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb8ac: mov ecx, dword ptr [esi + 0x34ec]
        R.push((R.edx >>> 0)); // 5cb8b2: push edx
        R.push((R.eax >>> 0)); // 5cb8b3: push eax
        R.push((R.ebx >>> 0)); // 5cb8b4: push ebx
        R.push(0x5); // 5cb8b5: push 5
        R.push(0x4); // 5cb8b7: push 4
        R.ecx = (R.add((R.ecx >>> 0), 0x870, 32)) | 0; // 5cb8b9: add ecx, 0x870
        R.push(0x2); // 5cb8bf: push 2
        R.call(0x5cb9b0, { n: 6, thisEcx: true, calleeClean: true }); // 5cb8c1: call 0x5cb9b0
        R.edx = (R.m.u32(((0x9cf774) | 0) >>> 0)) | 0; // 5cb8c6: mov edx, dword ptr [0x9cf774]
        R.eax = (R.m.u32(((0x9cfa0c) | 0) >>> 0)) | 0; // 5cb8cc: mov eax, dword ptr [0x9cfa0c]
        R.ecx = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb8d1: mov ecx, dword ptr [esi + 0x34ec]
        R.push((R.edx >>> 0)); // 5cb8d7: push edx
        R.push((R.eax >>> 0)); // 5cb8d8: push eax
        R.push((R.ebx >>> 0)); // 5cb8d9: push ebx
        R.push(0x8); // 5cb8da: push 8
        R.push(0xd); // 5cb8dc: push 0xd
        R.ecx = (R.add((R.ecx >>> 0), 0x884, 32)) | 0; // 5cb8de: add ecx, 0x884
        R.push(0x5); // 5cb8e4: push 5
        R.call(0x5cb9b0, { n: 6, thisEcx: true, calleeClean: true }); // 5cb8e6: call 0x5cb9b0
        R.ecx = (R.m.u32(((R.esi + 0x34f0) | 0) >>> 0)) | 0; // 5cb8eb: mov ecx, dword ptr [esi + 0x34f0]
        R.eax = (0x6e) | 0; // 5cb8f1: mov eax, 0x6e
        R.ebp = (R.pop()) | 0; // 5cb8f6: pop ebp
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5cb8f7: cmp ecx, eax
        R.ebx = (R.pop()) | 0; // 5cb8f9: pop ebx
        if (!R.cL) { pc = 0x5cb968; continue; } // 5cb8fa: jge 0x5cb968
        pc = 0x5cb8fc; continue;
      case 0x5cb8fc:
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 5cb8fc: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 5cb903: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 5cb907: push ecx
        R.push((R.edx >>> 0)); // 5cb908: push edx
        R.push(0x0); // 5cb909: push 0
        R.push(0x0); // 5cb90b: push 0
        R.push(0x9cd0a0); // 5cb90d: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5cb912: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5cb917: add esp, 0x14
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 5cb91a: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5cb921: lea ecx, [esp + 0xc]
        R.push(0x1659); // 5cb925: push 0x1659
        R.push((R.eax >>> 0)); // 5cb92a: push eax
        R.push((R.ecx >>> 0)); // 5cb92b: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5cb92c: call 0x90d130
        R.push((R.eax >>> 0)); // 5cb931: push eax
        R.push(0x9870e8); // 5cb932: push 0x9870e8
        R.push(0xae24d0); // 5cb937: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5cb93c: call 0x944c9f
        R.push(0x0); // 5cb941: push 0
        R.push(0xae24d0); // 5cb943: push 0xae24d0
        R.push(0x9870e0); // 5cb948: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5cb94d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5cb952: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5cb955: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 5cb95f: pop edi
        R.esi = (R.pop()) | 0; // 5cb960: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 5cb961: add esp, 0x204
        return R.ret(0); // 5cb967: ret 
      case 0x5cb968:
        R.edx = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cb968: mov edx, dword ptr [esi + 0x34ec]
        R.push(0x898); // 5cb96e: push 0x898
        R.push((R.edx >>> 0)); // 5cb973: push edx
        R.m.w32(((R.esi + 0x34f0) | 0) >>> 0, (R.eax >>> 0)); // 5cb974: mov dword ptr [esi + 0x34f0], eax
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 5cb97a: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cb97f: add esp, 8
        R.ecx = ((R.esi >>> 0)) | 0; // 5cb982: mov ecx, esi
        R.m.w32(((R.esi + 0x34ec) | 0) >>> 0, (R.eax >>> 0)); // 5cb984: mov dword ptr [esi + 0x34ec], eax
        R.call(0x5cc510, { n: 129, thisEcx: true, calleeClean: false }); // 5cb98a: call 0x5cc510
        R.m.w16(((R.esi + 0x34f4) | 0) >>> 0, 0x190); // 5cb98f: mov word ptr [esi + 0x34f4], 0x190
        R.edi = (R.pop()) | 0; // 5cb998: pop edi
        R.esi = (R.pop()) | 0; // 5cb999: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 5cb99a: add esp, 0x204
        return R.ret(0); // 5cb9a0: ret 
      default: throw new Error(`f_5ca4f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
