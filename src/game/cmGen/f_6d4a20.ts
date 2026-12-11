// 0x6d4a20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5c6710=1tc, 79ce10=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d4a20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d4a20;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d4a20:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 6d4a20: sub esp, 8
        R.push((R.esi >>> 0)); // 6d4a23: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6d4a24: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0xf5b6) | 0) >>> 0)) | 0; // 6d4a26: mov eax, dword ptr [esi + 0xf5b6]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d4a2c: test eax, eax
        if (R.zf) { pc = 0x6d4b5d; continue; } // 6d4a2e: je 0x6d4b5d
        pc = 0x6d4a34; continue;
      case 0x6d4a34:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6d4a34: mov eax, dword ptr [eax]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6d4a36: cmp eax, -1
        if (R.zf) { pc = 0x6d4b5d; continue; } // 6d4a39: je 0x6d4b5d
        pc = 0x6d4a3f; continue;
      case 0x6d4a3f:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d4a3f: mov eax, dword ptr [esi + 0x4792]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d4a45: test eax, eax
        if (R.zf) { pc = 0x6d4b5d; continue; } // 6d4a47: je 0x6d4b5d
        pc = 0x6d4a4d; continue;
      case 0x6d4a4d:
        R.eax = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6d4a4d: mov eax, dword ptr [eax + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d4a50: test eax, eax
        if (R.zf) { pc = 0x6d4b5d; continue; } // 6d4a52: je 0x6d4b5d
        pc = 0x6d4a58; continue;
      case 0x6d4a58:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6d4a58: mov ecx, dword ptr [0xae2c74]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6d4a5e: test ecx, ecx
        if (R.zf) { pc = 0x6d4a70; continue; } // 6d4a60: je 0x6d4a70
        pc = 0x6d4a62; continue;
      case 0x6d4a62:
        R.push((R.eax >>> 0)); // 6d4a62: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6d4a63: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d4a68: test eax, eax
        if (!R.zf) { pc = 0x6d4b5d; continue; } // 6d4a6a: jne 0x6d4b5d
        pc = 0x6d4a70; continue;
      case 0x6d4a70:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf601) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d4a70: mov cl, byte ptr [esi + 0xf601]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5cc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d4a76: mov dl, byte ptr [esi + 0xf5cc]
        R.push((R.ebx >>> 0)); // 6d4a7c: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5cb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d4a7d: mov bl, byte ptr [esi + 0xf5cb]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d4a83: add cl, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf602) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d4a85: mov bl, byte ptr [esi + 0xf602]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d4a8b: add bl, dl
        R.eax = (0x10624dd3) | 0; // 6d4a8d: mov eax, 0x10624dd3
        R.edx = (((R.m.u16(((R.esi + 0xf5ba) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d4a92: movsx edx, word ptr [esi + 0xf5ba]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d4a99: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6d4a9b: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 6d4a9e: mov eax, edx
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d4aa0: mov byte ptr [esp + 0xc], cl
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d4aa4: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d4aa7: add edx, eax
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6d4aa9: cmp cl, 2
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6d4aac: mov byte ptr [esp + 0xd], bl
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d4ab0: mov byte ptr [esp + 0xe], dl
        if (R.cLE) { pc = 0x6d4abb; continue; } // 6d4ab4: jle 0x6d4abb
        pc = 0x6d4ab6; continue;
      case 0x6d4ab6:
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0xfe, 8)) & 0xff) << 0)) | 0; // 6d4ab6: add dl, 0xfe
        pc = 0x6d4aca; continue; // 6d4ab9: jmp 0x6d4aca
      case 0x6d4abb:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6d4abb: cmp cl, 1
        if (R.cLE) { pc = 0x6d4ac4; continue; } // 6d4abe: jle 0x6d4ac4
        pc = 0x6d4ac0; continue;
      case 0x6d4ac0:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6d4ac0: dec dl
        pc = 0x6d4aca; continue; // 6d4ac2: jmp 0x6d4aca
      case 0x6d4ac4:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d4ac4: test cl, cl
        if (!R.zf) { pc = 0x6d4ace; continue; } // 6d4ac6: jne 0x6d4ace
        pc = 0x6d4ac8; continue;
      case 0x6d4ac8:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d4ac8: inc dl
        pc = 0x6d4aca; continue;
      case 0x6d4aca:
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d4aca: mov byte ptr [esp + 0xe], dl
        pc = 0x6d4ace; continue;
      case 0x6d4ace:
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 6d4ace: cmp bl, 5
        if (R.cLE) { pc = 0x6d4ad7; continue; } // 6d4ad1: jle 0x6d4ad7
        pc = 0x6d4ad3; continue;
      case 0x6d4ad3:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6d4ad3: dec dl
        pc = 0x6d4ade; continue; // 6d4ad5: jmp 0x6d4ade
      case 0x6d4ad7:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 6d4ad7: cmp bl, 3
        if (!R.cL) { pc = 0x6d4ae2; continue; } // 6d4ada: jge 0x6d4ae2
        pc = 0x6d4adc; continue;
      case 0x6d4adc:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d4adc: inc dl
        pc = 0x6d4ade; continue;
      case 0x6d4ade:
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d4ade: mov byte ptr [esp + 0xe], dl
        pc = 0x6d4ae2; continue;
      case 0x6d4ae2:
        R.sub(((R.edx >>> 0) & 0xff), 0x4, 8); // 6d4ae2: cmp dl, 4
        R.ebx = (R.pop()) | 0; // 6d4ae5: pop ebx
        if (!R.cL) { pc = 0x6d4b04; continue; } // 6d4ae6: jge 0x6d4b04
        pc = 0x6d4ae8; continue;
      case 0x6d4ae8:
        R.push(0x1f4); // 6d4ae8: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d4aed: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d4af2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d4af5: test eax, eax
        if (R.zf) { pc = 0x6d4b00; continue; } // 6d4af7: je 0x6d4b00
        pc = 0x6d4af9; continue;
      case 0x6d4af9:
        R.m.w8(((R.esp + 0xa) | 0) >>> 0, 0x4); // 6d4af9: mov byte ptr [esp + 0xa], 4
        pc = 0x6d4b38; continue; // 6d4afe: jmp 0x6d4b38
      case 0x6d4b00:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d4b00: mov dl, byte ptr [esp + 0xa]
        pc = 0x6d4b04; continue;
      case 0x6d4b04:
        R.sub(((R.edx >>> 0) & 0xff), 0x8, 8); // 6d4b04: cmp dl, 8
        if (R.cLE) { pc = 0x6d4b22; continue; } // 6d4b07: jle 0x6d4b22
        pc = 0x6d4b09; continue;
      case 0x6d4b09:
        R.push(0x19); // 6d4b09: push 0x19
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d4b0b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d4b10: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d4b13: test eax, eax
        if (R.zf) { pc = 0x6d4b1e; continue; } // 6d4b15: je 0x6d4b1e
        pc = 0x6d4b17; continue;
      case 0x6d4b17:
        R.m.w8(((R.esp + 0xa) | 0) >>> 0, 0x8); // 6d4b17: mov byte ptr [esp + 0xa], 8
        pc = 0x6d4b38; continue; // 6d4b1c: jmp 0x6d4b38
      case 0x6d4b1e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d4b1e: mov dl, byte ptr [esp + 0xa]
        pc = 0x6d4b22; continue;
      case 0x6d4b22:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6d4b22: cmp dl, 1
        if (!R.cL) { pc = 0x6d4b2e; continue; } // 6d4b25: jge 0x6d4b2e
        pc = 0x6d4b27; continue;
      case 0x6d4b27:
        R.m.w8(((R.esp + 0xa) | 0) >>> 0, 0x1); // 6d4b27: mov byte ptr [esp + 0xa], 1
        pc = 0x6d4b38; continue; // 6d4b2c: jmp 0x6d4b38
      case 0x6d4b2e:
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 6d4b2e: cmp dl, 0xa
        if (R.cLE) { pc = 0x6d4b38; continue; } // 6d4b31: jle 0x6d4b38
        pc = 0x6d4b33; continue;
      case 0x6d4b33:
        R.m.w8(((R.esp + 0xa) | 0) >>> 0, 0xa); // 6d4b33: mov byte ptr [esp + 0xa], 0xa
        pc = 0x6d4b38; continue;
      case 0x6d4b38:
        R.esi = (R.m.u32(((R.esi + 0xf5b6) | 0) >>> 0)) | 0; // 6d4b38: mov esi, dword ptr [esi + 0xf5b6]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6d4b3e: test esi, esi
        if (R.zf) { pc = 0x6d4b46; continue; } // 6d4b40: je 0x6d4b46
        pc = 0x6d4b42; continue;
      case 0x6d4b42:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6d4b42: mov esi, dword ptr [esi]
        pc = 0x6d4b49; continue; // 6d4b44: jmp 0x6d4b49
      case 0x6d4b46:
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 6d4b46: or esi, 0xffffffff
        pc = 0x6d4b49; continue;
      case 0x6d4b49:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 6d4b49: lea ecx, [esp + 4]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 6d4b4d: mov dword ptr [esp + 4], esi
        R.push((R.ecx >>> 0)); // 6d4b51: push ecx
        R.ecx = (R.m.u32(((0xb74340) | 0) >>> 0)) | 0; // 6d4b52: mov ecx, dword ptr [0xb74340]
        R.call(0x79ce10, { n: 1, thisEcx: true, calleeClean: true }); // 6d4b58: call 0x79ce10
        pc = 0x6d4b5d; continue;
      case 0x6d4b5d:
        R.esi = (R.pop()) | 0; // 6d4b5d: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d4b5e: add esp, 8
        return R.ret(0); // 6d4b61: ret 
      default: throw new Error(`f_6d4a20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
