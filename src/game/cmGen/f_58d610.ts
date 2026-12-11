// 0x58d610 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58d610(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58d610;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x58d610:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 58d610: sub esp, 0x204
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 58d616: mov eax, dword ptr [0xae2350]
        R.push((R.ebx >>> 0)); // 58d61b: push ebx
        R.push((R.ebp >>> 0)); // 58d61c: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 58d61d: mov ebp, ecx
        R.ecx = (((R.eax * 4) | 0)) | 0; // 58d61f: lea ecx, [eax*4]
        R.push((R.edi >>> 0)); // 58d626: push edi
        R.push((R.ecx >>> 0)); // 58d627: push ecx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 58d628: xor edi, edi
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 58d62a: call 0x944e46
        R.ebx = ((R.eax >>> 0)) | 0; // 58d62f: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58d631: add esp, 4
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 58d634: cmp ebx, edi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 58d636: mov dword ptr [esp + 0xc], ebx
        if (!R.zf) { pc = 0x58d6a6; continue; } // 58d63a: jne 0x58d6a6
        pc = 0x58d63c; continue;
      case 0x58d63c:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 58d63c: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 58d640: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 58d647: push edx
        R.push((R.eax >>> 0)); // 58d648: push eax
        R.push((R.edi >>> 0)); // 58d649: push edi
        R.push((R.edi >>> 0)); // 58d64a: push edi
        R.push(0x9c74f4); // 58d64b: push 0x9c74f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58d650: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58d655: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 58d658: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 58d65c: lea edx, [esp + 0x110]
        R.push(0x1e3); // 58d663: push 0x1e3
        R.push((R.ecx >>> 0)); // 58d668: push ecx
        R.push((R.edx >>> 0)); // 58d669: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58d66a: call 0x90d130
        R.push((R.eax >>> 0)); // 58d66f: push eax
        R.push(0x9870e8); // 58d670: push 0x9870e8
        R.push(0xae24d0); // 58d675: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 58d67a: call 0x944c9f
        R.push((R.edi >>> 0)); // 58d67f: push edi
        R.push(0xae24d0); // 58d680: push 0xae24d0
        R.push(0x9870e0); // 58d685: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 58d68a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 58d68f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 58d692: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 58d698: xor eax, eax
        R.edi = (R.pop()) | 0; // 58d69a: pop edi
        R.ebp = (R.pop()) | 0; // 58d69b: pop ebp
        R.ebx = (R.pop()) | 0; // 58d69c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 58d69d: add esp, 0x204
        return R.ret(1); // 58d6a3: ret 4
      case 0x58d6a6:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 58d6a6: mov eax, dword ptr [0xae2350]
        R.ecx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 58d6ab: mov ecx, dword ptr [0xae23a8]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 58d6b1: xor edx, edx
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 58d6b3: cmp eax, edi
        if (R.cLE) { pc = 0x58d6e6; continue; } // 58d6b5: jle 0x58d6e6
        pc = 0x58d6b7; continue;
      case 0x58d6b7:
        R.push((R.esi >>> 0)); // 58d6b7: push esi
        R.esi = (((R.ecx + 0x71) | 0)) | 0; // 58d6b8: lea esi, [ecx + 0x71]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 58d6bb: xor eax, eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 58d6bd: mov ecx, ebx
        pc = 0x58d6bf; continue;
      case 0x58d6bf:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0x0, 32); // 58d6bf: cmp dword ptr [esi], 0
        if (R.zf) { pc = 0x58d6d3; continue; } // 58d6c2: je 0x58d6d3
        pc = 0x58d6c4; continue;
      case 0x58d6c4:
        R.ebx = ((R.eax >>> 0)) | 0; // 58d6c4: mov ebx, eax
        R.ebx = (R.add((R.ebx >>> 0), R.m.u32(((R.ebp) | 0) >>> 0), 32)) | 0; // 58d6c6: add ebx, dword ptr [ebp]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 58d6c9: inc edi
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebx >>> 0)); // 58d6ca: mov dword ptr [ecx], ebx
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 58d6cc: mov ebx, dword ptr [esp + 0x10]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 58d6d0: add ecx, 4
        pc = 0x58d6d3; continue;
      case 0x58d6d3:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 58d6d3: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x2c, 32)) | 0; // 58d6d4: add eax, 0x2c
        R.esi = (R.add((R.esi >>> 0), 0x122, 32)) | 0; // 58d6d7: add esi, 0x122
        R.sub((R.edx >>> 0), R.m.u32(((0xae2350) | 0) >>> 0), 32); // 58d6dd: cmp edx, dword ptr [0xae2350]
        if (R.cL) { pc = 0x58d6bf; continue; } // 58d6e3: jl 0x58d6bf
        pc = 0x58d6e5; continue;
      case 0x58d6e5:
        R.esi = (R.pop()) | 0; // 58d6e5: pop esi
        pc = 0x58d6e6; continue;
      case 0x58d6e6:
        R.push(0x58e240); // 58d6e6: push 0x58e240
        R.push(0x4); // 58d6eb: push 4
        R.push((R.edi >>> 0)); // 58d6ed: push edi
        R.push((R.ebx >>> 0)); // 58d6ee: push ebx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 58d6ef: call 0x945333
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 58d6f4: mov eax, dword ptr [esp + 0x224]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 58d6fb: add esp, 0x10
        R.m.w32(((R.eax) | 0) >>> 0, (R.edi >>> 0)); // 58d6fe: mov dword ptr [eax], edi
        R.edi = (R.pop()) | 0; // 58d700: pop edi
        R.eax = ((R.ebx >>> 0)) | 0; // 58d701: mov eax, ebx
        R.ebp = (R.pop()) | 0; // 58d703: pop ebp
        R.ebx = (R.pop()) | 0; // 58d704: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 58d705: add esp, 0x204
        return R.ret(1); // 58d70b: ret 4
      default: throw new Error(`f_58d610: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
