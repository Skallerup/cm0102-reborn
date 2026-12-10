// 0x949987 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94968f=0, 949b8f=3t, 94a640=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_949987(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x949987;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x949987:
        R.push((R.ebp >>> 0)); // 949987: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 949988: mov ebp, esp
        R.push((R.ecx >>> 0)); // 94998a: push ecx
        R.push((R.ecx >>> 0)); // 94998b: push ecx
        R.push((R.ebx >>> 0)); // 94998c: push ebx
        R.push((R.esi >>> 0)); // 94998d: push esi
        R.esi = (R.m.u32(((0xad8d78) | 0) >>> 0)) | 0; // 94998e: mov esi, dword ptr [0xad8d78]
        R.push((R.edi >>> 0)); // 949994: push edi
        pc = 0x949995; continue;
      case 0x949995:
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 949995: mov edx, dword ptr [esi + 0x10]
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 949998: cmp edx, -1
        if (R.zf) { pc = 0x949a40; continue; } // 94999b: je 0x949a40
        pc = 0x9499a1; continue;
      case 0x9499a1:
        R.edi = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 9499a1: mov edi, dword ptr [esi + 8]
        R.ecx = (((R.esi + 0x2018) | 0)) | 0; // 9499a4: lea ecx, [esi + 0x2018]
        R.eax = ((R.edi >>> 0)) | 0; // 9499aa: mov eax, edi
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 9499ac: sub eax, esi
        R.eax = (R.sub((R.eax >>> 0), 0x18, 32)) | 0; // 9499ae: sub eax, 0x18
        R.eax = (R.sar((R.eax >>> 0), 0x3, 32)) | 0; // 9499b1: sar eax, 3
        R.eax = (R.shl((R.eax >>> 0), 0xc, 32)) | 0; // 9499b4: shl eax, 0xc
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 9499b7: add eax, edx
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 9499b9: cmp edi, ecx
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 9499bb: mov dword ptr [ebp - 4], eax
        if (!R.cf) { pc = 0x9499fa; continue; } // 9499be: jae 0x9499fa
        pc = 0x9499c0; continue;
      case 0x9499c0:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 9499c0: mov ecx, dword ptr [edi]
        R.ebx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 9499c2: mov ebx, dword ptr [ebp + 8]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 9499c5: cmp ecx, ebx
        if (R.cL) { pc = 0x9499e3; continue; } // 9499c7: jl 0x9499e3
        pc = 0x9499c9; continue;
      case 0x9499c9:
        R.sub(R.m.u32(((R.edi + 0x4) | 0) >>> 0), (R.ebx >>> 0), 32); // 9499c9: cmp dword ptr [edi + 4], ebx
        if (R.cBE) { pc = 0x9499e3; continue; } // 9499cc: jbe 0x9499e3
        pc = 0x9499ce; continue;
      case 0x9499ce:
        R.push((R.ebx >>> 0)); // 9499ce: push ebx
        R.push((R.ecx >>> 0)); // 9499cf: push ecx
        R.push((R.eax >>> 0)); // 9499d0: push eax
        R.call(0x949b8f, { n: 3, thisEcx: true, calleeClean: false }); // 9499d1: call 0x949b8f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 9499d6: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9499d9: test eax, eax
        if (!R.zf) { pc = 0x949a52; continue; } // 9499db: jne 0x949a52
        pc = 0x9499dd; continue;
      case 0x9499dd:
        R.eax = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 9499dd: mov eax, dword ptr [ebp - 4]
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 9499e0: mov dword ptr [edi + 4], ebx
        pc = 0x9499e3; continue;
      case 0x9499e3:
        R.edi = (R.add((R.edi >>> 0), 0x8, 32)) | 0; // 9499e3: add edi, 8
        R.ecx = (((R.esi + 0x2018) | 0)) | 0; // 9499e6: lea ecx, [esi + 0x2018]
        R.eax = (R.add((R.eax >>> 0), 0x1000, 32)) | 0; // 9499ec: add eax, 0x1000
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 9499f1: cmp edi, ecx
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 9499f3: mov dword ptr [ebp - 4], eax
        if (R.cf) { pc = 0x9499c0; continue; } // 9499f6: jb 0x9499c0
        pc = 0x9499f8; continue;
      case 0x9499f8:
        pc = 0x9499fd; continue; // 9499f8: jmp 0x9499fd
      case 0x9499fa:
        R.ebx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 9499fa: mov ebx, dword ptr [ebp + 8]
        pc = 0x9499fd; continue;
      case 0x9499fd:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 9499fd: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 949a00: mov ecx, dword ptr [esi + 0x10]
        R.edi = (((R.esi + 0x18) | 0)) | 0; // 949a03: lea edi, [esi + 0x18]
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.eax >>> 0)); // 949a06: mov dword ptr [ebp - 8], eax
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 949a09: cmp edi, eax
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, (R.ecx >>> 0)); // 949a0b: mov dword ptr [ebp - 4], ecx
        if (!R.cf) { pc = 0x949a43; continue; } // 949a0e: jae 0x949a43
        pc = 0x949a10; continue;
      case 0x949a10:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 949a10: mov eax, dword ptr [edi]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 949a12: cmp eax, ebx
        if (R.cL) { pc = 0x949a2f; continue; } // 949a14: jl 0x949a2f
        pc = 0x949a16; continue;
      case 0x949a16:
        R.sub(R.m.u32(((R.edi + 0x4) | 0) >>> 0), (R.ebx >>> 0), 32); // 949a16: cmp dword ptr [edi + 4], ebx
        if (R.cBE) { pc = 0x949a2f; continue; } // 949a19: jbe 0x949a2f
        pc = 0x949a1b; continue;
      case 0x949a1b:
        R.push((R.ebx >>> 0)); // 949a1b: push ebx
        R.push((R.eax >>> 0)); // 949a1c: push eax
        R.push(R.m.u32(((R.ebp + -0x4) | 0) >>> 0)); // 949a1d: push dword ptr [ebp - 4]
        R.call(0x949b8f, { n: 3, thisEcx: true, calleeClean: false }); // 949a20: call 0x949b8f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 949a25: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 949a28: test eax, eax
        if (!R.zf) { pc = 0x949a52; continue; } // 949a2a: jne 0x949a52
        pc = 0x949a2c; continue;
      case 0x949a2c:
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 949a2c: mov dword ptr [edi + 4], ebx
        pc = 0x949a2f; continue;
      case 0x949a2f:
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.add(R.m.u32(((R.ebp + -0x4) | 0) >>> 0), 0x1000, 32)); // 949a2f: add dword ptr [ebp - 4], 0x1000
        R.edi = (R.add((R.edi >>> 0), 0x8, 32)) | 0; // 949a36: add edi, 8
        R.sub((R.edi >>> 0), R.m.u32(((R.ebp + -0x8) | 0) >>> 0), 32); // 949a39: cmp edi, dword ptr [ebp - 8]
        if (R.cf) { pc = 0x949a10; continue; } // 949a3c: jb 0x949a10
        pc = 0x949a3e; continue;
      case 0x949a3e:
        pc = 0x949a43; continue; // 949a3e: jmp 0x949a43
      case 0x949a40:
        R.ebx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 949a40: mov ebx, dword ptr [ebp + 8]
        pc = 0x949a43; continue;
      case 0x949a43:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 949a43: mov esi, dword ptr [esi]
        R.sub((R.esi >>> 0), R.m.u32(((0xad8d78) | 0) >>> 0), 32); // 949a45: cmp esi, dword ptr [0xad8d78]
        if (R.zf) { pc = 0x949a62; continue; } // 949a4b: je 0x949a62
        pc = 0x949a4d; continue;
      case 0x949a4d:
        pc = 0x949995; continue; // 949a4d: jmp 0x949995
      case 0x949a52:
        R.m.w32(((0xad8d78) | 0) >>> 0, (R.esi >>> 0)); // 949a52: mov dword ptr [0xad8d78], esi
        R.m.w32(((R.edi) | 0) >>> 0, R.sub(R.m.u32(((R.edi) | 0) >>> 0), (R.ebx >>> 0), 32)); // 949a58: sub dword ptr [edi], ebx
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 949a5a: mov dword ptr [esi + 8], edi
        pc = 0x949b8a; continue; // 949a5d: jmp 0x949b8a
      case 0x949a62:
        R.eax = (0xad6d58) | 0; // 949a62: mov eax, 0xad6d58
        R.edi = ((R.eax >>> 0)) | 0; // 949a67: mov edi, eax
        pc = 0x949a69; continue;
      case 0x949a69:
        R.sub(R.m.u32(((R.edi + 0x10) | 0) >>> 0), 0xffffffff, 32); // 949a69: cmp dword ptr [edi + 0x10], -1
        if (R.zf) { pc = 0x949a75; continue; } // 949a6d: je 0x949a75
        pc = 0x949a6f; continue;
      case 0x949a6f:
        R.sub(R.m.u32(((R.edi + 0xc) | 0) >>> 0), 0x0, 32); // 949a6f: cmp dword ptr [edi + 0xc], 0
        if (!R.zf) { pc = 0x949a81; continue; } // 949a73: jne 0x949a81
        pc = 0x949a75; continue;
      case 0x949a75:
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 949a75: mov edi, dword ptr [edi]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 949a77: cmp edi, eax
        if (R.zf) { pc = 0x949b56; continue; } // 949a79: je 0x949b56
        pc = 0x949a7f; continue;
      case 0x949a7f:
        pc = 0x949a69; continue; // 949a7f: jmp 0x949a69
      case 0x949a81:
        R.ebx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 949a81: mov ebx, dword ptr [edi + 0xc]
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x4) | 0) >>> 0) & 0x0, 32)); // 949a84: and dword ptr [ebp - 4], 0
        R.esi = ((R.ebx >>> 0)) | 0; // 949a88: mov esi, ebx
        R.eax = ((R.ebx >>> 0)) | 0; // 949a8a: mov eax, ebx
        R.esi = (R.sub((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 949a8c: sub esi, edi
        R.esi = (R.sub((R.esi >>> 0), 0x18, 32)) | 0; // 949a8e: sub esi, 0x18
        R.esi = (R.sar((R.esi >>> 0), 0x3, 32)) | 0; // 949a91: sar esi, 3
        R.esi = (R.shl((R.esi >>> 0), 0xc, 32)) | 0; // 949a94: shl esi, 0xc
        R.esi = (R.add((R.esi >>> 0), R.m.u32(((R.edi + 0x10) | 0) >>> 0), 32)) | 0; // 949a97: add esi, dword ptr [edi + 0x10]
        R.sub(R.m.u32(((R.ebx) | 0) >>> 0), 0xffffffff, 32); // 949a9a: cmp dword ptr [ebx], -1
        if (!R.zf) { pc = 0x949ab0; continue; } // 949a9d: jne 0x949ab0
        pc = 0x949a9f; continue;
      case 0x949a9f:
        R.sub(R.m.u32(((R.ebp + -0x4) | 0) >>> 0), 0x10, 32); // 949a9f: cmp dword ptr [ebp - 4], 0x10
        if (!R.cL) { pc = 0x949ab0; continue; } // 949aa3: jge 0x949ab0
        pc = 0x949aa5; continue;
      case 0x949aa5:
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 949aa5: add eax, 8
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.incdec(R.m.u32(((R.ebp + -0x4) | 0) >>> 0), 1, 32)); // 949aa8: inc dword ptr [ebp - 4]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xffffffff, 32); // 949aab: cmp dword ptr [eax], -1
        if (R.zf) { pc = 0x949a9f; continue; } // 949aae: je 0x949a9f
        pc = 0x949ab0; continue;
      case 0x949ab0:
        R.eax = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 949ab0: mov eax, dword ptr [ebp - 4]
        R.push(0x4); // 949ab3: push 4
        R.eax = (R.shl((R.eax >>> 0), 0xc, 32)) | 0; // 949ab5: shl eax, 0xc
        R.push(0x1000); // 949ab8: push 0x1000
        R.push((R.eax >>> 0)); // 949abd: push eax
        R.push((R.esi >>> 0)); // 949abe: push esi
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.eax >>> 0)); // 949abf: mov dword ptr [ebp - 8], eax
        R.api('kernel32.dll!VirtualAlloc'); // 949ac2: call dword ptr [0x967108]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 949ac8: cmp eax, esi
        if (!R.zf) { pc = 0x949b88; continue; } // 949aca: jne 0x949b88
        pc = 0x949ad0; continue;
      case 0x949ad0:
        R.push(0x0); // 949ad0: push 0
        R.push(R.m.u32(((R.ebp + -0x8) | 0) >>> 0)); // 949ad2: push dword ptr [ebp - 8]
        R.push((R.esi >>> 0)); // 949ad5: push esi
        R.call(0x94a640, { n: 3, thisEcx: false, calleeClean: false }); // 949ad6: call 0x94a640
        R.edx = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 949adb: mov edx, dword ptr [ebp - 4]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 949ade: add esp, 0xc
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 949ae1: test edx, edx
        R.ecx = ((R.ebx >>> 0)) | 0; // 949ae3: mov ecx, ebx
        if (R.cLE) { pc = 0x949b17; continue; } // 949ae5: jle 0x949b17
        pc = 0x949ae7; continue;
      case 0x949ae7:
        R.eax = (((R.esi + 0x4) | 0)) | 0; // 949ae7: lea eax, [esi + 4]
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, (R.edx >>> 0)); // 949aea: mov dword ptr [ebp - 4], edx
        pc = 0x949aed; continue;
      case 0x949aed:
        R.m.w8(((R.eax + 0xf4) | 0) >>> 0, R.logic(R.m.u8(((R.eax + 0xf4) | 0) >>> 0) | 0xff, 8)); // 949aed: or byte ptr [eax + 0xf4], 0xff
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 949af4: lea edx, [eax + 4]
        R.m.w32(((R.eax + -0x4) | 0) >>> 0, (R.edx >>> 0)); // 949af7: mov dword ptr [eax - 4], edx
        R.edx = (0xf0) | 0; // 949afa: mov edx, 0xf0
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 949aff: mov dword ptr [eax], edx
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 949b01: mov dword ptr [ecx], edx
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, 0xf1); // 949b03: mov dword ptr [ecx + 4], 0xf1
        R.eax = (R.add((R.eax >>> 0), 0x1000, 32)) | 0; // 949b0a: add eax, 0x1000
        R.ecx = (R.add((R.ecx >>> 0), 0x8, 32)) | 0; // 949b0f: add ecx, 8
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.incdec(R.m.u32(((R.ebp + -0x4) | 0) >>> 0), -1, 32)); // 949b12: dec dword ptr [ebp - 4]
        if (!R.zf) { pc = 0x949aed; continue; } // 949b15: jne 0x949aed
        pc = 0x949b17; continue;
      case 0x949b17:
        R.m.w32(((0xad8d78) | 0) >>> 0, (R.edi >>> 0)); // 949b17: mov dword ptr [0xad8d78], edi
        R.eax = (((R.edi + 0x2018) | 0)) | 0; // 949b1d: lea eax, [edi + 0x2018]
        pc = 0x949b23; continue;
      case 0x949b23:
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 949b23: cmp ecx, eax
        if (!R.cf) { pc = 0x949b33; continue; } // 949b25: jae 0x949b33
        pc = 0x949b27; continue;
      case 0x949b27:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0xffffffff, 32); // 949b27: cmp dword ptr [ecx], -1
        if (R.zf) { pc = 0x949b31; continue; } // 949b2a: je 0x949b31
        pc = 0x949b2c; continue;
      case 0x949b2c:
        R.ecx = (R.add((R.ecx >>> 0), 0x8, 32)) | 0; // 949b2c: add ecx, 8
        pc = 0x949b23; continue; // 949b2f: jmp 0x949b23
      case 0x949b31:
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 949b31: cmp ecx, eax
        pc = 0x949b33; continue;
      case 0x949b33:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 949b33: sbb eax, eax
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 949b35: and eax, ecx
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 949b37: mov dword ptr [edi + 0xc], eax
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 949b3a: mov eax, dword ptr [ebp + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 949b3d: mov byte ptr [esi + 8], al
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 949b40: mov dword ptr [edi + 8], ebx
        R.m.w32(((R.ebx) | 0) >>> 0, R.sub(R.m.u32(((R.ebx) | 0) >>> 0), (R.eax >>> 0), 32)); // 949b43: sub dword ptr [ebx], eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, R.sub(R.m.u32(((R.esi + 0x4) | 0) >>> 0), (R.eax >>> 0), 32)); // 949b45: sub dword ptr [esi + 4], eax
        R.ecx = (((R.esi + R.eax + 0x8) | 0)) | 0; // 949b48: lea ecx, [esi + eax + 8]
        R.eax = (((R.esi + 0x100) | 0)) | 0; // 949b4c: lea eax, [esi + 0x100]
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 949b52: mov dword ptr [esi], ecx
        pc = 0x949b8a; continue; // 949b54: jmp 0x949b8a
      case 0x949b56:
        R.call(0x94968f, { n: 0, thisEcx: false, calleeClean: false }); // 949b56: call 0x94968f
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 949b5b: test eax, eax
        if (R.zf) { pc = 0x949b88; continue; } // 949b5d: je 0x949b88
        pc = 0x949b5f; continue;
      case 0x949b5f:
        R.ecx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 949b5f: mov ecx, dword ptr [eax + 0x10]
        R.m.w8(((R.ecx + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 949b62: mov byte ptr [ecx + 8], bl
        R.edx = (((R.ecx + R.ebx + 0x8) | 0)) | 0; // 949b65: lea edx, [ecx + ebx + 8]
        R.m.w32(((0xad8d78) | 0) >>> 0, (R.eax >>> 0)); // 949b69: mov dword ptr [0xad8d78], eax
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 949b6e: mov dword ptr [ecx], edx
        R.edx = (0xf0) | 0; // 949b70: mov edx, 0xf0
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 949b75: sub edx, ebx
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 949b77: mov dword ptr [ecx + 4], edx
        R.edx = (((R.ebx >>> 0) & 0xff)) | 0; // 949b7a: movzx edx, bl
        R.m.w32(((R.eax + 0x18) | 0) >>> 0, R.sub(R.m.u32(((R.eax + 0x18) | 0) >>> 0), (R.edx >>> 0), 32)); // 949b7d: sub dword ptr [eax + 0x18], edx
        R.eax = (((R.ecx + 0x100) | 0)) | 0; // 949b80: lea eax, [ecx + 0x100]
        pc = 0x949b8a; continue; // 949b86: jmp 0x949b8a
      case 0x949b88:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 949b88: xor eax, eax
        pc = 0x949b8a; continue;
      case 0x949b8a:
        R.edi = (R.pop()) | 0; // 949b8a: pop edi
        R.esi = (R.pop()) | 0; // 949b8b: pop esi
        R.ebx = (R.pop()) | 0; // 949b8c: pop ebx
        R.esp = R.ebp; R.ebp = R.pop(); // 949b8d: leave 
        return R.ret(0); // 949b8e: ret 
      default: throw new Error(`f_949987: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
