// 0x68dbf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 5a8f60=0, 5cc7d0=0, 5e8290=9, 66f4e0=0, 68d020=0t, 68d040=0t, 68e180=1tc, 68f130=0t, 90d130=0, 944c94=1, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68dbf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68dbf0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x68dbf0:
        R.eax = (0) | 0; // 68dbf0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 68dbf6: push -1
        R.push(0x95cbec); // 68dbf8: push 0x95cbec
        R.push((R.eax >>> 0)); // 68dbfd: push eax
        /* fs */ // 68dbfe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x6e4, 32)) | 0; // 68dc05: sub esp, 0x6e4
        R.push((R.ebx >>> 0)); // 68dc0b: push ebx
        R.push((R.ebp >>> 0)); // 68dc0c: push ebp
        R.push((R.esi >>> 0)); // 68dc0d: push esi
        R.push((R.edi >>> 0)); // 68dc0e: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 68dc0f: mov edi, ecx
        pc = 0x68dc11; continue;
      case 0x68dc11:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 68dc11: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 68dc15: push eax
        R.push(0xc8); // 68dc16: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 68dc1b: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68dc21: test eax, eax
        if (R.zf) { pc = 0x68dcab; continue; } // 68dc23: je 0x68dcab
        pc = 0x68dc29; continue;
      case 0x68dc29:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68dc29: mov al, byte ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 68dc2d: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 68dc2f: test al, al
        if (R.zf) { pc = 0x68dcab; continue; } // 68dc31: je 0x68dcab
        pc = 0x68dc33; continue;
      case 0x68dc33:
        R.esi = (((R.esp + 0x14) | 0)) | 0; // 68dc33: lea esi, [esp + 0x14]
        pc = 0x68dc37; continue;
      case 0x68dc37:
        R.push((R.esi >>> 0)); // 68dc37: push esi
        R.api('kernel32.dll!GetDriveTypeA'); // 68dc38: call dword ptr [0x967100]
        R.sub((R.eax >>> 0), 0x5, 32); // 68dc3e: cmp eax, 5
        if (!R.zf) { pc = 0x68dc99; continue; } // 68dc41: jne 0x68dc99
        pc = 0x68dc43; continue;
      case 0x68dc43:
        R.push(0x65); // 68dc43: push 0x65
        R.push(0x78); // 68dc45: push 0x78
        R.push(0x65); // 68dc47: push 0x65
        R.push(0x2e); // 68dc49: push 0x2e
        R.push(0x32); // 68dc4b: push 0x32
        R.push(0x30); // 68dc4d: push 0x30
        R.push(0x31); // 68dc4f: push 0x31
        R.push(0x30); // 68dc51: push 0x30
        R.push(0x6d); // 68dc53: push 0x6d
        R.push(0x63); // 68dc55: push 0x63
        R.push((R.esi >>> 0)); // 68dc57: push esi
        R.ecx = (((R.esp + 0x408) | 0)) | 0; // 68dc58: lea ecx, [esp + 0x408]
        R.push(0x987e00); // 68dc5f: push 0x987e00
        R.push((R.ecx >>> 0)); // 68dc64: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 68dc65: call 0x944c9f
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 68dc6a: xor ebp, ebp
        R.edx = (((R.esp + 0x614) | 0)) | 0; // 68dc6c: lea edx, [esp + 0x614]
        R.push((R.ebp >>> 0)); // 68dc73: push ebp
        R.eax = (((R.esp + 0x414) | 0)) | 0; // 68dc74: lea eax, [esp + 0x414]
        R.push((R.edx >>> 0)); // 68dc7b: push edx
        R.push((R.eax >>> 0)); // 68dc7c: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 68dc7d: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 68dc82: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68dc85: test eax, eax
        if (R.zf) { pc = 0x68dcf1; continue; } // 68dc87: je 0x68dcf1
        pc = 0x68dc89; continue;
      case 0x68dc89:
        R.ecx = (((R.esp + 0x5e0) | 0)) | 0; // 68dc89: lea ecx, [esp + 0x5e0]
        R.push((R.ecx >>> 0)); // 68dc90: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 68dc91: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68dc96: add esp, 4
        pc = 0x68dc99; continue;
      case 0x68dc99:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 68dc99: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 68dc9c: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68dc9f: mov al, byte ptr [esp + edx + 0x14]
        R.esi = (((R.esp + R.edx + 0x14) | 0)) | 0; // 68dca3: lea esi, [esp + edx + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 68dca7: test al, al
        if (!R.zf) { pc = 0x68dc37; continue; } // 68dca9: jne 0x68dc37
        pc = 0x68dcab; continue;
      case 0x68dcab:
        R.eax = (((R.esp + 0xdc) | 0)) | 0; // 68dcab: lea eax, [esp + 0xdc]
        R.push(0x987df4); // 68dcb2: push 0x987df4
        R.push((R.eax >>> 0)); // 68dcb7: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 68dcb8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 68dcbd: add esp, 8
        R.ecx = (((R.esp + 0x1dc) | 0)) | 0; // 68dcc0: lea ecx, [esp + 0x1dc]
        R.push(0x987dc4); // 68dcc7: push 0x987dc4
        R.push((R.ecx >>> 0)); // 68dccc: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 68dccd: call 0x66f4e0
        R.edx = (((R.esp + 0x1e4) | 0)) | 0; // 68dcd2: lea edx, [esp + 0x1e4]
        R.push(0x1); // 68dcd9: push 1
        R.eax = (((R.esp + 0xe8) | 0)) | 0; // 68dcdb: lea eax, [esp + 0xe8]
        R.push((R.edx >>> 0)); // 68dce2: push edx
        R.push((R.eax >>> 0)); // 68dce3: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 68dce4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68dce9: add esp, 0x14
        pc = 0x68dc11; continue; // 68dcec: jmp 0x68dc11
      case 0x68dcf1:
        R.push(0xe); // 68dcf1: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 68dcf3: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68dcf8: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 68dcfb: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 68dcff: cmp eax, ebp
        R.m.w32(((R.esp + 0x6fc) | 0) >>> 0, (R.ebp >>> 0)); // 68dd01: mov dword ptr [esp + 0x6fc], ebp
        if (R.zf) { pc = 0x68dd13; continue; } // 68dd08: je 0x68dd13
        pc = 0x68dd0a; continue;
      case 0x68dd0a:
        R.ecx = ((R.eax >>> 0)) | 0; // 68dd0a: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 68dd0c: call 0x68d020
        pc = 0x68dd15; continue; // 68dd11: jmp 0x68dd15
      case 0x68dd13:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68dd13: xor eax, eax
        pc = 0x68dd15; continue;
      case 0x68dd15:
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 68dd15: or ebx, 0xffffffff
        R.push(0xe); // 68dd18: push 0xe
        R.m.w32(((R.esp + 0x700) | 0) >>> 0, (R.ebx >>> 0)); // 68dd1a: mov dword ptr [esp + 0x700], ebx
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 68dd21: mov dword ptr [edi + 8], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 68dd24: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68dd29: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 68dd2c: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 68dd30: cmp eax, ebp
        R.m.w32(((R.esp + 0x6fc) | 0) >>> 0, 0x1); // 68dd32: mov dword ptr [esp + 0x6fc], 1
        if (R.zf) { pc = 0x68dd48; continue; } // 68dd3d: je 0x68dd48
        pc = 0x68dd3f; continue;
      case 0x68dd3f:
        R.ecx = ((R.eax >>> 0)) | 0; // 68dd3f: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 68dd41: call 0x68d020
        pc = 0x68dd4a; continue; // 68dd46: jmp 0x68dd4a
      case 0x68dd48:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68dd48: xor eax, eax
        pc = 0x68dd4a; continue;
      case 0x68dd4a:
        R.push(0xe); // 68dd4a: push 0xe
        R.m.w32(((R.esp + 0x700) | 0) >>> 0, (R.ebx >>> 0)); // 68dd4c: mov dword ptr [esp + 0x700], ebx
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 68dd53: mov dword ptr [edi + 4], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 68dd56: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68dd5b: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 68dd5e: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 68dd62: cmp eax, ebp
        R.m.w32(((R.esp + 0x6fc) | 0) >>> 0, 0x2); // 68dd64: mov dword ptr [esp + 0x6fc], 2
        if (R.zf) { pc = 0x68dd7a; continue; } // 68dd6f: je 0x68dd7a
        pc = 0x68dd71; continue;
      case 0x68dd71:
        R.ecx = ((R.eax >>> 0)) | 0; // 68dd71: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 68dd73: call 0x68d020
        pc = 0x68dd7c; continue; // 68dd78: jmp 0x68dd7c
      case 0x68dd7a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68dd7a: xor eax, eax
        pc = 0x68dd7c; continue;
      case 0x68dd7c:
        R.push(0xe); // 68dd7c: push 0xe
        R.m.w32(((R.esp + 0x700) | 0) >>> 0, (R.ebx >>> 0)); // 68dd7e: mov dword ptr [esp + 0x700], ebx
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 68dd85: mov dword ptr [edi + 0xc], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 68dd88: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68dd8d: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 68dd90: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 68dd94: cmp eax, ebp
        R.m.w32(((R.esp + 0x6fc) | 0) >>> 0, 0x3); // 68dd96: mov dword ptr [esp + 0x6fc], 3
        if (R.zf) { pc = 0x68ddac; continue; } // 68dda1: je 0x68ddac
        pc = 0x68dda3; continue;
      case 0x68dda3:
        R.ecx = ((R.eax >>> 0)) | 0; // 68dda3: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 68dda5: call 0x68d020
        pc = 0x68ddae; continue; // 68ddaa: jmp 0x68ddae
      case 0x68ddac:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68ddac: xor eax, eax
        pc = 0x68ddae; continue;
      case 0x68ddae:
        R.push(0xe); // 68ddae: push 0xe
        R.m.w32(((R.esp + 0x700) | 0) >>> 0, (R.ebx >>> 0)); // 68ddb0: mov dword ptr [esp + 0x700], ebx
        R.m.w32(((R.edi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 68ddb7: mov dword ptr [edi + 0x10], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 68ddba: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68ddbf: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 68ddc2: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 68ddc6: cmp eax, ebp
        R.m.w32(((R.esp + 0x6fc) | 0) >>> 0, 0x4); // 68ddc8: mov dword ptr [esp + 0x6fc], 4
        if (R.zf) { pc = 0x68ddde; continue; } // 68ddd3: je 0x68ddde
        pc = 0x68ddd5; continue;
      case 0x68ddd5:
        R.ecx = ((R.eax >>> 0)) | 0; // 68ddd5: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 68ddd7: call 0x68d020
        pc = 0x68dde0; continue; // 68dddc: jmp 0x68dde0
      case 0x68ddde:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68ddde: xor eax, eax
        pc = 0x68dde0; continue;
      case 0x68dde0:
        R.m.w32(((R.edi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 68dde0: mov dword ptr [edi + 0x14], eax
        R.eax = (R.m.u32(((R.esp + 0x704) | 0) >>> 0)) | 0; // 68dde3: mov eax, dword ptr [esp + 0x704]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 68ddea: cmp eax, ebp
        R.m.w32(((R.esp + 0x6fc) | 0) >>> 0, (R.ebx >>> 0)); // 68ddec: mov dword ptr [esp + 0x6fc], ebx
        if (!R.zf) { pc = 0x68de86; continue; } // 68ddf3: jne 0x68de86
        pc = 0x68ddf9; continue;
      case 0x68ddf9:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 68ddf9: mov eax, dword ptr [0xae235c]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 68ddfe: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 68de01: lea edx, [eax + ecx*8]
        R.push((R.edx >>> 0)); // 68de04: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 68de05: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68de0a: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 68de0d: cmp eax, ebp
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 68de0f: mov dword ptr [edi], eax
        if (!R.zf) { pc = 0x68e0af; continue; } // 68de11: jne 0x68e0af
        pc = 0x68de17; continue;
      case 0x68de17:
        R.eax = (((R.esp + 0xdc) | 0)) | 0; // 68de17: lea eax, [esp + 0xdc]
        R.ecx = (((R.esp + 0x1dc) | 0)) | 0; // 68de1e: lea ecx, [esp + 0x1dc]
        R.push((R.eax >>> 0)); // 68de25: push eax
        R.push((R.ecx >>> 0)); // 68de26: push ecx
        R.push((R.ebp >>> 0)); // 68de27: push ebp
        R.push((R.ebp >>> 0)); // 68de28: push ebp
        R.push(0x9f18a4); // 68de29: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68de2e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68de33: add esp, 0x14
        R.edx = (((R.esp + 0xdc) | 0)) | 0; // 68de36: lea edx, [esp + 0xdc]
        R.eax = (((R.esp + 0x1dc) | 0)) | 0; // 68de3d: lea eax, [esp + 0x1dc]
        R.push(0x69); // 68de44: push 0x69
        R.push((R.edx >>> 0)); // 68de46: push edx
        R.push((R.eax >>> 0)); // 68de47: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 68de48: call 0x90d130
        R.push((R.eax >>> 0)); // 68de4d: push eax
        R.push(0x9870e8); // 68de4e: push 0x9870e8
        R.push(0xae24d0); // 68de53: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 68de58: call 0x944c9f
        R.push((R.ebp >>> 0)); // 68de5d: push ebp
        R.push(0xae24d0); // 68de5e: push 0xae24d0
        R.push(0x9870e0); // 68de63: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 68de68: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 68de6d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 68de70: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 68de76: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 68de7b: call 0x5a8f60
        R.push((R.ebx >>> 0)); // 68de80: push ebx
        throw new Error('C++-undtagelse (0x945934)'); // 68de81: call 0x945934
        pc = 0x68de86; continue;
      case 0x68de86:
        R.push((R.eax >>> 0)); // 68de86: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 68de87: mov ecx, edi
        R.call(0x68e180, { n: 1, thisEcx: true, calleeClean: true }); // 68de89: call 0x68e180
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68de8e: test eax, eax
        if (!R.zf) { pc = 0x68e0b6; continue; } // 68de90: jne 0x68e0b6
        pc = 0x68de96; continue;
      case 0x68de96:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 68de96: mov eax, dword ptr [edi]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 68de98: cmp eax, ebp
        if (R.zf) { pc = 0x68dea7; continue; } // 68de9a: je 0x68dea7
        pc = 0x68de9c; continue;
      case 0x68de9c:
        R.push((R.eax >>> 0)); // 68de9c: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 68de9d: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68dea2: add esp, 4
        R.m.w32(((R.edi) | 0) >>> 0, (R.ebp >>> 0)); // 68dea5: mov dword ptr [edi], ebp
        pc = 0x68dea7; continue;
      case 0x68dea7:
        R.esi = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 68dea7: mov esi, dword ptr [edi + 8]
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 68deaa: cmp esi, ebp
        if (R.zf) { pc = 0x68dec1; continue; } // 68deac: je 0x68dec1
        pc = 0x68deae; continue;
      case 0x68deae:
        R.ecx = ((R.esi >>> 0)) | 0; // 68deae: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 68deb0: call 0x68d040
        R.push((R.esi >>> 0)); // 68deb5: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 68deb6: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68debb: add esp, 4
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.ebp >>> 0)); // 68debe: mov dword ptr [edi + 8], ebp
        pc = 0x68dec1; continue;
      case 0x68dec1:
        R.esi = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 68dec1: mov esi, dword ptr [edi + 4]
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 68dec4: cmp esi, ebp
        if (R.zf) { pc = 0x68dedb; continue; } // 68dec6: je 0x68dedb
        pc = 0x68dec8; continue;
      case 0x68dec8:
        R.ecx = ((R.esi >>> 0)) | 0; // 68dec8: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 68deca: call 0x68d040
        R.push((R.esi >>> 0)); // 68decf: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 68ded0: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68ded5: add esp, 4
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 68ded8: mov dword ptr [edi + 4], ebp
        pc = 0x68dedb; continue;
      case 0x68dedb:
        R.esi = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 68dedb: mov esi, dword ptr [edi + 0xc]
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 68dede: cmp esi, ebp
        if (R.zf) { pc = 0x68def5; continue; } // 68dee0: je 0x68def5
        pc = 0x68dee2; continue;
      case 0x68dee2:
        R.ecx = ((R.esi >>> 0)) | 0; // 68dee2: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 68dee4: call 0x68d040
        R.push((R.esi >>> 0)); // 68dee9: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 68deea: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68deef: add esp, 4
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 68def2: mov dword ptr [edi + 0xc], ebp
        pc = 0x68def5; continue;
      case 0x68def5:
        R.esi = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 68def5: mov esi, dword ptr [edi + 0x10]
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 68def8: cmp esi, ebp
        if (R.zf) { pc = 0x68df0f; continue; } // 68defa: je 0x68df0f
        pc = 0x68defc; continue;
      case 0x68defc:
        R.ecx = ((R.esi >>> 0)) | 0; // 68defc: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 68defe: call 0x68d040
        R.push((R.esi >>> 0)); // 68df03: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 68df04: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68df09: add esp, 4
        R.m.w32(((R.edi + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 68df0c: mov dword ptr [edi + 0x10], ebp
        pc = 0x68df0f; continue;
      case 0x68df0f:
        R.esi = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 68df0f: mov esi, dword ptr [edi + 0x14]
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 68df12: cmp esi, ebp
        if (R.zf) { pc = 0x68df29; continue; } // 68df14: je 0x68df29
        pc = 0x68df16; continue;
      case 0x68df16:
        R.ecx = ((R.esi >>> 0)) | 0; // 68df16: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 68df18: call 0x68d040
        R.push((R.esi >>> 0)); // 68df1d: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 68df1e: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68df23: add esp, 4
        R.m.w32(((R.edi + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 68df26: mov dword ptr [edi + 0x14], ebp
        pc = 0x68df29; continue;
      case 0x68df29:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 68df29: mov eax, dword ptr [0xae235c]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 68df2e: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 68df31: lea edx, [eax + ecx*8]
        R.push((R.edx >>> 0)); // 68df34: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 68df35: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68df3a: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 68df3d: cmp eax, ebp
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 68df3f: mov dword ptr [edi], eax
        if (!R.zf) { pc = 0x68dfb5; continue; } // 68df41: jne 0x68dfb5
        pc = 0x68df43; continue;
      case 0x68df43:
        R.eax = (((R.esp + 0x4e0) | 0)) | 0; // 68df43: lea eax, [esp + 0x4e0]
        R.ecx = (((R.esp + 0x2dc) | 0)) | 0; // 68df4a: lea ecx, [esp + 0x2dc]
        R.push((R.eax >>> 0)); // 68df51: push eax
        R.push((R.ecx >>> 0)); // 68df52: push ecx
        R.push((R.ebp >>> 0)); // 68df53: push ebp
        R.push((R.ebp >>> 0)); // 68df54: push ebp
        R.push(0x9f18a4); // 68df55: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68df5a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68df5f: add esp, 0x14
        R.edx = (((R.esp + 0x4e0) | 0)) | 0; // 68df62: lea edx, [esp + 0x4e0]
        R.eax = (((R.esp + 0x2dc) | 0)) | 0; // 68df69: lea eax, [esp + 0x2dc]
        R.push(0x9f); // 68df70: push 0x9f
        R.push((R.edx >>> 0)); // 68df75: push edx
        R.push((R.eax >>> 0)); // 68df76: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 68df77: call 0x90d130
        R.push((R.eax >>> 0)); // 68df7c: push eax
        R.push(0x9870e8); // 68df7d: push 0x9870e8
        R.push(0xae24d0); // 68df82: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 68df87: call 0x944c9f
        R.push((R.ebp >>> 0)); // 68df8c: push ebp
        R.push(0xae24d0); // 68df8d: push 0xae24d0
        R.push(0x9870e0); // 68df92: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 68df97: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 68df9c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 68df9f: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 68dfa5: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 68dfaa: call 0x5a8f60
        R.push((R.ebx >>> 0)); // 68dfaf: push ebx
        throw new Error('C++-undtagelse (0x945934)'); // 68dfb0: call 0x945934
        pc = 0x68dfb5; continue;
      case 0x68dfb5:
        R.push(0xe); // 68dfb5: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 68dfb7: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68dfbc: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 68dfbf: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 68dfc3: cmp eax, ebp
        R.m.w32(((R.esp + 0x6fc) | 0) >>> 0, 0x5); // 68dfc5: mov dword ptr [esp + 0x6fc], 5
        if (R.zf) { pc = 0x68dfdb; continue; } // 68dfd0: je 0x68dfdb
        pc = 0x68dfd2; continue;
      case 0x68dfd2:
        R.ecx = ((R.eax >>> 0)) | 0; // 68dfd2: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 68dfd4: call 0x68d020
        pc = 0x68dfdd; continue; // 68dfd9: jmp 0x68dfdd
      case 0x68dfdb:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68dfdb: xor eax, eax
        pc = 0x68dfdd; continue;
      case 0x68dfdd:
        R.push(0xe); // 68dfdd: push 0xe
        R.m.w32(((R.esp + 0x700) | 0) >>> 0, (R.ebx >>> 0)); // 68dfdf: mov dword ptr [esp + 0x700], ebx
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 68dfe6: mov dword ptr [edi + 8], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 68dfe9: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68dfee: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 68dff1: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 68dff5: cmp eax, ebp
        R.m.w32(((R.esp + 0x6fc) | 0) >>> 0, 0x6); // 68dff7: mov dword ptr [esp + 0x6fc], 6
        if (R.zf) { pc = 0x68e00d; continue; } // 68e002: je 0x68e00d
        pc = 0x68e004; continue;
      case 0x68e004:
        R.ecx = ((R.eax >>> 0)) | 0; // 68e004: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 68e006: call 0x68d020
        pc = 0x68e00f; continue; // 68e00b: jmp 0x68e00f
      case 0x68e00d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68e00d: xor eax, eax
        pc = 0x68e00f; continue;
      case 0x68e00f:
        R.push(0xe); // 68e00f: push 0xe
        R.m.w32(((R.esp + 0x700) | 0) >>> 0, (R.ebx >>> 0)); // 68e011: mov dword ptr [esp + 0x700], ebx
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 68e018: mov dword ptr [edi + 4], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 68e01b: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68e020: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 68e023: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 68e027: cmp eax, ebp
        R.m.w32(((R.esp + 0x6fc) | 0) >>> 0, 0x7); // 68e029: mov dword ptr [esp + 0x6fc], 7
        if (R.zf) { pc = 0x68e03f; continue; } // 68e034: je 0x68e03f
        pc = 0x68e036; continue;
      case 0x68e036:
        R.ecx = ((R.eax >>> 0)) | 0; // 68e036: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 68e038: call 0x68d020
        pc = 0x68e041; continue; // 68e03d: jmp 0x68e041
      case 0x68e03f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68e03f: xor eax, eax
        pc = 0x68e041; continue;
      case 0x68e041:
        R.push(0xe); // 68e041: push 0xe
        R.m.w32(((R.esp + 0x700) | 0) >>> 0, (R.ebx >>> 0)); // 68e043: mov dword ptr [esp + 0x700], ebx
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 68e04a: mov dword ptr [edi + 0xc], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 68e04d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68e052: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 68e055: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 68e059: cmp eax, ebp
        R.m.w32(((R.esp + 0x6fc) | 0) >>> 0, 0x8); // 68e05b: mov dword ptr [esp + 0x6fc], 8
        if (R.zf) { pc = 0x68e071; continue; } // 68e066: je 0x68e071
        pc = 0x68e068; continue;
      case 0x68e068:
        R.ecx = ((R.eax >>> 0)) | 0; // 68e068: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 68e06a: call 0x68d020
        pc = 0x68e073; continue; // 68e06f: jmp 0x68e073
      case 0x68e071:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68e071: xor eax, eax
        pc = 0x68e073; continue;
      case 0x68e073:
        R.push(0xe); // 68e073: push 0xe
        R.m.w32(((R.esp + 0x700) | 0) >>> 0, (R.ebx >>> 0)); // 68e075: mov dword ptr [esp + 0x700], ebx
        R.m.w32(((R.edi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 68e07c: mov dword ptr [edi + 0x10], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 68e07f: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68e084: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 68e087: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 68e08b: cmp eax, ebp
        R.m.w32(((R.esp + 0x6fc) | 0) >>> 0, 0x9); // 68e08d: mov dword ptr [esp + 0x6fc], 9
        if (R.zf) { pc = 0x68e0a3; continue; } // 68e098: je 0x68e0a3
        pc = 0x68e09a; continue;
      case 0x68e09a:
        R.ecx = ((R.eax >>> 0)) | 0; // 68e09a: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 68e09c: call 0x68d020
        pc = 0x68e0a5; continue; // 68e0a1: jmp 0x68e0a5
      case 0x68e0a3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68e0a3: xor eax, eax
        pc = 0x68e0a5; continue;
      case 0x68e0a5:
        R.m.w32(((R.esp + 0x6fc) | 0) >>> 0, (R.ebx >>> 0)); // 68e0a5: mov dword ptr [esp + 0x6fc], ebx
        R.m.w32(((R.edi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 68e0ac: mov dword ptr [edi + 0x14], eax
        pc = 0x68e0af; continue;
      case 0x68e0af:
        R.ecx = ((R.edi >>> 0)) | 0; // 68e0af: mov ecx, edi
        R.call(0x68f130, { n: 0, thisEcx: true, calleeClean: false }); // 68e0b1: call 0x68f130
        pc = 0x68e0b6; continue;
      case 0x68e0b6:
        R.ecx = (R.m.u32(((R.esp + 0x6f4) | 0) >>> 0)) | 0; // 68e0b6: mov ecx, dword ptr [esp + 0x6f4]
        R.eax = ((R.edi >>> 0)) | 0; // 68e0bd: mov eax, edi
        R.edi = (R.pop()) | 0; // 68e0bf: pop edi
        R.esi = (R.pop()) | 0; // 68e0c0: pop esi
        R.ebp = (R.pop()) | 0; // 68e0c1: pop ebp
        R.ebx = (R.pop()) | 0; // 68e0c2: pop ebx
        /* fs */ // 68e0c3: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x6f0, 32)) | 0; // 68e0ca: add esp, 0x6f0
        return R.ret(1); // 68e0d0: ret 4
      default: throw new Error(`f_68dbf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
