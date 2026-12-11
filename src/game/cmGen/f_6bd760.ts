// 0x6bd760 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6bd760(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6bd760;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6bd760:
        R.push((R.ebx >>> 0)); // 6bd760: push ebx
        R.push((R.esi >>> 0)); // 6bd761: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6bd762: mov esi, ecx
        R.push((R.edi >>> 0)); // 6bd764: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6bd765: xor edi, edi
        R.ebx = (0x14) | 0; // 6bd767: mov ebx, 0x14
        R.m.w8(((R.esi + 0x8eb8) | 0) >>> 0, 0x0); // 6bd76c: mov byte ptr [esi + 0x8eb8], 0
        pc = 0x6bd773; continue;
      case 0x6bd773:
        R.push(0x2); // 6bd773: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bd775: call 0x90cfc0
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bd77a: movsx ecx, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bd77d: add esp, 4
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6bd780: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.edi + R.ecx * 4) | 0)) | 0; // 6bd783: lea ecx, [edi + ecx*4]
        R.edx = (((R.ecx * 8) | 0)) | 0; // 6bd786: lea edx, [ecx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bd78d: sub edx, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6bd78f: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bd792: sub edx, ecx
        R.ecx = (((R.esi + R.edx * 2 + 0x4796) | 0)) | 0; // 6bd794: lea ecx, [esi + edx*2 + 0x4796]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.edx * 2 + 0x47af) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd79b: mov dl, byte ptr [esi + edx*2 + 0x47af]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6bd7a2: test dl, dl
        if (R.cL) { pc = 0x6bd7c2; continue; } // 6bd7a4: jl 0x6bd7c2
        pc = 0x6bd7a6; continue;
      case 0x6bd7a6:
        R.edx = (((R.m.u8(((R.esi + 0x8eb8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd7a6: movsx edx, byte ptr [esi + 0x8eb8]
        R.m.w32(((R.esi + R.edx * 4 + 0x8f7e) | 0) >>> 0, (R.ecx >>> 0)); // 6bd7ad: mov dword ptr [esi + edx*4 + 0x8f7e], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd7b4: mov cl, byte ptr [esi + 0x8eb8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bd7ba: inc cl
        R.m.w8(((R.esi + 0x8eb8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bd7bc: mov byte ptr [esi + 0x8eb8], cl
        pc = 0x6bd7c2; continue;
      case 0x6bd7c2:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6bd7c2: xor ecx, ecx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bd7c4: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bd7c6: sete cl
        R.eax = ((R.ecx >>> 0)) | 0; // 6bd7c9: mov eax, ecx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6bd7cb: lea edx, [eax + eax*4]
        R.eax = (((R.edi + R.edx * 4) | 0)) | 0; // 6bd7ce: lea eax, [edi + edx*4]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6bd7d1: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bd7d8: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6bd7da: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bd7dd: sub ecx, eax
        R.eax = (((R.esi + R.ecx * 2 + 0x4796) | 0)) | 0; // 6bd7df: lea eax, [esi + ecx*2 + 0x4796]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx * 2 + 0x47af) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd7e6: mov cl, byte ptr [esi + ecx*2 + 0x47af]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bd7ed: test cl, cl
        if (R.cL) { pc = 0x6bd80d; continue; } // 6bd7ef: jl 0x6bd80d
        pc = 0x6bd7f1; continue;
      case 0x6bd7f1:
        R.edx = (((R.m.u8(((R.esi + 0x8eb8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd7f1: movsx edx, byte ptr [esi + 0x8eb8]
        R.m.w32(((R.esi + R.edx * 4 + 0x8f7e) | 0) >>> 0, (R.eax >>> 0)); // 6bd7f8: mov dword ptr [esi + edx*4 + 0x8f7e], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd7ff: mov al, byte ptr [esi + 0x8eb8]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bd805: inc al
        R.m.w8(((R.esi + 0x8eb8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bd807: mov byte ptr [esi + 0x8eb8], al
        pc = 0x6bd80d; continue;
      case 0x6bd80d:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6bd80d: inc edi
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6bd80e: dec ebx
        if (!R.zf) { pc = 0x6bd773; continue; } // 6bd80f: jne 0x6bd773
        pc = 0x6bd815; continue;
      case 0x6bd815:
        R.m.w32(((0xb67a64) | 0) >>> 0, (R.esi >>> 0)); // 6bd815: mov dword ptr [0xb67a64], esi
        R.push(0x6bd840); // 6bd81b: push 0x6bd840
        R.eax = (((R.m.u8(((R.esi + 0x8eb8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd820: movsx eax, byte ptr [esi + 0x8eb8]
        R.push(0x4); // 6bd827: push 4
        R.esi = (R.add((R.esi >>> 0), 0x8f7e, 32)) | 0; // 6bd829: add esi, 0x8f7e
        R.push((R.eax >>> 0)); // 6bd82f: push eax
        R.push((R.esi >>> 0)); // 6bd830: push esi
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 6bd831: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6bd836: add esp, 0x10
        R.edi = (R.pop()) | 0; // 6bd839: pop edi
        R.esi = (R.pop()) | 0; // 6bd83a: pop esi
        R.ebx = (R.pop()) | 0; // 6bd83b: pop ebx
        return R.ret(0); // 6bd83c: ret 
      default: throw new Error(`f_6bd760: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
