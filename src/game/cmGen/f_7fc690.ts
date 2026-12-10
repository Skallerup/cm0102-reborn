// 0x7fc690 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 55f270=0, 5e8290=9, 77ac00=1tc, 77ac30=3tc, 7ff990=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7fc690(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7fc690;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7fc690:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7fc690: sub esp, 0x200
        R.push((R.esi >>> 0)); // 7fc696: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7fc697: mov esi, ecx
        R.push((R.edi >>> 0)); // 7fc699: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7fc69a: xor edi, edi
        R.sub(R.m.u32(((R.esi + 0x3840) | 0) >>> 0), (R.edi >>> 0), 32); // 7fc69c: cmp dword ptr [esi + 0x3840], edi
        if (R.zf) { pc = 0x7fc7b2; continue; } // 7fc6a2: je 0x7fc7b2
        pc = 0x7fc6a8; continue;
      case 0x7fc6a8:
        R.ecx = (((R.esi + 0x132ea5) | 0)) | 0; // 7fc6a8: lea ecx, [esi + 0x132ea5]
        R.call(0x55f270, { n: 0, thisEcx: false, calleeClean: false }); // 7fc6ae: call 0x55f270
        R.sub(R.m.u32(((R.esi + 0x3830) | 0) >>> 0), (R.edi >>> 0), 32); // 7fc6b3: cmp dword ptr [esi + 0x3830], edi
        if (R.zf) { pc = 0x7fc7b2; continue; } // 7fc6b9: je 0x7fc7b2
        pc = 0x7fc6bf; continue;
      case 0x7fc6bf:
        R.eax = ((R.edi >>> 0)) | 0; // 7fc6bf: mov eax, edi
        R.m.w32(((R.esi + 0x3830) | 0) >>> 0, (R.edi >>> 0)); // 7fc6c1: mov dword ptr [esi + 0x3830], edi
        R.m.w32(((R.esi + 0x3802) | 0) >>> 0, (R.edi >>> 0)); // 7fc6c7: mov dword ptr [esi + 0x3802], edi
        R.edx = (R.m.u32(((R.esi + 0x3806) | 0) >>> 0)) | 0; // 7fc6cd: mov edx, dword ptr [esi + 0x3806]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 7fc6d3: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7fc6d6: cmp ecx, edx
        if (R.cBE) { pc = 0x7fc738; continue; } // 7fc6d8: jbe 0x7fc738
        pc = 0x7fc6da; continue;
      case 0x7fc6da:
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 7fc6da: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 7fc6de: lea eax, [esp + 0x108]
        R.push((R.edx >>> 0)); // 7fc6e5: push edx
        R.push((R.eax >>> 0)); // 7fc6e6: push eax
        R.push((R.edi >>> 0)); // 7fc6e7: push edi
        R.push((R.edi >>> 0)); // 7fc6e8: push edi
        R.push(0x9c3734); // 7fc6e9: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7fc6ee: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7fc6f3: add esp, 0x14
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 7fc6f6: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 7fc6fa: lea edx, [esp + 0x108]
        R.push(0x85); // 7fc701: push 0x85
        R.push((R.ecx >>> 0)); // 7fc706: push ecx
        R.push((R.edx >>> 0)); // 7fc707: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7fc708: call 0x90d130
        R.push((R.eax >>> 0)); // 7fc70d: push eax
        R.push(0x9870e8); // 7fc70e: push 0x9870e8
        R.push(0xae24d0); // 7fc713: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7fc718: call 0x944c9f
        R.push((R.edi >>> 0)); // 7fc71d: push edi
        R.push(0xae24d0); // 7fc71e: push 0xae24d0
        R.push(0x9870e0); // 7fc723: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7fc728: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7fc72d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 7fc730: mov dword ptr [0xb67a34], edi
        pc = 0x7fc74f; continue; // 7fc736: jmp 0x7fc74f
      case 0x7fc738:
        R.ecx = (R.m.u32(((R.esi + 0x37fe) | 0) >>> 0)) | 0; // 7fc738: mov ecx, dword ptr [esi + 0x37fe]
        R.m.w8(((R.ecx + R.eax) | 0) >>> 0, 0x4); // 7fc73e: mov byte ptr [ecx + eax], 4
        R.eax = (R.m.u32(((R.esi + 0x3802) | 0) >>> 0)) | 0; // 7fc742: mov eax, dword ptr [esi + 0x3802]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7fc748: inc eax
        R.m.w32(((R.esi + 0x3802) | 0) >>> 0, (R.eax >>> 0)); // 7fc749: mov dword ptr [esi + 0x3802], eax
        pc = 0x7fc74f; continue;
      case 0x7fc74f:
        R.edx = (R.m.u32(((R.esi + 0x3802) | 0) >>> 0)) | 0; // 7fc74f: mov edx, dword ptr [esi + 0x3802]
        R.eax = (R.m.u32(((R.esi + 0x37fe) | 0) >>> 0)) | 0; // 7fc755: mov eax, dword ptr [esi + 0x37fe]
        R.ecx = (R.m.u32(((R.esi + 0x3840) | 0) >>> 0)) | 0; // 7fc75b: mov ecx, dword ptr [esi + 0x3840]
        R.push((R.ebx >>> 0)); // 7fc761: push ebx
        R.push((R.ebp >>> 0)); // 7fc762: push ebp
        R.push((R.edi >>> 0)); // 7fc763: push edi
        R.push((R.edx >>> 0)); // 7fc764: push edx
        R.push((R.eax >>> 0)); // 7fc765: push eax
        R.call(0x77ac30, { n: 3, thisEcx: true, calleeClean: true }); // 7fc766: call 0x77ac30
        R.ebx = (((R.esi + 0x380c) | 0)) | 0; // 7fc76b: lea ebx, [esi + 0x380c]
        R.edi = (((R.esi + 0xad4) | 0)) | 0; // 7fc771: lea edi, [esi + 0xad4]
        R.ebp = (0xf) | 0; // 7fc777: mov ebp, 0xf
        pc = 0x7fc77c; continue;
      case 0x7fc77c:
        R.sub(R.m.u16(((R.ebx) | 0) >>> 0), 0x0, 16); // 7fc77c: cmp word ptr [ebx], 0
        if (R.cLE) { pc = 0x7fc7a4; continue; } // 7fc780: jle 0x7fc7a4
        pc = 0x7fc782; continue;
      case 0x7fc782:
        R.ecx = (R.m.u32(((R.edi + 0x2) | 0) >>> 0)) | 0; // 7fc782: mov ecx, dword ptr [edi + 2]
        R.push(0xffffffff); // 7fc785: push -1
        R.push((R.ecx >>> 0)); // 7fc787: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 7fc788: mov ecx, esi
        R.call(0x7ff990, { n: 2, thisEcx: true, calleeClean: true }); // 7fc78a: call 0x7ff990
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7fc78f: mov dx, word ptr [edi]
        R.ecx = (R.m.u32(((R.esi + 0x3840) | 0) >>> 0)) | 0; // 7fc792: mov ecx, dword ptr [esi + 0x3840]
        R.push((R.edx >>> 0)); // 7fc798: push edx
        R.call(0x77ac00, { n: 1, thisEcx: true, calleeClean: true }); // 7fc799: call 0x77ac00
        R.sub(R.m.u16(((R.ebx) | 0) >>> 0), 0x0, 16); // 7fc79e: cmp word ptr [ebx], 0
        if (!R.cLE) { pc = 0x7fc782; continue; } // 7fc7a2: jg 0x7fc782
        pc = 0x7fc7a4; continue;
      case 0x7fc7a4:
        R.ebx = (R.add((R.ebx >>> 0), 0x2, 32)) | 0; // 7fc7a4: add ebx, 2
        R.edi = (R.add((R.edi >>> 0), 0x300, 32)) | 0; // 7fc7a7: add edi, 0x300
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 7fc7ad: dec ebp
        if (!R.zf) { pc = 0x7fc77c; continue; } // 7fc7ae: jne 0x7fc77c
        pc = 0x7fc7b0; continue;
      case 0x7fc7b0:
        R.ebp = (R.pop()) | 0; // 7fc7b0: pop ebp
        R.ebx = (R.pop()) | 0; // 7fc7b1: pop ebx
        pc = 0x7fc7b2; continue;
      case 0x7fc7b2:
        R.edi = (R.pop()) | 0; // 7fc7b2: pop edi
        R.esi = (R.pop()) | 0; // 7fc7b3: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7fc7b4: add esp, 0x200
        return R.ret(0); // 7fc7ba: ret 
      default: throw new Error(`f_7fc690: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
