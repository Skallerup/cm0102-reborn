// 0x56b730 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afbd0=3, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945333=12
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56b730(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56b730;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x56b730:
        R.esp = (R.sub((R.esp >>> 0), 0x280, 32)) | 0; // 56b730: sub esp, 0x280
        R.push((R.ebx >>> 0)); // 56b736: push ebx
        R.push((R.ebp >>> 0)); // 56b737: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 56b738: mov ebp, ecx
        R.push((R.esi >>> 0)); // 56b73a: push esi
        R.push(0xe0); // 56b73b: push 0xe0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 56b740: xor ebx, ebx
        R.m.w32(((R.ebp + 0xb6) | 0) >>> 0, 0x38); // 56b742: mov dword ptr [ebp + 0xb6], 0x38
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 56b74c: xor esi, esi
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 56b74e: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56b753: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56b756: cmp eax, ebx
        R.m.w32(((R.ebp + 0xb2) | 0) >>> 0, (R.eax >>> 0)); // 56b758: mov dword ptr [ebp + 0xb2], eax
        if (!R.zf) { pc = 0x56b7ce; continue; } // 56b75e: jne 0x56b7ce
        pc = 0x56b760; continue;
      case 0x56b760:
        R.eax = (((R.esp + 0x8c) | 0)) | 0; // 56b760: lea eax, [esp + 0x8c]
        R.ecx = (((R.esp + 0x18c) | 0)) | 0; // 56b767: lea ecx, [esp + 0x18c]
        R.push((R.eax >>> 0)); // 56b76e: push eax
        R.push((R.ecx >>> 0)); // 56b76f: push ecx
        R.push((R.ebx >>> 0)); // 56b770: push ebx
        R.push((R.ebx >>> 0)); // 56b771: push ebx
        R.push(0x9c4180); // 56b772: push 0x9c4180
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56b777: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56b77c: add esp, 0x14
        R.edx = (((R.esp + 0x8c) | 0)) | 0; // 56b77f: lea edx, [esp + 0x8c]
        R.eax = (((R.esp + 0x18c) | 0)) | 0; // 56b786: lea eax, [esp + 0x18c]
        R.push(0x24c); // 56b78d: push 0x24c
        R.push((R.edx >>> 0)); // 56b792: push edx
        R.push((R.eax >>> 0)); // 56b793: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56b794: call 0x90d130
        R.push((R.eax >>> 0)); // 56b799: push eax
        R.push(0x9870e8); // 56b79a: push 0x9870e8
        R.push(0xae24d0); // 56b79f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56b7a4: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56b7a9: push ebx
        R.push(0xae24d0); // 56b7aa: push 0xae24d0
        R.push(0x9870e0); // 56b7af: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56b7b4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56b7b9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56b7bc: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 56b7c2: xor eax, eax
        R.esi = (R.pop()) | 0; // 56b7c4: pop esi
        R.ebp = (R.pop()) | 0; // 56b7c5: pop ebp
        R.ebx = (R.pop()) | 0; // 56b7c6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x280, 32)) | 0; // 56b7c7: add esp, 0x280
        return R.ret(0); // 56b7cd: ret 
      case 0x56b7ce:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 56b7ce: mov eax, dword ptr [0xae23b4]
        R.push((R.edi >>> 0)); // 56b7d3: push edi
        R.edi = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 56b7d4: mov edi, dword ptr [0xae235c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 56b7da: xor edx, edx
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 56b7dc: cmp edi, ebx
        if (R.cLE) { pc = 0x56b81f; continue; } // 56b7de: jle 0x56b81f
        pc = 0x56b7e0; continue;
      case 0x56b7e0:
        R.ecx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 56b7e0: mov ecx, dword ptr [eax + 0x57]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 56b7e3: cmp ecx, ebx
        if (R.zf) { pc = 0x56b80a; continue; } // 56b7e5: je 0x56b80a
        pc = 0x56b7e7; continue;
      case 0x56b7e7:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 56b7e7: mov ecx, dword ptr [ecx]
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf5c4) | 0) >>> 0), 32); // 56b7e9: cmp ecx, dword ptr [0x9cf5c4]
        if (R.zf) { pc = 0x56b7f9; continue; } // 56b7ef: je 0x56b7f9
        pc = 0x56b7f1; continue;
      case 0x56b7f1:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf5c8) | 0) >>> 0), 32); // 56b7f1: cmp ecx, dword ptr [0x9cf5c8]
        if (!R.zf) { pc = 0x56b80a; continue; } // 56b7f7: jne 0x56b80a
        pc = 0x56b7f9; continue;
      case 0x56b7f9:
        R.ecx = (R.m.u32(((R.ebp + 0xb2) | 0) >>> 0)) | 0; // 56b7f9: mov ecx, dword ptr [ebp + 0xb2]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 56b7ff: inc esi
        R.m.w32(((R.ecx + R.esi * 4 + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 56b800: mov dword ptr [ecx + esi*4 - 4], eax
        R.edi = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 56b804: mov edi, dword ptr [0xae235c]
        pc = 0x56b80a; continue;
      case 0x56b80a:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebp + 0xb6) | 0) >>> 0), 32); // 56b80a: cmp esi, dword ptr [ebp + 0xb6]
        if (R.zf) { pc = 0x56b81f; continue; } // 56b810: je 0x56b81f
        pc = 0x56b812; continue;
      case 0x56b812:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 56b812: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x245, 32)) | 0; // 56b813: add eax, 0x245
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56b818: movsx ecx, dx
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 56b81b: cmp ecx, edi
        if (R.cL) { pc = 0x56b7e0; continue; } // 56b81d: jl 0x56b7e0
        pc = 0x56b81f; continue;
      case 0x56b81f:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 56b81f: mov eax, dword ptr [0xae23b4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 56b824: test edi, edi
        if (R.cLE) { pc = 0x56b87e; continue; } // 56b826: jle 0x56b87e
        pc = 0x56b828; continue;
      case 0x56b828:
        R.edx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 56b828: mov edx, dword ptr [eax + 0x57]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 56b82b: test edx, edx
        if (R.zf) { pc = 0x56b852; continue; } // 56b82d: je 0x56b852
        pc = 0x56b82f; continue;
      case 0x56b82f:
        R.ecx = (R.m.u32(((R.eax + 0x5b) | 0) >>> 0)) | 0; // 56b82f: mov ecx, dword ptr [eax + 0x5b]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 56b832: test ecx, ecx
        if (R.zf) { pc = 0x56b852; continue; } // 56b834: je 0x56b852
        pc = 0x56b836; continue;
      case 0x56b836:
        R.edi = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 56b836: mov edi, dword ptr [0x9cf69c]
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.edi >>> 0), 32); // 56b83c: cmp dword ptr [edx], edi
        if (!R.zf) { pc = 0x56b84c; continue; } // 56b83e: jne 0x56b84c
        pc = 0x56b840; continue;
      case 0x56b840:
        R.edx = (R.m.u32(((0x9cf5c8) | 0) >>> 0)) | 0; // 56b840: mov edx, dword ptr [0x9cf5c8]
        R.edi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 56b846: mov edi, dword ptr [ecx]
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 56b848: cmp edi, edx
        if (R.zf) { pc = 0x56b869; continue; } // 56b84a: je 0x56b869
        pc = 0x56b84c; continue;
      case 0x56b84c:
        R.edi = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 56b84c: mov edi, dword ptr [0xae235c]
        pc = 0x56b852; continue;
      case 0x56b852:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebp + 0xb6) | 0) >>> 0), 32); // 56b852: cmp esi, dword ptr [ebp + 0xb6]
        if (R.zf) { pc = 0x56b87e; continue; } // 56b858: je 0x56b87e
        pc = 0x56b85a; continue;
      case 0x56b85a:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 56b85a: inc ebx
        R.eax = (R.add((R.eax >>> 0), 0x245, 32)) | 0; // 56b85b: add eax, 0x245
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56b860: movsx ecx, bx
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 56b863: cmp ecx, edi
        if (R.cL) { pc = 0x56b828; continue; } // 56b865: jl 0x56b828
        pc = 0x56b867; continue;
      case 0x56b867:
        pc = 0x56b87e; continue; // 56b867: jmp 0x56b87e
      case 0x56b869:
        R.edx = (R.m.u32(((R.ebp + 0xb2) | 0) >>> 0)) | 0; // 56b869: mov edx, dword ptr [ebp + 0xb2]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 56b86f: inc esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 56b870: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.edx + R.esi * 4 + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 56b874: mov dword ptr [edx + esi*4 - 4], eax
        R.edi = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 56b878: mov edi, dword ptr [0xae235c]
        pc = 0x56b87e; continue;
      case 0x56b87e:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 56b87e: mov eax, dword ptr [ebp + 4]
        R.ecx = (R.m.u32(((R.eax + 0x5d) | 0) >>> 0)) | 0; // 56b881: mov ecx, dword ptr [eax + 0x5d]
        R.logic(R.m.u8(((R.ecx + 0x11c) | 0) >>> 0) & 0x4, 8); // 56b884: test byte ptr [ecx + 0x11c], 4
        if (R.zf) { pc = 0x56b927; continue; } // 56b88b: je 0x56b927
        pc = 0x56b891; continue;
      case 0x56b891:
        R.eax = (R.m.u32(((R.ebp + 0xb6) | 0) >>> 0)) | 0; // 56b891: mov eax, dword ptr [ebp + 0xb6]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x6); // 56b897: mov byte ptr [esp + 0x13], 6
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 56b89c: cmp esi, eax
        if (!R.cL) { pc = 0x56ba2b; continue; } // 56b89e: jge 0x56ba2b
        pc = 0x56b8a4; continue;
      case 0x56b8a4:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 56b8a4: mov eax, dword ptr [0xae23b4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 56b8a9: xor edx, edx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 56b8ab: test edi, edi
        if (R.cLE) { pc = 0x56b90e; continue; } // 56b8ad: jle 0x56b90e
        pc = 0x56b8af; continue;
      case 0x56b8af:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebp + 0xb6) | 0) >>> 0), 32); // 56b8af: cmp esi, dword ptr [ebp + 0xb6]
        if (!R.cL) { pc = 0x56b90e; continue; } // 56b8b5: jge 0x56b90e
        pc = 0x56b8b7; continue;
      case 0x56b8b7:
        R.ecx = (R.m.u32(((R.eax + 0x5b) | 0) >>> 0)) | 0; // 56b8b7: mov ecx, dword ptr [eax + 0x5b]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 56b8ba: test ecx, ecx
        if (R.zf) { pc = 0x56b901; continue; } // 56b8bc: je 0x56b901
        pc = 0x56b8be; continue;
      case 0x56b8be:
        R.ebx = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 56b8be: mov ebx, dword ptr [0x9cf69c]
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.ebx >>> 0), 32); // 56b8c4: cmp dword ptr [ecx], ebx
        if (!R.zf) { pc = 0x56b901; continue; } // 56b8c6: jne 0x56b901
        pc = 0x56b8c8; continue;
      case 0x56b8c8:
        R.ecx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 56b8c8: mov ecx, dword ptr [eax + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 56b8cb: test ecx, ecx
        if (R.zf) { pc = 0x56b901; continue; } // 56b8cd: je 0x56b901
        pc = 0x56b8cf; continue;
      case 0x56b8cf:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.ebx >>> 0), 32); // 56b8cf: cmp dword ptr [ecx], ebx
        if (!R.zf) { pc = 0x56b901; continue; } // 56b8d1: jne 0x56b901
        pc = 0x56b8d3; continue;
      case 0x56b8d3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 56b8d3: mov cl, byte ptr [esp + 0x13]
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 56b8d7: cmp cl, 6
        if (!R.zf) { pc = 0x56b8e1; continue; } // 56b8da: jne 0x56b8e1
        pc = 0x56b8dc; continue;
      case 0x56b8dc:
        R.sub(R.m.u8(((R.eax + 0x5f) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 56b8dc: cmp byte ptr [eax + 0x5f], cl
        if (R.cLE) { pc = 0x56b8e6; continue; } // 56b8df: jle 0x56b8e6
        pc = 0x56b8e1; continue;
      case 0x56b8e1:
        R.sub(R.m.u8(((R.eax + 0x5f) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 56b8e1: cmp byte ptr [eax + 0x5f], cl
        if (!R.zf) { pc = 0x56b901; continue; } // 56b8e4: jne 0x56b901
        pc = 0x56b8e6; continue;
      case 0x56b8e6:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56b8e6: test eax, eax
        if (R.zf) { pc = 0x56b901; continue; } // 56b8e8: je 0x56b901
        pc = 0x56b8ea; continue;
      case 0x56b8ea:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32); // 56b8ea: cmp eax, dword ptr [esp + 0x14]
        if (R.zf) { pc = 0x56b901; continue; } // 56b8ee: je 0x56b901
        pc = 0x56b8f0; continue;
      case 0x56b8f0:
        R.ecx = (R.m.u32(((R.ebp + 0xb2) | 0) >>> 0)) | 0; // 56b8f0: mov ecx, dword ptr [ebp + 0xb2]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 56b8f6: inc esi
        R.m.w32(((R.ecx + R.esi * 4 + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 56b8f7: mov dword ptr [ecx + esi*4 - 4], eax
        R.edi = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 56b8fb: mov edi, dword ptr [0xae235c]
        pc = 0x56b901; continue;
      case 0x56b901:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 56b901: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x245, 32)) | 0; // 56b902: add eax, 0x245
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56b907: movsx ecx, dx
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 56b90a: cmp ecx, edi
        if (R.cL) { pc = 0x56b8af; continue; } // 56b90c: jl 0x56b8af
        pc = 0x56b90e; continue;
      case 0x56b90e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 56b90e: mov cl, byte ptr [esp + 0x13]
        R.eax = (R.m.u32(((R.ebp + 0xb6) | 0) >>> 0)) | 0; // 56b912: mov eax, dword ptr [ebp + 0xb6]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 56b918: inc cl
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 56b91a: cmp esi, eax
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 56b91c: mov byte ptr [esp + 0x13], cl
        if (R.cL) { pc = 0x56b8a4; continue; } // 56b920: jl 0x56b8a4
        pc = 0x56b922; continue;
      case 0x56b922:
        pc = 0x56ba2b; continue; // 56b922: jmp 0x56ba2b
      case 0x56b927:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 56b927: mov eax, dword ptr [0xae23b4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 56b92c: xor cl, cl
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 56b92e: xor ebx, ebx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 56b930: test edi, edi
        if (R.cLE) { pc = 0x56b974; continue; } // 56b932: jle 0x56b974
        pc = 0x56b934; continue;
      case 0x56b934:
        R.edx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 56b934: mov edx, dword ptr [eax + 0x57]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 56b937: test edx, edx
        if (R.zf) { pc = 0x56b95f; continue; } // 56b939: je 0x56b95f
        pc = 0x56b93b; continue;
      case 0x56b93b:
        R.edi = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 56b93b: mov edi, dword ptr [0x9cf69c]
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.edi >>> 0), 32); // 56b941: cmp dword ptr [edx], edi
        if (!R.zf) { pc = 0x56b959; continue; } // 56b943: jne 0x56b959
        pc = 0x56b945; continue;
      case 0x56b945:
        R.sub(R.m.u32(((R.esp + 0x14) | 0) >>> 0), (R.eax >>> 0), 32); // 56b945: cmp dword ptr [esp + 0x14], eax
        if (R.zf) { pc = 0x56b959; continue; } // 56b949: je 0x56b959
        pc = 0x56b94b; continue;
      case 0x56b94b:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 56b94b: movsx edx, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 56b94e: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x1e, 8); // 56b950: cmp cl, 0x1e
        R.m.w32(((R.esp + R.edx * 4 + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 56b953: mov dword ptr [esp + edx*4 + 0x18], eax
        if (R.zf) { pc = 0x56b96e; continue; } // 56b957: je 0x56b96e
        pc = 0x56b959; continue;
      case 0x56b959:
        R.edi = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 56b959: mov edi, dword ptr [0xae235c]
        pc = 0x56b95f; continue;
      case 0x56b95f:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 56b95f: inc ebx
        R.eax = (R.add((R.eax >>> 0), 0x245, 32)) | 0; // 56b960: add eax, 0x245
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56b965: movsx edx, bx
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 56b968: cmp edx, edi
        if (R.cL) { pc = 0x56b934; continue; } // 56b96a: jl 0x56b934
        pc = 0x56b96c; continue;
      case 0x56b96c:
        pc = 0x56b974; continue; // 56b96c: jmp 0x56b974
      case 0x56b96e:
        R.edi = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 56b96e: mov edi, dword ptr [0xae235c]
        pc = 0x56b974; continue;
      case 0x56b974:
        R.eax = (R.m.u32(((R.ebp + 0xb6) | 0) >>> 0)) | 0; // 56b974: mov eax, dword ptr [ebp + 0xb6]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 56b97a: movsx edx, cl
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 56b97d: sub eax, esi
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 56b97f: cmp edx, eax
        if (!R.cL) { pc = 0x56b9e5; continue; } // 56b981: jge 0x56b9e5
        pc = 0x56b983; continue;
      case 0x56b983:
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 56b983: mov edx, dword ptr [0xae2350]
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 56b989: mov eax, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.edx >>> 0), 32)) | 0; // 56b98e: add edx, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 56b990: mov dword ptr [esp + 0x14], 0
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 56b998: sub edi, edx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 56b99a: test edi, edi
        if (R.cLE) { pc = 0x56b9e5; continue; } // 56b99c: jle 0x56b9e5
        pc = 0x56b99e; continue;
      case 0x56b99e:
        R.edx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 56b99e: mov edx, dword ptr [eax + 0x53]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 56b9a1: test edx, edx
        if (R.zf) { pc = 0x56b9d0; continue; } // 56b9a3: je 0x56b9d0
        pc = 0x56b9a5; continue;
      case 0x56b9a5:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 56b9a5: mov edx, dword ptr [edx]
        R.ebx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 56b9a7: mov ebx, dword ptr [0x9cf2e4]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 56b9ad: cmp edx, ebx
        if (!R.zf) { pc = 0x56b9d0; continue; } // 56b9af: jne 0x56b9d0
        pc = 0x56b9b1; continue;
      case 0x56b9b1:
        R.edx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 56b9b1: mov edx, dword ptr [eax + 0x57]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 56b9b4: test edx, edx
        if (R.zf) { pc = 0x56b9c2; continue; } // 56b9b6: je 0x56b9c2
        pc = 0x56b9b8; continue;
      case 0x56b9b8:
        R.ebx = (R.m.u32(((0x9cf764) | 0) >>> 0)) | 0; // 56b9b8: mov ebx, dword ptr [0x9cf764]
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.ebx >>> 0), 32); // 56b9be: cmp dword ptr [edx], ebx
        if (R.zf) { pc = 0x56b9d0; continue; } // 56b9c0: je 0x56b9d0
        pc = 0x56b9c2; continue;
      case 0x56b9c2:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 56b9c2: movsx edx, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 56b9c5: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x1e, 8); // 56b9c7: cmp cl, 0x1e
        R.m.w32(((R.esp + R.edx * 4 + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 56b9ca: mov dword ptr [esp + edx*4 + 0x18], eax
        if (R.zf) { pc = 0x56b9e5; continue; } // 56b9ce: je 0x56b9e5
        pc = 0x56b9d0; continue;
      case 0x56b9d0:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 56b9d0: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), 0x245, 32)) | 0; // 56b9d4: add eax, 0x245
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 56b9d9: inc edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 56b9da: mov dword ptr [esp + 0x14], edx
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56b9de: movsx edx, dx
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 56b9e1: cmp edx, edi
        if (R.cL) { pc = 0x56b99e; continue; } // 56b9e3: jl 0x56b99e
        pc = 0x56b9e5; continue;
      case 0x56b9e5:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0xb6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56b9e5: mov ax, word ptr [ebp + 0xb6]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 56b9ec: lea edx, [esp + 0x18]
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56b9f0: movsx cx, cl
        R.eax = ((R.eax & 0xffff0000) | (((R.sub(((R.eax >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 56b9f4: sub ax, si
        R.push((R.eax >>> 0)); // 56b9f7: push eax
        R.push((R.ecx >>> 0)); // 56b9f8: push ecx
        R.push((R.edx >>> 0)); // 56b9f9: push edx
        R.call(0x4afbd0, { n: 3, thisEcx: false, calleeClean: false }); // 56b9fa: call 0x4afbd0
        R.ecx = (R.m.u32(((R.ebp + 0xb6) | 0) >>> 0)) | 0; // 56b9ff: mov ecx, dword ptr [ebp + 0xb6]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 56ba05: add esp, 0xc
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 56ba08: xor eax, eax
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 56ba0a: cmp esi, ecx
        if (!R.cL) { pc = 0x56ba2b; continue; } // 56ba0c: jge 0x56ba2b
        pc = 0x56ba0e; continue;
      case 0x56ba0e:
        R.edx = (R.m.u32(((R.ebp + 0xb2) | 0) >>> 0)) | 0; // 56ba0e: mov edx, dword ptr [ebp + 0xb2]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 56ba14: inc esi
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56ba15: movsx ecx, ax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 56ba18: inc eax
        R.ecx = (R.m.u32(((R.esp + R.ecx * 4 + 0x18) | 0) >>> 0)) | 0; // 56ba19: mov ecx, dword ptr [esp + ecx*4 + 0x18]
        R.m.w32(((R.edx + R.esi * 4 + -0x4) | 0) >>> 0, (R.ecx >>> 0)); // 56ba1d: mov dword ptr [edx + esi*4 - 4], ecx
        R.ecx = (R.m.u32(((R.ebp + 0xb6) | 0) >>> 0)) | 0; // 56ba21: mov ecx, dword ptr [ebp + 0xb6]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 56ba27: cmp esi, ecx
        if (R.cL) { pc = 0x56ba0e; continue; } // 56ba29: jl 0x56ba0e
        pc = 0x56ba2b; continue;
      case 0x56ba2b:
        R.eax = (R.m.u32(((R.ebp + 0xb6) | 0) >>> 0)) | 0; // 56ba2b: mov eax, dword ptr [ebp + 0xb6]
        R.edi = (R.pop()) | 0; // 56ba31: pop edi
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 56ba32: cmp esi, eax
        if (R.zf) { pc = 0x56ba42; continue; } // 56ba34: je 0x56ba42
        pc = 0x56ba36; continue;
      case 0x56ba36:
        R.esi = (R.pop()) | 0; // 56ba36: pop esi
        R.ebp = (R.pop()) | 0; // 56ba37: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 56ba38: xor eax, eax
        R.ebx = (R.pop()) | 0; // 56ba3a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x280, 32)) | 0; // 56ba3b: add esp, 0x280
        return R.ret(0); // 56ba41: ret 
      case 0x56ba42:
        R.edx = (R.m.u32(((R.ebp + 0xb2) | 0) >>> 0)) | 0; // 56ba42: mov edx, dword ptr [ebp + 0xb2]
        R.push(0x53fd40); // 56ba48: push 0x53fd40
        R.push(0x4); // 56ba4d: push 4
        R.push((R.eax >>> 0)); // 56ba4f: push eax
        R.push((R.edx >>> 0)); // 56ba50: push edx
        R.call(0x945333, { n: 0, thisEcx: false, calleeClean: false }); // 56ba51: call 0x945333
        R.eax = (R.m.u32(((R.ebp + 0xb6) | 0) >>> 0)) | 0; // 56ba56: mov eax, dword ptr [ebp + 0xb6]
        R.push(0x4b0810); // 56ba5c: push 0x4b0810
        R.edx = R.eax < 0 ? -1 : 0; // 56ba61: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 56ba62: sub eax, edx
        R.push(0x4); // 56ba64: push 4
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 56ba66: sar eax, 1
        R.push((R.eax >>> 0)); // 56ba68: push eax
        R.eax = (R.m.u32(((R.ebp + 0xb2) | 0) >>> 0)) | 0; // 56ba69: mov eax, dword ptr [ebp + 0xb2]
        R.push((R.eax >>> 0)); // 56ba6f: push eax
        R.call(0x945333, { n: 0, thisEcx: false, calleeClean: false }); // 56ba70: call 0x945333
        R.eax = (R.m.u32(((R.ebp + 0xb6) | 0) >>> 0)) | 0; // 56ba75: mov eax, dword ptr [ebp + 0xb6]
        R.ecx = (R.m.u32(((R.ebp + 0xb2) | 0) >>> 0)) | 0; // 56ba7b: mov ecx, dword ptr [ebp + 0xb2]
        R.edx = R.eax < 0 ? -1 : 0; // 56ba81: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 56ba82: sub eax, edx
        R.push(0x4b0810); // 56ba84: push 0x4b0810
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 56ba89: sar eax, 1
        R.push(0x4); // 56ba8b: push 4
        R.push((R.eax >>> 0)); // 56ba8d: push eax
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 56ba8e: lea edx, [ecx + eax*4]
        R.push((R.edx >>> 0)); // 56ba91: push edx
        R.call(0x945333, { n: 12, thisEcx: false, calleeClean: false }); // 56ba92: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 56ba97: add esp, 0x30
        R.eax = (0x1) | 0; // 56ba9a: mov eax, 1
        R.esi = (R.pop()) | 0; // 56ba9f: pop esi
        R.ebp = (R.pop()) | 0; // 56baa0: pop ebp
        R.ebx = (R.pop()) | 0; // 56baa1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x280, 32)) | 0; // 56baa2: add esp, 0x280
        return R.ret(0); // 56baa8: ret 
      default: throw new Error(`f_56b730: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
