// 0x59af40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 540a50=3, 5c6710=1tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_59af40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x59af40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x59af40:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 59af40: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 59af46: push ebx
        R.push((R.ebp >>> 0)); // 59af47: push ebp
        R.push((R.esi >>> 0)); // 59af48: push esi
        R.push((R.edi >>> 0)); // 59af49: push edi
        R.edi = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 59af4a: mov edi, dword ptr [esp + 0x21c]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 59af51: xor ebp, ebp
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 59af53: cmp edi, ebp
        R.ebx = ((R.ecx >>> 0)) | 0; // 59af55: mov ebx, ecx
        if (!R.zf) { pc = 0x59afc4; continue; } // 59af57: jne 0x59afc4
        pc = 0x59af59; continue;
      case 0x59af59:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 59af59: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 59af5d: lea ecx, [esp + 0x118]
        R.push((R.eax >>> 0)); // 59af64: push eax
        R.push((R.ecx >>> 0)); // 59af65: push ecx
        R.push((R.ebp >>> 0)); // 59af66: push ebp
        R.push((R.ebp >>> 0)); // 59af67: push ebp
        R.push(0x9c8784); // 59af68: push 0x9c8784
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 59af6d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 59af72: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 59af75: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 59af79: lea eax, [esp + 0x118]
        R.push(0x10a6); // 59af80: push 0x10a6
        R.push((R.edx >>> 0)); // 59af85: push edx
        R.push((R.eax >>> 0)); // 59af86: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 59af87: call 0x90d130
        R.push((R.eax >>> 0)); // 59af8c: push eax
        R.push(0x9870e8); // 59af8d: push 0x9870e8
        R.push(0xae24d0); // 59af92: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 59af97: call 0x944c9f
        R.push((R.ebp >>> 0)); // 59af9c: push ebp
        R.push(0xae24d0); // 59af9d: push 0xae24d0
        R.push(0x9870e0); // 59afa2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 59afa7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 59afac: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 59afaf: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 59afb5: xor eax, eax
        R.edi = (R.pop()) | 0; // 59afb7: pop edi
        R.esi = (R.pop()) | 0; // 59afb8: pop esi
        R.ebp = (R.pop()) | 0; // 59afb9: pop ebp
        R.ebx = (R.pop()) | 0; // 59afba: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 59afbb: add esp, 0x208
        return R.ret(2); // 59afc1: ret 8
      case 0x59afc4:
        R.sub(R.m.u32(((R.esp + 0x220) | 0) >>> 0), (R.ebp >>> 0), 32); // 59afc4: cmp dword ptr [esp + 0x220], ebp
        if (!R.zf) { pc = 0x59afdc; continue; } // 59afcb: jne 0x59afdc
        pc = 0x59afcd; continue;
      case 0x59afcd:
        R.edi = (R.pop()) | 0; // 59afcd: pop edi
        R.esi = (R.pop()) | 0; // 59afce: pop esi
        R.ebp = (R.pop()) | 0; // 59afcf: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 59afd0: xor eax, eax
        R.ebx = (R.pop()) | 0; // 59afd2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 59afd3: add esp, 0x208
        return R.ret(2); // 59afd9: ret 8
      case 0x59afdc:
        R.eax = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 59afdc: mov eax, dword ptr [edi + 0x1c]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 59afdf: cmp eax, ebp
        if (R.zf) { pc = 0x59b097; continue; } // 59afe1: je 0x59b097
        pc = 0x59afe7; continue;
      case 0x59afe7:
        R.push((R.eax >>> 0)); // 59afe7: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 59afe8: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59afed: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59aff0: test eax, eax
        if (R.zf) { pc = 0x59b003; continue; } // 59aff2: je 0x59b003
        pc = 0x59aff4; continue;
      case 0x59aff4:
        R.edi = (R.pop()) | 0; // 59aff4: pop edi
        R.esi = (R.pop()) | 0; // 59aff5: pop esi
        R.ebp = (R.pop()) | 0; // 59aff6: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 59aff7: xor eax, eax
        R.ebx = (R.pop()) | 0; // 59aff9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 59affa: add esp, 0x208
        return R.ret(2); // 59b000: ret 8
      case 0x59b003:
        R.esi = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 59b003: mov esi, dword ptr [edi + 0x1c]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 59b006: xor ebp, ebp
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 59b008: cmp esi, ebp
        if (!R.zf) { pc = 0x59b06a; continue; } // 59b00a: jne 0x59b06a
        pc = 0x59b00c; continue;
      case 0x59b00c:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 59b00c: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 59b013: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 59b017: push ecx
        R.push((R.edx >>> 0)); // 59b018: push edx
        R.push((R.ebp >>> 0)); // 59b019: push ebp
        R.push((R.ebp >>> 0)); // 59b01a: push ebp
        R.push(0x9c8784); // 59b01b: push 0x9c8784
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 59b020: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 59b025: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 59b028: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 59b02f: lea ecx, [esp + 0x18]
        R.push(0x20b5); // 59b033: push 0x20b5
        R.push((R.eax >>> 0)); // 59b038: push eax
        R.push((R.ecx >>> 0)); // 59b039: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 59b03a: call 0x90d130
        R.push((R.eax >>> 0)); // 59b03f: push eax
        R.push(0x9870e8); // 59b040: push 0x9870e8
        R.push(0xae24d0); // 59b045: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 59b04a: call 0x944c9f
        R.push((R.ebp >>> 0)); // 59b04f: push ebp
        R.push(0xae24d0); // 59b050: push 0xae24d0
        R.push(0x9870e0); // 59b055: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 59b05a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 59b05f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 59b062: mov dword ptr [0xb67a34], ebp
        pc = 0x59b097; continue; // 59b068: jmp 0x59b097
      case 0x59b06a:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 59b06a: lea edx, [esp + 0x14]
        R.push(0x1); // 59b06e: push 1
        R.push((R.edx >>> 0)); // 59b070: push edx
        R.push((R.esi >>> 0)); // 59b071: push esi
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 59b072: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 59b077: add esp, 0xc
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 59b07a: cmp eax, ebp
        if (R.zf) { pc = 0x59b086; continue; } // 59b07c: je 0x59b086
        pc = 0x59b07e; continue;
      case 0x59b07e:
        R.sub(R.m.u32(((R.esp + 0x14) | 0) >>> 0), (R.ebp >>> 0), 32); // 59b07e: cmp dword ptr [esp + 0x14], ebp
        if (!R.zf) { pc = 0x59b086; continue; } // 59b082: jne 0x59b086
        pc = 0x59b084; continue;
      case 0x59b084:
        R.esi = ((R.eax >>> 0)) | 0; // 59b084: mov esi, eax
        pc = 0x59b086; continue;
      case 0x59b086:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59b086: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 59b088: lea ecx, [eax + eax*4]
        R.ebp = (((R.ecx + R.ecx * 8) | 0)) | 0; // 59b08b: lea ebp, [ecx + ecx*8]
        R.ebp = (R.shl((R.ebp >>> 0), 0x3, 32)) | 0; // 59b08e: shl ebp, 3
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 59b091: sub ebp, eax
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 59b093: mov eax, dword ptr [ebx]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 59b095: add ebp, eax
        pc = 0x59b097; continue;
      case 0x59b097:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59b097: mov al, byte ptr [edi + 0x3c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 59b09a: test al, al
        if (R.zf) { pc = 0x59b0b9; continue; } // 59b09c: je 0x59b0b9
        pc = 0x59b09e; continue;
      case 0x59b09e:
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 59b09e: mov eax, dword ptr [edi + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59b0a1: test eax, eax
        if (R.zf) { pc = 0x59b0b9; continue; } // 59b0a3: je 0x59b0b9
        pc = 0x59b0a5; continue;
      case 0x59b0a5:
        R.ecx = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 59b0a5: movsx ecx, word ptr [eax + 0x69]
        R.ecx = (R.add((R.ecx >>> 0), 0x8, 32)) | 0; // 59b0a9: add ecx, 8
        { const p = BigInt(((R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 59b0ac: imul ecx, dword ptr [esp + 0x220]
        pc = 0x59b1a4; continue; // 59b0b4: jmp 0x59b1a4
      case 0x59b0b9:
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 59b0b9: mov eax, dword ptr [edi + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59b0bc: test eax, eax
        if (!R.zf) { pc = 0x59b0e5; continue; } // 59b0be: jne 0x59b0e5
        pc = 0x59b0c0; continue;
      case 0x59b0c0:
        R.esi = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 59b0c0: mov esi, dword ptr [edi + 0x1c]
        R.eax = (0x10624dd3) | 0; // 59b0c3: mov eax, 0x10624dd3
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 59b0c8: movsx ecx, word ptr [esi + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59b0cf: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 59b0d1: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 59b0d4: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59b0d6: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59b0d9: add edx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 59b0db: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59b0df: fild dword ptr [esp + 0x10]
        pc = 0x59b118; continue; // 59b0e3: jmp 0x59b118
      case 0x59b0e5:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 59b0e5: mov ecx, dword ptr [0xae2c74]
        R.push((R.eax >>> 0)); // 59b0eb: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 59b0ec: call 0x5c6710
        R.esi = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 59b0f1: mov esi, dword ptr [edi + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59b0f4: test eax, eax
        if (R.zf) { pc = 0x59b12e; continue; } // 59b0f6: je 0x59b12e
        pc = 0x59b0f8; continue;
      case 0x59b0f8:
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 59b0f8: movsx ecx, word ptr [esi + 0x80]
        R.eax = (0x10624dd3) | 0; // 59b0ff: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59b104: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 59b106: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 59b109: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 59b10b: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59b10e: add edx, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 59b110: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59b114: fild dword ptr [esp + 0x10]
        pc = 0x59b118; continue;
      case 0x59b118:
        R.st[0] = R.st[0] * 0.5; // 59b118: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x220) | 0) >>> 0); // 59b11e: fimul dword ptr [esp + 0x220]
        R.ftol(); // 59b125: call 0x945640
        R.ecx = ((R.eax >>> 0)) | 0; // 59b12a: mov ecx, eax
        pc = 0x59b17b; continue; // 59b12c: jmp 0x59b17b
      case 0x59b12e:
        R.sub(R.m.u8(((R.esi + 0x64) | 0) >>> 0), 0x1, 8); // 59b12e: cmp byte ptr [esi + 0x64], 1
        if (R.zf) { pc = 0x59b159; continue; } // 59b132: je 0x59b159
        pc = 0x59b134; continue;
      case 0x59b134:
        R.edx = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 59b134: mov edx, dword ptr [edi + 0x20]
        R.sub(R.m.u8(((R.edx + 0x64) | 0) >>> 0), 0x1, 8); // 59b137: cmp byte ptr [edx + 0x64], 1
        if (R.zf) { pc = 0x59b159; continue; } // 59b13b: je 0x59b159
        pc = 0x59b13d; continue;
      case 0x59b13d:
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 59b13d: movsx ecx, word ptr [esi + 0x80]
        R.eax = (0x10624dd3) | 0; // 59b144: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59b149: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 59b14b: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 59b14e: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59b150: shr eax, 0x1f
        R.ecx = (((R.edx + R.eax + 0x3) | 0)) | 0; // 59b153: lea ecx, [edx + eax + 3]
        pc = 0x59b173; continue; // 59b157: jmp 0x59b173
      case 0x59b159:
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 59b159: movsx ecx, word ptr [esi + 0x80]
        R.eax = (0x10624dd3) | 0; // 59b160: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59b165: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 59b167: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 59b16a: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 59b16c: shr ecx, 0x1f
        R.ecx = (((R.edx + R.ecx + 0x4) | 0)) | 0; // 59b16f: lea ecx, [edx + ecx + 4]
        pc = 0x59b173; continue;
      case 0x59b173:
        { const p = BigInt(((R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 59b173: imul ecx, dword ptr [esp + 0x220]
        pc = 0x59b17b; continue;
      case 0x59b17b:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 59b17b: test ebp, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 59b17d: mov dword ptr [esp + 0x10], ecx
        if (R.zf) { pc = 0x59b1a8; continue; } // 59b181: je 0x59b1a8
        pc = 0x59b183; continue;
      case 0x59b183:
        R.edx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 59b183: mov edx, dword ptr [esi + 0x57]
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 59b186: mov eax, dword ptr [edi + 0x14]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 59b189: cmp edx, eax
        if (!R.zf) { pc = 0x59b1a8; continue; } // 59b18b: jne 0x59b1a8
        pc = 0x59b18d; continue;
      case 0x59b18d:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59b18d: fild dword ptr [esp + 0x10]
        R.fpush(R.f32(((R.ebp + 0x160) | 0))); // 59b191: fld dword ptr [ebp + 0x160]
        R.st[0] = R.st[0] * R.st[1]; // 59b197: fmul st(1)
        R.st[0] = R.st[1] - R.st[0]; // 59b199: fsubr st(1)
        R.ftol(); // 59b19b: call 0x945640
        R.fpop(); // 59b1a0: fstp st(0)
        R.ecx = ((R.eax >>> 0)) | 0; // 59b1a2: mov ecx, eax
        pc = 0x59b1a4; continue;
      case 0x59b1a4:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 59b1a4: mov dword ptr [esp + 0x10], ecx
        pc = 0x59b1a8; continue;
      case 0x59b1a8:
        R.edi = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 59b1a8: mov edi, dword ptr [edi + 0x1c]
        R.esi = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 59b1ab: mov esi, dword ptr [edi + 0x53]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 59b1ae: test esi, esi
        if (R.zf) { pc = 0x59b1b7; continue; } // 59b1b0: je 0x59b1b7
        pc = 0x59b1b2; continue;
      case 0x59b1b2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x7e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59b1b2: mov al, byte ptr [esi + 0x7e]
        pc = 0x59b1b9; continue; // 59b1b5: jmp 0x59b1b9
      case 0x59b1b7:
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 59b1b7: mov al, 3
        pc = 0x59b1b9; continue;
      case 0x59b1b9:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 59b1b9: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 59b1bc: dec eax
        if (R.zf) { pc = 0x59b1e8; continue; } // 59b1bd: je 0x59b1e8
        pc = 0x59b1bf; continue;
      case 0x59b1bf:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 59b1bf: dec eax
        if (R.zf) { pc = 0x59b1d7; continue; } // 59b1c0: je 0x59b1d7
        pc = 0x59b1c2; continue;
      case 0x59b1c2:
        R.eax = (0x66666667) | 0; // 59b1c2: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59b1c7: imul ecx
        R.ecx = ((R.edx >>> 0)) | 0; // 59b1c9: mov ecx, edx
        R.ecx = (R.sar((R.ecx >>> 0), 0x2, 32)) | 0; // 59b1cb: sar ecx, 2
        R.eax = ((R.ecx >>> 0)) | 0; // 59b1ce: mov eax, ecx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59b1d0: shr eax, 0x1f
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59b1d3: add ecx, eax
        pc = 0x59b1e4; continue; // 59b1d5: jmp 0x59b1e4
      case 0x59b1d7:
        R.eax = ((R.ecx >>> 0)) | 0; // 59b1d7: mov eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 59b1d9: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 59b1da: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 59b1dd: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 59b1df: sar eax, 2
        R.ecx = ((R.eax >>> 0)) | 0; // 59b1e2: mov ecx, eax
        pc = 0x59b1e4; continue;
      case 0x59b1e4:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 59b1e4: mov dword ptr [esp + 0x10], ecx
        pc = 0x59b1e8; continue;
      case 0x59b1e8:
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 59b1e8: mov eax, dword ptr [edi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59b1eb: test eax, eax
        if (R.zf) { pc = 0x59b206; continue; } // 59b1ed: je 0x59b206
        pc = 0x59b1ef; continue;
      case 0x59b1ef:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 59b1ef: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf570) | 0) >>> 0)) | 0; // 59b1f1: mov eax, dword ptr [0x9cf570]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 59b1f6: cmp edx, eax
        if (!R.zf) { pc = 0x59b206; continue; } // 59b1f8: jne 0x59b206
        pc = 0x59b1fa; continue;
      case 0x59b1fa:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59b1fa: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.25; // 59b1fe: fmul qword ptr [0x968928]
        pc = 0x59b25f; continue; // 59b204: jmp 0x59b25f
      case 0x59b206:
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 59b206: mov edi, dword ptr [edi]
        R.eax = (R.m.u32(((0x9d0250) | 0) >>> 0)) | 0; // 59b208: mov eax, dword ptr [0x9d0250]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 59b20d: cmp edi, eax
        if (!R.zf) { pc = 0x59b21d; continue; } // 59b20f: jne 0x59b21d
        pc = 0x59b211; continue;
      case 0x59b211:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59b211: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.5; // 59b215: fmul qword ptr [0x968940]
        pc = 0x59b25f; continue; // 59b21b: jmp 0x59b25f
      case 0x59b21d:
        R.sub((R.edi >>> 0), R.m.u32(((0x9d0110) | 0) >>> 0), 32); // 59b21d: cmp edi, dword ptr [0x9d0110]
        if (R.zf) { pc = 0x59b255; continue; } // 59b223: je 0x59b255
        pc = 0x59b225; continue;
      case 0x59b225:
        R.sub((R.edi >>> 0), R.m.u32(((0x9d0248) | 0) >>> 0), 32); // 59b225: cmp edi, dword ptr [0x9d0248]
        if (!R.zf) { pc = 0x59b239; continue; } // 59b22b: jne 0x59b239
        pc = 0x59b22d; continue;
      case 0x59b22d:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59b22d: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.75; // 59b231: fmul qword ptr [0x969040]
        pc = 0x59b25f; continue; // 59b237: jmp 0x59b25f
      case 0x59b239:
        R.sub((R.edi >>> 0), R.m.u32(((0x9d0244) | 0) >>> 0), 32); // 59b239: cmp edi, dword ptr [0x9d0244]
        if (!R.zf) { pc = 0x59b24d; continue; } // 59b23f: jne 0x59b24d
        pc = 0x59b241; continue;
      case 0x59b241:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59b241: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.9; // 59b245: fmul qword ptr [0x9689d8]
        pc = 0x59b25f; continue; // 59b24b: jmp 0x59b25f
      case 0x59b24d:
        R.sub((R.edi >>> 0), R.m.u32(((0x9d024c) | 0) >>> 0), 32); // 59b24d: cmp edi, dword ptr [0x9d024c]
        if (!R.zf) { pc = 0x59b26a; continue; } // 59b253: jne 0x59b26a
        pc = 0x59b255; continue;
      case 0x59b255:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59b255: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.3; // 59b259: fmul qword ptr [0x968de8]
        pc = 0x59b25f; continue;
      case 0x59b25f:
        R.ftol(); // 59b25f: call 0x945640
        R.ecx = ((R.eax >>> 0)) | 0; // 59b264: mov ecx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 59b266: mov dword ptr [esp + 0x10], ecx
        pc = 0x59b26a; continue;
      case 0x59b26a:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 59b26a: test esi, esi
        if (R.zf) { pc = 0x59b28b; continue; } // 59b26c: je 0x59b28b
        pc = 0x59b26e; continue;
      case 0x59b26e:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59b26e: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf314) | 0) >>> 0)) | 0; // 59b270: mov edx, dword ptr [0x9cf314]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 59b276: cmp eax, edx
        if (!R.zf) { pc = 0x59b28b; continue; } // 59b278: jne 0x59b28b
        pc = 0x59b27a; continue;
      case 0x59b27a:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59b27a: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.2; // 59b27e: fmul qword ptr [0x968978]
        R.ftol(); // 59b284: call 0x945640
        R.ecx = ((R.eax >>> 0)) | 0; // 59b289: mov ecx, eax
        pc = 0x59b28b; continue;
      case 0x59b28b:
        R.edi = (R.pop()) | 0; // 59b28b: pop edi
        R.esi = (R.pop()) | 0; // 59b28c: pop esi
        R.ebp = (R.pop()) | 0; // 59b28d: pop ebp
        R.eax = ((R.ecx >>> 0)) | 0; // 59b28e: mov eax, ecx
        R.ebx = (R.pop()) | 0; // 59b290: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 59b291: add esp, 0x208
        return R.ret(2); // 59b297: ret 8
      default: throw new Error(`f_59af40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
