// 0x940160 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9443a0=2, 944480=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_940160(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x940160;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x940160:
        R.push((R.esi >>> 0)); // 940160: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 940161: mov esi, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 940165: push edi
        R.eax = (R.m.u32(((R.esi + 0x21f4) | 0) >>> 0)) | 0; // 940166: mov eax, dword ptr [esi + 0x21f4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94016c: test eax, eax
        if (!R.zf) { pc = 0x9401af; continue; } // 94016e: jne 0x9401af
        pc = 0x940170; continue;
      case 0x940170:
        R.ecx = (((R.esi + 0x2170) | 0)) | 0; // 940170: lea ecx, [esi + 0x2170]
        R.edi = (0x400) | 0; // 940176: mov edi, 0x400
        R.eax = (((R.esi + 0x170) | 0)) | 0; // 94017b: lea eax, [esi + 0x170]
        R.m.w32(((R.esi + 0x21f4) | 0) >>> 0, 0x20); // 940181: mov dword ptr [esi + 0x21f4], 0x20
        R.m.w32(((R.esi + 0x21f0) | 0) >>> 0, (R.ecx >>> 0)); // 94018b: mov dword ptr [esi + 0x21f0], ecx
        R.m.w32(((R.esi + 0x21f8) | 0) >>> 0, 0x0); // 940191: mov dword ptr [esi + 0x21f8], 0
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 94019b: mov dword ptr [ecx], eax
        R.ecx = (((R.eax + R.edi * 8) | 0)) | 0; // 94019d: lea ecx, [eax + edi*8]
        R.m.w32(((R.esi + 0x168) | 0) >>> 0, (R.eax >>> 0)); // 9401a0: mov dword ptr [esi + 0x168], eax
        R.m.w32(((R.esi + 0x16c) | 0) >>> 0, (R.ecx >>> 0)); // 9401a6: mov dword ptr [esi + 0x16c], ecx
        R.edi = (R.pop()) | 0; // 9401ac: pop edi
        R.esi = (R.pop()) | 0; // 9401ad: pop esi
        return R.ret(0); // 9401ae: ret 
      case 0x9401af:
        R.edi = (R.m.u32(((R.esi + 0x40) | 0) >>> 0)) | 0; // 9401af: mov edi, dword ptr [esi + 0x40]
        R.edx = (R.m.u32(((R.esi + 0x34) | 0) >>> 0)) | 0; // 9401b2: mov edx, dword ptr [esi + 0x34]
        R.ecx = (R.m.u32(((R.esi + 0x38) | 0) >>> 0)) | 0; // 9401b5: mov ecx, dword ptr [esi + 0x38]
        R.push((R.ebx >>> 0)); // 9401b8: push ebx
        R.edi = (R.sub((R.edi >>> 0), R.m.u32(((R.esi + 0x3c) | 0) >>> 0), 32)) | 0; // 9401b9: sub edi, dword ptr [esi + 0x3c]
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 9401bc: sub edi, edx
        R.edx = (R.m.u32(((R.esi + 0x21f8) | 0) >>> 0)) | 0; // 9401be: mov edx, dword ptr [esi + 0x21f8]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 9401c4: add edi, ecx
        R.ecx = (R.m.u32(((R.esi + 0x21f4) | 0) >>> 0)) | 0; // 9401c6: mov ecx, dword ptr [esi + 0x21f4]
        R.edi = (R.sar((R.edi >>> 0), 0x6, 32)) | 0; // 9401cc: sar edi, 6
        R.edi = (R.add((R.edi >>> 0), 0x100, 32)) | 0; // 9401cf: add edi, 0x100
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 9401d5: inc edx
        R.eax = ((R.edx >>> 0)) | 0; // 9401d6: mov eax, edx
        R.m.w32(((R.esi + 0x21f8) | 0) >>> 0, (R.edx >>> 0)); // 9401d8: mov dword ptr [esi + 0x21f8], edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 9401de: cmp eax, ecx
        if (R.cL) { pc = 0x94024b; continue; } // 9401e0: jl 0x94024b
        pc = 0x9401e2; continue;
      case 0x9401e2:
        R.ecx = (R.m.u32(((R.esi + 0x21f0) | 0) >>> 0)) | 0; // 9401e2: mov ecx, dword ptr [esi + 0x21f0]
        R.ebx = (((R.esi + 0x2170) | 0)) | 0; // 9401e8: lea ebx, [esi + 0x2170]
        R.eax = (R.add((R.eax >>> 0), (R.eax >>> 0), 32)) | 0; // 9401ee: add eax, eax
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 9401f0: cmp ecx, ebx
        R.m.w32(((R.esi + 0x21f4) | 0) >>> 0, (R.eax >>> 0)); // 9401f2: mov dword ptr [esi + 0x21f4], eax
        if (!R.zf) { pc = 0x940231; continue; } // 9401f8: jne 0x940231
        pc = 0x9401fa; continue;
      case 0x9401fa:
        R.ecx = (R.m.u32(((R.esi + 0x2222) | 0) >>> 0)) | 0; // 9401fa: mov ecx, dword ptr [esi + 0x2222]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 940200: shl eax, 2
        R.push((R.eax >>> 0)); // 940203: push eax
        R.push((R.ecx >>> 0)); // 940204: push ecx
        R.call(0x9443a0, { n: 2, thisEcx: false, calleeClean: false }); // 940205: call 0x9443a0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 94020a: add esp, 8
        R.m.w32(((R.esi + 0x21f0) | 0) >>> 0, (R.eax >>> 0)); // 94020d: mov dword ptr [esi + 0x21f0], eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 940213: xor eax, eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 940215: mov ecx, ebx
        pc = 0x940217; continue;
      case 0x940217:
        R.edx = (R.m.u32(((R.esi + 0x21f0) | 0) >>> 0)) | 0; // 940217: mov edx, dword ptr [esi + 0x21f0]
        R.ebx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 94021d: mov ebx, dword ptr [ecx]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 94021f: add ecx, 4
        R.m.w32(((R.eax + R.edx) | 0) >>> 0, (R.ebx >>> 0)); // 940222: mov dword ptr [eax + edx], ebx
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 940225: add eax, 4
        R.sub((R.eax >>> 0), 0x80, 32); // 940228: cmp eax, 0x80
        if (R.cL) { pc = 0x940217; continue; } // 94022d: jl 0x940217
        pc = 0x94022f; continue;
      case 0x94022f:
        pc = 0x94024b; continue; // 94022f: jmp 0x94024b
      case 0x940231:
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 940231: shl eax, 2
        R.push((R.eax >>> 0)); // 940234: push eax
        R.push((R.ecx >>> 0)); // 940235: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x2222) | 0) >>> 0)) | 0; // 940236: mov ecx, dword ptr [esi + 0x2222]
        R.push((R.ecx >>> 0)); // 94023c: push ecx
        R.call(0x944480, { n: 3, thisEcx: false, calleeClean: false }); // 94023d: call 0x944480
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 940242: add esp, 0xc
        R.m.w32(((R.esi + 0x21f0) | 0) >>> 0, (R.eax >>> 0)); // 940245: mov dword ptr [esi + 0x21f0], eax
        pc = 0x94024b; continue;
      case 0x94024b:
        R.eax = (R.m.u32(((R.esi + 0x2222) | 0) >>> 0)) | 0; // 94024b: mov eax, dword ptr [esi + 0x2222]
        R.edx = (((R.edi * 8) | 0)) | 0; // 940251: lea edx, [edi*8]
        R.push((R.edx >>> 0)); // 940258: push edx
        R.push((R.eax >>> 0)); // 940259: push eax
        R.call(0x9443a0, { n: 2, thisEcx: false, calleeClean: false }); // 94025a: call 0x9443a0
        R.ecx = (R.m.u32(((R.esi + 0x21f8) | 0) >>> 0)) | 0; // 94025f: mov ecx, dword ptr [esi + 0x21f8]
        R.edx = (R.m.u32(((R.esi + 0x21f0) | 0) >>> 0)) | 0; // 940265: mov edx, dword ptr [esi + 0x21f0]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 94026b: add esp, 8
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 94026e: mov dword ptr [edx + ecx*4], eax
        R.ecx = (((R.eax + R.edi * 8) | 0)) | 0; // 940271: lea ecx, [eax + edi*8]
        R.ebx = (R.pop()) | 0; // 940274: pop ebx
        R.m.w32(((R.esi + 0x168) | 0) >>> 0, (R.eax >>> 0)); // 940275: mov dword ptr [esi + 0x168], eax
        R.m.w32(((R.esi + 0x16c) | 0) >>> 0, (R.ecx >>> 0)); // 94027b: mov dword ptr [esi + 0x16c], ecx
        R.edi = (R.pop()) | 0; // 940281: pop edi
        R.esi = (R.pop()) | 0; // 940282: pop esi
        return R.ret(0); // 940283: ret 
      default: throw new Error(`f_940160: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
