// 0x5fa7d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5fa7d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5fa7d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5fa7d0:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5fa7d0: mov eax, dword ptr [ecx]
        R.push((R.esi >>> 0)); // 5fa7d2: push esi
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ecx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fa7d3: mov si, word ptr [ecx + 4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5fa7d7: xor edx, edx
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 5fa7d9: test si, si
        R.push((R.edi >>> 0)); // 5fa7dc: push edi
        if (R.cLE) { pc = 0x5fa7fd; continue; } // 5fa7dd: jle 0x5fa7fd
        pc = 0x5fa7df; continue;
      case 0x5fa7df:
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5fa7df: mov edi, dword ptr [esp + 0xc]
        pc = 0x5fa7e3; continue;
      case 0x5fa7e3:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edi >>> 0), 32); // 5fa7e3: cmp dword ptr [eax], edi
        if (!R.zf) { pc = 0x5fa7f4; continue; } // 5fa7e5: jne 0x5fa7f4
        pc = 0x5fa7e7; continue;
      case 0x5fa7e7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fa7e7: mov cl, byte ptr [eax + 0x1e]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 5fa7ea: cmp cl, 0xff
        if (!R.cLE) { pc = 0x5fa804; continue; } // 5fa7ed: jg 0x5fa804
        pc = 0x5fa7ef; continue;
      case 0x5fa7ef:
        R.sub(((R.ecx >>> 0) & 0xff), 0xfd, 8); // 5fa7ef: cmp cl, 0xfd
        if (R.zf) { pc = 0x5fa81c; continue; } // 5fa7f2: je 0x5fa81c
        pc = 0x5fa7f4; continue;
      case 0x5fa7f4:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5fa7f4: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x22, 32)) | 0; // 5fa7f5: add eax, 0x22
        R.sub(((R.edx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 5fa7f8: cmp dx, si
        if (R.cL) { pc = 0x5fa7e3; continue; } // 5fa7fb: jl 0x5fa7e3
        pc = 0x5fa7fd; continue;
      case 0x5fa7fd:
        R.edi = (R.pop()) | 0; // 5fa7fd: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5fa7fe: xor al, al
        R.esi = (R.pop()) | 0; // 5fa800: pop esi
        return R.ret(3); // 5fa801: ret 0xc
      case 0x5fa804:
        R.ecx = (((R.m.u8(((R.eax + 0x1e) | 0) >>> 0)) << 24 >> 24)) | 0; // 5fa804: movsx ecx, byte ptr [eax + 0x1e]
        R.edx = (R.m.u32(((R.eax + R.ecx * 8 + 0x6) | 0) >>> 0)) | 0; // 5fa808: mov edx, dword ptr [eax + ecx*8 + 6]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5fa80c: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 5fa810: mov dword ptr [ecx], edx
        R.edx = (((R.m.u8(((R.eax + 0x1e) | 0) >>> 0)) << 24 >> 24)) | 0; // 5fa812: movsx edx, byte ptr [eax + 0x1e]
        R.eax = (R.m.u32(((R.eax + R.edx * 8 + 0xa) | 0) >>> 0)) | 0; // 5fa816: mov eax, dword ptr [eax + edx*8 + 0xa]
        pc = 0x5fa828; continue; // 5fa81a: jmp 0x5fa828
      case 0x5fa81c:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5fa81c: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.eax + 0x6) | 0) >>> 0)) | 0; // 5fa820: mov edx, dword ptr [eax + 6]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 5fa823: mov dword ptr [ecx], edx
        R.eax = (R.m.u32(((R.eax + 0xa) | 0) >>> 0)) | 0; // 5fa825: mov eax, dword ptr [eax + 0xa]
        pc = 0x5fa828; continue;
      case 0x5fa828:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5fa828: mov edx, dword ptr [esp + 0x14]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 5fa82c: mov dword ptr [edx], eax
        R.edi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5fa82e: mov edi, dword ptr [ecx]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5fa830: xor edx, edx
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 5fa832: cmp edi, -1
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5fa835: setne dl
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5fa838: xor ecx, ecx
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5fa83a: cmp eax, -1
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5fa83d: setne cl
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5fa840: add edx, ecx
        R.edi = (R.pop()) | 0; // 5fa842: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5fa843: mov al, dl
        R.esi = (R.pop()) | 0; // 5fa845: pop esi
        return R.ret(3); // 5fa846: ret 0xc
      default: throw new Error(`f_5fa7d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
