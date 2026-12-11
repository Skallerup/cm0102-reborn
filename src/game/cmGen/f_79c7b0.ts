// 0x79c7b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5c6710=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_79c7b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x79c7b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x79c7b0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 79c7b0: sub esp, 8
        R.push((R.ebx >>> 0)); // 79c7b3: push ebx
        R.push((R.ebp >>> 0)); // 79c7b4: push ebp
        R.push((R.esi >>> 0)); // 79c7b5: push esi
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 79c7b6: mov esi, dword ptr [esp + 0x18]
        R.ebp = ((R.ecx >>> 0)) | 0; // 79c7ba: mov ebp, ecx
        R.push((R.edi >>> 0)); // 79c7bc: push edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79c7bd: mov eax, dword ptr [esi]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 79c7bf: mov dword ptr [esp + 0x14], ebp
        R.sub((R.eax >>> 0), 0xfffffffe, 32); // 79c7c3: cmp eax, -2
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 79c7c6: mov byte ptr [esp + 0x13], 0
        if (!R.zf) { pc = 0x79c7d9; continue; } // 79c7cb: jne 0x79c7d9
        pc = 0x79c7cd; continue;
      case 0x79c7cd:
        R.edi = (R.pop()) | 0; // 79c7cd: pop edi
        R.esi = (R.pop()) | 0; // 79c7ce: pop esi
        R.ebp = (R.pop()) | 0; // 79c7cf: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 79c7d0: xor al, al
        R.ebx = (R.pop()) | 0; // 79c7d2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 79c7d3: add esp, 8
        return R.ret(2); // 79c7d6: ret 8
      case 0x79c7d9:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 79c7d9: mov eax, dword ptr [esi + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c7dc: test eax, eax
        if (R.zf) { pc = 0x79c9d4; continue; } // 79c7de: je 0x79c9d4
        pc = 0x79c7e4; continue;
      case 0x79c7e4:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 79c7e4: mov ecx, dword ptr [0xae2c74]
        R.push((R.eax >>> 0)); // 79c7ea: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 79c7eb: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c7f0: test eax, eax
        if (R.zf) { pc = 0x79c801; continue; } // 79c7f2: je 0x79c801
        pc = 0x79c7f4; continue;
      case 0x79c7f4:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 79c7f4: mov eax, dword ptr [esi + 0x1c]
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 79c7f7: mov ecx, dword ptr [eax + 0x53]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 79c7fa: mov eax, dword ptr [ecx]
        pc = 0x79c9f1; continue; // 79c7fc: jmp 0x79c9f1
      case 0x79c801:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 79c801: mov eax, dword ptr [esi + 0x14]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 79c804: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79c80a: mov ecx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 79c80c: mov ecx, dword ptr [edx + ecx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 79c80f: test ecx, ecx
        if (R.zf) { pc = 0x79c99c; continue; } // 79c811: je 0x79c99c
        pc = 0x79c817; continue;
      case 0x79c817:
        R.ecx = (((R.m.u8(((R.ecx + 0x42) | 0) >>> 0)) << 24 >> 24)) | 0; // 79c817: movsx ecx, byte ptr [ecx + 0x42]
        R.ecx = (R.sub((R.ecx >>> 0), 0x2, 32)) | 0; // 79c81b: sub ecx, 2
        if (R.zf) { pc = 0x79c8ba; continue; } // 79c81e: je 0x79c8ba
        pc = 0x79c824; continue;
      case 0x79c824:
        R.ecx = (R.sub((R.ecx >>> 0), 0x2, 32)) | 0; // 79c824: sub ecx, 2
        if (R.zf) { pc = 0x79c8ba; continue; } // 79c827: je 0x79c8ba
        pc = 0x79c82d; continue;
      case 0x79c82d:
        R.eax = (R.m.u32(((R.eax + 0x5d) | 0) >>> 0)) | 0; // 79c82d: mov eax, dword ptr [eax + 0x5d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c830: test eax, eax
        if (R.zf) { pc = 0x79c838; continue; } // 79c832: je 0x79c838
        pc = 0x79c834; continue;
      case 0x79c834:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79c834: mov eax, dword ptr [eax]
        pc = 0x79c863; continue; // 79c836: jmp 0x79c863
      case 0x79c838:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 79c838: mov eax, dword ptr [esi + 0x1c]
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 79c83b: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c83e: test eax, eax
        if (R.zf) { pc = 0x79c846; continue; } // 79c840: je 0x79c846
        pc = 0x79c842; continue;
      case 0x79c842:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79c842: mov eax, dword ptr [eax]
        pc = 0x79c863; continue; // 79c844: jmp 0x79c863
      case 0x79c846:
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 79c846: mov ecx, dword ptr [esi + 0x20]
        R.eax = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 79c849: mov eax, dword ptr [ecx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c84c: test eax, eax
        if (R.zf) { pc = 0x79c854; continue; } // 79c84e: je 0x79c854
        pc = 0x79c850; continue;
      case 0x79c850:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79c850: mov eax, dword ptr [eax]
        pc = 0x79c863; continue; // 79c852: jmp 0x79c863
      case 0x79c854:
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 79c854: mov edx, dword ptr [0xae2350]
        R.push((R.edx >>> 0)); // 79c85a: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79c85b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79c860: add esp, 4
        pc = 0x79c863; continue;
      case 0x79c863:
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 79c863: mov edx, dword ptr [ebp + 0xc]
        R.ecx = ((R.eax >>> 0)) | 0; // 79c866: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x7, 32)) | 0; // 79c868: shl ecx, 7
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 79c86b: add ecx, eax
        R.edx = (((R.edx + R.ecx * 2) | 0)) | 0; // 79c86d: lea edx, [edx + ecx*2]
        R.ecx = (((R.m.u16(((R.edx + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 79c870: movsx ecx, word ptr [edx + 0x10]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 79c874: test ecx, ecx
        if (R.cLE) { pc = 0x79c8af; continue; } // 79c876: jle 0x79c8af
        pc = 0x79c878; continue;
      case 0x79c878:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 79c878: mov eax, dword ptr [esi + 0x14]
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 79c87b: mov esi, dword ptr [esp + 0x20]
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 79c87f: mov edi, dword ptr [esp + 0x20]
        R.ebp = ((R.ecx >>> 0)) | 0; // 79c883: mov ebp, ecx
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79c885: mov ebx, dword ptr [eax]
        R.eax = (((R.edx + 0x12) | 0)) | 0; // 79c887: lea eax, [edx + 0x12]
        pc = 0x79c88a; continue;
      case 0x79c88a:
        R.sub(R.m.u32(((R.eax + 0xc) | 0) >>> 0), (R.ebx >>> 0), 32); // 79c88a: cmp dword ptr [eax + 0xc], ebx
        if (!R.zf) { pc = 0x79c899; continue; } // 79c88d: jne 0x79c899
        pc = 0x79c88f; continue;
      case 0x79c88f:
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79c88f: mov esi, dword ptr [eax]
        R.edi = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 79c891: mov edi, dword ptr [eax + 4]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 79c894: mov byte ptr [esp + 0x13], 1
        pc = 0x79c899; continue;
      case 0x79c899:
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 79c899: add eax, 0x10
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 79c89c: dec ebp
        if (!R.zf) { pc = 0x79c88a; continue; } // 79c89d: jne 0x79c88a
        pc = 0x79c89f; continue;
      case 0x79c89f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79c89f: mov al, byte ptr [esp + 0x13]
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 79c8a3: mov ebp, dword ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 79c8a7: test al, al
        if (!R.zf) { pc = 0x79ca04; continue; } // 79c8a9: jne 0x79ca04
        pc = 0x79c8af; continue;
      case 0x79c8af:
        R.esi = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 79c8af: mov esi, dword ptr [edx + 8]
        R.edi = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 79c8b2: mov edi, dword ptr [edx + 4]
        pc = 0x79ca04; continue; // 79c8b5: jmp 0x79ca04
      case 0x79c8ba:
        R.eax = (R.m.u32(((R.eax + 0x59) | 0) >>> 0)) | 0; // 79c8ba: mov eax, dword ptr [eax + 0x59]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c8bd: test eax, eax
        if (R.zf) { pc = 0x79c8c5; continue; } // 79c8bf: je 0x79c8c5
        pc = 0x79c8c1; continue;
      case 0x79c8c1:
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79c8c1: mov ebx, dword ptr [eax]
        pc = 0x79c8ff; continue; // 79c8c3: jmp 0x79c8ff
      case 0x79c8c5:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 79c8c5: mov ecx, dword ptr [esi + 0x1c]
        R.eax = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 79c8c8: mov eax, dword ptr [ecx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c8cb: test eax, eax
        if (R.zf) { pc = 0x79c8da; continue; } // 79c8cd: je 0x79c8da
        pc = 0x79c8cf; continue;
      case 0x79c8cf:
        R.eax = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 79c8cf: mov eax, dword ptr [eax + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c8d2: test eax, eax
        if (R.zf) { pc = 0x79c8da; continue; } // 79c8d4: je 0x79c8da
        pc = 0x79c8d6; continue;
      case 0x79c8d6:
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79c8d6: mov ebx, dword ptr [eax]
        pc = 0x79c8ff; continue; // 79c8d8: jmp 0x79c8ff
      case 0x79c8da:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 79c8da: mov edx, dword ptr [esi + 0x20]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 79c8dd: mov eax, dword ptr [edx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c8e0: test eax, eax
        if (R.zf) { pc = 0x79c8ef; continue; } // 79c8e2: je 0x79c8ef
        pc = 0x79c8e4; continue;
      case 0x79c8e4:
        R.eax = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 79c8e4: mov eax, dword ptr [eax + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c8e7: test eax, eax
        if (R.zf) { pc = 0x79c8ef; continue; } // 79c8e9: je 0x79c8ef
        pc = 0x79c8eb; continue;
      case 0x79c8eb:
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79c8eb: mov ebx, dword ptr [eax]
        pc = 0x79c8ff; continue; // 79c8ed: jmp 0x79c8ff
      case 0x79c8ef:
        R.eax = (R.m.u32(((0xae234c) | 0) >>> 0)) | 0; // 79c8ef: mov eax, dword ptr [0xae234c]
        R.push((R.eax >>> 0)); // 79c8f4: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79c8f5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79c8fa: add esp, 4
        R.ebx = ((R.eax >>> 0)) | 0; // 79c8fd: mov ebx, eax
        pc = 0x79c8ff; continue;
      case 0x79c8ff:
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 79c8ff: mov ecx, dword ptr [0xae2350]
        R.push((R.ecx >>> 0)); // 79c905: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79c906: call 0x90cfc0
        R.edi = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 79c90b: mov edi, dword ptr [0xae23a8]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79c911: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 79c914: mov dword ptr [esp + 0x1c], eax
        pc = 0x79c918; continue;
      case 0x79c918:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 79c918: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 79c91b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 79c91e: add edx, eax
        R.ecx = (R.m.u32(((R.edi + R.edx * 2 + 0x71) | 0) >>> 0)) | 0; // 79c920: mov ecx, dword ptr [edi + edx*2 + 0x71]
        R.edx = (((R.edi + R.edx * 2) | 0)) | 0; // 79c924: lea edx, [edi + edx*2]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 79c927: test ecx, ecx
        if (R.zf) { pc = 0x79c953; continue; } // 79c929: je 0x79c953
        pc = 0x79c92b; continue;
      case 0x79c92b:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.ebx >>> 0), 32); // 79c92b: cmp dword ptr [ecx], ebx
        if (!R.zf) { pc = 0x79c953; continue; } // 79c92d: jne 0x79c953
        pc = 0x79c92f; continue;
      case 0x79c92f:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 79c92f: mov ecx, dword ptr [esi + 0x1c]
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 79c932: mov ecx, dword ptr [ecx + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 79c935: test ecx, ecx
        if (R.zf) { pc = 0x79c943; continue; } // 79c937: je 0x79c943
        pc = 0x79c939; continue;
      case 0x79c939:
        R.ebp = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 79c939: mov ebp, dword ptr [edx]
        R.sub((R.ebp >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32); // 79c93b: cmp ebp, dword ptr [ecx]
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 79c93d: mov ebp, dword ptr [esp + 0x14]
        if (R.zf) { pc = 0x79c953; continue; } // 79c941: je 0x79c953
        pc = 0x79c943; continue;
      case 0x79c943:
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 79c943: mov ecx, dword ptr [esi + 0x20]
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 79c946: mov ecx, dword ptr [ecx + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 79c949: test ecx, ecx
        if (R.zf) { pc = 0x79c96a; continue; } // 79c94b: je 0x79c96a
        pc = 0x79c94d; continue;
      case 0x79c94d:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 79c94d: mov edx, dword ptr [edx]
        R.sub((R.edx >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32); // 79c94f: cmp edx, dword ptr [ecx]
        if (!R.zf) { pc = 0x79c96a; continue; } // 79c951: jne 0x79c96a
        pc = 0x79c953; continue;
      case 0x79c953:
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 79c953: mov ecx, dword ptr [0xae2350]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 79c959: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 79c95a: cmp eax, ecx
        if (R.cL) { pc = 0x79c960; continue; } // 79c95c: jl 0x79c960
        pc = 0x79c95e; continue;
      case 0x79c95e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 79c95e: xor eax, eax
        pc = 0x79c960; continue;
      case 0x79c960:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 79c960: mov ecx, dword ptr [esp + 0x1c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 79c964: cmp eax, ecx
        if (!R.zf) { pc = 0x79c918; continue; } // 79c966: jne 0x79c918
        pc = 0x79c968; continue;
      case 0x79c968:
        R.eax = ((R.ecx >>> 0)) | 0; // 79c968: mov eax, ecx
        pc = 0x79c96a; continue;
      case 0x79c96a:
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 79c96a: mov edx, dword ptr [ebp + 0xc]
        R.ecx = ((R.eax >>> 0)) | 0; // 79c96d: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x7, 32)) | 0; // 79c96f: shl ecx, 7
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 79c972: add ecx, eax
        R.fpush(R.m.s32(((R.edx + R.ecx * 2 + 0x4) | 0) >>> 0)); // 79c974: fild dword ptr [edx + ecx*2 + 4]
        R.esi = (((R.edx + R.ecx * 2) | 0)) | 0; // 79c978: lea esi, [edx + ecx*2]
        R.fpush(R.st[0]); // 79c97b: fld st(0)
        R.st[0] = R.st[0] * -0.75; // 79c97d: fmul qword ptr [0x969530]
        R.ftol(); // 79c983: call 0x945640
        R.st[0] = R.st[0] * 0.25; // 79c988: fmul qword ptr [0x9689e0]
        R.esi = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 79c98e: mov esi, dword ptr [esi + 8]
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 79c991: sub esi, eax
        R.ftol(); // 79c993: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 79c998: mov edi, eax
        pc = 0x79ca04; continue; // 79c99a: jmp 0x79ca04
      case 0x79c99c:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 79c99c: mov eax, dword ptr [esi + 0x1c]
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 79c99f: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c9a2: test eax, eax
        if (R.zf) { pc = 0x79c9b7; continue; } // 79c9a4: je 0x79c9b7
        pc = 0x79c9a6; continue;
      case 0x79c9a6:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79c9a6: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 79c9a8: mov edx, dword ptr [ebp + 0xc]
        R.ecx = ((R.eax >>> 0)) | 0; // 79c9ab: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x7, 32)) | 0; // 79c9ad: shl ecx, 7
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 79c9b0: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 79c9b2: lea eax, [edx + ecx*2]
        pc = 0x79c9fe; continue; // 79c9b5: jmp 0x79c9fe
      case 0x79c9b7:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 79c9b7: mov eax, dword ptr [0xae2350]
        R.push((R.eax >>> 0)); // 79c9bc: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79c9bd: call 0x90cfc0
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 79c9c2: mov edx, dword ptr [ebp + 0xc]
        R.ecx = ((R.eax >>> 0)) | 0; // 79c9c5: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x7, 32)) | 0; // 79c9c7: shl ecx, 7
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79c9ca: add esp, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 79c9cd: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 79c9cf: lea eax, [edx + ecx*2]
        pc = 0x79c9fe; continue; // 79c9d2: jmp 0x79c9fe
      case 0x79c9d4:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 79c9d4: mov eax, dword ptr [esi + 0x1c]
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 79c9d7: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c9da: test eax, eax
        if (R.zf) { pc = 0x79c9e2; continue; } // 79c9dc: je 0x79c9e2
        pc = 0x79c9de; continue;
      case 0x79c9de:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79c9de: mov eax, dword ptr [eax]
        pc = 0x79c9f1; continue; // 79c9e0: jmp 0x79c9f1
      case 0x79c9e2:
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 79c9e2: mov ecx, dword ptr [0xae2350]
        R.push((R.ecx >>> 0)); // 79c9e8: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79c9e9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79c9ee: add esp, 4
        pc = 0x79c9f1; continue;
      case 0x79c9f1:
        R.edx = ((R.eax >>> 0)) | 0; // 79c9f1: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x7, 32)) | 0; // 79c9f3: shl edx, 7
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 79c9f6: add edx, eax
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 79c9f8: mov eax, dword ptr [ebp + 0xc]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 79c9fb: lea eax, [eax + edx*2]
        pc = 0x79c9fe; continue;
      case 0x79c9fe:
        R.esi = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 79c9fe: mov esi, dword ptr [eax + 8]
        R.edi = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 79ca01: mov edi, dword ptr [eax + 4]
        pc = 0x79ca04; continue;
      case 0x79ca04:
        R.sub((R.edi >>> 0), 0x1, 32); // 79ca04: cmp edi, 1
        if (!R.zf) { pc = 0x79ca11; continue; } // 79ca07: jne 0x79ca11
        pc = 0x79ca09; continue;
      case 0x79ca09:
        R.eax = ((R.esi >>> 0)) | 0; // 79ca09: mov eax, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 79ca0b: mov dword ptr [esp + 0x1c], esi
        pc = 0x79ca23; continue; // 79ca0f: jmp 0x79ca23
      case 0x79ca11:
        R.ecx = (((R.edi + -0x1) | 0)) | 0; // 79ca11: lea ecx, [edi - 1]
        R.push((R.ecx >>> 0)); // 79ca14: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79ca15: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79ca1a: add esp, 4
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 79ca1d: add eax, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 79ca1f: mov dword ptr [esp + 0x1c], eax
        pc = 0x79ca23; continue;
      case 0x79ca23:
        R.ebx = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 79ca23: mov ebx, dword ptr [0xae23e8]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 79ca29: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 79ca2c: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 79ca33: sub ecx, eax
        R.ebp = (((R.ebx + R.eax) | 0)) | 0; // 79ca35: lea ebp, [ebx + eax]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 79ca38: lea ecx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.ebp + R.ecx * 2) | 0) >>> 0)) | 0; // 79ca3b: mov ecx, dword ptr [ebp + ecx*2]
        R.sub(R.m.u8(((R.ecx + R.edx) | 0) >>> 0), 0x0, 8); // 79ca3f: cmp byte ptr [ecx + edx], 0
        if (R.zf) { pc = 0x79ca6d; continue; } // 79ca43: je 0x79ca6d
        pc = 0x79ca45; continue;
      case 0x79ca45:
        R.edi = (R.add((R.edi >>> 0), (R.esi >>> 0), 32)) | 0; // 79ca45: add edi, esi
        pc = 0x79ca47; continue;
      case 0x79ca47:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 79ca47: inc eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 79ca48: cmp eax, edi
        if (R.cL) { pc = 0x79ca4e; continue; } // 79ca4a: jl 0x79ca4e
        pc = 0x79ca4c; continue;
      case 0x79ca4c:
        R.eax = ((R.esi >>> 0)) | 0; // 79ca4c: mov eax, esi
        pc = 0x79ca4e; continue;
      case 0x79ca4e:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 79ca4e: cmp eax, dword ptr [esp + 0x1c]
        if (R.zf) { pc = 0x79ca80; continue; } // 79ca52: je 0x79ca80
        pc = 0x79ca54; continue;
      case 0x79ca54:
        R.ecx = (((R.eax * 8) | 0)) | 0; // 79ca54: lea ecx, [eax*8]
        R.ebp = (((R.ebx + R.eax) | 0)) | 0; // 79ca5b: lea ebp, [ebx + eax]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 79ca5e: sub ecx, eax
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 79ca60: lea ecx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.ebp + R.ecx * 2) | 0) >>> 0)) | 0; // 79ca63: mov ecx, dword ptr [ebp + ecx*2]
        R.sub(R.m.u8(((R.ecx + R.edx) | 0) >>> 0), 0x0, 8); // 79ca67: cmp byte ptr [ecx + edx], 0
        if (!R.zf) { pc = 0x79ca47; continue; } // 79ca6b: jne 0x79ca47
        pc = 0x79ca6d; continue;
      case 0x79ca6d:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 79ca6d: mov ecx, dword ptr [esp + 0x20]
        R.edi = (R.pop()) | 0; // 79ca71: pop edi
        R.esi = (R.pop()) | 0; // 79ca72: pop esi
        R.ebp = (R.pop()) | 0; // 79ca73: pop ebp
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 79ca74: mov word ptr [ecx], ax
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 79ca77: mov al, 1
        R.ebx = (R.pop()) | 0; // 79ca79: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 79ca7a: add esp, 8
        return R.ret(2); // 79ca7d: ret 8
      case 0x79ca80:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 79ca80: mov edx, dword ptr [esp + 0x20]
        R.edi = (R.pop()) | 0; // 79ca84: pop edi
        R.esi = (R.pop()) | 0; // 79ca85: pop esi
        R.ebp = (R.pop()) | 0; // 79ca86: pop ebp
        R.m.w16(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 79ca87: mov word ptr [edx], ax
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 79ca8a: mov al, 1
        R.ebx = (R.pop()) | 0; // 79ca8c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 79ca8d: add esp, 8
        return R.ret(2); // 79ca90: ret 8
      default: throw new Error(`f_79c7b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
