// 0x8cb590 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cb590(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cb590;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8cb590:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8cb590: mov edx, dword ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 8cb594: push ebx
        R.push((R.esi >>> 0)); // 8cb595: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8cb596: mov esi, ecx
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8cb598: mov eax, dword ptr [edx]
        R.push((R.edi >>> 0)); // 8cb59a: push edi
        R.ecx = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8cb59b: mov ecx, dword ptr [esi + 0x86e]
        R.ecx = (((R.ecx + R.eax * 8) | 0)) | 0; // 8cb5a1: lea ecx, [ecx + eax*8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cb5a4: mov al, byte ptr [ecx]
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 8cb5a6: test al, 2
        if (R.zf) { pc = 0x8cb5ae; continue; } // 8cb5a8: je 0x8cb5ae
        pc = 0x8cb5aa; continue;
      case 0x8cb5aa:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 8cb5aa: sub al, 2
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8cb5ac: mov byte ptr [ecx], al
        pc = 0x8cb5ae; continue;
      case 0x8cb5ae:
        R.edi = (R.m.u32(((R.esi + 0x894) | 0) >>> 0)) | 0; // 8cb5ae: mov edi, dword ptr [esi + 0x894]
        R.eax = (R.m.u32(((R.esi + 0x88c) | 0) >>> 0)) | 0; // 8cb5b4: mov eax, dword ptr [esi + 0x88c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8cb5ba: xor ecx, ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8cb5bc: test edi, edi
        if (R.cLE) { pc = 0x8cb61c; continue; } // 8cb5be: jle 0x8cb61c
        pc = 0x8cb5c0; continue;
      case 0x8cb5c0:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8cb5c0: mov edx, dword ptr [edx]
        pc = 0x8cb5c2; continue;
      case 0x8cb5c2:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edx >>> 0), 32); // 8cb5c2: cmp dword ptr [eax], edx
        if (R.zf) { pc = 0x8cb5d4; continue; } // 8cb5c4: je 0x8cb5d4
        pc = 0x8cb5c6; continue;
      case 0x8cb5c6:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 8cb5c6: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0xd, 32)) | 0; // 8cb5c7: add eax, 0xd
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 8cb5ca: cmp ecx, edi
        if (R.cL) { pc = 0x8cb5c2; continue; } // 8cb5cc: jl 0x8cb5c2
        pc = 0x8cb5ce; continue;
      case 0x8cb5ce:
        R.edi = (R.pop()) | 0; // 8cb5ce: pop edi
        R.esi = (R.pop()) | 0; // 8cb5cf: pop esi
        R.ebx = (R.pop()) | 0; // 8cb5d0: pop ebx
        return R.ret(1); // 8cb5d1: ret 4
      case 0x8cb5d4:
        R.edx = (((R.ecx + 0x1) | 0)) | 0; // 8cb5d4: lea edx, [ecx + 1]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 8cb5d7: cmp edx, edi
        if (!R.cL) { pc = 0x8cb616; continue; } // 8cb5d9: jge 0x8cb616
        pc = 0x8cb5db; continue;
      case 0x8cb5db:
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 8cb5db: lea ecx, [edx + edx*2]
        R.push((R.ebp >>> 0)); // 8cb5de: push ebp
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 8cb5df: lea edi, [edx + ecx*4]
        pc = 0x8cb5e2; continue;
      case 0x8cb5e2:
        R.ebx = (R.m.u32(((R.esi + 0x88c) | 0) >>> 0)) | 0; // 8cb5e2: mov ebx, dword ptr [esi + 0x88c]
        R.ecx = ((R.edi >>> 0)) | 0; // 8cb5e8: mov ecx, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 8cb5ea: add ecx, ebx
        R.ebx = ((R.eax >>> 0)) | 0; // 8cb5ec: mov ebx, eax
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 8cb5ee: inc edx
        R.edi = (R.add((R.edi >>> 0), 0xd, 32)) | 0; // 8cb5ef: add edi, 0xd
        R.ebp = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8cb5f2: mov ebp, dword ptr [ecx]
        R.eax = (R.add((R.eax >>> 0), 0xd, 32)) | 0; // 8cb5f4: add eax, 0xd
        R.m.w32(((R.ebx) | 0) >>> 0, (R.ebp >>> 0)); // 8cb5f7: mov dword ptr [ebx], ebp
        R.ebp = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 8cb5f9: mov ebp, dword ptr [ecx + 4]
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 8cb5fc: mov dword ptr [ebx + 4], ebp
        R.ebp = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 8cb5ff: mov ebp, dword ptr [ecx + 8]
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.ebp >>> 0)); // 8cb602: mov dword ptr [ebx + 8], ebp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cb605: mov cl, byte ptr [ecx + 0xc]
        R.m.w8(((R.ebx + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8cb608: mov byte ptr [ebx + 0xc], cl
        R.ecx = (R.m.u32(((R.esi + 0x894) | 0) >>> 0)) | 0; // 8cb60b: mov ecx, dword ptr [esi + 0x894]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 8cb611: cmp edx, ecx
        if (R.cL) { pc = 0x8cb5e2; continue; } // 8cb613: jl 0x8cb5e2
        pc = 0x8cb615; continue;
      case 0x8cb615:
        R.ebp = (R.pop()) | 0; // 8cb615: pop ebp
        pc = 0x8cb616; continue;
      case 0x8cb616:
        R.m.w32(((R.esi + 0x894) | 0) >>> 0, R.incdec(R.m.u32(((R.esi + 0x894) | 0) >>> 0), -1, 32)); // 8cb616: dec dword ptr [esi + 0x894]
        pc = 0x8cb61c; continue;
      case 0x8cb61c:
        R.edi = (R.pop()) | 0; // 8cb61c: pop edi
        R.esi = (R.pop()) | 0; // 8cb61d: pop esi
        R.ebx = (R.pop()) | 0; // 8cb61e: pop ebx
        return R.ret(1); // 8cb61f: ret 4
      default: throw new Error(`f_8cb590: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
