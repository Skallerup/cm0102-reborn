// 0x697c40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 48f340=1tc, 4a4850=1tc, 4ae300=4tc, 53b3d0=1, 53b900=1, 544820=1, 547790=2, 5477d0=2, 547810=2, 547840=2, 54c5b0=2tc, 54c8e0=2tc, 54cdb0=2tc, 54cfb0=0t, 5986b0=0t, 5a0590=1tc, 5e8290=9, 72b810=2tc, 72b940=1c, 74b060=6tc, 76d940=1c, 7751e0=1tc, 8cc030=6tc, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t, 945ff0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_697c40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x697c40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x697c40:
        R.push((R.ebp >>> 0)); // 697c40: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 697c41: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 697c43: and esp, 0xfffffff8
        R.push(0xffffffff); // 697c46: push -1
        R.push(0x95cc81); // 697c48: push 0x95cc81
        R.eax = (0) | 0; // 697c4d: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 697c53: push eax
        /* fs */ // 697c54: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2c0, 32)) | 0; // 697c5b: sub esp, 0x2c0
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 697c61: mov dword ptr [esp + 8], ecx
        R.push((R.ebx >>> 0)); // 697c65: push ebx
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 697c66: mov ecx, dword ptr [0xae23b4]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 697c6c: xor eax, eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 697c6e: mov dword ptr [esp + 0x2c], ecx
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 697c72: mov ecx, dword ptr [0xae235c]
        R.push((R.ebp >>> 0)); // 697c78: push ebp
        R.push((R.esi >>> 0)); // 697c79: push esi
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 697c7a: cmp ecx, eax
        R.push((R.edi >>> 0)); // 697c7c: push edi
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 697c7d: mov dword ptr [esp + 0x70], eax
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 697c81: mov dword ptr [esp + 0x74], eax
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 697c85: mov dword ptr [esp + 0x64], eax
        if (R.cLE) { pc = 0x69ab6a; continue; } // 697c89: jle 0x69ab6a
        pc = 0x697c8f; continue;
      case 0x697c8f:
        R.ebp = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 697c8f: mov ebp, dword ptr [esp + 0x38]
        R.ebx = ((R.eax >>> 0)) | 0; // 697c93: mov ebx, eax
        pc = 0x697c95; continue;
      case 0x697c95:
        R.push((R.ebp >>> 0)); // 697c95: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 697c96: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 697c9b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 697c9e: test eax, eax
        if (R.zf) { pc = 0x697cb8; continue; } // 697ca0: je 0x697cb8
        pc = 0x697ca2; continue;
      case 0x697ca2:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 697ca2: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 697ca5: test eax, eax
        if (R.zf) { pc = 0x69ab46; continue; } // 697ca7: je 0x69ab46
        pc = 0x697cad; continue;
      case 0x697cad:
        R.ecx = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 697cad: mov ecx, dword ptr [eax + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 697cb0: test ecx, ecx
        if (R.zf) { pc = 0x69ab46; continue; } // 697cb2: je 0x69ab46
        pc = 0x697cb8; continue;
      case 0x697cb8:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 697cb8: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 697cbe: test eax, eax
        if (R.zf) { pc = 0x69ab46; continue; } // 697cc0: je 0x69ab46
        pc = 0x697cc6; continue;
      case 0x697cc6:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 697cc6: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 697cc9: test ecx, ecx
        if (R.zf) { pc = 0x69ab46; continue; } // 697ccb: je 0x69ab46
        pc = 0x697cd1; continue;
      case 0x697cd1:
        R.push((R.ebp >>> 0)); // 697cd1: push ebp
        R.call(0x544820, { n: 1, thisEcx: false, calleeClean: false }); // 697cd2: call 0x544820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 697cd7: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 697cda: test al, al
        if (R.zf) { pc = 0x69ab46; continue; } // 697cdc: je 0x69ab46
        pc = 0x697ce2; continue;
      case 0x697ce2:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 697ce2: mov eax, dword ptr [ebp + 0xcf]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 697ce8: mov ecx, dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 697cec: mov dword ptr [esp + 0x48], eax
        R.edx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 697cf0: mov edx, dword ptr [eax + 0x69]
        R.eax = (((R.ebx + R.ebx * 8) | 0)) | 0; // 697cf3: lea eax, [ebx + ebx*8]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 697cf6: mov dword ptr [esp + 0x40], edx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 697cfa: mov edx, dword ptr [ecx]
        R.ebx = (((R.ebx + R.eax * 8) | 0)) | 0; // 697cfc: lea ebx, [ebx + eax*8]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 697cff: mov dword ptr [esp + 0x10], ebx
        R.esi = (((R.m.u16(((R.ebx + R.edx + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 697d03: movsx esi, word ptr [ebx + edx + 6]
        R.ecx = (((R.ebx + R.edx) | 0)) | 0; // 697d08: lea ecx, [ebx + edx]
        R.eax = ((R.esi >>> 0)) | 0; // 697d0b: mov eax, esi
        R.edx = R.eax < 0 ? -1 : 0; // 697d0d: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 697d0e: sub eax, edx
        R.edx = (((R.m.u16(((R.ecx + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 697d10: movsx edx, word ptr [ecx + 8]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 697d14: sar eax, 1
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 697d16: cmp eax, edx
        if (!R.cLE) { pc = 0x697d24; continue; } // 697d18: jg 0x697d24
        pc = 0x697d1a; continue;
      case 0x697d1a:
        R.esi = (R.add((R.esi >>> 0), (R.esi >>> 0), 32)) | 0; // 697d1a: add esi, esi
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 697d1c: cmp esi, edx
        R.eax = ((R.esi >>> 0)) | 0; // 697d1e: mov eax, esi
        if (R.cL) { pc = 0x697d24; continue; } // 697d20: jl 0x697d24
        pc = 0x697d22; continue;
      case 0x697d22:
        R.eax = ((R.edx >>> 0)) | 0; // 697d22: mov eax, edx
        pc = 0x697d24; continue;
      case 0x697d24:
        R.m.w16(((R.ecx + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 697d24: mov word ptr [ecx + 8], ax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 697d28: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 697d2c: mov ecx, dword ptr [eax]
        R.edx = (((R.m.u16(((R.ebx + R.ecx + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 697d2e: movsx edx, word ptr [ebx + ecx + 8]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ebx + R.ecx + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 697d33: mov si, word ptr [ebx + ecx + 6]
        R.edi = (((R.ebx + R.ecx) | 0)) | 0; // 697d38: lea edi, [ebx + ecx]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 697d3b: mov dword ptr [esp + 0x1c], edx
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.esi >>> 0)); // 697d3f: mov dword ptr [esp + 0x58], esi
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 697d43: fild dword ptr [esp + 0x1c]
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 697d47: movsx eax, si
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 697d4a: mov dword ptr [esp + 0x1c], eax
        R.st[0] = R.st[0] - R.m.s32(((R.esp + 0x1c) | 0) >>> 0); // 697d4e: fisub dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * -0.1; // 697d52: fmul qword ptr [0x969518]
        R.ftol(); // 697d58: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 697d5d: mov ecx, dword ptr [esp + 0x18]
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 697d61: sub esi, eax
        R.m.w16(((R.edi + 0x6) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 697d63: mov word ptr [edi + 6], si
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 697d67: mov edx, dword ptr [ecx]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + R.edx + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 697d69: mov cx, word ptr [ebx + edx + 6]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x58) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 697d6e: sub cx, word ptr [esp + 0x58]
        R.eax = (((R.ebx + R.edx) | 0)) | 0; // 697d73: lea eax, [ebx + edx]
        R.m.w16(((R.eax + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x16) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 697d76: add word ptr [eax + 0x16], cx
        R.edx = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 697d7a: mov edx, dword ptr [ebp + 0x53]
        R.push((R.edx >>> 0)); // 697d7d: push edx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 697d7e: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 697d83: add esp, 4
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 697d86: cmp ebp, eax
        if (!R.zf) { pc = 0x6980cb; continue; } // 697d88: jne 0x6980cb
        pc = 0x697d8e; continue;
      case 0x697d8e:
        R.push(0xa); // 697d8e: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 697d90: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 697d95: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 697d98: test eax, eax
        if (!R.zf) { pc = 0x6980cb; continue; } // 697d9a: jne 0x6980cb
        pc = 0x697da0; continue;
      case 0x697da0:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 697da0: mov eax, dword ptr [ebp + 0x53]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 697da3: mov ecx, dword ptr [0xb74318]
        R.push((R.eax >>> 0)); // 697da9: push eax
        R.call(0x7751e0, { n: 1, thisEcx: true, calleeClean: true }); // 697daa: call 0x7751e0
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 697daf: mov ecx, dword ptr [0xb74318]
        R.esi = ((R.eax >>> 0)) | 0; // 697db5: mov esi, eax
        R.push((R.esi >>> 0)); // 697db7: push esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 697db8: mov dword ptr [esp + 0x20], esi
        R.call(0x76d940, { n: 1, thisEcx: false, calleeClean: true }); // 697dbc: call 0x76d940
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 697dc1: test eax, eax
        if (R.zf) { pc = 0x6980cb; continue; } // 697dc3: je 0x6980cb
        pc = 0x697dc9; continue;
      case 0x697dc9:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697dc9: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 697dcb: mov edx, dword ptr [0xadadfc]
        R.sub(R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0), 0x0, 32); // 697dd1: cmp dword ptr [edx + ecx*4], 0
        if (R.zf) { pc = 0x6980cb; continue; } // 697dd5: je 0x6980cb
        pc = 0x697ddb; continue;
      case 0x697ddb:
        R.eax = (((R.esp + 0xc8) | 0)) | 0; // 697ddb: lea eax, [esp + 0xc8]
        R.push(0xa); // 697de2: push 0xa
        R.push((R.eax >>> 0)); // 697de4: push eax
        R.ecx = (0xae2c90) | 0; // 697de5: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 697dea: call 0x54c5b0
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 697def: mov ecx, dword ptr [eax + 4]
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 697df2: mov edi, dword ptr [eax]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697df4: mov eax, dword ptr [esi]
        R.m.w32(((R.esp + 0x9c) | 0) >>> 0, (R.ecx >>> 0)); // 697df6: mov dword ptr [esp + 0x9c], ecx
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 697dfd: mov ecx, dword ptr [0xadadfc]
        R.edx = (((R.esp + 0xb0) | 0)) | 0; // 697e03: lea edx, [esp + 0xb0]
        R.push((R.edx >>> 0)); // 697e0a: push edx
        R.m.w32(((R.esp + 0x2dc) | 0) >>> 0, 0x0); // 697e0b: mov dword ptr [esp + 0x2dc], 0
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 697e16: mov ecx, dword ptr [ecx + eax*4]
        R.m.w32(((R.esp + 0x9c) | 0) >>> 0, (R.edi >>> 0)); // 697e19: mov dword ptr [esp + 0x9c], edi
        R.call(0x48f340, { n: 1, thisEcx: true, calleeClean: true }); // 697e20: call 0x48f340
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 697e25: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x9a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 697e29: mov dx, word ptr [esp + 0x9a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 697e31: cmp dx, cx
        if (!R.cf) { pc = 0x697e3d; continue; } // 697e34: jae 0x697e3d
        pc = 0x697e36; continue;
      case 0x697e36:
        R.eax = (0x1) | 0; // 697e36: mov eax, 1
        pc = 0x697e4d; continue; // 697e3b: jmp 0x697e4d
      case 0x697e3d:
        if (R.cBE) { pc = 0x697e43; continue; } // 697e3d: jbe 0x697e43
        pc = 0x697e3f; continue;
      case 0x697e3f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 697e3f: xor eax, eax
        pc = 0x697e4d; continue; // 697e41: jmp 0x697e4d
      case 0x697e43:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 697e43: xor edx, edx
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 697e45: cmp di, word ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 697e48: setl dl
        R.eax = ((R.edx >>> 0)) | 0; // 697e4b: mov eax, edx
        pc = 0x697e4d; continue;
      case 0x697e4d:
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 697e4d: or ebx, 0xffffffff
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 697e50: test eax, eax
        R.m.w32(((R.esp + 0x2d8) | 0) >>> 0, (R.ebx >>> 0)); // 697e52: mov dword ptr [esp + 0x2d8], ebx
        if (R.zf) { pc = 0x6980cb; continue; } // 697e59: je 0x6980cb
        pc = 0x697e5f; continue;
      case 0x697e5f:
        R.eax = (((R.esp + 0xa0) | 0)) | 0; // 697e5f: lea eax, [esp + 0xa0]
        R.push(0x64); // 697e66: push 0x64
        R.push((R.eax >>> 0)); // 697e68: push eax
        R.ecx = (0xae2c90) | 0; // 697e69: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 697e6e: call 0x54c5b0
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 697e73: mov ecx, dword ptr [eax + 4]
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 697e76: mov edi, dword ptr [eax]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697e78: mov eax, dword ptr [esi]
        R.m.w32(((R.esp + 0x94) | 0) >>> 0, (R.ecx >>> 0)); // 697e7a: mov dword ptr [esp + 0x94], ecx
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 697e81: mov ecx, dword ptr [0xadadfc]
        R.edx = (((R.esp + 0xc0) | 0)) | 0; // 697e87: lea edx, [esp + 0xc0]
        R.push((R.edx >>> 0)); // 697e8e: push edx
        R.m.w32(((R.esp + 0x2dc) | 0) >>> 0, 0x1); // 697e8f: mov dword ptr [esp + 0x2dc], 1
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 697e9a: mov ecx, dword ptr [ecx + eax*4]
        R.m.w32(((R.esp + 0x94) | 0) >>> 0, (R.edi >>> 0)); // 697e9d: mov dword ptr [esp + 0x94], edi
        R.call(0x48f340, { n: 1, thisEcx: true, calleeClean: true }); // 697ea4: call 0x48f340
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 697ea9: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 697ead: mov dx, word ptr [esp + 0x92]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 697eb5: cmp dx, cx
        if (R.cBE) { pc = 0x697ec1; continue; } // 697eb8: jbe 0x697ec1
        pc = 0x697eba; continue;
      case 0x697eba:
        R.eax = (0x1) | 0; // 697eba: mov eax, 1
        pc = 0x697ed1; continue; // 697ebf: jmp 0x697ed1
      case 0x697ec1:
        if (!R.cf) { pc = 0x697ec7; continue; } // 697ec1: jae 0x697ec7
        pc = 0x697ec3; continue;
      case 0x697ec3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 697ec3: xor eax, eax
        pc = 0x697ed1; continue; // 697ec5: jmp 0x697ed1
      case 0x697ec7:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 697ec7: xor edx, edx
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 697ec9: cmp di, word ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 697ecc: setg dl
        R.eax = ((R.edx >>> 0)) | 0; // 697ecf: mov eax, edx
        pc = 0x697ed1; continue;
      case 0x697ed1:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 697ed1: test eax, eax
        R.m.w32(((R.esp + 0x2d8) | 0) >>> 0, (R.ebx >>> 0)); // 697ed3: mov dword ptr [esp + 0x2d8], ebx
        if (R.zf) { pc = 0x6980cb; continue; } // 697eda: je 0x6980cb
        pc = 0x697ee0; continue;
      case 0x697ee0:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697ee0: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 697ee2: mov ecx, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 697ee8: mov edx, dword ptr [ecx + eax*4]
        R.ecx = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 697eeb: mov ecx, dword ptr [edx + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 697eee: test ecx, ecx
        if (R.zf) { pc = 0x69a1a7; continue; } // 697ef0: je 0x69a1a7
        pc = 0x697ef6; continue;
      case 0x697ef6:
        R.push((R.ebp >>> 0)); // 697ef6: push ebp
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 697ef7: call 0x4a4850
        R.edi = ((R.eax >>> 0)) | 0; // 697efc: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 697efe: test edi, edi
        if (R.zf) { pc = 0x69a1a7; continue; } // 697f00: je 0x69a1a7
        pc = 0x697f06; continue;
      case 0x697f06:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 697f06: mov al, byte ptr [edi + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 697f09: test al, al
        if (!R.zf) { pc = 0x69a1a7; continue; } // 697f0b: jne 0x69a1a7
        pc = 0x697f11; continue;
      case 0x697f11:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697f11: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 697f13: mov ecx, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 697f19: mov edx, dword ptr [ecx + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 697f1c: mov eax, dword ptr [esp + 0x70]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 697f20: test eax, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x36) | 0) >>> 0)) & 0xff) << 0)) | 0; // 697f22: mov bl, byte ptr [edx + 0x36]
        R.m.w8(((R.esp + 0x2b) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 697f25: mov byte ptr [esp + 0x2b], bl
        if (!R.zf) { pc = 0x697fcd; continue; } // 697f29: jne 0x697fcd
        pc = 0x697f2f; continue;
      case 0x697f2f:
        R.sub(R.m.u8(((R.edi + 0x74) | 0) >>> 0), 0x1, 8); // 697f2f: cmp byte ptr [edi + 0x74], 1
        if (!R.zf) { pc = 0x697fcd; continue; } // 697f33: jne 0x697fcd
        pc = 0x697f39; continue;
      case 0x697f39:
        R.push(0x3); // 697f39: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 697f3b: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 697f40: movsx ecx, bl
        R.esi = ((R.eax >>> 0)) | 0; // 697f43: mov esi, eax
        R.eax = (0x66666667) | 0; // 697f45: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 697f4a: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 697f4c: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 697f4e: mov eax, edx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 697f50: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 697f52: mov cl, byte ptr [edi + 0x72]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 697f55: add esp, 4
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 697f58: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 697f5b: add edx, eax
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 697f5d: sub edx, esi
        R.edx = (R.add((R.edx >>> 0), 0x2, 32)) | 0; // 697f5f: add edx, 2
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 697f62: cmp ecx, edx
        if (!R.cL) { pc = 0x697fcd; continue; } // 697f64: jge 0x697fcd
        pc = 0x697f66; continue;
      case 0x697f66:
        R.push(0x4); // 697f66: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 697f68: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 697f6d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 697f70: test eax, eax
        if (R.zf) { pc = 0x697f86; continue; } // 697f72: je 0x697f86
        pc = 0x697f74; continue;
      case 0x697f74:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 697f74: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 697f7a: push 0
        R.push((R.ebp >>> 0)); // 697f7c: push ebp
        R.call(0x72b810, { n: 2, thisEcx: true, calleeClean: true }); // 697f7d: call 0x72b810
        R.esi = ((R.eax >>> 0)) | 0; // 697f82: mov esi, eax
        pc = 0x697fab; continue; // 697f84: jmp 0x697fab
      case 0x697f86:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 697f86: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.ebp >>> 0)); // 697f8c: push ebp
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 697f8d: xor esi, esi
        R.call(0x72b940, { n: 1, thisEcx: false, calleeClean: true }); // 697f8f: call 0x72b940
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 697f94: cmp eax, -1
        if (R.cLE) { pc = 0x697fab; continue; } // 697f97: jle 0x697fab
        pc = 0x697f99; continue;
      case 0x697f99:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 697f99: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 697f9f: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 697fa2: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 697fa5: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 697fa8: lea esi, [ecx + eax*2]
        pc = 0x697fab; continue;
      case 0x697fab:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 697fab: mov ecx, dword ptr [0xb6b7c8]
        R.push(0xffffffff); // 697fb1: push -1
        R.push(0x0); // 697fb3: push 0
        R.push(0x0); // 697fb5: push 0
        R.push((R.esi >>> 0)); // 697fb7: push esi
        R.push(0x5a); // 697fb8: push 0x5a
        R.push((R.ebp >>> 0)); // 697fba: push ebp
        R.call(0x74b060, { n: 6, thisEcx: true, calleeClean: true }); // 697fbb: call 0x74b060
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, 0x1); // 697fc0: mov dword ptr [esp + 0x70], 1
        pc = 0x69a1a7; continue; // 697fc8: jmp 0x69a1a7
      case 0x697fcd:
        R.eax = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 697fcd: mov eax, dword ptr [esp + 0x74]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 697fd1: test eax, eax
        if (!R.zf) { pc = 0x69a1a7; continue; } // 697fd3: jne 0x69a1a7
        pc = 0x697fd9; continue;
      case 0x697fd9:
        R.esi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 697fd9: movsx esi, bl
        R.ecx = ((R.esi >>> 0)) | 0; // 697fdc: mov ecx, esi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 697fde: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 697fe0: mov dl, byte ptr [edi + 0x72]
        { const p = BigInt((((R.esi >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 697fe3: imul ecx, esi
        R.eax = (0x51eb851f) | 0; // 697fe6: mov eax, 0x51eb851f
        R.edi = ((R.edx >>> 0)) | 0; // 697feb: mov edi, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 697fed: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 697fef: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 697ff2: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 697ff4: shr eax, 0x1f
        R.ecx = (((R.edx + R.eax + 0x1) | 0)) | 0; // 697ff7: lea ecx, [edx + eax + 1]
        R.push((R.ecx >>> 0)); // 697ffb: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 697ffc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 698001: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 698004: inc eax
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 698005: cmp edi, eax
        if (R.cLE) { pc = 0x69a1a7; continue; } // 698007: jle 0x69a1a7
        pc = 0x69800d; continue;
      case 0x69800d:
        R.eax = (0x66666667) | 0; // 69800d: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 698012: imul esi
        R.ecx = ((R.edx >>> 0)) | 0; // 698014: mov ecx, edx
        R.eax = (0x66666667) | 0; // 698016: mov eax, 0x66666667
        R.ecx = (R.sar((R.ecx >>> 0), 0x2, 32)) | 0; // 69801b: sar ecx, 2
        R.edx = ((R.ecx >>> 0)) | 0; // 69801e: mov edx, ecx
        R.edx = (R.shr((R.edx >>> 0), 0x1f, 32)) | 0; // 698020: shr edx, 0x1f
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 698023: add ecx, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 698025: imul esi
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 698027: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 698029: mov eax, edx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 69802b: add edx, ecx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 69802d: shr eax, 0x1f
        R.ecx = (((R.eax + R.edx + 0x2) | 0)) | 0; // 698030: lea ecx, [eax + edx + 2]
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 698034: cmp edi, ecx
        if (!R.cL) { pc = 0x69a1a7; continue; } // 698036: jge 0x69a1a7
        pc = 0x69803c; continue;
      case 0x69803c:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 69803c: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 698040: movsx ecx, word ptr [edx + 0x69]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 698044: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 69804b: sub eax, ecx
        R.ecx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 69804d: movsx ecx, word ptr [ebp + 0x80]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 698054: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 698057: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 69805a: shl eax, 1
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 69805c: cmp ecx, eax
        if (R.cLE) { pc = 0x69a1a7; continue; } // 69805e: jle 0x69a1a7
        pc = 0x698064; continue;
      case 0x698064:
        R.push(0x4); // 698064: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698066: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69806b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69806e: test eax, eax
        if (R.zf) { pc = 0x698084; continue; } // 698070: je 0x698084
        pc = 0x698072; continue;
      case 0x698072:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 698072: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 698078: push 0
        R.push((R.ebp >>> 0)); // 69807a: push ebp
        R.call(0x72b810, { n: 2, thisEcx: true, calleeClean: true }); // 69807b: call 0x72b810
        R.esi = ((R.eax >>> 0)) | 0; // 698080: mov esi, eax
        pc = 0x6980a9; continue; // 698082: jmp 0x6980a9
      case 0x698084:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 698084: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.ebp >>> 0)); // 69808a: push ebp
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 69808b: xor esi, esi
        R.call(0x72b940, { n: 1, thisEcx: false, calleeClean: true }); // 69808d: call 0x72b940
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 698092: cmp eax, -1
        if (R.cLE) { pc = 0x6980a9; continue; } // 698095: jle 0x6980a9
        pc = 0x698097; continue;
      case 0x698097:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 698097: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 69809d: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6980a0: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6980a3: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 6980a6: lea esi, [ecx + eax*2]
        pc = 0x6980a9; continue;
      case 0x6980a9:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6980a9: mov ecx, dword ptr [0xb6b7c8]
        R.push(0xffffffff); // 6980af: push -1
        R.push(0x0); // 6980b1: push 0
        R.push(0x0); // 6980b3: push 0
        R.push((R.esi >>> 0)); // 6980b5: push esi
        R.push(0x44); // 6980b6: push 0x44
        R.push((R.ebp >>> 0)); // 6980b8: push ebp
        R.call(0x74b060, { n: 6, thisEcx: true, calleeClean: true }); // 6980b9: call 0x74b060
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, 0x1); // 6980be: mov dword ptr [esp + 0x74], 1
        pc = 0x69a1a7; continue; // 6980c6: jmp 0x69a1a7
      case 0x6980cb:
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 6980cb: mov eax, dword ptr [ebp + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6980ce: test eax, eax
        if (R.zf) { pc = 0x69a1a7; continue; } // 6980d0: je 0x69a1a7
        pc = 0x6980d6; continue;
      case 0x6980d6:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6980d6: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6980d8: mov eax, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 6980dd: mov eax, dword ptr [eax + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6980e0: test eax, eax
        if (R.zf) { pc = 0x69a1a7; continue; } // 6980e2: je 0x69a1a7
        pc = 0x6980e8; continue;
      case 0x6980e8:
        R.eax = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 6980e8: mov eax, dword ptr [eax + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6980eb: test eax, eax
        if (R.zf) { pc = 0x69a1a7; continue; } // 6980ed: je 0x69a1a7
        pc = 0x6980f3; continue;
      case 0x6980f3:
        R.push((R.ebp >>> 0)); // 6980f3: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 6980f4: mov ecx, eax
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 6980f6: call 0x4a4850
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6980fb: test eax, eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6980fd: mov dword ptr [esp + 0x2c], eax
        if (R.zf) { pc = 0x69a1a7; continue; } // 698101: je 0x69a1a7
        pc = 0x698107; continue;
      case 0x698107:
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 698107: lea ecx, [esp + 0x44]
        R.edx = (((R.esp + 0x80) | 0)) | 0; // 69810b: lea edx, [esp + 0x80]
        R.push((R.ecx >>> 0)); // 698112: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 698113: mov ecx, dword ptr [ebp + 0x57]
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 698116: lea eax, [esp + 0x38]
        R.push((R.edx >>> 0)); // 69811a: push edx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 69811b: mov edx, dword ptr [ecx]
        R.push((R.eax >>> 0)); // 69811d: push eax
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 69811e: mov eax, dword ptr [0xadadfc]
        R.push((R.ebp >>> 0)); // 698123: push ebp
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 698124: mov ecx, dword ptr [eax + edx*4]
        R.ecx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 698127: mov ecx, dword ptr [ecx + 8]
        R.call(0x4ae300, { n: 4, thisEcx: true, calleeClean: true }); // 69812a: call 0x4ae300
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 69812f: mov esi, dword ptr [esp + 0x2c]
        R.edi = (0x1) | 0; // 698133: mov edi, 1
        R.sub(R.m.u32(((R.esi + 0x19) | 0) >>> 0), (R.edi >>> 0), 32); // 698138: cmp dword ptr [esi + 0x19], edi
        if (R.cLE) { pc = 0x69817c; continue; } // 69813b: jle 0x69817c
        pc = 0x69813d; continue;
      case 0x69813d:
        R.edx = (R.m.u32(((R.esi + 0x29) | 0) >>> 0)) | 0; // 69813d: mov edx, dword ptr [esi + 0x29]
        R.eax = (R.m.u32(((R.esi + 0x25) | 0) >>> 0)) | 0; // 698140: mov eax, dword ptr [esi + 0x25]
        R.push((R.edx >>> 0)); // 698143: push edx
        R.push((R.eax >>> 0)); // 698144: push eax
        R.ecx = (0xae2c90) | 0; // 698145: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 69814a: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x7, 32); // 69814f: cmp eax, 7
        if (!R.cL) { pc = 0x69817c; continue; } // 698152: jge 0x69817c
        pc = 0x698154; continue;
      case 0x698154:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x19) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 698154: mov ax, word ptr [esi + 0x19]
        R.ecx = (0x19) | 0; // 698158: mov ecx, 0x19
        pc = 0x69815d; continue;
      case 0x69815d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x4, 16); // 69815d: cmp ax, 4
        if (!R.cL) { pc = 0x698204; continue; } // 698161: jge 0x698204
        pc = 0x698167; continue;
      case 0x698167:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 698167: movsx eax, ax
        R.edx = ((R.eax >>> 0)) | 0; // 69816a: mov edx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 69816c: imul edx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 69816f: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 698173: fild dword ptr [esp + 0x1c]
        pc = 0x69822b; continue; // 698177: jmp 0x69822b
      case 0x69817c:
        R.sub(R.m.u32(((R.esi + 0x2d) | 0) >>> 0), (R.edi >>> 0), 32); // 69817c: cmp dword ptr [esi + 0x2d], edi
        if (R.cLE) { pc = 0x6981a3; continue; } // 69817f: jle 0x6981a3
        pc = 0x698181; continue;
      case 0x698181:
        R.ecx = (R.m.u32(((R.esi + 0x3d) | 0) >>> 0)) | 0; // 698181: mov ecx, dword ptr [esi + 0x3d]
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 698184: mov edx, dword ptr [esi + 0x39]
        R.push((R.ecx >>> 0)); // 698187: push ecx
        R.push((R.edx >>> 0)); // 698188: push edx
        R.ecx = (0xae2c90) | 0; // 698189: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 69818e: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x7, 32); // 698193: cmp eax, 7
        if (!R.cL) { pc = 0x6981a3; continue; } // 698196: jge 0x6981a3
        pc = 0x698198; continue;
      case 0x698198:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 698198: mov ax, word ptr [esi + 0x2d]
        R.ecx = (0xffffffe2) | 0; // 69819c: mov ecx, 0xffffffe2
        pc = 0x69815d; continue; // 6981a1: jmp 0x69815d
      case 0x6981a3:
        R.eax = (R.m.u32(((R.esi + 0x55) | 0) >>> 0)) | 0; // 6981a3: mov eax, dword ptr [esi + 0x55]
        R.edi = (0x2) | 0; // 6981a6: mov edi, 2
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6981ab: cmp eax, edi
        if (R.cLE) { pc = 0x6981d1; continue; } // 6981ad: jle 0x6981d1
        pc = 0x6981af; continue;
      case 0x6981af:
        R.eax = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 6981af: mov eax, dword ptr [esi + 0x65]
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6981b2: mov ecx, dword ptr [esi + 0x61]
        R.push((R.eax >>> 0)); // 6981b5: push eax
        R.push((R.ecx >>> 0)); // 6981b6: push ecx
        R.ecx = (0xae2c90) | 0; // 6981b7: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 6981bc: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x7, 32); // 6981c1: cmp eax, 7
        if (!R.cL) { pc = 0x6981d1; continue; } // 6981c4: jge 0x6981d1
        pc = 0x6981c6; continue;
      case 0x6981c6:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x55) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6981c6: mov ax, word ptr [esi + 0x55]
        R.ecx = (0xfffffffb) | 0; // 6981ca: mov ecx, 0xfffffffb
        pc = 0x69815d; continue; // 6981cf: jmp 0x69815d
      case 0x6981d1:
        R.sub(R.m.u32(((R.esi + 0x41) | 0) >>> 0), (R.edi >>> 0), 32); // 6981d1: cmp dword ptr [esi + 0x41], edi
        if (R.cLE) { pc = 0x6981fb; continue; } // 6981d4: jle 0x6981fb
        pc = 0x6981d6; continue;
      case 0x6981d6:
        R.edx = (R.m.u32(((R.esi + 0x51) | 0) >>> 0)) | 0; // 6981d6: mov edx, dword ptr [esi + 0x51]
        R.eax = (R.m.u32(((R.esi + 0x4d) | 0) >>> 0)) | 0; // 6981d9: mov eax, dword ptr [esi + 0x4d]
        R.push((R.edx >>> 0)); // 6981dc: push edx
        R.push((R.eax >>> 0)); // 6981dd: push eax
        R.ecx = (0xae2c90) | 0; // 6981de: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 6981e3: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x7, 32); // 6981e8: cmp eax, 7
        if (!R.cL) { pc = 0x6981fb; continue; } // 6981eb: jge 0x6981fb
        pc = 0x6981ed; continue;
      case 0x6981ed:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x41) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6981ed: mov ax, word ptr [esi + 0x41]
        R.ecx = (0x5) | 0; // 6981f1: mov ecx, 5
        pc = 0x69815d; continue; // 6981f6: jmp 0x69815d
      case 0x6981fb:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6981fb: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6981fd: xor eax, eax
        pc = 0x698167; continue; // 6981ff: jmp 0x698167
      case 0x698204:
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 698204: cmp ax, 5
        if (R.cLE) { pc = 0x69820f; continue; } // 698208: jle 0x69820f
        pc = 0x69820a; continue;
      case 0x69820a:
        R.eax = (0x5) | 0; // 69820a: mov eax, 5
        pc = 0x69820f; continue;
      case 0x69820f:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69820f: movsx eax, ax
        R.edx = ((R.eax >>> 0)) | 0; // 698212: mov edx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 698214: imul edx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 698217: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 69821b: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.2; // 69821f: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 9.0; // 698225: fadd qword ptr [0x96d230]
        pc = 0x69822b; continue;
      case 0x69822b:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69822b: movsx eax, cx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 69822e: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 698232: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * R.st[1]; // 698236: fmul st(1)
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 698238: fstp dword ptr [esp + 0x14]
        R.fpop(); // 69823c: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 69823e: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 0.0); R.fpop(); // 698242: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 698248: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 69824a: test ah, 1
        if (R.zf) { pc = 0x6982eb; continue; } // 69824d: je 0x6982eb
        pc = 0x698253; continue;
      case 0x698253:
        R.ecx = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 698253: mov ecx, dword ptr [ebp + 0x57]
        R.edx = (((R.m.u16(((R.ecx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 698256: movsx edx, word ptr [ecx + 0x69]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 69825a: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 69825e: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.1; // 698262: fmul qword ptr [0x967880]
        R.fcom(R.st[0], 2.0); // 698268: fcom qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69826e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 698270: test ah, 0x41
        if (!R.zf) { pc = 0x69827f; continue; } // 698273: jne 0x69827f
        pc = 0x698275; continue;
      case 0x698275:
        R.fpop(); // 698275: fstp st(0)
        R.fpush(2.0); // 698277: fld dword ptr [0x9689a8]
        pc = 0x698294; continue; // 69827d: jmp 0x698294
      case 0x69827f:
        R.fcom(R.st[0], 0.25); // 69827f: fcom qword ptr [0x9689e0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 698285: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 698287: test ah, 1
        if (R.zf) { pc = 0x698294; continue; } // 69828a: je 0x698294
        pc = 0x69828c; continue;
      case 0x69828c:
        R.fpop(); // 69828c: fstp st(0)
        R.fpush(0.25); // 69828e: fld dword ptr [0x96d22c]
        pc = 0x698294; continue;
      case 0x698294:
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x14) | 0)); // 698294: fmul dword ptr [esp + 0x14]
        R.push((R.ebp >>> 0)); // 698298: push ebp
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 698299: fstp dword ptr [esp + 0x18]
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69829d: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6982a2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6982a5: test eax, eax
        if (!R.zf) { pc = 0x6982eb; continue; } // 6982a7: jne 0x6982eb
        pc = 0x6982a9; continue;
      case 0x6982a9:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6982a9: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6982ad: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6982b1: mov ecx, dword ptr [eax]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6982b3: add ecx, edx
        R.fpush(R.f64(((R.ecx + 0x38) | 0))); // 6982b5: fld qword ptr [ecx + 0x38]
        R.fcom(R.st[0], R.f64(((R.ecx + 0x30) | 0))); R.fpop(); // 6982b8: fcomp qword ptr [ecx + 0x30]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6982bb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6982bd: test ah, 0x41
        if (!R.zf) { pc = 0x6982eb; continue; } // 6982c0: jne 0x6982eb
        pc = 0x6982c2; continue;
      case 0x6982c2:
        R.fpush(R.f64(((R.ecx + 0x38) | 0))); // 6982c2: fld qword ptr [ecx + 0x38]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x30) | 0)); // 6982c5: fdiv qword ptr [ecx + 0x30]
        R.fcom(R.st[0], 2.5); // 6982c8: fcom qword ptr [0x968e18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6982ce: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6982d0: test ah, 0x41
        if (!R.zf) { pc = 0x6982dd; continue; } // 6982d3: jne 0x6982dd
        pc = 0x6982d5; continue;
      case 0x6982d5:
        R.fpop(); // 6982d5: fstp st(0)
        R.fpush(2.5); // 6982d7: fld dword ptr [0x96b008]
        pc = 0x6982dd; continue;
      case 0x6982dd:
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x14) | 0)); // 6982dd: fmul dword ptr [esp + 0x14]
        R.m.w16(((R.ecx + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x14) | 0) >>> 0), 0xff6a, 16)); // 6982e1: add word ptr [ecx + 0x14], 0xff6a
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6982e7: fstp dword ptr [esp + 0x14]
        pc = 0x6982eb; continue;
      case 0x6982eb:
        R.edx = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 6982eb: mov edx, dword ptr [ebp + 0x57]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6982ee: mov ax, word ptr [edx + 0x69]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6982f2: test ax, ax
        if (R.zf) { pc = 0x698966; continue; } // 6982f5: je 0x698966
        pc = 0x6982fb; continue;
      case 0x6982fb:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6982fb: mov cx, word ptr [ebp + 0x80]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 698302: test cx, cx
        if (R.zf) { pc = 0x698966; continue; } // 698305: je 0x698966
        pc = 0x69830b; continue;
      case 0x69830b:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7, 16); // 69830b: cmp ax, 7
        if (R.cLE) { pc = 0x6983b3; continue; } // 69830f: jle 0x6983b3
        pc = 0x698315; continue;
      case 0x698315:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 698315: movsx eax, ax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 698318: inc eax
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 698319: movsx ecx, cx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 69831c: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 69831f: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 698322: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 698325: shl eax, 2
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 698328: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 69832c: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 698330: mov dword ptr [esp + 0x1c], ecx
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x1c) | 0) >>> 0); // 698334: fidiv dword ptr [esp + 0x1c]
        R.fcom(R.st[0], 1.25); // 698338: fcom qword ptr [0x968928]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69833e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 698340: test ah, 0x41
        if (!R.zf) { pc = 0x69834f; continue; } // 698343: jne 0x69834f
        pc = 0x698345; continue;
      case 0x698345:
        R.fpop(); // 698345: fstp st(0)
        R.fpush(1.25); // 698347: fld dword ptr [0x96b010]
        pc = 0x698364; continue; // 69834d: jmp 0x698364
      case 0x69834f:
        R.fcom(R.st[0], 0.25); // 69834f: fcom qword ptr [0x9689e0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 698355: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 698357: test ah, 1
        if (R.zf) { pc = 0x698364; continue; } // 69835a: je 0x698364
        pc = 0x69835c; continue;
      case 0x69835c:
        R.fpop(); // 69835c: fstp st(0)
        R.fpush(0.25); // 69835e: fld dword ptr [0x96d22c]
        pc = 0x698364; continue;
      case 0x698364:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 698364: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 0.0); R.fpop(); // 698368: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69836e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 698370: test ah, 1
        if (R.zf) { pc = 0x6983ab; continue; } // 698373: je 0x6983ab
        pc = 0x698375; continue;
      case 0x698375:
        R.fcom(R.st[0], 1.0); // 698375: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69837b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 69837d: test ah, 1
        if (R.zf) { pc = 0x698390; continue; } // 698380: je 0x698390
        pc = 0x698382; continue;
      case 0x698382:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 698382: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] / R.st[1]; // 698386: fdiv st(1)
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 698388: fstp dword ptr [esp + 0x14]
        R.fpop(); // 69838c: fstp st(0)
        pc = 0x6983b3; continue; // 69838e: jmp 0x6983b3
      case 0x698390:
        R.fcom(R.st[0], 1.0); // 698390: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 698396: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 698398: test ah, 0x41
        if (!R.zf) { pc = 0x6983ab; continue; } // 69839b: jne 0x6983ab
        pc = 0x69839d; continue;
      case 0x69839d:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 69839d: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] / R.st[1]; // 6983a1: fdiv st(1)
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6983a3: fstp dword ptr [esp + 0x14]
        R.fpop(); // 6983a7: fstp st(0)
        pc = 0x6983b3; continue; // 6983a9: jmp 0x6983b3
      case 0x6983ab:
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x14) | 0)); // 6983ab: fmul dword ptr [esp + 0x14]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6983af: fstp dword ptr [esp + 0x14]
        pc = 0x6983b3; continue;
      case 0x6983b3:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6983b3: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6983b7: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6983bd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6983bf: test ah, 1
        if (R.zf) { pc = 0x6983d8; continue; } // 6983c2: je 0x6983d8
        pc = 0x6983c4; continue;
      case 0x6983c4:
        R.sub(R.m.u8(((R.ebp + 0x64) | 0) >>> 0), 0x1, 8); // 6983c4: cmp byte ptr [ebp + 0x64], 1
        if (R.zf) { pc = 0x6983d8; continue; } // 6983c8: je 0x6983d8
        pc = 0x6983ca; continue;
      case 0x6983ca:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6983ca: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 6983ce: fmul qword ptr [0x969040]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6983d4: fstp dword ptr [esp + 0x14]
        pc = 0x6983d8; continue;
      case 0x6983d8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6983d8: mov al, byte ptr [esi + 0x74]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x75) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6983db: mov cl, byte ptr [esi + 0x75]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6983de: cmp al, cl
        if (R.zf) { pc = 0x69845c; continue; } // 6983e0: je 0x69845c
        pc = 0x6983e2; continue;
      case 0x6983e2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6983e2: mov cl, byte ptr [esi + 0x73]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6983e5: mov dl, byte ptr [esi + 0x72]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6983e8: cmp cl, dl
        if (!R.cf) { pc = 0x69840b; continue; } // 6983ea: jae 0x69840b
        pc = 0x6983ec; continue;
      case 0x6983ec:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6983ec: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6983f0: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6983f6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6983f8: test ah, 1
        if (R.zf) { pc = 0x698409; continue; } // 6983fb: je 0x698409
        pc = 0x6983fd; continue;
      case 0x6983fd:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6983fd: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.05; // 698401: fmul qword ptr [0x967888]
        pc = 0x698428; continue; // 698407: jmp 0x698428
      case 0x698409:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 698409: cmp cl, dl
        pc = 0x69840b; continue;
      case 0x69840b:
        if (!R.zf) { pc = 0x69842e; continue; } // 69840b: jne 0x69842e
        pc = 0x69840d; continue;
      case 0x69840d:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 69840d: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 0.0); R.fpop(); // 698411: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 698417: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 698419: test ah, 1
        if (R.zf) { pc = 0x69842c; continue; } // 69841c: je 0x69842c
        pc = 0x69841e; continue;
      case 0x69841e:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 69841e: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.1; // 698422: fmul qword ptr [0x967880]
        pc = 0x698428; continue;
      case 0x698428:
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 698428: fstp dword ptr [esp + 0x14]
        pc = 0x69842c; continue;
      case 0x69842c:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 69842c: cmp cl, dl
        pc = 0x69842e; continue;
      case 0x69842e:
        if (R.cBE) { pc = 0x698863; continue; } // 69842e: jbe 0x698863
        pc = 0x698434; continue;
      case 0x698434:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 698434: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 0.0); R.fpop(); // 698438: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69843e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 698440: test ah, 0x41
        if (!R.zf) { pc = 0x698863; continue; } // 698443: jne 0x698863
        pc = 0x698449; continue;
      case 0x698449:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 698449: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.25; // 69844d: fmul qword ptr [0x9689e0]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 698453: fstp dword ptr [esp + 0x14]
        pc = 0x698863; continue; // 698457: jmp 0x698863
      case 0x69845c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69845c: mov al, byte ptr [esi + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69845f: test al, al
        if (!R.zf) { pc = 0x698863; continue; } // 698461: jne 0x698863
        pc = 0x698467; continue;
      case 0x698467:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 698467: test edx, edx
        if (R.zf) { pc = 0x6986af; continue; } // 698469: je 0x6986af
        pc = 0x69846f; continue;
      case 0x69846f:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 69846f: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 698472: test eax, eax
        if (R.zf) { pc = 0x6986af; continue; } // 698474: je 0x6986af
        pc = 0x69847a; continue;
      case 0x69847a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69847a: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 698480: test cl, cl
        if (R.zf) { pc = 0x6986af; continue; } // 698482: je 0x6986af
        pc = 0x698488; continue;
      case 0x698488:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 698488: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69848e: test eax, eax
        if (R.zf) { pc = 0x6986af; continue; } // 698490: je 0x6986af
        pc = 0x698496; continue;
      case 0x698496:
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 698496: mov ecx, dword ptr [edx]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 698498: mov edx, dword ptr [0xadadfc]
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 69849e: or edi, 0xffffffff
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6984a1: mov eax, dword ptr [edx + ecx*4]
        R.sub(R.m.u32(((R.eax + 0x1c) | 0) >>> 0), (R.edi >>> 0), 32); // 6984a4: cmp dword ptr [eax + 0x1c], edi
        if (!R.zf) { pc = 0x6986b2; continue; } // 6984a7: jne 0x6986b2
        pc = 0x6984ad; continue;
      case 0x6984ad:
        R.eax = (((R.m.u8(((R.esp + 0x2b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6984ad: movsx eax, byte ptr [esp + 0x2b]
        R.edx = R.eax < 0 ? -1 : 0; // 6984b2: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 6984b3: and edx, 3
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6984b6: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6984b8: mov cl, byte ptr [esi + 0x72]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6984bb: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 6984bd: sar eax, 2
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6984c0: cmp ecx, eax
        if (R.cL) { pc = 0x6984e5; continue; } // 6984c2: jl 0x6984e5
        pc = 0x6984c4; continue;
      case 0x6984c4:
        R.push(0x7d0); // 6984c4: push 0x7d0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6984c9: call 0x90cfc0
        R.edx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6984ce: movsx edx, word ptr [ebp + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x1964, 32)) | 0; // 6984d5: add eax, 0x1964
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6984da: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6984dd: cmp edx, eax
        if (R.cLE) { pc = 0x6986b2; continue; } // 6984df: jle 0x6986b2
        pc = 0x6984e5; continue;
      case 0x6984e5:
        R.eax = (((R.esp + 0xa8) | 0)) | 0; // 6984e5: lea eax, [esp + 0xa8]
        R.push(0x64); // 6984ec: push 0x64
        R.push((R.eax >>> 0)); // 6984ee: push eax
        R.ecx = (0xae2c90) | 0; // 6984ef: mov ecx, 0xae2c90
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 6984f4: call 0x54c8e0
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6984f9: mov esi, dword ptr [eax]
        R.m.w32(((R.esp + 0x78) | 0) >>> 0, (R.esi >>> 0)); // 6984fb: mov dword ptr [esp + 0x78], esi
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6984ff: mov ecx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x7c) | 0) >>> 0, (R.ecx >>> 0)); // 698502: mov dword ptr [esp + 0x7c], ecx
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 698506: mov eax, dword ptr [ebp + 0xcf]
        R.ecx = (R.m.u32(((R.esp + 0x7a) | 0) >>> 0)) | 0; // 69850c: mov ecx, dword ptr [esp + 0x7a]
        R.eax = (R.add((R.eax >>> 0), 0x3e, 32)) | 0; // 698510: add eax, 0x3e
        R.m.w32(((R.esp + 0x2d8) | 0) >>> 0, 0x2); // 698513: mov dword ptr [esp + 0x2d8], 2
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 69851e: mov edi, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 698520: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x88) | 0) >>> 0, (R.edi >>> 0)); // 698523: mov dword ptr [esp + 0x88], edi
        R.m.w32(((R.esp + 0x8c) | 0) >>> 0, (R.edx >>> 0)); // 69852a: mov dword ptr [esp + 0x8c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x8a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 698531: mov dx, word ptr [esp + 0x8a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 698539: cmp dx, cx
        if (!R.cBE) { pc = 0x69854c; continue; } // 69853c: ja 0x69854c
        pc = 0x69853e; continue;
      case 0x69853e:
        if (R.cf) { pc = 0x698565; continue; } // 69853e: jb 0x698565
        pc = 0x698540; continue;
      case 0x698540:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 698540: xor edx, edx
        R.sub(((R.edi >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 698542: cmp di, si
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 698545: setg dl
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 698548: test edx, edx
        if (R.zf) { pc = 0x698565; continue; } // 69854a: je 0x698565
        pc = 0x69854c; continue;
      case 0x69854c:
        R.push((R.eax >>> 0)); // 69854c: push eax
        R.eax = (((R.esp + 0xbc) | 0)) | 0; // 69854d: lea eax, [esp + 0xbc]
        R.push((R.eax >>> 0)); // 698554: push eax
        R.ecx = (((R.esp + 0x80) | 0)) | 0; // 698555: lea ecx, [esp + 0x80]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 69855c: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x7a) | 0) >>> 0)) | 0; // 698561: mov ecx, dword ptr [esp + 0x7a]
        pc = 0x698565; continue;
      case 0x698565:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 698565: mov dx, word ptr [0xae2c92]
        R.esi = ((R.ecx >>> 0)) | 0; // 69856c: mov esi, ecx
        R.m.w16(((R.esp + 0x84) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 69856e: mov word ptr [esp + 0x84], dx
        R.eax = (((R.esp + 0x6c) | 0)) | 0; // 698576: lea eax, [esp + 0x6c]
        R.edx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 69857a: mov edx, dword ptr [esp + 0x84]
        R.ecx = (((R.esp + 0x68) | 0)) | 0; // 698581: lea ecx, [esp + 0x68]
        R.push((R.eax >>> 0)); // 698585: push eax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 698586: xor edi, edi
        R.push((R.ecx >>> 0)); // 698588: push ecx
        R.push((R.edx >>> 0)); // 698589: push edx
        R.ecx = (0xae2c90) | 0; // 69858a: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.edi >>> 0)); // 69858f: mov dword ptr [esp + 0x74], edi
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 698593: call 0x54cfb0
        R.push((R.eax >>> 0)); // 698598: push eax
        R.push((R.esi >>> 0)); // 698599: push esi
        R.ecx = (((R.esp + 0x8c) | 0)) | 0; // 69859a: lea ecx, [esp + 0x8c]
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 6985a1: call 0x54cfb0
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 6985a6: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 6985ac: push eax
        R.call(0x8cc030, { n: 6, thisEcx: true, calleeClean: true }); // 6985ad: call 0x8cc030
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 6985b2: mov eax, dword ptr [esp + 0x6c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6985b6: xor ebx, ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6985b8: test eax, eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 6985ba: mov dword ptr [esp + 0x30], edi
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 6985be: mov dword ptr [esp + 0x4c], ebx
        if (R.cLE) { pc = 0x69863e; continue; } // 6985c2: jle 0x69863e
        pc = 0x6985c4; continue;
      case 0x6985c4:
        R.eax = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 6985c4: mov eax, dword ptr [esp + 0x68]
        R.esi = (((R.eax + 0x18) | 0)) | 0; // 6985c8: lea esi, [eax + 0x18]
        pc = 0x6985cb; continue;
      case 0x6985cb:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6985cb: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.esi + -0x8) | 0) >>> 0)) | 0; // 6985ce: mov ecx, dword ptr [esi - 8]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6985d1: cmp ecx, eax
        if (!R.zf) { pc = 0x698623; continue; } // 6985d3: jne 0x698623
        pc = 0x6985d5; continue;
      case 0x6985d5:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6985d5: mov eax, dword ptr [esi]
        R.push(0x4c4b40); // 6985d7: push 0x4c4b40
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6985dc: add edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6985de: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6985e3: mov ecx, dword ptr [esi]
        R.eax = (R.add((R.eax >>> 0), 0x2625a0, 32)) | 0; // 6985e5: add eax, 0x2625a0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6985ea: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6985ed: cmp ecx, eax
        if (R.cLE) { pc = 0x6985f5; continue; } // 6985ef: jle 0x6985f5
        pc = 0x6985f1; continue;
      case 0x6985f1:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, R.incdec(R.m.u32(((R.esp + 0x30) | 0) >>> 0), 1, 32)); // 6985f1: inc dword ptr [esp + 0x30]
        pc = 0x6985f5; continue;
      case 0x6985f5:
        R.push(0x4c4b40); // 6985f5: push 0x4c4b40
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6985fa: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6985ff: mov ecx, dword ptr [esi]
        R.eax = (R.add((R.eax >>> 0), 0x7270e0, 32)) | 0; // 698601: add eax, 0x7270e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 698606: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 698609: cmp ecx, eax
        if (R.cLE) { pc = 0x69862a; continue; } // 69860b: jle 0x69862a
        pc = 0x69860d; continue;
      case 0x69860d:
        R.eax = (R.m.u32(((R.esi + -0x18) | 0) >>> 0)) | 0; // 69860d: mov eax, dword ptr [esi - 0x18]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 698610: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 698613: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 698616: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 698619: mov eax, dword ptr [0xae23bc]
        R.ebx = (((R.eax + R.edx * 2) | 0)) | 0; // 69861e: lea ebx, [eax + edx*2]
        pc = 0x69862a; continue; // 698621: jmp 0x69862a
      case 0x698623:
        R.sub(R.m.u32(((R.esi + -0x4) | 0) >>> 0), (R.eax >>> 0), 32); // 698623: cmp dword ptr [esi - 4], eax
        if (!R.zf) { pc = 0x69862a; continue; } // 698626: jne 0x69862a
        pc = 0x698628; continue;
      case 0x698628:
        R.edi = (R.sub((R.edi >>> 0), R.m.u32(((R.esi) | 0) >>> 0), 32)) | 0; // 698628: sub edi, dword ptr [esi]
        pc = 0x69862a; continue;
      case 0x69862a:
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 69862a: mov eax, dword ptr [esp + 0x4c]
        R.ecx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 69862e: mov ecx, dword ptr [esp + 0x6c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 698632: inc eax
        R.esi = (R.add((R.esi >>> 0), 0x25, 32)) | 0; // 698633: add esi, 0x25
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 698636: cmp eax, ecx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 698638: mov dword ptr [esp + 0x4c], eax
        if (R.cL) { pc = 0x6985cb; continue; } // 69863c: jl 0x6985cb
        pc = 0x69863e; continue;
      case 0x69863e:
        R.eax = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 69863e: mov eax, dword ptr [esp + 0x68]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 698642: test eax, eax
        if (R.zf) { pc = 0x69864f; continue; } // 698644: je 0x69864f
        pc = 0x698646; continue;
      case 0x698646:
        R.push((R.eax >>> 0)); // 698646: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 698647: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69864c: add esp, 4
        pc = 0x69864f; continue;
      case 0x69864f:
        R.push(0x2); // 69864f: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698651: call 0x90cfc0
        R.esi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 698656: mov esi, dword ptr [esp + 0x34]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69865a: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 69865d: inc eax
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 69865e: cmp esi, eax
        if (R.cLE) { pc = 0x69869f; continue; } // 698660: jle 0x69869f
        pc = 0x698662; continue;
      case 0x698662:
        R.push(0x989680); // 698662: push 0x989680
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698667: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0xe4e1c0, 32)) | 0; // 69866c: add eax, 0xe4e1c0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 698671: add esp, 4
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 698674: cmp edi, eax
        if (R.cLE) { pc = 0x69869f; continue; } // 698676: jle 0x69869f
        pc = 0x698678; continue;
      case 0x698678:
        R.push(0x2); // 698678: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69867a: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 69867f: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 698682: add esp, 4
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 698685: cmp esi, eax
        if (!R.cL) { pc = 0x69868b; continue; } // 698687: jge 0x69868b
        pc = 0x698689; continue;
      case 0x698689:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 698689: xor ebx, ebx
        pc = 0x69868b; continue;
      case 0x69868b:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 69868b: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.edi >>> 0)); // 698691: push edi
        R.push(0x0); // 698692: push 0
        R.push(0x0); // 698694: push 0
        R.push((R.ebx >>> 0)); // 698696: push ebx
        R.push(0x5b); // 698697: push 0x5b
        R.push((R.ebp >>> 0)); // 698699: push ebp
        R.call(0x74b060, { n: 6, thisEcx: true, calleeClean: true }); // 69869a: call 0x74b060
        pc = 0x69869f; continue;
      case 0x69869f:
        R.m.w32(((R.esp + 0x2d8) | 0) >>> 0, 0xffffffff); // 69869f: mov dword ptr [esp + 0x2d8], 0xffffffff
        pc = 0x698863; continue; // 6986aa: jmp 0x698863
      case 0x6986af:
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 6986af: or edi, 0xffffffff
        pc = 0x6986b2; continue;
      case 0x6986b2:
        R.ecx = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 6986b2: mov ecx, dword ptr [ebp + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6986b5: test ecx, ecx
        if (R.zf) { pc = 0x698780; continue; } // 6986b7: je 0x698780
        pc = 0x6986bd; continue;
      case 0x6986bd:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 6986bd: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6986c0: test eax, eax
        if (R.zf) { pc = 0x698780; continue; } // 6986c2: je 0x698780
        pc = 0x6986c8; continue;
      case 0x6986c8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6986c8: mov dl, byte ptr [eax + 0x11c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6986ce: test dl, dl
        if (R.zf) { pc = 0x698780; continue; } // 6986d0: je 0x698780
        pc = 0x6986d6; continue;
      case 0x6986d6:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 6986d6: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6986dc: test eax, eax
        if (R.zf) { pc = 0x698780; continue; } // 6986de: je 0x698780
        pc = 0x6986e4; continue;
      case 0x6986e4:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6986e4: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6986e6: mov edx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6986ec: mov eax, dword ptr [edx + ecx*4]
        R.sub(R.m.u32(((R.eax + 0x1c) | 0) >>> 0), (R.edi >>> 0), 32); // 6986ef: cmp dword ptr [eax + 0x1c], edi
        if (!R.zf) { pc = 0x698780; continue; } // 6986f2: jne 0x698780
        pc = 0x6986f8; continue;
      case 0x6986f8:
        R.push(0x3); // 6986f8: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6986fa: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x2f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6986ff: movsx ecx, byte ptr [esp + 0x2f]
        R.ebx = ((R.eax >>> 0)) | 0; // 698704: mov ebx, eax
        R.eax = (0x66666667) | 0; // 698706: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 69870b: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 69870d: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 69870f: mov ecx, edx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 698711: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698713: mov al, byte ptr [esi + 0x72]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 698716: add esp, 4
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 698719: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 69871c: add edx, ecx
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 69871e: sub edx, ebx
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 698720: inc edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 698721: cmp eax, edx
        if (!R.cL) { pc = 0x698780; continue; } // 698723: jge 0x698780
        pc = 0x698725; continue;
      case 0x698725:
        R.push(0x2); // 698725: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698727: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69872c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69872f: test eax, eax
        if (R.zf) { pc = 0x698750; continue; } // 698731: je 0x698750
        pc = 0x698733; continue;
      case 0x698733:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 698733: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 698739: push 0
        R.push((R.ebp >>> 0)); // 69873b: push ebp
        R.call(0x72b810, { n: 2, thisEcx: true, calleeClean: true }); // 69873c: call 0x72b810
        R.push((R.edi >>> 0)); // 698741: push edi
        R.esi = ((R.eax >>> 0)) | 0; // 698742: mov esi, eax
        R.push(0x0); // 698744: push 0
        R.push(0x0); // 698746: push 0
        R.push((R.esi >>> 0)); // 698748: push esi
        R.push(0x5d); // 698749: push 0x5d
        pc = 0x698857; continue; // 69874b: jmp 0x698857
      case 0x698750:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 698750: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.ebp >>> 0)); // 698756: push ebp
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 698757: xor esi, esi
        R.call(0x72b940, { n: 1, thisEcx: false, calleeClean: true }); // 698759: call 0x72b940
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 69875e: cmp eax, edi
        if (R.cLE) { pc = 0x698773; continue; } // 698760: jle 0x698773
        pc = 0x698762; continue;
      case 0x698762:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 698762: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 698765: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 698768: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 69876b: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 698770: lea esi, [eax + edx*2]
        pc = 0x698773; continue;
      case 0x698773:
        R.push((R.edi >>> 0)); // 698773: push edi
        R.push(0x0); // 698774: push 0
        R.push(0x0); // 698776: push 0
        R.push((R.esi >>> 0)); // 698778: push esi
        R.push(0x5d); // 698779: push 0x5d
        pc = 0x698857; continue; // 69877b: jmp 0x698857
      case 0x698780:
        R.ecx = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 698780: mov ecx, dword ptr [ebp + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 698783: test ecx, ecx
        if (R.zf) { pc = 0x698863; continue; } // 698785: je 0x698863
        pc = 0x69878b; continue;
      case 0x69878b:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 69878b: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69878e: test eax, eax
        if (R.zf) { pc = 0x698863; continue; } // 698790: je 0x698863
        pc = 0x698796; continue;
      case 0x698796:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698796: mov dl, byte ptr [eax + 0x11c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 69879c: test dl, dl
        if (R.zf) { pc = 0x698863; continue; } // 69879e: je 0x698863
        pc = 0x6987a4; continue;
      case 0x6987a4:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 6987a4: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6987aa: test eax, eax
        if (R.zf) { pc = 0x698863; continue; } // 6987ac: je 0x698863
        pc = 0x6987b2; continue;
      case 0x6987b2:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6987b2: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6987b4: mov edx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6987ba: mov eax, dword ptr [edx + ecx*4]
        R.sub(R.m.u32(((R.eax + 0x1c) | 0) >>> 0), (R.edi >>> 0), 32); // 6987bd: cmp dword ptr [eax + 0x1c], edi
        if (!R.zf) { pc = 0x698863; continue; } // 6987c0: jne 0x698863
        pc = 0x6987c6; continue;
      case 0x6987c6:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6987c6: mov ecx, dword ptr [esp + 0x2c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6987ca: mov bl, byte ptr [ecx + 0x72]
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6987cd: cmp bl, 1
        if (R.cBE) { pc = 0x698863; continue; } // 6987d0: jbe 0x698863
        pc = 0x6987d6; continue;
      case 0x6987d6:
        R.esi = (((R.m.u8(((R.esp + 0x2b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6987d6: movsx esi, byte ptr [esp + 0x2b]
        R.eax = (0x66666667) | 0; // 6987db: mov eax, 0x66666667
        R.ebx = (R.logic((R.ebx >>> 0) & 0xff, 32)) | 0; // 6987e0: and ebx, 0xff
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6987e6: imul esi
        R.ecx = ((R.edx >>> 0)) | 0; // 6987e8: mov ecx, edx
        R.eax = (0x66666667) | 0; // 6987ea: mov eax, 0x66666667
        R.ecx = (R.sar((R.ecx >>> 0), 0x2, 32)) | 0; // 6987ef: sar ecx, 2
        R.edx = ((R.ecx >>> 0)) | 0; // 6987f2: mov edx, ecx
        R.edx = (R.shr((R.edx >>> 0), 0x1f, 32)) | 0; // 6987f4: shr edx, 0x1f
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6987f7: add ecx, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6987f9: imul esi
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6987fb: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6987fd: mov eax, edx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6987ff: add edx, ecx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 698801: shr eax, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 698804: add eax, edx
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 698806: cmp ebx, eax
        if (!R.cL) { pc = 0x698863; continue; } // 698808: jge 0x698863
        pc = 0x69880a; continue;
      case 0x69880a:
        R.push(0x2); // 69880a: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69880c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 698811: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 698814: test eax, eax
        if (R.zf) { pc = 0x69882a; continue; } // 698816: je 0x69882a
        pc = 0x698818; continue;
      case 0x698818:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 698818: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 69881e: push 0
        R.push((R.ebp >>> 0)); // 698820: push ebp
        R.call(0x72b810, { n: 2, thisEcx: true, calleeClean: true }); // 698821: call 0x72b810
        R.esi = ((R.eax >>> 0)) | 0; // 698826: mov esi, eax
        pc = 0x69884e; continue; // 698828: jmp 0x69884e
      case 0x69882a:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 69882a: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.ebp >>> 0)); // 698830: push ebp
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 698831: xor esi, esi
        R.call(0x72b940, { n: 1, thisEcx: false, calleeClean: true }); // 698833: call 0x72b940
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 698838: cmp eax, -1
        if (R.cLE) { pc = 0x69884e; continue; } // 69883b: jle 0x69884e
        pc = 0x69883d; continue;
      case 0x69883d:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 69883d: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 698840: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 698843: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 698846: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 69884b: lea esi, [eax + edx*2]
        pc = 0x69884e; continue;
      case 0x69884e:
        R.push(0xffffffff); // 69884e: push -1
        R.push(0x0); // 698850: push 0
        R.push(0x0); // 698852: push 0
        R.push((R.esi >>> 0)); // 698854: push esi
        R.push(0x42); // 698855: push 0x42
        pc = 0x698857; continue;
      case 0x698857:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 698857: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.ebp >>> 0)); // 69885d: push ebp
        R.call(0x74b060, { n: 6, thisEcx: true, calleeClean: true }); // 69885e: call 0x74b060
        pc = 0x698863; continue;
      case 0x698863:
        R.eax = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 698863: mov eax, dword ptr [ebp + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 698869: test eax, eax
        if (R.zf) { pc = 0x69890b; continue; } // 69886b: je 0x69890b
        pc = 0x698871; continue;
      case 0x698871:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 698871: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 698874: test ecx, ecx
        if (R.zf) { pc = 0x69890b; continue; } // 698876: je 0x69890b
        pc = 0x69887c; continue;
      case 0x69887c:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 69887c: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 0.0); R.fpop(); // 698880: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 698886: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 698888: test ah, 1
        if (R.zf) { pc = 0x698966; continue; } // 69888b: je 0x698966
        pc = 0x698891; continue;
      case 0x698891:
        R.sub(R.m.u8(((R.ecx + 0x1d) | 0) >>> 0), 0x1, 8); // 698891: cmp byte ptr [ecx + 0x1d], 1
        if (!R.cL) { pc = 0x69889b; continue; } // 698895: jge 0x69889b
        pc = 0x698897; continue;
      case 0x698897:
        R.m.w8(((R.ecx + 0x1d) | 0) >>> 0, 0xa); // 698897: mov byte ptr [ecx + 0x1d], 0xa
        pc = 0x69889b; continue;
      case 0x69889b:
        R.ecx = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 69889b: mov ecx, dword ptr [ebp + 0xbf]
        R.edx = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 6988a1: mov edx, dword ptr [ecx + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6988a4: mov al, byte ptr [edx + 0x1d]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6988a7: cmp al, 1
        if (!R.zf) { pc = 0x6988b3; continue; } // 6988a9: jne 0x6988b3
        pc = 0x6988ab; continue;
      case 0x6988ab:
        R.fpush(4.0); // 6988ab: fld dword ptr [0x96d228]
        pc = 0x698903; continue; // 6988b1: jmp 0x698903
      case 0x6988b3:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 6988b3: cmp al, 0x14
        if (!R.zf) { pc = 0x6988bf; continue; } // 6988b5: jne 0x6988bf
        pc = 0x6988b7; continue;
      case 0x6988b7:
        R.fpush(0.25); // 6988b7: fld dword ptr [0x96d22c]
        pc = 0x698903; continue; // 6988bd: jmp 0x698903
      case 0x6988bf:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6988bf: movsx eax, al
        R.ecx = (0x15) | 0; // 6988c2: mov ecx, 0x15
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6988c7: sub ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6988c9: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6988cd: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.1; // 6988d1: fmul qword ptr [0x967880]
        R.fcom(R.st[0], 2.0); // 6988d7: fcom qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6988dd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6988df: test ah, 0x41
        if (!R.zf) { pc = 0x6988ee; continue; } // 6988e2: jne 0x6988ee
        pc = 0x6988e4; continue;
      case 0x6988e4:
        R.fpop(); // 6988e4: fstp st(0)
        R.fpush(2.0); // 6988e6: fld dword ptr [0x9689a8]
        pc = 0x698903; continue; // 6988ec: jmp 0x698903
      case 0x6988ee:
        R.fcom(R.st[0], 0.5); // 6988ee: fcom qword ptr [0x968968]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6988f4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6988f6: test ah, 1
        if (R.zf) { pc = 0x698903; continue; } // 6988f9: je 0x698903
        pc = 0x6988fb; continue;
      case 0x6988fb:
        R.fpop(); // 6988fb: fstp st(0)
        R.fpush(0.5); // 6988fd: fld dword ptr [0x968f18]
        pc = 0x698903; continue;
      case 0x698903:
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x14) | 0)); // 698903: fmul dword ptr [esp + 0x14]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 698907: fstp dword ptr [esp + 0x14]
        pc = 0x69890b; continue;
      case 0x69890b:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 69890b: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], 0.0); R.fpop(); // 69890f: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 698915: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 698917: test ah, 1
        if (R.zf) { pc = 0x698966; continue; } // 69891a: je 0x698966
        pc = 0x69891c; continue;
      case 0x69891c:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 69891c: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 698922: test eax, eax
        if (R.zf) { pc = 0x698966; continue; } // 698924: je 0x698966
        pc = 0x698926; continue;
      case 0x698926:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 698926: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69892a: mov ecx, dword ptr [edx]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 69892c: mov edx, dword ptr [esp + 0x10]
        R.logic(R.m.u8(((R.edx + R.ecx + 0x2) | 0) >>> 0) & 0x1, 8); // 698930: test byte ptr [edx + ecx + 2], 1
        if (R.zf) { pc = 0x698966; continue; } // 698935: je 0x698966
        pc = 0x698937; continue;
      case 0x698937:
        R.ecx = (R.m.u32(((R.eax + 0x42) | 0) >>> 0)) | 0; // 698937: mov ecx, dword ptr [eax + 0x42]
        R.edx = (R.m.u32(((R.eax + 0x3e) | 0) >>> 0)) | 0; // 69893a: mov edx, dword ptr [eax + 0x3e]
        R.push((R.ecx >>> 0)); // 69893d: push ecx
        R.push((R.edx >>> 0)); // 69893e: push edx
        R.ecx = (0xae2c90) | 0; // 69893f: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 698944: call 0x54cdb0
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 698949: fld dword ptr [esp + 0x14]
        R.sub((R.eax >>> 0), 0xb4, 32); // 69894d: cmp eax, 0xb4
        if (!R.cL) { pc = 0x69895c; continue; } // 698952: jge 0x69895c
        pc = 0x698954; continue;
      case 0x698954:
        R.st[0] = R.st[0] * 0.2; // 698954: fmul qword ptr [0x968918]
        pc = 0x698962; continue; // 69895a: jmp 0x698962
      case 0x69895c:
        R.st[0] = R.st[0] * 0.75; // 69895c: fmul qword ptr [0x969040]
        pc = 0x698962; continue;
      case 0x698962:
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 698962: fstp dword ptr [esp + 0x14]
        pc = 0x698966; continue;
      case 0x698966:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 698966: mov eax, dword ptr [esp + 0x18]
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 69896a: mov ebx, dword ptr [esp + 0x10]
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 69896e: fld dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 698972: mov ecx, dword ptr [eax]
        R.edi = (((R.ebx + R.ecx + 0x6) | 0)) | 0; // 698974: lea edi, [ebx + ecx + 6]
        R.ftol(); // 698978: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 69897d: mov ecx, dword ptr [esp + 0x18]
        R.esi = ((R.esi & 0xffff0000) | (((((R.eax >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 698981: mov si, ax
        R.m.w16(((R.edi) | 0) >>> 0, R.add(R.m.u16(((R.edi) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16)); // 698984: add word ptr [edi], si
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 698987: mov edx, dword ptr [ecx]
        R.m.w16(((R.ebx + R.edx + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.ebx + R.edx + 0x8) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16)); // 698989: add word ptr [ebx + edx + 8], si
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 69898e: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.25; // 698992: fmul qword ptr [0x968928]
        R.eax = (((R.ebx + R.edx + 0x8) | 0)) | 0; // 698998: lea eax, [ebx + edx + 8]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 69899c: mov eax, dword ptr [ecx]
        R.edi = (((R.ebx + R.eax + 0x16) | 0)) | 0; // 69899e: lea edi, [ebx + eax + 0x16]
        R.ftol(); // 6989a2: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6989a7: mov ecx, dword ptr [esp + 0x18]
        R.m.w16(((R.edi) | 0) >>> 0, R.add(R.m.u16(((R.edi) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6989ab: add word ptr [edi], ax
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6989ae: mov edx, dword ptr [ecx]
        R.m.w16(((R.ebx + R.edx + 0x12) | 0) >>> 0, R.add(R.m.u16(((R.ebx + R.edx + 0x12) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16)); // 6989b0: add word ptr [ebx + edx + 0x12], si
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6989b5: mov ecx, dword ptr [0xadadfc]
        R.eax = (((R.ebx + R.edx + 0x12) | 0)) | 0; // 6989bb: lea eax, [ebx + edx + 0x12]
        R.ebx = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 6989bf: mov ebx, dword ptr [ebp + 0x57]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 6989c2: mov eax, dword ptr [ebx]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 6989c4: mov eax, dword ptr [ecx + eax*4]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 6989c7: mov dword ptr [esp + 0x4c], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6989cb: mov al, byte ptr [eax + 0x3e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6989ce: test al, al
        R.m.w8(((R.esp + 0x2b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6989d0: mov byte ptr [esp + 0x2b], al
        if (R.cLE) { pc = 0x6989ed; continue; } // 6989d4: jle 0x6989ed
        pc = 0x6989d6; continue;
      case 0x6989d6:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6989d6: movsx edx, al
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6989d9: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6989dd: fild dword ptr [esp + 0x1c]
        R.st[0] = 22.0 / R.st[0]; // 6989e1: fdivr qword ptr [0x96af40]
        R.m.wf64(((R.esp + 0x5c) | 0) >>> 0, R.st[0]); R.fpop(); // 6989e7: fstp qword ptr [esp + 0x5c]
        pc = 0x6989fd; continue; // 6989eb: jmp 0x6989fd
      case 0x6989ed:
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, 0x0); // 6989ed: mov dword ptr [esp + 0x5c], 0
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, 0x3ff00000); // 6989f5: mov dword ptr [esp + 0x60], 0x3ff00000
        pc = 0x6989fd; continue;
      case 0x6989fd:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6989fd: mov ax, word ptr [ebx + 0x69]
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 698a01: cmp ax, 0xa
        if (R.cL) { pc = 0x698a51; continue; } // 698a05: jl 0x698a51
        pc = 0x698a07; continue;
      case 0x698a07:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 698a07: movsx eax, ax
        R.ecx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 698a0a: movsx ecx, word ptr [ebp + 0x80]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 698a11: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 698a14: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 698a17: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 698a1a: shl eax, 2
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 698a1d: cmp ecx, eax
        if (R.cLE) { pc = 0x698a51; continue; } // 698a1f: jle 0x698a51
        pc = 0x698a21; continue;
      case 0x698a21:
        R.edx = ((R.ecx >>> 0)) | 0; // 698a21: mov edx, ecx
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 698a23: sub edx, eax
        R.ecx = (R.add((R.ecx >>> 0), 0xffffec78, 32)) | 0; // 698a25: add ecx, 0xffffec78
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 698a2b: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 698a2f: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 698a33: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 698a37: fild dword ptr [esp + 0x1c]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 698a3b: faddp st(1)
        R.st[0] = R.st[0] * 0.0002; // 698a3d: fmul qword ptr [0x96a600]
        R.st[0] = R.st[0] + 1.0; // 698a43: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x5c) | 0)); // 698a49: fmul qword ptr [esp + 0x5c]
        R.m.wf64(((R.esp + 0x5c) | 0) >>> 0, R.st[0]); R.fpop(); // 698a4d: fstp qword ptr [esp + 0x5c]
        pc = 0x698a51; continue;
      case 0x698a51:
        R.fpush(R.f64(((R.esp + 0x5c) | 0))); // 698a51: fld qword ptr [esp + 0x5c]
        R.fpush(1.5); // 698a55: fld qword ptr [0x968940]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 698a5b: call 0x945ff0
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 698a60: mov ecx, dword ptr [esp + 0x2c]
        R.m.wf64(((R.esp + 0x5c) | 0) >>> 0, R.st[0]); R.fpop(); // 698a64: fstp qword ptr [esp + 0x5c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698a68: mov al, byte ptr [ecx + 0x74]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x75) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698a6b: mov dl, byte ptr [ecx + 0x75]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 698a6e: cmp al, dl
        if (R.zf) { pc = 0x69a1a7; continue; } // 698a70: je 0x69a1a7
        pc = 0x698a76; continue;
      case 0x698a76:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 698a76: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 698a7a: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 698a7c: mov eax, dword ptr [esp + 0x10]
        R.edi = (((R.eax + R.ecx) | 0)) | 0; // 698a80: lea edi, [eax + ecx]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698a83: mov al, byte ptr [eax + ecx + 2]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 698a87: test al, 1
        if (!R.zf) { pc = 0x69a1a7; continue; } // 698a89: jne 0x69a1a7
        pc = 0x698a8f; continue;
      case 0x698a8f:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 698a8f: mov ecx, dword ptr [esp + 0x2c]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 698a93: xor esi, esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698a95: mov cl, byte ptr [ecx + 0x72]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 698a98: cmp dl, cl
        if (!R.cf) { pc = 0x698acb; continue; } // 698a9a: jae 0x698acb
        pc = 0x698a9c; continue;
      case 0x698a9c:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 698a9c: test al, 4
        if (!R.zf) { pc = 0x698aaf; continue; } // 698a9e: jne 0x698aaf
        pc = 0x698aa0; continue;
      case 0x698aa0:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x4, 8)) & 0xff) << 0)) | 0; // 698aa0: or al, 4
        R.esi = (0x2ee) | 0; // 698aa2: mov esi, 0x2ee
        R.m.w8(((R.edi + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 698aa7: mov byte ptr [edi + 2], al
        pc = 0x699e82; continue; // 698aaa: jmp 0x699e82
      case 0x698aaf:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 698aaf: mov ax, word ptr [edi + 6]
        R.sub(((R.eax >>> 0) & 0xffff), 0xfa0, 16); // 698ab3: cmp ax, 0xfa0
        if (!R.cL) { pc = 0x699e82; continue; } // 698ab7: jge 0x699e82
        pc = 0x698abd; continue;
      case 0x698abd:
        R.eax = (R.add((R.eax >>> 0), 0x2ee, 32)) | 0; // 698abd: add eax, 0x2ee
        R.m.w16(((R.edi + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 698ac2: mov word ptr [edi + 6], ax
        pc = 0x699e82; continue; // 698ac6: jmp 0x699e82
      case 0x698acb:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 698acb: mov edx, dword ptr [esp + 0x2c]
        R.sub(R.m.u8(((R.edx + 0x74) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 698acf: cmp byte ptr [edx + 0x74], cl
        if (R.cBE) { pc = 0x698b03; continue; } // 698ad2: jbe 0x698b03
        pc = 0x698ad4; continue;
      case 0x698ad4:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 698ad4: test al, 8
        if (!R.zf) { pc = 0x698ae7; continue; } // 698ad6: jne 0x698ae7
        pc = 0x698ad8; continue;
      case 0x698ad8:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x8, 8)) & 0xff) << 0)) | 0; // 698ad8: or al, 8
        R.esi = (0xfffffd12) | 0; // 698ada: mov esi, 0xfffffd12
        R.m.w8(((R.edi + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 698adf: mov byte ptr [edi + 2], al
        pc = 0x699e82; continue; // 698ae2: jmp 0x699e82
      case 0x698ae7:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 698ae7: mov ax, word ptr [edi + 6]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1964, 16); // 698aeb: cmp ax, 0x1964
        if (R.cLE) { pc = 0x699e82; continue; } // 698aef: jle 0x699e82
        pc = 0x698af5; continue;
      case 0x698af5:
        R.eax = (R.add((R.eax >>> 0), 0xfffffd12, 32)) | 0; // 698af5: add eax, 0xfffffd12
        R.m.w16(((R.edi + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 698afa: mov word ptr [edi + 6], ax
        pc = 0x699e82; continue; // 698afe: jmp 0x699e82
      case 0x698b03:
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 698b03: mov edi, dword ptr [esp + 0x2c]
        R.sub(R.m.u8(((R.edi + 0x4) | 0) >>> 0), 0x4, 8); // 698b07: cmp byte ptr [edi + 4], 4
        if (R.cBE) { pc = 0x699e69; continue; } // 698b0b: jbe 0x699e69
        pc = 0x698b11; continue;
      case 0x698b11:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 698b11: test ebx, ebx
        if (R.zf) { pc = 0x698c78; continue; } // 698b13: je 0x698c78
        pc = 0x698b19; continue;
      case 0x698b19:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 698b19: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 698b1c: test eax, eax
        if (R.zf) { pc = 0x698c78; continue; } // 698b1e: je 0x698c78
        pc = 0x698b24; continue;
      case 0x698b24:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698b24: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 698b2a: test cl, cl
        if (R.zf) { pc = 0x698c78; continue; } // 698b2c: je 0x698c78
        pc = 0x698b32; continue;
      case 0x698b32:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 698b32: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 698b38: test eax, eax
        if (R.zf) { pc = 0x698c78; continue; } // 698b3a: je 0x698c78
        pc = 0x698b40; continue;
      case 0x698b40:
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 698b40: mov eax, dword ptr [esp + 0x4c]
        R.sub(R.m.u32(((R.eax + 0x1c) | 0) >>> 0), 0xffffffff, 32); // 698b44: cmp dword ptr [eax + 0x1c], -1
        if (R.zf) { pc = 0x698c78; continue; } // 698b48: je 0x698c78
        pc = 0x698b4e; continue;
      case 0x698b4e:
        R.push(0xa); // 698b4e: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698b50: call 0x90cfc0
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 698b55: xor ecx, ecx
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 698b57: add eax, 0xa
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698b5a: mov cl, byte ptr [edi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 698b5d: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 698b60: cmp ecx, eax
        if (R.cL) { pc = 0x698c78; continue; } // 698b62: jl 0x698c78
        pc = 0x698b68; continue;
      case 0x698b68:
        R.push(0x5); // 698b68: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698b6a: call 0x90cfc0
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 698b6f: xor edx, edx
        R.eax = (R.add((R.eax >>> 0), 0x19, 32)) | 0; // 698b71: add eax, 0x19
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698b74: mov dl, byte ptr [edi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 698b77: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 698b7a: cmp edx, eax
        if (!R.cL) { pc = 0x698c78; continue; } // 698b7c: jge 0x698c78
        pc = 0x698b82; continue;
      case 0x698b82:
        R.sub(R.m.u8(((R.edi + 0x73) | 0) >>> 0), 0x4, 8); // 698b82: cmp byte ptr [edi + 0x73], 4
        if (!R.cf) { pc = 0x698c78; continue; } // 698b86: jae 0x698c78
        pc = 0x698b8c; continue;
      case 0x698b8c:
        R.push(0x3); // 698b8c: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698b8e: call 0x90cfc0
        R.ecx = (0x6) | 0; // 698b93: mov ecx, 6
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 698b98: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698b9a: mov dl, byte ptr [edi + 0x72]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 698b9d: sub ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 698b9f: add esp, 4
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 698ba2: cmp edx, ecx
        if (!R.cL) { pc = 0x698c78; continue; } // 698ba4: jge 0x698c78
        pc = 0x698baa; continue;
      case 0x698baa:
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 698baa: mov eax, dword ptr [ebp + 0x57]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 698bad: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 698bb3: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 698bb5: mov eax, dword ptr [edx + ecx*4]
        R.ecx = (((R.m.u8(((R.eax + 0xbf) | 0) >>> 0)) << 24 >> 24)) | 0; // 698bb8: movsx ecx, byte ptr [eax + 0xbf]
        R.edx = (((R.m.u8(((R.eax + 0xbe) | 0) >>> 0)) << 24 >> 24)) | 0; // 698bbf: movsx edx, byte ptr [eax + 0xbe]
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 698bc6: mov eax, dword ptr [esp + 0x34]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 698bca: add ecx, edx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 698bcc: and eax, 0xff
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 698bd1: cmp eax, ecx
        if (!R.cLE) { pc = 0x698c78; continue; } // 698bd3: jg 0x698c78
        pc = 0x698bd9; continue;
      case 0x698bd9:
        R.sub(R.m.u8(((R.esp + 0x44) | 0) >>> 0), 0x1, 8); // 698bd9: cmp byte ptr [esp + 0x44], 1
        if (R.zf) { pc = 0x698c78; continue; } // 698bde: je 0x698c78
        pc = 0x698be4; continue;
      case 0x698be4:
        R.push(0x5); // 698be4: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698be6: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0x19) | 0) >>> 0)) | 0; // 698beb: mov ecx, dword ptr [edi + 0x19]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 698bee: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 698bf1: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 698bf4: cmp ecx, eax
        if (!R.cLE) { pc = 0x698c0c; continue; } // 698bf6: jg 0x698c0c
        pc = 0x698bf8; continue;
      case 0x698bf8:
        R.push(0x5); // 698bf8: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698bfa: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0x41) | 0) >>> 0)) | 0; // 698bff: mov ecx, dword ptr [edi + 0x41]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 698c02: add eax, 4
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 698c05: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 698c08: cmp ecx, eax
        if (R.cLE) { pc = 0x698c78; continue; } // 698c0a: jle 0x698c78
        pc = 0x698c0c; continue;
      case 0x698c0c:
        R.push(0x3); // 698c0c: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698c0e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 698c13: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 698c16: test eax, eax
        if (!R.zf) { pc = 0x698c78; continue; } // 698c18: jne 0x698c78
        pc = 0x698c1a; continue;
      case 0x698c1a:
        R.push(0x2); // 698c1a: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698c1c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 698c21: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 698c24: test eax, eax
        if (R.zf) { pc = 0x698c3a; continue; } // 698c26: je 0x698c3a
        pc = 0x698c28; continue;
      case 0x698c28:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 698c28: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 698c2e: push 0
        R.push((R.ebp >>> 0)); // 698c30: push ebp
        R.call(0x72b810, { n: 2, thisEcx: true, calleeClean: true }); // 698c31: call 0x72b810
        R.esi = ((R.eax >>> 0)) | 0; // 698c36: mov esi, eax
        pc = 0x698c5e; continue; // 698c38: jmp 0x698c5e
      case 0x698c3a:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 698c3a: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.ebp >>> 0)); // 698c40: push ebp
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 698c41: xor esi, esi
        R.call(0x72b940, { n: 1, thisEcx: false, calleeClean: true }); // 698c43: call 0x72b940
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 698c48: cmp eax, -1
        if (R.cLE) { pc = 0x698c5e; continue; } // 698c4b: jle 0x698c5e
        pc = 0x698c4d; continue;
      case 0x698c4d:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 698c4d: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 698c50: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 698c53: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 698c56: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 698c5b: lea esi, [eax + edx*2]
        pc = 0x698c5e; continue;
      case 0x698c5e:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 698c5e: mov ecx, dword ptr [0xb6b7c8]
        R.push(0xffffffff); // 698c64: push -1
        R.push(0x0); // 698c66: push 0
        R.push(0x0); // 698c68: push 0
        R.push((R.esi >>> 0)); // 698c6a: push esi
        R.push(0x5f); // 698c6b: push 0x5f
        R.push((R.ebp >>> 0)); // 698c6d: push ebp
        R.call(0x74b060, { n: 6, thisEcx: true, calleeClean: true }); // 698c6e: call 0x74b060
        pc = 0x699950; continue; // 698c73: jmp 0x699950
      case 0x698c78:
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 698c78: mov eax, dword ptr [ebp + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 698c7b: test eax, eax
        if (R.zf) { pc = 0x698f81; continue; } // 698c7d: je 0x698f81
        pc = 0x698c83; continue;
      case 0x698c83:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 698c83: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 698c86: test eax, eax
        if (R.zf) { pc = 0x698ddb; continue; } // 698c88: je 0x698ddb
        pc = 0x698c8e; continue;
      case 0x698c8e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698c8e: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 698c94: test cl, cl
        if (R.zf) { pc = 0x698ddb; continue; } // 698c96: je 0x698ddb
        pc = 0x698c9c; continue;
      case 0x698c9c:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 698c9c: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 698ca2: test eax, eax
        if (R.zf) { pc = 0x698ddb; continue; } // 698ca4: je 0x698ddb
        pc = 0x698caa; continue;
      case 0x698caa:
        R.push(0xa); // 698caa: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698cac: call 0x90cfc0
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 698cb1: xor ecx, ecx
        R.eax = (R.add((R.eax >>> 0), 0x14, 32)) | 0; // 698cb3: add eax, 0x14
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698cb6: mov cl, byte ptr [edi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 698cb9: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 698cbc: cmp ecx, eax
        if (R.cLE) { pc = 0x698dd7; continue; } // 698cbe: jle 0x698dd7
        pc = 0x698cc4; continue;
      case 0x698cc4:
        R.sub(R.m.u32(((R.edi + 0x19) | 0) >>> 0), 0x1, 32); // 698cc4: cmp dword ptr [edi + 0x19], 1
        if (!R.cLE) { pc = 0x698ce2; continue; } // 698cc8: jg 0x698ce2
        pc = 0x698cca; continue;
      case 0x698cca:
        R.push(0x3); // 698cca: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698ccc: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0x41) | 0) >>> 0)) | 0; // 698cd1: mov ecx, dword ptr [edi + 0x41]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 698cd4: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 698cd7: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 698cda: cmp ecx, eax
        if (R.cLE) { pc = 0x698dd7; continue; } // 698cdc: jle 0x698dd7
        pc = 0x698ce2; continue;
      case 0x698ce2:
        R.edx = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 698ce2: mov edx, dword ptr [ebp + 0x57]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 698ce5: mov ecx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 698ceb: mov eax, dword ptr [edx]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 698ced: mov ecx, dword ptr [ecx + eax*4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 698cf0: mov edx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.edx + 0x9c) | 0) >>> 0)); // 698cf2: call dword ptr [edx + 0x9c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 698cf8: test eax, eax
        if (R.zf) { pc = 0x698dd7; continue; } // 698cfa: je 0x698dd7
        pc = 0x698d00; continue;
      case 0x698d00:
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 698d00: mov eax, dword ptr [ebp + 0x57]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 698d03: mov edx, dword ptr [0xadadfc]
        R.esi = (((R.m.u8(((R.esp + 0x2b) | 0) >>> 0)) << 24 >> 24)) | 0; // 698d09: movsx esi, byte ptr [esp + 0x2b]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 698d0e: mov ecx, dword ptr [eax]
        R.edi = ((R.esi >>> 0)) | 0; // 698d10: mov edi, esi
        R.push(0x3); // 698d12: push 3
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 698d14: mov eax, dword ptr [edx + ecx*4]
        R.ebx = (((R.m.u8(((R.eax + 0xc1) | 0) >>> 0)) << 24 >> 24)) | 0; // 698d17: movsx ebx, byte ptr [eax + 0xc1]
        R.edi = (R.sub((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 698d1e: sub edi, ebx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698d20: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 698d25: mov edx, dword ptr [esp + 0x30]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 698d29: xor ecx, ecx
        R.push(0x3); // 698d2b: push 3
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698d2d: mov cl, byte ptr [edx + 0x73]
        R.ebp = ((R.ecx >>> 0)) | 0; // 698d30: mov ebp, ecx
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 698d32: sub ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698d34: call 0x90cfc0
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 698d39: add ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 698d3b: add esp, 8
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 698d3e: cmp ebp, edi
        if (R.cLE) { pc = 0x698dd3; continue; } // 698d40: jle 0x698dd3
        pc = 0x698d46; continue;
      case 0x698d46:
        R.eax = ((R.esi >>> 0)) | 0; // 698d46: mov eax, esi
        R.edx = R.eax < 0 ? -1 : 0; // 698d48: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 698d49: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 698d4b: sar eax, 1
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 698d4d: sub esi, eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 698d4f: mov eax, dword ptr [esp + 0x34]
        R.esi = (R.sub((R.esi >>> 0), (R.ebx >>> 0), 32)) | 0; // 698d53: sub esi, ebx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 698d55: and eax, 0xff
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 698d5a: cmp eax, esi
        if (!R.cL) { pc = 0x698dd3; continue; } // 698d5c: jge 0x698dd3
        pc = 0x698d5e; continue;
      case 0x698d5e:
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 698d5e: mov ecx, dword ptr [esp + 0x44]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 698d62: and ecx, 0xff
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 698d68: cmp ecx, edi
        if (R.cL) { pc = 0x698dd3; continue; } // 698d6a: jl 0x698dd3
        pc = 0x698d6c; continue;
      case 0x698d6c:
        R.push(0x2); // 698d6c: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698d6e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 698d73: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 698d76: test eax, eax
        if (R.zf) { pc = 0x698d90; continue; } // 698d78: je 0x698d90
        pc = 0x698d7a; continue;
      case 0x698d7a:
        R.ebp = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 698d7a: mov ebp, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 698d7e: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 698d84: push 0
        R.push((R.ebp >>> 0)); // 698d86: push ebp
        R.call(0x72b810, { n: 2, thisEcx: true, calleeClean: true }); // 698d87: call 0x72b810
        R.esi = ((R.eax >>> 0)) | 0; // 698d8c: mov esi, eax
        pc = 0x698db9; continue; // 698d8e: jmp 0x698db9
      case 0x698d90:
        R.ebp = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 698d90: mov ebp, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 698d94: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.ebp >>> 0)); // 698d9a: push ebp
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 698d9b: xor esi, esi
        R.call(0x72b940, { n: 1, thisEcx: false, calleeClean: true }); // 698d9d: call 0x72b940
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 698da2: cmp eax, -1
        if (R.cLE) { pc = 0x698db9; continue; } // 698da5: jle 0x698db9
        pc = 0x698da7; continue;
      case 0x698da7:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 698da7: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 698dad: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 698db0: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 698db3: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 698db6: lea esi, [ecx + eax*2]
        pc = 0x698db9; continue;
      case 0x698db9:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 698db9: mov ecx, dword ptr [0xb6b7c8]
        R.push(0xffffffff); // 698dbf: push -1
        R.push(0x0); // 698dc1: push 0
        R.push(0x0); // 698dc3: push 0
        R.push((R.esi >>> 0)); // 698dc5: push esi
        R.push(0x60); // 698dc6: push 0x60
        R.push((R.ebp >>> 0)); // 698dc8: push ebp
        R.call(0x74b060, { n: 6, thisEcx: true, calleeClean: true }); // 698dc9: call 0x74b060
        pc = 0x699950; continue; // 698dce: jmp 0x699950
      case 0x698dd3:
        R.ebp = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 698dd3: mov ebp, dword ptr [esp + 0x38]
        pc = 0x698dd7; continue;
      case 0x698dd7:
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 698dd7: mov edi, dword ptr [esp + 0x2c]
        pc = 0x698ddb; continue;
      case 0x698ddb:
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 698ddb: mov eax, dword ptr [ebp + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 698dde: test eax, eax
        if (R.zf) { pc = 0x698f81; continue; } // 698de0: je 0x698f81
        pc = 0x698de6; continue;
      case 0x698de6:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 698de6: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 698de9: test eax, eax
        if (R.zf) { pc = 0x698f81; continue; } // 698deb: je 0x698f81
        pc = 0x698df1; continue;
      case 0x698df1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698df1: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 698df7: test cl, cl
        if (R.zf) { pc = 0x698f81; continue; } // 698df9: je 0x698f81
        pc = 0x698dff; continue;
      case 0x698dff:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 698dff: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 698e05: test eax, eax
        if (R.zf) { pc = 0x698f81; continue; } // 698e07: je 0x698f81
        pc = 0x698e0d; continue;
      case 0x698e0d:
        R.push(0xc8); // 698e0d: push 0xc8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698e12: call 0x90cfc0
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 698e17: xor edx, edx
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 698e19: add eax, 0xa
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698e1c: mov dl, byte ptr [edi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 698e1f: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 698e22: cmp edx, eax
        if (R.cLE) { pc = 0x698f81; continue; } // 698e24: jle 0x698f81
        pc = 0x698e2a; continue;
      case 0x698e2a:
        R.ecx = (R.m.u32(((R.edi + 0x41) | 0) >>> 0)) | 0; // 698e2a: mov ecx, dword ptr [edi + 0x41]
        R.eax = (0x3) | 0; // 698e2d: mov eax, 3
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 698e32: cmp ecx, eax
        if (!R.cL) { pc = 0x698f81; continue; } // 698e34: jge 0x698f81
        pc = 0x698e3a; continue;
      case 0x698e3a:
        R.sub(R.m.u32(((R.edi + 0x55) | 0) >>> 0), (R.eax >>> 0), 32); // 698e3a: cmp dword ptr [edi + 0x55], eax
        if (!R.cL) { pc = 0x698f81; continue; } // 698e3d: jge 0x698f81
        pc = 0x698e43; continue;
      case 0x698e43:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 698e43: xor eax, eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 698e45: xor ecx, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698e47: mov al, byte ptr [edi + 0x6a]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x69) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698e4a: mov cl, byte ptr [edi + 0x69]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 698e4d: add eax, ecx
        R.push(0x6); // 698e4f: push 6
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 698e51: mov dword ptr [esp + 0x20], eax
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 698e55: fild dword ptr [esp + 0x20]
        R.m.wf64(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 698e59: fstp qword ptr [esp + 0x50]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698e5d: call 0x90cfc0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 698e62: mov dword ptr [esp + 0x20], eax
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 698e66: xor edx, edx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 698e68: fild dword ptr [esp + 0x20]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698e6c: mov dl, byte ptr [edi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 698e6f: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 698e72: mov dword ptr [esp + 0x1c], edx
        R.st[0] = R.st[0] * 0.1; // 698e76: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + 1.6; // 698e7c: fadd qword ptr [0x969018]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 698e82: fild dword ptr [esp + 0x1c]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 698e86: fmulp st(1)
        R.fcom(R.st[0], R.f64(((R.esp + 0x4c) | 0))); R.fpop(); // 698e88: fcomp qword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 698e8c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 698e8e: test ah, 0x41
        if (!R.zf) { pc = 0x698f81; continue; } // 698e91: jne 0x698f81
        pc = 0x698e97; continue;
      case 0x698e97:
        R.esi = (((R.m.u8(((R.esp + 0x2b) | 0) >>> 0)) << 24 >> 24)) | 0; // 698e97: movsx esi, byte ptr [esp + 0x2b]
        R.push(0x4); // 698e9c: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698e9e: call 0x90cfc0
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 698ea3: xor ecx, ecx
        R.push(0x4); // 698ea5: push 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698ea7: mov cl, byte ptr [edi + 0x73]
        R.ebx = ((R.ecx >>> 0)) | 0; // 698eaa: mov ebx, ecx
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 698eac: sub ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698eae: call 0x90cfc0
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 698eb3: add ebx, eax
        R.eax = ((R.esi >>> 0)) | 0; // 698eb5: mov eax, esi
        R.edx = R.eax < 0 ? -1 : 0; // 698eb7: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 698eb8: sub eax, edx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 698eba: add esp, 8
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 698ebd: sar eax, 1
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 698ebf: cmp ebx, eax
        if (!R.zf) { pc = 0x698f81; continue; } // 698ec1: jne 0x698f81
        pc = 0x698ec7; continue;
      case 0x698ec7:
        R.eax = (0x66666667) | 0; // 698ec7: mov eax, 0x66666667
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 698ecc: mov ecx, dword ptr [esp + 0x34]
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 698ed0: imul esi
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 698ed2: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 698ed4: mov eax, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 698ed6: and ecx, 0xff
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 698edc: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 698edf: add edx, eax
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 698ee1: cmp ecx, edx
        if (R.cLE) { pc = 0x698f81; continue; } // 698ee3: jle 0x698f81
        pc = 0x698ee9; continue;
      case 0x698ee9:
        R.push(0x2); // 698ee9: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698eeb: call 0x90cfc0
        R.ebx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 698ef0: mov ebx, dword ptr [esp + 0x48]
        R.push(0x2); // 698ef4: push 2
        R.ebx = (R.logic((R.ebx >>> 0) & 0xff, 32)) | 0; // 698ef6: and ebx, 0xff
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 698efc: sub ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698efe: call 0x90cfc0
        R.edx = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 698f03: mov edx, dword ptr [ebp + 0x57]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 698f06: mov ecx, dword ptr [0xadadfc]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 698f0c: add ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 698f0e: add esp, 8
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 698f11: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 698f13: mov edx, dword ptr [ecx + eax*4]
        R.eax = (((R.m.u8(((R.edx + 0xc1) | 0) >>> 0)) << 24 >> 24)) | 0; // 698f16: movsx eax, byte ptr [edx + 0xc1]
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 698f1d: sub esi, eax
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 698f1f: cmp ebx, esi
        if (!R.cL) { pc = 0x698f81; continue; } // 698f21: jge 0x698f81
        pc = 0x698f23; continue;
      case 0x698f23:
        R.push(0x2); // 698f23: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698f25: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 698f2a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 698f2d: test eax, eax
        if (R.zf) { pc = 0x698f43; continue; } // 698f2f: je 0x698f43
        pc = 0x698f31; continue;
      case 0x698f31:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 698f31: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 698f37: push 0
        R.push((R.ebp >>> 0)); // 698f39: push ebp
        R.call(0x72b810, { n: 2, thisEcx: true, calleeClean: true }); // 698f3a: call 0x72b810
        R.esi = ((R.eax >>> 0)) | 0; // 698f3f: mov esi, eax
        pc = 0x698f67; continue; // 698f41: jmp 0x698f67
      case 0x698f43:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 698f43: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.ebp >>> 0)); // 698f49: push ebp
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 698f4a: xor esi, esi
        R.call(0x72b940, { n: 1, thisEcx: false, calleeClean: true }); // 698f4c: call 0x72b940
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 698f51: cmp eax, -1
        if (R.cLE) { pc = 0x698f67; continue; } // 698f54: jle 0x698f67
        pc = 0x698f56; continue;
      case 0x698f56:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 698f56: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 698f59: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 698f5c: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 698f5f: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 698f64: lea esi, [eax + edx*2]
        pc = 0x698f67; continue;
      case 0x698f67:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 698f67: mov ecx, dword ptr [0xb6b7c8]
        R.push(0xffffffff); // 698f6d: push -1
        R.push(0x0); // 698f6f: push 0
        R.push(0x0); // 698f71: push 0
        R.push((R.esi >>> 0)); // 698f73: push esi
        R.push(0x43); // 698f74: push 0x43
        R.push((R.ebp >>> 0)); // 698f76: push ebp
        R.call(0x74b060, { n: 6, thisEcx: true, calleeClean: true }); // 698f77: call 0x74b060
        pc = 0x699950; continue; // 698f7c: jmp 0x699950
      case 0x698f81:
        R.ecx = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 698f81: mov ecx, dword ptr [ebp + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 698f84: test ecx, ecx
        if (R.zf) { pc = 0x6990be; continue; } // 698f86: je 0x6990be
        pc = 0x698f8c; continue;
      case 0x698f8c:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 698f8c: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 698f8f: test eax, eax
        if (R.zf) { pc = 0x6990be; continue; } // 698f91: je 0x6990be
        pc = 0x698f97; continue;
      case 0x698f97:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698f97: mov dl, byte ptr [eax + 0x11c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 698f9d: test dl, dl
        if (R.zf) { pc = 0x6990be; continue; } // 698f9f: je 0x6990be
        pc = 0x698fa5; continue;
      case 0x698fa5:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 698fa5: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 698fab: test eax, eax
        if (R.zf) { pc = 0x6990be; continue; } // 698fad: je 0x6990be
        pc = 0x698fb3; continue;
      case 0x698fb3:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 698fb3: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 698fb5: mov edx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 698fbb: mov eax, dword ptr [edx + ecx*4]
        R.sub(R.m.u32(((R.eax + 0x1c) | 0) >>> 0), 0xffffffff, 32); // 698fbe: cmp dword ptr [eax + 0x1c], -1
        if (!R.zf) { pc = 0x6990be; continue; } // 698fc2: jne 0x6990be
        pc = 0x698fc8; continue;
      case 0x698fc8:
        R.push(0xa); // 698fc8: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698fca: call 0x90cfc0
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 698fcf: xor ecx, ecx
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 698fd1: add eax, 0xa
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698fd4: mov cl, byte ptr [edi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 698fd7: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 698fda: cmp ecx, eax
        if (R.cL) { pc = 0x6990be; continue; } // 698fdc: jl 0x6990be
        pc = 0x698fe2; continue;
      case 0x698fe2:
        R.push(0x5); // 698fe2: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 698fe4: call 0x90cfc0
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 698fe9: xor edx, edx
        R.eax = (R.add((R.eax >>> 0), 0x19, 32)) | 0; // 698feb: add eax, 0x19
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698fee: mov dl, byte ptr [edi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 698ff1: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 698ff4: cmp edx, eax
        if (!R.cL) { pc = 0x6990be; continue; } // 698ff6: jge 0x6990be
        pc = 0x698ffc; continue;
      case 0x698ffc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 698ffc: mov al, byte ptr [edi + 0x73]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 698fff: cmp al, 4
        if (!R.cf) { pc = 0x6990be; continue; } // 699001: jae 0x6990be
        pc = 0x699007; continue;
      case 0x699007:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 699007: cmp al, 1
        if (R.cBE) { pc = 0x6990be; continue; } // 699009: jbe 0x6990be
        pc = 0x69900f; continue;
      case 0x69900f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69900f: mov al, byte ptr [edi + 0x72]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 699012: cmp al, 3
        if (R.cBE) { pc = 0x6990be; continue; } // 699014: jbe 0x6990be
        pc = 0x69901a; continue;
      case 0x69901a:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 69901a: cmp al, 6
        if (!R.cf) { pc = 0x6990be; continue; } // 69901c: jae 0x6990be
        pc = 0x699022; continue;
      case 0x699022:
        R.sub(R.m.u8(((R.esp + 0x34) | 0) >>> 0), 0x1, 8); // 699022: cmp byte ptr [esp + 0x34], 1
        if (!R.zf) { pc = 0x6990be; continue; } // 699027: jne 0x6990be
        pc = 0x69902d; continue;
      case 0x69902d:
        R.sub(R.m.u8(((R.esp + 0x44) | 0) >>> 0), 0x1, 8); // 69902d: cmp byte ptr [esp + 0x44], 1
        if (R.zf) { pc = 0x6990be; continue; } // 699032: je 0x6990be
        pc = 0x699038; continue;
      case 0x699038:
        R.push(0x5); // 699038: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69903a: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0x19) | 0) >>> 0)) | 0; // 69903f: mov ecx, dword ptr [edi + 0x19]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 699042: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699045: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 699048: cmp ecx, eax
        if (!R.cLE) { pc = 0x699060; continue; } // 69904a: jg 0x699060
        pc = 0x69904c; continue;
      case 0x69904c:
        R.push(0x5); // 69904c: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69904e: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0x41) | 0) >>> 0)) | 0; // 699053: mov ecx, dword ptr [edi + 0x41]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 699056: add eax, 4
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699059: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 69905c: cmp ecx, eax
        if (R.cLE) { pc = 0x6990be; continue; } // 69905e: jle 0x6990be
        pc = 0x699060; continue;
      case 0x699060:
        R.push(0x2); // 699060: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 699062: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699067: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69906a: test eax, eax
        if (R.zf) { pc = 0x699080; continue; } // 69906c: je 0x699080
        pc = 0x69906e; continue;
      case 0x69906e:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 69906e: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 699074: push 0
        R.push((R.ebp >>> 0)); // 699076: push ebp
        R.call(0x72b810, { n: 2, thisEcx: true, calleeClean: true }); // 699077: call 0x72b810
        R.esi = ((R.eax >>> 0)) | 0; // 69907c: mov esi, eax
        pc = 0x6990a4; continue; // 69907e: jmp 0x6990a4
      case 0x699080:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 699080: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.ebp >>> 0)); // 699086: push ebp
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 699087: xor esi, esi
        R.call(0x72b940, { n: 1, thisEcx: false, calleeClean: true }); // 699089: call 0x72b940
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 69908e: cmp eax, -1
        if (R.cLE) { pc = 0x6990a4; continue; } // 699091: jle 0x6990a4
        pc = 0x699093; continue;
      case 0x699093:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 699093: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 699096: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 699099: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 69909c: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 6990a1: lea esi, [eax + edx*2]
        pc = 0x6990a4; continue;
      case 0x6990a4:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6990a4: mov ecx, dword ptr [0xb6b7c8]
        R.push(0xffffffff); // 6990aa: push -1
        R.push(0x0); // 6990ac: push 0
        R.push(0x0); // 6990ae: push 0
        R.push((R.esi >>> 0)); // 6990b0: push esi
        R.push(0x63); // 6990b1: push 0x63
        R.push((R.ebp >>> 0)); // 6990b3: push ebp
        R.call(0x74b060, { n: 6, thisEcx: true, calleeClean: true }); // 6990b4: call 0x74b060
        pc = 0x699950; continue; // 6990b9: jmp 0x699950
      case 0x6990be:
        R.ecx = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 6990be: mov ecx, dword ptr [ebp + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6990c1: test ecx, ecx
        if (R.zf) { pc = 0x6991f2; continue; } // 6990c3: je 0x6991f2
        pc = 0x6990c9; continue;
      case 0x6990c9:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 6990c9: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6990cc: test eax, eax
        if (R.zf) { pc = 0x6991f2; continue; } // 6990ce: je 0x6991f2
        pc = 0x6990d4; continue;
      case 0x6990d4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6990d4: mov dl, byte ptr [eax + 0x11c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6990da: test dl, dl
        if (R.zf) { pc = 0x6991f2; continue; } // 6990dc: je 0x6991f2
        pc = 0x6990e2; continue;
      case 0x6990e2:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 6990e2: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6990e8: test eax, eax
        if (R.zf) { pc = 0x6991f2; continue; } // 6990ea: je 0x6991f2
        pc = 0x6990f0; continue;
      case 0x6990f0:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6990f0: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6990f2: mov edx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6990f8: mov eax, dword ptr [edx + ecx*4]
        R.sub(R.m.u32(((R.eax + 0x1c) | 0) >>> 0), 0xffffffff, 32); // 6990fb: cmp dword ptr [eax + 0x1c], -1
        if (!R.zf) { pc = 0x6991f2; continue; } // 6990ff: jne 0x6991f2
        pc = 0x699105; continue;
      case 0x699105:
        R.push(0xa); // 699105: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 699107: call 0x90cfc0
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 69910c: xor ecx, ecx
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 69910e: add eax, 0xa
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699111: mov cl, byte ptr [edi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699114: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 699117: cmp ecx, eax
        if (R.cL) { pc = 0x6991f2; continue; } // 699119: jl 0x6991f2
        pc = 0x69911f; continue;
      case 0x69911f:
        R.push(0x5); // 69911f: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 699121: call 0x90cfc0
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 699126: xor edx, edx
        R.eax = (R.add((R.eax >>> 0), 0x19, 32)) | 0; // 699128: add eax, 0x19
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69912b: mov dl, byte ptr [edi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69912e: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 699131: cmp edx, eax
        if (!R.cL) { pc = 0x6991f2; continue; } // 699133: jge 0x6991f2
        pc = 0x699139; continue;
      case 0x699139:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699139: mov al, byte ptr [edi + 0x73]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 69913c: cmp al, 4
        if (!R.cf) { pc = 0x6991f2; continue; } // 69913e: jae 0x6991f2
        pc = 0x699144; continue;
      case 0x699144:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 699144: cmp al, 1
        if (R.cBE) { pc = 0x6991f2; continue; } // 699146: jbe 0x6991f2
        pc = 0x69914c; continue;
      case 0x69914c:
        R.sub(R.m.u8(((R.edi + 0x72) | 0) >>> 0), 0x5, 8); // 69914c: cmp byte ptr [edi + 0x72], 5
        if (R.cBE) { pc = 0x6991f2; continue; } // 699150: jbe 0x6991f2
        pc = 0x699156; continue;
      case 0x699156:
        R.sub(R.m.u8(((R.esp + 0x34) | 0) >>> 0), 0x1, 8); // 699156: cmp byte ptr [esp + 0x34], 1
        if (!R.zf) { pc = 0x6991f2; continue; } // 69915b: jne 0x6991f2
        pc = 0x699161; continue;
      case 0x699161:
        R.sub(R.m.u8(((R.esp + 0x44) | 0) >>> 0), 0x1, 8); // 699161: cmp byte ptr [esp + 0x44], 1
        if (R.zf) { pc = 0x6991f2; continue; } // 699166: je 0x6991f2
        pc = 0x69916c; continue;
      case 0x69916c:
        R.push(0x5); // 69916c: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69916e: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0x19) | 0) >>> 0)) | 0; // 699173: mov ecx, dword ptr [edi + 0x19]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 699176: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699179: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 69917c: cmp ecx, eax
        if (!R.cLE) { pc = 0x699194; continue; } // 69917e: jg 0x699194
        pc = 0x699180; continue;
      case 0x699180:
        R.push(0x5); // 699180: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 699182: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0x41) | 0) >>> 0)) | 0; // 699187: mov ecx, dword ptr [edi + 0x41]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 69918a: add eax, 4
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69918d: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 699190: cmp ecx, eax
        if (R.cLE) { pc = 0x6991f2; continue; } // 699192: jle 0x6991f2
        pc = 0x699194; continue;
      case 0x699194:
        R.push(0x2); // 699194: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 699196: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69919b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69919e: test eax, eax
        if (R.zf) { pc = 0x6991b4; continue; } // 6991a0: je 0x6991b4
        pc = 0x6991a2; continue;
      case 0x6991a2:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6991a2: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 6991a8: push 0
        R.push((R.ebp >>> 0)); // 6991aa: push ebp
        R.call(0x72b810, { n: 2, thisEcx: true, calleeClean: true }); // 6991ab: call 0x72b810
        R.esi = ((R.eax >>> 0)) | 0; // 6991b0: mov esi, eax
        pc = 0x6991d8; continue; // 6991b2: jmp 0x6991d8
      case 0x6991b4:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6991b4: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.ebp >>> 0)); // 6991ba: push ebp
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6991bb: xor esi, esi
        R.call(0x72b940, { n: 1, thisEcx: false, calleeClean: true }); // 6991bd: call 0x72b940
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6991c2: cmp eax, -1
        if (R.cLE) { pc = 0x6991d8; continue; } // 6991c5: jle 0x6991d8
        pc = 0x6991c7; continue;
      case 0x6991c7:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6991c7: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 6991ca: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6991cd: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6991d0: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 6991d5: lea esi, [eax + edx*2]
        pc = 0x6991d8; continue;
      case 0x6991d8:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6991d8: mov ecx, dword ptr [0xb6b7c8]
        R.push(0xffffffff); // 6991de: push -1
        R.push(0x0); // 6991e0: push 0
        R.push(0x0); // 6991e2: push 0
        R.push((R.esi >>> 0)); // 6991e4: push esi
        R.push(0x61); // 6991e5: push 0x61
        R.push((R.ebp >>> 0)); // 6991e7: push ebp
        R.call(0x74b060, { n: 6, thisEcx: true, calleeClean: true }); // 6991e8: call 0x74b060
        pc = 0x699950; continue; // 6991ed: jmp 0x699950
      case 0x6991f2:
        R.ecx = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 6991f2: mov ecx, dword ptr [ebp + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6991f5: test ecx, ecx
        if (R.zf) { pc = 0x699313; continue; } // 6991f7: je 0x699313
        pc = 0x6991fd; continue;
      case 0x6991fd:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 6991fd: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699200: test eax, eax
        if (R.zf) { pc = 0x699313; continue; } // 699202: je 0x699313
        pc = 0x699208; continue;
      case 0x699208:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699208: mov dl, byte ptr [eax + 0x11c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 69920e: test dl, dl
        if (R.zf) { pc = 0x699313; continue; } // 699210: je 0x699313
        pc = 0x699216; continue;
      case 0x699216:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 699216: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69921c: test eax, eax
        if (R.zf) { pc = 0x699313; continue; } // 69921e: je 0x699313
        pc = 0x699224; continue;
      case 0x699224:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 699224: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 699226: mov edx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 69922c: mov eax, dword ptr [edx + ecx*4]
        R.sub(R.m.u32(((R.eax + 0x1c) | 0) >>> 0), 0xffffffff, 32); // 69922f: cmp dword ptr [eax + 0x1c], -1
        if (!R.zf) { pc = 0x699313; continue; } // 699233: jne 0x699313
        pc = 0x699239; continue;
      case 0x699239:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699239: mov bl, byte ptr [edi + 4]
        R.push(0xa); // 69923c: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69923e: call 0x90cfc0
        R.ecx = ((R.ebx >>> 0)) | 0; // 699243: mov ecx, ebx
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 699245: add eax, 0xa
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 699248: and ecx, 0xff
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69924e: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 699251: cmp ecx, eax
        if (R.cL) { pc = 0x699313; continue; } // 699253: jl 0x699313
        pc = 0x699259; continue;
      case 0x699259:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1e, 8); // 699259: cmp bl, 0x1e
        if (!R.cf) { pc = 0x699313; continue; } // 69925c: jae 0x699313
        pc = 0x699262; continue;
      case 0x699262:
        R.sub(R.m.u8(((R.edi + 0x73) | 0) >>> 0), 0x1, 8); // 699262: cmp byte ptr [edi + 0x73], 1
        if (!R.zf) { pc = 0x699313; continue; } // 699266: jne 0x699313
        pc = 0x69926c; continue;
      case 0x69926c:
        R.sub(R.m.u8(((R.edi + 0x72) | 0) >>> 0), 0x1, 8); // 69926c: cmp byte ptr [edi + 0x72], 1
        if (!R.zf) { pc = 0x699313; continue; } // 699270: jne 0x699313
        pc = 0x699276; continue;
      case 0x699276:
        R.sub(R.m.u8(((R.esp + 0x34) | 0) >>> 0), 0x1, 8); // 699276: cmp byte ptr [esp + 0x34], 1
        if (!R.zf) { pc = 0x699313; continue; } // 69927b: jne 0x699313
        pc = 0x699281; continue;
      case 0x699281:
        R.sub(R.m.u8(((R.esp + 0x44) | 0) >>> 0), 0x1, 8); // 699281: cmp byte ptr [esp + 0x44], 1
        if (R.zf) { pc = 0x699313; continue; } // 699286: je 0x699313
        pc = 0x69928c; continue;
      case 0x69928c:
        R.push(0x3); // 69928c: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69928e: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0x19) | 0) >>> 0)) | 0; // 699293: mov ecx, dword ptr [edi + 0x19]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 699296: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699299: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 69929c: cmp ecx, eax
        if (!R.cLE) { pc = 0x6992b4; continue; } // 69929e: jg 0x6992b4
        pc = 0x6992a0; continue;
      case 0x6992a0:
        R.push(0x4); // 6992a0: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6992a2: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0x41) | 0) >>> 0)) | 0; // 6992a7: mov ecx, dword ptr [edi + 0x41]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 6992aa: add eax, 4
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6992ad: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6992b0: cmp ecx, eax
        if (R.cLE) { pc = 0x699313; continue; } // 6992b2: jle 0x699313
        pc = 0x6992b4; continue;
      case 0x6992b4:
        R.push(0x2); // 6992b4: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6992b6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6992bb: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6992be: test eax, eax
        if (R.zf) { pc = 0x6992d4; continue; } // 6992c0: je 0x6992d4
        pc = 0x6992c2; continue;
      case 0x6992c2:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6992c2: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 6992c8: push 0
        R.push((R.ebp >>> 0)); // 6992ca: push ebp
        R.call(0x72b810, { n: 2, thisEcx: true, calleeClean: true }); // 6992cb: call 0x72b810
        R.esi = ((R.eax >>> 0)) | 0; // 6992d0: mov esi, eax
        pc = 0x6992f9; continue; // 6992d2: jmp 0x6992f9
      case 0x6992d4:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6992d4: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.ebp >>> 0)); // 6992da: push ebp
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6992db: xor esi, esi
        R.call(0x72b940, { n: 1, thisEcx: false, calleeClean: true }); // 6992dd: call 0x72b940
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6992e2: cmp eax, -1
        if (R.cLE) { pc = 0x6992f9; continue; } // 6992e5: jle 0x6992f9
        pc = 0x6992e7; continue;
      case 0x6992e7:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6992e7: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6992ed: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6992f0: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6992f3: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 6992f6: lea esi, [ecx + eax*2]
        pc = 0x6992f9; continue;
      case 0x6992f9:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6992f9: mov ecx, dword ptr [0xb6b7c8]
        R.push(0xffffffff); // 6992ff: push -1
        R.push(0x0); // 699301: push 0
        R.push(0x0); // 699303: push 0
        R.push((R.esi >>> 0)); // 699305: push esi
        R.push(0x62); // 699306: push 0x62
        R.push((R.ebp >>> 0)); // 699308: push ebp
        R.call(0x74b060, { n: 6, thisEcx: true, calleeClean: true }); // 699309: call 0x74b060
        pc = 0x699950; continue; // 69930e: jmp 0x699950
      case 0x699313:
        R.ecx = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 699313: mov ecx, dword ptr [ebp + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 699316: test ecx, ecx
        if (R.zf) { pc = 0x699459; continue; } // 699318: je 0x699459
        pc = 0x69931e; continue;
      case 0x69931e:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 69931e: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699321: test eax, eax
        if (R.zf) { pc = 0x699459; continue; } // 699323: je 0x699459
        pc = 0x699329; continue;
      case 0x699329:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699329: mov dl, byte ptr [eax + 0x11c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 69932f: test dl, dl
        if (R.zf) { pc = 0x699459; continue; } // 699331: je 0x699459
        pc = 0x699337; continue;
      case 0x699337:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 699337: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69933d: test eax, eax
        if (R.zf) { pc = 0x699459; continue; } // 69933f: je 0x699459
        pc = 0x699345; continue;
      case 0x699345:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 699345: mov edx, dword ptr [ecx]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 699347: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 69934c: mov ecx, dword ptr [eax + edx*4]
        R.sub(R.m.u32(((R.ecx + 0x1c) | 0) >>> 0), 0xffffffff, 32); // 69934f: cmp dword ptr [ecx + 0x1c], -1
        if (R.zf) { pc = 0x699459; continue; } // 699353: je 0x699459
        pc = 0x699359; continue;
      case 0x699359:
        R.push(0xa); // 699359: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69935b: call 0x90cfc0
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 699360: xor edx, edx
        R.eax = (R.add((R.eax >>> 0), 0x19, 32)) | 0; // 699362: add eax, 0x19
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699365: mov dl, byte ptr [edi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699368: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 69936b: cmp edx, eax
        if (R.cL) { pc = 0x699459; continue; } // 69936d: jl 0x699459
        pc = 0x699373; continue;
      case 0x699373:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699373: mov al, byte ptr [edi + 0x73]
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 699376: cmp al, 9
        if (!R.cf) { pc = 0x699459; continue; } // 699378: jae 0x699459
        pc = 0x69937e; continue;
      case 0x69937e:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 69937e: cmp al, 1
        if (R.cBE) { pc = 0x699459; continue; } // 699380: jbe 0x699459
        pc = 0x699386; continue;
      case 0x699386:
        R.sub(R.m.u8(((R.edi + 0x72) | 0) >>> 0), 0x7, 8); // 699386: cmp byte ptr [edi + 0x72], 7
        if (!R.cf) { pc = 0x699459; continue; } // 69938a: jae 0x699459
        pc = 0x699390; continue;
      case 0x699390:
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 699390: mov eax, dword ptr [ebp + 0x57]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 699393: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 699399: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 69939b: mov eax, dword ptr [edx + ecx*4]
        R.ecx = (((R.m.u8(((R.eax + 0xbf) | 0) >>> 0)) << 24 >> 24)) | 0; // 69939e: movsx ecx, byte ptr [eax + 0xbf]
        R.edx = (((R.m.u8(((R.eax + 0xbe) | 0) >>> 0)) << 24 >> 24)) | 0; // 6993a5: movsx edx, byte ptr [eax + 0xbe]
        R.eax = (((R.ecx + R.edx) | 0)) | 0; // 6993ac: lea eax, [ecx + edx]
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6993af: mov ecx, dword ptr [esp + 0x34]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 6993b3: and ecx, 0xff
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6993b9: cmp ecx, eax
        if (!R.cLE) { pc = 0x699459; continue; } // 6993bb: jg 0x699459
        pc = 0x6993c1; continue;
      case 0x6993c1:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6993c1: mov edx, dword ptr [esp + 0x44]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 6993c5: and edx, 0xff
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6993cb: cmp edx, eax
        if (R.cLE) { pc = 0x699459; continue; } // 6993cd: jle 0x699459
        pc = 0x6993d3; continue;
      case 0x6993d3:
        R.push(0x3); // 6993d3: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6993d5: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0x2d) | 0) >>> 0)) | 0; // 6993da: mov ecx, dword ptr [edi + 0x2d]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6993dd: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6993e0: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6993e3: cmp ecx, eax
        if (!R.cLE) { pc = 0x6993fb; continue; } // 6993e5: jg 0x6993fb
        pc = 0x6993e7; continue;
      case 0x6993e7:
        R.push(0x4); // 6993e7: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6993e9: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0x55) | 0) >>> 0)) | 0; // 6993ee: mov ecx, dword ptr [edi + 0x55]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 6993f1: add eax, 4
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6993f4: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6993f7: cmp ecx, eax
        if (R.cLE) { pc = 0x699459; continue; } // 6993f9: jle 0x699459
        pc = 0x6993fb; continue;
      case 0x6993fb:
        R.push(0x2); // 6993fb: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6993fd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699402: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699405: test eax, eax
        if (R.zf) { pc = 0x69941b; continue; } // 699407: je 0x69941b
        pc = 0x699409; continue;
      case 0x699409:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 699409: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 69940f: push 0
        R.push((R.ebp >>> 0)); // 699411: push ebp
        R.call(0x72b810, { n: 2, thisEcx: true, calleeClean: true }); // 699412: call 0x72b810
        R.esi = ((R.eax >>> 0)) | 0; // 699417: mov esi, eax
        pc = 0x69943f; continue; // 699419: jmp 0x69943f
      case 0x69941b:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 69941b: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.ebp >>> 0)); // 699421: push ebp
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 699422: xor esi, esi
        R.call(0x72b940, { n: 1, thisEcx: false, calleeClean: true }); // 699424: call 0x72b940
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 699429: cmp eax, -1
        if (R.cLE) { pc = 0x69943f; continue; } // 69942c: jle 0x69943f
        pc = 0x69942e; continue;
      case 0x69942e:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 69942e: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 699431: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 699434: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 699437: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 69943c: lea esi, [eax + edx*2]
        pc = 0x69943f; continue;
      case 0x69943f:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 69943f: mov ecx, dword ptr [0xb6b7c8]
        R.push(0xffffffff); // 699445: push -1
        R.push(0x0); // 699447: push 0
        R.push(0x0); // 699449: push 0
        R.push((R.esi >>> 0)); // 69944b: push esi
        R.push(0x40); // 69944c: push 0x40
        R.push((R.ebp >>> 0)); // 69944e: push ebp
        R.call(0x74b060, { n: 6, thisEcx: true, calleeClean: true }); // 69944f: call 0x74b060
        pc = 0x699950; continue; // 699454: jmp 0x699950
      case 0x699459:
        R.ecx = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 699459: mov ecx, dword ptr [ebp + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 69945c: test ecx, ecx
        if (R.zf) { pc = 0x69957e; continue; } // 69945e: je 0x69957e
        pc = 0x699464; continue;
      case 0x699464:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 699464: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699467: test eax, eax
        if (R.zf) { pc = 0x69957e; continue; } // 699469: je 0x69957e
        pc = 0x69946f; continue;
      case 0x69946f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69946f: mov dl, byte ptr [eax + 0x11c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 699475: test dl, dl
        if (R.zf) { pc = 0x69957e; continue; } // 699477: je 0x69957e
        pc = 0x69947d; continue;
      case 0x69947d:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 69947d: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699483: test eax, eax
        if (R.zf) { pc = 0x69957e; continue; } // 699485: je 0x69957e
        pc = 0x69948b; continue;
      case 0x69948b:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 69948b: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 69948d: mov edx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 699493: mov eax, dword ptr [edx + ecx*4]
        R.sub(R.m.u32(((R.eax + 0x1c) | 0) >>> 0), 0xffffffff, 32); // 699496: cmp dword ptr [eax + 0x1c], -1
        if (!R.zf) { pc = 0x69957e; continue; } // 69949a: jne 0x69957e
        pc = 0x6994a0; continue;
      case 0x6994a0:
        R.push(0xa); // 6994a0: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6994a2: call 0x90cfc0
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6994a7: xor ecx, ecx
        R.eax = (R.add((R.eax >>> 0), 0x19, 32)) | 0; // 6994a9: add eax, 0x19
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6994ac: mov cl, byte ptr [edi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6994af: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6994b2: cmp ecx, eax
        if (R.cL) { pc = 0x69957e; continue; } // 6994b4: jl 0x69957e
        pc = 0x6994ba; continue;
      case 0x6994ba:
        R.sub(R.m.u8(((R.edi + 0x73) | 0) >>> 0), 0x6, 8); // 6994ba: cmp byte ptr [edi + 0x73], 6
        if (!R.cf) { pc = 0x69957e; continue; } // 6994be: jae 0x69957e
        pc = 0x6994c4; continue;
      case 0x6994c4:
        R.sub(R.m.u8(((R.edi + 0x72) | 0) >>> 0), 0x5, 8); // 6994c4: cmp byte ptr [edi + 0x72], 5
        if (!R.cf) { pc = 0x69957e; continue; } // 6994c8: jae 0x69957e
        pc = 0x6994ce; continue;
      case 0x6994ce:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x80) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6994ce: mov al, byte ptr [esp + 0x80]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6994d5: cmp al, 2
        if (R.zf) { pc = 0x6994e1; continue; } // 6994d7: je 0x6994e1
        pc = 0x6994d9; continue;
      case 0x6994d9:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6994d9: cmp al, 3
        if (!R.zf) { pc = 0x69957e; continue; } // 6994db: jne 0x69957e
        pc = 0x6994e1; continue;
      case 0x6994e1:
        R.sub(R.m.u8(((R.esp + 0x34) | 0) >>> 0), 0x1, 8); // 6994e1: cmp byte ptr [esp + 0x34], 1
        if (!R.zf) { pc = 0x69957e; continue; } // 6994e6: jne 0x69957e
        pc = 0x6994ec; continue;
      case 0x6994ec:
        R.sub(R.m.u8(((R.esp + 0x44) | 0) >>> 0), 0x1, 8); // 6994ec: cmp byte ptr [esp + 0x44], 1
        if (R.zf) { pc = 0x69957e; continue; } // 6994f1: je 0x69957e
        pc = 0x6994f7; continue;
      case 0x6994f7:
        R.push(0x3); // 6994f7: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6994f9: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0x2d) | 0) >>> 0)) | 0; // 6994fe: mov ecx, dword ptr [edi + 0x2d]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 699501: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699504: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 699507: cmp ecx, eax
        if (!R.cLE) { pc = 0x69951f; continue; } // 699509: jg 0x69951f
        pc = 0x69950b; continue;
      case 0x69950b:
        R.push(0x4); // 69950b: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69950d: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0x55) | 0) >>> 0)) | 0; // 699512: mov ecx, dword ptr [edi + 0x55]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 699515: add eax, 4
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699518: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 69951b: cmp ecx, eax
        if (R.cLE) { pc = 0x69957e; continue; } // 69951d: jle 0x69957e
        pc = 0x69951f; continue;
      case 0x69951f:
        R.push(0x2); // 69951f: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 699521: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699526: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699529: test eax, eax
        if (R.zf) { pc = 0x69953f; continue; } // 69952b: je 0x69953f
        pc = 0x69952d; continue;
      case 0x69952d:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 69952d: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 699533: push 0
        R.push((R.ebp >>> 0)); // 699535: push ebp
        R.call(0x72b810, { n: 2, thisEcx: true, calleeClean: true }); // 699536: call 0x72b810
        R.esi = ((R.eax >>> 0)) | 0; // 69953b: mov esi, eax
        pc = 0x699564; continue; // 69953d: jmp 0x699564
      case 0x69953f:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 69953f: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.ebp >>> 0)); // 699545: push ebp
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 699546: xor esi, esi
        R.call(0x72b940, { n: 1, thisEcx: false, calleeClean: true }); // 699548: call 0x72b940
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 69954d: cmp eax, -1
        if (R.cLE) { pc = 0x699564; continue; } // 699550: jle 0x699564
        pc = 0x699552; continue;
      case 0x699552:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 699552: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 699558: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 69955b: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 69955e: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 699561: lea esi, [ecx + eax*2]
        pc = 0x699564; continue;
      case 0x699564:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 699564: mov ecx, dword ptr [0xb6b7c8]
        R.push(0xffffffff); // 69956a: push -1
        R.push(0x0); // 69956c: push 0
        R.push(0x0); // 69956e: push 0
        R.push((R.esi >>> 0)); // 699570: push esi
        R.push(0x41); // 699571: push 0x41
        R.push((R.ebp >>> 0)); // 699573: push ebp
        R.call(0x74b060, { n: 6, thisEcx: true, calleeClean: true }); // 699574: call 0x74b060
        pc = 0x699950; continue; // 699579: jmp 0x699950
      case 0x69957e:
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 69957e: mov eax, dword ptr [ebp + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699581: test eax, eax
        if (R.zf) { pc = 0x699885; continue; } // 699583: je 0x699885
        pc = 0x699589; continue;
      case 0x699589:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 699589: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69958c: test eax, eax
        if (R.zf) { pc = 0x699644; continue; } // 69958e: je 0x699644
        pc = 0x699594; continue;
      case 0x699594:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699594: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 69959a: test cl, cl
        if (R.zf) { pc = 0x699644; continue; } // 69959c: je 0x699644
        pc = 0x6995a2; continue;
      case 0x6995a2:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 6995a2: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6995a8: test eax, eax
        if (R.zf) { pc = 0x699644; continue; } // 6995aa: je 0x699644
        pc = 0x6995b0; continue;
      case 0x6995b0:
        R.push(0x7d0); // 6995b0: push 0x7d0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6995b5: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x1c52, 32)) | 0; // 6995ba: add eax, 0x1c52
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6995bf: add esp, 4
        R.sub(R.m.u16(((R.ebp + 0x80) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 6995c2: cmp word ptr [ebp + 0x80], ax
        if (!R.cL) { pc = 0x699644; continue; } // 6995c9: jge 0x699644
        pc = 0x6995cb; continue;
      case 0x6995cb:
        R.push(0xa); // 6995cb: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6995cd: call 0x90cfc0
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6995d2: xor edx, edx
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 6995d4: add eax, 5
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6995d7: mov dl, byte ptr [edi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6995da: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6995dd: cmp edx, eax
        if (R.cLE) { pc = 0x699644; continue; } // 6995df: jle 0x699644
        pc = 0x6995e1; continue;
      case 0x6995e1:
        R.push(0x5); // 6995e1: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6995e3: call 0x90cfc0
        R.ecx = (0x19) | 0; // 6995e8: mov ecx, 0x19
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6995ed: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6995ef: mov dl, byte ptr [edi + 4]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6995f2: sub ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6995f4: add esp, 4
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6995f7: cmp edx, ecx
        if (!R.cL) { pc = 0x699644; continue; } // 6995f9: jge 0x699644
        pc = 0x6995fb; continue;
      case 0x6995fb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6995fb: mov al, byte ptr [edi + 0x73]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6995fe: mov cl, byte ptr [edi + 0x72]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 699601: cmp al, cl
        if (!R.cf) { pc = 0x699644; continue; } // 699603: jae 0x699644
        pc = 0x699605; continue;
      case 0x699605:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 699605: cmp al, 5
        if (!R.cf) { pc = 0x699644; continue; } // 699607: jae 0x699644
        pc = 0x699609; continue;
      case 0x699609:
        R.sub(R.m.u8(((R.esp + 0x34) | 0) >>> 0), 0x1, 8); // 699609: cmp byte ptr [esp + 0x34], 1
        if (!R.zf) { pc = 0x699644; continue; } // 69960e: jne 0x699644
        pc = 0x699610; continue;
      case 0x699610:
        R.sub(R.m.u8(((R.esp + 0x44) | 0) >>> 0), 0x1, 8); // 699610: cmp byte ptr [esp + 0x44], 1
        if (R.zf) { pc = 0x699644; continue; } // 699615: je 0x699644
        pc = 0x699617; continue;
      case 0x699617:
        R.eax = (R.m.u32(((R.edi + 0x19) | 0) >>> 0)) | 0; // 699617: mov eax, dword ptr [edi + 0x19]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69961a: test eax, eax
        if (R.zf) { pc = 0x699644; continue; } // 69961c: je 0x699644
        pc = 0x69961e; continue;
      case 0x69961e:
        R.sub((R.eax >>> 0), 0x4, 32); // 69961e: cmp eax, 4
        if (!R.cLE) { pc = 0x699629; continue; } // 699621: jg 0x699629
        pc = 0x699623; continue;
      case 0x699623:
        R.sub(R.m.u32(((R.edi + 0x41) | 0) >>> 0), 0x7, 32); // 699623: cmp dword ptr [edi + 0x41], 7
        if (R.cLE) { pc = 0x699644; continue; } // 699627: jle 0x699644
        pc = 0x699629; continue;
      case 0x699629:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 699629: mov ecx, dword ptr [0xb6b7c8]
        R.push(0xffffffff); // 69962f: push -1
        R.push(0x0); // 699631: push 0
        R.push(0x0); // 699633: push 0
        R.push(0x0); // 699635: push 0
        R.push(0x5e); // 699637: push 0x5e
        R.push((R.ebp >>> 0)); // 699639: push ebp
        R.call(0x74b060, { n: 6, thisEcx: true, calleeClean: true }); // 69963a: call 0x74b060
        pc = 0x699950; continue; // 69963f: jmp 0x699950
      case 0x699644:
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 699644: mov eax, dword ptr [ebp + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699647: test eax, eax
        if (R.zf) { pc = 0x699885; continue; } // 699649: je 0x699885
        pc = 0x69964f; continue;
      case 0x69964f:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 69964f: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699652: test eax, eax
        if (R.zf) { pc = 0x699731; continue; } // 699654: je 0x699731
        pc = 0x69965a; continue;
      case 0x69965a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69965a: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 699660: test cl, cl
        if (R.zf) { pc = 0x699731; continue; } // 699662: je 0x699731
        pc = 0x699668; continue;
      case 0x699668:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 699668: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69966e: test eax, eax
        if (R.zf) { pc = 0x699731; continue; } // 699670: je 0x699731
        pc = 0x699676; continue;
      case 0x699676:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699676: mov al, byte ptr [edi + 0x73]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699679: mov cl, byte ptr [edi + 0x72]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 69967c: cmp al, cl
        if (R.cBE) { pc = 0x699731; continue; } // 69967e: jbe 0x699731
        pc = 0x699684; continue;
      case 0x699684:
        R.push(0xa); // 699684: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 699686: call 0x90cfc0
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 69968b: xor ecx, ecx
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 69968d: add eax, 5
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699690: mov cl, byte ptr [edi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699693: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 699696: cmp ecx, eax
        if (R.cLE) { pc = 0x699731; continue; } // 699698: jle 0x699731
        pc = 0x69969e; continue;
      case 0x69969e:
        R.push(0x5); // 69969e: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6996a0: call 0x90cfc0
        R.edx = (0x19) | 0; // 6996a5: mov edx, 0x19
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6996aa: add esp, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6996ad: sub edx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6996af: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6996b1: mov al, byte ptr [edi + 4]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6996b4: cmp eax, edx
        if (!R.cL) { pc = 0x699731; continue; } // 6996b6: jge 0x699731
        pc = 0x6996b8; continue;
      case 0x6996b8:
        R.eax = (R.m.u32(((R.edi + 0x2d) | 0) >>> 0)) | 0; // 6996b8: mov eax, dword ptr [edi + 0x2d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6996bb: test eax, eax
        if (R.zf) { pc = 0x699731; continue; } // 6996bd: je 0x699731
        pc = 0x6996bf; continue;
      case 0x6996bf:
        R.sub((R.eax >>> 0), 0x4, 32); // 6996bf: cmp eax, 4
        if (!R.cLE) { pc = 0x6996ca; continue; } // 6996c2: jg 0x6996ca
        pc = 0x6996c4; continue;
      case 0x6996c4:
        R.sub(R.m.u32(((R.edi + 0x55) | 0) >>> 0), 0x7, 32); // 6996c4: cmp dword ptr [edi + 0x55], 7
        if (R.cLE) { pc = 0x699731; continue; } // 6996c8: jle 0x699731
        pc = 0x6996ca; continue;
      case 0x6996ca:
        R.ecx = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 6996ca: mov ecx, dword ptr [ebp + 0x57]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6996cd: mov eax, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6996d2: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 6996d4: mov ecx, dword ptr [eax + edx*4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6996d7: mov edx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.edx + 0x9c) | 0) >>> 0)); // 6996d9: call dword ptr [edx + 0x9c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6996df: test eax, eax
        if (R.zf) { pc = 0x699731; continue; } // 6996e1: je 0x699731
        pc = 0x6996e3; continue;
      case 0x6996e3:
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 6996e3: mov eax, dword ptr [ebp + 0x57]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6996e6: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6996ec: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6996ee: mov eax, dword ptr [edx + ecx*4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6996f1: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6996f3: mov dl, byte ptr [edi + 0x73]
        R.ecx = (((R.m.u8(((R.eax + 0xc1) | 0) >>> 0)) << 24 >> 24)) | 0; // 6996f6: movsx ecx, byte ptr [eax + 0xc1]
        R.eax = (((R.m.u8(((R.esp + 0x2b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6996fd: movsx eax, byte ptr [esp + 0x2b]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 699702: sub eax, ecx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 699704: cmp edx, eax
        if (R.cL) { pc = 0x699731; continue; } // 699706: jl 0x699731
        pc = 0x699708; continue;
      case 0x699708:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 699708: mov ecx, dword ptr [esp + 0x34]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 69970c: and ecx, 0xff
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 699712: cmp ecx, eax
        if (!R.cL) { pc = 0x699731; continue; } // 699714: jge 0x699731
        pc = 0x699716; continue;
      case 0x699716:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 699716: mov ecx, dword ptr [0xb6b7c8]
        R.push(0xffffffff); // 69971c: push -1
        R.push(0x0); // 69971e: push 0
        R.push(0x0); // 699720: push 0
        R.push(0x0); // 699722: push 0
        R.push(0x3e); // 699724: push 0x3e
        R.push((R.ebp >>> 0)); // 699726: push ebp
        R.call(0x74b060, { n: 6, thisEcx: true, calleeClean: true }); // 699727: call 0x74b060
        pc = 0x699950; continue; // 69972c: jmp 0x699950
      case 0x699731:
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 699731: mov eax, dword ptr [ebp + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699734: test eax, eax
        if (R.zf) { pc = 0x699885; continue; } // 699736: je 0x699885
        pc = 0x69973c; continue;
      case 0x69973c:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 69973c: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69973f: test eax, eax
        if (R.zf) { pc = 0x699885; continue; } // 699741: je 0x699885
        pc = 0x699747; continue;
      case 0x699747:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699747: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 69974d: test cl, cl
        if (R.zf) { pc = 0x699885; continue; } // 69974f: je 0x699885
        pc = 0x699755; continue;
      case 0x699755:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 699755: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69975b: test eax, eax
        if (R.zf) { pc = 0x699885; continue; } // 69975d: je 0x699885
        pc = 0x699763; continue;
      case 0x699763:
        R.push(0xf); // 699763: push 0xf
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 699765: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 69976a: mov ecx, dword ptr [esp + 0x30]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 69976e: xor edx, edx
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 699770: add eax, 0xf
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699773: add esp, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699776: mov dl, byte ptr [ecx + 4]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 699779: cmp edx, eax
        if (R.cLE) { pc = 0x699885; continue; } // 69977b: jle 0x699885
        pc = 0x699781; continue;
      case 0x699781:
        R.esi = ((R.ecx >>> 0)) | 0; // 699781: mov esi, ecx
        R.sub(R.m.u32(((R.esi + 0x2d) | 0) >>> 0), 0x1, 32); // 699783: cmp dword ptr [esi + 0x2d], 1
        if (!R.cLE) { pc = 0x6997a1; continue; } // 699787: jg 0x6997a1
        pc = 0x699789; continue;
      case 0x699789:
        R.push(0x3); // 699789: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69978b: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x55) | 0) >>> 0)) | 0; // 699790: mov ecx, dword ptr [esi + 0x55]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 699793: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699796: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 699799: cmp ecx, eax
        if (R.cLE) { pc = 0x699885; continue; } // 69979b: jle 0x699885
        pc = 0x6997a1; continue;
      case 0x6997a1:
        R.edx = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 6997a1: mov edx, dword ptr [ebp + 0x57]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6997a4: mov ecx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6997aa: mov eax, dword ptr [edx]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 6997ac: mov ecx, dword ptr [ecx + eax*4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6997af: mov edx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.edx + 0x9c) | 0) >>> 0)); // 6997b1: call dword ptr [edx + 0x9c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6997b7: test eax, eax
        if (R.zf) { pc = 0x699885; continue; } // 6997b9: je 0x699885
        pc = 0x6997bf; continue;
      case 0x6997bf:
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 6997bf: mov eax, dword ptr [ebp + 0x57]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6997c2: mov edx, dword ptr [0xadadfc]
        R.ebx = (((R.m.u8(((R.esp + 0x2b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6997c8: movsx ebx, byte ptr [esp + 0x2b]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6997cd: mov ecx, dword ptr [eax]
        R.esi = ((R.ebx >>> 0)) | 0; // 6997cf: mov esi, ebx
        R.push(0x2); // 6997d1: push 2
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6997d3: mov eax, dword ptr [edx + ecx*4]
        R.edi = (((R.m.u8(((R.eax + 0xc1) | 0) >>> 0)) << 24 >> 24)) | 0; // 6997d6: movsx edi, byte ptr [eax + 0xc1]
        R.esi = (R.sub((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 6997dd: sub esi, edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6997df: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6997e4: mov edx, dword ptr [esp + 0x30]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6997e8: xor ecx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6997ea: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6997ed: mov cl, byte ptr [edx + 0x73]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6997f0: add eax, ecx
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 6997f2: cmp eax, esi
        if (R.cLE) { pc = 0x699885; continue; } // 6997f4: jle 0x699885
        pc = 0x6997fa; continue;
      case 0x6997fa:
        R.eax = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 6997fa: mov eax, dword ptr [esp + 0x80]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 699801: and eax, 0xff
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 699806: cmp eax, esi
        if (R.cL) { pc = 0x699885; continue; } // 699808: jl 0x699885
        pc = 0x69980a; continue;
      case 0x69980a:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 69980a: mov ecx, dword ptr [esp + 0x34]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 69980e: and ecx, 0xff
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 699814: cmp ecx, esi
        if (!R.cL) { pc = 0x699885; continue; } // 699816: jge 0x699885
        pc = 0x699818; continue;
      case 0x699818:
        R.eax = ((R.ebx >>> 0)) | 0; // 699818: mov eax, ebx
        R.edx = R.eax < 0 ? -1 : 0; // 69981a: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 69981b: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 69981d: sar eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 69981f: sub eax, edi
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 699821: add eax, ebx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 699823: cmp ecx, eax
        if (R.cLE) { pc = 0x699885; continue; } // 699825: jle 0x699885
        pc = 0x699827; continue;
      case 0x699827:
        R.push(0x2); // 699827: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 699829: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69982e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699831: test eax, eax
        if (R.zf) { pc = 0x699847; continue; } // 699833: je 0x699847
        pc = 0x699835; continue;
      case 0x699835:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 699835: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 69983b: push 0
        R.push((R.ebp >>> 0)); // 69983d: push ebp
        R.call(0x72b810, { n: 2, thisEcx: true, calleeClean: true }); // 69983e: call 0x72b810
        R.esi = ((R.eax >>> 0)) | 0; // 699843: mov esi, eax
        pc = 0x69986b; continue; // 699845: jmp 0x69986b
      case 0x699847:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 699847: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.ebp >>> 0)); // 69984d: push ebp
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 69984e: xor esi, esi
        R.call(0x72b940, { n: 1, thisEcx: false, calleeClean: true }); // 699850: call 0x72b940
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 699855: cmp eax, -1
        if (R.cLE) { pc = 0x69986b; continue; } // 699858: jle 0x69986b
        pc = 0x69985a; continue;
      case 0x69985a:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 69985a: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 69985d: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 699860: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 699863: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 699868: lea esi, [eax + edx*2]
        pc = 0x69986b; continue;
      case 0x69986b:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 69986b: mov ecx, dword ptr [0xb6b7c8]
        R.push(0xffffffff); // 699871: push -1
        R.push(0x0); // 699873: push 0
        R.push(0x0); // 699875: push 0
        R.push((R.esi >>> 0)); // 699877: push esi
        R.push(0x3f); // 699878: push 0x3f
        R.push((R.ebp >>> 0)); // 69987a: push ebp
        R.call(0x74b060, { n: 6, thisEcx: true, calleeClean: true }); // 69987b: call 0x74b060
        pc = 0x699950; continue; // 699880: jmp 0x699950
      case 0x699885:
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 699885: mov esi, dword ptr [esp + 0x2c]
        R.sub(R.m.u8(((R.esi + 0x4) | 0) >>> 0), 0x14, 8); // 699889: cmp byte ptr [esi + 4], 0x14
        if (R.cBE) { pc = 0x699950; continue; } // 69988d: jbe 0x699950
        pc = 0x699893; continue;
      case 0x699893:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699893: mov al, byte ptr [esi + 0x72]
        R.edx = ((R.edx & 0xffff0000) | (((R.logic(((R.edx >>> 0) & 0xffff) ^ ((R.edx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 699896: xor dx, dx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.esi + 0x73) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 699899: movzx cx, byte ptr [esi + 0x73]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 69989e: mov dl, al
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6998a0: sub edx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), 0xfffb, 16); // 6998a2: cmp dx, -5
        if (!R.cL) { pc = 0x699950; continue; } // 6998a6: jge 0x699950
        pc = 0x6998ac; continue;
      case 0x6998ac:
        R.sub(R.m.u8(((R.esp + 0x34) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 6998ac: cmp byte ptr [esp + 0x34], al
        if (R.cBE) { pc = 0x699950; continue; } // 6998b0: jbe 0x699950
        pc = 0x6998b6; continue;
      case 0x6998b6:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 6998b6: mov eax, dword ptr [ebp + 0xcf]
        R.push((R.ebp >>> 0)); // 6998bc: push ebp
        R.push((R.eax >>> 0)); // 6998bd: push eax
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 6998be: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6998c3: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6998c6: test eax, eax
        if (!R.zf) { pc = 0x6998d8; continue; } // 6998c8: jne 0x6998d8
        pc = 0x6998ca; continue;
      case 0x6998ca:
        R.push(0x4); // 6998ca: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6998cc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6998d1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6998d4: test eax, eax
        if (!R.zf) { pc = 0x699950; continue; } // 6998d6: jne 0x699950
        pc = 0x6998d8; continue;
      case 0x6998d8:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6998d8: test ebp, ebp
        if (R.zf) { pc = 0x6998f4; continue; } // 6998da: je 0x6998f4
        pc = 0x6998dc; continue;
      case 0x6998dc:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6998dc: mov eax, dword ptr [ebp]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6998df: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6998e2: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6998e5: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6998e9: mov ecx, dword ptr [eax]
        R.sub(R.m.u16(((R.edx + R.ecx + 0x8) | 0) >>> 0), 0x10b3, 16); // 6998eb: cmp word ptr [edx + ecx + 8], 0x10b3
        if (!R.cL) { pc = 0x699950; continue; } // 6998f2: jge 0x699950
        pc = 0x6998f4; continue;
      case 0x6998f4:
        R.sub(R.m.u32(((R.ebp + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 6998f4: cmp dword ptr [ebp + 0x1db], -1
        if (!R.zf) { pc = 0x699950; continue; } // 6998fb: jne 0x699950
        pc = 0x6998fd; continue;
      case 0x6998fd:
        R.push(0x4); // 6998fd: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6998ff: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x2d) | 0) >>> 0)) | 0; // 699904: mov ecx, dword ptr [esi + 0x2d]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 699907: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69990a: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 69990d: cmp ecx, eax
        if (!R.cLE) { pc = 0x699925; continue; } // 69990f: jg 0x699925
        pc = 0x699911; continue;
      case 0x699911:
        R.push(0x7); // 699911: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 699913: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x55) | 0) >>> 0)) | 0; // 699918: mov ecx, dword ptr [esi + 0x55]
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 69991b: add eax, 3
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69991e: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 699921: cmp ecx, eax
        if (R.cLE) { pc = 0x699950; continue; } // 699923: jle 0x699950
        pc = 0x699925; continue;
      case 0x699925:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 699925: mov ecx, dword ptr [0xb6b7c8]
        R.push(0xffffffff); // 69992b: push -1
        R.push(0x0); // 69992d: push 0
        R.push(0x0); // 69992f: push 0
        R.push(0x0); // 699931: push 0
        R.push(0x3c); // 699933: push 0x3c
        R.push((R.ebp >>> 0)); // 699935: push ebp
        R.call(0x74b060, { n: 6, thisEcx: true, calleeClean: true }); // 699936: call 0x74b060
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 69993b: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 69993f: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 699943: mov eax, dword ptr [edx]
        R.m.w16(((R.ecx + R.eax + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.eax + 0x16) | 0) >>> 0), 0xff06, 16)); // 699945: add word ptr [ecx + eax + 0x16], 0xff06
        R.eax = (((R.ecx + R.eax + 0x16) | 0)) | 0; // 69994c: lea eax, [ecx + eax + 0x16]
        pc = 0x699950; continue;
      case 0x699950:
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 699950: mov edi, dword ptr [esp + 0x2c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699954: mov cl, byte ptr [edi + 0x73]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699957: mov al, byte ptr [edi + 0x72]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 69995a: cmp cl, al
        if (!R.cf) { pc = 0x6999c8; continue; } // 69995c: jae 0x6999c8
        pc = 0x69995e; continue;
      case 0x69995e:
        R.esi = ((R.esi & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 69995e: movzx si, al
        R.edx = ((R.edx & 0xffff0000) | (((R.logic(((R.edx >>> 0) & 0xffff) ^ ((R.edx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 699962: xor dx, dx
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 699965: mov dl, cl
        R.esi = (R.sub((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 699967: sub esi, edx
        R.sub(((R.esi >>> 0) & 0xffff), 0x4, 16); // 699969: cmp si, 4
        if (R.cLE) { pc = 0x69999c; continue; } // 69996d: jle 0x69999c
        pc = 0x69996f; continue;
      case 0x69996f:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 69996f: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 699973: mov edx, dword ptr [esp + 0x10]
        { const p = BigInt((((R.esi >>> 0)) | 0)) * BigInt(15); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 699977: imul esi, esi, 0xf
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 69997a: mov ecx, dword ptr [eax]
        R.esi = (R.add((R.esi >>> 0), 0x28, 32)) | 0; // 69997c: add esi, 0x28
        R.sub(R.m.u16(((R.edx + R.ecx + 0x6) | 0) >>> 0), 0x1964, 16); // 69997f: cmp word ptr [edx + ecx + 6], 0x1964
        R.eax = (((R.edx + R.ecx + 0x6) | 0)) | 0; // 699986: lea eax, [edx + ecx + 6]
        if (!R.cL) { pc = 0x699e82; continue; } // 69998a: jge 0x699e82
        pc = 0x699990; continue;
      case 0x699990:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1964); // 699990: mov word ptr [eax], 0x1964
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 699995: xor esi, esi
        pc = 0x699e82; continue; // 699997: jmp 0x699e82
      case 0x69999c:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 69999c: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6999a0: mov edx, dword ptr [esp + 0x10]
        R.esi = (((R.esi + R.esi * 4) | 0)) | 0; // 6999a4: lea esi, [esi + esi*4]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6999a7: mov ecx, dword ptr [eax]
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 6999a9: shl esi, 1
        R.sub(R.m.u16(((R.edx + R.ecx + 0x6) | 0) >>> 0), 0x10b3, 16); // 6999ab: cmp word ptr [edx + ecx + 6], 0x10b3
        R.eax = (((R.edx + R.ecx + 0x6) | 0)) | 0; // 6999b2: lea eax, [edx + ecx + 6]
        if (!R.cL) { pc = 0x699e82; continue; } // 6999b6: jge 0x699e82
        pc = 0x6999bc; continue;
      case 0x6999bc:
        R.m.w16(((R.eax) | 0) >>> 0, 0x10b3); // 6999bc: mov word ptr [eax], 0x10b3
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6999c1: xor esi, esi
        pc = 0x699e82; continue; // 6999c3: jmp 0x699e82
      case 0x6999c8:
        if (!R.zf) { pc = 0x699a52; continue; } // 6999c8: jne 0x699a52
        pc = 0x6999ce; continue;
      case 0x6999ce:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6999ce: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6999d2: mov edx, dword ptr [esp + 0x10]
        R.esi = (0x5) | 0; // 6999d6: mov esi, 5
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6999db: mov ecx, dword ptr [eax]
        R.sub(R.m.u16(((R.edx + R.ecx + 0x6) | 0) >>> 0), 0x10b3, 16); // 6999dd: cmp word ptr [edx + ecx + 6], 0x10b3
        if (!R.cL) { pc = 0x699e82; continue; } // 6999e4: jge 0x699e82
        pc = 0x6999ea; continue;
      case 0x6999ea:
        R.eax = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 6999ea: mov eax, dword ptr [ebp + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6999f0: test eax, eax
        if (R.zf) { pc = 0x699a28; continue; } // 6999f2: je 0x699a28
        pc = 0x6999f4; continue;
      case 0x6999f4:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 6999f4: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6999f7: test eax, eax
        if (R.zf) { pc = 0x699a28; continue; } // 6999f9: je 0x699a28
        pc = 0x6999fb; continue;
      case 0x6999fb:
        R.eax = (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6999fb: movsx eax, byte ptr [eax + 0x1d]
        R.push((R.eax >>> 0)); // 6999ff: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 699a00: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699a05: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699a08: test eax, eax
        if (R.zf) { pc = 0x699e82; continue; } // 699a0a: je 0x699e82
        pc = 0x699a10; continue;
      case 0x699a10:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 699a10: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 699a14: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 699a18: xor esi, esi
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 699a1a: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0x6) | 0) >>> 0, 0x10b3); // 699a1c: mov word ptr [eax + edx + 6], 0x10b3
        pc = 0x699e82; continue; // 699a23: jmp 0x699e82
      case 0x699a28:
        R.push(0xa); // 699a28: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 699a2a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699a2f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699a32: test eax, eax
        if (R.zf) { pc = 0x699e82; continue; } // 699a34: je 0x699e82
        pc = 0x699a3a; continue;
      case 0x699a3a:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 699a3a: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 699a3e: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 699a42: xor esi, esi
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 699a44: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0x6) | 0) >>> 0, 0x10b3); // 699a46: mov word ptr [eax + edx + 6], 0x10b3
        pc = 0x699e82; continue; // 699a4d: jmp 0x699e82
      case 0x699a52:
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 699a52: and eax, 0xff
        R.esi = ((R.ecx >>> 0)) | 0; // 699a57: mov esi, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 699a59: mov dword ptr [esp + 0x1c], eax
        R.esi = (R.logic((R.esi >>> 0) & 0xff, 32)) | 0; // 699a5d: and esi, 0xff
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 699a63: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.esi >>> 0)); // 699a67: mov dword ptr [esp + 0x4c], esi
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x5c) | 0)); // 699a6b: fmul qword ptr [esp + 0x5c]
        R.fpush(R.m.s32(((R.esp + 0x4c) | 0) >>> 0)); // 699a6f: fild dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x5c) | 0)); // 699a73: fmul qword ptr [esp + 0x5c]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 699a77: fsubp st(1)
        R.ftol(); // 699a79: call 0x945640
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 699a7e: xor ebx, ebx
        R.ecx = (0x2) | 0; // 699a80: mov ecx, 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699a85: mov bl, byte ptr [edi + 4]
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 699a88: sub ecx, ebx
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 699a8a: movsx eax, ax
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 699a8d: shl ecx, 1
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 699a8f: cmp ecx, eax
        if (!R.cLE) { pc = 0x699a95; continue; } // 699a91: jg 0x699a95
        pc = 0x699a93; continue;
      case 0x699a93:
        R.ecx = ((R.eax >>> 0)) | 0; // 699a93: mov ecx, eax
        pc = 0x699a95; continue;
      case 0x699a95:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 699a95: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 699a99: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 699a9b: mov edx, dword ptr [esp + 0x10]
        R.edi = (((R.edx + R.eax) | 0)) | 0; // 699a9f: lea edi, [edx + eax]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 699aa2: mov dx, word ptr [edx + eax + 0xe]
        R.logic(((R.edx >>> 0) & 0xff) & 0x6, 8); // 699aa7: test dl, 6
        if (R.zf) { pc = 0x699adc; continue; } // 699aaa: je 0x699adc
        pc = 0x699aac; continue;
      case 0x699aac:
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 699aac: test cx, cx
        if (!R.cL) { pc = 0x699adc; continue; } // 699aaf: jge 0x699adc
        pc = 0x699ab1; continue;
      case 0x699ab1:
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 699ab1: mov eax, dword ptr [ebp + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699ab4: test eax, eax
        if (R.zf) { pc = 0x699adc; continue; } // 699ab6: je 0x699adc
        pc = 0x699ab8; continue;
      case 0x699ab8:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 699ab8: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 699aba: mov edx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 699ac0: mov eax, dword ptr [edx + eax*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699ac3: test eax, eax
        if (R.zf) { pc = 0x699b1f; continue; } // 699ac5: je 0x699b1f
        pc = 0x699ac7; continue;
      case 0x699ac7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0xbf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699ac7: mov al, byte ptr [eax + 0xbf]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 699acd: test al, al
        if (R.zf) { pc = 0x699b1f; continue; } // 699acf: je 0x699b1f
        pc = 0x699ad1; continue;
      case 0x699ad1:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 699ad1: movsx eax, al
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 699ad4: cmp esi, eax
        if (!R.cLE) { pc = 0x699b1f; continue; } // 699ad6: jg 0x699b1f
        pc = 0x699ad8; continue;
      case 0x699ad8:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 699ad8: xor ecx, ecx
        pc = 0x699b29; continue; // 699ada: jmp 0x699b29
      case 0x699adc:
        R.logic(((R.edx >>> 0) & 0xff) & 0x8, 8); // 699adc: test dl, 8
        if (R.zf) { pc = 0x699b1f; continue; } // 699adf: je 0x699b1f
        pc = 0x699ae1; continue;
      case 0x699ae1:
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 699ae1: test cx, cx
        if (!R.cL) { pc = 0x699b1f; continue; } // 699ae4: jge 0x699b1f
        pc = 0x699ae6; continue;
      case 0x699ae6:
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 699ae6: mov eax, dword ptr [ebp + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699ae9: test eax, eax
        if (R.zf) { pc = 0x699b1f; continue; } // 699aeb: je 0x699b1f
        pc = 0x699aed; continue;
      case 0x699aed:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 699aed: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 699aef: mov eax, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 699af4: mov eax, dword ptr [eax + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699af7: test eax, eax
        if (R.zf) { pc = 0x699b1f; continue; } // 699af9: je 0x699b1f
        pc = 0x699afb; continue;
      case 0x699afb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0xbf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699afb: mov al, byte ptr [eax + 0xbf]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 699b01: test al, al
        if (R.zf) { pc = 0x699b1f; continue; } // 699b03: je 0x699b1f
        pc = 0x699b05; continue;
      case 0x699b05:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 699b05: movsx edx, al
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 699b08: cmp esi, edx
        if (!R.cLE) { pc = 0x699b1f; continue; } // 699b0a: jg 0x699b1f
        pc = 0x699b0c; continue;
      case 0x699b0c:
        R.eax = (0x1964) | 0; // 699b0c: mov eax, 0x1964
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 699b11: xor ecx, ecx
        R.sub(R.m.u16(((R.edi + 0x6) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 699b13: cmp word ptr [edi + 6], ax
        if (!R.cL) { pc = 0x699b29; continue; } // 699b17: jge 0x699b29
        pc = 0x699b19; continue;
      case 0x699b19:
        R.m.w16(((R.edi + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 699b19: mov word ptr [edi + 6], ax
        pc = 0x699b29; continue; // 699b1d: jmp 0x699b29
      case 0x699b1f:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xfffd, 16); // 699b1f: cmp cx, -3
        if (R.cLE) { pc = 0x699bff; continue; } // 699b23: jle 0x699bff
        pc = 0x699b29; continue;
      case 0x699b29:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 699b29: mov eax, dword ptr [esp + 0x18]
        R.esi = (0xfffffffb) | 0; // 699b2d: mov esi, 0xfffffffb
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 699b32: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 699b34: mov eax, dword ptr [esp + 0x10]
        R.edi = (((R.eax + R.edx + 0x6) | 0)) | 0; // 699b38: lea edi, [eax + edx + 6]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 699b3c: mov ax, word ptr [eax + edx + 6]
        R.sub(((R.eax >>> 0) & 0xffff), 0x251c, 16); // 699b41: cmp ax, 0x251c
        if (R.cLE) { pc = 0x699b8d; continue; } // 699b45: jle 0x699b8d
        pc = 0x699b47; continue;
      case 0x699b47:
        R.eax = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 699b47: mov eax, dword ptr [ebp + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699b4d: test eax, eax
        if (R.zf) { pc = 0x699e82; continue; } // 699b4f: je 0x699e82
        pc = 0x699b55; continue;
      case 0x699b55:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 699b55: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699b58: test eax, eax
        if (R.zf) { pc = 0x699e82; continue; } // 699b5a: je 0x699e82
        pc = 0x699b60; continue;
      case 0x699b60:
        R.eax = (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 699b60: movsx eax, byte ptr [eax + 0x1d]
        R.edx = R.eax < 0 ? -1 : 0; // 699b64: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 699b65: sub eax, edx
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 699b67: movsx ecx, cx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 699b6a: sar eax, 1
        R.edx = (((R.eax + R.ecx * 2 + 0xa) | 0)) | 0; // 699b6c: lea edx, [eax + ecx*2 + 0xa]
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 699b70: mov ecx, dword ptr [esp + 0x2c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 699b74: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699b76: mov al, byte ptr [ecx + 4]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 699b79: cmp eax, edx
        if (R.cL) { pc = 0x699e82; continue; } // 699b7b: jl 0x699e82
        pc = 0x699b81; continue;
      case 0x699b81:
        R.m.w16(((R.edi) | 0) >>> 0, 0x251c); // 699b81: mov word ptr [edi], 0x251c
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 699b86: xor esi, esi
        pc = 0x699e82; continue; // 699b88: jmp 0x699e82
      case 0x699b8d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x10b3, 16); // 699b8d: cmp ax, 0x10b3
        if (!R.cL) { pc = 0x699e82; continue; } // 699b91: jge 0x699e82
        pc = 0x699b97; continue;
      case 0x699b97:
        R.eax = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 699b97: mov eax, dword ptr [ebp + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699b9d: test eax, eax
        if (R.zf) { pc = 0x699bd5; continue; } // 699b9f: je 0x699bd5
        pc = 0x699ba1; continue;
      case 0x699ba1:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 699ba1: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699ba4: test eax, eax
        if (R.zf) { pc = 0x699bd5; continue; } // 699ba6: je 0x699bd5
        pc = 0x699ba8; continue;
      case 0x699ba8:
        R.edx = (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 699ba8: movsx edx, byte ptr [eax + 0x1d]
        R.push((R.edx >>> 0)); // 699bac: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 699bad: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699bb2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699bb5: test eax, eax
        if (R.zf) { pc = 0x699e82; continue; } // 699bb7: je 0x699e82
        pc = 0x699bbd; continue;
      case 0x699bbd:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 699bbd: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 699bc1: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 699bc5: xor esi, esi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 699bc7: mov ecx, dword ptr [eax]
        R.m.w16(((R.edx + R.ecx + 0x6) | 0) >>> 0, 0x10b3); // 699bc9: mov word ptr [edx + ecx + 6], 0x10b3
        pc = 0x699e82; continue; // 699bd0: jmp 0x699e82
      case 0x699bd5:
        R.push(0xa); // 699bd5: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 699bd7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699bdc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699bdf: test eax, eax
        if (R.zf) { pc = 0x699e82; continue; } // 699be1: je 0x699e82
        pc = 0x699be7; continue;
      case 0x699be7:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 699be7: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 699beb: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 699bef: xor esi, esi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 699bf1: mov ecx, dword ptr [eax]
        R.m.w16(((R.edx + R.ecx + 0x6) | 0) >>> 0, 0x10b3); // 699bf3: mov word ptr [edx + ecx + 6], 0x10b3
        pc = 0x699e82; continue; // 699bfa: jmp 0x699e82
      case 0x699bff:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xfffb, 16); // 699bff: cmp cx, -5
        if (R.cLE) { pc = 0x699cca; continue; } // 699c03: jle 0x699cca
        pc = 0x699c09; continue;
      case 0x699c09:
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 699c09: lea eax, [ecx + ecx*4]
        R.esi = (((R.eax + R.eax + -0x19) | 0)) | 0; // 699c0c: lea esi, [eax + eax - 0x19]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 699c10: mov ax, word ptr [edi + 6]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1964, 16); // 699c14: cmp ax, 0x1964
        if (R.cLE) { pc = 0x699c58; continue; } // 699c18: jle 0x699c58
        pc = 0x699c1a; continue;
      case 0x699c1a:
        R.eax = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 699c1a: mov eax, dword ptr [ebp + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699c20: test eax, eax
        if (R.zf) { pc = 0x699e82; continue; } // 699c22: je 0x699e82
        pc = 0x699c28; continue;
      case 0x699c28:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 699c28: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699c2b: test eax, eax
        if (R.zf) { pc = 0x699e82; continue; } // 699c2d: je 0x699e82
        pc = 0x699c33; continue;
      case 0x699c33:
        R.eax = (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 699c33: movsx eax, byte ptr [eax + 0x1d]
        R.edx = R.eax < 0 ? -1 : 0; // 699c37: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 699c38: sub eax, edx
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 699c3a: movsx ecx, cx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 699c3d: sar eax, 1
        R.edx = (((R.eax + R.ecx + 0xc) | 0)) | 0; // 699c3f: lea edx, [eax + ecx + 0xc]
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 699c43: cmp ebx, edx
        if (R.cL) { pc = 0x699e82; continue; } // 699c45: jl 0x699e82
        pc = 0x699c4b; continue;
      case 0x699c4b:
        R.m.w16(((R.edi + 0x6) | 0) >>> 0, 0x1964); // 699c4b: mov word ptr [edi + 6], 0x1964
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 699c51: xor esi, esi
        pc = 0x699e82; continue; // 699c53: jmp 0x699e82
      case 0x699c58:
        R.sub(((R.eax >>> 0) & 0xffff), 0xdac, 16); // 699c58: cmp ax, 0xdac
        if (!R.cL) { pc = 0x699e82; continue; } // 699c5c: jge 0x699e82
        pc = 0x699c62; continue;
      case 0x699c62:
        R.eax = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 699c62: mov eax, dword ptr [ebp + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699c68: test eax, eax
        if (R.zf) { pc = 0x699ca0; continue; } // 699c6a: je 0x699ca0
        pc = 0x699c6c; continue;
      case 0x699c6c:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 699c6c: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699c6f: test eax, eax
        if (R.zf) { pc = 0x699ca0; continue; } // 699c71: je 0x699ca0
        pc = 0x699c73; continue;
      case 0x699c73:
        R.eax = (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 699c73: movsx eax, byte ptr [eax + 0x1d]
        R.push((R.eax >>> 0)); // 699c77: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 699c78: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699c7d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699c80: test eax, eax
        if (R.zf) { pc = 0x699e82; continue; } // 699c82: je 0x699e82
        pc = 0x699c88; continue;
      case 0x699c88:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 699c88: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 699c8c: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 699c90: xor esi, esi
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 699c92: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0x6) | 0) >>> 0, 0xdac); // 699c94: mov word ptr [eax + edx + 6], 0xdac
        pc = 0x699e82; continue; // 699c9b: jmp 0x699e82
      case 0x699ca0:
        R.push(0xa); // 699ca0: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 699ca2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699ca7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699caa: test eax, eax
        if (R.zf) { pc = 0x699e82; continue; } // 699cac: je 0x699e82
        pc = 0x699cb2; continue;
      case 0x699cb2:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 699cb2: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 699cb6: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 699cba: xor esi, esi
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 699cbc: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0x6) | 0) >>> 0, 0xdac); // 699cbe: mov word ptr [eax + edx + 6], 0xdac
        pc = 0x699e82; continue; // 699cc5: jmp 0x699e82
      case 0x699cca:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xfff6, 16); // 699cca: cmp cx, -0xa
        if (R.cLE) { pc = 0x699dc8; continue; } // 699cce: jle 0x699dc8
        pc = 0x699cd4; continue;
      case 0x699cd4:
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 699cd4: lea ecx, [ecx + ecx*4]
        R.esi = (((R.ecx + R.ecx * 4 + 0x3c) | 0)) | 0; // 699cd7: lea esi, [ecx + ecx*4 + 0x3c]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 699cdb: mov cx, word ptr [edi + 6]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1964, 16); // 699cdf: cmp cx, 0x1964
        if (R.cLE) { pc = 0x699d14; continue; } // 699ce4: jle 0x699d14
        pc = 0x699ce6; continue;
      case 0x699ce6:
        R.eax = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 699ce6: mov eax, dword ptr [ebp + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699cec: test eax, eax
        if (R.zf) { pc = 0x699d14; continue; } // 699cee: je 0x699d14
        pc = 0x699cf0; continue;
      case 0x699cf0:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 699cf0: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699cf3: test eax, eax
        if (R.zf) { pc = 0x699d14; continue; } // 699cf5: je 0x699d14
        pc = 0x699cf7; continue;
      case 0x699cf7:
        R.eax = (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 699cf7: movsx eax, byte ptr [eax + 0x1d]
        R.edx = R.eax < 0 ? -1 : 0; // 699cfb: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 699cfc: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 699cfe: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 699d00: add eax, 0xa
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 699d03: cmp ebx, eax
        if (R.cL) { pc = 0x699d14; continue; } // 699d05: jl 0x699d14
        pc = 0x699d07; continue;
      case 0x699d07:
        R.m.w16(((R.edi + 0x6) | 0) >>> 0, 0x1964); // 699d07: mov word ptr [edi + 6], 0x1964
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 699d0d: xor esi, esi
        pc = 0x699e82; continue; // 699d0f: jmp 0x699e82
      case 0x699d14:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x10b3, 16); // 699d14: cmp cx, 0x10b3
        if (R.cLE) { pc = 0x699d55; continue; } // 699d19: jle 0x699d55
        pc = 0x699d1b; continue;
      case 0x699d1b:
        R.eax = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 699d1b: mov eax, dword ptr [ebp + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699d21: test eax, eax
        if (R.zf) { pc = 0x699e82; continue; } // 699d23: je 0x699e82
        pc = 0x699d29; continue;
      case 0x699d29:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 699d29: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699d2c: test eax, eax
        if (R.zf) { pc = 0x699e82; continue; } // 699d2e: je 0x699e82
        pc = 0x699d34; continue;
      case 0x699d34:
        R.eax = (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 699d34: movsx eax, byte ptr [eax + 0x1d]
        R.edx = R.eax < 0 ? -1 : 0; // 699d38: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 699d39: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 699d3b: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 699d3d: add eax, 0xf
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 699d40: cmp ebx, eax
        if (R.cL) { pc = 0x699e82; continue; } // 699d42: jl 0x699e82
        pc = 0x699d48; continue;
      case 0x699d48:
        R.m.w16(((R.edi + 0x6) | 0) >>> 0, 0x10b3); // 699d48: mov word ptr [edi + 6], 0x10b3
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 699d4e: xor esi, esi
        pc = 0x699e82; continue; // 699d50: jmp 0x699e82
      case 0x699d55:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xbb8, 16); // 699d55: cmp cx, 0xbb8
        if (!R.cL) { pc = 0x699e82; continue; } // 699d5a: jge 0x699e82
        pc = 0x699d60; continue;
      case 0x699d60:
        R.eax = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 699d60: mov eax, dword ptr [ebp + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699d66: test eax, eax
        if (R.zf) { pc = 0x699d9e; continue; } // 699d68: je 0x699d9e
        pc = 0x699d6a; continue;
      case 0x699d6a:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 699d6a: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699d6d: test eax, eax
        if (R.zf) { pc = 0x699d9e; continue; } // 699d6f: je 0x699d9e
        pc = 0x699d71; continue;
      case 0x699d71:
        R.ecx = (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 699d71: movsx ecx, byte ptr [eax + 0x1d]
        R.push((R.ecx >>> 0)); // 699d75: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 699d76: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699d7b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699d7e: test eax, eax
        if (R.zf) { pc = 0x699e82; continue; } // 699d80: je 0x699e82
        pc = 0x699d86; continue;
      case 0x699d86:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 699d86: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 699d8a: mov ecx, dword ptr [esp + 0x10]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 699d8e: xor esi, esi
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 699d90: mov eax, dword ptr [edx]
        R.m.w16(((R.ecx + R.eax + 0x6) | 0) >>> 0, 0xbb8); // 699d92: mov word ptr [ecx + eax + 6], 0xbb8
        pc = 0x699e82; continue; // 699d99: jmp 0x699e82
      case 0x699d9e:
        R.push(0xa); // 699d9e: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 699da0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699da5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699da8: test eax, eax
        if (R.zf) { pc = 0x699e82; continue; } // 699daa: je 0x699e82
        pc = 0x699db0; continue;
      case 0x699db0:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 699db0: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 699db4: mov ecx, dword ptr [esp + 0x10]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 699db8: xor esi, esi
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 699dba: mov eax, dword ptr [edx]
        R.m.w16(((R.ecx + R.eax + 0x6) | 0) >>> 0, 0xbb8); // 699dbc: mov word ptr [ecx + eax + 6], 0xbb8
        pc = 0x699e82; continue; // 699dc3: jmp 0x699e82
      case 0x699dc8:
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt(30); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 699dc8: imul ecx, ecx, 0x1e
        R.ecx = (R.add((R.ecx >>> 0), 0x69, 32)) | 0; // 699dcb: add ecx, 0x69
        R.esi = ((R.ecx >>> 0)) | 0; // 699dce: mov esi, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 699dd0: mov cx, word ptr [edi + 6]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1964, 16); // 699dd4: cmp cx, 0x1964
        if (R.cLE) { pc = 0x699e06; continue; } // 699dd9: jle 0x699e06
        pc = 0x699ddb; continue;
      case 0x699ddb:
        R.eax = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 699ddb: mov eax, dword ptr [ebp + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699de1: test eax, eax
        if (R.zf) { pc = 0x699e06; continue; } // 699de3: je 0x699e06
        pc = 0x699de5; continue;
      case 0x699de5:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 699de5: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699de8: test eax, eax
        if (R.zf) { pc = 0x699e06; continue; } // 699dea: je 0x699e06
        pc = 0x699dec; continue;
      case 0x699dec:
        R.eax = (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 699dec: movsx eax, byte ptr [eax + 0x1d]
        R.edx = R.eax < 0 ? -1 : 0; // 699df0: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 699df1: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 699df3: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 699df5: add eax, 0xa
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 699df8: cmp ebx, eax
        if (R.cL) { pc = 0x699e06; continue; } // 699dfa: jl 0x699e06
        pc = 0x699dfc; continue;
      case 0x699dfc:
        R.m.w16(((R.edi + 0x6) | 0) >>> 0, 0x1964); // 699dfc: mov word ptr [edi + 6], 0x1964
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 699e02: xor esi, esi
        pc = 0x699e82; continue; // 699e04: jmp 0x699e82
      case 0x699e06:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x10b3, 16); // 699e06: cmp cx, 0x10b3
        if (!R.cLE) { pc = 0x699d1b; continue; } // 699e0b: jg 0x699d1b
        pc = 0x699e11; continue;
      case 0x699e11:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xdac, 16); // 699e11: cmp cx, 0xdac
        if (!R.cL) { pc = 0x699e82; continue; } // 699e16: jge 0x699e82
        pc = 0x699e18; continue;
      case 0x699e18:
        R.eax = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 699e18: mov eax, dword ptr [ebp + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699e1e: test eax, eax
        if (R.zf) { pc = 0x699e46; continue; } // 699e20: je 0x699e46
        pc = 0x699e22; continue;
      case 0x699e22:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 699e22: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699e25: test eax, eax
        if (R.zf) { pc = 0x699e46; continue; } // 699e27: je 0x699e46
        pc = 0x699e29; continue;
      case 0x699e29:
        R.edx = (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 699e29: movsx edx, byte ptr [eax + 0x1d]
        R.push((R.edx >>> 0)); // 699e2d: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 699e2e: call 0x90cfc0
        R.push(0x1e); // 699e33: push 0x1e
        R.edi = ((R.eax >>> 0)) | 0; // 699e35: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 699e37: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 699e3c: add esp, 8
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 699e3f: inc eax
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 699e40: cmp edi, eax
        if (R.cLE) { pc = 0x699e82; continue; } // 699e42: jle 0x699e82
        pc = 0x699e44; continue;
      case 0x699e44:
        pc = 0x699e54; continue; // 699e44: jmp 0x699e54
      case 0x699e46:
        R.push(0x5); // 699e46: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 699e48: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 699e4d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699e50: test eax, eax
        if (!R.zf) { pc = 0x699e82; continue; } // 699e52: jne 0x699e82
        pc = 0x699e54; continue;
      case 0x699e54:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 699e54: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 699e58: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 699e5c: xor esi, esi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 699e5e: mov ecx, dword ptr [eax]
        R.m.w16(((R.edx + R.ecx + 0x6) | 0) >>> 0, 0xdac); // 699e60: mov word ptr [edx + ecx + 6], 0xdac
        pc = 0x699e82; continue; // 699e67: jmp 0x699e82
      case 0x699e69:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699e69: mov al, byte ptr [edi + 0x73]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 699e6c: cmp al, cl
        if (!R.cf) { pc = 0x699e77; continue; } // 699e6e: jae 0x699e77
        pc = 0x699e70; continue;
      case 0x699e70:
        R.esi = (0x5) | 0; // 699e70: mov esi, 5
        pc = 0x699e82; continue; // 699e75: jmp 0x699e82
      case 0x699e77:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 699e77: sub al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 699e79: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 699e7b: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfa, 8)) & 0xff) << 0)) | 0; // 699e7d: and al, 0xfa
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 699e7f: inc eax
        R.esi = ((R.eax >>> 0)) | 0; // 699e80: mov esi, eax
        pc = 0x699e82; continue;
      case 0x699e82:
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 699e82: mov eax, dword ptr [ebp + 0x57]
        R.edi = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 699e85: movsx edi, word ptr [eax + 0x69]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 699e89: mov dword ptr [esp + 0x1c], edi
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 699e8d: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.1; // 699e91: fmul qword ptr [0x967880]
        R.fcom(R.st[0], 2.0); // 699e97: fcom qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 699e9d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 699e9f: test ah, 0x41
        if (!R.zf) { pc = 0x699eae; continue; } // 699ea2: jne 0x699eae
        pc = 0x699ea4; continue;
      case 0x699ea4:
        R.fpop(); // 699ea4: fstp st(0)
        R.fpush(2.0); // 699ea6: fld dword ptr [0x9689a8]
        pc = 0x699ec3; continue; // 699eac: jmp 0x699ec3
      case 0x699eae:
        R.fcom(R.st[0], 0.5); // 699eae: fcom qword ptr [0x968968]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 699eb4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 699eb6: test ah, 1
        if (R.zf) { pc = 0x699ec3; continue; } // 699eb9: je 0x699ec3
        pc = 0x699ebb; continue;
      case 0x699ebb:
        R.fpop(); // 699ebb: fstp st(0)
        R.fpush(0.5); // 699ebd: fld dword ptr [0x968f18]
        pc = 0x699ec3; continue;
      case 0x699ec3:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 699ec3: movsx ecx, si
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 699ec6: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 699eca: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * R.st[1]; // 699ece: fmul st(1)
        R.ftol(); // 699ed0: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 699ed5: mov esi, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 699ed7: mov ax, word ptr [ebp + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1388, 16); // 699ede: cmp ax, 0x1388
        R.fpop(); // 699ee2: fstp st(0)
        if (R.cLE) { pc = 0x699f97; continue; } // 699ee4: jle 0x699f97
        pc = 0x699eea; continue;
      case 0x699eea:
        R.ecx = (((R.edi + R.edi * 4) | 0)) | 0; // 699eea: lea ecx, [edi + edi*4]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 699eed: movsx eax, ax
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 699ef0: lea edx, [ecx + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 699ef3: shl edx, 4
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 699ef6: cmp eax, edx
        if (R.cLE) { pc = 0x699f97; continue; } // 699ef8: jle 0x699f97
        pc = 0x699efe; continue;
      case 0x699efe:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 699efe: mov ecx, dword ptr [esp + 0x2c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 699f02: xor edx, edx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 699f04: xor eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699f06: mov dl, byte ptr [ecx + 0x72]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699f09: mov al, byte ptr [ecx + 0x73]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 699f0c: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 699f10: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 699f14: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.st[0]); // 699f18: fld st(0)
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x5c) | 0)); // 699f1a: fmul qword ptr [esp + 0x5c]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 699f1e: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x5c) | 0)); // 699f22: fmul qword ptr [esp + 0x5c]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 699f26: fsubp st(1)
        R.m.wf64(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); // 699f28: fst qword ptr [esp + 0x4c]
        R.fcom(R.st[0], -4.0); R.fpop(); // 699f2c: fcomp qword ptr [0x96d220]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 699f32: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 699f34: test ah, 1
        if (R.zf) { pc = 0x699f95; continue; } // 699f37: je 0x699f95
        pc = 0x699f39; continue;
      case 0x699f39:
        R.fpush(5.0); // 699f39: fld qword ptr [0x9688a0]
        R.st[0] = R.st[0] / R.f64(((R.esp + 0x5c) | 0)); // 699f3f: fdiv qword ptr [esp + 0x5c]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 699f43: fxch st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 699f45: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 699f47: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 699f49: test ah, 1
        if (R.zf) { pc = 0x699f97; continue; } // 699f4c: je 0x699f97
        pc = 0x699f4e; continue;
      case 0x699f4e:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 699f4e: test si, si
        if (!R.cL) { pc = 0x699f97; continue; } // 699f51: jge 0x699f97
        pc = 0x699f53; continue;
      case 0x699f53:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 699f53: movsx edx, si
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 699f56: shl edx, 1
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 699f58: xor eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 699f5a: mov dword ptr [esp + 0x1c], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699f5e: mov al, byte ptr [ecx + 4]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 699f61: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 699f65: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 699f69: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x4c) | 0)); // 699f6d: fmul qword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * 1.5; // 699f71: fmul qword ptr [0x968940]
        R.m.wf64(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 699f77: fstp qword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.f64(((R.esp + 0x1c) | 0))); // 699f7b: fcom qword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 699f7f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 699f81: test ah, 1
        if (!R.zf) { pc = 0x699f8c; continue; } // 699f84: jne 0x699f8c
        pc = 0x699f86; continue;
      case 0x699f86:
        R.fpop(); // 699f86: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x1c) | 0))); // 699f88: fld qword ptr [esp + 0x1c]
        pc = 0x699f8c; continue;
      case 0x699f8c:
        R.ftol(); // 699f8c: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 699f91: mov esi, eax
        pc = 0x699f97; continue; // 699f93: jmp 0x699f97
      case 0x699f95:
        R.fpop(); // 699f95: fstp st(0)
        pc = 0x699f97; continue;
      case 0x699f97:
        R.eax = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 699f97: mov eax, dword ptr [ebp + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699f9d: test eax, eax
        if (R.zf) { pc = 0x69a048; continue; } // 699f9f: je 0x69a048
        pc = 0x699fa5; continue;
      case 0x699fa5:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 699fa5: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 699fa8: test eax, eax
        if (R.zf) { pc = 0x69a048; continue; } // 699faa: je 0x69a048
        pc = 0x699fb0; continue;
      case 0x699fb0:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 699fb0: test si, si
        if (!R.cL) { pc = 0x69a048; continue; } // 699fb3: jge 0x69a048
        pc = 0x699fb9; continue;
      case 0x699fb9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699fb9: mov cl, byte ptr [eax + 0x1d]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 699fbc: cmp cl, 1
        if (R.cL) { pc = 0x699fc6; continue; } // 699fbf: jl 0x699fc6
        pc = 0x699fc1; continue;
      case 0x699fc1:
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 699fc1: cmp cl, 0x14
        if (R.cLE) { pc = 0x699fca; continue; } // 699fc4: jle 0x699fca
        pc = 0x699fc6; continue;
      case 0x699fc6:
        R.m.w8(((R.eax + 0x1d) | 0) >>> 0, 0xa); // 699fc6: mov byte ptr [eax + 0x1d], 0xa
        pc = 0x699fca; continue;
      case 0x699fca:
        R.ecx = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 699fca: mov ecx, dword ptr [ebp + 0xbf]
        R.edx = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 699fd0: mov edx, dword ptr [ecx + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 699fd3: mov al, byte ptr [edx + 0x1d]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 699fd6: cmp al, 1
        if (!R.zf) { pc = 0x699fe2; continue; } // 699fd8: jne 0x699fe2
        pc = 0x699fda; continue;
      case 0x699fda:
        R.fpush(3.0); // 699fda: fld dword ptr [0x969584]
        pc = 0x69a032; continue; // 699fe0: jmp 0x69a032
      case 0x699fe2:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 699fe2: cmp al, 0x14
        if (!R.zf) { pc = 0x699fee; continue; } // 699fe4: jne 0x699fee
        pc = 0x699fe6; continue;
      case 0x699fe6:
        R.fpush(0.25); // 699fe6: fld dword ptr [0x96d22c]
        pc = 0x69a032; continue; // 699fec: jmp 0x69a032
      case 0x699fee:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 699fee: movsx eax, al
        R.ecx = (0x15) | 0; // 699ff1: mov ecx, 0x15
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 699ff6: sub ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 699ff8: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 699ffc: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.1; // 69a000: fmul qword ptr [0x967880]
        R.fcom(R.st[0], 2.0); // 69a006: fcom qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69a00c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 69a00e: test ah, 0x41
        if (!R.zf) { pc = 0x69a01d; continue; } // 69a011: jne 0x69a01d
        pc = 0x69a013; continue;
      case 0x69a013:
        R.fpop(); // 69a013: fstp st(0)
        R.fpush(2.0); // 69a015: fld dword ptr [0x9689a8]
        pc = 0x69a032; continue; // 69a01b: jmp 0x69a032
      case 0x69a01d:
        R.fcom(R.st[0], 0.5); // 69a01d: fcom qword ptr [0x968968]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69a023: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 69a025: test ah, 1
        if (R.zf) { pc = 0x69a032; continue; } // 69a028: je 0x69a032
        pc = 0x69a02a; continue;
      case 0x69a02a:
        R.fpop(); // 69a02a: fstp st(0)
        R.fpush(0.5); // 69a02c: fld dword ptr [0x968f18]
        pc = 0x69a032; continue;
      case 0x69a032:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a032: movsx edx, si
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 69a035: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 69a039: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * R.st[1]; // 69a03d: fmul st(1)
        R.ftol(); // 69a03f: call 0x945640
        R.fpop(); // 69a044: fstp st(0)
        R.esi = ((R.eax >>> 0)) | 0; // 69a046: mov esi, eax
        pc = 0x69a048; continue;
      case 0x69a048:
        R.push((R.ebp >>> 0)); // 69a048: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69a049: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69a04e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69a051: test eax, eax
        if (!R.zf) { pc = 0x69a0d2; continue; } // 69a053: jne 0x69a0d2
        pc = 0x69a055; continue;
      case 0x69a055:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 69a055: mov eax, dword ptr [esp + 0x18]
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 69a059: mov ebx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 69a05d: mov ecx, dword ptr [eax]
        R.fpush(R.f64(((R.ebx + R.ecx + 0x38) | 0))); // 69a05f: fld qword ptr [ebx + ecx + 0x38]
        R.fcom(R.st[0], R.f64(((R.ebx + R.ecx + 0x30) | 0))); R.fpop(); // 69a063: fcomp qword ptr [ebx + ecx + 0x30]
        R.edi = (((R.ebx + R.ecx) | 0)) | 0; // 69a067: lea edi, [ebx + ecx]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69a06a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 69a06c: test ah, 0x41
        if (!R.zf) { pc = 0x69a0ae; continue; } // 69a06f: jne 0x69a0ae
        pc = 0x69a071; continue;
      case 0x69a071:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 69a071: test si, si
        if (!R.cL) { pc = 0x69a0a7; continue; } // 69a074: jge 0x69a0a7
        pc = 0x69a076; continue;
      case 0x69a076:
        R.fpush(R.f64(((R.edi + 0x38) | 0))); // 69a076: fld qword ptr [edi + 0x38]
        R.st[0] = R.st[0] / R.f64(((R.edi + 0x30) | 0)); // 69a079: fdiv qword ptr [edi + 0x30]
        R.fcom(R.st[0], 3.0); // 69a07c: fcom qword ptr [0x968930]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69a082: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 69a084: test ah, 0x41
        if (!R.zf) { pc = 0x69a091; continue; } // 69a087: jne 0x69a091
        pc = 0x69a089; continue;
      case 0x69a089:
        R.fpop(); // 69a089: fstp st(0)
        R.fpush(3.0); // 69a08b: fld dword ptr [0x969584]
        pc = 0x69a091; continue;
      case 0x69a091:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a091: movsx edx, si
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 69a094: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 69a098: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * R.st[1]; // 69a09c: fmul st(1)
        R.ftol(); // 69a09e: call 0x945640
        R.fpop(); // 69a0a3: fstp st(0)
        R.esi = ((R.eax >>> 0)) | 0; // 69a0a5: mov esi, eax
        pc = 0x69a0a7; continue;
      case 0x69a0a7:
        R.m.w16(((R.edi + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x14) | 0) >>> 0), 0xffb5, 16)); // 69a0a7: add word ptr [edi + 0x14], -0x4b
        pc = 0x69a0d6; continue; // 69a0ac: jmp 0x69a0d6
      case 0x69a0ae:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 69a0ae: test si, si
        if (R.cLE) { pc = 0x69a0d9; continue; } // 69a0b1: jle 0x69a0d9
        pc = 0x69a0b3; continue;
      case 0x69a0b3:
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a0b3: movsx eax, si
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 69a0b6: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 69a0ba: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1.05; // 69a0be: fmul qword ptr [0x9689b8]
        R.ftol(); // 69a0c4: call 0x945640
        R.m.w16(((R.edi + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x14) | 0) >>> 0), 0x5, 16)); // 69a0c9: add word ptr [edi + 0x14], 5
        R.esi = ((R.eax >>> 0)) | 0; // 69a0ce: mov esi, eax
        pc = 0x69a0d6; continue; // 69a0d0: jmp 0x69a0d6
      case 0x69a0d2:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 69a0d2: mov ebx, dword ptr [esp + 0x10]
        pc = 0x69a0d6; continue;
      case 0x69a0d6:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 69a0d6: test si, si
        pc = 0x69a0d9; continue;
      case 0x69a0d9:
        if (!R.cL) { pc = 0x69a139; continue; } // 69a0d9: jge 0x69a139
        pc = 0x69a0db; continue;
      case 0x69a0db:
        R.sub(R.m.u8(((R.ebp + 0x64) | 0) >>> 0), 0x1, 8); // 69a0db: cmp byte ptr [ebp + 0x64], 1
        if (R.zf) { pc = 0x69a0f9; continue; } // 69a0df: je 0x69a0f9
        pc = 0x69a0e1; continue;
      case 0x69a0e1:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a0e1: movsx ecx, si
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 69a0e4: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 69a0e8: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.75; // 69a0ec: fmul qword ptr [0x969040]
        R.ftol(); // 69a0f2: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 69a0f7: mov esi, eax
        pc = 0x69a0f9; continue;
      case 0x69a0f9:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 69a0f9: test si, si
        if (!R.cL) { pc = 0x69a139; continue; } // 69a0fc: jge 0x69a139
        pc = 0x69a0fe; continue;
      case 0x69a0fe:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 69a0fe: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69a101: test eax, eax
        if (R.zf) { pc = 0x69a139; continue; } // 69a103: je 0x69a139
        pc = 0x69a105; continue;
      case 0x69a105:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 69a105: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf510) | 0) >>> 0)) | 0; // 69a107: mov ecx, dword ptr [0x9cf510]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 69a10d: cmp eax, ecx
        if (R.zf) { pc = 0x69a121; continue; } // 69a10f: je 0x69a121
        pc = 0x69a111; continue;
      case 0x69a111:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2dc) | 0) >>> 0), 32); // 69a111: cmp eax, dword ptr [0x9cf2dc]
        if (R.zf) { pc = 0x69a121; continue; } // 69a117: je 0x69a121
        pc = 0x69a119; continue;
      case 0x69a119:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf3e4) | 0) >>> 0), 32); // 69a119: cmp eax, dword ptr [0x9cf3e4]
        if (!R.zf) { pc = 0x69a139; continue; } // 69a11f: jne 0x69a139
        pc = 0x69a121; continue;
      case 0x69a121:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a121: movsx edx, si
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 69a124: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 69a128: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.75; // 69a12c: fmul qword ptr [0x969040]
        R.ftol(); // 69a132: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 69a137: mov esi, eax
        pc = 0x69a139; continue;
      case 0x69a139:
        R.sub(R.m.u32(((R.ebp + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 69a139: cmp dword ptr [ebp + 0x1db], -1
        if (R.zf) { pc = 0x69a179; continue; } // 69a140: je 0x69a179
        pc = 0x69a142; continue;
      case 0x69a142:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 69a142: test si, si
        if (!R.cL) { pc = 0x69a179; continue; } // 69a145: jge 0x69a179
        pc = 0x69a147; continue;
      case 0x69a147:
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a147: movsx eax, si
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 69a14a: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 69a14e: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * -0.25; // 69a152: fmul qword ptr [0x96d218]
        R.ftol(); // 69a158: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 69a15d: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69a161: mov ecx, dword ptr [edx]
        R.m.w16(((R.ebx + R.ecx + 0x6) | 0) >>> 0, R.sub(R.m.u16(((R.ebx + R.ecx + 0x6) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 69a163: sub word ptr [ebx + ecx + 6], ax
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69a168: mov edx, dword ptr [edx]
        R.m.w16(((R.ebx + R.edx + 0x8) | 0) >>> 0, R.sub(R.m.u16(((R.ebx + R.edx + 0x8) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 69a16a: sub word ptr [ebx + edx + 8], ax
        R.ecx = (((R.ebx + R.ecx + 0x6) | 0)) | 0; // 69a16f: lea ecx, [ebx + ecx + 6]
        R.ecx = (((R.ebx + R.edx + 0x8) | 0)) | 0; // 69a173: lea ecx, [ebx + edx + 8]
        pc = 0x69a1a7; continue; // 69a177: jmp 0x69a1a7
      case 0x69a179:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 69a179: mov ecx, dword ptr [esp + 0x18]
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a17d: movsx edx, si
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 69a180: mov eax, dword ptr [ecx]
        R.m.w16(((R.ebx + R.eax + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.ebx + R.eax + 0x6) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16)); // 69a182: add word ptr [ebx + eax + 6], si
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 69a187: mov ecx, dword ptr [ecx]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 69a189: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 69a18d: fild dword ptr [esp + 0x1c]
        R.eax = (((R.ebx + R.eax + 0x6) | 0)) | 0; // 69a191: lea eax, [ebx + eax + 6]
        R.edi = (((R.ebx + R.ecx + 0x8) | 0)) | 0; // 69a195: lea edi, [ebx + ecx + 8]
        R.st[0] = R.st[0] * 1.05; // 69a199: fmul qword ptr [0x9689b8]
        R.ftol(); // 69a19f: call 0x945640
        R.m.w16(((R.edi) | 0) >>> 0, R.add(R.m.u16(((R.edi) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 69a1a4: add word ptr [edi], ax
        pc = 0x69a1a7; continue;
      case 0x69a1a7:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 69a1a7: mov ebx, dword ptr [esp + 0x18]
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 69a1ab: mov edi, dword ptr [esp + 0x10]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 69a1af: mov esi, dword ptr [0xae23b4]
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 69a1b5: mov ecx, dword ptr [esp + 0x64]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 69a1b9: mov eax, dword ptr [ebx]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 69a1bb: add eax, edi
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69a1bd: mov dx, word ptr [eax + 0xe]
        R.edx = ((R.edx & 0xffff0000) | (((R.logic(((R.edx >>> 0) & 0xffff) & 0x400, 16)) & 0xffff) << 0)) | 0; // 69a1c1: and dx, 0x400
        if (!R.zf) { pc = 0x69a22c; continue; } // 69a1c6: jne 0x69a22c
        pc = 0x69a1c8; continue;
      case 0x69a1c8:
        R.edi = (((R.ecx + R.ecx * 8) | 0)) | 0; // 69a1c8: lea edi, [ecx + ecx*8]
        R.ebx = (((R.esi + R.ecx) | 0)) | 0; // 69a1cb: lea ebx, [esi + ecx]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 69a1ce: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 69a1d1: add edi, ecx
        R.sub(R.m.u32(((R.ebx + R.edi * 4 + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 69a1d3: cmp dword ptr [ebx + edi*4 + 0x1db], -1
        if (R.zf) { pc = 0x69a224; continue; } // 69a1db: je 0x69a224
        pc = 0x69a1dd; continue;
      case 0x69a1dd:
        R.edi = (R.m.u32(((R.ebp + 0x1db) | 0) >>> 0)) | 0; // 69a1dd: mov edi, dword ptr [ebp + 0x1db]
        R.ebx = (R.m.u32(((0x9cf6f8) | 0) >>> 0)) | 0; // 69a1e3: mov ebx, dword ptr [0x9cf6f8]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 69a1e9: cmp edi, ebx
        if (R.zf) { pc = 0x69a224; continue; } // 69a1eb: je 0x69a224
        pc = 0x69a1ed; continue;
      case 0x69a1ed:
        R.ecx = (0x1964) | 0; // 69a1ed: mov ecx, 0x1964
        R.sub(R.m.u16(((R.eax + 0x6) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 69a1f2: cmp word ptr [eax + 6], cx
        if (!R.cL) { pc = 0x69a1fc; continue; } // 69a1f6: jge 0x69a1fc
        pc = 0x69a1f8; continue;
      case 0x69a1f8:
        R.m.w16(((R.eax + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 69a1f8: mov word ptr [eax + 6], cx
        pc = 0x69a1fc; continue;
      case 0x69a1fc:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 69a1fc: mov edi, dword ptr [esp + 0x10]
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 69a200: mov ebx, dword ptr [esp + 0x18]
        pc = 0x69a204; continue;
      case 0x69a204:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 69a204: mov edx, dword ptr [ebx]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + R.edx + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69a206: mov ax, word ptr [edi + edx + 6]
        R.ecx = (((R.edi + R.edx + 0x6) | 0)) | 0; // 69a20b: lea ecx, [edi + edx + 6]
        R.edx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 69a20f: mov edx, dword ptr [esp + 0x58]
        R.esi = ((R.eax >>> 0)) | 0; // 69a213: mov esi, eax
        R.esi = (R.sub((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 69a215: sub esi, edx
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 69a217: cmp ax, 0x2710
        if (R.cLE) { pc = 0x69a27d; continue; } // 69a21b: jle 0x69a27d
        pc = 0x69a21d; continue;
      case 0x69a21d:
        R.m.w16(((R.ecx) | 0) >>> 0, 0x2710); // 69a21d: mov word ptr [ecx], 0x2710
        pc = 0x69a287; continue; // 69a222: jmp 0x69a287
      case 0x69a224:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 69a224: mov edi, dword ptr [esp + 0x10]
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 69a228: mov ebx, dword ptr [esp + 0x18]
        pc = 0x69a22c; continue;
      case 0x69a22c:
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 69a22c: test dx, dx
        if (R.zf) { pc = 0x69a204; continue; } // 69a22f: je 0x69a204
        pc = 0x69a231; continue;
      case 0x69a231:
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 69a231: lea edx, [ecx + ecx*8]
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 69a234: add esi, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 69a236: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 69a239: add edx, ecx
        R.sub(R.m.u32(((R.esi + R.edx * 4 + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 69a23b: cmp dword ptr [esi + edx*4 + 0x1db], -1
        if (R.zf) { pc = 0x69a204; continue; } // 69a243: je 0x69a204
        pc = 0x69a245; continue;
      case 0x69a245:
        R.ecx = (R.m.u32(((0x9cf6f8) | 0) >>> 0)) | 0; // 69a245: mov ecx, dword ptr [0x9cf6f8]
        R.edx = (R.m.u32(((R.ebp + 0x1db) | 0) >>> 0)) | 0; // 69a24b: mov edx, dword ptr [ebp + 0x1db]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 69a251: cmp edx, ecx
        if (R.zf) { pc = 0x69a204; continue; } // 69a253: je 0x69a204
        pc = 0x69a255; continue;
      case 0x69a255:
        R.logic(R.m.u8(((R.eax + 0x2) | 0) >>> 0) & 0x8, 8); // 69a255: test byte ptr [eax + 2], 8
        if (!R.zf) { pc = 0x69a26c; continue; } // 69a259: jne 0x69a26c
        pc = 0x69a25b; continue;
      case 0x69a25b:
        R.ecx = (0x1964) | 0; // 69a25b: mov ecx, 0x1964
        R.sub(R.m.u16(((R.eax + 0x6) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 69a260: cmp word ptr [eax + 6], cx
        if (!R.cL) { pc = 0x69a204; continue; } // 69a264: jge 0x69a204
        pc = 0x69a266; continue;
      case 0x69a266:
        R.m.w16(((R.eax + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 69a266: mov word ptr [eax + 6], cx
        pc = 0x69a204; continue; // 69a26a: jmp 0x69a204
      case 0x69a26c:
        R.ecx = (0x10b3) | 0; // 69a26c: mov ecx, 0x10b3
        R.sub(R.m.u16(((R.eax + 0x6) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 69a271: cmp word ptr [eax + 6], cx
        if (!R.cL) { pc = 0x69a204; continue; } // 69a275: jge 0x69a204
        pc = 0x69a277; continue;
      case 0x69a277:
        R.m.w16(((R.eax + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 69a277: mov word ptr [eax + 6], cx
        pc = 0x69a204; continue; // 69a27b: jmp 0x69a204
      case 0x69a27d:
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 69a27d: test ax, ax
        if (!R.cL) { pc = 0x69a287; continue; } // 69a280: jge 0x69a287
        pc = 0x69a282; continue;
      case 0x69a282:
        R.m.w16(((R.ecx) | 0) >>> 0, 0x0); // 69a282: mov word ptr [ecx], 0
        pc = 0x69a287; continue;
      case 0x69a287:
        R.eax = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 69a287: mov eax, dword ptr [ebp + 0xbf]
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 69a28d: mov ecx, dword ptr [esp + 0x48]
        R.push((R.eax >>> 0)); // 69a291: push eax
        R.push((R.ecx >>> 0)); // 69a292: push ecx
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 69a293: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 69a298: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69a29b: test eax, eax
        if (R.zf) { pc = 0x69a2ba; continue; } // 69a29d: je 0x69a2ba
        pc = 0x69a29f; continue;
      case 0x69a29f:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 69a29f: mov edx, dword ptr [ebx]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + R.edx + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69a2a1: mov ax, word ptr [edi + edx + 6]
        R.ecx = (((R.edi + R.edx + 0x6) | 0)) | 0; // 69a2a6: lea ecx, [edi + edx + 6]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1482, 16); // 69a2aa: cmp ax, 0x1482
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a2ae: movsx eax, ax
        if (R.cL) { pc = 0x69a2eb; continue; } // 69a2b1: jl 0x69a2eb
        pc = 0x69a2b3; continue;
      case 0x69a2b3:
        R.eax = (0x1482) | 0; // 69a2b3: mov eax, 0x1482
        pc = 0x69a2eb; continue; // 69a2b8: jmp 0x69a2eb
      case 0x69a2ba:
        R.eax = (R.m.u32(((R.ebp + 0xbf) | 0) >>> 0)) | 0; // 69a2ba: mov eax, dword ptr [ebp + 0xbf]
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 69a2c0: mov ecx, dword ptr [esp + 0x48]
        R.push((R.eax >>> 0)); // 69a2c4: push eax
        R.push((R.ecx >>> 0)); // 69a2c5: push ecx
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 69a2c6: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 69a2cb: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69a2ce: test eax, eax
        if (R.zf) { pc = 0x69a2ee; continue; } // 69a2d0: je 0x69a2ee
        pc = 0x69a2d2; continue;
      case 0x69a2d2:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 69a2d2: mov edx, dword ptr [ebx]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + R.edx + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69a2d4: mov ax, word ptr [edi + edx + 6]
        R.ecx = (((R.edi + R.edx + 0x6) | 0)) | 0; // 69a2d9: lea ecx, [edi + edx + 6]
        R.sub(((R.eax >>> 0) & 0xffff), 0x109a, 16); // 69a2dd: cmp ax, 0x109a
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a2e1: movsx eax, ax
        if (!R.cLE) { pc = 0x69a2eb; continue; } // 69a2e4: jg 0x69a2eb
        pc = 0x69a2e6; continue;
      case 0x69a2e6:
        R.eax = (0x109a) | 0; // 69a2e6: mov eax, 0x109a
        pc = 0x69a2eb; continue;
      case 0x69a2eb:
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 69a2eb: mov word ptr [ecx], ax
        pc = 0x69a2ee; continue;
      case 0x69a2ee:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 69a2ee: mov eax, dword ptr [ebx]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + R.eax + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69a2f0: mov cx, word ptr [edi + eax + 8]
        R.eax = (((R.edi + R.eax + 0x8) | 0)) | 0; // 69a2f5: lea eax, [edi + eax + 8]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 69a2f9: cmp cx, 0x2710
        if (R.cLE) { pc = 0x69a307; continue; } // 69a2fe: jle 0x69a307
        pc = 0x69a300; continue;
      case 0x69a300:
        R.m.w16(((R.eax) | 0) >>> 0, 0x2710); // 69a300: mov word ptr [eax], 0x2710
        pc = 0x69a311; continue; // 69a305: jmp 0x69a311
      case 0x69a307:
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 69a307: test cx, cx
        if (!R.cL) { pc = 0x69a311; continue; } // 69a30a: jge 0x69a311
        pc = 0x69a30c; continue;
      case 0x69a30c:
        R.m.w16(((R.eax) | 0) >>> 0, 0x0); // 69a30c: mov word ptr [eax], 0
        pc = 0x69a311; continue;
      case 0x69a311:
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 69a311: mov ecx, dword ptr [esp + 0x48]
        R.push((R.ebp >>> 0)); // 69a315: push ebp
        R.push((R.ecx >>> 0)); // 69a316: push ecx
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 69a317: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 69a31c: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69a31f: test eax, eax
        if (R.zf) { pc = 0x69a33e; continue; } // 69a321: je 0x69a33e
        pc = 0x69a323; continue;
      case 0x69a323:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 69a323: mov edx, dword ptr [ebx]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + R.edx + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69a325: mov ax, word ptr [edi + edx + 8]
        R.ecx = (((R.edi + R.edx + 0x8) | 0)) | 0; // 69a32a: lea ecx, [edi + edx + 8]
        R.sub(((R.eax >>> 0) & 0xffff), 0xbb8, 16); // 69a32e: cmp ax, 0xbb8
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a332: movsx eax, ax
        if (R.cL) { pc = 0x69a369; continue; } // 69a335: jl 0x69a369
        pc = 0x69a337; continue;
      case 0x69a337:
        R.eax = (0xbb8) | 0; // 69a337: mov eax, 0xbb8
        pc = 0x69a369; continue; // 69a33c: jmp 0x69a369
      case 0x69a33e:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 69a33e: mov eax, dword ptr [esp + 0x48]
        R.push((R.ebp >>> 0)); // 69a342: push ebp
        R.push((R.eax >>> 0)); // 69a343: push eax
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 69a344: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 69a349: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69a34c: test eax, eax
        if (R.zf) { pc = 0x69a36c; continue; } // 69a34e: je 0x69a36c
        pc = 0x69a350; continue;
      case 0x69a350:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 69a350: mov ecx, dword ptr [ebx]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + R.ecx + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69a352: mov ax, word ptr [edi + ecx + 8]
        R.ecx = (((R.edi + R.ecx + 0x8) | 0)) | 0; // 69a357: lea ecx, [edi + ecx + 8]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1b58, 16); // 69a35b: cmp ax, 0x1b58
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a35f: movsx eax, ax
        if (!R.cLE) { pc = 0x69a369; continue; } // 69a362: jg 0x69a369
        pc = 0x69a364; continue;
      case 0x69a364:
        R.eax = (0x1b58) | 0; // 69a364: mov eax, 0x1b58
        pc = 0x69a369; continue;
      case 0x69a369:
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 69a369: mov word ptr [ecx], ax
        pc = 0x69a36c; continue;
      case 0x69a36c:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 69a36c: mov edx, dword ptr [ebx]
        R.logic(R.m.u8(((R.edi + R.edx + 0x2) | 0) >>> 0) & 0xd, 8); // 69a36e: test byte ptr [edi + edx + 2], 0xd
        if (!R.zf) { pc = 0x69ab46; continue; } // 69a373: jne 0x69ab46
        pc = 0x69a379; continue;
      case 0x69a379:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 69a379: test si, si
        if (!R.cL) { pc = 0x69a3c3; continue; } // 69a37c: jge 0x69a3c3
        pc = 0x69a37e; continue;
      case 0x69a37e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69a37e: mov ax, word ptr [ebp + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1388, 16); // 69a385: cmp ax, 0x1388
        if (R.cLE) { pc = 0x69a3ab; continue; } // 69a389: jle 0x69a3ab
        pc = 0x69a38b; continue;
      case 0x69a38b:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a38b: movsx eax, ax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 69a38e: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 69a392: fild dword ptr [esp + 0x1c]
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a396: movsx ecx, si
        R.st[0] = 2500.0 / R.st[0]; // 69a399: fdivr qword ptr [0x9690b0]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 69a39f: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 69a3a3: fild dword ptr [esp + 0x1c]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 69a3a7: fmulp st(1)
        pc = 0x69a3bc; continue; // 69a3a9: jmp 0x69a3bc
      case 0x69a3ab:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a3ab: movsx edx, si
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 69a3ae: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 69a3b2: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.5; // 69a3b6: fmul qword ptr [0x968968]
        pc = 0x69a3bc; continue;
      case 0x69a3bc:
        R.ftol(); // 69a3bc: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 69a3c1: mov esi, eax
        pc = 0x69a3c3; continue;
      case 0x69a3c3:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 69a3c3: mov eax, dword ptr [esp + 0x40]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69a3c7: mov dx, word ptr [eax + 8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69a3cb: mov cx, word ptr [eax + 0xa]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69a3cf: mov ax, word ptr [eax + 0xc]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 69a3d3: mov dword ptr [esp + 0x1c], ecx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 69a3d7: mov dword ptr [esp + 0x4c], edx
        R.edi = (((R.esi + R.edx) | 0)) | 0; // 69a3db: lea edi, [esi + edx]
        R.edx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 69a3de: movsx edx, word ptr [ebp + 0x80]
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 69a3e5: add ecx, esi
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.eax >>> 0)); // 69a3e7: mov dword ptr [esp + 0x58], eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 69a3eb: mov dword ptr [esp + 0x2c], ecx
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 69a3ef: add esi, eax
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a3f1: movsx ecx, cx
        R.eax = (((R.edx + 0xbb8) | 0)) | 0; // 69a3f4: lea eax, [edx + 0xbb8]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 69a3fa: mov dword ptr [esp + 0x14], edi
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 69a3fe: cmp ecx, eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 69a400: mov dword ptr [esp + 0x30], esi
        if (R.cLE) { pc = 0x69a41d; continue; } // 69a404: jle 0x69a41d
        pc = 0x69a406; continue;
      case 0x69a406:
        R.sub((R.eax >>> 0), 0x2710, 32); // 69a406: cmp eax, 0x2710
        if (R.cLE) { pc = 0x69a417; continue; } // 69a40b: jle 0x69a417
        pc = 0x69a40d; continue;
      case 0x69a40d:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x2710); // 69a40d: mov dword ptr [esp + 0x2c], 0x2710
        pc = 0x69a438; continue; // 69a415: jmp 0x69a438
      case 0x69a417:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 69a417: mov dword ptr [esp + 0x2c], eax
        pc = 0x69a438; continue; // 69a41b: jmp 0x69a438
      case 0x69a41d:
        R.ebx = (((R.edx + -0xbb8) | 0)) | 0; // 69a41d: lea ebx, [edx - 0xbb8]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 69a423: cmp ecx, ebx
        if (!R.cL) { pc = 0x69a438; continue; } // 69a425: jge 0x69a438
        pc = 0x69a427; continue;
      case 0x69a427:
        R.sub((R.ebx >>> 0), 0x1, 32); // 69a427: cmp ebx, 1
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x1); // 69a42a: mov dword ptr [esp + 0x2c], 1
        if (R.cL) { pc = 0x69a438; continue; } // 69a432: jl 0x69a438
        pc = 0x69a434; continue;
      case 0x69a434:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 69a434: mov dword ptr [esp + 0x2c], ebx
        pc = 0x69a438; continue;
      case 0x69a438:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a438: movsx ecx, di
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 69a43b: cmp ecx, eax
        if (R.cLE) { pc = 0x69a450; continue; } // 69a43d: jle 0x69a450
        pc = 0x69a43f; continue;
      case 0x69a43f:
        R.sub((R.eax >>> 0), 0x2710, 32); // 69a43f: cmp eax, 0x2710
        if (R.cLE) { pc = 0x69a467; continue; } // 69a444: jle 0x69a467
        pc = 0x69a446; continue;
      case 0x69a446:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x2710); // 69a446: mov dword ptr [esp + 0x14], 0x2710
        pc = 0x69a46b; continue; // 69a44e: jmp 0x69a46b
      case 0x69a450:
        R.eax = (((R.edx + -0xbb8) | 0)) | 0; // 69a450: lea eax, [edx - 0xbb8]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 69a456: cmp ecx, eax
        if (!R.cL) { pc = 0x69a46b; continue; } // 69a458: jge 0x69a46b
        pc = 0x69a45a; continue;
      case 0x69a45a:
        R.sub((R.eax >>> 0), 0x1, 32); // 69a45a: cmp eax, 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x1); // 69a45d: mov dword ptr [esp + 0x14], 1
        if (R.cL) { pc = 0x69a46b; continue; } // 69a465: jl 0x69a46b
        pc = 0x69a467; continue;
      case 0x69a467:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 69a467: mov dword ptr [esp + 0x14], eax
        pc = 0x69a46b; continue;
      case 0x69a46b:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a46b: movsx ecx, si
        R.eax = (((R.edx + 0x3e8) | 0)) | 0; // 69a46e: lea eax, [edx + 0x3e8]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 69a474: cmp ecx, eax
        if (R.cLE) { pc = 0x69a48f; continue; } // 69a476: jle 0x69a48f
        pc = 0x69a478; continue;
      case 0x69a478:
        R.sub((R.eax >>> 0), 0x2710, 32); // 69a478: cmp eax, 0x2710
        if (R.cLE) { pc = 0x69a489; continue; } // 69a47d: jle 0x69a489
        pc = 0x69a47f; continue;
      case 0x69a47f:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x2710); // 69a47f: mov dword ptr [esp + 0x30], 0x2710
        pc = 0x69a4aa; continue; // 69a487: jmp 0x69a4aa
      case 0x69a489:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 69a489: mov dword ptr [esp + 0x30], eax
        pc = 0x69a4aa; continue; // 69a48d: jmp 0x69a4aa
      case 0x69a48f:
        R.edx = (R.add((R.edx >>> 0), 0xffffec78, 32)) | 0; // 69a48f: add edx, 0xffffec78
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 69a495: cmp ecx, edx
        if (!R.cL) { pc = 0x69a4aa; continue; } // 69a497: jge 0x69a4aa
        pc = 0x69a499; continue;
      case 0x69a499:
        R.sub((R.edx >>> 0), 0x1, 32); // 69a499: cmp edx, 1
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x1); // 69a49c: mov dword ptr [esp + 0x30], 1
        if (R.cL) { pc = 0x69a4aa; continue; } // 69a4a4: jl 0x69a4aa
        pc = 0x69a4a6; continue;
      case 0x69a4a6:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 69a4a6: mov dword ptr [esp + 0x30], edx
        pc = 0x69a4aa; continue;
      case 0x69a4aa:
        R.ecx = (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) << 16 >> 16)) | 0; // 69a4aa: movsx ecx, word ptr [esp + 0x1c]
        R.eax = (0x10624dd3) | 0; // 69a4af: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 69a4b4: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 69a4b6: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 69a4b9: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 69a4bb: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 69a4be: add edx, eax
        R.ecx = ((R.edx >>> 0)) | 0; // 69a4c0: mov ecx, edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0x10, 8)) & 0xff) << 0)) | 0; // 69a4c2: add cl, 0x10
        R.sub(((R.ecx >>> 0) & 0xff), 0x16, 8); // 69a4c5: cmp cl, 0x16
        if (!R.cL) { pc = 0x69a4cc; continue; } // 69a4c8: jge 0x69a4cc
        pc = 0x69a4ca; continue;
      case 0x69a4ca:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x16) & 0xff) << 0)) | 0; // 69a4ca: mov cl, 0x16
        pc = 0x69a4cc; continue;
      case 0x69a4cc:
        R.edx = (((R.m.u16(((R.esp + 0x4c) | 0) >>> 0)) << 16 >> 16)) | 0; // 69a4cc: movsx edx, word ptr [esp + 0x4c]
        R.eax = (0x10624dd3) | 0; // 69a4d1: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 69a4d6: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 69a4d8: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 69a4db: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 69a4dd: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 69a4e0: add edx, eax
        R.ebx = ((R.edx >>> 0)) | 0; // 69a4e2: mov ebx, edx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x10, 8)) & 0xff) << 0)) | 0; // 69a4e4: add bl, 0x10
        R.sub(((R.ebx >>> 0) & 0xff), 0x16, 8); // 69a4e7: cmp bl, 0x16
        if (!R.cL) { pc = 0x69a4ee; continue; } // 69a4ea: jge 0x69a4ee
        pc = 0x69a4ec; continue;
      case 0x69a4ec:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x16) & 0xff) << 0)) | 0; // 69a4ec: mov bl, 0x16
        pc = 0x69a4ee; continue;
      case 0x69a4ee:
        R.edx = (((R.m.u16(((R.esp + 0x58) | 0) >>> 0)) << 16 >> 16)) | 0; // 69a4ee: movsx edx, word ptr [esp + 0x58]
        R.eax = (0x10624dd3) | 0; // 69a4f3: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 69a4f8: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 69a4fa: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 69a4fd: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 69a4ff: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 69a502: add edx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x10, 8)) & 0xff) << 0)) | 0; // 69a504: add dl, 0x10
        R.sub(((R.edx >>> 0) & 0xff), 0x16, 8); // 69a507: cmp dl, 0x16
        R.m.w8(((R.esp + 0x3f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 69a50a: mov byte ptr [esp + 0x3f], dl
        if (!R.cL) { pc = 0x69a515; continue; } // 69a50e: jge 0x69a515
        pc = 0x69a510; continue;
      case 0x69a510:
        R.m.w8(((R.esp + 0x3f) | 0) >>> 0, 0x16); // 69a510: mov byte ptr [esp + 0x3f], 0x16
        pc = 0x69a515; continue;
      case 0x69a515:
        R.ebp = ((R.ebp & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 69a515: movsx bp, cl
        R.ebp = (R.sub((R.ebp >>> 0), 0x13, 32)) | 0; // 69a519: sub ebp, 0x13
        R.logic(((R.ebp >>> 0) & 0xffff) & ((R.ebp >>> 0) & 0xffff), 16); // 69a51c: test bp, bp
        if (!R.zf) { pc = 0x69a526; continue; } // 69a51f: jne 0x69a526
        pc = 0x69a521; continue;
      case 0x69a521:
        R.ebp = (0x1) | 0; // 69a521: mov ebp, 1
        pc = 0x69a526; continue;
      case 0x69a526:
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 69a526: mov esi, dword ptr [esp + 0x38]
        R.push((R.esi >>> 0)); // 69a52a: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69a52b: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69a530: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69a533: test eax, eax
        if (!R.zf) { pc = 0x69a564; continue; } // 69a535: jne 0x69a564
        pc = 0x69a537; continue;
      case 0x69a537:
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 69a537: mov edx, dword ptr [esp + 0x48]
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 69a53b: mov ecx, dword ptr [esi + 0x53]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edx + 0x1a) | 0) >>> 0), 32); // 69a53e: cmp ecx, dword ptr [edx + 0x1a]
        if (R.zf) { pc = 0x69a564; continue; } // 69a541: je 0x69a564
        pc = 0x69a543; continue;
      case 0x69a543:
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 69a543: movsx ecx, word ptr [esi + 0x80]
        R.eax = (0x10624dd3) | 0; // 69a54a: mov eax, 0x10624dd3
        R.edi = (0x17) | 0; // 69a54f: mov edi, 0x17
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 69a554: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 69a556: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 69a559: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 69a55b: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 69a55e: add edx, eax
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 69a560: sub edi, edx
        pc = 0x69a56b; continue; // 69a562: jmp 0x69a56b
      case 0x69a564:
        R.edi = ((R.edi & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 69a564: movsx di, bl
        R.edi = (R.sub((R.edi >>> 0), 0x13, 32)) | 0; // 69a568: sub edi, 0x13
        pc = 0x69a56b; continue;
      case 0x69a56b:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 69a56b: test di, di
        if (!R.zf) { pc = 0x69a575; continue; } // 69a56e: jne 0x69a575
        pc = 0x69a570; continue;
      case 0x69a570:
        R.edi = (0x1) | 0; // 69a570: mov edi, 1
        pc = 0x69a575; continue;
      case 0x69a575:
        R.push((R.esi >>> 0)); // 69a575: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69a576: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69a57b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69a57e: test eax, eax
        if (R.zf) { pc = 0x69a58d; continue; } // 69a580: je 0x69a58d
        pc = 0x69a582; continue;
      case 0x69a582:
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.esp + 0x3f) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 69a582: movsx si, byte ptr [esp + 0x3f]
        R.esi = (R.sub((R.esi >>> 0), 0x13, 32)) | 0; // 69a588: sub esi, 0x13
        pc = 0x69a5b0; continue; // 69a58b: jmp 0x69a5b0
      case 0x69a58d:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 69a58d: mov ecx, dword ptr [esp + 0x38]
        R.eax = (0x10624dd3) | 0; // 69a591: mov eax, 0x10624dd3
        R.esi = (0x17) | 0; // 69a596: mov esi, 0x17
        R.ecx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 69a59b: movsx ecx, word ptr [ecx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 69a5a2: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 69a5a4: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 69a5a7: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 69a5a9: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 69a5ac: add edx, eax
        R.esi = (R.sub((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 69a5ae: sub esi, edx
        pc = 0x69a5b0; continue;
      case 0x69a5b0:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 69a5b0: test si, si
        if (!R.zf) { pc = 0x69a5ba; continue; } // 69a5b3: jne 0x69a5ba
        pc = 0x69a5b5; continue;
      case 0x69a5b5:
        R.esi = (0x1) | 0; // 69a5b5: mov esi, 1
        pc = 0x69a5ba; continue;
      case 0x69a5ba:
        R.ebx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 69a5ba: mov ebx, dword ptr [esp + 0x40]
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a5be: movsx ecx, bp
        R.edx = (((R.m.u16(((R.ebx + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 69a5c1: movsx edx, word ptr [ebx + 0xa]
        R.eax = (((R.ecx + -0x1) | 0)) | 0; // 69a5c5: lea eax, [ecx - 1]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 69a5c8: mov dword ptr [esp + 0x48], edx
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 69a5cc: imul eax, edx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 69a5cf: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * 0.0001; // 69a5d3: fmul qword ptr [0x96a5c0]
        R.st[0] = 2.0 - R.st[0]; // 69a5d9: fsubr qword ptr [0x968950]
        R.m.wf32(((R.esp + 0x40) | 0) >>> 0, R.st[0]); R.fpop(); // 69a5df: fstp dword ptr [esp + 0x40]
        R.edx = (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) << 16 >> 16)) | 0; // 69a5e3: movsx edx, word ptr [esp + 0x2c]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 69a5e8: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 69a5ea: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 69a5eb: idiv ecx
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a5ed: movsx ecx, di
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ebx + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69a5f0: mov di, word ptr [ebx + 8]
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a5f4: movsx edx, di
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.edx >>> 0)); // 69a5f7: mov dword ptr [esp + 0x58], edx
        R.fpush(R.m.s32(((R.esp + 0x58) | 0) >>> 0)); // 69a5fb: fild dword ptr [esp + 0x58]
        R.st[0] = R.st[0] * 0.0001; // 69a5ff: fmul qword ptr [0x96a5c0]
        R.st[0] = 2.0 - R.st[0]; // 69a605: fsubr qword ptr [0x968950]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 69a60b: fstp dword ptr [esp + 0x1c]
        R.ebp = ((R.eax >>> 0)) | 0; // 69a60f: mov ebp, eax
        R.eax = (((R.ecx + -0x1) | 0)) | 0; // 69a611: lea eax, [ecx - 1]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 69a614: imul eax, edx
        R.edx = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 69a617: movsx edx, word ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 69a61c: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 69a61e: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 69a61f: idiv ecx
        R.edx = (((R.m.u16(((R.ebx + 0xc) | 0) >>> 0)) << 16 >> 16)) | 0; // 69a621: movsx edx, word ptr [ebx + 0xc]
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a625: movsx ecx, si
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 69a628: mov dword ptr [esp + 0x4c], edx
        R.fpush(R.m.s32(((R.esp + 0x4c) | 0) >>> 0)); // 69a62c: fild dword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * 0.0001; // 69a630: fmul qword ptr [0x96a5c0]
        R.st[0] = 2.0 - R.st[0]; // 69a636: fsubr qword ptr [0x968950]
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 69a63c: fild dword ptr [esp + 0x48]
        R.m.wf32(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 69a640: fstp dword ptr [esp + 0x2c]
        R.fpush(R.f32(((R.esp + 0x40) | 0))); // 69a644: fld dword ptr [esp + 0x40]
        R.st[0] = R.st[0] * 250.0; // 69a648: fmul dword ptr [0x96d210]
        R.st[0] = R.f32(((R.esp + 0x2c) | 0)) - R.st[0]; // 69a64e: fsubr dword ptr [esp + 0x2c]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 69a652: mov dword ptr [esp + 0x14], eax
        R.eax = (((R.ecx + -0x1) | 0)) | 0; // 69a656: lea eax, [ecx - 1]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 69a659: imul eax, edx
        R.edx = (((R.m.u16(((R.esp + 0x30) | 0) >>> 0)) << 16 >> 16)) | 0; // 69a65c: movsx edx, word ptr [esp + 0x30]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 69a661: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 69a663: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 69a664: idiv ecx
        R.esi = ((R.eax >>> 0)) | 0; // 69a666: mov esi, eax
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a668: movsx eax, bp
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 69a66b: mov dword ptr [esp + 0x30], eax
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 69a66f: fild dword ptr [esp + 0x30]
        R.m.wf32(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 69a673: fstp dword ptr [esp + 0x30]
        R.fcom(R.st[0], R.f32(((R.esp + 0x30) | 0))); // 69a677: fcom dword ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69a67b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 69a67d: test ah, 0x41
        if (R.zf) { pc = 0x69a6a3; continue; } // 69a680: je 0x69a6a3
        pc = 0x69a682; continue;
      case 0x69a682:
        R.fpop(); // 69a682: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x40) | 0))); // 69a684: fld dword ptr [esp + 0x40]
        R.st[0] = R.st[0] * 300.0; // 69a688: fmul dword ptr [0x96d20c]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x2c) | 0)); // 69a68e: fadd dword ptr [esp + 0x2c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x30) | 0))); // 69a692: fcom dword ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69a696: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 69a698: test ah, 1
        if (!R.zf) { pc = 0x69a6a3; continue; } // 69a69b: jne 0x69a6a3
        pc = 0x69a69d; continue;
      case 0x69a69d:
        R.fpop(); // 69a69d: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x30) | 0))); // 69a69f: fld dword ptr [esp + 0x30]
        pc = 0x69a6a3; continue;
      case 0x69a6a3:
        R.ftol(); // 69a6a3: call 0x945640
        R.fpush(R.m.s32(((R.esp + 0x58) | 0) >>> 0)); // 69a6a8: fild dword ptr [esp + 0x58]
        R.ecx = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 69a6ac: movsx ecx, word ptr [esp + 0x14]
        R.m.wf32(((R.esp + 0x40) | 0) >>> 0, R.st[0]); R.fpop(); // 69a6b1: fstp dword ptr [esp + 0x40]
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 69a6b5: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 250.0; // 69a6b9: fmul dword ptr [0x96d210]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 69a6bf: mov dword ptr [esp + 0x30], ecx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 69a6c3: mov dword ptr [esp + 0x2c], eax
        R.st[0] = R.f32(((R.esp + 0x40) | 0)) - R.st[0]; // 69a6c7: fsubr dword ptr [esp + 0x40]
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 69a6cb: fild dword ptr [esp + 0x30]
        R.m.wf32(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 69a6cf: fstp dword ptr [esp + 0x30]
        R.fcom(R.st[0], R.f32(((R.esp + 0x30) | 0))); // 69a6d3: fcom dword ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69a6d7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 69a6d9: test ah, 0x41
        if (R.zf) { pc = 0x69a6ff; continue; } // 69a6dc: je 0x69a6ff
        pc = 0x69a6de; continue;
      case 0x69a6de:
        R.fpop(); // 69a6de: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 69a6e0: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 375.0; // 69a6e4: fmul dword ptr [0x96d208]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x40) | 0)); // 69a6ea: fadd dword ptr [esp + 0x40]
        R.fcom(R.st[0], R.f32(((R.esp + 0x30) | 0))); // 69a6ee: fcom dword ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69a6f2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 69a6f4: test ah, 1
        if (!R.zf) { pc = 0x69a6ff; continue; } // 69a6f7: jne 0x69a6ff
        pc = 0x69a6f9; continue;
      case 0x69a6f9:
        R.fpop(); // 69a6f9: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x30) | 0))); // 69a6fb: fld dword ptr [esp + 0x30]
        pc = 0x69a6ff; continue;
      case 0x69a6ff:
        R.ftol(); // 69a6ff: call 0x945640
        R.fpush(R.m.s32(((R.esp + 0x4c) | 0) >>> 0)); // 69a704: fild dword ptr [esp + 0x4c]
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a708: movsx edx, si
        R.m.wf32(((R.esp + 0x40) | 0) >>> 0, R.st[0]); R.fpop(); // 69a70b: fstp dword ptr [esp + 0x40]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 69a70f: mov dword ptr [esp + 0x30], edx
        R.ebp = ((R.eax >>> 0)) | 0; // 69a713: mov ebp, eax
        R.st[0] = R.st[0] * 500.0; // 69a715: fmul dword ptr [0x96d1a8]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 69a71b: fstp dword ptr [esp + 0x1c]
        R.fpush(R.f32(((R.esp + 0x40) | 0))); // 69a71f: fld dword ptr [esp + 0x40]
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x1c) | 0)); // 69a723: fsub dword ptr [esp + 0x1c]
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 69a727: fild dword ptr [esp + 0x30]
        R.m.wf32(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 69a72b: fstp dword ptr [esp + 0x30]
        R.fcom(R.st[0], R.f32(((R.esp + 0x30) | 0))); // 69a72f: fcom dword ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69a733: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 69a735: test ah, 0x41
        if (R.zf) { pc = 0x69a755; continue; } // 69a738: je 0x69a755
        pc = 0x69a73a; continue;
      case 0x69a73a:
        R.fpop(); // 69a73a: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 69a73c: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x40) | 0)); // 69a740: fadd dword ptr [esp + 0x40]
        R.fcom(R.st[0], R.f32(((R.esp + 0x30) | 0))); // 69a744: fcom dword ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69a748: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 69a74a: test ah, 1
        if (!R.zf) { pc = 0x69a755; continue; } // 69a74d: jne 0x69a755
        pc = 0x69a74f; continue;
      case 0x69a74f:
        R.fpop(); // 69a74f: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x30) | 0))); // 69a751: fld dword ptr [esp + 0x30]
        pc = 0x69a755; continue;
      case 0x69a755:
        R.ftol(); // 69a755: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 69a75a: mov esi, eax
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 69a75c: mov eax, dword ptr [esp + 0x38]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69a760: mov cx, word ptr [eax + 0x80]
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 69a767: mov eax, dword ptr [eax + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69a76a: test eax, eax
        if (R.zf) { pc = 0x69a783; continue; } // 69a76c: je 0x69a783
        pc = 0x69a76e; continue;
      case 0x69a76e:
        R.eax = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 69a76e: movsx eax, word ptr [eax + 0x69]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a772: movsx ecx, cx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 69a775: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 69a778: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 69a77b: shl eax, 1
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 69a77d: cmp eax, ecx
        if (R.cLE) { pc = 0x69a783; continue; } // 69a77f: jle 0x69a783
        pc = 0x69a781; continue;
      case 0x69a781:
        R.ecx = ((R.eax >>> 0)) | 0; // 69a781: mov ecx, eax
        pc = 0x69a783; continue;
      case 0x69a783:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1388, 16); // 69a783: cmp cx, 0x1388
        if (!R.cL) { pc = 0x69a791; continue; } // 69a788: jge 0x69a791
        pc = 0x69a78a; continue;
      case 0x69a78a:
        R.eax = (0x1388) | 0; // 69a78a: mov eax, 0x1388
        pc = 0x69a79f; continue; // 69a78f: jmp 0x69a79f
      case 0x69a791:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 69a791: cmp cx, 0x2710
        R.eax = (0x2710) | 0; // 69a796: mov eax, 0x2710
        if (!R.cLE) { pc = 0x69a79f; continue; } // 69a79b: jg 0x69a79f
        pc = 0x69a79d; continue;
      case 0x69a79d:
        R.eax = ((R.ecx >>> 0)) | 0; // 69a79d: mov eax, ecx
        pc = 0x69a79f; continue;
      case 0x69a79f:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 69a79f: cmp ax, di
        if (!R.cLE) { pc = 0x69a7a6; continue; } // 69a7a2: jg 0x69a7a6
        pc = 0x69a7a4; continue;
      case 0x69a7a4:
        R.eax = ((R.edi >>> 0)) | 0; // 69a7a4: mov eax, edi
        pc = 0x69a7a6; continue;
      case 0x69a7a6:
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 69a7a6: cmp bp, ax
        if (R.cLE) { pc = 0x69a7ad; continue; } // 69a7a9: jle 0x69a7ad
        pc = 0x69a7ab; continue;
      case 0x69a7ab:
        R.ebp = ((R.eax >>> 0)) | 0; // 69a7ab: mov ebp, eax
        pc = 0x69a7ad; continue;
      case 0x69a7ad:
        R.edi = (0x1) | 0; // 69a7ad: mov edi, 1
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 69a7b2: cmp bp, di
        if (!R.cL) { pc = 0x69a7b9; continue; } // 69a7b5: jge 0x69a7b9
        pc = 0x69a7b7; continue;
      case 0x69a7b7:
        R.ebp = ((R.edi >>> 0)) | 0; // 69a7b7: mov ebp, edi
        pc = 0x69a7b9; continue;
      case 0x69a7b9:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1388, 16); // 69a7b9: cmp cx, 0x1388
        if (!R.cL) { pc = 0x69a7c7; continue; } // 69a7be: jge 0x69a7c7
        pc = 0x69a7c0; continue;
      case 0x69a7c0:
        R.eax = (0x1388) | 0; // 69a7c0: mov eax, 0x1388
        pc = 0x69a7d5; continue; // 69a7c5: jmp 0x69a7d5
      case 0x69a7c7:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 69a7c7: cmp cx, 0x2710
        R.eax = (0x2710) | 0; // 69a7cc: mov eax, 0x2710
        if (!R.cLE) { pc = 0x69a7d5; continue; } // 69a7d1: jg 0x69a7d5
        pc = 0x69a7d3; continue;
      case 0x69a7d3:
        R.eax = ((R.ecx >>> 0)) | 0; // 69a7d3: mov eax, ecx
        pc = 0x69a7d5; continue;
      case 0x69a7d5:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebx + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69a7d5: mov dx, word ptr [ebx + 0xa]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 69a7d9: cmp ax, dx
        if (!R.cLE) { pc = 0x69a7e0; continue; } // 69a7dc: jg 0x69a7e0
        pc = 0x69a7de; continue;
      case 0x69a7de:
        R.eax = ((R.edx >>> 0)) | 0; // 69a7de: mov eax, edx
        pc = 0x69a7e0; continue;
      case 0x69a7e0:
        R.sub(R.m.u16(((R.esp + 0x2c) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 69a7e0: cmp word ptr [esp + 0x2c], ax
        if (R.cLE) { pc = 0x69a7eb; continue; } // 69a7e5: jle 0x69a7eb
        pc = 0x69a7e7; continue;
      case 0x69a7e7:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 69a7e7: mov dword ptr [esp + 0x2c], eax
        pc = 0x69a7eb; continue;
      case 0x69a7eb:
        R.sub(R.m.u16(((R.esp + 0x2c) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 69a7eb: cmp word ptr [esp + 0x2c], di
        if (!R.cL) { pc = 0x69a7f6; continue; } // 69a7f0: jge 0x69a7f6
        pc = 0x69a7f2; continue;
      case 0x69a7f2:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 69a7f2: mov dword ptr [esp + 0x2c], edi
        pc = 0x69a7f6; continue;
      case 0x69a7f6:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a7f6: movsx eax, cx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 69a7f9: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 69a7fd: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.6666666666666666; // 69a801: fmul qword ptr [0x96a670]
        R.fpush(3000.0); // 69a807: fld qword ptr [0x96d200]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 69a80d: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69a80f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 69a811: test ah, 0x41
        if (!R.zf) { pc = 0x69a820; continue; } // 69a814: jne 0x69a820
        pc = 0x69a816; continue;
      case 0x69a816:
        R.fpop(); // 69a816: fstp st(0)
        R.fpush(3000.0); // 69a818: fld qword ptr [0x96d200]
        pc = 0x69a837; continue; // 69a81e: jmp 0x69a837
      case 0x69a820:
        R.fpush(10000.0); // 69a820: fld qword ptr [0x968910]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 69a826: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69a828: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 69a82a: test ah, 1
        if (R.zf) { pc = 0x69a837; continue; } // 69a82d: je 0x69a837
        pc = 0x69a82f; continue;
      case 0x69a82f:
        R.fpop(); // 69a82f: fstp st(0)
        R.fpush(10000.0); // 69a831: fld qword ptr [0x968910]
        pc = 0x69a837; continue;
      case 0x69a837:
        R.ftol(); // 69a837: call 0x945640
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69a83c: mov cx, word ptr [ebx + 0xc]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 69a840: cmp ax, cx
        if (!R.cLE) { pc = 0x69a847; continue; } // 69a843: jg 0x69a847
        pc = 0x69a845; continue;
      case 0x69a845:
        R.eax = ((R.ecx >>> 0)) | 0; // 69a845: mov eax, ecx
        pc = 0x69a847; continue;
      case 0x69a847:
        R.sub(((R.esi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 69a847: cmp si, ax
        if (R.cLE) { pc = 0x69a84e; continue; } // 69a84a: jle 0x69a84e
        pc = 0x69a84c; continue;
      case 0x69a84c:
        R.esi = ((R.eax >>> 0)) | 0; // 69a84c: mov esi, eax
        pc = 0x69a84e; continue;
      case 0x69a84e:
        R.sub(((R.esi >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 69a84e: cmp si, di
        if (!R.cL) { pc = 0x69a855; continue; } // 69a851: jge 0x69a855
        pc = 0x69a853; continue;
      case 0x69a853:
        R.esi = ((R.edi >>> 0)) | 0; // 69a853: mov esi, edi
        pc = 0x69a855; continue;
      case 0x69a855:
        R.eax = (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) << 16 >> 16)) | 0; // 69a855: movsx eax, word ptr [esp + 0x2c]
        R.edx = R.eax < 0 ? -1 : 0; // 69a85a: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 69a85b: sub eax, edx
        R.ecx = ((R.eax >>> 0)) | 0; // 69a85d: mov ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 69a85f: mov eax, dword ptr [esp + 0x48]
        R.edx = R.eax < 0 ? -1 : 0; // 69a863: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 69a864: sub eax, edx
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 69a866: sar ecx, 1
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 69a868: sar eax, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 69a86a: add ecx, eax
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a86c: movsx eax, bp
        R.edx = R.eax < 0 ? -1 : 0; // 69a86f: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 69a870: sub eax, edx
        R.m.w16(((R.ebx + 0xa) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 69a872: mov word ptr [ebx + 0xa], cx
        R.ecx = ((R.eax >>> 0)) | 0; // 69a876: mov ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 69a878: mov eax, dword ptr [esp + 0x58]
        R.edx = R.eax < 0 ? -1 : 0; // 69a87c: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 69a87d: sub eax, edx
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 69a87f: sar ecx, 1
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 69a881: sar eax, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 69a883: add ecx, eax
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69a885: movsx eax, si
        R.edx = R.eax < 0 ? -1 : 0; // 69a888: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 69a889: sub eax, edx
        R.m.w16(((R.ebx + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 69a88b: mov word ptr [ebx + 8], cx
        R.ecx = ((R.eax >>> 0)) | 0; // 69a88f: mov ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 69a891: mov eax, dword ptr [esp + 0x4c]
        R.edx = R.eax < 0 ? -1 : 0; // 69a895: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 69a896: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 69a898: mov edx, dword ptr [esp + 0x38]
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 69a89c: sar ecx, 1
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 69a89e: sar eax, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 69a8a0: add ecx, eax
        R.push((R.edx >>> 0)); // 69a8a2: push edx
        R.m.w16(((R.ebx + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 69a8a3: mov word ptr [ebx + 0xc], cx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69a8a7: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69a8ac: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69a8af: test eax, eax
        if (!R.zf) { pc = 0x69ab46; continue; } // 69a8b1: jne 0x69ab46
        pc = 0x69a8b7; continue;
      case 0x69a8b7:
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 69a8b7: mov esi, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 69a8bb: mov ecx, dword ptr [0xae2a38]
        R.push((R.esi >>> 0)); // 69a8c1: push esi
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 69a8c2: call 0x5a0590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69a8c7: test eax, eax
        if (R.zf) { pc = 0x69ab15; continue; } // 69a8c9: je 0x69ab15
        pc = 0x69a8cf; continue;
      case 0x69a8cf:
        R.ecx = ((R.eax >>> 0)) | 0; // 69a8cf: mov ecx, eax
        R.call(0x5986b0, { n: 0, thisEcx: true, calleeClean: false }); // 69a8d1: call 0x5986b0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 69a8d6: movsx eax, al
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 69a8d9: add eax, 2
        R.sub((R.eax >>> 0), 0x4, 32); // 69a8dc: cmp eax, 4
        if (!R.cBE) { pc = 0x69aaac; continue; } // 69a8df: ja 0x69aaac
        pc = 0x69a8e5; continue;
      case 0x69a8e5:
        pc = [0x69aa5e, 0x69a9f2, 0x69a996, 0x69a941, 0x69a8ec][R.eax >>> 0]; continue; // 69a8e5: jmp dword ptr [eax*4 + 0x69ab80]
      case 0x69a8ec:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 69a8ec: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69a8f0: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69a8f2: mov eax, dword ptr [edx]
        R.edi = (((R.ecx + R.ecx * 8) | 0)) | 0; // 69a8f4: lea edi, [ecx + ecx*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 69a8f7: add ecx, eax
        R.sub(R.m.u8(((R.ecx + R.edi * 8 + 0x1) | 0) >>> 0), 0x2, 8); // 69a8f9: cmp byte ptr [ecx + edi*8 + 1], 2
        if (!R.cL) { pc = 0x69ab1f; continue; } // 69a8fe: jge 0x69ab1f
        pc = 0x69a904; continue;
      case 0x69a904:
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0xdac, 16); // 69a904: cmp word ptr [esi + 0x80], 0xdac
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 69a90d: mov ecx, dword ptr [esp + 0x10]
        if (!R.cL) { pc = 0x69a92a; continue; } // 69a911: jge 0x69a92a
        pc = 0x69a913; continue;
      case 0x69a913:
        R.m.w16(((R.eax + R.ecx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0x23, 16)); // 69a913: add word ptr [eax + ecx + 6], 0x23
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69a919: mov eax, dword ptr [edx]
        R.m.w16(((R.ecx + R.eax + 0x10) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.eax + 0x10) | 0) >>> 0), 0x23, 16)); // 69a91b: add word ptr [ecx + eax + 0x10], 0x23
        R.eax = (((R.ecx + R.eax + 0x10) | 0)) | 0; // 69a921: lea eax, [ecx + eax + 0x10]
        pc = 0x69ab23; continue; // 69a925: jmp 0x69ab23
      case 0x69a92a:
        R.m.w16(((R.eax + R.ecx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0xf, 16)); // 69a92a: add word ptr [eax + ecx + 6], 0xf
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69a930: mov eax, dword ptr [edx]
        R.m.w16(((R.ecx + R.eax + 0x10) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.eax + 0x10) | 0) >>> 0), 0xf, 16)); // 69a932: add word ptr [ecx + eax + 0x10], 0xf
        R.eax = (((R.ecx + R.eax + 0x10) | 0)) | 0; // 69a938: lea eax, [ecx + eax + 0x10]
        pc = 0x69ab23; continue; // 69a93c: jmp 0x69ab23
      case 0x69a941:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 69a941: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69a945: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69a947: mov eax, dword ptr [edx]
        R.edi = (((R.ecx + R.ecx * 8) | 0)) | 0; // 69a949: lea edi, [ecx + ecx*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 69a94c: add ecx, eax
        R.sub(R.m.u8(((R.ecx + R.edi * 8 + 0x1) | 0) >>> 0), 0x1, 8); // 69a94e: cmp byte ptr [ecx + edi*8 + 1], 1
        if (!R.cL) { pc = 0x69ab1f; continue; } // 69a953: jge 0x69ab1f
        pc = 0x69a959; continue;
      case 0x69a959:
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0xdac, 16); // 69a959: cmp word ptr [esi + 0x80], 0xdac
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 69a962: mov ecx, dword ptr [esp + 0x10]
        if (!R.cL) { pc = 0x69a97f; continue; } // 69a966: jge 0x69a97f
        pc = 0x69a968; continue;
      case 0x69a968:
        R.m.w16(((R.eax + R.ecx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0x1e, 16)); // 69a968: add word ptr [eax + ecx + 6], 0x1e
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69a96e: mov eax, dword ptr [edx]
        R.m.w16(((R.ecx + R.eax + 0x10) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.eax + 0x10) | 0) >>> 0), 0x1e, 16)); // 69a970: add word ptr [ecx + eax + 0x10], 0x1e
        R.eax = (((R.ecx + R.eax + 0x10) | 0)) | 0; // 69a976: lea eax, [ecx + eax + 0x10]
        pc = 0x69ab23; continue; // 69a97a: jmp 0x69ab23
      case 0x69a97f:
        R.m.w16(((R.eax + R.ecx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0xa, 16)); // 69a97f: add word ptr [eax + ecx + 6], 0xa
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69a985: mov eax, dword ptr [edx]
        R.m.w16(((R.ecx + R.eax + 0x10) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.eax + 0x10) | 0) >>> 0), 0xa, 16)); // 69a987: add word ptr [ecx + eax + 0x10], 0xa
        R.eax = (((R.ecx + R.eax + 0x10) | 0)) | 0; // 69a98d: lea eax, [ecx + eax + 0x10]
        pc = 0x69ab23; continue; // 69a991: jmp 0x69ab23
      case 0x69a996:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 69a996: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69a99a: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69a99c: mov eax, dword ptr [edx]
        R.edi = (((R.ecx + R.ecx * 8) | 0)) | 0; // 69a99e: lea edi, [ecx + ecx*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 69a9a1: add ecx, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edi * 8 + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69a9a3: mov cl, byte ptr [ecx + edi*8 + 1]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 69a9a7: test cl, cl
        if (!R.cL) { pc = 0x69a9d1; continue; } // 69a9a9: jge 0x69a9d1
        pc = 0x69a9ab; continue;
      case 0x69a9ab:
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0xdac, 16); // 69a9ab: cmp word ptr [esi + 0x80], 0xdac
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 69a9b4: mov ecx, dword ptr [esp + 0x10]
        if (!R.cL) { pc = 0x69aa0b; continue; } // 69a9b8: jge 0x69aa0b
        pc = 0x69a9ba; continue;
      case 0x69a9ba:
        R.m.w16(((R.eax + R.ecx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0x19, 16)); // 69a9ba: add word ptr [eax + ecx + 6], 0x19
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69a9c0: mov eax, dword ptr [edx]
        R.m.w16(((R.ecx + R.eax + 0x10) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.eax + 0x10) | 0) >>> 0), 0x19, 16)); // 69a9c2: add word ptr [ecx + eax + 0x10], 0x19
        R.eax = (((R.ecx + R.eax + 0x10) | 0)) | 0; // 69a9c8: lea eax, [ecx + eax + 0x10]
        pc = 0x69ab23; continue; // 69a9cc: jmp 0x69ab23
      case 0x69a9d1:
        if (R.cLE) { pc = 0x69ab1f; continue; } // 69a9d1: jle 0x69ab1f
        pc = 0x69a9d7; continue;
      case 0x69a9d7:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 69a9d7: mov ecx, dword ptr [esp + 0x10]
        R.m.w16(((R.eax + R.ecx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0xfffb, 16)); // 69a9db: add word ptr [eax + ecx + 6], -5
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69a9e1: mov eax, dword ptr [edx]
        R.m.w16(((R.ecx + R.eax + 0x10) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.eax + 0x10) | 0) >>> 0), 0xfffb, 16)); // 69a9e3: add word ptr [ecx + eax + 0x10], -5
        R.eax = (((R.ecx + R.eax + 0x10) | 0)) | 0; // 69a9e9: lea eax, [ecx + eax + 0x10]
        pc = 0x69ab23; continue; // 69a9ed: jmp 0x69ab23
      case 0x69a9f2:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 69a9f2: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69a9f6: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69a9f8: mov eax, dword ptr [edx]
        R.edi = (((R.ecx + R.ecx * 8) | 0)) | 0; // 69a9fa: lea edi, [ecx + ecx*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 69a9fd: add ecx, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edi * 8 + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69a9ff: mov bl, byte ptr [ecx + edi*8 + 1]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 69aa03: test bl, bl
        if (!R.cL) { pc = 0x69aa22; continue; } // 69aa05: jge 0x69aa22
        pc = 0x69aa07; continue;
      case 0x69aa07:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 69aa07: mov ecx, dword ptr [esp + 0x10]
        pc = 0x69aa0b; continue;
      case 0x69aa0b:
        R.m.w16(((R.eax + R.ecx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0x5, 16)); // 69aa0b: add word ptr [eax + ecx + 6], 5
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69aa11: mov eax, dword ptr [edx]
        R.m.w16(((R.ecx + R.eax + 0x10) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.eax + 0x10) | 0) >>> 0), 0x5, 16)); // 69aa13: add word ptr [ecx + eax + 0x10], 5
        R.eax = (((R.ecx + R.eax + 0x10) | 0)) | 0; // 69aa19: lea eax, [ecx + eax + 0x10]
        pc = 0x69ab23; continue; // 69aa1d: jmp 0x69ab23
      case 0x69aa22:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x82) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69aa22: mov cl, byte ptr [esi + 0x82]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 69aa28: test cl, cl
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 69aa2a: mov ecx, dword ptr [esp + 0x10]
        if (R.zf) { pc = 0x69aa47; continue; } // 69aa2e: je 0x69aa47
        pc = 0x69aa30; continue;
      case 0x69aa30:
        R.m.w16(((R.eax + R.ecx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0xffce, 16)); // 69aa30: add word ptr [eax + ecx + 6], -0x32
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69aa36: mov eax, dword ptr [edx]
        R.m.w16(((R.ecx + R.eax + 0x10) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.eax + 0x10) | 0) >>> 0), 0xff83, 16)); // 69aa38: add word ptr [ecx + eax + 0x10], -0x7d
        R.eax = (((R.ecx + R.eax + 0x10) | 0)) | 0; // 69aa3e: lea eax, [ecx + eax + 0x10]
        pc = 0x69ab23; continue; // 69aa42: jmp 0x69ab23
      case 0x69aa47:
        R.m.w16(((R.eax + R.ecx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0xffe7, 16)); // 69aa47: add word ptr [eax + ecx + 6], -0x19
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69aa4d: mov eax, dword ptr [edx]
        R.m.w16(((R.ecx + R.eax + 0x10) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.eax + 0x10) | 0) >>> 0), 0xffce, 16)); // 69aa4f: add word ptr [ecx + eax + 0x10], -0x32
        R.eax = (((R.ecx + R.eax + 0x10) | 0)) | 0; // 69aa55: lea eax, [ecx + eax + 0x10]
        pc = 0x69ab23; continue; // 69aa59: jmp 0x69ab23
      case 0x69aa5e:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 69aa5e: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69aa62: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69aa64: mov eax, dword ptr [edx]
        R.edi = (((R.ecx + R.ecx * 8) | 0)) | 0; // 69aa66: lea edi, [ecx + ecx*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 69aa69: add ecx, eax
        R.sub(R.m.u8(((R.ecx + R.edi * 8 + 0x1) | 0) >>> 0), 0xfe, 8); // 69aa6b: cmp byte ptr [ecx + edi*8 + 1], 0xfe
        if (R.zf) { pc = 0x69aa07; continue; } // 69aa70: je 0x69aa07
        pc = 0x69aa72; continue;
      case 0x69aa72:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x82) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69aa72: mov cl, byte ptr [esi + 0x82]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 69aa78: test cl, cl
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 69aa7a: mov ecx, dword ptr [esp + 0x10]
        if (R.zf) { pc = 0x69aa98; continue; } // 69aa7e: je 0x69aa98
        pc = 0x69aa80; continue;
      case 0x69aa80:
        R.m.w16(((R.eax + R.ecx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0xffb5, 16)); // 69aa80: add word ptr [eax + ecx + 6], -0x4b
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69aa86: mov eax, dword ptr [edx]
        R.m.w16(((R.ecx + R.eax + 0x10) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.eax + 0x10) | 0) >>> 0), 0xff51, 16)); // 69aa88: add word ptr [ecx + eax + 0x10], 0xff51
        R.eax = (((R.ecx + R.eax + 0x10) | 0)) | 0; // 69aa8f: lea eax, [ecx + eax + 0x10]
        pc = 0x69ab23; continue; // 69aa93: jmp 0x69ab23
      case 0x69aa98:
        R.m.w16(((R.eax + R.ecx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0xffce, 16)); // 69aa98: add word ptr [eax + ecx + 6], -0x32
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69aa9e: mov eax, dword ptr [edx]
        R.m.w16(((R.ecx + R.eax + 0x10) | 0) >>> 0, R.add(R.m.u16(((R.ecx + R.eax + 0x10) | 0) >>> 0), 0xffb5, 16)); // 69aaa0: add word ptr [ecx + eax + 0x10], -0x4b
        R.eax = (((R.ecx + R.eax + 0x10) | 0)) | 0; // 69aaa6: lea eax, [ecx + eax + 0x10]
        pc = 0x69ab23; continue; // 69aaaa: jmp 0x69ab23
      case 0x69aaac:
        R.ecx = (((R.esp + 0xd0) | 0)) | 0; // 69aaac: lea ecx, [esp + 0xd0]
        R.edx = (((R.esp + 0x1d0) | 0)) | 0; // 69aab3: lea edx, [esp + 0x1d0]
        R.push((R.ecx >>> 0)); // 69aaba: push ecx
        R.push((R.edx >>> 0)); // 69aabb: push edx
        R.push(0x0); // 69aabc: push 0
        R.push(0x0); // 69aabe: push 0
        R.push(0x9f18a4); // 69aac0: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 69aac5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69aaca: add esp, 0x14
        R.eax = (((R.esp + 0xd0) | 0)) | 0; // 69aacd: lea eax, [esp + 0xd0]
        R.ecx = (((R.esp + 0x1d0) | 0)) | 0; // 69aad4: lea ecx, [esp + 0x1d0]
        R.push(0x28aa); // 69aadb: push 0x28aa
        R.push((R.eax >>> 0)); // 69aae0: push eax
        R.push((R.ecx >>> 0)); // 69aae1: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 69aae2: call 0x90d130
        R.push((R.eax >>> 0)); // 69aae7: push eax
        R.push(0x9870e8); // 69aae8: push 0x9870e8
        R.push(0xae24d0); // 69aaed: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 69aaf2: call 0x944c9f
        R.push(0x0); // 69aaf7: push 0
        R.push(0xae24d0); // 69aaf9: push 0xae24d0
        R.push(0x9870e0); // 69aafe: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 69ab03: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 69ab08: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 69ab0b: mov dword ptr [0xb67a34], 0
        pc = 0x69ab15; continue;
      case 0x69ab15:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 69ab15: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 69ab19: mov edx, dword ptr [esp + 0x18]
        pc = 0x69ab23; continue; // 69ab1d: jmp 0x69ab23
      case 0x69ab1f:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 69ab1f: mov ecx, dword ptr [esp + 0x10]
        pc = 0x69ab23; continue;
      case 0x69ab23:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 69ab23: mov edx, dword ptr [edx]
        R.eax = (((R.ecx + R.edx + 0x6) | 0)) | 0; // 69ab25: lea eax, [ecx + edx + 6]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edx + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69ab29: mov cx, word ptr [ecx + edx + 6]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 69ab2e: cmp cx, 0x2710
        if (R.cLE) { pc = 0x69ab3c; continue; } // 69ab33: jle 0x69ab3c
        pc = 0x69ab35; continue;
      case 0x69ab35:
        R.m.w16(((R.eax) | 0) >>> 0, 0x2710); // 69ab35: mov word ptr [eax], 0x2710
        pc = 0x69ab46; continue; // 69ab3a: jmp 0x69ab46
      case 0x69ab3c:
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 69ab3c: test cx, cx
        if (!R.cL) { pc = 0x69ab46; continue; } // 69ab3f: jge 0x69ab46
        pc = 0x69ab41; continue;
      case 0x69ab41:
        R.m.w16(((R.eax) | 0) >>> 0, 0x0); // 69ab41: mov word ptr [eax], 0
        pc = 0x69ab46; continue;
      case 0x69ab46:
        R.ebx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 69ab46: mov ebx, dword ptr [esp + 0x64]
        R.ebp = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 69ab4a: mov ebp, dword ptr [esp + 0x38]
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 69ab4e: mov eax, dword ptr [0xae235c]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 69ab53: inc ebx
        R.ebp = (R.add((R.ebp >>> 0), 0x245, 32)) | 0; // 69ab54: add ebp, 0x245
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 69ab5a: cmp ebx, eax
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 69ab5c: mov dword ptr [esp + 0x64], ebx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebp >>> 0)); // 69ab60: mov dword ptr [esp + 0x38], ebp
        if (R.cL) { pc = 0x697c95; continue; } // 69ab64: jl 0x697c95
        pc = 0x69ab6a; continue;
      case 0x69ab6a:
        R.ecx = (R.m.u32(((R.esp + 0x2d0) | 0) >>> 0)) | 0; // 69ab6a: mov ecx, dword ptr [esp + 0x2d0]
        R.edi = (R.pop()) | 0; // 69ab71: pop edi
        /* fs */ // 69ab72: mov dword ptr fs:[0], ecx
        R.esi = (R.pop()) | 0; // 69ab79: pop esi
        R.ebp = (R.pop()) | 0; // 69ab7a: pop ebp
        R.ebx = (R.pop()) | 0; // 69ab7b: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 69ab7c: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 69ab7e: pop ebp
        return R.ret(0); // 69ab7f: ret 
      default: throw new Error(`f_697c40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
