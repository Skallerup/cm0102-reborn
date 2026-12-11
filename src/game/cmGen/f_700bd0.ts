// 0x700bd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=0, 6c38c0=1tc, 6ce110=1tc, 6f9f90=6tc, 90d130=0, 944c9f=0, 944cff=8t, 945ff0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_702018_1u = [0x0, 0xd, 0x1, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0x2, 0x3, 0x4, 0x5, 0x6, 0x7, 0x8, 0x9, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xd, 0xa, 0xd, 0xd, 0xd, 0xb, 0xc, 0x81, 0xec, 0x84, 0x6, 0x0, 0x0, 0x53, 0x55, 0x56, 0x8b, 0xf1, 0x33, 0xed, 0x57, 0x8b, 0x86, 0x9e, 0x1, 0x0, 0x0, 0x8b, 0x88, 0x86, 0x47, 0x0, 0x0, 0x8b, 0x90, 0x82, 0x47, 0x0, 0x0, 0x8a, 0x46, 0x27, 0x89, 0x4c, 0x24, 0x60, 0x84, 0xc0, 0x89, 0x54, 0x24, 0x5c, 0x75, 0x4, 0x6a, 0xb, 0xeb, 0x1, 0x55, 0x6a, 0x4, 0x8b, 0xce, 0xe8, 0x23, 0xe9, 0xfe, 0xff, 0x66, 0x8b, 0x46, 0x39, 0x8a, 0x8e, 0x2, 0x1, 0x0, 0x0, 0x8a, 0x96, 0x3, 0x1, 0x0, 0x0, 0x8b, 0xbc, 0x24, 0x9c, 0x6, 0x0, 0x0, 0x66, 0x89, 0x44, 0x24, 0x58, 0xc6, 0x44, 0x24, 0x30, 0x0, 0xc6, 0x44, 0x24, 0x44, 0x0, 0x66, 0x8b, 0x86, 0x98, 0x1, 0x0, 0x0, 0x88, 0x4c, 0x24, 0x50, 0x8b, 0x8e, 0x9e, 0x1, 0x0, 0x0, 0xd9, 0x9c, 0x24, 0x80, 0x0, 0x0, 0x0, 0x56, 0xc7, 0x44, 0x24, 0x68, 0xf0, 0x0, 0x0, 0x0, 0x89, 0x7c, 0x24, 0x38, 0x88, 0x54, 0x24, 0x58, 0xc6, 0x44, 0x24, 0x15, 0x0, 0xc6, 0x44, 0x24, 0x19, 0x0, 0xc6, 0x44, 0x24, 0x1b, 0x0, 0xc6, 0x44, 0x24, 0x2c, 0x6, 0xc6, 0x44, 0x24, 0x1c, 0x0, 0xc6, 0x44, 0x24, 0x1e, 0x0, 0xc6, 0x44, 0x24, 0x1d, 0x0, 0x89, 0x6c, 0x24, 0x6c, 0x66, 0x89, 0x84, 0x24, 0x90, 0x0, 0x0, 0x0, 0xe8, 0xa0, 0x38, 0xfd, 0xff, 0x8b, 0x8e, 0x9e, 0x1, 0x0, 0x0, 0x88, 0x44];

export function f_700bd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x700bd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x700bd0:
        R.esp = (R.sub((R.esp >>> 0), 0x214, 32)) | 0; // 700bd0: sub esp, 0x214
        R.push((R.ebx >>> 0)); // 700bd6: push ebx
        R.push((R.ebp >>> 0)); // 700bd7: push ebp
        R.push((R.esi >>> 0)); // 700bd8: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 700bd9: mov esi, ecx
        R.push((R.edi >>> 0)); // 700bdb: push edi
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700bdc: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 700bdf: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 700be5: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 700be7: sete al
        R.push((R.eax >>> 0)); // 700bea: push eax
        R.call(0x6ce110, { n: 1, thisEcx: true, calleeClean: true }); // 700beb: call 0x6ce110
        R.edi = ((R.eax >>> 0)) | 0; // 700bf0: mov edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700bf2: mov al, byte ptr [esi + 0x10b]
        R.ebx = ((R.ebx & 0xffffff00) | (((0xfb) & 0xff) << 0)) | 0; // 700bf8: mov bl, 0xfb
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 700bfa: mov dword ptr [esp + 0x1c], edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 700bfe: sub bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700c00: mov al, byte ptr [edi + 0x103]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.shl(((R.ebx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 700c06: shl bl, 1
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 700c08: cmp al, 0xb
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 700c0a: mov byte ptr [esp + 0x12], 0
        R.m.w8(((R.esp + 0x23) | 0) >>> 0, 0x0); // 700c0f: mov byte ptr [esp + 0x23], 0
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 700c14: mov byte ptr [esp + 0x13], bl
        if (R.zf) { pc = 0x700c43; continue; } // 700c18: je 0x700c43
        pc = 0x700c1a; continue;
      case 0x700c1a:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 700c1a: test al, al
        if (R.zf) { pc = 0x700c43; continue; } // 700c1c: je 0x700c43
        pc = 0x700c1e; continue;
      case 0x700c1e:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 700c1e: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 700c24: test ecx, ecx
        if (R.zf) { pc = 0x700c43; continue; } // 700c26: je 0x700c43
        pc = 0x700c28; continue;
      case 0x700c28:
        R.push((R.edi >>> 0)); // 700c28: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 700c29: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 700c2e: cmp ax, 1
        if (!R.zf) { pc = 0x700c43; continue; } // 700c32: jne 0x700c43
        pc = 0x700c34; continue;
      case 0x700c34:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700c34: mov bl, byte ptr [esi + 0x10b]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 700c3a: add bl, 5
        R.ebx = ((R.ebx & 0xffffff00) | (((R.shl(((R.ebx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 700c3d: shl bl, 1
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 700c3f: mov byte ptr [esp + 0x13], bl
        pc = 0x700c43; continue;
      case 0x700c43:
        R.eax = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 700c43: movsx eax, byte ptr [esi + 0x103]
        R.ecx = (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 700c4a: movsx ecx, byte ptr [edi + 0x103]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 700c51: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 700c53: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 700c54: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 700c56: sub eax, edx
        R.edx = (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 700c58: movsx edx, byte ptr [edi + 0x102]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 700c5f: movsx eax, al
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 700c62: lea ecx, [eax + eax*8]
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 700c65: movsx eax, byte ptr [esi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 700c6c: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 700c6e: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 700c6f: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 700c71: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 700c73: movsx eax, al
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 700c76: add ecx, eax
        R.fpush(R.f32(((R.ecx * 4 + 0xa15e44) | 0))); // 700c78: fld dword ptr [ecx*4 + 0xa15e44]
        R.fcom(R.st[0], 1.0); R.fpop(); // 700c7f: fcomp dword ptr [0x968e70]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 700c85: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 700c87: test ah, 1
        if (R.zf) { pc = 0x700cac; continue; } // 700c8a: je 0x700cac
        pc = 0x700c8c; continue;
      case 0x700c8c:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 700c8c: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 700c92: test ecx, ecx
        if (R.zf) { pc = 0x700cac; continue; } // 700c94: je 0x700cac
        pc = 0x700c96; continue;
      case 0x700c96:
        R.push((R.edi >>> 0)); // 700c96: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 700c97: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 700c9c: cmp ax, 1
        if (!R.zf) { pc = 0x700cac; continue; } // 700ca0: jne 0x700cac
        pc = 0x700ca2; continue;
      case 0x700ca2:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x10b) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 700ca2: sub bl, byte ptr [esi + 0x10b]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 700ca8: mov byte ptr [esp + 0x13], bl
        pc = 0x700cac; continue;
      case 0x700cac:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700cac: mov al, byte ptr [esi + 0x27]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700caf: mov bl, byte ptr [esi + 0x103]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700cb5: mov cl, byte ptr [esi + 0x102]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 700cbb: test al, al
        if (!R.zf) { pc = 0x700ce2; continue; } // 700cbd: jne 0x700ce2
        pc = 0x700cbf; continue;
      case 0x700cbf:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 700cbf: movsx eax, bl
        R.eax = (R.sub((R.eax >>> 0), 0xb, 32)) | 0; // 700cc2: sub eax, 0xb
        R.edx = R.eax < 0 ? -1 : 0; // 700cc5: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 700cc6: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 700cc8: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 700cca: movsx eax, al
        R.edi = (((R.eax + R.eax * 8) | 0)) | 0; // 700ccd: lea edi, [eax + eax*8]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 700cd0: movsx eax, cl
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 700cd3: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 700cd6: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 700cd7: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 700cd9: sub eax, edx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 700cdb: movsx edx, al
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 700cde: add edi, edx
        pc = 0x700d00; continue; // 700ce0: jmp 0x700d00
      case 0x700ce2:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 700ce2: movsx eax, cl
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 700ce5: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 700ce8: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 700ce9: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 700ceb: sub eax, edx
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 700ced: movsx edi, al
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 700cf0: movsx eax, bl
        R.edx = R.eax < 0 ? -1 : 0; // 700cf3: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 700cf4: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 700cf6: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 700cf8: movsx eax, al
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 700cfb: lea eax, [eax + eax*8]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 700cfe: add edi, eax
        pc = 0x700d00; continue;
      case 0x700d00:
        R.ebp = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 700d00: mov ebp, dword ptr [esp + 0x228]
        R.fpush(R.f32(((R.edi * 4 + 0xa15e44) | 0))); // 700d07: fld dword ptr [edi*4 + 0xa15e44]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700d0e: mov al, byte ptr [ebp]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 700d11: fstp dword ptr [esp + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x33, 8); // 700d15: cmp al, 0x33
        if (!R.zf) { pc = 0x700d4a; continue; } // 700d17: jne 0x700d4a
        pc = 0x700d19; continue;
      case 0x700d19:
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 700d19: mov ecx, dword ptr [esp + 0x22c]
        R.m.w16(((R.ecx) | 0) >>> 0, 0x1f7f); // 700d20: mov word ptr [ecx], 0x1f7f
        R.eax = (((R.m.u16(((R.esi + 0x180) | 0) >>> 0)) << 16 >> 16)) | 0; // 700d25: movsx eax, word ptr [esi + 0x180]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 700d2c: lea edx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 700d2f: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700d30: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 700d35: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x96, 32)) | 0; // 700d38: add eax, 0x96
        R.edi = (R.pop()) | 0; // 700d3d: pop edi
        R.esi = (R.pop()) | 0; // 700d3e: pop esi
        R.ebp = (R.pop()) | 0; // 700d3f: pop ebp
        R.ebx = (R.pop()) | 0; // 700d40: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 700d41: add esp, 0x214
        return R.ret(2); // 700d47: ret 8
      case 0x700d4a:
        R.sub(((R.eax >>> 0) & 0xff), 0x35, 8); // 700d4a: cmp al, 0x35
        if (R.zf) { pc = 0x701311; continue; } // 700d4c: je 0x701311
        pc = 0x700d52; continue;
      case 0x700d52:
        R.sub(R.m.u16(((R.esi + 0x198) | 0) >>> 0), 0x3b, 16); // 700d52: cmp word ptr [esi + 0x198], 0x3b
        if (!R.zf) { pc = 0x700d65; continue; } // 700d5a: jne 0x700d65
        pc = 0x700d5c; continue;
      case 0x700d5c:
        R.m.w8(((R.ebp) | 0) >>> 0, 0x39); // 700d5c: mov byte ptr [ebp], 0x39
        pc = 0x701311; continue; // 700d60: jmp 0x701311
      case 0x700d65:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700d65: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 700d68: test al, al
        if (!R.zf) { pc = 0x700d87; continue; } // 700d6a: jne 0x700d87
        pc = 0x700d6c; continue;
      case 0x700d6c:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 700d6c: cmp bl, 0xb
        if (!R.zf) { pc = 0x700d7b; continue; } // 700d6f: jne 0x700d7b
        pc = 0x700d71; continue;
      case 0x700d71:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 700d71: cmp cl, 3
        if (R.cL) { pc = 0x700d7b; continue; } // 700d74: jl 0x700d7b
        pc = 0x700d76; continue;
      case 0x700d76:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 700d76: cmp cl, 5
        if (R.cLE) { pc = 0x700db0; continue; } // 700d79: jle 0x700db0
        pc = 0x700d7b; continue;
      case 0x700d7b:
        R.push(0x0); // 700d7b: push 0
        R.push(0x0); // 700d7d: push 0
        R.push(0x0); // 700d7f: push 0
        R.push(0x0); // 700d81: push 0
        R.push(0xb); // 700d83: push 0xb
        pc = 0x700d9f; continue; // 700d85: jmp 0x700d9f
      case 0x700d87:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 700d87: test bl, bl
        if (!R.zf) { pc = 0x700d95; continue; } // 700d89: jne 0x700d95
        pc = 0x700d8b; continue;
      case 0x700d8b:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 700d8b: cmp cl, 3
        if (R.cL) { pc = 0x700d95; continue; } // 700d8e: jl 0x700d95
        pc = 0x700d90; continue;
      case 0x700d90:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 700d90: cmp cl, 5
        if (R.cLE) { pc = 0x700db0; continue; } // 700d93: jle 0x700db0
        pc = 0x700d95; continue;
      case 0x700d95:
        R.push(0x0); // 700d95: push 0
        R.push(0x0); // 700d97: push 0
        R.push(0x0); // 700d99: push 0
        R.push(0x0); // 700d9b: push 0
        R.push(0x0); // 700d9d: push 0
        pc = 0x700d9f; continue;
      case 0x700d9f:
        R.push(0x4); // 700d9f: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 700da1: mov ecx, esi
        R.call(0x6f9f90, { n: 6, thisEcx: true, calleeClean: true }); // 700da3: call 0x6f9f90
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 700da8: test al, al
        if (R.zf) { pc = 0x700f58; continue; } // 700daa: je 0x700f58
        pc = 0x700db0; continue;
      case 0x700db0:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 700db0: mov eax, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0), 0x3, 8); // 700db6: cmp byte ptr [eax + 0x8ea9], 3
        if (!R.cL) { pc = 0x700f58; continue; } // 700dbd: jge 0x700f58
        pc = 0x700dc3; continue;
      case 0x700dc3:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700dc3: mov bl, byte ptr [esi + 0x10b]
        R.push(0x3); // 700dc9: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700dcb: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 700dd0: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 700dd3: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 700dd6: cmp ecx, eax
        if (!R.cLE) { pc = 0x700e17; continue; } // 700dd8: jg 0x700e17
        pc = 0x700dda; continue;
      case 0x700dda:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700dda: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 700ddd: test al, al
        if (!R.zf) { pc = 0x700df5; continue; } // 700ddf: jne 0x700df5
        pc = 0x700de1; continue;
      case 0x700de1:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 700de1: mov edi, dword ptr [esp + 0x1c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700de5: mov dl, byte ptr [esi + 0x103]
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.edi + 0x103) | 0) >>> 0), 8); // 700deb: cmp dl, byte ptr [edi + 0x103]
        if (!R.cLE) { pc = 0x700e1b; continue; } // 700df1: jg 0x700e1b
        pc = 0x700df3; continue;
      case 0x700df3:
        pc = 0x700df9; continue; // 700df3: jmp 0x700df9
      case 0x700df5:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 700df5: mov edi, dword ptr [esp + 0x1c]
        pc = 0x700df9; continue;
      case 0x700df9:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 700df9: cmp al, 1
        if (!R.zf) { pc = 0x700f58; continue; } // 700dfb: jne 0x700f58
        pc = 0x700e01; continue;
      case 0x700e01:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700e01: mov al, byte ptr [esi + 0x103]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700e07: mov cl, byte ptr [edi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 700e0d: cmp al, cl
        if (!R.cL) { pc = 0x700f58; continue; } // 700e0f: jge 0x700f58
        pc = 0x700e15; continue;
      case 0x700e15:
        pc = 0x700e1b; continue; // 700e15: jmp 0x700e1b
      case 0x700e17:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 700e17: mov edi, dword ptr [esp + 0x1c]
        pc = 0x700e1b; continue;
      case 0x700e1b:
        R.sub(R.m.u8(((R.edi + 0x2b) | 0) >>> 0), 0x1, 8); // 700e1b: cmp byte ptr [edi + 0x2b], 1
        if (R.cLE) { pc = 0x700e64; continue; } // 700e1f: jle 0x700e64
        pc = 0x700e21; continue;
      case 0x700e21:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700e21: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 700e24: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700e26: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x700e4a; continue; } // 700e2c: jne 0x700e4a
        pc = 0x700e2e; continue;
      case 0x700e2e:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 700e2e: cmp al, 2
        if (R.cL) { pc = 0x700e64; continue; } // 700e30: jl 0x700e64
        pc = 0x700e32; continue;
      case 0x700e32:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 700e32: cmp al, 6
        if (!R.cLE) { pc = 0x700e64; continue; } // 700e34: jg 0x700e64
        pc = 0x700e36; continue;
      case 0x700e36:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700e36: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 700e3c: cmp al, 0xa
        if (R.cL) { pc = 0x700e64; continue; } // 700e3e: jl 0x700e64
        pc = 0x700e40; continue;
      case 0x700e40:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 700e40: cmp al, 0xb
        if (R.cLE) { pc = 0x700f4f; continue; } // 700e42: jle 0x700f4f
        pc = 0x700e48; continue;
      case 0x700e48:
        pc = 0x700e64; continue; // 700e48: jmp 0x700e64
      case 0x700e4a:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 700e4a: cmp al, 2
        if (R.cL) { pc = 0x700e64; continue; } // 700e4c: jl 0x700e64
        pc = 0x700e4e; continue;
      case 0x700e4e:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 700e4e: cmp al, 6
        if (!R.cLE) { pc = 0x700e64; continue; } // 700e50: jg 0x700e64
        pc = 0x700e52; continue;
      case 0x700e52:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700e52: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 700e58: test al, al
        if (R.cL) { pc = 0x700e64; continue; } // 700e5a: jl 0x700e64
        pc = 0x700e5c; continue;
      case 0x700e5c:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 700e5c: cmp al, 1
        if (R.cLE) { pc = 0x700f4f; continue; } // 700e5e: jle 0x700f4f
        pc = 0x700e64; continue;
      case 0x700e64:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 700e64: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 700e6a: test ecx, ecx
        if (R.zf) { pc = 0x700f4f; continue; } // 700e6c: je 0x700f4f
        pc = 0x700e72; continue;
      case 0x700e72:
        R.push((R.edi >>> 0)); // 700e72: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 700e73: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 700e78: cmp ax, 1
        if (!R.zf) { pc = 0x700f4f; continue; } // 700e7c: jne 0x700f4f
        pc = 0x700e82; continue;
      case 0x700e82:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700e82: mov al, byte ptr [edi + 0x27]
        R.ecx = (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 700e85: movsx ecx, byte ptr [edi + 0x103]
        R.edi = (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 700e8c: movsx edi, byte ptr [edi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 700e93: cmp al, 1
        if (!R.zf) { pc = 0x700eb4; continue; } // 700e95: jne 0x700eb4
        pc = 0x700e97; continue;
      case 0x700e97:
        R.eax = (((R.ecx + -0xb) | 0)) | 0; // 700e97: lea eax, [ecx - 0xb]
        R.edx = R.eax < 0 ? -1 : 0; // 700e9a: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 700e9b: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 700e9d: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 700e9f: movsx eax, al
        R.ebx = (((R.eax + R.eax * 8) | 0)) | 0; // 700ea2: lea ebx, [eax + eax*8]
        R.eax = (((R.edi + -0x4) | 0)) | 0; // 700ea5: lea eax, [edi - 4]
        R.edx = R.eax < 0 ? -1 : 0; // 700ea8: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 700ea9: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 700eab: sub eax, edx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 700ead: movsx edx, al
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 700eb0: add ebx, edx
        pc = 0x700ece; continue; // 700eb2: jmp 0x700ece
      case 0x700eb4:
        R.eax = (((R.edi + -0x4) | 0)) | 0; // 700eb4: lea eax, [edi - 4]
        R.edx = R.eax < 0 ? -1 : 0; // 700eb7: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 700eb8: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 700eba: sub eax, edx
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 700ebc: movsx ebx, al
        R.eax = ((R.ecx >>> 0)) | 0; // 700ebf: mov eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 700ec1: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 700ec2: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 700ec4: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 700ec6: movsx eax, al
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 700ec9: lea eax, [eax + eax*8]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 700ecc: add ebx, eax
        pc = 0x700ece; continue;
      case 0x700ece:
        R.fpush(R.f32(((R.ebx * 4 + 0xa15e44) | 0))); // 700ece: fld dword ptr [ebx*4 + 0xa15e44]
        R.fcom(R.st[0], 2.0); R.fpop(); // 700ed5: fcomp qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 700edb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 700edd: test ah, 1
        if (!R.zf) { pc = 0x700f21; continue; } // 700ee0: jne 0x700f21
        pc = 0x700ee2; continue;
      case 0x700ee2:
        R.edx = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 700ee2: movsx edx, byte ptr [esi + 0x103]
        R.eax = ((R.ecx >>> 0)) | 0; // 700ee9: mov eax, ecx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 700eeb: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 700eed: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 700eee: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 700ef0: sub eax, edx
        R.edx = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 700ef2: movsx edx, byte ptr [esi + 0x102]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 700ef9: movsx eax, al
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 700efc: lea ecx, [eax + eax*8]
        R.eax = ((R.edi >>> 0)) | 0; // 700eff: mov eax, edi
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 700f01: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 700f03: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 700f04: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 700f06: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 700f08: movsx eax, al
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 700f0b: add ecx, eax
        R.fpush(R.f32(((R.ecx * 4 + 0xa15e44) | 0))); // 700f0d: fld dword ptr [ecx*4 + 0xa15e44]
        R.fcom(R.st[0], 1.0); R.fpop(); // 700f14: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 700f1a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 700f1c: test ah, 1
        if (R.zf) { pc = 0x700f4f; continue; } // 700f1f: je 0x700f4f
        pc = 0x700f21; continue;
      case 0x700f21:
        R.ecx = (((R.m.u16(((R.esi + 0x29) | 0) >>> 0)) << 16 >> 16)) | 0; // 700f21: movsx ecx, word ptr [esi + 0x29]
        R.push((R.ecx >>> 0)); // 700f25: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700f26: call 0x90cfc0
        R.push(0x7d0); // 700f2b: push 0x7d0
        R.edi = ((R.eax >>> 0)) | 0; // 700f30: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700f32: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 700f37: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 700f3a: cmp edi, eax
        if (R.cLE) { pc = 0x700f58; continue; } // 700f3c: jle 0x700f58
        pc = 0x700f3e; continue;
      case 0x700f3e:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 700f3e: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 1.5); R.fpop(); // 700f42: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 700f48: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 700f4a: test ah, 1
        if (R.zf) { pc = 0x700f58; continue; } // 700f4d: je 0x700f58
        pc = 0x700f4f; continue;
      case 0x700f4f:
        R.m.w8(((R.ebp) | 0) >>> 0, 0x3a); // 700f4f: mov byte ptr [ebp], 0x3a
        pc = 0x701311; continue; // 700f53: jmp 0x701311
      case 0x700f58:
        R.sub(R.m.u8(((R.ebp) | 0) >>> 0), 0xff, 8); // 700f58: cmp byte ptr [ebp], 0xff
        if (!R.cLE) { pc = 0x701311; continue; } // 700f5c: jg 0x701311
        pc = 0x700f62; continue;
      case 0x700f62:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 700f62: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700f68: mov al, byte ptr [edx + 0x8ea9]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 700f6e: test al, al
        if (!R.zf) { pc = 0x7010af; continue; } // 700f70: jne 0x7010af
        pc = 0x700f76; continue;
      case 0x700f76:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700f76: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 700f79: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700f7b: mov al, byte ptr [esi + 0x103]
        if (!R.zf) { pc = 0x700fa1; continue; } // 700f81: jne 0x700fa1
        pc = 0x700f83; continue;
      case 0x700f83:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 700f83: cmp al, 0xb
        if (!R.zf) { pc = 0x700f95; continue; } // 700f85: jne 0x700f95
        pc = 0x700f87; continue;
      case 0x700f87:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700f87: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 700f8d: cmp al, 3
        if (R.cL) { pc = 0x700f95; continue; } // 700f8f: jl 0x700f95
        pc = 0x700f91; continue;
      case 0x700f91:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 700f91: cmp al, 5
        if (R.cLE) { pc = 0x700fce; continue; } // 700f93: jle 0x700fce
        pc = 0x700f95; continue;
      case 0x700f95:
        R.push(0x0); // 700f95: push 0
        R.push(0x0); // 700f97: push 0
        R.push(0x0); // 700f99: push 0
        R.push(0x0); // 700f9b: push 0
        R.push(0xb); // 700f9d: push 0xb
        pc = 0x700fbd; continue; // 700f9f: jmp 0x700fbd
      case 0x700fa1:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 700fa1: test al, al
        if (!R.zf) { pc = 0x700fb3; continue; } // 700fa3: jne 0x700fb3
        pc = 0x700fa5; continue;
      case 0x700fa5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700fa5: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 700fab: cmp al, 3
        if (R.cL) { pc = 0x700fb3; continue; } // 700fad: jl 0x700fb3
        pc = 0x700faf; continue;
      case 0x700faf:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 700faf: cmp al, 5
        if (R.cLE) { pc = 0x700fce; continue; } // 700fb1: jle 0x700fce
        pc = 0x700fb3; continue;
      case 0x700fb3:
        R.push(0x0); // 700fb3: push 0
        R.push(0x0); // 700fb5: push 0
        R.push(0x0); // 700fb7: push 0
        R.push(0x0); // 700fb9: push 0
        R.push(0x0); // 700fbb: push 0
        pc = 0x700fbd; continue;
      case 0x700fbd:
        R.push(0x4); // 700fbd: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 700fbf: mov ecx, esi
        R.call(0x6f9f90, { n: 6, thisEcx: true, calleeClean: true }); // 700fc1: call 0x6f9f90
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 700fc6: test al, al
        if (R.zf) { pc = 0x70108e; continue; } // 700fc8: je 0x70108e
        pc = 0x700fce; continue;
      case 0x700fce:
        R.eax = (((R.m.u16(((R.esi + 0x146) | 0) >>> 0)) << 16 >> 16)) | 0; // 700fce: movsx eax, word ptr [esi + 0x146]
        R.push((R.eax >>> 0)); // 700fd5: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700fd6: call 0x90cfc0
        R.edi = ((R.eax >>> 0)) | 0; // 700fdb: mov edi, eax
        R.m.w8(((R.ebp) | 0) >>> 0, 0x16); // 700fdd: mov byte ptr [ebp], 0x16
        R.eax = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 700fe1: movsx eax, byte ptr [esp + 0x17]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x14e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 700fe6: mov cx, word ptr [esi + 0x14e]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 700fed: lea edx, [eax + eax*4]
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 700ff0: movsx eax, cx
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 700ff3: lea ecx, [eax + edx*4]
        R.push((R.ecx >>> 0)); // 700ff6: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 700ff7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 700ffc: add esp, 8
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 700fff: cmp ax, di
        if (R.cLE) { pc = 0x70100a; continue; } // 701002: jle 0x70100a
        pc = 0x701004; continue;
      case 0x701004:
        R.edi = ((R.eax >>> 0)) | 0; // 701004: mov edi, eax
        R.m.w8(((R.ebp) | 0) >>> 0, 0x1a); // 701006: mov byte ptr [ebp], 0x1a
        pc = 0x70100a; continue;
      case 0x70100a:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 70100a: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 1.5); R.fpop(); // 70100e: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 701014: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 701016: test ah, 1
        if (!R.zf) { pc = 0x701036; continue; } // 701019: jne 0x701036
        pc = 0x70101b; continue;
      case 0x70101b:
        R.edx = (((R.m.u16(((R.esi + 0x152) | 0) >>> 0)) << 16 >> 16)) | 0; // 70101b: movsx edx, word ptr [esi + 0x152]
        R.push((R.edx >>> 0)); // 701022: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701023: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 701028: add esp, 4
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 70102b: cmp ax, di
        if (R.cLE) { pc = 0x701036; continue; } // 70102e: jle 0x701036
        pc = 0x701030; continue;
      case 0x701030:
        R.edi = ((R.eax >>> 0)) | 0; // 701030: mov edi, eax
        R.m.w8(((R.ebp) | 0) >>> 0, 0x1c); // 701032: mov byte ptr [ebp], 0x1c
        pc = 0x701036; continue;
      case 0x701036:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esi + 0x154) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 701036: mov bx, word ptr [esi + 0x154]
        R.push(0x1f4); // 70103d: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701042: call 0x90cfc0
        R.ebx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 701047: movsx ebx, bx
        R.push(0x96); // 70104a: push 0x96
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 70104f: sub ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701051: call 0x90cfc0
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 701056: add ebx, eax
        R.push((R.ebx >>> 0)); // 701058: push ebx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701059: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 70105e: add esp, 0xc
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 701061: cmp ax, di
        if (R.cLE) { pc = 0x70106c; continue; } // 701064: jle 0x70106c
        pc = 0x701066; continue;
      case 0x701066:
        R.edi = ((R.eax >>> 0)) | 0; // 701066: mov edi, eax
        R.m.w8(((R.ebp) | 0) >>> 0, 0x1d); // 701068: mov byte ptr [ebp], 0x1d
        pc = 0x70106c; continue;
      case 0x70106c:
        R.eax = (((R.m.u16(((R.esi + 0x148) | 0) >>> 0)) << 16 >> 16)) | 0; // 70106c: movsx eax, word ptr [esi + 0x148]
        R.push((R.eax >>> 0)); // 701073: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701074: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 701079: add esp, 4
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 70107c: cmp ax, di
        if (R.cLE) { pc = 0x701311; continue; } // 70107f: jle 0x701311
        pc = 0x701085; continue;
      case 0x701085:
        R.m.w8(((R.ebp) | 0) >>> 0, 0x17); // 701085: mov byte ptr [ebp], 0x17
        pc = 0x701311; continue; // 701089: jmp 0x701311
      case 0x70108e:
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 70108e: mov ecx, dword ptr [esp + 0x22c]
        R.edi = (R.pop()) | 0; // 701095: pop edi
        R.m.w8(((R.ebp) | 0) >>> 0, 0x16); // 701096: mov byte ptr [ebp], 0x16
        R.esi = (R.pop()) | 0; // 70109a: pop esi
        R.ebp = (R.pop()) | 0; // 70109b: pop ebp
        R.m.w16(((R.ecx) | 0) >>> 0, 0x1f81); // 70109c: mov word ptr [ecx], 0x1f81
        R.eax = ((R.eax & 0xffff0000) | (((0xfc18) & 0xffff) << 0)) | 0; // 7010a1: mov ax, 0xfc18
        R.ebx = (R.pop()) | 0; // 7010a5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 7010a6: add esp, 0x214
        return R.ret(2); // 7010ac: ret 8
      case 0x7010af:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7010af: cmp al, 1
        if (!R.zf) { pc = 0x7011b0; continue; } // 7010b1: jne 0x7011b0
        pc = 0x7010b7; continue;
      case 0x7010b7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7010b7: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7010ba: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7010bc: mov al, byte ptr [esi + 0x103]
        if (!R.zf) { pc = 0x7010e2; continue; } // 7010c2: jne 0x7010e2
        pc = 0x7010c4; continue;
      case 0x7010c4:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 7010c4: cmp al, 0xb
        if (!R.zf) { pc = 0x7010d6; continue; } // 7010c6: jne 0x7010d6
        pc = 0x7010c8; continue;
      case 0x7010c8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7010c8: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 7010ce: cmp al, 3
        if (R.cL) { pc = 0x7010d6; continue; } // 7010d0: jl 0x7010d6
        pc = 0x7010d2; continue;
      case 0x7010d2:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 7010d2: cmp al, 5
        if (R.cLE) { pc = 0x70110f; continue; } // 7010d4: jle 0x70110f
        pc = 0x7010d6; continue;
      case 0x7010d6:
        R.push(0x0); // 7010d6: push 0
        R.push(0x0); // 7010d8: push 0
        R.push(0x0); // 7010da: push 0
        R.push(0x0); // 7010dc: push 0
        R.push(0xb); // 7010de: push 0xb
        pc = 0x7010fe; continue; // 7010e0: jmp 0x7010fe
      case 0x7010e2:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7010e2: test al, al
        if (!R.zf) { pc = 0x7010f4; continue; } // 7010e4: jne 0x7010f4
        pc = 0x7010e6; continue;
      case 0x7010e6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7010e6: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 7010ec: cmp al, 3
        if (R.cL) { pc = 0x7010f4; continue; } // 7010ee: jl 0x7010f4
        pc = 0x7010f0; continue;
      case 0x7010f0:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 7010f0: cmp al, 5
        if (R.cLE) { pc = 0x70110f; continue; } // 7010f2: jle 0x70110f
        pc = 0x7010f4; continue;
      case 0x7010f4:
        R.push(0x0); // 7010f4: push 0
        R.push(0x0); // 7010f6: push 0
        R.push(0x0); // 7010f8: push 0
        R.push(0x0); // 7010fa: push 0
        R.push(0x0); // 7010fc: push 0
        pc = 0x7010fe; continue;
      case 0x7010fe:
        R.push(0x4); // 7010fe: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 701100: mov ecx, esi
        R.call(0x6f9f90, { n: 6, thisEcx: true, calleeClean: true }); // 701102: call 0x6f9f90
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 701107: test al, al
        if (R.zf) { pc = 0x701fbe; continue; } // 701109: je 0x701fbe
        pc = 0x70110f; continue;
      case 0x70110f:
        R.eax = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 70110f: movsx eax, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x150) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 701114: mov cx, word ptr [esi + 0x150]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 70111b: lea edx, [eax + eax*4]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70111e: movsx ecx, cx
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 701121: lea eax, [eax + edx*2]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 701124: lea edx, [ecx + eax*2]
        R.push((R.edx >>> 0)); // 701127: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701128: call 0x90cfc0
        R.ebx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 70112d: mov ebx, dword ptr [esp + 0x22c]
        R.push(0x1f4); // 701134: push 0x1f4
        R.edi = ((R.eax >>> 0)) | 0; // 701139: mov edi, eax
        R.m.w8(((R.ebx) | 0) >>> 0, 0x1b); // 70113b: mov byte ptr [ebx], 0x1b
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + 0x154) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70113e: mov bp, word ptr [esi + 0x154]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701145: call 0x90cfc0
        R.ebp = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70114a: movsx ebp, bp
        R.push(0x96); // 70114d: push 0x96
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 701152: sub ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701154: call 0x90cfc0
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 701159: add ebp, eax
        R.push((R.ebp >>> 0)); // 70115b: push ebp
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70115c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 701161: add esp, 0x10
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 701164: cmp ax, di
        if (R.cLE) { pc = 0x70116e; continue; } // 701167: jle 0x70116e
        pc = 0x701169; continue;
      case 0x701169:
        R.edi = ((R.eax >>> 0)) | 0; // 701169: mov edi, eax
        R.m.w8(((R.ebx) | 0) >>> 0, 0x1d); // 70116b: mov byte ptr [ebx], 0x1d
        pc = 0x70116e; continue;
      case 0x70116e:
        R.eax = (((R.m.u16(((R.esi + 0x146) | 0) >>> 0)) << 16 >> 16)) | 0; // 70116e: movsx eax, word ptr [esi + 0x146]
        R.push((R.eax >>> 0)); // 701175: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701176: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70117b: add esp, 4
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 70117e: cmp ax, di
        if (R.cLE) { pc = 0x701188; continue; } // 701181: jle 0x701188
        pc = 0x701183; continue;
      case 0x701183:
        R.edi = ((R.eax >>> 0)) | 0; // 701183: mov edi, eax
        R.m.w8(((R.ebx) | 0) >>> 0, 0x16); // 701185: mov byte ptr [ebx], 0x16
        pc = 0x701188; continue;
      case 0x701188:
        R.ecx = (((R.m.u16(((R.esi + 0x14c) | 0) >>> 0)) << 16 >> 16)) | 0; // 701188: movsx ecx, word ptr [esi + 0x14c]
        R.push((R.ecx >>> 0)); // 70118f: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701190: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 701195: add esp, 4
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 701198: cmp ax, di
        if (R.cLE) { pc = 0x701311; continue; } // 70119b: jle 0x701311
        pc = 0x7011a1; continue;
      case 0x7011a1:
        R.edx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 7011a1: mov edx, dword ptr [esp + 0x228]
        R.m.w8(((R.edx) | 0) >>> 0, 0x19); // 7011a8: mov byte ptr [edx], 0x19
        pc = 0x701311; continue; // 7011ab: jmp 0x701311
      case 0x7011b0:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7011b0: cmp al, 2
        if (R.zf) { pc = 0x701267; continue; } // 7011b2: je 0x701267
        pc = 0x7011b8; continue;
      case 0x7011b8:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 7011b8: cmp al, 3
        if (R.zf) { pc = 0x701267; continue; } // 7011ba: je 0x701267
        pc = 0x7011c0; continue;
      case 0x7011c0:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 7011c0: cmp al, 4
        if (!R.zf) { pc = 0x701225; continue; } // 7011c2: jne 0x701225
        pc = 0x7011c4; continue;
      case 0x7011c4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7011c4: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7011c7: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7011c9: mov al, byte ptr [esi + 0x103]
        if (!R.zf) { pc = 0x7011ef; continue; } // 7011cf: jne 0x7011ef
        pc = 0x7011d1; continue;
      case 0x7011d1:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 7011d1: cmp al, 0xb
        if (!R.zf) { pc = 0x7011e3; continue; } // 7011d3: jne 0x7011e3
        pc = 0x7011d5; continue;
      case 0x7011d5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7011d5: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 7011db: cmp al, 3
        if (R.cL) { pc = 0x7011e3; continue; } // 7011dd: jl 0x7011e3
        pc = 0x7011df; continue;
      case 0x7011df:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 7011df: cmp al, 5
        if (R.cLE) { pc = 0x70121c; continue; } // 7011e1: jle 0x70121c
        pc = 0x7011e3; continue;
      case 0x7011e3:
        R.push(0x0); // 7011e3: push 0
        R.push(0x0); // 7011e5: push 0
        R.push(0x0); // 7011e7: push 0
        R.push(0x0); // 7011e9: push 0
        R.push(0xb); // 7011eb: push 0xb
        pc = 0x70120b; continue; // 7011ed: jmp 0x70120b
      case 0x7011ef:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7011ef: test al, al
        if (!R.zf) { pc = 0x701201; continue; } // 7011f1: jne 0x701201
        pc = 0x7011f3; continue;
      case 0x7011f3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7011f3: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 7011f9: cmp al, 3
        if (R.cL) { pc = 0x701201; continue; } // 7011fb: jl 0x701201
        pc = 0x7011fd; continue;
      case 0x7011fd:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 7011fd: cmp al, 5
        if (R.cLE) { pc = 0x70121c; continue; } // 7011ff: jle 0x70121c
        pc = 0x701201; continue;
      case 0x701201:
        R.push(0x0); // 701201: push 0
        R.push(0x0); // 701203: push 0
        R.push(0x0); // 701205: push 0
        R.push(0x0); // 701207: push 0
        R.push(0x0); // 701209: push 0
        pc = 0x70120b; continue;
      case 0x70120b:
        R.push(0x4); // 70120b: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 70120d: mov ecx, esi
        R.call(0x6f9f90, { n: 6, thisEcx: true, calleeClean: true }); // 70120f: call 0x6f9f90
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 701214: test al, al
        if (R.zf) { pc = 0x70130d; continue; } // 701216: je 0x70130d
        pc = 0x70121c; continue;
      case 0x70121c:
        R.m.w8(((R.ebp) | 0) >>> 0, 0x3); // 70121c: mov byte ptr [ebp], 3
        pc = 0x701311; continue; // 701220: jmp 0x701311
      case 0x701225:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 701225: cmp al, 5
        R.m.w8(((R.ebp) | 0) >>> 0, 0x16); // 701227: mov byte ptr [ebp], 0x16
        if (!R.zf) { pc = 0x70124a; continue; } // 70122b: jne 0x70124a
        pc = 0x70122d; continue;
      case 0x70122d:
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 70122d: mov ecx, dword ptr [esp + 0x22c]
        R.edi = (R.pop()) | 0; // 701234: pop edi
        R.esi = (R.pop()) | 0; // 701235: pop esi
        R.ebp = (R.pop()) | 0; // 701236: pop ebp
        R.m.w16(((R.ecx) | 0) >>> 0, 0x1f81); // 701237: mov word ptr [ecx], 0x1f81
        R.eax = ((R.eax & 0xffff0000) | (((0xfc18) & 0xffff) << 0)) | 0; // 70123c: mov ax, 0xfc18
        R.ebx = (R.pop()) | 0; // 701240: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701241: add esp, 0x214
        return R.ret(2); // 701247: ret 8
      case 0x70124a:
        R.edx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 70124a: mov edx, dword ptr [esp + 0x22c]
        R.edi = (R.pop()) | 0; // 701251: pop edi
        R.esi = (R.pop()) | 0; // 701252: pop esi
        R.ebp = (R.pop()) | 0; // 701253: pop ebp
        R.m.w16(((R.edx) | 0) >>> 0, 0x1f81); // 701254: mov word ptr [edx], 0x1f81
        R.eax = ((R.eax & 0xffff0000) | (((0xfc18) & 0xffff) << 0)) | 0; // 701259: mov ax, 0xfc18
        R.ebx = (R.pop()) | 0; // 70125d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 70125e: add esp, 0x214
        return R.ret(2); // 701264: ret 8
      case 0x701267:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701267: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70126a: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70126c: mov al, byte ptr [esi + 0x103]
        if (!R.zf) { pc = 0x701292; continue; } // 701272: jne 0x701292
        pc = 0x701274; continue;
      case 0x701274:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 701274: cmp al, 0xb
        if (!R.zf) { pc = 0x701286; continue; } // 701276: jne 0x701286
        pc = 0x701278; continue;
      case 0x701278:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701278: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 70127e: cmp al, 3
        if (R.cL) { pc = 0x701286; continue; } // 701280: jl 0x701286
        pc = 0x701282; continue;
      case 0x701282:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 701282: cmp al, 5
        if (R.cLE) { pc = 0x7012bb; continue; } // 701284: jle 0x7012bb
        pc = 0x701286; continue;
      case 0x701286:
        R.push(0x0); // 701286: push 0
        R.push(0x0); // 701288: push 0
        R.push(0x0); // 70128a: push 0
        R.push(0x0); // 70128c: push 0
        R.push(0xb); // 70128e: push 0xb
        pc = 0x7012ae; continue; // 701290: jmp 0x7012ae
      case 0x701292:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 701292: test al, al
        if (!R.zf) { pc = 0x7012a4; continue; } // 701294: jne 0x7012a4
        pc = 0x701296; continue;
      case 0x701296:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701296: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 70129c: cmp al, 3
        if (R.cL) { pc = 0x7012a4; continue; } // 70129e: jl 0x7012a4
        pc = 0x7012a0; continue;
      case 0x7012a0:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 7012a0: cmp al, 5
        if (R.cLE) { pc = 0x7012bb; continue; } // 7012a2: jle 0x7012bb
        pc = 0x7012a4; continue;
      case 0x7012a4:
        R.push(0x0); // 7012a4: push 0
        R.push(0x0); // 7012a6: push 0
        R.push(0x0); // 7012a8: push 0
        R.push(0x0); // 7012aa: push 0
        R.push(0x0); // 7012ac: push 0
        pc = 0x7012ae; continue;
      case 0x7012ae:
        R.push(0x4); // 7012ae: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 7012b0: mov ecx, esi
        R.call(0x6f9f90, { n: 6, thisEcx: true, calleeClean: true }); // 7012b2: call 0x6f9f90
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7012b7: test al, al
        if (R.zf) { pc = 0x7012fa; continue; } // 7012b9: je 0x7012fa
        pc = 0x7012bb; continue;
      case 0x7012bb:
        R.eax = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 7012bb: movsx eax, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x150) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7012c0: mov cx, word ptr [esi + 0x150]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7012c7: lea edx, [eax + eax*4]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7012ca: movsx ecx, cx
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 7012cd: lea eax, [eax + edx*2]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 7012d0: lea edx, [ecx + eax*2]
        R.push((R.edx >>> 0)); // 7012d3: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7012d4: call 0x90cfc0
        R.edi = ((R.eax >>> 0)) | 0; // 7012d9: mov edi, eax
        R.m.w8(((R.ebp) | 0) >>> 0, 0x1b); // 7012db: mov byte ptr [ebp], 0x1b
        R.eax = (((R.m.u16(((R.esi + 0x14a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7012df: movsx eax, word ptr [esi + 0x14a]
        R.push((R.eax >>> 0)); // 7012e6: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7012e7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7012ec: add esp, 8
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 7012ef: cmp ax, di
        if (R.cLE) { pc = 0x701311; continue; } // 7012f2: jle 0x701311
        pc = 0x7012f4; continue;
      case 0x7012f4:
        R.m.w8(((R.ebp) | 0) >>> 0, 0x18); // 7012f4: mov byte ptr [ebp], 0x18
        pc = 0x701311; continue; // 7012f8: jmp 0x701311
      case 0x7012fa:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7012fa: mov ecx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0), 0x3, 8); // 701300: cmp byte ptr [ecx + 0x8ea9], 3
        if (!R.zf) { pc = 0x701fbe; continue; } // 701307: jne 0x701fbe
        pc = 0x70130d; continue;
      case 0x70130d:
        R.m.w8(((R.ebp) | 0) >>> 0, 0x5); // 70130d: mov byte ptr [ebp], 5
        pc = 0x701311; continue;
      case 0x701311:
        R.edi = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 701311: mov edi, dword ptr [esp + 0x228]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701318: mov al, byte ptr [edi]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 70131a: cmp al, 0xff
        if (!R.zf) { pc = 0x7013a3; continue; } // 70131c: jne 0x7013a3
        pc = 0x701322; continue;
      case 0x701322:
        R.push(0xffffffff); // 701322: push -1
        R.push(0xa160d8); // 701324: push 0xa160d8
        R.push(0xde1f64); // 701329: push 0xde1f64
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 70132e: call 0x944c9f
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 701333: lea edx, [esp + 0x30]
        R.eax = (((R.esp + 0x130) | 0)) | 0; // 701337: lea eax, [esp + 0x130]
        R.push((R.edx >>> 0)); // 70133e: push edx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 70133f: xor ebx, ebx
        R.push((R.eax >>> 0)); // 701341: push eax
        R.push((R.ebx >>> 0)); // 701342: push ebx
        R.push((R.ebx >>> 0)); // 701343: push ebx
        R.push(0xa16058); // 701344: push 0xa16058
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 701349: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 70134e: add esp, 0x20
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 701351: lea ecx, [esp + 0x24]
        R.edx = (((R.esp + 0x124) | 0)) | 0; // 701355: lea edx, [esp + 0x124]
        R.push(0x2c44); // 70135c: push 0x2c44
        R.push((R.ecx >>> 0)); // 701361: push ecx
        R.push((R.edx >>> 0)); // 701362: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 701363: call 0x90d130
        R.push((R.eax >>> 0)); // 701368: push eax
        R.push(0x9870e8); // 701369: push 0x9870e8
        R.push(0xae24d0); // 70136e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 701373: call 0x944c9f
        R.push((R.ebx >>> 0)); // 701378: push ebx
        R.push(0xae24d0); // 701379: push 0xae24d0
        R.push(0x9870e0); // 70137e: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 701383: call 0x5e8290
        R.push(0x32); // 701388: push 0x32
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 70138a: mov dword ptr [0xb67a34], ebx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701390: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 701395: add esp, 0x28
        R.edi = ((R.eax >>> 0)) | 0; // 701398: mov edi, eax
        R.m.w16(((R.esi + 0x39) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 70139a: mov word ptr [esi + 0x39], bx
        pc = 0x701711; continue; // 70139e: jmp 0x701711
      case 0x7013a3:
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 7013a3: fld dword ptr [esi + 0x4d]
        R.sub(((R.eax >>> 0) & 0xff), 0x3a, 8); // 7013a6: cmp al, 0x3a
        if (!R.zf) { pc = 0x701479; continue; } // 7013a8: jne 0x701479
        pc = 0x7013ae; continue;
      case 0x7013ae:
        R.ftol(); // 7013ae: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7013b3: movsx ecx, ax
        R.eax = (0x2710) | 0; // 7013b6: mov eax, 0x2710
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7013bb: sub eax, ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 7013bd: mov ecx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 7013bf: imul ecx, eax
        R.eax = (0x14f8b589) | 0; // 7013c2: mov eax, 0x14f8b589
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7013c7: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0xc, 32)) | 0; // 7013c9: sar edx, 0xc
        R.eax = ((R.edx >>> 0)) | 0; // 7013cc: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 7013ce: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7013d1: add edx, eax
        R.push((R.edx >>> 0)); // 7013d3: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7013d4: call 0x90cfc0
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7013d9: movsx ecx, ax
        R.eax = (0x66666667) | 0; // 7013dc: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7013e1: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 7013e3: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 7013e5: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 7013e7: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7013ea: add edx, ecx
        R.ebp = ((R.edx >>> 0)) | 0; // 7013ec: mov ebp, edx
        R.push((R.ebp >>> 0)); // 7013ee: push ebp
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7013ef: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 7013f4: mov ecx, eax
        R.eax = (((R.m.u16(((R.esi + 0x29) | 0) >>> 0)) << 16 >> 16)) | 0; // 7013f6: movsx eax, word ptr [esi + 0x29]
        R.edx = R.eax < 0 ? -1 : 0; // 7013fa: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7013fb: sub eax, edx
        R.edi = ((R.eax >>> 0)) | 0; // 7013fd: mov edi, eax
        R.eax = (0x66666667) | 0; // 7013ff: mov eax, 0x66666667
        R.edi = (R.sar((R.edi >>> 0), 0x1, 32)) | 0; // 701404: sar edi, 1
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 701406: sub edi, ecx
        R.ecx = (((R.m.u16(((R.esi + 0x19c) | 0) >>> 0)) << 16 >> 16)) | 0; // 701408: movsx ecx, word ptr [esi + 0x19c]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70140f: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 701411: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 701413: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 701415: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 701418: add edx, eax
        R.push((R.edx >>> 0)); // 70141a: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70141b: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 701420: mov edx, dword ptr [esp + 0x234]
        R.ecx = (((R.edi + R.eax + 0xd2) | 0)) | 0; // 701427: lea ecx, [edi + eax + 0xd2]
        R.m.w16(((R.esi + 0x39) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 70142e: mov word ptr [esi + 0x39], cx
        R.eax = (0x66666667) | 0; // 701432: mov eax, 0x66666667
        R.ecx = (((R.m.u16(((R.esi + 0x19c) | 0) >>> 0)) << 16 >> 16)) | 0; // 701437: movsx ecx, word ptr [esi + 0x19c]
        R.edi = (((R.m.u8(((R.edx) | 0) >>> 0)) << 24 >> 24)) | 0; // 70143e: movsx edi, byte ptr [edx]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 701441: imul ecx
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + R.edi * 2 + 0x11a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 701443: mov di, word ptr [esi + edi*2 + 0x11a]
        R.push(0xa); // 70144b: push 0xa
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 70144d: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 70144f: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 701451: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 701454: add edx, eax
        R.edi = ((R.edi & 0xffff0000) | (((R.add(((R.edi >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 701456: add di, dx
        R.edi = (R.sub((R.edi >>> 0), (R.ebp >>> 0), 32)) | 0; // 701459: sub edi, ebp
        R.edi = ((R.edi & 0xffff0000) | (((R.add(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esi + 0x29) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 70145b: add di, word ptr [esi + 0x29]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70145f: call 0x90cfc0
        R.push(0xa); // 701464: push 0xa
        R.ebx = ((R.eax >>> 0)) | 0; // 701466: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701468: call 0x90cfc0
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 70146d: sub ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 70146f: add esp, 0x14
        R.edi = (R.add((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 701472: add edi, ebx
        pc = 0x701711; continue; // 701474: jmp 0x701711
      case 0x701479:
        R.ftol(); // 701479: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70147e: movsx ecx, ax
        R.eax = (0x2710) | 0; // 701481: mov eax, 0x2710
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 701486: sub eax, ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 701488: mov ecx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 70148a: imul ecx, eax
        R.eax = (0x14f8b589) | 0; // 70148d: mov eax, 0x14f8b589
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 701492: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0xc, 32)) | 0; // 701494: sar edx, 0xc
        R.eax = ((R.edx >>> 0)) | 0; // 701497: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 701499: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 70149c: add edx, eax
        R.push((R.edx >>> 0)); // 70149e: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70149f: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 7014a4: mov ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7014a6: mov al, byte ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7014a8: add esp, 4
        R.sub(((R.eax >>> 0) & 0xff), 0x35, 8); // 7014ab: cmp al, 0x35
        if (R.zf) { pc = 0x7014c7; continue; } // 7014ad: je 0x7014c7
        pc = 0x7014af; continue;
      case 0x7014af:
        R.eax = (((R.m.u16(((R.esi + 0x29) | 0) >>> 0)) << 16 >> 16)) | 0; // 7014af: movsx eax, word ptr [esi + 0x29]
        R.edx = R.eax < 0 ? -1 : 0; // 7014b3: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7014b4: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 7014b6: sar eax, 1
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x19c) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 7014b8: add ax, word ptr [esi + 0x19c]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7014bf: sub eax, ecx
        R.m.w16(((R.esi + 0x39) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7014c1: mov word ptr [esi + 0x39], ax
        pc = 0x7014cd; continue; // 7014c5: jmp 0x7014cd
      case 0x7014c7:
        R.m.w16(((R.esi + 0x39) | 0) >>> 0, 0x0); // 7014c7: mov word ptr [esi + 0x39], 0
        pc = 0x7014cd; continue;
      case 0x7014cd:
        R.edi = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 7014cd: mov edi, dword ptr [esp + 0x228]
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7014d4: movsx eax, cx
        R.edx = (((R.m.u8(((R.edi) | 0) >>> 0)) << 24 >> 24)) | 0; // 7014d7: movsx edx, byte ptr [edi]
        R.push((R.eax >>> 0)); // 7014da: push eax
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + R.edx * 2 + 0x11a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7014db: mov bp, word ptr [esi + edx*2 + 0x11a]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7014e3: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.esi + 0x19c) | 0) >>> 0)) << 16 >> 16)) | 0; // 7014e8: movsx ecx, word ptr [esi + 0x19c]
        R.push((R.ecx >>> 0)); // 7014ef: push ecx
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 7014f0: sub ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7014f2: call 0x90cfc0
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 7014f7: add ebp, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7014f9: mov al, byte ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7014fb: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 7014fe: cmp al, 5
        if (!R.zf) { pc = 0x7016a0; continue; } // 701500: jne 0x7016a0
        pc = 0x701506; continue;
      case 0x701506:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 701506: mov edx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.edx + 0x8ea9) | 0) >>> 0), 0x4, 8); // 70150c: cmp byte ptr [edx + 0x8ea9], 4
        if (!R.zf) { pc = 0x7015d2; continue; } // 701513: jne 0x7015d2
        pc = 0x701519; continue;
      case 0x701519:
        R.fpush(R.f32(((R.esi + 0x79) | 0))); // 701519: fld dword ptr [esi + 0x79]
        R.fcom(R.st[0], 15.0); R.fpop(); // 70151c: fcomp dword ptr [0x96b020]
        R.m.w16(((R.esi + 0x39) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x39) | 0) >>> 0), 0xfed4, 16)); // 701522: add word ptr [esi + 0x39], 0xfed4
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 701528: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 70152a: test ah, 1
        if (R.zf) { pc = 0x70154e; continue; } // 70152d: je 0x70154e
        pc = 0x70152f; continue;
      case 0x70152f:
        R.fpush(R.f32(((R.esi + 0x79) | 0))); // 70152f: fld dword ptr [esi + 0x79]
        R.st[0] = R.st[0] * 667.0; // 701532: fmul dword ptr [0x96d7e0]
        R.st[0] = R.st[0] - 10000.0; // 701538: fsub dword ptr [0x96d1b0]
        R.ftol(); // 70153e: call 0x945640
        R.push((R.eax >>> 0)); // 701543: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701544: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 701549: add esp, 4
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 70154c: add ebp, eax
        pc = 0x70154e; continue;
      case 0x70154e:
        R.fpush(R.f32(((R.esi + 0x81) | 0))); // 70154e: fld dword ptr [esi + 0x81]
        R.fcom(R.st[0], 15.0); R.fpop(); // 701554: fcomp dword ptr [0x96b020]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 70155a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 70155c: test ah, 1
        if (R.zf) { pc = 0x701583; continue; } // 70155f: je 0x701583
        pc = 0x701561; continue;
      case 0x701561:
        R.fpush(R.f32(((R.esi + 0x81) | 0))); // 701561: fld dword ptr [esi + 0x81]
        R.st[0] = R.st[0] * 667.0; // 701567: fmul dword ptr [0x96d7e0]
        R.st[0] = R.st[0] - 10000.0; // 70156d: fsub dword ptr [0x96d1b0]
        R.ftol(); // 701573: call 0x945640
        R.push((R.eax >>> 0)); // 701578: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701579: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70157e: add esp, 4
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 701581: add ebp, eax
        pc = 0x701583; continue;
      case 0x701583:
        R.fpush(R.f32(((R.esi + 0xe5) | 0))); // 701583: fld dword ptr [esi + 0xe5]
        R.fcom(R.st[0], 15.0); R.fpop(); // 701589: fcomp dword ptr [0x96b020]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 70158f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 701591: test ah, 1
        if (R.zf) { pc = 0x7015b8; continue; } // 701594: je 0x7015b8
        pc = 0x701596; continue;
      case 0x701596:
        R.fpush(R.f32(((R.esi + 0xe5) | 0))); // 701596: fld dword ptr [esi + 0xe5]
        R.st[0] = R.st[0] * 667.0; // 70159c: fmul dword ptr [0x96d7e0]
        R.st[0] = R.st[0] - 10000.0; // 7015a2: fsub dword ptr [0x96d1b0]
        R.ftol(); // 7015a8: call 0x945640
        R.push((R.eax >>> 0)); // 7015ad: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7015ae: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7015b3: add esp, 4
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 7015b6: add ebp, eax
        pc = 0x7015b8; continue;
      case 0x7015b8:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 7015b8: movsx ax, byte ptr [esi + 0x109]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7015c0: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7015c3: lea eax, [eax + eax*4]
        R.ebp = (((R.ebp + R.eax * 2 + -0x190) | 0)) | 0; // 7015c6: lea ebp, [ebp + eax*2 - 0x190]
        pc = 0x7016f7; continue; // 7015cd: jmp 0x7016f7
      case 0x7015d2:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 7015d2: cmp al, 5
        if (!R.zf) { pc = 0x7016a0; continue; } // 7015d4: jne 0x7016a0
        pc = 0x7015da; continue;
      case 0x7015da:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7015da: mov ecx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0), 0x3, 8); // 7015e0: cmp byte ptr [ecx + 0x8ea9], 3
        if (!R.zf) { pc = 0x7016a0; continue; } // 7015e7: jne 0x7016a0
        pc = 0x7015ed; continue;
      case 0x7015ed:
        R.fpush(R.f32(((R.esi + 0x79) | 0))); // 7015ed: fld dword ptr [esi + 0x79]
        R.fcom(R.st[0], 15.0); R.fpop(); // 7015f0: fcomp dword ptr [0x96b020]
        R.m.w16(((R.esi + 0x39) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x39) | 0) >>> 0), 0xff06, 16)); // 7015f6: add word ptr [esi + 0x39], 0xff06
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7015fc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7015fe: test ah, 1
        if (R.zf) { pc = 0x701622; continue; } // 701601: je 0x701622
        pc = 0x701603; continue;
      case 0x701603:
        R.fpush(R.f32(((R.esi + 0x79) | 0))); // 701603: fld dword ptr [esi + 0x79]
        R.st[0] = R.st[0] * 667.0; // 701606: fmul dword ptr [0x96d7e0]
        R.st[0] = R.st[0] - 10000.0; // 70160c: fsub dword ptr [0x96d1b0]
        R.ftol(); // 701612: call 0x945640
        R.push((R.eax >>> 0)); // 701617: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701618: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70161d: add esp, 4
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 701620: add ebp, eax
        pc = 0x701622; continue;
      case 0x701622:
        R.fpush(R.f32(((R.esi + 0x81) | 0))); // 701622: fld dword ptr [esi + 0x81]
        R.fcom(R.st[0], 15.0); R.fpop(); // 701628: fcomp dword ptr [0x96b020]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 70162e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 701630: test ah, 1
        if (R.zf) { pc = 0x701657; continue; } // 701633: je 0x701657
        pc = 0x701635; continue;
      case 0x701635:
        R.fpush(R.f32(((R.esi + 0x81) | 0))); // 701635: fld dword ptr [esi + 0x81]
        R.st[0] = R.st[0] * 667.0; // 70163b: fmul dword ptr [0x96d7e0]
        R.st[0] = R.st[0] - 10000.0; // 701641: fsub dword ptr [0x96d1b0]
        R.ftol(); // 701647: call 0x945640
        R.push((R.eax >>> 0)); // 70164c: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70164d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 701652: add esp, 4
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 701655: add ebp, eax
        pc = 0x701657; continue;
      case 0x701657:
        R.fpush(R.f32(((R.esi + 0xe5) | 0))); // 701657: fld dword ptr [esi + 0xe5]
        R.fcom(R.st[0], 15.0); R.fpop(); // 70165d: fcomp dword ptr [0x96b020]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 701663: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 701665: test ah, 1
        if (R.zf) { pc = 0x70168c; continue; } // 701668: je 0x70168c
        pc = 0x70166a; continue;
      case 0x70166a:
        R.fpush(R.f32(((R.esi + 0xe5) | 0))); // 70166a: fld dword ptr [esi + 0xe5]
        R.st[0] = R.st[0] * 667.0; // 701670: fmul dword ptr [0x96d7e0]
        R.st[0] = R.st[0] - 10000.0; // 701676: fsub dword ptr [0x96d1b0]
        R.ftol(); // 70167c: call 0x945640
        R.push((R.eax >>> 0)); // 701681: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701682: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 701687: add esp, 4
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 70168a: add ebp, eax
        pc = 0x70168c; continue;
      case 0x70168c:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 70168c: movsx ax, byte ptr [esi + 0x109]
        R.eax = (R.sub((R.eax >>> 0), 0xf, 32)) | 0; // 701694: sub eax, 0xf
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 701697: lea edx, [eax + eax*4]
        R.ebp = (((R.ebp + R.edx * 4) | 0)) | 0; // 70169a: lea ebp, [ebp + edx*4]
        pc = 0x7016f7; continue; // 70169e: jmp 0x7016f7
      case 0x7016a0:
        R.sub(((R.eax >>> 0) & 0xff), 0x39, 8); // 7016a0: cmp al, 0x39
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7016a2: mov eax, dword ptr [esi + 0x19e]
        if (!R.zf) { pc = 0x7016db; continue; } // 7016a8: jne 0x7016db
        pc = 0x7016aa; continue;
      case 0x7016aa:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7016aa: mov al, byte ptr [eax + 0x8ea9]
        R.edx = (0x3) | 0; // 7016b0: mov edx, 3
        R.fpush(R.f32(((R.esi + 0x79) | 0))); // 7016b5: fld dword ptr [esi + 0x79]
        R.st[0] = R.st[0] * 7.5; // 7016b8: fmul qword ptr [0x968eb0]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7016be: movsx ecx, al
        R.st[0] = 200.0 - R.st[0]; // 7016c1: fsubr qword ptr [0x96a648]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7016c7: sub edx, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7016c9: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7016cd: fild dword ptr [esp + 0x14]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 7016d1: fmulp st(1)
        R.ftol(); // 7016d3: call 0x945640
        R.push((R.eax >>> 0)); // 7016d8: push eax
        pc = 0x7016e9; continue; // 7016d9: jmp 0x7016e9
      case 0x7016db:
        R.sub(R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0), 0x3, 8); // 7016db: cmp byte ptr [eax + 0x8ea9], 3
        if (!R.zf) { pc = 0x7016f7; continue; } // 7016e2: jne 0x7016f7
        pc = 0x7016e4; continue;
      case 0x7016e4:
        R.push(0x190); // 7016e4: push 0x190
        pc = 0x7016e9; continue;
      case 0x7016e9:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7016e9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7016ee: add esp, 4
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 7016f1: sub ebp, eax
        R.m.w16(((R.esi + 0x39) | 0) >>> 0, R.sub(R.m.u16(((R.esi + 0x39) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 7016f3: sub word ptr [esi + 0x39], ax
        pc = 0x7016f7; continue;
      case 0x7016f7:
        R.ecx = (((R.m.u16(((R.esi + 0x29) | 0) >>> 0)) << 16 >> 16)) | 0; // 7016f7: movsx ecx, word ptr [esi + 0x29]
        R.push((R.ecx >>> 0)); // 7016fb: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7016fc: call 0x90cfc0
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 701701: movsx edx, bp
        R.push((R.edx >>> 0)); // 701704: push edx
        R.edi = ((R.eax >>> 0)) | 0; // 701705: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701707: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 70170c: add esp, 8
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 70170f: add edi, eax
        pc = 0x701711; continue;
      case 0x701711:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701711: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 701717: cmp al, 3
        if (R.cL) { pc = 0x701723; continue; } // 701719: jl 0x701723
        pc = 0x70171b; continue;
      case 0x70171b:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 70171b: cmp al, 5
        if (R.cLE) { pc = 0x70183d; continue; } // 70171d: jle 0x70183d
        pc = 0x701723; continue;
      case 0x701723:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701723: mov cl, byte ptr [esi + 0x27]
        R.fpush(0.0); // 701726: fld dword ptr [0x968970]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70172c: test cl, cl
        if (!R.zf) { pc = 0x70175c; continue; } // 70172e: jne 0x70175c
        pc = 0x701730; continue;
      case 0x701730:
        R.ecx = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 701730: movsx ecx, byte ptr [esi + 0x103]
        R.fpop(); // 701737: fstp st(0)
        R.edx = (0xc) | 0; // 701739: mov edx, 0xc
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70173e: movsx eax, al
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 701741: sub edx, ecx
        R.ecx = (0x4) | 0; // 701743: mov ecx, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 701748: mov dword ptr [esp + 0x14], edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 70174c: sub ecx, eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 70174e: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 701752: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 701756: fild dword ptr [esp + 0x14]
        pc = 0x701785; continue; // 70175a: jmp 0x701785
      case 0x70175c:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 70175c: cmp cl, 1
        if (!R.zf) { pc = 0x70178d; continue; } // 70175f: jne 0x70178d
        pc = 0x701761; continue;
      case 0x701761:
        R.edx = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 701761: movsx edx, byte ptr [esi + 0x103]
        R.fpop(); // 701768: fstp st(0)
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70176a: movsx eax, al
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 70176d: inc edx
        R.ecx = (0x4) | 0; // 70176e: mov ecx, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 701773: mov dword ptr [esp + 0x14], edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 701777: sub ecx, eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 701779: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 70177d: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 701781: fild dword ptr [esp + 0x14]
        pc = 0x701785; continue;
      case 0x701785:
        R.st[0] = Math.abs(R.st[0]); // 701785: fabs 
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 701787: fxch st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 701789: fxch st(1)
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 70178b: fdivp st(1)
        pc = 0x70178d; continue;
      case 0x70178d:
        R.fpush(R.st[0]); // 70178d: fld st(0)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 70178f: fmulp st(1)
        R.fcom(R.st[0], 0.3); // 701791: fcom qword ptr [0x968e80]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 701797: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 701799: test ah, 1
        if (R.zf) { pc = 0x7017a3; continue; } // 70179c: je 0x7017a3
        pc = 0x70179e; continue;
      case 0x70179e:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x1); // 70179e: mov byte ptr [esp + 0x12], 1
        pc = 0x7017a3; continue;
      case 0x7017a3:
        R.st[0] = R.st[0] * 2160.0; // 7017a3: fmul dword ptr [0x96d7dc]
        R.st[0] = 740.0 - R.st[0]; // 7017a9: fsubr dword ptr [0x96d7d8]
        R.fpush(25.0); // 7017af: fld dword ptr [0x96af88]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7017b5: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7017b7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7017b9: test ah, 0x41
        if (!R.zf) { pc = 0x7017c6; continue; } // 7017bc: jne 0x7017c6
        pc = 0x7017be; continue;
      case 0x7017be:
        R.fpop(); // 7017be: fstp st(0)
        R.fpush(25.0); // 7017c0: fld dword ptr [0x96af88]
        pc = 0x7017c6; continue;
      case 0x7017c6:
        R.ftol(); // 7017c6: call 0x945640
        R.edx = ((R.eax >>> 0)) | 0; // 7017cb: mov edx, eax
        R.eax = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 7017cd: mov eax, dword ptr [esp + 0x228]
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x3a, 8); // 7017d4: cmp byte ptr [eax], 0x3a
        if (!R.zf) { pc = 0x7017ea; continue; } // 7017d7: jne 0x7017ea
        pc = 0x7017d9; continue;
      case 0x7017d9:
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7017d9: movsx ecx, dx
        R.eax = (0x55555556) | 0; // 7017dc: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7017e1: imul ecx
        R.ecx = ((R.edx >>> 0)) | 0; // 7017e3: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 7017e5: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7017e8: add edx, ecx
        pc = 0x7017ea; continue;
      case 0x7017ea:
        R.fpush(R.f32(((R.esi + 0xe5) | 0))); // 7017ea: fld dword ptr [esi + 0xe5]
        R.fcom(R.st[0], 1.0); R.fpop(); // 7017f0: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7017f6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7017f8: test ah, 1
        if (R.zf) { pc = 0x701805; continue; } // 7017fb: je 0x701805
        pc = 0x7017fd; continue;
      case 0x7017fd:
        R.fpush(1.0); // 7017fd: fld qword ptr [0x967890]
        pc = 0x70180b; continue; // 701803: jmp 0x70180b
      case 0x701805:
        R.fpush(R.f32(((R.esi + 0xe5) | 0))); // 701805: fld dword ptr [esi + 0xe5]
        pc = 0x70180b; continue;
      case 0x70180b:
        R.ebx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70180b: movsx ebx, dx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 70180e: mov dword ptr [esp + 0x14], ebx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 701812: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 5.0; // 701816: fmul qword ptr [0x9688a0]
        R.st[0] = R.st[0] / R.st[1]; // 70181c: fdiv st(1)
        R.ftol(); // 70181e: call 0x945640
        R.push((R.eax >>> 0)); // 701823: push eax
        R.fpop(); // 701824: fstp st(0)
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701826: call 0x90cfc0
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 70182b: sub edi, eax
        R.eax = ((R.ebx >>> 0)) | 0; // 70182d: mov eax, ebx
        R.edx = R.eax < 0 ? -1 : 0; // 70182f: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 701830: sub eax, edx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 701832: add esp, 4
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 701835: sar eax, 1
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 701837: neg eax
        R.m.w16(((R.esi + 0x39) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x39) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 701839: add word ptr [esi + 0x39], ax
        pc = 0x70183d; continue;
      case 0x70183d:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 70183d: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 2.2); R.fpop(); // 701841: fcomp qword ptr [0x96d7d0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 701847: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 701849: test ah, 0x41
        if (!R.zf) { pc = 0x70195c; continue; } // 70184c: jne 0x70195c
        pc = 0x701852; continue;
      case 0x701852:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701852: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 701855: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701857: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x70187b; continue; } // 70185d: jne 0x70187b
        pc = 0x70185f; continue;
      case 0x70185f:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 70185f: cmp al, 2
        if (R.cL) { pc = 0x701895; continue; } // 701861: jl 0x701895
        pc = 0x701863; continue;
      case 0x701863:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 701863: cmp al, 6
        if (!R.cLE) { pc = 0x701895; continue; } // 701865: jg 0x701895
        pc = 0x701867; continue;
      case 0x701867:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701867: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 70186d: cmp al, 0xa
        if (R.cL) { pc = 0x701895; continue; } // 70186f: jl 0x701895
        pc = 0x701871; continue;
      case 0x701871:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 701871: cmp al, 0xb
        if (R.cLE) { pc = 0x70195c; continue; } // 701873: jle 0x70195c
        pc = 0x701879; continue;
      case 0x701879:
        pc = 0x701895; continue; // 701879: jmp 0x701895
      case 0x70187b:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 70187b: cmp al, 2
        if (R.cL) { pc = 0x701895; continue; } // 70187d: jl 0x701895
        pc = 0x70187f; continue;
      case 0x70187f:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70187f: cmp al, 6
        if (!R.cLE) { pc = 0x701895; continue; } // 701881: jg 0x701895
        pc = 0x701883; continue;
      case 0x701883:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701883: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 701889: test al, al
        if (R.cL) { pc = 0x701895; continue; } // 70188b: jl 0x701895
        pc = 0x70188d; continue;
      case 0x70188d:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70188d: cmp al, 1
        if (R.cLE) { pc = 0x70195c; continue; } // 70188f: jle 0x70195c
        pc = 0x701895; continue;
      case 0x701895:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 701895: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 70189b: mov bl, 1
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70189d: test ecx, ecx
        if (R.zf) { pc = 0x701960; continue; } // 70189f: je 0x701960
        pc = 0x7018a5; continue;
      case 0x7018a5:
        R.edx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 7018a5: mov edx, dword ptr [esp + 0x228]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7018ac: mov al, byte ptr [edx]
        R.sub(((R.eax >>> 0) & 0xff), 0x17, 8); // 7018ae: cmp al, 0x17
        if (R.zf) { pc = 0x7018ff; continue; } // 7018b0: je 0x7018ff
        pc = 0x7018b2; continue;
      case 0x7018b2:
        R.sub(((R.eax >>> 0) & 0xff), 0x1a, 8); // 7018b2: cmp al, 0x1a
        if (R.zf) { pc = 0x7018ff; continue; } // 7018b4: je 0x7018ff
        pc = 0x7018b6; continue;
      case 0x7018b6:
        R.sub(((R.eax >>> 0) & 0xff), 0x1b, 8); // 7018b6: cmp al, 0x1b
        if (R.zf) { pc = 0x7018ff; continue; } // 7018b8: je 0x7018ff
        pc = 0x7018ba; continue;
      case 0x7018ba:
        R.sub(((R.eax >>> 0) & 0xff), 0x1d, 8); // 7018ba: cmp al, 0x1d
        if (R.zf) { pc = 0x7018ff; continue; } // 7018bc: je 0x7018ff
        pc = 0x7018be; continue;
      case 0x7018be:
        R.sub(((R.eax >>> 0) & 0xff), 0x16, 8); // 7018be: cmp al, 0x16
        if (!R.zf) { pc = 0x701960; continue; } // 7018c0: jne 0x701960
        pc = 0x7018c6; continue;
      case 0x7018c6:
        R.eax = (((R.m.u8(((R.ecx + 0x1) | 0) >>> 0)) << 24 >> 24)) | 0; // 7018c6: movsx eax, byte ptr [ecx + 1]
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 7018ca: sub eax, 2
        if (R.zf) { pc = 0x7018f1; continue; } // 7018cd: je 0x7018f1
        pc = 0x7018cf; continue;
      case 0x7018cf:
        R.eax = (R.sub((R.eax >>> 0), 0x1e, 32)) | 0; // 7018cf: sub eax, 0x1e
        if (!R.zf) { pc = 0x701960; continue; } // 7018d2: jne 0x701960
        pc = 0x7018d8; continue;
      case 0x7018d8:
        R.push(0x5); // 7018d8: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7018da: call 0x90cfc0
        R.push(0x5); // 7018df: push 5
        R.ebp = ((R.eax >>> 0)) | 0; // 7018e1: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7018e3: call 0x90cfc0
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 7018e8: sub ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7018ea: add esp, 8
        R.edi = (R.add((R.edi >>> 0), (R.ebp >>> 0), 32)) | 0; // 7018ed: add edi, ebp
        pc = 0x701960; continue; // 7018ef: jmp 0x701960
      case 0x7018f1:
        R.push(0x4); // 7018f1: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7018f3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7018f8: add esp, 4
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 7018fb: add edi, eax
        pc = 0x701960; continue; // 7018fd: jmp 0x701960
      case 0x7018ff:
        R.eax = (((R.m.u8(((R.ecx + 0x4756) | 0) >>> 0)) << 24 >> 24)) | 0; // 7018ff: movsx eax, byte ptr [ecx + 0x4756]
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 701906: sub eax, 2
        if (R.zf) { pc = 0x701943; continue; } // 701909: je 0x701943
        pc = 0x70190b; continue;
      case 0x70190b:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 70190b: dec eax
        if (R.zf) { pc = 0x70192a; continue; } // 70190c: je 0x70192a
        pc = 0x70190e; continue;
      case 0x70190e:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 70190e: dec eax
        if (!R.zf) { pc = 0x701960; continue; } // 70190f: jne 0x701960
        pc = 0x701911; continue;
      case 0x701911:
        R.push(0xf); // 701911: push 0xf
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701913: call 0x90cfc0
        R.push(0xa); // 701918: push 0xa
        R.ebp = ((R.eax >>> 0)) | 0; // 70191a: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70191c: call 0x90cfc0
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 701921: sub eax, ebp
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 701923: add esp, 8
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 701926: add edi, eax
        pc = 0x701960; continue; // 701928: jmp 0x701960
      case 0x70192a:
        R.push(0xa); // 70192a: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70192c: call 0x90cfc0
        R.push(0x5); // 701931: push 5
        R.ebp = ((R.eax >>> 0)) | 0; // 701933: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701935: call 0x90cfc0
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 70193a: sub eax, ebp
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 70193c: add esp, 8
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 70193f: add edi, eax
        pc = 0x701960; continue; // 701941: jmp 0x701960
      case 0x701943:
        R.push(0x5); // 701943: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701945: call 0x90cfc0
        R.push(0x2); // 70194a: push 2
        R.ebp = ((R.eax >>> 0)) | 0; // 70194c: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70194e: call 0x90cfc0
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 701953: sub eax, ebp
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 701955: add esp, 8
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 701958: add edi, eax
        pc = 0x701960; continue; // 70195a: jmp 0x701960
      case 0x70195c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x23) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70195c: mov bl, byte ptr [esp + 0x23]
        pc = 0x701960; continue;
      case 0x701960:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 701960: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.eax + 0x19e) | 0) >>> 0)) | 0; // 701964: mov ecx, dword ptr [eax + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70196a: test ecx, ecx
        if (R.zf) { pc = 0x70197a; continue; } // 70196c: je 0x70197a
        pc = 0x70196e; continue;
      case 0x70196e:
        R.push((R.eax >>> 0)); // 70196e: push eax
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70196f: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 701974: cmp ax, 1
        if (R.zf) { pc = 0x70198f; continue; } // 701978: je 0x70198f
        pc = 0x70197a; continue;
      case 0x70197a:
        R.push(0x1f4); // 70197a: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70197f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 701984: add esp, 4
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 701987: add edi, eax
        R.m.w16(((R.esi + 0x39) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x39) | 0) >>> 0), 0xfa, 16)); // 701989: add word ptr [esi + 0x39], 0xfa
        pc = 0x70198f; continue;
      case 0x70198f:
        R.ebp = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 70198f: mov ebp, dword ptr [esp + 0x228]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701996: mov al, byte ptr [ebp]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 701999: cmp al, 3
        if (R.zf) { pc = 0x7019a5; continue; } // 70199b: je 0x7019a5
        pc = 0x70199d; continue;
      case 0x70199d:
        R.sub(((R.eax >>> 0) & 0xff), 0x39, 8); // 70199d: cmp al, 0x39
        if (!R.zf) { pc = 0x701a4b; continue; } // 70199f: jne 0x701a4b
        pc = 0x7019a5; continue;
      case 0x7019a5:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 7019a5: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 1.0); R.fpop(); // 7019a9: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7019af: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7019b1: test ah, 1
        if (!R.zf) { pc = 0x701a4b; continue; } // 7019b4: jne 0x701a4b
        pc = 0x7019ba; continue;
      case 0x7019ba:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7019ba: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7019c0: test al, al
        if (R.zf) { pc = 0x7019c8; continue; } // 7019c2: je 0x7019c8
        pc = 0x7019c4; continue;
      case 0x7019c4:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 7019c4: cmp al, 0xb
        if (!R.zf) { pc = 0x7019dc; continue; } // 7019c6: jne 0x7019dc
        pc = 0x7019c8; continue;
      case 0x7019c8:
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 7019c8: movsx eax, byte ptr [esi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 7019cf: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 7019d2: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7019d3: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7019d5: sub eax, edx
        R.sub((R.eax >>> 0), 0x1, 32); // 7019d7: cmp eax, 1
        if (R.zf) { pc = 0x701a4b; continue; } // 7019da: je 0x701a4b
        pc = 0x7019dc; continue;
      case 0x7019dc:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 7019dc: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] + 2.0; // 7019e0: fadd qword ptr [0x968950]
        R.fpush(8.0); // 7019e6: fld qword ptr [0x968f10]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 7019ec: call 0x945ff0
        R.st[0] = R.st[0] * 0.3333333333333333; // 7019f1: fmul qword ptr [0x968a80]
        R.ftol(); // 7019f7: call 0x945640
        R.sub((R.eax >>> 0), 0x3a98, 32); // 7019fc: cmp eax, 0x3a98
        if (R.cLE) { pc = 0x701a08; continue; } // 701a01: jle 0x701a08
        pc = 0x701a03; continue;
      case 0x701a03:
        R.eax = (0x3a98) | 0; // 701a03: mov eax, 0x3a98
        pc = 0x701a08; continue;
      case 0x701a08:
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 701a08: test ax, ax
        if (!R.cL) { pc = 0x701a12; continue; } // 701a0b: jge 0x701a12
        pc = 0x701a0d; continue;
      case 0x701a0d:
        R.eax = (0x3a98) | 0; // 701a0d: mov eax, 0x3a98
        pc = 0x701a12; continue;
      case 0x701a12:
        R.sub(R.m.u8(((R.ebp) | 0) >>> 0), 0x3a, 8); // 701a12: cmp byte ptr [ebp], 0x3a
        if (!R.zf) { pc = 0x701a24; continue; } // 701a16: jne 0x701a24
        pc = 0x701a18; continue;
      case 0x701a18:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 701a18: movsx eax, ax
        R.edx = R.eax < 0 ? -1 : 0; // 701a1b: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x7, 32)) | 0; // 701a1c: and edx, 7
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 701a1f: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x3, 32)) | 0; // 701a21: sar eax, 3
        pc = 0x701a24; continue;
      case 0x701a24:
        R.ebp = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 701a24: movsx ebp, ax
        R.push((R.ebp >>> 0)); // 701a27: push ebp
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701a28: call 0x90cfc0
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 701a2d: sub edi, eax
        R.eax = ((R.ebp >>> 0)) | 0; // 701a2f: mov eax, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 701a31: cdq 
        R.ebp = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701a32: mov ebp, dword ptr [esp + 0x22c]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 701a39: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 701a3b: sar eax, 1
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 701a3d: neg eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 701a3f: add esp, 4
        R.m.w16(((R.esi + 0x39) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x39) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 701a42: add word ptr [esi + 0x39], ax
        pc = 0x701bb8; continue; // 701a46: jmp 0x701bb8
      case 0x701a4b:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 701a4b: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 701a4f: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 701a55: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 701a57: test ah, 0x40
        if (R.zf) { pc = 0x701a6d; continue; } // 701a5a: je 0x701a6d
        pc = 0x701a5c; continue;
      case 0x701a5c:
        R.edi = (R.add((R.edi >>> 0), 0xc8, 32)) | 0; // 701a5c: add edi, 0xc8
        R.m.w16(((R.esi + 0x39) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x39) | 0) >>> 0), 0xc8, 16)); // 701a62: add word ptr [esi + 0x39], 0xc8
        pc = 0x701bb8; continue; // 701a68: jmp 0x701bb8
      case 0x701a6d:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 701a6d: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 1.0); R.fpop(); // 701a71: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 701a77: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 701a79: test ah, 0x40
        if (R.zf) { pc = 0x701a8b; continue; } // 701a7c: je 0x701a8b
        pc = 0x701a7e; continue;
      case 0x701a7e:
        R.edi = (R.add((R.edi >>> 0), 0x64, 32)) | 0; // 701a7e: add edi, 0x64
        R.m.w16(((R.esi + 0x39) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x39) | 0) >>> 0), 0x64, 16)); // 701a81: add word ptr [esi + 0x39], 0x64
        pc = 0x701bb8; continue; // 701a86: jmp 0x701bb8
      case 0x701a8b:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 701a8b: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 1.5); R.fpop(); // 701a8f: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 701a95: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 701a97: test ah, 0x41
        if (!R.zf) { pc = 0x701bb8; continue; } // 701a9a: jne 0x701bb8
        pc = 0x701aa0; continue;
      case 0x701aa0:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 701aa0: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.6; // 701aa4: fmul qword ptr [0x968e48]
        R.st[0] = R.st[0] + 1.5; // 701aaa: fadd qword ptr [0x968940]
        R.fpush(7.0); // 701ab0: fld qword ptr [0x968988]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 701ab6: call 0x945ff0
        R.ftol(); // 701abb: call 0x945640
        R.ecx = ((R.eax >>> 0)) | 0; // 701ac0: mov ecx, eax
        R.sub((R.ecx >>> 0), 0x7530, 32); // 701ac2: cmp ecx, 0x7530
        if (R.cLE) { pc = 0x701acf; continue; } // 701ac8: jle 0x701acf
        pc = 0x701aca; continue;
      case 0x701aca:
        R.ecx = (0x7530) | 0; // 701aca: mov ecx, 0x7530
        pc = 0x701acf; continue;
      case 0x701acf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701acf: mov al, byte ptr [ebp]
        R.sub(((R.eax >>> 0) & 0xff), 0x3a, 8); // 701ad2: cmp al, 0x3a
        if (!R.zf) { pc = 0x701b08; continue; } // 701ad4: jne 0x701b08
        pc = 0x701ad6; continue;
      case 0x701ad6:
        R.eax = (0x66666667) | 0; // 701ad6: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 701adb: imul ecx
        R.ecx = (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) << 24 >> 24)) | 0; // 701add: movsx ecx, byte ptr [esi + 0x109]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 701ae4: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 701ae8: fild dword ptr [esp + 0x14]
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 701aec: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 701aef: mov eax, edx
        R.st[0] = R.st[0] + R.f32(((R.esi + 0xb1) | 0)); // 701af1: fadd dword ptr [esi + 0xb1]
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 701af7: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 701afa: add edx, eax
        R.st[0] = R.st[0] * 0.025; // 701afc: fmul qword ptr [0x967878]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 701b02: mov dword ptr [esp + 0x1c], edx
        pc = 0x701b2f; continue; // 701b06: jmp 0x701b2f
      case 0x701b08:
        R.sub(((R.eax >>> 0) & 0xff), 0x35, 8); // 701b08: cmp al, 0x35
        if (!R.zf) { pc = 0x701b44; continue; } // 701b0a: jne 0x701b44
        pc = 0x701b0c; continue;
      case 0x701b0c:
        R.eax = (0x88888889) | 0; // 701b0c: mov eax, 0x88888889
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 701b11: imul ecx
        R.fpush(R.f32(((R.esi + 0xa1) | 0))); // 701b13: fld dword ptr [esi + 0xa1]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 701b19: add edx, ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 701b1b: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 701b1e: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 701b20: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 701b23: add edx, eax
        R.st[0] = R.st[0] * 0.05; // 701b25: fmul qword ptr [0x967888]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 701b2b: mov dword ptr [esp + 0x1c], edx
        pc = 0x701b2f; continue;
      case 0x701b2f:
        R.st[0] = 1.0 - R.st[0]; // 701b2f: fsubr qword ptr [0x967890]
        R.fcom(R.st[0], 0.2); // 701b35: fcom qword ptr [0x968918]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 701b3b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 701b3d: test ah, 1
        if (R.zf) { pc = 0x701b87; continue; } // 701b40: je 0x701b87
        pc = 0x701b42; continue;
      case 0x701b42:
        pc = 0x701b7f; continue; // 701b42: jmp 0x701b7f
      case 0x701b44:
        R.eax = ((R.ecx >>> 0)) | 0; // 701b44: mov eax, ecx
        R.ecx = (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) << 24 >> 24)) | 0; // 701b46: movsx ecx, byte ptr [esi + 0x109]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 701b4d: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 701b51: fild dword ptr [esp + 0x14]
        R.edx = R.eax < 0 ? -1 : 0; // 701b55: cdq 
        R.st[0] = R.st[0] + R.f32(((R.esi + 0xb1) | 0)); // 701b56: fadd dword ptr [esi + 0xb1]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 701b5c: sub eax, edx
        R.edx = ((R.eax >>> 0)) | 0; // 701b5e: mov edx, eax
        R.st[0] = R.st[0] * 0.025; // 701b60: fmul qword ptr [0x967878]
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 701b66: sar edx, 1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 701b68: mov dword ptr [esp + 0x1c], edx
        R.st[0] = 1.0 - R.st[0]; // 701b6c: fsubr qword ptr [0x967890]
        R.fcom(R.st[0], 0.2); // 701b72: fcom qword ptr [0x968918]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 701b78: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 701b7a: test ah, 1
        if (R.zf) { pc = 0x701b87; continue; } // 701b7d: je 0x701b87
        pc = 0x701b7f; continue;
      case 0x701b7f:
        R.fpop(); // 701b7f: fstp st(0)
        R.fpush(0.2); // 701b81: fld qword ptr [0x968918]
        pc = 0x701b87; continue;
      case 0x701b87:
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 701b87: fild dword ptr [esp + 0x1c]
        R.eax = ((R.edx >>> 0)) | 0; // 701b8b: mov eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 701b8d: cdq 
        R.st[0] = R.st[0] * R.st[1]; // 701b8e: fmul st(1)
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 701b90: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 701b92: sar eax, 1
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 701b94: neg eax
        R.m.w16(((R.esi + 0x39) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x39) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 701b96: add word ptr [esi + 0x39], ax
        R.ftol(); // 701b9a: call 0x945640
        R.sub((R.eax >>> 0), 0x7530, 32); // 701b9f: cmp eax, 0x7530
        R.fpop(); // 701ba4: fstp st(0)
        if (R.cLE) { pc = 0x701bad; continue; } // 701ba6: jle 0x701bad
        pc = 0x701ba8; continue;
      case 0x701ba8:
        R.eax = (0x7530) | 0; // 701ba8: mov eax, 0x7530
        pc = 0x701bad; continue;
      case 0x701bad:
        R.push((R.eax >>> 0)); // 701bad: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701bae: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 701bb3: add esp, 4
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 701bb6: sub edi, eax
        pc = 0x701bb8; continue;
      case 0x701bb8:
        R.eax = (((R.m.u8(((R.ebp) | 0) >>> 0)) << 24 >> 24)) | 0; // 701bb8: movsx eax, byte ptr [ebp]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffd, 32)) | 0; // 701bbc: add eax, -3
        R.sub((R.eax >>> 0), 0x37, 32); // 701bbf: cmp eax, 0x37
        if (!R.cBE) { pc = 0x701fa2; continue; } // 701bc2: ja 0x701fa2
        pc = 0x701bc8; continue;
      case 0x701bc8:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 701bc8: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_702018_1u, 0x702018, 1, ((R.eax + 0x702018) | 0))) & 0xff) << 0)) | 0; // 701bca: mov dl, byte ptr [eax + 0x702018]
        pc = [0x701db5, 0x701d6a, 0x701bf3, 0x701e96, 0x701e00, 0x701e4b, 0x701c3e, 0x701c89, 0x701cd4, 0x701d1f, 0x701f2c, 0x701ee1, 0x701bd7, 0x701fa2][R.edx >>> 0]; continue; // 701bd0: jmp dword ptr [edx*4 + 0x701fe0]
      case 0x701bd7:
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701bd7: mov eax, dword ptr [esp + 0x22c]
        R.m.w16(((R.eax) | 0) >>> 0, 0x1f9d); // 701bde: mov word ptr [eax], 0x1f9d
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701be3: mov ax, di
        R.edi = (R.pop()) | 0; // 701be6: pop edi
        R.esi = (R.pop()) | 0; // 701be7: pop esi
        R.ebp = (R.pop()) | 0; // 701be8: pop ebp
        R.ebx = (R.pop()) | 0; // 701be9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701bea: add esp, 0x214
        return R.ret(2); // 701bf0: ret 8
      case 0x701bf3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701bf3: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 701bf7: test al, al
        if (R.zf) { pc = 0x701c17; continue; } // 701bf9: je 0x701c17
        pc = 0x701bfb; continue;
      case 0x701bfb:
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701bfb: mov ecx, dword ptr [esp + 0x22c]
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701c02: mov ax, di
        R.edi = (R.pop()) | 0; // 701c05: pop edi
        R.esi = (R.pop()) | 0; // 701c06: pop esi
        R.ebp = (R.pop()) | 0; // 701c07: pop ebp
        R.m.w16(((R.ecx) | 0) >>> 0, 0x1fb0); // 701c08: mov word ptr [ecx], 0x1fb0
        R.ebx = (R.pop()) | 0; // 701c0d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701c0e: add esp, 0x214
        return R.ret(2); // 701c14: ret 8
      case 0x701c17:
        R.edx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701c17: mov edx, dword ptr [esp + 0x22c]
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701c1e: mov ax, di
        R.ebx = ((R.ebx & 0xffffff00) | (((R.neg(((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 701c21: neg bl
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 701c23: sbb ebx, ebx
        R.edi = (R.pop()) | 0; // 701c25: pop edi
        R.ebx = (R.logic((R.ebx >>> 0) & 0x1c, 32)) | 0; // 701c26: and ebx, 0x1c
        R.esi = (R.pop()) | 0; // 701c29: pop esi
        R.ebx = (R.add((R.ebx >>> 0), 0x1f86, 32)) | 0; // 701c2a: add ebx, 0x1f86
        R.ebp = (R.pop()) | 0; // 701c30: pop ebp
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 701c31: mov word ptr [edx], bx
        R.ebx = (R.pop()) | 0; // 701c34: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701c35: add esp, 0x214
        return R.ret(2); // 701c3b: ret 8
      case 0x701c3e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701c3e: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 701c42: test al, al
        if (R.zf) { pc = 0x701c62; continue; } // 701c44: je 0x701c62
        pc = 0x701c46; continue;
      case 0x701c46:
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701c46: mov eax, dword ptr [esp + 0x22c]
        R.m.w16(((R.eax) | 0) >>> 0, 0x1fb1); // 701c4d: mov word ptr [eax], 0x1fb1
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701c52: mov ax, di
        R.edi = (R.pop()) | 0; // 701c55: pop edi
        R.esi = (R.pop()) | 0; // 701c56: pop esi
        R.ebp = (R.pop()) | 0; // 701c57: pop ebp
        R.ebx = (R.pop()) | 0; // 701c58: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701c59: add esp, 0x214
        return R.ret(2); // 701c5f: ret 8
      case 0x701c62:
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701c62: mov ecx, dword ptr [esp + 0x22c]
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701c69: mov ax, di
        R.ebx = ((R.ebx & 0xffffff00) | (((R.neg(((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 701c6c: neg bl
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 701c6e: sbb ebx, ebx
        R.edi = (R.pop()) | 0; // 701c70: pop edi
        R.ebx = (R.logic((R.ebx >>> 0) & 0x1a, 32)) | 0; // 701c71: and ebx, 0x1a
        R.esi = (R.pop()) | 0; // 701c74: pop esi
        R.ebx = (R.add((R.ebx >>> 0), 0x1f89, 32)) | 0; // 701c75: add ebx, 0x1f89
        R.ebp = (R.pop()) | 0; // 701c7b: pop ebp
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 701c7c: mov word ptr [ecx], bx
        R.ebx = (R.pop()) | 0; // 701c7f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701c80: add esp, 0x214
        return R.ret(2); // 701c86: ret 8
      case 0x701c89:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701c89: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 701c8d: test al, al
        if (R.zf) { pc = 0x701cad; continue; } // 701c8f: je 0x701cad
        pc = 0x701c91; continue;
      case 0x701c91:
        R.edx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701c91: mov edx, dword ptr [esp + 0x22c]
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701c98: mov ax, di
        R.edi = (R.pop()) | 0; // 701c9b: pop edi
        R.esi = (R.pop()) | 0; // 701c9c: pop esi
        R.ebp = (R.pop()) | 0; // 701c9d: pop ebp
        R.m.w16(((R.edx) | 0) >>> 0, 0x1fb3); // 701c9e: mov word ptr [edx], 0x1fb3
        R.ebx = (R.pop()) | 0; // 701ca3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701ca4: add esp, 0x214
        return R.ret(2); // 701caa: ret 8
      case 0x701cad:
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701cad: mov eax, dword ptr [esp + 0x22c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.neg(((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 701cb4: neg bl
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 701cb6: sbb ebx, ebx
        R.ebx = (R.logic((R.ebx >>> 0) & 0x1a, 32)) | 0; // 701cb8: and ebx, 0x1a
        R.ebx = (R.add((R.ebx >>> 0), 0x1f8b, 32)) | 0; // 701cbb: add ebx, 0x1f8b
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 701cc1: mov word ptr [eax], bx
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701cc4: mov ax, di
        R.edi = (R.pop()) | 0; // 701cc7: pop edi
        R.esi = (R.pop()) | 0; // 701cc8: pop esi
        R.ebp = (R.pop()) | 0; // 701cc9: pop ebp
        R.ebx = (R.pop()) | 0; // 701cca: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701ccb: add esp, 0x214
        return R.ret(2); // 701cd1: ret 8
      case 0x701cd4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701cd4: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 701cd8: test al, al
        if (R.zf) { pc = 0x701cf8; continue; } // 701cda: je 0x701cf8
        pc = 0x701cdc; continue;
      case 0x701cdc:
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701cdc: mov ecx, dword ptr [esp + 0x22c]
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701ce3: mov ax, di
        R.edi = (R.pop()) | 0; // 701ce6: pop edi
        R.esi = (R.pop()) | 0; // 701ce7: pop esi
        R.ebp = (R.pop()) | 0; // 701ce8: pop ebp
        R.m.w16(((R.ecx) | 0) >>> 0, 0x1fb5); // 701ce9: mov word ptr [ecx], 0x1fb5
        R.ebx = (R.pop()) | 0; // 701cee: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701cef: add esp, 0x214
        return R.ret(2); // 701cf5: ret 8
      case 0x701cf8:
        R.edx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701cf8: mov edx, dword ptr [esp + 0x22c]
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701cff: mov ax, di
        R.ebx = ((R.ebx & 0xffffff00) | (((R.neg(((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 701d02: neg bl
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 701d04: sbb ebx, ebx
        R.edi = (R.pop()) | 0; // 701d06: pop edi
        R.ebx = (R.logic((R.ebx >>> 0) & 0x1a, 32)) | 0; // 701d07: and ebx, 0x1a
        R.esi = (R.pop()) | 0; // 701d0a: pop esi
        R.ebx = (R.add((R.ebx >>> 0), 0x1f8d, 32)) | 0; // 701d0b: add ebx, 0x1f8d
        R.ebp = (R.pop()) | 0; // 701d11: pop ebp
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 701d12: mov word ptr [edx], bx
        R.ebx = (R.pop()) | 0; // 701d15: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701d16: add esp, 0x214
        return R.ret(2); // 701d1c: ret 8
      case 0x701d1f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701d1f: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 701d23: test al, al
        if (R.zf) { pc = 0x701d43; continue; } // 701d25: je 0x701d43
        pc = 0x701d27; continue;
      case 0x701d27:
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701d27: mov eax, dword ptr [esp + 0x22c]
        R.m.w16(((R.eax) | 0) >>> 0, 0x1fb6); // 701d2e: mov word ptr [eax], 0x1fb6
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701d33: mov ax, di
        R.edi = (R.pop()) | 0; // 701d36: pop edi
        R.esi = (R.pop()) | 0; // 701d37: pop esi
        R.ebp = (R.pop()) | 0; // 701d38: pop ebp
        R.ebx = (R.pop()) | 0; // 701d39: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701d3a: add esp, 0x214
        return R.ret(2); // 701d40: ret 8
      case 0x701d43:
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701d43: mov ecx, dword ptr [esp + 0x22c]
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701d4a: mov ax, di
        R.ebx = ((R.ebx & 0xffffff00) | (((R.neg(((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 701d4d: neg bl
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 701d4f: sbb ebx, ebx
        R.edi = (R.pop()) | 0; // 701d51: pop edi
        R.ebx = (R.logic((R.ebx >>> 0) & 0x1a, 32)) | 0; // 701d52: and ebx, 0x1a
        R.esi = (R.pop()) | 0; // 701d55: pop esi
        R.ebx = (R.add((R.ebx >>> 0), 0x1f8e, 32)) | 0; // 701d56: add ebx, 0x1f8e
        R.ebp = (R.pop()) | 0; // 701d5c: pop ebp
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 701d5d: mov word ptr [ecx], bx
        R.ebx = (R.pop()) | 0; // 701d60: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701d61: add esp, 0x214
        return R.ret(2); // 701d67: ret 8
      case 0x701d6a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701d6a: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 701d6e: test al, al
        if (R.zf) { pc = 0x701d8e; continue; } // 701d70: je 0x701d8e
        pc = 0x701d72; continue;
      case 0x701d72:
        R.edx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701d72: mov edx, dword ptr [esp + 0x22c]
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701d79: mov ax, di
        R.edi = (R.pop()) | 0; // 701d7c: pop edi
        R.esi = (R.pop()) | 0; // 701d7d: pop esi
        R.ebp = (R.pop()) | 0; // 701d7e: pop ebp
        R.m.w16(((R.edx) | 0) >>> 0, 0x1fb7); // 701d7f: mov word ptr [edx], 0x1fb7
        R.ebx = (R.pop()) | 0; // 701d84: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701d85: add esp, 0x214
        return R.ret(2); // 701d8b: ret 8
      case 0x701d8e:
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701d8e: mov eax, dword ptr [esp + 0x22c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.neg(((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 701d95: neg bl
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 701d97: sbb ebx, ebx
        R.ebx = (R.logic((R.ebx >>> 0) & 0x18, 32)) | 0; // 701d99: and ebx, 0x18
        R.ebx = (R.add((R.ebx >>> 0), 0x1f91, 32)) | 0; // 701d9c: add ebx, 0x1f91
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 701da2: mov word ptr [eax], bx
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701da5: mov ax, di
        R.edi = (R.pop()) | 0; // 701da8: pop edi
        R.esi = (R.pop()) | 0; // 701da9: pop esi
        R.ebp = (R.pop()) | 0; // 701daa: pop ebp
        R.ebx = (R.pop()) | 0; // 701dab: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701dac: add esp, 0x214
        return R.ret(2); // 701db2: ret 8
      case 0x701db5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701db5: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 701db9: test al, al
        if (R.zf) { pc = 0x701dd9; continue; } // 701dbb: je 0x701dd9
        pc = 0x701dbd; continue;
      case 0x701dbd:
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701dbd: mov ecx, dword ptr [esp + 0x22c]
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701dc4: mov ax, di
        R.edi = (R.pop()) | 0; // 701dc7: pop edi
        R.esi = (R.pop()) | 0; // 701dc8: pop esi
        R.ebp = (R.pop()) | 0; // 701dc9: pop ebp
        R.m.w16(((R.ecx) | 0) >>> 0, 0x1fb8); // 701dca: mov word ptr [ecx], 0x1fb8
        R.ebx = (R.pop()) | 0; // 701dcf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701dd0: add esp, 0x214
        return R.ret(2); // 701dd6: ret 8
      case 0x701dd9:
        R.edx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701dd9: mov edx, dword ptr [esp + 0x22c]
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701de0: mov ax, di
        R.ebx = ((R.ebx & 0xffffff00) | (((R.neg(((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 701de3: neg bl
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 701de5: sbb ebx, ebx
        R.edi = (R.pop()) | 0; // 701de7: pop edi
        R.ebx = (R.logic((R.ebx >>> 0) & 0x18, 32)) | 0; // 701de8: and ebx, 0x18
        R.esi = (R.pop()) | 0; // 701deb: pop esi
        R.ebx = (R.add((R.ebx >>> 0), 0x1f92, 32)) | 0; // 701dec: add ebx, 0x1f92
        R.ebp = (R.pop()) | 0; // 701df2: pop ebp
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 701df3: mov word ptr [edx], bx
        R.ebx = (R.pop()) | 0; // 701df6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701df7: add esp, 0x214
        return R.ret(2); // 701dfd: ret 8
      case 0x701e00:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701e00: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 701e04: test al, al
        if (R.zf) { pc = 0x701e24; continue; } // 701e06: je 0x701e24
        pc = 0x701e08; continue;
      case 0x701e08:
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701e08: mov eax, dword ptr [esp + 0x22c]
        R.m.w16(((R.eax) | 0) >>> 0, 0x1fb9); // 701e0f: mov word ptr [eax], 0x1fb9
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701e14: mov ax, di
        R.edi = (R.pop()) | 0; // 701e17: pop edi
        R.esi = (R.pop()) | 0; // 701e18: pop esi
        R.ebp = (R.pop()) | 0; // 701e19: pop ebp
        R.ebx = (R.pop()) | 0; // 701e1a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701e1b: add esp, 0x214
        return R.ret(2); // 701e21: ret 8
      case 0x701e24:
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701e24: mov ecx, dword ptr [esp + 0x22c]
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701e2b: mov ax, di
        R.ebx = ((R.ebx & 0xffffff00) | (((R.neg(((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 701e2e: neg bl
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 701e30: sbb ebx, ebx
        R.edi = (R.pop()) | 0; // 701e32: pop edi
        R.ebx = (R.logic((R.ebx >>> 0) & 0x18, 32)) | 0; // 701e33: and ebx, 0x18
        R.esi = (R.pop()) | 0; // 701e36: pop esi
        R.ebx = (R.add((R.ebx >>> 0), 0x1f93, 32)) | 0; // 701e37: add ebx, 0x1f93
        R.ebp = (R.pop()) | 0; // 701e3d: pop ebp
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 701e3e: mov word ptr [ecx], bx
        R.ebx = (R.pop()) | 0; // 701e41: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701e42: add esp, 0x214
        return R.ret(2); // 701e48: ret 8
      case 0x701e4b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701e4b: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 701e4f: test al, al
        if (R.zf) { pc = 0x701e6f; continue; } // 701e51: je 0x701e6f
        pc = 0x701e53; continue;
      case 0x701e53:
        R.edx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701e53: mov edx, dword ptr [esp + 0x22c]
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701e5a: mov ax, di
        R.edi = (R.pop()) | 0; // 701e5d: pop edi
        R.esi = (R.pop()) | 0; // 701e5e: pop esi
        R.ebp = (R.pop()) | 0; // 701e5f: pop ebp
        R.m.w16(((R.edx) | 0) >>> 0, 0x1fba); // 701e60: mov word ptr [edx], 0x1fba
        R.ebx = (R.pop()) | 0; // 701e65: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701e66: add esp, 0x214
        return R.ret(2); // 701e6c: ret 8
      case 0x701e6f:
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701e6f: mov eax, dword ptr [esp + 0x22c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.neg(((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 701e76: neg bl
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 701e78: sbb ebx, ebx
        R.ebx = (R.logic((R.ebx >>> 0) & 0x16, 32)) | 0; // 701e7a: and ebx, 0x16
        R.ebx = (R.add((R.ebx >>> 0), 0x1f96, 32)) | 0; // 701e7d: add ebx, 0x1f96
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 701e83: mov word ptr [eax], bx
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701e86: mov ax, di
        R.edi = (R.pop()) | 0; // 701e89: pop edi
        R.esi = (R.pop()) | 0; // 701e8a: pop esi
        R.ebp = (R.pop()) | 0; // 701e8b: pop ebp
        R.ebx = (R.pop()) | 0; // 701e8c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701e8d: add esp, 0x214
        return R.ret(2); // 701e93: ret 8
      case 0x701e96:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701e96: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 701e9a: test al, al
        if (R.zf) { pc = 0x701eba; continue; } // 701e9c: je 0x701eba
        pc = 0x701e9e; continue;
      case 0x701e9e:
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701e9e: mov ecx, dword ptr [esp + 0x22c]
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701ea5: mov ax, di
        R.edi = (R.pop()) | 0; // 701ea8: pop edi
        R.esi = (R.pop()) | 0; // 701ea9: pop esi
        R.ebp = (R.pop()) | 0; // 701eaa: pop ebp
        R.m.w16(((R.ecx) | 0) >>> 0, 0x1fbb); // 701eab: mov word ptr [ecx], 0x1fbb
        R.ebx = (R.pop()) | 0; // 701eb0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701eb1: add esp, 0x214
        return R.ret(2); // 701eb7: ret 8
      case 0x701eba:
        R.edx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701eba: mov edx, dword ptr [esp + 0x22c]
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701ec1: mov ax, di
        R.ebx = ((R.ebx & 0xffffff00) | (((R.neg(((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 701ec4: neg bl
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 701ec6: sbb ebx, ebx
        R.edi = (R.pop()) | 0; // 701ec8: pop edi
        R.ebx = (R.logic((R.ebx >>> 0) & 0x14, 32)) | 0; // 701ec9: and ebx, 0x14
        R.esi = (R.pop()) | 0; // 701ecc: pop esi
        R.ebx = (R.add((R.ebx >>> 0), 0x1f99, 32)) | 0; // 701ecd: add ebx, 0x1f99
        R.ebp = (R.pop()) | 0; // 701ed3: pop ebp
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 701ed4: mov word ptr [edx], bx
        R.ebx = (R.pop()) | 0; // 701ed7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701ed8: add esp, 0x214
        return R.ret(2); // 701ede: ret 8
      case 0x701ee1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701ee1: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 701ee5: test al, al
        if (R.zf) { pc = 0x701f05; continue; } // 701ee7: je 0x701f05
        pc = 0x701ee9; continue;
      case 0x701ee9:
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701ee9: mov eax, dword ptr [esp + 0x22c]
        R.m.w16(((R.eax) | 0) >>> 0, 0x1fbc); // 701ef0: mov word ptr [eax], 0x1fbc
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701ef5: mov ax, di
        R.edi = (R.pop()) | 0; // 701ef8: pop edi
        R.esi = (R.pop()) | 0; // 701ef9: pop esi
        R.ebp = (R.pop()) | 0; // 701efa: pop ebp
        R.ebx = (R.pop()) | 0; // 701efb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701efc: add esp, 0x214
        return R.ret(2); // 701f02: ret 8
      case 0x701f05:
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701f05: mov ecx, dword ptr [esp + 0x22c]
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701f0c: mov ax, di
        R.ebx = ((R.ebx & 0xffffff00) | (((R.neg(((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 701f0f: neg bl
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 701f11: sbb ebx, ebx
        R.edi = (R.pop()) | 0; // 701f13: pop edi
        R.ebx = (R.logic((R.ebx >>> 0) & 0x12, 32)) | 0; // 701f14: and ebx, 0x12
        R.esi = (R.pop()) | 0; // 701f17: pop esi
        R.ebx = (R.add((R.ebx >>> 0), 0x1f9c, 32)) | 0; // 701f18: add ebx, 0x1f9c
        R.ebp = (R.pop()) | 0; // 701f1e: pop ebp
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 701f1f: mov word ptr [ecx], bx
        R.ebx = (R.pop()) | 0; // 701f22: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701f23: add esp, 0x214
        return R.ret(2); // 701f29: ret 8
      case 0x701f2c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 701f2c: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 701f30: test al, al
        if (R.zf) { pc = 0x701f50; continue; } // 701f32: je 0x701f50
        pc = 0x701f34; continue;
      case 0x701f34:
        R.edx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701f34: mov edx, dword ptr [esp + 0x22c]
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701f3b: mov ax, di
        R.edi = (R.pop()) | 0; // 701f3e: pop edi
        R.esi = (R.pop()) | 0; // 701f3f: pop esi
        R.ebp = (R.pop()) | 0; // 701f40: pop ebp
        R.m.w16(((R.edx) | 0) >>> 0, 0x1fbd); // 701f41: mov word ptr [edx], 0x1fbd
        R.ebx = (R.pop()) | 0; // 701f46: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701f47: add esp, 0x214
        return R.ret(2); // 701f4d: ret 8
      case 0x701f50:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 701f50: test bl, bl
        if (R.zf) { pc = 0x701f70; continue; } // 701f52: je 0x701f70
        pc = 0x701f54; continue;
      case 0x701f54:
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701f54: mov eax, dword ptr [esp + 0x22c]
        R.m.w16(((R.eax) | 0) >>> 0, 0x1faf); // 701f5b: mov word ptr [eax], 0x1faf
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701f60: mov ax, di
        R.edi = (R.pop()) | 0; // 701f63: pop edi
        R.esi = (R.pop()) | 0; // 701f64: pop esi
        R.ebp = (R.pop()) | 0; // 701f65: pop ebp
        R.ebx = (R.pop()) | 0; // 701f66: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701f67: add esp, 0x214
        return R.ret(2); // 701f6d: ret 8
      case 0x701f70:
        R.push(0x3); // 701f70: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 701f72: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 701f77: mov ecx, dword ptr [esp + 0x230]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 701f7e: add esp, 4
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 701f81: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 701f83: sbb eax, eax
        R.eax = (R.logic((R.eax >>> 0) & 0xfffffe01, 32)) | 0; // 701f85: and eax, 0xfffffe01
        R.eax = (R.add((R.eax >>> 0), 0x21bd, 32)) | 0; // 701f8a: add eax, 0x21bd
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 701f8f: mov word ptr [ecx], ax
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701f92: mov ax, di
        R.edi = (R.pop()) | 0; // 701f95: pop edi
        R.esi = (R.pop()) | 0; // 701f96: pop esi
        R.ebp = (R.pop()) | 0; // 701f97: pop ebp
        R.ebx = (R.pop()) | 0; // 701f98: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701f99: add esp, 0x214
        return R.ret(2); // 701f9f: ret 8
      case 0x701fa2:
        R.edx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701fa2: mov edx, dword ptr [esp + 0x22c]
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 701fa9: mov ax, di
        R.edi = (R.pop()) | 0; // 701fac: pop edi
        R.esi = (R.pop()) | 0; // 701fad: pop esi
        R.ebp = (R.pop()) | 0; // 701fae: pop ebp
        R.m.w16(((R.edx) | 0) >>> 0, 0x1f81); // 701faf: mov word ptr [edx], 0x1f81
        R.ebx = (R.pop()) | 0; // 701fb4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701fb5: add esp, 0x214
        return R.ret(2); // 701fbb: ret 8
      case 0x701fbe:
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 701fbe: mov eax, dword ptr [esp + 0x22c]
        R.edi = (R.pop()) | 0; // 701fc5: pop edi
        R.m.w8(((R.ebp) | 0) >>> 0, 0x16); // 701fc6: mov byte ptr [ebp], 0x16
        R.esi = (R.pop()) | 0; // 701fca: pop esi
        R.m.w16(((R.eax) | 0) >>> 0, 0x1f81); // 701fcb: mov word ptr [eax], 0x1f81
        R.ebp = (R.pop()) | 0; // 701fd0: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0xfc18) & 0xffff) << 0)) | 0; // 701fd1: mov ax, 0xfc18
        R.ebx = (R.pop()) | 0; // 701fd5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 701fd6: add esp, 0x214
        return R.ret(2); // 701fdc: ret 8
      default: throw new Error(`f_700bd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
