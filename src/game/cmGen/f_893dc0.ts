// 0x893dc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 5b5d10=3tc, 5e8290=9, 66f4e0=0, 8985c0=1tc, 90bde0=2, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9463af=5c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_893dc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x893dc0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x893dc0:
        R.eax = (0) | 0; // 893dc0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 893dc6: push -1
        R.push(0x96332c); // 893dc8: push 0x96332c
        R.push((R.eax >>> 0)); // 893dcd: push eax
        /* fs */ // 893dce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x6e8, 32)) | 0; // 893dd5: sub esp, 0x6e8
        R.push((R.ebx >>> 0)); // 893ddb: push ebx
        R.push((R.ebp >>> 0)); // 893ddc: push ebp
        R.push((R.esi >>> 0)); // 893ddd: push esi
        R.push((R.edi >>> 0)); // 893dde: push edi
        R.edi = (0x5858e8) | 0; // 893ddf: mov edi, dword ptr [0x967100]
        R.ebx = ((R.ecx >>> 0)) | 0; // 893de5: mov ebx, ecx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 893de7: xor ebp, ebp
        pc = 0x893de9; continue;
      case 0x893de9:
        R.eax = (((R.esp + 0x218) | 0)) | 0; // 893de9: lea eax, [esp + 0x218]
        R.push((R.eax >>> 0)); // 893df0: push eax
        R.push(0xc8); // 893df1: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 893df6: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 893dfc: test eax, eax
        if (R.zf) { pc = 0x893e9a; continue; } // 893dfe: je 0x893e9a
        pc = 0x893e04; continue;
      case 0x893e04:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x218) | 0) >>> 0)) & 0xff) << 0)) | 0; // 893e04: mov al, byte ptr [esp + 0x218]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 893e0b: mov byte ptr [esp + 0x13], 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 893e10: test al, al
        if (R.zf) { pc = 0x893e9a; continue; } // 893e12: je 0x893e9a
        pc = 0x893e18; continue;
      case 0x893e18:
        R.esi = (((R.esp + 0x218) | 0)) | 0; // 893e18: lea esi, [esp + 0x218]
        pc = 0x893e1f; continue;
      case 0x893e1f:
        R.push((R.esi >>> 0)); // 893e1f: push esi
        R.callInd((R.edi >>> 0)); // 893e20: call edi
        R.sub((R.eax >>> 0), 0x5, 32); // 893e22: cmp eax, 5
        if (!R.zf) { pc = 0x893e7b; continue; } // 893e25: jne 0x893e7b
        pc = 0x893e27; continue;
      case 0x893e27:
        R.push(0x65); // 893e27: push 0x65
        R.push(0x78); // 893e29: push 0x78
        R.push(0x65); // 893e2b: push 0x65
        R.push(0x2e); // 893e2d: push 0x2e
        R.push(0x32); // 893e2f: push 0x32
        R.push(0x30); // 893e31: push 0x30
        R.push(0x31); // 893e33: push 0x31
        R.push(0x30); // 893e35: push 0x30
        R.push(0x6d); // 893e37: push 0x6d
        R.push(0x63); // 893e39: push 0x63
        R.push((R.esi >>> 0)); // 893e3b: push esi
        R.ecx = (((R.esp + 0x40c) | 0)) | 0; // 893e3c: lea ecx, [esp + 0x40c]
        R.push(0x987e00); // 893e43: push 0x987e00
        R.push((R.ecx >>> 0)); // 893e48: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 893e49: call 0x944c9f
        R.edx = (((R.esp + 0x618) | 0)) | 0; // 893e4e: lea edx, [esp + 0x618]
        R.push((R.ebp >>> 0)); // 893e55: push ebp
        R.eax = (((R.esp + 0x418) | 0)) | 0; // 893e56: lea eax, [esp + 0x418]
        R.push((R.edx >>> 0)); // 893e5d: push edx
        R.push((R.eax >>> 0)); // 893e5e: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 893e5f: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 893e64: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 893e67: test eax, eax
        if (R.zf) { pc = 0x893eda; continue; } // 893e69: je 0x893eda
        pc = 0x893e6b; continue;
      case 0x893e6b:
        R.ecx = (((R.esp + 0x5e4) | 0)) | 0; // 893e6b: lea ecx, [esp + 0x5e4]
        R.push((R.ecx >>> 0)); // 893e72: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 893e73: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 893e78: add esp, 4
        pc = 0x893e7b; continue;
      case 0x893e7b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 893e7b: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 893e7f: add al, 4
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 893e81: movsx edx, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 893e84: mov byte ptr [esp + 0x13], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x218) | 0) >>> 0)) & 0xff) << 0)) | 0; // 893e88: mov al, byte ptr [esp + edx + 0x218]
        R.esi = (((R.esp + R.edx + 0x218) | 0)) | 0; // 893e8f: lea esi, [esp + edx + 0x218]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 893e96: test al, al
        if (!R.zf) { pc = 0x893e1f; continue; } // 893e98: jne 0x893e1f
        pc = 0x893e9a; continue;
      case 0x893e9a:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 893e9a: lea eax, [esp + 0x18]
        R.push(0x987df4); // 893e9e: push 0x987df4
        R.push((R.eax >>> 0)); // 893ea3: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 893ea4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 893ea9: add esp, 8
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 893eac: lea ecx, [esp + 0x118]
        R.push(0x987dc4); // 893eb3: push 0x987dc4
        R.push((R.ecx >>> 0)); // 893eb8: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 893eb9: call 0x66f4e0
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 893ebe: lea edx, [esp + 0x120]
        R.push(0x1); // 893ec5: push 1
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 893ec7: lea eax, [esp + 0x24]
        R.push((R.edx >>> 0)); // 893ecb: push edx
        R.push((R.eax >>> 0)); // 893ecc: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 893ecd: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 893ed2: add esp, 0x14
        pc = 0x893de9; continue; // 893ed5: jmp 0x893de9
      case 0x893eda:
        R.eax = (((R.ebx + 0x38) | 0)) | 0; // 893eda: lea eax, [ebx + 0x38]
        R.ecx = (0x10) | 0; // 893edd: mov ecx, 0x10
        pc = 0x893ee2; continue;
      case 0x893ee2:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebp >>> 0)); // 893ee2: mov dword ptr [eax], ebp
        R.eax = (R.add((R.eax >>> 0), 0x5c, 32)) | 0; // 893ee4: add eax, 0x5c
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 893ee7: dec ecx
        if (!R.zf) { pc = 0x893ee2; continue; } // 893ee8: jne 0x893ee2
        pc = 0x893eea; continue;
      case 0x893eea:
        R.eax = (R.m.u32(((R.esp + 0x708) | 0) >>> 0)) | 0; // 893eea: mov eax, dword ptr [esp + 0x708]
        R.m.w8(((R.ebx + 0x5f0) | 0) >>> 0, 0x0); // 893ef1: mov byte ptr [ebx + 0x5f0], 0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 893ef8: cmp eax, ebp
        if (R.zf) { pc = 0x893f0c; continue; } // 893efa: je 0x893f0c
        pc = 0x893efc; continue;
      case 0x893efc:
        R.push((R.eax >>> 0)); // 893efc: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 893efd: mov ecx, ebx
        R.call(0x8985c0, { n: 1, thisEcx: true, calleeClean: true }); // 893eff: call 0x8985c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 893f04: test eax, eax
        if (!R.zf) { pc = 0x8961c3; continue; } // 893f06: jne 0x8961c3
        pc = 0x893f0c; continue;
      case 0x893f0c:
        R.push(0x2b8d8); // 893f0c: push 0x2b8d8
        R.m.w32(((R.ebx + 0x5f5) | 0) >>> 0, 0x1c); // 893f11: mov dword ptr [ebx + 0x5f5], 0x1c
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 893f1b: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 893f20: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 893f23: mov dword ptr [esp + 0x14], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 893f27: cmp eax, ebp
        R.m.w32(((R.esp + 0x700) | 0) >>> 0, (R.ebp >>> 0)); // 893f29: mov dword ptr [esp + 0x700], ebp
        if (R.zf) { pc = 0x893f54; continue; } // 893f30: je 0x893f54
        pc = 0x893f32; continue;
      case 0x893f32:
        R.push(0x5a53c0); // 893f32: push 0x5a53c0
        R.push(0x5b27c0); // 893f37: push 0x5b27c0
        R.esi = (((R.eax + 0x4) | 0)) | 0; // 893f3c: lea esi, [eax + 4]
        R.push(0x1c); // 893f3f: push 0x1c
        R.push(0x18e3); // 893f41: push 0x18e3
        R.push((R.esi >>> 0)); // 893f46: push esi
        R.m.w32(((R.eax) | 0) >>> 0, 0x1c); // 893f47: mov dword ptr [eax], 0x1c
        R.call(0x9463af, { n: 5, thisEcx: false, calleeClean: true }); // 893f4d: call 0x9463af
        pc = 0x893f56; continue; // 893f52: jmp 0x893f56
      case 0x893f54:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 893f54: xor esi, esi
        pc = 0x893f56; continue;
      case 0x893f56:
        R.eax = (R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0)) | 0; // 893f56: mov eax, dword ptr [ebx + 0x5f5]
        R.m.w32(((R.ebx + 0x5f1) | 0) >>> 0, (R.esi >>> 0)); // 893f5c: mov dword ptr [ebx + 0x5f1], esi
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 893f62: or edi, 0xffffffff
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 893f65: xor esi, esi
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 893f67: cmp eax, ebp
        R.m.w32(((R.esp + 0x700) | 0) >>> 0, (R.edi >>> 0)); // 893f69: mov dword ptr [esp + 0x700], edi
        if (R.cLE) { pc = 0x893f9e; continue; } // 893f70: jle 0x893f9e
        pc = 0x893f72; continue;
      case 0x893f72:
        R.push(0x1); // 893f72: push 1
        R.push((R.ebp >>> 0)); // 893f74: push ebp
        R.push(0xa8b934); // 893f75: push 0xa8b934
        R.push(0x9ccae4); // 893f7a: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 893f7f: call 0x90bde0
        R.ecx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 893f84: mov ecx, dword ptr [ebx + 0x5f1]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 893f8a: add esp, 8
        R.push((R.eax >>> 0)); // 893f8d: push eax
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 893f8e: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 893f93: test eax, eax
        if (R.zf) { pc = 0x893ff7; continue; } // 893f95: je 0x893ff7
        pc = 0x893f97; continue;
      case 0x893f97:
        R.esi = (0x1) | 0; // 893f97: mov esi, 1
        pc = 0x893ff7; continue; // 893f9c: jmp 0x893ff7
      case 0x893f9e:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 893f9e: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 893fa2: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 893fa9: push ecx
        R.push((R.edx >>> 0)); // 893faa: push edx
        R.push((R.ebp >>> 0)); // 893fab: push ebp
        R.push((R.ebp >>> 0)); // 893fac: push ebp
        R.push(0xa8b908); // 893fad: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 893fb2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 893fb7: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 893fba: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 893fbe: lea ecx, [esp + 0x118]
        R.push(0x71); // 893fc5: push 0x71
        R.push((R.eax >>> 0)); // 893fc7: push eax
        R.push((R.ecx >>> 0)); // 893fc8: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 893fc9: call 0x90d130
        R.push((R.eax >>> 0)); // 893fce: push eax
        R.push(0x9870e8); // 893fcf: push 0x9870e8
        R.push(0xae24d0); // 893fd4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 893fd9: call 0x944c9f
        R.push((R.ebp >>> 0)); // 893fde: push ebp
        R.push(0xae24d0); // 893fdf: push 0xae24d0
        R.push(0x9870e0); // 893fe4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 893fe9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 893fee: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 893ff1: mov dword ptr [0xb67a34], ebp
        pc = 0x893ff7; continue;
      case 0x893ff7:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 893ff7: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x89403a; continue; } // 893ffd: jge 0x89403a
        pc = 0x893fff; continue;
      case 0x893fff:
        R.push(0x1); // 893fff: push 1
        R.push((R.ebp >>> 0)); // 894001: push ebp
        R.push(0xa8b8fc); // 894002: push 0xa8b8fc
        R.push(0x9ccae4); // 894007: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 89400c: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 894011: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 894014: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 894017: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 89401a: sub edx, esi
        R.push((R.eax >>> 0)); // 89401c: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 89401d: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 894020: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 894026: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 894029: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 89402c: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 89402e: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 894033: test eax, eax
        if (R.zf) { pc = 0x894093; continue; } // 894035: je 0x894093
        pc = 0x894037; continue;
      case 0x894037:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 894037: inc esi
        pc = 0x894093; continue; // 894038: jmp 0x894093
      case 0x89403a:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 89403a: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 89403e: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 894045: push ecx
        R.push((R.edx >>> 0)); // 894046: push edx
        R.push((R.ebp >>> 0)); // 894047: push ebp
        R.push((R.ebp >>> 0)); // 894048: push ebp
        R.push(0xa8b908); // 894049: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 89404e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 894053: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 894056: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 89405a: lea ecx, [esp + 0x118]
        R.push(0x72); // 894061: push 0x72
        R.push((R.eax >>> 0)); // 894063: push eax
        R.push((R.ecx >>> 0)); // 894064: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 894065: call 0x90d130
        R.push((R.eax >>> 0)); // 89406a: push eax
        R.push(0x9870e8); // 89406b: push 0x9870e8
        R.push(0xae24d0); // 894070: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 894075: call 0x944c9f
        R.push((R.ebp >>> 0)); // 89407a: push ebp
        R.push(0xae24d0); // 89407b: push 0xae24d0
        R.push(0x9870e0); // 894080: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 894085: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 89408a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 89408d: mov dword ptr [0xb67a34], ebp
        pc = 0x894093; continue;
      case 0x894093:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 894093: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x8940d6; continue; } // 894099: jge 0x8940d6
        pc = 0x89409b; continue;
      case 0x89409b:
        R.push(0x1); // 89409b: push 1
        R.push((R.ebp >>> 0)); // 89409d: push ebp
        R.push(0xa8b8f0); // 89409e: push 0xa8b8f0
        R.push(0x9ccae4); // 8940a3: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 8940a8: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 8940ad: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8940b0: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 8940b3: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 8940b6: sub edx, esi
        R.push((R.eax >>> 0)); // 8940b8: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 8940b9: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 8940bc: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8940c2: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 8940c5: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8940c8: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 8940ca: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8940cf: test eax, eax
        if (R.zf) { pc = 0x89412f; continue; } // 8940d1: je 0x89412f
        pc = 0x8940d3; continue;
      case 0x8940d3:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 8940d3: inc esi
        pc = 0x89412f; continue; // 8940d4: jmp 0x89412f
      case 0x8940d6:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8940d6: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 8940da: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 8940e1: push ecx
        R.push((R.edx >>> 0)); // 8940e2: push edx
        R.push((R.ebp >>> 0)); // 8940e3: push ebp
        R.push((R.ebp >>> 0)); // 8940e4: push ebp
        R.push(0xa8b908); // 8940e5: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8940ea: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8940ef: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 8940f2: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 8940f6: lea ecx, [esp + 0x118]
        R.push(0x73); // 8940fd: push 0x73
        R.push((R.eax >>> 0)); // 8940ff: push eax
        R.push((R.ecx >>> 0)); // 894100: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 894101: call 0x90d130
        R.push((R.eax >>> 0)); // 894106: push eax
        R.push(0x9870e8); // 894107: push 0x9870e8
        R.push(0xae24d0); // 89410c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 894111: call 0x944c9f
        R.push((R.ebp >>> 0)); // 894116: push ebp
        R.push(0xae24d0); // 894117: push 0xae24d0
        R.push(0x9870e0); // 89411c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 894121: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 894126: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 894129: mov dword ptr [0xb67a34], ebp
        pc = 0x89412f; continue;
      case 0x89412f:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 89412f: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x894172; continue; } // 894135: jge 0x894172
        pc = 0x894137; continue;
      case 0x894137:
        R.push(0x1); // 894137: push 1
        R.push((R.ebp >>> 0)); // 894139: push ebp
        R.push(0xa8b8e4); // 89413a: push 0xa8b8e4
        R.push(0x9ccae4); // 89413f: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 894144: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 894149: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 89414c: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 89414f: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 894152: sub edx, esi
        R.push((R.eax >>> 0)); // 894154: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 894155: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 894158: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 89415e: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 894161: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 894164: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 894166: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 89416b: test eax, eax
        if (R.zf) { pc = 0x8941cb; continue; } // 89416d: je 0x8941cb
        pc = 0x89416f; continue;
      case 0x89416f:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 89416f: inc esi
        pc = 0x8941cb; continue; // 894170: jmp 0x8941cb
      case 0x894172:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 894172: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 894176: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 89417d: push ecx
        R.push((R.edx >>> 0)); // 89417e: push edx
        R.push((R.ebp >>> 0)); // 89417f: push ebp
        R.push((R.ebp >>> 0)); // 894180: push ebp
        R.push(0xa8b908); // 894181: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 894186: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 89418b: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 89418e: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 894192: lea ecx, [esp + 0x118]
        R.push(0x74); // 894199: push 0x74
        R.push((R.eax >>> 0)); // 89419b: push eax
        R.push((R.ecx >>> 0)); // 89419c: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 89419d: call 0x90d130
        R.push((R.eax >>> 0)); // 8941a2: push eax
        R.push(0x9870e8); // 8941a3: push 0x9870e8
        R.push(0xae24d0); // 8941a8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8941ad: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8941b2: push ebp
        R.push(0xae24d0); // 8941b3: push 0xae24d0
        R.push(0x9870e0); // 8941b8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8941bd: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8941c2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 8941c5: mov dword ptr [0xb67a34], ebp
        pc = 0x8941cb; continue;
      case 0x8941cb:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 8941cb: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x89420e; continue; } // 8941d1: jge 0x89420e
        pc = 0x8941d3; continue;
      case 0x8941d3:
        R.push(0x1); // 8941d3: push 1
        R.push((R.ebp >>> 0)); // 8941d5: push ebp
        R.push(0xa8b8d8); // 8941d6: push 0xa8b8d8
        R.push(0x9ccae4); // 8941db: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 8941e0: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 8941e5: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8941e8: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 8941eb: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 8941ee: sub edx, esi
        R.push((R.eax >>> 0)); // 8941f0: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 8941f1: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 8941f4: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8941fa: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 8941fd: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 894200: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 894202: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 894207: test eax, eax
        if (R.zf) { pc = 0x894267; continue; } // 894209: je 0x894267
        pc = 0x89420b; continue;
      case 0x89420b:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 89420b: inc esi
        pc = 0x894267; continue; // 89420c: jmp 0x894267
      case 0x89420e:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 89420e: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 894212: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 894219: push ecx
        R.push((R.edx >>> 0)); // 89421a: push edx
        R.push((R.ebp >>> 0)); // 89421b: push ebp
        R.push((R.ebp >>> 0)); // 89421c: push ebp
        R.push(0xa8b908); // 89421d: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 894222: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 894227: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 89422a: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 89422e: lea ecx, [esp + 0x118]
        R.push(0x75); // 894235: push 0x75
        R.push((R.eax >>> 0)); // 894237: push eax
        R.push((R.ecx >>> 0)); // 894238: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 894239: call 0x90d130
        R.push((R.eax >>> 0)); // 89423e: push eax
        R.push(0x9870e8); // 89423f: push 0x9870e8
        R.push(0xae24d0); // 894244: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 894249: call 0x944c9f
        R.push((R.ebp >>> 0)); // 89424e: push ebp
        R.push(0xae24d0); // 89424f: push 0xae24d0
        R.push(0x9870e0); // 894254: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 894259: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 89425e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 894261: mov dword ptr [0xb67a34], ebp
        pc = 0x894267; continue;
      case 0x894267:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 894267: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x8942aa; continue; } // 89426d: jge 0x8942aa
        pc = 0x89426f; continue;
      case 0x89426f:
        R.push(0x1); // 89426f: push 1
        R.push((R.ebp >>> 0)); // 894271: push ebp
        R.push(0xa8b8cc); // 894272: push 0xa8b8cc
        R.push(0x9ccae4); // 894277: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 89427c: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 894281: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 894284: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 894287: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 89428a: sub edx, esi
        R.push((R.eax >>> 0)); // 89428c: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 89428d: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 894290: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 894296: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 894299: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 89429c: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 89429e: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8942a3: test eax, eax
        if (R.zf) { pc = 0x894303; continue; } // 8942a5: je 0x894303
        pc = 0x8942a7; continue;
      case 0x8942a7:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 8942a7: inc esi
        pc = 0x894303; continue; // 8942a8: jmp 0x894303
      case 0x8942aa:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8942aa: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 8942ae: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 8942b5: push ecx
        R.push((R.edx >>> 0)); // 8942b6: push edx
        R.push((R.ebp >>> 0)); // 8942b7: push ebp
        R.push((R.ebp >>> 0)); // 8942b8: push ebp
        R.push(0xa8b908); // 8942b9: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8942be: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8942c3: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 8942c6: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 8942ca: lea ecx, [esp + 0x118]
        R.push(0x76); // 8942d1: push 0x76
        R.push((R.eax >>> 0)); // 8942d3: push eax
        R.push((R.ecx >>> 0)); // 8942d4: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8942d5: call 0x90d130
        R.push((R.eax >>> 0)); // 8942da: push eax
        R.push(0x9870e8); // 8942db: push 0x9870e8
        R.push(0xae24d0); // 8942e0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8942e5: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8942ea: push ebp
        R.push(0xae24d0); // 8942eb: push 0xae24d0
        R.push(0x9870e0); // 8942f0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8942f5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8942fa: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 8942fd: mov dword ptr [0xb67a34], ebp
        pc = 0x894303; continue;
      case 0x894303:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 894303: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x894346; continue; } // 894309: jge 0x894346
        pc = 0x89430b; continue;
      case 0x89430b:
        R.push(0x1); // 89430b: push 1
        R.push((R.ebp >>> 0)); // 89430d: push ebp
        R.push(0xa8b8c0); // 89430e: push 0xa8b8c0
        R.push(0x9ccae4); // 894313: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 894318: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 89431d: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 894320: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 894323: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 894326: sub edx, esi
        R.push((R.eax >>> 0)); // 894328: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 894329: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 89432c: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 894332: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 894335: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 894338: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 89433a: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 89433f: test eax, eax
        if (R.zf) { pc = 0x89439f; continue; } // 894341: je 0x89439f
        pc = 0x894343; continue;
      case 0x894343:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 894343: inc esi
        pc = 0x89439f; continue; // 894344: jmp 0x89439f
      case 0x894346:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 894346: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 89434a: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 894351: push ecx
        R.push((R.edx >>> 0)); // 894352: push edx
        R.push((R.ebp >>> 0)); // 894353: push ebp
        R.push((R.ebp >>> 0)); // 894354: push ebp
        R.push(0xa8b908); // 894355: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 89435a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 89435f: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 894362: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 894366: lea ecx, [esp + 0x118]
        R.push(0x77); // 89436d: push 0x77
        R.push((R.eax >>> 0)); // 89436f: push eax
        R.push((R.ecx >>> 0)); // 894370: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 894371: call 0x90d130
        R.push((R.eax >>> 0)); // 894376: push eax
        R.push(0x9870e8); // 894377: push 0x9870e8
        R.push(0xae24d0); // 89437c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 894381: call 0x944c9f
        R.push((R.ebp >>> 0)); // 894386: push ebp
        R.push(0xae24d0); // 894387: push 0xae24d0
        R.push(0x9870e0); // 89438c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 894391: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 894396: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 894399: mov dword ptr [0xb67a34], ebp
        pc = 0x89439f; continue;
      case 0x89439f:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 89439f: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x8943e2; continue; } // 8943a5: jge 0x8943e2
        pc = 0x8943a7; continue;
      case 0x8943a7:
        R.push(0x1); // 8943a7: push 1
        R.push((R.ebp >>> 0)); // 8943a9: push ebp
        R.push(0xa8b8b4); // 8943aa: push 0xa8b8b4
        R.push(0x9ccae4); // 8943af: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 8943b4: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 8943b9: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8943bc: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 8943bf: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 8943c2: sub edx, esi
        R.push((R.eax >>> 0)); // 8943c4: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 8943c5: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 8943c8: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8943ce: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 8943d1: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8943d4: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 8943d6: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8943db: test eax, eax
        if (R.zf) { pc = 0x89443b; continue; } // 8943dd: je 0x89443b
        pc = 0x8943df; continue;
      case 0x8943df:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 8943df: inc esi
        pc = 0x89443b; continue; // 8943e0: jmp 0x89443b
      case 0x8943e2:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8943e2: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 8943e6: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 8943ed: push ecx
        R.push((R.edx >>> 0)); // 8943ee: push edx
        R.push((R.ebp >>> 0)); // 8943ef: push ebp
        R.push((R.ebp >>> 0)); // 8943f0: push ebp
        R.push(0xa8b908); // 8943f1: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8943f6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8943fb: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 8943fe: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 894402: lea ecx, [esp + 0x118]
        R.push(0x78); // 894409: push 0x78
        R.push((R.eax >>> 0)); // 89440b: push eax
        R.push((R.ecx >>> 0)); // 89440c: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 89440d: call 0x90d130
        R.push((R.eax >>> 0)); // 894412: push eax
        R.push(0x9870e8); // 894413: push 0x9870e8
        R.push(0xae24d0); // 894418: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 89441d: call 0x944c9f
        R.push((R.ebp >>> 0)); // 894422: push ebp
        R.push(0xae24d0); // 894423: push 0xae24d0
        R.push(0x9870e0); // 894428: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 89442d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 894432: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 894435: mov dword ptr [0xb67a34], ebp
        pc = 0x89443b; continue;
      case 0x89443b:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 89443b: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x89447e; continue; } // 894441: jge 0x89447e
        pc = 0x894443; continue;
      case 0x894443:
        R.push(0x1); // 894443: push 1
        R.push((R.ebp >>> 0)); // 894445: push ebp
        R.push(0xa8b8a8); // 894446: push 0xa8b8a8
        R.push(0x9ccae4); // 89444b: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 894450: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 894455: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 894458: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 89445b: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 89445e: sub edx, esi
        R.push((R.eax >>> 0)); // 894460: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 894461: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 894464: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 89446a: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 89446d: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 894470: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 894472: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 894477: test eax, eax
        if (R.zf) { pc = 0x8944d7; continue; } // 894479: je 0x8944d7
        pc = 0x89447b; continue;
      case 0x89447b:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 89447b: inc esi
        pc = 0x8944d7; continue; // 89447c: jmp 0x8944d7
      case 0x89447e:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 89447e: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 894482: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 894489: push ecx
        R.push((R.edx >>> 0)); // 89448a: push edx
        R.push((R.ebp >>> 0)); // 89448b: push ebp
        R.push((R.ebp >>> 0)); // 89448c: push ebp
        R.push(0xa8b908); // 89448d: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 894492: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 894497: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 89449a: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 89449e: lea ecx, [esp + 0x118]
        R.push(0x79); // 8944a5: push 0x79
        R.push((R.eax >>> 0)); // 8944a7: push eax
        R.push((R.ecx >>> 0)); // 8944a8: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8944a9: call 0x90d130
        R.push((R.eax >>> 0)); // 8944ae: push eax
        R.push(0x9870e8); // 8944af: push 0x9870e8
        R.push(0xae24d0); // 8944b4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8944b9: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8944be: push ebp
        R.push(0xae24d0); // 8944bf: push 0xae24d0
        R.push(0x9870e0); // 8944c4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8944c9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8944ce: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 8944d1: mov dword ptr [0xb67a34], ebp
        pc = 0x8944d7; continue;
      case 0x8944d7:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 8944d7: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x89451a; continue; } // 8944dd: jge 0x89451a
        pc = 0x8944df; continue;
      case 0x8944df:
        R.push(0x1); // 8944df: push 1
        R.push((R.ebp >>> 0)); // 8944e1: push ebp
        R.push(0xa8b89c); // 8944e2: push 0xa8b89c
        R.push(0x9ccae4); // 8944e7: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 8944ec: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 8944f1: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8944f4: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 8944f7: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 8944fa: sub edx, esi
        R.push((R.eax >>> 0)); // 8944fc: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 8944fd: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 894500: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 894506: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 894509: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 89450c: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 89450e: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 894513: test eax, eax
        if (R.zf) { pc = 0x894573; continue; } // 894515: je 0x894573
        pc = 0x894517; continue;
      case 0x894517:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 894517: inc esi
        pc = 0x894573; continue; // 894518: jmp 0x894573
      case 0x89451a:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 89451a: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 89451e: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 894525: push ecx
        R.push((R.edx >>> 0)); // 894526: push edx
        R.push((R.ebp >>> 0)); // 894527: push ebp
        R.push((R.ebp >>> 0)); // 894528: push ebp
        R.push(0xa8b908); // 894529: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 89452e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 894533: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 894536: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 89453a: lea ecx, [esp + 0x118]
        R.push(0x7a); // 894541: push 0x7a
        R.push((R.eax >>> 0)); // 894543: push eax
        R.push((R.ecx >>> 0)); // 894544: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 894545: call 0x90d130
        R.push((R.eax >>> 0)); // 89454a: push eax
        R.push(0x9870e8); // 89454b: push 0x9870e8
        R.push(0xae24d0); // 894550: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 894555: call 0x944c9f
        R.push((R.ebp >>> 0)); // 89455a: push ebp
        R.push(0xae24d0); // 89455b: push 0xae24d0
        R.push(0x9870e0); // 894560: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 894565: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 89456a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 89456d: mov dword ptr [0xb67a34], ebp
        pc = 0x894573; continue;
      case 0x894573:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 894573: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x8945b6; continue; } // 894579: jge 0x8945b6
        pc = 0x89457b; continue;
      case 0x89457b:
        R.push(0x1); // 89457b: push 1
        R.push((R.ebp >>> 0)); // 89457d: push ebp
        R.push(0xa8b890); // 89457e: push 0xa8b890
        R.push(0x9ccae4); // 894583: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 894588: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 89458d: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 894590: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 894593: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 894596: sub edx, esi
        R.push((R.eax >>> 0)); // 894598: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 894599: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 89459c: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8945a2: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 8945a5: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8945a8: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 8945aa: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8945af: test eax, eax
        if (R.zf) { pc = 0x89460f; continue; } // 8945b1: je 0x89460f
        pc = 0x8945b3; continue;
      case 0x8945b3:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 8945b3: inc esi
        pc = 0x89460f; continue; // 8945b4: jmp 0x89460f
      case 0x8945b6:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8945b6: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 8945ba: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 8945c1: push ecx
        R.push((R.edx >>> 0)); // 8945c2: push edx
        R.push((R.ebp >>> 0)); // 8945c3: push ebp
        R.push((R.ebp >>> 0)); // 8945c4: push ebp
        R.push(0xa8b908); // 8945c5: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8945ca: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8945cf: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 8945d2: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 8945d6: lea ecx, [esp + 0x118]
        R.push(0x7b); // 8945dd: push 0x7b
        R.push((R.eax >>> 0)); // 8945df: push eax
        R.push((R.ecx >>> 0)); // 8945e0: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8945e1: call 0x90d130
        R.push((R.eax >>> 0)); // 8945e6: push eax
        R.push(0x9870e8); // 8945e7: push 0x9870e8
        R.push(0xae24d0); // 8945ec: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8945f1: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8945f6: push ebp
        R.push(0xae24d0); // 8945f7: push 0xae24d0
        R.push(0x9870e0); // 8945fc: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 894601: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 894606: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 894609: mov dword ptr [0xb67a34], ebp
        pc = 0x89460f; continue;
      case 0x89460f:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 89460f: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x894652; continue; } // 894615: jge 0x894652
        pc = 0x894617; continue;
      case 0x894617:
        R.push(0x1); // 894617: push 1
        R.push((R.ebp >>> 0)); // 894619: push ebp
        R.push(0xa8b884); // 89461a: push 0xa8b884
        R.push(0x9ccae4); // 89461f: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 894624: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 894629: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 89462c: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 89462f: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 894632: sub edx, esi
        R.push((R.eax >>> 0)); // 894634: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 894635: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 894638: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 89463e: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 894641: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 894644: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 894646: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 89464b: test eax, eax
        if (R.zf) { pc = 0x8946ab; continue; } // 89464d: je 0x8946ab
        pc = 0x89464f; continue;
      case 0x89464f:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 89464f: inc esi
        pc = 0x8946ab; continue; // 894650: jmp 0x8946ab
      case 0x894652:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 894652: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 894656: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 89465d: push ecx
        R.push((R.edx >>> 0)); // 89465e: push edx
        R.push((R.ebp >>> 0)); // 89465f: push ebp
        R.push((R.ebp >>> 0)); // 894660: push ebp
        R.push(0xa8b908); // 894661: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 894666: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 89466b: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 89466e: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 894672: lea ecx, [esp + 0x118]
        R.push(0x7c); // 894679: push 0x7c
        R.push((R.eax >>> 0)); // 89467b: push eax
        R.push((R.ecx >>> 0)); // 89467c: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 89467d: call 0x90d130
        R.push((R.eax >>> 0)); // 894682: push eax
        R.push(0x9870e8); // 894683: push 0x9870e8
        R.push(0xae24d0); // 894688: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 89468d: call 0x944c9f
        R.push((R.ebp >>> 0)); // 894692: push ebp
        R.push(0xae24d0); // 894693: push 0xae24d0
        R.push(0x9870e0); // 894698: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 89469d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8946a2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 8946a5: mov dword ptr [0xb67a34], ebp
        pc = 0x8946ab; continue;
      case 0x8946ab:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 8946ab: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x8946ee; continue; } // 8946b1: jge 0x8946ee
        pc = 0x8946b3; continue;
      case 0x8946b3:
        R.push(0x1); // 8946b3: push 1
        R.push((R.ebp >>> 0)); // 8946b5: push ebp
        R.push(0xa8b878); // 8946b6: push 0xa8b878
        R.push(0x9ccae4); // 8946bb: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 8946c0: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 8946c5: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8946c8: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 8946cb: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 8946ce: sub edx, esi
        R.push((R.eax >>> 0)); // 8946d0: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 8946d1: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 8946d4: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8946da: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 8946dd: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8946e0: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 8946e2: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8946e7: test eax, eax
        if (R.zf) { pc = 0x894747; continue; } // 8946e9: je 0x894747
        pc = 0x8946eb; continue;
      case 0x8946eb:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 8946eb: inc esi
        pc = 0x894747; continue; // 8946ec: jmp 0x894747
      case 0x8946ee:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8946ee: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 8946f2: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 8946f9: push ecx
        R.push((R.edx >>> 0)); // 8946fa: push edx
        R.push((R.ebp >>> 0)); // 8946fb: push ebp
        R.push((R.ebp >>> 0)); // 8946fc: push ebp
        R.push(0xa8b908); // 8946fd: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 894702: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 894707: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 89470a: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 89470e: lea ecx, [esp + 0x118]
        R.push(0x7d); // 894715: push 0x7d
        R.push((R.eax >>> 0)); // 894717: push eax
        R.push((R.ecx >>> 0)); // 894718: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 894719: call 0x90d130
        R.push((R.eax >>> 0)); // 89471e: push eax
        R.push(0x9870e8); // 89471f: push 0x9870e8
        R.push(0xae24d0); // 894724: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 894729: call 0x944c9f
        R.push((R.ebp >>> 0)); // 89472e: push ebp
        R.push(0xae24d0); // 89472f: push 0xae24d0
        R.push(0x9870e0); // 894734: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 894739: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 89473e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 894741: mov dword ptr [0xb67a34], ebp
        pc = 0x894747; continue;
      case 0x894747:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 894747: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x89478a; continue; } // 89474d: jge 0x89478a
        pc = 0x89474f; continue;
      case 0x89474f:
        R.push(0x1); // 89474f: push 1
        R.push((R.ebp >>> 0)); // 894751: push ebp
        R.push(0xa8b868); // 894752: push 0xa8b868
        R.push(0x9ccae4); // 894757: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 89475c: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 894761: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 894764: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 894767: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 89476a: sub edx, esi
        R.push((R.eax >>> 0)); // 89476c: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 89476d: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 894770: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 894776: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 894779: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 89477c: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 89477e: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 894783: test eax, eax
        if (R.zf) { pc = 0x8947e3; continue; } // 894785: je 0x8947e3
        pc = 0x894787; continue;
      case 0x894787:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 894787: inc esi
        pc = 0x8947e3; continue; // 894788: jmp 0x8947e3
      case 0x89478a:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 89478a: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 89478e: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 894795: push ecx
        R.push((R.edx >>> 0)); // 894796: push edx
        R.push((R.ebp >>> 0)); // 894797: push ebp
        R.push((R.ebp >>> 0)); // 894798: push ebp
        R.push(0xa8b908); // 894799: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 89479e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8947a3: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 8947a6: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 8947aa: lea ecx, [esp + 0x118]
        R.push(0x7e); // 8947b1: push 0x7e
        R.push((R.eax >>> 0)); // 8947b3: push eax
        R.push((R.ecx >>> 0)); // 8947b4: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8947b5: call 0x90d130
        R.push((R.eax >>> 0)); // 8947ba: push eax
        R.push(0x9870e8); // 8947bb: push 0x9870e8
        R.push(0xae24d0); // 8947c0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8947c5: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8947ca: push ebp
        R.push(0xae24d0); // 8947cb: push 0xae24d0
        R.push(0x9870e0); // 8947d0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8947d5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8947da: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 8947dd: mov dword ptr [0xb67a34], ebp
        pc = 0x8947e3; continue;
      case 0x8947e3:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 8947e3: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x894826; continue; } // 8947e9: jge 0x894826
        pc = 0x8947eb; continue;
      case 0x8947eb:
        R.push(0x1); // 8947eb: push 1
        R.push((R.ebp >>> 0)); // 8947ed: push ebp
        R.push(0xa8b858); // 8947ee: push 0xa8b858
        R.push(0x9ccae4); // 8947f3: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 8947f8: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 8947fd: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 894800: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 894803: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 894806: sub edx, esi
        R.push((R.eax >>> 0)); // 894808: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 894809: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 89480c: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 894812: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 894815: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 894818: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 89481a: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 89481f: test eax, eax
        if (R.zf) { pc = 0x89487f; continue; } // 894821: je 0x89487f
        pc = 0x894823; continue;
      case 0x894823:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 894823: inc esi
        pc = 0x89487f; continue; // 894824: jmp 0x89487f
      case 0x894826:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 894826: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 89482a: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 894831: push ecx
        R.push((R.edx >>> 0)); // 894832: push edx
        R.push((R.ebp >>> 0)); // 894833: push ebp
        R.push((R.ebp >>> 0)); // 894834: push ebp
        R.push(0xa8b908); // 894835: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 89483a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 89483f: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 894842: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 894846: lea ecx, [esp + 0x118]
        R.push(0x7f); // 89484d: push 0x7f
        R.push((R.eax >>> 0)); // 89484f: push eax
        R.push((R.ecx >>> 0)); // 894850: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 894851: call 0x90d130
        R.push((R.eax >>> 0)); // 894856: push eax
        R.push(0x9870e8); // 894857: push 0x9870e8
        R.push(0xae24d0); // 89485c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 894861: call 0x944c9f
        R.push((R.ebp >>> 0)); // 894866: push ebp
        R.push(0xae24d0); // 894867: push 0xae24d0
        R.push(0x9870e0); // 89486c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 894871: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 894876: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 894879: mov dword ptr [0xb67a34], ebp
        pc = 0x89487f; continue;
      case 0x89487f:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 89487f: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x8948c2; continue; } // 894885: jge 0x8948c2
        pc = 0x894887; continue;
      case 0x894887:
        R.push(0x1); // 894887: push 1
        R.push((R.ebp >>> 0)); // 894889: push ebp
        R.push(0xa8b840); // 89488a: push 0xa8b840
        R.push(0x9ccae4); // 89488f: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 894894: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 894899: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 89489c: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 89489f: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 8948a2: sub edx, esi
        R.push((R.eax >>> 0)); // 8948a4: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 8948a5: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 8948a8: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8948ae: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 8948b1: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8948b4: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 8948b6: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8948bb: test eax, eax
        if (R.zf) { pc = 0x89491e; continue; } // 8948bd: je 0x89491e
        pc = 0x8948bf; continue;
      case 0x8948bf:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 8948bf: inc esi
        pc = 0x89491e; continue; // 8948c0: jmp 0x89491e
      case 0x8948c2:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8948c2: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 8948c6: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 8948cd: push ecx
        R.push((R.edx >>> 0)); // 8948ce: push edx
        R.push((R.ebp >>> 0)); // 8948cf: push ebp
        R.push((R.ebp >>> 0)); // 8948d0: push ebp
        R.push(0xa8b908); // 8948d1: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8948d6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8948db: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 8948de: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 8948e2: lea ecx, [esp + 0x118]
        R.push(0x80); // 8948e9: push 0x80
        R.push((R.eax >>> 0)); // 8948ee: push eax
        R.push((R.ecx >>> 0)); // 8948ef: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8948f0: call 0x90d130
        R.push((R.eax >>> 0)); // 8948f5: push eax
        R.push(0x9870e8); // 8948f6: push 0x9870e8
        R.push(0xae24d0); // 8948fb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 894900: call 0x944c9f
        R.push((R.ebp >>> 0)); // 894905: push ebp
        R.push(0xae24d0); // 894906: push 0xae24d0
        R.push(0x9870e0); // 89490b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 894910: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 894915: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 894918: mov dword ptr [0xb67a34], ebp
        pc = 0x89491e; continue;
      case 0x89491e:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 89491e: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x894961; continue; } // 894924: jge 0x894961
        pc = 0x894926; continue;
      case 0x894926:
        R.push(0x1); // 894926: push 1
        R.push((R.ebp >>> 0)); // 894928: push ebp
        R.push(0xa8b834); // 894929: push 0xa8b834
        R.push(0x9ccae4); // 89492e: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 894933: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 894938: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 89493b: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 89493e: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 894941: sub edx, esi
        R.push((R.eax >>> 0)); // 894943: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 894944: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 894947: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 89494d: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 894950: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 894953: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 894955: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 89495a: test eax, eax
        if (R.zf) { pc = 0x8949bd; continue; } // 89495c: je 0x8949bd
        pc = 0x89495e; continue;
      case 0x89495e:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 89495e: inc esi
        pc = 0x8949bd; continue; // 89495f: jmp 0x8949bd
      case 0x894961:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 894961: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 894965: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 89496c: push ecx
        R.push((R.edx >>> 0)); // 89496d: push edx
        R.push((R.ebp >>> 0)); // 89496e: push ebp
        R.push((R.ebp >>> 0)); // 89496f: push ebp
        R.push(0xa8b908); // 894970: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 894975: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 89497a: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 89497d: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 894981: lea ecx, [esp + 0x118]
        R.push(0x81); // 894988: push 0x81
        R.push((R.eax >>> 0)); // 89498d: push eax
        R.push((R.ecx >>> 0)); // 89498e: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 89498f: call 0x90d130
        R.push((R.eax >>> 0)); // 894994: push eax
        R.push(0x9870e8); // 894995: push 0x9870e8
        R.push(0xae24d0); // 89499a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 89499f: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8949a4: push ebp
        R.push(0xae24d0); // 8949a5: push 0xae24d0
        R.push(0x9870e0); // 8949aa: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8949af: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8949b4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 8949b7: mov dword ptr [0xb67a34], ebp
        pc = 0x8949bd; continue;
      case 0x8949bd:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 8949bd: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x894a00; continue; } // 8949c3: jge 0x894a00
        pc = 0x8949c5; continue;
      case 0x8949c5:
        R.push(0x1); // 8949c5: push 1
        R.push((R.ebp >>> 0)); // 8949c7: push ebp
        R.push(0xa8b828); // 8949c8: push 0xa8b828
        R.push(0x9ccae4); // 8949cd: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 8949d2: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 8949d7: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8949da: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 8949dd: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 8949e0: sub edx, esi
        R.push((R.eax >>> 0)); // 8949e2: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 8949e3: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 8949e6: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8949ec: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 8949ef: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8949f2: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 8949f4: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8949f9: test eax, eax
        if (R.zf) { pc = 0x894a5c; continue; } // 8949fb: je 0x894a5c
        pc = 0x8949fd; continue;
      case 0x8949fd:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 8949fd: inc esi
        pc = 0x894a5c; continue; // 8949fe: jmp 0x894a5c
      case 0x894a00:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 894a00: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 894a04: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 894a0b: push ecx
        R.push((R.edx >>> 0)); // 894a0c: push edx
        R.push((R.ebp >>> 0)); // 894a0d: push ebp
        R.push((R.ebp >>> 0)); // 894a0e: push ebp
        R.push(0xa8b908); // 894a0f: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 894a14: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 894a19: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 894a1c: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 894a20: lea ecx, [esp + 0x118]
        R.push(0x82); // 894a27: push 0x82
        R.push((R.eax >>> 0)); // 894a2c: push eax
        R.push((R.ecx >>> 0)); // 894a2d: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 894a2e: call 0x90d130
        R.push((R.eax >>> 0)); // 894a33: push eax
        R.push(0x9870e8); // 894a34: push 0x9870e8
        R.push(0xae24d0); // 894a39: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 894a3e: call 0x944c9f
        R.push((R.ebp >>> 0)); // 894a43: push ebp
        R.push(0xae24d0); // 894a44: push 0xae24d0
        R.push(0x9870e0); // 894a49: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 894a4e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 894a53: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 894a56: mov dword ptr [0xb67a34], ebp
        pc = 0x894a5c; continue;
      case 0x894a5c:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 894a5c: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x894a9f; continue; } // 894a62: jge 0x894a9f
        pc = 0x894a64; continue;
      case 0x894a64:
        R.push(0x1); // 894a64: push 1
        R.push((R.ebp >>> 0)); // 894a66: push ebp
        R.push(0xa8b81c); // 894a67: push 0xa8b81c
        R.push(0x9ccae4); // 894a6c: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 894a71: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 894a76: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 894a79: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 894a7c: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 894a7f: sub edx, esi
        R.push((R.eax >>> 0)); // 894a81: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 894a82: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 894a85: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 894a8b: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 894a8e: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 894a91: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 894a93: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 894a98: test eax, eax
        if (R.zf) { pc = 0x894afb; continue; } // 894a9a: je 0x894afb
        pc = 0x894a9c; continue;
      case 0x894a9c:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 894a9c: inc esi
        pc = 0x894afb; continue; // 894a9d: jmp 0x894afb
      case 0x894a9f:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 894a9f: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 894aa3: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 894aaa: push ecx
        R.push((R.edx >>> 0)); // 894aab: push edx
        R.push((R.ebp >>> 0)); // 894aac: push ebp
        R.push((R.ebp >>> 0)); // 894aad: push ebp
        R.push(0xa8b908); // 894aae: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 894ab3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 894ab8: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 894abb: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 894abf: lea ecx, [esp + 0x118]
        R.push(0x83); // 894ac6: push 0x83
        R.push((R.eax >>> 0)); // 894acb: push eax
        R.push((R.ecx >>> 0)); // 894acc: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 894acd: call 0x90d130
        R.push((R.eax >>> 0)); // 894ad2: push eax
        R.push(0x9870e8); // 894ad3: push 0x9870e8
        R.push(0xae24d0); // 894ad8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 894add: call 0x944c9f
        R.push((R.ebp >>> 0)); // 894ae2: push ebp
        R.push(0xae24d0); // 894ae3: push 0xae24d0
        R.push(0x9870e0); // 894ae8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 894aed: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 894af2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 894af5: mov dword ptr [0xb67a34], ebp
        pc = 0x894afb; continue;
      case 0x894afb:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 894afb: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x894b3e; continue; } // 894b01: jge 0x894b3e
        pc = 0x894b03; continue;
      case 0x894b03:
        R.push(0x1); // 894b03: push 1
        R.push((R.ebp >>> 0)); // 894b05: push ebp
        R.push(0xa8b80c); // 894b06: push 0xa8b80c
        R.push(0x9ccae4); // 894b0b: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 894b10: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 894b15: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 894b18: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 894b1b: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 894b1e: sub edx, esi
        R.push((R.eax >>> 0)); // 894b20: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 894b21: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 894b24: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 894b2a: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 894b2d: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 894b30: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 894b32: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 894b37: test eax, eax
        if (R.zf) { pc = 0x894b9a; continue; } // 894b39: je 0x894b9a
        pc = 0x894b3b; continue;
      case 0x894b3b:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 894b3b: inc esi
        pc = 0x894b9a; continue; // 894b3c: jmp 0x894b9a
      case 0x894b3e:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 894b3e: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 894b42: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 894b49: push ecx
        R.push((R.edx >>> 0)); // 894b4a: push edx
        R.push((R.ebp >>> 0)); // 894b4b: push ebp
        R.push((R.ebp >>> 0)); // 894b4c: push ebp
        R.push(0xa8b908); // 894b4d: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 894b52: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 894b57: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 894b5a: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 894b5e: lea ecx, [esp + 0x118]
        R.push(0x84); // 894b65: push 0x84
        R.push((R.eax >>> 0)); // 894b6a: push eax
        R.push((R.ecx >>> 0)); // 894b6b: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 894b6c: call 0x90d130
        R.push((R.eax >>> 0)); // 894b71: push eax
        R.push(0x9870e8); // 894b72: push 0x9870e8
        R.push(0xae24d0); // 894b77: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 894b7c: call 0x944c9f
        R.push((R.ebp >>> 0)); // 894b81: push ebp
        R.push(0xae24d0); // 894b82: push 0xae24d0
        R.push(0x9870e0); // 894b87: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 894b8c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 894b91: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 894b94: mov dword ptr [0xb67a34], ebp
        pc = 0x894b9a; continue;
      case 0x894b9a:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 894b9a: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x894bdd; continue; } // 894ba0: jge 0x894bdd
        pc = 0x894ba2; continue;
      case 0x894ba2:
        R.push(0x1); // 894ba2: push 1
        R.push((R.ebp >>> 0)); // 894ba4: push ebp
        R.push(0xa8b800); // 894ba5: push 0xa8b800
        R.push(0x9ccae4); // 894baa: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 894baf: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 894bb4: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 894bb7: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 894bba: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 894bbd: sub edx, esi
        R.push((R.eax >>> 0)); // 894bbf: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 894bc0: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 894bc3: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 894bc9: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 894bcc: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 894bcf: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 894bd1: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 894bd6: test eax, eax
        if (R.zf) { pc = 0x894c39; continue; } // 894bd8: je 0x894c39
        pc = 0x894bda; continue;
      case 0x894bda:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 894bda: inc esi
        pc = 0x894c39; continue; // 894bdb: jmp 0x894c39
      case 0x894bdd:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 894bdd: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 894be1: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 894be8: push ecx
        R.push((R.edx >>> 0)); // 894be9: push edx
        R.push((R.ebp >>> 0)); // 894bea: push ebp
        R.push((R.ebp >>> 0)); // 894beb: push ebp
        R.push(0xa8b908); // 894bec: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 894bf1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 894bf6: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 894bf9: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 894bfd: lea ecx, [esp + 0x118]
        R.push(0x85); // 894c04: push 0x85
        R.push((R.eax >>> 0)); // 894c09: push eax
        R.push((R.ecx >>> 0)); // 894c0a: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 894c0b: call 0x90d130
        R.push((R.eax >>> 0)); // 894c10: push eax
        R.push(0x9870e8); // 894c11: push 0x9870e8
        R.push(0xae24d0); // 894c16: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 894c1b: call 0x944c9f
        R.push((R.ebp >>> 0)); // 894c20: push ebp
        R.push(0xae24d0); // 894c21: push 0xae24d0
        R.push(0x9870e0); // 894c26: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 894c2b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 894c30: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 894c33: mov dword ptr [0xb67a34], ebp
        pc = 0x894c39; continue;
      case 0x894c39:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 894c39: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x894c7c; continue; } // 894c3f: jge 0x894c7c
        pc = 0x894c41; continue;
      case 0x894c41:
        R.push(0x1); // 894c41: push 1
        R.push((R.ebp >>> 0)); // 894c43: push ebp
        R.push(0xa8b7f0); // 894c44: push 0xa8b7f0
        R.push(0x9ccae4); // 894c49: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 894c4e: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 894c53: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 894c56: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 894c59: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 894c5c: sub edx, esi
        R.push((R.eax >>> 0)); // 894c5e: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 894c5f: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 894c62: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 894c68: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 894c6b: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 894c6e: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 894c70: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 894c75: test eax, eax
        if (R.zf) { pc = 0x894cd8; continue; } // 894c77: je 0x894cd8
        pc = 0x894c79; continue;
      case 0x894c79:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 894c79: inc esi
        pc = 0x894cd8; continue; // 894c7a: jmp 0x894cd8
      case 0x894c7c:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 894c7c: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 894c80: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 894c87: push ecx
        R.push((R.edx >>> 0)); // 894c88: push edx
        R.push((R.ebp >>> 0)); // 894c89: push ebp
        R.push((R.ebp >>> 0)); // 894c8a: push ebp
        R.push(0xa8b908); // 894c8b: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 894c90: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 894c95: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 894c98: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 894c9c: lea ecx, [esp + 0x118]
        R.push(0x87); // 894ca3: push 0x87
        R.push((R.eax >>> 0)); // 894ca8: push eax
        R.push((R.ecx >>> 0)); // 894ca9: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 894caa: call 0x90d130
        R.push((R.eax >>> 0)); // 894caf: push eax
        R.push(0x9870e8); // 894cb0: push 0x9870e8
        R.push(0xae24d0); // 894cb5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 894cba: call 0x944c9f
        R.push((R.ebp >>> 0)); // 894cbf: push ebp
        R.push(0xae24d0); // 894cc0: push 0xae24d0
        R.push(0x9870e0); // 894cc5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 894cca: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 894ccf: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 894cd2: mov dword ptr [0xb67a34], ebp
        pc = 0x894cd8; continue;
      case 0x894cd8:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 894cd8: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x894d1b; continue; } // 894cde: jge 0x894d1b
        pc = 0x894ce0; continue;
      case 0x894ce0:
        R.push(0x1); // 894ce0: push 1
        R.push((R.ebp >>> 0)); // 894ce2: push ebp
        R.push(0xa8b7e0); // 894ce3: push 0xa8b7e0
        R.push(0x9ccae4); // 894ce8: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 894ced: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 894cf2: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 894cf5: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 894cf8: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 894cfb: sub edx, esi
        R.push((R.eax >>> 0)); // 894cfd: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 894cfe: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 894d01: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 894d07: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 894d0a: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 894d0d: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 894d0f: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 894d14: test eax, eax
        if (R.zf) { pc = 0x894d77; continue; } // 894d16: je 0x894d77
        pc = 0x894d18; continue;
      case 0x894d18:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 894d18: inc esi
        pc = 0x894d77; continue; // 894d19: jmp 0x894d77
      case 0x894d1b:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 894d1b: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 894d1f: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 894d26: push ecx
        R.push((R.edx >>> 0)); // 894d27: push edx
        R.push((R.ebp >>> 0)); // 894d28: push ebp
        R.push((R.ebp >>> 0)); // 894d29: push ebp
        R.push(0xa8b908); // 894d2a: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 894d2f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 894d34: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 894d37: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 894d3b: lea ecx, [esp + 0x118]
        R.push(0x88); // 894d42: push 0x88
        R.push((R.eax >>> 0)); // 894d47: push eax
        R.push((R.ecx >>> 0)); // 894d48: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 894d49: call 0x90d130
        R.push((R.eax >>> 0)); // 894d4e: push eax
        R.push(0x9870e8); // 894d4f: push 0x9870e8
        R.push(0xae24d0); // 894d54: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 894d59: call 0x944c9f
        R.push((R.ebp >>> 0)); // 894d5e: push ebp
        R.push(0xae24d0); // 894d5f: push 0xae24d0
        R.push(0x9870e0); // 894d64: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 894d69: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 894d6e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 894d71: mov dword ptr [0xb67a34], ebp
        pc = 0x894d77; continue;
      case 0x894d77:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 894d77: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x894dba; continue; } // 894d7d: jge 0x894dba
        pc = 0x894d7f; continue;
      case 0x894d7f:
        R.push(0x1); // 894d7f: push 1
        R.push((R.ebp >>> 0)); // 894d81: push ebp
        R.push(0xa8b80c); // 894d82: push 0xa8b80c
        R.push(0x9ccae4); // 894d87: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 894d8c: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 894d91: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 894d94: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 894d97: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 894d9a: sub edx, esi
        R.push((R.eax >>> 0)); // 894d9c: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 894d9d: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 894da0: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 894da6: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 894da9: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 894dac: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 894dae: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 894db3: test eax, eax
        if (R.zf) { pc = 0x894e16; continue; } // 894db5: je 0x894e16
        pc = 0x894db7; continue;
      case 0x894db7:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 894db7: inc esi
        pc = 0x894e16; continue; // 894db8: jmp 0x894e16
      case 0x894dba:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 894dba: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 894dbe: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 894dc5: push ecx
        R.push((R.edx >>> 0)); // 894dc6: push edx
        R.push((R.ebp >>> 0)); // 894dc7: push ebp
        R.push((R.ebp >>> 0)); // 894dc8: push ebp
        R.push(0xa8b908); // 894dc9: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 894dce: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 894dd3: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 894dd6: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 894dda: lea ecx, [esp + 0x118]
        R.push(0x89); // 894de1: push 0x89
        R.push((R.eax >>> 0)); // 894de6: push eax
        R.push((R.ecx >>> 0)); // 894de7: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 894de8: call 0x90d130
        R.push((R.eax >>> 0)); // 894ded: push eax
        R.push(0x9870e8); // 894dee: push 0x9870e8
        R.push(0xae24d0); // 894df3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 894df8: call 0x944c9f
        R.push((R.ebp >>> 0)); // 894dfd: push ebp
        R.push(0xae24d0); // 894dfe: push 0xae24d0
        R.push(0x9870e0); // 894e03: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 894e08: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 894e0d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 894e10: mov dword ptr [0xb67a34], ebp
        pc = 0x894e16; continue;
      case 0x894e16:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 894e16: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x894e59; continue; } // 894e1c: jge 0x894e59
        pc = 0x894e1e; continue;
      case 0x894e1e:
        R.push(0x1); // 894e1e: push 1
        R.push((R.ebp >>> 0)); // 894e20: push ebp
        R.push(0xa8b7cc); // 894e21: push 0xa8b7cc
        R.push(0x9ccae4); // 894e26: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 894e2b: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 894e30: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 894e33: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 894e36: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 894e39: sub edx, esi
        R.push((R.eax >>> 0)); // 894e3b: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 894e3c: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 894e3f: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 894e45: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 894e48: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 894e4b: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 894e4d: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 894e52: test eax, eax
        if (R.zf) { pc = 0x894eb5; continue; } // 894e54: je 0x894eb5
        pc = 0x894e56; continue;
      case 0x894e56:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 894e56: inc esi
        pc = 0x894eb5; continue; // 894e57: jmp 0x894eb5
      case 0x894e59:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 894e59: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 894e5d: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 894e64: push ecx
        R.push((R.edx >>> 0)); // 894e65: push edx
        R.push((R.ebp >>> 0)); // 894e66: push ebp
        R.push((R.ebp >>> 0)); // 894e67: push ebp
        R.push(0xa8b908); // 894e68: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 894e6d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 894e72: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 894e75: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 894e79: lea ecx, [esp + 0x118]
        R.push(0x8a); // 894e80: push 0x8a
        R.push((R.eax >>> 0)); // 894e85: push eax
        R.push((R.ecx >>> 0)); // 894e86: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 894e87: call 0x90d130
        R.push((R.eax >>> 0)); // 894e8c: push eax
        R.push(0x9870e8); // 894e8d: push 0x9870e8
        R.push(0xae24d0); // 894e92: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 894e97: call 0x944c9f
        R.push((R.ebp >>> 0)); // 894e9c: push ebp
        R.push(0xae24d0); // 894e9d: push 0xae24d0
        R.push(0x9870e0); // 894ea2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 894ea7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 894eac: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 894eaf: mov dword ptr [0xb67a34], ebp
        pc = 0x894eb5; continue;
      case 0x894eb5:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 894eb5: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x894ef8; continue; } // 894ebb: jge 0x894ef8
        pc = 0x894ebd; continue;
      case 0x894ebd:
        R.push(0x1); // 894ebd: push 1
        R.push((R.ebp >>> 0)); // 894ebf: push ebp
        R.push(0xa8b7b8); // 894ec0: push 0xa8b7b8
        R.push(0x9ccae4); // 894ec5: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 894eca: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 894ecf: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 894ed2: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 894ed5: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 894ed8: sub edx, esi
        R.push((R.eax >>> 0)); // 894eda: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 894edb: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 894ede: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 894ee4: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 894ee7: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 894eea: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 894eec: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 894ef1: test eax, eax
        if (R.zf) { pc = 0x894f54; continue; } // 894ef3: je 0x894f54
        pc = 0x894ef5; continue;
      case 0x894ef5:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 894ef5: inc esi
        pc = 0x894f54; continue; // 894ef6: jmp 0x894f54
      case 0x894ef8:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 894ef8: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 894efc: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 894f03: push ecx
        R.push((R.edx >>> 0)); // 894f04: push edx
        R.push((R.ebp >>> 0)); // 894f05: push ebp
        R.push((R.ebp >>> 0)); // 894f06: push ebp
        R.push(0xa8b908); // 894f07: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 894f0c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 894f11: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 894f14: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 894f18: lea ecx, [esp + 0x118]
        R.push(0x8b); // 894f1f: push 0x8b
        R.push((R.eax >>> 0)); // 894f24: push eax
        R.push((R.ecx >>> 0)); // 894f25: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 894f26: call 0x90d130
        R.push((R.eax >>> 0)); // 894f2b: push eax
        R.push(0x9870e8); // 894f2c: push 0x9870e8
        R.push(0xae24d0); // 894f31: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 894f36: call 0x944c9f
        R.push((R.ebp >>> 0)); // 894f3b: push ebp
        R.push(0xae24d0); // 894f3c: push 0xae24d0
        R.push(0x9870e0); // 894f41: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 894f46: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 894f4b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 894f4e: mov dword ptr [0xb67a34], ebp
        pc = 0x894f54; continue;
      case 0x894f54:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 894f54: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x894f97; continue; } // 894f5a: jge 0x894f97
        pc = 0x894f5c; continue;
      case 0x894f5c:
        R.push(0x1); // 894f5c: push 1
        R.push((R.ebp >>> 0)); // 894f5e: push ebp
        R.push(0xa8b7a4); // 894f5f: push 0xa8b7a4
        R.push(0x9ccae4); // 894f64: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 894f69: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 894f6e: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 894f71: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 894f74: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 894f77: sub edx, esi
        R.push((R.eax >>> 0)); // 894f79: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 894f7a: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 894f7d: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 894f83: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 894f86: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 894f89: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 894f8b: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 894f90: test eax, eax
        if (R.zf) { pc = 0x894ff3; continue; } // 894f92: je 0x894ff3
        pc = 0x894f94; continue;
      case 0x894f94:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 894f94: inc esi
        pc = 0x894ff3; continue; // 894f95: jmp 0x894ff3
      case 0x894f97:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 894f97: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 894f9b: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 894fa2: push ecx
        R.push((R.edx >>> 0)); // 894fa3: push edx
        R.push((R.ebp >>> 0)); // 894fa4: push ebp
        R.push((R.ebp >>> 0)); // 894fa5: push ebp
        R.push(0xa8b908); // 894fa6: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 894fab: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 894fb0: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 894fb3: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 894fb7: lea ecx, [esp + 0x118]
        R.push(0x8c); // 894fbe: push 0x8c
        R.push((R.eax >>> 0)); // 894fc3: push eax
        R.push((R.ecx >>> 0)); // 894fc4: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 894fc5: call 0x90d130
        R.push((R.eax >>> 0)); // 894fca: push eax
        R.push(0x9870e8); // 894fcb: push 0x9870e8
        R.push(0xae24d0); // 894fd0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 894fd5: call 0x944c9f
        R.push((R.ebp >>> 0)); // 894fda: push ebp
        R.push(0xae24d0); // 894fdb: push 0xae24d0
        R.push(0x9870e0); // 894fe0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 894fe5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 894fea: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 894fed: mov dword ptr [0xb67a34], ebp
        pc = 0x894ff3; continue;
      case 0x894ff3:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 894ff3: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x895036; continue; } // 894ff9: jge 0x895036
        pc = 0x894ffb; continue;
      case 0x894ffb:
        R.push(0x1); // 894ffb: push 1
        R.push((R.ebp >>> 0)); // 894ffd: push ebp
        R.push(0xa8b794); // 894ffe: push 0xa8b794
        R.push(0x9ccae4); // 895003: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 895008: call 0x90bde0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 89500d: lea edx, [esi + esi*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 895010: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 895013: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 895016: sub edx, esi
        R.push((R.eax >>> 0)); // 895018: push eax
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 895019: lea eax, [esi + edx*4]
        R.edx = (R.m.u32(((R.ebx + 0x5f1) | 0) >>> 0)) | 0; // 89501c: mov edx, dword ptr [ebx + 0x5f1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 895022: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 895025: lea ecx, [esi + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 895028: add ecx, edx
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 89502a: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 89502f: test eax, eax
        if (R.zf) { pc = 0x895092; continue; } // 895031: je 0x895092
        pc = 0x895033; continue;
      case 0x895033:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 895033: inc esi
        pc = 0x895092; continue; // 895034: jmp 0x895092
      case 0x895036:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 895036: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 89503a: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 895041: push ecx
        R.push((R.edx >>> 0)); // 895042: push edx
        R.push((R.ebp >>> 0)); // 895043: push ebp
        R.push((R.ebp >>> 0)); // 895044: push ebp
        R.push(0xa8b908); // 895045: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 89504a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 89504f: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 895052: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 895056: lea ecx, [esp + 0x118]
        R.push(0x8d); // 89505d: push 0x8d
        R.push((R.eax >>> 0)); // 895062: push eax
        R.push((R.ecx >>> 0)); // 895063: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 895064: call 0x90d130
        R.push((R.eax >>> 0)); // 895069: push eax
        R.push(0x9870e8); // 89506a: push 0x9870e8
        R.push(0xae24d0); // 89506f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 895074: call 0x944c9f
        R.push((R.ebp >>> 0)); // 895079: push ebp
        R.push(0xae24d0); // 89507a: push 0xae24d0
        R.push(0x9870e0); // 89507f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 895084: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 895089: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 89508c: mov dword ptr [0xb67a34], ebp
        pc = 0x895092; continue;
      case 0x895092:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0), 32); // 895092: cmp esi, dword ptr [ebx + 0x5f5]
        if (!R.cL) { pc = 0x8950f6; continue; } // 895098: jge 0x8950f6
        pc = 0x89509a; continue;
      case 0x89509a:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 89509a: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 89509e: lea eax, [esp + 0x118]
        R.push((R.edx >>> 0)); // 8950a5: push edx
        R.push((R.eax >>> 0)); // 8950a6: push eax
        R.push((R.ebp >>> 0)); // 8950a7: push ebp
        R.push((R.ebp >>> 0)); // 8950a8: push ebp
        R.push(0xa8b908); // 8950a9: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8950ae: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8950b3: add esp, 0x14
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8950b6: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 8950ba: lea edx, [esp + 0x118]
        R.push(0x92); // 8950c1: push 0x92
        R.push((R.ecx >>> 0)); // 8950c6: push ecx
        R.push((R.edx >>> 0)); // 8950c7: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8950c8: call 0x90d130
        R.push((R.eax >>> 0)); // 8950cd: push eax
        R.push(0x9870e8); // 8950ce: push 0x9870e8
        R.push(0xae24d0); // 8950d3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8950d8: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8950dd: push ebp
        R.push(0xae24d0); // 8950de: push 0xae24d0
        R.push(0x9870e0); // 8950e3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8950e8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8950ed: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 8950f0: mov dword ptr [0xb67a34], ebp
        pc = 0x8950f6; continue;
      case 0x8950f6:
        R.push(0x1a717); // 8950f6: push 0x1a717
        R.m.w32(((R.ebx + 0x5fd) | 0) >>> 0, 0x11); // 8950fb: mov dword ptr [ebx + 0x5fd], 0x11
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 895105: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 89510a: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 89510d: mov dword ptr [esp + 0x14], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 895111: cmp eax, ebp
        R.m.w32(((R.esp + 0x700) | 0) >>> 0, 0x1); // 895113: mov dword ptr [esp + 0x700], 1
        if (R.zf) { pc = 0x895142; continue; } // 89511e: je 0x895142
        pc = 0x895120; continue;
      case 0x895120:
        R.push(0x5a53c0); // 895120: push 0x5a53c0
        R.push(0x5b27c0); // 895125: push 0x5b27c0
        R.esi = (((R.eax + 0x4) | 0)) | 0; // 89512a: lea esi, [eax + 4]
        R.push(0x11); // 89512d: push 0x11
        R.push(0x18e3); // 89512f: push 0x18e3
        R.push((R.esi >>> 0)); // 895134: push esi
        R.m.w32(((R.eax) | 0) >>> 0, 0x11); // 895135: mov dword ptr [eax], 0x11
        R.call(0x9463af, { n: 5, thisEcx: false, calleeClean: true }); // 89513b: call 0x9463af
        pc = 0x895144; continue; // 895140: jmp 0x895144
      case 0x895142:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 895142: xor esi, esi
        pc = 0x895144; continue;
      case 0x895144:
        R.eax = (R.m.u32(((R.ebx + 0x5fd) | 0) >>> 0)) | 0; // 895144: mov eax, dword ptr [ebx + 0x5fd]
        R.m.w32(((R.esp + 0x700) | 0) >>> 0, (R.edi >>> 0)); // 89514a: mov dword ptr [esp + 0x700], edi
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 895151: cmp eax, ebp
        R.m.w32(((R.ebx + 0x5f9) | 0) >>> 0, (R.esi >>> 0)); // 895153: mov dword ptr [ebx + 0x5f9], esi
        if (R.cLE) { pc = 0x8951b1; continue; } // 895159: jle 0x8951b1
        pc = 0x89515b; continue;
      case 0x89515b:
        R.push(0x1); // 89515b: push 1
        R.push((R.ebp >>> 0)); // 89515d: push ebp
        R.push(0xa8b784); // 89515e: push 0xa8b784
        R.push(0x9ccae4); // 895163: push 0x9ccae4
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 895168: call 0x90bde0
        R.ecx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 89516d: mov ecx, dword ptr [ebx + 0x5f9]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 895173: add esp, 8
        R.push((R.eax >>> 0)); // 895176: push eax
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 895177: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 89517c: test eax, eax
        if (R.zf) { pc = 0x89520d; continue; } // 89517e: je 0x89520d
        pc = 0x895184; continue;
      case 0x895184:
        R.edi = (0xa782b0) | 0; // 895184: mov edi, 0xa782b0
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 895189: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 89518c: xor eax, eax
        R.ebp = (0x1) | 0; // 89518e: mov ebp, 1
        R.str('repne scasb'); // 895193: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 895195: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 895197: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 895199: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 89519b: mov esi, edi
        R.edi = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 89519d: mov edi, dword ptr [ebx + 0x5f9]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 8951a3: shr ecx, 2
        R.str('rep movsd'); // 8951a6: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 8951a8: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 8951aa: and ecx, 3
        R.str('rep movsb'); // 8951ad: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x89520d; continue; // 8951af: jmp 0x89520d
      case 0x8951b1:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8951b1: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 8951b5: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 8951bc: push ecx
        R.push((R.edx >>> 0)); // 8951bd: push edx
        R.push((R.ebp >>> 0)); // 8951be: push ebp
        R.push((R.ebp >>> 0)); // 8951bf: push ebp
        R.push(0xa8b908); // 8951c0: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8951c5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8951ca: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 8951cd: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 8951d1: lea ecx, [esp + 0x118]
        R.push(0x9d); // 8951d8: push 0x9d
        R.push((R.eax >>> 0)); // 8951dd: push eax
        R.push((R.ecx >>> 0)); // 8951de: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8951df: call 0x90d130
        R.push((R.eax >>> 0)); // 8951e4: push eax
        R.push(0x9870e8); // 8951e5: push 0x9870e8
        R.push(0xae24d0); // 8951ea: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8951ef: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8951f4: push ebp
        R.push(0xae24d0); // 8951f5: push 0xae24d0
        R.push(0x9870e0); // 8951fa: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8951ff: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 895204: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 895207: mov dword ptr [0xb67a34], ebp
        pc = 0x89520d; continue;
      case 0x89520d:
        R.sub((R.ebp >>> 0), R.m.u32(((R.ebx + 0x5fd) | 0) >>> 0), 32); // 89520d: cmp ebp, dword ptr [ebx + 0x5fd]
        if (!R.cL) { pc = 0x895282; continue; } // 895213: jge 0x895282
        pc = 0x895215; continue;
      case 0x895215:
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 895215: lea edx, [ebp + ebp*4]
        R.push(0x1); // 895219: push 1
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 89521b: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 89521e: sub edx, ebp
        R.push(0x0); // 895220: push 0
        R.push(0xa8b768); // 895222: push 0xa8b768
        R.push(0x9ccae4); // 895227: push 0x9ccae4
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 89522c: lea eax, [ebp + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 895230: lea eax, [eax + eax*4]
        R.esi = (((R.ebp + R.eax * 2) | 0)) | 0; // 895233: lea esi, [ebp + eax*2]
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 895237: call 0x90bde0
        R.ecx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 89523c: mov ecx, dword ptr [ebx + 0x5f9]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 895242: add esp, 8
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 895245: add ecx, esi
        R.push((R.eax >>> 0)); // 895247: push eax
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 895248: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 89524d: test eax, eax
        if (R.zf) { pc = 0x8952e5; continue; } // 89524f: je 0x8952e5
        pc = 0x895255; continue;
      case 0x895255:
        R.edx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 895255: mov edx, dword ptr [ebx + 0x5f9]
        R.edi = (0xa8b758) | 0; // 89525b: mov edi, 0xa8b758
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 895260: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 895263: xor eax, eax
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 895265: add edx, esi
        R.str('repne scasb'); // 895267: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 895269: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 89526b: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 89526d: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 89526f: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 895271: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 895273: shr ecx, 2
        R.str('rep movsd'); // 895276: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 895278: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 89527a: and ecx, 3
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 89527d: inc ebp
        R.str('rep movsb'); // 89527e: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x8952e5; continue; // 895280: jmp 0x8952e5
      case 0x895282:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 895282: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 895286: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 89528d: push ecx
        R.push((R.edx >>> 0)); // 89528e: push edx
        R.push(0x0); // 89528f: push 0
        R.push(0x0); // 895291: push 0
        R.push(0xa8b908); // 895293: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 895298: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 89529d: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 8952a0: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 8952a4: lea ecx, [esp + 0x118]
        R.push(0x9e); // 8952ab: push 0x9e
        R.push((R.eax >>> 0)); // 8952b0: push eax
        R.push((R.ecx >>> 0)); // 8952b1: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8952b2: call 0x90d130
        R.push((R.eax >>> 0)); // 8952b7: push eax
        R.push(0x9870e8); // 8952b8: push 0x9870e8
        R.push(0xae24d0); // 8952bd: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8952c2: call 0x944c9f
        R.push(0x0); // 8952c7: push 0
        R.push(0xae24d0); // 8952c9: push 0xae24d0
        R.push(0x9870e0); // 8952ce: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8952d3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8952d8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8952db: mov dword ptr [0xb67a34], 0
        pc = 0x8952e5; continue;
      case 0x8952e5:
        R.sub((R.ebp >>> 0), R.m.u32(((R.ebx + 0x5fd) | 0) >>> 0), 32); // 8952e5: cmp ebp, dword ptr [ebx + 0x5fd]
        if (!R.cL) { pc = 0x89535a; continue; } // 8952eb: jge 0x89535a
        pc = 0x8952ed; continue;
      case 0x8952ed:
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 8952ed: lea edx, [ebp + ebp*4]
        R.push(0x1); // 8952f1: push 1
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 8952f3: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 8952f6: sub edx, ebp
        R.push(0x0); // 8952f8: push 0
        R.push(0xa8b858); // 8952fa: push 0xa8b858
        R.push(0x9ccae4); // 8952ff: push 0x9ccae4
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 895304: lea eax, [ebp + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 895308: lea eax, [eax + eax*4]
        R.esi = (((R.ebp + R.eax * 2) | 0)) | 0; // 89530b: lea esi, [ebp + eax*2]
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 89530f: call 0x90bde0
        R.ecx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 895314: mov ecx, dword ptr [ebx + 0x5f9]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 89531a: add esp, 8
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 89531d: add ecx, esi
        R.push((R.eax >>> 0)); // 89531f: push eax
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 895320: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 895325: test eax, eax
        if (R.zf) { pc = 0x8953bd; continue; } // 895327: je 0x8953bd
        pc = 0x89532d; continue;
      case 0x89532d:
        R.edx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 89532d: mov edx, dword ptr [ebx + 0x5f9]
        R.edi = (0xa8b748) | 0; // 895333: mov edi, 0xa8b748
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 895338: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 89533b: xor eax, eax
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 89533d: add edx, esi
        R.str('repne scasb'); // 89533f: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 895341: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 895343: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 895345: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 895347: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 895349: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 89534b: shr ecx, 2
        R.str('rep movsd'); // 89534e: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 895350: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 895352: and ecx, 3
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 895355: inc ebp
        R.str('rep movsb'); // 895356: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x8953bd; continue; // 895358: jmp 0x8953bd
      case 0x89535a:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 89535a: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 89535e: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 895365: push ecx
        R.push((R.edx >>> 0)); // 895366: push edx
        R.push(0x0); // 895367: push 0
        R.push(0x0); // 895369: push 0
        R.push(0xa8b908); // 89536b: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 895370: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 895375: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 895378: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 89537c: lea ecx, [esp + 0x118]
        R.push(0x9f); // 895383: push 0x9f
        R.push((R.eax >>> 0)); // 895388: push eax
        R.push((R.ecx >>> 0)); // 895389: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 89538a: call 0x90d130
        R.push((R.eax >>> 0)); // 89538f: push eax
        R.push(0x9870e8); // 895390: push 0x9870e8
        R.push(0xae24d0); // 895395: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 89539a: call 0x944c9f
        R.push(0x0); // 89539f: push 0
        R.push(0xae24d0); // 8953a1: push 0xae24d0
        R.push(0x9870e0); // 8953a6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8953ab: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8953b0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8953b3: mov dword ptr [0xb67a34], 0
        pc = 0x8953bd; continue;
      case 0x8953bd:
        R.sub((R.ebp >>> 0), R.m.u32(((R.ebx + 0x5fd) | 0) >>> 0), 32); // 8953bd: cmp ebp, dword ptr [ebx + 0x5fd]
        if (!R.cL) { pc = 0x895432; continue; } // 8953c3: jge 0x895432
        pc = 0x8953c5; continue;
      case 0x8953c5:
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 8953c5: lea edx, [ebp + ebp*4]
        R.push(0x1); // 8953c9: push 1
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 8953cb: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 8953ce: sub edx, ebp
        R.push(0x0); // 8953d0: push 0
        R.push(0xa8b730); // 8953d2: push 0xa8b730
        R.push(0x9ccae4); // 8953d7: push 0x9ccae4
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 8953dc: lea eax, [ebp + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8953e0: lea eax, [eax + eax*4]
        R.esi = (((R.ebp + R.eax * 2) | 0)) | 0; // 8953e3: lea esi, [ebp + eax*2]
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 8953e7: call 0x90bde0
        R.ecx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 8953ec: mov ecx, dword ptr [ebx + 0x5f9]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8953f2: add esp, 8
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 8953f5: add ecx, esi
        R.push((R.eax >>> 0)); // 8953f7: push eax
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 8953f8: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8953fd: test eax, eax
        if (R.zf) { pc = 0x895495; continue; } // 8953ff: je 0x895495
        pc = 0x895405; continue;
      case 0x895405:
        R.edx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 895405: mov edx, dword ptr [ebx + 0x5f9]
        R.edi = (0xa8b720) | 0; // 89540b: mov edi, 0xa8b720
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 895410: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 895413: xor eax, eax
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 895415: add edx, esi
        R.str('repne scasb'); // 895417: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 895419: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 89541b: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 89541d: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 89541f: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 895421: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 895423: shr ecx, 2
        R.str('rep movsd'); // 895426: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 895428: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 89542a: and ecx, 3
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 89542d: inc ebp
        R.str('rep movsb'); // 89542e: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x895495; continue; // 895430: jmp 0x895495
      case 0x895432:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 895432: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 895436: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 89543d: push ecx
        R.push((R.edx >>> 0)); // 89543e: push edx
        R.push(0x0); // 89543f: push 0
        R.push(0x0); // 895441: push 0
        R.push(0xa8b908); // 895443: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 895448: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 89544d: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 895450: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 895454: lea ecx, [esp + 0x118]
        R.push(0xa0); // 89545b: push 0xa0
        R.push((R.eax >>> 0)); // 895460: push eax
        R.push((R.ecx >>> 0)); // 895461: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 895462: call 0x90d130
        R.push((R.eax >>> 0)); // 895467: push eax
        R.push(0x9870e8); // 895468: push 0x9870e8
        R.push(0xae24d0); // 89546d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 895472: call 0x944c9f
        R.push(0x0); // 895477: push 0
        R.push(0xae24d0); // 895479: push 0xae24d0
        R.push(0x9870e0); // 89547e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 895483: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 895488: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 89548b: mov dword ptr [0xb67a34], 0
        pc = 0x895495; continue;
      case 0x895495:
        R.sub((R.ebp >>> 0), R.m.u32(((R.ebx + 0x5fd) | 0) >>> 0), 32); // 895495: cmp ebp, dword ptr [ebx + 0x5fd]
        if (!R.cL) { pc = 0x89550a; continue; } // 89549b: jge 0x89550a
        pc = 0x89549d; continue;
      case 0x89549d:
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 89549d: lea edx, [ebp + ebp*4]
        R.push(0x1); // 8954a1: push 1
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 8954a3: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 8954a6: sub edx, ebp
        R.push(0x0); // 8954a8: push 0
        R.push(0xa8b7f0); // 8954aa: push 0xa8b7f0
        R.push(0x9ccae4); // 8954af: push 0x9ccae4
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 8954b4: lea eax, [ebp + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8954b8: lea eax, [eax + eax*4]
        R.esi = (((R.ebp + R.eax * 2) | 0)) | 0; // 8954bb: lea esi, [ebp + eax*2]
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 8954bf: call 0x90bde0
        R.ecx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 8954c4: mov ecx, dword ptr [ebx + 0x5f9]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8954ca: add esp, 8
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 8954cd: add ecx, esi
        R.push((R.eax >>> 0)); // 8954cf: push eax
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 8954d0: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8954d5: test eax, eax
        if (R.zf) { pc = 0x89556d; continue; } // 8954d7: je 0x89556d
        pc = 0x8954dd; continue;
      case 0x8954dd:
        R.edx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 8954dd: mov edx, dword ptr [ebx + 0x5f9]
        R.edi = (0xa1594c) | 0; // 8954e3: mov edi, 0xa1594c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 8954e8: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8954eb: xor eax, eax
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 8954ed: add edx, esi
        R.str('repne scasb'); // 8954ef: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 8954f1: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 8954f3: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 8954f5: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 8954f7: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 8954f9: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 8954fb: shr ecx, 2
        R.str('rep movsd'); // 8954fe: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 895500: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 895502: and ecx, 3
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 895505: inc ebp
        R.str('rep movsb'); // 895506: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x89556d; continue; // 895508: jmp 0x89556d
      case 0x89550a:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 89550a: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 89550e: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 895515: push ecx
        R.push((R.edx >>> 0)); // 895516: push edx
        R.push(0x0); // 895517: push 0
        R.push(0x0); // 895519: push 0
        R.push(0xa8b908); // 89551b: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 895520: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 895525: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 895528: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 89552c: lea ecx, [esp + 0x118]
        R.push(0xa1); // 895533: push 0xa1
        R.push((R.eax >>> 0)); // 895538: push eax
        R.push((R.ecx >>> 0)); // 895539: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 89553a: call 0x90d130
        R.push((R.eax >>> 0)); // 89553f: push eax
        R.push(0x9870e8); // 895540: push 0x9870e8
        R.push(0xae24d0); // 895545: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 89554a: call 0x944c9f
        R.push(0x0); // 89554f: push 0
        R.push(0xae24d0); // 895551: push 0xae24d0
        R.push(0x9870e0); // 895556: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 89555b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 895560: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 895563: mov dword ptr [0xb67a34], 0
        pc = 0x89556d; continue;
      case 0x89556d:
        R.sub((R.ebp >>> 0), R.m.u32(((R.ebx + 0x5fd) | 0) >>> 0), 32); // 89556d: cmp ebp, dword ptr [ebx + 0x5fd]
        if (!R.cL) { pc = 0x8955e2; continue; } // 895573: jge 0x8955e2
        pc = 0x895575; continue;
      case 0x895575:
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 895575: lea edx, [ebp + ebp*4]
        R.push(0x1); // 895579: push 1
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 89557b: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 89557e: sub edx, ebp
        R.push(0x0); // 895580: push 0
        R.push(0xa8b710); // 895582: push 0xa8b710
        R.push(0x9ccae4); // 895587: push 0x9ccae4
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 89558c: lea eax, [ebp + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 895590: lea eax, [eax + eax*4]
        R.esi = (((R.ebp + R.eax * 2) | 0)) | 0; // 895593: lea esi, [ebp + eax*2]
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 895597: call 0x90bde0
        R.ecx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 89559c: mov ecx, dword ptr [ebx + 0x5f9]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8955a2: add esp, 8
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 8955a5: add ecx, esi
        R.push((R.eax >>> 0)); // 8955a7: push eax
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 8955a8: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8955ad: test eax, eax
        if (R.zf) { pc = 0x895645; continue; } // 8955af: je 0x895645
        pc = 0x8955b5; continue;
      case 0x8955b5:
        R.edx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 8955b5: mov edx, dword ptr [ebx + 0x5f9]
        R.edi = (0xa78298) | 0; // 8955bb: mov edi, 0xa78298
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 8955c0: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8955c3: xor eax, eax
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 8955c5: add edx, esi
        R.str('repne scasb'); // 8955c7: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 8955c9: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 8955cb: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 8955cd: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 8955cf: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 8955d1: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 8955d3: shr ecx, 2
        R.str('rep movsd'); // 8955d6: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 8955d8: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 8955da: and ecx, 3
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 8955dd: inc ebp
        R.str('rep movsb'); // 8955de: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x895645; continue; // 8955e0: jmp 0x895645
      case 0x8955e2:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8955e2: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 8955e6: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 8955ed: push ecx
        R.push((R.edx >>> 0)); // 8955ee: push edx
        R.push(0x0); // 8955ef: push 0
        R.push(0x0); // 8955f1: push 0
        R.push(0xa8b908); // 8955f3: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8955f8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8955fd: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 895600: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 895604: lea ecx, [esp + 0x118]
        R.push(0xa2); // 89560b: push 0xa2
        R.push((R.eax >>> 0)); // 895610: push eax
        R.push((R.ecx >>> 0)); // 895611: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 895612: call 0x90d130
        R.push((R.eax >>> 0)); // 895617: push eax
        R.push(0x9870e8); // 895618: push 0x9870e8
        R.push(0xae24d0); // 89561d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 895622: call 0x944c9f
        R.push(0x0); // 895627: push 0
        R.push(0xae24d0); // 895629: push 0xae24d0
        R.push(0x9870e0); // 89562e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 895633: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 895638: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 89563b: mov dword ptr [0xb67a34], 0
        pc = 0x895645; continue;
      case 0x895645:
        R.sub((R.ebp >>> 0), R.m.u32(((R.ebx + 0x5fd) | 0) >>> 0), 32); // 895645: cmp ebp, dword ptr [ebx + 0x5fd]
        if (!R.cL) { pc = 0x8956ba; continue; } // 89564b: jge 0x8956ba
        pc = 0x89564d; continue;
      case 0x89564d:
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 89564d: lea edx, [ebp + ebp*4]
        R.push(0x1); // 895651: push 1
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 895653: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 895656: sub edx, ebp
        R.push(0x0); // 895658: push 0
        R.push(0xa8b6f4); // 89565a: push 0xa8b6f4
        R.push(0x9ccae4); // 89565f: push 0x9ccae4
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 895664: lea eax, [ebp + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 895668: lea eax, [eax + eax*4]
        R.esi = (((R.ebp + R.eax * 2) | 0)) | 0; // 89566b: lea esi, [ebp + eax*2]
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 89566f: call 0x90bde0
        R.ecx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 895674: mov ecx, dword ptr [ebx + 0x5f9]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 89567a: add esp, 8
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 89567d: add ecx, esi
        R.push((R.eax >>> 0)); // 89567f: push eax
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 895680: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 895685: test eax, eax
        if (R.zf) { pc = 0x89571d; continue; } // 895687: je 0x89571d
        pc = 0x89568d; continue;
      case 0x89568d:
        R.edx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 89568d: mov edx, dword ptr [ebx + 0x5f9]
        R.edi = (0xa8b6e4) | 0; // 895693: mov edi, 0xa8b6e4
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 895698: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 89569b: xor eax, eax
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 89569d: add edx, esi
        R.str('repne scasb'); // 89569f: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 8956a1: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 8956a3: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 8956a5: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 8956a7: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 8956a9: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 8956ab: shr ecx, 2
        R.str('rep movsd'); // 8956ae: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 8956b0: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 8956b2: and ecx, 3
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 8956b5: inc ebp
        R.str('rep movsb'); // 8956b6: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x89571d; continue; // 8956b8: jmp 0x89571d
      case 0x8956ba:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8956ba: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 8956be: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 8956c5: push ecx
        R.push((R.edx >>> 0)); // 8956c6: push edx
        R.push(0x0); // 8956c7: push 0
        R.push(0x0); // 8956c9: push 0
        R.push(0xa8b908); // 8956cb: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8956d0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8956d5: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 8956d8: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 8956dc: lea ecx, [esp + 0x118]
        R.push(0xa3); // 8956e3: push 0xa3
        R.push((R.eax >>> 0)); // 8956e8: push eax
        R.push((R.ecx >>> 0)); // 8956e9: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8956ea: call 0x90d130
        R.push((R.eax >>> 0)); // 8956ef: push eax
        R.push(0x9870e8); // 8956f0: push 0x9870e8
        R.push(0xae24d0); // 8956f5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8956fa: call 0x944c9f
        R.push(0x0); // 8956ff: push 0
        R.push(0xae24d0); // 895701: push 0xae24d0
        R.push(0x9870e0); // 895706: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 89570b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 895710: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 895713: mov dword ptr [0xb67a34], 0
        pc = 0x89571d; continue;
      case 0x89571d:
        R.sub((R.ebp >>> 0), R.m.u32(((R.ebx + 0x5fd) | 0) >>> 0), 32); // 89571d: cmp ebp, dword ptr [ebx + 0x5fd]
        if (!R.cL) { pc = 0x895792; continue; } // 895723: jge 0x895792
        pc = 0x895725; continue;
      case 0x895725:
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 895725: lea edx, [ebp + ebp*4]
        R.push(0x1); // 895729: push 1
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 89572b: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 89572e: sub edx, ebp
        R.push(0x0); // 895730: push 0
        R.push(0xa8b6c8); // 895732: push 0xa8b6c8
        R.push(0x9ccae4); // 895737: push 0x9ccae4
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 89573c: lea eax, [ebp + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 895740: lea eax, [eax + eax*4]
        R.esi = (((R.ebp + R.eax * 2) | 0)) | 0; // 895743: lea esi, [ebp + eax*2]
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 895747: call 0x90bde0
        R.ecx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 89574c: mov ecx, dword ptr [ebx + 0x5f9]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 895752: add esp, 8
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 895755: add ecx, esi
        R.push((R.eax >>> 0)); // 895757: push eax
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 895758: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 89575d: test eax, eax
        if (R.zf) { pc = 0x8957f5; continue; } // 89575f: je 0x8957f5
        pc = 0x895765; continue;
      case 0x895765:
        R.edx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 895765: mov edx, dword ptr [ebx + 0x5f9]
        R.edi = (0xa1593c) | 0; // 89576b: mov edi, 0xa1593c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 895770: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 895773: xor eax, eax
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 895775: add edx, esi
        R.str('repne scasb'); // 895777: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 895779: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 89577b: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 89577d: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 89577f: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 895781: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 895783: shr ecx, 2
        R.str('rep movsd'); // 895786: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 895788: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 89578a: and ecx, 3
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 89578d: inc ebp
        R.str('rep movsb'); // 89578e: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x8957f5; continue; // 895790: jmp 0x8957f5
      case 0x895792:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 895792: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 895796: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 89579d: push ecx
        R.push((R.edx >>> 0)); // 89579e: push edx
        R.push(0x0); // 89579f: push 0
        R.push(0x0); // 8957a1: push 0
        R.push(0xa8b908); // 8957a3: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8957a8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8957ad: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 8957b0: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 8957b4: lea ecx, [esp + 0x118]
        R.push(0xa4); // 8957bb: push 0xa4
        R.push((R.eax >>> 0)); // 8957c0: push eax
        R.push((R.ecx >>> 0)); // 8957c1: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8957c2: call 0x90d130
        R.push((R.eax >>> 0)); // 8957c7: push eax
        R.push(0x9870e8); // 8957c8: push 0x9870e8
        R.push(0xae24d0); // 8957cd: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8957d2: call 0x944c9f
        R.push(0x0); // 8957d7: push 0
        R.push(0xae24d0); // 8957d9: push 0xae24d0
        R.push(0x9870e0); // 8957de: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8957e3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8957e8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8957eb: mov dword ptr [0xb67a34], 0
        pc = 0x8957f5; continue;
      case 0x8957f5:
        R.sub((R.ebp >>> 0), R.m.u32(((R.ebx + 0x5fd) | 0) >>> 0), 32); // 8957f5: cmp ebp, dword ptr [ebx + 0x5fd]
        if (!R.cL) { pc = 0x89586a; continue; } // 8957fb: jge 0x89586a
        pc = 0x8957fd; continue;
      case 0x8957fd:
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 8957fd: lea edx, [ebp + ebp*4]
        R.push(0x1); // 895801: push 1
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 895803: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 895806: sub edx, ebp
        R.push(0x0); // 895808: push 0
        R.push(0xa8b6b4); // 89580a: push 0xa8b6b4
        R.push(0x9ccae4); // 89580f: push 0x9ccae4
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 895814: lea eax, [ebp + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 895818: lea eax, [eax + eax*4]
        R.esi = (((R.ebp + R.eax * 2) | 0)) | 0; // 89581b: lea esi, [ebp + eax*2]
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 89581f: call 0x90bde0
        R.ecx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 895824: mov ecx, dword ptr [ebx + 0x5f9]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 89582a: add esp, 8
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 89582d: add ecx, esi
        R.push((R.eax >>> 0)); // 89582f: push eax
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 895830: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 895835: test eax, eax
        if (R.zf) { pc = 0x8958cd; continue; } // 895837: je 0x8958cd
        pc = 0x89583d; continue;
      case 0x89583d:
        R.edx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 89583d: mov edx, dword ptr [ebx + 0x5f9]
        R.edi = (0xa7828c) | 0; // 895843: mov edi, 0xa7828c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 895848: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 89584b: xor eax, eax
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 89584d: add edx, esi
        R.str('repne scasb'); // 89584f: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 895851: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 895853: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 895855: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 895857: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 895859: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 89585b: shr ecx, 2
        R.str('rep movsd'); // 89585e: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 895860: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 895862: and ecx, 3
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 895865: inc ebp
        R.str('rep movsb'); // 895866: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x8958cd; continue; // 895868: jmp 0x8958cd
      case 0x89586a:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 89586a: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 89586e: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 895875: push ecx
        R.push((R.edx >>> 0)); // 895876: push edx
        R.push(0x0); // 895877: push 0
        R.push(0x0); // 895879: push 0
        R.push(0xa8b908); // 89587b: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 895880: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 895885: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 895888: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 89588c: lea ecx, [esp + 0x118]
        R.push(0xa5); // 895893: push 0xa5
        R.push((R.eax >>> 0)); // 895898: push eax
        R.push((R.ecx >>> 0)); // 895899: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 89589a: call 0x90d130
        R.push((R.eax >>> 0)); // 89589f: push eax
        R.push(0x9870e8); // 8958a0: push 0x9870e8
        R.push(0xae24d0); // 8958a5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8958aa: call 0x944c9f
        R.push(0x0); // 8958af: push 0
        R.push(0xae24d0); // 8958b1: push 0xae24d0
        R.push(0x9870e0); // 8958b6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8958bb: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8958c0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8958c3: mov dword ptr [0xb67a34], 0
        pc = 0x8958cd; continue;
      case 0x8958cd:
        R.sub((R.ebp >>> 0), R.m.u32(((R.ebx + 0x5fd) | 0) >>> 0), 32); // 8958cd: cmp ebp, dword ptr [ebx + 0x5fd]
        if (!R.cL) { pc = 0x895942; continue; } // 8958d3: jge 0x895942
        pc = 0x8958d5; continue;
      case 0x8958d5:
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 8958d5: lea edx, [ebp + ebp*4]
        R.push(0x1); // 8958d9: push 1
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 8958db: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 8958de: sub edx, ebp
        R.push(0x0); // 8958e0: push 0
        R.push(0xa8b6a4); // 8958e2: push 0xa8b6a4
        R.push(0x9ccae4); // 8958e7: push 0x9ccae4
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 8958ec: lea eax, [ebp + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8958f0: lea eax, [eax + eax*4]
        R.esi = (((R.ebp + R.eax * 2) | 0)) | 0; // 8958f3: lea esi, [ebp + eax*2]
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 8958f7: call 0x90bde0
        R.ecx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 8958fc: mov ecx, dword ptr [ebx + 0x5f9]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 895902: add esp, 8
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 895905: add ecx, esi
        R.push((R.eax >>> 0)); // 895907: push eax
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 895908: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 89590d: test eax, eax
        if (R.zf) { pc = 0x8959a5; continue; } // 89590f: je 0x8959a5
        pc = 0x895915; continue;
      case 0x895915:
        R.edx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 895915: mov edx, dword ptr [ebx + 0x5f9]
        R.edi = (0xa782a0) | 0; // 89591b: mov edi, 0xa782a0
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 895920: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 895923: xor eax, eax
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 895925: add edx, esi
        R.str('repne scasb'); // 895927: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 895929: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 89592b: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 89592d: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 89592f: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 895931: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 895933: shr ecx, 2
        R.str('rep movsd'); // 895936: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 895938: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 89593a: and ecx, 3
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 89593d: inc ebp
        R.str('rep movsb'); // 89593e: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x8959a5; continue; // 895940: jmp 0x8959a5
      case 0x895942:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 895942: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 895946: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 89594d: push ecx
        R.push((R.edx >>> 0)); // 89594e: push edx
        R.push(0x0); // 89594f: push 0
        R.push(0x0); // 895951: push 0
        R.push(0xa8b908); // 895953: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 895958: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 89595d: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 895960: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 895964: lea ecx, [esp + 0x118]
        R.push(0xa6); // 89596b: push 0xa6
        R.push((R.eax >>> 0)); // 895970: push eax
        R.push((R.ecx >>> 0)); // 895971: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 895972: call 0x90d130
        R.push((R.eax >>> 0)); // 895977: push eax
        R.push(0x9870e8); // 895978: push 0x9870e8
        R.push(0xae24d0); // 89597d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 895982: call 0x944c9f
        R.push(0x0); // 895987: push 0
        R.push(0xae24d0); // 895989: push 0xae24d0
        R.push(0x9870e0); // 89598e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 895993: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 895998: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 89599b: mov dword ptr [0xb67a34], 0
        pc = 0x8959a5; continue;
      case 0x8959a5:
        R.sub((R.ebp >>> 0), R.m.u32(((R.ebx + 0x5fd) | 0) >>> 0), 32); // 8959a5: cmp ebp, dword ptr [ebx + 0x5fd]
        if (!R.cL) { pc = 0x895a1a; continue; } // 8959ab: jge 0x895a1a
        pc = 0x8959ad; continue;
      case 0x8959ad:
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 8959ad: lea edx, [ebp + ebp*4]
        R.push(0x1); // 8959b1: push 1
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 8959b3: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 8959b6: sub edx, ebp
        R.push(0x0); // 8959b8: push 0
        R.push(0xa8b694); // 8959ba: push 0xa8b694
        R.push(0x9ccae4); // 8959bf: push 0x9ccae4
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 8959c4: lea eax, [ebp + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8959c8: lea eax, [eax + eax*4]
        R.esi = (((R.ebp + R.eax * 2) | 0)) | 0; // 8959cb: lea esi, [ebp + eax*2]
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 8959cf: call 0x90bde0
        R.ecx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 8959d4: mov ecx, dword ptr [ebx + 0x5f9]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8959da: add esp, 8
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 8959dd: add ecx, esi
        R.push((R.eax >>> 0)); // 8959df: push eax
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 8959e0: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8959e5: test eax, eax
        if (R.zf) { pc = 0x895a7d; continue; } // 8959e7: je 0x895a7d
        pc = 0x8959ed; continue;
      case 0x8959ed:
        R.edx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 8959ed: mov edx, dword ptr [ebx + 0x5f9]
        R.edi = (0xa782a8) | 0; // 8959f3: mov edi, 0xa782a8
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 8959f8: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8959fb: xor eax, eax
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 8959fd: add edx, esi
        R.str('repne scasb'); // 8959ff: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 895a01: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 895a03: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 895a05: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 895a07: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 895a09: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 895a0b: shr ecx, 2
        R.str('rep movsd'); // 895a0e: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 895a10: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 895a12: and ecx, 3
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 895a15: inc ebp
        R.str('rep movsb'); // 895a16: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x895a7d; continue; // 895a18: jmp 0x895a7d
      case 0x895a1a:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 895a1a: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 895a1e: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 895a25: push ecx
        R.push((R.edx >>> 0)); // 895a26: push edx
        R.push(0x0); // 895a27: push 0
        R.push(0x0); // 895a29: push 0
        R.push(0xa8b908); // 895a2b: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 895a30: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 895a35: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 895a38: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 895a3c: lea ecx, [esp + 0x118]
        R.push(0xa7); // 895a43: push 0xa7
        R.push((R.eax >>> 0)); // 895a48: push eax
        R.push((R.ecx >>> 0)); // 895a49: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 895a4a: call 0x90d130
        R.push((R.eax >>> 0)); // 895a4f: push eax
        R.push(0x9870e8); // 895a50: push 0x9870e8
        R.push(0xae24d0); // 895a55: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 895a5a: call 0x944c9f
        R.push(0x0); // 895a5f: push 0
        R.push(0xae24d0); // 895a61: push 0xae24d0
        R.push(0x9870e0); // 895a66: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 895a6b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 895a70: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 895a73: mov dword ptr [0xb67a34], 0
        pc = 0x895a7d; continue;
      case 0x895a7d:
        R.sub((R.ebp >>> 0), R.m.u32(((R.ebx + 0x5fd) | 0) >>> 0), 32); // 895a7d: cmp ebp, dword ptr [ebx + 0x5fd]
        if (!R.cL) { pc = 0x895af2; continue; } // 895a83: jge 0x895af2
        pc = 0x895a85; continue;
      case 0x895a85:
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 895a85: lea edx, [ebp + ebp*4]
        R.push(0x1); // 895a89: push 1
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 895a8b: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 895a8e: sub edx, ebp
        R.push(0x0); // 895a90: push 0
        R.push(0xa8b7e0); // 895a92: push 0xa8b7e0
        R.push(0x9ccae4); // 895a97: push 0x9ccae4
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 895a9c: lea eax, [ebp + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 895aa0: lea eax, [eax + eax*4]
        R.esi = (((R.ebp + R.eax * 2) | 0)) | 0; // 895aa3: lea esi, [ebp + eax*2]
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 895aa7: call 0x90bde0
        R.ecx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 895aac: mov ecx, dword ptr [ebx + 0x5f9]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 895ab2: add esp, 8
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 895ab5: add ecx, esi
        R.push((R.eax >>> 0)); // 895ab7: push eax
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 895ab8: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 895abd: test eax, eax
        if (R.zf) { pc = 0x895b55; continue; } // 895abf: je 0x895b55
        pc = 0x895ac5; continue;
      case 0x895ac5:
        R.edx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 895ac5: mov edx, dword ptr [ebx + 0x5f9]
        R.edi = (0xa78284) | 0; // 895acb: mov edi, 0xa78284
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 895ad0: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 895ad3: xor eax, eax
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 895ad5: add edx, esi
        R.str('repne scasb'); // 895ad7: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 895ad9: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 895adb: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 895add: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 895adf: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 895ae1: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 895ae3: shr ecx, 2
        R.str('rep movsd'); // 895ae6: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 895ae8: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 895aea: and ecx, 3
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 895aed: inc ebp
        R.str('rep movsb'); // 895aee: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x895b55; continue; // 895af0: jmp 0x895b55
      case 0x895af2:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 895af2: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 895af6: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 895afd: push ecx
        R.push((R.edx >>> 0)); // 895afe: push edx
        R.push(0x0); // 895aff: push 0
        R.push(0x0); // 895b01: push 0
        R.push(0xa8b908); // 895b03: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 895b08: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 895b0d: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 895b10: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 895b14: lea ecx, [esp + 0x118]
        R.push(0xa8); // 895b1b: push 0xa8
        R.push((R.eax >>> 0)); // 895b20: push eax
        R.push((R.ecx >>> 0)); // 895b21: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 895b22: call 0x90d130
        R.push((R.eax >>> 0)); // 895b27: push eax
        R.push(0x9870e8); // 895b28: push 0x9870e8
        R.push(0xae24d0); // 895b2d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 895b32: call 0x944c9f
        R.push(0x0); // 895b37: push 0
        R.push(0xae24d0); // 895b39: push 0xae24d0
        R.push(0x9870e0); // 895b3e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 895b43: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 895b48: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 895b4b: mov dword ptr [0xb67a34], 0
        pc = 0x895b55; continue;
      case 0x895b55:
        R.sub((R.ebp >>> 0), R.m.u32(((R.ebx + 0x5fd) | 0) >>> 0), 32); // 895b55: cmp ebp, dword ptr [ebx + 0x5fd]
        if (!R.cL) { pc = 0x895bca; continue; } // 895b5b: jge 0x895bca
        pc = 0x895b5d; continue;
      case 0x895b5d:
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 895b5d: lea edx, [ebp + ebp*4]
        R.push(0x1); // 895b61: push 1
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 895b63: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 895b66: sub edx, ebp
        R.push(0x0); // 895b68: push 0
        R.push(0xa8b684); // 895b6a: push 0xa8b684
        R.push(0x9ccae4); // 895b6f: push 0x9ccae4
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 895b74: lea eax, [ebp + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 895b78: lea eax, [eax + eax*4]
        R.esi = (((R.ebp + R.eax * 2) | 0)) | 0; // 895b7b: lea esi, [ebp + eax*2]
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 895b7f: call 0x90bde0
        R.ecx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 895b84: mov ecx, dword ptr [ebx + 0x5f9]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 895b8a: add esp, 8
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 895b8d: add ecx, esi
        R.push((R.eax >>> 0)); // 895b8f: push eax
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 895b90: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 895b95: test eax, eax
        if (R.zf) { pc = 0x895c2d; continue; } // 895b97: je 0x895c2d
        pc = 0x895b9d; continue;
      case 0x895b9d:
        R.edx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 895b9d: mov edx, dword ptr [ebx + 0x5f9]
        R.edi = (0xa782b8) | 0; // 895ba3: mov edi, 0xa782b8
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 895ba8: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 895bab: xor eax, eax
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 895bad: add edx, esi
        R.str('repne scasb'); // 895baf: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 895bb1: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 895bb3: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 895bb5: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 895bb7: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 895bb9: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 895bbb: shr ecx, 2
        R.str('rep movsd'); // 895bbe: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 895bc0: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 895bc2: and ecx, 3
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 895bc5: inc ebp
        R.str('rep movsb'); // 895bc6: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x895c2d; continue; // 895bc8: jmp 0x895c2d
      case 0x895bca:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 895bca: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 895bce: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 895bd5: push ecx
        R.push((R.edx >>> 0)); // 895bd6: push edx
        R.push(0x0); // 895bd7: push 0
        R.push(0x0); // 895bd9: push 0
        R.push(0xa8b908); // 895bdb: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 895be0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 895be5: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 895be8: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 895bec: lea ecx, [esp + 0x118]
        R.push(0xa9); // 895bf3: push 0xa9
        R.push((R.eax >>> 0)); // 895bf8: push eax
        R.push((R.ecx >>> 0)); // 895bf9: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 895bfa: call 0x90d130
        R.push((R.eax >>> 0)); // 895bff: push eax
        R.push(0x9870e8); // 895c00: push 0x9870e8
        R.push(0xae24d0); // 895c05: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 895c0a: call 0x944c9f
        R.push(0x0); // 895c0f: push 0
        R.push(0xae24d0); // 895c11: push 0xae24d0
        R.push(0x9870e0); // 895c16: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 895c1b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 895c20: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 895c23: mov dword ptr [0xb67a34], 0
        pc = 0x895c2d; continue;
      case 0x895c2d:
        R.sub((R.ebp >>> 0), R.m.u32(((R.ebx + 0x5fd) | 0) >>> 0), 32); // 895c2d: cmp ebp, dword ptr [ebx + 0x5fd]
        if (!R.cL) { pc = 0x895ca2; continue; } // 895c33: jge 0x895ca2
        pc = 0x895c35; continue;
      case 0x895c35:
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 895c35: lea edx, [ebp + ebp*4]
        R.push(0x1); // 895c39: push 1
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 895c3b: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 895c3e: sub edx, ebp
        R.push(0x0); // 895c40: push 0
        R.push(0xa8b668); // 895c42: push 0xa8b668
        R.push(0x9ccae4); // 895c47: push 0x9ccae4
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 895c4c: lea eax, [ebp + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 895c50: lea eax, [eax + eax*4]
        R.esi = (((R.ebp + R.eax * 2) | 0)) | 0; // 895c53: lea esi, [ebp + eax*2]
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 895c57: call 0x90bde0
        R.ecx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 895c5c: mov ecx, dword ptr [ebx + 0x5f9]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 895c62: add esp, 8
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 895c65: add ecx, esi
        R.push((R.eax >>> 0)); // 895c67: push eax
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 895c68: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 895c6d: test eax, eax
        if (R.zf) { pc = 0x895d05; continue; } // 895c6f: je 0x895d05
        pc = 0x895c75; continue;
      case 0x895c75:
        R.edx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 895c75: mov edx, dword ptr [ebx + 0x5f9]
        R.edi = (0xa8b658) | 0; // 895c7b: mov edi, 0xa8b658
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 895c80: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 895c83: xor eax, eax
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 895c85: add edx, esi
        R.str('repne scasb'); // 895c87: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 895c89: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 895c8b: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 895c8d: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 895c8f: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 895c91: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 895c93: shr ecx, 2
        R.str('rep movsd'); // 895c96: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 895c98: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 895c9a: and ecx, 3
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 895c9d: inc ebp
        R.str('rep movsb'); // 895c9e: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x895d05; continue; // 895ca0: jmp 0x895d05
      case 0x895ca2:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 895ca2: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 895ca6: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 895cad: push ecx
        R.push((R.edx >>> 0)); // 895cae: push edx
        R.push(0x0); // 895caf: push 0
        R.push(0x0); // 895cb1: push 0
        R.push(0xa8b908); // 895cb3: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 895cb8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 895cbd: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 895cc0: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 895cc4: lea ecx, [esp + 0x118]
        R.push(0xaa); // 895ccb: push 0xaa
        R.push((R.eax >>> 0)); // 895cd0: push eax
        R.push((R.ecx >>> 0)); // 895cd1: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 895cd2: call 0x90d130
        R.push((R.eax >>> 0)); // 895cd7: push eax
        R.push(0x9870e8); // 895cd8: push 0x9870e8
        R.push(0xae24d0); // 895cdd: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 895ce2: call 0x944c9f
        R.push(0x0); // 895ce7: push 0
        R.push(0xae24d0); // 895ce9: push 0xae24d0
        R.push(0x9870e0); // 895cee: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 895cf3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 895cf8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 895cfb: mov dword ptr [0xb67a34], 0
        pc = 0x895d05; continue;
      case 0x895d05:
        R.sub((R.ebp >>> 0), R.m.u32(((R.ebx + 0x5fd) | 0) >>> 0), 32); // 895d05: cmp ebp, dword ptr [ebx + 0x5fd]
        if (!R.cL) { pc = 0x895d7a; continue; } // 895d0b: jge 0x895d7a
        pc = 0x895d0d; continue;
      case 0x895d0d:
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 895d0d: lea edx, [ebp + ebp*4]
        R.push(0x1); // 895d11: push 1
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 895d13: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 895d16: sub edx, ebp
        R.push(0x0); // 895d18: push 0
        R.push(0xa8b63c); // 895d1a: push 0xa8b63c
        R.push(0x9ccae4); // 895d1f: push 0x9ccae4
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 895d24: lea eax, [ebp + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 895d28: lea eax, [eax + eax*4]
        R.esi = (((R.ebp + R.eax * 2) | 0)) | 0; // 895d2b: lea esi, [ebp + eax*2]
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 895d2f: call 0x90bde0
        R.ecx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 895d34: mov ecx, dword ptr [ebx + 0x5f9]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 895d3a: add esp, 8
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 895d3d: add ecx, esi
        R.push((R.eax >>> 0)); // 895d3f: push eax
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 895d40: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 895d45: test eax, eax
        if (R.zf) { pc = 0x895ddd; continue; } // 895d47: je 0x895ddd
        pc = 0x895d4d; continue;
      case 0x895d4d:
        R.edx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 895d4d: mov edx, dword ptr [ebx + 0x5f9]
        R.edi = (0xa8b62c) | 0; // 895d53: mov edi, 0xa8b62c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 895d58: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 895d5b: xor eax, eax
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 895d5d: add edx, esi
        R.str('repne scasb'); // 895d5f: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 895d61: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 895d63: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 895d65: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 895d67: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 895d69: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 895d6b: shr ecx, 2
        R.str('rep movsd'); // 895d6e: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 895d70: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 895d72: and ecx, 3
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 895d75: inc ebp
        R.str('rep movsb'); // 895d76: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x895ddd; continue; // 895d78: jmp 0x895ddd
      case 0x895d7a:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 895d7a: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 895d7e: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 895d85: push ecx
        R.push((R.edx >>> 0)); // 895d86: push edx
        R.push(0x0); // 895d87: push 0
        R.push(0x0); // 895d89: push 0
        R.push(0xa8b908); // 895d8b: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 895d90: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 895d95: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 895d98: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 895d9c: lea ecx, [esp + 0x118]
        R.push(0xab); // 895da3: push 0xab
        R.push((R.eax >>> 0)); // 895da8: push eax
        R.push((R.ecx >>> 0)); // 895da9: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 895daa: call 0x90d130
        R.push((R.eax >>> 0)); // 895daf: push eax
        R.push(0x9870e8); // 895db0: push 0x9870e8
        R.push(0xae24d0); // 895db5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 895dba: call 0x944c9f
        R.push(0x0); // 895dbf: push 0
        R.push(0xae24d0); // 895dc1: push 0xae24d0
        R.push(0x9870e0); // 895dc6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 895dcb: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 895dd0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 895dd3: mov dword ptr [0xb67a34], 0
        pc = 0x895ddd; continue;
      case 0x895ddd:
        R.sub((R.ebp >>> 0), R.m.u32(((R.ebx + 0x5fd) | 0) >>> 0), 32); // 895ddd: cmp ebp, dword ptr [ebx + 0x5fd]
        if (!R.cL) { pc = 0x895e52; continue; } // 895de3: jge 0x895e52
        pc = 0x895de5; continue;
      case 0x895de5:
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 895de5: lea edx, [ebp + ebp*4]
        R.push(0x1); // 895de9: push 1
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 895deb: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 895dee: sub edx, ebp
        R.push(0x0); // 895df0: push 0
        R.push(0xa8b7cc); // 895df2: push 0xa8b7cc
        R.push(0x9ccae4); // 895df7: push 0x9ccae4
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 895dfc: lea eax, [ebp + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 895e00: lea eax, [eax + eax*4]
        R.esi = (((R.ebp + R.eax * 2) | 0)) | 0; // 895e03: lea esi, [ebp + eax*2]
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 895e07: call 0x90bde0
        R.ecx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 895e0c: mov ecx, dword ptr [ebx + 0x5f9]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 895e12: add esp, 8
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 895e15: add ecx, esi
        R.push((R.eax >>> 0)); // 895e17: push eax
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 895e18: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 895e1d: test eax, eax
        if (R.zf) { pc = 0x895eb5; continue; } // 895e1f: je 0x895eb5
        pc = 0x895e25; continue;
      case 0x895e25:
        R.edx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 895e25: mov edx, dword ptr [ebx + 0x5f9]
        R.edi = (0x9b75dc) | 0; // 895e2b: mov edi, 0x9b75dc
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 895e30: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 895e33: xor eax, eax
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 895e35: add edx, esi
        R.str('repne scasb'); // 895e37: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 895e39: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 895e3b: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 895e3d: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 895e3f: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 895e41: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 895e43: shr ecx, 2
        R.str('rep movsd'); // 895e46: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 895e48: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 895e4a: and ecx, 3
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 895e4d: inc ebp
        R.str('rep movsb'); // 895e4e: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x895eb5; continue; // 895e50: jmp 0x895eb5
      case 0x895e52:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 895e52: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 895e56: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 895e5d: push ecx
        R.push((R.edx >>> 0)); // 895e5e: push edx
        R.push(0x0); // 895e5f: push 0
        R.push(0x0); // 895e61: push 0
        R.push(0xa8b908); // 895e63: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 895e68: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 895e6d: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 895e70: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 895e74: lea ecx, [esp + 0x118]
        R.push(0xac); // 895e7b: push 0xac
        R.push((R.eax >>> 0)); // 895e80: push eax
        R.push((R.ecx >>> 0)); // 895e81: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 895e82: call 0x90d130
        R.push((R.eax >>> 0)); // 895e87: push eax
        R.push(0x9870e8); // 895e88: push 0x9870e8
        R.push(0xae24d0); // 895e8d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 895e92: call 0x944c9f
        R.push(0x0); // 895e97: push 0
        R.push(0xae24d0); // 895e99: push 0xae24d0
        R.push(0x9870e0); // 895e9e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 895ea3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 895ea8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 895eab: mov dword ptr [0xb67a34], 0
        pc = 0x895eb5; continue;
      case 0x895eb5:
        R.sub((R.ebp >>> 0), R.m.u32(((R.ebx + 0x5fd) | 0) >>> 0), 32); // 895eb5: cmp ebp, dword ptr [ebx + 0x5fd]
        if (!R.cL) { pc = 0x895f2a; continue; } // 895ebb: jge 0x895f2a
        pc = 0x895ebd; continue;
      case 0x895ebd:
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 895ebd: lea edx, [ebp + ebp*4]
        R.push(0x1); // 895ec1: push 1
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 895ec3: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 895ec6: sub edx, ebp
        R.push(0x0); // 895ec8: push 0
        R.push(0xa8b800); // 895eca: push 0xa8b800
        R.push(0x9ccae4); // 895ecf: push 0x9ccae4
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 895ed4: lea eax, [ebp + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 895ed8: lea eax, [eax + eax*4]
        R.esi = (((R.ebp + R.eax * 2) | 0)) | 0; // 895edb: lea esi, [ebp + eax*2]
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 895edf: call 0x90bde0
        R.ecx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 895ee4: mov ecx, dword ptr [ebx + 0x5f9]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 895eea: add esp, 8
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 895eed: add ecx, esi
        R.push((R.eax >>> 0)); // 895eef: push eax
        R.call(0x5b5d10, { n: 3, thisEcx: true, calleeClean: true }); // 895ef0: call 0x5b5d10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 895ef5: test eax, eax
        if (R.zf) { pc = 0x895f8d; continue; } // 895ef7: je 0x895f8d
        pc = 0x895efd; continue;
      case 0x895efd:
        R.edx = (R.m.u32(((R.ebx + 0x5f9) | 0) >>> 0)) | 0; // 895efd: mov edx, dword ptr [ebx + 0x5f9]
        R.edi = (0xa8b624) | 0; // 895f03: mov edi, 0xa8b624
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 895f08: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 895f0b: xor eax, eax
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 895f0d: add edx, esi
        R.str('repne scasb'); // 895f0f: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 895f11: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 895f13: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 895f15: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 895f17: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 895f19: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 895f1b: shr ecx, 2
        R.str('rep movsd'); // 895f1e: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 895f20: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 895f22: and ecx, 3
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 895f25: inc ebp
        R.str('rep movsb'); // 895f26: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x895f8d; continue; // 895f28: jmp 0x895f8d
      case 0x895f2a:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 895f2a: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 895f2e: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 895f35: push ecx
        R.push((R.edx >>> 0)); // 895f36: push edx
        R.push(0x0); // 895f37: push 0
        R.push(0x0); // 895f39: push 0
        R.push(0xa8b908); // 895f3b: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 895f40: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 895f45: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 895f48: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 895f4c: lea ecx, [esp + 0x118]
        R.push(0xad); // 895f53: push 0xad
        R.push((R.eax >>> 0)); // 895f58: push eax
        R.push((R.ecx >>> 0)); // 895f59: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 895f5a: call 0x90d130
        R.push((R.eax >>> 0)); // 895f5f: push eax
        R.push(0x9870e8); // 895f60: push 0x9870e8
        R.push(0xae24d0); // 895f65: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 895f6a: call 0x944c9f
        R.push(0x0); // 895f6f: push 0
        R.push(0xae24d0); // 895f71: push 0xae24d0
        R.push(0x9870e0); // 895f76: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 895f7b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 895f80: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 895f83: mov dword ptr [0xb67a34], 0
        pc = 0x895f8d; continue;
      case 0x895f8d:
        R.sub((R.ebp >>> 0), R.m.u32(((R.ebx + 0x5fd) | 0) >>> 0), 32); // 895f8d: cmp ebp, dword ptr [ebx + 0x5fd]
        if (!R.cL) { pc = 0x895ff8; continue; } // 895f93: jge 0x895ff8
        pc = 0x895f95; continue;
      case 0x895f95:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 895f95: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 895f99: lea eax, [esp + 0x118]
        R.push((R.edx >>> 0)); // 895fa0: push edx
        R.push((R.eax >>> 0)); // 895fa1: push eax
        R.push(0x0); // 895fa2: push 0
        R.push(0x0); // 895fa4: push 0
        R.push(0xa8b908); // 895fa6: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 895fab: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 895fb0: add esp, 0x14
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 895fb3: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 895fb7: lea edx, [esp + 0x118]
        R.push(0xb4); // 895fbe: push 0xb4
        R.push((R.ecx >>> 0)); // 895fc3: push ecx
        R.push((R.edx >>> 0)); // 895fc4: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 895fc5: call 0x90d130
        R.push((R.eax >>> 0)); // 895fca: push eax
        R.push(0x9870e8); // 895fcb: push 0x9870e8
        R.push(0xae24d0); // 895fd0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 895fd5: call 0x944c9f
        R.push(0x0); // 895fda: push 0
        R.push(0xae24d0); // 895fdc: push 0xae24d0
        R.push(0x9870e0); // 895fe1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 895fe6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 895feb: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 895fee: mov dword ptr [0xb67a34], 0
        pc = 0x895ff8; continue;
      case 0x895ff8:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 895ff8: mov eax, dword ptr [0xae235c]
        R.eax = (R.add((R.eax >>> 0), 0x20, 32)) | 0; // 895ffd: add eax, 0x20
        R.m.w32(((R.ebx + 0x605) | 0) >>> 0, (R.eax >>> 0)); // 896000: mov dword ptr [ebx + 0x605], eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 896006: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 896009: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 89600c: add ecx, eax
        R.push((R.ecx >>> 0)); // 89600e: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 89600f: call 0x944e46
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 896014: xor ebp, ebp
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 896016: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 896019: cmp eax, ebp
        R.m.w32(((R.ebx + 0x601) | 0) >>> 0, (R.eax >>> 0)); // 89601b: mov dword ptr [ebx + 0x601], eax
        if (!R.zf) { pc = 0x896055; continue; } // 896021: jne 0x896055
        pc = 0x896023; continue;
      case 0x896023:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 896023: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 896027: lea eax, [esp + 0x118]
        R.push((R.edx >>> 0)); // 89602e: push edx
        R.push((R.eax >>> 0)); // 89602f: push eax
        R.push((R.ebp >>> 0)); // 896030: push ebp
        R.push((R.ebp >>> 0)); // 896031: push ebp
        R.push(0xa8b908); // 896032: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 896037: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 89603c: add esp, 0x14
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 89603f: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 896043: lea edx, [esp + 0x118]
        R.push(0xc3); // 89604a: push 0xc3
        R.push((R.ecx >>> 0)); // 89604f: push ecx
        pc = 0x89612b; continue; // 896050: jmp 0x89612b
      case 0x896055:
        R.eax = (R.m.u32(((R.ebx + 0x605) | 0) >>> 0)) | 0; // 896055: mov eax, dword ptr [ebx + 0x605]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 89605b: xor esi, esi
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 89605d: cmp eax, ebp
        if (R.cLE) { pc = 0x8960d0; continue; } // 89605f: jle 0x8960d0
        pc = 0x896061; continue;
      case 0x896061:
        R.edi = (R.m.u32(((R.ebx + 0x601) | 0) >>> 0)) | 0; // 896061: mov edi, dword ptr [ebx + 0x601]
        R.edx = ((R.ebp >>> 0)) | 0; // 896067: mov edx, ebp
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 896069: add edx, edi
        R.ecx = (0x24) | 0; // 89606b: mov ecx, 0x24
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 896070: xor eax, eax
        R.edi = ((R.edx >>> 0)) | 0; // 896072: mov edi, edx
        R.str('rep stosd'); // 896074: rep stosd dword ptr es:[edi], eax
        R.str('stosb'); // 896076: stosb byte ptr es:[edi], al
        R.edi = (((R.edx + 0x2) | 0)) | 0; // 896077: lea edi, [edx + 2]
        R.ecx = (0x14) | 0; // 89607a: mov ecx, 0x14
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 89607f: or eax, 0xffffffff
        R.m.w32(((R.edx + 0x52) | 0) >>> 0, 0xffffffff); // 896082: mov dword ptr [edx + 0x52], 0xffffffff
        R.str('rep stosd'); // 896089: rep stosd dword ptr es:[edi], eax
        R.edi = (((R.edx + 0x5e) | 0)) | 0; // 89608b: lea edi, [edx + 0x5e]
        R.ecx = (0xa) | 0; // 89608e: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 896093: or eax, 0xffffffff
        R.ebp = (R.add((R.ebp >>> 0), 0x91, 32)) | 0; // 896096: add ebp, 0x91
        R.str('rep stosd'); // 89609c: rep stosd dword ptr es:[edi], eax
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 89609e: or eax, 0xffffffff
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 8960a1: or ecx, 0xffffffff
        R.m.w32(((R.edx + 0x86) | 0) >>> 0, (R.eax >>> 0)); // 8960a4: mov dword ptr [edx + 0x86], eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 8960aa: inc esi
        R.m.w32(((R.edx + 0x8a) | 0) >>> 0, (R.eax >>> 0)); // 8960ab: mov dword ptr [edx + 0x8a], eax
        R.m.w16(((R.edx + 0x8e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8960b1: mov word ptr [edx + 0x8e], ax
        R.m.w8(((R.edx + 0x90) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8960b8: mov byte ptr [edx + 0x90], al
        R.eax = (((R.edx + 0x56) | 0)) | 0; // 8960be: lea eax, [edx + 0x56]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 8960c1: mov dword ptr [eax], ecx
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 8960c3: mov dword ptr [eax + 4], ecx
        R.eax = (R.m.u32(((R.ebx + 0x605) | 0) >>> 0)) | 0; // 8960c6: mov eax, dword ptr [ebx + 0x605]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 8960cc: cmp esi, eax
        if (R.cL) { pc = 0x896061; continue; } // 8960ce: jl 0x896061
        pc = 0x8960d0; continue;
      case 0x8960d0:
        R.edx = (R.m.u32(((R.ebx + 0x5f5) | 0) >>> 0)) | 0; // 8960d0: mov edx, dword ptr [ebx + 0x5f5]
        R.eax = (R.m.u32(((R.ebx + 0x5fd) | 0) >>> 0)) | 0; // 8960d6: mov eax, dword ptr [ebx + 0x5fd]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8960dc: add eax, edx
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 8960de: mov dword ptr [ebx + 4], eax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8960e1: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 8960e4: shl ecx, 3
        R.push((R.ecx >>> 0)); // 8960e7: push ecx
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8960e8: call 0x944cf1
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8960ed: xor ebp, ebp
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8960ef: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8960f2: cmp eax, ebp
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 8960f4: mov dword ptr [ebx], eax
        if (!R.zf) { pc = 0x89615c; continue; } // 8960f6: jne 0x89615c
        pc = 0x8960f8; continue;
      case 0x8960f8:
        R.edx = (((R.esp + 0x2e0) | 0)) | 0; // 8960f8: lea edx, [esp + 0x2e0]
        R.eax = (((R.esp + 0x4e4) | 0)) | 0; // 8960ff: lea eax, [esp + 0x4e4]
        R.push((R.edx >>> 0)); // 896106: push edx
        R.push((R.eax >>> 0)); // 896107: push eax
        R.push((R.ebp >>> 0)); // 896108: push ebp
        R.push((R.ebp >>> 0)); // 896109: push ebp
        R.push(0xa8b908); // 89610a: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 89610f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 896114: add esp, 0x14
        R.ecx = (((R.esp + 0x2e0) | 0)) | 0; // 896117: lea ecx, [esp + 0x2e0]
        R.edx = (((R.esp + 0x4e4) | 0)) | 0; // 89611e: lea edx, [esp + 0x4e4]
        R.push(0xe2); // 896125: push 0xe2
        R.push((R.ecx >>> 0)); // 89612a: push ecx
        pc = 0x89612b; continue;
      case 0x89612b:
        R.push((R.edx >>> 0)); // 89612b: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 89612c: call 0x90d130
        R.push((R.eax >>> 0)); // 896131: push eax
        R.push(0x9870e8); // 896132: push 0x9870e8
        R.push(0xae24d0); // 896137: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 89613c: call 0x944c9f
        R.push((R.ebp >>> 0)); // 896141: push ebp
        R.push(0xae24d0); // 896142: push 0xae24d0
        R.push(0x9870e0); // 896147: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 89614c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 896151: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 896154: mov dword ptr [0xb67a34], ebp
        pc = 0x8961c3; continue; // 89615a: jmp 0x8961c3
      case 0x89615c:
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 89615c: mov eax, dword ptr [ebx + 4]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 89615f: xor esi, esi
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 896161: cmp eax, ebp
        if (R.cLE) { pc = 0x896184; continue; } // 896163: jle 0x896184
        pc = 0x896165; continue;
      case 0x896165:
        R.edi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 896165: mov edi, dword ptr [ebx]
        R.edx = ((R.ebp >>> 0)) | 0; // 896167: mov edx, ebp
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 896169: add edx, edi
        R.ecx = (0xa) | 0; // 89616b: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 896170: xor eax, eax
        R.edi = ((R.edx >>> 0)) | 0; // 896172: mov edi, edx
        R.str('rep stosd'); // 896174: rep stosd dword ptr es:[edi], eax
        R.m.w16(((R.edx) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 896176: mov word ptr [edx], si
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 896179: mov eax, dword ptr [ebx + 4]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 89617c: inc esi
        R.ebp = (R.add((R.ebp >>> 0), 0x28, 32)) | 0; // 89617d: add ebp, 0x28
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 896180: cmp esi, eax
        if (R.cL) { pc = 0x896165; continue; } // 896182: jl 0x896165
        pc = 0x896184; continue;
      case 0x896184:
        R.m.w32(((R.ebx + 0xc) | 0) >>> 0, 0x280e8a89); // 896184: mov dword ptr [ebx + 0xc], 0x280e8a89
        R.m.w32(((R.ebx + 0x10) | 0) >>> 0, 0x280e8b81); // 89618b: mov dword ptr [ebx + 0x10], 0x280e8b81
        R.m.w32(((R.ebx + 0x14) | 0) >>> 0, 0x281b06c1); // 896192: mov dword ptr [ebx + 0x14], 0x281b06c1
        R.m.w32(((R.ebx + 0x18) | 0) >>> 0, 0x381506c1); // 896199: mov dword ptr [ebx + 0x18], 0x381506c1
        R.m.w32(((R.ebx + 0x1c) | 0) >>> 0, 0x2a2a06c1); // 8961a0: mov dword ptr [ebx + 0x1c], 0x2a2a06c1
        R.m.w32(((R.ebx + 0x20) | 0) >>> 0, 0x281b2381); // 8961a7: mov dword ptr [ebx + 0x20], 0x281b2381
        R.m.w32(((R.ebx + 0x24) | 0) >>> 0, 0x288a26c1); // 8961ae: mov dword ptr [ebx + 0x24], 0x288a26c1
        R.m.w32(((R.ebx + 0x28) | 0) >>> 0, 0x101f06c1); // 8961b5: mov dword ptr [ebx + 0x28], 0x101f06c1
        R.m.w32(((R.ebx + 0x2c) | 0) >>> 0, 0x381b0381); // 8961bc: mov dword ptr [ebx + 0x2c], 0x381b0381
        pc = 0x8961c3; continue;
      case 0x8961c3:
        R.ecx = (R.m.u32(((R.esp + 0x6f8) | 0) >>> 0)) | 0; // 8961c3: mov ecx, dword ptr [esp + 0x6f8]
        R.edi = (R.pop()) | 0; // 8961ca: pop edi
        R.esi = (R.pop()) | 0; // 8961cb: pop esi
        R.eax = ((R.ebx >>> 0)) | 0; // 8961cc: mov eax, ebx
        R.ebp = (R.pop()) | 0; // 8961ce: pop ebp
        R.ebx = (R.pop()) | 0; // 8961cf: pop ebx
        /* fs */ // 8961d0: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x6f4, 32)) | 0; // 8961d7: add esp, 0x6f4
        return R.ret(1); // 8961dd: ret 4
      default: throw new Error(`f_893dc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
