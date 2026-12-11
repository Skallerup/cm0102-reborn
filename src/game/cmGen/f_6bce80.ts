// 0x6bce80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6f09b0=2tcf, 6fa140=2tc, 714d30=0t, 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6bce80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6bce80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6bce80:
        R.esp = (R.sub((R.esp >>> 0), 0x2c, 32)) | 0; // 6bce80: sub esp, 0x2c
        R.push((R.ebp >>> 0)); // 6bce83: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6bce84: mov ebp, dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6bce88: mov dword ptr [esp + 0x1c], ecx
        R.push((R.esi >>> 0)); // 6bce8c: push esi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bce8d: mov al, byte ptr [ebp + 0x102]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bce93: mov cl, byte ptr [ebp + 0x103]
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bce99: mov byte ptr [esp + 0xb], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bce9d: mov al, byte ptr [esp + 0x44]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8)) & 0xff) << 0)) | 0; // 6bcea1: and al, 2
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, 0xf6); // 6bcea3: mov byte ptr [esp + 0xc], 0xf6
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0xff); // 6bcea8: mov byte ptr [esp + 0x11], 0xff
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0xff); // 6bcead: mov byte ptr [esp + 0x10], 0xff
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 6bceb2: mov dword ptr [esp + 0x24], 0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x40f00000); // 6bceba: mov dword ptr [esp + 0x2c], 0x40f00000
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bcec2: mov byte ptr [esp + 0xd], cl
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bcec6: mov byte ptr [esp + 0xe], al
        if (!R.zf) { pc = 0x6bcf0b; continue; } // 6bceca: jne 0x6bcf0b
        pc = 0x6bcecc; continue;
      case 0x6bcecc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcecc: mov al, byte ptr [ebp + 0x107]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bced2: test al, al
        if (!R.zf) { pc = 0x6bcf0b; continue; } // 6bced4: jne 0x6bcf0b
        pc = 0x6bced6; continue;
      case 0x6bced6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x105) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bced6: mov al, byte ptr [ebp + 0x105]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bcedc: test al, al
        if (!R.zf) { pc = 0x6bceea; continue; } // 6bcede: jne 0x6bceea
        pc = 0x6bcee0; continue;
      case 0x6bcee0:
        R.esi = (R.pop()) | 0; // 6bcee0: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6bcee1: xor al, al
        R.ebp = (R.pop()) | 0; // 6bcee3: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 6bcee4: add esp, 0x2c
        return R.ret(4); // 6bcee7: ret 0x10
      case 0x6bceea:
        R.push(0x6); // 6bceea: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bceec: call 0x90cfc0
        R.push(0x6); // 6bcef1: push 6
        R.esi = ((R.eax >>> 0)) | 0; // 6bcef3: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bcef5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6bcefa: add esp, 8
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 6bcefd: sub esi, eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 6bceff: mov dword ptr [esp + 0x28], esi
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6bcf03: fild dword ptr [esp + 0x28]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 6bcf07: fstp dword ptr [esp + 0x24]
        pc = 0x6bcf0b; continue;
      case 0x6bcf0b:
        R.push((R.ebx >>> 0)); // 6bcf0b: push ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 6bcf0c: mov ecx, ebp
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6bcf0e: call 0x714d30
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcf13: mov bl, byte ptr [esp + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bcf17: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcf19: mov al, byte ptr [esp + 0x11]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.zf ? 1 : 0); // 6bcf1d: sete byte ptr [esp + 0x13]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6bcf22: dec bl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bcf24: inc al
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6bcf26: cmp bl, al
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6bcf28: mov byte ptr [esp + 0x1c], bl
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bcf2c: mov byte ptr [esp + 0x17], al
        if (!R.cLE) { pc = 0x6bd582; continue; } // 6bcf30: jg 0x6bd582
        pc = 0x6bcf36; continue;
      case 0x6bcf36:
        R.push((R.edi >>> 0)); // 6bcf36: push edi
        pc = 0x6bcf37; continue;
      case 0x6bcf37:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6bcf37: test bl, bl
        if (R.cL) { pc = 0x6bd56f; continue; } // 6bcf39: jl 0x6bd56f
        pc = 0x6bcf3f; continue;
      case 0x6bcf3f:
        R.sub(((R.ebx >>> 0) & 0xff), 0xc, 8); // 6bcf3f: cmp bl, 0xc
        if (!R.cL) { pc = 0x6bd56f; continue; } // 6bcf42: jge 0x6bd56f
        pc = 0x6bcf48; continue;
      case 0x6bcf48:
        R.logic(R.m.u8(((R.esp + 0x4c) | 0) >>> 0) & 0x4, 8); // 6bcf48: test byte ptr [esp + 0x4c], 4
        if (R.zf) { pc = 0x6bd012; continue; } // 6bcf4d: je 0x6bd012
        pc = 0x6bcf53; continue;
      case 0x6bcf53:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcf53: mov al, byte ptr [ebp + 0x107]
        R.ecx = ((R.ebp >>> 0)) | 0; // 6bcf59: mov ecx, ebp
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6bcf5b: cmp al, 2
        if (!R.cL) { pc = 0x6bcfa7; continue; } // 6bcf5d: jge 0x6bcfa7
        pc = 0x6bcf5f; continue;
      case 0x6bcf5f:
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6bcf5f: call 0x714d30
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6bcf64: cmp al, 1
        if (!R.zf) { pc = 0x6bcf78; continue; } // 6bcf66: jne 0x6bcf78
        pc = 0x6bcf68; continue;
      case 0x6bcf68:
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6bcf68: mov esi, dword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcf6c: mov al, byte ptr [esp + 0x20]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcf70: mov bl, byte ptr [esi + 0x8eb0]
        pc = 0x6bcf86; continue; // 6bcf76: jmp 0x6bcf86
      case 0x6bcf78:
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6bcf78: mov esi, dword ptr [esp + 0x28]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcf7c: mov bl, byte ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eaf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcf80: mov al, byte ptr [esi + 0x8eaf]
        pc = 0x6bcf86; continue;
      case 0x6bcf86:
        R.push(0x3); // 6bcf86: push 3
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6bcf88: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bcf8a: call 0x90cfc0
        R.push(0x3); // 6bcf8f: push 3
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6bcf91: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bcf93: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6bcf98: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6bcf9b: add bl, al
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6bcf9d: mov byte ptr [esp + 0x14], bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcfa1: mov bl, byte ptr [esp + 0x20]
        pc = 0x6bcfce; continue; // 6bcfa5: jmp 0x6bcfce
      case 0x6bcfa7:
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6bcfa7: call 0x714d30
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6bcfac: cmp al, 1
        if (!R.zf) { pc = 0x6bcfbe; continue; } // 6bcfae: jne 0x6bcfbe
        pc = 0x6bcfb0; continue;
      case 0x6bcfb0:
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6bcfb0: mov esi, dword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcfb4: mov al, byte ptr [esi + 0x8eb0]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6bcfba: sub al, bl
        pc = 0x6bcfca; continue; // 6bcfbc: jmp 0x6bcfca
      case 0x6bcfbe:
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6bcfbe: mov esi, dword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6bcfc2: mov al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esi + 0x8eaf) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 6bcfc4: sub al, byte ptr [esi + 0x8eaf]
        pc = 0x6bcfca; continue;
      case 0x6bcfca:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bcfca: mov byte ptr [esp + 0x14], al
        pc = 0x6bcfce; continue;
      case 0x6bcfce:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcfce: mov al, byte ptr [ebp + 0x106]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bcfd4: test al, al
        if (R.zf) { pc = 0x6bd007; continue; } // 6bcfd6: je 0x6bd007
        pc = 0x6bcfd8; continue;
      case 0x6bcfd8:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6bcfd8: mov ecx, ebp
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6bcfda: call 0x714d30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bcfdf: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bcfe1: sete dl
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bcfe4: movsx eax, dl
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 6bcfe7: add esi, eax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6bcfe9: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6bcfec: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bcfef: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6bcff1: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6bcff4: lea edx, [ecx + ecx*4]
        R.eax = (R.m.u32(((R.esi + R.edx * 2 + 0x9766) | 0) >>> 0)) | 0; // 6bcff7: mov eax, dword ptr [esi + edx*2 + 0x9766]
        R.logic(((R.eax >>> 8) & 0xff) & 0x4, 8); // 6bcffe: test ah, 4
        if (R.zf) { pc = 0x6bd007; continue; } // 6bd001: je 0x6bd007
        pc = 0x6bd003; continue;
      case 0x6bd003:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x14) | 0) >>> 0), 1, 8)); // 6bd003: inc byte ptr [esp + 0x14]
        pc = 0x6bd007; continue;
      case 0x6bd007:
        R.sub(R.m.u8(((R.esp + 0x14) | 0) >>> 0), 0x2, 8); // 6bd007: cmp byte ptr [esp + 0x14], 2
        if (!R.cLE) { pc = 0x6bd56f; continue; } // 6bd00c: jg 0x6bd56f
        pc = 0x6bd012; continue;
      case 0x6bd012:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd012: mov cl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6bd016: mov al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6bd018: dec al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bd01a: inc cl
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6bd01c: cmp al, cl
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bd01e: mov byte ptr [esp + 0x1c], al
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bd022: mov byte ptr [esp + 0x1a], cl
        if (!R.cLE) { pc = 0x6bd56f; continue; } // 6bd026: jg 0x6bd56f
        pc = 0x6bd02c; continue;
      case 0x6bd02c:
        pc = 0x6bd032; continue; // 6bd02c: jmp 0x6bd032
      case 0x6bd02e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd02e: mov al, byte ptr [esp + 0x1c]
        pc = 0x6bd032; continue;
      case 0x6bd032:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bd032: test al, al
        if (R.cL) { pc = 0x6bd555; continue; } // 6bd034: jl 0x6bd555
        pc = 0x6bd03a; continue;
      case 0x6bd03a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd03a: mov al, byte ptr [esp + 0x1c]
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 6bd03e: cmp al, 9
        if (!R.cL) { pc = 0x6bd555; continue; } // 6bd040: jge 0x6bd555
        pc = 0x6bd046; continue;
      case 0x6bd046:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd046: mov bl, byte ptr [esp + 0x13]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6bd04a: cmp bl, al
        if (!R.zf) { pc = 0x6bd066; continue; } // 6bd04c: jne 0x6bd066
        pc = 0x6bd04e; continue;
      case 0x6bd04e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd04e: mov al, byte ptr [esp + 0x15]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd052: mov cl, byte ptr [esp + 0x20]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6bd056: cmp al, cl
        if (!R.zf) { pc = 0x6bd066; continue; } // 6bd058: jne 0x6bd066
        pc = 0x6bd05a; continue;
      case 0x6bd05a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd05a: mov al, byte ptr [esp + 0x16]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bd05e: test al, al
        if (!R.zf) { pc = 0x6bd555; continue; } // 6bd060: jne 0x6bd555
        pc = 0x6bd066; continue;
      case 0x6bd066:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd066: mov al, byte ptr [esp + 0x16]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bd06a: test al, al
        if (R.zf) { pc = 0x6bd087; continue; } // 6bd06c: je 0x6bd087
        pc = 0x6bd06e; continue;
      case 0x6bd06e:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6bd06e: mov ecx, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6bd072: mov edx, dword ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 6bd076: push ecx
        R.push((R.edx >>> 0)); // 6bd077: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 6bd078: mov ecx, ebp
        R.call(0x6fa140, { n: 2, thisEcx: true, calleeClean: true }); // 6bd07a: call 0x6fa140
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bd07f: test al, al
        if (R.zf) { pc = 0x6bd555; continue; } // 6bd081: je 0x6bd555
        pc = 0x6bd087; continue;
      case 0x6bd087:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd087: mov al, byte ptr [ebp + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bd08a: test al, al
        if (R.cL) { pc = 0x6bd0aa; continue; } // 6bd08c: jl 0x6bd0aa
        pc = 0x6bd08e; continue;
      case 0x6bd08e:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6bd08e: cmp al, 0xa
        if (!R.cLE) { pc = 0x6bd0aa; continue; } // 6bd090: jg 0x6bd0aa
        pc = 0x6bd092; continue;
      case 0x6bd092:
        R.ecx = (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd092: movsx ecx, byte ptr [ebp + 0x27]
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6bd096: mov esi, dword ptr [esp + 0x28]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bd09a: movsx edx, al
        R.ecx = (R.m.u32(((R.esi + R.ecx * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6bd09d: mov ecx, dword ptr [esi + ecx*4 + 0x8ebc]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bd0a4: mov cx, word ptr [ecx + edx*2]
        pc = 0x6bd0b0; continue; // 6bd0a8: jmp 0x6bd0b0
      case 0x6bd0aa:
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6bd0aa: mov esi, dword ptr [esp + 0x28]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6bd0ae: xor ecx, ecx
        pc = 0x6bd0b0; continue;
      case 0x6bd0b0:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x30, 8); // 6bd0b0: test cl, 0x30
        if (R.zf) { pc = 0x6bd13b; continue; } // 6bd0b3: je 0x6bd13b
        pc = 0x6bd0b9; continue;
      case 0x6bd0b9:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bd0b9: test al, al
        if (R.cL) { pc = 0x6bd0d5; continue; } // 6bd0bb: jl 0x6bd0d5
        pc = 0x6bd0bd; continue;
      case 0x6bd0bd:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6bd0bd: cmp al, 0xa
        if (!R.cLE) { pc = 0x6bd0d5; continue; } // 6bd0bf: jg 0x6bd0d5
        pc = 0x6bd0c1; continue;
      case 0x6bd0c1:
        R.edx = (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd0c1: movsx edx, byte ptr [ebp + 0x27]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bd0c5: movsx eax, al
        R.ecx = (R.m.u32(((R.esi + R.edx * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6bd0c8: mov ecx, dword ptr [esi + edx*4 + 0x8ebc]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bd0cf: mov ax, word ptr [ecx + eax*2]
        pc = 0x6bd0d7; continue; // 6bd0d3: jmp 0x6bd0d7
      case 0x6bd0d5:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6bd0d5: xor eax, eax
        pc = 0x6bd0d7; continue;
      case 0x6bd0d7:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6bd0d7: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6bd0dc: test ax, ax
        if (R.zf) { pc = 0x6bd13b; continue; } // 6bd0df: je 0x6bd13b
        pc = 0x6bd0e1; continue;
      case 0x6bd0e1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd0e1: mov al, byte ptr [esp + 0x1c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6bd0e5: cmp al, 2
        if (R.cL) { pc = 0x6bd13b; continue; } // 6bd0e7: jl 0x6bd13b
        pc = 0x6bd0e9; continue;
      case 0x6bd0e9:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6bd0e9: cmp al, 6
        if (!R.cLE) { pc = 0x6bd13b; continue; } // 6bd0eb: jg 0x6bd13b
        pc = 0x6bd0ed; continue;
      case 0x6bd0ed:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6bd0ed: cmp bl, 2
        if (R.cL) { pc = 0x6bd0f7; continue; } // 6bd0f0: jl 0x6bd0f7
        pc = 0x6bd0f2; continue;
      case 0x6bd0f2:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 6bd0f2: cmp bl, 6
        if (R.cLE) { pc = 0x6bd13b; continue; } // 6bd0f5: jle 0x6bd13b
        pc = 0x6bd0f7; continue;
      case 0x6bd0f7:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6bd0f7: mov ecx, ebp
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6bd0f9: call 0x714d30
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6bd0fe: cmp al, 1
        if (!R.zf) { pc = 0x6bd11a; continue; } // 6bd100: jne 0x6bd11a
        pc = 0x6bd102; continue;
      case 0x6bd102:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6bd102: cmp bl, 2
        if (R.cL) { pc = 0x6bd130; continue; } // 6bd105: jl 0x6bd130
        pc = 0x6bd107; continue;
      case 0x6bd107:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 6bd107: cmp bl, 6
        if (!R.cLE) { pc = 0x6bd130; continue; } // 6bd10a: jg 0x6bd130
        pc = 0x6bd10c; continue;
      case 0x6bd10c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd10c: mov al, byte ptr [esp + 0x15]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6bd110: cmp al, 0xa
        if (R.cL) { pc = 0x6bd130; continue; } // 6bd112: jl 0x6bd130
        pc = 0x6bd114; continue;
      case 0x6bd114:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6bd114: cmp al, 0xb
        if (R.cLE) { pc = 0x6bd13b; continue; } // 6bd116: jle 0x6bd13b
        pc = 0x6bd118; continue;
      case 0x6bd118:
        pc = 0x6bd130; continue; // 6bd118: jmp 0x6bd130
      case 0x6bd11a:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6bd11a: cmp bl, 2
        if (R.cL) { pc = 0x6bd130; continue; } // 6bd11d: jl 0x6bd130
        pc = 0x6bd11f; continue;
      case 0x6bd11f:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 6bd11f: cmp bl, 6
        if (!R.cLE) { pc = 0x6bd130; continue; } // 6bd122: jg 0x6bd130
        pc = 0x6bd124; continue;
      case 0x6bd124:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd124: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bd128: test al, al
        if (R.cL) { pc = 0x6bd130; continue; } // 6bd12a: jl 0x6bd130
        pc = 0x6bd12c; continue;
      case 0x6bd12c:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6bd12c: cmp al, 1
        if (R.cLE) { pc = 0x6bd13b; continue; } // 6bd12e: jle 0x6bd13b
        pc = 0x6bd130; continue;
      case 0x6bd130:
        R.logic(R.m.u8(((R.esp + 0x4c) | 0) >>> 0) & 0x1, 8); // 6bd130: test byte ptr [esp + 0x4c], 1
        if (R.zf) { pc = 0x6bd555; continue; } // 6bd135: je 0x6bd555
        pc = 0x6bd13b; continue;
      case 0x6bd13b:
        R.edi = (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd13b: movsx edi, byte ptr [esp + 0x1c]
        R.eax = (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd140: movsx eax, byte ptr [esp + 0x20]
        R.edx = (((R.edi + R.edi * 2) | 0)) | 0; // 6bd145: lea edx, [edi + edi*2]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6bd148: xor bl, bl
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 6bd14a: lea eax, [eax + edx*4]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6bd14d: mov edx, dword ptr [esp + 0x2c]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 6bd151: mov dword ptr [esp + 0x24], edx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6bd155: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6bd158: lea ecx, [eax + eax*8]
        R.eax = (((R.esi + R.ecx * 2 + 0x215e) | 0)) | 0; // 6bd15b: lea eax, [esi + ecx*2 + 0x215e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd162: mov cl, byte ptr [esp + 0x16]
        R.esi = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd166: movsx esi, byte ptr [esp + 0x17]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bd16b: test cl, cl
        if (R.zf) { pc = 0x6bd29f; continue; } // 6bd16d: je 0x6bd29f
        pc = 0x6bd173; continue;
      case 0x6bd173:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd173: mov bl, byte ptr [esi + eax + 0x58]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6bd177: test bl, bl
        if (R.zf) { pc = 0x6bd1aa; continue; } // 6bd179: je 0x6bd1aa
        pc = 0x6bd17b; continue;
      case 0x6bd17b:
        R.eax = (R.m.u32(((R.ebp + 0x6d) | 0) >>> 0)) | 0; // 6bd17b: mov eax, dword ptr [ebp + 0x6d]
        R.ecx = (((R.m.u8(((R.eax + 0x26) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd17e: movsx ecx, byte ptr [eax + 0x26]
        R.push((R.ecx >>> 0)); // 6bd182: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bd183: call 0x90cfc0
        R.push(0x3); // 6bd188: push 3
        R.ebp = ((R.eax >>> 0)) | 0; // 6bd18a: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bd18c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6bd191: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 6bd194: cmp ebp, eax
        if (R.cLE) { pc = 0x6bd1a6; continue; } // 6bd196: jle 0x6bd1a6
        pc = 0x6bd198; continue;
      case 0x6bd198:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bd198: movsx eax, bl
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 6bd19b: add eax, -2
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bd19e: test eax, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6bd1a0: setl bl
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6bd1a3: dec ebx
        R.ebx = (R.logic((R.ebx >>> 0) & (R.eax >>> 0), 32)) | 0; // 6bd1a4: and ebx, eax
        pc = 0x6bd1a6; continue;
      case 0x6bd1a6:
        R.ebp = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6bd1a6: mov ebp, dword ptr [esp + 0x40]
        pc = 0x6bd1aa; continue;
      case 0x6bd1aa:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bd1aa: movsx edx, bl
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 6bd1ad: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6bd1b1: fild dword ptr [esp + 0x24]
        R.eax = (((R.m.u8(((R.ebp + 0x2c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd1b5: movsx eax, byte ptr [ebp + 0x2c]
        R.st[0] = R.st[0] - 0.5; // 6bd1b9: fsub qword ptr [0x968968]
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 6bd1bf: sub eax, 0
        R.st[0] = R.f32(((R.esp + 0x2c) | 0)) - R.st[0]; // 6bd1c2: fsubr dword ptr [esp + 0x2c]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 6bd1c6: fstp dword ptr [esp + 0x24]
        if (R.zf) { pc = 0x6bd244; continue; } // 6bd1ca: je 0x6bd244
        pc = 0x6bd1cc; continue;
      case 0x6bd1cc:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6bd1cc: dec eax
        if (!R.zf) { pc = 0x6bd2cb; continue; } // 6bd1cd: jne 0x6bd2cb
        pc = 0x6bd1d3; continue;
      case 0x6bd1d3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd1d3: mov al, byte ptr [ebp + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd1d6: mov cl, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bd1da: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd1dc: mov al, byte ptr [esp + 0x1c]
        if (!R.zf) { pc = 0x6bd213; continue; } // 6bd1e0: jne 0x6bd213
        pc = 0x6bd1e2; continue;
      case 0x6bd1e2:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6bd1e2: cmp al, cl
        if (R.cL) { pc = 0x6bd1f4; continue; } // 6bd1e4: jl 0x6bd1f4
        pc = 0x6bd1e6; continue;
      case 0x6bd1e6:
        if (!R.cLE) { pc = 0x6bd2cb; continue; } // 6bd1e6: jg 0x6bd2cb
        pc = 0x6bd1ec; continue;
      case 0x6bd1ec:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6bd1ec: cmp al, 4
        if (!R.cL) { pc = 0x6bd2cb; continue; } // 6bd1ee: jge 0x6bd2cb
        pc = 0x6bd1f4; continue;
      case 0x6bd1f4:
        R.eax = (((R.m.u8(((R.ebp + 0x2d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd1f4: movsx eax, byte ptr [ebp + 0x2d]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 6bd1f8: mov dword ptr [esp + 0x38], eax
        R.fpush(R.m.s32(((R.esp + 0x38) | 0) >>> 0)); // 6bd1fc: fild dword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 0.125; // 6bd200: fmul qword ptr [0x968fd0]
        R.st[0] = R.f32(((R.esp + 0x24) | 0)) - R.st[0]; // 6bd206: fsubr dword ptr [esp + 0x24]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 6bd20a: fstp dword ptr [esp + 0x24]
        pc = 0x6bd2cb; continue; // 6bd20e: jmp 0x6bd2cb
      case 0x6bd213:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6bd213: cmp al, cl
        if (!R.cLE) { pc = 0x6bd225; continue; } // 6bd215: jg 0x6bd225
        pc = 0x6bd217; continue;
      case 0x6bd217:
        if (R.cL) { pc = 0x6bd2cb; continue; } // 6bd217: jl 0x6bd2cb
        pc = 0x6bd21d; continue;
      case 0x6bd21d:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6bd21d: cmp al, 4
        if (R.cLE) { pc = 0x6bd2cb; continue; } // 6bd21f: jle 0x6bd2cb
        pc = 0x6bd225; continue;
      case 0x6bd225:
        R.ecx = (((R.m.u8(((R.ebp + 0x2d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd225: movsx ecx, byte ptr [ebp + 0x2d]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 6bd229: mov dword ptr [esp + 0x38], ecx
        R.fpush(R.m.s32(((R.esp + 0x38) | 0) >>> 0)); // 6bd22d: fild dword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 0.125; // 6bd231: fmul qword ptr [0x968fd0]
        R.st[0] = R.f32(((R.esp + 0x24) | 0)) - R.st[0]; // 6bd237: fsubr dword ptr [esp + 0x24]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 6bd23b: fstp dword ptr [esp + 0x24]
        pc = 0x6bd2cb; continue; // 6bd23f: jmp 0x6bd2cb
      case 0x6bd244:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd244: mov al, byte ptr [ebp + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd247: mov cl, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bd24b: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd24d: mov al, byte ptr [esp + 0x1c]
        if (!R.zf) { pc = 0x6bd279; continue; } // 6bd251: jne 0x6bd279
        pc = 0x6bd253; continue;
      case 0x6bd253:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6bd253: cmp al, cl
        if (!R.cLE) { pc = 0x6bd25d; continue; } // 6bd255: jg 0x6bd25d
        pc = 0x6bd257; continue;
      case 0x6bd257:
        if (R.cL) { pc = 0x6bd2cb; continue; } // 6bd257: jl 0x6bd2cb
        pc = 0x6bd259; continue;
      case 0x6bd259:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6bd259: cmp al, 4
        if (R.cLE) { pc = 0x6bd2cb; continue; } // 6bd25b: jle 0x6bd2cb
        pc = 0x6bd25d; continue;
      case 0x6bd25d:
        R.edx = (((R.m.u8(((R.ebp + 0x2d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd25d: movsx edx, byte ptr [ebp + 0x2d]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 6bd261: mov dword ptr [esp + 0x38], edx
        R.fpush(R.m.s32(((R.esp + 0x38) | 0) >>> 0)); // 6bd265: fild dword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 0.125; // 6bd269: fmul qword ptr [0x968fd0]
        R.st[0] = R.f32(((R.esp + 0x24) | 0)) - R.st[0]; // 6bd26f: fsubr dword ptr [esp + 0x24]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 6bd273: fstp dword ptr [esp + 0x24]
        pc = 0x6bd2cb; continue; // 6bd277: jmp 0x6bd2cb
      case 0x6bd279:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6bd279: cmp al, cl
        if (R.cL) { pc = 0x6bd283; continue; } // 6bd27b: jl 0x6bd283
        pc = 0x6bd27d; continue;
      case 0x6bd27d:
        if (!R.cLE) { pc = 0x6bd2cb; continue; } // 6bd27d: jg 0x6bd2cb
        pc = 0x6bd27f; continue;
      case 0x6bd27f:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6bd27f: cmp al, 4
        if (!R.cL) { pc = 0x6bd2cb; continue; } // 6bd281: jge 0x6bd2cb
        pc = 0x6bd283; continue;
      case 0x6bd283:
        R.eax = (((R.m.u8(((R.ebp + 0x2d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd283: movsx eax, byte ptr [ebp + 0x2d]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 6bd287: mov dword ptr [esp + 0x38], eax
        R.fpush(R.m.s32(((R.esp + 0x38) | 0) >>> 0)); // 6bd28b: fild dword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 0.125; // 6bd28f: fmul qword ptr [0x968fd0]
        R.st[0] = R.f32(((R.esp + 0x24) | 0)) - R.st[0]; // 6bd295: fsubr dword ptr [esp + 0x24]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 6bd299: fstp dword ptr [esp + 0x24]
        pc = 0x6bd2cb; continue; // 6bd29d: jmp 0x6bd2cb
      case 0x6bd29f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd29f: mov cl, byte ptr [esi + eax + 0x58]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bd2a3: test cl, cl
        if (R.cLE) { pc = 0x6bd2f1; continue; } // 6bd2a5: jle 0x6bd2f1
        pc = 0x6bd2a7; continue;
      case 0x6bd2a7:
        R.ecx = (((R.esi + R.esi * 4) | 0)) | 0; // 6bd2a7: lea ecx, [esi + esi*4]
        R.edx = (((R.esi + R.ecx * 2) | 0)) | 0; // 6bd2aa: lea edx, [esi + ecx*2]
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 6bd2ad: lea ecx, [eax + edx*4]
        R.edx = (((R.m.u8(((R.esi + R.eax + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd2b0: movsx edx, byte ptr [esi + eax + 0x58]
        pc = 0x6bd2b5; continue;
      case 0x6bd2b5:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6bd2b5: mov eax, dword ptr [ecx]
        R.sub(R.m.u8(((R.eax + 0x19) | 0) >>> 0), 0x0, 8); // 6bd2b7: cmp byte ptr [eax + 0x19], 0
        if (R.cL) { pc = 0x6bd2c5; continue; } // 6bd2bb: jl 0x6bd2c5
        pc = 0x6bd2bd; continue;
      case 0x6bd2bd:
        R.sub(R.m.u8(((R.eax + 0x2b) | 0) >>> 0), 0x2, 8); // 6bd2bd: cmp byte ptr [eax + 0x2b], 2
        if (!R.cL) { pc = 0x6bd2c5; continue; } // 6bd2c1: jge 0x6bd2c5
        pc = 0x6bd2c3; continue;
      case 0x6bd2c3:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bd2c3: inc bl
        pc = 0x6bd2c5; continue;
      case 0x6bd2c5:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6bd2c5: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6bd2c8: dec edx
        if (!R.zf) { pc = 0x6bd2b5; continue; } // 6bd2c9: jne 0x6bd2b5
        pc = 0x6bd2cb; continue;
      case 0x6bd2cb:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6bd2cb: test bl, bl
        if (R.zf) { pc = 0x6bd2f1; continue; } // 6bd2cd: je 0x6bd2f1
        pc = 0x6bd2cf; continue;
      case 0x6bd2cf:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd2cf: mov dl, byte ptr [esp + 0x16]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6bd2d3: test dl, dl
        if (!R.zf) { pc = 0x6bd2f1; continue; } // 6bd2d5: jne 0x6bd2f1
        pc = 0x6bd2d7; continue;
      case 0x6bd2d7:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bd2d7: movsx eax, bl
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 6bd2da: mov dword ptr [esp + 0x38], eax
        R.fpush(R.m.s32(((R.esp + 0x38) | 0) >>> 0)); // 6bd2de: fild dword ptr [esp + 0x38]
        R.fpush(R.st[0]); // 6bd2e2: fld st(0)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6bd2e4: fmulp st(1)
        R.st[0] = R.st[0] + R.st[0]; // 6bd2e6: fadd st(0), st(0)
        R.st[0] = R.f32(((R.esp + 0x24) | 0)) - R.st[0]; // 6bd2e8: fsubr dword ptr [esp + 0x24]
        pc = 0x6bd377; continue; // 6bd2ec: jmp 0x6bd377
      case 0x6bd2f1:
        R.eax = (((R.esi * 8) | 0)) | 0; // 6bd2f1: lea eax, [esi*8]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6bd2f8: mov edx, dword ptr [esp + 0x28]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6bd2fc: sub eax, esi
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x459c4000); // 6bd2fe: mov dword ptr [esp + 0x30], 0x459c4000
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6bd306: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6bd309: sub eax, esi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6bd30b: xor bl, bl
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6bd30d: lea ecx, [eax + eax*4]
        R.esi = (((R.edx + R.ecx * 8 + 0x4796) | 0)) | 0; // 6bd310: lea esi, [edx + ecx*8 + 0x4796]
        pc = 0x6bd317; continue;
      case 0x6bd317:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd317: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bd31a: test al, al
        if (R.cL) { pc = 0x6bd35a; continue; } // 6bd31c: jl 0x6bd35a
        pc = 0x6bd31e; continue;
      case 0x6bd31e:
        R.ecx = ((R.esi >>> 0)) | 0; // 6bd31e: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6bd320: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6bd325: test al, 1
        if (!R.zf) { pc = 0x6bd35a; continue; } // 6bd327: jne 0x6bd35a
        pc = 0x6bd329; continue;
      case 0x6bd329:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6bd329: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6bd32d: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 6bd331: push eax
        R.push((R.ecx >>> 0)); // 6bd332: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6bd333: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6bd335: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6bd33a: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6bd340: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6bd342: test ah, 0x40
        if (!R.zf) { pc = 0x6bd3a1; continue; } // 6bd345: jne 0x6bd3a1
        pc = 0x6bd347; continue;
      case 0x6bd347:
        R.fcom(R.st[0], R.f32(((R.esp + 0x30) | 0))); // 6bd347: fcom dword ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6bd34b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6bd34d: test ah, 1
        if (R.zf) { pc = 0x6bd358; continue; } // 6bd350: je 0x6bd358
        pc = 0x6bd352; continue;
      case 0x6bd352:
        R.m.wf32(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 6bd352: fstp dword ptr [esp + 0x30]
        pc = 0x6bd35a; continue; // 6bd356: jmp 0x6bd35a
      case 0x6bd358:
        R.fpop(); // 6bd358: fstp st(0)
        pc = 0x6bd35a; continue;
      case 0x6bd35a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bd35a: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6bd35c: add esi, 0x1be
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6bd362: cmp bl, 0x14
        if (R.cL) { pc = 0x6bd317; continue; } // 6bd365: jl 0x6bd317
        pc = 0x6bd367; continue;
      case 0x6bd367:
        R.fpush(R.f32(((R.esp + 0x30) | 0))); // 6bd367: fld dword ptr [esp + 0x30]
        pc = 0x6bd36b; continue;
      case 0x6bd36b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd36b: mov dl, byte ptr [esp + 0x16]
        R.fpush(R.st[0]); // 6bd36f: fld st(0)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6bd371: fmulp st(1)
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x24) | 0)); // 6bd373: fadd dword ptr [esp + 0x24]
        pc = 0x6bd377; continue;
      case 0x6bd377:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd377: mov al, byte ptr [ebp + 0x27]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd37a: mov bl, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bd37e: test al, al
        if (!R.zf) { pc = 0x6bd38a; continue; } // 6bd380: jne 0x6bd38a
        pc = 0x6bd382; continue;
      case 0x6bd382:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.ebp + 0x103) | 0) >>> 0), 8); // 6bd382: cmp bl, byte ptr [ebp + 0x103]
        if (R.cL) { pc = 0x6bd396; continue; } // 6bd388: jl 0x6bd396
        pc = 0x6bd38a; continue;
      case 0x6bd38a:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6bd38a: cmp al, 1
        if (!R.zf) { pc = 0x6bd3b5; continue; } // 6bd38c: jne 0x6bd3b5
        pc = 0x6bd38e; continue;
      case 0x6bd38e:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.ebp + 0x103) | 0) >>> 0), 8); // 6bd38e: cmp bl, byte ptr [ebp + 0x103]
        if (R.cLE) { pc = 0x6bd3b5; continue; } // 6bd394: jle 0x6bd3b5
        pc = 0x6bd396; continue;
      case 0x6bd396:
        R.logic(R.m.u8(((R.esp + 0x4c) | 0) >>> 0) & 0x8, 8); // 6bd396: test byte ptr [esp + 0x4c], 8
        if (R.zf) { pc = 0x6bd3ab; continue; } // 6bd39b: je 0x6bd3ab
        pc = 0x6bd39d; continue;
      case 0x6bd39d:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6bd39d: xor al, al
        pc = 0x6bd3cd; continue; // 6bd39f: jmp 0x6bd3cd
      case 0x6bd3a1:
        R.fpop(); // 6bd3a1: fstp st(0)
        R.fpush(0.0); // 6bd3a3: fld dword ptr [0x968970]
        pc = 0x6bd36b; continue; // 6bd3a9: jmp 0x6bd36b
      case 0x6bd3ab:
        R.st[0] = R.st[0] - 4.5; // 6bd3ab: fsub qword ptr [0x96afa0]
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6bd3b1: mov al, 1
        pc = 0x6bd3cd; continue; // 6bd3b3: jmp 0x6bd3cd
      case 0x6bd3b5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd3b5: mov cl, byte ptr [esp + 0x15]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6bd3b9: xor al, al
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6bd3bb: cmp bl, cl
        if (R.zf) { pc = 0x6bd3c7; continue; } // 6bd3bd: je 0x6bd3c7
        pc = 0x6bd3bf; continue;
      case 0x6bd3bf:
        R.st[0] = R.st[0] + 4.0; // 6bd3bf: fadd qword ptr [0x968938]
        pc = 0x6bd3cd; continue; // 6bd3c5: jmp 0x6bd3cd
      case 0x6bd3c7:
        R.st[0] = R.st[0] + 0.5; // 6bd3c7: fadd qword ptr [0x968968]
        pc = 0x6bd3cd; continue;
      case 0x6bd3cd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd3cd: mov cl, byte ptr [esp + 0x14]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bd3d1: test cl, cl
        if (R.cLE) { pc = 0x6bd3e3; continue; } // 6bd3d3: jle 0x6bd3e3
        pc = 0x6bd3d5; continue;
      case 0x6bd3d5:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bd3d5: movsx ecx, cl
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 6bd3d8: shl ecx, 2
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 6bd3db: mov dword ptr [esp + 0x38], ecx
        R.st[0] = R.st[0] - R.m.s32(((R.esp + 0x38) | 0) >>> 0); // 6bd3df: fisub dword ptr [esp + 0x38]
        pc = 0x6bd3e3; continue;
      case 0x6bd3e3:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bd3e3: test al, al
        if (!R.zf) { pc = 0x6bd532; continue; } // 6bd3e5: jne 0x6bd532
        pc = 0x6bd3eb; continue;
      case 0x6bd3eb:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6bd3eb: test dl, dl
        if (R.zf) { pc = 0x6bd3f6; continue; } // 6bd3ed: je 0x6bd3f6
        pc = 0x6bd3ef; continue;
      case 0x6bd3ef:
        R.logic(R.m.u8(((R.esp + 0x4c) | 0) >>> 0) & 0x1, 8); // 6bd3ef: test byte ptr [esp + 0x4c], 1
        if (R.zf) { pc = 0x6bd416; continue; } // 6bd3f4: je 0x6bd416
        pc = 0x6bd3f6; continue;
      case 0x6bd3f6:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 6bd3f6: cmp bl, 3
        if (R.cL) { pc = 0x6bd400; continue; } // 6bd3f9: jl 0x6bd400
        pc = 0x6bd3fb; continue;
      case 0x6bd3fb:
        R.sub(((R.ebx >>> 0) & 0xff), 0x8, 8); // 6bd3fb: cmp bl, 8
        if (R.cLE) { pc = 0x6bd416; continue; } // 6bd3fe: jle 0x6bd416
        pc = 0x6bd400; continue;
      case 0x6bd400:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd400: mov bl, byte ptr [esp + 0x1c]
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 6bd404: cmp bl, 6
        if (!R.cL) { pc = 0x6bd41a; continue; } // 6bd407: jge 0x6bd41a
        pc = 0x6bd409; continue;
      case 0x6bd409:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6bd409: cmp bl, 2
        if (R.cLE) { pc = 0x6bd41a; continue; } // 6bd40c: jle 0x6bd41a
        pc = 0x6bd40e; continue;
      case 0x6bd40e:
        R.st[0] = R.st[0] + 3.5; // 6bd40e: fadd qword ptr [0x968e38]
        pc = 0x6bd41a; continue; // 6bd414: jmp 0x6bd41a
      case 0x6bd416:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd416: mov bl, byte ptr [esp + 0x1c]
        pc = 0x6bd41a; continue;
      case 0x6bd41a:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 6bd41a: cmp bl, 4
        if (R.zf) { pc = 0x6bd445; continue; } // 6bd41d: je 0x6bd445
        pc = 0x6bd41f; continue;
      case 0x6bd41f:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6bd41f: cmp bl, 2
        if (R.cLE) { pc = 0x6bd432; continue; } // 6bd422: jle 0x6bd432
        pc = 0x6bd424; continue;
      case 0x6bd424:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd424: mov al, byte ptr [ebp + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6bd42a: cmp al, 4
        if (!R.cL) { pc = 0x6bd432; continue; } // 6bd42c: jge 0x6bd432
        pc = 0x6bd42e; continue;
      case 0x6bd42e:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6bd42e: cmp al, bl
        if (!R.cL) { pc = 0x6bd445; continue; } // 6bd430: jge 0x6bd445
        pc = 0x6bd432; continue;
      case 0x6bd432:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 6bd432: cmp bl, 6
        if (!R.cL) { pc = 0x6bd44b; continue; } // 6bd435: jge 0x6bd44b
        pc = 0x6bd437; continue;
      case 0x6bd437:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd437: mov al, byte ptr [ebp + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6bd43d: cmp al, 4
        if (R.cLE) { pc = 0x6bd44b; continue; } // 6bd43f: jle 0x6bd44b
        pc = 0x6bd441; continue;
      case 0x6bd441:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6bd441: cmp al, bl
        if (!R.cLE) { pc = 0x6bd44b; continue; } // 6bd443: jg 0x6bd44b
        pc = 0x6bd445; continue;
      case 0x6bd445:
        R.st[0] = R.st[0] + 3.0; // 6bd445: fadd qword ptr [0x968930]
        pc = 0x6bd44b; continue;
      case 0x6bd44b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd44b: mov cl, byte ptr [esp + 0x13]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6bd44f: test dl, dl
        if (!R.zf) { pc = 0x6bd4a6; continue; } // 6bd451: jne 0x6bd4a6
        pc = 0x6bd453; continue;
      case 0x6bd453:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 6bd453: cmp cl, 4
        if (R.cLE) { pc = 0x6bd478; continue; } // 6bd456: jle 0x6bd478
        pc = 0x6bd458; continue;
      case 0x6bd458:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bd458: movsx eax, cl
        R.eax = (R.add((R.eax >>> 0), 0xfffffffc, 32)) | 0; // 6bd45b: add eax, -4
        R.edx = (((R.edi + -0x4) | 0)) | 0; // 6bd45e: lea edx, [edi - 4]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6bd461: cmp eax, edx
        if (!R.cL) { pc = 0x6bd475; continue; } // 6bd463: jge 0x6bd475
        pc = 0x6bd465; continue;
      case 0x6bd465:
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6bd465: lea eax, [eax + eax*2]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 6bd468: mov dword ptr [esp + 0x38], eax
        R.st[0] = R.st[0] - R.m.s32(((R.esp + 0x38) | 0) >>> 0); // 6bd46c: fisub dword ptr [esp + 0x38]
        pc = 0x6bd536; continue; // 6bd470: jmp 0x6bd536
      case 0x6bd475:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 6bd475: cmp cl, 4
        pc = 0x6bd478; continue;
      case 0x6bd478:
        if (!R.cL) { pc = 0x6bd536; continue; } // 6bd478: jge 0x6bd536
        pc = 0x6bd47e; continue;
      case 0x6bd47e:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bd47e: movsx ecx, cl
        R.edi = (R.add((R.edi >>> 0), 0xfffffffc, 32)) | 0; // 6bd481: add edi, -4
        R.edx = (((R.ecx + -0x4) | 0)) | 0; // 6bd484: lea edx, [ecx - 4]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 6bd487: cmp edx, edi
        if (R.cLE) { pc = 0x6bd536; continue; } // 6bd489: jle 0x6bd536
        pc = 0x6bd48f; continue;
      case 0x6bd48f:
        R.eax = (0x4) | 0; // 6bd48f: mov eax, 4
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bd494: sub eax, ecx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6bd496: lea eax, [eax + eax*2]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 6bd499: mov dword ptr [esp + 0x38], eax
        R.st[0] = R.st[0] - R.m.s32(((R.esp + 0x38) | 0) >>> 0); // 6bd49d: fisub dword ptr [esp + 0x38]
        pc = 0x6bd536; continue; // 6bd4a1: jmp 0x6bd536
      case 0x6bd4a6:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6bd4a6: cmp cl, 2
        if (R.cL) { pc = 0x6bd4b0; continue; } // 6bd4a9: jl 0x6bd4b0
        pc = 0x6bd4ab; continue;
      case 0x6bd4ab:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6bd4ab: cmp cl, 6
        if (R.cLE) { pc = 0x6bd4cf; continue; } // 6bd4ae: jle 0x6bd4cf
        pc = 0x6bd4b0; continue;
      case 0x6bd4b0:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6bd4b0: cmp bl, 2
        if (R.cL) { pc = 0x6bd4ba; continue; } // 6bd4b3: jl 0x6bd4ba
        pc = 0x6bd4b5; continue;
      case 0x6bd4b5:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 6bd4b5: cmp bl, 6
        if (R.cLE) { pc = 0x6bd4cf; continue; } // 6bd4b8: jle 0x6bd4cf
        pc = 0x6bd4ba; continue;
      case 0x6bd4ba:
        R.logic(R.m.u8(((R.esp + 0x4c) | 0) >>> 0) & 0x1, 8); // 6bd4ba: test byte ptr [esp + 0x4c], 1
        if (!R.zf) { pc = 0x6bd4cf; continue; } // 6bd4bf: jne 0x6bd4cf
        pc = 0x6bd4c1; continue;
      case 0x6bd4c1:
        R.fpush(R.f32(((R.ebp + 0xe1) | 0))); // 6bd4c1: fld dword ptr [ebp + 0xe1]
        R.st[0] = R.st[0] * 0.25; // 6bd4c7: fmul qword ptr [0x9689e0]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6bd4cd: faddp st(1)
        pc = 0x6bd4cf; continue;
      case 0x6bd4cf:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 6bd4cf: cmp cl, 4
        if (R.cL) { pc = 0x6bd4f0; continue; } // 6bd4d2: jl 0x6bd4f0
        pc = 0x6bd4d4; continue;
      case 0x6bd4d4:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bd4d4: movsx eax, cl
        R.eax = (R.add((R.eax >>> 0), 0xfffffffc, 32)) | 0; // 6bd4d7: add eax, -4
        R.edx = (((R.edi + -0x4) | 0)) | 0; // 6bd4da: lea edx, [edi - 4]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6bd4dd: cmp eax, edx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 6bd4df: mov dword ptr [esp + 0x38], eax
        if (!R.cL) { pc = 0x6bd4eb; continue; } // 6bd4e3: jge 0x6bd4eb
        pc = 0x6bd4e5; continue;
      case 0x6bd4e5:
        R.fpush(R.m.s32(((R.esp + 0x38) | 0) >>> 0)); // 6bd4e5: fild dword ptr [esp + 0x38]
        pc = 0x6bd50c; continue; // 6bd4e9: jmp 0x6bd50c
      case 0x6bd4eb:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 6bd4eb: cmp cl, 4
        if (!R.cLE) { pc = 0x6bd514; continue; } // 6bd4ee: jg 0x6bd514
        pc = 0x6bd4f0; continue;
      case 0x6bd4f0:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bd4f0: movsx eax, cl
        R.edi = (R.add((R.edi >>> 0), 0xfffffffc, 32)) | 0; // 6bd4f3: add edi, -4
        R.ecx = (((R.eax + -0x4) | 0)) | 0; // 6bd4f6: lea ecx, [eax - 4]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 6bd4f9: cmp ecx, edi
        if (R.cLE) { pc = 0x6bd514; continue; } // 6bd4fb: jle 0x6bd514
        pc = 0x6bd4fd; continue;
      case 0x6bd4fd:
        R.edx = (0x4) | 0; // 6bd4fd: mov edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bd502: sub edx, eax
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 6bd504: mov dword ptr [esp + 0x38], edx
        R.fpush(R.m.s32(((R.esp + 0x38) | 0) >>> 0)); // 6bd508: fild dword ptr [esp + 0x38]
        pc = 0x6bd50c; continue;
      case 0x6bd50c:
        R.st[0] = R.st[0] * 2.5; // 6bd50c: fmul qword ptr [0x968e18]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6bd512: fsubp st(1)
        pc = 0x6bd514; continue;
      case 0x6bd514:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6bd514: mov eax, dword ptr [esp + 0x44]
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6bd518: cmp byte ptr [eax], bl
        if (!R.zf) { pc = 0x6bd536; continue; } // 6bd51a: jne 0x6bd536
        pc = 0x6bd51c; continue;
      case 0x6bd51c:
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 6bd51c: mov ecx, dword ptr [esp + 0x48]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd520: mov al, byte ptr [esp + 0x20]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd524: mov dl, byte ptr [ecx]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6bd526: cmp dl, al
        if (!R.zf) { pc = 0x6bd536; continue; } // 6bd528: jne 0x6bd536
        pc = 0x6bd52a; continue;
      case 0x6bd52a:
        R.st[0] = R.st[0] + 2.5; // 6bd52a: fadd dword ptr [0x96b008]
        pc = 0x6bd536; continue; // 6bd530: jmp 0x6bd536
      case 0x6bd532:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd532: mov bl, byte ptr [esp + 0x1c]
        pc = 0x6bd536; continue;
      case 0x6bd536:
        R.fcom(R.st[0], R.f32(((R.esp + 0x34) | 0))); // 6bd536: fcom dword ptr [esp + 0x34]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6bd53a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6bd53c: test ah, 1
        if (!R.zf) { pc = 0x6bd553; continue; } // 6bd53f: jne 0x6bd553
        pc = 0x6bd541; continue;
      case 0x6bd541:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd541: mov al, byte ptr [esp + 0x20]
        R.m.w8(((R.esp + 0x19) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6bd545: mov byte ptr [esp + 0x19], bl
        R.m.wf32(((R.esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 6bd549: fstp dword ptr [esp + 0x34]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bd54d: mov byte ptr [esp + 0x18], al
        pc = 0x6bd555; continue; // 6bd551: jmp 0x6bd555
      case 0x6bd553:
        R.fpop(); // 6bd553: fstp st(0)
        pc = 0x6bd555; continue;
      case 0x6bd555:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd555: mov al, byte ptr [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd559: mov cl, byte ptr [esp + 0x1a]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bd55d: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6bd55f: cmp al, cl
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bd561: mov byte ptr [esp + 0x1c], al
        if (R.cLE) { pc = 0x6bd02e; continue; } // 6bd565: jle 0x6bd02e
        pc = 0x6bd56b; continue;
      case 0x6bd56b:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd56b: mov bl, byte ptr [esp + 0x20]
        pc = 0x6bd56f; continue;
      case 0x6bd56f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd56f: mov al, byte ptr [esp + 0x1b]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bd573: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6bd575: cmp bl, al
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6bd577: mov byte ptr [esp + 0x20], bl
        if (R.cLE) { pc = 0x6bcf37; continue; } // 6bd57b: jle 0x6bcf37
        pc = 0x6bd581; continue;
      case 0x6bd581:
        R.edi = (R.pop()) | 0; // 6bd581: pop edi
        pc = 0x6bd582; continue;
      case 0x6bd582:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6bd582: mov edx, dword ptr [esp + 0x44]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd586: mov cl, byte ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd58a: mov al, byte ptr [esp + 0x15]
        R.ebx = (R.pop()) | 0; // 6bd58e: pop ebx
        R.m.w8(((R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bd58f: mov byte ptr [edx], cl
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6bd591: mov ecx, dword ptr [esp + 0x3c]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6bd595: cmp al, 0xff
        R.esi = (R.pop()) | 0; // 6bd597: pop esi
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bd598: mov byte ptr [ecx], al
        R.ebp = (R.pop()) | 0; // 6bd59a: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6bd59b: setg al
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 6bd59e: add esp, 0x2c
        return R.ret(4); // 6bd5a1: ret 0x10
      default: throw new Error(`f_6bce80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
