// 0x5fa730 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5fa730(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5fa730;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5fa730:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5fa730: mov eax, dword ptr [ecx]
        R.push((R.ebx >>> 0)); // 5fa732: push ebx
        R.push((R.ebp >>> 0)); // 5fa733: push ebp
        R.push((R.esi >>> 0)); // 5fa734: push esi
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ecx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fa735: mov si, word ptr [ecx + 4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5fa739: xor edx, edx
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 5fa73b: test si, si
        R.push((R.edi >>> 0)); // 5fa73e: push edi
        if (R.cLE) { pc = 0x5fa77f; continue; } // 5fa73f: jle 0x5fa77f
        pc = 0x5fa741; continue;
      case 0x5fa741:
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5fa741: mov ebx, dword ptr [esp + 0x24]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fa745: mov di, word ptr [esp + 0x18]
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5fa74a: mov ebp, dword ptr [esp + 0x14]
        pc = 0x5fa74e; continue;
      case 0x5fa74e:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebp >>> 0), 32); // 5fa74e: cmp dword ptr [eax], ebp
        if (!R.zf) { pc = 0x5fa776; continue; } // 5fa750: jne 0x5fa776
        pc = 0x5fa752; continue;
      case 0x5fa752:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fa752: mov cx, word ptr [eax + 4]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 5fa756: cmp cx, di
        if (R.zf) { pc = 0x5fa760; continue; } // 5fa759: je 0x5fa760
        pc = 0x5fa75b; continue;
      case 0x5fa75b:
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 5fa75b: test cx, cx
        if (!R.zf) { pc = 0x5fa776; continue; } // 5fa75e: jne 0x5fa776
        pc = 0x5fa760; continue;
      case 0x5fa760:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fa760: mov cl, byte ptr [eax + 0x1e]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 5fa763: cmp cl, 0xff
        if (!R.cLE) { pc = 0x5fa788; continue; } // 5fa766: jg 0x5fa788
        pc = 0x5fa768; continue;
      case 0x5fa768:
        R.sub(((R.ecx >>> 0) & 0xff), 0xfd, 8); // 5fa768: cmp cl, 0xfd
        if (R.zf) { pc = 0x5fa7a0; continue; } // 5fa76b: je 0x5fa7a0
        pc = 0x5fa76d; continue;
      case 0x5fa76d:
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 5fa76d: cmp cl, 0xff
        if (R.zf) { pc = 0x5fa7a0; continue; } // 5fa770: je 0x5fa7a0
        pc = 0x5fa772; continue;
      case 0x5fa772:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5fa772: test ebx, ebx
        if (!R.zf) { pc = 0x5fa7a0; continue; } // 5fa774: jne 0x5fa7a0
        pc = 0x5fa776; continue;
      case 0x5fa776:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5fa776: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x22, 32)) | 0; // 5fa777: add eax, 0x22
        R.sub(((R.edx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 5fa77a: cmp dx, si
        if (R.cL) { pc = 0x5fa74e; continue; } // 5fa77d: jl 0x5fa74e
        pc = 0x5fa77f; continue;
      case 0x5fa77f:
        R.edi = (R.pop()) | 0; // 5fa77f: pop edi
        R.esi = (R.pop()) | 0; // 5fa780: pop esi
        R.ebp = (R.pop()) | 0; // 5fa781: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5fa782: xor al, al
        R.ebx = (R.pop()) | 0; // 5fa784: pop ebx
        return R.ret(5); // 5fa785: ret 0x14
      case 0x5fa788:
        R.ecx = (((R.m.u8(((R.eax + 0x1e) | 0) >>> 0)) << 24 >> 24)) | 0; // 5fa788: movsx ecx, byte ptr [eax + 0x1e]
        R.edx = (R.m.u32(((R.eax + R.ecx * 8 + 0x6) | 0) >>> 0)) | 0; // 5fa78c: mov edx, dword ptr [eax + ecx*8 + 6]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5fa790: mov ecx, dword ptr [esp + 0x1c]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 5fa794: mov dword ptr [ecx], edx
        R.edx = (((R.m.u8(((R.eax + 0x1e) | 0) >>> 0)) << 24 >> 24)) | 0; // 5fa796: movsx edx, byte ptr [eax + 0x1e]
        R.eax = (R.m.u32(((R.eax + R.edx * 8 + 0xa) | 0) >>> 0)) | 0; // 5fa79a: mov eax, dword ptr [eax + edx*8 + 0xa]
        pc = 0x5fa7ac; continue; // 5fa79e: jmp 0x5fa7ac
      case 0x5fa7a0:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5fa7a0: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.eax + 0x6) | 0) >>> 0)) | 0; // 5fa7a4: mov edx, dword ptr [eax + 6]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 5fa7a7: mov dword ptr [ecx], edx
        R.eax = (R.m.u32(((R.eax + 0xa) | 0) >>> 0)) | 0; // 5fa7a9: mov eax, dword ptr [eax + 0xa]
        pc = 0x5fa7ac; continue;
      case 0x5fa7ac:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5fa7ac: mov edx, dword ptr [esp + 0x20]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 5fa7b0: mov dword ptr [edx], eax
        R.edi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5fa7b2: mov edi, dword ptr [ecx]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5fa7b4: xor edx, edx
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 5fa7b6: cmp edi, -1
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5fa7b9: setne dl
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5fa7bc: xor ecx, ecx
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5fa7be: cmp eax, -1
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5fa7c1: setne cl
        R.edi = (R.pop()) | 0; // 5fa7c4: pop edi
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5fa7c5: add edx, ecx
        R.esi = (R.pop()) | 0; // 5fa7c7: pop esi
        R.ebp = (R.pop()) | 0; // 5fa7c8: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5fa7c9: mov al, dl
        R.ebx = (R.pop()) | 0; // 5fa7cb: pop ebx
        return R.ret(5); // 5fa7cc: ret 0x14
      default: throw new Error(`f_5fa730: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
