// 0x567ff0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_567ff0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x567ff0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x567ff0:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 567ff0: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 567ff6: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 567ff7: mov ebx, ecx
        R.push((R.esi >>> 0)); // 567ff9: push esi
        R.push((R.edi >>> 0)); // 567ffa: push edi
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 567ffb: mov eax, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 567ffe: mov edx, dword ptr [ebx + 8]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 568001: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 568004: cmp ecx, edx
        if (R.cBE) { pc = 0x568071; continue; } // 568006: jbe 0x568071
        pc = 0x568008; continue;
      case 0x568008:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 568008: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 56800c: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 568013: push eax
        R.push((R.ecx >>> 0)); // 568014: push ecx
        R.push(0x0); // 568015: push 0
        R.push(0x0); // 568017: push 0
        R.push(0x9c3734); // 568019: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56801e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 568023: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 568026: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 56802a: lea eax, [esp + 0x110]
        R.push(0x90); // 568031: push 0x90
        R.push((R.edx >>> 0)); // 568036: push edx
        R.push((R.eax >>> 0)); // 568037: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 568038: call 0x90d130
        R.push((R.eax >>> 0)); // 56803d: push eax
        R.push(0x9870e8); // 56803e: push 0x9870e8
        R.push(0xae24d0); // 568043: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 568048: call 0x944c9f
        R.push(0x0); // 56804d: push 0
        R.push(0xae24d0); // 56804f: push 0xae24d0
        R.push(0x9870e0); // 568054: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 568059: call 0x5e8290
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 56805e: mov eax, dword ptr [esp + 0x30]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 568062: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 568065: mov dword ptr [0xb67a34], 0
        pc = 0x56807a; continue; // 56806f: jmp 0x56807a
      case 0x568071:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 568071: mov edx, dword ptr [ebx]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 568073: mov ax, word ptr [eax + edx]
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 568077: mov dword ptr [ebx + 4], ecx
        pc = 0x56807a; continue;
      case 0x56807a:
        R.esi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 56807a: mov esi, dword ptr [ebx]
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 56807c: mov edx, dword ptr [ebx + 4]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 56807f: movsx eax, ax
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 568082: mov edi, dword ptr [esp + 0x214]
        R.ecx = ((R.eax >>> 0)) | 0; // 568089: mov ecx, eax
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 56808b: add esi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 56808d: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 56808f: shr ecx, 2
        R.str('rep movsd'); // 568092: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 568094: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 568096: and ecx, 3
        R.str('rep movsb'); // 568099: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 56809b: mov ecx, dword ptr [ebx + 4]
        R.edi = (R.pop()) | 0; // 56809e: pop edi
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 56809f: add ecx, eax
        R.esi = (R.pop()) | 0; // 5680a1: pop esi
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5680a2: mov dword ptr [ebx + 4], ecx
        R.ebx = (R.pop()) | 0; // 5680a5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 5680a6: add esp, 0x204
        return R.ret(1); // 5680ac: ret 4
      default: throw new Error(`f_567ff0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
