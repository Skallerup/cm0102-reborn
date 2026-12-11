// 0x6d5d80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d5d80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d5d80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d5d80:
        R.push((R.ecx >>> 0)); // 6d5d80: push ecx
        R.push((R.ebx >>> 0)); // 6d5d81: push ebx
        R.push((R.esi >>> 0)); // 6d5d82: push esi
        R.push(0x3); // 6d5d83: push 3
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0x0); // 6d5d85: mov byte ptr [esp + 0xf], 0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d5d8a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d5d8f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d5d92: test eax, eax
        if (R.zf) { pc = 0x6d5da3; continue; } // 6d5d94: je 0x6d5da3
        pc = 0x6d5d96; continue;
      case 0x6d5d96:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6d5d96: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.pop()) | 0; // 6d5d9a: pop esi
        R.ebx = (R.pop()) | 0; // 6d5d9b: pop ebx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d5d9c: mov ax, word ptr [eax]
        R.ecx = (R.pop()) | 0; // 6d5d9f: pop ecx
        return R.ret(3); // 6d5da0: ret 0xc
      case 0x6d5da3:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6d5da3: mov ebx, dword ptr [esp + 0x14]
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 6d5da7: cmp bl, 4
        if (R.zf) { pc = 0x6d5db6; continue; } // 6d5daa: je 0x6d5db6
        pc = 0x6d5dac; continue;
      case 0x6d5dac:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 6d5dac: cmp bl, 3
        if (R.zf) { pc = 0x6d5db6; continue; } // 6d5daf: je 0x6d5db6
        pc = 0x6d5db1; continue;
      case 0x6d5db1:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6d5db1: cmp bl, 2
        if (!R.zf) { pc = 0x6d5dbb; continue; } // 6d5db4: jne 0x6d5dbb
        pc = 0x6d5db6; continue;
      case 0x6d5db6:
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, 0x1); // 6d5db6: mov byte ptr [esp + 0xb], 1
        pc = 0x6d5dbb; continue;
      case 0x6d5dbb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d5dbb: mov al, byte ptr [esp + 0x18]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6d5dbf: mov esi, dword ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6d5dc3: cmp al, 1
        if (!R.zf) { pc = 0x6d5e52; continue; } // 6d5dc5: jne 0x6d5e52
        pc = 0x6d5dcb; continue;
      case 0x6d5dcb:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d5dcb: mov ax, word ptr [esi]
        R.sub(((R.eax >>> 0) & 0xffff), 0x216f, 16); // 6d5dce: cmp ax, 0x216f
        if (!R.zf) { pc = 0x6d5dde; continue; } // 6d5dd2: jne 0x6d5dde
        pc = 0x6d5dd4; continue;
      case 0x6d5dd4:
        R.esi = (R.pop()) | 0; // 6d5dd4: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2199) & 0xffff) << 0)) | 0; // 6d5dd5: mov ax, 0x2199
        R.ebx = (R.pop()) | 0; // 6d5dd9: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5dda: pop ecx
        return R.ret(3); // 6d5ddb: ret 0xc
      case 0x6d5dde:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2150, 16); // 6d5dde: cmp ax, 0x2150
        if (!R.zf) { pc = 0x6d5dee; continue; } // 6d5de2: jne 0x6d5dee
        pc = 0x6d5de4; continue;
      case 0x6d5de4:
        R.esi = (R.pop()) | 0; // 6d5de4: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2197) & 0xffff) << 0)) | 0; // 6d5de5: mov ax, 0x2197
        R.ebx = (R.pop()) | 0; // 6d5de9: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5dea: pop ecx
        return R.ret(3); // 6d5deb: ret 0xc
      case 0x6d5dee:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2112, 16); // 6d5dee: cmp ax, 0x2112
        if (!R.zf) { pc = 0x6d5dfe; continue; } // 6d5df2: jne 0x6d5dfe
        pc = 0x6d5df4; continue;
      case 0x6d5df4:
        R.esi = (R.pop()) | 0; // 6d5df4: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2195) & 0xffff) << 0)) | 0; // 6d5df5: mov ax, 0x2195
        R.ebx = (R.pop()) | 0; // 6d5df9: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5dfa: pop ecx
        return R.ret(3); // 6d5dfb: ret 0xc
      case 0x6d5dfe:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1fee, 16); // 6d5dfe: cmp ax, 0x1fee
        if (!R.zf) { pc = 0x6d5e0e; continue; } // 6d5e02: jne 0x6d5e0e
        pc = 0x6d5e04; continue;
      case 0x6d5e04:
        R.esi = (R.pop()) | 0; // 6d5e04: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x218d) & 0xffff) << 0)) | 0; // 6d5e05: mov ax, 0x218d
        R.ebx = (R.pop()) | 0; // 6d5e09: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5e0a: pop ecx
        return R.ret(3); // 6d5e0b: ret 0xc
      case 0x6d5e0e:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1f49, 16); // 6d5e0e: cmp ax, 0x1f49
        if (!R.zf) { pc = 0x6d5e1e; continue; } // 6d5e12: jne 0x6d5e1e
        pc = 0x6d5e14; continue;
      case 0x6d5e14:
        R.esi = (R.pop()) | 0; // 6d5e14: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2182) & 0xffff) << 0)) | 0; // 6d5e15: mov ax, 0x2182
        R.ebx = (R.pop()) | 0; // 6d5e19: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5e1a: pop ecx
        return R.ret(3); // 6d5e1b: ret 0xc
      case 0x6d5e1e:
        R.sub(((R.eax >>> 0) & 0xffff), 0x205a, 16); // 6d5e1e: cmp ax, 0x205a
        if (!R.zf) { pc = 0x6d5e2e; continue; } // 6d5e22: jne 0x6d5e2e
        pc = 0x6d5e24; continue;
      case 0x6d5e24:
        R.esi = (R.pop()) | 0; // 6d5e24: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2190) & 0xffff) << 0)) | 0; // 6d5e25: mov ax, 0x2190
        R.ebx = (R.pop()) | 0; // 6d5e29: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5e2a: pop ecx
        return R.ret(3); // 6d5e2b: ret 0xc
      case 0x6d5e2e:
        R.sub(((R.eax >>> 0) & 0xffff), 0x205b, 16); // 6d5e2e: cmp ax, 0x205b
        if (!R.zf) { pc = 0x6d5e3e; continue; } // 6d5e32: jne 0x6d5e3e
        pc = 0x6d5e34; continue;
      case 0x6d5e34:
        R.esi = (R.pop()) | 0; // 6d5e34: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2191) & 0xffff) << 0)) | 0; // 6d5e35: mov ax, 0x2191
        R.ebx = (R.pop()) | 0; // 6d5e39: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5e3a: pop ecx
        return R.ret(3); // 6d5e3b: ret 0xc
      case 0x6d5e3e:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2079, 16); // 6d5e3e: cmp ax, 0x2079
        if (!R.zf) { pc = 0x6d602e; continue; } // 6d5e42: jne 0x6d602e
        pc = 0x6d5e48; continue;
      case 0x6d5e48:
        R.esi = (R.pop()) | 0; // 6d5e48: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2192) & 0xffff) << 0)) | 0; // 6d5e49: mov ax, 0x2192
        R.ebx = (R.pop()) | 0; // 6d5e4d: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5e4e: pop ecx
        return R.ret(3); // 6d5e4f: ret 0xc
      case 0x6d5e52:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6d5e52: cmp al, 2
        if (!R.zf) { pc = 0x6d5f01; continue; } // 6d5e54: jne 0x6d5f01
        pc = 0x6d5e5a; continue;
      case 0x6d5e5a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d5e5a: mov ax, word ptr [esi]
        R.sub(((R.eax >>> 0) & 0xffff), 0x216f, 16); // 6d5e5d: cmp ax, 0x216f
        if (!R.zf) { pc = 0x6d5e6d; continue; } // 6d5e61: jne 0x6d5e6d
        pc = 0x6d5e63; continue;
      case 0x6d5e63:
        R.esi = (R.pop()) | 0; // 6d5e63: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2199) & 0xffff) << 0)) | 0; // 6d5e64: mov ax, 0x2199
        R.ebx = (R.pop()) | 0; // 6d5e68: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5e69: pop ecx
        return R.ret(3); // 6d5e6a: ret 0xc
      case 0x6d5e6d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2150, 16); // 6d5e6d: cmp ax, 0x2150
        if (!R.zf) { pc = 0x6d5e7d; continue; } // 6d5e71: jne 0x6d5e7d
        pc = 0x6d5e73; continue;
      case 0x6d5e73:
        R.esi = (R.pop()) | 0; // 6d5e73: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2197) & 0xffff) << 0)) | 0; // 6d5e74: mov ax, 0x2197
        R.ebx = (R.pop()) | 0; // 6d5e78: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5e79: pop ecx
        return R.ret(3); // 6d5e7a: ret 0xc
      case 0x6d5e7d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2112, 16); // 6d5e7d: cmp ax, 0x2112
        if (!R.zf) { pc = 0x6d5e8d; continue; } // 6d5e81: jne 0x6d5e8d
        pc = 0x6d5e83; continue;
      case 0x6d5e83:
        R.esi = (R.pop()) | 0; // 6d5e83: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2195) & 0xffff) << 0)) | 0; // 6d5e84: mov ax, 0x2195
        R.ebx = (R.pop()) | 0; // 6d5e88: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5e89: pop ecx
        return R.ret(3); // 6d5e8a: ret 0xc
      case 0x6d5e8d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1fe6, 16); // 6d5e8d: cmp ax, 0x1fe6
        if (!R.zf) { pc = 0x6d5e9d; continue; } // 6d5e91: jne 0x6d5e9d
        pc = 0x6d5e93; continue;
      case 0x6d5e93:
        R.esi = (R.pop()) | 0; // 6d5e93: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2193) & 0xffff) << 0)) | 0; // 6d5e94: mov ax, 0x2193
        R.ebx = (R.pop()) | 0; // 6d5e98: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5e99: pop ecx
        return R.ret(3); // 6d5e9a: ret 0xc
      case 0x6d5e9d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1fee, 16); // 6d5e9d: cmp ax, 0x1fee
        if (!R.zf) { pc = 0x6d5ead; continue; } // 6d5ea1: jne 0x6d5ead
        pc = 0x6d5ea3; continue;
      case 0x6d5ea3:
        R.esi = (R.pop()) | 0; // 6d5ea3: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x218d) & 0xffff) << 0)) | 0; // 6d5ea4: mov ax, 0x218d
        R.ebx = (R.pop()) | 0; // 6d5ea8: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5ea9: pop ecx
        return R.ret(3); // 6d5eaa: ret 0xc
      case 0x6d5ead:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1f48, 16); // 6d5ead: cmp ax, 0x1f48
        if (!R.zf) { pc = 0x6d5ebd; continue; } // 6d5eb1: jne 0x6d5ebd
        pc = 0x6d5eb3; continue;
      case 0x6d5eb3:
        R.esi = (R.pop()) | 0; // 6d5eb3: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2181) & 0xffff) << 0)) | 0; // 6d5eb4: mov ax, 0x2181
        R.ebx = (R.pop()) | 0; // 6d5eb8: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5eb9: pop ecx
        return R.ret(3); // 6d5eba: ret 0xc
      case 0x6d5ebd:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1f41, 16); // 6d5ebd: cmp ax, 0x1f41
        if (!R.zf) { pc = 0x6d5ecd; continue; } // 6d5ec1: jne 0x6d5ecd
        pc = 0x6d5ec3; continue;
      case 0x6d5ec3:
        R.esi = (R.pop()) | 0; // 6d5ec3: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2180) & 0xffff) << 0)) | 0; // 6d5ec4: mov ax, 0x2180
        R.ebx = (R.pop()) | 0; // 6d5ec8: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5ec9: pop ecx
        return R.ret(3); // 6d5eca: ret 0xc
      case 0x6d5ecd:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1f44, 16); // 6d5ecd: cmp ax, 0x1f44
        if (!R.zf) { pc = 0x6d5edd; continue; } // 6d5ed1: jne 0x6d5edd
        pc = 0x6d5ed3; continue;
      case 0x6d5ed3:
        R.esi = (R.pop()) | 0; // 6d5ed3: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2187) & 0xffff) << 0)) | 0; // 6d5ed4: mov ax, 0x2187
        R.ebx = (R.pop()) | 0; // 6d5ed8: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5ed9: pop ecx
        return R.ret(3); // 6d5eda: ret 0xc
      case 0x6d5edd:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1f86, 16); // 6d5edd: cmp ax, 0x1f86
        if (!R.zf) { pc = 0x6d5eed; continue; } // 6d5ee1: jne 0x6d5eed
        pc = 0x6d5ee3; continue;
      case 0x6d5ee3:
        R.esi = (R.pop()) | 0; // 6d5ee3: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2189) & 0xffff) << 0)) | 0; // 6d5ee4: mov ax, 0x2189
        R.ebx = (R.pop()) | 0; // 6d5ee8: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5ee9: pop ecx
        return R.ret(3); // 6d5eea: ret 0xc
      case 0x6d5eed:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1fa2, 16); // 6d5eed: cmp ax, 0x1fa2
        if (!R.zf) { pc = 0x6d602e; continue; } // 6d5ef1: jne 0x6d602e
        pc = 0x6d5ef7; continue;
      case 0x6d5ef7:
        R.esi = (R.pop()) | 0; // 6d5ef7: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x218a) & 0xffff) << 0)) | 0; // 6d5ef8: mov ax, 0x218a
        R.ebx = (R.pop()) | 0; // 6d5efc: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5efd: pop ecx
        return R.ret(3); // 6d5efe: ret 0xc
      case 0x6d5f01:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6d5f01: cmp al, 8
        if (!R.zf) { pc = 0x6d5fb0; continue; } // 6d5f03: jne 0x6d5fb0
        pc = 0x6d5f09; continue;
      case 0x6d5f09:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d5f09: mov ax, word ptr [esi]
        R.sub(((R.eax >>> 0) & 0xffff), 0x216f, 16); // 6d5f0c: cmp ax, 0x216f
        if (!R.zf) { pc = 0x6d5f1c; continue; } // 6d5f10: jne 0x6d5f1c
        pc = 0x6d5f12; continue;
      case 0x6d5f12:
        R.esi = (R.pop()) | 0; // 6d5f12: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2199) & 0xffff) << 0)) | 0; // 6d5f13: mov ax, 0x2199
        R.ebx = (R.pop()) | 0; // 6d5f17: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5f18: pop ecx
        return R.ret(3); // 6d5f19: ret 0xc
      case 0x6d5f1c:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2150, 16); // 6d5f1c: cmp ax, 0x2150
        if (!R.zf) { pc = 0x6d5f2c; continue; } // 6d5f20: jne 0x6d5f2c
        pc = 0x6d5f22; continue;
      case 0x6d5f22:
        R.esi = (R.pop()) | 0; // 6d5f22: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2197) & 0xffff) << 0)) | 0; // 6d5f23: mov ax, 0x2197
        R.ebx = (R.pop()) | 0; // 6d5f27: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5f28: pop ecx
        return R.ret(3); // 6d5f29: ret 0xc
      case 0x6d5f2c:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2112, 16); // 6d5f2c: cmp ax, 0x2112
        if (!R.zf) { pc = 0x6d5f3c; continue; } // 6d5f30: jne 0x6d5f3c
        pc = 0x6d5f32; continue;
      case 0x6d5f32:
        R.esi = (R.pop()) | 0; // 6d5f32: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2195) & 0xffff) << 0)) | 0; // 6d5f33: mov ax, 0x2195
        R.ebx = (R.pop()) | 0; // 6d5f37: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5f38: pop ecx
        return R.ret(3); // 6d5f39: ret 0xc
      case 0x6d5f3c:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1fe6, 16); // 6d5f3c: cmp ax, 0x1fe6
        if (!R.zf) { pc = 0x6d5f4c; continue; } // 6d5f40: jne 0x6d5f4c
        pc = 0x6d5f42; continue;
      case 0x6d5f42:
        R.esi = (R.pop()) | 0; // 6d5f42: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2193) & 0xffff) << 0)) | 0; // 6d5f43: mov ax, 0x2193
        R.ebx = (R.pop()) | 0; // 6d5f47: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5f48: pop ecx
        return R.ret(3); // 6d5f49: ret 0xc
      case 0x6d5f4c:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1fee, 16); // 6d5f4c: cmp ax, 0x1fee
        if (!R.zf) { pc = 0x6d5f5c; continue; } // 6d5f50: jne 0x6d5f5c
        pc = 0x6d5f52; continue;
      case 0x6d5f52:
        R.esi = (R.pop()) | 0; // 6d5f52: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x218d) & 0xffff) << 0)) | 0; // 6d5f53: mov ax, 0x218d
        R.ebx = (R.pop()) | 0; // 6d5f57: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5f58: pop ecx
        return R.ret(3); // 6d5f59: ret 0xc
      case 0x6d5f5c:
        R.sub(((R.eax >>> 0) & 0xffff), 0x205a, 16); // 6d5f5c: cmp ax, 0x205a
        if (!R.zf) { pc = 0x6d5f6c; continue; } // 6d5f60: jne 0x6d5f6c
        pc = 0x6d5f62; continue;
      case 0x6d5f62:
        R.esi = (R.pop()) | 0; // 6d5f62: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x218e) & 0xffff) << 0)) | 0; // 6d5f63: mov ax, 0x218e
        R.ebx = (R.pop()) | 0; // 6d5f67: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5f68: pop ecx
        return R.ret(3); // 6d5f69: ret 0xc
      case 0x6d5f6c:
        R.sub(((R.eax >>> 0) & 0xffff), 0x205b, 16); // 6d5f6c: cmp ax, 0x205b
        if (!R.zf) { pc = 0x6d5f7c; continue; } // 6d5f70: jne 0x6d5f7c
        pc = 0x6d5f72; continue;
      case 0x6d5f72:
        R.esi = (R.pop()) | 0; // 6d5f72: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x218f) & 0xffff) << 0)) | 0; // 6d5f73: mov ax, 0x218f
        R.ebx = (R.pop()) | 0; // 6d5f77: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5f78: pop ecx
        return R.ret(3); // 6d5f79: ret 0xc
      case 0x6d5f7c:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1f4b, 16); // 6d5f7c: cmp ax, 0x1f4b
        if (!R.zf) { pc = 0x6d5f8c; continue; } // 6d5f80: jne 0x6d5f8c
        pc = 0x6d5f82; continue;
      case 0x6d5f82:
        R.esi = (R.pop()) | 0; // 6d5f82: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2183) & 0xffff) << 0)) | 0; // 6d5f83: mov ax, 0x2183
        R.ebx = (R.pop()) | 0; // 6d5f87: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5f88: pop ecx
        return R.ret(3); // 6d5f89: ret 0xc
      case 0x6d5f8c:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1f41, 16); // 6d5f8c: cmp ax, 0x1f41
        if (!R.zf) { pc = 0x6d5f9c; continue; } // 6d5f90: jne 0x6d5f9c
        pc = 0x6d5f92; continue;
      case 0x6d5f92:
        R.esi = (R.pop()) | 0; // 6d5f92: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2184) & 0xffff) << 0)) | 0; // 6d5f93: mov ax, 0x2184
        R.ebx = (R.pop()) | 0; // 6d5f97: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5f98: pop ecx
        return R.ret(3); // 6d5f99: ret 0xc
      case 0x6d5f9c:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1f4a, 16); // 6d5f9c: cmp ax, 0x1f4a
        if (!R.zf) { pc = 0x6d602e; continue; } // 6d5fa0: jne 0x6d602e
        pc = 0x6d5fa6; continue;
      case 0x6d5fa6:
        R.esi = (R.pop()) | 0; // 6d5fa6: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2188) & 0xffff) << 0)) | 0; // 6d5fa7: mov ax, 0x2188
        R.ebx = (R.pop()) | 0; // 6d5fab: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5fac: pop ecx
        return R.ret(3); // 6d5fad: ret 0xc
      case 0x6d5fb0:
        R.sub(((R.eax >>> 0) & 0xff), 0x40, 8); // 6d5fb0: cmp al, 0x40
        if (R.zf) { pc = 0x6d602e; continue; } // 6d5fb2: je 0x6d602e
        pc = 0x6d5fb4; continue;
      case 0x6d5fb4:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 6d5fb4: cmp al, 0x10
        if (!R.zf) { pc = 0x6d5fc9; continue; } // 6d5fb6: jne 0x6d5fc9
        pc = 0x6d5fb8; continue;
      case 0x6d5fb8:
        R.sub(R.m.u16(((R.esi) | 0) >>> 0), 0x1f48, 16); // 6d5fb8: cmp word ptr [esi], 0x1f48
        if (!R.zf) { pc = 0x6d602e; continue; } // 6d5fbd: jne 0x6d602e
        pc = 0x6d5fbf; continue;
      case 0x6d5fbf:
        R.esi = (R.pop()) | 0; // 6d5fbf: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2185) & 0xffff) << 0)) | 0; // 6d5fc0: mov ax, 0x2185
        R.ebx = (R.pop()) | 0; // 6d5fc4: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5fc5: pop ecx
        return R.ret(3); // 6d5fc6: ret 0xc
      case 0x6d5fc9:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 6d5fc9: cmp al, 0x20
        if (!R.zf) { pc = 0x6d602e; continue; } // 6d5fcb: jne 0x6d602e
        pc = 0x6d5fcd; continue;
      case 0x6d5fcd:
        R.push(0x3); // 6d5fcd: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d5fcf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d5fd4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d5fd7: test eax, eax
        if (!R.zf) { pc = 0x6d602e; continue; } // 6d5fd9: jne 0x6d602e
        pc = 0x6d5fdb; continue;
      case 0x6d5fdb:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d5fdb: mov ax, word ptr [esi]
        R.sub(((R.eax >>> 0) & 0xffff), 0x216f, 16); // 6d5fde: cmp ax, 0x216f
        if (!R.zf) { pc = 0x6d5fee; continue; } // 6d5fe2: jne 0x6d5fee
        pc = 0x6d5fe4; continue;
      case 0x6d5fe4:
        R.esi = (R.pop()) | 0; // 6d5fe4: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2199) & 0xffff) << 0)) | 0; // 6d5fe5: mov ax, 0x2199
        R.ebx = (R.pop()) | 0; // 6d5fe9: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5fea: pop ecx
        return R.ret(3); // 6d5feb: ret 0xc
      case 0x6d5fee:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1fee, 16); // 6d5fee: cmp ax, 0x1fee
        if (!R.zf) { pc = 0x6d5ffe; continue; } // 6d5ff2: jne 0x6d5ffe
        pc = 0x6d5ff4; continue;
      case 0x6d5ff4:
        R.esi = (R.pop()) | 0; // 6d5ff4: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x218d) & 0xffff) << 0)) | 0; // 6d5ff5: mov ax, 0x218d
        R.ebx = (R.pop()) | 0; // 6d5ff9: pop ebx
        R.ecx = (R.pop()) | 0; // 6d5ffa: pop ecx
        return R.ret(3); // 6d5ffb: ret 0xc
      case 0x6d5ffe:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1f42, 16); // 6d5ffe: cmp ax, 0x1f42
        if (!R.zf) { pc = 0x6d600e; continue; } // 6d6002: jne 0x6d600e
        pc = 0x6d6004; continue;
      case 0x6d6004:
        R.esi = (R.pop()) | 0; // 6d6004: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x217c) & 0xffff) << 0)) | 0; // 6d6005: mov ax, 0x217c
        R.ebx = (R.pop()) | 0; // 6d6009: pop ebx
        R.ecx = (R.pop()) | 0; // 6d600a: pop ecx
        return R.ret(3); // 6d600b: ret 0xc
      case 0x6d600e:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1f4b, 16); // 6d600e: cmp ax, 0x1f4b
        if (!R.zf) { pc = 0x6d601e; continue; } // 6d6012: jne 0x6d601e
        pc = 0x6d6014; continue;
      case 0x6d6014:
        R.esi = (R.pop()) | 0; // 6d6014: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x217d) & 0xffff) << 0)) | 0; // 6d6015: mov ax, 0x217d
        R.ebx = (R.pop()) | 0; // 6d6019: pop ebx
        R.ecx = (R.pop()) | 0; // 6d601a: pop ecx
        return R.ret(3); // 6d601b: ret 0xc
      case 0x6d601e:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1f48, 16); // 6d601e: cmp ax, 0x1f48
        if (!R.zf) { pc = 0x6d602e; continue; } // 6d6022: jne 0x6d602e
        pc = 0x6d6024; continue;
      case 0x6d6024:
        R.esi = (R.pop()) | 0; // 6d6024: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2186) & 0xffff) << 0)) | 0; // 6d6025: mov ax, 0x2186
        R.ebx = (R.pop()) | 0; // 6d6029: pop ebx
        R.ecx = (R.pop()) | 0; // 6d602a: pop ecx
        return R.ret(3); // 6d602b: ret 0xc
      case 0x6d602e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d602e: mov al, byte ptr [esp + 0xb]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d6032: test al, al
        if (R.zf) { pc = 0x6d6089; continue; } // 6d6034: je 0x6d6089
        pc = 0x6d6036; continue;
      case 0x6d6036:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d6036: mov ax, word ptr [esi]
        R.sub(((R.eax >>> 0) & 0xffff), 0x2112, 16); // 6d6039: cmp ax, 0x2112
        if (!R.zf) { pc = 0x6d6049; continue; } // 6d603d: jne 0x6d6049
        pc = 0x6d603f; continue;
      case 0x6d603f:
        R.esi = (R.pop()) | 0; // 6d603f: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2196) & 0xffff) << 0)) | 0; // 6d6040: mov ax, 0x2196
        R.ebx = (R.pop()) | 0; // 6d6044: pop ebx
        R.ecx = (R.pop()) | 0; // 6d6045: pop ecx
        return R.ret(3); // 6d6046: ret 0xc
      case 0x6d6049:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1fa6, 16); // 6d6049: cmp ax, 0x1fa6
        if (!R.zf) { pc = 0x6d6059; continue; } // 6d604d: jne 0x6d6059
        pc = 0x6d604f; continue;
      case 0x6d604f:
        R.esi = (R.pop()) | 0; // 6d604f: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x2194) & 0xffff) << 0)) | 0; // 6d6050: mov ax, 0x2194
        R.ebx = (R.pop()) | 0; // 6d6054: pop ebx
        R.ecx = (R.pop()) | 0; // 6d6055: pop ecx
        return R.ret(3); // 6d6056: ret 0xc
      case 0x6d6059:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1f8b, 16); // 6d6059: cmp ax, 0x1f8b
        if (!R.zf) { pc = 0x6d6069; continue; } // 6d605d: jne 0x6d6069
        pc = 0x6d605f; continue;
      case 0x6d605f:
        R.esi = (R.pop()) | 0; // 6d605f: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x218b) & 0xffff) << 0)) | 0; // 6d6060: mov ax, 0x218b
        R.ebx = (R.pop()) | 0; // 6d6064: pop ebx
        R.ecx = (R.pop()) | 0; // 6d6065: pop ecx
        return R.ret(3); // 6d6066: ret 0xc
      case 0x6d6069:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1fbf, 16); // 6d6069: cmp ax, 0x1fbf
        if (!R.zf) { pc = 0x6d6079; continue; } // 6d606d: jne 0x6d6079
        pc = 0x6d606f; continue;
      case 0x6d606f:
        R.esi = (R.pop()) | 0; // 6d606f: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x218c) & 0xffff) << 0)) | 0; // 6d6070: mov ax, 0x218c
        R.ebx = (R.pop()) | 0; // 6d6074: pop ebx
        R.ecx = (R.pop()) | 0; // 6d6075: pop ecx
        return R.ret(3); // 6d6076: ret 0xc
      case 0x6d6079:
        R.sub(((R.eax >>> 0) & 0xffff), 0x211f, 16); // 6d6079: cmp ax, 0x211f
        if (!R.zf) { pc = 0x6d6089; continue; } // 6d607d: jne 0x6d6089
        pc = 0x6d607f; continue;
      case 0x6d607f:
        R.esi = (R.pop()) | 0; // 6d607f: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((0x217f) & 0xffff) << 0)) | 0; // 6d6080: mov ax, 0x217f
        R.ebx = (R.pop()) | 0; // 6d6084: pop ebx
        R.ecx = (R.pop()) | 0; // 6d6085: pop ecx
        return R.ret(3); // 6d6086: ret 0xc
      case 0x6d6089:
        R.sub(((R.ebx >>> 8) & 0xff), 0x3, 8); // 6d6089: cmp bh, 3
        if (R.zf) { pc = 0x6d6098; continue; } // 6d608c: je 0x6d6098
        pc = 0x6d608e; continue;
      case 0x6d608e:
        R.sub(((R.ebx >>> 8) & 0xff), 0x4, 8); // 6d608e: cmp bh, 4
        if (R.zf) { pc = 0x6d6098; continue; } // 6d6091: je 0x6d6098
        pc = 0x6d6093; continue;
      case 0x6d6093:
        R.sub(((R.ebx >>> 8) & 0xff), 0x5, 8); // 6d6093: cmp bh, 5
        if (!R.zf) { pc = 0x6d60a3; continue; } // 6d6096: jne 0x6d60a3
        pc = 0x6d6098; continue;
      case 0x6d6098:
        R.sub(R.m.u16(((R.esi) | 0) >>> 0), 0x1f4b, 16); // 6d6098: cmp word ptr [esi], 0x1f4b
        R.eax = ((R.eax & 0xffff0000) | (((0x217e) & 0xffff) << 0)) | 0; // 6d609d: mov ax, 0x217e
        if (R.zf) { pc = 0x6d60a6; continue; } // 6d60a1: je 0x6d60a6
        pc = 0x6d60a3; continue;
      case 0x6d60a3:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d60a3: mov ax, word ptr [esi]
        pc = 0x6d60a6; continue;
      case 0x6d60a6:
        R.esi = (R.pop()) | 0; // 6d60a6: pop esi
        R.ebx = (R.pop()) | 0; // 6d60a7: pop ebx
        R.ecx = (R.pop()) | 0; // 6d60a8: pop ecx
        return R.ret(3); // 6d60a9: ret 0xc
      default: throw new Error(`f_6d5d80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
