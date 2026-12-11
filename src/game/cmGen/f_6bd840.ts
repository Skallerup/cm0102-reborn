// 0x6bd840 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6bd840(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6bd840;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6bd840:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 6bd840: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 6bd844: mov ecx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 6bd848: push esi
        R.push((R.edi >>> 0)); // 6bd849: push edi
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6bd84a: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6bd84c: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((0xb67a64) | 0) >>> 0)) | 0; // 6bd84e: mov ecx, dword ptr [0xb67a64]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd854: mov dl, byte ptr [ecx + 0x8eb2]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6bd85a: test dl, dl
        if (R.zf) { pc = 0x6bd880; continue; } // 6bd85c: je 0x6bd880
        pc = 0x6bd85e; continue;
      case 0x6bd85e:
        R.sub((R.esi >>> 0), R.m.u32(((R.ecx + 0xf582) | 0) >>> 0), 32); // 6bd85e: cmp esi, dword ptr [ecx + 0xf582]
        if (!R.zf) { pc = 0x6bd86c; continue; } // 6bd864: jne 0x6bd86c
        pc = 0x6bd866; continue;
      case 0x6bd866:
        R.edi = (R.pop()) | 0; // 6bd866: pop edi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 6bd867: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 6bd86a: pop esi
        return R.ret(0); // 6bd86b: ret 
      case 0x6bd86c:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6bd86c: test dl, dl
        if (R.zf) { pc = 0x6bd880; continue; } // 6bd86e: je 0x6bd880
        pc = 0x6bd870; continue;
      case 0x6bd870:
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0xf582) | 0) >>> 0), 32); // 6bd870: cmp eax, dword ptr [ecx + 0xf582]
        if (!R.zf) { pc = 0x6bd880; continue; } // 6bd876: jne 0x6bd880
        pc = 0x6bd878; continue;
      case 0x6bd878:
        R.edi = (R.pop()) | 0; // 6bd878: pop edi
        R.eax = (0x1) | 0; // 6bd879: mov eax, 1
        R.esi = (R.pop()) | 0; // 6bd87e: pop esi
        return R.ret(0); // 6bd87f: ret 
      case 0x6bd880:
        R.ecx = (R.m.u32(((R.ecx + 0x91de) | 0) >>> 0)) | 0; // 6bd880: mov ecx, dword ptr [ecx + 0x91de]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 6bd886: cmp ecx, esi
        if (!R.zf) { pc = 0x6bd890; continue; } // 6bd888: jne 0x6bd890
        pc = 0x6bd88a; continue;
      case 0x6bd88a:
        R.edi = (R.pop()) | 0; // 6bd88a: pop edi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 6bd88b: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 6bd88e: pop esi
        return R.ret(0); // 6bd88f: ret 
      case 0x6bd890:
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6bd890: cmp ecx, eax
        if (!R.zf) { pc = 0x6bd89c; continue; } // 6bd892: jne 0x6bd89c
        pc = 0x6bd894; continue;
      case 0x6bd894:
        R.edi = (R.pop()) | 0; // 6bd894: pop edi
        R.eax = (0x1) | 0; // 6bd895: mov eax, 1
        R.esi = (R.pop()) | 0; // 6bd89a: pop esi
        return R.ret(0); // 6bd89b: ret 
      case 0x6bd89c:
        R.edx = (((R.m.u8(((R.eax + 0x105) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd89c: movsx edx, byte ptr [eax + 0x105]
        R.ecx = (((R.m.u8(((R.eax + 0x104) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd8a3: movsx ecx, byte ptr [eax + 0x104]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bd8aa: add edx, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 6bd8ac: mov dword ptr [esp + 0xc], edx
        R.edx = (((R.m.u16(((R.eax + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bd8b0: movsx edx, word ptr [eax + 0x3b]
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6bd8b4: fild dword ptr [esp + 0xc]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 6bd8b8: mov dword ptr [esp + 0xc], edx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6bd8bc: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.005; // 6bd8c0: fmul qword ptr [0x968ef0]
        R.st[0] = R.st[0] + 0.5; // 6bd8c6: fadd qword ptr [0x968968]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6bd8cc: fxch st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6bd8ce: fxch st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6bd8d0: fmulp st(1)
        R.st[0] = R.st[0] * R.f32(((R.eax + 0x4d) | 0)); // 6bd8d2: fmul dword ptr [eax + 0x4d]
        R.ftol(); // 6bd8d5: call 0x945640
        R.ecx = (((R.m.u8(((R.esi + 0x104) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd8da: movsx ecx, byte ptr [esi + 0x104]
        R.edx = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bd8e1: movsx edx, word ptr [esi + 0x3b]
        R.edi = ((R.eax >>> 0)) | 0; // 6bd8e5: mov edi, eax
        R.eax = (((R.m.u8(((R.esi + 0x105) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd8e7: movsx eax, byte ptr [esi + 0x105]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bd8ee: add eax, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 6bd8f0: mov dword ptr [esp + 0xc], eax
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6bd8f4: fild dword ptr [esp + 0xc]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 6bd8f8: mov dword ptr [esp + 0xc], edx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6bd8fc: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.005; // 6bd900: fmul qword ptr [0x968ef0]
        R.st[0] = R.st[0] + 0.5; // 6bd906: fadd qword ptr [0x968968]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6bd90c: fxch st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6bd90e: fxch st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6bd910: fmulp st(1)
        R.st[0] = R.st[0] * R.f32(((R.esi + 0x4d) | 0)); // 6bd912: fmul dword ptr [esi + 0x4d]
        R.ftol(); // 6bd915: call 0x945640
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6bd91a: sub edi, eax
        R.eax = ((R.edi >>> 0)) | 0; // 6bd91c: mov eax, edi
        R.edi = (R.pop()) | 0; // 6bd91e: pop edi
        R.esi = (R.pop()) | 0; // 6bd91f: pop esi
        return R.ret(0); // 6bd920: ret 
      default: throw new Error(`f_6bd840: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
