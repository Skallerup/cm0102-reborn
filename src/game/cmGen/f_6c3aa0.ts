// 0x6c3aa0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c3aa0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c3aa0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c3aa0:
        R.push((R.ebx >>> 0)); // 6c3aa0: push ebx
        R.push((R.esi >>> 0)); // 6c3aa1: push esi
        R.push((R.edi >>> 0)); // 6c3aa2: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6c3aa3: mov edi, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 6c3aa5: mov bl, 6
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6a87) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3aa7: mov al, byte ptr [edi + 0x6a87]
        R.esi = (((R.edi + 0x6a6e) | 0)) | 0; // 6c3aad: lea esi, [edi + 0x6a6e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3ab3: test al, al
        if (R.cL) { pc = 0x6c3ad0; continue; } // 6c3ab5: jl 0x6c3ad0
        pc = 0x6c3ab7; continue;
      case 0x6c3ab7:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3ab7: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3ab9: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3abe: cmp ax, 1
        if (R.zf) { pc = 0x6c3ad0; continue; } // 6c3ac2: je 0x6c3ad0
        pc = 0x6c3ac4; continue;
      case 0x6c3ac4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3ac4: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3aca: cmp al, bl
        if (R.cLE) { pc = 0x6c3ad0; continue; } // 6c3acc: jle 0x6c3ad0
        pc = 0x6c3ace; continue;
      case 0x6c3ace:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3ace: mov bl, al
        pc = 0x6c3ad0; continue;
      case 0x6c3ad0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3ad0: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3ad6: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3adc: test al, al
        if (R.cL) { pc = 0x6c3af9; continue; } // 6c3ade: jl 0x6c3af9
        pc = 0x6c3ae0; continue;
      case 0x6c3ae0:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3ae0: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3ae2: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3ae7: cmp ax, 1
        if (R.zf) { pc = 0x6c3af9; continue; } // 6c3aeb: je 0x6c3af9
        pc = 0x6c3aed; continue;
      case 0x6c3aed:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3aed: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3af3: cmp al, bl
        if (R.cLE) { pc = 0x6c3af9; continue; } // 6c3af5: jle 0x6c3af9
        pc = 0x6c3af7; continue;
      case 0x6c3af7:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3af7: mov bl, al
        pc = 0x6c3af9; continue;
      case 0x6c3af9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3af9: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3aff: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3b05: test al, al
        if (R.cL) { pc = 0x6c3b22; continue; } // 6c3b07: jl 0x6c3b22
        pc = 0x6c3b09; continue;
      case 0x6c3b09:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3b09: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3b0b: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3b10: cmp ax, 1
        if (R.zf) { pc = 0x6c3b22; continue; } // 6c3b14: je 0x6c3b22
        pc = 0x6c3b16; continue;
      case 0x6c3b16:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3b16: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3b1c: cmp al, bl
        if (R.cLE) { pc = 0x6c3b22; continue; } // 6c3b1e: jle 0x6c3b22
        pc = 0x6c3b20; continue;
      case 0x6c3b20:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3b20: mov bl, al
        pc = 0x6c3b22; continue;
      case 0x6c3b22:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3b22: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3b28: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3b2e: test al, al
        if (R.cL) { pc = 0x6c3b4b; continue; } // 6c3b30: jl 0x6c3b4b
        pc = 0x6c3b32; continue;
      case 0x6c3b32:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3b32: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3b34: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3b39: cmp ax, 1
        if (R.zf) { pc = 0x6c3b4b; continue; } // 6c3b3d: je 0x6c3b4b
        pc = 0x6c3b3f; continue;
      case 0x6c3b3f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3b3f: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3b45: cmp al, bl
        if (R.cLE) { pc = 0x6c3b4b; continue; } // 6c3b47: jle 0x6c3b4b
        pc = 0x6c3b49; continue;
      case 0x6c3b49:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3b49: mov bl, al
        pc = 0x6c3b4b; continue;
      case 0x6c3b4b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3b4b: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3b51: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3b57: test al, al
        if (R.cL) { pc = 0x6c3b74; continue; } // 6c3b59: jl 0x6c3b74
        pc = 0x6c3b5b; continue;
      case 0x6c3b5b:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3b5b: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3b5d: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3b62: cmp ax, 1
        if (R.zf) { pc = 0x6c3b74; continue; } // 6c3b66: je 0x6c3b74
        pc = 0x6c3b68; continue;
      case 0x6c3b68:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3b68: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3b6e: cmp al, bl
        if (R.cLE) { pc = 0x6c3b74; continue; } // 6c3b70: jle 0x6c3b74
        pc = 0x6c3b72; continue;
      case 0x6c3b72:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3b72: mov bl, al
        pc = 0x6c3b74; continue;
      case 0x6c3b74:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3b74: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3b7a: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3b80: test al, al
        if (R.cL) { pc = 0x6c3b9d; continue; } // 6c3b82: jl 0x6c3b9d
        pc = 0x6c3b84; continue;
      case 0x6c3b84:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3b84: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3b86: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3b8b: cmp ax, 1
        if (R.zf) { pc = 0x6c3b9d; continue; } // 6c3b8f: je 0x6c3b9d
        pc = 0x6c3b91; continue;
      case 0x6c3b91:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3b91: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3b97: cmp al, bl
        if (R.cLE) { pc = 0x6c3b9d; continue; } // 6c3b99: jle 0x6c3b9d
        pc = 0x6c3b9b; continue;
      case 0x6c3b9b:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3b9b: mov bl, al
        pc = 0x6c3b9d; continue;
      case 0x6c3b9d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3b9d: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3ba3: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3ba9: test al, al
        if (R.cL) { pc = 0x6c3bc6; continue; } // 6c3bab: jl 0x6c3bc6
        pc = 0x6c3bad; continue;
      case 0x6c3bad:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3bad: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3baf: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3bb4: cmp ax, 1
        if (R.zf) { pc = 0x6c3bc6; continue; } // 6c3bb8: je 0x6c3bc6
        pc = 0x6c3bba; continue;
      case 0x6c3bba:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3bba: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3bc0: cmp al, bl
        if (R.cLE) { pc = 0x6c3bc6; continue; } // 6c3bc2: jle 0x6c3bc6
        pc = 0x6c3bc4; continue;
      case 0x6c3bc4:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3bc4: mov bl, al
        pc = 0x6c3bc6; continue;
      case 0x6c3bc6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3bc6: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3bcc: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3bd2: test al, al
        if (R.cL) { pc = 0x6c3bef; continue; } // 6c3bd4: jl 0x6c3bef
        pc = 0x6c3bd6; continue;
      case 0x6c3bd6:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3bd6: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3bd8: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3bdd: cmp ax, 1
        if (R.zf) { pc = 0x6c3bef; continue; } // 6c3be1: je 0x6c3bef
        pc = 0x6c3be3; continue;
      case 0x6c3be3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3be3: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3be9: cmp al, bl
        if (R.cLE) { pc = 0x6c3bef; continue; } // 6c3beb: jle 0x6c3bef
        pc = 0x6c3bed; continue;
      case 0x6c3bed:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3bed: mov bl, al
        pc = 0x6c3bef; continue;
      case 0x6c3bef:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3bef: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3bf5: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3bfb: test al, al
        if (R.cL) { pc = 0x6c3c18; continue; } // 6c3bfd: jl 0x6c3c18
        pc = 0x6c3bff; continue;
      case 0x6c3bff:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3bff: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3c01: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3c06: cmp ax, 1
        if (R.zf) { pc = 0x6c3c18; continue; } // 6c3c0a: je 0x6c3c18
        pc = 0x6c3c0c; continue;
      case 0x6c3c0c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3c0c: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3c12: cmp al, bl
        if (R.cLE) { pc = 0x6c3c18; continue; } // 6c3c14: jle 0x6c3c18
        pc = 0x6c3c16; continue;
      case 0x6c3c16:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3c16: mov bl, al
        pc = 0x6c3c18; continue;
      case 0x6c3c18:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3c18: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3c1e: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3c24: test al, al
        if (R.cL) { pc = 0x6c3c41; continue; } // 6c3c26: jl 0x6c3c41
        pc = 0x6c3c28; continue;
      case 0x6c3c28:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3c28: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3c2a: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3c2f: cmp ax, 1
        if (R.zf) { pc = 0x6c3c41; continue; } // 6c3c33: je 0x6c3c41
        pc = 0x6c3c35; continue;
      case 0x6c3c35:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3c35: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3c3b: cmp al, bl
        if (R.cLE) { pc = 0x6c3c41; continue; } // 6c3c3d: jle 0x6c3c41
        pc = 0x6c3c3f; continue;
      case 0x6c3c3f:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3c3f: mov bl, al
        pc = 0x6c3c41; continue;
      case 0x6c3c41:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3c41: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3c47: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3c4d: test al, al
        if (R.cL) { pc = 0x6c3c6a; continue; } // 6c3c4f: jl 0x6c3c6a
        pc = 0x6c3c51; continue;
      case 0x6c3c51:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3c51: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3c53: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3c58: cmp ax, 1
        if (R.zf) { pc = 0x6c3c6a; continue; } // 6c3c5c: je 0x6c3c6a
        pc = 0x6c3c5e; continue;
      case 0x6c3c5e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3c5e: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3c64: cmp al, bl
        if (R.cLE) { pc = 0x6c3c6a; continue; } // 6c3c66: jle 0x6c3c6a
        pc = 0x6c3c68; continue;
      case 0x6c3c68:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3c68: mov bl, al
        pc = 0x6c3c6a; continue;
      case 0x6c3c6a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3c6a: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3c70: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3c76: test al, al
        if (R.cL) { pc = 0x6c3c93; continue; } // 6c3c78: jl 0x6c3c93
        pc = 0x6c3c7a; continue;
      case 0x6c3c7a:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3c7a: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3c7c: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3c81: cmp ax, 1
        if (R.zf) { pc = 0x6c3c93; continue; } // 6c3c85: je 0x6c3c93
        pc = 0x6c3c87; continue;
      case 0x6c3c87:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3c87: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3c8d: cmp al, bl
        if (R.cLE) { pc = 0x6c3c93; continue; } // 6c3c8f: jle 0x6c3c93
        pc = 0x6c3c91; continue;
      case 0x6c3c91:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3c91: mov bl, al
        pc = 0x6c3c93; continue;
      case 0x6c3c93:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3c93: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3c99: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3c9f: test al, al
        if (R.cL) { pc = 0x6c3cbc; continue; } // 6c3ca1: jl 0x6c3cbc
        pc = 0x6c3ca3; continue;
      case 0x6c3ca3:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3ca3: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3ca5: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3caa: cmp ax, 1
        if (R.zf) { pc = 0x6c3cbc; continue; } // 6c3cae: je 0x6c3cbc
        pc = 0x6c3cb0; continue;
      case 0x6c3cb0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3cb0: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3cb6: cmp al, bl
        if (R.cLE) { pc = 0x6c3cbc; continue; } // 6c3cb8: jle 0x6c3cbc
        pc = 0x6c3cba; continue;
      case 0x6c3cba:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3cba: mov bl, al
        pc = 0x6c3cbc; continue;
      case 0x6c3cbc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3cbc: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3cc2: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3cc8: test al, al
        if (R.cL) { pc = 0x6c3ce5; continue; } // 6c3cca: jl 0x6c3ce5
        pc = 0x6c3ccc; continue;
      case 0x6c3ccc:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3ccc: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3cce: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3cd3: cmp ax, 1
        if (R.zf) { pc = 0x6c3ce5; continue; } // 6c3cd7: je 0x6c3ce5
        pc = 0x6c3cd9; continue;
      case 0x6c3cd9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3cd9: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3cdf: cmp al, bl
        if (R.cLE) { pc = 0x6c3ce5; continue; } // 6c3ce1: jle 0x6c3ce5
        pc = 0x6c3ce3; continue;
      case 0x6c3ce3:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3ce3: mov bl, al
        pc = 0x6c3ce5; continue;
      case 0x6c3ce5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3ce5: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3ceb: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3cf1: test al, al
        if (R.cL) { pc = 0x6c3d0e; continue; } // 6c3cf3: jl 0x6c3d0e
        pc = 0x6c3cf5; continue;
      case 0x6c3cf5:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3cf5: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3cf7: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3cfc: cmp ax, 1
        if (R.zf) { pc = 0x6c3d0e; continue; } // 6c3d00: je 0x6c3d0e
        pc = 0x6c3d02; continue;
      case 0x6c3d02:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3d02: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3d08: cmp al, bl
        if (R.cLE) { pc = 0x6c3d0e; continue; } // 6c3d0a: jle 0x6c3d0e
        pc = 0x6c3d0c; continue;
      case 0x6c3d0c:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3d0c: mov bl, al
        pc = 0x6c3d0e; continue;
      case 0x6c3d0e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3d0e: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3d14: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3d1a: test al, al
        if (R.cL) { pc = 0x6c3d37; continue; } // 6c3d1c: jl 0x6c3d37
        pc = 0x6c3d1e; continue;
      case 0x6c3d1e:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3d1e: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3d20: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3d25: cmp ax, 1
        if (R.zf) { pc = 0x6c3d37; continue; } // 6c3d29: je 0x6c3d37
        pc = 0x6c3d2b; continue;
      case 0x6c3d2b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3d2b: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3d31: cmp al, bl
        if (R.cLE) { pc = 0x6c3d37; continue; } // 6c3d33: jle 0x6c3d37
        pc = 0x6c3d35; continue;
      case 0x6c3d35:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3d35: mov bl, al
        pc = 0x6c3d37; continue;
      case 0x6c3d37:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3d37: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3d3d: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3d43: test al, al
        if (R.cL) { pc = 0x6c3d60; continue; } // 6c3d45: jl 0x6c3d60
        pc = 0x6c3d47; continue;
      case 0x6c3d47:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3d47: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3d49: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3d4e: cmp ax, 1
        if (R.zf) { pc = 0x6c3d60; continue; } // 6c3d52: je 0x6c3d60
        pc = 0x6c3d54; continue;
      case 0x6c3d54:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3d54: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3d5a: cmp al, bl
        if (R.cLE) { pc = 0x6c3d60; continue; } // 6c3d5c: jle 0x6c3d60
        pc = 0x6c3d5e; continue;
      case 0x6c3d5e:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3d5e: mov bl, al
        pc = 0x6c3d60; continue;
      case 0x6c3d60:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3d60: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3d66: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3d6c: test al, al
        if (R.cL) { pc = 0x6c3d89; continue; } // 6c3d6e: jl 0x6c3d89
        pc = 0x6c3d70; continue;
      case 0x6c3d70:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3d70: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3d72: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3d77: cmp ax, 1
        if (R.zf) { pc = 0x6c3d89; continue; } // 6c3d7b: je 0x6c3d89
        pc = 0x6c3d7d; continue;
      case 0x6c3d7d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3d7d: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3d83: cmp al, bl
        if (R.cLE) { pc = 0x6c3d89; continue; } // 6c3d85: jle 0x6c3d89
        pc = 0x6c3d87; continue;
      case 0x6c3d87:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3d87: mov bl, al
        pc = 0x6c3d89; continue;
      case 0x6c3d89:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3d89: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3d8f: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3d95: test al, al
        if (R.cL) { pc = 0x6c3db2; continue; } // 6c3d97: jl 0x6c3db2
        pc = 0x6c3d99; continue;
      case 0x6c3d99:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3d99: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3d9b: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3da0: cmp ax, 1
        if (R.zf) { pc = 0x6c3db2; continue; } // 6c3da4: je 0x6c3db2
        pc = 0x6c3da6; continue;
      case 0x6c3da6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3da6: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3dac: cmp al, bl
        if (R.cLE) { pc = 0x6c3db2; continue; } // 6c3dae: jle 0x6c3db2
        pc = 0x6c3db0; continue;
      case 0x6c3db0:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3db0: mov bl, al
        pc = 0x6c3db2; continue;
      case 0x6c3db2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3db2: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3db8: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3dbe: test al, al
        if (R.cL) { pc = 0x6c3ddb; continue; } // 6c3dc0: jl 0x6c3ddb
        pc = 0x6c3dc2; continue;
      case 0x6c3dc2:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3dc2: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3dc4: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3dc9: cmp ax, 1
        if (R.zf) { pc = 0x6c3ddb; continue; } // 6c3dcd: je 0x6c3ddb
        pc = 0x6c3dcf; continue;
      case 0x6c3dcf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3dcf: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3dd5: cmp al, bl
        if (R.cLE) { pc = 0x6c3ddb; continue; } // 6c3dd7: jle 0x6c3ddb
        pc = 0x6c3dd9; continue;
      case 0x6c3dd9:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3dd9: mov bl, al
        pc = 0x6c3ddb; continue;
      case 0x6c3ddb:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c3ddb: inc bl
        R.esi = (((R.edi + 0x4796) | 0)) | 0; // 6c3ddd: lea esi, [edi + 0x4796]
        R.m.w8(((R.edi + 0x8eaf) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c3de3: mov byte ptr [edi + 0x8eaf], bl
        R.ebx = ((R.ebx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 6c3de9: mov bl, 5
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3deb: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3dee: test al, al
        if (R.cL) { pc = 0x6c3e0b; continue; } // 6c3df0: jl 0x6c3e0b
        pc = 0x6c3df2; continue;
      case 0x6c3df2:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3df2: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3df4: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3df9: cmp ax, 1
        if (R.zf) { pc = 0x6c3e0b; continue; } // 6c3dfd: je 0x6c3e0b
        pc = 0x6c3dff; continue;
      case 0x6c3dff:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3dff: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3e05: cmp al, bl
        if (!R.cL) { pc = 0x6c3e0b; continue; } // 6c3e07: jge 0x6c3e0b
        pc = 0x6c3e09; continue;
      case 0x6c3e09:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3e09: mov bl, al
        pc = 0x6c3e0b; continue;
      case 0x6c3e0b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3e0b: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3e11: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3e17: test al, al
        if (R.cL) { pc = 0x6c3e34; continue; } // 6c3e19: jl 0x6c3e34
        pc = 0x6c3e1b; continue;
      case 0x6c3e1b:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3e1b: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3e1d: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3e22: cmp ax, 1
        if (R.zf) { pc = 0x6c3e34; continue; } // 6c3e26: je 0x6c3e34
        pc = 0x6c3e28; continue;
      case 0x6c3e28:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3e28: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3e2e: cmp al, bl
        if (!R.cL) { pc = 0x6c3e34; continue; } // 6c3e30: jge 0x6c3e34
        pc = 0x6c3e32; continue;
      case 0x6c3e32:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3e32: mov bl, al
        pc = 0x6c3e34; continue;
      case 0x6c3e34:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3e34: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3e3a: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3e40: test al, al
        if (R.cL) { pc = 0x6c3e5d; continue; } // 6c3e42: jl 0x6c3e5d
        pc = 0x6c3e44; continue;
      case 0x6c3e44:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3e44: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3e46: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3e4b: cmp ax, 1
        if (R.zf) { pc = 0x6c3e5d; continue; } // 6c3e4f: je 0x6c3e5d
        pc = 0x6c3e51; continue;
      case 0x6c3e51:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3e51: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3e57: cmp al, bl
        if (!R.cL) { pc = 0x6c3e5d; continue; } // 6c3e59: jge 0x6c3e5d
        pc = 0x6c3e5b; continue;
      case 0x6c3e5b:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3e5b: mov bl, al
        pc = 0x6c3e5d; continue;
      case 0x6c3e5d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3e5d: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3e63: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3e69: test al, al
        if (R.cL) { pc = 0x6c3e86; continue; } // 6c3e6b: jl 0x6c3e86
        pc = 0x6c3e6d; continue;
      case 0x6c3e6d:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3e6d: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3e6f: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3e74: cmp ax, 1
        if (R.zf) { pc = 0x6c3e86; continue; } // 6c3e78: je 0x6c3e86
        pc = 0x6c3e7a; continue;
      case 0x6c3e7a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3e7a: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3e80: cmp al, bl
        if (!R.cL) { pc = 0x6c3e86; continue; } // 6c3e82: jge 0x6c3e86
        pc = 0x6c3e84; continue;
      case 0x6c3e84:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3e84: mov bl, al
        pc = 0x6c3e86; continue;
      case 0x6c3e86:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3e86: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3e8c: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3e92: test al, al
        if (R.cL) { pc = 0x6c3eaf; continue; } // 6c3e94: jl 0x6c3eaf
        pc = 0x6c3e96; continue;
      case 0x6c3e96:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3e96: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3e98: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3e9d: cmp ax, 1
        if (R.zf) { pc = 0x6c3eaf; continue; } // 6c3ea1: je 0x6c3eaf
        pc = 0x6c3ea3; continue;
      case 0x6c3ea3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3ea3: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3ea9: cmp al, bl
        if (!R.cL) { pc = 0x6c3eaf; continue; } // 6c3eab: jge 0x6c3eaf
        pc = 0x6c3ead; continue;
      case 0x6c3ead:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3ead: mov bl, al
        pc = 0x6c3eaf; continue;
      case 0x6c3eaf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3eaf: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3eb5: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3ebb: test al, al
        if (R.cL) { pc = 0x6c3ed8; continue; } // 6c3ebd: jl 0x6c3ed8
        pc = 0x6c3ebf; continue;
      case 0x6c3ebf:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3ebf: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3ec1: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3ec6: cmp ax, 1
        if (R.zf) { pc = 0x6c3ed8; continue; } // 6c3eca: je 0x6c3ed8
        pc = 0x6c3ecc; continue;
      case 0x6c3ecc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3ecc: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3ed2: cmp al, bl
        if (!R.cL) { pc = 0x6c3ed8; continue; } // 6c3ed4: jge 0x6c3ed8
        pc = 0x6c3ed6; continue;
      case 0x6c3ed6:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3ed6: mov bl, al
        pc = 0x6c3ed8; continue;
      case 0x6c3ed8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3ed8: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3ede: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3ee4: test al, al
        if (R.cL) { pc = 0x6c3f01; continue; } // 6c3ee6: jl 0x6c3f01
        pc = 0x6c3ee8; continue;
      case 0x6c3ee8:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3ee8: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3eea: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3eef: cmp ax, 1
        if (R.zf) { pc = 0x6c3f01; continue; } // 6c3ef3: je 0x6c3f01
        pc = 0x6c3ef5; continue;
      case 0x6c3ef5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3ef5: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3efb: cmp al, bl
        if (!R.cL) { pc = 0x6c3f01; continue; } // 6c3efd: jge 0x6c3f01
        pc = 0x6c3eff; continue;
      case 0x6c3eff:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3eff: mov bl, al
        pc = 0x6c3f01; continue;
      case 0x6c3f01:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3f01: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3f07: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3f0d: test al, al
        if (R.cL) { pc = 0x6c3f2a; continue; } // 6c3f0f: jl 0x6c3f2a
        pc = 0x6c3f11; continue;
      case 0x6c3f11:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3f11: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3f13: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3f18: cmp ax, 1
        if (R.zf) { pc = 0x6c3f2a; continue; } // 6c3f1c: je 0x6c3f2a
        pc = 0x6c3f1e; continue;
      case 0x6c3f1e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3f1e: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3f24: cmp al, bl
        if (!R.cL) { pc = 0x6c3f2a; continue; } // 6c3f26: jge 0x6c3f2a
        pc = 0x6c3f28; continue;
      case 0x6c3f28:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3f28: mov bl, al
        pc = 0x6c3f2a; continue;
      case 0x6c3f2a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3f2a: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3f30: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3f36: test al, al
        if (R.cL) { pc = 0x6c3f53; continue; } // 6c3f38: jl 0x6c3f53
        pc = 0x6c3f3a; continue;
      case 0x6c3f3a:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3f3a: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3f3c: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3f41: cmp ax, 1
        if (R.zf) { pc = 0x6c3f53; continue; } // 6c3f45: je 0x6c3f53
        pc = 0x6c3f47; continue;
      case 0x6c3f47:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3f47: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3f4d: cmp al, bl
        if (!R.cL) { pc = 0x6c3f53; continue; } // 6c3f4f: jge 0x6c3f53
        pc = 0x6c3f51; continue;
      case 0x6c3f51:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3f51: mov bl, al
        pc = 0x6c3f53; continue;
      case 0x6c3f53:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3f53: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3f59: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3f5f: test al, al
        if (R.cL) { pc = 0x6c3f7c; continue; } // 6c3f61: jl 0x6c3f7c
        pc = 0x6c3f63; continue;
      case 0x6c3f63:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3f63: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3f65: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3f6a: cmp ax, 1
        if (R.zf) { pc = 0x6c3f7c; continue; } // 6c3f6e: je 0x6c3f7c
        pc = 0x6c3f70; continue;
      case 0x6c3f70:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3f70: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3f76: cmp al, bl
        if (!R.cL) { pc = 0x6c3f7c; continue; } // 6c3f78: jge 0x6c3f7c
        pc = 0x6c3f7a; continue;
      case 0x6c3f7a:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3f7a: mov bl, al
        pc = 0x6c3f7c; continue;
      case 0x6c3f7c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3f7c: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3f82: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3f88: test al, al
        if (R.cL) { pc = 0x6c3fa5; continue; } // 6c3f8a: jl 0x6c3fa5
        pc = 0x6c3f8c; continue;
      case 0x6c3f8c:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3f8c: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3f8e: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3f93: cmp ax, 1
        if (R.zf) { pc = 0x6c3fa5; continue; } // 6c3f97: je 0x6c3fa5
        pc = 0x6c3f99; continue;
      case 0x6c3f99:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3f99: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3f9f: cmp al, bl
        if (!R.cL) { pc = 0x6c3fa5; continue; } // 6c3fa1: jge 0x6c3fa5
        pc = 0x6c3fa3; continue;
      case 0x6c3fa3:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3fa3: mov bl, al
        pc = 0x6c3fa5; continue;
      case 0x6c3fa5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3fa5: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3fab: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3fb1: test al, al
        if (R.cL) { pc = 0x6c3fce; continue; } // 6c3fb3: jl 0x6c3fce
        pc = 0x6c3fb5; continue;
      case 0x6c3fb5:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3fb5: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3fb7: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3fbc: cmp ax, 1
        if (R.zf) { pc = 0x6c3fce; continue; } // 6c3fc0: je 0x6c3fce
        pc = 0x6c3fc2; continue;
      case 0x6c3fc2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3fc2: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3fc8: cmp al, bl
        if (!R.cL) { pc = 0x6c3fce; continue; } // 6c3fca: jge 0x6c3fce
        pc = 0x6c3fcc; continue;
      case 0x6c3fcc:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3fcc: mov bl, al
        pc = 0x6c3fce; continue;
      case 0x6c3fce:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3fce: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3fd4: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3fda: test al, al
        if (R.cL) { pc = 0x6c3ff7; continue; } // 6c3fdc: jl 0x6c3ff7
        pc = 0x6c3fde; continue;
      case 0x6c3fde:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3fde: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3fe0: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3fe5: cmp ax, 1
        if (R.zf) { pc = 0x6c3ff7; continue; } // 6c3fe9: je 0x6c3ff7
        pc = 0x6c3feb; continue;
      case 0x6c3feb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3feb: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c3ff1: cmp al, bl
        if (!R.cL) { pc = 0x6c3ff7; continue; } // 6c3ff3: jge 0x6c3ff7
        pc = 0x6c3ff5; continue;
      case 0x6c3ff5:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3ff5: mov bl, al
        pc = 0x6c3ff7; continue;
      case 0x6c3ff7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3ff7: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3ffd: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c4003: test al, al
        if (R.cL) { pc = 0x6c4020; continue; } // 6c4005: jl 0x6c4020
        pc = 0x6c4007; continue;
      case 0x6c4007:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c4007: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c4009: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c400e: cmp ax, 1
        if (R.zf) { pc = 0x6c4020; continue; } // 6c4012: je 0x6c4020
        pc = 0x6c4014; continue;
      case 0x6c4014:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4014: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c401a: cmp al, bl
        if (!R.cL) { pc = 0x6c4020; continue; } // 6c401c: jge 0x6c4020
        pc = 0x6c401e; continue;
      case 0x6c401e:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c401e: mov bl, al
        pc = 0x6c4020; continue;
      case 0x6c4020:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4020: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c4026: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c402c: test al, al
        if (R.cL) { pc = 0x6c4049; continue; } // 6c402e: jl 0x6c4049
        pc = 0x6c4030; continue;
      case 0x6c4030:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c4030: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c4032: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c4037: cmp ax, 1
        if (R.zf) { pc = 0x6c4049; continue; } // 6c403b: je 0x6c4049
        pc = 0x6c403d; continue;
      case 0x6c403d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c403d: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c4043: cmp al, bl
        if (!R.cL) { pc = 0x6c4049; continue; } // 6c4045: jge 0x6c4049
        pc = 0x6c4047; continue;
      case 0x6c4047:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c4047: mov bl, al
        pc = 0x6c4049; continue;
      case 0x6c4049:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4049: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c404f: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c4055: test al, al
        if (R.cL) { pc = 0x6c4072; continue; } // 6c4057: jl 0x6c4072
        pc = 0x6c4059; continue;
      case 0x6c4059:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c4059: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c405b: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c4060: cmp ax, 1
        if (R.zf) { pc = 0x6c4072; continue; } // 6c4064: je 0x6c4072
        pc = 0x6c4066; continue;
      case 0x6c4066:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4066: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c406c: cmp al, bl
        if (!R.cL) { pc = 0x6c4072; continue; } // 6c406e: jge 0x6c4072
        pc = 0x6c4070; continue;
      case 0x6c4070:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c4070: mov bl, al
        pc = 0x6c4072; continue;
      case 0x6c4072:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4072: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c4078: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c407e: test al, al
        if (R.cL) { pc = 0x6c409b; continue; } // 6c4080: jl 0x6c409b
        pc = 0x6c4082; continue;
      case 0x6c4082:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c4082: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c4084: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c4089: cmp ax, 1
        if (R.zf) { pc = 0x6c409b; continue; } // 6c408d: je 0x6c409b
        pc = 0x6c408f; continue;
      case 0x6c408f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c408f: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c4095: cmp al, bl
        if (!R.cL) { pc = 0x6c409b; continue; } // 6c4097: jge 0x6c409b
        pc = 0x6c4099; continue;
      case 0x6c4099:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c4099: mov bl, al
        pc = 0x6c409b; continue;
      case 0x6c409b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c409b: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c40a1: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c40a7: test al, al
        if (R.cL) { pc = 0x6c40c4; continue; } // 6c40a9: jl 0x6c40c4
        pc = 0x6c40ab; continue;
      case 0x6c40ab:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c40ab: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c40ad: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c40b2: cmp ax, 1
        if (R.zf) { pc = 0x6c40c4; continue; } // 6c40b6: je 0x6c40c4
        pc = 0x6c40b8; continue;
      case 0x6c40b8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c40b8: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c40be: cmp al, bl
        if (!R.cL) { pc = 0x6c40c4; continue; } // 6c40c0: jge 0x6c40c4
        pc = 0x6c40c2; continue;
      case 0x6c40c2:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c40c2: mov bl, al
        pc = 0x6c40c4; continue;
      case 0x6c40c4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c40c4: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c40ca: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c40d0: test al, al
        if (R.cL) { pc = 0x6c40ed; continue; } // 6c40d2: jl 0x6c40ed
        pc = 0x6c40d4; continue;
      case 0x6c40d4:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c40d4: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c40d6: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c40db: cmp ax, 1
        if (R.zf) { pc = 0x6c40ed; continue; } // 6c40df: je 0x6c40ed
        pc = 0x6c40e1; continue;
      case 0x6c40e1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c40e1: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c40e7: cmp al, bl
        if (!R.cL) { pc = 0x6c40ed; continue; } // 6c40e9: jge 0x6c40ed
        pc = 0x6c40eb; continue;
      case 0x6c40eb:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c40eb: mov bl, al
        pc = 0x6c40ed; continue;
      case 0x6c40ed:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c40ed: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c40f3: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c40f9: test al, al
        if (R.cL) { pc = 0x6c4116; continue; } // 6c40fb: jl 0x6c4116
        pc = 0x6c40fd; continue;
      case 0x6c40fd:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c40fd: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c40ff: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c4104: cmp ax, 1
        if (R.zf) { pc = 0x6c4116; continue; } // 6c4108: je 0x6c4116
        pc = 0x6c410a; continue;
      case 0x6c410a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c410a: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c4110: cmp al, bl
        if (!R.cL) { pc = 0x6c4116; continue; } // 6c4112: jge 0x6c4116
        pc = 0x6c4114; continue;
      case 0x6c4114:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c4114: mov bl, al
        pc = 0x6c4116; continue;
      case 0x6c4116:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6c4116: dec bl
        R.m.w8(((R.edi + 0x8eb0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c4118: mov byte ptr [edi + 0x8eb0], bl
        R.edi = (R.pop()) | 0; // 6c411e: pop edi
        R.esi = (R.pop()) | 0; // 6c411f: pop esi
        R.ebx = (R.pop()) | 0; // 6c4120: pop ebx
        return R.ret(0); // 6c4121: ret 
      default: throw new Error(`f_6c3aa0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
