// 0x92da40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afd80=2, 53b3d0=1, 5e8290=9, 5fa730=5tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_92da40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x92da40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x92da40:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 92da40: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 92da46: push ebx
        R.push((R.esi >>> 0)); // 92da47: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 92da48: mov esi, ecx
        R.push((R.edi >>> 0)); // 92da4a: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 92da4b: xor edi, edi
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92da4d: mov eax, dword ptr [esi + 0x14]
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 92da50: mov word ptr [esi + 0x36], di
        R.push((R.edi >>> 0)); // 92da54: push edi
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x2); // 92da55: mov byte ptr [eax + 4], 2
        R.eax = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 92da59: mov eax, dword ptr [0x9cf79c]
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 92da5e: mov edx, dword ptr [0xae23d0]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 92da64: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 92da67: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 92da6a: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92da6d: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 92da6f: add ecx, edx
        R.push((R.ecx >>> 0)); // 92da71: push ecx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 92da72: call 0x4afd80
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 92da77: movsx ecx, word ptr [esi + 0x36]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 92da7b: add esp, 8
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92da7e: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92da81: mov ecx, dword ptr [esi + 0x14]
        R.push(0x1); // 92da84: push 1
        R.m.w32(((R.ecx + R.edx * 2) | 0) >>> 0, (R.eax >>> 0)); // 92da86: mov dword ptr [ecx + edx*2], eax
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x36) | 0) >>> 0), 1, 16)); // 92da89: inc word ptr [esi + 0x36]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92da8d: mov cx, word ptr [esi + 0x40]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 92da91: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 92da95: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 92da99: push edx
        R.edx = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 92da9a: mov edx, dword ptr [0x9cf79c]
        R.push((R.eax >>> 0)); // 92daa0: push eax
        R.push((R.ecx >>> 0)); // 92daa1: push ecx
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 92daa2: mov ecx, dword ptr [0xb5e134]
        R.push((R.edx >>> 0)); // 92daa8: push edx
        R.call(0x5fa730, { n: 5, thisEcx: true, calleeClean: true }); // 92daa9: call 0x5fa730
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 92daae: mov bl, al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 92dab0: test bl, bl
        if (R.cLE) { pc = 0x92db89; continue; } // 92dab2: jle 0x92db89
        pc = 0x92dab8; continue;
      case 0x92dab8:
        R.eax = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 92dab8: movsx eax, word ptr [esi + 0x36]
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92dabc: mov ecx, dword ptr [esi + 0x14]
        R.push((R.ebp >>> 0)); // 92dabf: push ebp
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 92dac0: lea eax, [eax + eax*2]
        R.m.w8(((R.ecx + R.eax * 2 + 0x4) | 0) >>> 0, 0x1); // 92dac3: mov byte ptr [ecx + eax*2 + 4], 1
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 92dac8: mov eax, dword ptr [esp + 0x14]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92dacc: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92dacf: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92dad2: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92dad4: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92dad9: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92dadc: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 92dadd: call 0x53b3d0
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 92dae2: movsx ecx, word ptr [esi + 0x36]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92dae6: add esp, 4
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92dae9: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92daec: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + R.edx * 2) | 0) >>> 0, (R.eax >>> 0)); // 92daef: mov dword ptr [ecx + edx*2], eax
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92daf2: mov eax, dword ptr [esi + 0x14]
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x36) | 0) >>> 0), 1, 16)); // 92daf5: inc word ptr [esi + 0x36]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92daf9: mov cx, word ptr [esi + 0x36]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92dafd: mov edx, dword ptr [eax]
        R.ebp = (R.m.u32(((R.eax + 0x6) | 0) >>> 0)) | 0; // 92daff: mov ebp, dword ptr [eax + 6]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 92db02: cmp edx, ebp
        R.ebp = (R.pop()) | 0; // 92db04: pop ebp
        if (!R.zf) { pc = 0x92db0c; continue; } // 92db05: jne 0x92db0c
        pc = 0x92db07; continue;
      case 0x92db07:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 92db07: dec ecx
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 92db08: mov word ptr [esi + 0x36], cx
        pc = 0x92db0c; continue;
      case 0x92db0c:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 92db0c: cmp bl, 1
        if (R.cLE) { pc = 0x92db62; continue; } // 92db0f: jle 0x92db62
        pc = 0x92db11; continue;
      case 0x92db11:
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 92db11: movsx ecx, word ptr [esi + 0x36]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92db15: lea ecx, [ecx + ecx*2]
        R.m.w8(((R.eax + R.ecx * 2 + 0x4) | 0) >>> 0, 0x1); // 92db18: mov byte ptr [eax + ecx*2 + 4], 1
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 92db1d: mov eax, dword ptr [esp + 0xc]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92db21: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92db24: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92db27: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92db29: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92db2e: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92db31: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 92db32: call 0x53b3d0
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 92db37: movsx ecx, word ptr [esi + 0x36]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92db3b: add esp, 4
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92db3e: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92db41: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + R.edx * 2) | 0) >>> 0, (R.eax >>> 0)); // 92db44: mov dword ptr [ecx + edx*2], eax
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92db47: mov eax, dword ptr [esi + 0x14]
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x36) | 0) >>> 0), 1, 16)); // 92db4a: inc word ptr [esi + 0x36]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92db4e: mov cx, word ptr [esi + 0x36]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92db52: mov edx, dword ptr [eax]
        R.ebx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 92db54: mov ebx, dword ptr [eax + 0xc]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 92db57: cmp edx, ebx
        if (!R.zf) { pc = 0x92dbd5; continue; } // 92db59: jne 0x92dbd5
        pc = 0x92db5b; continue;
      case 0x92db5b:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 92db5b: dec ecx
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 92db5c: mov word ptr [esi + 0x36], cx
        pc = 0x92dbd5; continue; // 92db60: jmp 0x92dbd5
      case 0x92db62:
        R.eax = (R.m.u32(((0x9cf298) | 0) >>> 0)) | 0; // 92db62: mov eax, dword ptr [0x9cf298]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92db67: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92db6d: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92db70: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92db73: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92db75: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92db78: push eax
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 92db79: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92db7e: mov ecx, dword ptr [esi + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92db81: add esp, 4
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 92db84: mov dword ptr [ecx + 0xc], eax
        pc = 0x92dbd5; continue; // 92db87: jmp 0x92dbd5
      case 0x92db89:
        R.eax = (R.m.u32(((0x9cf348) | 0) >>> 0)) | 0; // 92db89: mov eax, dword ptr [0x9cf348]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92db8e: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92db91: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92db94: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92db96: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92db9b: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92db9e: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92db9f: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92dba4: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.edx + 0x6) | 0) >>> 0, (R.eax >>> 0)); // 92dba7: mov dword ptr [edx + 6], eax
        R.eax = (R.m.u32(((0x9cf344) | 0) >>> 0)) | 0; // 92dbaa: mov eax, dword ptr [0x9cf344]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92dbaf: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92dbb5: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92dbb8: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92dbbb: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92dbbd: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92dbc0: push eax
        R.call(0x53b3d0, { n: 2, thisEcx: false, calleeClean: false }); // 92dbc1: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92dbc6: mov ecx, dword ptr [esi + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 92dbc9: add esp, 8
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 92dbcc: mov dword ptr [ecx + 0xc], eax
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, 0x3); // 92dbcf: mov word ptr [esi + 0x36], 3
        pc = 0x92dbd5; continue;
      case 0x92dbd5:
        R.eax = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 92dbd5: mov eax, dword ptr [0x9cf360]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92dbda: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92dbdd: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92dbe0: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92dbe2: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92dbe7: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92dbea: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92dbeb: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92dbf0: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.edx + 0x12) | 0) >>> 0, (R.eax >>> 0)); // 92dbf3: mov dword ptr [edx + 0x12], eax
        R.eax = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 92dbf6: mov eax, dword ptr [0x9cf488]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92dbfb: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92dc01: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92dc04: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92dc07: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92dc09: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92dc0c: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92dc0d: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92dc12: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 92dc15: mov dword ptr [ecx + 0x18], eax
        R.eax = (R.m.u32(((0x9cf218) | 0) >>> 0)) | 0; // 92dc18: mov eax, dword ptr [0x9cf218]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92dc1d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92dc20: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92dc23: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92dc25: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92dc2a: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92dc2d: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92dc2e: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92dc33: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.edx + 0x1e) | 0) >>> 0, (R.eax >>> 0)); // 92dc36: mov dword ptr [edx + 0x1e], eax
        R.eax = (R.m.u32(((0x9cf444) | 0) >>> 0)) | 0; // 92dc39: mov eax, dword ptr [0x9cf444]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92dc3e: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92dc44: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92dc47: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92dc4a: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92dc4c: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92dc4f: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92dc50: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92dc55: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 92dc58: mov dword ptr [ecx + 0x24], eax
        R.eax = (R.m.u32(((0x9cf338) | 0) >>> 0)) | 0; // 92dc5b: mov eax, dword ptr [0x9cf338]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92dc60: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92dc63: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92dc66: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92dc68: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92dc6d: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92dc70: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92dc71: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92dc76: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.edx + 0x2a) | 0) >>> 0, (R.eax >>> 0)); // 92dc79: mov dword ptr [edx + 0x2a], eax
        R.eax = (R.m.u32(((0x9cf400) | 0) >>> 0)) | 0; // 92dc7c: mov eax, dword ptr [0x9cf400]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92dc81: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92dc87: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92dc8a: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92dc8d: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92dc8f: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92dc92: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92dc93: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92dc98: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 92dc9b: mov dword ptr [ecx + 0x30], eax
        R.eax = (R.m.u32(((0x9cf480) | 0) >>> 0)) | 0; // 92dc9e: mov eax, dword ptr [0x9cf480]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92dca3: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92dca6: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92dca9: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92dcab: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92dcb0: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92dcb3: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92dcb4: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92dcb9: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.edx + 0x36) | 0) >>> 0, (R.eax >>> 0)); // 92dcbc: mov dword ptr [edx + 0x36], eax
        R.eax = (R.m.u32(((0x9cf27c) | 0) >>> 0)) | 0; // 92dcbf: mov eax, dword ptr [0x9cf27c]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92dcc4: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92dcca: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92dccd: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92dcd0: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92dcd2: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92dcd5: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92dcd6: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92dcdb: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 92dcde: mov dword ptr [ecx + 0x3c], eax
        R.eax = (R.m.u32(((0x9cf4d8) | 0) >>> 0)) | 0; // 92dce1: mov eax, dword ptr [0x9cf4d8]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92dce6: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92dce9: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92dcec: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92dcee: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92dcf3: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92dcf6: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92dcf7: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92dcfc: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.edx + 0x42) | 0) >>> 0, (R.eax >>> 0)); // 92dcff: mov dword ptr [edx + 0x42], eax
        R.eax = (R.m.u32(((0x9cf3d8) | 0) >>> 0)) | 0; // 92dd02: mov eax, dword ptr [0x9cf3d8]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92dd07: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92dd0d: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92dd10: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92dd13: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92dd15: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92dd18: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92dd19: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92dd1e: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 92dd21: mov dword ptr [ecx + 0x48], eax
        R.eax = (R.m.u32(((0x9cf3d0) | 0) >>> 0)) | 0; // 92dd24: mov eax, dword ptr [0x9cf3d0]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92dd29: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92dd2c: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92dd2f: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92dd31: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92dd36: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92dd39: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92dd3a: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92dd3f: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.edx + 0x4e) | 0) >>> 0, (R.eax >>> 0)); // 92dd42: mov dword ptr [edx + 0x4e], eax
        R.eax = (R.m.u32(((0x9cf368) | 0) >>> 0)) | 0; // 92dd45: mov eax, dword ptr [0x9cf368]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92dd4a: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92dd50: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92dd53: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92dd56: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92dd58: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92dd5b: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92dd5c: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92dd61: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 92dd64: mov dword ptr [ecx + 0x54], eax
        R.eax = (R.m.u32(((0x9cf4f8) | 0) >>> 0)) | 0; // 92dd67: mov eax, dword ptr [0x9cf4f8]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92dd6c: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92dd6f: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92dd72: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92dd74: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92dd79: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92dd7c: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92dd7d: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92dd82: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.edx + 0x5a) | 0) >>> 0, (R.eax >>> 0)); // 92dd85: mov dword ptr [edx + 0x5a], eax
        R.eax = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 92dd88: mov eax, dword ptr [0x9cf2e4]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92dd8d: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92dd93: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92dd96: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92dd99: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92dd9b: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92dd9e: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92dd9f: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92dda4: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 92dda7: mov dword ptr [ecx + 0x60], eax
        R.eax = (R.m.u32(((0x9cf45c) | 0) >>> 0)) | 0; // 92ddaa: mov eax, dword ptr [0x9cf45c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ddaf: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92ddb2: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ddb5: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ddb7: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92ddbc: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92ddbf: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92ddc0: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92ddc5: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.edx + 0x66) | 0) >>> 0, (R.eax >>> 0)); // 92ddc8: mov dword ptr [edx + 0x66], eax
        R.eax = (R.m.u32(((0x9cf2c0) | 0) >>> 0)) | 0; // 92ddcb: mov eax, dword ptr [0x9cf2c0]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ddd0: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ddd6: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92ddd9: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92dddc: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92ddde: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92dde1: push eax
        R.call(0x53b3d0, { n: 16, thisEcx: false, calleeClean: false }); // 92dde2: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92dde7: mov ecx, dword ptr [esi + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 92ddea: add esp, 0x40
        R.m.w32(((R.ecx + 0x6c) | 0) >>> 0, (R.eax >>> 0)); // 92dded: mov dword ptr [ecx + 0x6c], eax
        R.eax = (R.m.u32(((0x9cf268) | 0) >>> 0)) | 0; // 92ddf0: mov eax, dword ptr [0x9cf268]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ddf5: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92ddf8: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ddfb: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ddfd: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92de02: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92de05: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92de06: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92de0b: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.edx + 0x72) | 0) >>> 0, (R.eax >>> 0)); // 92de0e: mov dword ptr [edx + 0x72], eax
        R.eax = (R.m.u32(((0x9cf51c) | 0) >>> 0)) | 0; // 92de11: mov eax, dword ptr [0x9cf51c]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92de16: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92de1c: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92de1f: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92de22: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92de24: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92de27: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92de28: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92de2d: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + 0x78) | 0) >>> 0, (R.eax >>> 0)); // 92de30: mov dword ptr [ecx + 0x78], eax
        R.eax = (R.m.u32(((0x9cf408) | 0) >>> 0)) | 0; // 92de33: mov eax, dword ptr [0x9cf408]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92de38: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92de3b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92de3e: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92de40: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92de45: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92de48: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92de49: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92de4e: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.edx + 0x7e) | 0) >>> 0, (R.eax >>> 0)); // 92de51: mov dword ptr [edx + 0x7e], eax
        R.eax = (R.m.u32(((0x9cf244) | 0) >>> 0)) | 0; // 92de54: mov eax, dword ptr [0x9cf244]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92de59: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92de5f: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92de62: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92de65: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92de67: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92de6a: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92de6b: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92de70: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 92de73: mov dword ptr [ecx + 0x84], eax
        R.eax = (R.m.u32(((0x9cf2ac) | 0) >>> 0)) | 0; // 92de79: mov eax, dword ptr [0x9cf2ac]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92de7e: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92de81: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92de84: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92de86: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92de8b: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92de8e: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92de8f: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92de94: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.edx + 0x8a) | 0) >>> 0, (R.eax >>> 0)); // 92de97: mov dword ptr [edx + 0x8a], eax
        R.eax = (R.m.u32(((0x9cf228) | 0) >>> 0)) | 0; // 92de9d: mov eax, dword ptr [0x9cf228]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92dea2: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92dea8: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92deab: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92deae: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92deb0: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92deb3: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92deb4: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92deb9: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + 0x90) | 0) >>> 0, (R.eax >>> 0)); // 92debc: mov dword ptr [ecx + 0x90], eax
        R.eax = (R.m.u32(((0x9cf29c) | 0) >>> 0)) | 0; // 92dec2: mov eax, dword ptr [0x9cf29c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92dec7: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92deca: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92decd: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92decf: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92ded4: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92ded7: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92ded8: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92dedd: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.edx + 0x96) | 0) >>> 0, (R.eax >>> 0)); // 92dee0: mov dword ptr [edx + 0x96], eax
        R.eax = (R.m.u32(((0x9cf420) | 0) >>> 0)) | 0; // 92dee6: mov eax, dword ptr [0x9cf420]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92deeb: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92def1: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92def4: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92def7: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92def9: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92defc: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92defd: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92df02: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + 0x9c) | 0) >>> 0, (R.eax >>> 0)); // 92df05: mov dword ptr [ecx + 0x9c], eax
        R.eax = (R.m.u32(((0x9cf294) | 0) >>> 0)) | 0; // 92df0b: mov eax, dword ptr [0x9cf294]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92df10: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92df13: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92df16: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92df18: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92df1d: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92df20: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92df21: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92df26: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.edx + 0xa2) | 0) >>> 0, (R.eax >>> 0)); // 92df29: mov dword ptr [edx + 0xa2], eax
        R.eax = (R.m.u32(((0x9cf484) | 0) >>> 0)) | 0; // 92df2f: mov eax, dword ptr [0x9cf484]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92df34: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92df3a: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92df3d: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92df40: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92df42: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92df45: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92df46: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92df4b: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + 0xa8) | 0) >>> 0, (R.eax >>> 0)); // 92df4e: mov dword ptr [ecx + 0xa8], eax
        R.eax = (R.m.u32(((0x9cf36c) | 0) >>> 0)) | 0; // 92df54: mov eax, dword ptr [0x9cf36c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92df59: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92df5c: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92df5f: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92df61: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92df66: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92df69: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92df6a: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92df6f: mov edx, dword ptr [esi + 0x14]
        R.m.w32(((R.edx + 0xae) | 0) >>> 0, (R.eax >>> 0)); // 92df72: mov dword ptr [edx + 0xae], eax
        R.eax = (R.m.u32(((0x9cf458) | 0) >>> 0)) | 0; // 92df78: mov eax, dword ptr [0x9cf458]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92df7d: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92df83: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92df86: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92df89: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92df8b: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92df8e: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92df8f: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92df94: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + 0xb4) | 0) >>> 0, (R.eax >>> 0)); // 92df97: mov dword ptr [ecx + 0xb4], eax
        R.eax = (R.m.u32(((0x9cf354) | 0) >>> 0)) | 0; // 92df9d: mov eax, dword ptr [0x9cf354]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92dfa2: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92dfa5: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92dfa8: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92dfaa: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92dfaf: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92dfb2: push ecx
        R.call(0x53b3d0, { n: 13, thisEcx: false, calleeClean: false }); // 92dfb3: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92dfb8: mov edx, dword ptr [esi + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x34, 32)) | 0; // 92dfbb: add esp, 0x34
        R.m.w32(((R.edx + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 92dfbe: mov dword ptr [edx + 0xba], eax
        R.sub(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 0x7d2, 16); // 92dfc4: cmp word ptr [esi + 0x40], 0x7d2
        if (!R.zf) { pc = 0x92e72d; continue; } // 92dfca: jne 0x92e72d
        pc = 0x92dfd0; continue;
      case 0x92dfd0:
        R.eax = (R.m.u32(((0x9cf2a8) | 0) >>> 0)) | 0; // 92dfd0: mov eax, dword ptr [0x9cf2a8]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92dfd5: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92dfdb: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92dfde: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92dfe1: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92dfe3: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92dfe6: push eax
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 92dfe7: call 0x53b3d0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92dfec: mov cx, word ptr [esi + 0x36]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92dff0: add esp, 4
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x38) | 0) >>> 0), 16); // 92dff3: cmp cx, word ptr [esi + 0x38]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 92dff7: mov bl, 6
        if (R.cL) { pc = 0x92e059; continue; } // 92dff9: jl 0x92e059
        pc = 0x92dffb; continue;
      case 0x92dffb:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 92dffb: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 92dfff: lea edx, [esp + 0x114]
        R.push((R.ecx >>> 0)); // 92e006: push ecx
        R.push((R.edx >>> 0)); // 92e007: push edx
        R.push((R.edi >>> 0)); // 92e008: push edi
        R.push((R.edi >>> 0)); // 92e009: push edi
        R.push(0xad5888); // 92e00a: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92e00f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92e014: add esp, 0x14
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 92e017: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 92e01b: lea ecx, [esp + 0x114]
        R.push(0x456); // 92e022: push 0x456
        R.push((R.eax >>> 0)); // 92e027: push eax
        R.push((R.ecx >>> 0)); // 92e028: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92e029: call 0x90d130
        R.push((R.eax >>> 0)); // 92e02e: push eax
        R.push(0x9870e8); // 92e02f: push 0x9870e8
        R.push(0xae24d0); // 92e034: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92e039: call 0x944c9f
        R.push((R.edi >>> 0)); // 92e03e: push edi
        R.push(0xae24d0); // 92e03f: push 0xae24d0
        R.push(0x9870e0); // 92e044: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92e049: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92e04e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 92e051: mov dword ptr [0xb67a34], edi
        pc = 0x92e077; continue; // 92e057: jmp 0x92e077
      case 0x92e059:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92e059: movsx ecx, cx
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92e05c: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92e05f: mov ecx, dword ptr [esi + 0x14]
        R.m.w8(((R.ecx + R.edx * 2 + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92e062: mov byte ptr [ecx + edx*2 + 4], bl
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 92e066: movsx ecx, word ptr [esi + 0x36]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92e06a: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92e06d: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + R.edx * 2) | 0) >>> 0, (R.eax >>> 0)); // 92e070: mov dword ptr [ecx + edx*2], eax
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x36) | 0) >>> 0), 1, 16)); // 92e073: inc word ptr [esi + 0x36]
        pc = 0x92e077; continue;
      case 0x92e077:
        R.push(0x3); // 92e077: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 92e079: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92e07e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92e081: test eax, eax
        if (!R.zf) { pc = 0x92e18c; continue; } // 92e083: jne 0x92e18c
        pc = 0x92e089; continue;
      case 0x92e089:
        R.eax = (R.m.u32(((0x9cf4f8) | 0) >>> 0)) | 0; // 92e089: mov eax, dword ptr [0x9cf4f8]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92e08e: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92e091: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92e094: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92e096: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92e09b: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92e09e: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 92e09f: call 0x53b3d0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92e0a4: mov cx, word ptr [esi + 0x36]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92e0a8: add esp, 4
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x38) | 0) >>> 0), 16); // 92e0ab: cmp cx, word ptr [esi + 0x38]
        if (R.cL) { pc = 0x92e10f; continue; } // 92e0af: jl 0x92e10f
        pc = 0x92e0b1; continue;
      case 0x92e0b1:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 92e0b1: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 92e0b8: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 92e0bc: push edx
        R.push((R.eax >>> 0)); // 92e0bd: push eax
        R.push((R.edi >>> 0)); // 92e0be: push edi
        R.push((R.edi >>> 0)); // 92e0bf: push edi
        R.push(0xad5888); // 92e0c0: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92e0c5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92e0ca: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 92e0cd: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 92e0d4: lea edx, [esp + 0x14]
        R.push(0x456); // 92e0d8: push 0x456
        R.push((R.ecx >>> 0)); // 92e0dd: push ecx
        R.push((R.edx >>> 0)); // 92e0de: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92e0df: call 0x90d130
        R.push((R.eax >>> 0)); // 92e0e4: push eax
        R.push(0x9870e8); // 92e0e5: push 0x9870e8
        R.push(0xae24d0); // 92e0ea: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92e0ef: call 0x944c9f
        R.push((R.edi >>> 0)); // 92e0f4: push edi
        R.push(0xae24d0); // 92e0f5: push 0xae24d0
        R.push(0x9870e0); // 92e0fa: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92e0ff: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92e104: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 92e107: mov dword ptr [0xb67a34], edi
        pc = 0x92e12d; continue; // 92e10d: jmp 0x92e12d
      case 0x92e10f:
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92e10f: mov edx, dword ptr [esi + 0x14]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92e112: movsx ecx, cx
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92e115: lea ecx, [ecx + ecx*2]
        R.m.w8(((R.edx + R.ecx * 2 + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92e118: mov byte ptr [edx + ecx*2 + 4], bl
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92e11c: mov edx, dword ptr [esi + 0x14]
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 92e11f: movsx ecx, word ptr [esi + 0x36]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92e123: lea ecx, [ecx + ecx*2]
        R.m.w32(((R.edx + R.ecx * 2) | 0) >>> 0, (R.eax >>> 0)); // 92e126: mov dword ptr [edx + ecx*2], eax
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x36) | 0) >>> 0), 1, 16)); // 92e129: inc word ptr [esi + 0x36]
        pc = 0x92e12d; continue;
      case 0x92e12d:
        R.eax = (R.m.u32(((0x9cf33c) | 0) >>> 0)) | 0; // 92e12d: mov eax, dword ptr [0x9cf33c]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92e132: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92e138: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92e13b: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92e13e: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92e140: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92e143: push eax
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 92e144: call 0x53b3d0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92e149: mov cx, word ptr [esi + 0x36]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92e14d: add esp, 4
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x38) | 0) >>> 0), 16); // 92e150: cmp cx, word ptr [esi + 0x38]
        if (R.cL) { pc = 0x92e3cc; continue; } // 92e154: jl 0x92e3cc
        pc = 0x92e15a; continue;
      case 0x92e15a:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 92e15a: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 92e161: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 92e165: push ecx
        R.push((R.edx >>> 0)); // 92e166: push edx
        R.push((R.edi >>> 0)); // 92e167: push edi
        R.push((R.edi >>> 0)); // 92e168: push edi
        R.push(0xad5888); // 92e169: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92e16e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92e173: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 92e176: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 92e17d: lea ecx, [esp + 0x14]
        R.push(0x456); // 92e181: push 0x456
        R.push((R.eax >>> 0)); // 92e186: push eax
        pc = 0x92e39b; continue; // 92e187: jmp 0x92e39b
      case 0x92e18c:
        R.push(0x2); // 92e18c: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 92e18e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92e193: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92e196: test eax, eax
        if (!R.zf) { pc = 0x92e2a1; continue; } // 92e198: jne 0x92e2a1
        pc = 0x92e19e; continue;
      case 0x92e19e:
        R.eax = (R.m.u32(((0x9cf4f8) | 0) >>> 0)) | 0; // 92e19e: mov eax, dword ptr [0x9cf4f8]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92e1a3: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92e1a6: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92e1a9: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92e1ab: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92e1b0: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92e1b3: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 92e1b4: call 0x53b3d0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92e1b9: mov cx, word ptr [esi + 0x36]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92e1bd: add esp, 4
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x38) | 0) >>> 0), 16); // 92e1c0: cmp cx, word ptr [esi + 0x38]
        if (R.cL) { pc = 0x92e224; continue; } // 92e1c4: jl 0x92e224
        pc = 0x92e1c6; continue;
      case 0x92e1c6:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 92e1c6: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 92e1cd: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 92e1d1: push edx
        R.push((R.eax >>> 0)); // 92e1d2: push eax
        R.push((R.edi >>> 0)); // 92e1d3: push edi
        R.push((R.edi >>> 0)); // 92e1d4: push edi
        R.push(0xad5888); // 92e1d5: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92e1da: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92e1df: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 92e1e2: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 92e1e9: lea edx, [esp + 0x14]
        R.push(0x456); // 92e1ed: push 0x456
        R.push((R.ecx >>> 0)); // 92e1f2: push ecx
        R.push((R.edx >>> 0)); // 92e1f3: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92e1f4: call 0x90d130
        R.push((R.eax >>> 0)); // 92e1f9: push eax
        R.push(0x9870e8); // 92e1fa: push 0x9870e8
        R.push(0xae24d0); // 92e1ff: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92e204: call 0x944c9f
        R.push((R.edi >>> 0)); // 92e209: push edi
        R.push(0xae24d0); // 92e20a: push 0xae24d0
        R.push(0x9870e0); // 92e20f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92e214: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92e219: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 92e21c: mov dword ptr [0xb67a34], edi
        pc = 0x92e242; continue; // 92e222: jmp 0x92e242
      case 0x92e224:
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92e224: mov edx, dword ptr [esi + 0x14]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92e227: movsx ecx, cx
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92e22a: lea ecx, [ecx + ecx*2]
        R.m.w8(((R.edx + R.ecx * 2 + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92e22d: mov byte ptr [edx + ecx*2 + 4], bl
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92e231: mov edx, dword ptr [esi + 0x14]
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 92e234: movsx ecx, word ptr [esi + 0x36]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92e238: lea ecx, [ecx + ecx*2]
        R.m.w32(((R.edx + R.ecx * 2) | 0) >>> 0, (R.eax >>> 0)); // 92e23b: mov dword ptr [edx + ecx*2], eax
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x36) | 0) >>> 0), 1, 16)); // 92e23e: inc word ptr [esi + 0x36]
        pc = 0x92e242; continue;
      case 0x92e242:
        R.eax = (R.m.u32(((0x9cf3d0) | 0) >>> 0)) | 0; // 92e242: mov eax, dword ptr [0x9cf3d0]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92e247: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92e24d: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92e250: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92e253: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92e255: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92e258: push eax
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 92e259: call 0x53b3d0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92e25e: mov cx, word ptr [esi + 0x36]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92e262: add esp, 4
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x38) | 0) >>> 0), 16); // 92e265: cmp cx, word ptr [esi + 0x38]
        if (R.cL) { pc = 0x92e3cc; continue; } // 92e269: jl 0x92e3cc
        pc = 0x92e26f; continue;
      case 0x92e26f:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 92e26f: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 92e276: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 92e27a: push ecx
        R.push((R.edx >>> 0)); // 92e27b: push edx
        R.push((R.edi >>> 0)); // 92e27c: push edi
        R.push((R.edi >>> 0)); // 92e27d: push edi
        R.push(0xad5888); // 92e27e: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92e283: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92e288: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 92e28b: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 92e292: lea ecx, [esp + 0x14]
        R.push(0x456); // 92e296: push 0x456
        R.push((R.eax >>> 0)); // 92e29b: push eax
        pc = 0x92e39b; continue; // 92e29c: jmp 0x92e39b
      case 0x92e2a1:
        R.eax = (R.m.u32(((0x9cf33c) | 0) >>> 0)) | 0; // 92e2a1: mov eax, dword ptr [0x9cf33c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92e2a6: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92e2a9: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92e2ac: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92e2ae: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92e2b3: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92e2b6: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 92e2b7: call 0x53b3d0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92e2bc: mov cx, word ptr [esi + 0x36]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92e2c0: add esp, 4
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x38) | 0) >>> 0), 16); // 92e2c3: cmp cx, word ptr [esi + 0x38]
        if (R.cL) { pc = 0x92e327; continue; } // 92e2c7: jl 0x92e327
        pc = 0x92e2c9; continue;
      case 0x92e2c9:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 92e2c9: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 92e2d0: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 92e2d4: push edx
        R.push((R.eax >>> 0)); // 92e2d5: push eax
        R.push((R.edi >>> 0)); // 92e2d6: push edi
        R.push((R.edi >>> 0)); // 92e2d7: push edi
        R.push(0xad5888); // 92e2d8: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92e2dd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92e2e2: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 92e2e5: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 92e2ec: lea edx, [esp + 0x14]
        R.push(0x456); // 92e2f0: push 0x456
        R.push((R.ecx >>> 0)); // 92e2f5: push ecx
        R.push((R.edx >>> 0)); // 92e2f6: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92e2f7: call 0x90d130
        R.push((R.eax >>> 0)); // 92e2fc: push eax
        R.push(0x9870e8); // 92e2fd: push 0x9870e8
        R.push(0xae24d0); // 92e302: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92e307: call 0x944c9f
        R.push((R.edi >>> 0)); // 92e30c: push edi
        R.push(0xae24d0); // 92e30d: push 0xae24d0
        R.push(0x9870e0); // 92e312: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92e317: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92e31c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 92e31f: mov dword ptr [0xb67a34], edi
        pc = 0x92e345; continue; // 92e325: jmp 0x92e345
      case 0x92e327:
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92e327: mov edx, dword ptr [esi + 0x14]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92e32a: movsx ecx, cx
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92e32d: lea ecx, [ecx + ecx*2]
        R.m.w8(((R.edx + R.ecx * 2 + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92e330: mov byte ptr [edx + ecx*2 + 4], bl
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92e334: mov edx, dword ptr [esi + 0x14]
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 92e337: movsx ecx, word ptr [esi + 0x36]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92e33b: lea ecx, [ecx + ecx*2]
        R.m.w32(((R.edx + R.ecx * 2) | 0) >>> 0, (R.eax >>> 0)); // 92e33e: mov dword ptr [edx + ecx*2], eax
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x36) | 0) >>> 0), 1, 16)); // 92e341: inc word ptr [esi + 0x36]
        pc = 0x92e345; continue;
      case 0x92e345:
        R.eax = (R.m.u32(((0x9cf3d0) | 0) >>> 0)) | 0; // 92e345: mov eax, dword ptr [0x9cf3d0]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92e34a: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92e350: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92e353: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92e356: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92e358: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92e35b: push eax
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 92e35c: call 0x53b3d0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92e361: mov cx, word ptr [esi + 0x36]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92e365: add esp, 4
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x38) | 0) >>> 0), 16); // 92e368: cmp cx, word ptr [esi + 0x38]
        if (R.cL) { pc = 0x92e3cc; continue; } // 92e36c: jl 0x92e3cc
        pc = 0x92e36e; continue;
      case 0x92e36e:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 92e36e: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 92e375: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 92e379: push ecx
        R.push((R.edx >>> 0)); // 92e37a: push edx
        R.push((R.edi >>> 0)); // 92e37b: push edi
        R.push((R.edi >>> 0)); // 92e37c: push edi
        R.push(0xad5888); // 92e37d: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92e382: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92e387: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 92e38a: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 92e391: lea ecx, [esp + 0x14]
        R.push(0x456); // 92e395: push 0x456
        R.push((R.eax >>> 0)); // 92e39a: push eax
        pc = 0x92e39b; continue;
      case 0x92e39b:
        R.push((R.ecx >>> 0)); // 92e39b: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92e39c: call 0x90d130
        R.push((R.eax >>> 0)); // 92e3a1: push eax
        R.push(0x9870e8); // 92e3a2: push 0x9870e8
        R.push(0xae24d0); // 92e3a7: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92e3ac: call 0x944c9f
        R.push((R.edi >>> 0)); // 92e3b1: push edi
        R.push(0xae24d0); // 92e3b2: push 0xae24d0
        R.push(0x9870e0); // 92e3b7: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92e3bc: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92e3c1: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 92e3c4: mov dword ptr [0xb67a34], edi
        pc = 0x92e3ea; continue; // 92e3ca: jmp 0x92e3ea
      case 0x92e3cc:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92e3cc: movsx ecx, cx
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92e3cf: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92e3d2: mov ecx, dword ptr [esi + 0x14]
        R.m.w8(((R.ecx + R.edx * 2 + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92e3d5: mov byte ptr [ecx + edx*2 + 4], bl
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 92e3d9: movsx ecx, word ptr [esi + 0x36]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92e3dd: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92e3e0: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + R.edx * 2) | 0) >>> 0, (R.eax >>> 0)); // 92e3e3: mov dword ptr [ecx + edx*2], eax
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x36) | 0) >>> 0), 1, 16)); // 92e3e6: inc word ptr [esi + 0x36]
        pc = 0x92e3ea; continue;
      case 0x92e3ea:
        R.eax = (R.m.u32(((0x9cf27c) | 0) >>> 0)) | 0; // 92e3ea: mov eax, dword ptr [0x9cf27c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92e3ef: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92e3f2: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92e3f5: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92e3f7: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92e3fc: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92e3ff: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 92e400: call 0x53b3d0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92e405: mov cx, word ptr [esi + 0x36]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92e409: add esp, 4
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x38) | 0) >>> 0), 16); // 92e40c: cmp cx, word ptr [esi + 0x38]
        if (R.cL) { pc = 0x92e470; continue; } // 92e410: jl 0x92e470
        pc = 0x92e412; continue;
      case 0x92e412:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 92e412: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 92e419: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 92e41d: push edx
        R.push((R.eax >>> 0)); // 92e41e: push eax
        R.push((R.edi >>> 0)); // 92e41f: push edi
        R.push((R.edi >>> 0)); // 92e420: push edi
        R.push(0xad5888); // 92e421: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92e426: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92e42b: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 92e42e: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 92e435: lea edx, [esp + 0x14]
        R.push(0x456); // 92e439: push 0x456
        R.push((R.ecx >>> 0)); // 92e43e: push ecx
        R.push((R.edx >>> 0)); // 92e43f: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92e440: call 0x90d130
        R.push((R.eax >>> 0)); // 92e445: push eax
        R.push(0x9870e8); // 92e446: push 0x9870e8
        R.push(0xae24d0); // 92e44b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92e450: call 0x944c9f
        R.push((R.edi >>> 0)); // 92e455: push edi
        R.push(0xae24d0); // 92e456: push 0xae24d0
        R.push(0x9870e0); // 92e45b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92e460: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92e465: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 92e468: mov dword ptr [0xb67a34], edi
        pc = 0x92e48e; continue; // 92e46e: jmp 0x92e48e
      case 0x92e470:
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92e470: mov edx, dword ptr [esi + 0x14]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92e473: movsx ecx, cx
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92e476: lea ecx, [ecx + ecx*2]
        R.m.w8(((R.edx + R.ecx * 2 + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92e479: mov byte ptr [edx + ecx*2 + 4], bl
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92e47d: mov edx, dword ptr [esi + 0x14]
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 92e480: movsx ecx, word ptr [esi + 0x36]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92e484: lea ecx, [ecx + ecx*2]
        R.m.w32(((R.edx + R.ecx * 2) | 0) >>> 0, (R.eax >>> 0)); // 92e487: mov dword ptr [edx + ecx*2], eax
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x36) | 0) >>> 0), 1, 16)); // 92e48a: inc word ptr [esi + 0x36]
        pc = 0x92e48e; continue;
      case 0x92e48e:
        R.eax = (R.m.u32(((0x9cf400) | 0) >>> 0)) | 0; // 92e48e: mov eax, dword ptr [0x9cf400]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92e493: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92e499: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92e49c: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92e49f: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92e4a1: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92e4a4: push eax
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 92e4a5: call 0x53b3d0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92e4aa: mov cx, word ptr [esi + 0x36]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92e4ae: add esp, 4
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x38) | 0) >>> 0), 16); // 92e4b1: cmp cx, word ptr [esi + 0x38]
        if (R.cL) { pc = 0x92e515; continue; } // 92e4b5: jl 0x92e515
        pc = 0x92e4b7; continue;
      case 0x92e4b7:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 92e4b7: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 92e4be: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 92e4c2: push ecx
        R.push((R.edx >>> 0)); // 92e4c3: push edx
        R.push((R.edi >>> 0)); // 92e4c4: push edi
        R.push((R.edi >>> 0)); // 92e4c5: push edi
        R.push(0xad5888); // 92e4c6: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92e4cb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92e4d0: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 92e4d3: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 92e4da: lea ecx, [esp + 0x14]
        R.push(0x456); // 92e4de: push 0x456
        R.push((R.eax >>> 0)); // 92e4e3: push eax
        R.push((R.ecx >>> 0)); // 92e4e4: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92e4e5: call 0x90d130
        R.push((R.eax >>> 0)); // 92e4ea: push eax
        R.push(0x9870e8); // 92e4eb: push 0x9870e8
        R.push(0xae24d0); // 92e4f0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92e4f5: call 0x944c9f
        R.push((R.edi >>> 0)); // 92e4fa: push edi
        R.push(0xae24d0); // 92e4fb: push 0xae24d0
        R.push(0x9870e0); // 92e500: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92e505: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92e50a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 92e50d: mov dword ptr [0xb67a34], edi
        pc = 0x92e533; continue; // 92e513: jmp 0x92e533
      case 0x92e515:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92e515: movsx ecx, cx
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92e518: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92e51b: mov ecx, dword ptr [esi + 0x14]
        R.m.w8(((R.ecx + R.edx * 2 + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92e51e: mov byte ptr [ecx + edx*2 + 4], bl
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 92e522: movsx ecx, word ptr [esi + 0x36]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92e526: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92e529: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + R.edx * 2) | 0) >>> 0, (R.eax >>> 0)); // 92e52c: mov dword ptr [ecx + edx*2], eax
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x36) | 0) >>> 0), 1, 16)); // 92e52f: inc word ptr [esi + 0x36]
        pc = 0x92e533; continue;
      case 0x92e533:
        R.eax = (R.m.u32(((0x9cf460) | 0) >>> 0)) | 0; // 92e533: mov eax, dword ptr [0x9cf460]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92e538: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92e53b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92e53e: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92e540: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92e545: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92e548: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 92e549: call 0x53b3d0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92e54e: mov cx, word ptr [esi + 0x36]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92e552: add esp, 4
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x38) | 0) >>> 0), 16); // 92e555: cmp cx, word ptr [esi + 0x38]
        if (R.cL) { pc = 0x92e5b9; continue; } // 92e559: jl 0x92e5b9
        pc = 0x92e55b; continue;
      case 0x92e55b:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 92e55b: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 92e562: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 92e566: push edx
        R.push((R.eax >>> 0)); // 92e567: push eax
        R.push((R.edi >>> 0)); // 92e568: push edi
        R.push((R.edi >>> 0)); // 92e569: push edi
        R.push(0xad5888); // 92e56a: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92e56f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92e574: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 92e577: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 92e57e: lea edx, [esp + 0x14]
        R.push(0x456); // 92e582: push 0x456
        R.push((R.ecx >>> 0)); // 92e587: push ecx
        R.push((R.edx >>> 0)); // 92e588: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92e589: call 0x90d130
        R.push((R.eax >>> 0)); // 92e58e: push eax
        R.push(0x9870e8); // 92e58f: push 0x9870e8
        R.push(0xae24d0); // 92e594: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92e599: call 0x944c9f
        R.push((R.edi >>> 0)); // 92e59e: push edi
        R.push(0xae24d0); // 92e59f: push 0xae24d0
        R.push(0x9870e0); // 92e5a4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92e5a9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92e5ae: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 92e5b1: mov dword ptr [0xb67a34], edi
        pc = 0x92e5d7; continue; // 92e5b7: jmp 0x92e5d7
      case 0x92e5b9:
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92e5b9: mov edx, dword ptr [esi + 0x14]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92e5bc: movsx ecx, cx
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92e5bf: lea ecx, [ecx + ecx*2]
        R.m.w8(((R.edx + R.ecx * 2 + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92e5c2: mov byte ptr [edx + ecx*2 + 4], bl
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92e5c6: mov edx, dword ptr [esi + 0x14]
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 92e5c9: movsx ecx, word ptr [esi + 0x36]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92e5cd: lea ecx, [ecx + ecx*2]
        R.m.w32(((R.edx + R.ecx * 2) | 0) >>> 0, (R.eax >>> 0)); // 92e5d0: mov dword ptr [edx + ecx*2], eax
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x36) | 0) >>> 0), 1, 16)); // 92e5d3: inc word ptr [esi + 0x36]
        pc = 0x92e5d7; continue;
      case 0x92e5d7:
        R.eax = (R.m.u32(((0x9cf4d8) | 0) >>> 0)) | 0; // 92e5d7: mov eax, dword ptr [0x9cf4d8]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92e5dc: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92e5e2: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92e5e5: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92e5e8: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92e5ea: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92e5ed: push eax
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 92e5ee: call 0x53b3d0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92e5f3: mov cx, word ptr [esi + 0x36]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92e5f7: add esp, 4
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x38) | 0) >>> 0), 16); // 92e5fa: cmp cx, word ptr [esi + 0x38]
        if (R.cL) { pc = 0x92e65e; continue; } // 92e5fe: jl 0x92e65e
        pc = 0x92e600; continue;
      case 0x92e600:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 92e600: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 92e607: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 92e60b: push ecx
        R.push((R.edx >>> 0)); // 92e60c: push edx
        R.push((R.edi >>> 0)); // 92e60d: push edi
        R.push((R.edi >>> 0)); // 92e60e: push edi
        R.push(0xad5888); // 92e60f: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92e614: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92e619: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 92e61c: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 92e623: lea ecx, [esp + 0x14]
        R.push(0x456); // 92e627: push 0x456
        R.push((R.eax >>> 0)); // 92e62c: push eax
        R.push((R.ecx >>> 0)); // 92e62d: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92e62e: call 0x90d130
        R.push((R.eax >>> 0)); // 92e633: push eax
        R.push(0x9870e8); // 92e634: push 0x9870e8
        R.push(0xae24d0); // 92e639: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92e63e: call 0x944c9f
        R.push((R.edi >>> 0)); // 92e643: push edi
        R.push(0xae24d0); // 92e644: push 0xae24d0
        R.push(0x9870e0); // 92e649: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92e64e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92e653: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 92e656: mov dword ptr [0xb67a34], edi
        pc = 0x92e67c; continue; // 92e65c: jmp 0x92e67c
      case 0x92e65e:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92e65e: movsx ecx, cx
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92e661: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92e664: mov ecx, dword ptr [esi + 0x14]
        R.m.w8(((R.ecx + R.edx * 2 + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92e667: mov byte ptr [ecx + edx*2 + 4], bl
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 92e66b: movsx ecx, word ptr [esi + 0x36]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92e66f: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92e672: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.ecx + R.edx * 2) | 0) >>> 0, (R.eax >>> 0)); // 92e675: mov dword ptr [ecx + edx*2], eax
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x36) | 0) >>> 0), 1, 16)); // 92e678: inc word ptr [esi + 0x36]
        pc = 0x92e67c; continue;
      case 0x92e67c:
        R.eax = (R.m.u32(((0x9cf480) | 0) >>> 0)) | 0; // 92e67c: mov eax, dword ptr [0x9cf480]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92e681: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92e684: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92e687: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92e689: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92e68e: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92e691: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 92e692: call 0x53b3d0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92e697: mov cx, word ptr [esi + 0x36]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92e69b: add esp, 4
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x38) | 0) >>> 0), 16); // 92e69e: cmp cx, word ptr [esi + 0x38]
        if (R.cL) { pc = 0x92e70f; continue; } // 92e6a2: jl 0x92e70f
        pc = 0x92e6a4; continue;
      case 0x92e6a4:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 92e6a4: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 92e6ab: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 92e6af: push edx
        R.push((R.eax >>> 0)); // 92e6b0: push eax
        R.push((R.edi >>> 0)); // 92e6b1: push edi
        R.push((R.edi >>> 0)); // 92e6b2: push edi
        R.push(0xad5888); // 92e6b3: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92e6b8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92e6bd: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 92e6c0: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 92e6c7: lea edx, [esp + 0x14]
        R.push(0x456); // 92e6cb: push 0x456
        R.push((R.ecx >>> 0)); // 92e6d0: push ecx
        R.push((R.edx >>> 0)); // 92e6d1: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92e6d2: call 0x90d130
        R.push((R.eax >>> 0)); // 92e6d7: push eax
        R.push(0x9870e8); // 92e6d8: push 0x9870e8
        R.push(0xae24d0); // 92e6dd: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92e6e2: call 0x944c9f
        R.push((R.edi >>> 0)); // 92e6e7: push edi
        R.push(0xae24d0); // 92e6e8: push 0xae24d0
        R.push(0x9870e0); // 92e6ed: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92e6f2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92e6f7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 92e6fa: mov dword ptr [0xb67a34], edi
        R.eax = (0x1) | 0; // 92e700: mov eax, 1
        R.edi = (R.pop()) | 0; // 92e705: pop edi
        R.esi = (R.pop()) | 0; // 92e706: pop esi
        R.ebx = (R.pop()) | 0; // 92e707: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 92e708: add esp, 0x208
        return R.ret(0); // 92e70e: ret 
      case 0x92e70f:
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92e70f: mov edx, dword ptr [esi + 0x14]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92e712: movsx ecx, cx
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92e715: lea ecx, [ecx + ecx*2]
        R.m.w8(((R.edx + R.ecx * 2 + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92e718: mov byte ptr [edx + ecx*2 + 4], bl
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 92e71c: mov edx, dword ptr [esi + 0x14]
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 92e71f: movsx ecx, word ptr [esi + 0x36]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 92e723: lea ecx, [ecx + ecx*2]
        R.m.w32(((R.edx + R.ecx * 2) | 0) >>> 0, (R.eax >>> 0)); // 92e726: mov dword ptr [edx + ecx*2], eax
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x36) | 0) >>> 0), 1, 16)); // 92e729: inc word ptr [esi + 0x36]
        pc = 0x92e72d; continue;
      case 0x92e72d:
        R.edi = (R.pop()) | 0; // 92e72d: pop edi
        R.esi = (R.pop()) | 0; // 92e72e: pop esi
        R.eax = (0x1) | 0; // 92e72f: mov eax, 1
        R.ebx = (R.pop()) | 0; // 92e734: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 92e735: add esp, 0x208
        return R.ret(0); // 92e73b: ret 
      default: throw new Error(`f_92da40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
