// 0x86b0b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 53d980=3, 54a110=0t, 58e340=3tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_86b0b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x86b0b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x86b0b0:
        R.push(0xffffffff); // 86b0b0: push -1
        R.push(0x962c46); // 86b0b2: push 0x962c46
        R.eax = (0) | 0; // 86b0b7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 86b0bd: push eax
        /* fs */ // 86b0be: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x488, 32)) | 0; // 86b0c5: sub esp, 0x488
        R.push((R.ebx >>> 0)); // 86b0cb: push ebx
        R.push((R.ebp >>> 0)); // 86b0cc: push ebp
        R.push((R.esi >>> 0)); // 86b0cd: push esi
        R.esi = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 86b0ce: mov esi, dword ptr [esp + 0x4a4]
        R.ebp = ((R.ecx >>> 0)) | 0; // 86b0d5: mov ebp, ecx
        R.push((R.edi >>> 0)); // 86b0d7: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 86b0d8: test esi, esi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 86b0da: mov dword ptr [esp + 0x24], ebp
        if (R.zf) { pc = 0x86b687; continue; } // 86b0de: je 0x86b687
        pc = 0x86b0e4; continue;
      case 0x86b0e4:
        R.edi = (R.m.u32(((R.esp + 0x4ac) | 0) >>> 0)) | 0; // 86b0e4: mov edi, dword ptr [esp + 0x4ac]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 86b0eb: test edi, edi
        if (R.zf) { pc = 0x86b687; continue; } // 86b0ed: je 0x86b687
        pc = 0x86b0f3; continue;
      case 0x86b0f3:
        R.ebx = (R.m.u32(((R.esp + 0x4b0) | 0) >>> 0)) | 0; // 86b0f3: mov ebx, dword ptr [esp + 0x4b0]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 86b0fa: test ebx, ebx
        if (R.zf) { pc = 0x86b687; continue; } // 86b0fc: je 0x86b687
        pc = 0x86b102; continue;
      case 0x86b102:
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 86b102: mov eax, dword ptr [edi + 0x14]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 86b105: mov dword ptr [esp + 0x10], eax
        R.eax = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 86b109: movsx eax, word ptr [eax + 0x69]
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 86b10d: movsx ecx, word ptr [esi + 0x80]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86b114: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86b117: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86b11a: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 86b11d: shl eax, 2
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 86b120: cmp ecx, eax
        if (!R.cL) { pc = 0x86b164; continue; } // 86b122: jge 0x86b164
        pc = 0x86b124; continue;
      case 0x86b124:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 86b124: sub eax, ecx
        R.sub((R.eax >>> 0), 0x15e, 32); // 86b126: cmp eax, 0x15e
        if (R.cLE) { pc = 0x86b132; continue; } // 86b12b: jle 0x86b132
        pc = 0x86b12d; continue;
      case 0x86b12d:
        R.eax = (0x15e) | 0; // 86b12d: mov eax, 0x15e
        pc = 0x86b132; continue;
      case 0x86b132:
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x80) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 86b132: add word ptr [esi + 0x80], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86b139: mov ax, word ptr [esi + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 86b140: cmp ax, 1
        if (!R.cL) { pc = 0x86b14d; continue; } // 86b144: jge 0x86b14d
        pc = 0x86b146; continue;
      case 0x86b146:
        R.eax = (0x1) | 0; // 86b146: mov eax, 1
        pc = 0x86b15d; continue; // 86b14b: jmp 0x86b15d
      case 0x86b14d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 86b14d: cmp ax, 0x2710
        if (R.cLE) { pc = 0x86b15a; continue; } // 86b151: jle 0x86b15a
        pc = 0x86b153; continue;
      case 0x86b153:
        R.eax = (0x2710) | 0; // 86b153: mov eax, 0x2710
        pc = 0x86b15d; continue; // 86b158: jmp 0x86b15d
      case 0x86b15a:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86b15a: movsx eax, ax
        pc = 0x86b15d; continue;
      case 0x86b15d:
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 86b15d: mov word ptr [esi + 0x80], ax
        pc = 0x86b164; continue;
      case 0x86b164:
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 86b164: lea ecx, [esp + 0x2c]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 86b168: call 0x54a110
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 86b16d: lea eax, [esp + 0x1c]
        R.push(0xae2c90); // 86b171: push 0xae2c90
        R.push((R.eax >>> 0)); // 86b176: push eax
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 86b177: lea ecx, [esp + 0x34]
        R.m.w32(((R.esp + 0x4a8) | 0) >>> 0, 0x0); // 86b17b: mov dword ptr [esp + 0x4a8], 0
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86b186: call 0x417c10
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86b18b: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 86b18d: mov edx, dword ptr [edi + 0x14]
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x1); // 86b190: mov byte ptr [esp + 0x38], 1
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 86b195: mov dword ptr [esp + 0x34], ecx
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 86b199: mov eax, dword ptr [edx]
        R.m.w32(((R.esp + 0x39) | 0) >>> 0, (R.eax >>> 0)); // 86b19b: mov dword ptr [esp + 0x39], eax
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 86b19f: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86b1a5: test eax, eax
        if (R.zf) { pc = 0x86b45f; continue; } // 86b1a7: je 0x86b45f
        pc = 0x86b1ad; continue;
      case 0x86b1ad:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 86b1ad: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86b1b0: test ecx, ecx
        if (R.zf) { pc = 0x86b3c8; continue; } // 86b1b2: je 0x86b3c8
        pc = 0x86b1b8; continue;
      case 0x86b1b8:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86b1b8: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 86b1ba: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 86b1c0: mov ecx, dword ptr [edx + ecx*4]
        R.ecx = (((R.m.u8(((R.ecx + 0x42) | 0) >>> 0)) << 24 >> 24)) | 0; // 86b1c3: movsx ecx, byte ptr [ecx + 0x42]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 86b1c7: dec ecx
        if (R.zf) { pc = 0x86b1d5; continue; } // 86b1c8: je 0x86b1d5
        pc = 0x86b1ca; continue;
      case 0x86b1ca:
        R.ebp = (0x12c) | 0; // 86b1ca: mov ebp, 0x12c
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 86b1cf: mov dword ptr [esp + 0x18], ebp
        pc = 0x86b1fe; continue; // 86b1d3: jmp 0x86b1fe
      case 0x86b1d5:
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 86b1d5: mov edx, dword ptr [esi + 0x53]
        R.push(0x1); // 86b1d8: push 1
        R.push((R.edx >>> 0)); // 86b1da: push edx
        R.push((R.eax >>> 0)); // 86b1db: push eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x96); // 86b1dc: mov dword ptr [esp + 0x24], 0x96
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 86b1e4: call 0x53d980
        R.ebp = ((R.eax >>> 0)) | 0; // 86b1e9: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 86b1eb: add esp, 0xc
        R.ebp = (R.neg((R.ebp >>> 0), 32)) | 0; // 86b1ee: neg ebp
        R.ebp = (R.sub((R.ebp >>> 0), (R.ebp >>> 0), 32, R.cf ? 1 : 0)) | 0; // 86b1f0: sbb ebp, ebp
        R.ebp = (R.logic((R.ebp >>> 0) & 0xffffff6a, 32)) | 0; // 86b1f2: and ebp, 0xffffff6a
        R.ebp = (R.add((R.ebp >>> 0), 0x12c, 32)) | 0; // 86b1f8: add ebp, 0x12c
        pc = 0x86b1fe; continue;
      case 0x86b1fe:
        R.ecx = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 86b1fe: mov ecx, dword ptr [edi + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86b201: xor eax, eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 86b203: cmp ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86b205: sete al
        R.ecx = ((R.eax >>> 0)) | 0; // 86b208: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 86b20a: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86b20d: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 86b20f: lea ecx, [eax + ecx*2]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 86b212: add eax, ebx
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 86b214: lea edx, [ecx + ecx*2]
        R.ecx = (((R.eax + R.edx * 4 + 0x188) | 0)) | 0; // 86b217: lea ecx, [eax + edx*4 + 0x188]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86b21e: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 86b222: mov dword ptr [esp + 0x1c], ecx
        R.eax = (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 86b226: movsx eax, word ptr [edx + 0x69]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 86b22a: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86b22d: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86b230: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 86b233: shl eax, 2
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 86b236: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 86b23a: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.1639344262295082; // 86b23e: fmul qword ptr [0x96ff88]
        R.ftol(); // 86b244: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 86b249: mov ecx, dword ptr [esp + 0x1c]
        R.m.w16(((R.ecx) | 0) >>> 0, R.add(R.m.u16(((R.ecx) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 86b24d: add word ptr [ecx], ax
        R.ecx = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 86b250: mov ecx, dword ptr [edi + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86b253: xor eax, eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 86b255: cmp ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86b257: sete al
        R.ecx = ((R.eax >>> 0)) | 0; // 86b25a: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 86b25c: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86b25f: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 86b261: lea ecx, [eax + ecx*2]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 86b264: add eax, ebx
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 86b266: lea edx, [ecx + ecx*2]
        R.ecx = (((R.eax + R.edx * 4 + 0x188) | 0)) | 0; // 86b269: lea ecx, [eax + edx*4 + 0x188]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86b270: mov edx, dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86b274: mov ax, word ptr [edx + 0x69]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86b278: mov dx, word ptr [ecx]
        { const p = BigInt(((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(300); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 86b27b: imul ax, ax, 0x12c
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 86b280: cmp ax, dx
        if (R.cLE) { pc = 0x86b28a; continue; } // 86b283: jle 0x86b28a
        pc = 0x86b285; continue;
      case 0x86b285:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86b285: movsx eax, ax
        pc = 0x86b299; continue; // 86b288: jmp 0x86b299
      case 0x86b28a:
        R.sub(((R.edx >>> 0) & 0xffff), 0x2710, 16); // 86b28a: cmp dx, 0x2710
        R.eax = (0x2710) | 0; // 86b28f: mov eax, 0x2710
        if (!R.cLE) { pc = 0x86b299; continue; } // 86b294: jg 0x86b299
        pc = 0x86b296; continue;
      case 0x86b296:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86b296: movsx eax, dx
        pc = 0x86b299; continue;
      case 0x86b299:
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 86b299: mov word ptr [ecx], ax
        R.ecx = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 86b29c: mov ecx, dword ptr [edi + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86b29f: xor eax, eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 86b2a1: cmp ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86b2a3: sete al
        R.ecx = ((R.eax >>> 0)) | 0; // 86b2a6: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 86b2a8: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86b2ab: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 86b2ad: lea ecx, [eax + ecx*2]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 86b2b0: add eax, ebx
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 86b2b2: lea edx, [ecx + ecx*2]
        R.ecx = (((R.eax + R.edx * 4 + 0x18a) | 0)) | 0; // 86b2b5: lea ecx, [eax + edx*4 + 0x18a]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86b2bc: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 86b2c0: mov dword ptr [esp + 0x14], ecx
        R.eax = (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 86b2c4: movsx eax, word ptr [edx + 0x69]
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86b2c8: movsx ecx, bp
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 86b2cb: imul eax, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 86b2ce: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 86b2d2: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.1639344262295082; // 86b2d6: fmul qword ptr [0x96ff88]
        R.ftol(); // 86b2dc: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 86b2e1: mov ecx, dword ptr [esp + 0x14]
        R.m.w16(((R.ecx) | 0) >>> 0, R.add(R.m.u16(((R.ecx) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 86b2e5: add word ptr [ecx], ax
        R.edx = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 86b2e8: mov edx, dword ptr [edi + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86b2eb: xor eax, eax
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 86b2ed: cmp edx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86b2ef: sete al
        R.edx = ((R.eax >>> 0)) | 0; // 86b2f2: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 86b2f4: shl edx, 6
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 86b2f7: add edx, eax
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 86b2f9: lea ecx, [eax + edx*2]
        R.edx = (((R.ebx + R.eax) | 0)) | 0; // 86b2fc: lea edx, [ebx + eax]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 86b2ff: lea ecx, [ecx + ecx*2]
        R.ecx = (((R.edx + R.ecx * 4 + 0x18a) | 0)) | 0; // 86b302: lea ecx, [edx + ecx*4 + 0x18a]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86b309: mov edx, dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86b30d: mov ax, word ptr [edx + 0x69]
        { const p = BigInt(((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(((((R.eax >>> 0) & 0xffff)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 86b311: imul ax, bp
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86b315: mov bp, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 86b318: cmp ax, bp
        if (R.cLE) { pc = 0x86b322; continue; } // 86b31b: jle 0x86b322
        pc = 0x86b31d; continue;
      case 0x86b31d:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86b31d: movsx eax, ax
        pc = 0x86b331; continue; // 86b320: jmp 0x86b331
      case 0x86b322:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2710, 16); // 86b322: cmp bp, 0x2710
        R.eax = (0x2710) | 0; // 86b327: mov eax, 0x2710
        if (!R.cLE) { pc = 0x86b331; continue; } // 86b32c: jg 0x86b331
        pc = 0x86b32e; continue;
      case 0x86b32e:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86b32e: movsx eax, bp
        pc = 0x86b331; continue;
      case 0x86b331:
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 86b331: mov word ptr [ecx], ax
        R.ecx = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 86b334: mov ecx, dword ptr [edi + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86b337: xor eax, eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 86b339: cmp ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86b33b: sete al
        R.ecx = ((R.eax >>> 0)) | 0; // 86b33e: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 86b340: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86b343: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 86b345: lea ecx, [eax + ecx*2]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 86b348: add eax, ebx
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 86b34a: lea ecx, [ecx + ecx*2]
        R.ebp = (((R.eax + R.ecx * 4 + 0x18c) | 0)) | 0; // 86b34d: lea ebp, [eax + ecx*4 + 0x18c]
        R.ecx = (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 86b354: movsx ecx, word ptr [edx + 0x69]
        R.edx = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 86b358: movsx edx, word ptr [esp + 0x18]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 86b35d: imul ecx, edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 86b360: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 86b364: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.1639344262295082; // 86b368: fmul qword ptr [0x96ff88]
        R.ftol(); // 86b36e: call 0x945640
        R.m.w16(((R.ebp) | 0) >>> 0, R.add(R.m.u16(((R.ebp) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 86b373: add word ptr [ebp], ax
        R.ecx = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 86b377: mov ecx, dword ptr [edi + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86b37a: xor eax, eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 86b37c: cmp ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86b37e: sete al
        R.ecx = ((R.eax >>> 0)) | 0; // 86b381: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 86b383: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86b386: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 86b388: lea ecx, [eax + ecx*2]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 86b38b: add eax, ebx
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 86b38d: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86b390: mov ecx, dword ptr [esp + 0x10]
        R.edx = (((R.eax + R.edx * 4 + 0x18c) | 0)) | 0; // 86b394: lea edx, [eax + edx*4 + 0x18c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86b39b: mov ax, word ptr [ecx + 0x69]
        { const p = BigInt(((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) * BigInt(((((R.eax >>> 0) & 0xffff)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 86b39f: imul ax, word ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86b3a5: mov cx, word ptr [edx]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 86b3a8: cmp ax, cx
        if (R.cLE) { pc = 0x86b3b2; continue; } // 86b3ab: jle 0x86b3b2
        pc = 0x86b3ad; continue;
      case 0x86b3ad:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86b3ad: movsx eax, ax
        pc = 0x86b3c1; continue; // 86b3b0: jmp 0x86b3c1
      case 0x86b3b2:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 86b3b2: cmp cx, 0x2710
        R.eax = (0x2710) | 0; // 86b3b7: mov eax, 0x2710
        if (!R.cLE) { pc = 0x86b3c1; continue; } // 86b3bc: jg 0x86b3c1
        pc = 0x86b3be; continue;
      case 0x86b3be:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86b3be: movsx eax, cx
        pc = 0x86b3c1; continue;
      case 0x86b3c1:
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 86b3c1: mov ebp, dword ptr [esp + 0x24]
        R.m.w16(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 86b3c5: mov word ptr [edx], ax
        pc = 0x86b3c8; continue;
      case 0x86b3c8:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 86b3c8: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86b3ce: test eax, eax
        if (R.zf) { pc = 0x86b3f6; continue; } // 86b3d0: je 0x86b3f6
        pc = 0x86b3d2; continue;
      case 0x86b3d2:
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 86b3d2: lea edx, [esp + 0x2c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 86b3d6: test edx, edx
        if (R.zf) { pc = 0x86b3f6; continue; } // 86b3d8: je 0x86b3f6
        pc = 0x86b3da; continue;
      case 0x86b3da:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86b3da: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 86b3dc: mov ecx, dword ptr [ebp + 0xc]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 86b3df: lea edx, [esp + 0x2c]
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 86b3e3: lea eax, [ecx + eax*8]
        R.push((R.edx >>> 0)); // 86b3e6: push edx
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 86b3e7: lea ecx, [eax + 4]
        R.push((R.ecx >>> 0)); // 86b3ea: push ecx
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 86b3eb: mov ecx, dword ptr [ebp]
        R.push((R.eax >>> 0)); // 86b3ee: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86b3ef: call 0x58e340
        pc = 0x86b45f; continue; // 86b3f4: jmp 0x86b45f
      case 0x86b3f6:
        R.edx = (((R.esp + 0x198) | 0)) | 0; // 86b3f6: lea edx, [esp + 0x198]
        R.eax = (((R.esp + 0x98) | 0)) | 0; // 86b3fd: lea eax, [esp + 0x98]
        R.push((R.edx >>> 0)); // 86b404: push edx
        R.push((R.eax >>> 0)); // 86b405: push eax
        R.push(0x0); // 86b406: push 0
        R.push(0x0); // 86b408: push 0
        R.push(0xa83b78); // 86b40a: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86b40f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86b414: add esp, 0x14
        R.ecx = (((R.esp + 0x198) | 0)) | 0; // 86b417: lea ecx, [esp + 0x198]
        R.edx = (((R.esp + 0x98) | 0)) | 0; // 86b41e: lea edx, [esp + 0x98]
        R.push(0x1010); // 86b425: push 0x1010
        R.push((R.ecx >>> 0)); // 86b42a: push ecx
        R.push((R.edx >>> 0)); // 86b42b: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86b42c: call 0x90d130
        R.push((R.eax >>> 0)); // 86b431: push eax
        R.push(0x9870e8); // 86b432: push 0x9870e8
        R.push(0xae24d0); // 86b437: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86b43c: call 0x944c9f
        R.push(0x0); // 86b441: push 0
        R.push(0xae24d0); // 86b443: push 0xae24d0
        R.push(0x9870e0); // 86b448: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86b44d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86b452: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86b455: mov dword ptr [0xb67a34], 0
        pc = 0x86b45f; continue;
      case 0x86b45f:
        R.eax = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 86b45f: mov eax, dword ptr [esi + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86b465: test eax, eax
        if (R.zf) { pc = 0x86b4fa; continue; } // 86b467: je 0x86b4fa
        pc = 0x86b46d; continue;
      case 0x86b46d:
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 86b46d: lea ecx, [esp + 0x2c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86b471: test ecx, ecx
        if (R.zf) { pc = 0x86b491; continue; } // 86b473: je 0x86b491
        pc = 0x86b475; continue;
      case 0x86b475:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86b475: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 86b477: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 86b47a: lea ecx, [esp + 0x2c]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 86b47e: lea eax, [eax + edx*8]
        R.push((R.ecx >>> 0)); // 86b481: push ecx
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 86b482: mov ecx, dword ptr [ebp]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86b485: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86b488: push edx
        R.push((R.eax >>> 0)); // 86b489: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86b48a: call 0x58e340
        pc = 0x86b4fa; continue; // 86b48f: jmp 0x86b4fa
      case 0x86b491:
        R.eax = (((R.esp + 0x98) | 0)) | 0; // 86b491: lea eax, [esp + 0x98]
        R.ecx = (((R.esp + 0x198) | 0)) | 0; // 86b498: lea ecx, [esp + 0x198]
        R.push((R.eax >>> 0)); // 86b49f: push eax
        R.push((R.ecx >>> 0)); // 86b4a0: push ecx
        R.push(0x0); // 86b4a1: push 0
        R.push(0x0); // 86b4a3: push 0
        R.push(0xa83b78); // 86b4a5: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86b4aa: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86b4af: add esp, 0x14
        R.edx = (((R.esp + 0x98) | 0)) | 0; // 86b4b2: lea edx, [esp + 0x98]
        R.eax = (((R.esp + 0x198) | 0)) | 0; // 86b4b9: lea eax, [esp + 0x198]
        R.push(0x1010); // 86b4c0: push 0x1010
        R.push((R.edx >>> 0)); // 86b4c5: push edx
        R.push((R.eax >>> 0)); // 86b4c6: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86b4c7: call 0x90d130
        R.push((R.eax >>> 0)); // 86b4cc: push eax
        R.push(0x9870e8); // 86b4cd: push 0x9870e8
        R.push(0xae24d0); // 86b4d2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86b4d7: call 0x944c9f
        R.push(0x0); // 86b4dc: push 0
        R.push(0xae24d0); // 86b4de: push 0xae24d0
        R.push(0x9870e0); // 86b4e3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86b4e8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86b4ed: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86b4f0: mov dword ptr [0xb67a34], 0
        pc = 0x86b4fa; continue;
      case 0x86b4fa:
        R.sub((R.esi >>> 0), R.m.u32(((R.edi + 0x1c) | 0) >>> 0), 32); // 86b4fa: cmp esi, dword ptr [edi + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 86b4fd: setne al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 86b500: movsx eax, al
        R.ecx = ((R.eax >>> 0)) | 0; // 86b503: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 86b505: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86b508: add ecx, eax
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 86b50a: add ebx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 86b50c: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 86b50f: lea edx, [ecx + ecx*2]
        R.edi = (((R.ebx + R.edx * 4 + 0x190) | 0)) | 0; // 86b512: lea edi, [ebx + edx*4 + 0x190]
        R.ebx = (0x14) | 0; // 86b519: mov ebx, 0x14
        pc = 0x86b51e; continue;
      case 0x86b51e:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86b51e: mov eax, dword ptr [edi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 86b520: cmp eax, -1
        if (R.zf) { pc = 0x86b5eb; continue; } // 86b523: je 0x86b5eb
        pc = 0x86b529; continue;
      case 0x86b529:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 86b529: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 86b52c: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 86b52f: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 86b532: mov eax, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 86b537: lea eax, [eax + edx*2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86b53a: test eax, eax
        if (R.zf) { pc = 0x86b54e; continue; } // 86b53c: je 0x86b54e
        pc = 0x86b53e; continue;
      case 0x86b53e:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86b53e: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 86b540: mov edx, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 86b546: cmp ecx, edx
        if (!R.cL) { pc = 0x86b5eb; continue; } // 86b548: jge 0x86b5eb
        pc = 0x86b54e; continue;
      case 0x86b54e:
        R.sub((R.eax >>> 0), R.m.u32(((R.esi + 0xcf) | 0) >>> 0), 32); // 86b54e: cmp eax, dword ptr [esi + 0xcf]
        if (R.zf) { pc = 0x86b5eb; continue; } // 86b554: je 0x86b5eb
        pc = 0x86b55a; continue;
      case 0x86b55a:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86b55a: test eax, eax
        if (R.zf) { pc = 0x86b582; continue; } // 86b55c: je 0x86b582
        pc = 0x86b55e; continue;
      case 0x86b55e:
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 86b55e: lea edx, [esp + 0x2c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 86b562: test edx, edx
        if (R.zf) { pc = 0x86b582; continue; } // 86b564: je 0x86b582
        pc = 0x86b566; continue;
      case 0x86b566:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86b566: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 86b568: mov ecx, dword ptr [ebp + 0xc]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 86b56b: lea edx, [esp + 0x2c]
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 86b56f: lea eax, [ecx + eax*8]
        R.push((R.edx >>> 0)); // 86b572: push edx
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 86b573: lea ecx, [eax + 4]
        R.push((R.ecx >>> 0)); // 86b576: push ecx
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 86b577: mov ecx, dword ptr [ebp]
        R.push((R.eax >>> 0)); // 86b57a: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86b57b: call 0x58e340
        pc = 0x86b5eb; continue; // 86b580: jmp 0x86b5eb
      case 0x86b582:
        R.edx = (((R.esp + 0x98) | 0)) | 0; // 86b582: lea edx, [esp + 0x98]
        R.eax = (((R.esp + 0x198) | 0)) | 0; // 86b589: lea eax, [esp + 0x198]
        R.push((R.edx >>> 0)); // 86b590: push edx
        R.push((R.eax >>> 0)); // 86b591: push eax
        R.push(0x0); // 86b592: push 0
        R.push(0x0); // 86b594: push 0
        R.push(0xa83b78); // 86b596: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86b59b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86b5a0: add esp, 0x14
        R.ecx = (((R.esp + 0x98) | 0)) | 0; // 86b5a3: lea ecx, [esp + 0x98]
        R.edx = (((R.esp + 0x198) | 0)) | 0; // 86b5aa: lea edx, [esp + 0x198]
        R.push(0x1010); // 86b5b1: push 0x1010
        R.push((R.ecx >>> 0)); // 86b5b6: push ecx
        R.push((R.edx >>> 0)); // 86b5b7: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86b5b8: call 0x90d130
        R.push((R.eax >>> 0)); // 86b5bd: push eax
        R.push(0x9870e8); // 86b5be: push 0x9870e8
        R.push(0xae24d0); // 86b5c3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86b5c8: call 0x944c9f
        R.push(0x0); // 86b5cd: push 0
        R.push(0xae24d0); // 86b5cf: push 0xae24d0
        R.push(0x9870e0); // 86b5d4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86b5d9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86b5de: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86b5e1: mov dword ptr [0xb67a34], 0
        pc = 0x86b5eb; continue;
      case 0x86b5eb:
        R.edi = (R.add((R.edi >>> 0), 0x49, 32)) | 0; // 86b5eb: add edi, 0x49
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 86b5ee: dec ebx
        if (!R.zf) { pc = 0x86b51e; continue; } // 86b5ef: jne 0x86b51e
        pc = 0x86b5f5; continue;
      case 0x86b5f5:
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 86b5f5: lea ecx, [esp + 0x64]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 86b5f9: call 0x54a110
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 86b5fe: lea eax, [esp + 0x24]
        R.push(0xae2c90); // 86b602: push 0xae2c90
        R.push((R.eax >>> 0)); // 86b607: push eax
        R.ecx = (((R.esp + 0x6c) | 0)) | 0; // 86b608: lea ecx, [esp + 0x6c]
        R.m.w8(((R.esp + 0x4a8) | 0) >>> 0, 0x1); // 86b60c: mov byte ptr [esp + 0x4a8], 1
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86b614: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86b619: mov ecx, dword ptr [esp + 0x10]
        R.m.w8(((R.esp + 0x6c) | 0) >>> 0, 0x1); // 86b61d: mov byte ptr [esp + 0x6c], 1
        R.eax = (((R.esp + 0x64) | 0)) | 0; // 86b622: lea eax, [esp + 0x64]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 86b626: mov edx, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86b628: test eax, eax
        R.m.w32(((R.esp + 0x6d) | 0) >>> 0, (R.edx >>> 0)); // 86b62a: mov dword ptr [esp + 0x6d], edx
        if (R.zf) { pc = 0x86b64f; continue; } // 86b62e: je 0x86b64f
        pc = 0x86b630; continue;
      case 0x86b630:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86b630: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 86b632: mov edx, dword ptr [ebp + 0x10]
        R.eax = (((R.edx + R.ecx * 8) | 0)) | 0; // 86b635: lea eax, [edx + ecx*8]
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 86b638: lea ecx, [esp + 0x64]
        R.push((R.ecx >>> 0)); // 86b63c: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 86b63d: mov ecx, dword ptr [ebp + 4]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86b640: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86b643: push edx
        R.push((R.eax >>> 0)); // 86b644: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86b645: call 0x58e340
        pc = 0x86b6f0; continue; // 86b64a: jmp 0x86b6f0
      case 0x86b64f:
        R.eax = (((R.esp + 0x98) | 0)) | 0; // 86b64f: lea eax, [esp + 0x98]
        R.ecx = (((R.esp + 0x198) | 0)) | 0; // 86b656: lea ecx, [esp + 0x198]
        R.push((R.eax >>> 0)); // 86b65d: push eax
        R.push((R.ecx >>> 0)); // 86b65e: push ecx
        R.push(0x0); // 86b65f: push 0
        R.push(0x0); // 86b661: push 0
        R.push(0xa83b78); // 86b663: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86b668: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86b66d: add esp, 0x14
        R.edx = (((R.esp + 0x98) | 0)) | 0; // 86b670: lea edx, [esp + 0x98]
        R.eax = (((R.esp + 0x198) | 0)) | 0; // 86b677: lea eax, [esp + 0x198]
        R.push(0x102c); // 86b67e: push 0x102c
        R.push((R.edx >>> 0)); // 86b683: push edx
        R.push((R.eax >>> 0)); // 86b684: push eax
        pc = 0x86b6bd; continue; // 86b685: jmp 0x86b6bd
      case 0x86b687:
        R.ecx = (((R.esp + 0x298) | 0)) | 0; // 86b687: lea ecx, [esp + 0x298]
        R.edx = (((R.esp + 0x398) | 0)) | 0; // 86b68e: lea edx, [esp + 0x398]
        R.push((R.ecx >>> 0)); // 86b695: push ecx
        R.push((R.edx >>> 0)); // 86b696: push edx
        R.push(0x0); // 86b697: push 0
        R.push(0x0); // 86b699: push 0
        R.push(0xa83b78); // 86b69b: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86b6a0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86b6a5: add esp, 0x14
        R.eax = (((R.esp + 0x298) | 0)) | 0; // 86b6a8: lea eax, [esp + 0x298]
        R.ecx = (((R.esp + 0x398) | 0)) | 0; // 86b6af: lea ecx, [esp + 0x398]
        R.push(0x5f6); // 86b6b6: push 0x5f6
        R.push((R.eax >>> 0)); // 86b6bb: push eax
        R.push((R.ecx >>> 0)); // 86b6bc: push ecx
        pc = 0x86b6bd; continue;
      case 0x86b6bd:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86b6bd: call 0x90d130
        R.push((R.eax >>> 0)); // 86b6c2: push eax
        R.push(0x9870e8); // 86b6c3: push 0x9870e8
        R.push(0xae24d0); // 86b6c8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86b6cd: call 0x944c9f
        R.push(0x0); // 86b6d2: push 0
        R.push(0xae24d0); // 86b6d4: push 0xae24d0
        R.push(0x9870e0); // 86b6d9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86b6de: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86b6e3: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86b6e6: mov dword ptr [0xb67a34], 0
        pc = 0x86b6f0; continue;
      case 0x86b6f0:
        R.ecx = (R.m.u32(((R.esp + 0x498) | 0) >>> 0)) | 0; // 86b6f0: mov ecx, dword ptr [esp + 0x498]
        R.edi = (R.pop()) | 0; // 86b6f7: pop edi
        R.esi = (R.pop()) | 0; // 86b6f8: pop esi
        R.ebp = (R.pop()) | 0; // 86b6f9: pop ebp
        R.ebx = (R.pop()) | 0; // 86b6fa: pop ebx
        /* fs */ // 86b6fb: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x494, 32)) | 0; // 86b702: add esp, 0x494
        return R.ret(3); // 86b708: ret 0xc
      default: throw new Error(`f_86b0b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
