// 0x569540 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_569540(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x569540;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x569540:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 569540: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 569546: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 569547: mov ebx, ecx
        R.push((R.esi >>> 0)); // 569549: push esi
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x210) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56954a: mov si, word ptr [esp + 0x210]
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 569552: mov eax, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 569555: mov edx, dword ptr [ebx + 8]
        R.push((R.edi >>> 0)); // 569558: push edi
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 569559: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56955c: cmp ecx, edx
        if (R.cBE) { pc = 0x5695c5; continue; } // 56955e: jbe 0x5695c5
        pc = 0x569560; continue;
      case 0x569560:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 569560: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 569564: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 56956b: push edx
        R.push((R.eax >>> 0)); // 56956c: push eax
        R.push(0x0); // 56956d: push 0
        R.push(0x0); // 56956f: push 0
        R.push(0x9c3734); // 569571: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 569576: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56957b: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 56957e: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 569582: lea edx, [esp + 0x10c]
        R.push(0x86); // 569589: push 0x86
        R.push((R.ecx >>> 0)); // 56958e: push ecx
        R.push((R.edx >>> 0)); // 56958f: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 569590: call 0x90d130
        R.push((R.eax >>> 0)); // 569595: push eax
        R.push(0x9870e8); // 569596: push 0x9870e8
        R.push(0xae24d0); // 56959b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5695a0: call 0x944c9f
        R.push(0x0); // 5695a5: push 0
        R.push(0xae24d0); // 5695a7: push 0xae24d0
        R.push(0x9870e0); // 5695ac: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5695b1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5695b6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5695b9: mov dword ptr [0xb67a34], 0
        pc = 0x5695d4; continue; // 5695c3: jmp 0x5695d4
      case 0x5695c5:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5695c5: mov ecx, dword ptr [ebx]
        R.m.w16(((R.eax + R.ecx) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 5695c7: mov word ptr [eax + ecx], si
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5695cb: mov eax, dword ptr [ebx + 4]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 5695ce: add eax, 2
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5695d1: mov dword ptr [ebx + 4], eax
        pc = 0x5695d4; continue;
      case 0x5695d4:
        R.edi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5695d4: mov edi, dword ptr [ebx]
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5695d6: mov edx, dword ptr [ebx + 4]
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5695d9: movsx eax, si
        R.esi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 5695dc: mov esi, dword ptr [esp + 0x210]
        R.ecx = ((R.eax >>> 0)) | 0; // 5695e3: mov ecx, eax
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 5695e5: add edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 5695e7: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5695e9: shr ecx, 2
        R.str('rep movsd'); // 5695ec: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 5695ee: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5695f0: and ecx, 3
        R.str('rep movsb'); // 5695f3: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5695f5: mov ecx, dword ptr [ebx + 4]
        R.edi = (R.pop()) | 0; // 5695f8: pop edi
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5695f9: add ecx, eax
        R.esi = (R.pop()) | 0; // 5695fb: pop esi
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5695fc: mov dword ptr [ebx + 4], ecx
        R.ebx = (R.pop()) | 0; // 5695ff: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 569600: add esp, 0x200
        return R.ret(2); // 569606: ret 8
      default: throw new Error(`f_569540: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
