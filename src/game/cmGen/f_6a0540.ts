// 0x6a0540 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6a0540(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6a0540;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x6a0540:
        R.eax = (0) | 0; // 6a0540: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 6a0546: push -1
        R.push(0x95cd8b); // 6a0548: push 0x95cd8b
        R.push((R.eax >>> 0)); // 6a054d: push eax
        /* fs */ // 6a054e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe8, 32)) | 0; // 6a0555: sub esp, 0xe8
        R.push((R.esi >>> 0)); // 6a055b: push esi
        R.esi = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 6a055c: mov esi, dword ptr [esp + 0xfc]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6a0563: test esi, esi
        R.push((R.edi >>> 0)); // 6a0565: push edi
        if (R.zf) { pc = 0x6a0668; continue; } // 6a0566: je 0x6a0668
        pc = 0x6a056c; continue;
      case 0x6a056c:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 6a056c: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a056f: test eax, eax
        if (R.zf) { pc = 0x6a0668; continue; } // 6a0571: je 0x6a0668
        pc = 0x6a0577; continue;
      case 0x6a0577:
        R.edi = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 6a0577: mov edi, dword ptr [esp + 0x104]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6a057e: test edi, edi
        if (R.zf) { pc = 0x6a0668; continue; } // 6a0580: je 0x6a0668
        pc = 0x6a0586; continue;
      case 0x6a0586:
        R.eax = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 6a0586: mov eax, dword ptr [0xdd6ec8]
        R.ecx = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 6a058b: mov ecx, dword ptr [0xdd6ecc]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a0591: mov dx, word ptr [0xae2c92]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 6a0598: mov dword ptr [esp + 8], eax
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 6a059c: mov dword ptr [esp + 0xc], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a05a0: mov cx, word ptr [esp + 0xa]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 6a05a5: cmp cx, dx
        if (!R.cBE) { pc = 0x6a0668; continue; } // 6a05a8: ja 0x6a0668
        pc = 0x6a05ae; continue;
      case 0x6a05ae:
        if (R.cf) { pc = 0x6a05c6; continue; } // 6a05ae: jb 0x6a05c6
        pc = 0x6a05b0; continue;
      case 0x6a05b0:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6a05b0: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 6a05b2: cmp ax, word ptr [0xae2c90]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6a05b9: setg dl
        R.eax = ((R.edx >>> 0)) | 0; // 6a05bc: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a05be: test eax, eax
        if (!R.zf) { pc = 0x6a0668; continue; } // 6a05c0: jne 0x6a0668
        pc = 0x6a05c6; continue;
      case 0x6a05c6:
        R.push(0x0); // 6a05c6: push 0
        R.push(0x1775); // 6a05c8: push 0x1775
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6a05cd: lea ecx, [esp + 0x18]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 6a05d1: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a05d6: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 6a05d8: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 6a05dc: push eax
        R.push(0x0); // 6a05dd: push 0
        R.m.w32(((R.esp + 0x100) | 0) >>> 0, 0x0); // 6a05df: mov dword ptr [esp + 0x100], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a05ea: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6a05ef: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 6a05f2: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 6a05f5: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 6a05f9: push edx
        R.push(0x1); // 6a05fa: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a05fc: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 6a0601: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 6a0604: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 6a0607: push ecx
        R.push(0x2); // 6a0608: push 2
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6a060a: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a060e: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 6a0613: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 6a0616: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 6a061a: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 6a061d: push eax
        R.push(0x3); // 6a061e: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a0620: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 6a0625: mov ecx, dword ptr [esi + 0x39]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6a0628: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 6a062a: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 6a062e: push edx
        R.push(0x4); // 6a062f: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a0631: call 0x785790
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a0636: mov eax, dword ptr [edi]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 6a0638: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 6a063c: push eax
        R.push(0x5); // 6a063d: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a063f: call 0x785790
        R.ecx = (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a0644: movsx ecx, byte ptr [esi + 0x3d]
        R.push((R.ecx >>> 0)); // 6a0648: push ecx
        R.push(0x6); // 6a0649: push 6
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6a064b: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a064f: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 6a0654: mov edx, dword ptr [esi + 0x39]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 6a0657: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 6a065d: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 6a0661: push edx
        R.push((R.eax >>> 0)); // 6a0662: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 6a0663: call 0x7861e0
        pc = 0x6a0668; continue;
      case 0x6a0668:
        R.ecx = (R.m.u32(((R.esp + 0xf0) | 0) >>> 0)) | 0; // 6a0668: mov ecx, dword ptr [esp + 0xf0]
        R.edi = (R.pop()) | 0; // 6a066f: pop edi
        R.esi = (R.pop()) | 0; // 6a0670: pop esi
        /* fs */ // 6a0671: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xf4, 32)) | 0; // 6a0678: add esp, 0xf4
        return R.ret(2); // 6a067e: ret 8
      default: throw new Error(`f_6a0540: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
