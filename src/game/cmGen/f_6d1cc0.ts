// 0x6d1cc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 53b900=1, 544410=2, 547790=2, 5477d0=2, 547d30=2, 547d60=2, 5c6710=1tc, 68d0d0=2tc, 68d1b0=0t, 6d26b0=8, 6d3610=7, 6d3de0=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d1cc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d1cc0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d1cc0:
        R.esp = (R.sub((R.esp >>> 0), 0x44, 32)) | 0; // 6d1cc0: sub esp, 0x44
        R.push((R.ebx >>> 0)); // 6d1cc3: push ebx
        R.push((R.ebp >>> 0)); // 6d1cc4: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 6d1cc5: mov ebp, dword ptr [esp + 0x50]
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 6d1cc9: or ebx, 0xffffffff
        R.push((R.esi >>> 0)); // 6d1ccc: push esi
        R.push((R.edi >>> 0)); // 6d1ccd: push edi
        R.eax = (R.m.u32(((R.ebp + 0x478e) | 0) >>> 0)) | 0; // 6d1cce: mov eax, dword ptr [ebp + 0x478e]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d1cd4: test eax, eax
        if (R.zf) { pc = 0x6d2062; continue; } // 6d1cd6: je 0x6d2062
        pc = 0x6d1cdc; continue;
      case 0x6d1cdc:
        R.ecx = (R.m.u32(((0xb67dc8) | 0) >>> 0)) | 0; // 6d1cdc: mov ecx, dword ptr [0xb67dc8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6d1ce2: test ecx, ecx
        if (R.zf) { pc = 0x6d2062; continue; } // 6d1ce4: je 0x6d2062
        pc = 0x6d1cea; continue;
      case 0x6d1cea:
        R.ecx = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6d1cea: mov ecx, dword ptr [ebp + 0x4792]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6d1cf0: test ecx, ecx
        if (R.zf) { pc = 0x6d2062; continue; } // 6d1cf2: je 0x6d2062
        pc = 0x6d1cf8; continue;
      case 0x6d1cf8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1cf8: mov dl, byte ptr [ecx + 0x40]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6d1cfb: test dl, dl
        if (R.zf) { pc = 0x6d2062; continue; } // 6d1cfd: je 0x6d2062
        pc = 0x6d1d03; continue;
      case 0x6d1d03:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 6d1d03: mov ecx, dword ptr [eax + 2]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 6d1d06: mov byte ptr [esp + 0x14], 0
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 6d1d0b: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebp + 0x478e) | 0) >>> 0)) | 0; // 6d1d0e: mov ecx, dword ptr [ebp + 0x478e]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), 0x0, 16); // 6d1d14: cmp word ptr [ecx], 0
        if (R.cLE) { pc = 0x6d2062; continue; } // 6d1d18: jle 0x6d2062
        pc = 0x6d1d1e; continue;
      case 0x6d1d1e:
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 6d1d1e: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 6d1d23: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6d1d25: test esi, esi
        if (R.zf) { pc = 0x6d2062; continue; } // 6d1d27: je 0x6d2062
        pc = 0x6d1d2d; continue;
      case 0x6d1d2d:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x13) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d1d2d: mov di, word ptr [esi + 0x13]
        R.sub(((R.edi >>> 0) & 0xffff), 0x82, 16); // 6d1d31: cmp di, 0x82
        if (R.zf) { pc = 0x6d2032; continue; } // 6d1d36: je 0x6d2032
        pc = 0x6d1d3c; continue;
      case 0x6d1d3c:
        R.sub(((R.edi >>> 0) & 0xffff), 0x1e, 16); // 6d1d3c: cmp di, 0x1e
        if (!R.zf) { pc = 0x6d1f67; continue; } // 6d1d40: jne 0x6d1f67
        pc = 0x6d1d46; continue;
      case 0x6d1d46:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1d46: mov al, byte ptr [esi + 0xd]
        R.ecx = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6d1d49: mov ecx, dword ptr [ebp + 0x4792]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d1d4f: test al, al
        if (R.zf) { pc = 0x6d1e73; continue; } // 6d1d51: je 0x6d1e73
        pc = 0x6d1d57; continue;
      case 0x6d1d57:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1d57: mov al, byte ptr [ecx + 0x43]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1d5a: mov dl, byte ptr [ecx + 0x44]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6d1d5d: cmp dl, al
        if (R.cL) { pc = 0x6d1d9e; continue; } // 6d1d5f: jl 0x6d1d9e
        pc = 0x6d1d61; continue;
      case 0x6d1d61:
        if (!R.zf) { pc = 0x6d2045; continue; } // 6d1d61: jne 0x6d2045
        pc = 0x6d1d67; continue;
      case 0x6d1d67:
        R.edx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6d1d67: mov edx, dword ptr [ecx + 0x20]
        R.eax = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d1d6a: movsx eax, word ptr [edx + 0x80]
        R.edx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6d1d71: mov edx, dword ptr [ecx + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6d1d74: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6d1d78: fild dword ptr [esp + 0x1c]
        R.eax = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d1d7c: movsx eax, word ptr [edx + 0x80]
        R.st[0] = R.st[0] * 0.7; // 6d1d83: fmul qword ptr [0x968e40]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6d1d89: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6d1d8d: fild dword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6d1d91: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d1d93: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d1d95: test ah, 1
        if (R.zf) { pc = 0x6d2045; continue; } // 6d1d98: je 0x6d2045
        pc = 0x6d1d9e; continue;
      case 0x6d1d9e:
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6d1d9e: mov ecx, dword ptr [ecx + 0x20]
        R.edi = (R.m.u32(((R.ecx + 0xd3) | 0) >>> 0)) | 0; // 6d1da1: mov edi, dword ptr [ecx + 0xd3]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6d1da7: test edi, edi
        if (R.zf) { pc = 0x6d2045; continue; } // 6d1da9: je 0x6d2045
        pc = 0x6d1daf; continue;
      case 0x6d1daf:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6d1daf: mov eax, dword ptr [edi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d1db2: test eax, eax
        if (R.zf) { pc = 0x6d2045; continue; } // 6d1db4: je 0x6d2045
        pc = 0x6d1dba; continue;
      case 0x6d1dba:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1dba: mov dl, byte ptr [eax + 0x17]
        R.push((R.edx >>> 0)); // 6d1dbd: push edx
        R.push((R.eax >>> 0)); // 6d1dbe: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 6d1dbf: call 0x544410
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d1dc4: movsx eax, al
        R.push((R.eax >>> 0)); // 6d1dc7: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d1dc8: call 0x90cfc0
        R.push(0x14); // 6d1dcd: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 6d1dcf: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d1dd1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6d1dd6: add esp, 0x10
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6d1dd9: cmp ebx, eax
        if (R.cLE) { pc = 0x6d1e05; continue; } // 6d1ddb: jle 0x6d1e05
        pc = 0x6d1ddd; continue;
      case 0x6d1ddd:
        R.ecx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6d1ddd: mov ecx, dword ptr [edi + 0x69]
        R.sub(R.m.u8(((R.ecx + 0x14) | 0) >>> 0), 0x5, 8); // 6d1de0: cmp byte ptr [ecx + 0x14], 5
        if (R.cLE) { pc = 0x6d1e05; continue; } // 6d1de4: jle 0x6d1e05
        pc = 0x6d1de6; continue;
      case 0x6d1de6:
        R.m.w8(((R.esi + 0xe) | 0) >>> 0, 0x1); // 6d1de6: mov byte ptr [esi + 0xe], 1
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6d1dea: mov edx, dword ptr [edi]
        R.m.w32(((R.esi + 0xf) | 0) >>> 0, (R.edx >>> 0)); // 6d1dec: mov dword ptr [esi + 0xf], edx
        R.ecx = (R.m.u32(((0xb67dc8) | 0) >>> 0)) | 0; // 6d1def: mov ecx, dword ptr [0xb67dc8]
        R.push(0x19); // 6d1df5: push 0x19
        R.push((R.esi >>> 0)); // 6d1df7: push esi
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 6d1df8: or ebx, 0xffffffff
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 6d1dfb: call 0x68d0d0
        pc = 0x6d2045; continue; // 6d1e00: jmp 0x6d2045
      case 0x6d1e05:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6d1e05: mov eax, dword ptr [esi]
        R.push(0x3e8); // 6d1e07: push 0x3e8
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6d1e0c: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 6d1e0f: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6d1e12: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6d1e15: mov eax, dword ptr [0xae23bc]
        R.ecx = (R.m.u32(((R.eax + R.edx * 2 + 0x61) | 0) >>> 0)) | 0; // 6d1e1a: mov ecx, dword ptr [eax + edx*2 + 0x61]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d1e1e: mov di, word ptr [ecx + 0xb]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d1e22: call 0x90cfc0
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 6d1e27: mov ebx, dword ptr [0xae23b4]
        R.edx = ((R.eax >>> 0)) | 0; // 6d1e2d: mov edx, eax
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6d1e2f: mov eax, dword ptr [esi + 4]
        R.push(0x3e8); // 6d1e32: push 0x3e8
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d1e37: add ebx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6d1e39: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6d1e3c: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d1e3f: add ecx, eax
        R.ebx = (((R.m.u16(((R.ebx + R.ecx * 4 + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d1e41: movsx ebx, word ptr [ebx + ecx*4 + 0x80]
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 6d1e49: sub ebx, edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d1e4b: call 0x90cfc0
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d1e50: movsx edx, di
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d1e53: add ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d1e55: add esp, 8
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 6d1e58: cmp edx, ebx
        if (!R.cLE) { pc = 0x6d1e67; continue; } // 6d1e5a: jg 0x6d1e67
        pc = 0x6d1e5c; continue;
      case 0x6d1e5c:
        R.sub(((R.edi >>> 0) & 0xffff), 0x1b58, 16); // 6d1e5c: cmp di, 0x1b58
        if (R.cLE) { pc = 0x6d2042; continue; } // 6d1e61: jle 0x6d2042
        pc = 0x6d1e67; continue;
      case 0x6d1e67:
        R.m.w8(((R.esi + 0xe) | 0) >>> 0, 0x0); // 6d1e67: mov byte ptr [esi + 0xe], 0
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 6d1e6b: or ebx, 0xffffffff
        pc = 0x6d202f; continue; // 6d1e6e: jmp 0x6d202f
      case 0x6d1e73:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1e73: mov al, byte ptr [ecx + 0x44]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1e76: mov dl, byte ptr [ecx + 0x43]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6d1e79: cmp al, dl
        if (!R.cLE) { pc = 0x6d1eba; continue; } // 6d1e7b: jg 0x6d1eba
        pc = 0x6d1e7d; continue;
      case 0x6d1e7d:
        if (!R.zf) { pc = 0x6d2045; continue; } // 6d1e7d: jne 0x6d2045
        pc = 0x6d1e83; continue;
      case 0x6d1e83:
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6d1e83: mov eax, dword ptr [ecx + 0x1c]
        R.edx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d1e86: movsx edx, word ptr [eax + 0x80]
        R.eax = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6d1e8d: mov eax, dword ptr [ecx + 0x20]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6d1e90: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6d1e94: fild dword ptr [esp + 0x1c]
        R.edx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d1e98: movsx edx, word ptr [eax + 0x80]
        R.st[0] = R.st[0] * 0.6; // 6d1e9f: fmul qword ptr [0x968e48]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6d1ea5: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6d1ea9: fild dword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6d1ead: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d1eaf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d1eb1: test ah, 1
        if (R.zf) { pc = 0x6d2045; continue; } // 6d1eb4: je 0x6d2045
        pc = 0x6d1eba; continue;
      case 0x6d1eba:
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6d1eba: mov eax, dword ptr [ecx + 0x1c]
        R.edi = (R.m.u32(((R.eax + 0xd3) | 0) >>> 0)) | 0; // 6d1ebd: mov edi, dword ptr [eax + 0xd3]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6d1ec3: test edi, edi
        if (R.zf) { pc = 0x6d2045; continue; } // 6d1ec5: je 0x6d2045
        pc = 0x6d1ecb; continue;
      case 0x6d1ecb:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6d1ecb: mov eax, dword ptr [edi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d1ece: test eax, eax
        if (R.zf) { pc = 0x6d2045; continue; } // 6d1ed0: je 0x6d2045
        pc = 0x6d1ed6; continue;
      case 0x6d1ed6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1ed6: mov cl, byte ptr [eax + 0x17]
        R.push((R.ecx >>> 0)); // 6d1ed9: push ecx
        R.push((R.eax >>> 0)); // 6d1eda: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 6d1edb: call 0x544410
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d1ee0: movsx edx, al
        R.push((R.edx >>> 0)); // 6d1ee3: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d1ee4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6d1ee9: add esp, 0xc
        R.sub((R.eax >>> 0), 0x5, 32); // 6d1eec: cmp eax, 5
        if (R.cLE) { pc = 0x6d1f16; continue; } // 6d1eef: jle 0x6d1f16
        pc = 0x6d1ef1; continue;
      case 0x6d1ef1:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6d1ef1: mov eax, dword ptr [edi + 0x69]
        R.sub(R.m.u8(((R.eax + 0x14) | 0) >>> 0), 0x5, 8); // 6d1ef4: cmp byte ptr [eax + 0x14], 5
        if (R.cLE) { pc = 0x6d1f16; continue; } // 6d1ef8: jle 0x6d1f16
        pc = 0x6d1efa; continue;
      case 0x6d1efa:
        R.m.w8(((R.esi + 0xe) | 0) >>> 0, 0x1); // 6d1efa: mov byte ptr [esi + 0xe], 1
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6d1efe: mov ecx, dword ptr [edi]
        R.m.w32(((R.esi + 0xf) | 0) >>> 0, (R.ecx >>> 0)); // 6d1f00: mov dword ptr [esi + 0xf], ecx
        R.ecx = (R.m.u32(((0xb67dc8) | 0) >>> 0)) | 0; // 6d1f03: mov ecx, dword ptr [0xb67dc8]
        R.push(0x19); // 6d1f09: push 0x19
        R.push((R.esi >>> 0)); // 6d1f0b: push esi
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 6d1f0c: call 0x68d0d0
        pc = 0x6d2045; continue; // 6d1f11: jmp 0x6d2045
      case 0x6d1f16:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6d1f16: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6d1f18: mov ecx, dword ptr [0xae23bc]
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 6d1f1e: mov edi, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6d1f24: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6d1f27: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d1f2a: lea eax, [eax + eax*4]
        R.edx = (R.m.u32(((R.ecx + R.eax * 2 + 0x61) | 0) >>> 0)) | 0; // 6d1f2d: mov edx, dword ptr [ecx + eax*2 + 0x61]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6d1f31: mov eax, dword ptr [esi + 4]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6d1f34: add edi, eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d1f36: mov dx, word ptr [edx + 0xb]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6d1f3a: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6d1f3d: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d1f40: add ecx, eax
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.edi + R.ecx * 4 + 0x80) | 0) >>> 0), 16); // 6d1f42: cmp dx, word ptr [edi + ecx*4 + 0x80]
        if (R.cLE) { pc = 0x6d2032; continue; } // 6d1f4a: jle 0x6d2032
        pc = 0x6d1f50; continue;
      case 0x6d1f50:
        R.push(0x4); // 6d1f50: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d1f52: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d1f57: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d1f5a: test eax, eax
        if (!R.zf) { pc = 0x6d2032; continue; } // 6d1f5c: jne 0x6d2032
        pc = 0x6d1f62; continue;
      case 0x6d1f62:
        pc = 0x6d202b; continue; // 6d1f62: jmp 0x6d202b
      case 0x6d1f67:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6d1f67: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6d1f69: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 6d1f6c: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6d1f6f: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6d1f72: mov eax, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.edx * 2) | 0)) | 0; // 6d1f77: lea edx, [eax + edx*2]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6d1f7a: test edx, edx
        if (R.zf) { pc = 0x6d2045; continue; } // 6d1f7c: je 0x6d2045
        pc = 0x6d1f82; continue;
      case 0x6d1f82:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d1f82: xor al, al
        R.ecx = (((R.ebp + 0x47af) | 0)) | 0; // 6d1f84: lea ecx, [ebp + 0x47af]
        pc = 0x6d1f8a; continue;
      case 0x6d1f8a:
        R.sub(R.m.u32(((R.ecx + 0x50) | 0) >>> 0), (R.edx >>> 0), 32); // 6d1f8a: cmp dword ptr [ecx + 0x50], edx
        if (!R.zf) { pc = 0x6d1f94; continue; } // 6d1f8d: jne 0x6d1f94
        pc = 0x6d1f8f; continue;
      case 0x6d1f8f:
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), 0x0, 8); // 6d1f8f: cmp byte ptr [ecx], 0
        if (!R.cL) { pc = 0x6d1fc8; continue; } // 6d1f92: jge 0x6d1fc8
        pc = 0x6d1f94; continue;
      case 0x6d1f94:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d1f94: inc al
        R.ecx = (R.add((R.ecx >>> 0), 0x1be, 32)) | 0; // 6d1f96: add ecx, 0x1be
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 6d1f9c: cmp al, 0x14
        if (R.cL) { pc = 0x6d1f8a; continue; } // 6d1f9e: jl 0x6d1f8a
        pc = 0x6d1fa0; continue;
      case 0x6d1fa0:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6d1fa0: test edx, edx
        if (R.zf) { pc = 0x6d2045; continue; } // 6d1fa2: je 0x6d2045
        pc = 0x6d1fa8; continue;
      case 0x6d1fa8:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d1fa8: xor al, al
        R.ecx = (((R.ebp + 0x6a87) | 0)) | 0; // 6d1faa: lea ecx, [ebp + 0x6a87]
        pc = 0x6d1fb0; continue;
      case 0x6d1fb0:
        R.sub(R.m.u32(((R.ecx + 0x50) | 0) >>> 0), (R.edx >>> 0), 32); // 6d1fb0: cmp dword ptr [ecx + 0x50], edx
        if (!R.zf) { pc = 0x6d1fba; continue; } // 6d1fb3: jne 0x6d1fba
        pc = 0x6d1fb5; continue;
      case 0x6d1fb5:
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), 0x0, 8); // 6d1fb5: cmp byte ptr [ecx], 0
        if (!R.cL) { pc = 0x6d1fd2; continue; } // 6d1fb8: jge 0x6d1fd2
        pc = 0x6d1fba; continue;
      case 0x6d1fba:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d1fba: inc al
        R.ecx = (R.add((R.ecx >>> 0), 0x1be, 32)) | 0; // 6d1fbc: add ecx, 0x1be
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 6d1fc2: cmp al, 0x14
        if (R.cL) { pc = 0x6d1fb0; continue; } // 6d1fc4: jl 0x6d1fb0
        pc = 0x6d1fc6; continue;
      case 0x6d1fc6:
        pc = 0x6d2045; continue; // 6d1fc6: jmp 0x6d2045
      case 0x6d1fc8:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6d1fc8: cmp al, 0xff
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6d1fca: mov cl, al
        if (R.zf) { pc = 0x6d1fa0; continue; } // 6d1fcc: je 0x6d1fa0
        pc = 0x6d1fce; continue;
      case 0x6d1fce:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d1fce: xor al, al
        pc = 0x6d1fda; continue; // 6d1fd0: jmp 0x6d1fda
      case 0x6d1fd2:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6d1fd2: cmp al, 0xff
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6d1fd4: mov cl, al
        if (R.zf) { pc = 0x6d2045; continue; } // 6d1fd6: je 0x6d2045
        pc = 0x6d1fd8; continue;
      case 0x6d1fd8:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6d1fd8: mov al, 1
        pc = 0x6d1fda; continue;
      case 0x6d1fda:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d1fda: movsx eax, al
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6d1fdd: lea edx, [eax + eax*4]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d1fe0: movsx eax, cl
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 6d1fe3: lea eax, [eax + edx*4]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6d1fe6: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d1fed: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6d1fef: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d1ff2: sub ecx, eax
        R.eax = (((R.ebp + R.ecx * 2 + 0x4796) | 0)) | 0; // 6d1ff4: lea eax, [ebp + ecx*2 + 0x4796]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d1ffb: test eax, eax
        if (R.zf) { pc = 0x6d2045; continue; } // 6d1ffd: je 0x6d2045
        pc = 0x6d1fff; continue;
      case 0x6d1fff:
        R.sub(((R.edi >>> 0) & 0xffff), 0x6, 16); // 6d1fff: cmp di, 6
        if (!R.zf) { pc = 0x6d2014; continue; } // 6d2003: jne 0x6d2014
        pc = 0x6d2005; continue;
      case 0x6d2005:
        R.sub(R.m.u8(((R.eax + 0x24) | 0) >>> 0), 0x2, 8); // 6d2005: cmp byte ptr [eax + 0x24], 2
        if (R.zf) { pc = 0x6d202b; continue; } // 6d2009: je 0x6d202b
        pc = 0x6d200b; continue;
      case 0x6d200b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x23) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d200b: mov cl, byte ptr [eax + 0x23]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d200e: test cl, cl
        if (R.zf) { pc = 0x6d2045; continue; } // 6d2010: je 0x6d2045
        pc = 0x6d2012; continue;
      case 0x6d2012:
        pc = 0x6d202b; continue; // 6d2012: jmp 0x6d202b
      case 0x6d2014:
        R.sub(R.m.u8(((R.eax + 0x1b) | 0) >>> 0), 0x7, 8); // 6d2014: cmp byte ptr [eax + 0x1b], 7
        if (!R.cL) { pc = 0x6d2045; continue; } // 6d2018: jge 0x6d2045
        pc = 0x6d201a; continue;
      case 0x6d201a:
        R.edx = (((R.m.u8(((R.eax + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d201a: movsx edx, byte ptr [eax + 0x17]
        R.push((R.edx >>> 0)); // 6d201e: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d201f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d2024: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d2027: test eax, eax
        if (!R.zf) { pc = 0x6d2045; continue; } // 6d2029: jne 0x6d2045
        pc = 0x6d202b; continue;
      case 0x6d202b:
        R.m.w8(((R.esi + 0xe) | 0) >>> 0, 0x0); // 6d202b: mov byte ptr [esi + 0xe], 0
        pc = 0x6d202f; continue;
      case 0x6d202f:
        R.m.w32(((R.esi + 0xf) | 0) >>> 0, (R.ebx >>> 0)); // 6d202f: mov dword ptr [esi + 0xf], ebx
        pc = 0x6d2032; continue;
      case 0x6d2032:
        R.ecx = (R.m.u32(((0xb67dc8) | 0) >>> 0)) | 0; // 6d2032: mov ecx, dword ptr [0xb67dc8]
        R.push(0x19); // 6d2038: push 0x19
        R.push((R.esi >>> 0)); // 6d203a: push esi
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 6d203b: call 0x68d0d0
        pc = 0x6d2045; continue; // 6d2040: jmp 0x6d2045
      case 0x6d2042:
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 6d2042: or ebx, 0xffffffff
        pc = 0x6d2045; continue;
      case 0x6d2045:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2045: mov al, byte ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.ebp + 0x478e) | 0) >>> 0)) | 0; // 6d2049: mov ecx, dword ptr [ebp + 0x478e]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d204f: inc al
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d2051: mov byte ptr [esp + 0x14], al
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d2055: movsx ax, al
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ecx) | 0) >>> 0), 16); // 6d2059: cmp ax, word ptr [ecx]
        if (R.cL) { pc = 0x6d1d1e; continue; } // 6d205c: jl 0x6d1d1e
        pc = 0x6d2062; continue;
      case 0x6d2062:
        R.ebx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 6d2062: mov ebx, dword ptr [esp + 0x58]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 6d2066: mov byte ptr [esp + 0x14], 0
        pc = 0x6d206b; continue;
      case 0x6d206b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d206b: xor eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d206d: xor dl, dl
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6d206f: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6d2073: mov dword ptr [esp + 0x1c], eax
        R.eax = (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d2077: movsx eax, byte ptr [esp + 0x14]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d207c: mov byte ptr [esp + 0x13], dl
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6d2080: mov dword ptr [esp + 0x2c], eax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6d2084: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 6d2087: shl ecx, 2
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 6d208a: mov dword ptr [esp + 0x20], ecx
        pc = 0x6d2094; continue; // 6d208e: jmp 0x6d2094
      case 0x6d2090:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6d2090: mov ecx, dword ptr [esp + 0x20]
        pc = 0x6d2094; continue;
      case 0x6d2094:
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d2094: movsx eax, dl
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d2097: add eax, ecx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6d2099: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d20a0: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6d20a2: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d20a5: sub ecx, eax
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 6d20a7: cmp dl, 0xa
        R.esi = (((R.ebx + R.ecx * 2 + 0x4796) | 0)) | 0; // 6d20aa: lea esi, [ebx + ecx*2 + 0x4796]
        if (R.cLE) { pc = 0x6d20bd; continue; } // 6d20b1: jle 0x6d20bd
        pc = 0x6d20b3; continue;
      case 0x6d20b3:
        R.sub(R.m.u8(((R.esi + 0x1f) | 0) >>> 0), 0xff, 8); // 6d20b3: cmp byte ptr [esi + 0x1f], 0xff
        if (R.zf) { pc = 0x6d25b0; continue; } // 6d20b7: je 0x6d25b0
        pc = 0x6d20bd; continue;
      case 0x6d20bd:
        R.ebp = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6d20bd: mov ebp, dword ptr [esi + 0x69]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6d20c0: test ebp, ebp
        if (R.zf) { pc = 0x6d251b; continue; } // 6d20c2: je 0x6d251b
        pc = 0x6d20c8; continue;
      case 0x6d20c8:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6d20c8: mov eax, dword ptr [esi + 0x6d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d20cb: test eax, eax
        if (R.zf) { pc = 0x6d251b; continue; } // 6d20cd: je 0x6d251b
        pc = 0x6d20d3; continue;
      case 0x6d20d3:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6d20d3: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6d20d6: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6d20dc: cmp eax, ecx
        if (!R.cL) { pc = 0x6d251b; continue; } // 6d20de: jge 0x6d251b
        pc = 0x6d20e4; continue;
      case 0x6d20e4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d20e4: mov cl, byte ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6d20e8: mov eax, dword ptr [ebx + 0x4792]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d20ee: test cl, cl
        if (!R.zf) { pc = 0x6d213a; continue; } // 6d20f0: jne 0x6d213a
        pc = 0x6d20f2; continue;
      case 0x6d20f2:
        R.edi = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d20f2: mov edi, dword ptr [eax + 0x20]
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d20f5: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d20f8; continue;
      case 0x6d20f8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d20f8: mov dl, byte ptr [ebx]
        R.push(0x1); // 6d20fa: push 1
        R.push((R.edx >>> 0)); // 6d20fc: push edx
        R.push((R.ecx >>> 0)); // 6d20fd: push ecx
        R.edx = (((R.m.u8(((R.esi + 0x1b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d20fe: movsx edx, byte ptr [esi + 0x1b]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 6d2102: mov dword ptr [esp + 0x30], edx
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6d2106: fild dword ptr [esp + 0x30]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6d210a: fstp dword ptr [esp]
        R.push((R.eax >>> 0)); // 6d210d: push eax
        R.push((R.edi >>> 0)); // 6d210e: push edi
        R.push((R.ecx >>> 0)); // 6d210f: push ecx
        R.push((R.ebp >>> 0)); // 6d2110: push ebp
        R.push((R.esi >>> 0)); // 6d2111: push esi
        R.call(0x6d26b0, { n: 8, thisEcx: false, calleeClean: false }); // 6d2112: call 0x6d26b0
        R.eax = (R.m.u32(((0xb67dc8) | 0) >>> 0)) | 0; // 6d2117: mov eax, dword ptr [0xb67dc8]
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 6d211c: add esp, 0x20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d211f: test eax, eax
        if (R.zf) { pc = 0x6d2517; continue; } // 6d2121: je 0x6d2517
        pc = 0x6d2127; continue;
      case 0x6d2127:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2127: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d212b: test al, al
        if (R.zf) { pc = 0x6d2142; continue; } // 6d212d: je 0x6d2142
        pc = 0x6d212f; continue;
      case 0x6d212f:
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6d212f: mov eax, dword ptr [ebx + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d2135: mov eax, dword ptr [eax + 0x20]
        pc = 0x6d214b; continue; // 6d2138: jmp 0x6d214b
      case 0x6d213a:
        R.edi = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d213a: mov edi, dword ptr [eax + 0x1c]
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d213d: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d20f8; continue; // 6d2140: jmp 0x6d20f8
      case 0x6d2142:
        R.ecx = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6d2142: mov ecx, dword ptr [ebx + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6d2148: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6d214b; continue;
      case 0x6d214b:
        R.push((R.eax >>> 0)); // 6d214b: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6d214c: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d2151: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d2154: test eax, eax
        if (!R.zf) { pc = 0x6d2517; continue; } // 6d2156: jne 0x6d2517
        pc = 0x6d215c; continue;
      case 0x6d215c:
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6d215c: mov eax, dword ptr [ebx + 0x4792]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2162: mov cl, byte ptr [eax + 0x40]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d2165: test cl, cl
        if (R.zf) { pc = 0x6d2517; continue; } // 6d2167: je 0x6d2517
        pc = 0x6d216d; continue;
      case 0x6d216d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d216d: mov cl, byte ptr [esp + 0x14]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d2171: test cl, cl
        if (R.zf) { pc = 0x6d217a; continue; } // 6d2173: je 0x6d217a
        pc = 0x6d2175; continue;
      case 0x6d2175:
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d2175: mov eax, dword ptr [eax + 0x20]
        pc = 0x6d217d; continue; // 6d2178: jmp 0x6d217d
      case 0x6d217a:
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d217a: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6d217d; continue;
      case 0x6d217d:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6d217d: mov edx, dword ptr [esi + 0x69]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6d2180: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 6d2186: push eax
        R.push((R.edx >>> 0)); // 6d2187: push edx
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 6d2188: call 0x4cf5f0
        R.edi = ((R.eax >>> 0)) | 0; // 6d218d: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6d218f: test edi, edi
        if (R.zf) { pc = 0x6d233f; continue; } // 6d2191: je 0x6d233f
        pc = 0x6d2197; continue;
      case 0x6d2197:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2197: mov dl, byte ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6d219b: mov eax, dword ptr [ebx + 0x4792]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6d21a1: test dl, dl
        if (R.zf) { pc = 0x6d21aa; continue; } // 6d21a3: je 0x6d21aa
        pc = 0x6d21a5; continue;
      case 0x6d21a5:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d21a5: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d21ad; continue; // 6d21a8: jmp 0x6d21ad
      case 0x6d21aa:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d21aa: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d21ad; continue;
      case 0x6d21ad:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6d21ad: test ecx, ecx
        if (R.zf) { pc = 0x6d233f; continue; } // 6d21af: je 0x6d233f
        pc = 0x6d21b5; continue;
      case 0x6d21b5:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6d21b5: test dl, dl
        if (R.zf) { pc = 0x6d21be; continue; } // 6d21b7: je 0x6d21be
        pc = 0x6d21b9; continue;
      case 0x6d21b9:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d21b9: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d21c1; continue; // 6d21bc: jmp 0x6d21c1
      case 0x6d21be:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d21be: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d21c1; continue;
      case 0x6d21c1:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6d21c1: mov edx, dword ptr [esi + 0x69]
        R.ebp = (R.m.u32(((R.ecx + 0xcf) | 0) >>> 0)) | 0; // 6d21c4: mov ebp, dword ptr [ecx + 0xcf]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 6d21ca: cmp edx, ebp
        if (R.zf) { pc = 0x6d233f; continue; } // 6d21cc: je 0x6d233f
        pc = 0x6d21d2; continue;
      case 0x6d21d2:
        R.eax = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6d21d2: mov eax, dword ptr [eax + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d21d5: test eax, eax
        if (R.zf) { pc = 0x6d233f; continue; } // 6d21d7: je 0x6d233f
        pc = 0x6d21dd; continue;
      case 0x6d21dd:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6d21dd: mov ecx, dword ptr [0xae2c74]
        R.push((R.eax >>> 0)); // 6d21e3: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6d21e4: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d21e9: test eax, eax
        if (!R.zf) { pc = 0x6d233f; continue; } // 6d21eb: jne 0x6d233f
        pc = 0x6d21f1; continue;
      case 0x6d21f1:
        R.sub(R.m.u8(((R.esi + 0x20) | 0) >>> 0), 0xff, 8); // 6d21f1: cmp byte ptr [esi + 0x20], 0xff
        if (R.zf) { pc = 0x6d233f; continue; } // 6d21f5: je 0x6d233f
        pc = 0x6d21fb; continue;
      case 0x6d21fb:
        R.sub(R.m.u8(((R.esi + 0x22) | 0) >>> 0), 0xff, 8); // 6d21fb: cmp byte ptr [esi + 0x22], 0xff
        if (!R.zf) { pc = 0x6d233f; continue; } // 6d21ff: jne 0x6d233f
        pc = 0x6d2205; continue;
      case 0x6d2205:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2205: mov al, byte ptr [edi + 0x3d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d2208: test al, al
        if (R.cLE) { pc = 0x6d233f; continue; } // 6d220a: jle 0x6d233f
        pc = 0x6d2210; continue;
      case 0x6d2210:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6d2210: mov eax, dword ptr [esi + 0x6d]
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x109a, 16); // 6d2213: cmp word ptr [eax + 0xb], 0x109a
        if (R.cLE) { pc = 0x6d233f; continue; } // 6d2219: jle 0x6d233f
        pc = 0x6d221f; continue;
      case 0x6d221f:
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6d221f: mov eax, dword ptr [ebx + 0x4792]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d2225: test eax, eax
        if (R.zf) { pc = 0x6d233f; continue; } // 6d2227: je 0x6d233f
        pc = 0x6d222d; continue;
      case 0x6d222d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d222d: mov cl, byte ptr [eax + 0x40]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d2230: test cl, cl
        if (R.zf) { pc = 0x6d233f; continue; } // 6d2232: je 0x6d233f
        pc = 0x6d2238; continue;
      case 0x6d2238:
        R.fpush(R.f32(((R.esi + 0x1a2) | 0))); // 6d2238: fld dword ptr [esi + 0x1a2]
        R.ftol(); // 6d223e: call 0x945640
        R.push((R.eax >>> 0)); // 6d2243: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d2244: call 0x90cfc0
        R.push(0x64); // 6d2249: push 0x64
        R.edi = ((R.eax >>> 0)) | 0; // 6d224b: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d224d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d2252: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6d2255: cmp edi, eax
        if (R.cLE) { pc = 0x6d233f; continue; } // 6d2257: jle 0x6d233f
        pc = 0x6d225d; continue;
      case 0x6d225d:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6d225d: mov ecx, dword ptr [esi + 0x69]
        R.edx = (((R.m.u8(((R.ecx + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d2260: movsx edx, byte ptr [ecx + 0x5d]
        R.push((R.edx >>> 0)); // 6d2264: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d2265: call 0x90cfc0
        R.push(0xa); // 6d226a: push 0xa
        R.edi = ((R.eax >>> 0)) | 0; // 6d226c: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d226e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d2273: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6d2276: cmp edi, eax
        if (!R.cL) { pc = 0x6d233f; continue; } // 6d2278: jge 0x6d233f
        pc = 0x6d227e; continue;
      case 0x6d227e:
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6d227e: fld dword ptr [esi + 0x4d]
        R.m.wf32(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 6d2281: fstp dword ptr [esp + 0x28]
        R.push(0x5dc); // 6d2285: push 0x5dc
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d228a: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x1d4c, 32)) | 0; // 6d228f: add eax, 0x1d4c
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d2294: add esp, 4
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6d2297: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6d229b: fild dword ptr [esp + 0x24]
        R.fcom(R.st[0], R.f32(((R.esp + 0x28) | 0))); R.fpop(); // 6d229f: fcomp dword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6d22a3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6d22a5: test ah, 1
        if (R.zf) { pc = 0x6d233f; continue; } // 6d22a8: je 0x6d233f
        pc = 0x6d22ae; continue;
      case 0x6d22ae:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6d22ae: mov eax, dword ptr [esi + 0x69]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d22b1: mov bl, byte ptr [eax + 0x5b]
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 6d22b4: cmp bl, 6
        if (!R.cL) { pc = 0x6d233f; continue; } // 6d22b7: jge 0x6d233f
        pc = 0x6d22bd; continue;
      case 0x6d22bd:
        R.sub(R.m.u8(((R.eax + 0x57) | 0) >>> 0), 0xa, 8); // 6d22bd: cmp byte ptr [eax + 0x57], 0xa
        if (R.cLE) { pc = 0x6d233f; continue; } // 6d22c1: jle 0x6d233f
        pc = 0x6d22c3; continue;
      case 0x6d22c3:
        R.ecx = (((R.m.u8(((R.eax + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d22c3: movsx ecx, byte ptr [eax + 0x57]
        R.push((R.ecx >>> 0)); // 6d22c7: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d22c8: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d22cd: movsx edx, bl
        R.push((R.edx >>> 0)); // 6d22d0: push edx
        R.edi = ((R.eax >>> 0)) | 0; // 6d22d1: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d22d3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d22d8: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6d22db: cmp eax, edi
        if (!R.cL) { pc = 0x6d233f; continue; } // 6d22dd: jge 0x6d233f
        pc = 0x6d22df; continue;
      case 0x6d22df:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d22df: mov cl, byte ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 6d22e3: mov eax, dword ptr [esp + 0x58]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d22e7: test cl, cl
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6d22e9: mov edx, dword ptr [eax + 0x4792]
        R.m.w8(((R.esp + 0x46) | 0) >>> 0, 0x0); // 6d22ef: mov byte ptr [esp + 0x46], 0
        R.m.w32(((R.esp + 0x47) | 0) >>> 0, 0xffffffff); // 6d22f4: mov dword ptr [esp + 0x47], 0xffffffff
        if (R.zf) { pc = 0x6d2303; continue; } // 6d22fc: je 0x6d2303
        pc = 0x6d22fe; continue;
      case 0x6d22fe:
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6d22fe: mov eax, dword ptr [edx + 0x20]
        pc = 0x6d2306; continue; // 6d2301: jmp 0x6d2306
      case 0x6d2303:
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6d2303: mov eax, dword ptr [edx + 0x1c]
        pc = 0x6d2306; continue;
      case 0x6d2306:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6d2306: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6d2308: mov edx, dword ptr [esi + 0x69]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 6d230b: mov dword ptr [esp + 0x3c], eax
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, 0x0); // 6d230f: mov byte ptr [esp + 0x44], 0
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6d2314: mov eax, dword ptr [edx]
        R.m.w8(((R.esp + 0x45) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d2316: mov byte ptr [esp + 0x45], cl
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 6d231a: lea ecx, [esp + 0x38]
        R.push(0x19); // 6d231e: push 0x19
        R.push((R.ecx >>> 0)); // 6d2320: push ecx
        R.ecx = (R.m.u32(((0xb67dc8) | 0) >>> 0)) | 0; // 6d2321: mov ecx, dword ptr [0xb67dc8]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 6d2327: mov dword ptr [esp + 0x40], eax
        R.m.w16(((R.esp + 0x53) | 0) >>> 0, 0xa); // 6d232b: mov word ptr [esp + 0x53], 0xa
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x4000000); // 6d2332: mov dword ptr [esp + 0x48], 0x4000000
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 6d233a: call 0x68d0d0
        pc = 0x6d233f; continue;
      case 0x6d233f:
        R.ebp = (((R.m.u16(((R.esi + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d233f: movsx ebp, word ptr [esi + 0x31]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2343: mov al, byte ptr [esp + 0x14]
        R.ebx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 6d2347: mov ebx, dword ptr [esp + 0x58]
        R.ebp = (R.neg((R.ebp >>> 0), 32)) | 0; // 6d234b: neg ebp
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d234d: test al, al
        if (R.zf) { pc = 0x6d2375; continue; } // 6d234f: je 0x6d2375
        pc = 0x6d2351; continue;
      case 0x6d2351:
        R.ecx = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6d2351: mov ecx, dword ptr [ebx + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6d2357: mov eax, dword ptr [ecx + 0x20]
        R.ecx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6d235a: mov ecx, dword ptr [ecx + 0x1c]
        R.edi = ((R.eax >>> 0)) | 0; // 6d235d: mov edi, eax
        R.edx = ((R.ecx >>> 0)) | 0; // 6d235f: mov edx, ecx
        pc = 0x6d2361; continue;
      case 0x6d2361:
        R.sub(R.m.u32(((R.edi + 0xb3) | 0) >>> 0), (R.edx >>> 0), 32); // 6d2361: cmp dword ptr [edi + 0xb3], edx
        if (R.zf) { pc = 0x6d23ab; continue; } // 6d2367: je 0x6d23ab
        pc = 0x6d2369; continue;
      case 0x6d2369:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2369: mov dl, byte ptr [esp + 0x14]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6d236d: test dl, dl
        if (R.zf) { pc = 0x6d2387; continue; } // 6d236f: je 0x6d2387
        pc = 0x6d2371; continue;
      case 0x6d2371:
        R.edi = ((R.eax >>> 0)) | 0; // 6d2371: mov edi, eax
        pc = 0x6d238d; continue; // 6d2373: jmp 0x6d238d
      case 0x6d2375:
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6d2375: mov eax, dword ptr [ebx + 0x4792]
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d237b: mov ecx, dword ptr [eax + 0x1c]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d237e: mov eax, dword ptr [eax + 0x20]
        R.edi = ((R.ecx >>> 0)) | 0; // 6d2381: mov edi, ecx
        R.edx = ((R.eax >>> 0)) | 0; // 6d2383: mov edx, eax
        pc = 0x6d2361; continue; // 6d2385: jmp 0x6d2361
      case 0x6d2387:
        R.edi = ((R.ecx >>> 0)) | 0; // 6d2387: mov edi, ecx
        R.edx = ((R.eax >>> 0)) | 0; // 6d2389: mov edx, eax
        pc = 0x6d238f; continue; // 6d238b: jmp 0x6d238f
      case 0x6d238d:
        R.edx = ((R.ecx >>> 0)) | 0; // 6d238d: mov edx, ecx
        pc = 0x6d238f; continue;
      case 0x6d238f:
        R.sub(R.m.u32(((R.edi + 0xb7) | 0) >>> 0), (R.edx >>> 0), 32); // 6d238f: cmp dword ptr [edi + 0xb7], edx
        if (R.zf) { pc = 0x6d23ab; continue; } // 6d2395: je 0x6d23ab
        pc = 0x6d2397; continue;
      case 0x6d2397:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2397: mov dl, byte ptr [esp + 0x14]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6d239b: test dl, dl
        if (R.zf) { pc = 0x6d23ce; continue; } // 6d239d: je 0x6d23ce
        pc = 0x6d239f; continue;
      case 0x6d239f:
        R.edi = ((R.eax >>> 0)) | 0; // 6d239f: mov edi, eax
        R.edx = ((R.ecx >>> 0)) | 0; // 6d23a1: mov edx, ecx
        pc = 0x6d23a3; continue;
      case 0x6d23a3:
        R.sub(R.m.u32(((R.edi + 0xbb) | 0) >>> 0), (R.edx >>> 0), 32); // 6d23a3: cmp dword ptr [edi + 0xbb], edx
        if (!R.zf) { pc = 0x6d23ae; continue; } // 6d23a9: jne 0x6d23ae
        pc = 0x6d23ab; continue;
      case 0x6d23ab:
        R.ebp = (R.add((R.ebp >>> 0), 0xa, 32)) | 0; // 6d23ab: add ebp, 0xa
        pc = 0x6d23ae; continue;
      case 0x6d23ae:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d23ae: mov dl, byte ptr [esp + 0x14]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6d23b2: test dl, dl
        if (R.zf) { pc = 0x6d23b8; continue; } // 6d23b4: je 0x6d23b8
        pc = 0x6d23b6; continue;
      case 0x6d23b6:
        R.eax = ((R.ecx >>> 0)) | 0; // 6d23b6: mov eax, ecx
        pc = 0x6d23b8; continue;
      case 0x6d23b8:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6d23b8: mov ecx, dword ptr [esi + 0x69]
        R.push((R.eax >>> 0)); // 6d23bb: push eax
        R.push((R.ecx >>> 0)); // 6d23bc: push ecx
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 6d23bd: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d23c2: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d23c5: test eax, eax
        if (R.zf) { pc = 0x6d23d4; continue; } // 6d23c7: je 0x6d23d4
        pc = 0x6d23c9; continue;
      case 0x6d23c9:
        R.ebp = (R.add((R.ebp >>> 0), 0xa, 32)) | 0; // 6d23c9: add ebp, 0xa
        pc = 0x6d2404; continue; // 6d23cc: jmp 0x6d2404
      case 0x6d23ce:
        R.edi = ((R.ecx >>> 0)) | 0; // 6d23ce: mov edi, ecx
        R.edx = ((R.eax >>> 0)) | 0; // 6d23d0: mov edx, eax
        pc = 0x6d23a3; continue; // 6d23d2: jmp 0x6d23a3
      case 0x6d23d4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d23d4: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d23d8: test al, al
        if (!R.zf) { pc = 0x6d23e7; continue; } // 6d23da: jne 0x6d23e7
        pc = 0x6d23dc; continue;
      case 0x6d23dc:
        R.edx = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6d23dc: mov edx, dword ptr [ebx + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6d23e2: mov eax, dword ptr [edx + 0x20]
        pc = 0x6d23f0; continue; // 6d23e5: jmp 0x6d23f0
      case 0x6d23e7:
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6d23e7: mov eax, dword ptr [ebx + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d23ed: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6d23f0; continue;
      case 0x6d23f0:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6d23f0: mov ecx, dword ptr [esi + 0x69]
        R.push((R.eax >>> 0)); // 6d23f3: push eax
        R.push((R.ecx >>> 0)); // 6d23f4: push ecx
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 6d23f5: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d23fa: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d23fd: test eax, eax
        if (R.zf) { pc = 0x6d2404; continue; } // 6d23ff: je 0x6d2404
        pc = 0x6d2401; continue;
      case 0x6d2401:
        R.ebp = (R.sub((R.ebp >>> 0), 0xa, 32)) | 0; // 6d2401: sub ebp, 0xa
        pc = 0x6d2404; continue;
      case 0x6d2404:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2404: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d2408: test al, al
        if (!R.zf) { pc = 0x6d2417; continue; } // 6d240a: jne 0x6d2417
        pc = 0x6d240c; continue;
      case 0x6d240c:
        R.ecx = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6d240c: mov ecx, dword ptr [ebx + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6d2412: mov eax, dword ptr [ecx + 0x20]
        pc = 0x6d2420; continue; // 6d2415: jmp 0x6d2420
      case 0x6d2417:
        R.edx = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6d2417: mov edx, dword ptr [ebx + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6d241d: mov eax, dword ptr [edx + 0x1c]
        pc = 0x6d2420; continue;
      case 0x6d2420:
        R.push((R.eax >>> 0)); // 6d2420: push eax
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6d2421: mov eax, dword ptr [esi + 0x69]
        R.push((R.eax >>> 0)); // 6d2424: push eax
        R.call(0x547d30, { n: 2, thisEcx: false, calleeClean: false }); // 6d2425: call 0x547d30
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d242a: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d242d: test eax, eax
        if (R.zf) { pc = 0x6d2436; continue; } // 6d242f: je 0x6d2436
        pc = 0x6d2431; continue;
      case 0x6d2431:
        R.ebp = (R.add((R.ebp >>> 0), 0xa, 32)) | 0; // 6d2431: add ebp, 0xa
        pc = 0x6d2466; continue; // 6d2434: jmp 0x6d2466
      case 0x6d2436:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2436: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d243a: test al, al
        if (!R.zf) { pc = 0x6d2449; continue; } // 6d243c: jne 0x6d2449
        pc = 0x6d243e; continue;
      case 0x6d243e:
        R.ecx = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6d243e: mov ecx, dword ptr [ebx + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6d2444: mov eax, dword ptr [ecx + 0x20]
        pc = 0x6d2452; continue; // 6d2447: jmp 0x6d2452
      case 0x6d2449:
        R.edx = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6d2449: mov edx, dword ptr [ebx + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6d244f: mov eax, dword ptr [edx + 0x1c]
        pc = 0x6d2452; continue;
      case 0x6d2452:
        R.push((R.eax >>> 0)); // 6d2452: push eax
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6d2453: mov eax, dword ptr [esi + 0x69]
        R.push((R.eax >>> 0)); // 6d2456: push eax
        R.call(0x547d60, { n: 2, thisEcx: false, calleeClean: false }); // 6d2457: call 0x547d60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d245c: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d245f: test eax, eax
        if (R.zf) { pc = 0x6d2466; continue; } // 6d2461: je 0x6d2466
        pc = 0x6d2463; continue;
      case 0x6d2463:
        R.ebp = (R.sub((R.ebp >>> 0), 0x14, 32)) | 0; // 6d2463: sub ebp, 0x14
        pc = 0x6d2466; continue;
      case 0x6d2466:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6d2466: mov eax, dword ptr [esi + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2469: mov cl, byte ptr [eax + 0x5b]
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6d246c: cmp cl, 6
        if (!R.cL) { pc = 0x6d2517; continue; } // 6d246f: jge 0x6d2517
        pc = 0x6d2475; continue;
      case 0x6d2475:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2475: mov dl, byte ptr [eax + 0x5d]
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 6d2478: cmp dl, 0xa
        if (!R.cL) { pc = 0x6d2517; continue; } // 6d247b: jge 0x6d2517
        pc = 0x6d2481; continue;
      case 0x6d2481:
        R.eax = (((R.m.u8(((R.eax + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d2481: movsx eax, byte ptr [eax + 0x5a]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d2485: movsx ecx, cl
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6d2488: imul eax, ecx
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d248b: movsx edx, dl
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6d248e: imul eax, edx
        R.eax = (R.add((R.eax >>> 0), 0x14, 32)) | 0; // 6d2491: add eax, 0x14
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6d2494: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6d2497: lea edx, [eax + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 6d249a: shl edx, 2
        R.push((R.edx >>> 0)); // 6d249d: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d249e: call 0x90cfc0
        R.ebp = (R.add((R.ebp >>> 0), 0x32, 32)) | 0; // 6d24a3: add ebp, 0x32
        R.edi = ((R.eax >>> 0)) | 0; // 6d24a6: mov edi, eax
        R.push((R.ebp >>> 0)); // 6d24a8: push ebp
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d24a9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d24ae: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6d24b1: cmp edi, eax
        if (!R.cL) { pc = 0x6d2517; continue; } // 6d24b3: jge 0x6d2517
        pc = 0x6d24b5; continue;
      case 0x6d24b5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d24b5: mov cl, byte ptr [esp + 0x14]
        R.m.w8(((R.esp + 0x46) | 0) >>> 0, 0x0); // 6d24b9: mov byte ptr [esp + 0x46], 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d24be: test cl, cl
        R.m.w32(((R.esp + 0x47) | 0) >>> 0, 0xffffffff); // 6d24c0: mov dword ptr [esp + 0x47], 0xffffffff
        if (R.zf) { pc = 0x6d24d5; continue; } // 6d24c8: je 0x6d24d5
        pc = 0x6d24ca; continue;
      case 0x6d24ca:
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6d24ca: mov eax, dword ptr [ebx + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d24d0: mov eax, dword ptr [eax + 0x20]
        pc = 0x6d24de; continue; // 6d24d3: jmp 0x6d24de
      case 0x6d24d5:
        R.edx = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6d24d5: mov edx, dword ptr [ebx + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6d24db: mov eax, dword ptr [edx + 0x1c]
        pc = 0x6d24de; continue;
      case 0x6d24de:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6d24de: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6d24e0: mov edx, dword ptr [esi + 0x69]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 6d24e3: mov dword ptr [esp + 0x3c], eax
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, 0x0); // 6d24e7: mov byte ptr [esp + 0x44], 0
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6d24ec: mov eax, dword ptr [edx]
        R.m.w8(((R.esp + 0x45) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d24ee: mov byte ptr [esp + 0x45], cl
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 6d24f2: lea ecx, [esp + 0x38]
        R.push(0x19); // 6d24f6: push 0x19
        R.push((R.ecx >>> 0)); // 6d24f8: push ecx
        R.ecx = (R.m.u32(((0xb67dc8) | 0) >>> 0)) | 0; // 6d24f9: mov ecx, dword ptr [0xb67dc8]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 6d24ff: mov dword ptr [esp + 0x40], eax
        R.m.w16(((R.esp + 0x53) | 0) >>> 0, 0xb); // 6d2503: mov word ptr [esp + 0x53], 0xb
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x0); // 6d250a: mov dword ptr [esp + 0x48], 0
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 6d2512: call 0x68d0d0
        pc = 0x6d2517; continue;
      case 0x6d2517:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2517: mov dl, byte ptr [esp + 0x13]
        pc = 0x6d251b; continue;
      case 0x6d251b:
        R.sub(R.m.u8(((R.ebx) | 0) >>> 0), 0x0, 8); // 6d251b: cmp byte ptr [ebx], 0
        if (R.zf) { pc = 0x6d2529; continue; } // 6d251e: je 0x6d2529
        pc = 0x6d2520; continue;
      case 0x6d2520:
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 6d2520: cmp dl, 0xb
        if (!R.cL) { pc = 0x6d2557; continue; } // 6d2523: jge 0x6d2557
        pc = 0x6d2525; continue;
      case 0x6d2525:
        R.eax = ((R.eax & 0xffffff00) | (((0x5a) & 0xff) << 0)) | 0; // 6d2525: mov al, 0x5a
        pc = 0x6d2598; continue; // 6d2527: jmp 0x6d2598
      case 0x6d2529:
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 6d2529: cmp dl, 0xb
        if (!R.cL) { pc = 0x6d2557; continue; } // 6d252c: jge 0x6d2557
        pc = 0x6d252e; continue;
      case 0x6d252e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d252e: mov al, byte ptr [esi + 0x21]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6d2531: cmp al, 0xff
        if (!R.cLE) { pc = 0x6d2594; continue; } // 6d2533: jg 0x6d2594
        pc = 0x6d2535; continue;
      case 0x6d2535:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2535: mov al, byte ptr [esi + 0x20]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6d2538: cmp al, 0xff
        if (!R.cLE) { pc = 0x6d2594; continue; } // 6d253a: jg 0x6d2594
        pc = 0x6d253c; continue;
      case 0x6d253c:
        R.ecx = (((R.m.u16(((R.ebx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d253c: movsx ecx, word ptr [ebx + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 6d2543: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d2548: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 6d254a: mov eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6d254c: sar eax, 1
        R.edx = ((R.eax >>> 0)) | 0; // 6d254e: mov edx, eax
        R.edx = (R.shr((R.edx >>> 0), 0x1f, 32)) | 0; // 6d2550: shr edx, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6d2553: add eax, edx
        pc = 0x6d2590; continue; // 6d2555: jmp 0x6d2590
      case 0x6d2557:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2557: mov cl, byte ptr [esi + 0x1f]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6d255a: cmp cl, 0xff
        if (R.zf) { pc = 0x6d25b0; continue; } // 6d255d: je 0x6d25b0
        pc = 0x6d255f; continue;
      case 0x6d255f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d255f: mov al, byte ptr [esi + 0x21]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6d2562: cmp al, 0xff
        if (R.cLE) { pc = 0x6d256a; continue; } // 6d2564: jle 0x6d256a
        pc = 0x6d2566; continue;
      case 0x6d2566:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d2566: sub al, cl
        pc = 0x6d2594; continue; // 6d2568: jmp 0x6d2594
      case 0x6d256a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d256a: mov al, byte ptr [esi + 0x20]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6d256d: cmp al, 0xff
        if (R.cLE) { pc = 0x6d2575; continue; } // 6d256f: jle 0x6d2575
        pc = 0x6d2571; continue;
      case 0x6d2571:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d2571: sub al, cl
        pc = 0x6d2594; continue; // 6d2573: jmp 0x6d2594
      case 0x6d2575:
        R.edx = (((R.m.u16(((R.ebx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d2575: movsx edx, word ptr [ebx + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 6d257c: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d2581: imul edx
        R.eax = ((R.edx >>> 0)) | 0; // 6d2583: mov eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6d2585: sar eax, 1
        R.edx = ((R.eax >>> 0)) | 0; // 6d2587: mov edx, eax
        R.edx = (R.shr((R.edx >>> 0), 0x1f, 32)) | 0; // 6d2589: shr edx, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6d258c: add eax, edx
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d258e: sub al, cl
        pc = 0x6d2590; continue;
      case 0x6d2590:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2590: mov dl, byte ptr [esp + 0x13]
        pc = 0x6d2594; continue;
      case 0x6d2594:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d2594: test al, al
        if (R.zf) { pc = 0x6d25b0; continue; } // 6d2596: je 0x6d25b0
        pc = 0x6d2598; continue;
      case 0x6d2598:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6d2598: mov ecx, dword ptr [esp + 0x18]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d259c: movsx eax, al
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d259f: add ecx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 6d25a1: mov dword ptr [esp + 0x18], ecx
        R.ecx = (((R.m.u8(((R.esi + 0x1b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d25a5: movsx ecx, byte ptr [esi + 0x1b]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6d25a9: imul ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x1c) | 0) >>> 0), (R.ecx >>> 0), 32)); // 6d25ac: add dword ptr [esp + 0x1c], ecx
        pc = 0x6d25b0; continue;
      case 0x6d25b0:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d25b0: inc dl
        R.sub(((R.edx >>> 0) & 0xff), 0x14, 8); // 6d25b2: cmp dl, 0x14
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d25b5: mov byte ptr [esp + 0x13], dl
        if (R.cL) { pc = 0x6d2090; continue; } // 6d25b9: jl 0x6d2090
        pc = 0x6d25bf; continue;
      case 0x6d25bf:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6d25bf: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d25c3: test eax, eax
        if (R.zf) { pc = 0x6d2601; continue; } // 6d25c5: je 0x6d2601
        pc = 0x6d25c7; continue;
      case 0x6d25c7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d25c7: mov cl, byte ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6d25cb: mov eax, dword ptr [ebx + 0x4792]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d25d1: test cl, cl
        if (R.zf) { pc = 0x6d25da; continue; } // 6d25d3: je 0x6d25da
        pc = 0x6d25d5; continue;
      case 0x6d25d5:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d25d5: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d25dd; continue; // 6d25d8: jmp 0x6d25dd
      case 0x6d25da:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d25da: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d25dd; continue;
      case 0x6d25dd:
        R.edx = (R.m.u32(((R.eax + 0x18) | 0) >>> 0)) | 0; // 6d25dd: mov edx, dword ptr [eax + 0x18]
        R.eax = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 6d25e0: mov eax, dword ptr [ecx + 0x69]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6d25e3: fild dword ptr [esp + 0x1c]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6d25e7: cmp edx, eax
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 6d25e9: fidiv dword ptr [esp + 0x18]
        if (!R.zf) { pc = 0x6d25f7; continue; } // 6d25ed: jne 0x6d25f7
        pc = 0x6d25ef; continue;
      case 0x6d25ef:
        R.st[0] = R.st[0] - 0.1; // 6d25ef: fsub qword ptr [0x967880]
        pc = 0x6d25fd; continue; // 6d25f5: jmp 0x6d25fd
      case 0x6d25f7:
        R.st[0] = R.st[0] + 0.2; // 6d25f7: fadd qword ptr [0x968918]
        pc = 0x6d25fd; continue;
      case 0x6d25fd:
        R.m.wf64(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 6d25fd: fstp qword ptr [esp + 0x30]
        pc = 0x6d2601; continue;
      case 0x6d2601:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2601: mov cl, byte ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6d2605: mov eax, dword ptr [ebx + 0x4792]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d260b: test cl, cl
        if (!R.zf) { pc = 0x6d265a; continue; } // 6d260d: jne 0x6d265a
        pc = 0x6d260f; continue;
      case 0x6d260f:
        R.esi = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d260f: mov esi, dword ptr [eax + 0x20]
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d2612: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6d2615; continue;
      case 0x6d2615:
        R.fpush(R.f64(((R.esp + 0x30) | 0))); // 6d2615: fld qword ptr [esp + 0x30]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2619: mov dl, byte ptr [ebx]
        R.push(0x1); // 6d261b: push 1
        R.m.wf32(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 6d261d: fstp dword ptr [esp + 0x2c]
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6d2621: mov edi, dword ptr [esp + 0x2c]
        R.push((R.edx >>> 0)); // 6d2625: push edx
        R.push((R.edi >>> 0)); // 6d2626: push edi
        R.push((R.eax >>> 0)); // 6d2627: push eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6d2628: mov eax, dword ptr [esp + 0x3c]
        R.push((R.esi >>> 0)); // 6d262c: push esi
        R.push((R.ecx >>> 0)); // 6d262d: push ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6d262e: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6d2631: lea edx, [eax + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6d2634: shl edx, 4
        R.eax = (((R.edx + R.ebx + 0x9032) | 0)) | 0; // 6d2637: lea eax, [edx + ebx + 0x9032]
        R.push((R.eax >>> 0)); // 6d263e: push eax
        R.call(0x6d3610, { n: 7, thisEcx: false, calleeClean: false }); // 6d263f: call 0x6d3610
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2644: mov al, byte ptr [esp + 0x30]
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 6d2648: add esp, 0x1c
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d264b: test al, al
        if (R.zf) { pc = 0x6d2662; continue; } // 6d264d: je 0x6d2662
        pc = 0x6d264f; continue;
      case 0x6d264f:
        R.ecx = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6d264f: mov ecx, dword ptr [ebx + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6d2655: mov eax, dword ptr [ecx + 0x20]
        pc = 0x6d266b; continue; // 6d2658: jmp 0x6d266b
      case 0x6d265a:
        R.esi = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6d265a: mov esi, dword ptr [eax + 0x1c]
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d265d: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6d2615; continue; // 6d2660: jmp 0x6d2615
      case 0x6d2662:
        R.edx = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6d2662: mov edx, dword ptr [ebx + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6d2668: mov eax, dword ptr [edx + 0x1c]
        pc = 0x6d266b; continue;
      case 0x6d266b:
        R.push((R.eax >>> 0)); // 6d266b: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6d266c: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d2671: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d2674: test eax, eax
        if (!R.zf) { pc = 0x6d268c; continue; } // 6d2676: jne 0x6d268c
        pc = 0x6d2678; continue;
      case 0x6d2678:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d2678: mov al, byte ptr [ebx]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6d267a: mov ecx, dword ptr [esp + 0x14]
        R.push(0x1); // 6d267e: push 1
        R.push((R.eax >>> 0)); // 6d2680: push eax
        R.push((R.edi >>> 0)); // 6d2681: push edi
        R.push((R.ecx >>> 0)); // 6d2682: push ecx
        R.push((R.ebx >>> 0)); // 6d2683: push ebx
        R.call(0x6d3de0, { n: 5, thisEcx: false, calleeClean: false }); // 6d2684: call 0x6d3de0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6d2689: add esp, 0x14
        pc = 0x6d268c; continue;
      case 0x6d268c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d268c: mov al, byte ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d2690: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6d2692: cmp al, 2
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d2694: mov byte ptr [esp + 0x14], al
        if (R.cL) { pc = 0x6d206b; continue; } // 6d2698: jl 0x6d206b
        pc = 0x6d269e; continue;
      case 0x6d269e:
        R.edi = (R.pop()) | 0; // 6d269e: pop edi
        R.esi = (R.pop()) | 0; // 6d269f: pop esi
        R.ebp = (R.pop()) | 0; // 6d26a0: pop ebp
        R.ebx = (R.pop()) | 0; // 6d26a1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x44, 32)) | 0; // 6d26a2: add esp, 0x44
        return R.ret(0); // 6d26a5: ret 
      default: throw new Error(`f_6d1cc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
