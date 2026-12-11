// 0x6bb950 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 716450=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6bb950(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6bb950;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6bb950:
        R.edx = (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bb950: movsx edx, byte ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 6bb955: push ebx
        R.ebx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6bb956: mov ebx, dword ptr [esp + 0xc]
        R.eax = (((R.edx * 8) | 0)) | 0; // 6bb95a: lea eax, [edx*8]
        R.push((R.esi >>> 0)); // 6bb961: push esi
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6bb962: sub eax, edx
        R.push((R.edi >>> 0)); // 6bb964: push edi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6bb965: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6bb968: sub eax, edx
        R.edi = (0x14) | 0; // 6bb96a: mov edi, 0x14
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6bb96f: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 8 + 0x4796) | 0)) | 0; // 6bb972: lea esi, [ecx + eax*8 + 0x4796]
        pc = 0x6bb979; continue;
      case 0x6bb979:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6bb979: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bb97c: test eax, eax
        if (R.zf) { pc = 0x6bb988; continue; } // 6bb97e: je 0x6bb988
        pc = 0x6bb980; continue;
      case 0x6bb980:
        R.push((R.ebx >>> 0)); // 6bb980: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 6bb981: mov ecx, esi
        R.call(0x716450, { n: 1, thisEcx: true, calleeClean: true }); // 6bb983: call 0x716450
        pc = 0x6bb988; continue;
      case 0x6bb988:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6bb988: add esi, 0x1be
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 6bb98e: dec edi
        if (!R.zf) { pc = 0x6bb979; continue; } // 6bb98f: jne 0x6bb979
        pc = 0x6bb991; continue;
      case 0x6bb991:
        R.edi = (R.pop()) | 0; // 6bb991: pop edi
        R.esi = (R.pop()) | 0; // 6bb992: pop esi
        R.ebx = (R.pop()) | 0; // 6bb993: pop ebx
        return R.ret(2); // 6bb994: ret 8
      default: throw new Error(`f_6bb950: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
