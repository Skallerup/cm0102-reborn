// 0x6d6f70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6c2fe0=2tc, 6d1770=1tc, 6d5d00=7tc, 6d5d80=3tc, 6d60b0=2tc, 6d6f70=7tc, 717470=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_6d7874_1u = [0x0, 0x0, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x1, 0x2, 0x2, 0x2, 0x1, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x51, 0x8b, 0xd1, 0x55, 0x56, 0x8a, 0x42, 0x5, 0x84, 0xc0, 0x75, 0x8, 0x5e, 0x33, 0xc0, 0x5d, 0x59, 0xc2, 0x4, 0x0, 0x8b, 0x4c, 0x24, 0x10, 0x33, 0xed, 0x3b, 0xcd, 0x74, 0x17, 0xf, 0xbf, 0x42, 0xc, 0x8b, 0xf0, 0xc1, 0xe6, 0x5, 0x3, 0xf0, 0x8d, 0x4, 0x70, 0x8d, 0x84, 0x42, 0xd8, 0x0, 0x0, 0x0, 0x89, 0x1, 0x66, 0x8b, 0x42, 0xc, 0xf, 0xbf, 0xc8, 0x8d, 0x34, 0xcd, 0x0, 0x0, 0x0, 0x0, 0x2b, 0xf1, 0x66, 0x39, 0x6c, 0x72, 0x30, 0x8d, 0x74, 0x72, 0x30, 0x75, 0x68, 0x40, 0x66, 0x3d, 0xc, 0x0, 0x66, 0x89, 0x42, 0xc, 0x7c, 0x4, 0x66, 0x89, 0x6a, 0xc, 0xf, 0xbf, 0x42, 0xc, 0x8d, 0xc, 0xc5, 0x0, 0x0, 0x0, 0x0, 0x2b, 0xc8, 0xc6, 0x44, 0x4a, 0x3d, 0xff, 0xf, 0xbf, 0x42, 0xc, 0x8d, 0xc, 0xc5, 0x0, 0x0, 0x0, 0x0, 0x2b, 0xc8, 0x66, 0x81, 0x64, 0x4a, 0x30, 0xff, 0x7f, 0x8d, 0x44, 0x4a, 0x30, 0x66, 0x8b, 0x42, 0xc, 0x66, 0x3b, 0x42, 0x8, 0xf, 0x84, 0x9b, 0x0, 0x0, 0x0, 0x66, 0x3b, 0x42, 0xa, 0xf, 0x84, 0x9b, 0x0, 0x0, 0x0, 0xf, 0xbf, 0xc8, 0x8d, 0x34, 0xcd, 0x0, 0x0, 0x0, 0x0, 0x2b, 0xf1, 0x66, 0x39, 0x6c, 0x72, 0x30, 0x8d, 0x74, 0x72, 0x30, 0x74, 0x98, 0x66, 0x8b, 0x6, 0x8a, 0x4e, 0xd, 0x25, 0xff, 0x7f, 0x0, 0x0, 0x88];

export function f_6d6f70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d6f70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d6f70:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6f70: mov al, byte ptr [esp + 0x10]
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 6d6f74: sub esp, 0x20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d6f77: test al, al
        R.push((R.ebx >>> 0)); // 6d6f79: push ebx
        R.push((R.ebp >>> 0)); // 6d6f7a: push ebp
        R.push((R.esi >>> 0)); // 6d6f7b: push esi
        R.push((R.edi >>> 0)); // 6d6f7c: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 6d6f7d: mov esi, ecx
        if (R.cL) { pc = 0x6d785b; continue; } // 6d6f7f: jl 0x6d785b
        pc = 0x6d6f85; continue;
      case 0x6d6f85:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6d6f85: cmp al, 1
        if (!R.cLE) { pc = 0x6d785b; continue; } // 6d6f87: jg 0x6d785b
        pc = 0x6d6f8d; continue;
      case 0x6d6f8d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6f8d: mov bl, byte ptr [esp + 0x48]
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 6d6f91: cmp bl, 0xff
        if (R.cL) { pc = 0x6d785b; continue; } // 6d6f94: jl 0x6d785b
        pc = 0x6d6f9a; continue;
      case 0x6d6f9a:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6d6f9a: cmp bl, 1
        if (!R.cLE) { pc = 0x6d785b; continue; } // 6d6f9d: jg 0x6d785b
        pc = 0x6d6fa3; continue;
      case 0x6d6fa3:
        R.ebp = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6d6fa3: mov ebp, dword ptr [esp + 0x34]
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f40, 16); // 6d6fa7: cmp bp, 0x1f40
        if (R.cL) { pc = 0x6d785b; continue; } // 6d6fac: jl 0x6d785b
        pc = 0x6d6fb2; continue;
      case 0x6d6fb2:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x21e5, 16); // 6d6fb2: cmp bp, 0x21e5
        if (!R.cL) { pc = 0x6d785b; continue; } // 6d6fb7: jge 0x6d785b
        pc = 0x6d6fbd; continue;
      case 0x6d6fbd:
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6d6fbd: mov edi, dword ptr [esp + 0x38]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6fc1: mov cl, byte ptr [esp + 0x3c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6fc5: mov dl, byte ptr [esp + 0x44]
        R.m.w8(((R.esp + 0x26) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6fc9: mov byte ptr [esp + 0x26], al
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 6d6fcd: mov eax, dword ptr [esp + 0x4c]
        R.m.w16(((R.esp + 0x20) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 6d6fd1: mov word ptr [esp + 0x20], bp
        R.m.w32(((R.esp + 0x29) | 0) >>> 0, (R.eax >>> 0)); // 6d6fd6: mov dword ptr [esp + 0x29], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8eb3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6fda: mov al, byte ptr [edi + 0x8eb3]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6d6fe0: cmp al, 2
        R.m.w8(((R.esp + 0x25) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6fe2: mov byte ptr [esp + 0x25], cl
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6fe6: mov byte ptr [esp + 0x27], dl
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6d6fea: mov byte ptr [esp + 0x28], bl
        R.m.w8(((R.esp + 0x2d) | 0) >>> 0, 0xff); // 6d6fee: mov byte ptr [esp + 0x2d], 0xff
        if (R.zf) { pc = 0x6d703d; continue; } // 6d6ff3: je 0x6d703d
        pc = 0x6d6ff5; continue;
      case 0x6d6ff5:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 6d6ff5: lea ecx, [esp + 0x20]
        R.push((R.edi >>> 0)); // 6d6ff9: push edi
        R.push((R.ecx >>> 0)); // 6d6ffa: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6d6ffb: mov ecx, esi
        R.call(0x6d60b0, { n: 2, thisEcx: true, calleeClean: true }); // 6d6ffd: call 0x6d60b0
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6d7002: test ax, ax
        if (R.cLE) { pc = 0x6d7033; continue; } // 6d7005: jle 0x6d7033
        pc = 0x6d7007; continue;
      case 0x6d7007:
        R.edx = (R.m.u32(((R.esp + 0x29) | 0) >>> 0)) | 0; // 6d7007: mov edx, dword ptr [esp + 0x29]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6d700b: mov ecx, dword ptr [esp + 0x28]
        R.push((R.edx >>> 0)); // 6d700f: push edx
        R.edx = (R.m.u32(((R.esp + 0x2b) | 0) >>> 0)) | 0; // 6d7010: mov edx, dword ptr [esp + 0x2b]
        R.push((R.ecx >>> 0)); // 6d7014: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x2e) | 0) >>> 0)) | 0; // 6d7015: mov ecx, dword ptr [esp + 0x2e]
        R.push((R.edx >>> 0)); // 6d7019: push edx
        R.edx = (R.m.u32(((R.esp + 0x31) | 0) >>> 0)) | 0; // 6d701a: mov edx, dword ptr [esp + 0x31]
        R.push((R.ecx >>> 0)); // 6d701e: push ecx
        R.push((R.edx >>> 0)); // 6d701f: push edx
        R.push((R.edi >>> 0)); // 6d7020: push edi
        R.push((R.eax >>> 0)); // 6d7021: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6d7022: mov ecx, esi
        R.call(0x6d5d00, { n: 7, thisEcx: true, calleeClean: true }); // 6d7024: call 0x6d5d00
        R.edi = (R.pop()) | 0; // 6d7029: pop edi
        R.esi = (R.pop()) | 0; // 6d702a: pop esi
        R.ebp = (R.pop()) | 0; // 6d702b: pop ebp
        R.ebx = (R.pop()) | 0; // 6d702c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 6d702d: add esp, 0x20
        return R.ret(7); // 6d7030: ret 0x1c
      case 0x6d7033:
        if (!R.cL) { pc = 0x6d703d; continue; } // 6d7033: jge 0x6d703d
        pc = 0x6d7035; continue;
      case 0x6d7035:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 6d7035: neg eax
        R.ebp = ((R.eax >>> 0)) | 0; // 6d7037: mov ebp, eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebp >>> 0)); // 6d7039: mov dword ptr [esp + 0x34], ebp
        pc = 0x6d703d; continue;
      case 0x6d703d:
        R.eax = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6d703d: mov eax, dword ptr [edi + 0x4792]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d7043: test eax, eax
        if (R.zf) { pc = 0x6d7072; continue; } // 6d7045: je 0x6d7072
        pc = 0x6d7047; continue;
      case 0x6d7047:
        R.eax = (R.m.u32(((R.eax + 0x18) | 0) >>> 0)) | 0; // 6d7047: mov eax, dword ptr [eax + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d704a: test eax, eax
        if (R.zf) { pc = 0x6d7055; continue; } // 6d704c: je 0x6d7055
        pc = 0x6d704e; continue;
      case 0x6d704e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d704e: mov cl, byte ptr [eax + 0x4c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d7051: test cl, cl
        if (!R.zf) { pc = 0x6d7072; continue; } // 6d7053: jne 0x6d7072
        pc = 0x6d7055; continue;
      case 0x6d7055:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d7055: mov al, byte ptr [edi + 1]
        R.ecx = (R.m.u32(((R.edi + 0x4756) | 0) >>> 0)) | 0; // 6d7058: mov ecx, dword ptr [edi + 0x4756]
        R.push((R.eax >>> 0)); // 6d705e: push eax
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 6d705f: lea edx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 6d7063: push ecx
        R.push((R.edx >>> 0)); // 6d7064: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 6d7065: mov ecx, esi
        R.call(0x6d5d80, { n: 3, thisEcx: true, calleeClean: true }); // 6d7067: call 0x6d5d80
        R.ebp = ((R.eax >>> 0)) | 0; // 6d706c: mov ebp, eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebp >>> 0)); // 6d706e: mov dword ptr [esp + 0x34], ebp
        pc = 0x6d7072; continue;
      case 0x6d7072:
        R.eax = ((R.ebp >>> 0)) | 0; // 6d7072: mov eax, ebp
        R.eax = (R.logic((R.eax >>> 0) & 0x7fff, 32)) | 0; // 6d7074: and eax, 0x7fff
        R.eax = (R.sub((R.eax >>> 0), 0x1f40, 32)) | 0; // 6d7079: sub eax, 0x1f40
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6d707e: test ax, ax
        if (R.cL) { pc = 0x6d709c; continue; } // 6d7081: jl 0x6d709c
        pc = 0x6d7083; continue;
      case 0x6d7083:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2a5, 16); // 6d7083: cmp ax, 0x2a5
        if (!R.cL) { pc = 0x6d709c; continue; } // 6d7087: jge 0x6d709c
        pc = 0x6d7089; continue;
      case 0x6d7089:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d7089: movsx eax, ax
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6d708c: lea eax, [eax + eax*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax * 2 + 0xb68788) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d708f: mov cl, byte ptr [eax*2 + 0xb68788]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d7096: mov byte ptr [esp + 0x13], cl
        pc = 0x6d70a1; continue; // 6d709a: jmp 0x6d70a1
      case 0x6d709c:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 6d709c: mov byte ptr [esp + 0x13], 0
        pc = 0x6d70a1; continue;
      case 0x6d70a1:
        R.eax = (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d70a1: movsx eax, byte ptr [esp + 0x40]
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d70a6: movsx ecx, bp
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d70a9: lea eax, [eax + eax*4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 6d70ac: mov dword ptr [esp + 0x18], ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d70b0: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6d70b3: lea edx, [eax + eax*4]
        R.eax = (((R.ecx + R.edx * 8) | 0)) | 0; // 6d70b6: lea eax, [ecx + edx*8]
        R.m.w32(((R.edi + R.eax * 4 + -0x7ae2) | 0) >>> 0, 0x1); // 6d70b9: mov dword ptr [edi + eax*4 - 0x7ae2], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d70c4: mov al, byte ptr [edi]
        R.ecx = (((R.m.u16(((R.edi + 0x8ed4) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d70c6: movsx ecx, word ptr [edi + 0x8ed4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d70cd: test al, al
        if (R.zf) { pc = 0x6d70d9; continue; } // 6d70cf: je 0x6d70d9
        pc = 0x6d70d1; continue;
      case 0x6d70d1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8ed0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d70d1: mov dl, byte ptr [edi + 0x8ed0]
        pc = 0x6d70f0; continue; // 6d70d7: jmp 0x6d70f0
      case 0x6d70d9:
        R.edx = (((R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d70d9: movsx edx, word ptr [edi + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 6d70e0: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d70e5: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6d70e7: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6d70e9: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d70eb: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d70ee: add edx, eax
        pc = 0x6d70f0; continue;
      case 0x6d70f0:
        R.eax = (R.m.u32(((R.esi + 0x2d68) | 0) >>> 0)) | 0; // 6d70f0: mov eax, dword ptr [esi + 0x2d68]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d70f6: mov byte ptr [esp + 0x14], dl
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6d70fa: cmp ecx, eax
        if (R.zf) { pc = 0x6d711a; continue; } // 6d70fc: je 0x6d711a
        pc = 0x6d70fe; continue;
      case 0x6d70fe:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d70fe: xor eax, eax
        R.m.w32(((R.esi + 0x2d68) | 0) >>> 0, (R.ecx >>> 0)); // 6d7100: mov dword ptr [esi + 0x2d68], ecx
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6d7106: mov word ptr [esi + 8], ax
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6d710a: mov word ptr [esi + 0xc], ax
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6d710e: mov word ptr [esi + 0xe], ax
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d7112: mov byte ptr [esi + 5], al
        R.m.w8(((R.esi + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d7115: mov byte ptr [esi + 2], al
        pc = 0x6d711c; continue; // 6d7118: jmp 0x6d711c
      case 0x6d711a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d711a: xor eax, eax
        pc = 0x6d711c; continue;
      case 0x6d711c:
        R.sub((R.ecx >>> 0), 0x3de, 32); // 6d711c: cmp ecx, 0x3de
        if (!R.cLE) { pc = 0x6d7143; continue; } // 6d7122: jg 0x6d7143
        pc = 0x6d7124; continue;
      case 0x6d7124:
        if (R.zf) { pc = 0x6d713f; continue; } // 6d7124: je 0x6d713f
        pc = 0x6d7126; continue;
      case 0x6d7126:
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6d7126: cmp ecx, eax
        if (R.cL) { pc = 0x6d715b; continue; } // 6d7128: jl 0x6d715b
        pc = 0x6d712a; continue;
      case 0x6d712a:
        R.sub((R.ecx >>> 0), 0x1, 32); // 6d712a: cmp ecx, 1
        if (R.cLE) { pc = 0x6d713b; continue; } // 6d712d: jle 0x6d713b
        pc = 0x6d712f; continue;
      case 0x6d712f:
        R.sub((R.ecx >>> 0), 0x1ef, 32); // 6d712f: cmp ecx, 0x1ef
        if (!R.zf) { pc = 0x6d715b; continue; } // 6d7135: jne 0x6d715b
        pc = 0x6d7137; continue;
      case 0x6d7137:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x2c) & 0xff) << 0)) | 0; // 6d7137: mov cl, 0x2c
        pc = 0x6d715f; continue; // 6d7139: jmp 0x6d715f
      case 0x6d713b:
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6d713b: mov cl, dl
        pc = 0x6d715f; continue; // 6d713d: jmp 0x6d715f
      case 0x6d713f:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x59) & 0xff) << 0)) | 0; // 6d713f: mov cl, 0x59
        pc = 0x6d715f; continue; // 6d7141: jmp 0x6d715f
      case 0x6d7143:
        R.sub((R.ecx >>> 0), 0x483, 32); // 6d7143: cmp ecx, 0x483
        if (R.zf) { pc = 0x6d7157; continue; } // 6d7149: je 0x6d7157
        pc = 0x6d714b; continue;
      case 0x6d714b:
        R.sub((R.ecx >>> 0), 0x528, 32); // 6d714b: cmp ecx, 0x528
        if (!R.zf) { pc = 0x6d715b; continue; } // 6d7151: jne 0x6d715b
        pc = 0x6d7153; continue;
      case 0x6d7153:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x77) & 0xff) << 0)) | 0; // 6d7153: mov cl, 0x77
        pc = 0x6d715f; continue; // 6d7155: jmp 0x6d715f
      case 0x6d7157:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x68) & 0xff) << 0)) | 0; // 6d7157: mov cl, 0x68
        pc = 0x6d715f; continue; // 6d7159: jmp 0x6d715f
      case 0x6d715b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d715b: mov cl, byte ptr [esp + 0x40]
        pc = 0x6d715f; continue;
      case 0x6d715f:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6d715f: mov ebp, dword ptr [esp + 0x14]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d7163: movsx eax, cl
        R.ebp = (R.logic((R.ebp >>> 0) & 0xff, 32)) | 0; // 6d7166: and ebp, 0xff
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6d716c: cmp eax, ebp
        if (R.cL) { pc = 0x6d7172; continue; } // 6d716e: jl 0x6d7172
        pc = 0x6d7170; continue;
      case 0x6d7170:
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6d7170: mov cl, dl
        pc = 0x6d7172; continue;
      case 0x6d7172:
        R.eax = (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d7172: movsx eax, word ptr [esi + 8]
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6d7176: mov ebp, dword ptr [esp + 0x18]
        R.edx = (((R.eax * 8) | 0)) | 0; // 6d717a: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d7181: sub edx, eax
        R.ebp = (((R.ebp + R.ebp * 8 + -0x11940) | 0)) | 0; // 6d7183: lea ebp, [ebp + ebp*8 - 0x11940]
        R.ebp = (R.shl((R.ebp >>> 0), 0x1, 32)) | 0; // 6d718a: shl ebp, 1
        R.m.w8(((R.esi + R.edx * 2 + 0x34) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d718c: mov byte ptr [esi + edx*2 + 0x34], cl
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 6d7190: mov dword ptr [esp + 0x14], ebp
        R.eax = (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d7194: movsx eax, word ptr [esi + 8]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6d7198: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d719f: sub ecx, eax
        R.m.w16(((R.esi + R.ecx * 2 + 0x32) | 0) >>> 0, 0x0); // 6d71a1: mov word ptr [esi + ecx*2 + 0x32], 0
        R.sub(R.m.u16(((R.ebp + 0xb68794) | 0) >>> 0), 0x1, 16); // 6d71a8: cmp word ptr [ebp + 0xb68794], 1
        if (R.cLE) { pc = 0x6d721c; continue; } // 6d71b0: jle 0x6d721c
        pc = 0x6d71b2; continue;
      case 0x6d71b2:
        R.edx = (R.m.u32(((R.ebp + 0xb68796) | 0) >>> 0)) | 0; // 6d71b2: mov edx, dword ptr [ebp + 0xb68796]
        R.push((R.edx >>> 0)); // 6d71b8: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d71b9: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0xb68794) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d71be: mov cx, word ptr [ebp + 0xb68794]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d71c5: add esp, 4
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6d71c8: xor edi, edi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6d71ca: xor edx, edx
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6d71cc: test cx, cx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6d71cf: mov dword ptr [esp + 0x1c], ecx
        if (R.cLE) { pc = 0x6d7218; continue; } // 6d71d3: jle 0x6d7218
        pc = 0x6d71d5; continue;
      case 0x6d71d5:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6d71d5: mov ecx, ebp
        R.ebp = (R.m.u32(((R.ecx + 0xb68790) | 0) >>> 0)) | 0; // 6d71d7: mov ebp, dword ptr [ecx + 0xb68790]
        pc = 0x6d71dd; continue;
      case 0x6d71dd:
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d71dd: movsx ecx, dx
        R.ebx = ((R.ecx >>> 0)) | 0; // 6d71e0: mov ebx, ecx
        R.ebx = (R.shl((R.ebx >>> 0), 0x4, 32)) | 0; // 6d71e2: shl ebx, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d71e5: add ebx, ecx
        R.ebx = (R.shl((R.ebx >>> 0), 0x4, 32)) | 0; // 6d71e7: shl ebx, 4
        R.ecx = (((R.m.u16(((R.ebx + R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d71ea: movsx ecx, word ptr [ebx + ebp]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d71ee: add edi, ecx
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6d71f0: cmp eax, edi
        if (R.cL) { pc = 0x6d71fe; continue; } // 6d71f2: jl 0x6d71fe
        pc = 0x6d71f4; continue;
      case 0x6d71f4:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6d71f4: inc edx
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 16); // 6d71f5: cmp dx, word ptr [esp + 0x1c]
        if (R.cL) { pc = 0x6d71dd; continue; } // 6d71fa: jl 0x6d71dd
        pc = 0x6d71fc; continue;
      case 0x6d71fc:
        pc = 0x6d7210; continue; // 6d71fc: jmp 0x6d7210
      case 0x6d71fe:
        R.eax = (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d71fe: movsx eax, word ptr [esi + 8]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6d7202: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d7209: sub ecx, eax
        R.m.w16(((R.esi + R.ecx * 2 + 0x32) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6d720b: mov word ptr [esi + ecx*2 + 0x32], dx
        pc = 0x6d7210; continue;
      case 0x6d7210:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d7210: mov bl, byte ptr [esp + 0x48]
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6d7214: mov ebp, dword ptr [esp + 0x14]
        pc = 0x6d7218; continue;
      case 0x6d7218:
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6d7218: mov edi, dword ptr [esp + 0x38]
        pc = 0x6d721c; continue;
      case 0x6d721c:
        R.eax = (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d721c: movsx eax, word ptr [esi + 8]
        R.edx = (((R.eax * 8) | 0)) | 0; // 6d7220: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d7227: sub edx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d7229: mov ax, word ptr [esp + 0x34]
        R.m.w16(((R.esi + R.edx * 2 + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6d722e: mov word ptr [esi + edx*2 + 0x30], ax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d7233: mov dl, byte ptr [esp + 0x3c]
        R.eax = (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d7237: movsx eax, word ptr [esi + 8]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6d723b: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d7242: sub ecx, eax
        R.m.w8(((R.esi + R.ecx * 2 + 0x35) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d7244: mov byte ptr [esi + ecx*2 + 0x35], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d7248: mov dl, byte ptr [esp + 0x40]
        R.eax = (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d724c: movsx eax, word ptr [esi + 8]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6d7250: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d7257: sub ecx, eax
        R.m.w8(((R.esi + R.ecx * 2 + 0x36) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d7259: mov byte ptr [esi + ecx*2 + 0x36], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d725d: mov dl, byte ptr [esp + 0x44]
        R.eax = (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d7261: movsx eax, word ptr [esi + 8]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6d7265: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d726c: sub ecx, eax
        R.m.w8(((R.esi + R.ecx * 2 + 0x37) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d726e: mov byte ptr [esi + ecx*2 + 0x37], dl
        R.eax = (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d7272: movsx eax, word ptr [esi + 8]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 6d7276: add eax, 4
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6d7279: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d7280: sub ecx, eax
        R.m.w8(((R.esi + R.ecx * 2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6d7282: mov byte ptr [esi + ecx*2], bl
        R.eax = (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d7285: movsx eax, word ptr [esi + 8]
        R.edx = (((R.eax * 8) | 0)) | 0; // 6d7289: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d7290: sub edx, eax
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 6d7292: mov eax, dword ptr [esp + 0x4c]
        R.m.w32(((R.esi + R.edx * 2 + 0x39) | 0) >>> 0, (R.eax >>> 0)); // 6d7296: mov dword ptr [esi + edx*2 + 0x39], eax
        R.eax = (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d729a: movsx eax, word ptr [esi + 8]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6d729e: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d72a5: sub ecx, eax
        R.m.w8(((R.esi + R.ecx * 2 + 0x3d) | 0) >>> 0, 0xff); // 6d72a7: mov byte ptr [esi + ecx*2 + 0x3d], 0xff
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d72ac: mov al, byte ptr [esi + 3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d72af: test al, al
        if (R.zf) { pc = 0x6d72d0; continue; } // 6d72b1: je 0x6d72d0
        pc = 0x6d72b3; continue;
      case 0x6d72b3:
        R.eax = (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d72b3: movsx eax, word ptr [esi + 8]
        R.edx = ((R.eax >>> 0)) | 0; // 6d72b7: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6d72b9: shl edx, 5
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d72bc: add edx, eax
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6d72be: lea eax, [eax + edx*2]
        R.ecx = (((R.esi + R.eax * 2 + 0xd8) | 0)) | 0; // 6d72c1: lea ecx, [esi + eax*2 + 0xd8]
        R.push((R.ecx >>> 0)); // 6d72c8: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 6d72c9: mov ecx, edi
        R.call(0x6d1770, { n: 1, thisEcx: true, calleeClean: true }); // 6d72cb: call 0x6d1770
        pc = 0x6d72d0; continue;
      case 0x6d72d0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0xb6878c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d72d0: mov al, byte ptr [ebp + 0xb6878c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d72d6: test al, al
        if (!R.cLE) { pc = 0x6d72ee; continue; } // 6d72d8: jg 0x6d72ee
        pc = 0x6d72da; continue;
      case 0x6d72da:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0xb6878a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d72da: mov cl, byte ptr [ebp + 0xb6878a]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d72e0: test cl, cl
        if (!R.zf) { pc = 0x6d72ee; continue; } // 6d72e2: jne 0x6d72ee
        pc = 0x6d72e4; continue;
      case 0x6d72e4:
        R.sub(R.m.u8(((R.esi + 0x1) | 0) >>> 0), 0xff, 8); // 6d72e4: cmp byte ptr [esi + 1], 0xff
        if (R.zf) { pc = 0x6d747e; continue; } // 6d72e8: je 0x6d747e
        pc = 0x6d72ee; continue;
      case 0x6d72ee:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d72ee: mov cx, word ptr [esi + 8]
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6d72f2: movsx ax, al
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6d72f6: cmp ax, 1
        R.edx = ((R.ecx >>> 0)) | 0; // 6d72fa: mov edx, ecx
        if (R.cLE) { pc = 0x6d7319; continue; } // 6d72fc: jle 0x6d7319
        pc = 0x6d72fe; continue;
      case 0x6d72fe:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d72fe: mov di, word ptr [esi + 0xe]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d7302: movsx eax, ax
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6d7305: dec eax
        pc = 0x6d7306; continue;
      case 0x6d7306:
        R.sub(((R.edi >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 6d7306: cmp di, dx
        if (R.zf) { pc = 0x6d7316; continue; } // 6d7309: je 0x6d7316
        pc = 0x6d730b; continue;
      case 0x6d730b:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6d730b: dec edx
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 6d730c: test dx, dx
        if (!R.cL) { pc = 0x6d7316; continue; } // 6d730f: jge 0x6d7316
        pc = 0x6d7311; continue;
      case 0x6d7311:
        R.edx = (0xb) | 0; // 6d7311: mov edx, 0xb
        pc = 0x6d7316; continue;
      case 0x6d7316:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6d7316: dec eax
        if (!R.zf) { pc = 0x6d7306; continue; } // 6d7317: jne 0x6d7306
        pc = 0x6d7319; continue;
      case 0x6d7319:
        R.sub(R.m.u16(((R.esi + 0xe) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 6d7319: cmp word ptr [esi + 0xe], dx
        if (!R.zf) { pc = 0x6d732d; continue; } // 6d731d: jne 0x6d732d
        pc = 0x6d731f; continue;
      case 0x6d731f:
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 6d731f: cmp dx, cx
        if (R.zf) { pc = 0x6d732d; continue; } // 6d7322: je 0x6d732d
        pc = 0x6d7324; continue;
      case 0x6d7324:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6d7324: inc edx
        R.sub(((R.edx >>> 0) & 0xffff), 0xc, 16); // 6d7325: cmp dx, 0xc
        if (R.cL) { pc = 0x6d732d; continue; } // 6d7329: jl 0x6d732d
        pc = 0x6d732b; continue;
      case 0x6d732b:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6d732b: xor edx, edx
        pc = 0x6d732d; continue;
      case 0x6d732d:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d732d: mov cx, word ptr [esi + 6]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2bc, 16); // 6d7331: cmp cx, 0x2bc
        if (!R.cL) { pc = 0x6d7476; continue; } // 6d7336: jge 0x6d7476
        pc = 0x6d733c; continue;
      case 0x6d733c:
        R.edi = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d733c: movsx edi, dx
        R.eax = (((R.edi * 8) | 0)) | 0; // 6d733f: lea eax, [edi*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d7346: sub eax, edi
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + R.eax * 2 + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d7348: mov bp, word ptr [esi + eax*2 + 0x30]
        R.eax = (((R.esi + R.eax * 2) | 0)) | 0; // 6d734d: lea eax, [esi + eax*2]
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f40, 16); // 6d7350: cmp bp, 0x1f40
        if (R.cL) { pc = 0x6d7455; continue; } // 6d7355: jl 0x6d7455
        pc = 0x6d735b; continue;
      case 0x6d735b:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x21e5, 16); // 6d735b: cmp bp, 0x21e5
        if (!R.cL) { pc = 0x6d7455; continue; } // 6d7360: jge 0x6d7455
        pc = 0x6d7366; continue;
      case 0x6d7366:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d7366: movsx ecx, cx
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 6d7369: lea ebx, [ecx*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d7370: sub ebx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d7372: mov cl, byte ptr [eax + 0x34]
        R.m.w8(((R.esi + R.ebx * 2 + 0x724) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d7375: mov byte ptr [esi + ebx*2 + 0x724], cl
        R.ecx = (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d737c: movsx ecx, word ptr [esi + 6]
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 6d7380: lea ebx, [ecx*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d7387: sub ebx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d7389: mov cx, word ptr [eax + 0x30]
        R.m.w16(((R.esi + R.ebx * 2 + 0x720) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6d738d: mov word ptr [esi + ebx*2 + 0x720], cx
        R.ecx = (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d7395: movsx ecx, word ptr [esi + 6]
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 6d7399: lea ebx, [ecx*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d73a0: sub ebx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d73a2: mov cl, byte ptr [eax + 0x35]
        R.m.w8(((R.esi + R.ebx * 2 + 0x725) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d73a5: mov byte ptr [esi + ebx*2 + 0x725], cl
        R.ecx = (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d73ac: movsx ecx, word ptr [esi + 6]
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 6d73b0: lea ebx, [ecx*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d73b7: sub ebx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x36) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d73b9: mov cl, byte ptr [eax + 0x36]
        R.m.w8(((R.esi + R.ebx * 2 + 0x726) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d73bc: mov byte ptr [esi + ebx*2 + 0x726], cl
        R.ecx = (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d73c3: movsx ecx, word ptr [esi + 6]
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 6d73c7: lea ebx, [ecx*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d73ce: sub ebx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d73d0: mov cl, byte ptr [eax + 0x37]
        R.m.w8(((R.esi + R.ebx * 2 + 0x727) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d73d3: mov byte ptr [esi + ebx*2 + 0x727], cl
        R.ecx = (((R.edi + 0x4) | 0)) | 0; // 6d73da: lea ecx, [edi + 4]
        R.edi = (((R.ecx * 8) | 0)) | 0; // 6d73dd: lea edi, [ecx*8]
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d73e4: sub edi, ecx
        R.ecx = (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d73e6: movsx ecx, word ptr [esi + 6]
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 6d73ea: lea ebx, [ecx*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d73f1: sub ebx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.edi * 2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d73f3: mov cl, byte ptr [esi + edi*2]
        R.m.w8(((R.esi + R.ebx * 2 + 0x728) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d73f6: mov byte ptr [esi + ebx*2 + 0x728], cl
        R.ecx = (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d73fd: movsx ecx, word ptr [esi + 6]
        R.edi = (((R.ecx * 8) | 0)) | 0; // 6d7401: lea edi, [ecx*8]
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d7408: sub edi, ecx
        R.ecx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 6d740a: mov ecx, dword ptr [eax + 0x39]
        R.m.w32(((R.esi + R.edi * 2 + 0x729) | 0) >>> 0, (R.ecx >>> 0)); // 6d740d: mov dword ptr [esi + edi*2 + 0x729], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d7414: mov ax, word ptr [eax + 0x32]
        R.ecx = (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d7418: movsx ecx, word ptr [esi + 6]
        R.edi = (((R.ecx * 8) | 0)) | 0; // 6d741c: lea edi, [ecx*8]
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d7423: sub edi, ecx
        R.m.w16(((R.esi + R.edi * 2 + 0x722) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6d7425: mov word ptr [esi + edi*2 + 0x722], ax
        R.eax = (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d742d: movsx eax, word ptr [esi + 6]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6d7431: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d7438: sub ecx, eax
        R.m.w8(((R.esi + R.ecx * 2 + 0x72d) | 0) >>> 0, 0xff); // 6d743a: mov byte ptr [esi + ecx*2 + 0x72d], 0xff
        R.m.w16(((R.esi + 0x6) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x6) | 0) >>> 0), 1, 16)); // 6d7442: inc word ptr [esi + 6]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x8) | 0) >>> 0), 16); // 6d7446: cmp dx, word ptr [esi + 8]
        if (R.zf) { pc = 0x6d7476; continue; } // 6d744a: je 0x6d7476
        pc = 0x6d744c; continue;
      case 0x6d744c:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6d744c: inc edx
        R.sub(((R.edx >>> 0) & 0xffff), 0xc, 16); // 6d744d: cmp dx, 0xc
        if (R.cL) { pc = 0x6d7467; continue; } // 6d7451: jl 0x6d7467
        pc = 0x6d7453; continue;
      case 0x6d7453:
        pc = 0x6d7465; continue; // 6d7453: jmp 0x6d7465
      case 0x6d7455:
        R.logic(((R.ebp >>> 0) & 0xffff) & ((R.ebp >>> 0) & 0xffff), 16); // 6d7455: test bp, bp
        if (!R.zf) { pc = 0x6d785b; continue; } // 6d7458: jne 0x6d785b
        pc = 0x6d745e; continue;
      case 0x6d745e:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6d745e: inc edx
        R.sub(((R.edx >>> 0) & 0xffff), 0xc, 16); // 6d745f: cmp dx, 0xc
        if (R.cL) { pc = 0x6d7467; continue; } // 6d7463: jl 0x6d7467
        pc = 0x6d7465; continue;
      case 0x6d7465:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6d7465: xor edx, edx
        pc = 0x6d7467; continue;
      case 0x6d7467:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d7467: mov cx, word ptr [esi + 6]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2bc, 16); // 6d746b: cmp cx, 0x2bc
        if (R.cL) { pc = 0x6d733c; continue; } // 6d7470: jl 0x6d733c
        pc = 0x6d7476; continue;
      case 0x6d7476:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6d7476: mov ebp, dword ptr [esp + 0x14]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6d747a: mov word ptr [esi + 0xe], dx
        pc = 0x6d747e; continue;
      case 0x6d747e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0xb6878f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d747e: mov al, byte ptr [ebp + 0xb6878f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d7484: test al, al
        if (R.zf) { pc = 0x6d752e; continue; } // 6d7486: je 0x6d752e
        pc = 0x6d748c; continue;
      case 0x6d748c:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d748c: mov di, word ptr [esi + 8]
        R.ecx = (((R.edi + -0x1) | 0)) | 0; // 6d7490: lea ecx, [edi - 1]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6d7493: test cx, cx
        if (!R.cL) { pc = 0x6d749d; continue; } // 6d7496: jge 0x6d749d
        pc = 0x6d7498; continue;
      case 0x6d7498:
        R.ecx = (0xb) | 0; // 6d7498: mov ecx, 0xb
        pc = 0x6d749d; continue;
      case 0x6d749d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d749d: mov al, byte ptr [esi + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d74a0: mov dx, word ptr [esi + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d74a4: test al, al
        R.ebp = ((R.edx >>> 0)) | 0; // 6d74a6: mov ebp, edx
        if (!R.zf) { pc = 0x6d74b5; continue; } // 6d74a8: jne 0x6d74b5
        pc = 0x6d74aa; continue;
      case 0x6d74aa:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6d74aa: xor ebp, ebp
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d74ac: test al, al
        if (!R.zf) { pc = 0x6d74b5; continue; } // 6d74ae: jne 0x6d74b5
        pc = 0x6d74b0; continue;
      case 0x6d74b0:
        R.sub(((R.edx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 6d74b0: cmp dx, di
        if (R.zf) { pc = 0x6d752e; continue; } // 6d74b3: je 0x6d752e
        pc = 0x6d74b5; continue;
      case 0x6d74b5:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d74b5: movsx eax, cx
        R.edx = (((R.eax * 8) | 0)) | 0; // 6d74b8: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d74bf: sub edx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + R.edx * 2 + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d74c1: mov ax, word ptr [esi + edx*2 + 0x30]
        R.eax = (R.logic((R.eax >>> 0) & 0x7fff, 32)) | 0; // 6d74c6: and eax, 0x7fff
        R.edi = (((R.esi + R.edx * 2 + 0x30) | 0)) | 0; // 6d74cb: lea edi, [esi + edx*2 + 0x30]
        R.eax = (R.add((R.eax >>> 0), 0xffffe0c0, 32)) | 0; // 6d74cf: add eax, 0xffffe0c0
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6d74d4: test ax, ax
        if (R.cL) { pc = 0x6d750f; continue; } // 6d74d7: jl 0x6d750f
        pc = 0x6d74d9; continue;
      case 0x6d74d9:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2a5, 16); // 6d74d9: cmp ax, 0x2a5
        if (!R.cL) { pc = 0x6d74f2; continue; } // 6d74dd: jge 0x6d74f2
        pc = 0x6d74df; continue;
      case 0x6d74df:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d74df: movsx edx, ax
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 6d74e2: lea edx, [edx + edx*8]
        R.edx = (((R.m.u8(((R.edx * 2 + 0xb68788) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d74e5: movsx edx, byte ptr [edx*2 + 0xb68788]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6d74ed: cmp dl, 1
        if (R.zf) { pc = 0x6d752e; continue; } // 6d74f0: je 0x6d752e
        pc = 0x6d74f2; continue;
      case 0x6d74f2:
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6d74f2: test ax, ax
        if (R.cL) { pc = 0x6d750f; continue; } // 6d74f5: jl 0x6d750f
        pc = 0x6d74f7; continue;
      case 0x6d74f7:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2a5, 16); // 6d74f7: cmp ax, 0x2a5
        if (!R.cL) { pc = 0x6d750f; continue; } // 6d74fb: jge 0x6d750f
        pc = 0x6d74fd; continue;
      case 0x6d74fd:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d74fd: movsx eax, ax
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6d7500: lea eax, [eax + eax*8]
        R.eax = (((R.m.u8(((R.eax * 2 + 0xb68788) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d7503: movsx eax, byte ptr [eax*2 + 0xb68788]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6d750b: cmp al, 2
        if (R.zf) { pc = 0x6d752e; continue; } // 6d750d: je 0x6d752e
        pc = 0x6d750f; continue;
      case 0x6d750f:
        R.sub(R.m.u8(((R.esi) | 0) >>> 0), 0x0, 8); // 6d750f: cmp byte ptr [esi], 0
        if (R.zf) { pc = 0x6d752e; continue; } // 6d7512: je 0x6d752e
        pc = 0x6d7514; continue;
      case 0x6d7514:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 6d7514: cmp cx, bp
        R.m.w16(((R.edi) | 0) >>> 0, 0x0); // 6d7517: mov word ptr [edi], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d751c: sete al
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6d751f: dec ecx
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6d7520: test cx, cx
        if (!R.cL) { pc = 0x6d752a; continue; } // 6d7523: jge 0x6d752a
        pc = 0x6d7525; continue;
      case 0x6d7525:
        R.ecx = (0xb) | 0; // 6d7525: mov ecx, 0xb
        pc = 0x6d752a; continue;
      case 0x6d752a:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d752a: test al, al
        if (R.zf) { pc = 0x6d74b5; continue; } // 6d752c: je 0x6d74b5
        pc = 0x6d752e; continue;
      case 0x6d752e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d752e: mov ax, word ptr [esi + 0xc]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x8) | 0) >>> 0), 16); // 6d7532: cmp ax, word ptr [esi + 8]
        if (!R.zf) { pc = 0x6d757a; continue; } // 6d7536: jne 0x6d757a
        pc = 0x6d7538; continue;
      case 0x6d7538:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d7538: mov cl, byte ptr [esi + 2]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d753b: test cl, cl
        if (R.zf) { pc = 0x6d757a; continue; } // 6d753d: je 0x6d757a
        pc = 0x6d753f; continue;
      case 0x6d753f:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6d753f: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), 0xc, 16); // 6d7540: cmp ax, 0xc
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6d7544: mov word ptr [esi + 0xc], ax
        if (R.cL) { pc = 0x6d7550; continue; } // 6d7548: jl 0x6d7550
        pc = 0x6d754a; continue;
      case 0x6d754a:
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, 0x0); // 6d754a: mov word ptr [esi + 0xc], 0
        pc = 0x6d7550; continue;
      case 0x6d7550:
        R.eax = (((R.m.u16(((R.esi + 0xc) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d7550: movsx eax, word ptr [esi + 0xc]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6d7554: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d755b: sub ecx, eax
        R.m.w8(((R.esi + R.ecx * 2 + 0x3d) | 0) >>> 0, 0xff); // 6d755d: mov byte ptr [esi + ecx*2 + 0x3d], 0xff
        R.eax = (((R.m.u16(((R.esi + 0xc) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d7562: movsx eax, word ptr [esi + 0xc]
        R.edx = (((R.eax * 8) | 0)) | 0; // 6d7566: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d756d: sub edx, eax
        R.m.w16(((R.esi + R.edx * 2 + 0x30) | 0) >>> 0, R.logic(R.m.u16(((R.esi + R.edx * 2 + 0x30) | 0) >>> 0) & 0x7fff, 16)); // 6d756f: and word ptr [esi + edx*2 + 0x30], 0x7fff
        R.eax = (((R.esi + R.edx * 2 + 0x30) | 0)) | 0; // 6d7576: lea eax, [esi + edx*2 + 0x30]
        pc = 0x6d757a; continue;
      case 0x6d757a:
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x8) | 0) >>> 0), 1, 16)); // 6d757a: inc word ptr [esi + 8]
        R.sub(R.m.u16(((R.esi + 0x8) | 0) >>> 0), 0xc, 16); // 6d757e: cmp word ptr [esi + 8], 0xc
        if (R.cL) { pc = 0x6d758f; continue; } // 6d7583: jl 0x6d758f
        pc = 0x6d7585; continue;
      case 0x6d7585:
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, 0x0); // 6d7585: mov word ptr [esi + 8], 0
        R.m.w8(((R.esi + 0x2) | 0) >>> 0, 0x1); // 6d758b: mov byte ptr [esi + 2], 1
        pc = 0x6d758f; continue;
      case 0x6d758f:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d758f: mov ax, word ptr [esi + 0xe]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d7593: mov cx, word ptr [esi + 8]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 6d7597: cmp ax, cx
        if (!R.zf) { pc = 0x6d75ad; continue; } // 6d759a: jne 0x6d75ad
        pc = 0x6d759c; continue;
      case 0x6d759c:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6d759c: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), 0xc, 16); // 6d759d: cmp ax, 0xc
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6d75a1: mov word ptr [esi + 0xe], ax
        if (R.cL) { pc = 0x6d75ad; continue; } // 6d75a5: jl 0x6d75ad
        pc = 0x6d75a7; continue;
      case 0x6d75a7:
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, 0x0); // 6d75a7: mov word ptr [esi + 0xe], 0
        pc = 0x6d75ad; continue;
      case 0x6d75ad:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d75ad: mov al, byte ptr [esi]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d75af: test al, al
        if (R.zf) { pc = 0x6d75d3; continue; } // 6d75b1: je 0x6d75d3
        pc = 0x6d75b3; continue;
      case 0x6d75b3:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6d75b3: cmp al, 3
        if (!R.zf) { pc = 0x6d75be; continue; } // 6d75b5: jne 0x6d75be
        pc = 0x6d75b7; continue;
      case 0x6d75b7:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0x1, 8); // 6d75b7: cmp byte ptr [esp + 0x13], 1
        if (R.zf) { pc = 0x6d75d3; continue; } // 6d75bc: je 0x6d75d3
        pc = 0x6d75be; continue;
      case 0x6d75be:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0x2, 8); // 6d75be: cmp byte ptr [esp + 0x13], 2
        if (R.zf) { pc = 0x6d75d3; continue; } // 6d75c3: je 0x6d75d3
        pc = 0x6d75c5; continue;
      case 0x6d75c5:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6d75c5: mov eax, dword ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0xb6878a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d75c9: mov dl, byte ptr [eax + 0xb6878a]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6d75cf: test dl, dl
        if (R.zf) { pc = 0x6d75f4; continue; } // 6d75d1: je 0x6d75f4
        pc = 0x6d75d3; continue;
      case 0x6d75d3:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6d75d3: mov edx, dword ptr [esp + 0x14]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, 0x1); // 6d75d7: mov byte ptr [esi + 5], 1
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6d75db: mov word ptr [esi + 0xa], cx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0xb6878a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d75df: mov al, byte ptr [edx + 0xb6878a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d75e5: test al, al
        if (R.zf) { pc = 0x6d75f4; continue; } // 6d75e7: je 0x6d75f4
        pc = 0x6d75e9; continue;
      case 0x6d75e9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d75e9: mov al, byte ptr [esp + 0x40]
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, 0x0); // 6d75ed: mov byte ptr [esi + 4], 0
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d75f1: mov byte ptr [esi + 1], al
        pc = 0x6d75f4; continue;
      case 0x6d75f4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d75f4: mov al, byte ptr [esi + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d75f7: test al, al
        if (R.zf) { pc = 0x6d7603; continue; } // 6d75f9: je 0x6d7603
        pc = 0x6d75fb; continue;
      case 0x6d75fb:
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, 0xff); // 6d75fb: mov byte ptr [esi + 1], 0xff
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, 0x0); // 6d75ff: mov byte ptr [esi + 4], 0
        pc = 0x6d7603; continue;
      case 0x6d7603:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d7603: mov al, byte ptr [esi + 1]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6d7606: cmp al, 0xff
        if (R.zf) { pc = 0x6d761e; continue; } // 6d7608: je 0x6d761e
        pc = 0x6d760a; continue;
      case 0x6d760a:
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6d760a: mov word ptr [esi + 0xa], cx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d760e: mov cl, byte ptr [esp + 0x40]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6d7612: cmp cl, al
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, 0x1); // 6d7614: mov byte ptr [esi + 5], 1
        if (R.zf) { pc = 0x6d761e; continue; } // 6d7618: je 0x6d761e
        pc = 0x6d761a; continue;
      case 0x6d761a:
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, 0x1); // 6d761a: mov byte ptr [esi + 4], 1
        pc = 0x6d761e; continue;
      case 0x6d761e:
        R.ebx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6d761e: mov ebx, dword ptr [esp + 0x34]
        R.sub(((R.ebx >>> 0) & 0xffff), 0x2153, 16); // 6d7622: cmp bx, 0x2153
        if (!R.zf) { pc = 0x6d76b1; continue; } // 6d7627: jne 0x6d76b1
        pc = 0x6d762d; continue;
      case 0x6d762d:
        R.ecx = (R.m.u32(((R.esp + 0x25) | 0) >>> 0)) | 0; // 6d762d: mov ecx, dword ptr [esp + 0x25]
        R.edx = (R.m.u32(((R.esp + 0x26) | 0) >>> 0)) | 0; // 6d7631: mov edx, dword ptr [esp + 0x26]
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6d7635: mov edi, dword ptr [esp + 0x38]
        R.push(0x219f); // 6d7639: push 0x219f
        R.push((R.ecx >>> 0)); // 6d763e: push ecx
        R.push((R.edx >>> 0)); // 6d763f: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 6d7640: mov ecx, edi
        R.call(0x6c2fe0, { n: 2, thisEcx: true, calleeClean: true }); // 6d7642: call 0x6c2fe0
        R.ecx = ((R.eax >>> 0)) | 0; // 6d7647: mov ecx, eax
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 6d7649: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d764e: test eax, eax
        if (R.zf) { pc = 0x6d7671; continue; } // 6d7650: je 0x6d7671
        pc = 0x6d7652; continue;
      case 0x6d7652:
        R.eax = (R.m.u32(((R.esp + 0x26) | 0) >>> 0)) | 0; // 6d7652: mov eax, dword ptr [esp + 0x26]
        R.ecx = (R.m.u32(((R.esp + 0x25) | 0) >>> 0)) | 0; // 6d7656: mov ecx, dword ptr [esp + 0x25]
        R.push(0x0); // 6d765a: push 0
        R.push(0xffffffff); // 6d765c: push -1
        R.push(0xffffffff); // 6d765e: push -1
        R.push((R.eax >>> 0)); // 6d7660: push eax
        R.push((R.ecx >>> 0)); // 6d7661: push ecx
        R.push((R.edi >>> 0)); // 6d7662: push edi
        R.push(0x219f); // 6d7663: push 0x219f
        R.ecx = ((R.esi >>> 0)) | 0; // 6d7668: mov ecx, esi
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6d766a: call 0x6d6f70
        pc = 0x6d76cb; continue; // 6d766f: jmp 0x6d76cb
      case 0x6d7671:
        R.edx = (R.m.u32(((R.esp + 0x25) | 0) >>> 0)) | 0; // 6d7671: mov edx, dword ptr [esp + 0x25]
        R.eax = (R.m.u32(((R.esp + 0x26) | 0) >>> 0)) | 0; // 6d7675: mov eax, dword ptr [esp + 0x26]
        R.push(0x21a0); // 6d7679: push 0x21a0
        R.push((R.edx >>> 0)); // 6d767e: push edx
        R.push((R.eax >>> 0)); // 6d767f: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 6d7680: mov ecx, edi
        R.call(0x6c2fe0, { n: 2, thisEcx: true, calleeClean: true }); // 6d7682: call 0x6c2fe0
        R.ecx = ((R.eax >>> 0)) | 0; // 6d7687: mov ecx, eax
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 6d7689: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d768e: test eax, eax
        if (R.zf) { pc = 0x6d76cb; continue; } // 6d7690: je 0x6d76cb
        pc = 0x6d7692; continue;
      case 0x6d7692:
        R.ecx = (R.m.u32(((R.esp + 0x26) | 0) >>> 0)) | 0; // 6d7692: mov ecx, dword ptr [esp + 0x26]
        R.edx = (R.m.u32(((R.esp + 0x25) | 0) >>> 0)) | 0; // 6d7696: mov edx, dword ptr [esp + 0x25]
        R.push(0x0); // 6d769a: push 0
        R.push(0xffffffff); // 6d769c: push -1
        R.push(0xffffffff); // 6d769e: push -1
        R.push((R.ecx >>> 0)); // 6d76a0: push ecx
        R.push((R.edx >>> 0)); // 6d76a1: push edx
        R.push((R.edi >>> 0)); // 6d76a2: push edi
        R.push(0x21a0); // 6d76a3: push 0x21a0
        R.ecx = ((R.esi >>> 0)) | 0; // 6d76a8: mov ecx, esi
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6d76aa: call 0x6d6f70
        pc = 0x6d76cb; continue; // 6d76af: jmp 0x6d76cb
      case 0x6d76b1:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x21bf, 16); // 6d76b1: cmp bx, 0x21bf
        if (R.zf) { pc = 0x6d785b; continue; } // 6d76b6: je 0x6d785b
        pc = 0x6d76bc; continue;
      case 0x6d76bc:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x21c0, 16); // 6d76bc: cmp bx, 0x21c0
        if (R.zf) { pc = 0x6d785b; continue; } // 6d76c1: je 0x6d785b
        pc = 0x6d76c7; continue;
      case 0x6d76c7:
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6d76c7: mov edi, dword ptr [esp + 0x38]
        pc = 0x6d76cb; continue;
      case 0x6d76cb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d76cb: mov al, byte ptr [esi + 5]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d76ce: test al, al
        if (R.zf) { pc = 0x6d785b; continue; } // 6d76d0: je 0x6d785b
        pc = 0x6d76d6; continue;
      case 0x6d76d6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d76d6: mov al, byte ptr [esi + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d76d9: test al, al
        if (R.zf) { pc = 0x6d785b; continue; } // 6d76db: je 0x6d785b
        pc = 0x6d76e1; continue;
      case 0x6d76e1:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d76e1: mov ax, word ptr [esi + 0xa]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x8) | 0) >>> 0), 16); // 6d76e5: cmp ax, word ptr [esi + 8]
        if (!R.zf) { pc = 0x6d785b; continue; } // 6d76e9: jne 0x6d785b
        pc = 0x6d76ef; continue;
      case 0x6d76ef:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f86, 16); // 6d76ef: cmp bx, 0x1f86
        if (R.cLE) { pc = 0x6d7701; continue; } // 6d76f4: jle 0x6d7701
        pc = 0x6d76f6; continue;
      case 0x6d76f6:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1fbe, 16); // 6d76f6: cmp bx, 0x1fbe
        if (R.cL) { pc = 0x6d785b; continue; } // 6d76fb: jl 0x6d785b
        pc = 0x6d7701; continue;
      case 0x6d7701:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x2021, 16); // 6d7701: cmp bx, 0x2021
        if (R.cLE) { pc = 0x6d770f; continue; } // 6d7706: jle 0x6d770f
        pc = 0x6d7708; continue;
      case 0x6d7708:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x20d0, 16); // 6d7708: cmp bx, 0x20d0
        if (R.cL) { pc = 0x6d7760; continue; } // 6d770d: jl 0x6d7760
        pc = 0x6d770f; continue;
      case 0x6d770f:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6d770f: mov eax, dword ptr [esp + 0x18]
        R.sub((R.eax >>> 0), 0x2131, 32); // 6d7713: cmp eax, 0x2131
        if (!R.cLE) { pc = 0x6d7742; continue; } // 6d7718: jg 0x6d7742
        pc = 0x6d771a; continue;
      case 0x6d771a:
        R.sub((R.eax >>> 0), 0x2130, 32); // 6d771a: cmp eax, 0x2130
        if (!R.cL) { pc = 0x6d77c6; continue; } // 6d771f: jge 0x6d77c6
        pc = 0x6d7725; continue;
      case 0x6d7725:
        R.eax = (R.add((R.eax >>> 0), 0xffffe0ba, 32)) | 0; // 6d7725: add eax, 0xffffe0ba
        R.sub((R.eax >>> 0), 0x33, 32); // 6d772a: cmp eax, 0x33
        if (!R.cBE) { pc = 0x6d785b; continue; } // 6d772d: ja 0x6d785b
        pc = 0x6d7733; continue;
      case 0x6d7733:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6d7733: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6d7874_1u, 0x6d7874, 1, ((R.eax + 0x6d7874) | 0))) & 0xff) << 0)) | 0; // 6d7735: mov cl, byte ptr [eax + 0x6d7874]
        pc = [0x6d7760, 0x6d77c6, 0x6d785b][R.ecx >>> 0]; continue; // 6d773b: jmp dword ptr [ecx*4 + 0x6d7868]
      case 0x6d7742:
        R.eax = (R.sub((R.eax >>> 0), 0x213e, 32)) | 0; // 6d7742: sub eax, 0x213e
        if (R.zf) { pc = 0x6d77ed; continue; } // 6d7747: je 0x6d77ed
        pc = 0x6d774d; continue;
      case 0x6d774d:
        R.eax = (R.sub((R.eax >>> 0), 0x9, 32)) | 0; // 6d774d: sub eax, 9
        if (R.zf) { pc = 0x6d77ed; continue; } // 6d7750: je 0x6d77ed
        pc = 0x6d7756; continue;
      case 0x6d7756:
        R.edi = (R.pop()) | 0; // 6d7756: pop edi
        R.esi = (R.pop()) | 0; // 6d7757: pop esi
        R.ebp = (R.pop()) | 0; // 6d7758: pop ebp
        R.ebx = (R.pop()) | 0; // 6d7759: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 6d775a: add esp, 0x20
        return R.ret(7); // 6d775d: ret 0x1c
      case 0x6d7760:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6d7760: test edi, edi
        if (R.zf) { pc = 0x6d77b1; continue; } // 6d7762: je 0x6d77b1
        pc = 0x6d7764; continue;
      case 0x6d7764:
        R.ecx = (((R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d7764: movsx ecx, word ptr [edi + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 6d776b: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d7770: imul ecx
        R.ecx = (((R.m.u16(((R.edi + 0x8d4c) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d7772: movsx ecx, word ptr [edi + 0x8d4c]
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6d7779: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6d777b: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d777d: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d7780: add edx, eax
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6d7782: cmp ecx, edx
        if (!R.zf) { pc = 0x6d77b1; continue; } // 6d7784: jne 0x6d77b1
        pc = 0x6d7786; continue;
      case 0x6d7786:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8d4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d7786: mov al, byte ptr [edi + 0x8d4e]
        R.push(0x0); // 6d778c: push 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d778e: test al, al
        R.push(0xffffffff); // 6d7790: push -1
        R.push(0xffffffff); // 6d7792: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d7794: sete dl
        R.push((R.edx >>> 0)); // 6d7797: push edx
        R.push(0xffffffff); // 6d7798: push -1
        R.push((R.edi >>> 0)); // 6d779a: push edi
        R.push(0x21e3); // 6d779b: push 0x21e3
        R.ecx = ((R.esi >>> 0)) | 0; // 6d77a0: mov ecx, esi
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6d77a2: call 0x6d6f70
        R.edi = (R.pop()) | 0; // 6d77a7: pop edi
        R.esi = (R.pop()) | 0; // 6d77a8: pop esi
        R.ebp = (R.pop()) | 0; // 6d77a9: pop ebp
        R.ebx = (R.pop()) | 0; // 6d77aa: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 6d77ab: add esp, 0x20
        return R.ret(7); // 6d77ae: ret 0x1c
      case 0x6d77b1:
        R.eax = (R.m.u32(((R.esp + 0x26) | 0) >>> 0)) | 0; // 6d77b1: mov eax, dword ptr [esp + 0x26]
        R.ecx = (R.m.u32(((R.esp + 0x25) | 0) >>> 0)) | 0; // 6d77b5: mov ecx, dword ptr [esp + 0x25]
        R.push(0x0); // 6d77b9: push 0
        R.push(0xffffffff); // 6d77bb: push -1
        R.push(0xffffffff); // 6d77bd: push -1
        R.push((R.eax >>> 0)); // 6d77bf: push eax
        R.push((R.ecx >>> 0)); // 6d77c0: push ecx
        pc = 0x6d784e; continue; // 6d77c1: jmp 0x6d784e
      case 0x6d77c6:
        R.edx = (R.m.u32(((R.esp + 0x26) | 0) >>> 0)) | 0; // 6d77c6: mov edx, dword ptr [esp + 0x26]
        R.eax = (R.m.u32(((R.esp + 0x25) | 0) >>> 0)) | 0; // 6d77ca: mov eax, dword ptr [esp + 0x25]
        R.push(0x0); // 6d77ce: push 0
        R.push(0xffffffff); // 6d77d0: push -1
        R.push(0xffffffff); // 6d77d2: push -1
        R.push((R.edx >>> 0)); // 6d77d4: push edx
        R.push((R.eax >>> 0)); // 6d77d5: push eax
        R.push((R.edi >>> 0)); // 6d77d6: push edi
        R.push(0x21bf); // 6d77d7: push 0x21bf
        R.ecx = ((R.esi >>> 0)) | 0; // 6d77dc: mov ecx, esi
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6d77de: call 0x6d6f70
        R.edi = (R.pop()) | 0; // 6d77e3: pop edi
        R.esi = (R.pop()) | 0; // 6d77e4: pop esi
        R.ebp = (R.pop()) | 0; // 6d77e5: pop ebp
        R.ebx = (R.pop()) | 0; // 6d77e6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 6d77e7: add esp, 0x20
        return R.ret(7); // 6d77ea: ret 0x1c
      case 0x6d77ed:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6d77ed: test edi, edi
        if (R.zf) { pc = 0x6d783e; continue; } // 6d77ef: je 0x6d783e
        pc = 0x6d77f1; continue;
      case 0x6d77f1:
        R.ecx = (((R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d77f1: movsx ecx, word ptr [edi + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 6d77f8: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d77fd: imul ecx
        R.eax = (((R.m.u16(((R.edi + 0x8d4c) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d77ff: movsx eax, word ptr [edi + 0x8d4c]
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6d7806: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 6d7808: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6d780a: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d780d: add edx, ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6d780f: cmp eax, edx
        if (!R.zf) { pc = 0x6d783e; continue; } // 6d7811: jne 0x6d783e
        pc = 0x6d7813; continue;
      case 0x6d7813:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8d4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d7813: mov al, byte ptr [edi + 0x8d4e]
        R.push(0x0); // 6d7819: push 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d781b: test al, al
        R.push(0xffffffff); // 6d781d: push -1
        R.push(0xffffffff); // 6d781f: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d7821: sete cl
        R.push((R.ecx >>> 0)); // 6d7824: push ecx
        R.push(0xffffffff); // 6d7825: push -1
        R.push((R.edi >>> 0)); // 6d7827: push edi
        R.push(0x21e3); // 6d7828: push 0x21e3
        R.ecx = ((R.esi >>> 0)) | 0; // 6d782d: mov ecx, esi
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6d782f: call 0x6d6f70
        R.edi = (R.pop()) | 0; // 6d7834: pop edi
        R.esi = (R.pop()) | 0; // 6d7835: pop esi
        R.ebp = (R.pop()) | 0; // 6d7836: pop ebp
        R.ebx = (R.pop()) | 0; // 6d7837: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 6d7838: add esp, 0x20
        return R.ret(7); // 6d783b: ret 0x1c
      case 0x6d783e:
        R.edx = (R.m.u32(((R.esp + 0x26) | 0) >>> 0)) | 0; // 6d783e: mov edx, dword ptr [esp + 0x26]
        R.eax = (R.m.u32(((R.esp + 0x25) | 0) >>> 0)) | 0; // 6d7842: mov eax, dword ptr [esp + 0x25]
        R.push(0x0); // 6d7846: push 0
        R.push(0xffffffff); // 6d7848: push -1
        R.push(0xffffffff); // 6d784a: push -1
        R.push((R.edx >>> 0)); // 6d784c: push edx
        R.push((R.eax >>> 0)); // 6d784d: push eax
        pc = 0x6d784e; continue;
      case 0x6d784e:
        R.push((R.edi >>> 0)); // 6d784e: push edi
        R.push(0x21c0); // 6d784f: push 0x21c0
        R.ecx = ((R.esi >>> 0)) | 0; // 6d7854: mov ecx, esi
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6d7856: call 0x6d6f70
        pc = 0x6d785b; continue;
      case 0x6d785b:
        R.edi = (R.pop()) | 0; // 6d785b: pop edi
        R.esi = (R.pop()) | 0; // 6d785c: pop esi
        R.ebp = (R.pop()) | 0; // 6d785d: pop ebp
        R.ebx = (R.pop()) | 0; // 6d785e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 6d785f: add esp, 0x20
        return R.ret(7); // 6d7862: ret 0x1c
      default: throw new Error(`f_6d6f70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
