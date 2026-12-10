// 0x93d780 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_93d780(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x93d780;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x93d780:
        R.push((R.ebx >>> 0)); // 93d780: push ebx
        R.push((R.ebp >>> 0)); // 93d781: push ebp
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93d782: mov ebx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 93d786: mov eax, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 93d78a: push esi
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93d78b: mov esi, dword ptr [esp + 0x14]
        R.push((R.edi >>> 0)); // 93d78f: push edi
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93d790: mov edi, dword ptr [esp + 0x1c]
        R.ecx = (((R.esi + R.esi + 0x1) | 0)) | 0; // 93d794: lea ecx, [esi + esi + 1]
        R.edx = ((R.esi >>> 0)) | 0; // 93d798: mov edx, esi
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 93d79a: cmp ecx, edi
        if (!R.cLE) { pc = 0x93d7dc; continue; } // 93d79c: jg 0x93d7dc
        pc = 0x93d79e; continue;
      case 0x93d79e:
        R.esi = (((R.ecx + 0x1) | 0)) | 0; // 93d79e: lea esi, [ecx + 1]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 93d7a1: cmp esi, edi
        if (!R.cLE) { pc = 0x93d7be; continue; } // 93d7a3: jg 0x93d7be
        pc = 0x93d7a5; continue;
      case 0x93d7a5:
        R.edi = (R.m.u32(((R.eax + R.esi * 4) | 0) >>> 0)) | 0; // 93d7a5: mov edi, dword ptr [eax + esi*4]
        R.ebp = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 93d7a8: mov ebp, dword ptr [eax + ecx*4]
        R.edi = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d7ab: movsx edi, word ptr [edi]
        R.ebp = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d7ae: movsx ebp, word ptr [ebp]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ebx + R.edi * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d7b2: mov di, word ptr [ebx + edi*2]
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.ebx + R.ebp * 2) | 0) >>> 0), 16); // 93d7b6: cmp di, word ptr [ebx + ebp*2]
        if (R.cLE) { pc = 0x93d7be; continue; } // 93d7ba: jle 0x93d7be
        pc = 0x93d7bc; continue;
      case 0x93d7bc:
        R.ecx = ((R.esi >>> 0)) | 0; // 93d7bc: mov ecx, esi
        pc = 0x93d7be; continue;
      case 0x93d7be:
        R.edi = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 93d7be: mov edi, dword ptr [eax + ecx*4]
        R.esi = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 93d7c1: mov esi, dword ptr [eax + edx*4]
        R.m.w32(((R.eax + R.edx * 4) | 0) >>> 0, (R.edi >>> 0)); // 93d7c4: mov dword ptr [eax + edx*4], edi
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93d7c7: mov edi, dword ptr [esp + 0x1c]
        R.m.w32(((R.eax + R.ecx * 4) | 0) >>> 0, (R.esi >>> 0)); // 93d7cb: mov dword ptr [eax + ecx*4], esi
        R.edx = ((R.ecx >>> 0)) | 0; // 93d7ce: mov edx, ecx
        R.ecx = (((R.ecx + R.ecx + 0x1) | 0)) | 0; // 93d7d0: lea ecx, [ecx + ecx + 1]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 93d7d4: cmp ecx, edi
        if (R.cLE) { pc = 0x93d79e; continue; } // 93d7d6: jle 0x93d79e
        pc = 0x93d7d8; continue;
      case 0x93d7d8:
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93d7d8: mov esi, dword ptr [esp + 0x18]
        pc = 0x93d7dc; continue;
      case 0x93d7dc:
        R.ecx = (((R.edx + -0x1) | 0)) | 0; // 93d7dc: lea ecx, [edx - 1]
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 93d7df: sar ecx, 1
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 93d7e1: cmp ecx, esi
        if (R.cL) { pc = 0x93d81a; continue; } // 93d7e3: jl 0x93d81a
        pc = 0x93d7e5; continue;
      case 0x93d7e5:
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 93d7e5: cmp ecx, edx
        if (R.zf) { pc = 0x93d81a; continue; } // 93d7e7: je 0x93d81a
        pc = 0x93d7e9; continue;
      case 0x93d7e9:
        R.esi = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 93d7e9: mov esi, dword ptr [eax + ecx*4]
        R.edi = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 93d7ec: mov edi, dword ptr [eax + edx*4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 93d7ef: mov dword ptr [esp + 0x1c], edi
        R.ebp = (((R.m.u16(((R.esi) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d7f3: movsx ebp, word ptr [esi]
        R.edi = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 93d7f6: movsx edi, word ptr [edi]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ebx + R.ebp * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93d7f9: mov bp, word ptr [ebx + ebp*2]
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.ebx + R.edi * 2) | 0) >>> 0), 16); // 93d7fd: cmp bp, word ptr [ebx + edi*2]
        if (!R.cLE) { pc = 0x93d81a; continue; } // 93d801: jg 0x93d81a
        pc = 0x93d803; continue;
      case 0x93d803:
        R.m.w32(((R.eax + R.edx * 4) | 0) >>> 0, (R.esi >>> 0)); // 93d803: mov dword ptr [eax + edx*4], esi
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93d806: mov edx, dword ptr [esp + 0x1c]
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93d80a: mov esi, dword ptr [esp + 0x18]
        R.m.w32(((R.eax + R.ecx * 4) | 0) >>> 0, (R.edx >>> 0)); // 93d80e: mov dword ptr [eax + ecx*4], edx
        R.edx = ((R.ecx >>> 0)) | 0; // 93d811: mov edx, ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 93d813: dec ecx
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 93d814: sar ecx, 1
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 93d816: cmp ecx, esi
        if (!R.cL) { pc = 0x93d7e5; continue; } // 93d818: jge 0x93d7e5
        pc = 0x93d81a; continue;
      case 0x93d81a:
        R.edi = (R.pop()) | 0; // 93d81a: pop edi
        R.esi = (R.pop()) | 0; // 93d81b: pop esi
        R.ebp = (R.pop()) | 0; // 93d81c: pop ebp
        R.ebx = (R.pop()) | 0; // 93d81d: pop ebx
        return R.ret(0); // 93d81e: ret 
      default: throw new Error(`f_93d780: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
