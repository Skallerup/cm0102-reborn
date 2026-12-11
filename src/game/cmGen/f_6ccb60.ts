// 0x6ccb60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6cd330=7tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_6cd2cc_1u = [0x0, 0x3, 0x0, 0x1, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x0, 0x2, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x0, 0x3, 0x2, 0x0, 0x3, 0x3, 0x3, 0x3, 0x2, 0x2, 0x1, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x1, 0x0, 0x0, 0x3, 0x0, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x83, 0xec, 0x8, 0x53, 0x8b, 0x5c, 0x24, 0x14, 0x55, 0x56, 0xf, 0xbe, 0x74, 0x24, 0x18, 0x57, 0x33, 0xff, 0x8a, 0x44, 0x1e, 0x58, 0x89, 0x4c, 0x24, 0x14, 0x84, 0xc0, 0xc6, 0x44, 0x24, 0x13, 0x0, 0x7e, 0x50, 0x8d, 0x4, 0xb6, 0x8d, 0xc, 0x46, 0x8d, 0x2c, 0x8b, 0x8b, 0x4d, 0x0, 0x80, 0x79, 0x2b, 0x1, 0x7f, 0x31, 0x8a, 0x41, 0x19, 0x84, 0xc0, 0x7c, 0x2a, 0x80, 0x7c, 0x24, 0x34, 0x2, 0x75, 0x6, 0xfe, 0x44, 0x24, 0x13, 0xeb, 0x1d, 0x8b, 0x54, 0x24, 0x30, 0x8b, 0x44, 0x24, 0x24, 0x52, 0x8b, 0x54, 0x24, 0x30, 0x50, 0x8b, 0x44, 0x24, 0x30, 0x52, 0x50, 0xe8, 0x9e, 0x88, 0x2, 0x0, 0x84, 0xc0, 0x75, 0x1b, 0xf, 0xbe, 0x4c, 0x1e, 0x58, 0x47, 0x83, 0xc5, 0x4, 0x3b, 0xf9, 0x7c, 0xb9, 0x8a, 0x44, 0x24, 0x13, 0x5f, 0x5e, 0x5d, 0x5b, 0x83, 0xc4, 0x8, 0xc2, 0x1c, 0x0, 0x8b, 0x44, 0x24, 0x14, 0x5f, 0x5e, 0x5d, 0xc6, 0x80, 0xa6, 0x1, 0x0, 0x0, 0x0, 0xc6, 0x80, 0xa5, 0x1, 0x0, 0x0, 0x0, 0xb0, 0x1, 0x5b, 0x83, 0xc4, 0x8];

export function f_6ccb60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6ccb60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6ccb60:
        R.eax = (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ccb60: movsx eax, byte ptr [esp + 0x14]
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 6ccb65: sub esp, 0x18
        R.eax = (R.add((R.eax >>> 0), 0xfffffffa, 32)) | 0; // 6ccb68: add eax, -6
        R.sub((R.eax >>> 0), 0x58, 32); // 6ccb6b: cmp eax, 0x58
        R.push((R.ebx >>> 0)); // 6ccb6e: push ebx
        R.push((R.ebp >>> 0)); // 6ccb6f: push ebp
        R.push((R.esi >>> 0)); // 6ccb70: push esi
        R.push((R.edi >>> 0)); // 6ccb71: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 6ccb72: mov ebp, ecx
        if (!R.cBE) { pc = 0x6ccbc0; continue; } // 6ccb74: ja 0x6ccbc0
        pc = 0x6ccb76; continue;
      case 0x6ccb76:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6ccb76: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6cd2cc_1u, 0x6cd2cc, 1, ((R.eax + 0x6cd2cc) | 0))) & 0xff) << 0)) | 0; // 6ccb78: mov cl, byte ptr [eax + 0x6cd2cc]
        pc = [0x6ccba7, 0x6ccb85, 0x6ccbae, 0x6ccbc0][R.ecx >>> 0]; continue; // 6ccb7e: jmp dword ptr [ecx*4 + 0x6cd2bc]
      case 0x6ccb85:
        R.edx = (((R.m.u16(((R.esp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ccb85: movsx edx, word ptr [esp + 0x40]
        R.edx = (R.add((R.edx >>> 0), 0xbb8, 32)) | 0; // 6ccb8a: add edx, 0xbb8
        R.push((R.edx >>> 0)); // 6ccb90: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ccb91: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ccb96: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ccb99: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ccb9b: setne al
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 6ccb9e: add eax, 4
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ccba1: mov byte ptr [esp + 0x18], al
        pc = 0x6ccbc5; continue; // 6ccba5: jmp 0x6ccbc5
      case 0x6ccba7:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x4); // 6ccba7: mov byte ptr [esp + 0x18], 4
        pc = 0x6ccbc5; continue; // 6ccbac: jmp 0x6ccbc5
      case 0x6ccbae:
        R.push(0x4); // 6ccbae: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ccbb0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ccbb5: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ccbb8: inc al
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ccbba: mov byte ptr [esp + 0x18], al
        pc = 0x6ccbc5; continue; // 6ccbbe: jmp 0x6ccbc5
      case 0x6ccbc0:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x0); // 6ccbc0: mov byte ptr [esp + 0x18], 0
        pc = 0x6ccbc5; continue;
      case 0x6ccbc5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccbc5: mov cl, byte ptr [esp + 0x2c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccbc9: mov bl, byte ptr [esp + 0x30]
        R.edi = (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ccbcd: movsx edi, byte ptr [esp + 0x34]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ccbd2: movsx eax, cl
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6ccbd5: sub edi, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6ccbd7: mov dword ptr [esp + 0x1c], eax
        R.eax = ((R.edi >>> 0)) | 0; // 6ccbdb: mov eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 6ccbdd: cdq 
        R.esi = (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ccbde: movsx esi, byte ptr [esp + 0x38]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6ccbe3: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ccbe5: sub eax, edx
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ccbe7: mov byte ptr [esp + 0x12], al
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ccbeb: movsx eax, bl
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 6ccbee: sub esi, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6ccbf0: mov dword ptr [esp + 0x20], eax
        R.eax = ((R.esi >>> 0)) | 0; // 6ccbf4: mov eax, esi
        R.edx = R.eax < 0 ? -1 : 0; // 6ccbf6: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6ccbf7: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ccbf9: sub eax, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccbfb: mov dl, byte ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6ccbff: cmp dl, al
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ccc01: mov byte ptr [esp + 0x11], al
        if (R.cL) { pc = 0x6ccc17; continue; } // 6ccc05: jl 0x6ccc17
        pc = 0x6ccc07; continue;
      case 0x6ccc07:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esp + 0x34) | 0) >>> 0), 8); // 6ccc07: cmp cl, byte ptr [esp + 0x34]
        if (R.cL) { pc = 0x6ccc21; continue; } // 6ccc0b: jl 0x6ccc21
        pc = 0x6ccc0d; continue;
      case 0x6ccc0d:
        R.sub(R.m.u8(((R.esp + 0x11) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 6ccc0d: cmp byte ptr [esp + 0x11], dl
        if (R.cLE) { pc = 0x6ccf85; continue; } // 6ccc11: jle 0x6ccf85
        pc = 0x6ccc17; continue;
      case 0x6ccc17:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x38) | 0) >>> 0), 8); // 6ccc17: cmp bl, byte ptr [esp + 0x38]
        if (!R.cL) { pc = 0x6ccf75; continue; } // 6ccc1b: jge 0x6ccf75
        pc = 0x6ccc21; continue;
      case 0x6ccc21:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccc21: mov al, byte ptr [esp + 0x11]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccc25: mov dl, byte ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6ccc29: cmp dl, al
        if (R.cL) { pc = 0x6ccdd5; continue; } // 6ccc2b: jl 0x6ccdd5
        pc = 0x6ccc31; continue;
      case 0x6ccc31:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccc31: mov dl, byte ptr [esp + 0x34]
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ccc35: mov byte ptr [esp + 0x3c], cl
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6ccc39: test esi, esi
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6ccc3b: setge al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6ccc3e: dec eax
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ccc3f: mov byte ptr [esp + 0x30], bl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 6ccc43: and al, 0xfe
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 6ccc45: mov byte ptr [esp + 0x2c], 0
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6ccc4a: inc eax
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6ccc4b: cmp cl, dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ccc4d: mov byte ptr [esp + 0x13], al
        if (!R.cLE) { pc = 0x6cd2ad; continue; } // 6ccc51: jg 0x6cd2ad
        pc = 0x6ccc57; continue;
      case 0x6ccc57:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccc57: mov cl, byte ptr [esp + 0x2c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccc5b: mov dl, byte ptr [esp + 0x3c]
        pc = 0x6ccc69; continue; // 6ccc5f: jmp 0x6ccc69
      case 0x6ccc61:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccc61: mov dl, byte ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccc65: mov al, byte ptr [esp + 0x13]
        pc = 0x6ccc69; continue;
      case 0x6ccc69:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ccc69: test dl, dl
        if (R.cL) { pc = 0x6cd2ad; continue; } // 6ccc6b: jl 0x6cd2ad
        pc = 0x6ccc71; continue;
      case 0x6ccc71:
        R.sub(((R.edx >>> 0) & 0xff), 0x8, 8); // 6ccc71: cmp dl, 8
        if (!R.cLE) { pc = 0x6cd2ad; continue; } // 6ccc74: jg 0x6cd2ad
        pc = 0x6ccc7a; continue;
      case 0x6ccc7a:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6ccc7a: test bl, bl
        if (R.cL) { pc = 0x6cd2ad; continue; } // 6ccc7c: jl 0x6cd2ad
        pc = 0x6ccc82; continue;
      case 0x6ccc82:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 6ccc82: cmp bl, 0xb
        if (!R.cLE) { pc = 0x6cd2ad; continue; } // 6ccc85: jg 0x6cd2ad
        pc = 0x6ccc8b; continue;
      case 0x6ccc8b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccc8b: mov dl, byte ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6ccc8f: cmp cl, dl
        if (R.cL) { pc = 0x6ccc9f; continue; } // 6ccc91: jl 0x6ccc9f
        pc = 0x6ccc93; continue;
      case 0x6ccc93:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ccc93: sub cl, dl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ccc95: add bl, al
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ccc97: mov byte ptr [esp + 0x2c], cl
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ccc9b: mov byte ptr [esp + 0x30], bl
        pc = 0x6ccc9f; continue;
      case 0x6ccc9f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccc9f: mov al, byte ptr [esp + 0x34]
        R.sub(R.m.u8(((R.esp + 0x3c) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 6ccca3: cmp byte ptr [esp + 0x3c], al
        if (!R.zf) { pc = 0x6cccc3; continue; } // 6ccca7: jne 0x6cccc3
        pc = 0x6ccca9; continue;
      case 0x6ccca9:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x38) | 0) >>> 0), 8); // 6ccca9: cmp bl, byte ptr [esp + 0x38]
        if (!R.zf) { pc = 0x6cccc3; continue; } // 6cccad: jne 0x6cccc3
        pc = 0x6cccaf; continue;
      case 0x6cccaf:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cccaf: test dl, dl
        if (!R.zf) { pc = 0x6ccd9d; continue; } // 6cccb1: jne 0x6ccd9d
        pc = 0x6cccb7; continue;
      case 0x6cccb7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cccb7: mov al, byte ptr [esp + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cccbb: test al, al
        if (!R.zf) { pc = 0x6ccd9d; continue; } // 6cccbd: jne 0x6ccd9d
        pc = 0x6cccc3; continue;
      case 0x6cccc3:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cccc3: test bl, bl
        if (R.cL) { pc = 0x6cd2ad; continue; } // 6cccc5: jl 0x6cd2ad
        pc = 0x6ccccb; continue;
      case 0x6ccccb:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 6ccccb: cmp bl, 0xb
        if (!R.cLE) { pc = 0x6cd2ad; continue; } // 6cccce: jg 0x6cd2ad
        pc = 0x6cccd4; continue;
      case 0x6cccd4:
        R.eax = (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cccd4: movsx eax, byte ptr [esp + 0x3c]
        R.esi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cccd9: movsx esi, bl
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6cccdc: lea ecx, [eax + eax*2]
        R.ecx = (((R.esi + R.ecx * 4) | 0)) | 0; // 6cccdf: lea ecx, [esi + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6ccce2: lea ecx, [ecx + ecx*4]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6ccce5: lea edx, [ecx + ecx*8]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6ccce8: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cccec: sub eax, ecx
        R.edi = (((R.ebp + R.edx * 2 + 0x215e) | 0)) | 0; // 6cccee: lea edi, [ebp + edx*2 + 0x215e]
        R.edx = R.eax < 0 ? -1 : 0; // 6cccf5: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6cccf6: mov ecx, eax
        R.eax = ((R.esi >>> 0)) | 0; // 6cccf8: mov eax, esi
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cccfa: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6cccfc: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6cccfe: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ccd02: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6ccd04: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6ccd05: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ccd07: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ccd09: test cl, cl
        if (R.cL) { pc = 0x6ccd32; continue; } // 6ccd0b: jl 0x6ccd32
        pc = 0x6ccd0d; continue;
      case 0x6ccd0d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6ccd0d: cmp cl, 8
        if (!R.cLE) { pc = 0x6ccd32; continue; } // 6ccd10: jg 0x6ccd32
        pc = 0x6ccd12; continue;
      case 0x6ccd12:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ccd12: test al, al
        if (R.cL) { pc = 0x6ccd32; continue; } // 6ccd14: jl 0x6ccd32
        pc = 0x6ccd16; continue;
      case 0x6ccd16:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6ccd16: cmp al, 0xb
        if (!R.cLE) { pc = 0x6ccd32; continue; } // 6ccd18: jg 0x6ccd32
        pc = 0x6ccd1a; continue;
      case 0x6ccd1a:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ccd1a: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ccd1d: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6ccd20: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ccd23: add eax, ecx
        R.fpush(R.f32(((R.eax * 4 + 0xa15e44) | 0))); // 6ccd25: fld dword ptr [eax*4 + 0xa15e44]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 6ccd2c: fstp dword ptr [esp + 0x24]
        pc = 0x6ccd3a; continue; // 6ccd30: jmp 0x6ccd3a
      case 0x6ccd32:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x447a0000); // 6ccd32: mov dword ptr [esp + 0x24], 0x447a0000
        pc = 0x6ccd3a; continue;
      case 0x6ccd3a:
        R.push(0x2); // 6ccd3a: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ccd3c: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 6ccd41: mov edx, dword ptr [esp + 0x48]
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6ccd45: mov ecx, dword ptr [esp + 0x44]
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6ccd49: mov esi, dword ptr [esp + 0x28]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ccd4d: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6ccd50: mov bl, al
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6ccd52: mov eax, dword ptr [esp + 0x18]
        R.push(0x1); // 6ccd56: push 1
        R.push((R.edx >>> 0)); // 6ccd58: push edx
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ccd59: mov byte ptr [esp + 0x1c], bl
        R.push((R.eax >>> 0)); // 6ccd5d: push eax
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6ccd5e: mov edx, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 6ccd62: push ecx
        R.push((R.esi >>> 0)); // 6ccd63: push esi
        R.push((R.edi >>> 0)); // 6ccd64: push edi
        R.push((R.edx >>> 0)); // 6ccd65: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 6ccd66: mov ecx, ebp
        R.call(0x6cd330, { n: 7, thisEcx: true, calleeClean: true }); // 6ccd68: call 0x6cd330
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ccd6d: test al, al
        if (!R.zf) { pc = 0x6ccdc9; continue; } // 6ccd6f: jne 0x6ccdc9
        pc = 0x6ccd71; continue;
      case 0x6ccd71:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6ccd71: mov eax, dword ptr [esp + 0x44]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6ccd75: mov ecx, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6ccd79: mov edx, dword ptr [esp + 0x40]
        R.push(0x1); // 6ccd7d: push 1
        R.push((R.eax >>> 0)); // 6ccd7f: push eax
        R.push((R.ecx >>> 0)); // 6ccd80: push ecx
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6ccd81: test bl, bl
        R.push((R.edx >>> 0)); // 6ccd83: push edx
        R.push((R.esi >>> 0)); // 6ccd84: push esi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ccd85: sete al
        R.push((R.edi >>> 0)); // 6ccd88: push edi
        R.push((R.eax >>> 0)); // 6ccd89: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 6ccd8a: mov ecx, ebp
        R.call(0x6cd330, { n: 7, thisEcx: true, calleeClean: true }); // 6ccd8c: call 0x6cd330
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ccd91: test al, al
        if (!R.zf) { pc = 0x6ccdc9; continue; } // 6ccd93: jne 0x6ccdc9
        pc = 0x6ccd95; continue;
      case 0x6ccd95:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccd95: mov bl, byte ptr [esp + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccd99: mov cl, byte ptr [esp + 0x2c]
        pc = 0x6ccd9d; continue;
      case 0x6ccd9d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccd9d: mov dl, byte ptr [esp + 0x11]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccda1: mov al, byte ptr [esp + 0x3c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ccda5: add cl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccda7: mov dl, byte ptr [esp + 0x34]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ccdab: inc al
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ccdad: mov byte ptr [esp + 0x2c], cl
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6ccdb1: cmp al, dl
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ccdb3: mov byte ptr [esp + 0x3c], al
        if (R.cLE) { pc = 0x6ccc61; continue; } // 6ccdb7: jle 0x6ccc61
        pc = 0x6ccdbd; continue;
      case 0x6ccdbd:
        R.edi = (R.pop()) | 0; // 6ccdbd: pop edi
        R.esi = (R.pop()) | 0; // 6ccdbe: pop esi
        R.ebp = (R.pop()) | 0; // 6ccdbf: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ccdc0: xor al, al
        R.ebx = (R.pop()) | 0; // 6ccdc2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6ccdc3: add esp, 0x18
        return R.ret(7); // 6ccdc6: ret 0x1c
      case 0x6ccdc9:
        R.edi = (R.pop()) | 0; // 6ccdc9: pop edi
        R.esi = (R.pop()) | 0; // 6ccdca: pop esi
        R.ebp = (R.pop()) | 0; // 6ccdcb: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6ccdcc: mov al, 1
        R.ebx = (R.pop()) | 0; // 6ccdce: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6ccdcf: add esp, 0x18
        return R.ret(7); // 6ccdd2: ret 0x1c
      case 0x6ccdd5:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6ccdd5: test edi, edi
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6ccdd7: setge al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6ccdda: dec eax
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ccddb: mov byte ptr [esp + 0x3c], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccddf: mov cl, byte ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 6ccde3: and al, 0xfe
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6ccde5: inc eax
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6ccde6: cmp bl, cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ccde8: mov byte ptr [esp + 0x13], al
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ccdec: mov byte ptr [esp + 0x30], bl
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 6ccdf0: mov byte ptr [esp + 0x2c], 0
        if (!R.cLE) { pc = 0x6cd2ad; continue; } // 6ccdf5: jg 0x6cd2ad
        pc = 0x6ccdfb; continue;
      case 0x6ccdfb:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccdfb: mov dl, byte ptr [esp + 0x2c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccdff: mov cl, byte ptr [esp + 0x3c]
        pc = 0x6cce03; continue;
      case 0x6cce03:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cce03: test cl, cl
        if (R.cL) { pc = 0x6cd2ad; continue; } // 6cce05: jl 0x6cd2ad
        pc = 0x6cce0b; continue;
      case 0x6cce0b:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6cce0b: cmp cl, 8
        if (!R.cLE) { pc = 0x6cd2ad; continue; } // 6cce0e: jg 0x6cd2ad
        pc = 0x6cce14; continue;
      case 0x6cce14:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cce14: test bl, bl
        if (R.cL) { pc = 0x6cd2ad; continue; } // 6cce16: jl 0x6cd2ad
        pc = 0x6cce1c; continue;
      case 0x6cce1c:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 6cce1c: cmp bl, 0xb
        if (!R.cLE) { pc = 0x6cd2ad; continue; } // 6cce1f: jg 0x6cd2ad
        pc = 0x6cce25; continue;
      case 0x6cce25:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cce25: mov cl, byte ptr [esp + 0x11]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6cce29: cmp dl, cl
        if (R.cL) { pc = 0x6cce3f; continue; } // 6cce2b: jl 0x6cce3f
        pc = 0x6cce2d; continue;
      case 0x6cce2d:
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cce2d: sub dl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cce2f: mov cl, byte ptr [esp + 0x3c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cce33: add cl, al
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cce35: mov byte ptr [esp + 0x2c], dl
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cce39: mov byte ptr [esp + 0x3c], cl
        pc = 0x6cce43; continue; // 6cce3d: jmp 0x6cce43
      case 0x6cce3f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cce3f: mov cl, byte ptr [esp + 0x3c]
        pc = 0x6cce43; continue;
      case 0x6cce43:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esp + 0x34) | 0) >>> 0), 8); // 6cce43: cmp cl, byte ptr [esp + 0x34]
        if (!R.zf) { pc = 0x6cce65; continue; } // 6cce47: jne 0x6cce65
        pc = 0x6cce49; continue;
      case 0x6cce49:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x38) | 0) >>> 0), 8); // 6cce49: cmp bl, byte ptr [esp + 0x38]
        if (!R.zf) { pc = 0x6cce65; continue; } // 6cce4d: jne 0x6cce65
        pc = 0x6cce4f; continue;
      case 0x6cce4f:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 0x0, 8); // 6cce4f: cmp byte ptr [esp + 0x12], 0
        if (!R.zf) { pc = 0x6ccf51; continue; } // 6cce54: jne 0x6ccf51
        pc = 0x6cce5a; continue;
      case 0x6cce5a:
        R.sub(R.m.u8(((R.esp + 0x11) | 0) >>> 0), 0x0, 8); // 6cce5a: cmp byte ptr [esp + 0x11], 0
        if (!R.zf) { pc = 0x6ccf51; continue; } // 6cce5f: jne 0x6ccf51
        pc = 0x6cce65; continue;
      case 0x6cce65:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cce65: test cl, cl
        if (R.cL) { pc = 0x6cd2ad; continue; } // 6cce67: jl 0x6cd2ad
        pc = 0x6cce6d; continue;
      case 0x6cce6d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6cce6d: cmp cl, 8
        if (!R.cLE) { pc = 0x6cd2ad; continue; } // 6cce70: jg 0x6cd2ad
        pc = 0x6cce76; continue;
      case 0x6cce76:
        R.esi = (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cce76: movsx esi, byte ptr [esp + 0x3c]
        R.edi = (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cce7b: movsx edi, byte ptr [esp + 0x30]
        R.ecx = (((R.esi + R.esi * 2) | 0)) | 0; // 6cce80: lea ecx, [esi + esi*2]
        R.push(0x2); // 6cce83: push 2
        R.eax = (((R.edi + R.ecx * 4) | 0)) | 0; // 6cce85: lea eax, [edi + ecx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6cce88: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6cce8b: lea edx, [eax + eax*8]
        R.ebx = (((R.ebp + R.edx * 2 + 0x215e) | 0)) | 0; // 6cce8e: lea ebx, [ebp + edx*2 + 0x215e]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cce95: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6cce9a: mov ecx, dword ptr [esp + 0x20]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cce9e: mov byte ptr [esp + 0x18], al
        R.eax = ((R.esi >>> 0)) | 0; // 6ccea2: mov eax, esi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ccea4: add esp, 4
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ccea7: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6ccea9: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6cceaa: mov ecx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 6cceac: mov eax, edi
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cceae: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6cceb0: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6cceb2: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cceb6: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6cceb8: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cceb9: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ccebb: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ccebd: test cl, cl
        if (R.cL) { pc = 0x6ccee6; continue; } // 6ccebf: jl 0x6ccee6
        pc = 0x6ccec1; continue;
      case 0x6ccec1:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6ccec1: cmp cl, 8
        if (!R.cLE) { pc = 0x6ccee6; continue; } // 6ccec4: jg 0x6ccee6
        pc = 0x6ccec6; continue;
      case 0x6ccec6:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ccec6: test al, al
        if (R.cL) { pc = 0x6ccee6; continue; } // 6ccec8: jl 0x6ccee6
        pc = 0x6cceca; continue;
      case 0x6cceca:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6cceca: cmp al, 0xb
        if (!R.cLE) { pc = 0x6ccee6; continue; } // 6ccecc: jg 0x6ccee6
        pc = 0x6ccece; continue;
      case 0x6ccece:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ccece: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cced1: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6cced4: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cced7: add eax, ecx
        R.fpush(R.f32(((R.eax * 4 + 0xa15e44) | 0))); // 6cced9: fld dword ptr [eax*4 + 0xa15e44]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 6ccee0: fstp dword ptr [esp + 0x24]
        pc = 0x6cceee; continue; // 6ccee4: jmp 0x6cceee
      case 0x6ccee6:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x447a0000); // 6ccee6: mov dword ptr [esp + 0x24], 0x447a0000
        pc = 0x6cceee; continue;
      case 0x6cceee:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6cceee: mov edx, dword ptr [esp + 0x44]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6ccef2: mov edi, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6ccef6: mov eax, dword ptr [esp + 0x40]
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6ccefa: mov esi, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6ccefe: mov ecx, dword ptr [esp + 0x14]
        R.push(0x1); // 6ccf02: push 1
        R.push((R.edx >>> 0)); // 6ccf04: push edx
        R.push((R.edi >>> 0)); // 6ccf05: push edi
        R.push((R.eax >>> 0)); // 6ccf06: push eax
        R.push((R.esi >>> 0)); // 6ccf07: push esi
        R.push((R.ebx >>> 0)); // 6ccf08: push ebx
        R.push((R.ecx >>> 0)); // 6ccf09: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 6ccf0a: mov ecx, ebp
        R.call(0x6cd330, { n: 7, thisEcx: true, calleeClean: true }); // 6ccf0c: call 0x6cd330
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ccf11: test al, al
        if (!R.zf) { pc = 0x6ccdc9; continue; } // 6ccf13: jne 0x6ccdc9
        pc = 0x6ccf19; continue;
      case 0x6ccf19:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6ccf19: mov edx, dword ptr [esp + 0x44]
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6ccf1d: mov eax, dword ptr [esp + 0x40]
        R.push(0x1); // 6ccf21: push 1
        R.push((R.edx >>> 0)); // 6ccf23: push edx
        R.push((R.edi >>> 0)); // 6ccf24: push edi
        R.push((R.eax >>> 0)); // 6ccf25: push eax
        R.push((R.esi >>> 0)); // 6ccf26: push esi
        R.push((R.ebx >>> 0)); // 6ccf27: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccf28: mov bl, byte ptr [esp + 0x2c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6ccf2c: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ccf2e: sete cl
        R.push((R.ecx >>> 0)); // 6ccf31: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 6ccf32: mov ecx, ebp
        R.call(0x6cd330, { n: 7, thisEcx: true, calleeClean: true }); // 6ccf34: call 0x6cd330
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ccf39: test al, al
        if (!R.zf) { pc = 0x6ccdc9; continue; } // 6ccf3b: jne 0x6ccdc9
        pc = 0x6ccf41; continue;
      case 0x6ccf41:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccf41: mov al, byte ptr [esp + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccf45: mov dl, byte ptr [esp + 0x2c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccf49: mov bl, byte ptr [esp + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccf4d: mov cl, byte ptr [esp + 0x3c]
        pc = 0x6ccf51; continue;
      case 0x6ccf51:
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), R.m.u8(((R.esp + 0x12) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 6ccf51: add dl, byte ptr [esp + 0x12]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ccf55: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x38) | 0) >>> 0), 8); // 6ccf57: cmp bl, byte ptr [esp + 0x38]
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ccf5b: mov byte ptr [esp + 0x30], bl
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ccf5f: mov byte ptr [esp + 0x2c], dl
        if (R.cLE) { pc = 0x6cce03; continue; } // 6ccf63: jle 0x6cce03
        pc = 0x6ccf69; continue;
      case 0x6ccf69:
        R.edi = (R.pop()) | 0; // 6ccf69: pop edi
        R.esi = (R.pop()) | 0; // 6ccf6a: pop esi
        R.ebp = (R.pop()) | 0; // 6ccf6b: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ccf6c: xor al, al
        R.ebx = (R.pop()) | 0; // 6ccf6e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6ccf6f: add esp, 0x18
        return R.ret(7); // 6ccf72: ret 0x1c
      case 0x6ccf75:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccf75: mov dl, byte ptr [esp + 0x11]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccf79: mov al, byte ptr [esp + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6ccf7d: cmp al, dl
        if (R.cL) { pc = 0x6cd129; continue; } // 6ccf7f: jl 0x6cd129
        pc = 0x6ccf85; continue;
      case 0x6ccf85:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6ccf85: test esi, esi
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6ccf87: setge al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6ccf8a: dec eax
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ccf8b: mov byte ptr [esp + 0x30], bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccf8f: mov bl, byte ptr [esp + 0x34]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 6ccf93: and al, 0xfe
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6ccf95: inc eax
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6ccf96: mov dl, cl
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6ccf98: cmp cl, bl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ccf9a: mov byte ptr [esp + 0x13], al
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ccf9e: mov byte ptr [esp + 0x3c], dl
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 6ccfa2: mov byte ptr [esp + 0x2c], 0
        if (R.cL) { pc = 0x6cd2ad; continue; } // 6ccfa7: jl 0x6cd2ad
        pc = 0x6ccfad; continue;
      case 0x6ccfad:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccfad: mov bl, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccfb1: mov cl, byte ptr [esp + 0x30]
        pc = 0x6ccfbb; continue; // 6ccfb5: jmp 0x6ccfbb
      case 0x6ccfb7:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccfb7: mov bl, byte ptr [esp + 0x12]
        pc = 0x6ccfbb; continue;
      case 0x6ccfbb:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ccfbb: test dl, dl
        if (R.cL) { pc = 0x6cd2ad; continue; } // 6ccfbd: jl 0x6cd2ad
        pc = 0x6ccfc3; continue;
      case 0x6ccfc3:
        R.sub(((R.edx >>> 0) & 0xff), 0x8, 8); // 6ccfc3: cmp dl, 8
        if (!R.cLE) { pc = 0x6cd2ad; continue; } // 6ccfc6: jg 0x6cd2ad
        pc = 0x6ccfcc; continue;
      case 0x6ccfcc:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ccfcc: test cl, cl
        if (R.cL) { pc = 0x6cd2ad; continue; } // 6ccfce: jl 0x6cd2ad
        pc = 0x6ccfd4; continue;
      case 0x6ccfd4:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 6ccfd4: cmp cl, 0xb
        if (!R.cLE) { pc = 0x6cd2ad; continue; } // 6ccfd7: jg 0x6cd2ad
        pc = 0x6ccfdd; continue;
      case 0x6ccfdd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccfdd: mov cl, byte ptr [esp + 0x2c]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6ccfe1: cmp cl, bl
        if (R.cL) { pc = 0x6ccff7; continue; } // 6ccfe3: jl 0x6ccff7
        pc = 0x6ccfe5; continue;
      case 0x6ccfe5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ccfe5: sub cl, bl
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ccfe7: mov byte ptr [esp + 0x2c], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccfeb: mov cl, byte ptr [esp + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ccfef: add cl, al
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ccff1: mov byte ptr [esp + 0x30], cl
        pc = 0x6ccffb; continue; // 6ccff5: jmp 0x6ccffb
      case 0x6ccff7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ccff7: mov cl, byte ptr [esp + 0x30]
        pc = 0x6ccffb; continue;
      case 0x6ccffb:
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.esp + 0x34) | 0) >>> 0), 8); // 6ccffb: cmp dl, byte ptr [esp + 0x34]
        if (!R.zf) { pc = 0x6cd01b; continue; } // 6ccfff: jne 0x6cd01b
        pc = 0x6cd001; continue;
      case 0x6cd001:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esp + 0x38) | 0) >>> 0), 8); // 6cd001: cmp cl, byte ptr [esp + 0x38]
        if (!R.zf) { pc = 0x6cd01b; continue; } // 6cd005: jne 0x6cd01b
        pc = 0x6cd007; continue;
      case 0x6cd007:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cd007: test bl, bl
        if (!R.zf) { pc = 0x6cd103; continue; } // 6cd009: jne 0x6cd103
        pc = 0x6cd00f; continue;
      case 0x6cd00f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd00f: mov bl, byte ptr [esp + 0x11]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cd013: test bl, bl
        if (!R.zf) { pc = 0x6cd103; continue; } // 6cd015: jne 0x6cd103
        pc = 0x6cd01b; continue;
      case 0x6cd01b:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cd01b: test cl, cl
        if (R.cL) { pc = 0x6cd2ad; continue; } // 6cd01d: jl 0x6cd2ad
        pc = 0x6cd023; continue;
      case 0x6cd023:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 6cd023: cmp cl, 0xb
        if (!R.cLE) { pc = 0x6cd2ad; continue; } // 6cd026: jg 0x6cd2ad
        pc = 0x6cd02c; continue;
      case 0x6cd02c:
        R.esi = (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cd02c: movsx esi, byte ptr [esp + 0x3c]
        R.edi = (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cd031: movsx edi, byte ptr [esp + 0x30]
        R.eax = (((R.esi + R.esi * 2) | 0)) | 0; // 6cd036: lea eax, [esi + esi*2]
        R.push(0x2); // 6cd039: push 2
        R.eax = (((R.edi + R.eax * 4) | 0)) | 0; // 6cd03b: lea eax, [edi + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6cd03e: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6cd041: lea ecx, [eax + eax*8]
        R.ebx = (((R.ebp + R.ecx * 2 + 0x215e) | 0)) | 0; // 6cd044: lea ebx, [ebp + ecx*2 + 0x215e]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cd04b: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6cd050: mov ecx, dword ptr [esp + 0x20]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cd054: mov byte ptr [esp + 0x18], al
        R.eax = ((R.esi >>> 0)) | 0; // 6cd058: mov eax, esi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cd05a: add esp, 4
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cd05d: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6cd05f: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6cd060: mov ecx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 6cd062: mov eax, edi
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cd064: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6cd066: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6cd068: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cd06c: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6cd06e: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cd06f: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cd071: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cd073: test cl, cl
        if (R.cL) { pc = 0x6cd09c; continue; } // 6cd075: jl 0x6cd09c
        pc = 0x6cd077; continue;
      case 0x6cd077:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6cd077: cmp cl, 8
        if (!R.cLE) { pc = 0x6cd09c; continue; } // 6cd07a: jg 0x6cd09c
        pc = 0x6cd07c; continue;
      case 0x6cd07c:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd07c: test al, al
        if (R.cL) { pc = 0x6cd09c; continue; } // 6cd07e: jl 0x6cd09c
        pc = 0x6cd080; continue;
      case 0x6cd080:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6cd080: cmp al, 0xb
        if (!R.cLE) { pc = 0x6cd09c; continue; } // 6cd082: jg 0x6cd09c
        pc = 0x6cd084; continue;
      case 0x6cd084:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cd084: movsx eax, al
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6cd087: lea edx, [eax + eax*8]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cd08a: movsx eax, cl
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6cd08d: add edx, eax
        R.fpush(R.f32(((R.edx * 4 + 0xa15e44) | 0))); // 6cd08f: fld dword ptr [edx*4 + 0xa15e44]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 6cd096: fstp dword ptr [esp + 0x24]
        pc = 0x6cd0a4; continue; // 6cd09a: jmp 0x6cd0a4
      case 0x6cd09c:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x447a0000); // 6cd09c: mov dword ptr [esp + 0x24], 0x447a0000
        pc = 0x6cd0a4; continue;
      case 0x6cd0a4:
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6cd0a4: mov ecx, dword ptr [esp + 0x44]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6cd0a8: mov edi, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6cd0ac: mov edx, dword ptr [esp + 0x40]
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6cd0b0: mov esi, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6cd0b4: mov eax, dword ptr [esp + 0x14]
        R.push(0x1); // 6cd0b8: push 1
        R.push((R.ecx >>> 0)); // 6cd0ba: push ecx
        R.push((R.edi >>> 0)); // 6cd0bb: push edi
        R.push((R.edx >>> 0)); // 6cd0bc: push edx
        R.push((R.esi >>> 0)); // 6cd0bd: push esi
        R.push((R.ebx >>> 0)); // 6cd0be: push ebx
        R.push((R.eax >>> 0)); // 6cd0bf: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 6cd0c0: mov ecx, ebp
        R.call(0x6cd330, { n: 7, thisEcx: true, calleeClean: true }); // 6cd0c2: call 0x6cd330
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd0c7: test al, al
        if (!R.zf) { pc = 0x6ccdc9; continue; } // 6cd0c9: jne 0x6ccdc9
        pc = 0x6cd0cf; continue;
      case 0x6cd0cf:
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6cd0cf: mov ecx, dword ptr [esp + 0x44]
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6cd0d3: mov edx, dword ptr [esp + 0x40]
        R.push(0x1); // 6cd0d7: push 1
        R.push((R.ecx >>> 0)); // 6cd0d9: push ecx
        R.push((R.edi >>> 0)); // 6cd0da: push edi
        R.push((R.edx >>> 0)); // 6cd0db: push edx
        R.push((R.esi >>> 0)); // 6cd0dc: push esi
        R.push((R.ebx >>> 0)); // 6cd0dd: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd0de: mov bl, byte ptr [esp + 0x2c]
        R.ecx = ((R.ebp >>> 0)) | 0; // 6cd0e2: mov ecx, ebp
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cd0e4: test bl, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cd0e6: sete al
        R.push((R.eax >>> 0)); // 6cd0e9: push eax
        R.call(0x6cd330, { n: 7, thisEcx: true, calleeClean: true }); // 6cd0ea: call 0x6cd330
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd0ef: test al, al
        if (!R.zf) { pc = 0x6ccdc9; continue; } // 6cd0f1: jne 0x6ccdc9
        pc = 0x6cd0f7; continue;
      case 0x6cd0f7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd0f7: mov cl, byte ptr [esp + 0x30]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd0fb: mov dl, byte ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd0ff: mov al, byte ptr [esp + 0x13]
        pc = 0x6cd103; continue;
      case 0x6cd103:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd103: mov bl, byte ptr [esp + 0x11]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6cd107: dec dl
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, R.add(R.m.u8(((R.esp + 0x2c) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8)); // 6cd109: add byte ptr [esp + 0x2c], bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd10d: mov bl, byte ptr [esp + 0x34]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6cd111: cmp dl, bl
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cd113: mov byte ptr [esp + 0x3c], dl
        if (!R.cL) { pc = 0x6ccfb7; continue; } // 6cd117: jge 0x6ccfb7
        pc = 0x6cd11d; continue;
      case 0x6cd11d:
        R.edi = (R.pop()) | 0; // 6cd11d: pop edi
        R.esi = (R.pop()) | 0; // 6cd11e: pop esi
        R.ebp = (R.pop()) | 0; // 6cd11f: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cd120: xor al, al
        R.ebx = (R.pop()) | 0; // 6cd122: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6cd123: add esp, 0x18
        return R.ret(7); // 6cd126: ret 0x1c
      case 0x6cd129:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6cd129: test edi, edi
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6cd12b: setge al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6cd12e: dec eax
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cd12f: mov byte ptr [esp + 0x3c], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 6cd133: and al, 0xfe
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cd135: mov byte ptr [esp + 0x30], bl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6cd139: inc eax
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 6cd13a: mov byte ptr [esp + 0x2c], 0
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cd13f: mov byte ptr [esp + 0x13], al
        pc = 0x6cd143; continue;
      case 0x6cd143:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd143: mov dl, byte ptr [esp + 0x11]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cd147: test cl, cl
        if (R.cL) { pc = 0x6cd2ad; continue; } // 6cd149: jl 0x6cd2ad
        pc = 0x6cd14f; continue;
      case 0x6cd14f:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6cd14f: cmp cl, 8
        if (!R.cLE) { pc = 0x6cd2ad; continue; } // 6cd152: jg 0x6cd2ad
        pc = 0x6cd158; continue;
      case 0x6cd158:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cd158: test bl, bl
        if (R.cL) { pc = 0x6cd2ad; continue; } // 6cd15a: jl 0x6cd2ad
        pc = 0x6cd160; continue;
      case 0x6cd160:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 6cd160: cmp bl, 0xb
        if (!R.cLE) { pc = 0x6cd2ad; continue; } // 6cd163: jg 0x6cd2ad
        pc = 0x6cd169; continue;
      case 0x6cd169:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd169: mov cl, byte ptr [esp + 0x2c]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6cd16d: cmp cl, dl
        if (R.cL) { pc = 0x6cd183; continue; } // 6cd16f: jl 0x6cd183
        pc = 0x6cd171; continue;
      case 0x6cd171:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cd171: sub cl, dl
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cd173: mov byte ptr [esp + 0x2c], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd177: mov cl, byte ptr [esp + 0x3c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cd17b: add cl, al
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cd17d: mov byte ptr [esp + 0x3c], cl
        pc = 0x6cd187; continue; // 6cd181: jmp 0x6cd187
      case 0x6cd183:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd183: mov cl, byte ptr [esp + 0x3c]
        pc = 0x6cd187; continue;
      case 0x6cd187:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esp + 0x34) | 0) >>> 0), 8); // 6cd187: cmp cl, byte ptr [esp + 0x34]
        if (!R.zf) { pc = 0x6cd1ab; continue; } // 6cd18b: jne 0x6cd1ab
        pc = 0x6cd18d; continue;
      case 0x6cd18d:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x38) | 0) >>> 0), 8); // 6cd18d: cmp bl, byte ptr [esp + 0x38]
        if (!R.zf) { pc = 0x6cd1ab; continue; } // 6cd191: jne 0x6cd1ab
        pc = 0x6cd193; continue;
      case 0x6cd193:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd193: mov dl, byte ptr [esp + 0x12]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cd197: test dl, dl
        if (!R.zf) { pc = 0x6cd293; continue; } // 6cd199: jne 0x6cd293
        pc = 0x6cd19f; continue;
      case 0x6cd19f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd19f: mov dl, byte ptr [esp + 0x11]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cd1a3: test dl, dl
        if (!R.zf) { pc = 0x6cd293; continue; } // 6cd1a5: jne 0x6cd293
        pc = 0x6cd1ab; continue;
      case 0x6cd1ab:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cd1ab: test cl, cl
        if (R.cL) { pc = 0x6cd2ad; continue; } // 6cd1ad: jl 0x6cd2ad
        pc = 0x6cd1b3; continue;
      case 0x6cd1b3:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6cd1b3: cmp cl, 8
        if (!R.cLE) { pc = 0x6cd2ad; continue; } // 6cd1b6: jg 0x6cd2ad
        pc = 0x6cd1bc; continue;
      case 0x6cd1bc:
        R.esi = (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cd1bc: movsx esi, byte ptr [esp + 0x3c]
        R.edi = (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cd1c1: movsx edi, byte ptr [esp + 0x30]
        R.ecx = (((R.esi + R.esi * 2) | 0)) | 0; // 6cd1c6: lea ecx, [esi + esi*2]
        R.push(0x2); // 6cd1c9: push 2
        R.eax = (((R.edi + R.ecx * 4) | 0)) | 0; // 6cd1cb: lea eax, [edi + ecx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6cd1ce: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6cd1d1: lea edx, [eax + eax*8]
        R.ebx = (((R.ebp + R.edx * 2 + 0x215e) | 0)) | 0; // 6cd1d4: lea ebx, [ebp + edx*2 + 0x215e]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cd1db: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6cd1e0: mov ecx, dword ptr [esp + 0x20]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cd1e4: mov byte ptr [esp + 0x18], al
        R.eax = ((R.esi >>> 0)) | 0; // 6cd1e8: mov eax, esi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cd1ea: add esp, 4
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cd1ed: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6cd1ef: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6cd1f0: mov ecx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 6cd1f2: mov eax, edi
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cd1f4: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6cd1f6: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6cd1f8: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cd1fc: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6cd1fe: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cd1ff: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cd201: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cd203: test cl, cl
        if (R.cL) { pc = 0x6cd22c; continue; } // 6cd205: jl 0x6cd22c
        pc = 0x6cd207; continue;
      case 0x6cd207:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6cd207: cmp cl, 8
        if (!R.cLE) { pc = 0x6cd22c; continue; } // 6cd20a: jg 0x6cd22c
        pc = 0x6cd20c; continue;
      case 0x6cd20c:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd20c: test al, al
        if (R.cL) { pc = 0x6cd22c; continue; } // 6cd20e: jl 0x6cd22c
        pc = 0x6cd210; continue;
      case 0x6cd210:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6cd210: cmp al, 0xb
        if (!R.cLE) { pc = 0x6cd22c; continue; } // 6cd212: jg 0x6cd22c
        pc = 0x6cd214; continue;
      case 0x6cd214:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cd214: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cd217: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6cd21a: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cd21d: add eax, ecx
        R.fpush(R.f32(((R.eax * 4 + 0xa15e44) | 0))); // 6cd21f: fld dword ptr [eax*4 + 0xa15e44]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 6cd226: fstp dword ptr [esp + 0x24]
        pc = 0x6cd234; continue; // 6cd22a: jmp 0x6cd234
      case 0x6cd22c:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x447a0000); // 6cd22c: mov dword ptr [esp + 0x24], 0x447a0000
        pc = 0x6cd234; continue;
      case 0x6cd234:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6cd234: mov edx, dword ptr [esp + 0x44]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6cd238: mov edi, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6cd23c: mov eax, dword ptr [esp + 0x40]
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6cd240: mov esi, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6cd244: mov ecx, dword ptr [esp + 0x14]
        R.push(0x1); // 6cd248: push 1
        R.push((R.edx >>> 0)); // 6cd24a: push edx
        R.push((R.edi >>> 0)); // 6cd24b: push edi
        R.push((R.eax >>> 0)); // 6cd24c: push eax
        R.push((R.esi >>> 0)); // 6cd24d: push esi
        R.push((R.ebx >>> 0)); // 6cd24e: push ebx
        R.push((R.ecx >>> 0)); // 6cd24f: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 6cd250: mov ecx, ebp
        R.call(0x6cd330, { n: 7, thisEcx: true, calleeClean: true }); // 6cd252: call 0x6cd330
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd257: test al, al
        if (!R.zf) { pc = 0x6ccdc9; continue; } // 6cd259: jne 0x6ccdc9
        pc = 0x6cd25f; continue;
      case 0x6cd25f:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6cd25f: mov edx, dword ptr [esp + 0x44]
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6cd263: mov eax, dword ptr [esp + 0x40]
        R.push(0x1); // 6cd267: push 1
        R.push((R.edx >>> 0)); // 6cd269: push edx
        R.push((R.edi >>> 0)); // 6cd26a: push edi
        R.push((R.eax >>> 0)); // 6cd26b: push eax
        R.push((R.esi >>> 0)); // 6cd26c: push esi
        R.push((R.ebx >>> 0)); // 6cd26d: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd26e: mov bl, byte ptr [esp + 0x2c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cd272: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cd274: sete cl
        R.push((R.ecx >>> 0)); // 6cd277: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 6cd278: mov ecx, ebp
        R.call(0x6cd330, { n: 7, thisEcx: true, calleeClean: true }); // 6cd27a: call 0x6cd330
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd27f: test al, al
        if (!R.zf) { pc = 0x6ccdc9; continue; } // 6cd281: jne 0x6ccdc9
        pc = 0x6cd287; continue;
      case 0x6cd287:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd287: mov cl, byte ptr [esp + 0x3c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd28b: mov bl, byte ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd28f: mov al, byte ptr [esp + 0x13]
        pc = 0x6cd293; continue;
      case 0x6cd293:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd293: mov dl, byte ptr [esp + 0x12]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6cd297: dec bl
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, R.add(R.m.u8(((R.esp + 0x2c) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8)); // 6cd299: add byte ptr [esp + 0x2c], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd29d: mov dl, byte ptr [esp + 0x38]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6cd2a1: cmp bl, dl
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cd2a3: mov byte ptr [esp + 0x30], bl
        if (!R.cL) { pc = 0x6cd143; continue; } // 6cd2a7: jge 0x6cd143
        pc = 0x6cd2ad; continue;
      case 0x6cd2ad:
        R.edi = (R.pop()) | 0; // 6cd2ad: pop edi
        R.esi = (R.pop()) | 0; // 6cd2ae: pop esi
        R.ebp = (R.pop()) | 0; // 6cd2af: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cd2b0: xor al, al
        R.ebx = (R.pop()) | 0; // 6cd2b2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6cd2b3: add esp, 0x18
        return R.ret(7); // 6cd2b6: ret 0x1c
      default: throw new Error(`f_6ccb60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
