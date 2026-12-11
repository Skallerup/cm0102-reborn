// 0x4aeaf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 55f990=18tc, 5e5ad0=2, 5e8290=3, 68d1b0=0t, 90d130=0, 944c9f=6, 944cff=5t, 945a60=2, 946540=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4aeaf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4aeaf0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4aeaf0:
        R.push((R.ebp >>> 0)); // 4aeaf0: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 4aeaf1: mov ebp, esp
        R.esp = (R.sub((R.esp >>> 0), 0xa3c, 32)) | 0; // 4aeaf3: sub esp, 0xa3c
        R.push((R.ebx >>> 0)); // 4aeaf9: push ebx
        R.push((R.esi >>> 0)); // 4aeafa: push esi
        R.push((R.edi >>> 0)); // 4aeafb: push edi
        R.m.w32(((R.ebp + -0xa38) | 0) >>> 0, (R.ecx >>> 0)); // 4aeafc: mov dword ptr [ebp - 0xa38], ecx
        R.eax = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4aeb02: mov eax, dword ptr [ebp - 0xa38]
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4aeb08: mov edi, dword ptr [eax]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4aeb0a: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4aeb0d: xor eax, eax
        R.str('repne scasb'); // 4aeb0f: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4aeb11: not ecx
        R.ecx = (R.add((R.ecx >>> 0), 0xffffffff, 32)) | 0; // 4aeb13: add ecx, -1
        R.m.w32(((R.ebp + -0x1c4) | 0) >>> 0, (R.ecx >>> 0)); // 4aeb16: mov dword ptr [ebp - 0x1c4], ecx
        R.m.w8(((R.ebp + -0x19c) | 0) >>> 0, 0x0); // 4aeb1c: mov byte ptr [ebp - 0x19c], 0
        R.ecx = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4aeb23: mov ecx, dword ptr [ebp - 0xa38]
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 4aeb29: cmp dword ptr [ecx], 0
        if (!R.zf) { pc = 0x4aeb35; continue; } // 4aeb2c: jne 0x4aeb35
        pc = 0x4aeb2e; continue;
      case 0x4aeb2e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4aeb2e: xor eax, eax
        pc = 0x4afa29; continue; // 4aeb30: jmp 0x4afa29
      case 0x4aeb35:
        R.m.w8(((R.ebp + -0x3d0) | 0) >>> 0, 0x1); // 4aeb35: mov byte ptr [ebp - 0x3d0], 1
        pc = 0x4aeb3c; continue;
      case 0x4aeb3c:
        R.m.w32(((R.ebp + -0x198) | 0) >>> 0, 0x0); // 4aeb3c: mov dword ptr [ebp - 0x198], 0
        R.edx = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4aeb46: mov edx, dword ptr [ebp - 0xa38]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4aeb4c: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 4aeb4e: push eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4aeb4f: mov cx, word ptr [ebp + 0x18]
        R.push((R.ecx >>> 0)); // 4aeb53: push ecx
        R.call(0x5e5ad0, { n: 2, thisEcx: false, calleeClean: false }); // 4aeb54: call 0x5e5ad0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4aeb59: add esp, 8
        R.edx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 4aeb5c: mov edx, dword ptr [ebp + 0x10]
        R.edx = (R.sub((R.edx >>> 0), R.m.u32(((R.ebp + 0xc) | 0) >>> 0), 32)) | 0; // 4aeb5f: sub edx, dword ptr [ebp + 0xc]
        R.edx = (R.add((R.edx >>> 0), 0x1, 32)) | 0; // 4aeb62: add edx, 1
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4aeb65: cmp eax, edx
        if (!R.cLE) { pc = 0x4aeb84; continue; } // 4aeb67: jg 0x4aeb84
        pc = 0x4aeb69; continue;
      case 0x4aeb69:
        R.push(0xa); // 4aeb69: push 0xa
        R.eax = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4aeb6b: mov eax, dword ptr [ebp - 0xa38]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4aeb71: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 4aeb73: push ecx
        R.call(0x946540, { n: 2, thisEcx: false, calleeClean: false }); // 4aeb74: call 0x946540
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4aeb79: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4aeb7c: test eax, eax
        if (R.zf) { pc = 0x4af0c0; continue; } // 4aeb7e: je 0x4af0c0
        pc = 0x4aeb84; continue;
      case 0x4aeb84:
        R.m.w32(((R.ebp + -0x1b0) | 0) >>> 0, 0x0); // 4aeb84: mov dword ptr [ebp - 0x1b0], 0
        R.edx = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4aeb8e: mov edx, dword ptr [ebp - 0xa38]
        R.edi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4aeb94: mov edi, dword ptr [edx]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4aeb96: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4aeb99: xor eax, eax
        R.str('repne scasb'); // 4aeb9b: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4aeb9d: not ecx
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffe, 32)) | 0; // 4aeb9f: add ecx, -2
        R.m.w32(((R.ebp + -0x1a8) | 0) >>> 0, (R.ecx >>> 0)); // 4aeba2: mov dword ptr [ebp - 0x1a8], ecx
        pc = 0x4aebb9; continue; // 4aeba8: jmp 0x4aebb9
      case 0x4aebaa:
        R.eax = (R.m.u32(((R.ebp + -0x1a8) | 0) >>> 0)) | 0; // 4aebaa: mov eax, dword ptr [ebp - 0x1a8]
        R.eax = (R.sub((R.eax >>> 0), 0x1, 32)) | 0; // 4aebb0: sub eax, 1
        R.m.w32(((R.ebp + -0x1a8) | 0) >>> 0, (R.eax >>> 0)); // 4aebb3: mov dword ptr [ebp - 0x1a8], eax
        pc = 0x4aebb9; continue;
      case 0x4aebb9:
        R.sub(R.m.u32(((R.ebp + -0x1a8) | 0) >>> 0), 0x0, 32); // 4aebb9: cmp dword ptr [ebp - 0x1a8], 0
        if (R.cL) { pc = 0x4aec20; continue; } // 4aebc0: jl 0x4aec20
        pc = 0x4aebc2; continue;
      case 0x4aebc2:
        R.ecx = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4aebc2: mov ecx, dword ptr [ebp - 0xa38]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4aebc8: mov edx, dword ptr [ecx]
        R.eax = (R.m.u32(((R.ebp + -0x1a8) | 0) >>> 0)) | 0; // 4aebca: mov eax, dword ptr [ebp - 0x1a8]
        R.ecx = (((R.m.u8(((R.edx + R.eax) | 0) >>> 0)) << 24 >> 24)) | 0; // 4aebd0: movsx ecx, byte ptr [edx + eax]
        R.sub((R.ecx >>> 0), 0x3f, 32); // 4aebd4: cmp ecx, 0x3f
        if (!R.zf) { pc = 0x4aec1e; continue; } // 4aebd7: jne 0x4aec1e
        pc = 0x4aebd9; continue;
      case 0x4aebd9:
        R.sub(R.m.u32(((R.ebp + -0x1a8) | 0) >>> 0), 0x0, 32); // 4aebd9: cmp dword ptr [ebp - 0x1a8], 0
        if (R.cLE) { pc = 0x4aec1e; continue; } // 4aebe0: jle 0x4aec1e
        pc = 0x4aebe2; continue;
      case 0x4aebe2:
        R.edx = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4aebe2: mov edx, dword ptr [ebp - 0xa38]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4aebe8: mov eax, dword ptr [edx]
        R.ecx = (R.m.u32(((R.ebp + -0x1a8) | 0) >>> 0)) | 0; // 4aebea: mov ecx, dword ptr [ebp - 0x1a8]
        R.edx = (((R.m.u8(((R.eax + R.ecx + -0x1) | 0) >>> 0)) << 24 >> 24)) | 0; // 4aebf0: movsx edx, byte ptr [eax + ecx - 1]
        R.sub((R.edx >>> 0), 0x20, 32); // 4aebf5: cmp edx, 0x20
        if (!R.zf) { pc = 0x4aec1e; continue; } // 4aebf8: jne 0x4aec1e
        pc = 0x4aebfa; continue;
      case 0x4aebfa:
        R.eax = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4aebfa: mov eax, dword ptr [ebp - 0xa38]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4aec00: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.ebp + -0x1a8) | 0) >>> 0)) | 0; // 4aec02: mov edx, dword ptr [ebp - 0x1a8]
        R.m.w8(((R.ecx + R.edx + -0x1) | 0) >>> 0, 0x7c); // 4aec08: mov byte ptr [ecx + edx - 1], 0x7c
        R.eax = (R.m.u32(((R.ebp + -0x1a8) | 0) >>> 0)) | 0; // 4aec0d: mov eax, dword ptr [ebp - 0x1a8]
        R.eax = (R.sub((R.eax >>> 0), 0x1, 32)) | 0; // 4aec13: sub eax, 1
        R.m.w32(((R.ebp + -0x1a8) | 0) >>> 0, (R.eax >>> 0)); // 4aec16: mov dword ptr [ebp - 0x1a8], eax
        pc = 0x4aebd9; continue; // 4aec1c: jmp 0x4aebd9
      case 0x4aec1e:
        pc = 0x4aebaa; continue; // 4aec1e: jmp 0x4aebaa
      case 0x4aec20:
        R.ecx = (R.m.u32(((R.ebp + -0x1b0) | 0) >>> 0)) | 0; // 4aec20: mov ecx, dword ptr [ebp - 0x1b0]
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt(501); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 4aec26: imul ecx, ecx, 0x1f5
        R.m.w8(((R.ecx + 0xadae1c) | 0) >>> 0, 0x0); // 4aec2c: mov byte ptr [ecx + 0xadae1c], 0
        R.m.w32(((R.ebp + -0x1a8) | 0) >>> 0, 0x0); // 4aec33: mov dword ptr [ebp - 0x1a8], 0
        pc = 0x4aec3d; continue;
      case 0x4aec3d:
        R.edx = (R.m.u32(((R.ebp + -0x1a8) | 0) >>> 0)) | 0; // 4aec3d: mov edx, dword ptr [ebp - 0x1a8]
        R.sub((R.edx >>> 0), R.m.u32(((R.ebp + -0x1c4) | 0) >>> 0), 32); // 4aec43: cmp edx, dword ptr [ebp - 0x1c4]
        if (!R.cL) { pc = 0x4af04c; continue; } // 4aec49: jge 0x4af04c
        pc = 0x4aec4f; continue;
      case 0x4aec4f:
        R.eax = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4aec4f: mov eax, dword ptr [ebp - 0xa38]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4aec55: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.ebp + -0x1a8) | 0) >>> 0)) | 0; // 4aec57: mov edx, dword ptr [ebp - 0x1a8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4aec5d: mov al, byte ptr [ecx + edx]
        R.m.w8(((R.ebp + -0x3c8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4aec60: mov byte ptr [ebp - 0x3c8], al
        R.ecx = (R.m.u32(((R.ebp + -0x1a8) | 0) >>> 0)) | 0; // 4aec66: mov ecx, dword ptr [ebp - 0x1a8]
        R.ecx = (R.add((R.ecx >>> 0), 0x1, 32)) | 0; // 4aec6c: add ecx, 1
        R.m.w32(((R.ebp + -0x1a8) | 0) >>> 0, (R.ecx >>> 0)); // 4aec6f: mov dword ptr [ebp - 0x1a8], ecx
        R.edx = (((R.m.u8(((R.ebp + -0x3c8) | 0) >>> 0)) << 24 >> 24)) | 0; // 4aec75: movsx edx, byte ptr [ebp - 0x3c8]
        R.sub((R.edx >>> 0), 0xa, 32); // 4aec7c: cmp edx, 0xa
        if (!R.zf) { pc = 0x4aecaa; continue; } // 4aec7f: jne 0x4aecaa
        pc = 0x4aec81; continue;
      case 0x4aec81:
        R.push(0x20); // 4aec81: push 0x20
        R.push(0x99ec1c); // 4aec83: push 0x99ec1c
        R.eax = (((R.ebp + -0x5d0) | 0)) | 0; // 4aec88: lea eax, [ebp - 0x5d0]
        R.push((R.eax >>> 0)); // 4aec8e: push eax
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 4aec8f: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4aec94: add esp, 0xc
        R.m.w8(((R.ebp + -0x19c) | 0) >>> 0, 0x1); // 4aec97: mov byte ptr [ebp - 0x19c], 1
        R.m.w8(((R.ebp + -0x5c8) | 0) >>> 0, 0x0); // 4aec9e: mov byte ptr [ebp - 0x5c8], 0
        pc = 0x4aed97; continue; // 4aeca5: jmp 0x4aed97
      case 0x4aecaa:
        R.ecx = (((R.m.u8(((R.ebp + -0x3c8) | 0) >>> 0)) << 24 >> 24)) | 0; // 4aecaa: movsx ecx, byte ptr [ebp - 0x3c8]
        R.sub((R.ecx >>> 0), 0x23, 32); // 4aecb1: cmp ecx, 0x23
        if (!R.zf) { pc = 0x4aed7b; continue; } // 4aecb4: jne 0x4aed7b
        pc = 0x4aecba; continue;
      case 0x4aecba:
        R.edx = (R.m.u32(((R.ebp + -0x1c4) | 0) >>> 0)) | 0; // 4aecba: mov edx, dword ptr [ebp - 0x1c4]
        R.edx = (R.sub((R.edx >>> 0), 0x4, 32)) | 0; // 4aecc0: sub edx, 4
        R.sub(R.m.u32(((R.ebp + -0x1a8) | 0) >>> 0), (R.edx >>> 0), 32); // 4aecc3: cmp dword ptr [ebp - 0x1a8], edx
        if (!R.cL) { pc = 0x4aed7b; continue; } // 4aecc9: jge 0x4aed7b
        pc = 0x4aeccf; continue;
      case 0x4aeccf:
        R.eax = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4aeccf: mov eax, dword ptr [ebp - 0xa38]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4aecd5: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.ebp + -0x1a8) | 0) >>> 0)) | 0; // 4aecd7: mov edx, dword ptr [ebp - 0x1a8]
        R.eax = (((R.m.u8(((R.ecx + R.edx + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 4aecdd: movsx eax, byte ptr [ecx + edx + 4]
        R.sub((R.eax >>> 0), 0x23, 32); // 4aece2: cmp eax, 0x23
        if (!R.zf) { pc = 0x4aed7b; continue; } // 4aece5: jne 0x4aed7b
        pc = 0x4aeceb; continue;
      case 0x4aeceb:
        R.ecx = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4aeceb: mov ecx, dword ptr [ebp - 0xa38]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4aecf1: mov edx, dword ptr [ecx]
        R.eax = (R.m.u32(((R.ebp + -0x1a8) | 0) >>> 0)) | 0; // 4aecf3: mov eax, dword ptr [ebp - 0x1a8]
        R.ecx = (((R.m.u8(((R.edx + R.eax + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 4aecf9: movsx ecx, byte ptr [edx + eax + 4]
        R.push((R.ecx >>> 0)); // 4aecfe: push ecx
        R.edx = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4aecff: mov edx, dword ptr [ebp - 0xa38]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4aed05: mov eax, dword ptr [edx]
        R.ecx = (R.m.u32(((R.ebp + -0x1a8) | 0) >>> 0)) | 0; // 4aed07: mov ecx, dword ptr [ebp - 0x1a8]
        R.edx = (((R.m.u8(((R.eax + R.ecx + 0x3) | 0) >>> 0)) << 24 >> 24)) | 0; // 4aed0d: movsx edx, byte ptr [eax + ecx + 3]
        R.push((R.edx >>> 0)); // 4aed12: push edx
        R.eax = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4aed13: mov eax, dword ptr [ebp - 0xa38]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4aed19: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.ebp + -0x1a8) | 0) >>> 0)) | 0; // 4aed1b: mov edx, dword ptr [ebp - 0x1a8]
        R.eax = (((R.m.u8(((R.ecx + R.edx + 0x2) | 0) >>> 0)) << 24 >> 24)) | 0; // 4aed21: movsx eax, byte ptr [ecx + edx + 2]
        R.push((R.eax >>> 0)); // 4aed26: push eax
        R.ecx = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4aed27: mov ecx, dword ptr [ebp - 0xa38]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4aed2d: mov edx, dword ptr [ecx]
        R.eax = (R.m.u32(((R.ebp + -0x1a8) | 0) >>> 0)) | 0; // 4aed2f: mov eax, dword ptr [ebp - 0x1a8]
        R.ecx = (((R.m.u8(((R.edx + R.eax + 0x1) | 0) >>> 0)) << 24 >> 24)) | 0; // 4aed35: movsx ecx, byte ptr [edx + eax + 1]
        R.push((R.ecx >>> 0)); // 4aed3a: push ecx
        R.edx = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4aed3b: mov edx, dword ptr [ebp - 0xa38]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4aed41: mov eax, dword ptr [edx]
        R.ecx = (R.m.u32(((R.ebp + -0x1a8) | 0) >>> 0)) | 0; // 4aed43: mov ecx, dword ptr [ebp - 0x1a8]
        R.edx = (((R.m.u8(((R.eax + R.ecx) | 0) >>> 0)) << 24 >> 24)) | 0; // 4aed49: movsx edx, byte ptr [eax + ecx]
        R.push((R.edx >>> 0)); // 4aed4d: push edx
        R.eax = (((R.m.u8(((R.ebp + -0x3c8) | 0) >>> 0)) << 24 >> 24)) | 0; // 4aed4e: movsx eax, byte ptr [ebp - 0x3c8]
        R.push((R.eax >>> 0)); // 4aed55: push eax
        R.push(0x99ec0c); // 4aed56: push 0x99ec0c
        R.ecx = (((R.ebp + -0x5d0) | 0)) | 0; // 4aed5b: lea ecx, [ebp - 0x5d0]
        R.push((R.ecx >>> 0)); // 4aed61: push ecx
        R.call(0x944c9f, { n: 8, thisEcx: false, calleeClean: false }); // 4aed62: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 4aed67: add esp, 0x20
        R.edx = (R.m.u32(((R.ebp + -0x1a8) | 0) >>> 0)) | 0; // 4aed6a: mov edx, dword ptr [ebp - 0x1a8]
        R.edx = (R.add((R.edx >>> 0), 0x5, 32)) | 0; // 4aed70: add edx, 5
        R.m.w32(((R.ebp + -0x1a8) | 0) >>> 0, (R.edx >>> 0)); // 4aed73: mov dword ptr [ebp - 0x1a8], edx
        pc = 0x4aed97; continue; // 4aed79: jmp 0x4aed97
      case 0x4aed7b:
        R.eax = (((R.m.u8(((R.ebp + -0x3c8) | 0) >>> 0)) << 24 >> 24)) | 0; // 4aed7b: movsx eax, byte ptr [ebp - 0x3c8]
        R.push((R.eax >>> 0)); // 4aed82: push eax
        R.push(0x99ec1c); // 4aed83: push 0x99ec1c
        R.ecx = (((R.ebp + -0x5d0) | 0)) | 0; // 4aed88: lea ecx, [ebp - 0x5d0]
        R.push((R.ecx >>> 0)); // 4aed8e: push ecx
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 4aed8f: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4aed94: add esp, 0xc
        pc = 0x4aed97; continue;
      case 0x4aed97:
        R.edi = (((R.ebp + -0x5d0) | 0)) | 0; // 4aed97: lea edi, [ebp - 0x5d0]
        R.edx = (R.m.u32(((R.ebp + -0x1b0) | 0) >>> 0)) | 0; // 4aed9d: mov edx, dword ptr [ebp - 0x1b0]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt(501); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 4aeda3: imul edx, edx, 0x1f5
        R.edx = (R.add((R.edx >>> 0), 0xadae1c, 32)) | 0; // 4aeda9: add edx, 0xadae1c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4aedaf: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4aedb2: xor eax, eax
        R.str('repne scasb'); // 4aedb4: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4aedb6: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4aedb8: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 4aedba: mov esi, edi
        R.ebx = ((R.ecx >>> 0)) | 0; // 4aedbc: mov ebx, ecx
        R.edi = ((R.edx >>> 0)) | 0; // 4aedbe: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4aedc0: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4aedc3: xor eax, eax
        R.str('repne scasb'); // 4aedc5: repne scasb al, byte ptr es:[edi]
        R.edi = (R.add((R.edi >>> 0), 0xffffffff, 32)) | 0; // 4aedc7: add edi, -1
        R.ecx = ((R.ebx >>> 0)) | 0; // 4aedca: mov ecx, ebx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 4aedcc: shr ecx, 2
        R.str('rep movsd'); // 4aedcf: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.ebx >>> 0)) | 0; // 4aedd1: mov ecx, ebx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 4aedd3: and ecx, 3
        R.str('rep movsb'); // 4aedd6: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = (R.m.u32(((R.ebp + -0x1b0) | 0) >>> 0)) | 0; // 4aedd8: mov eax, dword ptr [ebp - 0x1b0]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt(501); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 4aedde: imul eax, eax, 0x1f5
        R.eax = (R.add((R.eax >>> 0), 0xadae1c, 32)) | 0; // 4aede4: add eax, 0xadae1c
        R.push((R.eax >>> 0)); // 4aede9: push eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4aedea: mov cx, word ptr [ebp + 0x18]
        R.push((R.ecx >>> 0)); // 4aedee: push ecx
        R.call(0x5e5ad0, { n: 2, thisEcx: false, calleeClean: false }); // 4aedef: call 0x5e5ad0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4aedf4: add esp, 8
        R.edx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 4aedf7: mov edx, dword ptr [ebp + 0x10]
        R.edx = (R.sub((R.edx >>> 0), R.m.u32(((R.ebp + 0xc) | 0) >>> 0), 32)) | 0; // 4aedfa: sub edx, dword ptr [ebp + 0xc]
        R.edx = (R.add((R.edx >>> 0), 0x1, 32)) | 0; // 4aedfd: add edx, 1
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4aee00: cmp eax, edx
        if (R.cLE) { pc = 0x4aefea; continue; } // 4aee02: jle 0x4aefea
        pc = 0x4aee08; continue;
      case 0x4aee08:
        R.m.w32(((R.ebp + -0x5d8) | 0) >>> 0, 0x1); // 4aee08: mov dword ptr [ebp - 0x5d8], 1
        R.m.w32(((R.ebp + -0x5e0) | 0) >>> 0, 0x1); // 4aee12: mov dword ptr [ebp - 0x5e0], 1
        R.edi = (R.m.u32(((R.ebp + -0x1b0) | 0) >>> 0)) | 0; // 4aee1c: mov edi, dword ptr [ebp - 0x1b0]
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt(501); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 4aee22: imul edi, edi, 0x1f5
        R.edi = (R.add((R.edi >>> 0), 0xadae1c, 32)) | 0; // 4aee28: add edi, 0xadae1c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4aee2e: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4aee31: xor eax, eax
        R.str('repne scasb'); // 4aee33: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4aee35: not ecx
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffe, 32)) | 0; // 4aee37: add ecx, -2
        R.m.w32(((R.ebp + -0x5dc) | 0) >>> 0, (R.ecx >>> 0)); // 4aee3a: mov dword ptr [ebp - 0x5dc], ecx
        pc = 0x4aee40; continue;
      case 0x4aee40:
        R.sub(R.m.u32(((R.ebp + -0x5dc) | 0) >>> 0), 0x0, 32); // 4aee40: cmp dword ptr [ebp - 0x5dc], 0
        if (R.cLE) { pc = 0x4aefe3; continue; } // 4aee47: jle 0x4aefe3
        pc = 0x4aee4d; continue;
      case 0x4aee4d:
        R.sub(R.m.u32(((R.ebp + -0x5d8) | 0) >>> 0), 0x0, 32); // 4aee4d: cmp dword ptr [ebp - 0x5d8], 0
        if (R.zf) { pc = 0x4aefe3; continue; } // 4aee54: je 0x4aefe3
        pc = 0x4aee5a; continue;
      case 0x4aee5a:
        R.eax = (R.m.u32(((R.ebp + -0x1b0) | 0) >>> 0)) | 0; // 4aee5a: mov eax, dword ptr [ebp - 0x1b0]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt(501); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 4aee60: imul eax, eax, 0x1f5
        R.ecx = (R.m.u32(((R.ebp + -0x5dc) | 0) >>> 0)) | 0; // 4aee66: mov ecx, dword ptr [ebp - 0x5dc]
        R.edx = (((R.m.u8(((R.eax + R.ecx + 0xadae1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 4aee6c: movsx edx, byte ptr [eax + ecx + 0xadae1c]
        R.sub((R.edx >>> 0), 0x23, 32); // 4aee74: cmp edx, 0x23
        if (!R.zf) { pc = 0x4aef3d; continue; } // 4aee77: jne 0x4aef3d
        pc = 0x4aee7d; continue;
      case 0x4aee7d:
        R.sub(R.m.u32(((R.ebp + -0x5dc) | 0) >>> 0), 0x5, 32); // 4aee7d: cmp dword ptr [ebp - 0x5dc], 5
        if (R.cLE) { pc = 0x4aef3d; continue; } // 4aee84: jle 0x4aef3d
        pc = 0x4aee8a; continue;
      case 0x4aee8a:
        R.eax = (R.m.u32(((R.ebp + -0x1b0) | 0) >>> 0)) | 0; // 4aee8a: mov eax, dword ptr [ebp - 0x1b0]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt(501); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 4aee90: imul eax, eax, 0x1f5
        R.ecx = (R.m.u32(((R.ebp + -0x5dc) | 0) >>> 0)) | 0; // 4aee96: mov ecx, dword ptr [ebp - 0x5dc]
        R.edx = (((R.m.u8(((R.eax + R.ecx + 0xadae17) | 0) >>> 0)) << 24 >> 24)) | 0; // 4aee9c: movsx edx, byte ptr [eax + ecx + 0xadae17]
        R.sub((R.edx >>> 0), 0x23, 32); // 4aeea4: cmp edx, 0x23
        if (!R.zf) { pc = 0x4aef3d; continue; } // 4aeea7: jne 0x4aef3d
        pc = 0x4aeead; continue;
      case 0x4aeead:
        R.sub(R.m.u32(((R.ebp + -0x5e0) | 0) >>> 0), 0x0, 32); // 4aeead: cmp dword ptr [ebp - 0x5e0], 0
        if (R.zf) { pc = 0x4aeec7; continue; } // 4aeeb4: je 0x4aeec7
        pc = 0x4aeeb6; continue;
      case 0x4aeeb6:
        R.eax = (R.m.u32(((R.ebp + -0x5dc) | 0) >>> 0)) | 0; // 4aeeb6: mov eax, dword ptr [ebp - 0x5dc]
        R.eax = (R.sub((R.eax >>> 0), 0x5, 32)) | 0; // 4aeebc: sub eax, 5
        R.m.w32(((R.ebp + -0x5dc) | 0) >>> 0, (R.eax >>> 0)); // 4aeebf: mov dword ptr [ebp - 0x5dc], eax
        pc = 0x4aeed6; continue; // 4aeec5: jmp 0x4aeed6
      case 0x4aeec7:
        R.ecx = (R.m.u32(((R.ebp + -0x5dc) | 0) >>> 0)) | 0; // 4aeec7: mov ecx, dword ptr [ebp - 0x5dc]
        R.ecx = (R.add((R.ecx >>> 0), 0x1, 32)) | 0; // 4aeecd: add ecx, 1
        R.m.w32(((R.ebp + -0x5dc) | 0) >>> 0, (R.ecx >>> 0)); // 4aeed0: mov dword ptr [ebp - 0x5dc], ecx
        pc = 0x4aeed6; continue;
      case 0x4aeed6:
        R.edx = (R.m.u32(((R.ebp + -0x1b0) | 0) >>> 0)) | 0; // 4aeed6: mov edx, dword ptr [ebp - 0x1b0]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt(501); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 4aeedc: imul edx, edx, 0x1f5
        R.eax = (R.m.u32(((R.ebp + -0x5dc) | 0) >>> 0)) | 0; // 4aeee2: mov eax, dword ptr [ebp - 0x5dc]
        R.ecx = (((R.edx + R.eax + 0xadae1c) | 0)) | 0; // 4aeee8: lea ecx, [edx + eax + 0xadae1c]
        R.edi = ((R.ecx >>> 0)) | 0; // 4aeeef: mov edi, ecx
        R.edx = (((R.ebp + -0x5c8) | 0)) | 0; // 4aeef1: lea edx, [ebp - 0x5c8]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4aeef7: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4aeefa: xor eax, eax
        R.str('repne scasb'); // 4aeefc: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4aeefe: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4aef00: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 4aef02: mov esi, edi
        R.eax = ((R.ecx >>> 0)) | 0; // 4aef04: mov eax, ecx
        R.edi = ((R.edx >>> 0)) | 0; // 4aef06: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 4aef08: shr ecx, 2
        R.str('rep movsd'); // 4aef0b: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 4aef0d: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 4aef0f: and ecx, 3
        R.str('rep movsb'); // 4aef12: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.ebp + -0x1b0) | 0) >>> 0)) | 0; // 4aef14: mov ecx, dword ptr [ebp - 0x1b0]
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt(501); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 4aef1a: imul ecx, ecx, 0x1f5
        R.edx = (R.m.u32(((R.ebp + -0x5dc) | 0) >>> 0)) | 0; // 4aef20: mov edx, dword ptr [ebp - 0x5dc]
        R.m.w8(((R.ecx + R.edx + 0xadae1c) | 0) >>> 0, 0x0); // 4aef26: mov byte ptr [ecx + edx + 0xadae1c], 0
        R.m.w32(((R.ebp + -0x5d8) | 0) >>> 0, 0x0); // 4aef2e: mov dword ptr [ebp - 0x5d8], 0
        pc = 0x4aefc5; continue; // 4aef38: jmp 0x4aefc5
      case 0x4aef3d:
        R.eax = (R.m.u32(((R.ebp + -0x1b0) | 0) >>> 0)) | 0; // 4aef3d: mov eax, dword ptr [ebp - 0x1b0]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt(501); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 4aef43: imul eax, eax, 0x1f5
        R.ecx = (R.m.u32(((R.ebp + -0x5dc) | 0) >>> 0)) | 0; // 4aef49: mov ecx, dword ptr [ebp - 0x5dc]
        R.edx = (((R.m.u8(((R.eax + R.ecx + 0xadae1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 4aef4f: movsx edx, byte ptr [eax + ecx + 0xadae1c]
        R.sub((R.edx >>> 0), 0x20, 32); // 4aef57: cmp edx, 0x20
        if (!R.zf) { pc = 0x4aefc5; continue; } // 4aef5a: jne 0x4aefc5
        pc = 0x4aef5c; continue;
      case 0x4aef5c:
        R.eax = (R.m.u32(((R.ebp + -0x1b0) | 0) >>> 0)) | 0; // 4aef5c: mov eax, dword ptr [ebp - 0x1b0]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt(501); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 4aef62: imul eax, eax, 0x1f5
        R.eax = (R.add((R.eax >>> 0), 0xadae1c, 32)) | 0; // 4aef68: add eax, 0xadae1c
        R.m.w32(((R.ebp + -0x5e4) | 0) >>> 0, (R.eax >>> 0)); // 4aef6d: mov dword ptr [ebp - 0x5e4], eax
        R.ecx = (R.m.u32(((R.ebp + -0x5dc) | 0) >>> 0)) | 0; // 4aef73: mov ecx, dword ptr [ebp - 0x5dc]
        R.edx = (R.m.u32(((R.ebp + -0x5e4) | 0) >>> 0)) | 0; // 4aef79: mov edx, dword ptr [ebp - 0x5e4]
        R.eax = (((R.edx + R.ecx + 0x1) | 0)) | 0; // 4aef7f: lea eax, [edx + ecx + 1]
        R.m.w32(((R.ebp + -0x5e4) | 0) >>> 0, (R.eax >>> 0)); // 4aef83: mov dword ptr [ebp - 0x5e4], eax
        R.edi = (R.m.u32(((R.ebp + -0x5e4) | 0) >>> 0)) | 0; // 4aef89: mov edi, dword ptr [ebp - 0x5e4]
        R.edx = (((R.ebp + -0x5c8) | 0)) | 0; // 4aef8f: lea edx, [ebp - 0x5c8]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4aef95: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4aef98: xor eax, eax
        R.str('repne scasb'); // 4aef9a: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4aef9c: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4aef9e: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 4aefa0: mov esi, edi
        R.eax = ((R.ecx >>> 0)) | 0; // 4aefa2: mov eax, ecx
        R.edi = ((R.edx >>> 0)) | 0; // 4aefa4: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 4aefa6: shr ecx, 2
        R.str('rep movsd'); // 4aefa9: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 4aefab: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 4aefad: and ecx, 3
        R.str('rep movsb'); // 4aefb0: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.ebp + -0x5e4) | 0) >>> 0)) | 0; // 4aefb2: mov ecx, dword ptr [ebp - 0x5e4]
        R.m.w8(((R.ecx) | 0) >>> 0, 0x0); // 4aefb8: mov byte ptr [ecx], 0
        R.m.w32(((R.ebp + -0x5d8) | 0) >>> 0, 0x0); // 4aefbb: mov dword ptr [ebp - 0x5d8], 0
        pc = 0x4aefc5; continue;
      case 0x4aefc5:
        R.m.w32(((R.ebp + -0x5e0) | 0) >>> 0, 0x0); // 4aefc5: mov dword ptr [ebp - 0x5e0], 0
        R.edx = (R.m.u32(((R.ebp + -0x5dc) | 0) >>> 0)) | 0; // 4aefcf: mov edx, dword ptr [ebp - 0x5dc]
        R.edx = (R.sub((R.edx >>> 0), 0x1, 32)) | 0; // 4aefd5: sub edx, 1
        R.m.w32(((R.ebp + -0x5dc) | 0) >>> 0, (R.edx >>> 0)); // 4aefd8: mov dword ptr [ebp - 0x5dc], edx
        pc = 0x4aee40; continue; // 4aefde: jmp 0x4aee40
      case 0x4aefe3:
        R.m.w8(((R.ebp + -0x19c) | 0) >>> 0, 0x1); // 4aefe3: mov byte ptr [ebp - 0x19c], 1
        pc = 0x4aefea; continue;
      case 0x4aefea:
        R.eax = (((R.m.u8(((R.ebp + -0x19c) | 0) >>> 0)) << 24 >> 24)) | 0; // 4aefea: movsx eax, byte ptr [ebp - 0x19c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4aeff1: test eax, eax
        if (R.zf) { pc = 0x4af047; continue; } // 4aeff3: je 0x4af047
        pc = 0x4aeff5; continue;
      case 0x4aeff5:
        R.ecx = (R.m.u32(((R.ebp + -0x1b0) | 0) >>> 0)) | 0; // 4aeff5: mov ecx, dword ptr [ebp - 0x1b0]
        R.ecx = (R.add((R.ecx >>> 0), 0x1, 32)) | 0; // 4aeffb: add ecx, 1
        R.m.w32(((R.ebp + -0x1b0) | 0) >>> 0, (R.ecx >>> 0)); // 4aeffe: mov dword ptr [ebp - 0x1b0], ecx
        R.edi = (((R.ebp + -0x5c8) | 0)) | 0; // 4af004: lea edi, [ebp - 0x5c8]
        R.edx = (R.m.u32(((R.ebp + -0x1b0) | 0) >>> 0)) | 0; // 4af00a: mov edx, dword ptr [ebp - 0x1b0]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt(501); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 4af010: imul edx, edx, 0x1f5
        R.edx = (R.add((R.edx >>> 0), 0xadae1c, 32)) | 0; // 4af016: add edx, 0xadae1c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4af01c: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4af01f: xor eax, eax
        R.str('repne scasb'); // 4af021: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4af023: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4af025: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 4af027: mov esi, edi
        R.eax = ((R.ecx >>> 0)) | 0; // 4af029: mov eax, ecx
        R.edi = ((R.edx >>> 0)) | 0; // 4af02b: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 4af02d: shr ecx, 2
        R.str('rep movsd'); // 4af030: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 4af032: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 4af034: and ecx, 3
        R.str('rep movsb'); // 4af037: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.m.w8(((R.ebp + -0x19c) | 0) >>> 0, 0x0); // 4af039: mov byte ptr [ebp - 0x19c], 0
        R.m.w8(((R.ebp + -0x5c8) | 0) >>> 0, 0x0); // 4af040: mov byte ptr [ebp - 0x5c8], 0
        pc = 0x4af047; continue;
      case 0x4af047:
        pc = 0x4aec3d; continue; // 4af047: jmp 0x4aec3d
      case 0x4af04c:
        R.edi = (R.m.u32(((R.ebp + -0x1b0) | 0) >>> 0)) | 0; // 4af04c: mov edi, dword ptr [ebp - 0x1b0]
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt(501); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 4af052: imul edi, edi, 0x1f5
        R.edi = (R.add((R.edi >>> 0), 0xadae1c, 32)) | 0; // 4af058: add edi, 0xadae1c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4af05e: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4af061: xor eax, eax
        R.str('repne scasb'); // 4af063: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4af065: not ecx
        R.ecx = (R.add((R.ecx >>> 0), 0xffffffff, 32)) | 0; // 4af067: add ecx, -1
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4af06a: xor edx, edx
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 4af06c: cmp edx, ecx
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 4af06e: sbb eax, eax
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 4af070: neg eax
        R.ecx = (R.m.u32(((R.ebp + -0x1b0) | 0) >>> 0)) | 0; // 4af072: mov ecx, dword ptr [ebp - 0x1b0]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4af078: add ecx, eax
        R.m.w32(((R.ebp + -0x198) | 0) >>> 0, (R.ecx >>> 0)); // 4af07a: mov dword ptr [ebp - 0x198], ecx
        R.edx = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 4af080: mov edx, dword ptr [ebp + 0x24]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 4af083: and edx, 0xff
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4af089: test edx, edx
        if (R.cLE) { pc = 0x4af0be; continue; } // 4af08b: jle 0x4af0be
        pc = 0x4af08d; continue;
      case 0x4af08d:
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 4af08d: mov eax, dword ptr [ebp + 0x24]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 4af090: and eax, 0xff
        R.sub(R.m.u32(((R.ebp + -0x198) | 0) >>> 0), (R.eax >>> 0), 32); // 4af095: cmp dword ptr [ebp - 0x198], eax
        if (R.cLE) { pc = 0x4af0be; continue; } // 4af09b: jle 0x4af0be
        pc = 0x4af09d; continue;
      case 0x4af09d:
        R.ecx = (((R.m.u8(((R.ebp + -0x3d0) | 0) >>> 0)) << 24 >> 24)) | 0; // 4af09d: movsx ecx, byte ptr [ebp - 0x3d0]
        R.sub((R.ecx >>> 0), 0x1, 32); // 4af0a4: cmp ecx, 1
        if (!R.zf) { pc = 0x4af0be; continue; } // 4af0a7: jne 0x4af0be
        pc = 0x4af0a9; continue;
      case 0x4af0a9:
        R.edx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 4af0a9: mov edx, dword ptr [ebp + 0x10]
        R.edx = (R.sub((R.edx >>> 0), 0x16, 32)) | 0; // 4af0ac: sub edx, 0x16
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 4af0af: mov dword ptr [ebp + 0x10], edx
        R.m.w8(((R.ebp + -0x3d0) | 0) >>> 0, 0x2); // 4af0b2: mov byte ptr [ebp - 0x3d0], 2
        pc = 0x4aeb3c; continue; // 4af0b9: jmp 0x4aeb3c
      case 0x4af0be:
        pc = 0x4af10c; continue; // 4af0be: jmp 0x4af10c
      case 0x4af0c0:
        R.eax = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4af0c0: mov eax, dword ptr [ebp - 0xa38]
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4af0c6: mov edi, dword ptr [eax]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4af0c8: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4af0cb: xor eax, eax
        R.str('repne scasb'); // 4af0cd: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4af0cf: not ecx
        R.ecx = (R.add((R.ecx >>> 0), 0xffffffff, 32)) | 0; // 4af0d1: add ecx, -1
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4af0d4: test ecx, ecx
        if (R.zf) { pc = 0x4af10c; continue; } // 4af0d6: je 0x4af10c
        pc = 0x4af0d8; continue;
      case 0x4af0d8:
        R.ecx = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4af0d8: mov ecx, dword ptr [ebp - 0xa38]
        R.edi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4af0de: mov edi, dword ptr [ecx]
        R.edx = (0xadae1c) | 0; // 4af0e0: mov edx, 0xadae1c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4af0e5: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4af0e8: xor eax, eax
        R.str('repne scasb'); // 4af0ea: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4af0ec: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4af0ee: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 4af0f0: mov esi, edi
        R.eax = ((R.ecx >>> 0)) | 0; // 4af0f2: mov eax, ecx
        R.edi = ((R.edx >>> 0)) | 0; // 4af0f4: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 4af0f6: shr ecx, 2
        R.str('rep movsd'); // 4af0f9: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 4af0fb: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 4af0fd: and ecx, 3
        R.str('rep movsb'); // 4af100: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.m.w32(((R.ebp + -0x198) | 0) >>> 0, 0x1); // 4af102: mov dword ptr [ebp - 0x198], 1
        pc = 0x4af10c; continue;
      case 0x4af10c:
        R.sub(R.m.u32(((R.ebp + -0x198) | 0) >>> 0), 0x0, 32); // 4af10c: cmp dword ptr [ebp - 0x198], 0
        if (!R.zf) { pc = 0x4af11f; continue; } // 4af113: jne 0x4af11f
        pc = 0x4af115; continue;
      case 0x4af115:
        R.eax = (0x1) | 0; // 4af115: mov eax, 1
        pc = 0x4afa29; continue; // 4af11a: jmp 0x4afa29
      case 0x4af11f:
        R.m.w32(((R.ebp + -0x3c4) | 0) >>> 0, 0x0); // 4af11f: mov dword ptr [ebp - 0x3c4], 0
        pc = 0x4af13a; continue; // 4af129: jmp 0x4af13a
      case 0x4af12b:
        R.ecx = (R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0)) | 0; // 4af12b: mov ecx, dword ptr [ebp - 0x3c4]
        R.ecx = (R.add((R.ecx >>> 0), 0x1, 32)) | 0; // 4af131: add ecx, 1
        R.m.w32(((R.ebp + -0x3c4) | 0) >>> 0, (R.ecx >>> 0)); // 4af134: mov dword ptr [ebp - 0x3c4], ecx
        pc = 0x4af13a; continue;
      case 0x4af13a:
        R.edx = (R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0)) | 0; // 4af13a: mov edx, dword ptr [ebp - 0x3c4]
        R.sub((R.edx >>> 0), R.m.u32(((R.ebp + -0x198) | 0) >>> 0), 32); // 4af140: cmp edx, dword ptr [ebp - 0x198]
        if (!R.cL) { pc = 0x4af2a2; continue; } // 4af146: jge 0x4af2a2
        pc = 0x4af14c; continue;
      case 0x4af14c:
        R.eax = (((R.m.u16(((R.ebp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 4af14c: movsx eax, word ptr [ebp + 0x20]
        R.eax = (R.logic((R.eax >>> 0) & 0x1, 32)) | 0; // 4af150: and eax, 1
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4af153: test eax, eax
        if (R.zf) { pc = 0x4af1c9; continue; } // 4af155: je 0x4af1c9
        pc = 0x4af157; continue;
      case 0x4af157:
        R.ecx = (R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0)) | 0; // 4af157: mov ecx, dword ptr [ebp - 0x3c4]
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt(501); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 4af15d: imul ecx, ecx, 0x1f5
        R.ecx = (R.add((R.ecx >>> 0), 0xadae1c, 32)) | 0; // 4af163: add ecx, 0xadae1c
        R.push((R.ecx >>> 0)); // 4af169: push ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4af16a: mov dx, word ptr [ebp + 0x18]
        R.push((R.edx >>> 0)); // 4af16e: push edx
        R.call(0x5e5ad0, { n: 2, thisEcx: false, calleeClean: false }); // 4af16f: call 0x5e5ad0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4af174: add esp, 8
        R.m.w32(((R.ebp + -0x1a0) | 0) >>> 0, (R.eax >>> 0)); // 4af177: mov dword ptr [ebp - 0x1a0], eax
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 4af17d: mov eax, dword ptr [ebp + 0x10]
        R.eax = (R.sub((R.eax >>> 0), R.m.u32(((R.ebp + 0xc) | 0) >>> 0), 32)) | 0; // 4af180: sub eax, dword ptr [ebp + 0xc]
        R.eax = (R.add((R.eax >>> 0), 0x1, 32)) | 0; // 4af183: add eax, 1
        R.eax = (R.sub((R.eax >>> 0), R.m.u32(((R.ebp + -0x1a0) | 0) >>> 0), 32)) | 0; // 4af186: sub eax, dword ptr [ebp - 0x1a0]
        R.edx = R.eax < 0 ? -1 : 0; // 4af18c: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4af18d: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 4af18f: sar eax, 1
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 4af191: mov ecx, dword ptr [ebp + 0xc]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4af194: add ecx, eax
        R.edx = (R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0)) | 0; // 4af196: mov edx, dword ptr [ebp - 0x3c4]
        R.m.w32(((R.ebp + R.edx * 4 + -0x194) | 0) >>> 0, (R.ecx >>> 0)); // 4af19c: mov dword ptr [ebp + edx*4 - 0x194], ecx
        R.eax = (R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0)) | 0; // 4af1a3: mov eax, dword ptr [ebp - 0x3c4]
        R.ecx = (R.m.u32(((R.ebp + R.eax * 4 + -0x194) | 0) >>> 0)) | 0; // 4af1a9: mov ecx, dword ptr [ebp + eax*4 - 0x194]
        R.edx = (R.m.u32(((R.ebp + -0x1a0) | 0) >>> 0)) | 0; // 4af1b0: mov edx, dword ptr [ebp - 0x1a0]
        R.eax = (((R.ecx + R.edx + -0x1) | 0)) | 0; // 4af1b6: lea eax, [ecx + edx - 1]
        R.ecx = (R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0)) | 0; // 4af1ba: mov ecx, dword ptr [ebp - 0x3c4]
        R.m.w32(((R.ebp + R.ecx * 4 + -0xc8) | 0) >>> 0, (R.eax >>> 0)); // 4af1c0: mov dword ptr [ebp + ecx*4 - 0xc8], eax
        pc = 0x4af1e9; continue; // 4af1c7: jmp 0x4af1e9
      case 0x4af1c9:
        R.edx = (R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0)) | 0; // 4af1c9: mov edx, dword ptr [ebp - 0x3c4]
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 4af1cf: mov eax, dword ptr [ebp + 0xc]
        R.m.w32(((R.ebp + R.edx * 4 + -0x194) | 0) >>> 0, (R.eax >>> 0)); // 4af1d2: mov dword ptr [ebp + edx*4 - 0x194], eax
        R.ecx = (R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0)) | 0; // 4af1d9: mov ecx, dword ptr [ebp - 0x3c4]
        R.edx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 4af1df: mov edx, dword ptr [ebp + 0x10]
        R.m.w32(((R.ebp + R.ecx * 4 + -0xc8) | 0) >>> 0, (R.edx >>> 0)); // 4af1e2: mov dword ptr [ebp + ecx*4 - 0xc8], edx
        pc = 0x4af1e9; continue;
      case 0x4af1e9:
        R.sub(R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0), 0x0, 32); // 4af1e9: cmp dword ptr [ebp - 0x3c4], 0
        if (R.zf) { pc = 0x4af201; continue; } // 4af1f0: je 0x4af201
        pc = 0x4af1f2; continue;
      case 0x4af1f2:
        R.eax = (((R.m.u16(((R.ebp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 4af1f2: movsx eax, word ptr [ebp + 0x20]
        R.eax = (R.logic((R.eax >>> 0) & 0x2, 32)) | 0; // 4af1f6: and eax, 2
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4af1f9: test eax, eax
        if (!R.zf) { pc = 0x4af29d; continue; } // 4af1fb: jne 0x4af29d
        pc = 0x4af201; continue;
      case 0x4af201:
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 4af201: mov ecx, dword ptr [ebp + 0x14]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4af204: mov edx, dword ptr [ecx]
        R.edx = (R.add((R.edx >>> 0), R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0), 32)) | 0; // 4af206: add edx, dword ptr [ebp - 0x3c4]
        R.m.w32(((R.ebp + -0x9f0) | 0) >>> 0, (R.edx >>> 0)); // 4af20c: mov dword ptr [ebp - 0x9f0], edx
        R.eax = (R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0)) | 0; // 4af212: mov eax, dword ptr [ebp - 0x3c4]
        R.ecx = (R.m.u32(((R.ebp + R.eax * 4 + -0xc8) | 0) >>> 0)) | 0; // 4af218: mov ecx, dword ptr [ebp + eax*4 - 0xc8]
        R.m.w32(((R.ebp + -0x9ec) | 0) >>> 0, (R.ecx >>> 0)); // 4af21f: mov dword ptr [ebp - 0x9ec], ecx
        R.edx = (R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0)) | 0; // 4af225: mov edx, dword ptr [ebp - 0x3c4]
        R.eax = (R.m.u32(((R.ebp + R.edx * 4 + -0x194) | 0) >>> 0)) | 0; // 4af22b: mov eax, dword ptr [ebp + edx*4 - 0x194]
        R.m.w32(((R.ebp + -0x9e8) | 0) >>> 0, (R.eax >>> 0)); // 4af232: mov dword ptr [ebp - 0x9e8], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4af238: mov cx, word ptr [ebp + 8]
        R.push((R.ecx >>> 0)); // 4af23c: push ecx
        R.push(0x0); // 4af23d: push 0
        R.push(0x0); // 4af23f: push 0
        R.push(0x0); // 4af241: push 0
        R.edx = (R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0)) | 0; // 4af243: mov edx, dword ptr [ebp - 0x3c4]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt(501); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 4af249: imul edx, edx, 0x1f5
        R.edx = (R.add((R.edx >>> 0), 0xadae1c, 32)) | 0; // 4af24f: add edx, 0xadae1c
        R.push((R.edx >>> 0)); // 4af255: push edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4af256: mov ax, word ptr [ebp + 0x1c]
        R.push((R.eax >>> 0)); // 4af25a: push eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4af25b: mov cx, word ptr [ebp + 0x18]
        R.push((R.ecx >>> 0)); // 4af25f: push ecx
        R.push(0x1); // 4af260: push 1
        R.push(0x0); // 4af262: push 0
        R.push(0x0); // 4af264: push 0
        R.push(0x1); // 4af266: push 1
        R.edx = (R.m.u32(((R.ebp + -0x9f0) | 0) >>> 0)) | 0; // 4af268: mov edx, dword ptr [ebp - 0x9f0]
        R.push((R.edx >>> 0)); // 4af26e: push edx
        R.push(0x0); // 4af26f: push 0
        R.push(0x0); // 4af271: push 0
        R.eax = (R.m.u32(((R.ebp + -0x9ec) | 0) >>> 0)) | 0; // 4af273: mov eax, dword ptr [ebp - 0x9ec]
        R.push((R.eax >>> 0)); // 4af279: push eax
        R.push(0x0); // 4af27a: push 0
        R.ecx = (R.m.u32(((R.ebp + -0x9e8) | 0) >>> 0)) | 0; // 4af27c: mov ecx, dword ptr [ebp - 0x9e8]
        R.push((R.ecx >>> 0)); // 4af282: push ecx
        R.push(0x1); // 4af283: push 1
        R.edx = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 4af285: movsx edx, word ptr [0xb77c7a]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt(768); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 4af28c: imul edx, edx, 0x300
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 4af292: mov ecx, dword ptr [edx + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 4af298: call 0x55f990
        pc = 0x4af29d; continue;
      case 0x4af29d:
        pc = 0x4af12b; continue; // 4af29d: jmp 0x4af12b
      case 0x4af2a2:
        R.eax = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4af2a2: mov eax, dword ptr [ebp - 0xa38]
        R.sub(R.m.u32(((R.eax + 0x4) | 0) >>> 0), 0x0, 32); // 4af2a8: cmp dword ptr [eax + 4], 0
        if (R.zf) { pc = 0x4af9ce; continue; } // 4af2ac: je 0x4af9ce
        pc = 0x4af2b2; continue;
      case 0x4af2b2:
        R.ecx = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4af2b2: mov ecx, dword ptr [ebp - 0xa38]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 4af2b8: mov edx, dword ptr [ecx + 4]
        R.m.w32(((R.ebp + -0x9f4) | 0) >>> 0, (R.edx >>> 0)); // 4af2bb: mov dword ptr [ebp - 0x9f4], edx
        R.eax = (R.m.u32(((R.ebp + -0x9f4) | 0) >>> 0)) | 0; // 4af2c1: mov eax, dword ptr [ebp - 0x9f4]
        R.ecx = (R.m.u32(((R.ebp + -0x9f4) | 0) >>> 0)) | 0; // 4af2c7: mov ecx, dword ptr [ebp - 0x9f4]
        R.edx = (R.m.u32(((R.ecx + 0x2) | 0) >>> 0)) | 0; // 4af2cd: mov edx, dword ptr [ecx + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 4af2d0: mov dword ptr [eax + 0xa], edx
        pc = 0x4af2d3; continue;
      case 0x4af2d3:
        R.eax = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4af2d3: mov eax, dword ptr [ebp - 0xa38]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4af2d9: mov ecx, dword ptr [eax + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4af2dc: call 0x68d1b0
        R.m.w32(((R.ebp + -0x1b8) | 0) >>> 0, (R.eax >>> 0)); // 4af2e1: mov dword ptr [ebp - 0x1b8], eax
        R.sub(R.m.u32(((R.ebp + -0x1b8) | 0) >>> 0), 0x0, 32); // 4af2e7: cmp dword ptr [ebp - 0x1b8], 0
        if (R.zf) { pc = 0x4af9ce; continue; } // 4af2ee: je 0x4af9ce
        pc = 0x4af2f4; continue;
      case 0x4af2f4:
        R.m.w32(((R.ebp + -0x1ac) | 0) >>> 0, 0x0); // 4af2f4: mov dword ptr [ebp - 0x1ac], 0
        pc = 0x4af2fe; continue;
      case 0x4af2fe:
        R.edi = (R.m.u32(((R.ebp + -0x1b8) | 0) >>> 0)) | 0; // 4af2fe: mov edi, dword ptr [ebp - 0x1b8]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4af304: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4af307: xor eax, eax
        R.str('repne scasb'); // 4af309: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4af30b: not ecx
        R.ecx = (R.add((R.ecx >>> 0), 0xffffffff, 32)) | 0; // 4af30d: add ecx, -1
        R.edx = (R.m.u32(((R.ebp + -0x1ac) | 0) >>> 0)) | 0; // 4af310: mov edx, dword ptr [ebp - 0x1ac]
        R.edx = (((R.edx + R.ecx + -0x1) | 0)) | 0; // 4af316: lea edx, [edx + ecx - 1]
        R.eax = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4af31a: mov eax, dword ptr [ebp - 0xa38]
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4af320: mov edi, dword ptr [eax]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4af322: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4af325: xor eax, eax
        R.str('repne scasb'); // 4af327: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4af329: not ecx
        R.ecx = (R.add((R.ecx >>> 0), 0xffffffff, 32)) | 0; // 4af32b: add ecx, -1
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 4af32e: cmp edx, ecx
        if (R.cBE) { pc = 0x4af334; continue; } // 4af330: jbe 0x4af334
        pc = 0x4af332; continue;
      case 0x4af332:
        pc = 0x4af2d3; continue; // 4af332: jmp 0x4af2d3
      case 0x4af334:
        R.ecx = (R.m.u32(((R.ebp + -0x1b8) | 0) >>> 0)) | 0; // 4af334: mov ecx, dword ptr [ebp - 0x1b8]
        R.push((R.ecx >>> 0)); // 4af33a: push ecx
        R.edx = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4af33b: mov edx, dword ptr [ebp - 0xa38]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4af341: mov eax, dword ptr [edx]
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ebp + -0x1ac) | 0) >>> 0), 32)) | 0; // 4af343: add eax, dword ptr [ebp - 0x1ac]
        R.push((R.eax >>> 0)); // 4af349: push eax
        R.call(0x945a60, { n: 2, thisEcx: false, calleeClean: false }); // 4af34a: call 0x945a60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4af34f: add esp, 8
        R.m.w32(((R.ebp + -0xcc) | 0) >>> 0, (R.eax >>> 0)); // 4af352: mov dword ptr [ebp - 0xcc], eax
        R.sub(R.m.u32(((R.ebp + -0xcc) | 0) >>> 0), 0x0, 32); // 4af358: cmp dword ptr [ebp - 0xcc], 0
        if (!R.zf) { pc = 0x4af366; continue; } // 4af35f: jne 0x4af366
        pc = 0x4af361; continue;
      case 0x4af361:
        pc = 0x4af2d3; continue; // 4af361: jmp 0x4af2d3
      case 0x4af366:
        R.ecx = (R.m.u32(((R.ebp + -0xa38) | 0) >>> 0)) | 0; // 4af366: mov ecx, dword ptr [ebp - 0xa38]
        R.edx = (R.m.u32(((R.ebp + -0xcc) | 0) >>> 0)) | 0; // 4af36c: mov edx, dword ptr [ebp - 0xcc]
        R.edx = (R.sub((R.edx >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32)) | 0; // 4af372: sub edx, dword ptr [ecx]
        R.m.w32(((R.ebp + -0x1b4) | 0) >>> 0, (R.edx >>> 0)); // 4af374: mov dword ptr [ebp - 0x1b4], edx
        R.edi = (R.m.u32(((R.ebp + -0x1b8) | 0) >>> 0)) | 0; // 4af37a: mov edi, dword ptr [ebp - 0x1b8]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4af380: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4af383: xor eax, eax
        R.str('repne scasb'); // 4af385: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4af387: not ecx
        R.ecx = (R.add((R.ecx >>> 0), 0xffffffff, 32)) | 0; // 4af389: add ecx, -1
        R.eax = (R.m.u32(((R.ebp + -0x1b4) | 0) >>> 0)) | 0; // 4af38c: mov eax, dword ptr [ebp - 0x1b4]
        R.ecx = (((R.eax + R.ecx + -0x1) | 0)) | 0; // 4af392: lea ecx, [eax + ecx - 1]
        R.m.w32(((R.ebp + -0x3d4) | 0) >>> 0, (R.ecx >>> 0)); // 4af396: mov dword ptr [ebp - 0x3d4], ecx
        R.edx = (R.m.u32(((R.ebp + -0x1b4) | 0) >>> 0)) | 0; // 4af39c: mov edx, dword ptr [ebp - 0x1b4]
        R.edx = (R.add((R.edx >>> 0), 0x1, 32)) | 0; // 4af3a2: add edx, 1
        R.m.w32(((R.ebp + -0x1ac) | 0) >>> 0, (R.edx >>> 0)); // 4af3a5: mov dword ptr [ebp - 0x1ac], edx
        R.m.w32(((R.ebp + -0x1a4) | 0) >>> 0, 0xffffffff); // 4af3ab: mov dword ptr [ebp - 0x1a4], 0xffffffff
        R.m.w32(((R.ebp + -0x1bc) | 0) >>> 0, 0xffffffff); // 4af3b5: mov dword ptr [ebp - 0x1bc], 0xffffffff
        R.m.w32(((R.ebp + -0x3c4) | 0) >>> 0, 0x0); // 4af3bf: mov dword ptr [ebp - 0x3c4], 0
        R.m.w32(((R.ebp + -0x1c0) | 0) >>> 0, 0x0); // 4af3c9: mov dword ptr [ebp - 0x1c0], 0
        pc = 0x4af3e4; continue; // 4af3d3: jmp 0x4af3e4
      case 0x4af3d5:
        R.eax = (R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0)) | 0; // 4af3d5: mov eax, dword ptr [ebp - 0x3c4]
        R.eax = (R.add((R.eax >>> 0), 0x1, 32)) | 0; // 4af3db: add eax, 1
        R.m.w32(((R.ebp + -0x3c4) | 0) >>> 0, (R.eax >>> 0)); // 4af3de: mov dword ptr [ebp - 0x3c4], eax
        pc = 0x4af3e4; continue;
      case 0x4af3e4:
        R.ecx = (R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0)) | 0; // 4af3e4: mov ecx, dword ptr [ebp - 0x3c4]
        R.sub((R.ecx >>> 0), R.m.u32(((R.ebp + -0x198) | 0) >>> 0), 32); // 4af3ea: cmp ecx, dword ptr [ebp - 0x198]
        if (!R.cL) { pc = 0x4af4c5; continue; } // 4af3f0: jge 0x4af4c5
        pc = 0x4af3f6; continue;
      case 0x4af3f6:
        R.edi = (R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0)) | 0; // 4af3f6: mov edi, dword ptr [ebp - 0x3c4]
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt(501); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 4af3fc: imul edi, edi, 0x1f5
        R.edi = (R.add((R.edi >>> 0), 0xadae1c, 32)) | 0; // 4af402: add edi, 0xadae1c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4af408: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4af40b: xor eax, eax
        R.str('repne scasb'); // 4af40d: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4af40f: not ecx
        R.ecx = (R.add((R.ecx >>> 0), 0xffffffff, 32)) | 0; // 4af411: add ecx, -1
        R.m.w32(((R.ebp + -0x5d4) | 0) >>> 0, (R.ecx >>> 0)); // 4af414: mov dword ptr [ebp - 0x5d4], ecx
        R.edx = (R.m.u32(((R.ebp + -0x1b4) | 0) >>> 0)) | 0; // 4af41a: mov edx, dword ptr [ebp - 0x1b4]
        R.sub((R.edx >>> 0), R.m.u32(((R.ebp + -0x1c0) | 0) >>> 0), 32); // 4af420: cmp edx, dword ptr [ebp - 0x1c0]
        if (R.cL) { pc = 0x4af463; continue; } // 4af426: jl 0x4af463
        pc = 0x4af428; continue;
      case 0x4af428:
        R.eax = (R.m.u32(((R.ebp + -0x1c0) | 0) >>> 0)) | 0; // 4af428: mov eax, dword ptr [ebp - 0x1c0]
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ebp + -0x5d4) | 0) >>> 0), 32)) | 0; // 4af42e: add eax, dword ptr [ebp - 0x5d4]
        R.sub(R.m.u32(((R.ebp + -0x1b4) | 0) >>> 0), (R.eax >>> 0), 32); // 4af434: cmp dword ptr [ebp - 0x1b4], eax
        if (!R.cL) { pc = 0x4af463; continue; } // 4af43a: jge 0x4af463
        pc = 0x4af43c; continue;
      case 0x4af43c:
        R.sub(R.m.u32(((R.ebp + -0x1a4) | 0) >>> 0), 0xffffffff, 32); // 4af43c: cmp dword ptr [ebp - 0x1a4], -1
        if (!R.zf) { pc = 0x4af463; continue; } // 4af443: jne 0x4af463
        pc = 0x4af445; continue;
      case 0x4af445:
        R.ecx = (R.m.u32(((R.ebp + -0x1b4) | 0) >>> 0)) | 0; // 4af445: mov ecx, dword ptr [ebp - 0x1b4]
        R.ecx = (R.sub((R.ecx >>> 0), R.m.u32(((R.ebp + -0x1c0) | 0) >>> 0), 32)) | 0; // 4af44b: sub ecx, dword ptr [ebp - 0x1c0]
        R.m.w32(((R.ebp + -0x1b4) | 0) >>> 0, (R.ecx >>> 0)); // 4af451: mov dword ptr [ebp - 0x1b4], ecx
        R.edx = (R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0)) | 0; // 4af457: mov edx, dword ptr [ebp - 0x3c4]
        R.m.w32(((R.ebp + -0x1a4) | 0) >>> 0, (R.edx >>> 0)); // 4af45d: mov dword ptr [ebp - 0x1a4], edx
        pc = 0x4af463; continue;
      case 0x4af463:
        R.eax = (R.m.u32(((R.ebp + -0x3d4) | 0) >>> 0)) | 0; // 4af463: mov eax, dword ptr [ebp - 0x3d4]
        R.sub((R.eax >>> 0), R.m.u32(((R.ebp + -0x1c0) | 0) >>> 0), 32); // 4af469: cmp eax, dword ptr [ebp - 0x1c0]
        if (R.cL) { pc = 0x4af4ae; continue; } // 4af46f: jl 0x4af4ae
        pc = 0x4af471; continue;
      case 0x4af471:
        R.ecx = (R.m.u32(((R.ebp + -0x1c0) | 0) >>> 0)) | 0; // 4af471: mov ecx, dword ptr [ebp - 0x1c0]
        R.ecx = (R.add((R.ecx >>> 0), R.m.u32(((R.ebp + -0x5d4) | 0) >>> 0), 32)) | 0; // 4af477: add ecx, dword ptr [ebp - 0x5d4]
        R.sub(R.m.u32(((R.ebp + -0x3d4) | 0) >>> 0), (R.ecx >>> 0), 32); // 4af47d: cmp dword ptr [ebp - 0x3d4], ecx
        if (!R.cL) { pc = 0x4af4ae; continue; } // 4af483: jge 0x4af4ae
        pc = 0x4af485; continue;
      case 0x4af485:
        R.sub(R.m.u32(((R.ebp + -0x1bc) | 0) >>> 0), 0xffffffff, 32); // 4af485: cmp dword ptr [ebp - 0x1bc], -1
        if (!R.zf) { pc = 0x4af4ae; continue; } // 4af48c: jne 0x4af4ae
        pc = 0x4af48e; continue;
      case 0x4af48e:
        R.edx = (R.m.u32(((R.ebp + -0x3d4) | 0) >>> 0)) | 0; // 4af48e: mov edx, dword ptr [ebp - 0x3d4]
        R.edx = (R.sub((R.edx >>> 0), R.m.u32(((R.ebp + -0x1c0) | 0) >>> 0), 32)) | 0; // 4af494: sub edx, dword ptr [ebp - 0x1c0]
        R.m.w32(((R.ebp + -0x3d4) | 0) >>> 0, (R.edx >>> 0)); // 4af49a: mov dword ptr [ebp - 0x3d4], edx
        R.eax = (R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0)) | 0; // 4af4a0: mov eax, dword ptr [ebp - 0x3c4]
        R.m.w32(((R.ebp + -0x1bc) | 0) >>> 0, (R.eax >>> 0)); // 4af4a6: mov dword ptr [ebp - 0x1bc], eax
        pc = 0x4af4c5; continue; // 4af4ac: jmp 0x4af4c5
      case 0x4af4ae:
        R.ecx = (R.m.u32(((R.ebp + -0x1c0) | 0) >>> 0)) | 0; // 4af4ae: mov ecx, dword ptr [ebp - 0x1c0]
        R.ecx = (R.add((R.ecx >>> 0), R.m.u32(((R.ebp + -0x5d4) | 0) >>> 0), 32)) | 0; // 4af4b4: add ecx, dword ptr [ebp - 0x5d4]
        R.m.w32(((R.ebp + -0x1c0) | 0) >>> 0, (R.ecx >>> 0)); // 4af4ba: mov dword ptr [ebp - 0x1c0], ecx
        pc = 0x4af3d5; continue; // 4af4c0: jmp 0x4af3d5
      case 0x4af4c5:
        R.sub(R.m.u32(((R.ebp + -0x1a4) | 0) >>> 0), 0xffffffff, 32); // 4af4c5: cmp dword ptr [ebp - 0x1a4], -1
        if (!R.zf) { pc = 0x4af53b; continue; } // 4af4cc: jne 0x4af53b
        pc = 0x4af4ce; continue;
      case 0x4af4ce:
        R.edx = (((R.ebp + -0x7e4) | 0)) | 0; // 4af4ce: lea edx, [ebp - 0x7e4]
        R.push((R.edx >>> 0)); // 4af4d4: push edx
        R.eax = (((R.ebp + -0x6e4) | 0)) | 0; // 4af4d5: lea eax, [ebp - 0x6e4]
        R.push((R.eax >>> 0)); // 4af4db: push eax
        R.push(0x0); // 4af4dc: push 0
        R.push(0x0); // 4af4de: push 0
        R.push(0x99ebd8); // 4af4e0: push 0x99ebd8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4af4e5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4af4ea: add esp, 0x14
        R.push(0x239); // 4af4ed: push 0x239
        R.ecx = (((R.ebp + -0x7e4) | 0)) | 0; // 4af4f2: lea ecx, [ebp - 0x7e4]
        R.push((R.ecx >>> 0)); // 4af4f8: push ecx
        R.edx = (((R.ebp + -0x6e4) | 0)) | 0; // 4af4f9: lea edx, [ebp - 0x6e4]
        R.push((R.edx >>> 0)); // 4af4ff: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4af500: call 0x90d130
        R.push((R.eax >>> 0)); // 4af505: push eax
        R.push(0x9870e8); // 4af506: push 0x9870e8
        R.push(0xae24d0); // 4af50b: push 0xae24d0
        R.call(0x944c9f, { n: 6, thisEcx: false, calleeClean: false }); // 4af510: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 4af515: add esp, 0x18
        R.push(0x0); // 4af518: push 0
        R.push(0xae24d0); // 4af51a: push 0xae24d0
        R.push(0x9870e0); // 4af51f: push 0x9870e0
        R.call(0x5e8290, { n: 3, thisEcx: false, calleeClean: false }); // 4af524: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4af529: add esp, 0xc
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4af52c: mov dword ptr [0xb67a34], 0
        pc = 0x4af2d3; continue; // 4af536: jmp 0x4af2d3
      case 0x4af53b:
        R.eax = (R.m.u32(((R.ebp + -0x1a4) | 0) >>> 0)) | 0; // 4af53b: mov eax, dword ptr [ebp - 0x1a4]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt(501); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 4af541: imul eax, eax, 0x1f5
        R.eax = (R.add((R.eax >>> 0), 0xadae1c, 32)) | 0; // 4af547: add eax, 0xadae1c
        R.edi = ((R.eax >>> 0)) | 0; // 4af54c: mov edi, eax
        R.edx = (((R.ebp + -0x3bc) | 0)) | 0; // 4af54e: lea edx, [ebp - 0x3bc]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4af554: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4af557: xor eax, eax
        R.str('repne scasb'); // 4af559: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4af55b: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4af55d: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 4af55f: mov esi, edi
        R.eax = ((R.ecx >>> 0)) | 0; // 4af561: mov eax, ecx
        R.edi = ((R.edx >>> 0)) | 0; // 4af563: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 4af565: shr ecx, 2
        R.str('rep movsd'); // 4af568: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 4af56a: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 4af56c: and ecx, 3
        R.str('rep movsb'); // 4af56f: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.ebp + -0x1b4) | 0) >>> 0)) | 0; // 4af571: mov ecx, dword ptr [ebp - 0x1b4]
        R.m.w8(((R.ebp + R.ecx + -0x3bc) | 0) >>> 0, 0x0); // 4af577: mov byte ptr [ebp + ecx - 0x3bc], 0
        R.edx = (((R.ebp + -0x3bc) | 0)) | 0; // 4af57f: lea edx, [ebp - 0x3bc]
        R.push((R.edx >>> 0)); // 4af585: push edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4af586: mov ax, word ptr [ebp + 0x18]
        R.push((R.eax >>> 0)); // 4af58a: push eax
        R.call(0x5e5ad0, { n: 2, thisEcx: false, calleeClean: false }); // 4af58b: call 0x5e5ad0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4af590: add esp, 8
        R.ecx = (R.m.u32(((R.ebp + -0x1a4) | 0) >>> 0)) | 0; // 4af593: mov ecx, dword ptr [ebp - 0x1a4]
        R.edx = (R.m.u32(((R.ebp + R.ecx * 4 + -0x194) | 0) >>> 0)) | 0; // 4af599: mov edx, dword ptr [ebp + ecx*4 - 0x194]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4af5a0: add edx, eax
        R.m.w32(((R.ebp + -0x3c0) | 0) >>> 0, (R.edx >>> 0)); // 4af5a2: mov dword ptr [ebp - 0x3c0], edx
        R.sub(R.m.u32(((R.ebp + -0x1bc) | 0) >>> 0), 0xffffffff, 32); // 4af5a8: cmp dword ptr [ebp - 0x1bc], -1
        if (!R.zf) { pc = 0x4af61e; continue; } // 4af5af: jne 0x4af61e
        pc = 0x4af5b1; continue;
      case 0x4af5b1:
        R.eax = (((R.ebp + -0x9e4) | 0)) | 0; // 4af5b1: lea eax, [ebp - 0x9e4]
        R.push((R.eax >>> 0)); // 4af5b7: push eax
        R.ecx = (((R.ebp + -0x8e4) | 0)) | 0; // 4af5b8: lea ecx, [ebp - 0x8e4]
        R.push((R.ecx >>> 0)); // 4af5be: push ecx
        R.push(0x0); // 4af5bf: push 0
        R.push(0x0); // 4af5c1: push 0
        R.push(0x99ebd8); // 4af5c3: push 0x99ebd8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4af5c8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4af5cd: add esp, 0x14
        R.push(0x246); // 4af5d0: push 0x246
        R.edx = (((R.ebp + -0x9e4) | 0)) | 0; // 4af5d5: lea edx, [ebp - 0x9e4]
        R.push((R.edx >>> 0)); // 4af5db: push edx
        R.eax = (((R.ebp + -0x8e4) | 0)) | 0; // 4af5dc: lea eax, [ebp - 0x8e4]
        R.push((R.eax >>> 0)); // 4af5e2: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4af5e3: call 0x90d130
        R.push((R.eax >>> 0)); // 4af5e8: push eax
        R.push(0x9870e8); // 4af5e9: push 0x9870e8
        R.push(0xae24d0); // 4af5ee: push 0xae24d0
        R.call(0x944c9f, { n: 6, thisEcx: false, calleeClean: false }); // 4af5f3: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 4af5f8: add esp, 0x18
        R.push(0x0); // 4af5fb: push 0
        R.push(0xae24d0); // 4af5fd: push 0xae24d0
        R.push(0x9870e0); // 4af602: push 0x9870e0
        R.call(0x5e8290, { n: 3, thisEcx: false, calleeClean: false }); // 4af607: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4af60c: add esp, 0xc
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4af60f: mov dword ptr [0xb67a34], 0
        pc = 0x4af2d3; continue; // 4af619: jmp 0x4af2d3
      case 0x4af61e:
        R.ecx = (R.m.u32(((R.ebp + -0x1bc) | 0) >>> 0)) | 0; // 4af61e: mov ecx, dword ptr [ebp - 0x1bc]
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt(501); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 4af624: imul ecx, ecx, 0x1f5
        R.ecx = (R.add((R.ecx >>> 0), 0xadae1c, 32)) | 0; // 4af62a: add ecx, 0xadae1c
        R.edi = ((R.ecx >>> 0)) | 0; // 4af630: mov edi, ecx
        R.edx = (((R.ebp + -0x3bc) | 0)) | 0; // 4af632: lea edx, [ebp - 0x3bc]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4af638: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4af63b: xor eax, eax
        R.str('repne scasb'); // 4af63d: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4af63f: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4af641: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 4af643: mov esi, edi
        R.eax = ((R.ecx >>> 0)) | 0; // 4af645: mov eax, ecx
        R.edi = ((R.edx >>> 0)) | 0; // 4af647: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 4af649: shr ecx, 2
        R.str('rep movsd'); // 4af64c: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 4af64e: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 4af650: and ecx, 3
        R.str('rep movsb'); // 4af653: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.ebp + -0x3d4) | 0) >>> 0)) | 0; // 4af655: mov ecx, dword ptr [ebp - 0x3d4]
        R.m.w8(((R.ebp + R.ecx + -0x3bb) | 0) >>> 0, 0x0); // 4af65b: mov byte ptr [ebp + ecx - 0x3bb], 0
        R.edx = (((R.ebp + -0x3bc) | 0)) | 0; // 4af663: lea edx, [ebp - 0x3bc]
        R.push((R.edx >>> 0)); // 4af669: push edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4af66a: mov ax, word ptr [ebp + 0x18]
        R.push((R.eax >>> 0)); // 4af66e: push eax
        R.call(0x5e5ad0, { n: 2, thisEcx: false, calleeClean: false }); // 4af66f: call 0x5e5ad0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4af674: add esp, 8
        R.ecx = (R.m.u32(((R.ebp + -0x1bc) | 0) >>> 0)) | 0; // 4af677: mov ecx, dword ptr [ebp - 0x1bc]
        R.edx = (R.m.u32(((R.ebp + R.ecx * 4 + -0x194) | 0) >>> 0)) | 0; // 4af67d: mov edx, dword ptr [ebp + ecx*4 - 0x194]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4af684: add edx, eax
        R.m.w32(((R.ebp + -0x3cc) | 0) >>> 0, (R.edx >>> 0)); // 4af686: mov dword ptr [ebp - 0x3cc], edx
        R.eax = (R.m.u32(((R.ebp + -0x1a4) | 0) >>> 0)) | 0; // 4af68c: mov eax, dword ptr [ebp - 0x1a4]
        R.sub((R.eax >>> 0), R.m.u32(((R.ebp + -0x1bc) | 0) >>> 0), 32); // 4af692: cmp eax, dword ptr [ebp - 0x1bc]
        if (!R.zf) { pc = 0x4af74b; continue; } // 4af698: jne 0x4af74b
        pc = 0x4af69e; continue;
      case 0x4af69e:
        R.sub(R.m.u32(((R.ebp + -0x1a4) | 0) >>> 0), 0x0, 32); // 4af69e: cmp dword ptr [ebp - 0x1a4], 0
        if (R.zf) { pc = 0x4af6b6; continue; } // 4af6a5: je 0x4af6b6
        pc = 0x4af6a7; continue;
      case 0x4af6a7:
        R.ecx = (((R.m.u16(((R.ebp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 4af6a7: movsx ecx, word ptr [ebp + 0x20]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x2, 32)) | 0; // 4af6ab: and ecx, 2
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4af6ae: test ecx, ecx
        if (!R.zf) { pc = 0x4af746; continue; } // 4af6b0: jne 0x4af746
        pc = 0x4af6b6; continue;
      case 0x4af6b6:
        R.edx = (R.m.u32(((R.ebp + -0x1b8) | 0) >>> 0)) | 0; // 4af6b6: mov edx, dword ptr [ebp - 0x1b8]
        R.eax = (R.m.u32(((R.edx + 0xcc) | 0) >>> 0)) | 0; // 4af6bc: mov eax, dword ptr [edx + 0xcc]
        R.m.w32(((R.ebp + -0xa00) | 0) >>> 0, (R.eax >>> 0)); // 4af6c2: mov dword ptr [ebp - 0xa00], eax
        R.ecx = (R.m.u32(((R.ebp + -0x1b8) | 0) >>> 0)) | 0; // 4af6c8: mov ecx, dword ptr [ebp - 0x1b8]
        R.edx = (R.m.u32(((R.ecx + 0xc8) | 0) >>> 0)) | 0; // 4af6ce: mov edx, dword ptr [ecx + 0xc8]
        R.m.w32(((R.ebp + -0x9fc) | 0) >>> 0, (R.edx >>> 0)); // 4af6d4: mov dword ptr [ebp - 0x9fc], edx
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 4af6da: mov eax, dword ptr [ebp + 0x14]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4af6dd: mov ecx, dword ptr [eax]
        R.ecx = (R.add((R.ecx >>> 0), R.m.u32(((R.ebp + -0x1a4) | 0) >>> 0), 32)) | 0; // 4af6df: add ecx, dword ptr [ebp - 0x1a4]
        R.m.w32(((R.ebp + -0x9f8) | 0) >>> 0, (R.ecx >>> 0)); // 4af6e5: mov dword ptr [ebp - 0x9f8], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4af6eb: mov dx, word ptr [ebp + 8]
        R.push((R.edx >>> 0)); // 4af6ef: push edx
        R.eax = (R.m.u32(((R.ebp + -0xa00) | 0) >>> 0)) | 0; // 4af6f0: mov eax, dword ptr [ebp - 0xa00]
        R.push((R.eax >>> 0)); // 4af6f6: push eax
        R.ecx = (R.m.u32(((R.ebp + -0x9fc) | 0) >>> 0)) | 0; // 4af6f7: mov ecx, dword ptr [ebp - 0x9fc]
        R.push((R.ecx >>> 0)); // 4af6fd: push ecx
        R.push(0x0); // 4af6fe: push 0
        R.push(0x0); // 4af700: push 0
        R.push(0x0); // 4af702: push 0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4af704: mov dx, word ptr [ebp + 0x18]
        R.push((R.edx >>> 0)); // 4af708: push edx
        R.push(0x1); // 4af709: push 1
        R.push(0x0); // 4af70b: push 0
        R.push(0x0); // 4af70d: push 0
        R.push(0x1); // 4af70f: push 1
        R.eax = (R.m.u32(((R.ebp + -0x9f8) | 0) >>> 0)) | 0; // 4af711: mov eax, dword ptr [ebp - 0x9f8]
        R.push((R.eax >>> 0)); // 4af717: push eax
        R.push(0x0); // 4af718: push 0
        R.push(0x0); // 4af71a: push 0
        R.ecx = (R.m.u32(((R.ebp + -0x3cc) | 0) >>> 0)) | 0; // 4af71c: mov ecx, dword ptr [ebp - 0x3cc]
        R.push((R.ecx >>> 0)); // 4af722: push ecx
        R.push(0x0); // 4af723: push 0
        R.edx = (R.m.u32(((R.ebp + -0x3c0) | 0) >>> 0)) | 0; // 4af725: mov edx, dword ptr [ebp - 0x3c0]
        R.push((R.edx >>> 0)); // 4af72b: push edx
        R.push(0x2); // 4af72c: push 2
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 4af72e: movsx eax, word ptr [0xb77c7a]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt(768); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 4af735: imul eax, eax, 0x300
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 4af73b: mov ecx, dword ptr [eax + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 4af741: call 0x55f990
        pc = 0x4af746; continue;
      case 0x4af746:
        pc = 0x4af9c9; continue; // 4af746: jmp 0x4af9c9
      case 0x4af74b:
        R.sub(R.m.u32(((R.ebp + -0x1a4) | 0) >>> 0), 0x0, 32); // 4af74b: cmp dword ptr [ebp - 0x1a4], 0
        if (R.zf) { pc = 0x4af763; continue; } // 4af752: je 0x4af763
        pc = 0x4af754; continue;
      case 0x4af754:
        R.ecx = (((R.m.u16(((R.ebp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 4af754: movsx ecx, word ptr [ebp + 0x20]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x2, 32)) | 0; // 4af758: and ecx, 2
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4af75b: test ecx, ecx
        if (!R.zf) { pc = 0x4af806; continue; } // 4af75d: jne 0x4af806
        pc = 0x4af763; continue;
      case 0x4af763:
        R.edx = (R.m.u32(((R.ebp + -0x1b8) | 0) >>> 0)) | 0; // 4af763: mov edx, dword ptr [ebp - 0x1b8]
        R.eax = (R.m.u32(((R.edx + 0xcc) | 0) >>> 0)) | 0; // 4af769: mov eax, dword ptr [edx + 0xcc]
        R.m.w32(((R.ebp + -0xa10) | 0) >>> 0, (R.eax >>> 0)); // 4af76f: mov dword ptr [ebp - 0xa10], eax
        R.ecx = (R.m.u32(((R.ebp + -0x1b8) | 0) >>> 0)) | 0; // 4af775: mov ecx, dword ptr [ebp - 0x1b8]
        R.edx = (R.m.u32(((R.ecx + 0xc8) | 0) >>> 0)) | 0; // 4af77b: mov edx, dword ptr [ecx + 0xc8]
        R.m.w32(((R.ebp + -0xa0c) | 0) >>> 0, (R.edx >>> 0)); // 4af781: mov dword ptr [ebp - 0xa0c], edx
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 4af787: mov eax, dword ptr [ebp + 0x14]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4af78a: mov ecx, dword ptr [eax]
        R.ecx = (R.add((R.ecx >>> 0), R.m.u32(((R.ebp + -0x1a4) | 0) >>> 0), 32)) | 0; // 4af78c: add ecx, dword ptr [ebp - 0x1a4]
        R.m.w32(((R.ebp + -0xa08) | 0) >>> 0, (R.ecx >>> 0)); // 4af792: mov dword ptr [ebp - 0xa08], ecx
        R.edx = (R.m.u32(((R.ebp + -0x1a4) | 0) >>> 0)) | 0; // 4af798: mov edx, dword ptr [ebp - 0x1a4]
        R.eax = (R.m.u32(((R.ebp + R.edx * 4 + -0xc8) | 0) >>> 0)) | 0; // 4af79e: mov eax, dword ptr [ebp + edx*4 - 0xc8]
        R.m.w32(((R.ebp + -0xa04) | 0) >>> 0, (R.eax >>> 0)); // 4af7a5: mov dword ptr [ebp - 0xa04], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4af7ab: mov cx, word ptr [ebp + 8]
        R.push((R.ecx >>> 0)); // 4af7af: push ecx
        R.edx = (R.m.u32(((R.ebp + -0xa10) | 0) >>> 0)) | 0; // 4af7b0: mov edx, dword ptr [ebp - 0xa10]
        R.push((R.edx >>> 0)); // 4af7b6: push edx
        R.eax = (R.m.u32(((R.ebp + -0xa0c) | 0) >>> 0)) | 0; // 4af7b7: mov eax, dword ptr [ebp - 0xa0c]
        R.push((R.eax >>> 0)); // 4af7bd: push eax
        R.push(0x0); // 4af7be: push 0
        R.push(0x0); // 4af7c0: push 0
        R.push(0x0); // 4af7c2: push 0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4af7c4: mov cx, word ptr [ebp + 0x18]
        R.push((R.ecx >>> 0)); // 4af7c8: push ecx
        R.push(0x1); // 4af7c9: push 1
        R.push(0x0); // 4af7cb: push 0
        R.push(0x0); // 4af7cd: push 0
        R.push(0x1); // 4af7cf: push 1
        R.edx = (R.m.u32(((R.ebp + -0xa08) | 0) >>> 0)) | 0; // 4af7d1: mov edx, dword ptr [ebp - 0xa08]
        R.push((R.edx >>> 0)); // 4af7d7: push edx
        R.push(0x0); // 4af7d8: push 0
        R.push(0x0); // 4af7da: push 0
        R.eax = (R.m.u32(((R.ebp + -0xa04) | 0) >>> 0)) | 0; // 4af7dc: mov eax, dword ptr [ebp - 0xa04]
        R.push((R.eax >>> 0)); // 4af7e2: push eax
        R.push(0x0); // 4af7e3: push 0
        R.ecx = (R.m.u32(((R.ebp + -0x3c0) | 0) >>> 0)) | 0; // 4af7e5: mov ecx, dword ptr [ebp - 0x3c0]
        R.push((R.ecx >>> 0)); // 4af7eb: push ecx
        R.push(0x2); // 4af7ec: push 2
        R.edx = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 4af7ee: movsx edx, word ptr [0xb77c7a]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt(768); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 4af7f5: imul edx, edx, 0x300
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 4af7fb: mov ecx, dword ptr [edx + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 4af801: call 0x55f990
        pc = 0x4af806; continue;
      case 0x4af806:
        R.eax = (R.m.u32(((R.ebp + -0x1a4) | 0) >>> 0)) | 0; // 4af806: mov eax, dword ptr [ebp - 0x1a4]
        R.eax = (R.add((R.eax >>> 0), 0x1, 32)) | 0; // 4af80c: add eax, 1
        R.m.w32(((R.ebp + -0x3c4) | 0) >>> 0, (R.eax >>> 0)); // 4af80f: mov dword ptr [ebp - 0x3c4], eax
        pc = 0x4af826; continue; // 4af815: jmp 0x4af826
      case 0x4af817:
        R.ecx = (R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0)) | 0; // 4af817: mov ecx, dword ptr [ebp - 0x3c4]
        R.ecx = (R.add((R.ecx >>> 0), 0x1, 32)) | 0; // 4af81d: add ecx, 1
        R.m.w32(((R.ebp + -0x3c4) | 0) >>> 0, (R.ecx >>> 0)); // 4af820: mov dword ptr [ebp - 0x3c4], ecx
        pc = 0x4af826; continue;
      case 0x4af826:
        R.edx = (R.m.u32(((R.ebp + -0x1bc) | 0) >>> 0)) | 0; // 4af826: mov edx, dword ptr [ebp - 0x1bc]
        R.edx = (R.sub((R.edx >>> 0), 0x1, 32)) | 0; // 4af82c: sub edx, 1
        R.sub(R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0), (R.edx >>> 0), 32); // 4af82f: cmp dword ptr [ebp - 0x3c4], edx
        if (!R.cLE) { pc = 0x4af90e; continue; } // 4af835: jg 0x4af90e
        pc = 0x4af83b; continue;
      case 0x4af83b:
        R.sub(R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0), 0x0, 32); // 4af83b: cmp dword ptr [ebp - 0x3c4], 0
        if (R.zf) { pc = 0x4af853; continue; } // 4af842: je 0x4af853
        pc = 0x4af844; continue;
      case 0x4af844:
        R.eax = (((R.m.u16(((R.ebp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 4af844: movsx eax, word ptr [ebp + 0x20]
        R.eax = (R.logic((R.eax >>> 0) & 0x2, 32)) | 0; // 4af848: and eax, 2
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4af84b: test eax, eax
        if (!R.zf) { pc = 0x4af909; continue; } // 4af84d: jne 0x4af909
        pc = 0x4af853; continue;
      case 0x4af853:
        R.ecx = (R.m.u32(((R.ebp + -0x1b8) | 0) >>> 0)) | 0; // 4af853: mov ecx, dword ptr [ebp - 0x1b8]
        R.edx = (R.m.u32(((R.ecx + 0xcc) | 0) >>> 0)) | 0; // 4af859: mov edx, dword ptr [ecx + 0xcc]
        R.m.w32(((R.ebp + -0xa24) | 0) >>> 0, (R.edx >>> 0)); // 4af85f: mov dword ptr [ebp - 0xa24], edx
        R.eax = (R.m.u32(((R.ebp + -0x1b8) | 0) >>> 0)) | 0; // 4af865: mov eax, dword ptr [ebp - 0x1b8]
        R.ecx = (R.m.u32(((R.eax + 0xc8) | 0) >>> 0)) | 0; // 4af86b: mov ecx, dword ptr [eax + 0xc8]
        R.m.w32(((R.ebp + -0xa20) | 0) >>> 0, (R.ecx >>> 0)); // 4af871: mov dword ptr [ebp - 0xa20], ecx
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 4af877: mov edx, dword ptr [ebp + 0x14]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4af87a: mov eax, dword ptr [edx]
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0), 32)) | 0; // 4af87c: add eax, dword ptr [ebp - 0x3c4]
        R.m.w32(((R.ebp + -0xa1c) | 0) >>> 0, (R.eax >>> 0)); // 4af882: mov dword ptr [ebp - 0xa1c], eax
        R.ecx = (R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0)) | 0; // 4af888: mov ecx, dword ptr [ebp - 0x3c4]
        R.edx = (R.m.u32(((R.ebp + R.ecx * 4 + -0xc8) | 0) >>> 0)) | 0; // 4af88e: mov edx, dword ptr [ebp + ecx*4 - 0xc8]
        R.m.w32(((R.ebp + -0xa18) | 0) >>> 0, (R.edx >>> 0)); // 4af895: mov dword ptr [ebp - 0xa18], edx
        R.eax = (R.m.u32(((R.ebp + -0x3c4) | 0) >>> 0)) | 0; // 4af89b: mov eax, dword ptr [ebp - 0x3c4]
        R.ecx = (R.m.u32(((R.ebp + R.eax * 4 + -0x194) | 0) >>> 0)) | 0; // 4af8a1: mov ecx, dword ptr [ebp + eax*4 - 0x194]
        R.m.w32(((R.ebp + -0xa14) | 0) >>> 0, (R.ecx >>> 0)); // 4af8a8: mov dword ptr [ebp - 0xa14], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4af8ae: mov dx, word ptr [ebp + 8]
        R.push((R.edx >>> 0)); // 4af8b2: push edx
        R.eax = (R.m.u32(((R.ebp + -0xa24) | 0) >>> 0)) | 0; // 4af8b3: mov eax, dword ptr [ebp - 0xa24]
        R.push((R.eax >>> 0)); // 4af8b9: push eax
        R.ecx = (R.m.u32(((R.ebp + -0xa20) | 0) >>> 0)) | 0; // 4af8ba: mov ecx, dword ptr [ebp - 0xa20]
        R.push((R.ecx >>> 0)); // 4af8c0: push ecx
        R.push(0x0); // 4af8c1: push 0
        R.push(0x0); // 4af8c3: push 0
        R.push(0x0); // 4af8c5: push 0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4af8c7: mov dx, word ptr [ebp + 0x18]
        R.push((R.edx >>> 0)); // 4af8cb: push edx
        R.push(0x1); // 4af8cc: push 1
        R.push(0x0); // 4af8ce: push 0
        R.push(0x0); // 4af8d0: push 0
        R.push(0x1); // 4af8d2: push 1
        R.eax = (R.m.u32(((R.ebp + -0xa1c) | 0) >>> 0)) | 0; // 4af8d4: mov eax, dword ptr [ebp - 0xa1c]
        R.push((R.eax >>> 0)); // 4af8da: push eax
        R.push(0x0); // 4af8db: push 0
        R.push(0x0); // 4af8dd: push 0
        R.ecx = (R.m.u32(((R.ebp + -0xa18) | 0) >>> 0)) | 0; // 4af8df: mov ecx, dword ptr [ebp - 0xa18]
        R.push((R.ecx >>> 0)); // 4af8e5: push ecx
        R.push(0x0); // 4af8e6: push 0
        R.edx = (R.m.u32(((R.ebp + -0xa14) | 0) >>> 0)) | 0; // 4af8e8: mov edx, dword ptr [ebp - 0xa14]
        R.push((R.edx >>> 0)); // 4af8ee: push edx
        R.push(0x2); // 4af8ef: push 2
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 4af8f1: movsx eax, word ptr [0xb77c7a]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt(768); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 4af8f8: imul eax, eax, 0x300
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 4af8fe: mov ecx, dword ptr [eax + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 4af904: call 0x55f990
        pc = 0x4af909; continue;
      case 0x4af909:
        pc = 0x4af817; continue; // 4af909: jmp 0x4af817
      case 0x4af90e:
        R.sub(R.m.u32(((R.ebp + -0x1bc) | 0) >>> 0), 0x0, 32); // 4af90e: cmp dword ptr [ebp - 0x1bc], 0
        if (R.zf) { pc = 0x4af926; continue; } // 4af915: je 0x4af926
        pc = 0x4af917; continue;
      case 0x4af917:
        R.ecx = (((R.m.u16(((R.ebp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 4af917: movsx ecx, word ptr [ebp + 0x20]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x2, 32)) | 0; // 4af91b: and ecx, 2
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4af91e: test ecx, ecx
        if (!R.zf) { pc = 0x4af9c9; continue; } // 4af920: jne 0x4af9c9
        pc = 0x4af926; continue;
      case 0x4af926:
        R.edx = (R.m.u32(((R.ebp + -0x1b8) | 0) >>> 0)) | 0; // 4af926: mov edx, dword ptr [ebp - 0x1b8]
        R.eax = (R.m.u32(((R.edx + 0xcc) | 0) >>> 0)) | 0; // 4af92c: mov eax, dword ptr [edx + 0xcc]
        R.m.w32(((R.ebp + -0xa34) | 0) >>> 0, (R.eax >>> 0)); // 4af932: mov dword ptr [ebp - 0xa34], eax
        R.ecx = (R.m.u32(((R.ebp + -0x1b8) | 0) >>> 0)) | 0; // 4af938: mov ecx, dword ptr [ebp - 0x1b8]
        R.edx = (R.m.u32(((R.ecx + 0xc8) | 0) >>> 0)) | 0; // 4af93e: mov edx, dword ptr [ecx + 0xc8]
        R.m.w32(((R.ebp + -0xa30) | 0) >>> 0, (R.edx >>> 0)); // 4af944: mov dword ptr [ebp - 0xa30], edx
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 4af94a: mov eax, dword ptr [ebp + 0x14]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4af94d: mov ecx, dword ptr [eax]
        R.ecx = (R.add((R.ecx >>> 0), R.m.u32(((R.ebp + -0x1bc) | 0) >>> 0), 32)) | 0; // 4af94f: add ecx, dword ptr [ebp - 0x1bc]
        R.m.w32(((R.ebp + -0xa2c) | 0) >>> 0, (R.ecx >>> 0)); // 4af955: mov dword ptr [ebp - 0xa2c], ecx
        R.edx = (R.m.u32(((R.ebp + -0x1bc) | 0) >>> 0)) | 0; // 4af95b: mov edx, dword ptr [ebp - 0x1bc]
        R.eax = (R.m.u32(((R.ebp + R.edx * 4 + -0x194) | 0) >>> 0)) | 0; // 4af961: mov eax, dword ptr [ebp + edx*4 - 0x194]
        R.m.w32(((R.ebp + -0xa28) | 0) >>> 0, (R.eax >>> 0)); // 4af968: mov dword ptr [ebp - 0xa28], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4af96e: mov cx, word ptr [ebp + 8]
        R.push((R.ecx >>> 0)); // 4af972: push ecx
        R.edx = (R.m.u32(((R.ebp + -0xa34) | 0) >>> 0)) | 0; // 4af973: mov edx, dword ptr [ebp - 0xa34]
        R.push((R.edx >>> 0)); // 4af979: push edx
        R.eax = (R.m.u32(((R.ebp + -0xa30) | 0) >>> 0)) | 0; // 4af97a: mov eax, dword ptr [ebp - 0xa30]
        R.push((R.eax >>> 0)); // 4af980: push eax
        R.push(0x0); // 4af981: push 0
        R.push(0x0); // 4af983: push 0
        R.push(0x0); // 4af985: push 0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4af987: mov cx, word ptr [ebp + 0x18]
        R.push((R.ecx >>> 0)); // 4af98b: push ecx
        R.push(0x1); // 4af98c: push 1
        R.push(0x0); // 4af98e: push 0
        R.push(0x0); // 4af990: push 0
        R.push(0x1); // 4af992: push 1
        R.edx = (R.m.u32(((R.ebp + -0xa2c) | 0) >>> 0)) | 0; // 4af994: mov edx, dword ptr [ebp - 0xa2c]
        R.push((R.edx >>> 0)); // 4af99a: push edx
        R.push(0x0); // 4af99b: push 0
        R.push(0x0); // 4af99d: push 0
        R.eax = (R.m.u32(((R.ebp + -0x3cc) | 0) >>> 0)) | 0; // 4af99f: mov eax, dword ptr [ebp - 0x3cc]
        R.push((R.eax >>> 0)); // 4af9a5: push eax
        R.push(0x0); // 4af9a6: push 0
        R.ecx = (R.m.u32(((R.ebp + -0xa28) | 0) >>> 0)) | 0; // 4af9a8: mov ecx, dword ptr [ebp - 0xa28]
        R.push((R.ecx >>> 0)); // 4af9ae: push ecx
        R.push(0x2); // 4af9af: push 2
        R.edx = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 4af9b1: movsx edx, word ptr [0xb77c7a]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt(768); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 4af9b8: imul edx, edx, 0x300
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 4af9be: mov ecx, dword ptr [edx + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 4af9c4: call 0x55f990
        pc = 0x4af9c9; continue;
      case 0x4af9c9:
        pc = 0x4af2fe; continue; // 4af9c9: jmp 0x4af2fe
      case 0x4af9ce:
        R.eax = (((R.m.u16(((R.ebp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 4af9ce: movsx eax, word ptr [ebp + 0x20]
        R.eax = (R.logic((R.eax >>> 0) & 0x2, 32)) | 0; // 4af9d2: and eax, 2
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4af9d5: test eax, eax
        if (!R.zf) { pc = 0x4af9ef; continue; } // 4af9d7: jne 0x4af9ef
        pc = 0x4af9d9; continue;
      case 0x4af9d9:
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 4af9d9: mov ecx, dword ptr [ebp + 0x14]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4af9dc: mov edx, dword ptr [ecx]
        R.eax = (R.m.u32(((R.ebp + -0x198) | 0) >>> 0)) | 0; // 4af9de: mov eax, dword ptr [ebp - 0x198]
        R.ecx = (((R.edx + R.eax + -0x1) | 0)) | 0; // 4af9e4: lea ecx, [edx + eax - 1]
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 4af9e8: mov edx, dword ptr [ebp + 0x14]
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 4af9eb: mov dword ptr [edx], ecx
        pc = 0x4afa24; continue; // 4af9ed: jmp 0x4afa24
      case 0x4af9ef:
        R.sub(R.m.u32(((R.ebp + -0x198) | 0) >>> 0), 0x1, 32); // 4af9ef: cmp dword ptr [ebp - 0x198], 1
        if (!R.cL) { pc = 0x4afa06; continue; } // 4af9f6: jge 0x4afa06
        pc = 0x4af9f8; continue;
      case 0x4af9f8:
        R.eax = (R.m.u32(((R.ebp + -0x198) | 0) >>> 0)) | 0; // 4af9f8: mov eax, dword ptr [ebp - 0x198]
        R.m.w32(((R.ebp + -0xa3c) | 0) >>> 0, (R.eax >>> 0)); // 4af9fe: mov dword ptr [ebp - 0xa3c], eax
        pc = 0x4afa10; continue; // 4afa04: jmp 0x4afa10
      case 0x4afa06:
        R.m.w32(((R.ebp + -0xa3c) | 0) >>> 0, 0x1); // 4afa06: mov dword ptr [ebp - 0xa3c], 1
        pc = 0x4afa10; continue;
      case 0x4afa10:
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 4afa10: mov ecx, dword ptr [ebp + 0x14]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4afa13: mov edx, dword ptr [ecx]
        R.eax = (R.m.u32(((R.ebp + -0xa3c) | 0) >>> 0)) | 0; // 4afa15: mov eax, dword ptr [ebp - 0xa3c]
        R.ecx = (((R.edx + R.eax + -0x1) | 0)) | 0; // 4afa1b: lea ecx, [edx + eax - 1]
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 4afa1f: mov edx, dword ptr [ebp + 0x14]
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 4afa22: mov dword ptr [edx], ecx
        pc = 0x4afa24; continue;
      case 0x4afa24:
        R.eax = (0x1) | 0; // 4afa24: mov eax, 1
        pc = 0x4afa29; continue;
      case 0x4afa29:
        R.edi = (R.pop()) | 0; // 4afa29: pop edi
        R.esi = (R.pop()) | 0; // 4afa2a: pop esi
        R.ebx = (R.pop()) | 0; // 4afa2b: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 4afa2c: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 4afa2e: pop ebp
        return R.ret(8); // 4afa2f: ret 0x20
      default: throw new Error(`f_4aeaf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
