// 0x903cc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_903cc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x903cc0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x903cc0:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 903cc0: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 903cc6: push ebx
        R.push((R.esi >>> 0)); // 903cc7: push esi
        R.push((R.edi >>> 0)); // 903cc8: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 903cc9: mov edi, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 903ccb: xor bl, bl
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0xff); // 903ccd: mov byte ptr [esp + 0xf], 0xff
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, 0xff); // 903cd2: mov byte ptr [esp + 0xe], 0xff
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x438) | 0) >>> 0)) & 0xff) << 0)) | 0; // 903cd7: mov al, byte ptr [edi + 0x438]
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, 0xff); // 903cdd: mov byte ptr [esp + 0xc], 0xff
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 903ce2: test al, al
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 903ce4: mov byte ptr [esp + 0xd], bl
        if (R.cLE) { pc = 0x903eee; continue; } // 903ce8: jle 0x903eee
        pc = 0x903cee; continue;
      case 0x903cee:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 903cee: movsx eax, bl
        R.edx = (R.m.u32(((0x9cf2fc) | 0) >>> 0)) | 0; // 903cf1: mov edx, dword ptr [0x9cf2fc]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 903cf7: lea eax, [eax + eax*8]
        R.ecx = (R.m.u32(((R.edi + R.eax * 2) | 0) >>> 0)) | 0; // 903cfa: mov ecx, dword ptr [edi + eax*2]
        R.eax = (((R.edi + R.eax * 2) | 0)) | 0; // 903cfd: lea eax, [edi + eax*2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 903d00: cmp ecx, edx
        if (!R.zf) { pc = 0x903d0a; continue; } // 903d02: jne 0x903d0a
        pc = 0x903d04; continue;
      case 0x903d04:
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 903d04: mov byte ptr [esp + 0xf], bl
        pc = 0x903d24; continue; // 903d08: jmp 0x903d24
      case 0x903d0a:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf470) | 0) >>> 0), 32); // 903d0a: cmp ecx, dword ptr [0x9cf470]
        if (!R.zf) { pc = 0x903d18; continue; } // 903d10: jne 0x903d18
        pc = 0x903d12; continue;
      case 0x903d12:
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 903d12: mov byte ptr [esp + 0xe], bl
        pc = 0x903d24; continue; // 903d16: jmp 0x903d24
      case 0x903d18:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf240) | 0) >>> 0), 32); // 903d18: cmp ecx, dword ptr [0x9cf240]
        if (!R.zf) { pc = 0x903d24; continue; } // 903d1e: jne 0x903d24
        pc = 0x903d20; continue;
      case 0x903d20:
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 903d20: mov byte ptr [esp + 0xc], bl
        pc = 0x903d24; continue;
      case 0x903d24:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf3a0) | 0) >>> 0), 32); // 903d24: cmp ecx, dword ptr [0x9cf3a0]
        if (!R.zf) { pc = 0x903d30; continue; } // 903d2a: jne 0x903d30
        pc = 0x903d2c; continue;
      case 0x903d2c:
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, 0x0); // 903d2c: mov byte ptr [eax + 0xc], 0
        pc = 0x903d30; continue;
      case 0x903d30:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 903d30: cmp bl, 3
        if (!R.cL) { pc = 0x903d3b; continue; } // 903d33: jge 0x903d3b
        pc = 0x903d35; continue;
      case 0x903d35:
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, 0x4); // 903d35: mov byte ptr [eax + 0xc], 4
        pc = 0x903d60; continue; // 903d39: jmp 0x903d60
      case 0x903d3b:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 903d3b: cmp bl, 6
        if (!R.cL) { pc = 0x903d46; continue; } // 903d3e: jge 0x903d46
        pc = 0x903d40; continue;
      case 0x903d40:
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, 0x3); // 903d40: mov byte ptr [eax + 0xc], 3
        pc = 0x903d60; continue; // 903d44: jmp 0x903d60
      case 0x903d46:
        R.sub(((R.ebx >>> 0) & 0xff), 0xf, 8); // 903d46: cmp bl, 0xf
        if (!R.cL) { pc = 0x903d51; continue; } // 903d49: jge 0x903d51
        pc = 0x903d4b; continue;
      case 0x903d4b:
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, 0x2); // 903d4b: mov byte ptr [eax + 0xc], 2
        pc = 0x903d60; continue; // 903d4f: jmp 0x903d60
      case 0x903d51:
        R.sub(((R.ebx >>> 0) & 0xff), 0x30, 8); // 903d51: cmp bl, 0x30
        if (!R.cL) { pc = 0x903d5c; continue; } // 903d54: jge 0x903d5c
        pc = 0x903d56; continue;
      case 0x903d56:
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, 0x1); // 903d56: mov byte ptr [eax + 0xc], 1
        pc = 0x903d60; continue; // 903d5a: jmp 0x903d60
      case 0x903d5c:
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, 0x0); // 903d5c: mov byte ptr [eax + 0xc], 0
        pc = 0x903d60; continue;
      case 0x903d60:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 903d60: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0x9cf3a0) | 0) >>> 0)) | 0; // 903d62: mov edx, dword ptr [0x9cf3a0]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 903d68: cmp ecx, edx
        if (R.zf) { pc = 0x903d74; continue; } // 903d6a: je 0x903d74
        pc = 0x903d6c; continue;
      case 0x903d6c:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf450) | 0) >>> 0), 32); // 903d6c: cmp ecx, dword ptr [0x9cf450]
        if (!R.zf) { pc = 0x903d78; continue; } // 903d72: jne 0x903d78
        pc = 0x903d74; continue;
      case 0x903d74:
        R.m.w8(((R.eax + 0xd) | 0) >>> 0, 0x0); // 903d74: mov byte ptr [eax + 0xd], 0
        pc = 0x903d78; continue;
      case 0x903d78:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 903d78: cmp bl, 6
        if (!R.cL) { pc = 0x903d83; continue; } // 903d7b: jge 0x903d83
        pc = 0x903d7d; continue;
      case 0x903d7d:
        R.m.w8(((R.eax + 0xd) | 0) >>> 0, 0x3); // 903d7d: mov byte ptr [eax + 0xd], 3
        pc = 0x903db8; continue; // 903d81: jmp 0x903db8
      case 0x903d83:
        R.sub(((R.ebx >>> 0) & 0xff), 0x8, 8); // 903d83: cmp bl, 8
        if (!R.cL) { pc = 0x903d8e; continue; } // 903d86: jge 0x903d8e
        pc = 0x903d88; continue;
      case 0x903d88:
        R.m.w8(((R.eax + 0xd) | 0) >>> 0, 0x4); // 903d88: mov byte ptr [eax + 0xd], 4
        pc = 0x903db8; continue; // 903d8c: jmp 0x903db8
      case 0x903d8e:
        R.sub(((R.ebx >>> 0) & 0xff), 0xf, 8); // 903d8e: cmp bl, 0xf
        if (!R.cL) { pc = 0x903d99; continue; } // 903d91: jge 0x903d99
        pc = 0x903d93; continue;
      case 0x903d93:
        R.m.w8(((R.eax + 0xd) | 0) >>> 0, 0x2); // 903d93: mov byte ptr [eax + 0xd], 2
        pc = 0x903db8; continue; // 903d97: jmp 0x903db8
      case 0x903d99:
        R.sub(((R.ebx >>> 0) & 0xff), 0x15, 8); // 903d99: cmp bl, 0x15
        if (!R.cL) { pc = 0x903da4; continue; } // 903d9c: jge 0x903da4
        pc = 0x903d9e; continue;
      case 0x903d9e:
        R.m.w8(((R.eax + 0xd) | 0) >>> 0, 0x3); // 903d9e: mov byte ptr [eax + 0xd], 3
        pc = 0x903db8; continue; // 903da2: jmp 0x903db8
      case 0x903da4:
        R.sub(((R.ebx >>> 0) & 0xff), 0x30, 8); // 903da4: cmp bl, 0x30
        if (!R.cL) { pc = 0x903daf; continue; } // 903da7: jge 0x903daf
        pc = 0x903da9; continue;
      case 0x903da9:
        R.m.w8(((R.eax + 0xd) | 0) >>> 0, 0x2); // 903da9: mov byte ptr [eax + 0xd], 2
        pc = 0x903db8; continue; // 903dad: jmp 0x903db8
      case 0x903daf:
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 903daf: cmp bl, 0x32
        if (!R.cL) { pc = 0x903db8; continue; } // 903db2: jge 0x903db8
        pc = 0x903db4; continue;
      case 0x903db4:
        R.m.w8(((R.eax + 0xd) | 0) >>> 0, 0x1); // 903db4: mov byte ptr [eax + 0xd], 1
        pc = 0x903db8; continue;
      case 0x903db8:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 903db8: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0x9cf3d4) | 0) >>> 0)) | 0; // 903dba: mov edx, dword ptr [0x9cf3d4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 903dc0: cmp ecx, edx
        if (R.zf) { pc = 0x903eda; continue; } // 903dc2: je 0x903eda
        pc = 0x903dc8; continue;
      case 0x903dc8:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf450) | 0) >>> 0), 32); // 903dc8: cmp ecx, dword ptr [0x9cf450]
        if (R.zf) { pc = 0x903eda; continue; } // 903dce: je 0x903eda
        pc = 0x903dd4; continue;
      case 0x903dd4:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf20c) | 0) >>> 0), 32); // 903dd4: cmp ecx, dword ptr [0x9cf20c]
        if (R.zf) { pc = 0x903eda; continue; } // 903dda: je 0x903eda
        pc = 0x903de0; continue;
      case 0x903de0:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf258) | 0) >>> 0), 32); // 903de0: cmp ecx, dword ptr [0x9cf258]
        if (R.zf) { pc = 0x903eda; continue; } // 903de6: je 0x903eda
        pc = 0x903dec; continue;
      case 0x903dec:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf3a0) | 0) >>> 0), 32); // 903dec: cmp ecx, dword ptr [0x9cf3a0]
        if (R.zf) { pc = 0x903eda; continue; } // 903df2: je 0x903eda
        pc = 0x903df8; continue;
      case 0x903df8:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf45c) | 0) >>> 0), 32); // 903df8: cmp ecx, dword ptr [0x9cf45c]
        if (!R.zf) { pc = 0x903e09; continue; } // 903dfe: jne 0x903e09
        pc = 0x903e00; continue;
      case 0x903e00:
        R.m.w8(((R.eax + 0xe) | 0) >>> 0, 0x1); // 903e00: mov byte ptr [eax + 0xe], 1
        pc = 0x903ede; continue; // 903e04: jmp 0x903ede
      case 0x903e09:
        R.edx = (R.m.u32(((0x9cf300) | 0) >>> 0)) | 0; // 903e09: mov edx, dword ptr [0x9cf300]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 903e0f: mov si, word ptr [0xae2c92]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 903e16: cmp ecx, edx
        if (!R.zf) { pc = 0x903e2a; continue; } // 903e18: jne 0x903e2a
        pc = 0x903e1a; continue;
      case 0x903e1a:
        R.sub(((R.esi >>> 0) & 0xffff), 0x7d1, 16); // 903e1a: cmp si, 0x7d1
        if (!R.zf) { pc = 0x903e2a; continue; } // 903e1f: jne 0x903e2a
        pc = 0x903e21; continue;
      case 0x903e21:
        R.m.w8(((R.eax + 0xe) | 0) >>> 0, 0x4); // 903e21: mov byte ptr [eax + 0xe], 4
        pc = 0x903ede; continue; // 903e25: jmp 0x903ede
      case 0x903e2a:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf314) | 0) >>> 0), 32); // 903e2a: cmp ecx, dword ptr [0x9cf314]
        if (!R.zf) { pc = 0x903e42; continue; } // 903e30: jne 0x903e42
        pc = 0x903e32; continue;
      case 0x903e32:
        R.sub(((R.esi >>> 0) & 0xffff), 0x7d1, 16); // 903e32: cmp si, 0x7d1
        if (!R.zf) { pc = 0x903e42; continue; } // 903e37: jne 0x903e42
        pc = 0x903e39; continue;
      case 0x903e39:
        R.m.w8(((R.eax + 0xe) | 0) >>> 0, 0x3); // 903e39: mov byte ptr [eax + 0xe], 3
        pc = 0x903ede; continue; // 903e3d: jmp 0x903ede
      case 0x903e42:
        R.edx = (R.m.u32(((0x9cf434) | 0) >>> 0)) | 0; // 903e42: mov edx, dword ptr [0x9cf434]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 903e48: cmp ecx, edx
        if (R.zf) { pc = 0x903e64; continue; } // 903e4a: je 0x903e64
        pc = 0x903e4c; continue;
      case 0x903e4c:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf408) | 0) >>> 0), 32); // 903e4c: cmp ecx, dword ptr [0x9cf408]
        if (R.zf) { pc = 0x903e64; continue; } // 903e52: je 0x903e64
        pc = 0x903e54; continue;
      case 0x903e54:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf488) | 0) >>> 0), 32); // 903e54: cmp ecx, dword ptr [0x9cf488]
        if (R.zf) { pc = 0x903e64; continue; } // 903e5a: je 0x903e64
        pc = 0x903e5c; continue;
      case 0x903e5c:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf448) | 0) >>> 0), 32); // 903e5c: cmp ecx, dword ptr [0x9cf448]
        if (!R.zf) { pc = 0x903e6b; continue; } // 903e62: jne 0x903e6b
        pc = 0x903e64; continue;
      case 0x903e64:
        R.sub(((R.esi >>> 0) & 0xffff), 0x7d1, 16); // 903e64: cmp si, 0x7d1
        if (R.zf) { pc = 0x903eda; continue; } // 903e69: je 0x903eda
        pc = 0x903e6b; continue;
      case 0x903e6b:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf2e4) | 0) >>> 0), 32); // 903e6b: cmp ecx, dword ptr [0x9cf2e4]
        if (!R.zf) { pc = 0x903e80; continue; } // 903e71: jne 0x903e80
        pc = 0x903e73; continue;
      case 0x903e73:
        R.sub(((R.esi >>> 0) & 0xffff), 0x7d1, 16); // 903e73: cmp si, 0x7d1
        if (R.zf) { pc = 0x903e80; continue; } // 903e78: je 0x903e80
        pc = 0x903e7a; continue;
      case 0x903e7a:
        R.m.w8(((R.eax + 0xe) | 0) >>> 0, 0x1); // 903e7a: mov byte ptr [eax + 0xe], 1
        pc = 0x903ede; continue; // 903e7e: jmp 0x903ede
      case 0x903e80:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf360) | 0) >>> 0), 32); // 903e80: cmp ecx, dword ptr [0x9cf360]
        if (R.zf) { pc = 0x903e8c; continue; } // 903e86: je 0x903e8c
        pc = 0x903e88; continue;
      case 0x903e88:
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 903e88: cmp ecx, edx
        if (!R.zf) { pc = 0x903e99; continue; } // 903e8a: jne 0x903e99
        pc = 0x903e8c; continue;
      case 0x903e8c:
        R.sub(((R.esi >>> 0) & 0xffff), 0x7d1, 16); // 903e8c: cmp si, 0x7d1
        if (!R.zf) { pc = 0x903e99; continue; } // 903e91: jne 0x903e99
        pc = 0x903e93; continue;
      case 0x903e93:
        R.m.w8(((R.eax + 0xe) | 0) >>> 0, 0x1); // 903e93: mov byte ptr [eax + 0xe], 1
        pc = 0x903ede; continue; // 903e97: jmp 0x903ede
      case 0x903e99:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 903e99: mov dl, byte ptr [esp + 0xd]
        R.sub(((R.edx >>> 0) & 0xff), 0x10, 8); // 903e9d: cmp dl, 0x10
        if (R.cL) { pc = 0x903ece; continue; } // 903ea0: jl 0x903ece
        pc = 0x903ea2; continue;
      case 0x903ea2:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf244) | 0) >>> 0), 32); // 903ea2: cmp ecx, dword ptr [0x9cf244]
        if (!R.zf) { pc = 0x903eb1; continue; } // 903ea8: jne 0x903eb1
        pc = 0x903eaa; continue;
      case 0x903eaa:
        R.sub(((R.esi >>> 0) & 0xffff), 0x7d0, 16); // 903eaa: cmp si, 0x7d0
        if (R.zf) { pc = 0x903ece; continue; } // 903eaf: je 0x903ece
        pc = 0x903eb1; continue;
      case 0x903eb1:
        R.sub(((R.edx >>> 0) & 0xff), 0x2b, 8); // 903eb1: cmp dl, 0x2b
        if (!R.cL) { pc = 0x903ec2; continue; } // 903eb4: jge 0x903ec2
        pc = 0x903eb6; continue;
      case 0x903eb6:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 903eb6: inc dl
        R.m.w8(((R.eax + 0xe) | 0) >>> 0, 0x1); // 903eb8: mov byte ptr [eax + 0xe], 1
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 903ebc: mov byte ptr [esp + 0xd], dl
        pc = 0x903ede; continue; // 903ec0: jmp 0x903ede
      case 0x903ec2:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 903ec2: inc dl
        R.m.w8(((R.eax + 0xe) | 0) >>> 0, 0x0); // 903ec4: mov byte ptr [eax + 0xe], 0
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 903ec8: mov byte ptr [esp + 0xd], dl
        pc = 0x903ede; continue; // 903ecc: jmp 0x903ede
      case 0x903ece:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 903ece: inc dl
        R.m.w8(((R.eax + 0xe) | 0) >>> 0, 0x2); // 903ed0: mov byte ptr [eax + 0xe], 2
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 903ed4: mov byte ptr [esp + 0xd], dl
        pc = 0x903ede; continue; // 903ed8: jmp 0x903ede
      case 0x903eda:
        R.m.w8(((R.eax + 0xe) | 0) >>> 0, 0x0); // 903eda: mov byte ptr [eax + 0xe], 0
        pc = 0x903ede; continue;
      case 0x903ede:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x438) | 0) >>> 0)) & 0xff) << 0)) | 0; // 903ede: mov al, byte ptr [edi + 0x438]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 903ee4: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 903ee6: cmp bl, al
        if (R.cL) { pc = 0x903cee; continue; } // 903ee8: jl 0x903cee
        pc = 0x903eee; continue;
      case 0x903eee:
        R.sub(R.m.u16(((0xae2c92) | 0) >>> 0), 0x7d1, 16); // 903eee: cmp word ptr [0xae2c92], 0x7d1
        if (!R.zf) { pc = 0x903f83; continue; } // 903ef7: jne 0x903f83
        pc = 0x903efd; continue;
      case 0x903efd:
        R.sub(R.m.u8(((R.esp + 0xf) | 0) >>> 0), 0xff, 8); // 903efd: cmp byte ptr [esp + 0xf], 0xff
        if (R.zf) { pc = 0x903f12; continue; } // 903f02: je 0x903f12
        pc = 0x903f04; continue;
      case 0x903f04:
        R.sub(R.m.u8(((R.esp + 0xe) | 0) >>> 0), 0xff, 8); // 903f04: cmp byte ptr [esp + 0xe], 0xff
        if (R.zf) { pc = 0x903f12; continue; } // 903f09: je 0x903f12
        pc = 0x903f0b; continue;
      case 0x903f0b:
        R.sub(R.m.u8(((R.esp + 0xc) | 0) >>> 0), 0xff, 8); // 903f0b: cmp byte ptr [esp + 0xc], 0xff
        if (!R.zf) { pc = 0x903f75; continue; } // 903f10: jne 0x903f75
        pc = 0x903f12; continue;
      case 0x903f12:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 903f12: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 903f16: lea edx, [esp + 0x110]
        R.push((R.ecx >>> 0)); // 903f1d: push ecx
        R.push((R.edx >>> 0)); // 903f1e: push edx
        R.push(0x0); // 903f1f: push 0
        R.push(0x0); // 903f21: push 0
        R.push(0xaa1a1c); // 903f23: push 0xaa1a1c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 903f28: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 903f2d: add esp, 0x14
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 903f30: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 903f34: lea ecx, [esp + 0x110]
        R.push(0x285); // 903f3b: push 0x285
        R.push((R.eax >>> 0)); // 903f40: push eax
        R.push((R.ecx >>> 0)); // 903f41: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 903f42: call 0x90d130
        R.push((R.eax >>> 0)); // 903f47: push eax
        R.push(0x9870e8); // 903f48: push 0x9870e8
        R.push(0xae24d0); // 903f4d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 903f52: call 0x944c9f
        R.push(0x0); // 903f57: push 0
        R.push(0xae24d0); // 903f59: push 0xae24d0
        R.push(0x9870e0); // 903f5e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 903f63: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 903f68: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 903f6b: mov dword ptr [0xb67a34], 0
        pc = 0x903f75; continue;
      case 0x903f75:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 903f75: mov bl, byte ptr [esp + 0xf]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 903f79: mov dl, byte ptr [esp + 0xe]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 903f7d: mov al, byte ptr [esp + 0xc]
        pc = 0x903fb7; continue; // 903f81: jmp 0x903fb7
      case 0x903f83:
        R.edx = (((R.m.u8(((R.edi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 903f83: movsx edx, byte ptr [edi + 0x438]
        R.push((R.edx >>> 0)); // 903f8a: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 903f8b: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 903f90: mov bl, al
        R.eax = (((R.m.u8(((R.edi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 903f92: movsx eax, byte ptr [edi + 0x438]
        R.push((R.eax >>> 0)); // 903f99: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 903f9a: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.edi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 903f9f: movsx ecx, byte ptr [edi + 0x438]
        R.push((R.ecx >>> 0)); // 903fa6: push ecx
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 903fa7: mov byte ptr [esp + 0x18], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 903fab: call 0x90cfc0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 903fb0: mov dl, byte ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 903fb4: add esp, 0xc
        pc = 0x903fb7; continue;
      case 0x903fb7:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 903fb7: cmp bl, 0xff
        if (R.zf) { pc = 0x903f83; continue; } // 903fba: je 0x903f83
        pc = 0x903fbc; continue;
      case 0x903fbc:
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 903fbc: cmp dl, 0xff
        if (R.zf) { pc = 0x903f83; continue; } // 903fbf: je 0x903f83
        pc = 0x903fc1; continue;
      case 0x903fc1:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 903fc1: cmp al, 0xff
        if (R.zf) { pc = 0x903f83; continue; } // 903fc3: je 0x903f83
        pc = 0x903fc5; continue;
      case 0x903fc5:
        R.sub(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 903fc5: cmp bl, dl
        if (R.zf) { pc = 0x903f83; continue; } // 903fc7: je 0x903f83
        pc = 0x903fc9; continue;
      case 0x903fc9:
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 903fc9: cmp bl, al
        if (R.zf) { pc = 0x903f83; continue; } // 903fcb: je 0x903f83
        pc = 0x903fcd; continue;
      case 0x903fcd:
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 903fcd: cmp dl, al
        if (R.zf) { pc = 0x903f83; continue; } // 903fcf: je 0x903f83
        pc = 0x903fd1; continue;
      case 0x903fd1:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 903fd1: movsx ecx, bl
        R.esi = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 903fd4: mov esi, dword ptr [0x9cf360]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 903fda: lea ecx, [ecx + ecx*8]
        R.sub(R.m.u32(((R.edi + R.ecx * 2) | 0) >>> 0), (R.esi >>> 0), 32); // 903fdd: cmp dword ptr [edi + ecx*2], esi
        if (R.zf) { pc = 0x903f83; continue; } // 903fe0: je 0x903f83
        pc = 0x903fe2; continue;
      case 0x903fe2:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 903fe2: movsx ecx, dl
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 903fe5: lea ecx, [ecx + ecx*8]
        R.sub(R.m.u32(((R.edi + R.ecx * 2) | 0) >>> 0), (R.esi >>> 0), 32); // 903fe8: cmp dword ptr [edi + ecx*2], esi
        if (R.zf) { pc = 0x903f83; continue; } // 903feb: je 0x903f83
        pc = 0x903fed; continue;
      case 0x903fed:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 903fed: movsx ecx, al
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 903ff0: lea ecx, [ecx + ecx*8]
        R.sub(R.m.u32(((R.edi + R.ecx * 2) | 0) >>> 0), (R.esi >>> 0), 32); // 903ff3: cmp dword ptr [edi + ecx*2], esi
        if (R.zf) { pc = 0x903f83; continue; } // 903ff6: je 0x903f83
        pc = 0x903ff8; continue;
      case 0x903ff8:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 903ff8: movsx ecx, bl
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 903ffb: movsx eax, al
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 903ffe: lea ecx, [ecx + ecx*8]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 904001: lea eax, [eax + eax*8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + R.ecx * 2 + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904004: mov bl, byte ptr [edi + ecx*2 + 0xd]
        R.ecx = (((R.edi + R.ecx * 2 + 0xd) | 0)) | 0; // 904008: lea ecx, [edi + ecx*2 + 0xd]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90400c: inc bl
        R.eax = (((R.edi + R.eax * 2 + 0xd) | 0)) | 0; // 90400e: lea eax, [edi + eax*2 + 0xd]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 904012: mov byte ptr [ecx], bl
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 904014: movsx ecx, dl
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 904017: lea edx, [ecx + ecx*8]
        R.ecx = (((R.edi + R.edx * 2 + 0xd) | 0)) | 0; // 90401a: lea ecx, [edi + edx*2 + 0xd]
        R.edi = (R.pop()) | 0; // 90401e: pop edi
        R.esi = (R.pop()) | 0; // 90401f: pop esi
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904020: mov dl, byte ptr [ecx]
        R.ebx = (R.pop()) | 0; // 904022: pop ebx
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 904023: inc dl
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 904025: mov byte ptr [ecx], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904027: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 904029: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 90402b: mov byte ptr [eax], cl
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 90402d: add esp, 0x204
        return R.ret(0); // 904033: ret 
      default: throw new Error(`f_903cc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
