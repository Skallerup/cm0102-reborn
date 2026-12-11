// 0x5c4680 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c4680(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c4680;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c4680:
        R.push((R.ecx >>> 0)); // 5c4680: push ecx
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5c4681: mov eax, dword ptr [esp + 8]
        R.push((R.ebx >>> 0)); // 5c4685: push ebx
        R.push((R.ebp >>> 0)); // 5c4686: push ebp
        R.push((R.edi >>> 0)); // 5c4687: push edi
        R.ebp = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 5c4688: mov ebp, dword ptr [eax + 0x53]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c468b: mov ax, word ptr [eax + 0x80]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5c4692: xor edi, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 5c4694: or bl, 0xff
        R.sub(((R.eax >>> 0) & 0xffff), 0x1f40, 16); // 5c4697: cmp ax, 0x1f40
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 5c469b: mov dword ptr [esp + 0xc], edi
        if (R.cL) { pc = 0x5c46f9; continue; } // 5c469f: jl 0x5c46f9
        pc = 0x5c46a1; continue;
      case 0x5c46a1:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x5); // 5c46a1: mov byte ptr [esp + 0x14], 5
        pc = 0x5c46a6; continue;
      case 0x5c46a6:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5c46a6: mov eax, dword ptr [0xae2350]
        R.push((R.esi >>> 0)); // 5c46ab: push esi
        R.esi = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5c46ac: mov esi, dword ptr [0xae23a8]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5c46b2: cmp eax, edi
        if (R.cLE) { pc = 0x5c4762; continue; } // 5c46b4: jle 0x5c4762
        pc = 0x5c46ba; continue;
      case 0x5c46ba:
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 5c46ba: cmp esi, ebp
        if (R.zf) { pc = 0x5c474b; continue; } // 5c46bc: je 0x5c474b
        pc = 0x5c46c2; continue;
      case 0x5c46c2:
        R.sub(R.m.u16(((R.esi + 0x86) | 0) >>> 0), 0x14, 16); // 5c46c2: cmp word ptr [esi + 0x86], 0x14
        if (R.cL) { pc = 0x5c474b; continue; } // 5c46ca: jl 0x5c474b
        pc = 0x5c46cc; continue;
      case 0x5c46cc:
        R.sub(R.m.u8(((R.esi + 0x7e) | 0) >>> 0), 0x1, 8); // 5c46cc: cmp byte ptr [esi + 0x7e], 1
        if (!R.zf) { pc = 0x5c474b; continue; } // 5c46d0: jne 0x5c474b
        pc = 0x5c46d2; continue;
      case 0x5c46d2:
        R.sub(R.m.u8(((R.esi + 0x84) | 0) >>> 0), 0x2, 8); // 5c46d2: cmp byte ptr [esi + 0x84], 2
        if (!R.cLE) { pc = 0x5c474b; continue; } // 5c46d9: jg 0x5c474b
        pc = 0x5c46db; continue;
      case 0x5c46db:
        R.sub(R.m.u16(((R.esi + 0x8e) | 0) >>> 0), 0x5, 16); // 5c46db: cmp word ptr [esi + 0x8e], 5
        if (R.cL) { pc = 0x5c474b; continue; } // 5c46e3: jl 0x5c474b
        pc = 0x5c46e5; continue;
      case 0x5c46e5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c46e5: mov al, byte ptr [esp + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5c46e9: cmp al, 2
        if (!R.zf) { pc = 0x5c4729; continue; } // 5c46eb: jne 0x5c4729
        pc = 0x5c46ed; continue;
      case 0x5c46ed:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x75) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c46ed: mov al, byte ptr [esi + 0x75]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x75) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c46f0: mov cl, byte ptr [ebp + 0x75]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 5c46f3: cmp al, cl
        if (!R.zf) { pc = 0x5c474b; continue; } // 5c46f5: jne 0x5c474b
        pc = 0x5c46f7; continue;
      case 0x5c46f7:
        pc = 0x5c472d; continue; // 5c46f7: jmp 0x5c472d
      case 0x5c46f9:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1770, 16); // 5c46f9: cmp ax, 0x1770
        if (R.cL) { pc = 0x5c4706; continue; } // 5c46fd: jl 0x5c4706
        pc = 0x5c46ff; continue;
      case 0x5c46ff:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x4); // 5c46ff: mov byte ptr [esp + 0x14], 4
        pc = 0x5c46a6; continue; // 5c4704: jmp 0x5c46a6
      case 0x5c4706:
        R.sub(((R.eax >>> 0) & 0xffff), 0xfa0, 16); // 5c4706: cmp ax, 0xfa0
        if (R.cL) { pc = 0x5c4713; continue; } // 5c470a: jl 0x5c4713
        pc = 0x5c470c; continue;
      case 0x5c470c:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x3); // 5c470c: mov byte ptr [esp + 0x14], 3
        pc = 0x5c46a6; continue; // 5c4711: jmp 0x5c46a6
      case 0x5c4713:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7d0, 16); // 5c4713: cmp ax, 0x7d0
        if (R.cL) { pc = 0x5c4720; continue; } // 5c4717: jl 0x5c4720
        pc = 0x5c4719; continue;
      case 0x5c4719:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x2); // 5c4719: mov byte ptr [esp + 0x14], 2
        pc = 0x5c46a6; continue; // 5c471e: jmp 0x5c46a6
      case 0x5c4720:
        R.edi = (R.pop()) | 0; // 5c4720: pop edi
        R.ebp = (R.pop()) | 0; // 5c4721: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c4722: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5c4724: pop ebx
        R.ecx = (R.pop()) | 0; // 5c4725: pop ecx
        return R.ret(1); // 5c4726: ret 4
      case 0x5c4729:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 5c4729: cmp al, 5
        if (!R.cL) { pc = 0x5c4737; continue; } // 5c472b: jge 0x5c4737
        pc = 0x5c472d; continue;
      case 0x5c472d:
        R.ecx = (R.m.u32(((R.esi + 0x71) | 0) >>> 0)) | 0; // 5c472d: mov ecx, dword ptr [esi + 0x71]
        R.eax = (R.m.u32(((R.ebp + 0x71) | 0) >>> 0)) | 0; // 5c4730: mov eax, dword ptr [ebp + 0x71]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5c4733: cmp ecx, eax
        if (!R.zf) { pc = 0x5c474b; continue; } // 5c4735: jne 0x5c474b
        pc = 0x5c4737; continue;
      case 0x5c4737:
        R.push(0x64); // 5c4737: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5c4739: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c473e: add esp, 4
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 5c4741: cmp al, bl
        if (R.cLE) { pc = 0x5c474b; continue; } // 5c4743: jle 0x5c474b
        pc = 0x5c4745; continue;
      case 0x5c4745:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5c4745: mov bl, al
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 5c4747: mov dword ptr [esp + 0x10], esi
        pc = 0x5c474b; continue;
      case 0x5c474b:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5c474b: mov eax, dword ptr [0xae2350]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5c4750: inc edi
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5c4751: movsx edx, di
        R.esi = (R.add((R.esi >>> 0), 0x122, 32)) | 0; // 5c4754: add esi, 0x122
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5c475a: cmp edx, eax
        if (R.cL) { pc = 0x5c46ba; continue; } // 5c475c: jl 0x5c46ba
        pc = 0x5c4762; continue;
      case 0x5c4762:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c4762: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.pop()) | 0; // 5c4766: pop esi
        R.edi = (R.pop()) | 0; // 5c4767: pop edi
        R.ebp = (R.pop()) | 0; // 5c4768: pop ebp
        R.ebx = (R.pop()) | 0; // 5c4769: pop ebx
        R.ecx = (R.pop()) | 0; // 5c476a: pop ecx
        return R.ret(1); // 5c476b: ret 4
      default: throw new Error(`f_5c4680: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
