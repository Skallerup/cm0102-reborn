// 0x5c6f00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54a110=0t, 5ae870=4tc, 5c88f0=2tc, 5e8290=0, 68d020=0t, 68d0d0=2tc, 90d130=0, 944c94=1, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c6f00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c6f00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c6f00:
        R.push(0xffffffff); // 5c6f00: push -1
        R.push(0x95a15c); // 5c6f02: push 0x95a15c
        R.eax = (0) | 0; // 5c6f07: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5c6f0d: push eax
        /* fs */ // 5c6f0e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x410, 32)) | 0; // 5c6f15: sub esp, 0x410
        R.push((R.ebx >>> 0)); // 5c6f1b: push ebx
        R.push((R.ebp >>> 0)); // 5c6f1c: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x428) | 0) >>> 0)) | 0; // 5c6f1d: mov ebp, dword ptr [esp + 0x428]
        R.push((R.esi >>> 0)); // 5c6f24: push esi
        R.push((R.edi >>> 0)); // 5c6f25: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5c6f26: xor edi, edi
        R.push((R.ebp >>> 0)); // 5c6f28: push ebp
        R.push((R.edi >>> 0)); // 5c6f29: push edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 5c6f2a: mov dword ptr [esp + 0x1c], ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 5c6f2e: mov dword ptr [esp + 0x18], edi
        R.call(0x5c88f0, { n: 2, thisEcx: true, calleeClean: true }); // 5c6f32: call 0x5c88f0
        R.esi = ((R.eax >>> 0)) | 0; // 5c6f37: mov esi, eax
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5c6f39: cmp esi, edi
        if (!R.zf) { pc = 0x5c6fd9; continue; } // 5c6f3b: jne 0x5c6fd9
        pc = 0x5c6f41; continue;
      case 0x5c6f41:
        R.push(0x19); // 5c6f41: push 0x19
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c6f43: call 0x944cf1
        R.esi = ((R.eax >>> 0)) | 0; // 5c6f48: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c6f4a: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 5c6f4d: mov dword ptr [esp + 0x18], esi
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5c6f51: cmp esi, edi
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.edi >>> 0)); // 5c6f53: mov dword ptr [esp + 0x428], edi
        if (R.zf) { pc = 0x5c6f65; continue; } // 5c6f5a: je 0x5c6f65
        pc = 0x5c6f5c; continue;
      case 0x5c6f5c:
        R.ecx = ((R.esi >>> 0)) | 0; // 5c6f5c: mov ecx, esi
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5c6f5e: call 0x54a110
        pc = 0x5c6f67; continue; // 5c6f63: jmp 0x5c6f67
      case 0x5c6f65:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5c6f65: xor esi, esi
        pc = 0x5c6f67; continue;
      case 0x5c6f67:
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5c6f67: cmp esi, edi
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0xffffffff); // 5c6f69: mov dword ptr [esp + 0x428], 0xffffffff
        if (!R.zf) { pc = 0x5c6fe1; continue; } // 5c6f74: jne 0x5c6fe1
        pc = 0x5c6f76; continue;
      case 0x5c6f76:
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 5c6f76: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 5c6f7a: lea ecx, [esp + 0x120]
        R.push((R.eax >>> 0)); // 5c6f81: push eax
        R.push((R.ecx >>> 0)); // 5c6f82: push ecx
        R.push((R.edi >>> 0)); // 5c6f83: push edi
        R.push((R.edi >>> 0)); // 5c6f84: push edi
        R.push(0x9cd0a0); // 5c6f85: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c6f8a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c6f8f: add esp, 0x14
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 5c6f92: lea edx, [esp + 0x20]
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 5c6f96: lea eax, [esp + 0x120]
        R.push(0xe6b); // 5c6f9d: push 0xe6b
        R.push((R.edx >>> 0)); // 5c6fa2: push edx
        R.push((R.eax >>> 0)); // 5c6fa3: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c6fa4: call 0x90d130
        R.push((R.eax >>> 0)); // 5c6fa9: push eax
        R.push(0x9870e8); // 5c6faa: push 0x9870e8
        R.push(0xae24d0); // 5c6faf: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c6fb4: call 0x944c9f
        R.push((R.edi >>> 0)); // 5c6fb9: push edi
        R.push(0xae24d0); // 5c6fba: push 0xae24d0
        R.push(0x9870e0); // 5c6fbf: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c6fc4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c6fc9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5c6fcc: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c6fd2: xor eax, eax
        pc = 0x5c71d1; continue; // 5c6fd4: jmp 0x5c71d1
      case 0x5c6fd9:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x1); // 5c6fd9: mov dword ptr [esp + 0x10], 1
        pc = 0x5c6fe1; continue;
      case 0x5c6fe1:
        R.eax = (R.m.u32(((R.esp + 0x43c) | 0) >>> 0)) | 0; // 5c6fe1: mov eax, dword ptr [esp + 0x43c]
        R.ebx = (R.m.u32(((R.esp + 0x438) | 0) >>> 0)) | 0; // 5c6fe8: mov ebx, dword ptr [esp + 0x438]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5c6fef: cmp eax, edi
        R.edi = (R.m.u32(((R.esp + 0x434) | 0) >>> 0)) | 0; // 5c6ff1: mov edi, dword ptr [esp + 0x434]
        if (R.zf) { pc = 0x5c7023; continue; } // 5c6ff8: je 0x5c7023
        pc = 0x5c6ffa; continue;
      case 0x5c6ffa:
        R.eax = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 5c6ffa: mov eax, dword ptr [ebp + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c6ffd: test eax, eax
        if (R.zf) { pc = 0x5c7050; continue; } // 5c6fff: je 0x5c7050
        pc = 0x5c7001; continue;
      case 0x5c7001:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7001: mov cx, word ptr [edi + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7005: mov dx, word ptr [edi]
        R.push(0xffffffff); // 5c7008: push -1
        R.push((R.ecx >>> 0)); // 5c700a: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5c700b: mov ecx, dword ptr [0xae2a58]
        R.push((R.edx >>> 0)); // 5c7011: push edx
        R.push((R.eax >>> 0)); // 5c7012: push eax
        R.call(0x5ae870, { n: 4, thisEcx: true, calleeClean: true }); // 5c7013: call 0x5ae870
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c7018: test eax, eax
        if (R.zf) { pc = 0x5c7050; continue; } // 5c701a: je 0x5c7050
        pc = 0x5c701c; continue;
      case 0x5c701c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c701c: xor eax, eax
        pc = 0x5c71d1; continue; // 5c701e: jmp 0x5c71d1
      case 0x5c7023:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5c7023: test ebx, ebx
        if (R.zf) { pc = 0x5c7050; continue; } // 5c7025: je 0x5c7050
        pc = 0x5c7027; continue;
      case 0x5c7027:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 5c7027: mov eax, dword ptr [ebx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c702a: test eax, eax
        if (R.zf) { pc = 0x5c7050; continue; } // 5c702c: je 0x5c7050
        pc = 0x5c702e; continue;
      case 0x5c702e:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c702e: mov cx, word ptr [edi + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c7032: mov dx, word ptr [edi]
        R.push(0xffffffff); // 5c7035: push -1
        R.push((R.ecx >>> 0)); // 5c7037: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5c7038: mov ecx, dword ptr [0xae2a58]
        R.push((R.edx >>> 0)); // 5c703e: push edx
        R.push((R.eax >>> 0)); // 5c703f: push eax
        R.call(0x5ae870, { n: 4, thisEcx: true, calleeClean: true }); // 5c7040: call 0x5ae870
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c7045: test eax, eax
        if (R.zf) { pc = 0x5c7050; continue; } // 5c7047: je 0x5c7050
        pc = 0x5c7049; continue;
      case 0x5c7049:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c7049: xor eax, eax
        pc = 0x5c71d1; continue; // 5c704b: jmp 0x5c71d1
      case 0x5c7050:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5c7050: lea ecx, [esp + 0x18]
        R.push((R.edi >>> 0)); // 5c7054: push edi
        R.push((R.ecx >>> 0)); // 5c7055: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5c7056: mov ecx, esi
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 5c7058: mov dword ptr [esi + 0xc], ebp
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5c705b: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x43c) | 0) >>> 0)) | 0; // 5c7060: mov eax, dword ptr [esp + 0x43c]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5c7067: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5c7069: cmp eax, edi
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, 0x1); // 5c706b: mov byte ptr [esi + 0x18], 1
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 5c706f: mov dword ptr [esi + 8], edi
        if (R.zf) { pc = 0x5c707c; continue; } // 5c7072: je 0x5c707c
        pc = 0x5c7074; continue;
      case 0x5c7074:
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5c7074: mov dword ptr [esi + 0x10], ebp
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 5c7077: mov dword ptr [esi + 0x14], ebx
        pc = 0x5c7082; continue; // 5c707a: jmp 0x5c7082
      case 0x5c707c:
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 5c707c: mov dword ptr [esi + 0x10], ebx
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 5c707f: mov dword ptr [esi + 0x14], ebp
        pc = 0x5c7082; continue;
      case 0x5c7082:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c7082: mov ebx, dword ptr [esp + 0x14]
        R.sub(R.m.u32(((R.ebx + 0x34c8) | 0) >>> 0), (R.edi >>> 0), 32); // 5c7086: cmp dword ptr [ebx + 0x34c8], edi
        if (!R.zf) { pc = 0x5c7138; continue; } // 5c708c: jne 0x5c7138
        pc = 0x5c7092; continue;
      case 0x5c7092:
        R.push(0xe); // 5c7092: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c7094: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c7099: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5c709c: mov dword ptr [esp + 0x18], eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5c70a0: cmp eax, edi
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0x1); // 5c70a2: mov dword ptr [esp + 0x428], 1
        if (R.zf) { pc = 0x5c70b8; continue; } // 5c70ad: je 0x5c70b8
        pc = 0x5c70af; continue;
      case 0x5c70af:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c70af: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c70b1: call 0x68d020
        pc = 0x5c70ba; continue; // 5c70b6: jmp 0x5c70ba
      case 0x5c70b8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c70b8: xor eax, eax
        pc = 0x5c70ba; continue;
      case 0x5c70ba:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5c70ba: cmp eax, edi
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0xffffffff); // 5c70bc: mov dword ptr [esp + 0x428], 0xffffffff
        R.m.w32(((R.ebx + 0x34c8) | 0) >>> 0, (R.eax >>> 0)); // 5c70c7: mov dword ptr [ebx + 0x34c8], eax
        if (!R.zf) { pc = 0x5c7138; continue; } // 5c70cd: jne 0x5c7138
        pc = 0x5c70cf; continue;
      case 0x5c70cf:
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 5c70cf: lea edx, [esp + 0x120]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 5c70d6: lea eax, [esp + 0x20]
        R.push((R.edx >>> 0)); // 5c70da: push edx
        R.push((R.eax >>> 0)); // 5c70db: push eax
        R.push((R.edi >>> 0)); // 5c70dc: push edi
        R.push((R.edi >>> 0)); // 5c70dd: push edi
        R.push(0x9cd0a0); // 5c70de: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c70e3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c70e8: add esp, 0x14
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 5c70eb: lea ecx, [esp + 0x120]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 5c70f2: lea edx, [esp + 0x20]
        R.push(0xe9f); // 5c70f6: push 0xe9f
        R.push((R.ecx >>> 0)); // 5c70fb: push ecx
        R.push((R.edx >>> 0)); // 5c70fc: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c70fd: call 0x90d130
        R.push((R.eax >>> 0)); // 5c7102: push eax
        R.push(0x9870e8); // 5c7103: push 0x9870e8
        R.push(0xae24d0); // 5c7108: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c710d: call 0x944c9f
        R.push((R.edi >>> 0)); // 5c7112: push edi
        R.push(0xae24d0); // 5c7113: push 0xae24d0
        R.push(0x9870e0); // 5c7118: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 5c711d: call 0x5e8290
        R.push((R.esi >>> 0)); // 5c7122: push esi
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5c7123: mov dword ptr [0xb67a34], edi
        R.call(0x944c94, { n: 10, thisEcx: false, calleeClean: false }); // 5c7129: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 5c712e: add esp, 0x28
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c7131: xor eax, eax
        pc = 0x5c71d1; continue; // 5c7133: jmp 0x5c71d1
      case 0x5c7138:
        R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), (R.edi >>> 0), 32); // 5c7138: cmp dword ptr [esp + 0x10], edi
        if (!R.zf) { pc = 0x5c71cd; continue; } // 5c713c: jne 0x5c71cd
        pc = 0x5c7142; continue;
      case 0x5c7142:
        R.ecx = (R.m.u32(((R.ebx + 0x34c8) | 0) >>> 0)) | 0; // 5c7142: mov ecx, dword ptr [ebx + 0x34c8]
        R.push(0x19); // 5c7148: push 0x19
        R.push((R.esi >>> 0)); // 5c714a: push esi
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c714b: call 0x68d0d0
        R.edi = ((R.eax >>> 0)) | 0; // 5c7150: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5c7152: test edi, edi
        if (!R.zf) { pc = 0x5c71c2; continue; } // 5c7154: jne 0x5c71c2
        pc = 0x5c7156; continue;
      case 0x5c7156:
        R.eax = (((R.esp + 0x220) | 0)) | 0; // 5c7156: lea eax, [esp + 0x220]
        R.ecx = (((R.esp + 0x320) | 0)) | 0; // 5c715d: lea ecx, [esp + 0x320]
        R.push((R.eax >>> 0)); // 5c7164: push eax
        R.push((R.ecx >>> 0)); // 5c7165: push ecx
        R.push((R.edi >>> 0)); // 5c7166: push edi
        R.push((R.edi >>> 0)); // 5c7167: push edi
        R.push(0x9cd0a0); // 5c7168: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c716d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c7172: add esp, 0x14
        R.edx = (((R.esp + 0x220) | 0)) | 0; // 5c7175: lea edx, [esp + 0x220]
        R.eax = (((R.esp + 0x320) | 0)) | 0; // 5c717c: lea eax, [esp + 0x320]
        R.push(0xeac); // 5c7183: push 0xeac
        R.push((R.edx >>> 0)); // 5c7188: push edx
        R.push((R.eax >>> 0)); // 5c7189: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c718a: call 0x90d130
        R.push((R.eax >>> 0)); // 5c718f: push eax
        R.push(0x9870e8); // 5c7190: push 0x9870e8
        R.push(0xae24d0); // 5c7195: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c719a: call 0x944c9f
        R.push((R.edi >>> 0)); // 5c719f: push edi
        R.push(0xae24d0); // 5c71a0: push 0xae24d0
        R.push(0x9870e0); // 5c71a5: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 5c71aa: call 0x5e8290
        R.push((R.esi >>> 0)); // 5c71af: push esi
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5c71b0: mov dword ptr [0xb67a34], edi
        R.call(0x944c94, { n: 10, thisEcx: false, calleeClean: false }); // 5c71b6: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 5c71bb: add esp, 0x28
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c71be: xor eax, eax
        pc = 0x5c71d1; continue; // 5c71c0: jmp 0x5c71d1
      case 0x5c71c2:
        R.push((R.esi >>> 0)); // 5c71c2: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5c71c3: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c71c8: add esp, 4
        pc = 0x5c71cf; continue; // 5c71cb: jmp 0x5c71cf
      case 0x5c71cd:
        R.edi = ((R.esi >>> 0)) | 0; // 5c71cd: mov edi, esi
        pc = 0x5c71cf; continue;
      case 0x5c71cf:
        R.eax = ((R.edi >>> 0)) | 0; // 5c71cf: mov eax, edi
        pc = 0x5c71d1; continue;
      case 0x5c71d1:
        R.ecx = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 5c71d1: mov ecx, dword ptr [esp + 0x420]
        R.edi = (R.pop()) | 0; // 5c71d8: pop edi
        R.esi = (R.pop()) | 0; // 5c71d9: pop esi
        R.ebp = (R.pop()) | 0; // 5c71da: pop ebp
        R.ebx = (R.pop()) | 0; // 5c71db: pop ebx
        /* fs */ // 5c71dc: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x41c, 32)) | 0; // 5c71e3: add esp, 0x41c
        return R.ret(4); // 5c71e9: ret 0x10
      default: throw new Error(`f_5c6f00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
