// 0x5cc510 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a130=4tc, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5cc510(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5cc510;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5cc510:
        R.push((R.ecx >>> 0)); // 5cc510: push ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5cc511: mov ax, word ptr [0xae2c92]
        R.push((R.ebx >>> 0)); // 5cc517: push ebx
        R.m.w16(((R.esp + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5cc518: mov word ptr [esp + 4], ax
        R.push((R.esi >>> 0)); // 5cc51d: push esi
        R.ebx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5cc51e: mov ebx, dword ptr [esp + 8]
        R.esi = ((R.ecx >>> 0)) | 0; // 5cc522: mov esi, ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 5cc524: mov ecx, ebx
        R.push((R.edi >>> 0)); // 5cc526: push edi
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5cc527: and ecx, 0xffff
        R.ecx = (R.sub((R.ecx >>> 0), 0x2, 32)) | 0; // 5cc52d: sub ecx, 2
        R.ecx = (R.logic((R.ecx >>> 0) & 0x80000003, 32)) | 0; // 5cc530: and ecx, 0x80000003
        if (!R.sf) { pc = 0x5cc53d; continue; } // 5cc536: jns 0x5cc53d
        pc = 0x5cc538; continue;
      case 0x5cc538:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5cc538: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xfffffffc, 32)) | 0; // 5cc539: or ecx, 0xfffffffc
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5cc53c: inc ecx
        pc = 0x5cc53d; continue;
      case 0x5cc53d:
        if (R.zf) { pc = 0x5cc55a; continue; } // 5cc53d: je 0x5cc55a
        pc = 0x5cc53f; continue;
      case 0x5cc53f:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5cc53f: inc ebx
        R.edx = ((R.ebx >>> 0)) | 0; // 5cc540: mov edx, ebx
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 5cc542: and edx, 0xffff
        R.edx = (R.sub((R.edx >>> 0), 0x2, 32)) | 0; // 5cc548: sub edx, 2
        R.edx = (R.logic((R.edx >>> 0) & 0x80000003, 32)) | 0; // 5cc54b: and edx, 0x80000003
        if (!R.sf) { pc = 0x5cc558; continue; } // 5cc551: jns 0x5cc558
        pc = 0x5cc553; continue;
      case 0x5cc553:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5cc553: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffc, 32)) | 0; // 5cc554: or edx, 0xfffffffc
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5cc557: inc edx
        pc = 0x5cc558; continue;
      case 0x5cc558:
        if (!R.zf) { pc = 0x5cc53f; continue; } // 5cc558: jne 0x5cc53f
        pc = 0x5cc55a; continue;
      case 0x5cc55a:
        R.eax = (R.m.u32(((R.esi + 0x34f0) | 0) >>> 0)) | 0; // 5cc55a: mov eax, dword ptr [esi + 0x34f0]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5cc560: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5cc562: cmp eax, edi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 5cc564: mov dword ptr [esp + 0xc], edi
        if (R.cLE) { pc = 0x5cc5c8; continue; } // 5cc568: jle 0x5cc5c8
        pc = 0x5cc56a; continue;
      case 0x5cc56a:
        R.push((R.ebp >>> 0)); // 5cc56a: push ebp
        pc = 0x5cc56b; continue;
      case 0x5cc56b:
        R.eax = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cc56b: mov eax, dword ptr [esi + 0x34ec]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5cc571: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5cc573: mov dx, word ptr [0xae2c92]
        R.ecx = (((R.eax + R.edi) | 0)) | 0; // 5cc57a: lea ecx, [eax + edi]
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.eax + R.edi + 0xb) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5cc57d: movsx ax, byte ptr [eax + edi + 0xb]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 5cc583: add eax, ebx
        R.ebp = ((R.eax >>> 0)) | 0; // 5cc585: mov ebp, eax
        R.ebp = (R.logic((R.ebp >>> 0) & 0xffff, 32)) | 0; // 5cc587: and ebp, 0xffff
        R.ebp = (R.sub((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 5cc58d: sub ebp, edx
        R.sub((R.ebp >>> 0), 0x3, 32); // 5cc58f: cmp ebp, 3
        if (R.cLE) { pc = 0x5cc599; continue; } // 5cc592: jle 0x5cc599
        pc = 0x5cc594; continue;
      case 0x5cc594:
        R.eax = (R.add((R.eax >>> 0), 0xfffc, 32)) | 0; // 5cc594: add eax, 0xfffc
        pc = 0x5cc599; continue;
      case 0x5cc599:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5cc599: movsx dx, byte ptr [ecx]
        R.push((R.edx >>> 0)); // 5cc59d: push edx
        R.push((R.eax >>> 0)); // 5cc59e: push eax
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x1) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5cc59f: movsx dx, byte ptr [ecx + 1]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cc5a4: mov al, byte ptr [ecx + 2]
        R.ecx = (R.add((R.ecx >>> 0), 0x3, 32)) | 0; // 5cc5a7: add ecx, 3
        R.push((R.eax >>> 0)); // 5cc5aa: push eax
        R.push((R.edx >>> 0)); // 5cc5ab: push edx
        R.call(0x54a130, { n: 4, thisEcx: true, calleeClean: true }); // 5cc5ac: call 0x54a130
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5cc5b1: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esi + 0x34f0) | 0) >>> 0)) | 0; // 5cc5b5: mov ecx, dword ptr [esi + 0x34f0]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5cc5bb: inc eax
        R.edi = (R.add((R.edi >>> 0), 0x14, 32)) | 0; // 5cc5bc: add edi, 0x14
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5cc5bf: cmp eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5cc5c1: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x5cc56b; continue; } // 5cc5c5: jl 0x5cc56b
        pc = 0x5cc5c7; continue;
      case 0x5cc5c7:
        R.ebp = (R.pop()) | 0; // 5cc5c7: pop ebp
        pc = 0x5cc5c8; continue;
      case 0x5cc5c8:
        R.eax = (R.m.u32(((R.esi + 0x34f0) | 0) >>> 0)) | 0; // 5cc5c8: mov eax, dword ptr [esi + 0x34f0]
        R.ecx = (R.m.u32(((R.esi + 0x34ec) | 0) >>> 0)) | 0; // 5cc5ce: mov ecx, dword ptr [esi + 0x34ec]
        R.push(0x5cc610); // 5cc5d4: push 0x5cc610
        R.push(0x14); // 5cc5d9: push 0x14
        R.push((R.eax >>> 0)); // 5cc5db: push eax
        R.push((R.ecx >>> 0)); // 5cc5dc: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 5cc5dd: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5cc5e2: add esp, 0x10
        R.edi = (R.pop()) | 0; // 5cc5e5: pop edi
        R.esi = (R.pop()) | 0; // 5cc5e6: pop esi
        R.ebx = (R.pop()) | 0; // 5cc5e7: pop ebx
        R.ecx = (R.pop()) | 0; // 5cc5e8: pop ecx
        return R.ret(0); // 5cc5e9: ret 
      default: throw new Error(`f_5cc510: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
